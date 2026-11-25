(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // configs/task-deps/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "configs/task-deps/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = Symbol.for("react.element");
      var n = Symbol.for("react.portal");
      var p = Symbol.for("react.fragment");
      var q = Symbol.for("react.strict_mode");
      var r2 = Symbol.for("react.profiler");
      var t = Symbol.for("react.provider");
      var u = Symbol.for("react.context");
      var v = Symbol.for("react.forward_ref");
      var w = Symbol.for("react.suspense");
      var x2 = Symbol.for("react.memo");
      var y2 = Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A2(a2) {
        if (null === a2 || "object" !== typeof a2) return null;
        a2 = z && a2[z] || a2["@@iterator"];
        return "function" === typeof a2 ? a2 : null;
      }
      var B2 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C2 = Object.assign;
      var D2 = {};
      function E2(a2, b, e) {
        this.props = a2;
        this.context = b;
        this.refs = D2;
        this.updater = e || B2;
      }
      E2.prototype.isReactComponent = {};
      E2.prototype.setState = function(a2, b) {
        if ("object" !== typeof a2 && "function" !== typeof a2 && null != a2) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a2, b, "setState");
      };
      E2.prototype.forceUpdate = function(a2) {
        this.updater.enqueueForceUpdate(this, a2, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E2.prototype;
      function G(a2, b, e) {
        this.props = a2;
        this.context = b;
        this.refs = D2;
        this.updater = e || B2;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C2(H, E2.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a2, b, e) {
        var d, c2 = {}, k2 = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c2[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c2.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c2.children = f;
        }
        if (a2 && a2.defaultProps) for (d in g = a2.defaultProps, g) void 0 === c2[d] && (c2[d] = g[d]);
        return { $$typeof: l, type: a2, key: k2, ref: h, props: c2, _owner: K2.current };
      }
      function N(a2, b) {
        return { $$typeof: l, type: a2.type, key: b, ref: a2.ref, props: a2.props, _owner: a2._owner };
      }
      function O2(a2) {
        return "object" === typeof a2 && null !== a2 && a2.$$typeof === l;
      }
      function escape(a2) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a2.replace(/[=:]/g, function(a3) {
          return b[a3];
        });
      }
      var P = /\/+/g;
      function Q(a2, b) {
        return "object" === typeof a2 && null !== a2 && null != a2.key ? escape("" + a2.key) : b.toString(36);
      }
      function R(a2, b, e, d, c2) {
        var k2 = typeof a2;
        if ("undefined" === k2 || "boolean" === k2) a2 = null;
        var h = false;
        if (null === a2) h = true;
        else switch (k2) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a2.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a2, c2 = c2(h), a2 = "" === d ? "." + Q(h, 0) : d, I(c2) ? (e = "", null != a2 && (e = a2.replace(P, "$&/") + "/"), R(c2, b, e, "", function(a3) {
          return a3;
        })) : null != c2 && (O2(c2) && (c2 = N(c2, e + (!c2.key || h && h.key === c2.key ? "" : ("" + c2.key).replace(P, "$&/") + "/") + a2)), b.push(c2)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a2)) for (var g = 0; g < a2.length; g++) {
          k2 = a2[g];
          var f = d + Q(k2, g);
          h += R(k2, b, e, f, c2);
        }
        else if (f = A2(a2), "function" === typeof f) for (a2 = f.call(a2), g = 0; !(k2 = a2.next()).done; ) k2 = k2.value, f = d + Q(k2, g++), h += R(k2, b, e, f, c2);
        else if ("object" === k2) throw b = String(a2), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a2).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a2, b, e) {
        if (null == a2) return a2;
        var d = [], c2 = 0;
        R(a2, d, "", "", function(a3) {
          return b.call(e, a3, c2++);
        });
        return d;
      }
      function T(a2) {
        if (-1 === a2._status) {
          var b = a2._result;
          b = b();
          b.then(function(b2) {
            if (0 === a2._status || -1 === a2._status) a2._status = 1, a2._result = b2;
          }, function(b2) {
            if (0 === a2._status || -1 === a2._status) a2._status = 2, a2._result = b2;
          });
          -1 === a2._status && (a2._status = 0, a2._result = b);
        }
        if (1 === a2._status) return a2._result.default;
        throw a2._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K2 };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a2, b, e) {
        S(a2, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a2) {
        var b = 0;
        S(a2, function() {
          b++;
        });
        return b;
      }, toArray: function(a2) {
        return S(a2, function(a3) {
          return a3;
        }) || [];
      }, only: function(a2) {
        if (!O2(a2)) throw Error("React.Children.only expected to receive a single React element child.");
        return a2;
      } };
      exports.Component = E2;
      exports.Fragment = p;
      exports.Profiler = r2;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a2, b, e) {
        if (null === a2 || void 0 === a2) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a2 + ".");
        var d = C2({}, a2.props), c2 = a2.key, k2 = a2.ref, h = a2._owner;
        if (null != b) {
          void 0 !== b.ref && (k2 = b.ref, h = K2.current);
          void 0 !== b.key && (c2 = "" + b.key);
          if (a2.type && a2.type.defaultProps) var g = a2.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a2.type, key: c2, ref: k2, props: d, _owner: h };
      };
      exports.createContext = function(a2) {
        a2 = { $$typeof: u, _currentValue: a2, _currentValue2: a2, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a2.Provider = { $$typeof: t, _context: a2 };
        return a2.Consumer = a2;
      };
      exports.createElement = M;
      exports.createFactory = function(a2) {
        var b = M.bind(null, a2);
        b.type = a2;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a2) {
        return { $$typeof: v, render: a2 };
      };
      exports.isValidElement = O2;
      exports.lazy = function(a2) {
        return { $$typeof: y2, _payload: { _status: -1, _result: a2 }, _init: T };
      };
      exports.memo = function(a2, b) {
        return { $$typeof: x2, type: a2, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a2) {
        var b = V.transition;
        V.transition = {};
        try {
          a2();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a2, b) {
        return U.current.useCallback(a2, b);
      };
      exports.useContext = function(a2) {
        return U.current.useContext(a2);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a2) {
        return U.current.useDeferredValue(a2);
      };
      exports.useEffect = function(a2, b) {
        return U.current.useEffect(a2, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a2, b, e) {
        return U.current.useImperativeHandle(a2, b, e);
      };
      exports.useInsertionEffect = function(a2, b) {
        return U.current.useInsertionEffect(a2, b);
      };
      exports.useLayoutEffect = function(a2, b) {
        return U.current.useLayoutEffect(a2, b);
      };
      exports.useMemo = function(a2, b) {
        return U.current.useMemo(a2, b);
      };
      exports.useReducer = function(a2, b, e) {
        return U.current.useReducer(a2, b, e);
      };
      exports.useRef = function(a2) {
        return U.current.useRef(a2);
      };
      exports.useState = function(a2) {
        return U.current.useState(a2);
      };
      exports.useSyncExternalStore = function(a2, b, e) {
        return U.current.useSyncExternalStore(a2, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // configs/task-deps/node_modules/react/index.js
  var require_react = __commonJS({
    "configs/task-deps/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // configs/task-deps/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "configs/task-deps/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a2, b) {
        var c2 = a2.length;
        a2.push(b);
        a: for (; 0 < c2; ) {
          var d = c2 - 1 >>> 1, e = a2[d];
          if (0 < g(e, b)) a2[d] = b, a2[c2] = e, c2 = d;
          else break a;
        }
      }
      function h(a2) {
        return 0 === a2.length ? null : a2[0];
      }
      function k2(a2) {
        if (0 === a2.length) return null;
        var b = a2[0], c2 = a2.pop();
        if (c2 !== b) {
          a2[0] = c2;
          a: for (var d = 0, e = a2.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C2 = a2[m], n = m + 1, x2 = a2[n];
            if (0 > g(C2, c2)) n < e && 0 > g(x2, C2) ? (a2[d] = x2, a2[n] = c2, d = n) : (a2[d] = C2, a2[m] = c2, d = m);
            else if (n < e && 0 > g(x2, c2)) a2[d] = x2, a2[n] = c2, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a2, b) {
        var c2 = a2.sortIndex - b.sortIndex;
        return 0 !== c2 ? c2 : a2.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r2 = [];
      var t = [];
      var u = 1;
      var v = null;
      var y2 = 3;
      var z = false;
      var A2 = false;
      var B2 = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E2 = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a2) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k2(t);
          else if (b.startTime <= a2) k2(t), b.sortIndex = b.expirationTime, f(r2, b);
          else break;
          b = h(t);
        }
      }
      function H(a2) {
        B2 = false;
        G(a2);
        if (!A2) if (null !== h(r2)) A2 = true, I(J);
        else {
          var b = h(t);
          null !== b && K2(H, b.startTime - a2);
        }
      }
      function J(a2, b) {
        A2 = false;
        B2 && (B2 = false, E2(L), L = -1);
        z = true;
        var c2 = y2;
        try {
          G(b);
          for (v = h(r2); null !== v && (!(v.expirationTime > b) || a2 && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y2 = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r2) && k2(r2);
              G(b);
            } else k2(r2);
            v = h(r2);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K2(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y2 = c2, z = false;
        }
      }
      var N = false;
      var O2 = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O2) {
          var a2 = exports.unstable_now();
          Q = a2;
          var b = true;
          try {
            b = O2(true, a2);
          } finally {
            b ? S() : (N = false, O2 = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D2(R, 0);
      };
      var T;
      var U;
      function I(a2) {
        O2 = a2;
        N || (N = true, S());
      }
      function K2(a2, b) {
        L = D2(function() {
          a2(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a2) {
        a2.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z || (A2 = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a2) {
        0 > a2 || 125 < a2 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a2 ? Math.floor(1e3 / a2) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y2;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r2);
      };
      exports.unstable_next = function(a2) {
        switch (y2) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y2;
        }
        var c2 = y2;
        y2 = b;
        try {
          return a2();
        } finally {
          y2 = c2;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a2, b) {
        switch (a2) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a2 = 3;
        }
        var c2 = y2;
        y2 = a2;
        try {
          return b();
        } finally {
          y2 = c2;
        }
      };
      exports.unstable_scheduleCallback = function(a2, b, c2) {
        var d = exports.unstable_now();
        "object" === typeof c2 && null !== c2 ? (c2 = c2.delay, c2 = "number" === typeof c2 && 0 < c2 ? d + c2 : d) : c2 = d;
        switch (a2) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c2 + e;
        a2 = { id: u++, callback: b, priorityLevel: a2, startTime: c2, expirationTime: e, sortIndex: -1 };
        c2 > d ? (a2.sortIndex = c2, f(t, a2), null === h(r2) && a2 === h(t) && (B2 ? (E2(L), L = -1) : B2 = true, K2(H, c2 - d))) : (a2.sortIndex = e, f(r2, a2), A2 || z || (A2 = true, I(J)));
        return a2;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a2) {
        var b = y2;
        return function() {
          var c2 = y2;
          y2 = b;
          try {
            return a2.apply(this, arguments);
          } finally {
            y2 = c2;
          }
        };
      };
    }
  });

  // configs/task-deps/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "configs/task-deps/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // configs/task-deps/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "configs/task-deps/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a2) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a2, c2 = 1; c2 < arguments.length; c2++) b += "&args[]=" + encodeURIComponent(arguments[c2]);
        return "Minified React error #" + a2 + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a2, b) {
        ha(a2, b);
        ha(a2 + "Capture", b);
      }
      function ha(a2, b) {
        ea[a2] = b;
        for (a2 = 0; a2 < b.length; a2++) da.add(b[a2]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka2 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a2) {
        if (ja.call(ma, a2)) return true;
        if (ja.call(la, a2)) return false;
        if (ka2.test(a2)) return ma[a2] = true;
        la[a2] = true;
        return false;
      }
      function pa(a2, b, c2, d) {
        if (null !== c2 && 0 === c2.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c2) return !c2.acceptsBooleans;
            a2 = a2.toLowerCase().slice(0, 5);
            return "data-" !== a2 && "aria-" !== a2;
          default:
            return false;
        }
      }
      function qa(a2, b, c2, d) {
        if (null === b || "undefined" === typeof b || pa(a2, b, c2, d)) return true;
        if (d) return false;
        if (null !== c2) switch (c2.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a2, b, c2, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c2;
        this.propertyName = a2;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a2) {
        z[a2] = new v(a2, 0, false, a2, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a2) {
        var b = a2[0];
        z[b] = new v(b, 1, false, a2[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a2) {
        z[a2] = new v(a2, 2, false, a2.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a2) {
        z[a2] = new v(a2, 2, false, a2, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a2) {
        z[a2] = new v(a2, 3, false, a2.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a2) {
        z[a2] = new v(a2, 3, true, a2, null, false, false);
      });
      ["capture", "download"].forEach(function(a2) {
        z[a2] = new v(a2, 4, false, a2, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a2) {
        z[a2] = new v(a2, 6, false, a2, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a2) {
        z[a2] = new v(a2, 5, false, a2.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a2) {
        return a2[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a2) {
        var b = a2.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a2, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a2) {
        var b = a2.replace(ra, sa);
        z[b] = new v(b, 1, false, a2, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a2) {
        var b = a2.replace(ra, sa);
        z[b] = new v(b, 1, false, a2, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a2) {
        z[a2] = new v(a2, 1, false, a2.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a2) {
        z[a2] = new v(a2, 1, false, a2.toLowerCase(), null, true, true);
      });
      function ta(a2, b, c2, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c2, e, d) && (c2 = null), d || null === e ? oa(b) && (null === c2 ? a2.removeAttribute(b) : a2.setAttribute(b, "" + c2)) : e.mustUseProperty ? a2[e.propertyName] = null === c2 ? 3 === e.type ? false : "" : c2 : (b = e.attributeName, d = e.attributeNamespace, null === c2 ? a2.removeAttribute(b) : (e = e.type, c2 = 3 === e || 4 === e && true === c2 ? "" : "" + c2, d ? a2.setAttributeNS(d, b, c2) : a2.setAttribute(b, c2)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = Symbol.for("react.element");
      var wa = Symbol.for("react.portal");
      var ya = Symbol.for("react.fragment");
      var za = Symbol.for("react.strict_mode");
      var Aa = Symbol.for("react.profiler");
      var Ba = Symbol.for("react.provider");
      var Ca = Symbol.for("react.context");
      var Da = Symbol.for("react.forward_ref");
      var Ea = Symbol.for("react.suspense");
      var Fa = Symbol.for("react.suspense_list");
      var Ga = Symbol.for("react.memo");
      var Ha = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      Symbol.for("react.debug_trace_mode");
      var Ia = Symbol.for("react.offscreen");
      Symbol.for("react.legacy_hidden");
      Symbol.for("react.cache");
      Symbol.for("react.tracing_marker");
      var Ja = Symbol.iterator;
      function Ka(a2) {
        if (null === a2 || "object" !== typeof a2) return null;
        a2 = Ja && a2[Ja] || a2["@@iterator"];
        return "function" === typeof a2 ? a2 : null;
      }
      var A2 = Object.assign;
      var La;
      function Ma(a2) {
        if (void 0 === La) try {
          throw Error();
        } catch (c2) {
          var b = c2.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a2;
      }
      var Na = false;
      function Oa(a2, b) {
        if (!a2 || Na) return "";
        Na = true;
        var c2 = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a2, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a2.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a2();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k2 = "\n" + e[g].replace(" at new ", " at ");
                    a2.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a2.displayName));
                    return k2;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c2;
        }
        return (a2 = a2 ? a2.displayName || a2.name : "") ? Ma(a2) : "";
      }
      function Pa(a2) {
        switch (a2.tag) {
          case 5:
            return Ma(a2.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a2 = Oa(a2.type, false), a2;
          case 11:
            return a2 = Oa(a2.type.render, false), a2;
          case 1:
            return a2 = Oa(a2.type, true), a2;
          default:
            return "";
        }
      }
      function Qa(a2) {
        if (null == a2) return null;
        if ("function" === typeof a2) return a2.displayName || a2.name || null;
        if ("string" === typeof a2) return a2;
        switch (a2) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a2) switch (a2.$$typeof) {
          case Ca:
            return (a2.displayName || "Context") + ".Consumer";
          case Ba:
            return (a2._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a2.render;
            a2 = a2.displayName;
            a2 || (a2 = b.displayName || b.name || "", a2 = "" !== a2 ? "ForwardRef(" + a2 + ")" : "ForwardRef");
            return a2;
          case Ga:
            return b = a2.displayName || null, null !== b ? b : Qa(a2.type) || "Memo";
          case Ha:
            b = a2._payload;
            a2 = a2._init;
            try {
              return Qa(a2(b));
            } catch (c2) {
            }
        }
        return null;
      }
      function Ra(a2) {
        var b = a2.type;
        switch (a2.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a2 = b.render, a2 = a2.displayName || a2.name || "", b.displayName || ("" !== a2 ? "ForwardRef(" + a2 + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a2) {
        switch (typeof a2) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a2;
          case "object":
            return a2;
          default:
            return "";
        }
      }
      function Ta(a2) {
        var b = a2.type;
        return (a2 = a2.nodeName) && "input" === a2.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a2) {
        var b = Ta(a2) ? "checked" : "value", c2 = Object.getOwnPropertyDescriptor(a2.constructor.prototype, b), d = "" + a2[b];
        if (!a2.hasOwnProperty(b) && "undefined" !== typeof c2 && "function" === typeof c2.get && "function" === typeof c2.set) {
          var e = c2.get, f = c2.set;
          Object.defineProperty(a2, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a3) {
            d = "" + a3;
            f.call(this, a3);
          } });
          Object.defineProperty(a2, b, { enumerable: c2.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a3) {
            d = "" + a3;
          }, stopTracking: function() {
            a2._valueTracker = null;
            delete a2[b];
          } };
        }
      }
      function Va(a2) {
        a2._valueTracker || (a2._valueTracker = Ua(a2));
      }
      function Wa(a2) {
        if (!a2) return false;
        var b = a2._valueTracker;
        if (!b) return true;
        var c2 = b.getValue();
        var d = "";
        a2 && (d = Ta(a2) ? a2.checked ? "true" : "false" : a2.value);
        a2 = d;
        return a2 !== c2 ? (b.setValue(a2), true) : false;
      }
      function Xa(a2) {
        a2 = a2 || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a2) return null;
        try {
          return a2.activeElement || a2.body;
        } catch (b) {
          return a2.body;
        }
      }
      function Ya(a2, b) {
        var c2 = b.checked;
        return A2({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c2 ? c2 : a2._wrapperState.initialChecked });
      }
      function Za(a2, b) {
        var c2 = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c2 = Sa(null != b.value ? b.value : c2);
        a2._wrapperState = { initialChecked: d, initialValue: c2, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a2, b) {
        b = b.checked;
        null != b && ta(a2, "checked", b, false);
      }
      function bb(a2, b) {
        ab(a2, b);
        var c2 = Sa(b.value), d = b.type;
        if (null != c2) if ("number" === d) {
          if (0 === c2 && "" === a2.value || a2.value != c2) a2.value = "" + c2;
        } else a2.value !== "" + c2 && (a2.value = "" + c2);
        else if ("submit" === d || "reset" === d) {
          a2.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a2, b.type, c2) : b.hasOwnProperty("defaultValue") && cb(a2, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a2.defaultChecked = !!b.defaultChecked);
      }
      function db(a2, b, c2) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a2._wrapperState.initialValue;
          c2 || b === a2.value || (a2.value = b);
          a2.defaultValue = b;
        }
        c2 = a2.name;
        "" !== c2 && (a2.name = "");
        a2.defaultChecked = !!a2._wrapperState.initialChecked;
        "" !== c2 && (a2.name = c2);
      }
      function cb(a2, b, c2) {
        if ("number" !== b || Xa(a2.ownerDocument) !== a2) null == c2 ? a2.defaultValue = "" + a2._wrapperState.initialValue : a2.defaultValue !== "" + c2 && (a2.defaultValue = "" + c2);
      }
      var eb = Array.isArray;
      function fb(a2, b, c2, d) {
        a2 = a2.options;
        if (b) {
          b = {};
          for (var e = 0; e < c2.length; e++) b["$" + c2[e]] = true;
          for (c2 = 0; c2 < a2.length; c2++) e = b.hasOwnProperty("$" + a2[c2].value), a2[c2].selected !== e && (a2[c2].selected = e), e && d && (a2[c2].defaultSelected = true);
        } else {
          c2 = "" + Sa(c2);
          b = null;
          for (e = 0; e < a2.length; e++) {
            if (a2[e].value === c2) {
              a2[e].selected = true;
              d && (a2[e].defaultSelected = true);
              return;
            }
            null !== b || a2[e].disabled || (b = a2[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a2, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A2({}, b, { value: void 0, defaultValue: void 0, children: "" + a2._wrapperState.initialValue });
      }
      function hb(a2, b) {
        var c2 = b.value;
        if (null == c2) {
          c2 = b.children;
          b = b.defaultValue;
          if (null != c2) {
            if (null != b) throw Error(p(92));
            if (eb(c2)) {
              if (1 < c2.length) throw Error(p(93));
              c2 = c2[0];
            }
            b = c2;
          }
          null == b && (b = "");
          c2 = b;
        }
        a2._wrapperState = { initialValue: Sa(c2) };
      }
      function ib(a2, b) {
        var c2 = Sa(b.value), d = Sa(b.defaultValue);
        null != c2 && (c2 = "" + c2, c2 !== a2.value && (a2.value = c2), null == b.defaultValue && a2.defaultValue !== c2 && (a2.defaultValue = c2));
        null != d && (a2.defaultValue = "" + d);
      }
      function jb(a2) {
        var b = a2.textContent;
        b === a2._wrapperState.initialValue && "" !== b && null !== b && (a2.value = b);
      }
      function kb(a2) {
        switch (a2) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a2, b) {
        return null == a2 || "http://www.w3.org/1999/xhtml" === a2 ? kb(b) : "http://www.w3.org/2000/svg" === a2 && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a2;
      }
      var mb;
      var nb = (function(a2) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c2, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a2(b, c2, d, e);
          });
        } : a2;
      })(function(a2, b) {
        if ("http://www.w3.org/2000/svg" !== a2.namespaceURI || "innerHTML" in a2) a2.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a2.firstChild; ) a2.removeChild(a2.firstChild);
          for (; b.firstChild; ) a2.appendChild(b.firstChild);
        }
      });
      function ob(a2, b) {
        if (b) {
          var c2 = a2.firstChild;
          if (c2 && c2 === a2.lastChild && 3 === c2.nodeType) {
            c2.nodeValue = b;
            return;
          }
        }
        a2.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a2) {
        qb.forEach(function(b) {
          b = b + a2.charAt(0).toUpperCase() + a2.substring(1);
          pb[b] = pb[a2];
        });
      });
      function rb(a2, b, c2) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c2 || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a2) && pb[a2] ? ("" + b).trim() : b + "px";
      }
      function sb(a2, b) {
        a2 = a2.style;
        for (var c2 in b) if (b.hasOwnProperty(c2)) {
          var d = 0 === c2.indexOf("--"), e = rb(c2, b[c2], d);
          "float" === c2 && (c2 = "cssFloat");
          d ? a2.setProperty(c2, e) : a2[c2] = e;
        }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a2, b) {
        if (b) {
          if (tb[a2] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a2));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a2, b) {
        if (-1 === a2.indexOf("-")) return "string" === typeof b.is;
        switch (a2) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a2) {
        a2 = a2.target || a2.srcElement || window;
        a2.correspondingUseElement && (a2 = a2.correspondingUseElement);
        return 3 === a2.nodeType ? a2.parentNode : a2;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a2) {
        if (a2 = Cb(a2)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a2.stateNode;
          b && (b = Db(b), yb(a2.stateNode, a2.type, b));
        }
      }
      function Eb(a2) {
        zb ? Ab ? Ab.push(a2) : Ab = [a2] : zb = a2;
      }
      function Fb() {
        if (zb) {
          var a2 = zb, b = Ab;
          Ab = zb = null;
          Bb(a2);
          if (b) for (a2 = 0; a2 < b.length; a2++) Bb(b[a2]);
        }
      }
      function Gb(a2, b) {
        return a2(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a2, b, c2) {
        if (Ib) return a2(b, c2);
        Ib = true;
        try {
          return Gb(a2, b, c2);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a2, b) {
        var c2 = a2.stateNode;
        if (null === c2) return null;
        var d = Db(c2);
        if (null === d) return null;
        c2 = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a2 = a2.type, d = !("button" === a2 || "input" === a2 || "select" === a2 || "textarea" === a2));
            a2 = !d;
            break a;
          default:
            a2 = false;
        }
        if (a2) return null;
        if (c2 && "function" !== typeof c2) throw Error(p(231, b, typeof c2));
        return c2;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a2) {
        Lb = false;
      }
      var Mb;
      function Nb(a2, b, c2, d, e, f, g, h, k2) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c2, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a2) {
        Ob = true;
        Pb = a2;
      } };
      function Tb(a2, b, c2, d, e, f, g, h, k2) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a2, b, c2, d, e, f, g, h, k2) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a2) {
        var b = a2, c2 = a2;
        if (a2.alternate) for (; b.return; ) b = b.return;
        else {
          a2 = b;
          do
            b = a2, 0 !== (b.flags & 4098) && (c2 = b.return), a2 = b.return;
          while (a2);
        }
        return 3 === b.tag ? c2 : null;
      }
      function Wb(a2) {
        if (13 === a2.tag) {
          var b = a2.memoizedState;
          null === b && (a2 = a2.alternate, null !== a2 && (b = a2.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a2) {
        if (Vb(a2) !== a2) throw Error(p(188));
      }
      function Yb(a2) {
        var b = a2.alternate;
        if (!b) {
          b = Vb(a2);
          if (null === b) throw Error(p(188));
          return b !== a2 ? null : a2;
        }
        for (var c2 = a2, d = b; ; ) {
          var e = c2.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c2 = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c2) return Xb(e), a2;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c2.return !== d.return) c2 = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c2) {
                g = true;
                c2 = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c2 = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c2) {
                  g = true;
                  c2 = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c2 = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c2.alternate !== d) throw Error(p(190));
        }
        if (3 !== c2.tag) throw Error(p(188));
        return c2.stateNode.current === c2 ? a2 : b;
      }
      function Zb(a2) {
        a2 = Yb(a2);
        return null !== a2 ? $b(a2) : null;
      }
      function $b(a2) {
        if (5 === a2.tag || 6 === a2.tag) return a2;
        for (a2 = a2.child; null !== a2; ) {
          var b = $b(a2);
          if (null !== b) return b;
          a2 = a2.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B2 = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a2) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a2, void 0, 128 === (a2.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a2) {
        a2 >>>= 0;
        return 0 === a2 ? 32 : 31 - (pc(a2) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a2) {
        switch (a2 & -a2) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a2 & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a2 & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a2;
        }
      }
      function uc(a2, b) {
        var c2 = a2.pendingLanes;
        if (0 === c2) return 0;
        var d = 0, e = a2.suspendedLanes, f = a2.pingedLanes, g = c2 & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c2 & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c2 & 16);
        b = a2.entangledLanes;
        if (0 !== b) for (a2 = a2.entanglements, b &= d; 0 < b; ) c2 = 31 - oc(b), e = 1 << c2, d |= a2[c2], b &= ~e;
        return d;
      }
      function vc(a2, b) {
        switch (a2) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a2, b) {
        for (var c2 = a2.suspendedLanes, d = a2.pingedLanes, e = a2.expirationTimes, f = a2.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k2 = e[g];
          if (-1 === k2) {
            if (0 === (h & c2) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k2 <= b && (a2.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a2) {
        a2 = a2.pendingLanes & -1073741825;
        return 0 !== a2 ? a2 : a2 & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a2 = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a2;
      }
      function zc(a2) {
        for (var b = [], c2 = 0; 31 > c2; c2++) b.push(a2);
        return b;
      }
      function Ac(a2, b, c2) {
        a2.pendingLanes |= b;
        536870912 !== b && (a2.suspendedLanes = 0, a2.pingedLanes = 0);
        a2 = a2.eventTimes;
        b = 31 - oc(b);
        a2[b] = c2;
      }
      function Bc(a2, b) {
        var c2 = a2.pendingLanes & ~b;
        a2.pendingLanes = b;
        a2.suspendedLanes = 0;
        a2.pingedLanes = 0;
        a2.expiredLanes &= b;
        a2.mutableReadLanes &= b;
        a2.entangledLanes &= b;
        b = a2.entanglements;
        var d = a2.eventTimes;
        for (a2 = a2.expirationTimes; 0 < c2; ) {
          var e = 31 - oc(c2), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a2[e] = -1;
          c2 &= ~f;
        }
      }
      function Cc(a2, b) {
        var c2 = a2.entangledLanes |= b;
        for (a2 = a2.entanglements; c2; ) {
          var d = 31 - oc(c2), e = 1 << d;
          e & b | a2[d] & b && (a2[d] |= b);
          c2 &= ~e;
        }
      }
      var C2 = 0;
      function Dc(a2) {
        a2 &= -a2;
        return 1 < a2 ? 4 < a2 ? 0 !== (a2 & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a2, b) {
        switch (a2) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a2, b, c2, d, e, f) {
        if (null === a2 || a2.nativeEvent !== f) return a2 = { blockedOn: b, domEventName: c2, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a2;
        a2.eventSystemFlags |= d;
        b = a2.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a2;
      }
      function Uc(a2, b, c2, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a2, b, c2, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a2, b, c2, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a2, b, c2, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a2, b, c2, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a2, b, c2, d, e)), true;
        }
        return false;
      }
      function Vc(a2) {
        var b = Wc(a2.target);
        if (null !== b) {
          var c2 = Vb(b);
          if (null !== c2) {
            if (b = c2.tag, 13 === b) {
              if (b = Wb(c2), null !== b) {
                a2.blockedOn = b;
                Ic(a2.priority, function() {
                  Gc(c2);
                });
                return;
              }
            } else if (3 === b && c2.stateNode.current.memoizedState.isDehydrated) {
              a2.blockedOn = 3 === c2.tag ? c2.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a2.blockedOn = null;
      }
      function Xc(a2) {
        if (null !== a2.blockedOn) return false;
        for (var b = a2.targetContainers; 0 < b.length; ) {
          var c2 = Yc(a2.domEventName, a2.eventSystemFlags, b[0], a2.nativeEvent);
          if (null === c2) {
            c2 = a2.nativeEvent;
            var d = new c2.constructor(c2.type, c2);
            wb = d;
            c2.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c2), null !== b && Fc(b), a2.blockedOn = c2, false;
          b.shift();
        }
        return true;
      }
      function Zc(a2, b, c2) {
        Xc(a2) && c2.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a2, b) {
        a2.blockedOn === b && (a2.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a2) {
        function b(b2) {
          return ad(b2, a2);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a2);
          for (var c2 = 1; c2 < Kc.length; c2++) {
            var d = Kc[c2];
            d.blockedOn === a2 && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a2);
        null !== Mc && ad(Mc, a2);
        null !== Nc && ad(Nc, a2);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c2 = 0; c2 < Qc.length; c2++) d = Qc[c2], d.blockedOn === a2 && (d.blockedOn = null);
        for (; 0 < Qc.length && (c2 = Qc[0], null === c2.blockedOn); ) Vc(c2), null === c2.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a2, b, c2, d) {
        var e = C2, f = cd.transition;
        cd.transition = null;
        try {
          C2 = 1, fd(a2, b, c2, d);
        } finally {
          C2 = e, cd.transition = f;
        }
      }
      function gd(a2, b, c2, d) {
        var e = C2, f = cd.transition;
        cd.transition = null;
        try {
          C2 = 4, fd(a2, b, c2, d);
        } finally {
          C2 = e, cd.transition = f;
        }
      }
      function fd(a2, b, c2, d) {
        if (dd) {
          var e = Yc(a2, b, c2, d);
          if (null === e) hd(a2, b, d, id, c2), Sc(a2, d);
          else if (Uc(e, a2, b, c2, d)) d.stopPropagation();
          else if (Sc(a2, d), b & 4 && -1 < Rc.indexOf(a2)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a2, b, c2, d);
              null === f && hd(a2, b, d, id, c2);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a2, b, d, null, c2);
        }
      }
      var id = null;
      function Yc(a2, b, c2, d) {
        id = null;
        a2 = xb(d);
        a2 = Wc(a2);
        if (null !== a2) if (b = Vb(a2), null === b) a2 = null;
        else if (c2 = b.tag, 13 === c2) {
          a2 = Wb(b);
          if (null !== a2) return a2;
          a2 = null;
        } else if (3 === c2) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a2 = null;
        } else b !== a2 && (a2 = null);
        id = a2;
        return null;
      }
      function jd(a2) {
        switch (a2) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a2, b = ld, c2 = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a2 = 0; a2 < c2 && b[a2] === e[a2]; a2++) ;
        var g = c2 - a2;
        for (d = 1; d <= g && b[c2 - d] === e[f - d]; d++) ;
        return md = e.slice(a2, 1 < d ? 1 - d : void 0);
      }
      function od(a2) {
        var b = a2.keyCode;
        "charCode" in a2 ? (a2 = a2.charCode, 0 === a2 && 13 === b && (a2 = 13)) : a2 = b;
        10 === a2 && (a2 = 13);
        return 32 <= a2 || 13 === a2 ? a2 : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a2) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c2 in a2) a2.hasOwnProperty(c2) && (b2 = a2[c2], this[c2] = b2 ? b2(f) : f[c2]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a3 = this.nativeEvent;
          a3 && (a3.preventDefault ? a3.preventDefault() : "unknown" !== typeof a3.returnValue && (a3.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a3 = this.nativeEvent;
          a3 && (a3.stopPropagation ? a3.stopPropagation() : "unknown" !== typeof a3.cancelBubble && (a3.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a2) {
        return a2.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A2({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A2({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a2) {
        return void 0 === a2.relatedTarget ? a2.fromElement === a2.srcElement ? a2.toElement : a2.fromElement : a2.relatedTarget;
      }, movementX: function(a2) {
        if ("movementX" in a2) return a2.movementX;
        a2 !== yd && (yd && "mousemove" === a2.type ? (wd = a2.screenX - yd.screenX, xd = a2.screenY - yd.screenY) : xd = wd = 0, yd = a2);
        return wd;
      }, movementY: function(a2) {
        return "movementY" in a2 ? a2.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A2({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A2({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A2({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A2({}, sd, { clipboardData: function(a2) {
        return "clipboardData" in a2 ? a2.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A2({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a2) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a2) : (a2 = Od[a2]) ? !!b[a2] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A2({}, ud, { key: function(a2) {
        if (a2.key) {
          var b = Md[a2.key] || a2.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a2.type ? (a2 = od(a2), 13 === a2 ? "Enter" : String.fromCharCode(a2)) : "keydown" === a2.type || "keyup" === a2.type ? Nd[a2.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a2) {
        return "keypress" === a2.type ? od(a2) : 0;
      }, keyCode: function(a2) {
        return "keydown" === a2.type || "keyup" === a2.type ? a2.keyCode : 0;
      }, which: function(a2) {
        return "keypress" === a2.type ? od(a2) : "keydown" === a2.type || "keyup" === a2.type ? a2.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A2({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A2({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A2({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A2({}, Ad, {
        deltaX: function(a2) {
          return "deltaX" in a2 ? a2.deltaX : "wheelDeltaX" in a2 ? -a2.wheelDeltaX : 0;
        },
        deltaY: function(a2) {
          return "deltaY" in a2 ? a2.deltaY : "wheelDeltaY" in a2 ? -a2.wheelDeltaY : "wheelDelta" in a2 ? -a2.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a2, b) {
        switch (a2) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a2) {
        a2 = a2.detail;
        return "object" === typeof a2 && "data" in a2 ? a2.data : null;
      }
      var ie = false;
      function je(a2, b) {
        switch (a2) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a2 = b.data, a2 === ee && fe ? null : a2;
          default:
            return null;
        }
      }
      function ke(a2, b) {
        if (ie) return "compositionend" === a2 || !ae && ge(a2, b) ? (a2 = nd(), md = ld = kd = null, ie = false, a2) : null;
        switch (a2) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a2) {
        var b = a2 && a2.nodeName && a2.nodeName.toLowerCase();
        return "input" === b ? !!le[a2.type] : "textarea" === b ? true : false;
      }
      function ne(a2, b, c2, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c2 = new td("onChange", "change", null, c2, d), a2.push({ event: c2, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re2(a2) {
        se(a2, 0);
      }
      function te(a2) {
        var b = ue(a2);
        if (Wa(b)) return a2;
      }
      function ve(a2, b) {
        if ("change" === a2) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a2) {
        if ("value" === a2.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a2, xb(a2));
          Jb(re2, b);
        }
      }
      function Ce(a2, b, c2) {
        "focusin" === a2 ? (Ae(), pe = b, qe = c2, pe.attachEvent("onpropertychange", Be)) : "focusout" === a2 && Ae();
      }
      function De(a2) {
        if ("selectionchange" === a2 || "keyup" === a2 || "keydown" === a2) return te(qe);
      }
      function Ee(a2, b) {
        if ("click" === a2) return te(b);
      }
      function Fe(a2, b) {
        if ("input" === a2 || "change" === a2) return te(b);
      }
      function Ge(a2, b) {
        return a2 === b && (0 !== a2 || 1 / a2 === 1 / b) || a2 !== a2 && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a2, b) {
        if (He(a2, b)) return true;
        if ("object" !== typeof a2 || null === a2 || "object" !== typeof b || null === b) return false;
        var c2 = Object.keys(a2), d = Object.keys(b);
        if (c2.length !== d.length) return false;
        for (d = 0; d < c2.length; d++) {
          var e = c2[d];
          if (!ja.call(b, e) || !He(a2[e], b[e])) return false;
        }
        return true;
      }
      function Je(a2) {
        for (; a2 && a2.firstChild; ) a2 = a2.firstChild;
        return a2;
      }
      function Ke(a2, b) {
        var c2 = Je(a2);
        a2 = 0;
        for (var d; c2; ) {
          if (3 === c2.nodeType) {
            d = a2 + c2.textContent.length;
            if (a2 <= b && d >= b) return { node: c2, offset: b - a2 };
            a2 = d;
          }
          a: {
            for (; c2; ) {
              if (c2.nextSibling) {
                c2 = c2.nextSibling;
                break a;
              }
              c2 = c2.parentNode;
            }
            c2 = void 0;
          }
          c2 = Je(c2);
        }
      }
      function Le(a2, b) {
        return a2 && b ? a2 === b ? true : a2 && 3 === a2.nodeType ? false : b && 3 === b.nodeType ? Le(a2, b.parentNode) : "contains" in a2 ? a2.contains(b) : a2.compareDocumentPosition ? !!(a2.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a2 = window, b = Xa(); b instanceof a2.HTMLIFrameElement; ) {
          try {
            var c2 = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c2 = false;
          }
          if (c2) a2 = b.contentWindow;
          else break;
          b = Xa(a2.document);
        }
        return b;
      }
      function Ne(a2) {
        var b = a2 && a2.nodeName && a2.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a2.type || "search" === a2.type || "tel" === a2.type || "url" === a2.type || "password" === a2.type) || "textarea" === b || "true" === a2.contentEditable);
      }
      function Oe(a2) {
        var b = Me(), c2 = a2.focusedElem, d = a2.selectionRange;
        if (b !== c2 && c2 && c2.ownerDocument && Le(c2.ownerDocument.documentElement, c2)) {
          if (null !== d && Ne(c2)) {
            if (b = d.start, a2 = d.end, void 0 === a2 && (a2 = b), "selectionStart" in c2) c2.selectionStart = b, c2.selectionEnd = Math.min(a2, c2.value.length);
            else if (a2 = (b = c2.ownerDocument || document) && b.defaultView || window, a2.getSelection) {
              a2 = a2.getSelection();
              var e = c2.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a2.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c2, f);
              var g = Ke(
                c2,
                d
              );
              e && g && (1 !== a2.rangeCount || a2.anchorNode !== e.node || a2.anchorOffset !== e.offset || a2.focusNode !== g.node || a2.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a2.removeAllRanges(), f > d ? (a2.addRange(b), a2.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a2.addRange(b)));
            }
          }
          b = [];
          for (a2 = c2; a2 = a2.parentNode; ) 1 === a2.nodeType && b.push({ element: a2, left: a2.scrollLeft, top: a2.scrollTop });
          "function" === typeof c2.focus && c2.focus();
          for (c2 = 0; c2 < b.length; c2++) a2 = b[c2], a2.element.scrollLeft = a2.left, a2.element.scrollTop = a2.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a2, b, c2) {
        var d = c2.window === c2 ? c2.document : 9 === c2.nodeType ? c2 : c2.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c2), a2.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a2, b) {
        var c2 = {};
        c2[a2.toLowerCase()] = b.toLowerCase();
        c2["Webkit" + a2] = "webkit" + b;
        c2["Moz" + a2] = "moz" + b;
        return c2;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a2) {
        if (Xe[a2]) return Xe[a2];
        if (!We[a2]) return a2;
        var b = We[a2], c2;
        for (c2 in b) if (b.hasOwnProperty(c2) && c2 in Ye) return Xe[a2] = b[c2];
        return a2;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a2, b) {
        df.set(a2, b);
        fa(b, [a2]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a2, b, c2) {
        var d = a2.type || "unknown-event";
        a2.currentTarget = c2;
        Ub(d, b, void 0, a2);
        a2.currentTarget = null;
      }
      function se(a2, b) {
        b = 0 !== (b & 4);
        for (var c2 = 0; c2 < a2.length; c2++) {
          var d = a2[c2], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k2 = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k2 !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k2;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k2 = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k2 !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k2;
            }
          }
        }
        if (Qb) throw a2 = Rb, Qb = false, Rb = null, a2;
      }
      function D2(a2, b) {
        var c2 = b[of];
        void 0 === c2 && (c2 = b[of] = /* @__PURE__ */ new Set());
        var d = a2 + "__bubble";
        c2.has(d) || (pf(b, a2, 2, false), c2.add(d));
      }
      function qf(a2, b, c2) {
        var d = 0;
        b && (d |= 4);
        pf(c2, a2, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a2) {
        if (!a2[rf]) {
          a2[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a2), qf(b2, true, a2));
          });
          var b = 9 === a2.nodeType ? a2 : a2.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a2, b, c2, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c2 = e.bind(null, b, c2, a2);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a2.addEventListener(b, c2, { capture: true, passive: e }) : a2.addEventListener(b, c2, true) : void 0 !== e ? a2.addEventListener(b, c2, { passive: e }) : a2.addEventListener(b, c2, false);
      }
      function hd(a2, b, c2, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k2 = g.tag;
              if (3 === k2 || 4 === k2) {
                if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k2 = g.tag;
              if (5 === k2 || 6 === k2) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e3 = xb(c2), g2 = [];
          a: {
            var h2 = df.get(a2);
            if (void 0 !== h2) {
              var k3 = td, n = a2;
              switch (a2) {
                case "keypress":
                  if (0 === od(c2)) break a;
                case "keydown":
                case "keyup":
                  k3 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k3 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k3 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k3 = Fd;
                  break;
                case "click":
                  if (2 === c2.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k3 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k3 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k3 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k3 = Hd;
                  break;
                case cf:
                  k3 = Xd;
                  break;
                case "scroll":
                  k3 = vd;
                  break;
                case "wheel":
                  k3 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k3 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k3 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a2, x2 = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x2 && (F = Kb(w, x2), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k3(h2, n, null, c2, e3), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a2 || "pointerover" === a2;
              k3 = "mouseout" === a2 || "pointerout" === a2;
              if (h2 && c2 !== wb && (n = c2.relatedTarget || c2.fromElement) && (Wc(n) || n[uf])) break a;
              if (k3 || h2) {
                h2 = e3.window === e3 ? e3 : (h2 = e3.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k3) {
                  if (n = c2.relatedTarget || c2.toElement, k3 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k3 = null, n = d2;
                if (k3 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x2 = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a2 || "pointerover" === a2) t = Td, F = "onPointerLeave", x2 = "onPointerEnter", w = "pointer";
                  J = null == k3 ? h2 : ue(k3);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k3, c2, e3);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e3) === d2 && (t = new t(x2, w + "enter", n, c2, e3), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k3 && n) b: {
                    t = k3;
                    x2 = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x2; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x2 = vf(x2), u--;
                    for (; w--; ) {
                      if (t === x2 || null !== x2 && t === x2.alternate) break b;
                      t = vf(t);
                      x2 = vf(x2);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k3 && wf(g2, h2, k3, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k3 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a2, d2))) {
                ne(g2, na, c2, e3);
                break a;
              }
              xa && xa(a2, h2, d2);
              "focusout" === a2 && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a2) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c2, e3);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c2, e3);
            }
            var $a;
            if (ae) b: {
              switch (a2) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a2, c2) && (ba = "onCompositionEnd") : "keydown" === a2 && 229 === c2.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c2.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e3, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a2, null, c2, e3), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c2), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a2, c2) : ke(a2, c2)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e3 = new Ld("onBeforeInput", "beforeinput", null, c2, e3), g2.push({ event: e3, listeners: d2 }), e3.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a2, b, c2) {
        return { instance: a2, listener: b, currentTarget: c2 };
      }
      function oe(a2, b) {
        for (var c2 = b + "Capture", d = []; null !== a2; ) {
          var e = a2, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a2, c2), null != f && d.unshift(tf(a2, f, e)), f = Kb(a2, b), null != f && d.push(tf(a2, f, e)));
          a2 = a2.return;
        }
        return d;
      }
      function vf(a2) {
        if (null === a2) return null;
        do
          a2 = a2.return;
        while (a2 && 5 !== a2.tag);
        return a2 ? a2 : null;
      }
      function wf(a2, b, c2, d, e) {
        for (var f = b._reactName, g = []; null !== c2 && c2 !== d; ) {
          var h = c2, k2 = h.alternate, l = h.stateNode;
          if (null !== k2 && k2 === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k2 = Kb(c2, f), null != k2 && g.unshift(tf(c2, k2, h))) : e || (k2 = Kb(c2, f), null != k2 && g.push(tf(c2, k2, h))));
          c2 = c2.return;
        }
        0 !== g.length && a2.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a2) {
        return ("string" === typeof a2 ? a2 : "" + a2).replace(xf, "\n").replace(yf, "");
      }
      function Af(a2, b, c2) {
        b = zf(b);
        if (zf(a2) !== b && c2) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a2, b) {
        return "textarea" === a2 || "noscript" === a2 || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a2) {
        return Hf.resolve(null).then(a2).catch(If);
      } : Ff;
      function If(a2) {
        setTimeout(function() {
          throw a2;
        });
      }
      function Kf(a2, b) {
        var c2 = b, d = 0;
        do {
          var e = c2.nextSibling;
          a2.removeChild(c2);
          if (e && 8 === e.nodeType) if (c2 = e.data, "/$" === c2) {
            if (0 === d) {
              a2.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c2 && "$?" !== c2 && "$!" !== c2 || d++;
          c2 = e;
        } while (c2);
        bd(b);
      }
      function Lf(a2) {
        for (; null != a2; a2 = a2.nextSibling) {
          var b = a2.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a2.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a2;
      }
      function Mf(a2) {
        a2 = a2.previousSibling;
        for (var b = 0; a2; ) {
          if (8 === a2.nodeType) {
            var c2 = a2.data;
            if ("$" === c2 || "$!" === c2 || "$?" === c2) {
              if (0 === b) return a2;
              b--;
            } else "/$" === c2 && b++;
          }
          a2 = a2.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a2) {
        var b = a2[Of];
        if (b) return b;
        for (var c2 = a2.parentNode; c2; ) {
          if (b = c2[uf] || c2[Of]) {
            c2 = b.alternate;
            if (null !== b.child || null !== c2 && null !== c2.child) for (a2 = Mf(a2); null !== a2; ) {
              if (c2 = a2[Of]) return c2;
              a2 = Mf(a2);
            }
            return b;
          }
          a2 = c2;
          c2 = a2.parentNode;
        }
        return null;
      }
      function Cb(a2) {
        a2 = a2[Of] || a2[uf];
        return !a2 || 5 !== a2.tag && 6 !== a2.tag && 13 !== a2.tag && 3 !== a2.tag ? null : a2;
      }
      function ue(a2) {
        if (5 === a2.tag || 6 === a2.tag) return a2.stateNode;
        throw Error(p(33));
      }
      function Db(a2) {
        return a2[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a2) {
        return { current: a2 };
      }
      function E2(a2) {
        0 > Tf || (a2.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a2, b) {
        Tf++;
        Sf[Tf] = a2.current;
        a2.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a2, b) {
        var c2 = a2.type.contextTypes;
        if (!c2) return Vf;
        var d = a2.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c2) e[f] = b[f];
        d && (a2 = a2.stateNode, a2.__reactInternalMemoizedUnmaskedChildContext = b, a2.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a2) {
        a2 = a2.childContextTypes;
        return null !== a2 && void 0 !== a2;
      }
      function $f() {
        E2(Wf);
        E2(H);
      }
      function ag(a2, b, c2) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c2);
      }
      function bg(a2, b, c2) {
        var d = a2.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c2;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a2) || "Unknown", e));
        return A2({}, c2, d);
      }
      function cg(a2) {
        a2 = (a2 = a2.stateNode) && a2.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a2);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a2, b, c2) {
        var d = a2.stateNode;
        if (!d) throw Error(p(169));
        c2 ? (a2 = bg(a2, b, Xf), d.__reactInternalMemoizedMergedChildContext = a2, E2(Wf), E2(H), G(H, a2)) : E2(Wf);
        G(Wf, c2);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a2) {
        null === eg ? eg = [a2] : eg.push(a2);
      }
      function ig(a2) {
        fg = true;
        hg(a2);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a2 = 0, b = C2;
          try {
            var c2 = eg;
            for (C2 = 1; a2 < c2.length; a2++) {
              var d = c2[a2];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a2 + 1)), ac(fc, jg), e;
          } finally {
            C2 = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a2, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a2;
        ng = b;
      }
      function ug(a2, b, c2) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a2;
        var d = rg;
        a2 = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c2 += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c2 << e | d;
          sg = f + a2;
        } else rg = 1 << f | c2 << e | d, sg = a2;
      }
      function vg(a2) {
        null !== a2.return && (tg(a2, 1), ug(a2, 1, 0));
      }
      function wg(a2) {
        for (; a2 === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a2 === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a2, b) {
        var c2 = Bg(5, null, null, 0);
        c2.elementType = "DELETED";
        c2.stateNode = b;
        c2.return = a2;
        b = a2.deletions;
        null === b ? (a2.deletions = [c2], a2.flags |= 16) : b.push(c2);
      }
      function Cg(a2, b) {
        switch (a2.tag) {
          case 5:
            var c2 = a2.type;
            b = 1 !== b.nodeType || c2.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a2.stateNode = b, xg = a2, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a2.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a2.stateNode = b, xg = a2, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c2 = null !== qg ? { id: rg, overflow: sg } : null, a2.memoizedState = { dehydrated: b, treeContext: c2, retryLane: 1073741824 }, c2 = Bg(18, null, null, 0), c2.stateNode = b, c2.return = a2, a2.child = c2, xg = a2, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a2) {
        return 0 !== (a2.mode & 1) && 0 === (a2.flags & 128);
      }
      function Eg(a2) {
        if (I) {
          var b = yg;
          if (b) {
            var c2 = b;
            if (!Cg(a2, b)) {
              if (Dg(a2)) throw Error(p(418));
              b = Lf(c2.nextSibling);
              var d = xg;
              b && Cg(a2, b) ? Ag(d, c2) : (a2.flags = a2.flags & -4097 | 2, I = false, xg = a2);
            }
          } else {
            if (Dg(a2)) throw Error(p(418));
            a2.flags = a2.flags & -4097 | 2;
            I = false;
            xg = a2;
          }
        }
      }
      function Fg(a2) {
        for (a2 = a2.return; null !== a2 && 5 !== a2.tag && 3 !== a2.tag && 13 !== a2.tag; ) a2 = a2.return;
        xg = a2;
      }
      function Gg(a2) {
        if (a2 !== xg) return false;
        if (!I) return Fg(a2), I = true, false;
        var b;
        (b = 3 !== a2.tag) && !(b = 5 !== a2.tag) && (b = a2.type, b = "head" !== b && "body" !== b && !Ef(a2.type, a2.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a2)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a2, b), b = Lf(b.nextSibling);
        }
        Fg(a2);
        if (13 === a2.tag) {
          a2 = a2.memoizedState;
          a2 = null !== a2 ? a2.dehydrated : null;
          if (!a2) throw Error(p(317));
          a: {
            a2 = a2.nextSibling;
            for (b = 0; a2; ) {
              if (8 === a2.nodeType) {
                var c2 = a2.data;
                if ("/$" === c2) {
                  if (0 === b) {
                    yg = Lf(a2.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c2 && "$!" !== c2 && "$?" !== c2 || b++;
              }
              a2 = a2.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a2.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a2 = yg; a2; ) a2 = Lf(a2.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a2) {
        null === zg ? zg = [a2] : zg.push(a2);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a2, b, c2) {
        a2 = c2.ref;
        if (null !== a2 && "function" !== typeof a2 && "object" !== typeof a2) {
          if (c2._owner) {
            c2 = c2._owner;
            if (c2) {
              if (1 !== c2.tag) throw Error(p(309));
              var d = c2.stateNode;
            }
            if (!d) throw Error(p(147, a2));
            var e = d, f = "" + a2;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a3) {
              var b2 = e.refs;
              null === a3 ? delete b2[f] : b2[f] = a3;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a2) throw Error(p(284));
          if (!c2._owner) throw Error(p(290, a2));
        }
        return a2;
      }
      function Mg(a2, b) {
        a2 = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a2 ? "object with keys {" + Object.keys(b).join(", ") + "}" : a2));
      }
      function Ng(a2) {
        var b = a2._init;
        return b(a2._payload);
      }
      function Og(a2) {
        function b(b2, c3) {
          if (a2) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c3], b2.flags |= 16) : d2.push(c3);
          }
        }
        function c2(c3, d2) {
          if (!a2) return null;
          for (; null !== d2; ) b(c3, d2), d2 = d2.sibling;
          return null;
        }
        function d(a3, b2) {
          for (a3 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a3.set(b2.key, b2) : a3.set(b2.index, b2), b2 = b2.sibling;
          return a3;
        }
        function e(a3, b2) {
          a3 = Pg(a3, b2);
          a3.index = 0;
          a3.sibling = null;
          return a3;
        }
        function f(b2, c3, d2) {
          b2.index = d2;
          if (!a2) return b2.flags |= 1048576, c3;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c3 ? (b2.flags |= 2, c3) : d2;
          b2.flags |= 2;
          return c3;
        }
        function g(b2) {
          a2 && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a3, b2, c3, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c3, a3.mode, d2), b2.return = a3, b2;
          b2 = e(b2, c3);
          b2.return = a3;
          return b2;
        }
        function k2(a3, b2, c3, d2) {
          var f2 = c3.type;
          if (f2 === ya) return m(a3, b2, c3.props.children, d2, c3.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c3.props), d2.ref = Lg(a3, b2, c3), d2.return = a3, d2;
          d2 = Rg(c3.type, c3.key, c3.props, null, a3.mode, d2);
          d2.ref = Lg(a3, b2, c3);
          d2.return = a3;
          return d2;
        }
        function l(a3, b2, c3, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c3.containerInfo || b2.stateNode.implementation !== c3.implementation) return b2 = Sg(c3, a3.mode, d2), b2.return = a3, b2;
          b2 = e(b2, c3.children || []);
          b2.return = a3;
          return b2;
        }
        function m(a3, b2, c3, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c3, a3.mode, d2, f2), b2.return = a3, b2;
          b2 = e(b2, c3);
          b2.return = a3;
          return b2;
        }
        function q(a3, b2, c3) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a3.mode, c3), b2.return = a3, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c3 = Rg(b2.type, b2.key, b2.props, null, a3.mode, c3), c3.ref = Lg(a3, null, b2), c3.return = a3, c3;
              case wa:
                return b2 = Sg(b2, a3.mode, c3), b2.return = a3, b2;
              case Ha:
                var d2 = b2._init;
                return q(a3, d2(b2._payload), c3);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a3.mode, c3, null), b2.return = a3, b2;
            Mg(a3, b2);
          }
          return null;
        }
        function r2(a3, b2, c3, d2) {
          var e3 = null !== b2 ? b2.key : null;
          if ("string" === typeof c3 && "" !== c3 || "number" === typeof c3) return null !== e3 ? null : h(a3, b2, "" + c3, d2);
          if ("object" === typeof c3 && null !== c3) {
            switch (c3.$$typeof) {
              case va:
                return c3.key === e3 ? k2(a3, b2, c3, d2) : null;
              case wa:
                return c3.key === e3 ? l(a3, b2, c3, d2) : null;
              case Ha:
                return e3 = c3._init, r2(
                  a3,
                  b2,
                  e3(c3._payload),
                  d2
                );
            }
            if (eb(c3) || Ka(c3)) return null !== e3 ? null : m(a3, b2, c3, d2, null);
            Mg(a3, c3);
          }
          return null;
        }
        function y2(a3, b2, c3, d2, e3) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a3 = a3.get(c3) || null, h(b2, a3, "" + d2, e3);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a3 = a3.get(null === d2.key ? c3 : d2.key) || null, k2(b2, a3, d2, e3);
              case wa:
                return a3 = a3.get(null === d2.key ? c3 : d2.key) || null, l(b2, a3, d2, e3);
              case Ha:
                var f2 = d2._init;
                return y2(a3, b2, c3, f2(d2._payload), e3);
            }
            if (eb(d2) || Ka(d2)) return a3 = a3.get(c3) || null, m(b2, a3, d2, e3, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e3, g2, h2, k3) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x2 = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x2 = u, u = null) : x2 = u.sibling;
            var n2 = r2(e3, u, h2[w], k3);
            if (null === n2) {
              null === u && (u = x2);
              break;
            }
            a2 && u && null === n2.alternate && b(e3, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x2;
          }
          if (w === h2.length) return c2(e3, u), I && tg(e3, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e3, h2[w], k3), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e3, w);
            return l2;
          }
          for (u = d(e3, u); w < h2.length; w++) x2 = y2(u, e3, w, h2[w], k3), null !== x2 && (a2 && null !== x2.alternate && u.delete(null === x2.key ? w : x2.key), g2 = f(x2, g2, w), null === m2 ? l2 = x2 : m2.sibling = x2, m2 = x2);
          a2 && u.forEach(function(a3) {
            return b(e3, a3);
          });
          I && tg(e3, w);
          return l2;
        }
        function t(e3, g2, h2, k3) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x2 = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x2 = m2, m2 = null) : x2 = m2.sibling;
            var t4 = r2(e3, m2, n2.value, k3);
            if (null === t4) {
              null === m2 && (m2 = x2);
              break;
            }
            a2 && m2 && null === t4.alternate && b(e3, m2);
            g2 = f(t4, g2, w);
            null === u ? l2 = t4 : u.sibling = t4;
            u = t4;
            m2 = x2;
          }
          if (n2.done) return c2(
            e3,
            m2
          ), I && tg(e3, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e3, n2.value, k3), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e3, w);
            return l2;
          }
          for (m2 = d(e3, m2); !n2.done; w++, n2 = h2.next()) n2 = y2(m2, e3, w, n2.value, k3), null !== n2 && (a2 && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a2 && m2.forEach(function(a3) {
            return b(e3, a3);
          });
          I && tg(e3, w);
          return l2;
        }
        function J(a3, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k3 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k3) {
                      k3 = f2.type;
                      if (k3 === ya) {
                        if (7 === l2.tag) {
                          c2(a3, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a3;
                          a3 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l2.type) {
                        c2(a3, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a3, l2, f2);
                        d2.return = a3;
                        a3 = d2;
                        break a;
                      }
                      c2(a3, l2);
                      break;
                    } else b(a3, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a3.mode, h2, f2.key), d2.return = a3, a3 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a3.mode, h2), h2.ref = Lg(a3, d2, f2), h2.return = a3, a3 = h2);
                }
                return g(a3);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c2(a3, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a3;
                      a3 = d2;
                      break a;
                    } else {
                      c2(a3, d2);
                      break;
                    }
                    else b(a3, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a3.mode, h2);
                  d2.return = a3;
                  a3 = d2;
                }
                return g(a3);
              case Ha:
                return l2 = f2._init, J(a3, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a3, d2, f2, h2);
            if (Ka(f2)) return t(a3, d2, f2, h2);
            Mg(a3, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c2(a3, d2.sibling), d2 = e(d2, f2), d2.return = a3, a3 = d2) : (c2(a3, d2), d2 = Qg(f2, a3.mode, h2), d2.return = a3, a3 = d2), g(a3)) : c2(a3, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a2) {
        var b = Wg.current;
        E2(Wg);
        a2._currentValue = b;
      }
      function bh(a2, b, c2) {
        for (; null !== a2; ) {
          var d = a2.alternate;
          (a2.childLanes & b) !== b ? (a2.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a2 === c2) break;
          a2 = a2.return;
        }
      }
      function ch(a2, b) {
        Xg = a2;
        Zg = Yg = null;
        a2 = a2.dependencies;
        null !== a2 && null !== a2.firstContext && (0 !== (a2.lanes & b) && (dh = true), a2.firstContext = null);
      }
      function eh(a2) {
        var b = a2._currentValue;
        if (Zg !== a2) if (a2 = { context: a2, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a2;
          Xg.dependencies = { lanes: 0, firstContext: a2 };
        } else Yg = Yg.next = a2;
        return b;
      }
      var fh = null;
      function gh(a2) {
        null === fh ? fh = [a2] : fh.push(a2);
      }
      function hh(a2, b, c2, d) {
        var e = b.interleaved;
        null === e ? (c2.next = c2, gh(b)) : (c2.next = e.next, e.next = c2);
        b.interleaved = c2;
        return ih(a2, d);
      }
      function ih(a2, b) {
        a2.lanes |= b;
        var c2 = a2.alternate;
        null !== c2 && (c2.lanes |= b);
        c2 = a2;
        for (a2 = a2.return; null !== a2; ) a2.childLanes |= b, c2 = a2.alternate, null !== c2 && (c2.childLanes |= b), c2 = a2, a2 = a2.return;
        return 3 === c2.tag ? c2.stateNode : null;
      }
      var jh = false;
      function kh(a2) {
        a2.updateQueue = { baseState: a2.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a2, b) {
        a2 = a2.updateQueue;
        b.updateQueue === a2 && (b.updateQueue = { baseState: a2.baseState, firstBaseUpdate: a2.firstBaseUpdate, lastBaseUpdate: a2.lastBaseUpdate, shared: a2.shared, effects: a2.effects });
      }
      function mh(a2, b) {
        return { eventTime: a2, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a2, b, c2) {
        var d = a2.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K2 & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a2, c2);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a2, c2);
      }
      function oh(a2, b, c2) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c2 & 4194240))) {
          var d = b.lanes;
          d &= a2.pendingLanes;
          c2 |= d;
          b.lanes = c2;
          Cc(a2, c2);
        }
      }
      function ph(a2, b) {
        var c2 = a2.updateQueue, d = a2.alternate;
        if (null !== d && (d = d.updateQueue, c2 === d)) {
          var e = null, f = null;
          c2 = c2.firstBaseUpdate;
          if (null !== c2) {
            do {
              var g = { eventTime: c2.eventTime, lane: c2.lane, tag: c2.tag, payload: c2.payload, callback: c2.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c2 = c2.next;
            } while (null !== c2);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c2 = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a2.updateQueue = c2;
          return;
        }
        a2 = c2.lastBaseUpdate;
        null === a2 ? c2.firstBaseUpdate = b : a2.next = b;
        c2.lastBaseUpdate = b;
      }
      function qh(a2, b, c2, d) {
        var e = a2.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k2 = h, l = k2.next;
          k2.next = null;
          null === g ? f = l : g.next = l;
          g = k2;
          var m = a2.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k2));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k2 = null;
          h = f;
          do {
            var r2 = h.lane, y2 = h.eventTime;
            if ((d & r2) === r2) {
              null !== m && (m = m.next = {
                eventTime: y2,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a2, t = h;
                r2 = b;
                y2 = c2;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y2, q, r2);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r2 = "function" === typeof n ? n.call(y2, q, r2) : n;
                    if (null === r2 || void 0 === r2) break a;
                    q = A2({}, q, r2);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a2.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
            } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y2, k2 = q) : m = m.next = y2, g |= r2;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
          } while (1);
          null === m && (k2 = q);
          e.baseState = k2;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a2.lanes = g;
          a2.memoizedState = q;
        }
      }
      function sh(a2, b, c2) {
        a2 = b.effects;
        b.effects = null;
        if (null !== a2) for (b = 0; b < a2.length; b++) {
          var d = a2[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c2;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a2) {
        if (a2 === th) throw Error(p(174));
        return a2;
      }
      function yh(a2, b) {
        G(wh, b);
        G(vh, a2);
        G(uh, th);
        a2 = b.nodeType;
        switch (a2) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a2 = 8 === a2 ? b.parentNode : b, b = a2.namespaceURI || null, a2 = a2.tagName, b = lb(b, a2);
        }
        E2(uh);
        G(uh, b);
      }
      function zh() {
        E2(uh);
        E2(vh);
        E2(wh);
      }
      function Ah(a2) {
        xh(wh.current);
        var b = xh(uh.current);
        var c2 = lb(b, a2.type);
        b !== c2 && (G(vh, a2), G(uh, c2));
      }
      function Bh(a2) {
        vh.current === a2 && (E2(uh), E2(vh));
      }
      var L = Uf(0);
      function Ch(a2) {
        for (var b = a2; null !== b; ) {
          if (13 === b.tag) {
            var c2 = b.memoizedState;
            if (null !== c2 && (c2 = c2.dehydrated, null === c2 || "$?" === c2.data || "$!" === c2.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a2) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a2) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a2 = 0; a2 < Dh.length; a2++) Dh[a2]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O2 = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a2, b) {
        if (null === b) return false;
        for (var c2 = 0; c2 < b.length && c2 < a2.length; c2++) if (!He(a2[c2], b[c2])) return false;
        return true;
      }
      function Nh(a2, b, c2, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a2 || null === a2.memoizedState ? Oh : Ph;
        a2 = c2(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O2 = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a2 = c2(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O2 = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a2;
      }
      function Sh() {
        var a2 = 0 !== Kh;
        Kh = 0;
        return a2;
      }
      function Th() {
        var a2 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O2 ? M.memoizedState = O2 = a2 : O2 = O2.next = a2;
        return O2;
      }
      function Uh() {
        if (null === N) {
          var a2 = M.alternate;
          a2 = null !== a2 ? a2.memoizedState : null;
        } else a2 = N.next;
        var b = null === O2 ? M.memoizedState : O2.next;
        if (null !== b) O2 = b, N = a2;
        else {
          if (null === a2) throw Error(p(310));
          N = a2;
          a2 = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O2 ? M.memoizedState = O2 = a2 : O2 = O2.next = a2;
        }
        return O2;
      }
      function Vh(a2, b) {
        return "function" === typeof b ? b(a2) : b;
      }
      function Wh(a2) {
        var b = Uh(), c2 = b.queue;
        if (null === c2) throw Error(p(311));
        c2.lastRenderedReducer = a2;
        var d = N, e = d.baseQueue, f = c2.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c2.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k2 = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k2 && (k2 = k2.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a2(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k2 ? (h = k2 = q, g = d) : k2 = k2.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k2 ? g = d : k2.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k2;
          c2.lastRenderedState = d;
        }
        a2 = c2.interleaved;
        if (null !== a2) {
          e = a2;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a2);
        } else null === e && (c2.lanes = 0);
        return [b.memoizedState, c2.dispatch];
      }
      function Xh(a2) {
        var b = Uh(), c2 = b.queue;
        if (null === c2) throw Error(p(311));
        c2.lastRenderedReducer = a2;
        var d = c2.dispatch, e = c2.pending, f = b.memoizedState;
        if (null !== e) {
          c2.pending = null;
          var g = e = e.next;
          do
            f = a2(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c2.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a2, b) {
        var c2 = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c2, d, a2), [a2]);
        if (d.getSnapshot !== b || f || null !== O2 && O2.memoizedState.tag & 1) {
          c2.flags |= 2048;
          bi(9, ci.bind(null, c2, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c2, b, e);
        }
        return e;
      }
      function di(a2, b, c2) {
        a2.flags |= 16384;
        a2 = { getSnapshot: b, value: c2 };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a2]) : (c2 = b.stores, null === c2 ? b.stores = [a2] : c2.push(a2));
      }
      function ci(a2, b, c2, d) {
        b.value = c2;
        b.getSnapshot = d;
        ei(b) && fi(a2);
      }
      function ai(a2, b, c2) {
        return c2(function() {
          ei(b) && fi(a2);
        });
      }
      function ei(a2) {
        var b = a2.getSnapshot;
        a2 = a2.value;
        try {
          var c2 = b();
          return !He(a2, c2);
        } catch (d) {
          return true;
        }
      }
      function fi(a2) {
        var b = ih(a2, 1);
        null !== b && gi(b, a2, 1, -1);
      }
      function hi(a2) {
        var b = Th();
        "function" === typeof a2 && (a2 = a2());
        b.memoizedState = b.baseState = a2;
        a2 = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a2 };
        b.queue = a2;
        a2 = a2.dispatch = ii.bind(null, M, a2);
        return [b.memoizedState, a2];
      }
      function bi(a2, b, c2, d) {
        a2 = { tag: a2, create: b, destroy: c2, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a2.next = a2) : (c2 = b.lastEffect, null === c2 ? b.lastEffect = a2.next = a2 : (d = c2.next, c2.next = a2, a2.next = d, b.lastEffect = a2));
        return a2;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a2, b, c2, d) {
        var e = Th();
        M.flags |= a2;
        e.memoizedState = bi(1 | b, c2, void 0, void 0 === d ? null : d);
      }
      function li(a2, b, c2, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c2, f, d);
            return;
          }
        }
        M.flags |= a2;
        e.memoizedState = bi(1 | b, c2, f, d);
      }
      function mi(a2, b) {
        return ki(8390656, 8, a2, b);
      }
      function $h(a2, b) {
        return li(2048, 8, a2, b);
      }
      function ni(a2, b) {
        return li(4, 2, a2, b);
      }
      function oi(a2, b) {
        return li(4, 4, a2, b);
      }
      function pi3(a2, b) {
        if ("function" === typeof b) return a2 = a2(), b(a2), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a2 = a2(), b.current = a2, function() {
          b.current = null;
        };
      }
      function qi(a2, b, c2) {
        c2 = null !== c2 && void 0 !== c2 ? c2.concat([a2]) : null;
        return li(4, 4, pi3.bind(null, b, a2), c2);
      }
      function ri() {
      }
      function si(a2, b) {
        var c2 = Uh();
        b = void 0 === b ? null : b;
        var d = c2.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c2.memoizedState = [a2, b];
        return a2;
      }
      function ti(a2, b) {
        var c2 = Uh();
        b = void 0 === b ? null : b;
        var d = c2.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a2 = a2();
        c2.memoizedState = [a2, b];
        return a2;
      }
      function ui(a2, b, c2) {
        if (0 === (Hh & 21)) return a2.baseState && (a2.baseState = false, dh = true), a2.memoizedState = c2;
        He(c2, b) || (c2 = yc(), M.lanes |= c2, rh |= c2, a2.baseState = true);
        return b;
      }
      function vi(a2, b) {
        var c2 = C2;
        C2 = 0 !== c2 && 4 > c2 ? c2 : 4;
        a2(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a2(false), b();
        } finally {
          C2 = c2, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a2, b, c2) {
        var d = yi(a2);
        c2 = { lane: d, action: c2, hasEagerState: false, eagerState: null, next: null };
        if (zi(a2)) Ai(b, c2);
        else if (c2 = hh(a2, b, c2, d), null !== c2) {
          var e = R();
          gi(c2, a2, d, e);
          Bi(c2, b, d);
        }
      }
      function ii(a2, b, c2) {
        var d = yi(a2), e = { lane: d, action: c2, hasEagerState: false, eagerState: null, next: null };
        if (zi(a2)) Ai(b, e);
        else {
          var f = a2.alternate;
          if (0 === a2.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c2);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k2 = b.interleaved;
              null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c2 = hh(a2, b, e, d);
          null !== c2 && (e = R(), gi(c2, a2, d, e), Bi(c2, b, d));
        }
      }
      function zi(a2) {
        var b = a2.alternate;
        return a2 === M || null !== b && b === M;
      }
      function Ai(a2, b) {
        Jh = Ih = true;
        var c2 = a2.pending;
        null === c2 ? b.next = b : (b.next = c2.next, c2.next = b);
        a2.pending = b;
      }
      function Bi(a2, b, c2) {
        if (0 !== (c2 & 4194240)) {
          var d = b.lanes;
          d &= a2.pendingLanes;
          c2 |= d;
          b.lanes = c2;
          Cc(a2, c2);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a2, b) {
        Th().memoizedState = [a2, void 0 === b ? null : b];
        return a2;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a2, b, c2) {
        c2 = null !== c2 && void 0 !== c2 ? c2.concat([a2]) : null;
        return ki(
          4194308,
          4,
          pi3.bind(null, b, a2),
          c2
        );
      }, useLayoutEffect: function(a2, b) {
        return ki(4194308, 4, a2, b);
      }, useInsertionEffect: function(a2, b) {
        return ki(4, 2, a2, b);
      }, useMemo: function(a2, b) {
        var c2 = Th();
        b = void 0 === b ? null : b;
        a2 = a2();
        c2.memoizedState = [a2, b];
        return a2;
      }, useReducer: function(a2, b, c2) {
        var d = Th();
        b = void 0 !== c2 ? c2(b) : b;
        d.memoizedState = d.baseState = b;
        a2 = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a2, lastRenderedState: b };
        d.queue = a2;
        a2 = a2.dispatch = xi.bind(null, M, a2);
        return [d.memoizedState, a2];
      }, useRef: function(a2) {
        var b = Th();
        a2 = { current: a2 };
        return b.memoizedState = a2;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a2) {
        return Th().memoizedState = a2;
      }, useTransition: function() {
        var a2 = hi(false), b = a2[0];
        a2 = vi.bind(null, a2[1]);
        Th().memoizedState = a2;
        return [b, a2];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a2, b, c2) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c2) throw Error(p(407));
          c2 = c2();
        } else {
          c2 = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c2);
        }
        e.memoizedState = c2;
        var f = { value: c2, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a2
        ), [a2]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c2, b), void 0, null);
        return c2;
      }, useId: function() {
        var a2 = Th(), b = Q.identifierPrefix;
        if (I) {
          var c2 = sg;
          var d = rg;
          c2 = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c2;
          b = ":" + b + "R" + c2;
          c2 = Kh++;
          0 < c2 && (b += "H" + c2.toString(32));
          b += ":";
        } else c2 = Lh++, b = ":" + b + "r" + c2.toString(32) + ":";
        return a2.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a2) {
          var b = Uh();
          return ui(b, N.memoizedState, a2);
        },
        useTransition: function() {
          var a2 = Wh(Vh)[0], b = Uh().memoizedState;
          return [a2, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a2) {
        var b = Uh();
        return null === N ? b.memoizedState = a2 : ui(b, N.memoizedState, a2);
      }, useTransition: function() {
        var a2 = Xh(Vh)[0], b = Uh().memoizedState;
        return [a2, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a2, b) {
        if (a2 && a2.defaultProps) {
          b = A2({}, b);
          a2 = a2.defaultProps;
          for (var c2 in a2) void 0 === b[c2] && (b[c2] = a2[c2]);
          return b;
        }
        return b;
      }
      function Di(a2, b, c2, d) {
        b = a2.memoizedState;
        c2 = c2(d, b);
        c2 = null === c2 || void 0 === c2 ? b : A2({}, b, c2);
        a2.memoizedState = c2;
        0 === a2.lanes && (a2.updateQueue.baseState = c2);
      }
      var Ei = { isMounted: function(a2) {
        return (a2 = a2._reactInternals) ? Vb(a2) === a2 : false;
      }, enqueueSetState: function(a2, b, c2) {
        a2 = a2._reactInternals;
        var d = R(), e = yi(a2), f = mh(d, e);
        f.payload = b;
        void 0 !== c2 && null !== c2 && (f.callback = c2);
        b = nh(a2, f, e);
        null !== b && (gi(b, a2, e, d), oh(b, a2, e));
      }, enqueueReplaceState: function(a2, b, c2) {
        a2 = a2._reactInternals;
        var d = R(), e = yi(a2), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c2 && null !== c2 && (f.callback = c2);
        b = nh(a2, f, e);
        null !== b && (gi(b, a2, e, d), oh(b, a2, e));
      }, enqueueForceUpdate: function(a2, b) {
        a2 = a2._reactInternals;
        var c2 = R(), d = yi(a2), e = mh(c2, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a2, e, d);
        null !== b && (gi(b, a2, d, c2), oh(b, a2, d));
      } };
      function Fi(a2, b, c2, d, e, f, g) {
        a2 = a2.stateNode;
        return "function" === typeof a2.shouldComponentUpdate ? a2.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c2, d) || !Ie(e, f) : true;
      }
      function Gi(a2, b, c2) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a2, e) : Vf);
        b = new b(c2, f);
        a2.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a2.stateNode = b;
        b._reactInternals = a2;
        d && (a2 = a2.stateNode, a2.__reactInternalMemoizedUnmaskedChildContext = e, a2.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a2, b, c2, d) {
        a2 = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c2, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c2, d);
        b.state !== a2 && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a2, b, c2, d) {
        var e = a2.stateNode;
        e.props = c2;
        e.state = a2.memoizedState;
        e.refs = {};
        kh(a2);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a2, f));
        e.state = a2.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a2, b, f, c2), e.state = a2.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a2, c2, e, d), e.state = a2.memoizedState);
        "function" === typeof e.componentDidMount && (a2.flags |= 4194308);
      }
      function Ji(a2, b) {
        try {
          var c2 = "", d = b;
          do
            c2 += Pa(d), d = d.return;
          while (d);
          var e = c2;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a2, source: b, stack: e, digest: null };
      }
      function Ki(a2, b, c2) {
        return { value: a2, source: null, stack: null != c2 ? c2 : null, digest: null != b ? b : null };
      }
      function Li(a2, b) {
        try {
          console.error(b.value);
        } catch (c2) {
          setTimeout(function() {
            throw c2;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a2, b, c2) {
        c2 = mh(-1, c2);
        c2.tag = 3;
        c2.payload = { element: null };
        var d = b.value;
        c2.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a2, b);
        };
        return c2;
      }
      function Qi(a2, b, c2) {
        c2 = mh(-1, c2);
        c2.tag = 3;
        var d = a2.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c2.payload = function() {
            return d(e);
          };
          c2.callback = function() {
            Li(a2, b);
          };
        }
        var f = a2.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c2.callback = function() {
          Li(a2, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c3 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c3 ? c3 : "" });
        });
        return c2;
      }
      function Si(a2, b, c2) {
        var d = a2.pingCache;
        if (null === d) {
          d = a2.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c2) || (e.add(c2), a2 = Ti.bind(null, a2, b, c2), b.then(a2, a2));
      }
      function Ui(a2) {
        do {
          var b;
          if (b = 13 === a2.tag) b = a2.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a2;
          a2 = a2.return;
        } while (null !== a2);
        return null;
      }
      function Vi(a2, b, c2, d, e) {
        if (0 === (a2.mode & 1)) return a2 === b ? a2.flags |= 65536 : (a2.flags |= 128, c2.flags |= 131072, c2.flags &= -52805, 1 === c2.tag && (null === c2.alternate ? c2.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c2, b, 1))), c2.lanes |= 1), a2;
        a2.flags |= 65536;
        a2.lanes = e;
        return a2;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a2, b, c2, d) {
        b.child = null === a2 ? Vg(b, null, c2, d) : Ug(b, a2.child, c2, d);
      }
      function Yi(a2, b, c2, d, e) {
        c2 = c2.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a2, b, c2, d, f, e);
        c2 = Sh();
        if (null !== a2 && !dh) return b.updateQueue = a2.updateQueue, b.flags &= -2053, a2.lanes &= ~e, Zi(a2, b, e);
        I && c2 && vg(b);
        b.flags |= 1;
        Xi(a2, b, d, e);
        return b.child;
      }
      function $i(a2, b, c2, d, e) {
        if (null === a2) {
          var f = c2.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c2.compare && void 0 === c2.defaultProps) return b.tag = 15, b.type = f, bj(a2, b, f, d, e);
          a2 = Rg(c2.type, null, d, b, b.mode, e);
          a2.ref = b.ref;
          a2.return = b;
          return b.child = a2;
        }
        f = a2.child;
        if (0 === (a2.lanes & e)) {
          var g = f.memoizedProps;
          c2 = c2.compare;
          c2 = null !== c2 ? c2 : Ie;
          if (c2(g, d) && a2.ref === b.ref) return Zi(a2, b, e);
        }
        b.flags |= 1;
        a2 = Pg(f, d);
        a2.ref = b.ref;
        a2.return = b;
        return b.child = a2;
      }
      function bj(a2, b, c2, d, e) {
        if (null !== a2) {
          var f = a2.memoizedProps;
          if (Ie(f, d) && a2.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a2.lanes & e)) 0 !== (a2.flags & 131072) && (dh = true);
          else return b.lanes = a2.lanes, Zi(a2, b, e);
        }
        return cj(a2, b, c2, d, e);
      }
      function dj(a2, b, c2) {
        var d = b.pendingProps, e = d.children, f = null !== a2 ? a2.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c2;
        else {
          if (0 === (c2 & 1073741824)) return a2 = null !== f ? f.baseLanes | c2 : c2, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a2, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a2, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c2;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c2, b.memoizedState = null) : d = c2, G(ej, fj), fj |= d;
        Xi(a2, b, e, c2);
        return b.child;
      }
      function gj(a2, b) {
        var c2 = b.ref;
        if (null === a2 && null !== c2 || null !== a2 && a2.ref !== c2) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a2, b, c2, d, e) {
        var f = Zf(c2) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c2 = Nh(a2, b, c2, d, f, e);
        d = Sh();
        if (null !== a2 && !dh) return b.updateQueue = a2.updateQueue, b.flags &= -2053, a2.lanes &= ~e, Zi(a2, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a2, b, c2, e);
        return b.child;
      }
      function hj(a2, b, c2, d, e) {
        if (Zf(c2)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a2, b), Gi(b, c2, d), Ii(b, c2, d, e), d = true;
        else if (null === a2) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k2 = g.context, l = c2.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c2) ? Xf : H.current, l = Yf(b, l));
          var m = c2.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l) && Hi(b, g, d, l);
          jh = false;
          var r2 = b.memoizedState;
          g.state = r2;
          qh(b, d, g, e);
          k2 = b.memoizedState;
          h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m && (Di(b, c2, m, d), k2 = b.memoizedState), (h = jh || Fi(b, c2, h, d, r2, k2, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a2, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r2 = g.context;
          k2 = c2.contextType;
          "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c2) ? Xf : H.current, k2 = Yf(b, k2));
          var y2 = c2.getDerivedStateFromProps;
          (m = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r2 !== k2) && Hi(b, g, d, k2);
          jh = false;
          r2 = b.memoizedState;
          g.state = r2;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r2 !== n || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c2, y2, d), n = b.memoizedState), (l = jh || Fi(b, c2, l, d, r2, n, k2) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a2.memoizedProps && r2 === a2.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a2.memoizedProps && r2 === a2.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k2, d = l) : ("function" !== typeof g.componentDidUpdate || h === a2.memoizedProps && r2 === a2.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a2.memoizedProps && r2 === a2.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a2, b, c2, d, f, e);
      }
      function jj(a2, b, c2, d, e, f) {
        gj(a2, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c2, false), Zi(a2, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c2.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a2 && g ? (b.child = Ug(b, a2.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a2, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c2, true);
        return b.child;
      }
      function kj(a2) {
        var b = a2.stateNode;
        b.pendingContext ? ag(a2, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a2, b.context, false);
        yh(a2, b.containerInfo);
      }
      function lj(a2, b, c2, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a2, b, c2, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a2) {
        return { baseLanes: a2, cachePool: null, transitions: null };
      }
      function oj(a2, b, c2) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a2 && null === a2.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a2 || null !== a2.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a2) {
          Eg(b);
          a2 = b.memoizedState;
          if (null !== a2 && (a2 = a2.dehydrated, null !== a2)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a2.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a2 = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a2 = Tg(a2, d, c2, null), f.return = b, a2.return = b, f.sibling = a2, b.child = f, b.child.memoizedState = nj(c2), b.memoizedState = mj, a2) : qj(b, g);
        }
        e = a2.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a2, b, g, d, h, e, c2);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a2.child;
          h = e.sibling;
          var k2 = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c2, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a2.child.memoizedState;
          g = null === g ? nj(c2) : { baseLanes: g.baseLanes | c2, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a2.childLanes & ~c2;
          b.memoizedState = mj;
          return d;
        }
        f = a2.child;
        a2 = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c2);
        d.return = b;
        d.sibling = null;
        null !== a2 && (c2 = b.deletions, null === c2 ? (b.deletions = [a2], b.flags |= 16) : c2.push(a2));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a2, b) {
        b = pj({ mode: "visible", children: b }, a2.mode, 0, null);
        b.return = a2;
        return a2.child = b;
      }
      function sj(a2, b, c2, d) {
        null !== d && Jg(d);
        Ug(b, a2.child, null, c2);
        a2 = qj(b, b.pendingProps.children);
        a2.flags |= 2;
        b.memoizedState = null;
        return a2;
      }
      function rj(a2, b, c2, d, e, f, g) {
        if (c2) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a2, b, g, d);
          if (null !== b.memoizedState) return b.child = a2.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a2.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a2, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a2, b, g, d);
        }
        h = 0 !== (g & a2.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a2, e), gi(d, a2, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a2, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a2.child, b = uj.bind(null, a2), e._reactRetry = b, null;
        a2 = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a2 && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a2.id, sg = a2.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a2, b, c2) {
        a2.lanes |= b;
        var d = a2.alternate;
        null !== d && (d.lanes |= b);
        bh(a2.return, b, c2);
      }
      function wj(a2, b, c2, d, e) {
        var f = a2.memoizedState;
        null === f ? a2.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c2, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c2, f.tailMode = e);
      }
      function xj(a2, b, c2) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a2, b, d.children, c2);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a2 && 0 !== (a2.flags & 128)) a: for (a2 = b.child; null !== a2; ) {
            if (13 === a2.tag) null !== a2.memoizedState && vj(a2, c2, b);
            else if (19 === a2.tag) vj(a2, c2, b);
            else if (null !== a2.child) {
              a2.child.return = a2;
              a2 = a2.child;
              continue;
            }
            if (a2 === b) break a;
            for (; null === a2.sibling; ) {
              if (null === a2.return || a2.return === b) break a;
              a2 = a2.return;
            }
            a2.sibling.return = a2.return;
            a2 = a2.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c2 = b.child;
            for (e = null; null !== c2; ) a2 = c2.alternate, null !== a2 && null === Ch(a2) && (e = c2), c2 = c2.sibling;
            c2 = e;
            null === c2 ? (e = b.child, b.child = null) : (e = c2.sibling, c2.sibling = null);
            wj(b, false, e, c2, f);
            break;
          case "backwards":
            c2 = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a2 = e.alternate;
              if (null !== a2 && null === Ch(a2)) {
                b.child = e;
                break;
              }
              a2 = e.sibling;
              e.sibling = c2;
              c2 = e;
              e = a2;
            }
            wj(b, true, c2, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a2, b) {
        0 === (b.mode & 1) && null !== a2 && (a2.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a2, b, c2) {
        null !== a2 && (b.dependencies = a2.dependencies);
        rh |= b.lanes;
        if (0 === (c2 & b.childLanes)) return null;
        if (null !== a2 && b.child !== a2.child) throw Error(p(153));
        if (null !== b.child) {
          a2 = b.child;
          c2 = Pg(a2, a2.pendingProps);
          b.child = c2;
          for (c2.return = b; null !== a2.sibling; ) a2 = a2.sibling, c2 = c2.sibling = Pg(a2, a2.pendingProps), c2.return = b;
          c2.sibling = null;
        }
        return b.child;
      }
      function yj(a2, b, c2) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c2 & b.child.childLanes)) return oj(a2, b, c2);
              G(L, L.current & 1);
              a2 = Zi(a2, b, c2);
              return null !== a2 ? a2.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c2 & b.childLanes);
            if (0 !== (a2.flags & 128)) {
              if (d) return xj(a2, b, c2);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a2, b, c2);
        }
        return Zi(a2, b, c2);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a2, b) {
        for (var c2 = b.child; null !== c2; ) {
          if (5 === c2.tag || 6 === c2.tag) a2.appendChild(c2.stateNode);
          else if (4 !== c2.tag && null !== c2.child) {
            c2.child.return = c2;
            c2 = c2.child;
            continue;
          }
          if (c2 === b) break;
          for (; null === c2.sibling; ) {
            if (null === c2.return || c2.return === b) return;
            c2 = c2.return;
          }
          c2.sibling.return = c2.return;
          c2 = c2.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a2, b, c2, d) {
        var e = a2.memoizedProps;
        if (e !== d) {
          a2 = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c2) {
            case "input":
              e = Ya(a2, e);
              d = Ya(a2, d);
              f = [];
              break;
            case "select":
              e = A2({}, e, { value: void 0 });
              d = A2({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a2, e);
              d = gb(a2, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a2.onclick = Bf);
          }
          ub(c2, d);
          var g;
          c2 = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c2 || (c2 = {}), c2[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k2 = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k2 !== h && (null != k2 || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c2 || (c2 = {}), c2[g] = "");
              for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c2 || (c2 = {}), c2[g] = k2[g]);
            } else c2 || (f || (f = []), f.push(
              l,
              c2
            )), c2 = k2;
            else "dangerouslySetInnerHTML" === l ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f = f || []).push(l, k2)) : "children" === l ? "string" !== typeof k2 && "number" !== typeof k2 || (f = f || []).push(l, "" + k2) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k2 && "onScroll" === l && D2("scroll", a2), f || h === k2 || (f = [])) : (f = f || []).push(l, k2));
          }
          c2 && (f = f || []).push("style", c2);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a2, b, c2, d) {
        c2 !== d && (b.flags |= 4);
      };
      function Dj(a2, b) {
        if (!I) switch (a2.tailMode) {
          case "hidden":
            b = a2.tail;
            for (var c2 = null; null !== b; ) null !== b.alternate && (c2 = b), b = b.sibling;
            null === c2 ? a2.tail = null : c2.sibling = null;
            break;
          case "collapsed":
            c2 = a2.tail;
            for (var d = null; null !== c2; ) null !== c2.alternate && (d = c2), c2 = c2.sibling;
            null === d ? b || null === a2.tail ? a2.tail = null : a2.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a2) {
        var b = null !== a2.alternate && a2.alternate.child === a2.child, c2 = 0, d = 0;
        if (b) for (var e = a2.child; null !== e; ) c2 |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a2, e = e.sibling;
        else for (e = a2.child; null !== e; ) c2 |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a2, e = e.sibling;
        a2.subtreeFlags |= d;
        a2.childLanes = c2;
        return b;
      }
      function Ej(a2, b, c2) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E2(Wf);
            E2(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a2 || null === a2.child) Gg(b) ? b.flags |= 4 : null === a2 || a2.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a2, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c2 = b.type;
            if (null !== a2 && null != b.stateNode) Bj(a2, b, c2, d, e), a2.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a2 = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c2 = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a2 = 0 !== (b.mode & 1);
                switch (c2) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D2(lf[e], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D2("invalid", d);
                }
                ub(c2, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a2), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a2
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D2("scroll", d);
                }
                switch (c2) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a2 && (a2 = kb(c2));
                "http://www.w3.org/1999/xhtml" === a2 ? "script" === c2 ? (a2 = g.createElement("div"), a2.innerHTML = "<script><\/script>", a2 = a2.removeChild(a2.firstChild)) : "string" === typeof d.is ? a2 = g.createElement(c2, { is: d.is }) : (a2 = g.createElement(c2), "select" === c2 && (g = a2, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a2 = g.createElementNS(a2, c2);
                a2[Of] = b;
                a2[Pf] = d;
                zj(a2, b, false, false);
                b.stateNode = a2;
                a: {
                  g = vb(c2, d);
                  switch (c2) {
                    case "dialog":
                      D2("cancel", a2);
                      D2("close", a2);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a2);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D2(lf[e], a2);
                      e = d;
                      break;
                    case "source":
                      D2("error", a2);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a2
                      );
                      D2("load", a2);
                      e = d;
                      break;
                    case "details":
                      D2("toggle", a2);
                      e = d;
                      break;
                    case "input":
                      Za(a2, d);
                      e = Ya(a2, d);
                      D2("invalid", a2);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a2._wrapperState = { wasMultiple: !!d.multiple };
                      e = A2({}, d, { value: void 0 });
                      D2("invalid", a2);
                      break;
                    case "textarea":
                      hb(a2, d);
                      e = gb(a2, d);
                      D2("invalid", a2);
                      break;
                    default:
                      e = d;
                  }
                  ub(c2, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k2 = h[f];
                    "style" === f ? sb(a2, k2) : "dangerouslySetInnerHTML" === f ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a2, k2)) : "children" === f ? "string" === typeof k2 ? ("textarea" !== c2 || "" !== k2) && ob(a2, k2) : "number" === typeof k2 && ob(a2, "" + k2) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k2 && "onScroll" === f && D2("scroll", a2) : null != k2 && ta(a2, f, k2, g));
                  }
                  switch (c2) {
                    case "input":
                      Va(a2);
                      db(a2, d, false);
                      break;
                    case "textarea":
                      Va(a2);
                      jb(a2);
                      break;
                    case "option":
                      null != d.value && a2.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a2.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a2, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a2,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a2.onclick = Bf);
                  }
                  switch (c2) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a2 && null != b.stateNode) Cj(a2, b, a2.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c2 = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c2 = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c2) {
                  if (a2 = xg, null !== a2) switch (a2.tag) {
                    case 3:
                      Af(d.nodeValue, c2, 0 !== (a2.mode & 1));
                      break;
                    case 5:
                      true !== a2.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c2, 0 !== (a2.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c2.nodeType ? c2 : c2.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E2(L);
            d = b.memoizedState;
            if (null === a2 || null !== a2.memoizedState && null !== a2.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a2) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c2, b;
            d = null !== d;
            d !== (null !== a2 && null !== a2.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a2 || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a2, b), null === a2 && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E2(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a2 && 0 !== (a2.flags & 128)) for (a2 = b.child; null !== a2; ) {
                g = Ch(a2);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c2;
                  for (c2 = b.child; null !== c2; ) f = c2, a2 = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a2, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a2 = g.dependencies, f.dependencies = null === a2 ? null : { lanes: a2.lanes, firstContext: a2.firstContext }), c2 = c2.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a2 = a2.sibling;
              }
              null !== f.tail && B2() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a2 = Ch(g), null !== a2) {
                if (b.flags |= 128, d = true, c2 = a2.updateQueue, null !== c2 && (b.updateQueue = c2, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B2() - f.renderingStartTime > Gj && 1073741824 !== c2 && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c2 = f.last, null !== c2 ? c2.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B2(), b.sibling = null, c2 = L.current, G(L, d ? c2 & 1 | 2 : c2 & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a2 && null !== a2.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a2, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a2 = b.flags, a2 & 65536 ? (b.flags = a2 & -65537 | 128, b) : null;
          case 3:
            return zh(), E2(Wf), E2(H), Eh(), a2 = b.flags, 0 !== (a2 & 65536) && 0 === (a2 & 128) ? (b.flags = a2 & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E2(L);
            a2 = b.memoizedState;
            if (null !== a2 && null !== a2.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a2 = b.flags;
            return a2 & 65536 ? (b.flags = a2 & -65537 | 128, b) : null;
          case 19:
            return E2(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a2, b) {
        var c2 = a2.ref;
        if (null !== c2) if ("function" === typeof c2) try {
          c2(null);
        } catch (d) {
          W(a2, b, d);
        }
        else c2.current = null;
      }
      function Mj(a2, b, c2) {
        try {
          c2();
        } catch (d) {
          W(a2, b, d);
        }
      }
      var Nj = false;
      function Oj(a2, b) {
        Cf = dd;
        a2 = Me();
        if (Ne(a2)) {
          if ("selectionStart" in a2) var c2 = { start: a2.selectionStart, end: a2.selectionEnd };
          else a: {
            c2 = (c2 = a2.ownerDocument) && c2.defaultView || window;
            var d = c2.getSelection && c2.getSelection();
            if (d && 0 !== d.rangeCount) {
              c2 = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c2.nodeType, f.nodeType;
              } catch (F) {
                c2 = null;
                break a;
              }
              var g = 0, h = -1, k2 = -1, l = 0, m = 0, q = a2, r2 = null;
              b: for (; ; ) {
                for (var y2; ; ) {
                  q !== c2 || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k2 = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y2 = q.firstChild)) break;
                  r2 = q;
                  q = y2;
                }
                for (; ; ) {
                  if (q === a2) break b;
                  r2 === c2 && ++l === e && (h = g);
                  r2 === f && ++m === d && (k2 = g);
                  if (null !== (y2 = q.nextSibling)) break;
                  q = r2;
                  r2 = q.parentNode;
                }
                q = y2;
              }
              c2 = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
            } else c2 = null;
          }
          c2 = c2 || { start: 0, end: 0 };
        } else c2 = null;
        Df = { focusedElem: a2, selectionRange: c2 };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a2 = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a2) a2.return = b, V = a2;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x2 = b.stateNode, w = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x2.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a2 = b.sibling;
          if (null !== a2) {
            a2.return = b.return;
            V = a2;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a2, b, c2) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a2) === a2) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c2, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a2, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c2 = b = b.next;
          do {
            if ((c2.tag & a2) === a2) {
              var d = c2.create;
              c2.destroy = d();
            }
            c2 = c2.next;
          } while (c2 !== b);
        }
      }
      function Rj(a2) {
        var b = a2.ref;
        if (null !== b) {
          var c2 = a2.stateNode;
          switch (a2.tag) {
            case 5:
              a2 = c2;
              break;
            default:
              a2 = c2;
          }
          "function" === typeof b ? b(a2) : b.current = a2;
        }
      }
      function Sj(a2) {
        var b = a2.alternate;
        null !== b && (a2.alternate = null, Sj(b));
        a2.child = null;
        a2.deletions = null;
        a2.sibling = null;
        5 === a2.tag && (b = a2.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a2.stateNode = null;
        a2.return = null;
        a2.dependencies = null;
        a2.memoizedProps = null;
        a2.memoizedState = null;
        a2.pendingProps = null;
        a2.stateNode = null;
        a2.updateQueue = null;
      }
      function Tj(a2) {
        return 5 === a2.tag || 3 === a2.tag || 4 === a2.tag;
      }
      function Uj(a2) {
        a: for (; ; ) {
          for (; null === a2.sibling; ) {
            if (null === a2.return || Tj(a2.return)) return null;
            a2 = a2.return;
          }
          a2.sibling.return = a2.return;
          for (a2 = a2.sibling; 5 !== a2.tag && 6 !== a2.tag && 18 !== a2.tag; ) {
            if (a2.flags & 2) continue a;
            if (null === a2.child || 4 === a2.tag) continue a;
            else a2.child.return = a2, a2 = a2.child;
          }
          if (!(a2.flags & 2)) return a2.stateNode;
        }
      }
      function Vj(a2, b, c2) {
        var d = a2.tag;
        if (5 === d || 6 === d) a2 = a2.stateNode, b ? 8 === c2.nodeType ? c2.parentNode.insertBefore(a2, b) : c2.insertBefore(a2, b) : (8 === c2.nodeType ? (b = c2.parentNode, b.insertBefore(a2, c2)) : (b = c2, b.appendChild(a2)), c2 = c2._reactRootContainer, null !== c2 && void 0 !== c2 || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a2 = a2.child, null !== a2)) for (Vj(a2, b, c2), a2 = a2.sibling; null !== a2; ) Vj(a2, b, c2), a2 = a2.sibling;
      }
      function Wj(a2, b, c2) {
        var d = a2.tag;
        if (5 === d || 6 === d) a2 = a2.stateNode, b ? c2.insertBefore(a2, b) : c2.appendChild(a2);
        else if (4 !== d && (a2 = a2.child, null !== a2)) for (Wj(a2, b, c2), a2 = a2.sibling; null !== a2; ) Wj(a2, b, c2), a2 = a2.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a2, b, c2) {
        for (c2 = c2.child; null !== c2; ) Zj(a2, b, c2), c2 = c2.sibling;
      }
      function Zj(a2, b, c2) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c2);
        } catch (h) {
        }
        switch (c2.tag) {
          case 5:
            U || Lj(c2, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a2, b, c2);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a2 = X, c2 = c2.stateNode, 8 === a2.nodeType ? a2.parentNode.removeChild(c2) : a2.removeChild(c2)) : X.removeChild(c2.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a2 = X, c2 = c2.stateNode, 8 === a2.nodeType ? Kf(a2.parentNode, c2) : 1 === a2.nodeType && Kf(a2, c2), bd(a2)) : Kf(X, c2.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c2.stateNode.containerInfo;
            Xj = true;
            Yj(a2, b, c2);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c2.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c2, b, g) : 0 !== (f & 4) && Mj(c2, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a2, b, c2);
            break;
          case 1:
            if (!U && (Lj(c2, b), d = c2.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c2.memoizedProps, d.state = c2.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c2, b, h);
            }
            Yj(a2, b, c2);
            break;
          case 21:
            Yj(a2, b, c2);
            break;
          case 22:
            c2.mode & 1 ? (U = (d = U) || null !== c2.memoizedState, Yj(a2, b, c2), U = d) : Yj(a2, b, c2);
            break;
          default:
            Yj(a2, b, c2);
        }
      }
      function ak(a2) {
        var b = a2.updateQueue;
        if (null !== b) {
          a2.updateQueue = null;
          var c2 = a2.stateNode;
          null === c2 && (c2 = a2.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a2, b2);
            c2.has(b2) || (c2.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a2, b) {
        var c2 = b.deletions;
        if (null !== c2) for (var d = 0; d < c2.length; d++) {
          var e = c2[d];
          try {
            var f = a2, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k2 = e.alternate;
            null !== k2 && (k2.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a2), b = b.sibling;
      }
      function dk(a2, b) {
        var c2 = a2.alternate, d = a2.flags;
        switch (a2.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a2);
            ek(a2);
            if (d & 4) {
              try {
                Pj(3, a2, a2.return), Qj(3, a2);
              } catch (t) {
                W(a2, a2.return, t);
              }
              try {
                Pj(5, a2, a2.return);
              } catch (t) {
                W(a2, a2.return, t);
              }
            }
            break;
          case 1:
            ck(b, a2);
            ek(a2);
            d & 512 && null !== c2 && Lj(c2, c2.return);
            break;
          case 5:
            ck(b, a2);
            ek(a2);
            d & 512 && null !== c2 && Lj(c2, c2.return);
            if (a2.flags & 32) {
              var e = a2.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a2, a2.return, t);
              }
            }
            if (d & 4 && (e = a2.stateNode, null != e)) {
              var f = a2.memoizedProps, g = null !== c2 ? c2.memoizedProps : f, h = a2.type, k2 = a2.updateQueue;
              a2.updateQueue = null;
              if (null !== k2) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k2.length; g += 2) {
                  var m = k2[g], q = k2[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r2 = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y2 = f.value;
                    null != y2 ? fb(e, !!f.multiple, y2, false) : r2 !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a2, a2.return, t);
              }
            }
            break;
          case 6:
            ck(b, a2);
            ek(a2);
            if (d & 4) {
              if (null === a2.stateNode) throw Error(p(162));
              e = a2.stateNode;
              f = a2.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a2, a2.return, t);
              }
            }
            break;
          case 3:
            ck(b, a2);
            ek(a2);
            if (d & 4 && null !== c2 && c2.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a2, a2.return, t);
            }
            break;
          case 4:
            ck(b, a2);
            ek(a2);
            break;
          case 13:
            ck(b, a2);
            ek(a2);
            e = a2.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B2()));
            d & 4 && ak(a2);
            break;
          case 22:
            m = null !== c2 && null !== c2.memoizedState;
            a2.mode & 1 ? (U = (l = U) || m, ck(b, a2), U = l) : ck(b, a2);
            ek(a2);
            if (d & 8192) {
              l = null !== a2.memoizedState;
              if ((a2.stateNode.isHidden = l) && !m && 0 !== (a2.mode & 1)) for (V = a2, m = a2.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r2 = V;
                  y2 = r2.child;
                  switch (r2.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r2, r2.return);
                      break;
                    case 1:
                      Lj(r2, r2.return);
                      var n = r2.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r2;
                        c2 = r2.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c2, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r2, r2.return);
                      break;
                    case 22:
                      if (null !== r2.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y2 ? (y2.return = r2, V = y2) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a2; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k2 = q.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W(a2, a2.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a2, a2.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a2) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a2) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a2) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a2);
            ek(a2);
            d & 4 && ak(a2);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a2
            ), ek(a2);
        }
      }
      function ek(a2) {
        var b = a2.flags;
        if (b & 2) {
          try {
            a: {
              for (var c2 = a2.return; null !== c2; ) {
                if (Tj(c2)) {
                  var d = c2;
                  break a;
                }
                c2 = c2.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a2);
                Wj(a2, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a2);
                Vj(a2, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k2) {
            W(a2, a2.return, k2);
          }
          a2.flags &= -3;
        }
        b & 4096 && (a2.flags &= -4097);
      }
      function hk(a2, b, c2) {
        V = a2;
        ik(a2, b, c2);
      }
      function ik(a2, b, c2) {
        for (var d = 0 !== (a2.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k2) && !l) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c2), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a2, b, c2);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a2, b, c2);
        }
      }
      function kk(a2) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c2 = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c2) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c2.memoizedProps : Ci(b.type, c2.memoizedProps);
                    d.componentDidUpdate(e, c2.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c2 = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c2 = b.child.stateNode;
                        break;
                      case 1:
                        c2 = b.child.stateNode;
                    }
                    sh(b, g, c2);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c2 && b.flags & 4) {
                    c2 = h;
                    var k2 = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k2.autoFocus && c2.focus();
                        break;
                      case "img":
                        k2.src && (c2.src = k2.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r2) {
              W(b, b.return, r2);
            }
          }
          if (b === a2) {
            V = null;
            break;
          }
          c2 = b.sibling;
          if (null !== c2) {
            c2.return = b.return;
            V = c2;
            break;
          }
          V = b.return;
        }
      }
      function gk(a2) {
        for (; null !== V; ) {
          var b = V;
          if (b === a2) {
            V = null;
            break;
          }
          var c2 = b.sibling;
          if (null !== c2) {
            c2.return = b.return;
            V = c2;
            break;
          }
          V = b.return;
        }
      }
      function jk(a2) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c2 = b.return;
                try {
                  Qj(4, b);
                } catch (k2) {
                  W(b, c2, k2);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k2) {
                    W(b, e, k2);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k2) {
                  W(b, f, k2);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k2) {
                  W(b, g, k2);
                }
            }
          } catch (k2) {
            W(b, b.return, k2);
          }
          if (b === a2) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K2 = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K2 & 6) ? B2() : -1 !== Ak ? Ak : Ak = B2();
      }
      function yi(a2) {
        if (0 === (a2.mode & 1)) return 1;
        if (0 !== (K2 & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a2 = C2;
        if (0 !== a2) return a2;
        a2 = window.event;
        a2 = void 0 === a2 ? 16 : jd(a2.type);
        return a2;
      }
      function gi(a2, b, c2, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a2, c2, d);
        if (0 === (K2 & 2) || a2 !== Q) a2 === Q && (0 === (K2 & 2) && (qk |= c2), 4 === T && Ck(a2, Z)), Dk(a2, d), 1 === c2 && 0 === K2 && 0 === (b.mode & 1) && (Gj = B2() + 500, fg && jg());
      }
      function Dk(a2, b) {
        var c2 = a2.callbackNode;
        wc(a2, b);
        var d = uc(a2, a2 === Q ? Z : 0);
        if (0 === d) null !== c2 && bc(c2), a2.callbackNode = null, a2.callbackPriority = 0;
        else if (b = d & -d, a2.callbackPriority !== b) {
          null != c2 && bc(c2);
          if (1 === b) 0 === a2.tag ? ig(Ek.bind(null, a2)) : hg(Ek.bind(null, a2)), Jf(function() {
            0 === (K2 & 6) && jg();
          }), c2 = null;
          else {
            switch (Dc(d)) {
              case 1:
                c2 = fc;
                break;
              case 4:
                c2 = gc;
                break;
              case 16:
                c2 = hc;
                break;
              case 536870912:
                c2 = jc;
                break;
              default:
                c2 = hc;
            }
            c2 = Fk(c2, Gk.bind(null, a2));
          }
          a2.callbackPriority = b;
          a2.callbackNode = c2;
        }
      }
      function Gk(a2, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K2 & 6)) throw Error(p(327));
        var c2 = a2.callbackNode;
        if (Hk() && a2.callbackNode !== c2) return null;
        var d = uc(a2, a2 === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a2.expiredLanes) || b) b = Ik(a2, d);
        else {
          b = d;
          var e = K2;
          K2 |= 2;
          var f = Jk();
          if (Q !== a2 || Z !== b) uk = null, Gj = B2() + 500, Kk(a2, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a2, h);
            }
          while (1);
          $g();
          mk.current = f;
          K2 = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a2), 0 !== e && (d = e, b = Nk(a2, e)));
          if (1 === b) throw c2 = pk, Kk(a2, 0), Ck(a2, d), Dk(a2, B2()), c2;
          if (6 === b) Ck(a2, d);
          else {
            e = a2.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a2, d), 2 === b && (f = xc(a2), 0 !== f && (d = f, b = Nk(a2, f))), 1 === b)) throw c2 = pk, Kk(a2, 0), Ck(a2, d), Dk(a2, B2()), c2;
            a2.finishedWork = e;
            a2.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a2, tk, uk);
                break;
              case 3:
                Ck(a2, d);
                if ((d & 130023424) === d && (b = fk + 500 - B2(), 10 < b)) {
                  if (0 !== uc(a2, 0)) break;
                  e = a2.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a2.pingedLanes |= a2.suspendedLanes & e;
                    break;
                  }
                  a2.timeoutHandle = Ff(Pk.bind(null, a2, tk, uk), b);
                  break;
                }
                Pk(a2, tk, uk);
                break;
              case 4:
                Ck(a2, d);
                if ((d & 4194240) === d) break;
                b = a2.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B2() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a2.timeoutHandle = Ff(Pk.bind(null, a2, tk, uk), d);
                  break;
                }
                Pk(a2, tk, uk);
                break;
              case 5:
                Pk(a2, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a2, B2());
        return a2.callbackNode === c2 ? Gk.bind(null, a2) : null;
      }
      function Nk(a2, b) {
        var c2 = sk;
        a2.current.memoizedState.isDehydrated && (Kk(a2, b).flags |= 256);
        a2 = Ik(a2, b);
        2 !== a2 && (b = tk, tk = c2, null !== b && Fj(b));
        return a2;
      }
      function Fj(a2) {
        null === tk ? tk = a2 : tk.push.apply(tk, a2);
      }
      function Ok(a2) {
        for (var b = a2; ; ) {
          if (b.flags & 16384) {
            var c2 = b.updateQueue;
            if (null !== c2 && (c2 = c2.stores, null !== c2)) for (var d = 0; d < c2.length; d++) {
              var e = c2[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c2 = b.child;
          if (b.subtreeFlags & 16384 && null !== c2) c2.return = b, b = c2;
          else {
            if (b === a2) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a2) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a2, b) {
        b &= ~rk;
        b &= ~qk;
        a2.suspendedLanes |= b;
        a2.pingedLanes &= ~b;
        for (a2 = a2.expirationTimes; 0 < b; ) {
          var c2 = 31 - oc(b), d = 1 << c2;
          a2[c2] = -1;
          b &= ~d;
        }
      }
      function Ek(a2) {
        if (0 !== (K2 & 6)) throw Error(p(327));
        Hk();
        var b = uc(a2, 0);
        if (0 === (b & 1)) return Dk(a2, B2()), null;
        var c2 = Ik(a2, b);
        if (0 !== a2.tag && 2 === c2) {
          var d = xc(a2);
          0 !== d && (b = d, c2 = Nk(a2, d));
        }
        if (1 === c2) throw c2 = pk, Kk(a2, 0), Ck(a2, b), Dk(a2, B2()), c2;
        if (6 === c2) throw Error(p(345));
        a2.finishedWork = a2.current.alternate;
        a2.finishedLanes = b;
        Pk(a2, tk, uk);
        Dk(a2, B2());
        return null;
      }
      function Qk(a2, b) {
        var c2 = K2;
        K2 |= 1;
        try {
          return a2(b);
        } finally {
          K2 = c2, 0 === K2 && (Gj = B2() + 500, fg && jg());
        }
      }
      function Rk(a2) {
        null !== wk && 0 === wk.tag && 0 === (K2 & 6) && Hk();
        var b = K2;
        K2 |= 1;
        var c2 = ok.transition, d = C2;
        try {
          if (ok.transition = null, C2 = 1, a2) return a2();
        } finally {
          C2 = d, ok.transition = c2, K2 = b, 0 === (K2 & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E2(ej);
      }
      function Kk(a2, b) {
        a2.finishedWork = null;
        a2.finishedLanes = 0;
        var c2 = a2.timeoutHandle;
        -1 !== c2 && (a2.timeoutHandle = -1, Gf(c2));
        if (null !== Y) for (c2 = Y.return; null !== c2; ) {
          var d = c2;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E2(Wf);
              E2(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E2(L);
              break;
            case 19:
              E2(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c2 = c2.return;
        }
        Q = a2;
        Y = a2 = Pg(a2.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c2 = fh[b], d = c2.interleaved, null !== d) {
            c2.interleaved = null;
            var e = d.next, f = c2.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c2.pending = d;
          }
          fh = null;
        }
        return a2;
      }
      function Mk(a2, b) {
        do {
          var c2 = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O2 = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c2 || null === c2.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a2, g = c2.return, h = c2, k2 = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
                var l = k2, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r2 = m.alternate;
                  r2 ? (m.updateQueue = r2.updateQueue, m.memoizedState = r2.memoizedState, m.lanes = r2.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y2 = Ui(g);
                if (null !== y2) {
                  y2.flags &= -257;
                  Vi(y2, g, h, f, b);
                  y2.mode & 1 && Si(f, l, b);
                  b = y2;
                  k2 = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k2);
                    b.updateQueue = t;
                  } else n.add(k2);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k2 = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k2, h));
                  break a;
                }
              }
              f = k2 = Ji(k2, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x2 = Ni(f, k2, b);
                    ph(f, x2);
                    break a;
                  case 1:
                    h = k2;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c2);
          } catch (na) {
            b = na;
            Y === c2 && null !== c2 && (Y = c2 = c2.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a2 = mk.current;
        mk.current = Rh;
        return null === a2 ? Rh : a2;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a2, b) {
        var c2 = K2;
        K2 |= 2;
        var d = Jk();
        if (Q !== a2 || Z !== b) uk = null, Kk(a2, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a2, e);
          }
        while (1);
        $g();
        K2 = c2;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a2) {
        var b = Vk(a2.alternate, a2, fj);
        a2.memoizedProps = a2.pendingProps;
        null === b ? Sk(a2) : Y = b;
        nk.current = null;
      }
      function Sk(a2) {
        var b = a2;
        do {
          var c2 = b.alternate;
          a2 = b.return;
          if (0 === (b.flags & 32768)) {
            if (c2 = Ej(c2, b, fj), null !== c2) {
              Y = c2;
              return;
            }
          } else {
            c2 = Ij(c2, b);
            if (null !== c2) {
              c2.flags &= 32767;
              Y = c2;
              return;
            }
            if (null !== a2) a2.flags |= 32768, a2.subtreeFlags = 0, a2.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a2;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a2, b, c2) {
        var d = C2, e = ok.transition;
        try {
          ok.transition = null, C2 = 1, Wk(a2, b, c2, d);
        } finally {
          ok.transition = e, C2 = d;
        }
        return null;
      }
      function Wk(a2, b, c2, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K2 & 6)) throw Error(p(327));
        c2 = a2.finishedWork;
        var e = a2.finishedLanes;
        if (null === c2) return null;
        a2.finishedWork = null;
        a2.finishedLanes = 0;
        if (c2 === a2.current) throw Error(p(177));
        a2.callbackNode = null;
        a2.callbackPriority = 0;
        var f = c2.lanes | c2.childLanes;
        Bc(a2, f);
        a2 === Q && (Y = Q = null, Z = 0);
        0 === (c2.subtreeFlags & 2064) && 0 === (c2.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c2.flags & 15990);
        if (0 !== (c2.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C2;
          C2 = 1;
          var h = K2;
          K2 |= 4;
          nk.current = null;
          Oj(a2, c2);
          dk(c2, a2);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a2.current = c2;
          hk(c2, a2, e);
          dc();
          K2 = h;
          C2 = g;
          ok.transition = f;
        } else a2.current = c2;
        vk && (vk = false, wk = a2, xk = e);
        f = a2.pendingLanes;
        0 === f && (Ri = null);
        mc(c2.stateNode, d);
        Dk(a2, B2());
        if (null !== b) for (d = a2.onRecoverableError, c2 = 0; c2 < b.length; c2++) e = b[c2], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a2 = Pi, Pi = null, a2;
        0 !== (xk & 1) && 0 !== a2.tag && Hk();
        f = a2.pendingLanes;
        0 !== (f & 1) ? a2 === zk ? yk++ : (yk = 0, zk = a2) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a2 = Dc(xk), b = ok.transition, c2 = C2;
          try {
            ok.transition = null;
            C2 = 16 > a2 ? 16 : a2;
            if (null === wk) var d = false;
            else {
              a2 = wk;
              wk = null;
              xk = 0;
              if (0 !== (K2 & 6)) throw Error(p(331));
              var e = K2;
              K2 |= 4;
              for (V = a2.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k2 = 0; k2 < h.length; k2++) {
                      var l = h[k2];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r2 = m.sibling, y2 = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r2) {
                            r2.return = y2;
                            V = r2;
                            break;
                          }
                          V = y2;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x2 = f.sibling;
                  if (null !== x2) {
                    x2.return = f.return;
                    V = x2;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a2.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K2 = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a2);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C2 = c2, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a2, b, c2) {
        b = Ji(c2, b);
        b = Ni(a2, b, 1);
        a2 = nh(a2, b, 1);
        b = R();
        null !== a2 && (Ac(a2, 1, b), Dk(a2, b));
      }
      function W(a2, b, c2) {
        if (3 === a2.tag) Xk(a2, a2, c2);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a2, c2);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a2 = Ji(c2, a2);
              a2 = Qi(b, a2, 1);
              b = nh(b, a2, 1);
              a2 = R();
              null !== b && (Ac(b, 1, a2), Dk(b, a2));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a2, b, c2) {
        var d = a2.pingCache;
        null !== d && d.delete(b);
        b = R();
        a2.pingedLanes |= a2.suspendedLanes & c2;
        Q === a2 && (Z & c2) === c2 && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B2() - fk ? Kk(a2, 0) : rk |= c2);
        Dk(a2, b);
      }
      function Yk(a2, b) {
        0 === b && (0 === (a2.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c2 = R();
        a2 = ih(a2, b);
        null !== a2 && (Ac(a2, b, c2), Dk(a2, c2));
      }
      function uj(a2) {
        var b = a2.memoizedState, c2 = 0;
        null !== b && (c2 = b.retryLane);
        Yk(a2, c2);
      }
      function bk(a2, b) {
        var c2 = 0;
        switch (a2.tag) {
          case 13:
            var d = a2.stateNode;
            var e = a2.memoizedState;
            null !== e && (c2 = e.retryLane);
            break;
          case 19:
            d = a2.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a2, c2);
      }
      var Vk;
      Vk = function(a2, b, c2) {
        if (null !== a2) if (a2.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a2.lanes & c2) && 0 === (b.flags & 128)) return dh = false, yj(a2, b, c2);
          dh = 0 !== (a2.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a2, b);
            a2 = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c2);
            e = Nh(null, b, d, a2, e, c2);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a2, c2), b = jj(null, b, d, true, f, c2)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c2), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a2, b);
              a2 = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a2 = Ci(d, a2);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a2, c2);
                  break a;
                case 1:
                  b = hj(null, b, d, a2, c2);
                  break a;
                case 11:
                  b = Yi(null, b, d, a2, c2);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a2), c2);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a2, b, d, e, c2);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a2, b, d, e, c2);
          case 3:
            a: {
              kj(b);
              if (null === a2) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a2, b);
              qh(b, d, null, c2);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a2, b, d, c2, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a2, b, d, c2, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c2 = Vg(b, null, d, c2), b.child = c2; c2; ) c2.flags = c2.flags & -3 | 4096, c2 = c2.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a2, b, c2);
                  break a;
                }
                Xi(a2, b, d, c2);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a2 && Eg(b), d = b.type, e = b.pendingProps, f = null !== a2 ? a2.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a2, b), Xi(a2, b, g, c2), b.child;
          case 6:
            return null === a2 && Eg(b), null;
          case 13:
            return oj(a2, b, c2);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a2 ? b.child = Ug(b, null, d, c2) : Xi(a2, b, d, c2), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a2, b, d, e, c2);
          case 7:
            return Xi(a2, b, b.pendingProps, c2), b.child;
          case 8:
            return Xi(a2, b, b.pendingProps.children, c2), b.child;
          case 12:
            return Xi(a2, b, b.pendingProps.children, c2), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a2, b, c2);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k2 = h.firstContext; null !== k2; ) {
                    if (k2.context === d) {
                      if (1 === f.tag) {
                        k2 = mh(-1, c2 & -c2);
                        k2.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k2.next = k2 : (k2.next = m.next, m.next = k2);
                          l.pending = k2;
                        }
                      }
                      f.lanes |= c2;
                      k2 = f.alternate;
                      null !== k2 && (k2.lanes |= c2);
                      bh(
                        f.return,
                        c2,
                        b
                      );
                      h.lanes |= c2;
                      break;
                    }
                    k2 = k2.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c2;
                  h = g.alternate;
                  null !== h && (h.lanes |= c2);
                  bh(g, c2, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a2, b, e.children, c2);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c2), e = eh(e), d = d(e), b.flags |= 1, Xi(a2, b, d, c2), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a2, b, d, e, c2);
          case 15:
            return bj(a2, b, b.type, b.pendingProps, c2);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a2, b), b.tag = 1, Zf(d) ? (a2 = true, cg(b)) : a2 = false, ch(b, c2), Gi(b, d, e), Ii(b, d, e, c2), jj(null, b, d, true, a2, c2);
          case 19:
            return xj(a2, b, c2);
          case 22:
            return dj(a2, b, c2);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a2, b) {
        return ac(a2, b);
      }
      function $k(a2, b, c2, d) {
        this.tag = a2;
        this.key = c2;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a2, b, c2, d) {
        return new $k(a2, b, c2, d);
      }
      function aj(a2) {
        a2 = a2.prototype;
        return !(!a2 || !a2.isReactComponent);
      }
      function Zk(a2) {
        if ("function" === typeof a2) return aj(a2) ? 1 : 0;
        if (void 0 !== a2 && null !== a2) {
          a2 = a2.$$typeof;
          if (a2 === Da) return 11;
          if (a2 === Ga) return 14;
        }
        return 2;
      }
      function Pg(a2, b) {
        var c2 = a2.alternate;
        null === c2 ? (c2 = Bg(a2.tag, b, a2.key, a2.mode), c2.elementType = a2.elementType, c2.type = a2.type, c2.stateNode = a2.stateNode, c2.alternate = a2, a2.alternate = c2) : (c2.pendingProps = b, c2.type = a2.type, c2.flags = 0, c2.subtreeFlags = 0, c2.deletions = null);
        c2.flags = a2.flags & 14680064;
        c2.childLanes = a2.childLanes;
        c2.lanes = a2.lanes;
        c2.child = a2.child;
        c2.memoizedProps = a2.memoizedProps;
        c2.memoizedState = a2.memoizedState;
        c2.updateQueue = a2.updateQueue;
        b = a2.dependencies;
        c2.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c2.sibling = a2.sibling;
        c2.index = a2.index;
        c2.ref = a2.ref;
        return c2;
      }
      function Rg(a2, b, c2, d, e, f) {
        var g = 2;
        d = a2;
        if ("function" === typeof a2) aj(a2) && (g = 1);
        else if ("string" === typeof a2) g = 5;
        else a: switch (a2) {
          case ya:
            return Tg(c2.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a2 = Bg(12, c2, b, e | 2), a2.elementType = Aa, a2.lanes = f, a2;
          case Ea:
            return a2 = Bg(13, c2, b, e), a2.elementType = Ea, a2.lanes = f, a2;
          case Fa:
            return a2 = Bg(19, c2, b, e), a2.elementType = Fa, a2.lanes = f, a2;
          case Ia:
            return pj(c2, e, f, b);
          default:
            if ("object" === typeof a2 && null !== a2) switch (a2.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a2 ? a2 : typeof a2, ""));
        }
        b = Bg(g, c2, b, e);
        b.elementType = a2;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a2, b, c2, d) {
        a2 = Bg(7, a2, d, b);
        a2.lanes = c2;
        return a2;
      }
      function pj(a2, b, c2, d) {
        a2 = Bg(22, a2, d, b);
        a2.elementType = Ia;
        a2.lanes = c2;
        a2.stateNode = { isHidden: false };
        return a2;
      }
      function Qg(a2, b, c2) {
        a2 = Bg(6, a2, null, b);
        a2.lanes = c2;
        return a2;
      }
      function Sg(a2, b, c2) {
        b = Bg(4, null !== a2.children ? a2.children : [], a2.key, b);
        b.lanes = c2;
        b.stateNode = { containerInfo: a2.containerInfo, pendingChildren: null, implementation: a2.implementation };
        return b;
      }
      function al(a2, b, c2, d, e) {
        this.tag = b;
        this.containerInfo = a2;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a2, b, c2, d, e, f, g, h, k2) {
        a2 = new al(a2, b, c2, h, k2);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a2.current = f;
        f.stateNode = a2;
        f.memoizedState = { element: d, isDehydrated: c2, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a2;
      }
      function cl(a2, b, c2) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a2, containerInfo: b, implementation: c2 };
      }
      function dl(a2) {
        if (!a2) return Vf;
        a2 = a2._reactInternals;
        a: {
          if (Vb(a2) !== a2 || 1 !== a2.tag) throw Error(p(170));
          var b = a2;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a2.tag) {
          var c2 = a2.type;
          if (Zf(c2)) return bg(a2, c2, b);
        }
        return b;
      }
      function el(a2, b, c2, d, e, f, g, h, k2) {
        a2 = bl(c2, d, true, a2, e, f, g, h, k2);
        a2.context = dl(null);
        c2 = a2.current;
        d = R();
        e = yi(c2);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c2, f, e);
        a2.current.lanes = e;
        Ac(a2, e, d);
        Dk(a2, d);
        return a2;
      }
      function fl(a2, b, c2, d) {
        var e = b.current, f = R(), g = yi(e);
        c2 = dl(c2);
        null === b.context ? b.context = c2 : b.pendingContext = c2;
        b = mh(f, g);
        b.payload = { element: a2 };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a2 = nh(e, b, g);
        null !== a2 && (gi(a2, e, g, f), oh(a2, e, g));
        return g;
      }
      function gl(a2) {
        a2 = a2.current;
        if (!a2.child) return null;
        switch (a2.child.tag) {
          case 5:
            return a2.child.stateNode;
          default:
            return a2.child.stateNode;
        }
      }
      function hl(a2, b) {
        a2 = a2.memoizedState;
        if (null !== a2 && null !== a2.dehydrated) {
          var c2 = a2.retryLane;
          a2.retryLane = 0 !== c2 && c2 < b ? c2 : b;
        }
      }
      function il(a2, b) {
        hl(a2, b);
        (a2 = a2.alternate) && hl(a2, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a2) {
        console.error(a2);
      };
      function ll(a2) {
        this._internalRoot = a2;
      }
      ml.prototype.render = ll.prototype.render = function(a2) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a2, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a2 = this._internalRoot;
        if (null !== a2) {
          this._internalRoot = null;
          var b = a2.containerInfo;
          Rk(function() {
            fl(null, a2, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a2) {
        this._internalRoot = a2;
      }
      ml.prototype.unstable_scheduleHydration = function(a2) {
        if (a2) {
          var b = Hc();
          a2 = { blockedOn: null, target: a2, priority: b };
          for (var c2 = 0; c2 < Qc.length && 0 !== b && b < Qc[c2].priority; c2++) ;
          Qc.splice(c2, 0, a2);
          0 === c2 && Vc(a2);
        }
      };
      function nl(a2) {
        return !(!a2 || 1 !== a2.nodeType && 9 !== a2.nodeType && 11 !== a2.nodeType);
      }
      function ol(a2) {
        return !(!a2 || 1 !== a2.nodeType && 9 !== a2.nodeType && 11 !== a2.nodeType && (8 !== a2.nodeType || " react-mount-point-unstable " !== a2.nodeValue));
      }
      function pl() {
      }
      function ql(a2, b, c2, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a3 = gl(g);
              f.call(a3);
            };
          }
          var g = el(b, d, a2, 0, null, false, false, "", pl);
          a2._reactRootContainer = g;
          a2[uf] = g.current;
          sf(8 === a2.nodeType ? a2.parentNode : a2);
          Rk();
          return g;
        }
        for (; e = a2.lastChild; ) a2.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a3 = gl(k2);
            h.call(a3);
          };
        }
        var k2 = bl(a2, 0, false, null, null, false, false, "", pl);
        a2._reactRootContainer = k2;
        a2[uf] = k2.current;
        sf(8 === a2.nodeType ? a2.parentNode : a2);
        Rk(function() {
          fl(b, k2, c2, d);
        });
        return k2;
      }
      function rl(a2, b, c2, d, e) {
        var f = c2._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a3 = gl(g);
              h.call(a3);
            };
          }
          fl(b, g, a2, e);
        } else g = ql(c2, b, a2, e, d);
        return gl(g);
      }
      Ec = function(a2) {
        switch (a2.tag) {
          case 3:
            var b = a2.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c2 = tc(b.pendingLanes);
              0 !== c2 && (Cc(b, c2 | 1), Dk(b, B2()), 0 === (K2 & 6) && (Gj = B2() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a2, 1);
              if (null !== b2) {
                var c3 = R();
                gi(b2, a2, 1, c3);
              }
            }), il(a2, 1);
        }
      };
      Fc = function(a2) {
        if (13 === a2.tag) {
          var b = ih(a2, 134217728);
          if (null !== b) {
            var c2 = R();
            gi(b, a2, 134217728, c2);
          }
          il(a2, 134217728);
        }
      };
      Gc = function(a2) {
        if (13 === a2.tag) {
          var b = yi(a2), c2 = ih(a2, b);
          if (null !== c2) {
            var d = R();
            gi(c2, a2, b, d);
          }
          il(a2, b);
        }
      };
      Hc = function() {
        return C2;
      };
      Ic = function(a2, b) {
        var c2 = C2;
        try {
          return C2 = a2, b();
        } finally {
          C2 = c2;
        }
      };
      yb = function(a2, b, c2) {
        switch (b) {
          case "input":
            bb(a2, c2);
            b = c2.name;
            if ("radio" === c2.type && null != b) {
              for (c2 = a2; c2.parentNode; ) c2 = c2.parentNode;
              c2 = c2.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c2.length; b++) {
                var d = c2[b];
                if (d !== a2 && d.form === a2.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a2, c2);
            break;
          case "select":
            b = c2.value, null != b && fb(a2, !!c2.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a2) {
        a2 = Zb(a2);
        return null === a2 ? null : a2.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a2) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a2, b) {
        var c2 = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a2, b, null, c2);
      };
      exports.createRoot = function(a2, b) {
        if (!nl(a2)) throw Error(p(299));
        var c2 = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c2 = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a2, 1, false, null, null, c2, false, d, e);
        a2[uf] = b.current;
        sf(8 === a2.nodeType ? a2.parentNode : a2);
        return new ll(b);
      };
      exports.findDOMNode = function(a2) {
        if (null == a2) return null;
        if (1 === a2.nodeType) return a2;
        var b = a2._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a2.render) throw Error(p(188));
          a2 = Object.keys(a2).join(",");
          throw Error(p(268, a2));
        }
        a2 = Zb(b);
        a2 = null === a2 ? null : a2.stateNode;
        return a2;
      };
      exports.flushSync = function(a2) {
        return Rk(a2);
      };
      exports.hydrate = function(a2, b, c2) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a2, b, true, c2);
      };
      exports.hydrateRoot = function(a2, b, c2) {
        if (!nl(a2)) throw Error(p(405));
        var d = null != c2 && c2.hydratedSources || null, e = false, f = "", g = kl;
        null !== c2 && void 0 !== c2 && (true === c2.unstable_strictMode && (e = true), void 0 !== c2.identifierPrefix && (f = c2.identifierPrefix), void 0 !== c2.onRecoverableError && (g = c2.onRecoverableError));
        b = el(b, null, a2, 1, null != c2 ? c2 : null, e, false, f, g);
        a2[uf] = b.current;
        sf(a2);
        if (d) for (a2 = 0; a2 < d.length; a2++) c2 = d[a2], e = c2._getVersion, e = e(c2._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c2, e] : b.mutableSourceEagerHydrationData.push(
          c2,
          e
        );
        return new ml(b);
      };
      exports.render = function(a2, b, c2) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a2, b, false, c2);
      };
      exports.unmountComponentAtNode = function(a2) {
        if (!ol(a2)) throw Error(p(40));
        return a2._reactRootContainer ? (Rk(function() {
          rl(null, null, a2, false, function() {
            a2._reactRootContainer = null;
            a2[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a2, b, c2, d) {
        if (!ol(c2)) throw Error(p(200));
        if (null == a2 || void 0 === a2._reactInternals) throw Error(p(38));
        return rl(a2, b, c2, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // configs/task-deps/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "configs/task-deps/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // configs/task-deps/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "configs/task-deps/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c2, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c2, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c2, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c2, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // configs/task-deps/node_modules/react-is/cjs/react-is.production.min.js
  var require_react_is_production_min = __commonJS({
    "configs/task-deps/node_modules/react-is/cjs/react-is.production.min.js"(exports) {
      "use strict";
      var b = Symbol.for("react.element");
      var c2 = Symbol.for("react.portal");
      var d = Symbol.for("react.fragment");
      var e = Symbol.for("react.strict_mode");
      var f = Symbol.for("react.profiler");
      var g = Symbol.for("react.provider");
      var h = Symbol.for("react.context");
      var k2 = Symbol.for("react.server_context");
      var l = Symbol.for("react.forward_ref");
      var m = Symbol.for("react.suspense");
      var n = Symbol.for("react.suspense_list");
      var p = Symbol.for("react.memo");
      var q = Symbol.for("react.lazy");
      var t = Symbol.for("react.offscreen");
      var u;
      u = Symbol.for("react.module.reference");
      function v(a2) {
        if ("object" === typeof a2 && null !== a2) {
          var r2 = a2.$$typeof;
          switch (r2) {
            case b:
              switch (a2 = a2.type, a2) {
                case d:
                case f:
                case e:
                case m:
                case n:
                  return a2;
                default:
                  switch (a2 = a2 && a2.$$typeof, a2) {
                    case k2:
                    case h:
                    case l:
                    case q:
                    case p:
                    case g:
                      return a2;
                    default:
                      return r2;
                  }
              }
            case c2:
              return r2;
          }
        }
      }
      exports.ContextConsumer = h;
      exports.ContextProvider = g;
      exports.Element = b;
      exports.ForwardRef = l;
      exports.Fragment = d;
      exports.Lazy = q;
      exports.Memo = p;
      exports.Portal = c2;
      exports.Profiler = f;
      exports.StrictMode = e;
      exports.Suspense = m;
      exports.SuspenseList = n;
      exports.isAsyncMode = function() {
        return false;
      };
      exports.isConcurrentMode = function() {
        return false;
      };
      exports.isContextConsumer = function(a2) {
        return v(a2) === h;
      };
      exports.isContextProvider = function(a2) {
        return v(a2) === g;
      };
      exports.isElement = function(a2) {
        return "object" === typeof a2 && null !== a2 && a2.$$typeof === b;
      };
      exports.isForwardRef = function(a2) {
        return v(a2) === l;
      };
      exports.isFragment = function(a2) {
        return v(a2) === d;
      };
      exports.isLazy = function(a2) {
        return v(a2) === q;
      };
      exports.isMemo = function(a2) {
        return v(a2) === p;
      };
      exports.isPortal = function(a2) {
        return v(a2) === c2;
      };
      exports.isProfiler = function(a2) {
        return v(a2) === f;
      };
      exports.isStrictMode = function(a2) {
        return v(a2) === e;
      };
      exports.isSuspense = function(a2) {
        return v(a2) === m;
      };
      exports.isSuspenseList = function(a2) {
        return v(a2) === n;
      };
      exports.isValidElementType = function(a2) {
        return "string" === typeof a2 || "function" === typeof a2 || a2 === d || a2 === f || a2 === e || a2 === m || a2 === n || a2 === t || "object" === typeof a2 && null !== a2 && (a2.$$typeof === q || a2.$$typeof === p || a2.$$typeof === g || a2.$$typeof === h || a2.$$typeof === l || a2.$$typeof === u || void 0 !== a2.getModuleId) ? true : false;
      };
      exports.typeOf = v;
    }
  });

  // configs/task-deps/node_modules/react-is/index.js
  var require_react_is = __commonJS({
    "configs/task-deps/node_modules/react-is/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_is_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // configs/task-deps/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
  var require_use_sync_external_store_shim_production = __commonJS({
    "configs/task-deps/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js"(exports) {
      "use strict";
      var React39 = require_react();
      function is3(x2, y2) {
        return x2 === y2 && (0 !== x2 || 1 / x2 === 1 / y2) || x2 !== x2 && y2 !== y2;
      }
      var objectIs = "function" === typeof Object.is ? Object.is : is3;
      var useState9 = React39.useState;
      var useEffect20 = React39.useEffect;
      var useLayoutEffect3 = React39.useLayoutEffect;
      var useDebugValue2 = React39.useDebugValue;
      function useSyncExternalStore$2(subscribe, getSnapshot) {
        var value2 = getSnapshot(), _useState = useState9({ inst: { value: value2, getSnapshot } }), inst = _useState[0].inst, forceUpdate = _useState[1];
        useLayoutEffect3(
          function() {
            inst.value = value2;
            inst.getSnapshot = getSnapshot;
            checkIfSnapshotChanged(inst) && forceUpdate({ inst });
          },
          [subscribe, value2, getSnapshot]
        );
        useEffect20(
          function() {
            checkIfSnapshotChanged(inst) && forceUpdate({ inst });
            return subscribe(function() {
              checkIfSnapshotChanged(inst) && forceUpdate({ inst });
            });
          },
          [subscribe]
        );
        useDebugValue2(value2);
        return value2;
      }
      function checkIfSnapshotChanged(inst) {
        var latestGetSnapshot = inst.getSnapshot;
        inst = inst.value;
        try {
          var nextValue = latestGetSnapshot();
          return !objectIs(inst, nextValue);
        } catch (error) {
          return true;
        }
      }
      function useSyncExternalStore$1(subscribe, getSnapshot) {
        return getSnapshot();
      }
      var shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
      exports.useSyncExternalStore = void 0 !== React39.useSyncExternalStore ? React39.useSyncExternalStore : shim;
    }
  });

  // configs/task-deps/node_modules/use-sync-external-store/shim/index.js
  var require_shim = __commonJS({
    "configs/task-deps/node_modules/use-sync-external-store/shim/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_use_sync_external_store_shim_production();
      } else {
        module.exports = null;
      }
    }
  });

  // configs/task-deps/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js
  var require_with_selector_production = __commonJS({
    "configs/task-deps/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js"(exports) {
      "use strict";
      var React39 = require_react();
      var shim = require_shim();
      function is3(x2, y2) {
        return x2 === y2 && (0 !== x2 || 1 / x2 === 1 / y2) || x2 !== x2 && y2 !== y2;
      }
      var objectIs = "function" === typeof Object.is ? Object.is : is3;
      var useSyncExternalStore2 = shim.useSyncExternalStore;
      var useRef8 = React39.useRef;
      var useEffect20 = React39.useEffect;
      var useMemo5 = React39.useMemo;
      var useDebugValue2 = React39.useDebugValue;
      exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual2) {
        var instRef = useRef8(null);
        if (null === instRef.current) {
          var inst = { hasValue: false, value: null };
          instRef.current = inst;
        } else inst = instRef.current;
        instRef = useMemo5(
          function() {
            function memoizedSelector(nextSnapshot) {
              if (!hasMemo) {
                hasMemo = true;
                memoizedSnapshot = nextSnapshot;
                nextSnapshot = selector(nextSnapshot);
                if (void 0 !== isEqual2 && inst.hasValue) {
                  var currentSelection = inst.value;
                  if (isEqual2(currentSelection, nextSnapshot))
                    return memoizedSelection = currentSelection;
                }
                return memoizedSelection = nextSnapshot;
              }
              currentSelection = memoizedSelection;
              if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
              var nextSelection = selector(nextSnapshot);
              if (void 0 !== isEqual2 && isEqual2(currentSelection, nextSelection))
                return memoizedSnapshot = nextSnapshot, currentSelection;
              memoizedSnapshot = nextSnapshot;
              return memoizedSelection = nextSelection;
            }
            var hasMemo = false, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
            return [
              function() {
                return memoizedSelector(getSnapshot());
              },
              null === maybeGetServerSnapshot ? void 0 : function() {
                return memoizedSelector(maybeGetServerSnapshot());
              }
            ];
          },
          [getSnapshot, getServerSnapshot, selector, isEqual2]
        );
        var value2 = useSyncExternalStore2(subscribe, instRef[0], instRef[1]);
        useEffect20(
          function() {
            inst.hasValue = true;
            inst.value = value2;
          },
          [value2]
        );
        useDebugValue2(value2);
        return value2;
      };
    }
  });

  // configs/task-deps/node_modules/use-sync-external-store/shim/with-selector.js
  var require_with_selector = __commonJS({
    "configs/task-deps/node_modules/use-sync-external-store/shim/with-selector.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_with_selector_production();
      } else {
        module.exports = null;
      }
    }
  });

  // configs/task-deps/node_modules/decimal.js-light/decimal.js
  var require_decimal = __commonJS({
    "configs/task-deps/node_modules/decimal.js-light/decimal.js"(exports, module) {
      (function(globalScope) {
        "use strict";
        var MAX_DIGITS = 1e9, Decimal3 = {
          // These values must be integers within the stated ranges (inclusive).
          // Most of these values can be changed during run-time using `Decimal.config`.
          // The maximum number of significant digits of the result of a calculation or base conversion.
          // E.g. `Decimal.config({ precision: 20 });`
          precision: 20,
          // 1 to MAX_DIGITS
          // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
          // `toFixed`, `toPrecision` and `toSignificantDigits`.
          //
          // ROUND_UP         0 Away from zero.
          // ROUND_DOWN       1 Towards zero.
          // ROUND_CEIL       2 Towards +Infinity.
          // ROUND_FLOOR      3 Towards -Infinity.
          // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
          // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
          // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
          // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
          // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
          //
          // E.g.
          // `Decimal.rounding = 4;`
          // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
          rounding: 4,
          // 0 to 8
          // The exponent value at and beneath which `toString` returns exponential notation.
          // JavaScript numbers: -7
          toExpNeg: -7,
          // 0 to -MAX_E
          // The exponent value at and above which `toString` returns exponential notation.
          // JavaScript numbers: 21
          toExpPos: 21,
          // 0 to MAX_E
          // The natural logarithm of 10.
          // 115 digits
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        }, external = true, decimalError = "[DecimalError] ", invalidArgument = decimalError + "Invalid argument: ", exponentOutOfRange = decimalError + "Exponent out of range: ", mathfloor = Math.floor, mathpow = Math.pow, isDecimal = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ONE, BASE = 1e7, LOG_BASE = 7, MAX_SAFE_INTEGER = 9007199254740991, MAX_E = mathfloor(MAX_SAFE_INTEGER / LOG_BASE), P = {};
        P.absoluteValue = P.abs = function() {
          var x2 = new this.constructor(this);
          if (x2.s) x2.s = 1;
          return x2;
        };
        P.comparedTo = P.cmp = function(y2) {
          var i, j, xdL, ydL, x2 = this;
          y2 = new x2.constructor(y2);
          if (x2.s !== y2.s) return x2.s || -y2.s;
          if (x2.e !== y2.e) return x2.e > y2.e ^ x2.s < 0 ? 1 : -1;
          xdL = x2.d.length;
          ydL = y2.d.length;
          for (i = 0, j = xdL < ydL ? xdL : ydL; i < j; ++i) {
            if (x2.d[i] !== y2.d[i]) return x2.d[i] > y2.d[i] ^ x2.s < 0 ? 1 : -1;
          }
          return xdL === ydL ? 0 : xdL > ydL ^ x2.s < 0 ? 1 : -1;
        };
        P.decimalPlaces = P.dp = function() {
          var x2 = this, w = x2.d.length - 1, dp = (w - x2.e) * LOG_BASE;
          w = x2.d[w];
          if (w) for (; w % 10 == 0; w /= 10) dp--;
          return dp < 0 ? 0 : dp;
        };
        P.dividedBy = P.div = function(y2) {
          return divide(this, new this.constructor(y2));
        };
        P.dividedToIntegerBy = P.idiv = function(y2) {
          var x2 = this, Ctor = x2.constructor;
          return round2(divide(x2, new Ctor(y2), 0, 1), Ctor.precision);
        };
        P.equals = P.eq = function(y2) {
          return !this.cmp(y2);
        };
        P.exponent = function() {
          return getBase10Exponent(this);
        };
        P.greaterThan = P.gt = function(y2) {
          return this.cmp(y2) > 0;
        };
        P.greaterThanOrEqualTo = P.gte = function(y2) {
          return this.cmp(y2) >= 0;
        };
        P.isInteger = P.isint = function() {
          return this.e > this.d.length - 2;
        };
        P.isNegative = P.isneg = function() {
          return this.s < 0;
        };
        P.isPositive = P.ispos = function() {
          return this.s > 0;
        };
        P.isZero = function() {
          return this.s === 0;
        };
        P.lessThan = P.lt = function(y2) {
          return this.cmp(y2) < 0;
        };
        P.lessThanOrEqualTo = P.lte = function(y2) {
          return this.cmp(y2) < 1;
        };
        P.logarithm = P.log = function(base) {
          var r2, x2 = this, Ctor = x2.constructor, pr = Ctor.precision, wpr = pr + 5;
          if (base === void 0) {
            base = new Ctor(10);
          } else {
            base = new Ctor(base);
            if (base.s < 1 || base.eq(ONE)) throw Error(decimalError + "NaN");
          }
          if (x2.s < 1) throw Error(decimalError + (x2.s ? "NaN" : "-Infinity"));
          if (x2.eq(ONE)) return new Ctor(0);
          external = false;
          r2 = divide(ln(x2, wpr), ln(base, wpr), wpr);
          external = true;
          return round2(r2, pr);
        };
        P.minus = P.sub = function(y2) {
          var x2 = this;
          y2 = new x2.constructor(y2);
          return x2.s == y2.s ? subtract(x2, y2) : add(x2, (y2.s = -y2.s, y2));
        };
        P.modulo = P.mod = function(y2) {
          var q, x2 = this, Ctor = x2.constructor, pr = Ctor.precision;
          y2 = new Ctor(y2);
          if (!y2.s) throw Error(decimalError + "NaN");
          if (!x2.s) return round2(new Ctor(x2), pr);
          external = false;
          q = divide(x2, y2, 0, 1).times(y2);
          external = true;
          return x2.minus(q);
        };
        P.naturalExponential = P.exp = function() {
          return exp(this);
        };
        P.naturalLogarithm = P.ln = function() {
          return ln(this);
        };
        P.negated = P.neg = function() {
          var x2 = new this.constructor(this);
          x2.s = -x2.s || 0;
          return x2;
        };
        P.plus = P.add = function(y2) {
          var x2 = this;
          y2 = new x2.constructor(y2);
          return x2.s == y2.s ? add(x2, y2) : subtract(x2, (y2.s = -y2.s, y2));
        };
        P.precision = P.sd = function(z) {
          var e, sd, w, x2 = this;
          if (z !== void 0 && z !== !!z && z !== 1 && z !== 0) throw Error(invalidArgument + z);
          e = getBase10Exponent(x2) + 1;
          w = x2.d.length - 1;
          sd = w * LOG_BASE + 1;
          w = x2.d[w];
          if (w) {
            for (; w % 10 == 0; w /= 10) sd--;
            for (w = x2.d[0]; w >= 10; w /= 10) sd++;
          }
          return z && e > sd ? e : sd;
        };
        P.squareRoot = P.sqrt = function() {
          var e, n, pr, r2, s2, t, wpr, x2 = this, Ctor = x2.constructor;
          if (x2.s < 1) {
            if (!x2.s) return new Ctor(0);
            throw Error(decimalError + "NaN");
          }
          e = getBase10Exponent(x2);
          external = false;
          s2 = Math.sqrt(+x2);
          if (s2 == 0 || s2 == 1 / 0) {
            n = digitsToString(x2.d);
            if ((n.length + e) % 2 == 0) n += "0";
            s2 = Math.sqrt(n);
            e = mathfloor((e + 1) / 2) - (e < 0 || e % 2);
            if (s2 == 1 / 0) {
              n = "5e" + e;
            } else {
              n = s2.toExponential();
              n = n.slice(0, n.indexOf("e") + 1) + e;
            }
            r2 = new Ctor(n);
          } else {
            r2 = new Ctor(s2.toString());
          }
          pr = Ctor.precision;
          s2 = wpr = pr + 3;
          for (; ; ) {
            t = r2;
            r2 = t.plus(divide(x2, t, wpr + 2)).times(0.5);
            if (digitsToString(t.d).slice(0, wpr) === (n = digitsToString(r2.d)).slice(0, wpr)) {
              n = n.slice(wpr - 3, wpr + 1);
              if (s2 == wpr && n == "4999") {
                round2(t, pr + 1, 0);
                if (t.times(t).eq(x2)) {
                  r2 = t;
                  break;
                }
              } else if (n != "9999") {
                break;
              }
              wpr += 4;
            }
          }
          external = true;
          return round2(r2, pr);
        };
        P.times = P.mul = function(y2) {
          var carry, e, i, k2, r2, rL, t, xdL, ydL, x2 = this, Ctor = x2.constructor, xd = x2.d, yd = (y2 = new Ctor(y2)).d;
          if (!x2.s || !y2.s) return new Ctor(0);
          y2.s *= x2.s;
          e = x2.e + y2.e;
          xdL = xd.length;
          ydL = yd.length;
          if (xdL < ydL) {
            r2 = xd;
            xd = yd;
            yd = r2;
            rL = xdL;
            xdL = ydL;
            ydL = rL;
          }
          r2 = [];
          rL = xdL + ydL;
          for (i = rL; i--; ) r2.push(0);
          for (i = ydL; --i >= 0; ) {
            carry = 0;
            for (k2 = xdL + i; k2 > i; ) {
              t = r2[k2] + yd[i] * xd[k2 - i - 1] + carry;
              r2[k2--] = t % BASE | 0;
              carry = t / BASE | 0;
            }
            r2[k2] = (r2[k2] + carry) % BASE | 0;
          }
          for (; !r2[--rL]; ) r2.pop();
          if (carry) ++e;
          else r2.shift();
          y2.d = r2;
          y2.e = e;
          return external ? round2(y2, Ctor.precision) : y2;
        };
        P.toDecimalPlaces = P.todp = function(dp, rm) {
          var x2 = this, Ctor = x2.constructor;
          x2 = new Ctor(x2);
          if (dp === void 0) return x2;
          checkInt32(dp, 0, MAX_DIGITS);
          if (rm === void 0) rm = Ctor.rounding;
          else checkInt32(rm, 0, 8);
          return round2(x2, dp + getBase10Exponent(x2) + 1, rm);
        };
        P.toExponential = function(dp, rm) {
          var str, x2 = this, Ctor = x2.constructor;
          if (dp === void 0) {
            str = toString2(x2, true);
          } else {
            checkInt32(dp, 0, MAX_DIGITS);
            if (rm === void 0) rm = Ctor.rounding;
            else checkInt32(rm, 0, 8);
            x2 = round2(new Ctor(x2), dp + 1, rm);
            str = toString2(x2, true, dp + 1);
          }
          return str;
        };
        P.toFixed = function(dp, rm) {
          var str, y2, x2 = this, Ctor = x2.constructor;
          if (dp === void 0) return toString2(x2);
          checkInt32(dp, 0, MAX_DIGITS);
          if (rm === void 0) rm = Ctor.rounding;
          else checkInt32(rm, 0, 8);
          y2 = round2(new Ctor(x2), dp + getBase10Exponent(x2) + 1, rm);
          str = toString2(y2.abs(), false, dp + getBase10Exponent(y2) + 1);
          return x2.isneg() && !x2.isZero() ? "-" + str : str;
        };
        P.toInteger = P.toint = function() {
          var x2 = this, Ctor = x2.constructor;
          return round2(new Ctor(x2), getBase10Exponent(x2) + 1, Ctor.rounding);
        };
        P.toNumber = function() {
          return +this;
        };
        P.toPower = P.pow = function(y2) {
          var e, k2, pr, r2, sign2, yIsInt, x2 = this, Ctor = x2.constructor, guard = 12, yn = +(y2 = new Ctor(y2));
          if (!y2.s) return new Ctor(ONE);
          x2 = new Ctor(x2);
          if (!x2.s) {
            if (y2.s < 1) throw Error(decimalError + "Infinity");
            return x2;
          }
          if (x2.eq(ONE)) return x2;
          pr = Ctor.precision;
          if (y2.eq(ONE)) return round2(x2, pr);
          e = y2.e;
          k2 = y2.d.length - 1;
          yIsInt = e >= k2;
          sign2 = x2.s;
          if (!yIsInt) {
            if (sign2 < 0) throw Error(decimalError + "NaN");
          } else if ((k2 = yn < 0 ? -yn : yn) <= MAX_SAFE_INTEGER) {
            r2 = new Ctor(ONE);
            e = Math.ceil(pr / LOG_BASE + 4);
            external = false;
            for (; ; ) {
              if (k2 % 2) {
                r2 = r2.times(x2);
                truncate(r2.d, e);
              }
              k2 = mathfloor(k2 / 2);
              if (k2 === 0) break;
              x2 = x2.times(x2);
              truncate(x2.d, e);
            }
            external = true;
            return y2.s < 0 ? new Ctor(ONE).div(r2) : round2(r2, pr);
          }
          sign2 = sign2 < 0 && y2.d[Math.max(e, k2)] & 1 ? -1 : 1;
          x2.s = 1;
          external = false;
          r2 = y2.times(ln(x2, pr + guard));
          external = true;
          r2 = exp(r2);
          r2.s = sign2;
          return r2;
        };
        P.toPrecision = function(sd, rm) {
          var e, str, x2 = this, Ctor = x2.constructor;
          if (sd === void 0) {
            e = getBase10Exponent(x2);
            str = toString2(x2, e <= Ctor.toExpNeg || e >= Ctor.toExpPos);
          } else {
            checkInt32(sd, 1, MAX_DIGITS);
            if (rm === void 0) rm = Ctor.rounding;
            else checkInt32(rm, 0, 8);
            x2 = round2(new Ctor(x2), sd, rm);
            e = getBase10Exponent(x2);
            str = toString2(x2, sd <= e || e <= Ctor.toExpNeg, sd);
          }
          return str;
        };
        P.toSignificantDigits = P.tosd = function(sd, rm) {
          var x2 = this, Ctor = x2.constructor;
          if (sd === void 0) {
            sd = Ctor.precision;
            rm = Ctor.rounding;
          } else {
            checkInt32(sd, 1, MAX_DIGITS);
            if (rm === void 0) rm = Ctor.rounding;
            else checkInt32(rm, 0, 8);
          }
          return round2(new Ctor(x2), sd, rm);
        };
        P.toString = P.valueOf = P.val = P.toJSON = function() {
          var x2 = this, e = getBase10Exponent(x2), Ctor = x2.constructor;
          return toString2(x2, e <= Ctor.toExpNeg || e >= Ctor.toExpPos);
        };
        function add(x2, y2) {
          var carry, d, e, i, k2, len, xd, yd, Ctor = x2.constructor, pr = Ctor.precision;
          if (!x2.s || !y2.s) {
            if (!y2.s) y2 = new Ctor(x2);
            return external ? round2(y2, pr) : y2;
          }
          xd = x2.d;
          yd = y2.d;
          k2 = x2.e;
          e = y2.e;
          xd = xd.slice();
          i = k2 - e;
          if (i) {
            if (i < 0) {
              d = xd;
              i = -i;
              len = yd.length;
            } else {
              d = yd;
              e = k2;
              len = xd.length;
            }
            k2 = Math.ceil(pr / LOG_BASE);
            len = k2 > len ? k2 + 1 : len + 1;
            if (i > len) {
              i = len;
              d.length = 1;
            }
            d.reverse();
            for (; i--; ) d.push(0);
            d.reverse();
          }
          len = xd.length;
          i = yd.length;
          if (len - i < 0) {
            i = len;
            d = yd;
            yd = xd;
            xd = d;
          }
          for (carry = 0; i; ) {
            carry = (xd[--i] = xd[i] + yd[i] + carry) / BASE | 0;
            xd[i] %= BASE;
          }
          if (carry) {
            xd.unshift(carry);
            ++e;
          }
          for (len = xd.length; xd[--len] == 0; ) xd.pop();
          y2.d = xd;
          y2.e = e;
          return external ? round2(y2, pr) : y2;
        }
        function checkInt32(i, min2, max2) {
          if (i !== ~~i || i < min2 || i > max2) {
            throw Error(invalidArgument + i);
          }
        }
        function digitsToString(d) {
          var i, k2, ws, indexOfLastWord = d.length - 1, str = "", w = d[0];
          if (indexOfLastWord > 0) {
            str += w;
            for (i = 1; i < indexOfLastWord; i++) {
              ws = d[i] + "";
              k2 = LOG_BASE - ws.length;
              if (k2) str += getZeroString(k2);
              str += ws;
            }
            w = d[i];
            ws = w + "";
            k2 = LOG_BASE - ws.length;
            if (k2) str += getZeroString(k2);
          } else if (w === 0) {
            return "0";
          }
          for (; w % 10 === 0; ) w /= 10;
          return str + w;
        }
        var divide = /* @__PURE__ */ (function() {
          function multiplyInteger(x2, k2) {
            var temp, carry = 0, i = x2.length;
            for (x2 = x2.slice(); i--; ) {
              temp = x2[i] * k2 + carry;
              x2[i] = temp % BASE | 0;
              carry = temp / BASE | 0;
            }
            if (carry) x2.unshift(carry);
            return x2;
          }
          function compare(a2, b, aL, bL) {
            var i, r2;
            if (aL != bL) {
              r2 = aL > bL ? 1 : -1;
            } else {
              for (i = r2 = 0; i < aL; i++) {
                if (a2[i] != b[i]) {
                  r2 = a2[i] > b[i] ? 1 : -1;
                  break;
                }
              }
            }
            return r2;
          }
          function subtract2(a2, b, aL) {
            var i = 0;
            for (; aL--; ) {
              a2[aL] -= i;
              i = a2[aL] < b[aL] ? 1 : 0;
              a2[aL] = i * BASE + a2[aL] - b[aL];
            }
            for (; !a2[0] && a2.length > 1; ) a2.shift();
          }
          return function(x2, y2, pr, dp) {
            var cmp, e, i, k2, prod, prodL, q, qd, rem, remL, rem0, sd, t, xi, xL, yd0, yL, yz, Ctor = x2.constructor, sign2 = x2.s == y2.s ? 1 : -1, xd = x2.d, yd = y2.d;
            if (!x2.s) return new Ctor(x2);
            if (!y2.s) throw Error(decimalError + "Division by zero");
            e = x2.e - y2.e;
            yL = yd.length;
            xL = xd.length;
            q = new Ctor(sign2);
            qd = q.d = [];
            for (i = 0; yd[i] == (xd[i] || 0); ) ++i;
            if (yd[i] > (xd[i] || 0)) --e;
            if (pr == null) {
              sd = pr = Ctor.precision;
            } else if (dp) {
              sd = pr + (getBase10Exponent(x2) - getBase10Exponent(y2)) + 1;
            } else {
              sd = pr;
            }
            if (sd < 0) return new Ctor(0);
            sd = sd / LOG_BASE + 2 | 0;
            i = 0;
            if (yL == 1) {
              k2 = 0;
              yd = yd[0];
              sd++;
              for (; (i < xL || k2) && sd--; i++) {
                t = k2 * BASE + (xd[i] || 0);
                qd[i] = t / yd | 0;
                k2 = t % yd | 0;
              }
            } else {
              k2 = BASE / (yd[0] + 1) | 0;
              if (k2 > 1) {
                yd = multiplyInteger(yd, k2);
                xd = multiplyInteger(xd, k2);
                yL = yd.length;
                xL = xd.length;
              }
              xi = yL;
              rem = xd.slice(0, yL);
              remL = rem.length;
              for (; remL < yL; ) rem[remL++] = 0;
              yz = yd.slice();
              yz.unshift(0);
              yd0 = yd[0];
              if (yd[1] >= BASE / 2) ++yd0;
              do {
                k2 = 0;
                cmp = compare(yd, rem, yL, remL);
                if (cmp < 0) {
                  rem0 = rem[0];
                  if (yL != remL) rem0 = rem0 * BASE + (rem[1] || 0);
                  k2 = rem0 / yd0 | 0;
                  if (k2 > 1) {
                    if (k2 >= BASE) k2 = BASE - 1;
                    prod = multiplyInteger(yd, k2);
                    prodL = prod.length;
                    remL = rem.length;
                    cmp = compare(prod, rem, prodL, remL);
                    if (cmp == 1) {
                      k2--;
                      subtract2(prod, yL < prodL ? yz : yd, prodL);
                    }
                  } else {
                    if (k2 == 0) cmp = k2 = 1;
                    prod = yd.slice();
                  }
                  prodL = prod.length;
                  if (prodL < remL) prod.unshift(0);
                  subtract2(rem, prod, remL);
                  if (cmp == -1) {
                    remL = rem.length;
                    cmp = compare(yd, rem, yL, remL);
                    if (cmp < 1) {
                      k2++;
                      subtract2(rem, yL < remL ? yz : yd, remL);
                    }
                  }
                  remL = rem.length;
                } else if (cmp === 0) {
                  k2++;
                  rem = [0];
                }
                qd[i++] = k2;
                if (cmp && rem[0]) {
                  rem[remL++] = xd[xi] || 0;
                } else {
                  rem = [xd[xi]];
                  remL = 1;
                }
              } while ((xi++ < xL || rem[0] !== void 0) && sd--);
            }
            if (!qd[0]) qd.shift();
            q.e = e;
            return round2(q, dp ? pr + getBase10Exponent(q) + 1 : pr);
          };
        })();
        function exp(x2, sd) {
          var denominator, guard, pow2, sum, t, wpr, i = 0, k2 = 0, Ctor = x2.constructor, pr = Ctor.precision;
          if (getBase10Exponent(x2) > 16) throw Error(exponentOutOfRange + getBase10Exponent(x2));
          if (!x2.s) return new Ctor(ONE);
          if (sd == null) {
            external = false;
            wpr = pr;
          } else {
            wpr = sd;
          }
          t = new Ctor(0.03125);
          while (x2.abs().gte(0.1)) {
            x2 = x2.times(t);
            k2 += 5;
          }
          guard = Math.log(mathpow(2, k2)) / Math.LN10 * 2 + 5 | 0;
          wpr += guard;
          denominator = pow2 = sum = new Ctor(ONE);
          Ctor.precision = wpr;
          for (; ; ) {
            pow2 = round2(pow2.times(x2), wpr);
            denominator = denominator.times(++i);
            t = sum.plus(divide(pow2, denominator, wpr));
            if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum.d).slice(0, wpr)) {
              while (k2--) sum = round2(sum.times(sum), wpr);
              Ctor.precision = pr;
              return sd == null ? (external = true, round2(sum, pr)) : sum;
            }
            sum = t;
          }
        }
        function getBase10Exponent(x2) {
          var e = x2.e * LOG_BASE, w = x2.d[0];
          for (; w >= 10; w /= 10) e++;
          return e;
        }
        function getLn10(Ctor, sd, pr) {
          if (sd > Ctor.LN10.sd()) {
            external = true;
            if (pr) Ctor.precision = pr;
            throw Error(decimalError + "LN10 precision limit exceeded");
          }
          return round2(new Ctor(Ctor.LN10), sd);
        }
        function getZeroString(k2) {
          var zs = "";
          for (; k2--; ) zs += "0";
          return zs;
        }
        function ln(y2, sd) {
          var c2, c0, denominator, e, numerator, sum, t, wpr, x2, n = 1, guard = 10, x3 = y2, xd = x3.d, Ctor = x3.constructor, pr = Ctor.precision;
          if (x3.s < 1) throw Error(decimalError + (x3.s ? "NaN" : "-Infinity"));
          if (x3.eq(ONE)) return new Ctor(0);
          if (sd == null) {
            external = false;
            wpr = pr;
          } else {
            wpr = sd;
          }
          if (x3.eq(10)) {
            if (sd == null) external = true;
            return getLn10(Ctor, wpr);
          }
          wpr += guard;
          Ctor.precision = wpr;
          c2 = digitsToString(xd);
          c0 = c2.charAt(0);
          e = getBase10Exponent(x3);
          if (Math.abs(e) < 15e14) {
            while (c0 < 7 && c0 != 1 || c0 == 1 && c2.charAt(1) > 3) {
              x3 = x3.times(y2);
              c2 = digitsToString(x3.d);
              c0 = c2.charAt(0);
              n++;
            }
            e = getBase10Exponent(x3);
            if (c0 > 1) {
              x3 = new Ctor("0." + c2);
              e++;
            } else {
              x3 = new Ctor(c0 + "." + c2.slice(1));
            }
          } else {
            t = getLn10(Ctor, wpr + 2, pr).times(e + "");
            x3 = ln(new Ctor(c0 + "." + c2.slice(1)), wpr - guard).plus(t);
            Ctor.precision = pr;
            return sd == null ? (external = true, round2(x3, pr)) : x3;
          }
          sum = numerator = x3 = divide(x3.minus(ONE), x3.plus(ONE), wpr);
          x2 = round2(x3.times(x3), wpr);
          denominator = 3;
          for (; ; ) {
            numerator = round2(numerator.times(x2), wpr);
            t = sum.plus(divide(numerator, new Ctor(denominator), wpr));
            if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum.d).slice(0, wpr)) {
              sum = sum.times(2);
              if (e !== 0) sum = sum.plus(getLn10(Ctor, wpr + 2, pr).times(e + ""));
              sum = divide(sum, new Ctor(n), wpr);
              Ctor.precision = pr;
              return sd == null ? (external = true, round2(sum, pr)) : sum;
            }
            sum = t;
            denominator += 2;
          }
        }
        function parseDecimal(x2, str) {
          var e, i, len;
          if ((e = str.indexOf(".")) > -1) str = str.replace(".", "");
          if ((i = str.search(/e/i)) > 0) {
            if (e < 0) e = i;
            e += +str.slice(i + 1);
            str = str.substring(0, i);
          } else if (e < 0) {
            e = str.length;
          }
          for (i = 0; str.charCodeAt(i) === 48; ) ++i;
          for (len = str.length; str.charCodeAt(len - 1) === 48; ) --len;
          str = str.slice(i, len);
          if (str) {
            len -= i;
            e = e - i - 1;
            x2.e = mathfloor(e / LOG_BASE);
            x2.d = [];
            i = (e + 1) % LOG_BASE;
            if (e < 0) i += LOG_BASE;
            if (i < len) {
              if (i) x2.d.push(+str.slice(0, i));
              for (len -= LOG_BASE; i < len; ) x2.d.push(+str.slice(i, i += LOG_BASE));
              str = str.slice(i);
              i = LOG_BASE - str.length;
            } else {
              i -= len;
            }
            for (; i--; ) str += "0";
            x2.d.push(+str);
            if (external && (x2.e > MAX_E || x2.e < -MAX_E)) throw Error(exponentOutOfRange + e);
          } else {
            x2.s = 0;
            x2.e = 0;
            x2.d = [0];
          }
          return x2;
        }
        function round2(x2, sd, rm) {
          var i, j, k2, n, rd, doRound, w, xdi, xd = x2.d;
          for (n = 1, k2 = xd[0]; k2 >= 10; k2 /= 10) n++;
          i = sd - n;
          if (i < 0) {
            i += LOG_BASE;
            j = sd;
            w = xd[xdi = 0];
          } else {
            xdi = Math.ceil((i + 1) / LOG_BASE);
            k2 = xd.length;
            if (xdi >= k2) return x2;
            w = k2 = xd[xdi];
            for (n = 1; k2 >= 10; k2 /= 10) n++;
            i %= LOG_BASE;
            j = i - LOG_BASE + n;
          }
          if (rm !== void 0) {
            k2 = mathpow(10, n - j - 1);
            rd = w / k2 % 10 | 0;
            doRound = sd < 0 || xd[xdi + 1] !== void 0 || w % k2;
            doRound = rm < 4 ? (rd || doRound) && (rm == 0 || rm == (x2.s < 0 ? 3 : 2)) : rd > 5 || rd == 5 && (rm == 4 || doRound || rm == 6 && // Check whether the digit to the left of the rounding digit is odd.
            (i > 0 ? j > 0 ? w / mathpow(10, n - j) : 0 : xd[xdi - 1]) % 10 & 1 || rm == (x2.s < 0 ? 8 : 7));
          }
          if (sd < 1 || !xd[0]) {
            if (doRound) {
              k2 = getBase10Exponent(x2);
              xd.length = 1;
              sd = sd - k2 - 1;
              xd[0] = mathpow(10, (LOG_BASE - sd % LOG_BASE) % LOG_BASE);
              x2.e = mathfloor(-sd / LOG_BASE) || 0;
            } else {
              xd.length = 1;
              xd[0] = x2.e = x2.s = 0;
            }
            return x2;
          }
          if (i == 0) {
            xd.length = xdi;
            k2 = 1;
            xdi--;
          } else {
            xd.length = xdi + 1;
            k2 = mathpow(10, LOG_BASE - i);
            xd[xdi] = j > 0 ? (w / mathpow(10, n - j) % mathpow(10, j) | 0) * k2 : 0;
          }
          if (doRound) {
            for (; ; ) {
              if (xdi == 0) {
                if ((xd[0] += k2) == BASE) {
                  xd[0] = 1;
                  ++x2.e;
                }
                break;
              } else {
                xd[xdi] += k2;
                if (xd[xdi] != BASE) break;
                xd[xdi--] = 0;
                k2 = 1;
              }
            }
          }
          for (i = xd.length; xd[--i] === 0; ) xd.pop();
          if (external && (x2.e > MAX_E || x2.e < -MAX_E)) {
            throw Error(exponentOutOfRange + getBase10Exponent(x2));
          }
          return x2;
        }
        function subtract(x2, y2) {
          var d, e, i, j, k2, len, xd, xe, xLTy, yd, Ctor = x2.constructor, pr = Ctor.precision;
          if (!x2.s || !y2.s) {
            if (y2.s) y2.s = -y2.s;
            else y2 = new Ctor(x2);
            return external ? round2(y2, pr) : y2;
          }
          xd = x2.d;
          yd = y2.d;
          e = y2.e;
          xe = x2.e;
          xd = xd.slice();
          k2 = xe - e;
          if (k2) {
            xLTy = k2 < 0;
            if (xLTy) {
              d = xd;
              k2 = -k2;
              len = yd.length;
            } else {
              d = yd;
              e = xe;
              len = xd.length;
            }
            i = Math.max(Math.ceil(pr / LOG_BASE), len) + 2;
            if (k2 > i) {
              k2 = i;
              d.length = 1;
            }
            d.reverse();
            for (i = k2; i--; ) d.push(0);
            d.reverse();
          } else {
            i = xd.length;
            len = yd.length;
            xLTy = i < len;
            if (xLTy) len = i;
            for (i = 0; i < len; i++) {
              if (xd[i] != yd[i]) {
                xLTy = xd[i] < yd[i];
                break;
              }
            }
            k2 = 0;
          }
          if (xLTy) {
            d = xd;
            xd = yd;
            yd = d;
            y2.s = -y2.s;
          }
          len = xd.length;
          for (i = yd.length - len; i > 0; --i) xd[len++] = 0;
          for (i = yd.length; i > k2; ) {
            if (xd[--i] < yd[i]) {
              for (j = i; j && xd[--j] === 0; ) xd[j] = BASE - 1;
              --xd[j];
              xd[i] += BASE;
            }
            xd[i] -= yd[i];
          }
          for (; xd[--len] === 0; ) xd.pop();
          for (; xd[0] === 0; xd.shift()) --e;
          if (!xd[0]) return new Ctor(0);
          y2.d = xd;
          y2.e = e;
          return external ? round2(y2, pr) : y2;
        }
        function toString2(x2, isExp, sd) {
          var k2, e = getBase10Exponent(x2), str = digitsToString(x2.d), len = str.length;
          if (isExp) {
            if (sd && (k2 = sd - len) > 0) {
              str = str.charAt(0) + "." + str.slice(1) + getZeroString(k2);
            } else if (len > 1) {
              str = str.charAt(0) + "." + str.slice(1);
            }
            str = str + (e < 0 ? "e" : "e+") + e;
          } else if (e < 0) {
            str = "0." + getZeroString(-e - 1) + str;
            if (sd && (k2 = sd - len) > 0) str += getZeroString(k2);
          } else if (e >= len) {
            str += getZeroString(e + 1 - len);
            if (sd && (k2 = sd - e - 1) > 0) str = str + "." + getZeroString(k2);
          } else {
            if ((k2 = e + 1) < len) str = str.slice(0, k2) + "." + str.slice(k2);
            if (sd && (k2 = sd - len) > 0) {
              if (e + 1 === len) str += ".";
              str += getZeroString(k2);
            }
          }
          return x2.s < 0 ? "-" + str : str;
        }
        function truncate(arr, len) {
          if (arr.length > len) {
            arr.length = len;
            return true;
          }
        }
        function clone(obj) {
          var i, p, ps;
          function Decimal4(value2) {
            var x2 = this;
            if (!(x2 instanceof Decimal4)) return new Decimal4(value2);
            x2.constructor = Decimal4;
            if (value2 instanceof Decimal4) {
              x2.s = value2.s;
              x2.e = value2.e;
              x2.d = (value2 = value2.d) ? value2.slice() : value2;
              return;
            }
            if (typeof value2 === "number") {
              if (value2 * 0 !== 0) {
                throw Error(invalidArgument + value2);
              }
              if (value2 > 0) {
                x2.s = 1;
              } else if (value2 < 0) {
                value2 = -value2;
                x2.s = -1;
              } else {
                x2.s = 0;
                x2.e = 0;
                x2.d = [0];
                return;
              }
              if (value2 === ~~value2 && value2 < 1e7) {
                x2.e = 0;
                x2.d = [value2];
                return;
              }
              return parseDecimal(x2, value2.toString());
            } else if (typeof value2 !== "string") {
              throw Error(invalidArgument + value2);
            }
            if (value2.charCodeAt(0) === 45) {
              value2 = value2.slice(1);
              x2.s = -1;
            } else {
              x2.s = 1;
            }
            if (isDecimal.test(value2)) parseDecimal(x2, value2);
            else throw Error(invalidArgument + value2);
          }
          Decimal4.prototype = P;
          Decimal4.ROUND_UP = 0;
          Decimal4.ROUND_DOWN = 1;
          Decimal4.ROUND_CEIL = 2;
          Decimal4.ROUND_FLOOR = 3;
          Decimal4.ROUND_HALF_UP = 4;
          Decimal4.ROUND_HALF_DOWN = 5;
          Decimal4.ROUND_HALF_EVEN = 6;
          Decimal4.ROUND_HALF_CEIL = 7;
          Decimal4.ROUND_HALF_FLOOR = 8;
          Decimal4.clone = clone;
          Decimal4.config = Decimal4.set = config;
          if (obj === void 0) obj = {};
          if (obj) {
            ps = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"];
            for (i = 0; i < ps.length; ) if (!obj.hasOwnProperty(p = ps[i++])) obj[p] = this[p];
          }
          Decimal4.config(obj);
          return Decimal4;
        }
        function config(obj) {
          if (!obj || typeof obj !== "object") {
            throw Error(decimalError + "Object expected");
          }
          var i, p, v, ps = [
            "precision",
            1,
            MAX_DIGITS,
            "rounding",
            0,
            8,
            "toExpNeg",
            -1 / 0,
            0,
            "toExpPos",
            0,
            1 / 0
          ];
          for (i = 0; i < ps.length; i += 3) {
            if ((v = obj[p = ps[i]]) !== void 0) {
              if (mathfloor(v) === v && v >= ps[i + 1] && v <= ps[i + 2]) this[p] = v;
              else throw Error(invalidArgument + p + ": " + v);
            }
          }
          if ((v = obj[p = "LN10"]) !== void 0) {
            if (v == Math.LN10) this[p] = new this(v);
            else throw Error(invalidArgument + p + ": " + v);
          }
          return this;
        }
        Decimal3 = clone(Decimal3);
        Decimal3["default"] = Decimal3.Decimal = Decimal3;
        ONE = new Decimal3(1);
        if (typeof define == "function" && define.amd) {
          define(function() {
            return Decimal3;
          });
        } else if (typeof module != "undefined" && module.exports) {
          module.exports = Decimal3;
        } else {
          if (!globalScope) {
            globalScope = typeof self != "undefined" && self && self.self == self ? self : Function("return this")();
          }
          globalScope.Decimal = Decimal3;
        }
      })(exports);
    }
  });

  // configs/task-deps/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "configs/task-deps/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has4 = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener2(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener2 = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener2, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener2);
        else emitter._events[evt] = [emitter._events[evt], listener2];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has4.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener2(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener2(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener2(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // configs/task-deps/node_modules/use-sync-external-store/cjs/use-sync-external-store-with-selector.production.js
  var require_use_sync_external_store_with_selector_production = __commonJS({
    "configs/task-deps/node_modules/use-sync-external-store/cjs/use-sync-external-store-with-selector.production.js"(exports) {
      "use strict";
      var React39 = require_react();
      function is3(x2, y2) {
        return x2 === y2 && (0 !== x2 || 1 / x2 === 1 / y2) || x2 !== x2 && y2 !== y2;
      }
      var objectIs = "function" === typeof Object.is ? Object.is : is3;
      var useSyncExternalStore2 = React39.useSyncExternalStore;
      var useRef8 = React39.useRef;
      var useEffect20 = React39.useEffect;
      var useMemo5 = React39.useMemo;
      var useDebugValue2 = React39.useDebugValue;
      exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual2) {
        var instRef = useRef8(null);
        if (null === instRef.current) {
          var inst = { hasValue: false, value: null };
          instRef.current = inst;
        } else inst = instRef.current;
        instRef = useMemo5(
          function() {
            function memoizedSelector(nextSnapshot) {
              if (!hasMemo) {
                hasMemo = true;
                memoizedSnapshot = nextSnapshot;
                nextSnapshot = selector(nextSnapshot);
                if (void 0 !== isEqual2 && inst.hasValue) {
                  var currentSelection = inst.value;
                  if (isEqual2(currentSelection, nextSnapshot))
                    return memoizedSelection = currentSelection;
                }
                return memoizedSelection = nextSnapshot;
              }
              currentSelection = memoizedSelection;
              if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
              var nextSelection = selector(nextSnapshot);
              if (void 0 !== isEqual2 && isEqual2(currentSelection, nextSelection))
                return memoizedSnapshot = nextSnapshot, currentSelection;
              memoizedSnapshot = nextSnapshot;
              return memoizedSelection = nextSelection;
            }
            var hasMemo = false, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
            return [
              function() {
                return memoizedSelector(getSnapshot());
              },
              null === maybeGetServerSnapshot ? void 0 : function() {
                return memoizedSelector(maybeGetServerSnapshot());
              }
            ];
          },
          [getSnapshot, getServerSnapshot, selector, isEqual2]
        );
        var value2 = useSyncExternalStore2(subscribe, instRef[0], instRef[1]);
        useEffect20(
          function() {
            inst.hasValue = true;
            inst.value = value2;
          },
          [value2]
        );
        useDebugValue2(value2);
        return value2;
      };
    }
  });

  // configs/task-deps/node_modules/use-sync-external-store/with-selector.js
  var require_with_selector2 = __commonJS({
    "configs/task-deps/node_modules/use-sync-external-store/with-selector.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_use_sync_external_store_with_selector_production();
      } else {
        module.exports = null;
      }
    }
  });

  // task/tools/app.jsx
  var import_react46 = __toESM(require_react());
  var import_client = __toESM(require_client());

  // .local/recharts-baseline/src/container/Surface.tsx
  var React = __toESM(require_react());
  var import_react3 = __toESM(require_react());

  // configs/task-deps/node_modules/clsx/dist/clsx.mjs
  function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
  function isUnsafeProperty(key) {
    return key === "__proto__";
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
  var hasOwnProperty = Object.prototype.hasOwnProperty;
  function hasOwn(object2, key) {
    return hasOwnProperty.call(object2, key);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/isDeepKey.mjs
  var regexIsDeepProp = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
  function isDeepKey(key) {
    switch (typeof key) {
      case "number":
      case "symbol":
        return false;
      case "string":
        if (key === "" || key.startsWith(".") || key.endsWith(".")) return false;
        return regexIsDeepProp.test(key);
      default:
        return false;
    }
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/toKey.mjs
  function toKey(value2) {
    var _value$valueOf;
    if (typeof value2 === "string" || typeof value2 === "symbol") return value2;
    if (Object.is(value2 === null || value2 === void 0 || (_value$valueOf = value2.valueOf) === null || _value$valueOf === void 0 ? void 0 : _value$valueOf.call(value2), -0)) return "-0";
    return String(value2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isSymbol.mjs
  function isSymbol(value2) {
    return typeof value2 === "symbol" || value2 instanceof Symbol;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/baseToString.mjs
  function baseToString(value2) {
    if (typeof value2 === "string") return value2;
    if (Array.isArray(value2)) {
      let result2 = "";
      for (let i = 0; i < value2.length; i++) {
        if (i > 0) result2 += ",";
        result2 += baseToString(value2[i]);
      }
      return result2;
    }
    if (isSymbol(value2)) return value2.toString();
    const result = value2 + "";
    if (result === "0" && Object.is(Number(value2), -0)) return "-0";
    return result;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/util/toString.mjs
  function toString(value2) {
    if (value2 == null) return "";
    return baseToString(value2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/util/toPath.mjs
  function toPath(deepKey) {
    if (Array.isArray(deepKey)) return deepKey.map(toKey);
    if (typeof deepKey === "symbol") return [deepKey];
    deepKey = toString(deepKey);
    const result = [];
    const length = deepKey.length;
    if (length === 0) return result;
    let index = 0;
    let key = "";
    let quoteChar = "";
    let bracket = false;
    let bracketHadQuote = false;
    const bracketNumberRegex = /^-?\d+(?:\.\d+)?$/;
    if (deepKey.charCodeAt(0) === 46) result.push("");
    while (index < length) {
      const char = deepKey[index];
      if (quoteChar) {
        if (char === "\\" && index + 1 < length) {
          index++;
          key += deepKey[index];
        } else if (char === quoteChar) quoteChar = "";
        else key += char;
      } else if (bracket) {
        if (char === '"' || char === "'") {
          quoteChar = char;
          bracketHadQuote = true;
        } else if (char === "]") {
          bracket = false;
          if (!bracketHadQuote && key.includes(".") && !bracketNumberRegex.test(key)) {
            const segments = key.split(".");
            for (let i = 0; i < segments.length; i++) if (segments[i] !== "") result.push(segments[i]);
          } else result.push(key);
          key = "";
        } else key += char;
      } else if (char === "[") {
        bracket = true;
        bracketHadQuote = false;
        if (key) {
          result.push(key);
          key = "";
        }
      } else if (char === ".") {
        if (key) {
          result.push(key);
          key = "";
        }
        const next = deepKey[index + 1];
        if (next === void 0 || next === ".") result.push("");
      } else key += char;
      index++;
    }
    if (key) result.push(key);
    return result;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/object/get.mjs
  function get(object2, path2, defaultValue) {
    if (object2 == null) return defaultValue;
    switch (typeof path2) {
      case "string": {
        if (isUnsafeProperty(path2)) return defaultValue;
        const result = object2[path2];
        if (result === void 0) {
          if (isDeepKey(path2) && !hasOwn(object2, path2)) return get(object2, toPath(path2), defaultValue);
          else return defaultValue;
        }
        return result;
      }
      case "number":
      case "symbol": {
        if (typeof path2 === "number") path2 = toKey(path2);
        const result = object2[path2];
        if (result === void 0) return defaultValue;
        return result;
      }
      default: {
        if (Array.isArray(path2)) return getWithPath(object2, path2, defaultValue);
        if (Object.is(path2 === null || path2 === void 0 ? void 0 : path2.valueOf(), -0)) path2 = "-0";
        else path2 = String(path2);
        if (isUnsafeProperty(path2)) return defaultValue;
        const result = object2[path2];
        if (result === void 0) return defaultValue;
        return result;
      }
    }
  }
  function getWithPath(object2, path2, defaultValue) {
    if (path2.length === 0) return defaultValue;
    let current3 = object2;
    for (let index = 0; index < path2.length; index++) {
      if (current3 == null) return defaultValue;
      if (isUnsafeProperty(path2[index])) return defaultValue;
      current3 = current3[path2[index]];
    }
    if (current3 === void 0) return defaultValue;
    return current3;
  }

  // .local/recharts-baseline/src/util/ReactUtils.ts
  var import_react2 = __toESM(require_react());
  var import_react_is = __toESM(require_react_is());

  // .local/recharts-baseline/src/util/DataUtils.ts
  var mathSign = (value2) => {
    if (value2 === 0) {
      return 0;
    }
    if (value2 > 0) {
      return 1;
    }
    return -1;
  };
  var isNan = (value2) => {
    return typeof value2 == "number" && value2 != +value2;
  };
  var isPercent = (value2) => typeof value2 === "string" && value2.indexOf("%") === value2.length - 1;
  var isNumber = (value2) => (typeof value2 === "number" || value2 instanceof Number) && !isNan(value2);
  var isNumOrStr = (value2) => isNumber(value2) || typeof value2 === "string";
  var idCounter = 0;
  var uniqueId = (prefix) => {
    const id = ++idCounter;
    return `${prefix || ""}${id}`;
  };
  var getPercentValue = (percent, totalValue, defaultValue = 0, validate = false) => {
    if (!isNumber(percent) && typeof percent !== "string") {
      return defaultValue;
    }
    let value2;
    if (isPercent(percent)) {
      if (totalValue == null) {
        return defaultValue;
      }
      const index = percent.indexOf("%");
      value2 = totalValue * parseFloat(percent.slice(0, index)) / 100;
    } else {
      value2 = +percent;
    }
    if (isNan(value2)) {
      value2 = defaultValue;
    }
    if (validate && totalValue != null && value2 > totalValue) {
      value2 = totalValue;
    }
    return value2;
  };
  var hasDuplicate = (ary2) => {
    if (!Array.isArray(ary2)) {
      return false;
    }
    const len = ary2.length;
    const cache = {};
    for (let i = 0; i < len; i++) {
      if (!cache[ary2[i]]) {
        cache[ary2[i]] = true;
      } else {
        return true;
      }
    }
    return false;
  };
  var interpolateNumber = (numberA, numberB) => {
    if (isNumber(numberA) && isNumber(numberB)) {
      return (t) => numberA + t * (numberB - numberA);
    }
    return () => numberB;
  };
  function findEntryInArray(ary2, specifiedKey, specifiedValue) {
    if (!ary2 || !ary2.length) {
      return void 0;
    }
    return ary2.find(
      (entry) => entry && (typeof specifiedKey === "function" ? specifiedKey(entry) : get(entry, specifiedKey)) === specifiedValue
    );
  }
  var getLinearRegression = (data) => {
    if (!data || !data.length) {
      return null;
    }
    const len = data.length;
    let xsum = 0;
    let ysum = 0;
    let xysum = 0;
    let xxsum = 0;
    let xmin = Infinity;
    let xmax = -Infinity;
    let xcurrent = 0;
    let ycurrent = 0;
    for (let i = 0; i < len; i++) {
      xcurrent = data[i].cx || 0;
      ycurrent = data[i].cy || 0;
      xsum += xcurrent;
      ysum += ycurrent;
      xysum += xcurrent * ycurrent;
      xxsum += xcurrent * xcurrent;
      xmin = Math.min(xmin, xcurrent);
      xmax = Math.max(xmax, xcurrent);
    }
    const a2 = len * xxsum !== xsum * xsum ? (len * xysum - xsum * ysum) / (len * xxsum - xsum * xsum) : 0;
    return {
      xmin,
      xmax,
      a: a2,
      b: (ysum - a2 * xsum) / len
    };
  };
  var isNullish = (value2) => {
    return value2 === null || typeof value2 === "undefined";
  };
  var upperFirst = (value2) => {
    if (isNullish(value2)) {
      return value2;
    }
    return `${value2.charAt(0).toUpperCase()}${value2.slice(1)}`;
  };

  // .local/recharts-baseline/src/util/types.ts
  var import_react = __toESM(require_react());
  var SVGContainerPropKeys = ["viewBox", "children"];
  var SVGElementPropKeys = [
    "aria-activedescendant",
    "aria-atomic",
    "aria-autocomplete",
    "aria-busy",
    "aria-checked",
    "aria-colcount",
    "aria-colindex",
    "aria-colspan",
    "aria-controls",
    "aria-current",
    "aria-describedby",
    "aria-details",
    "aria-disabled",
    "aria-errormessage",
    "aria-expanded",
    "aria-flowto",
    "aria-haspopup",
    "aria-hidden",
    "aria-invalid",
    "aria-keyshortcuts",
    "aria-label",
    "aria-labelledby",
    "aria-level",
    "aria-live",
    "aria-modal",
    "aria-multiline",
    "aria-multiselectable",
    "aria-orientation",
    "aria-owns",
    "aria-placeholder",
    "aria-posinset",
    "aria-pressed",
    "aria-readonly",
    "aria-relevant",
    "aria-required",
    "aria-roledescription",
    "aria-rowcount",
    "aria-rowindex",
    "aria-rowspan",
    "aria-selected",
    "aria-setsize",
    "aria-sort",
    "aria-valuemax",
    "aria-valuemin",
    "aria-valuenow",
    "aria-valuetext",
    "className",
    "color",
    "height",
    "id",
    "lang",
    "max",
    "media",
    "method",
    "min",
    "name",
    "style",
    /*
     * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
     * that can use it, and it conflicts with the recharts prop 'type'
     * https://github.com/recharts/recharts/pull/3327
     * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
     */
    // 'type',
    "target",
    "width",
    "role",
    "tabIndex",
    "accentHeight",
    "accumulate",
    "additive",
    "alignmentBaseline",
    "allowReorder",
    "alphabetic",
    "amplitude",
    "arabicForm",
    "ascent",
    "attributeName",
    "attributeType",
    "autoReverse",
    "azimuth",
    "baseFrequency",
    "baselineShift",
    "baseProfile",
    "bbox",
    "begin",
    "bias",
    "by",
    "calcMode",
    "capHeight",
    "clip",
    "clipPath",
    "clipPathUnits",
    "clipRule",
    "colorInterpolation",
    "colorInterpolationFilters",
    "colorProfile",
    "colorRendering",
    "contentScriptType",
    "contentStyleType",
    "cursor",
    "cx",
    "cy",
    "d",
    "decelerate",
    "descent",
    "diffuseConstant",
    "direction",
    "display",
    "divisor",
    "dominantBaseline",
    "dur",
    "dx",
    "dy",
    "edgeMode",
    "elevation",
    "enableBackground",
    "end",
    "exponent",
    "externalResourcesRequired",
    "fill",
    "fillOpacity",
    "fillRule",
    "filter",
    "filterRes",
    "filterUnits",
    "floodColor",
    "floodOpacity",
    "focusable",
    "fontFamily",
    "fontSize",
    "fontSizeAdjust",
    "fontStretch",
    "fontStyle",
    "fontVariant",
    "fontWeight",
    "format",
    "from",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyphName",
    "glyphOrientationHorizontal",
    "glyphOrientationVertical",
    "glyphRef",
    "gradientTransform",
    "gradientUnits",
    "hanging",
    "horizAdvX",
    "horizOriginX",
    "href",
    "ideographic",
    "imageRendering",
    "in2",
    "in",
    "intercept",
    "k1",
    "k2",
    "k3",
    "k4",
    "k",
    "kernelMatrix",
    "kernelUnitLength",
    "kerning",
    "keyPoints",
    "keySplines",
    "keyTimes",
    "lengthAdjust",
    "letterSpacing",
    "lightingColor",
    "limitingConeAngle",
    "local",
    "markerEnd",
    "markerHeight",
    "markerMid",
    "markerStart",
    "markerUnits",
    "markerWidth",
    "mask",
    "maskContentUnits",
    "maskUnits",
    "mathematical",
    "mode",
    "numOctaves",
    "offset",
    "opacity",
    "operator",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "overlinePosition",
    "overlineThickness",
    "paintOrder",
    "panose1",
    "pathLength",
    "patternContentUnits",
    "patternTransform",
    "patternUnits",
    "pointerEvents",
    "pointsAtX",
    "pointsAtY",
    "pointsAtZ",
    "preserveAlpha",
    "preserveAspectRatio",
    "primitiveUnits",
    "r",
    "radius",
    "refX",
    "refY",
    "renderingIntent",
    "repeatCount",
    "repeatDur",
    "requiredExtensions",
    "requiredFeatures",
    "restart",
    "result",
    "rotate",
    "rx",
    "ry",
    "seed",
    "shapeRendering",
    "slope",
    "spacing",
    "specularConstant",
    "specularExponent",
    "speed",
    "spreadMethod",
    "startOffset",
    "stdDeviation",
    "stemh",
    "stemv",
    "stitchTiles",
    "stopColor",
    "stopOpacity",
    "strikethroughPosition",
    "strikethroughThickness",
    "string",
    "stroke",
    "strokeDasharray",
    "strokeDashoffset",
    "strokeLinecap",
    "strokeLinejoin",
    "strokeMiterlimit",
    "strokeOpacity",
    "strokeWidth",
    "surfaceScale",
    "systemLanguage",
    "tableValues",
    "targetX",
    "targetY",
    "textAnchor",
    "textDecoration",
    "textLength",
    "textRendering",
    "to",
    "transform",
    "u1",
    "u2",
    "underlinePosition",
    "underlineThickness",
    "unicode",
    "unicodeBidi",
    "unicodeRange",
    "unitsPerEm",
    "vAlphabetic",
    "values",
    "vectorEffect",
    "version",
    "vertAdvY",
    "vertOriginX",
    "vertOriginY",
    "vHanging",
    "vIdeographic",
    "viewTarget",
    "visibility",
    "vMathematical",
    "widths",
    "wordSpacing",
    "writingMode",
    "x1",
    "x2",
    "x",
    "xChannelSelector",
    "xHeight",
    "xlinkActuate",
    "xlinkArcrole",
    "xlinkHref",
    "xlinkRole",
    "xlinkShow",
    "xlinkTitle",
    "xlinkType",
    "xmlBase",
    "xmlLang",
    "xmlns",
    "xmlnsXlink",
    "xmlSpace",
    "y1",
    "y2",
    "y",
    "yChannelSelector",
    "z",
    "zoomAndPan",
    "ref",
    "key",
    "angle"
  ];
  var PolyElementKeys = ["points", "pathLength"];
  var FilteredElementKeyMap = {
    svg: SVGContainerPropKeys,
    polygon: PolyElementKeys,
    polyline: PolyElementKeys
  };
  var EventKeys = [
    "dangerouslySetInnerHTML",
    "onCopy",
    "onCopyCapture",
    "onCut",
    "onCutCapture",
    "onPaste",
    "onPasteCapture",
    "onCompositionEnd",
    "onCompositionEndCapture",
    "onCompositionStart",
    "onCompositionStartCapture",
    "onCompositionUpdate",
    "onCompositionUpdateCapture",
    "onFocus",
    "onFocusCapture",
    "onBlur",
    "onBlurCapture",
    "onChange",
    "onChangeCapture",
    "onBeforeInput",
    "onBeforeInputCapture",
    "onInput",
    "onInputCapture",
    "onReset",
    "onResetCapture",
    "onSubmit",
    "onSubmitCapture",
    "onInvalid",
    "onInvalidCapture",
    "onLoad",
    "onLoadCapture",
    "onError",
    "onErrorCapture",
    "onKeyDown",
    "onKeyDownCapture",
    "onKeyPress",
    "onKeyPressCapture",
    "onKeyUp",
    "onKeyUpCapture",
    "onAbort",
    "onAbortCapture",
    "onCanPlay",
    "onCanPlayCapture",
    "onCanPlayThrough",
    "onCanPlayThroughCapture",
    "onDurationChange",
    "onDurationChangeCapture",
    "onEmptied",
    "onEmptiedCapture",
    "onEncrypted",
    "onEncryptedCapture",
    "onEnded",
    "onEndedCapture",
    "onLoadedData",
    "onLoadedDataCapture",
    "onLoadedMetadata",
    "onLoadedMetadataCapture",
    "onLoadStart",
    "onLoadStartCapture",
    "onPause",
    "onPauseCapture",
    "onPlay",
    "onPlayCapture",
    "onPlaying",
    "onPlayingCapture",
    "onProgress",
    "onProgressCapture",
    "onRateChange",
    "onRateChangeCapture",
    "onSeeked",
    "onSeekedCapture",
    "onSeeking",
    "onSeekingCapture",
    "onStalled",
    "onStalledCapture",
    "onSuspend",
    "onSuspendCapture",
    "onTimeUpdate",
    "onTimeUpdateCapture",
    "onVolumeChange",
    "onVolumeChangeCapture",
    "onWaiting",
    "onWaitingCapture",
    "onAuxClick",
    "onAuxClickCapture",
    "onClick",
    "onClickCapture",
    "onContextMenu",
    "onContextMenuCapture",
    "onDoubleClick",
    "onDoubleClickCapture",
    "onDrag",
    "onDragCapture",
    "onDragEnd",
    "onDragEndCapture",
    "onDragEnter",
    "onDragEnterCapture",
    "onDragExit",
    "onDragExitCapture",
    "onDragLeave",
    "onDragLeaveCapture",
    "onDragOver",
    "onDragOverCapture",
    "onDragStart",
    "onDragStartCapture",
    "onDrop",
    "onDropCapture",
    "onMouseDown",
    "onMouseDownCapture",
    "onMouseEnter",
    "onMouseLeave",
    "onMouseMove",
    "onMouseMoveCapture",
    "onMouseOut",
    "onMouseOutCapture",
    "onMouseOver",
    "onMouseOverCapture",
    "onMouseUp",
    "onMouseUpCapture",
    "onSelect",
    "onSelectCapture",
    "onTouchCancel",
    "onTouchCancelCapture",
    "onTouchEnd",
    "onTouchEndCapture",
    "onTouchMove",
    "onTouchMoveCapture",
    "onTouchStart",
    "onTouchStartCapture",
    "onPointerDown",
    "onPointerDownCapture",
    "onPointerMove",
    "onPointerMoveCapture",
    "onPointerUp",
    "onPointerUpCapture",
    "onPointerCancel",
    "onPointerCancelCapture",
    "onPointerEnter",
    "onPointerEnterCapture",
    "onPointerLeave",
    "onPointerLeaveCapture",
    "onPointerOver",
    "onPointerOverCapture",
    "onPointerOut",
    "onPointerOutCapture",
    "onGotPointerCapture",
    "onGotPointerCaptureCapture",
    "onLostPointerCapture",
    "onLostPointerCaptureCapture",
    "onScroll",
    "onScrollCapture",
    "onWheel",
    "onWheelCapture",
    "onAnimationStart",
    "onAnimationStartCapture",
    "onAnimationEnd",
    "onAnimationEndCapture",
    "onAnimationIteration",
    "onAnimationIterationCapture",
    "onTransitionEnd",
    "onTransitionEndCapture"
  ];
  var adaptEventHandlers = (props, newHandler) => {
    if (!props || typeof props === "function" || typeof props === "boolean") {
      return null;
    }
    let inputProps = props;
    if ((0, import_react.isValidElement)(props)) {
      inputProps = props.props;
    }
    if (typeof inputProps !== "object" && typeof inputProps !== "function") {
      return null;
    }
    const out = {};
    Object.keys(inputProps).forEach((key) => {
      if (EventKeys.includes(key)) {
        out[key] = newHandler || ((e) => inputProps[key](inputProps, e));
      }
    });
    return out;
  };
  var getEventHandlerOfChild = (originalHandler, data, index) => (e) => {
    originalHandler(data, index, e);
    return null;
  };
  var adaptEventsOfChild = (props, data, index) => {
    if (props === null || typeof props !== "object" && typeof props !== "function") {
      return null;
    }
    let out = null;
    Object.keys(props).forEach((key) => {
      const item = props[key];
      if (EventKeys.includes(key) && typeof item === "function") {
        if (!out) out = {};
        out[key] = getEventHandlerOfChild(item, data, index);
      }
    });
    return out;
  };

  // .local/recharts-baseline/src/util/ReactUtils.ts
  var getDisplayName = (Comp) => {
    if (typeof Comp === "string") {
      return Comp;
    }
    if (!Comp) {
      return "";
    }
    return Comp.displayName || Comp.name || "Component";
  };
  var lastChildren = null;
  var lastResult = null;
  var toArray = (children) => {
    if (children === lastChildren && Array.isArray(lastResult)) {
      return lastResult;
    }
    let result = [];
    import_react2.Children.forEach(children, (child) => {
      if (isNullish(child)) return;
      if ((0, import_react_is.isFragment)(child)) {
        result = result.concat(toArray(child.props.children));
      } else {
        result.push(child);
      }
    });
    lastResult = result;
    lastChildren = children;
    return result;
  };
  function findAllByType(children, type) {
    const result = [];
    let types = [];
    if (Array.isArray(type)) {
      types = type.map((t) => getDisplayName(t));
    } else {
      types = [getDisplayName(type)];
    }
    toArray(children).forEach((child) => {
      const childType = get(child, "type.displayName") || get(child, "type.name");
      if (types.indexOf(childType) !== -1) {
        result.push(child);
      }
    });
    return result;
  }
  var isValidSpreadableProp = (property2, key, includeEvents, svgElementType) => {
    const matchingElementTypeKeys = (svgElementType && FilteredElementKeyMap?.[svgElementType]) ?? [];
    return key.startsWith("data-") || typeof property2 !== "function" && (svgElementType && matchingElementTypeKeys.includes(key) || SVGElementPropKeys.includes(key)) || includeEvents && EventKeys.includes(key);
  };
  var filterProps = (props, includeEvents, svgElementType) => {
    if (!props || typeof props === "function" || typeof props === "boolean") {
      return null;
    }
    let inputProps = props;
    if ((0, import_react2.isValidElement)(props)) {
      inputProps = props.props;
    }
    if (typeof inputProps !== "object" && typeof inputProps !== "function") {
      return null;
    }
    const out = {};
    Object.keys(inputProps).forEach((key) => {
      if (isValidSpreadableProp(inputProps?.[key], key, includeEvents, svgElementType)) {
        out[key] = inputProps[key];
      }
    });
    return out;
  };

  // .local/recharts-baseline/src/container/Surface.tsx
  var Surface = (0, import_react3.forwardRef)((props, ref) => {
    const { children, width, height, viewBox, className, style, title, desc, ...others } = props;
    const svgView = viewBox || { width, height, x: 0, y: 0 };
    const layerClass = clsx("recharts-surface", className);
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        ...filterProps(others, true, "svg"),
        className: layerClass,
        width,
        height,
        style,
        viewBox: `${svgView.x} ${svgView.y} ${svgView.width} ${svgView.height}`,
        ref
      },
      /* @__PURE__ */ React.createElement("title", null, title),
      /* @__PURE__ */ React.createElement("desc", null, desc),
      children
    );
  });

  // .local/recharts-baseline/src/container/Layer.tsx
  var React2 = __toESM(require_react());
  var Layer = React2.forwardRef((props, ref) => {
    const { children, className, ...others } = props;
    const layerClass = clsx("recharts-layer", className);
    return /* @__PURE__ */ React2.createElement("g", { className: layerClass, ...filterProps(others, true), ref }, children);
  });

  // .local/recharts-baseline/src/component/Legend.tsx
  var React6 = __toESM(require_react());
  var import_react12 = __toESM(require_react());
  var import_react_dom = __toESM(require_react_dom());

  // .local/recharts-baseline/src/context/legendPortalContext.tsx
  var import_react4 = __toESM(require_react());
  var LegendPortalContext = (0, import_react4.createContext)(null);
  var useLegendPortal = () => (0, import_react4.useContext)(LegendPortalContext);

  // .local/recharts-baseline/src/component/DefaultLegendContent.tsx
  var React4 = __toESM(require_react());
  var import_react5 = __toESM(require_react());

  // .local/recharts-baseline/src/shape/Symbols.tsx
  var React3 = __toESM(require_react());

  // configs/task-deps/node_modules/d3-path/dist/d3-path.mjs
  var pi = Math.PI;
  var tau = 2 * pi;
  var epsilon = 1e-6;
  var tauEpsilon = tau - epsilon;
  function append(strings) {
    this._ += strings[0];
    for (let i = 1, n = strings.length; i < n; ++i) {
      this._ += arguments[i] + strings[i];
    }
  }
  function appendRound(digits) {
    let d = Math.floor(digits);
    if (!(d >= 0)) throw new Error(`invalid digits: ${digits}`);
    if (d > 15) return append;
    const k2 = 10 ** d;
    return function(strings) {
      this._ += strings[0];
      for (let i = 1, n = strings.length; i < n; ++i) {
        this._ += Math.round(arguments[i] * k2) / k2 + strings[i];
      }
    };
  }
  function equal(x0, y0, x1, y1) {
    return x0 === x1 && y0 === y1;
  }
  function equalRound(digits) {
    const d = Math.floor(digits);
    if (!(d <= 15)) return equal;
    const k2 = 10 ** d;
    const r2 = function(value2) {
      return Math.round(value2 * k2);
    };
    return function(x0, y0, x1, y1) {
      return r2(x0) === r2(x1) && r2(y0) === r2(y1);
    };
  }
  var Path = class {
    constructor(digits) {
      this._x0 = this._y0 = // start of current subpath
      this._x1 = this._y1 = null;
      this._ = "";
      this._append = digits == null ? append : appendRound(digits);
      this._equal = digits == null ? equal : equalRound(digits);
    }
    moveTo(x2, y2) {
      this._append`M${this._x0 = this._x1 = +x2},${this._y0 = this._y1 = +y2}`;
    }
    closePath() {
      if (this._x1 !== null) {
        this._x1 = this._x0, this._y1 = this._y0;
        this._append`Z`;
      }
    }
    lineTo(x2, y2) {
      this._append`L${this._x1 = +x2},${this._y1 = +y2}`;
    }
    quadraticCurveTo(x1, y1, x2, y2) {
      this._append`Q${+x1},${+y1},${this._x1 = +x2},${this._y1 = +y2}`;
    }
    bezierCurveTo(x1, y1, x2, y2, x3, y3) {
      this._append`C${+x1},${+y1},${+x2},${+y2},${this._x1 = +x3},${this._y1 = +y3}`;
    }
    arcTo(x1, y1, x2, y2, r2) {
      x1 = +x1, y1 = +y1, x2 = +x2, y2 = +y2, r2 = +r2;
      if (r2 < 0) throw new Error(`negative radius: ${r2}`);
      let x0 = this._x1, y0 = this._y1, x21 = x2 - x1, y21 = y2 - y1, x01 = x0 - x1, y01 = y0 - y1, l01_2 = x01 * x01 + y01 * y01;
      if (this._x1 === null) {
        this._append`M${this._x1 = x1},${this._y1 = y1}`;
      } else if (!(l01_2 > epsilon)) ;
      else if (!(Math.abs(y01 * x21 - y21 * x01) > epsilon) || !r2) {
        this._append`L${this._x1 = x1},${this._y1 = y1}`;
      } else {
        let x20 = x2 - x0, y20 = y2 - y0, l21_2 = x21 * x21 + y21 * y21, l20_2 = x20 * x20 + y20 * y20, l21 = Math.sqrt(l21_2), l01 = Math.sqrt(l01_2), l = r2 * Math.tan((pi - Math.acos((l21_2 + l01_2 - l20_2) / (2 * l21 * l01))) / 2), t01 = l / l01, t21 = l / l21;
        if (Math.abs(t01 - 1) > epsilon) {
          this._append`L${x1 + t01 * x01},${y1 + t01 * y01}`;
        }
        this._append`A${r2},${r2},0,0,${+(y01 * x20 > x01 * y20)},${this._x1 = x1 + t21 * x21},${this._y1 = y1 + t21 * y21}`;
      }
    }
    arc(x2, y2, r2, a0, a1, ccw) {
      x2 = +x2, y2 = +y2, r2 = +r2, ccw = !!ccw;
      if (r2 < 0) throw new Error(`negative radius: ${r2}`);
      let dx = r2 * Math.cos(a0), dy = r2 * Math.sin(a0), x0 = x2 + dx, y0 = y2 + dy, cw = 1 ^ ccw, da = ccw ? a0 - a1 : a1 - a0;
      if (this._x1 === null) {
        this._append`M${x0},${y0}`;
      } else if (Math.abs(this._x1 - x0) > epsilon || Math.abs(this._y1 - y0) > epsilon) {
        this._append`L${x0},${y0}`;
      }
      if (!r2) return;
      if (da < 0) da = da % tau + tau;
      if (da > tauEpsilon) {
        this._append`A${r2},${r2},0,1,${cw},${x2 - dx},${y2 - dy}A${r2},${r2},0,1,${cw},${this._x1 = x0},${this._y1 = y0}`;
      } else if (da > epsilon) {
        const x1 = x2 + r2 * Math.cos(a1);
        const y1 = y2 + r2 * Math.sin(a1);
        if (da >= pi && this._equal(x0, y0, x1, y1)) {
          da /= 2;
          let a00 = a0 + da;
          this._append`A${r2},${r2},0,${+(da >= pi)},${cw},${x2 + r2 * Math.cos(a00)},${y2 + r2 * Math.sin(a00)}`;
        }
        this._append`A${r2},${r2},0,${+(da >= pi)},${cw},${this._x1 = x1},${this._y1 = y1}`;
      }
    }
    rect(x2, y2, w, h) {
      this._append`M${this._x0 = this._x1 = +x2},${this._y0 = this._y1 = +y2}h${w = +w}v${+h}h${-w}Z`;
    }
    toString() {
      return this._;
    }
  };
  function path() {
    return new Path();
  }
  path.prototype = Path.prototype;

  // configs/task-deps/node_modules/d3-shape/dist/d3-shape.mjs
  function constant(x2) {
    return function constant3() {
      return x2;
    };
  }
  var cos = Math.cos;
  var sin = Math.sin;
  var sqrt = Math.sqrt;
  var epsilon2 = 1e-12;
  var pi2 = Math.PI;
  var halfPi = pi2 / 2;
  var tau2 = 2 * pi2;
  function withPath(shape) {
    let digits = 3;
    shape.digits = function(_) {
      if (!arguments.length) return digits;
      if (_ == null) {
        digits = null;
      } else {
        const d = Math.floor(_);
        if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
        digits = d;
      }
      return shape;
    };
    return () => new Path(digits);
  }
  var slice = Array.prototype.slice;
  function array(x2) {
    return typeof x2 === "object" && "length" in x2 ? x2 : Array.from(x2);
  }
  function Linear(context) {
    this._context = context;
  }
  Linear.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
          break;
        case 1:
          this._point = 2;
        // falls through
        default:
          this._context.lineTo(x2, y2);
          break;
      }
    }
  };
  function curveLinear(context) {
    return new Linear(context);
  }
  function x(p) {
    return p[0];
  }
  function y(p) {
    return p[1];
  }
  function line(x$1, y$1) {
    var defined2 = constant(true), context = null, curve = curveLinear, output = null, path2 = withPath(line2);
    x$1 = typeof x$1 === "function" ? x$1 : x$1 === void 0 ? x : constant(x$1);
    y$1 = typeof y$1 === "function" ? y$1 : y$1 === void 0 ? y : constant(y$1);
    function line2(data) {
      var i, n = (data = array(data)).length, d, defined0 = false, buffer;
      if (context == null) output = curve(buffer = path2());
      for (i = 0; i <= n; ++i) {
        if (!(i < n && defined2(d = data[i], i, data)) === defined0) {
          if (defined0 = !defined0) output.lineStart();
          else output.lineEnd();
        }
        if (defined0) output.point(+x$1(d, i, data), +y$1(d, i, data));
      }
      if (buffer) return output = null, buffer + "" || null;
    }
    line2.x = function(_) {
      return arguments.length ? (x$1 = typeof _ === "function" ? _ : constant(+_), line2) : x$1;
    };
    line2.y = function(_) {
      return arguments.length ? (y$1 = typeof _ === "function" ? _ : constant(+_), line2) : y$1;
    };
    line2.defined = function(_) {
      return arguments.length ? (defined2 = typeof _ === "function" ? _ : constant(!!_), line2) : defined2;
    };
    line2.curve = function(_) {
      return arguments.length ? (curve = _, context != null && (output = curve(context)), line2) : curve;
    };
    line2.context = function(_) {
      return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), line2) : context;
    };
    return line2;
  }
  function area(x0, y0, y1) {
    var x1 = null, defined2 = constant(true), context = null, curve = curveLinear, output = null, path2 = withPath(area2);
    x0 = typeof x0 === "function" ? x0 : x0 === void 0 ? x : constant(+x0);
    y0 = typeof y0 === "function" ? y0 : y0 === void 0 ? constant(0) : constant(+y0);
    y1 = typeof y1 === "function" ? y1 : y1 === void 0 ? y : constant(+y1);
    function area2(data) {
      var i, j, k2, n = (data = array(data)).length, d, defined0 = false, buffer, x0z = new Array(n), y0z = new Array(n);
      if (context == null) output = curve(buffer = path2());
      for (i = 0; i <= n; ++i) {
        if (!(i < n && defined2(d = data[i], i, data)) === defined0) {
          if (defined0 = !defined0) {
            j = i;
            output.areaStart();
            output.lineStart();
          } else {
            output.lineEnd();
            output.lineStart();
            for (k2 = i - 1; k2 >= j; --k2) {
              output.point(x0z[k2], y0z[k2]);
            }
            output.lineEnd();
            output.areaEnd();
          }
        }
        if (defined0) {
          x0z[i] = +x0(d, i, data), y0z[i] = +y0(d, i, data);
          output.point(x1 ? +x1(d, i, data) : x0z[i], y1 ? +y1(d, i, data) : y0z[i]);
        }
      }
      if (buffer) return output = null, buffer + "" || null;
    }
    function arealine() {
      return line().defined(defined2).curve(curve).context(context);
    }
    area2.x = function(_) {
      return arguments.length ? (x0 = typeof _ === "function" ? _ : constant(+_), x1 = null, area2) : x0;
    };
    area2.x0 = function(_) {
      return arguments.length ? (x0 = typeof _ === "function" ? _ : constant(+_), area2) : x0;
    };
    area2.x1 = function(_) {
      return arguments.length ? (x1 = _ == null ? null : typeof _ === "function" ? _ : constant(+_), area2) : x1;
    };
    area2.y = function(_) {
      return arguments.length ? (y0 = typeof _ === "function" ? _ : constant(+_), y1 = null, area2) : y0;
    };
    area2.y0 = function(_) {
      return arguments.length ? (y0 = typeof _ === "function" ? _ : constant(+_), area2) : y0;
    };
    area2.y1 = function(_) {
      return arguments.length ? (y1 = _ == null ? null : typeof _ === "function" ? _ : constant(+_), area2) : y1;
    };
    area2.lineX0 = area2.lineY0 = function() {
      return arealine().x(x0).y(y0);
    };
    area2.lineY1 = function() {
      return arealine().x(x0).y(y1);
    };
    area2.lineX1 = function() {
      return arealine().x(x1).y(y0);
    };
    area2.defined = function(_) {
      return arguments.length ? (defined2 = typeof _ === "function" ? _ : constant(!!_), area2) : defined2;
    };
    area2.curve = function(_) {
      return arguments.length ? (curve = _, context != null && (output = curve(context)), area2) : curve;
    };
    area2.context = function(_) {
      return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), area2) : context;
    };
    return area2;
  }
  var curveRadialLinear = curveRadial(curveLinear);
  function Radial(curve) {
    this._curve = curve;
  }
  Radial.prototype = {
    areaStart: function() {
      this._curve.areaStart();
    },
    areaEnd: function() {
      this._curve.areaEnd();
    },
    lineStart: function() {
      this._curve.lineStart();
    },
    lineEnd: function() {
      this._curve.lineEnd();
    },
    point: function(a2, r2) {
      this._curve.point(r2 * Math.sin(a2), r2 * -Math.cos(a2));
    }
  };
  function curveRadial(curve) {
    function radial2(context) {
      return new Radial(curve(context));
    }
    radial2._curve = curve;
    return radial2;
  }
  var Bump = class {
    constructor(context, x2) {
      this._context = context;
      this._x = x2;
    }
    areaStart() {
      this._line = 0;
    }
    areaEnd() {
      this._line = NaN;
    }
    lineStart() {
      this._point = 0;
    }
    lineEnd() {
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    }
    point(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0: {
          this._point = 1;
          if (this._line) this._context.lineTo(x2, y2);
          else this._context.moveTo(x2, y2);
          break;
        }
        case 1:
          this._point = 2;
        // falls through
        default: {
          if (this._x) this._context.bezierCurveTo(this._x0 = (this._x0 + x2) / 2, this._y0, this._x0, y2, x2, y2);
          else this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + y2) / 2, x2, this._y0, x2, y2);
          break;
        }
      }
      this._x0 = x2, this._y0 = y2;
    }
  };
  function bumpX(context) {
    return new Bump(context, true);
  }
  function bumpY(context) {
    return new Bump(context, false);
  }
  var sqrt3$2 = sqrt(3);
  var circle = {
    draw(context, size) {
      const r2 = sqrt(size / pi2);
      context.moveTo(r2, 0);
      context.arc(0, 0, r2, 0, tau2);
    }
  };
  var cross = {
    draw(context, size) {
      const r2 = sqrt(size / 5) / 2;
      context.moveTo(-3 * r2, -r2);
      context.lineTo(-r2, -r2);
      context.lineTo(-r2, -3 * r2);
      context.lineTo(r2, -3 * r2);
      context.lineTo(r2, -r2);
      context.lineTo(3 * r2, -r2);
      context.lineTo(3 * r2, r2);
      context.lineTo(r2, r2);
      context.lineTo(r2, 3 * r2);
      context.lineTo(-r2, 3 * r2);
      context.lineTo(-r2, r2);
      context.lineTo(-3 * r2, r2);
      context.closePath();
    }
  };
  var tan30 = sqrt(1 / 3);
  var tan30_2 = tan30 * 2;
  var diamond = {
    draw(context, size) {
      const y2 = sqrt(size / tan30_2);
      const x2 = y2 * tan30;
      context.moveTo(0, -y2);
      context.lineTo(x2, 0);
      context.lineTo(0, y2);
      context.lineTo(-x2, 0);
      context.closePath();
    }
  };
  var square = {
    draw(context, size) {
      const w = sqrt(size);
      const x2 = -w / 2;
      context.rect(x2, x2, w, w);
    }
  };
  var ka = 0.8908130915292852;
  var kr = sin(pi2 / 10) / sin(7 * pi2 / 10);
  var kx = sin(tau2 / 10) * kr;
  var ky = -cos(tau2 / 10) * kr;
  var star = {
    draw(context, size) {
      const r2 = sqrt(size * ka);
      const x2 = kx * r2;
      const y2 = ky * r2;
      context.moveTo(0, -r2);
      context.lineTo(x2, y2);
      for (let i = 1; i < 5; ++i) {
        const a2 = tau2 * i / 5;
        const c2 = cos(a2);
        const s2 = sin(a2);
        context.lineTo(s2 * r2, -c2 * r2);
        context.lineTo(c2 * x2 - s2 * y2, s2 * x2 + c2 * y2);
      }
      context.closePath();
    }
  };
  var sqrt3$1 = sqrt(3);
  var triangle = {
    draw(context, size) {
      const y2 = -sqrt(size / (sqrt3$1 * 3));
      context.moveTo(0, y2 * 2);
      context.lineTo(-sqrt3$1 * y2, -y2);
      context.lineTo(sqrt3$1 * y2, -y2);
      context.closePath();
    }
  };
  var sqrt3 = sqrt(3);
  var c = -0.5;
  var s = sqrt(3) / 2;
  var k = 1 / sqrt(12);
  var a = (k / 2 + 1) * 3;
  var wye = {
    draw(context, size) {
      const r2 = sqrt(size / a);
      const x0 = r2 / 2, y0 = r2 * k;
      const x1 = x0, y1 = r2 * k + r2;
      const x2 = -x1, y2 = y1;
      context.moveTo(x0, y0);
      context.lineTo(x1, y1);
      context.lineTo(x2, y2);
      context.lineTo(c * x0 - s * y0, s * x0 + c * y0);
      context.lineTo(c * x1 - s * y1, s * x1 + c * y1);
      context.lineTo(c * x2 - s * y2, s * x2 + c * y2);
      context.lineTo(c * x0 + s * y0, c * y0 - s * x0);
      context.lineTo(c * x1 + s * y1, c * y1 - s * x1);
      context.lineTo(c * x2 + s * y2, c * y2 - s * x2);
      context.closePath();
    }
  };
  function Symbol2(type, size) {
    let context = null, path2 = withPath(symbol);
    type = typeof type === "function" ? type : constant(type || circle);
    size = typeof size === "function" ? size : constant(size === void 0 ? 64 : +size);
    function symbol() {
      let buffer;
      if (!context) context = buffer = path2();
      type.apply(this, arguments).draw(context, +size.apply(this, arguments));
      if (buffer) return context = null, buffer + "" || null;
    }
    symbol.type = function(_) {
      return arguments.length ? (type = typeof _ === "function" ? _ : constant(_), symbol) : type;
    };
    symbol.size = function(_) {
      return arguments.length ? (size = typeof _ === "function" ? _ : constant(+_), symbol) : size;
    };
    symbol.context = function(_) {
      return arguments.length ? (context = _ == null ? null : _, symbol) : context;
    };
    return symbol;
  }
  function noop() {
  }
  function point$3(that, x2, y2) {
    that._context.bezierCurveTo(
      (2 * that._x0 + that._x1) / 3,
      (2 * that._y0 + that._y1) / 3,
      (that._x0 + 2 * that._x1) / 3,
      (that._y0 + 2 * that._y1) / 3,
      (that._x0 + 4 * that._x1 + x2) / 6,
      (that._y0 + 4 * that._y1 + y2) / 6
    );
  }
  function Basis(context) {
    this._context = context;
  }
  Basis.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 3:
          point$3(this, this._x1, this._y1);
        // falls through
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
        // falls through
        default:
          point$3(this, x2, y2);
          break;
      }
      this._x0 = this._x1, this._x1 = x2;
      this._y0 = this._y1, this._y1 = y2;
    }
  };
  function basis(context) {
    return new Basis(context);
  }
  function BasisClosed(context) {
    this._context = context;
  }
  BasisClosed.prototype = {
    areaStart: noop,
    areaEnd: noop,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x2, this._y2);
          this._context.closePath();
          break;
        }
        case 2: {
          this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3);
          this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3);
          this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x2, this._y2);
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          break;
        }
      }
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x2 = x2, this._y2 = y2;
          break;
        case 1:
          this._point = 2;
          this._x3 = x2, this._y3 = y2;
          break;
        case 2:
          this._point = 3;
          this._x4 = x2, this._y4 = y2;
          this._context.moveTo((this._x0 + 4 * this._x1 + x2) / 6, (this._y0 + 4 * this._y1 + y2) / 6);
          break;
        default:
          point$3(this, x2, y2);
          break;
      }
      this._x0 = this._x1, this._x1 = x2;
      this._y0 = this._y1, this._y1 = y2;
    }
  };
  function basisClosed(context) {
    return new BasisClosed(context);
  }
  function BasisOpen(context) {
    this._context = context;
  }
  BasisOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          var x0 = (this._x0 + 4 * this._x1 + x2) / 6, y0 = (this._y0 + 4 * this._y1 + y2) / 6;
          this._line ? this._context.lineTo(x0, y0) : this._context.moveTo(x0, y0);
          break;
        case 3:
          this._point = 4;
        // falls through
        default:
          point$3(this, x2, y2);
          break;
      }
      this._x0 = this._x1, this._x1 = x2;
      this._y0 = this._y1, this._y1 = y2;
    }
  };
  function basisOpen(context) {
    return new BasisOpen(context);
  }
  function Bundle(context, beta) {
    this._basis = new Basis(context);
    this._beta = beta;
  }
  Bundle.prototype = {
    lineStart: function() {
      this._x = [];
      this._y = [];
      this._basis.lineStart();
    },
    lineEnd: function() {
      var x2 = this._x, y2 = this._y, j = x2.length - 1;
      if (j > 0) {
        var x0 = x2[0], y0 = y2[0], dx = x2[j] - x0, dy = y2[j] - y0, i = -1, t;
        while (++i <= j) {
          t = i / j;
          this._basis.point(
            this._beta * x2[i] + (1 - this._beta) * (x0 + t * dx),
            this._beta * y2[i] + (1 - this._beta) * (y0 + t * dy)
          );
        }
      }
      this._x = this._y = null;
      this._basis.lineEnd();
    },
    point: function(x2, y2) {
      this._x.push(+x2);
      this._y.push(+y2);
    }
  };
  var bundle = (function custom(beta) {
    function bundle2(context) {
      return beta === 1 ? new Basis(context) : new Bundle(context, beta);
    }
    bundle2.beta = function(beta2) {
      return custom(+beta2);
    };
    return bundle2;
  })(0.85);
  function point$2(that, x2, y2) {
    that._context.bezierCurveTo(
      that._x1 + that._k * (that._x2 - that._x0),
      that._y1 + that._k * (that._y2 - that._y0),
      that._x2 + that._k * (that._x1 - x2),
      that._y2 + that._k * (that._y1 - y2),
      that._x2,
      that._y2
    );
  }
  function Cardinal(context, tension) {
    this._context = context;
    this._k = (1 - tension) / 6;
  }
  Cardinal.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x2, this._y2);
          break;
        case 3:
          point$2(this, this._x1, this._y1);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
          break;
        case 1:
          this._point = 2;
          this._x1 = x2, this._y1 = y2;
          break;
        case 2:
          this._point = 3;
        // falls through
        default:
          point$2(this, x2, y2);
          break;
      }
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
    }
  };
  var cardinal = (function custom2(tension) {
    function cardinal2(context) {
      return new Cardinal(context, tension);
    }
    cardinal2.tension = function(tension2) {
      return custom2(+tension2);
    };
    return cardinal2;
  })(0);
  function CardinalClosed(context, tension) {
    this._context = context;
    this._k = (1 - tension) / 6;
  }
  CardinalClosed.prototype = {
    areaStart: noop,
    areaEnd: noop,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 2: {
          this._context.lineTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          this.point(this._x5, this._y5);
          break;
        }
      }
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x3 = x2, this._y3 = y2;
          break;
        case 1:
          this._point = 2;
          this._context.moveTo(this._x4 = x2, this._y4 = y2);
          break;
        case 2:
          this._point = 3;
          this._x5 = x2, this._y5 = y2;
          break;
        default:
          point$2(this, x2, y2);
          break;
      }
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
    }
  };
  var cardinalClosed = (function custom3(tension) {
    function cardinal2(context) {
      return new CardinalClosed(context, tension);
    }
    cardinal2.tension = function(tension2) {
      return custom3(+tension2);
    };
    return cardinal2;
  })(0);
  function CardinalOpen(context, tension) {
    this._context = context;
    this._k = (1 - tension) / 6;
  }
  CardinalOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
          break;
        case 3:
          this._point = 4;
        // falls through
        default:
          point$2(this, x2, y2);
          break;
      }
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
    }
  };
  var cardinalOpen = (function custom4(tension) {
    function cardinal2(context) {
      return new CardinalOpen(context, tension);
    }
    cardinal2.tension = function(tension2) {
      return custom4(+tension2);
    };
    return cardinal2;
  })(0);
  function point$1(that, x2, y2) {
    var x1 = that._x1, y1 = that._y1, x22 = that._x2, y22 = that._y2;
    if (that._l01_a > epsilon2) {
      var a2 = 2 * that._l01_2a + 3 * that._l01_a * that._l12_a + that._l12_2a, n = 3 * that._l01_a * (that._l01_a + that._l12_a);
      x1 = (x1 * a2 - that._x0 * that._l12_2a + that._x2 * that._l01_2a) / n;
      y1 = (y1 * a2 - that._y0 * that._l12_2a + that._y2 * that._l01_2a) / n;
    }
    if (that._l23_a > epsilon2) {
      var b = 2 * that._l23_2a + 3 * that._l23_a * that._l12_a + that._l12_2a, m = 3 * that._l23_a * (that._l23_a + that._l12_a);
      x22 = (x22 * b + that._x1 * that._l23_2a - x2 * that._l12_2a) / m;
      y22 = (y22 * b + that._y1 * that._l23_2a - y2 * that._l12_2a) / m;
    }
    that._context.bezierCurveTo(x1, y1, x22, y22, that._x2, that._y2);
  }
  function CatmullRom(context, alpha2) {
    this._context = context;
    this._alpha = alpha2;
  }
  CatmullRom.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x2, this._y2);
          break;
        case 3:
          this.point(this._x2, this._y2);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      if (this._point) {
        var x23 = this._x2 - x2, y23 = this._y2 - y2;
        this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
      }
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
        // falls through
        default:
          point$1(this, x2, y2);
          break;
      }
      this._l01_a = this._l12_a, this._l12_a = this._l23_a;
      this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
    }
  };
  var catmullRom = (function custom5(alpha2) {
    function catmullRom2(context) {
      return alpha2 ? new CatmullRom(context, alpha2) : new Cardinal(context, 0);
    }
    catmullRom2.alpha = function(alpha3) {
      return custom5(+alpha3);
    };
    return catmullRom2;
  })(0.5);
  function CatmullRomClosed(context, alpha2) {
    this._context = context;
    this._alpha = alpha2;
  }
  CatmullRomClosed.prototype = {
    areaStart: noop,
    areaEnd: noop,
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
      this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 1: {
          this._context.moveTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 2: {
          this._context.lineTo(this._x3, this._y3);
          this._context.closePath();
          break;
        }
        case 3: {
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          this.point(this._x5, this._y5);
          break;
        }
      }
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      if (this._point) {
        var x23 = this._x2 - x2, y23 = this._y2 - y2;
        this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
      }
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x3 = x2, this._y3 = y2;
          break;
        case 1:
          this._point = 2;
          this._context.moveTo(this._x4 = x2, this._y4 = y2);
          break;
        case 2:
          this._point = 3;
          this._x5 = x2, this._y5 = y2;
          break;
        default:
          point$1(this, x2, y2);
          break;
      }
      this._l01_a = this._l12_a, this._l12_a = this._l23_a;
      this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
    }
  };
  var catmullRomClosed = (function custom6(alpha2) {
    function catmullRom2(context) {
      return alpha2 ? new CatmullRomClosed(context, alpha2) : new CardinalClosed(context, 0);
    }
    catmullRom2.alpha = function(alpha3) {
      return custom6(+alpha3);
    };
    return catmullRom2;
  })(0.5);
  function CatmullRomOpen(context, alpha2) {
    this._context = context;
    this._alpha = alpha2;
  }
  CatmullRomOpen.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
      this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
    },
    lineEnd: function() {
      if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      if (this._point) {
        var x23 = this._x2 - x2, y23 = this._y2 - y2;
        this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
      }
      switch (this._point) {
        case 0:
          this._point = 1;
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
          break;
        case 3:
          this._point = 4;
        // falls through
        default:
          point$1(this, x2, y2);
          break;
      }
      this._l01_a = this._l12_a, this._l12_a = this._l23_a;
      this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
      this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
      this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
    }
  };
  var catmullRomOpen = (function custom7(alpha2) {
    function catmullRom2(context) {
      return alpha2 ? new CatmullRomOpen(context, alpha2) : new CardinalOpen(context, 0);
    }
    catmullRom2.alpha = function(alpha3) {
      return custom7(+alpha3);
    };
    return catmullRom2;
  })(0.5);
  function LinearClosed(context) {
    this._context = context;
  }
  LinearClosed.prototype = {
    areaStart: noop,
    areaEnd: noop,
    lineStart: function() {
      this._point = 0;
    },
    lineEnd: function() {
      if (this._point) this._context.closePath();
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      if (this._point) this._context.lineTo(x2, y2);
      else this._point = 1, this._context.moveTo(x2, y2);
    }
  };
  function linearClosed(context) {
    return new LinearClosed(context);
  }
  function sign(x2) {
    return x2 < 0 ? -1 : 1;
  }
  function slope3(that, x2, y2) {
    var h0 = that._x1 - that._x0, h1 = x2 - that._x1, s0 = (that._y1 - that._y0) / (h0 || h1 < 0 && -0), s1 = (y2 - that._y1) / (h1 || h0 < 0 && -0), p = (s0 * h1 + s1 * h0) / (h0 + h1);
    return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
  }
  function slope2(that, t) {
    var h = that._x1 - that._x0;
    return h ? (3 * (that._y1 - that._y0) / h - t) / 2 : t;
  }
  function point(that, t03, t13) {
    var x0 = that._x0, y0 = that._y0, x1 = that._x1, y1 = that._y1, dx = (x1 - x0) / 3;
    that._context.bezierCurveTo(x0 + dx, y0 + dx * t03, x1 - dx, y1 - dx * t13, x1, y1);
  }
  function MonotoneX(context) {
    this._context = context;
  }
  MonotoneX.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      switch (this._point) {
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
        case 3:
          point(this, this._t0, slope2(this, this._t0));
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      var t13 = NaN;
      x2 = +x2, y2 = +y2;
      if (x2 === this._x1 && y2 === this._y1) return;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          point(this, slope2(this, t13 = slope3(this, x2, y2)), t13);
          break;
        default:
          point(this, this._t0, t13 = slope3(this, x2, y2));
          break;
      }
      this._x0 = this._x1, this._x1 = x2;
      this._y0 = this._y1, this._y1 = y2;
      this._t0 = t13;
    }
  };
  function MonotoneY(context) {
    this._context = new ReflectContext(context);
  }
  (MonotoneY.prototype = Object.create(MonotoneX.prototype)).point = function(x2, y2) {
    MonotoneX.prototype.point.call(this, y2, x2);
  };
  function ReflectContext(context) {
    this._context = context;
  }
  ReflectContext.prototype = {
    moveTo: function(x2, y2) {
      this._context.moveTo(y2, x2);
    },
    closePath: function() {
      this._context.closePath();
    },
    lineTo: function(x2, y2) {
      this._context.lineTo(y2, x2);
    },
    bezierCurveTo: function(x1, y1, x2, y2, x3, y3) {
      this._context.bezierCurveTo(y1, x1, y2, x2, y3, x3);
    }
  };
  function monotoneX(context) {
    return new MonotoneX(context);
  }
  function monotoneY(context) {
    return new MonotoneY(context);
  }
  function Natural(context) {
    this._context = context;
  }
  Natural.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x = [];
      this._y = [];
    },
    lineEnd: function() {
      var x2 = this._x, y2 = this._y, n = x2.length;
      if (n) {
        this._line ? this._context.lineTo(x2[0], y2[0]) : this._context.moveTo(x2[0], y2[0]);
        if (n === 2) {
          this._context.lineTo(x2[1], y2[1]);
        } else {
          var px = controlPoints(x2), py = controlPoints(y2);
          for (var i0 = 0, i1 = 1; i1 < n; ++i0, ++i1) {
            this._context.bezierCurveTo(px[0][i0], py[0][i0], px[1][i0], py[1][i0], x2[i1], y2[i1]);
          }
        }
      }
      if (this._line || this._line !== 0 && n === 1) this._context.closePath();
      this._line = 1 - this._line;
      this._x = this._y = null;
    },
    point: function(x2, y2) {
      this._x.push(+x2);
      this._y.push(+y2);
    }
  };
  function controlPoints(x2) {
    var i, n = x2.length - 1, m, a2 = new Array(n), b = new Array(n), r2 = new Array(n);
    a2[0] = 0, b[0] = 2, r2[0] = x2[0] + 2 * x2[1];
    for (i = 1; i < n - 1; ++i) a2[i] = 1, b[i] = 4, r2[i] = 4 * x2[i] + 2 * x2[i + 1];
    a2[n - 1] = 2, b[n - 1] = 7, r2[n - 1] = 8 * x2[n - 1] + x2[n];
    for (i = 1; i < n; ++i) m = a2[i] / b[i - 1], b[i] -= m, r2[i] -= m * r2[i - 1];
    a2[n - 1] = r2[n - 1] / b[n - 1];
    for (i = n - 2; i >= 0; --i) a2[i] = (r2[i] - a2[i + 1]) / b[i];
    b[n - 1] = (x2[n] + a2[n - 1]) / 2;
    for (i = 0; i < n - 1; ++i) b[i] = 2 * x2[i + 1] - a2[i + 1];
    return [a2, b];
  }
  function natural(context) {
    return new Natural(context);
  }
  function Step(context, t) {
    this._context = context;
    this._t = t;
  }
  Step.prototype = {
    areaStart: function() {
      this._line = 0;
    },
    areaEnd: function() {
      this._line = NaN;
    },
    lineStart: function() {
      this._x = this._y = NaN;
      this._point = 0;
    },
    lineEnd: function() {
      if (0 < this._t && this._t < 1 && this._point === 2) this._context.lineTo(this._x, this._y);
      if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
      if (this._line >= 0) this._t = 1 - this._t, this._line = 1 - this._line;
    },
    point: function(x2, y2) {
      x2 = +x2, y2 = +y2;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
          break;
        case 1:
          this._point = 2;
        // falls through
        default: {
          if (this._t <= 0) {
            this._context.lineTo(this._x, y2);
            this._context.lineTo(x2, y2);
          } else {
            var x1 = this._x * (1 - this._t) + x2 * this._t;
            this._context.lineTo(x1, this._y);
            this._context.lineTo(x1, y2);
          }
          break;
        }
      }
      this._x = x2, this._y = y2;
    }
  };
  function step(context) {
    return new Step(context, 0.5);
  }
  function stepBefore(context) {
    return new Step(context, 0);
  }
  function stepAfter(context) {
    return new Step(context, 1);
  }
  function none$1(series2, order2) {
    if (!((n = series2.length) > 1)) return;
    for (var i = 1, j, s0, s1 = series2[order2[0]], n, m = s1.length; i < n; ++i) {
      s0 = s1, s1 = series2[order2[i]];
      for (j = 0; j < m; ++j) {
        s1[j][1] += s1[j][0] = isNaN(s0[j][1]) ? s0[j][0] : s0[j][1];
      }
    }
  }
  function none(series2) {
    var n = series2.length, o = new Array(n);
    while (--n >= 0) o[n] = n;
    return o;
  }
  function stackValue(d, key) {
    return d[key];
  }
  function stackSeries(key) {
    const series2 = [];
    series2.key = key;
    return series2;
  }
  function stack() {
    var keys = constant([]), order2 = none, offset = none$1, value2 = stackValue;
    function stack2(data) {
      var sz = Array.from(keys.apply(this, arguments), stackSeries), i, n = sz.length, j = -1, oz;
      for (const d of data) {
        for (i = 0, ++j; i < n; ++i) {
          (sz[i][j] = [0, +value2(d, sz[i].key, j, data)]).data = d;
        }
      }
      for (i = 0, oz = array(order2(sz)); i < n; ++i) {
        sz[oz[i]].index = i;
      }
      offset(sz, oz);
      return sz;
    }
    stack2.keys = function(_) {
      return arguments.length ? (keys = typeof _ === "function" ? _ : constant(Array.from(_)), stack2) : keys;
    };
    stack2.value = function(_) {
      return arguments.length ? (value2 = typeof _ === "function" ? _ : constant(+_), stack2) : value2;
    };
    stack2.order = function(_) {
      return arguments.length ? (order2 = _ == null ? none : typeof _ === "function" ? _ : constant(Array.from(_)), stack2) : order2;
    };
    stack2.offset = function(_) {
      return arguments.length ? (offset = _ == null ? none$1 : _, stack2) : offset;
    };
    return stack2;
  }
  function expand(series2, order2) {
    if (!((n = series2.length) > 0)) return;
    for (var i, n, j = 0, m = series2[0].length, y2; j < m; ++j) {
      for (y2 = i = 0; i < n; ++i) y2 += series2[i][j][1] || 0;
      if (y2) for (i = 0; i < n; ++i) series2[i][j][1] /= y2;
    }
    none$1(series2, order2);
  }
  function silhouette(series2, order2) {
    if (!((n = series2.length) > 0)) return;
    for (var j = 0, s0 = series2[order2[0]], n, m = s0.length; j < m; ++j) {
      for (var i = 0, y2 = 0; i < n; ++i) y2 += series2[i][j][1] || 0;
      s0[j][1] += s0[j][0] = -y2 / 2;
    }
    none$1(series2, order2);
  }
  function wiggle(series2, order2) {
    if (!((n = series2.length) > 0) || !((m = (s0 = series2[order2[0]]).length) > 0)) return;
    for (var y2 = 0, j = 1, s0, m, n; j < m; ++j) {
      for (var i = 0, s1 = 0, s2 = 0; i < n; ++i) {
        var si = series2[order2[i]], sij0 = si[j][1] || 0, sij1 = si[j - 1][1] || 0, s3 = (sij0 - sij1) / 2;
        for (var k2 = 0; k2 < i; ++k2) {
          var sk = series2[order2[k2]], skj0 = sk[j][1] || 0, skj1 = sk[j - 1][1] || 0;
          s3 += skj0 - skj1;
        }
        s1 += sij0, s2 += s3 * sij0;
      }
      s0[j - 1][1] += s0[j - 1][0] = y2;
      if (s1) y2 -= s2 / s1;
    }
    s0[j - 1][1] += s0[j - 1][0] = y2;
    none$1(series2, order2);
  }

  // .local/recharts-baseline/src/shape/Symbols.tsx
  var symbolFactories = {
    symbolCircle: circle,
    symbolCross: cross,
    symbolDiamond: diamond,
    symbolSquare: square,
    symbolStar: star,
    symbolTriangle: triangle,
    symbolWye: wye
  };
  var RADIAN = Math.PI / 180;
  var getSymbolFactory = (type) => {
    const name = `symbol${upperFirst(type)}`;
    return symbolFactories[name] || circle;
  };
  var calculateAreaSize = (size, sizeType, type) => {
    if (sizeType === "area") {
      return size;
    }
    switch (type) {
      case "cross":
        return 5 * size * size / 9;
      case "diamond":
        return 0.5 * size * size / Math.sqrt(3);
      case "square":
        return size * size;
      case "star": {
        const angle = 18 * RADIAN;
        return 1.25 * size * size * (Math.tan(angle) - Math.tan(angle * 2) * Math.tan(angle) ** 2);
      }
      case "triangle":
        return Math.sqrt(3) * size * size / 4;
      case "wye":
        return (21 - 10 * Math.sqrt(3)) * size * size / 8;
      default:
        return Math.PI * size * size / 4;
    }
  };
  var registerSymbol = (key, factory) => {
    symbolFactories[`symbol${upperFirst(key)}`] = factory;
  };
  var Symbols = ({ type = "circle", size = 64, sizeType = "area", ...rest }) => {
    const props = { ...rest, type, size, sizeType };
    const getPath3 = () => {
      const symbolFactory = getSymbolFactory(type);
      const symbol = Symbol2().type(symbolFactory).size(calculateAreaSize(size, sizeType, type));
      return symbol();
    };
    const { className, cx, cy } = props;
    const filteredProps = filterProps(props, true);
    if (cx === +cx && cy === +cy && size === +size) {
      return /* @__PURE__ */ React3.createElement(
        "path",
        {
          ...filteredProps,
          className: clsx("recharts-symbols", className),
          transform: `translate(${cx}, ${cy})`,
          d: getPath3()
        }
      );
    }
    return null;
  };
  Symbols.registerSymbol = registerSymbol;

  // .local/recharts-baseline/src/component/DefaultLegendContent.tsx
  var SIZE = 32;
  var DefaultLegendContent = class extends import_react5.PureComponent {
    static {
      this.displayName = "Legend";
    }
    static {
      this.defaultProps = {
        align: "center",
        iconSize: 14,
        inactiveColor: "#ccc",
        layout: "horizontal",
        verticalAlign: "middle"
      };
    }
    /**
     * Render the path of icon
     * @param data Data of each legend item
     * @param iconType if defined, it will always render this icon. If undefined then it uses icon from data.type
     * @return Path element
     */
    renderIcon(data, iconType) {
      const { inactiveColor } = this.props;
      const halfSize = SIZE / 2;
      const sixthSize = SIZE / 6;
      const thirdSize = SIZE / 3;
      const color2 = data.inactive ? inactiveColor : data.color;
      const preferredIcon = iconType ?? data.type;
      if (preferredIcon === "none") {
        return null;
      }
      if (preferredIcon === "plainline") {
        return /* @__PURE__ */ React4.createElement(
          "line",
          {
            strokeWidth: 4,
            fill: "none",
            stroke: color2,
            strokeDasharray: data.payload.strokeDasharray,
            x1: 0,
            y1: halfSize,
            x2: SIZE,
            y2: halfSize,
            className: "recharts-legend-icon"
          }
        );
      }
      if (preferredIcon === "line") {
        return /* @__PURE__ */ React4.createElement(
          "path",
          {
            strokeWidth: 4,
            fill: "none",
            stroke: color2,
            d: `M0,${halfSize}h${thirdSize}
            A${sixthSize},${sixthSize},0,1,1,${2 * thirdSize},${halfSize}
            H${SIZE}M${2 * thirdSize},${halfSize}
            A${sixthSize},${sixthSize},0,1,1,${thirdSize},${halfSize}`,
            className: "recharts-legend-icon"
          }
        );
      }
      if (preferredIcon === "rect") {
        return /* @__PURE__ */ React4.createElement(
          "path",
          {
            stroke: "none",
            fill: color2,
            d: `M0,${SIZE / 8}h${SIZE}v${SIZE * 3 / 4}h${-SIZE}z`,
            className: "recharts-legend-icon"
          }
        );
      }
      if (React4.isValidElement(data.legendIcon)) {
        const iconProps = { ...data };
        delete iconProps.legendIcon;
        return React4.cloneElement(data.legendIcon, iconProps);
      }
      return /* @__PURE__ */ React4.createElement(Symbols, { fill: color2, cx: halfSize, cy: halfSize, size: SIZE, sizeType: "diameter", type: preferredIcon });
    }
    /**
     * Draw items of legend
     * @return Items
     */
    renderItems() {
      const { payload, iconSize, layout, formatter, inactiveColor, iconType } = this.props;
      const viewBox = { x: 0, y: 0, width: SIZE, height: SIZE };
      const itemStyle = {
        display: layout === "horizontal" ? "inline-block" : "block",
        marginRight: 10
      };
      const svgStyle = { display: "inline-block", verticalAlign: "middle", marginRight: 4 };
      return payload.map((entry, i) => {
        const finalFormatter = entry.formatter || formatter;
        const className = clsx({
          "recharts-legend-item": true,
          [`legend-item-${i}`]: true,
          inactive: entry.inactive
        });
        if (entry.type === "none") {
          return null;
        }
        const color2 = entry.inactive ? inactiveColor : entry.color;
        const finalValue = finalFormatter ? finalFormatter(entry.value, entry, i) : entry.value;
        return /* @__PURE__ */ React4.createElement(
          "li",
          {
            className,
            style: itemStyle,
            key: `legend-item-${i}`,
            ...adaptEventsOfChild(this.props, entry, i)
          },
          /* @__PURE__ */ React4.createElement(
            Surface,
            {
              width: iconSize,
              height: iconSize,
              viewBox,
              style: svgStyle,
              "aria-label": `${finalValue} legend icon`
            },
            this.renderIcon(entry, iconType)
          ),
          /* @__PURE__ */ React4.createElement("span", { className: "recharts-legend-item-text", style: { color: color2 } }, finalValue)
        );
      });
    }
    render() {
      const { payload, layout, align } = this.props;
      if (!payload || !payload.length) {
        return null;
      }
      const finalStyle = {
        padding: 0,
        margin: 0,
        textAlign: layout === "horizontal" ? align : "left"
      };
      return /* @__PURE__ */ React4.createElement("ul", { className: "recharts-default-legend", style: finalStyle }, this.renderItems());
    }
  };

  // configs/task-deps/node_modules/es-toolkit/dist/array/uniqBy.mjs
  function uniqBy(arr, mapper) {
    const map3 = /* @__PURE__ */ new Map();
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      const key = mapper(item, i, arr);
      if (!map3.has(key)) map3.set(key, item);
    }
    return Array.from(map3.values());
  }

  // configs/task-deps/node_modules/es-toolkit/dist/function/ary.mjs
  function ary(func, n) {
    return function(...args) {
      return func.apply(this, args.slice(0, n));
    };
  }

  // configs/task-deps/node_modules/es-toolkit/dist/function/identity.mjs
  function identity(x2) {
    return x2;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/predicate/isLength.mjs
  function isLength(value2) {
    return Number.isSafeInteger(value2) && value2 >= 0;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
  function isArrayLike(value2) {
    return value2 != null && typeof value2 !== "function" && isLength(value2.length);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/object/property.mjs
  function property(path2) {
    return function(object2) {
      return get(object2, path2);
    };
  }

  // configs/task-deps/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
  function isPrimitive(value2) {
    return value2 == null || typeof value2 !== "object" && typeof value2 !== "function";
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
  function getTag(value2) {
    if (value2 == null) return value2 === void 0 ? "[object Undefined]" : "[object Null]";
    return Object.prototype.toString.call(value2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
  var regexpTag = "[object RegExp]";
  var stringTag = "[object String]";
  var numberTag = "[object Number]";
  var booleanTag = "[object Boolean]";
  var argumentsTag = "[object Arguments]";
  var symbolTag = "[object Symbol]";
  var dateTag = "[object Date]";
  var mapTag = "[object Map]";
  var setTag = "[object Set]";
  var arrayTag = "[object Array]";
  var functionTag = "[object Function]";
  var arrayBufferTag = "[object ArrayBuffer]";
  var objectTag = "[object Object]";
  var errorTag = "[object Error]";
  var dataViewTag = "[object DataView]";
  var uint8ArrayTag = "[object Uint8Array]";
  var uint8ClampedArrayTag = "[object Uint8ClampedArray]";
  var uint16ArrayTag = "[object Uint16Array]";
  var uint32ArrayTag = "[object Uint32Array]";
  var bigUint64ArrayTag = "[object BigUint64Array]";
  var int8ArrayTag = "[object Int8Array]";
  var int16ArrayTag = "[object Int16Array]";
  var int32ArrayTag = "[object Int32Array]";
  var bigInt64ArrayTag = "[object BigInt64Array]";
  var float32ArrayTag = "[object Float32Array]";
  var float64ArrayTag = "[object Float64Array]";

  // configs/task-deps/node_modules/es-toolkit/dist/compat/util/eq.mjs
  function eq(value2, other) {
    return value2 === other || Number.isNaN(value2) && Number.isNaN(other);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isObject.mjs
  function isObject(value2) {
    return value2 !== null && (typeof value2 === "object" || typeof value2 === "function");
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isMatchWith.mjs
  function isMatchWith(target, source, compare) {
    if (typeof compare !== "function") return isMatchWith(target, source, () => void 0);
    return isMatchWithInternal(target, source, function doesMatch(objValue, srcValue, key, object2, source2, stack2) {
      const isEqual2 = compare(objValue, srcValue, key, object2, source2, stack2);
      if (isEqual2 !== void 0) return Boolean(isEqual2);
      return isMatchWithInternal(objValue, srcValue, doesMatch, stack2, false);
    }, /* @__PURE__ */ new Map(), true);
  }
  function isMatchWithInternal(target, source, compare, stack2, isRoot = false) {
    if (source === target) return true;
    switch (typeof source) {
      case "object":
        return isObjectMatch(target, source, compare, stack2, isRoot);
      case "function":
        if (Object.keys(source).length > 0) return isMatchWithInternal(target, Object.assign({}, source), compare, stack2, isRoot);
        return eq(target, source);
      default:
        if (!isObject(target)) return eq(target, source);
        if (isRoot) {
          if (typeof source === "string") return source === "";
          return true;
        }
        return eq(target, source);
    }
  }
  function isObjectMatch(target, source, compare, stack2, isRoot = false) {
    if (source == null) return true;
    if (Array.isArray(source)) return isArrayMatch(target, source, compare, stack2);
    if (source instanceof Map) return isMapMatch(target, source, compare, stack2);
    if (source instanceof Set) return isSetMatch(target, source, compare, stack2);
    const keys = Object.keys(source);
    if (target == null) return isRoot && keys.length === 0;
    if (isRoot) {
      if (isPrimitive(target)) target = Object(target);
    } else {
      if (getTag(source) === "[object Error]") return getTag(target) === "[object Error]" && target.name === source.name && target.message === source.message;
      const tag = getTag(target);
      if (tag !== "[object Object]" && tag !== "[object Arguments]") return false;
    }
    if (keys.length === 0) return true;
    if (stack2 === null || stack2 === void 0 ? void 0 : stack2.has(source)) return stack2.get(source) === target;
    stack2 === null || stack2 === void 0 || stack2.set(source, target);
    try {
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (!(key in target)) return false;
        if (source[key] === void 0 && target[key] !== void 0) return false;
        if (source[key] === null && target[key] !== null) return false;
        if (!compare(target[key], source[key], key, target, source, stack2)) return false;
      }
      return true;
    } finally {
      stack2 === null || stack2 === void 0 || stack2.delete(source);
    }
  }
  function isMapMatch(target, source, compare, stack2) {
    if (source.size === 0) return true;
    if (!(target instanceof Map)) return false;
    for (const [key, sourceValue] of source.entries()) if (compare(target.get(key), sourceValue, key, target, source, stack2) === false) return false;
    return true;
  }
  function isArrayMatch(target, source, compare, stack2) {
    if (source.length === 0) return true;
    if (!Array.isArray(target)) return false;
    const countedIndex = /* @__PURE__ */ new Set();
    for (let i = 0; i < source.length; i++) {
      const sourceItem = source[i];
      let found = false;
      for (let j = 0; j < target.length; j++) {
        if (countedIndex.has(j)) continue;
        const targetItem = target[j];
        let matches2 = false;
        if (compare(targetItem, sourceItem, i, target, source, stack2)) matches2 = true;
        if (matches2) {
          countedIndex.add(j);
          found = true;
          break;
        }
      }
      if (!found) return false;
    }
    return true;
  }
  function isSetMatch(target, source, compare, stack2) {
    if (source.size === 0) return true;
    if (!(target instanceof Set)) return false;
    return isArrayMatch([...target], [...source], compare, stack2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isMatch.mjs
  function isMatch(target, source) {
    return isMatchWith(target, source, () => void 0);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
  function getSymbols(object2) {
    return Object.getOwnPropertySymbols(object2).filter((symbol) => Object.prototype.propertyIsEnumerable.call(object2, symbol));
  }

  // configs/task-deps/node_modules/es-toolkit/dist/_internal/globalThis.mjs
  var globalThis_ = typeof globalThis === "object" && globalThis || typeof window === "object" && window || typeof self === "object" && self || typeof global === "object" && global || /* @__PURE__ */ (function() {
    return this;
  })();

  // configs/task-deps/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
  function isBuffer(x2) {
    return typeof globalThis_.Buffer !== "undefined" && globalThis_.Buffer.isBuffer(x2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isBuffer.mjs
  function isBuffer2(x2) {
    return isBuffer(x2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
  function isTypedArray(x2) {
    return ArrayBuffer.isView(x2) && !(x2 instanceof DataView);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
  function isTypedArray2(x2) {
    return isTypedArray(x2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
  function cloneDeepWith(obj, customizer) {
    return cloneDeepWithImpl(obj, void 0, obj, /* @__PURE__ */ new Map(), customizer);
  }
  function cloneDeepWithImpl(valueToClone, keyToClone, objectToClone, stack2, customizer) {
    if (customizer != null) {
      const cloned = customizer(valueToClone, keyToClone, objectToClone, stack2);
      if (cloned !== void 0) return cloned;
    }
    if (isPrimitive(valueToClone)) return valueToClone;
    if (stack2.has(valueToClone)) return stack2.get(valueToClone);
    if (Array.isArray(valueToClone)) {
      const result = new Array(valueToClone.length);
      stack2.set(valueToClone, result);
      for (let i = 0; i < valueToClone.length; i++) result[i] = cloneDeepWithImpl(valueToClone[i], i, objectToClone, stack2, customizer);
      if (hasOwn(valueToClone, "index")) result.index = valueToClone.index;
      if (hasOwn(valueToClone, "input")) result.input = valueToClone.input;
      return result;
    }
    if (valueToClone instanceof Date) return new Date(valueToClone.getTime());
    if (valueToClone instanceof RegExp) {
      const result = new RegExp(valueToClone.source, valueToClone.flags);
      result.lastIndex = valueToClone.lastIndex;
      return result;
    }
    if (valueToClone instanceof Map) {
      const result = /* @__PURE__ */ new Map();
      stack2.set(valueToClone, result);
      valueToClone.forEach((value2, key) => {
        result.set(key, cloneDeepWithImpl(value2, key, objectToClone, stack2, customizer));
      });
      return result;
    }
    if (valueToClone instanceof Set) {
      const result = /* @__PURE__ */ new Set();
      stack2.set(valueToClone, result);
      valueToClone.forEach((value2) => {
        result.add(cloneDeepWithImpl(value2, void 0, objectToClone, stack2, customizer));
      });
      return result;
    }
    if (isBuffer2(valueToClone)) return valueToClone.subarray();
    if (isTypedArray2(valueToClone)) {
      const result = new (Object.getPrototypeOf(valueToClone)).constructor(valueToClone.length);
      stack2.set(valueToClone, result);
      for (let i = 0; i < valueToClone.length; i++) result[i] = cloneDeepWithImpl(valueToClone[i], i, objectToClone, stack2, customizer);
      return result;
    }
    if (valueToClone instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && valueToClone instanceof SharedArrayBuffer) return valueToClone.slice(0);
    if (valueToClone instanceof DataView) {
      const result = new DataView(valueToClone.buffer.slice(0), valueToClone.byteOffset, valueToClone.byteLength);
      stack2.set(valueToClone, result);
      copyProperties(result, valueToClone, objectToClone, stack2, customizer);
      return result;
    }
    if (typeof File !== "undefined" && valueToClone instanceof File) {
      const result = new File([valueToClone], valueToClone.name, { type: valueToClone.type });
      stack2.set(valueToClone, result);
      copyProperties(result, valueToClone, objectToClone, stack2, customizer);
      return result;
    }
    if (typeof Blob !== "undefined" && valueToClone instanceof Blob) {
      const result = new Blob([valueToClone], { type: valueToClone.type });
      stack2.set(valueToClone, result);
      copyProperties(result, valueToClone, objectToClone, stack2, customizer);
      return result;
    }
    const tag = getTag(valueToClone);
    if (tag === "[object Error]") {
      if (valueToClone === objectToClone) return {};
      return valueToClone;
    }
    switch (tag) {
      case numberTag:
      case stringTag:
      case booleanTag: {
        const result = new valueToClone.constructor(valueToClone.valueOf());
        stack2.set(valueToClone, result);
        copyProperties(result, valueToClone, objectToClone, stack2, customizer);
        return result;
      }
      case argumentsTag: {
        const result = {};
        stack2.set(valueToClone, result);
        copyProperties(result, valueToClone, objectToClone, stack2, customizer);
        result.length = valueToClone.length;
        result[Symbol.iterator] = valueToClone[Symbol.iterator];
        return result;
      }
    }
    if (typeof valueToClone === "object" && isCloneableObject(tag)) {
      const result = tag === "[object Object]" && typeof valueToClone.constructor !== "function" ? {} : Object.create(Object.getPrototypeOf(valueToClone));
      stack2.set(valueToClone, result);
      copyProperties(result, valueToClone, objectToClone, stack2, customizer);
      return result;
    }
    return valueToClone;
  }
  function copyProperties(target, source, objectToClone, stack2, customizer) {
    const keys = [...Object.keys(source), ...getSymbols(source)];
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const descriptor = Object.getOwnPropertyDescriptor(target, key);
      if (descriptor == null || descriptor.writable) target[key] = cloneDeepWithImpl(source[key], key, objectToClone, stack2, customizer);
    }
  }
  function isCloneableObject(tag) {
    switch (tag) {
      case argumentsTag:
      case arrayTag:
      case arrayBufferTag:
      case dataViewTag:
      case booleanTag:
      case dateTag:
      case float32ArrayTag:
      case float64ArrayTag:
      case int8ArrayTag:
      case int16ArrayTag:
      case int32ArrayTag:
      case mapTag:
      case numberTag:
      case objectTag:
      case regexpTag:
      case setTag:
      case stringTag:
      case symbolTag:
      case uint8ArrayTag:
      case uint8ClampedArrayTag:
      case uint16ArrayTag:
      case uint32ArrayTag:
        return true;
      default:
        return false;
    }
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
  function cloneDeep(obj) {
    return cloneDeepWith(obj);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/matches.mjs
  function matches(source) {
    source = cloneDeep(source);
    return (target) => {
      return isMatch(target, source);
    };
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/isIndex.mjs
  var IS_UNSIGNED_INTEGER = /^(?:0|[1-9]\d*)$/;
  function isIndex(value2, length = Number.MAX_SAFE_INTEGER) {
    switch (typeof value2) {
      case "number":
        return Number.isInteger(value2) && value2 >= 0 && value2 < length;
      case "symbol":
        return false;
      case "string":
        return IS_UNSIGNED_INTEGER.test(value2);
    }
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
  function isArguments(value2) {
    return value2 !== null && typeof value2 === "object" && getTag(value2) === "[object Arguments]";
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/object/has.mjs
  function has(object2, path2) {
    let resolvedPath;
    if (Array.isArray(path2)) resolvedPath = path2;
    else if (typeof path2 === "string" && isDeepKey(path2) && !(path2 in Object(object2))) resolvedPath = toPath(path2);
    else resolvedPath = [path2];
    if (resolvedPath.length === 0) return false;
    let current3 = object2;
    for (let i = 0; i < resolvedPath.length; i++) {
      const key = toKey(resolvedPath[i]);
      if (current3 == null || !hasOwn(current3, key)) {
        if (!((Array.isArray(current3) || isArguments(current3)) && isIndex(key) && Number(key) < current3.length)) return false;
      }
      current3 = current3[key];
    }
    return true;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/matchesProperty.mjs
  function matchesProperty(property2, source) {
    switch (typeof property2) {
      case "object":
        if (Object.is(property2 === null || property2 === void 0 ? void 0 : property2.valueOf(), -0)) property2 = "-0";
        break;
      case "number":
        property2 = toKey(property2);
    }
    source = cloneDeep(source);
    return function(target) {
      const result = get(target, property2);
      if (result === void 0) return has(target, property2);
      if (source === void 0) return result === void 0;
      return isMatch(result, source);
    };
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/util/iteratee.mjs
  function iteratee(value2) {
    if (value2 == null) return identity;
    switch (typeof value2) {
      case "function":
        return value2;
      case "object":
        if (Array.isArray(value2) && value2.length === 2) return matchesProperty(value2[0], value2[1]);
        return matches(value2);
      default:
        return property(value2);
    }
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/normalizeZero.mjs
  function normalizeZero(value2) {
    return value2 === 0 ? 0 : value2;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/array/uniqBy.mjs
  function uniqBy2(array3, iteratee$1 = identity) {
    if (!isArrayLike(array3)) return [];
    return uniqBy(Array.from(array3), ary(iteratee(iteratee$1), 1)).map(normalizeZero);
  }

  // .local/recharts-baseline/src/util/payload/getUniqPayload.ts
  function getUniqPayload(payload, option, defaultUniqBy3) {
    if (option === true) {
      return uniqBy2(payload, defaultUniqBy3);
    }
    if (typeof option === "function") {
      return uniqBy2(payload, option);
    }
    return payload;
  }

  // .local/recharts-baseline/src/state/hooks.ts
  var import_with_selector = __toESM(require_with_selector());
  var import_react7 = __toESM(require_react());

  // .local/recharts-baseline/src/state/RechartsReduxContext.tsx
  var import_react6 = __toESM(require_react());
  var RechartsReduxContext = (0, import_react6.createContext)(null);

  // .local/recharts-baseline/src/state/hooks.ts
  var noopDispatch = (a2) => a2;
  var useAppDispatch = () => {
    const context = (0, import_react7.useContext)(RechartsReduxContext);
    if (context) {
      return context.store.dispatch;
    }
    return noopDispatch;
  };
  var noop2 = () => {
  };
  var addNestedSubNoop = () => noop2;
  var refEquality = (a2, b) => a2 === b;
  function useAppSelector(selector) {
    const context = (0, import_react7.useContext)(RechartsReduxContext);
    return (0, import_with_selector.useSyncExternalStoreWithSelector)(
      context ? context.subscription.addNestedSub : addNestedSubNoop,
      context ? context.store.getState : noop2,
      context ? context.store.getState : noop2,
      context ? selector : noop2,
      refEquality
    );
  }

  // configs/task-deps/node_modules/reselect/dist/reselect.mjs
  function assertIsFunction(func, errorMessage = `expected a function, instead received ${typeof func}`) {
    if (typeof func !== "function") {
      throw new TypeError(errorMessage);
    }
  }
  function assertIsObject(object2, errorMessage = `expected an object, instead received ${typeof object2}`) {
    if (typeof object2 !== "object") {
      throw new TypeError(errorMessage);
    }
  }
  function assertIsArrayOfFunctions(array3, errorMessage = `expected all items to be functions, instead received the following types: `) {
    if (!array3.every((item) => typeof item === "function")) {
      const itemTypes = array3.map(
        (item) => typeof item === "function" ? `function ${item.name || "unnamed"}()` : typeof item
      ).join(", ");
      throw new TypeError(`${errorMessage}[${itemTypes}]`);
    }
  }
  var ensureIsArray = (item) => {
    return Array.isArray(item) ? item : [item];
  };
  function getDependencies(createSelectorArgs) {
    const dependencies = Array.isArray(createSelectorArgs[0]) ? createSelectorArgs[0] : createSelectorArgs;
    assertIsArrayOfFunctions(
      dependencies,
      `createSelector expects all input-selectors to be functions, but received the following types: `
    );
    return dependencies;
  }
  function collectInputSelectorResults(dependencies, inputSelectorArgs) {
    const inputSelectorResults = [];
    const { length } = dependencies;
    for (let i = 0; i < length; i++) {
      inputSelectorResults.push(dependencies[i].apply(null, inputSelectorArgs));
    }
    return inputSelectorResults;
  }
  var REDUX_PROXY_LABEL = Symbol();
  var proto = Object.getPrototypeOf({});
  var StrongRef = class {
    constructor(value2) {
      this.value = value2;
    }
    deref() {
      return this.value;
    }
  };
  var Ref = typeof WeakRef !== "undefined" ? WeakRef : StrongRef;
  var UNTERMINATED = 0;
  var TERMINATED = 1;
  function createCacheNode() {
    return {
      s: UNTERMINATED,
      v: void 0,
      o: null,
      p: null
    };
  }
  function weakMapMemoize(func, options = {}) {
    let fnNode = createCacheNode();
    const { resultEqualityCheck } = options;
    let lastResult2;
    let resultsCount = 0;
    function memoized() {
      let cacheNode = fnNode;
      const { length } = arguments;
      for (let i = 0, l = length; i < l; i++) {
        const arg = arguments[i];
        if (typeof arg === "function" || typeof arg === "object" && arg !== null) {
          let objectCache = cacheNode.o;
          if (objectCache === null) {
            cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap();
          }
          const objectNode = objectCache.get(arg);
          if (objectNode === void 0) {
            cacheNode = createCacheNode();
            objectCache.set(arg, cacheNode);
          } else {
            cacheNode = objectNode;
          }
        } else {
          let primitiveCache = cacheNode.p;
          if (primitiveCache === null) {
            cacheNode.p = primitiveCache = /* @__PURE__ */ new Map();
          }
          const primitiveNode = primitiveCache.get(arg);
          if (primitiveNode === void 0) {
            cacheNode = createCacheNode();
            primitiveCache.set(arg, cacheNode);
          } else {
            cacheNode = primitiveNode;
          }
        }
      }
      const terminatedNode = cacheNode;
      let result;
      if (cacheNode.s === TERMINATED) {
        result = cacheNode.v;
      } else {
        result = func.apply(null, arguments);
        resultsCount++;
        if (resultEqualityCheck) {
          const lastResultValue = lastResult2?.deref?.() ?? lastResult2;
          if (lastResultValue != null && resultEqualityCheck(lastResultValue, result)) {
            result = lastResultValue;
            resultsCount !== 0 && resultsCount--;
          }
          const needsWeakRef = typeof result === "object" && result !== null || typeof result === "function";
          lastResult2 = needsWeakRef ? new Ref(result) : result;
        }
      }
      terminatedNode.s = TERMINATED;
      terminatedNode.v = result;
      return result;
    }
    memoized.clearCache = () => {
      fnNode = createCacheNode();
      memoized.resetResultsCount();
    };
    memoized.resultsCount = () => resultsCount;
    memoized.resetResultsCount = () => {
      resultsCount = 0;
    };
    return memoized;
  }
  function createSelectorCreator(memoizeOrOptions, ...memoizeOptionsFromArgs) {
    const createSelectorCreatorOptions = typeof memoizeOrOptions === "function" ? {
      memoize: memoizeOrOptions,
      memoizeOptions: memoizeOptionsFromArgs
    } : memoizeOrOptions;
    const createSelector2 = (...createSelectorArgs) => {
      let recomputations = 0;
      let dependencyRecomputations = 0;
      let lastResult2;
      let directlyPassedOptions = {};
      let resultFunc = createSelectorArgs.pop();
      if (typeof resultFunc === "object") {
        directlyPassedOptions = resultFunc;
        resultFunc = createSelectorArgs.pop();
      }
      assertIsFunction(
        resultFunc,
        `createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`
      );
      const combinedOptions = {
        ...createSelectorCreatorOptions,
        ...directlyPassedOptions
      };
      const {
        memoize: memoize2,
        memoizeOptions = [],
        argsMemoize = weakMapMemoize,
        argsMemoizeOptions = [],
        devModeChecks = {}
      } = combinedOptions;
      const finalMemoizeOptions = ensureIsArray(memoizeOptions);
      const finalArgsMemoizeOptions = ensureIsArray(argsMemoizeOptions);
      const dependencies = getDependencies(createSelectorArgs);
      const memoizedResultFunc = memoize2(function recomputationWrapper() {
        recomputations++;
        return resultFunc.apply(
          null,
          arguments
        );
      }, ...finalMemoizeOptions);
      let firstRun = true;
      const selector = argsMemoize(function dependenciesChecker() {
        dependencyRecomputations++;
        const inputSelectorResults = collectInputSelectorResults(
          dependencies,
          arguments
        );
        lastResult2 = memoizedResultFunc.apply(null, inputSelectorResults);
        if (false) {
          const { identityFunctionCheck, inputStabilityCheck } = getDevModeChecksExecutionInfo(firstRun, devModeChecks);
          if (identityFunctionCheck.shouldRun) {
            identityFunctionCheck.run(
              resultFunc,
              inputSelectorResults,
              lastResult2
            );
          }
          if (inputStabilityCheck.shouldRun) {
            const inputSelectorResultsCopy = collectInputSelectorResults(
              dependencies,
              arguments
            );
            inputStabilityCheck.run(
              { inputSelectorResults, inputSelectorResultsCopy },
              { memoize: memoize2, memoizeOptions: finalMemoizeOptions },
              arguments
            );
          }
          if (firstRun)
            firstRun = false;
        }
        return lastResult2;
      }, ...finalArgsMemoizeOptions);
      return Object.assign(selector, {
        resultFunc,
        memoizedResultFunc,
        dependencies,
        dependencyRecomputations: () => dependencyRecomputations,
        resetDependencyRecomputations: () => {
          dependencyRecomputations = 0;
        },
        lastResult: () => lastResult2,
        recomputations: () => recomputations,
        resetRecomputations: () => {
          recomputations = 0;
        },
        memoize: memoize2,
        argsMemoize
      });
    };
    Object.assign(createSelector2, {
      withTypes: () => createSelector2
    });
    return createSelector2;
  }
  var createSelector = /* @__PURE__ */ createSelectorCreator(weakMapMemoize);
  var createStructuredSelector = Object.assign(
    (inputSelectorsObject, selectorCreator = createSelector) => {
      assertIsObject(
        inputSelectorsObject,
        `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof inputSelectorsObject}`
      );
      const inputSelectorKeys = Object.keys(inputSelectorsObject);
      const dependencies = inputSelectorKeys.map(
        (key) => inputSelectorsObject[key]
      );
      const structuredSelector = selectorCreator(
        dependencies,
        (...inputSelectorResults) => {
          return inputSelectorResults.reduce((composition, value2, index) => {
            composition[inputSelectorKeys[index]] = value2;
            return composition;
          }, {});
        }
      );
      return structuredSelector;
    },
    { withTypes: () => createStructuredSelector }
  );

  // configs/task-deps/node_modules/es-toolkit/dist/array/flatten.mjs
  function flatten(arr, depth = 1) {
    const result = [];
    const flooredDepth = Math.floor(depth);
    const recursive = (arr2, currentDepth) => {
      for (let i = 0; i < arr2.length; i++) {
        const item = arr2[i];
        if (Array.isArray(item) && currentDepth < flooredDepth) recursive(item, currentDepth + 1);
        else result.push(item);
      }
    };
    recursive(arr, 0);
    return result;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/isIterateeCall.mjs
  function isIterateeCall(value2, index, object2) {
    if (!isObject(object2)) return false;
    if (typeof index === "number" && isArrayLike(object2) && isIndex(index) && index < object2.length || typeof index === "string" && index in object2) return eq(object2[index], value2);
    return false;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/objectValues.mjs
  function objectValues(object2) {
    const keys = Object.keys(object2);
    const result = new Array(keys.length);
    for (let i = 0; i < keys.length; i++) result[i] = object2[keys[i]];
    return result;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/compareValues.mjs
  function getPriority(a2) {
    if (typeof a2 === "symbol") return 1;
    if (a2 === null) return 2;
    if (a2 === void 0) return 3;
    if (a2 !== a2) return 4;
    return 0;
  }
  var compareValues = (a2, b, order2) => {
    if (a2 !== b) {
      const aPriority = getPriority(a2);
      const bPriority = getPriority(b);
      if (aPriority === bPriority && aPriority === 0) {
        if (a2 < b) return order2 === "desc" ? 1 : -1;
        if (a2 > b) return order2 === "desc" ? -1 : 1;
      }
      return order2 === "desc" ? bPriority - aPriority : aPriority - bPriority;
    }
    return 0;
  };

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/isKey.mjs
  var regexIsDeepProp2 = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
  var regexIsPlainProp = /^\w*$/;
  function isKey(value2, object2) {
    if (Array.isArray(value2)) return false;
    if (typeof value2 === "number" || typeof value2 === "boolean" || value2 == null || isSymbol(value2)) return true;
    return typeof value2 === "string" && (regexIsPlainProp.test(value2) || !regexIsDeepProp2.test(value2)) || object2 != null && hasOwn(object2, value2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/array/orderBy.mjs
  function orderBy(collection, criteria, orders, guard) {
    if (collection == null) return [];
    orders = guard ? void 0 : orders;
    if (!Array.isArray(collection)) collection = isArrayLike(collection) ? Array.from(collection) : objectValues(collection);
    if (!Array.isArray(criteria)) criteria = criteria == null ? [null] : [criteria];
    if (criteria.length === 0) criteria = [null];
    if (!Array.isArray(orders)) orders = orders == null ? [] : [orders];
    orders = orders.map((order2) => String(order2));
    const getValueByNestedPath = (object2, path2) => {
      let target = object2;
      let index = 0;
      for (; index < path2.length && target != null; ++index) target = target[path2[index]];
      return index > 0 && index === path2.length ? target : void 0;
    };
    const getValueByCriterion = (criterion, object2) => {
      if (criterion == null) return object2;
      if (object2 == null) return;
      if (typeof criterion === "object" && "key" in criterion) {
        if (hasOwn(object2, criterion.key)) return object2[criterion.key];
        return getValueByNestedPath(object2, criterion.path);
      }
      if (typeof criterion === "function") return criterion(object2);
      if (Array.isArray(criterion)) return getValueByNestedPath(object2, criterion);
      return object2[criterion];
    };
    const preparedCriteria = criteria.map((criterion) => {
      if (Array.isArray(criterion) && criterion.length === 1) criterion = criterion[0];
      if (criterion == null || typeof criterion === "function" || Array.isArray(criterion) || isKey(criterion)) return criterion;
      return {
        key: criterion,
        path: toPath(criterion)
      };
    });
    return collection.map((item) => ({
      original: item,
      criteria: preparedCriteria.map((criterion) => getValueByCriterion(criterion, item))
    })).slice().sort((a2, b) => {
      for (let i = 0; i < preparedCriteria.length; i++) {
        const comparedResult = compareValues(a2.criteria[i], b.criteria[i], orders[i]);
        if (comparedResult !== 0) return comparedResult;
      }
      return 0;
    }).map((item) => item.original);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/array/sortBy.mjs
  function sortBy(collection, ...criteria) {
    const length = criteria.length;
    if (length > 1 && isIterateeCall(collection, criteria[0], criteria[1])) criteria = [];
    else if (length > 2 && isIterateeCall(criteria[0], criteria[1], criteria[2])) criteria = [criteria[0]];
    return orderBy(collection, flatten(criteria), ["asc"]);
  }

  // .local/recharts-baseline/src/state/selectors/legendSelectors.ts
  var selectLegendSettings = (state) => state.legend.settings;
  var selectLegendSize = (state) => state.legend.size;
  var selectAllLegendPayload2DArray = (state) => state.legend.payload;
  var selectLegendPayload = createSelector(
    [selectAllLegendPayload2DArray, selectLegendSettings],
    (payloads, { itemSorter }) => {
      const flat = payloads.flat(1);
      return itemSorter ? sortBy(flat, itemSorter) : flat;
    }
  );

  // .local/recharts-baseline/src/context/legendPayloadContext.tsx
  function useLegendPayload() {
    return useAppSelector(selectLegendPayload);
  }

  // .local/recharts-baseline/src/util/useElementOffset.ts
  var import_react8 = __toESM(require_react());
  var EPS = 1;
  function useElementOffset(extraDependencies = []) {
    const [lastBoundingBox, setLastBoundingBox] = (0, import_react8.useState)({ height: 0, left: 0, top: 0, width: 0 });
    const updateBoundingBox = (0, import_react8.useCallback)(
      (node) => {
        if (node != null) {
          const rect = node.getBoundingClientRect();
          const box = {
            height: rect.height,
            left: rect.left,
            top: rect.top,
            width: rect.width
          };
          if (Math.abs(box.height - lastBoundingBox.height) > EPS || Math.abs(box.left - lastBoundingBox.left) > EPS || Math.abs(box.top - lastBoundingBox.top) > EPS || Math.abs(box.width - lastBoundingBox.width) > EPS) {
            setLastBoundingBox({ height: box.height, left: box.left, top: box.top, width: box.width });
          }
        }
      },
      [lastBoundingBox.width, lastBoundingBox.height, lastBoundingBox.top, lastBoundingBox.left, ...extraDependencies]
    );
    return [lastBoundingBox, updateBoundingBox];
  }

  // .local/recharts-baseline/src/context/chartLayoutContext.tsx
  var import_react11 = __toESM(require_react());

  // configs/task-deps/node_modules/redux/dist/redux.mjs
  function formatProdErrorMessage(code) {
    return `Minified Redux error #${code}; visit https://redux.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
  }
  var $$observable = /* @__PURE__ */ (() => typeof Symbol === "function" && Symbol.observable || "@@observable")();
  var symbol_observable_default = $$observable;
  var randomString = () => Math.random().toString(36).substring(7).split("").join(".");
  var ActionTypes = {
    INIT: `@@redux/INIT${/* @__PURE__ */ randomString()}`,
    REPLACE: `@@redux/REPLACE${/* @__PURE__ */ randomString()}`,
    PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${randomString()}`
  };
  var actionTypes_default = ActionTypes;
  function isPlainObject(obj) {
    if (typeof obj !== "object" || obj === null)
      return false;
    let proto2 = obj;
    while (Object.getPrototypeOf(proto2) !== null) {
      proto2 = Object.getPrototypeOf(proto2);
    }
    return Object.getPrototypeOf(obj) === proto2 || Object.getPrototypeOf(obj) === null;
  }
  function createStore(reducer, preloadedState, enhancer) {
    if (typeof reducer !== "function") {
      throw new Error(true ? formatProdErrorMessage(2) : `Expected the root reducer to be a function. Instead, received: '${kindOf(reducer)}'`);
    }
    if (typeof preloadedState === "function" && typeof enhancer === "function" || typeof enhancer === "function" && typeof arguments[3] === "function") {
      throw new Error(true ? formatProdErrorMessage(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
    }
    if (typeof preloadedState === "function" && typeof enhancer === "undefined") {
      enhancer = preloadedState;
      preloadedState = void 0;
    }
    if (typeof enhancer !== "undefined") {
      if (typeof enhancer !== "function") {
        throw new Error(true ? formatProdErrorMessage(1) : `Expected the enhancer to be a function. Instead, received: '${kindOf(enhancer)}'`);
      }
      return enhancer(createStore)(reducer, preloadedState);
    }
    let currentReducer = reducer;
    let currentState = preloadedState;
    let currentListeners = /* @__PURE__ */ new Map();
    let nextListeners = currentListeners;
    let listenerIdCounter = 0;
    let isDispatching = false;
    function ensureCanMutateNextListeners() {
      if (nextListeners === currentListeners) {
        nextListeners = /* @__PURE__ */ new Map();
        currentListeners.forEach((listener2, key) => {
          nextListeners.set(key, listener2);
        });
      }
    }
    function getState() {
      if (isDispatching) {
        throw new Error(true ? formatProdErrorMessage(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
      }
      return currentState;
    }
    function subscribe(listener2) {
      if (typeof listener2 !== "function") {
        throw new Error(true ? formatProdErrorMessage(4) : `Expected the listener to be a function. Instead, received: '${kindOf(listener2)}'`);
      }
      if (isDispatching) {
        throw new Error(true ? formatProdErrorMessage(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
      }
      let isSubscribed = true;
      ensureCanMutateNextListeners();
      const listenerId = listenerIdCounter++;
      nextListeners.set(listenerId, listener2);
      return function unsubscribe() {
        if (!isSubscribed) {
          return;
        }
        if (isDispatching) {
          throw new Error(true ? formatProdErrorMessage(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
        }
        isSubscribed = false;
        ensureCanMutateNextListeners();
        nextListeners.delete(listenerId);
        currentListeners = null;
      };
    }
    function dispatch(action) {
      if (!isPlainObject(action)) {
        throw new Error(true ? formatProdErrorMessage(7) : `Actions must be plain objects. Instead, the actual type was: '${kindOf(action)}'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.`);
      }
      if (typeof action.type === "undefined") {
        throw new Error(true ? formatProdErrorMessage(8) : 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.');
      }
      if (typeof action.type !== "string") {
        throw new Error(true ? formatProdErrorMessage(17) : `Action "type" property must be a string. Instead, the actual type was: '${kindOf(action.type)}'. Value was: '${action.type}' (stringified)`);
      }
      if (isDispatching) {
        throw new Error(true ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
      }
      try {
        isDispatching = true;
        currentState = currentReducer(currentState, action);
      } finally {
        isDispatching = false;
      }
      const listeners = currentListeners = nextListeners;
      listeners.forEach((listener2) => {
        listener2();
      });
      return action;
    }
    function replaceReducer(nextReducer) {
      if (typeof nextReducer !== "function") {
        throw new Error(true ? formatProdErrorMessage(10) : `Expected the nextReducer to be a function. Instead, received: '${kindOf(nextReducer)}`);
      }
      currentReducer = nextReducer;
      dispatch({
        type: actionTypes_default.REPLACE
      });
    }
    function observable() {
      const outerSubscribe = subscribe;
      return {
        /**
         * The minimal observable subscription method.
         * @param observer Any object that can be used as an observer.
         * The observer object should have a `next` method.
         * @returns An object with an `unsubscribe` method that can
         * be used to unsubscribe the observable from the store, and prevent further
         * emission of values from the observable.
         */
        subscribe(observer) {
          if (typeof observer !== "object" || observer === null) {
            throw new Error(true ? formatProdErrorMessage(11) : `Expected the observer to be an object. Instead, received: '${kindOf(observer)}'`);
          }
          function observeState() {
            const observerAsObserver = observer;
            if (observerAsObserver.next) {
              observerAsObserver.next(getState());
            }
          }
          observeState();
          const unsubscribe = outerSubscribe(observeState);
          return {
            unsubscribe
          };
        },
        [symbol_observable_default]() {
          return this;
        }
      };
    }
    dispatch({
      type: actionTypes_default.INIT
    });
    const store = {
      dispatch,
      subscribe,
      getState,
      replaceReducer,
      [symbol_observable_default]: observable
    };
    return store;
  }
  function assertReducerShape(reducers) {
    Object.keys(reducers).forEach((key) => {
      const reducer = reducers[key];
      const initialState11 = reducer(void 0, {
        type: actionTypes_default.INIT
      });
      if (typeof initialState11 === "undefined") {
        throw new Error(true ? formatProdErrorMessage(12) : `The slice reducer for key "${key}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
      }
      if (typeof reducer(void 0, {
        type: actionTypes_default.PROBE_UNKNOWN_ACTION()
      }) === "undefined") {
        throw new Error(true ? formatProdErrorMessage(13) : `The slice reducer for key "${key}" returned undefined when probed with a random type. Don't try to handle '${actionTypes_default.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
      }
    });
  }
  function combineReducers(reducers) {
    const reducerKeys = Object.keys(reducers);
    const finalReducers = {};
    for (let i = 0; i < reducerKeys.length; i++) {
      const key = reducerKeys[i];
      if (false) {
        if (typeof reducers[key] === "undefined") {
          warning(`No reducer provided for key "${key}"`);
        }
      }
      if (typeof reducers[key] === "function") {
        finalReducers[key] = reducers[key];
      }
    }
    const finalReducerKeys = Object.keys(finalReducers);
    let unexpectedKeyCache;
    if (false) {
      unexpectedKeyCache = {};
    }
    let shapeAssertionError;
    try {
      assertReducerShape(finalReducers);
    } catch (e) {
      shapeAssertionError = e;
    }
    return function combination(state = {}, action) {
      if (shapeAssertionError) {
        throw shapeAssertionError;
      }
      if (false) {
        const warningMessage = getUnexpectedStateShapeWarningMessage(state, finalReducers, action, unexpectedKeyCache);
        if (warningMessage) {
          warning(warningMessage);
        }
      }
      let hasChanged = false;
      const nextState = {};
      for (let i = 0; i < finalReducerKeys.length; i++) {
        const key = finalReducerKeys[i];
        const reducer = finalReducers[key];
        const previousStateForKey = state[key];
        const nextStateForKey = reducer(previousStateForKey, action);
        if (typeof nextStateForKey === "undefined") {
          const actionType = action && action.type;
          throw new Error(true ? formatProdErrorMessage(14) : `When called with an action of type ${actionType ? `"${String(actionType)}"` : "(unknown type)"}, the slice reducer for key "${key}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
        }
        nextState[key] = nextStateForKey;
        hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
      }
      hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
      return hasChanged ? nextState : state;
    };
  }
  function compose(...funcs) {
    if (funcs.length === 0) {
      return (arg) => arg;
    }
    if (funcs.length === 1) {
      return funcs[0];
    }
    return funcs.reduce((a2, b) => (...args) => a2(b(...args)));
  }
  function applyMiddleware(...middlewares) {
    return (createStore2) => (reducer, preloadedState) => {
      const store = createStore2(reducer, preloadedState);
      let dispatch = () => {
        throw new Error(true ? formatProdErrorMessage(15) : "Dispatching while constructing your middleware is not allowed. Other middleware would not be applied to this dispatch.");
      };
      const middlewareAPI = {
        getState: store.getState,
        dispatch: (action, ...args) => dispatch(action, ...args)
      };
      const chain = middlewares.map((middleware) => middleware(middlewareAPI));
      dispatch = compose(...chain)(store.dispatch);
      return {
        ...store,
        dispatch
      };
    };
  }
  function isAction(action) {
    return isPlainObject(action) && "type" in action && typeof action.type === "string";
  }

  // configs/task-deps/node_modules/@reduxjs/toolkit/node_modules/immer/dist/immer.mjs
  var NOTHING = Symbol.for("immer-nothing");
  var DRAFTABLE = Symbol.for("immer-draftable");
  var DRAFT_STATE = Symbol.for("immer-state");
  function die(error, ...args) {
    if (false) {
      const e = errors[error];
      const msg = isFunction(e) ? e.apply(null, args) : e;
      throw new Error(`[Immer] ${msg}`);
    }
    throw new Error(
      `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
    );
  }
  var O = Object;
  var getPrototypeOf = O.getPrototypeOf;
  var CONSTRUCTOR = "constructor";
  var PROTOTYPE = "prototype";
  var CONFIGURABLE = "configurable";
  var ENUMERABLE = "enumerable";
  var WRITABLE = "writable";
  var VALUE = "value";
  var isDraft = (value2) => !!value2 && !!value2[DRAFT_STATE];
  function isDraftable(value2) {
    if (!value2)
      return false;
    return isPlainObject2(value2) || isArray(value2) || !!value2[DRAFTABLE] || !!value2[CONSTRUCTOR]?.[DRAFTABLE] || isMap(value2) || isSet(value2);
  }
  var objectCtorString = O[PROTOTYPE][CONSTRUCTOR].toString();
  var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
  function isPlainObject2(value2) {
    if (!value2 || !isObjectish(value2))
      return false;
    const proto2 = getPrototypeOf(value2);
    if (proto2 === null || proto2 === O[PROTOTYPE])
      return true;
    const Ctor = O.hasOwnProperty.call(proto2, CONSTRUCTOR) && proto2[CONSTRUCTOR];
    if (Ctor === Object)
      return true;
    if (!isFunction(Ctor))
      return false;
    let ctorString = cachedCtorStrings.get(Ctor);
    if (ctorString === void 0) {
      ctorString = Function.toString.call(Ctor);
      cachedCtorStrings.set(Ctor, ctorString);
    }
    return ctorString === objectCtorString;
  }
  function each(obj, iter, strict = true) {
    if (getArchtype(obj) === 0) {
      const keys = strict ? Reflect.ownKeys(obj) : O.keys(obj);
      keys.forEach((key) => {
        iter(key, obj[key], obj);
      });
    } else {
      obj.forEach((entry, index) => iter(index, entry, obj));
    }
  }
  function getArchtype(thing) {
    const state = thing[DRAFT_STATE];
    return state ? state.type_ : isArray(thing) ? 1 : isMap(thing) ? 2 : isSet(thing) ? 3 : 0;
  }
  var has2 = (thing, prop, type = getArchtype(thing)) => type === 2 ? thing.has(prop) : O[PROTOTYPE].hasOwnProperty.call(thing, prop);
  var get2 = (thing, prop, type = getArchtype(thing)) => (
    // @ts-ignore
    type === 2 ? thing.get(prop) : thing[prop]
  );
  var set = (thing, propOrOldValue, value2, type = getArchtype(thing)) => {
    if (type === 2)
      thing.set(propOrOldValue, value2);
    else if (type === 3) {
      thing.add(value2);
    } else
      thing[propOrOldValue] = value2;
  };
  function is(x2, y2) {
    if (x2 === y2) {
      return x2 !== 0 || 1 / x2 === 1 / y2;
    } else {
      return x2 !== x2 && y2 !== y2;
    }
  }
  var isArray = Array.isArray;
  var isMap = (target) => target instanceof Map;
  var isSet = (target) => target instanceof Set;
  var isObjectish = (target) => typeof target === "object";
  var isFunction = (target) => typeof target === "function";
  var isBoolean = (target) => typeof target === "boolean";
  function isArrayIndex(value2) {
    const n = +value2;
    return Number.isInteger(n) && String(n) === value2;
  }
  var latest = (state) => state.copy_ || state.base_;
  var getFinalValue = (state) => state.modified_ ? state.copy_ : state.base_;
  function shallowCopy(base, strict) {
    if (isMap(base)) {
      return new Map(base);
    }
    if (isSet(base)) {
      return new Set(base);
    }
    if (isArray(base))
      return Array[PROTOTYPE].slice.call(base);
    const isPlain = isPlainObject2(base);
    if (strict === true || strict === "class_only" && !isPlain) {
      const descriptors = O.getOwnPropertyDescriptors(base);
      delete descriptors[DRAFT_STATE];
      let keys = Reflect.ownKeys(descriptors);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const desc = descriptors[key];
        if (desc[WRITABLE] === false) {
          desc[WRITABLE] = true;
          desc[CONFIGURABLE] = true;
        }
        if (desc.get || desc.set)
          descriptors[key] = {
            [CONFIGURABLE]: true,
            [WRITABLE]: true,
            // could live with !!desc.set as well here...
            [ENUMERABLE]: desc[ENUMERABLE],
            [VALUE]: base[key]
          };
      }
      return O.create(getPrototypeOf(base), descriptors);
    } else {
      const proto2 = getPrototypeOf(base);
      if (proto2 !== null && isPlain) {
        return { ...base };
      }
      const obj = O.create(proto2);
      return O.assign(obj, base);
    }
  }
  function freeze(obj, deep = false) {
    if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
      return obj;
    if (getArchtype(obj) > 1) {
      O.defineProperties(obj, {
        set: dontMutateMethodOverride,
        add: dontMutateMethodOverride,
        clear: dontMutateMethodOverride,
        delete: dontMutateMethodOverride
      });
    }
    O.freeze(obj);
    if (deep)
      each(
        obj,
        (_key, value2) => {
          freeze(value2, true);
        },
        false
      );
    return obj;
  }
  function dontMutateFrozenCollections() {
    die(2);
  }
  var dontMutateMethodOverride = {
    [VALUE]: dontMutateFrozenCollections
  };
  function isFrozen(obj) {
    if (obj === null || !isObjectish(obj))
      return true;
    return O.isFrozen(obj);
  }
  var PluginMapSet = "MapSet";
  var PluginPatches = "Patches";
  var PluginArrayMethods = "ArrayMethods";
  var plugins = {};
  function getPlugin(pluginKey) {
    const plugin = plugins[pluginKey];
    if (!plugin) {
      die(0, pluginKey);
    }
    return plugin;
  }
  var isPluginLoaded = (pluginKey) => !!plugins[pluginKey];
  var currentScope;
  var getCurrentScope = () => currentScope;
  var createScope = (parent_, immer_) => ({
    drafts_: [],
    parent_,
    immer_,
    // Whenever the modified draft contains a draft from another scope, we
    // need to prevent auto-freezing so the unowned draft can be finalized.
    canAutoFreeze_: true,
    unfinalizedDrafts_: 0,
    handledSet_: /* @__PURE__ */ new Set(),
    processedForPatches_: /* @__PURE__ */ new Set(),
    mapSetPlugin_: isPluginLoaded(PluginMapSet) ? getPlugin(PluginMapSet) : void 0,
    arrayMethodsPlugin_: isPluginLoaded(PluginArrayMethods) ? getPlugin(PluginArrayMethods) : void 0
  });
  function usePatchesInScope(scope, patchListener) {
    if (patchListener) {
      scope.patchPlugin_ = getPlugin(PluginPatches);
      scope.patches_ = [];
      scope.inversePatches_ = [];
      scope.patchListener_ = patchListener;
    }
  }
  function revokeScope(scope) {
    leaveScope(scope);
    scope.drafts_.forEach(revokeDraft);
    scope.drafts_ = null;
  }
  function leaveScope(scope) {
    if (scope === currentScope) {
      currentScope = scope.parent_;
    }
  }
  var enterScope = (immer22) => currentScope = createScope(currentScope, immer22);
  function revokeDraft(draft) {
    const state = draft[DRAFT_STATE];
    if (state.type_ === 0 || state.type_ === 1)
      state.revoke_();
    else
      state.revoked_ = true;
  }
  function processResult(result, scope) {
    scope.unfinalizedDrafts_ = scope.drafts_.length;
    const baseDraft = scope.drafts_[0];
    const isReplaced = result !== void 0 && result !== baseDraft;
    if (isReplaced) {
      if (baseDraft[DRAFT_STATE].modified_) {
        revokeScope(scope);
        die(4);
      }
      if (isDraftable(result)) {
        result = finalize(scope, result);
      }
      const { patchPlugin_ } = scope;
      if (patchPlugin_) {
        patchPlugin_.generateReplacementPatches_(
          baseDraft[DRAFT_STATE].base_,
          result,
          scope
        );
      }
    } else {
      result = finalize(scope, baseDraft);
    }
    maybeFreeze(scope, result, true);
    revokeScope(scope);
    if (scope.patches_) {
      scope.patchListener_(scope.patches_, scope.inversePatches_);
    }
    return result !== NOTHING ? result : void 0;
  }
  function finalize(rootScope, value2) {
    if (isFrozen(value2))
      return value2;
    const state = value2[DRAFT_STATE];
    if (!state) {
      const finalValue = handleValue(value2, rootScope.handledSet_, rootScope);
      return finalValue;
    }
    if (!isSameScope(state, rootScope)) {
      return value2;
    }
    if (!state.modified_) {
      return state.base_;
    }
    if (!state.finalized_) {
      const { callbacks_ } = state;
      if (callbacks_) {
        while (callbacks_.length > 0) {
          const callback = callbacks_.pop();
          callback(rootScope);
        }
      }
      generatePatchesAndFinalize(state, rootScope);
    }
    return state.copy_;
  }
  function maybeFreeze(scope, value2, deep = false) {
    if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
      freeze(value2, deep);
    }
  }
  function markStateFinalized(state) {
    state.finalized_ = true;
    state.scope_.unfinalizedDrafts_--;
  }
  var isSameScope = (state, rootScope) => state.scope_ === rootScope;
  var EMPTY_LOCATIONS_RESULT = [];
  function updateDraftInParent(parent, draftValue, finalizedValue, originalKey) {
    const parentCopy = latest(parent);
    const parentType = parent.type_;
    if (originalKey !== void 0) {
      const currentValue = get2(parentCopy, originalKey, parentType);
      if (currentValue === draftValue) {
        set(parentCopy, originalKey, finalizedValue, parentType);
        return;
      }
    }
    if (!parent.draftLocations_) {
      const draftLocations = parent.draftLocations_ = /* @__PURE__ */ new Map();
      each(parentCopy, (key, value2) => {
        if (isDraft(value2)) {
          const keys = draftLocations.get(value2) || [];
          keys.push(key);
          draftLocations.set(value2, keys);
        }
      });
    }
    const locations = parent.draftLocations_.get(draftValue) ?? EMPTY_LOCATIONS_RESULT;
    for (const location2 of locations) {
      set(parentCopy, location2, finalizedValue, parentType);
    }
  }
  function registerChildFinalizationCallback(parent, child, key) {
    parent.callbacks_.push(function childCleanup(rootScope) {
      const state = child;
      if (!state || !isSameScope(state, rootScope)) {
        return;
      }
      rootScope.mapSetPlugin_?.fixSetContents(state);
      const finalizedValue = getFinalValue(state);
      updateDraftInParent(parent, state.draft_ ?? state, finalizedValue, key);
      generatePatchesAndFinalize(state, rootScope);
    });
  }
  function generatePatchesAndFinalize(state, rootScope) {
    const shouldFinalize = state.modified_ && !state.finalized_ && (state.type_ === 3 || state.type_ === 1 && state.allIndicesReassigned_ || (state.assigned_?.size ?? 0) > 0);
    if (shouldFinalize) {
      const { patchPlugin_ } = rootScope;
      if (patchPlugin_) {
        const basePath = patchPlugin_.getPath(state);
        if (basePath) {
          patchPlugin_.generatePatches_(state, basePath, rootScope);
        }
      }
      markStateFinalized(state);
    }
  }
  function handleCrossReference(target, key, value2) {
    const { scope_ } = target;
    if (isDraft(value2)) {
      const state = value2[DRAFT_STATE];
      if (isSameScope(state, scope_)) {
        state.callbacks_.push(function crossReferenceCleanup() {
          prepareCopy(target);
          const finalizedValue = getFinalValue(state);
          updateDraftInParent(target, value2, finalizedValue, key);
        });
      }
    } else if (isDraftable(value2)) {
      target.callbacks_.push(function nestedDraftCleanup() {
        const targetCopy = latest(target);
        if (target.type_ === 3) {
          if (targetCopy.has(value2)) {
            handleValue(value2, scope_.handledSet_, scope_);
          }
        } else {
          if (get2(targetCopy, key, target.type_) === value2) {
            if (scope_.drafts_.length > 1 && (target.assigned_.get(key) ?? false) === true && target.copy_) {
              handleValue(
                get2(target.copy_, key, target.type_),
                scope_.handledSet_,
                scope_
              );
            }
          }
        }
      });
    }
  }
  function handleValue(target, handledSet, rootScope) {
    if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
      return target;
    }
    if (isDraft(target) || handledSet.has(target) || !isDraftable(target) || isFrozen(target)) {
      return target;
    }
    handledSet.add(target);
    each(target, (key, value2) => {
      if (isDraft(value2)) {
        const state = value2[DRAFT_STATE];
        if (isSameScope(state, rootScope)) {
          const updatedValue = getFinalValue(state);
          set(target, key, updatedValue, target.type_);
          markStateFinalized(state);
        }
      } else if (isDraftable(value2)) {
        handleValue(value2, handledSet, rootScope);
      }
    });
    return target;
  }
  function createProxyProxy(base, parent) {
    const baseIsArray = isArray(base);
    const state = {
      type_: baseIsArray ? 1 : 0,
      // Track which produce call this is associated with.
      scope_: parent ? parent.scope_ : getCurrentScope(),
      // True for both shallow and deep changes.
      modified_: false,
      // Used during finalization.
      finalized_: false,
      // Track which properties have been assigned (true) or deleted (false).
      // actually instantiated in `prepareCopy()`
      assigned_: void 0,
      // The parent draft state.
      parent_: parent,
      // The base state.
      base_: base,
      // The base proxy.
      draft_: null,
      // set below
      // The base copy with any updated values.
      copy_: null,
      // Called by the `produce` function.
      revoke_: null,
      isManual_: false,
      // `callbacks` actually gets assigned in `createProxy`
      callbacks_: void 0
    };
    let target = state;
    let traps = objectTraps;
    if (baseIsArray) {
      target = [state];
      traps = arrayTraps;
    }
    const { revoke, proxy } = Proxy.revocable(target, traps);
    state.draft_ = proxy;
    state.revoke_ = revoke;
    return [proxy, state];
  }
  var objectTraps = {
    get(state, prop) {
      if (prop === DRAFT_STATE)
        return state;
      let arrayPlugin = state.scope_.arrayMethodsPlugin_;
      const isArrayWithStringProp = state.type_ === 1 && typeof prop === "string";
      if (isArrayWithStringProp) {
        if (arrayPlugin?.isArrayOperationMethod(prop)) {
          return arrayPlugin.createMethodInterceptor(state, prop);
        }
      }
      const source = latest(state);
      if (!has2(source, prop, state.type_)) {
        return readPropFromProto(state, source, prop);
      }
      const value2 = source[prop];
      if (state.finalized_ || !isDraftable(value2)) {
        return value2;
      }
      if (isArrayWithStringProp && state.operationMethod && arrayPlugin?.isMutatingArrayMethod(
        state.operationMethod
      ) && isArrayIndex(prop)) {
        return value2;
      }
      if (value2 === peek(state.base_, prop) || isRelocatedBaseRef(state, prop, value2)) {
        prepareCopy(state);
        const childKey = state.type_ === 1 ? +prop : prop;
        const childDraft = createProxy(state.scope_, value2, state, childKey);
        return state.copy_[childKey] = childDraft;
      }
      return value2;
    },
    has(state, prop) {
      return prop in latest(state);
    },
    ownKeys(state) {
      return Reflect.ownKeys(latest(state));
    },
    set(state, prop, value2) {
      const desc = getDescriptorFromProto(latest(state), prop);
      if (desc?.set) {
        desc.set.call(state.draft_, value2);
        return true;
      }
      if (!state.modified_) {
        const current22 = peek(latest(state), prop);
        const currentState = current22?.[DRAFT_STATE];
        if (currentState && currentState.base_ === value2) {
          state.copy_[prop] = value2;
          state.assigned_.delete(prop);
          return true;
        }
        if (is(value2, current22) && (value2 !== void 0 || has2(state.base_, prop, state.type_)))
          return true;
        prepareCopy(state);
        markChanged(state);
      }
      if (state.copy_[prop] === value2 && // special case: handle new props with value 'undefined'
      (value2 !== void 0 || has2(state.copy_, prop, state.type_)) || // special case: NaN
      Number.isNaN(value2) && Number.isNaN(state.copy_[prop]))
        return true;
      state.copy_[prop] = value2;
      state.assigned_.set(prop, true);
      handleCrossReference(state, prop, value2);
      return true;
    },
    deleteProperty(state, prop) {
      prepareCopy(state);
      if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
        state.assigned_.set(prop, false);
        markChanged(state);
      } else {
        state.assigned_.delete(prop);
      }
      if (state.copy_) {
        delete state.copy_[prop];
      }
      return true;
    },
    // Note: We never coerce `desc.value` into an Immer draft, because we can't make
    // the same guarantee in ES5 mode.
    getOwnPropertyDescriptor(state, prop) {
      const owner = latest(state);
      const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
      if (!desc)
        return desc;
      return {
        [WRITABLE]: true,
        [CONFIGURABLE]: state.type_ !== 1 || prop !== "length",
        [ENUMERABLE]: desc[ENUMERABLE],
        [VALUE]: owner[prop]
      };
    },
    defineProperty() {
      die(11);
    },
    getPrototypeOf(state) {
      return getPrototypeOf(state.base_);
    },
    setPrototypeOf() {
      die(12);
    }
  };
  var arrayTraps = {};
  for (let key in objectTraps) {
    let fn = objectTraps[key];
    arrayTraps[key] = function() {
      const args = arguments;
      args[0] = args[0][0];
      return fn.apply(this, args);
    };
  }
  arrayTraps.deleteProperty = function(state, prop) {
    if (false)
      die(13);
    return arrayTraps.set.call(this, state, prop, void 0);
  };
  arrayTraps.set = function(state, prop, value2) {
    if (false)
      die(14);
    return objectTraps.set.call(this, state[0], prop, value2, state[0]);
  };
  function peek(draft, prop) {
    const state = draft[DRAFT_STATE];
    const source = state ? latest(state) : draft;
    return source[prop];
  }
  function isRelocatedBaseRef(state, prop, value2) {
    if (state.type_ !== 1 || !state.allIndicesReassigned_ || !isDraftable(value2) || value2[DRAFT_STATE]) {
      return false;
    }
    return state.baseRefs_.has(value2);
  }
  function readPropFromProto(state, source, prop) {
    const desc = getDescriptorFromProto(source, prop);
    return desc ? VALUE in desc ? desc[VALUE] : (
      // This is a very special case, if the prop is a getter defined by the
      // prototype, we should invoke it with the draft as context!
      desc.get?.call(state.draft_)
    ) : void 0;
  }
  function getDescriptorFromProto(source, prop) {
    if (!(prop in source))
      return void 0;
    let proto2 = getPrototypeOf(source);
    while (proto2) {
      const desc = Object.getOwnPropertyDescriptor(proto2, prop);
      if (desc)
        return desc;
      proto2 = getPrototypeOf(proto2);
    }
    return void 0;
  }
  function markChanged(state) {
    if (!state.modified_) {
      state.modified_ = true;
      if (state.parent_) {
        markChanged(state.parent_);
      }
    }
  }
  function prepareCopy(state) {
    if (!state.copy_) {
      state.assigned_ = /* @__PURE__ */ new Map();
      state.copy_ = shallowCopy(
        state.base_,
        state.scope_.immer_.useStrictShallowCopy_
      );
    }
  }
  var Immer2 = class {
    constructor(config) {
      this.autoFreeze_ = true;
      this.useStrictShallowCopy_ = false;
      this.useStrictIteration_ = false;
      this.produce = (base, recipe, patchListener) => {
        if (isFunction(base) && !isFunction(recipe)) {
          const defaultBase = recipe;
          recipe = base;
          const self2 = this;
          return function curriedProduce(base2 = defaultBase, ...args) {
            return self2.produce(base2, (draft) => recipe.call(this, draft, ...args));
          };
        }
        if (!isFunction(recipe))
          die(6);
        if (patchListener !== void 0 && !isFunction(patchListener))
          die(7);
        let result;
        if (isDraftable(base)) {
          const scope = enterScope(this);
          const proxy = createProxy(scope, base, void 0);
          let hasError = true;
          try {
            result = recipe(proxy);
            hasError = false;
          } finally {
            if (hasError)
              revokeScope(scope);
            else
              leaveScope(scope);
          }
          usePatchesInScope(scope, patchListener);
          return processResult(result, scope);
        } else if (!base || !isObjectish(base)) {
          result = recipe(base);
          if (result === void 0)
            result = base;
          if (result === NOTHING)
            result = void 0;
          if (this.autoFreeze_)
            freeze(result, true);
          if (patchListener) {
            const p = [];
            const ip = [];
            getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
              patches_: p,
              inversePatches_: ip
            });
            patchListener(p, ip);
          }
          return result;
        } else
          die(1, base);
      };
      this.produceWithPatches = (base, recipe) => {
        if (isFunction(base)) {
          return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
        }
        let patches, inversePatches;
        const result = this.produce(base, recipe, (p, ip) => {
          patches = p;
          inversePatches = ip;
        });
        return [result, patches, inversePatches];
      };
      if (isBoolean(config?.autoFreeze))
        this.setAutoFreeze(config.autoFreeze);
      const strictShallowCopy = config?.useStrictShallowCopy;
      if (isBoolean(strictShallowCopy) || strictShallowCopy === "class_only")
        this.setUseStrictShallowCopy(strictShallowCopy);
      if (isBoolean(config?.useStrictIteration))
        this.setUseStrictIteration(config.useStrictIteration);
    }
    createDraft(base) {
      if (!isDraftable(base))
        die(8);
      if (isDraft(base))
        base = current(base);
      const scope = enterScope(this);
      const proxy = createProxy(scope, base, void 0);
      proxy[DRAFT_STATE].isManual_ = true;
      leaveScope(scope);
      return proxy;
    }
    finishDraft(draft, patchListener) {
      const state = draft && draft[DRAFT_STATE];
      if (!state || !state.isManual_)
        die(9);
      const { scope_: scope } = state;
      usePatchesInScope(scope, patchListener);
      return processResult(void 0, scope);
    }
    /**
     * Pass true to automatically freeze all copies created by Immer.
     *
     * By default, auto-freezing is enabled.
     */
    setAutoFreeze(value2) {
      this.autoFreeze_ = value2;
    }
    /**
     * Pass true to enable strict shallow copy.
     *
     * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
     */
    setUseStrictShallowCopy(value2) {
      this.useStrictShallowCopy_ = value2;
    }
    /**
     * Pass false to use faster iteration that skips non-enumerable properties
     * but still handles symbols for compatibility.
     *
     * By default, strict iteration is enabled (includes all own properties).
     */
    setUseStrictIteration(value2) {
      this.useStrictIteration_ = value2;
    }
    shouldUseStrictIteration() {
      return this.useStrictIteration_;
    }
    applyPatches(base, patches) {
      let i;
      for (i = patches.length - 1; i >= 0; i--) {
        const patch = patches[i];
        if (patch.path.length === 0 && patch.op === "replace") {
          base = patch.value;
          break;
        }
      }
      if (i > -1) {
        patches = patches.slice(i + 1);
      }
      const applyPatchesImpl = getPlugin(PluginPatches).applyPatches_;
      if (isDraft(base)) {
        return applyPatchesImpl(base, patches);
      }
      return this.produce(
        base,
        (draft) => applyPatchesImpl(draft, patches)
      );
    }
  };
  function createProxy(rootScope, value2, parent, key) {
    const [draft, state] = isMap(value2) ? getPlugin(PluginMapSet).proxyMap_(value2, parent) : isSet(value2) ? getPlugin(PluginMapSet).proxySet_(value2, parent) : createProxyProxy(value2, parent);
    const scope = parent?.scope_ ?? getCurrentScope();
    scope.drafts_.push(draft);
    state.callbacks_ = parent?.callbacks_ ?? [];
    state.key_ = key;
    if (parent && key !== void 0) {
      registerChildFinalizationCallback(parent, state, key);
    } else {
      state.callbacks_.push(function rootDraftCleanup(rootScope2) {
        rootScope2.mapSetPlugin_?.fixSetContents(state);
        const { patchPlugin_ } = rootScope2;
        if (state.modified_ && patchPlugin_) {
          patchPlugin_.generatePatches_(state, [], rootScope2);
        }
      });
    }
    return draft;
  }
  function current(value2) {
    if (!isDraft(value2))
      die(10, value2);
    return currentImpl(value2);
  }
  function currentImpl(value2) {
    if (!isDraftable(value2) || isFrozen(value2))
      return value2;
    const state = value2[DRAFT_STATE];
    let copy2;
    let strict = true;
    if (state) {
      if (!state.modified_)
        return state.base_;
      state.finalized_ = true;
      copy2 = shallowCopy(value2, state.scope_.immer_.useStrictShallowCopy_);
      strict = state.scope_.immer_.shouldUseStrictIteration();
    } else {
      copy2 = shallowCopy(value2, true);
    }
    const source = copy2;
    if (isSet(copy2))
      copy2 = /* @__PURE__ */ new Set();
    each(
      source,
      (key, childValue) => {
        set(copy2, key, currentImpl(childValue));
      },
      strict
    );
    if (state) {
      state.finalized_ = false;
    }
    return copy2;
  }
  var _globalIterator = globalThis.Iterator;
  var hasIteratorFrom = typeof _globalIterator?.from === "function";
  var immer = new Immer2();
  var produce = immer.produce;

  // configs/task-deps/node_modules/redux-thunk/dist/redux-thunk.mjs
  function createThunkMiddleware(extraArgument) {
    const middleware = ({ dispatch, getState }) => (next) => (action) => {
      if (typeof action === "function") {
        return action(dispatch, getState, extraArgument);
      }
      return next(action);
    };
    return middleware;
  }
  var thunk = createThunkMiddleware();
  var withExtraArgument = createThunkMiddleware;

  // configs/task-deps/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs
  var composeWithDevTools = typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
    if (arguments.length === 0) return void 0;
    if (typeof arguments[0] === "object") return compose;
    return compose.apply(null, arguments);
  };
  typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
  function createAction(type, prepareAction) {
    function actionCreator(...args) {
      if (prepareAction) {
        let prepared = prepareAction(...args);
        if (!prepared) throw new Error(true ? formatProdErrorMessage2(0) : "prepareAction did not return an object");
        return {
          type,
          payload: prepared.payload,
          ..."meta" in prepared && { meta: prepared.meta },
          ..."error" in prepared && { error: prepared.error }
        };
      }
      return {
        type,
        payload: args[0]
      };
    }
    actionCreator.toString = () => `${type}`;
    actionCreator.type = type;
    actionCreator.match = (action) => action != null && action.type === type && isAction(action);
    return actionCreator;
  }
  var Tuple = class Tuple2 extends Array {
    constructor(...items) {
      super(...items);
      Object.setPrototypeOf(this, Tuple2.prototype);
    }
    static get [Symbol.species]() {
      return Tuple2;
    }
    concat(...arr) {
      return super.concat.apply(this, arr);
    }
    prepend(...arr) {
      if (arr.length === 1 && Array.isArray(arr[0])) return new Tuple2(...arr[0].concat(this));
      return new Tuple2(...arr.concat(this));
    }
  };
  function freezeDraftable(val) {
    return isDraftable(val) ? produce(val, () => {
    }) : val;
  }
  function getOrInsertComputed(map3, key, compute) {
    if (map3.has(key)) return map3.get(key);
    return map3.set(key, compute(key)).get(key);
  }
  function isBoolean2(x2) {
    return typeof x2 === "boolean";
  }
  var buildGetDefaultMiddleware = () => function getDefaultMiddleware(options) {
    const { thunk: thunk$1 = true, immutableCheck = true, serializableCheck = true, actionCreatorCheck = true } = options ?? {};
    let middlewareArray = new Tuple();
    if (thunk$1) {
      if (isBoolean2(thunk$1)) middlewareArray.push(thunk);
      else middlewareArray.push(withExtraArgument(thunk$1.extraArgument));
    }
    if (false) {
      if (immutableCheck) {
        let immutableOptions = {};
        if (!isBoolean2(immutableCheck)) immutableOptions = immutableCheck;
        middlewareArray.unshift(createImmutableStateInvariantMiddleware(immutableOptions));
      }
      if (serializableCheck) {
        let serializableOptions = {};
        if (!isBoolean2(serializableCheck)) serializableOptions = serializableCheck;
        middlewareArray.push(createSerializableStateInvariantMiddleware(serializableOptions));
      }
      if (actionCreatorCheck) {
        let actionCreatorOptions = {};
        if (!isBoolean2(actionCreatorCheck)) actionCreatorOptions = actionCreatorCheck;
        middlewareArray.unshift(createActionCreatorInvariantMiddleware(actionCreatorOptions));
      }
    }
    return middlewareArray;
  };
  var SHOULD_AUTOBATCH = "RTK_autoBatch";
  var createQueueWithTimer = (timeout) => {
    return (notify) => {
      setTimeout(notify, timeout);
    };
  };
  var createRafWithFallbackTimer = (raf, caf, timeout) => {
    return (notify) => {
      let called = false;
      let rafId;
      let timerId;
      const callback = () => {
        if (called) return;
        called = true;
        caf?.(rafId);
        clearTimeout(timerId);
        notify();
      };
      rafId = raf(callback);
      timerId = setTimeout(callback, timeout);
    };
  };
  var autoBatchEnhancer = (options = { type: "raf" }) => (next) => (...args) => {
    const store = next(...args);
    let notifying = true;
    let shouldNotifyAtEndOfTick = false;
    let notificationQueued = false;
    const listeners = /* @__PURE__ */ new Set();
    const queueCallback = options.type === "tick" ? queueMicrotask : options.type === "raf" ? typeof window !== "undefined" && window.requestAnimationFrame ? createRafWithFallbackTimer(window.requestAnimationFrame, window.cancelAnimationFrame, 100) : createQueueWithTimer(10) : options.type === "callback" ? options.queueNotification : createQueueWithTimer(options.timeout);
    const notifyListeners = () => {
      notificationQueued = false;
      if (shouldNotifyAtEndOfTick) {
        shouldNotifyAtEndOfTick = false;
        listeners.forEach((l) => l());
      }
    };
    return Object.assign({}, store, {
      subscribe(listener2) {
        const wrappedListener = () => notifying && listener2();
        const unsubscribe = store.subscribe(wrappedListener);
        listeners.add(listener2);
        return () => {
          unsubscribe();
          listeners.delete(listener2);
        };
      },
      dispatch(action) {
        try {
          notifying = !action?.meta?.[SHOULD_AUTOBATCH];
          shouldNotifyAtEndOfTick = !notifying;
          if (shouldNotifyAtEndOfTick) {
            if (!notificationQueued) {
              notificationQueued = true;
              queueCallback(notifyListeners);
            }
          }
          return store.dispatch(action);
        } finally {
          notifying = true;
        }
      }
    });
  };
  var buildGetDefaultEnhancers = (middlewareEnhancer) => function getDefaultEnhancers(options) {
    const { autoBatch = true } = options ?? {};
    let enhancerArray = new Tuple(middlewareEnhancer);
    if (autoBatch) enhancerArray.push(autoBatchEnhancer(typeof autoBatch === "object" ? autoBatch : void 0));
    return enhancerArray;
  };
  function configureStore(options) {
    const getDefaultMiddleware = buildGetDefaultMiddleware();
    const { reducer = void 0, middleware, devTools = true, duplicateMiddlewareCheck = true, preloadedState = void 0, enhancers = void 0 } = options || {};
    let rootReducer2;
    if (typeof reducer === "function") rootReducer2 = reducer;
    else if (isPlainObject(reducer)) rootReducer2 = combineReducers(reducer);
    else throw new Error(true ? formatProdErrorMessage2(1) : "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers");
    if (false) throw new Error(true ? formatProdErrorMessage2(2) : "`middleware` field must be a callback");
    let finalMiddleware;
    if (typeof middleware === "function") {
      finalMiddleware = middleware(getDefaultMiddleware);
      if (false) throw new Error(true ? formatProdErrorMessage2(3) : "when using a middleware builder function, an array of middleware must be returned");
    } else finalMiddleware = getDefaultMiddleware();
    if (false) throw new Error(true ? formatProdErrorMessage2(4) : "each middleware provided to configureStore must be a function");
    if (false) {
      let middlewareReferences = /* @__PURE__ */ new Set();
      finalMiddleware.forEach((middleware2) => {
        if (middlewareReferences.has(middleware2)) throw new Error(true ? formatProdErrorMessage2(42) : "Duplicate middleware references found when creating the store. Ensure that each middleware is only included once.");
        middlewareReferences.add(middleware2);
      });
    }
    let finalCompose = compose;
    if (devTools) finalCompose = composeWithDevTools({
      trace: false,
      ...typeof devTools === "object" && devTools
    });
    const middlewareEnhancer = applyMiddleware(...finalMiddleware);
    const getDefaultEnhancers = buildGetDefaultEnhancers(middlewareEnhancer);
    if (false) throw new Error(true ? formatProdErrorMessage2(5) : "`enhancers` field must be a callback");
    let storeEnhancers = typeof enhancers === "function" ? enhancers(getDefaultEnhancers) : getDefaultEnhancers();
    if (false) throw new Error(true ? formatProdErrorMessage2(6) : "`enhancers` callback must return an array");
    if (false) throw new Error(true ? formatProdErrorMessage2(7) : "each enhancer provided to configureStore must be a function");
    if (false) console.error("middlewares were provided, but middleware enhancer was not included in final enhancers - make sure to call `getDefaultEnhancers`");
    const composedEnhancer = finalCompose(...storeEnhancers);
    return createStore(rootReducer2, preloadedState, composedEnhancer);
  }
  function executeReducerBuilderCallback(builderCallback) {
    const actionsMap = {};
    const actionMatchers = [];
    let defaultCaseReducer;
    const builder = {
      addCase(typeOrActionCreator, reducer) {
        if (false) {
          if (actionMatchers.length > 0) throw new Error(true ? formatProdErrorMessage2(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
          if (defaultCaseReducer) throw new Error(true ? formatProdErrorMessage2(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
        }
        const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
        if (!type) throw new Error(true ? formatProdErrorMessage2(28) : "`builder.addCase` cannot be called with an empty action type");
        if (type in actionsMap) throw new Error(true ? formatProdErrorMessage2(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${type}'`);
        actionsMap[type] = reducer;
        return builder;
      },
      addAsyncThunk(asyncThunk, reducers) {
        if (false) {
          if (defaultCaseReducer) throw new Error(true ? formatProdErrorMessage2(43) : "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`");
        }
        if (reducers.pending) actionsMap[asyncThunk.pending.type] = reducers.pending;
        if (reducers.rejected) actionsMap[asyncThunk.rejected.type] = reducers.rejected;
        if (reducers.fulfilled) actionsMap[asyncThunk.fulfilled.type] = reducers.fulfilled;
        if (reducers.settled) actionMatchers.push({
          matcher: asyncThunk.settled,
          reducer: reducers.settled
        });
        return builder;
      },
      addMatcher(matcher, reducer) {
        if (false) {
          if (defaultCaseReducer) throw new Error(true ? formatProdErrorMessage2(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
        }
        actionMatchers.push({
          matcher,
          reducer
        });
        return builder;
      },
      addDefaultCase(reducer) {
        if (false) {
          if (defaultCaseReducer) throw new Error(true ? formatProdErrorMessage2(31) : "`builder.addDefaultCase` can only be called once");
        }
        defaultCaseReducer = reducer;
        return builder;
      }
    };
    builderCallback(builder);
    return [
      actionsMap,
      actionMatchers,
      defaultCaseReducer
    ];
  }
  function isStateFunction(x2) {
    return typeof x2 === "function";
  }
  function createReducer(initialState11, mapOrBuilderCallback) {
    if (false) {
      if (typeof mapOrBuilderCallback === "object") throw new Error(true ? formatProdErrorMessage2(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
    }
    let [actionsMap, finalActionMatchers, finalDefaultCaseReducer] = executeReducerBuilderCallback(mapOrBuilderCallback);
    let getInitialState;
    if (isStateFunction(initialState11)) getInitialState = () => freezeDraftable(initialState11());
    else {
      const frozenInitialState = freezeDraftable(initialState11);
      getInitialState = () => frozenInitialState;
    }
    function applyCaseReducer(previousState, caseReducer, action) {
      if (isDraft(previousState)) {
        const result = caseReducer(previousState, action);
        if (result === void 0) return previousState;
        return result;
      } else if (!isDraftable(previousState)) {
        const result = caseReducer(previousState, action);
        if (result === void 0) {
          if (previousState === null) return previousState;
          throw new Error(true ? formatProdErrorMessage2(9) : "A case reducer on a non-draftable value must not return undefined");
        }
        return result;
      } else return produce(previousState, (draft) => {
        return caseReducer(draft, action);
      });
    }
    function reducer(state = getInitialState(), action) {
      const caseReducer = actionsMap[action.type];
      let matchedReducers;
      for (const { matcher, reducer: reducer2 } of finalActionMatchers) if (matcher(action) && reducer2) (matchedReducers ??= []).push(reducer2);
      if (!caseReducer && !matchedReducers) return finalDefaultCaseReducer ? applyCaseReducer(state, finalDefaultCaseReducer, action) : state;
      if (caseReducer) state = applyCaseReducer(state, caseReducer, action);
      if (matchedReducers) for (const matchedReducer of matchedReducers) state = applyCaseReducer(state, matchedReducer, action);
      return state;
    }
    reducer.getInitialState = getInitialState;
    return reducer;
  }
  var urlAlphabet = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW";
  var nanoid = (size = 21) => {
    let id = "";
    let i = size;
    while (i--) id += urlAlphabet[Math.random() * 64 | 0];
    return id;
  };
  var asyncThunkSymbol = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
  function getType(slice3, actionKey) {
    return `${slice3}/${actionKey}`;
  }
  function buildCreateSlice({ creators } = {}) {
    const cAT = creators?.asyncThunk?.[asyncThunkSymbol];
    return function createSlice2(options) {
      const { name, reducerPath = name } = options;
      if (!name) throw new Error(true ? formatProdErrorMessage2(11) : "`name` is a required option for createSlice");
      if (typeof process !== "undefined" && false) {
        if (options.initialState === void 0) console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
      }
      const reducers = (typeof options.reducers === "function" ? options.reducers(buildReducerCreators()) : options.reducers) || {};
      const reducerNames = Object.keys(reducers);
      const context = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: []
      };
      const contextMethods = {
        addCase(typeOrActionCreator, reducer2) {
          const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
          if (!type) throw new Error(true ? formatProdErrorMessage2(12) : "`context.addCase` cannot be called with an empty action type");
          if (type in context.sliceCaseReducersByType) throw new Error(true ? formatProdErrorMessage2(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + type);
          context.sliceCaseReducersByType[type] = reducer2;
          return contextMethods;
        },
        addMatcher(matcher, reducer2) {
          context.sliceMatchers.push({
            matcher,
            reducer: reducer2
          });
          return contextMethods;
        },
        exposeAction(name2, actionCreator) {
          context.actionCreators[name2] = actionCreator;
          return contextMethods;
        },
        exposeCaseReducer(name2, reducer2) {
          context.sliceCaseReducersByName[name2] = reducer2;
          return contextMethods;
        }
      };
      reducerNames.forEach((reducerName) => {
        const reducerDefinition = reducers[reducerName];
        const reducerDetails = {
          reducerName,
          type: getType(name, reducerName),
          createNotation: typeof options.reducers === "function"
        };
        if (isAsyncThunkSliceReducerDefinition(reducerDefinition)) handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
        else handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
      });
      function buildReducer() {
        if (false) {
          if (typeof options.extraReducers === "object") throw new Error(true ? formatProdErrorMessage2(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
        }
        const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] = typeof options.extraReducers === "function" ? executeReducerBuilderCallback(options.extraReducers) : [options.extraReducers];
        const finalCaseReducers = {
          ...extraReducers,
          ...context.sliceCaseReducersByType
        };
        return createReducer(options.initialState, (builder) => {
          for (let key in finalCaseReducers) builder.addCase(key, finalCaseReducers[key]);
          for (let sM of context.sliceMatchers) builder.addMatcher(sM.matcher, sM.reducer);
          for (let m of actionMatchers) builder.addMatcher(m.matcher, m.reducer);
          if (defaultCaseReducer) builder.addDefaultCase(defaultCaseReducer);
        });
      }
      const selectSelf = (state) => state;
      const injectedSelectorCache = /* @__PURE__ */ new Map();
      const injectedStateCache = /* @__PURE__ */ new WeakMap();
      let _reducer;
      function reducer(state, action) {
        if (!_reducer) _reducer = buildReducer();
        return _reducer(state, action);
      }
      function getInitialState() {
        if (!_reducer) _reducer = buildReducer();
        return _reducer.getInitialState();
      }
      function makeSelectorProps(reducerPath2, injected = false) {
        function selectSlice(state) {
          let sliceState = state[reducerPath2];
          if (typeof sliceState === "undefined") {
            if (injected) sliceState = getOrInsertComputed(injectedStateCache, selectSlice, getInitialState);
            else if (false) throw new Error(true ? formatProdErrorMessage2(15) : "selectSlice returned undefined for an uninjected slice reducer");
          }
          return sliceState;
        }
        function getSelectors(selectState = selectSelf) {
          return getOrInsertComputed(getOrInsertComputed(injectedSelectorCache, injected, () => /* @__PURE__ */ new WeakMap()), selectState, () => {
            const map3 = {};
            for (const [name2, selector] of Object.entries(options.selectors ?? {})) map3[name2] = wrapSelector(selector, selectState, () => getOrInsertComputed(injectedStateCache, selectState, getInitialState), injected);
            return map3;
          });
        }
        return {
          reducerPath: reducerPath2,
          getSelectors,
          get selectors() {
            return getSelectors(selectSlice);
          },
          selectSlice
        };
      }
      const slice3 = {
        name,
        reducer,
        actions: context.actionCreators,
        caseReducers: context.sliceCaseReducersByName,
        getInitialState,
        ...makeSelectorProps(reducerPath),
        injectInto(injectable, { reducerPath: pathOpt, ...config } = {}) {
          const newReducerPath = pathOpt ?? reducerPath;
          injectable.inject({
            reducerPath: newReducerPath,
            reducer
          }, config);
          return {
            ...slice3,
            ...makeSelectorProps(newReducerPath, true)
          };
        }
      };
      return slice3;
    };
  }
  function wrapSelector(selector, selectState, getInitialState, injected) {
    function wrapper(rootState, ...args) {
      let sliceState = selectState(rootState);
      if (typeof sliceState === "undefined") {
        if (injected) sliceState = getInitialState();
        else if (false) throw new Error(true ? formatProdErrorMessage2(16) : "selectState returned undefined for an uninjected slice reducer");
      }
      return selector(sliceState, ...args);
    }
    wrapper.unwrapped = selector;
    return wrapper;
  }
  var createSlice = /* @__PURE__ */ buildCreateSlice();
  function buildReducerCreators() {
    function asyncThunk(payloadCreator, config) {
      return {
        _reducerDefinitionType: "asyncThunk",
        payloadCreator,
        ...config
      };
    }
    asyncThunk.withTypes = () => asyncThunk;
    return {
      reducer(caseReducer) {
        return Object.assign({ [caseReducer.name](...args) {
          return caseReducer(...args);
        } }[caseReducer.name], { _reducerDefinitionType: "reducer" });
      },
      preparedReducer(prepare, reducer) {
        return {
          _reducerDefinitionType: "reducerWithPrepare",
          prepare,
          reducer
        };
      },
      asyncThunk
    };
  }
  function handleNormalReducerDefinition({ type, reducerName, createNotation }, maybeReducerWithPrepare, context) {
    let caseReducer;
    let prepareCallback;
    if ("reducer" in maybeReducerWithPrepare) {
      if (createNotation && !isCaseReducerWithPrepareDefinition(maybeReducerWithPrepare)) throw new Error(true ? formatProdErrorMessage2(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
      caseReducer = maybeReducerWithPrepare.reducer;
      prepareCallback = maybeReducerWithPrepare.prepare;
    } else caseReducer = maybeReducerWithPrepare;
    context.addCase(type, caseReducer).exposeCaseReducer(reducerName, caseReducer).exposeAction(reducerName, prepareCallback ? createAction(type, prepareCallback) : createAction(type));
  }
  function isAsyncThunkSliceReducerDefinition(reducerDefinition) {
    return reducerDefinition._reducerDefinitionType === "asyncThunk";
  }
  function isCaseReducerWithPrepareDefinition(reducerDefinition) {
    return reducerDefinition._reducerDefinitionType === "reducerWithPrepare";
  }
  function handleThunkCaseReducerDefinition({ type, reducerName }, reducerDefinition, context, cAT) {
    if (!cAT) throw new Error(true ? formatProdErrorMessage2(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
    const { payloadCreator, fulfilled, pending, rejected, settled, options } = reducerDefinition;
    const thunk2 = cAT(type, payloadCreator, options);
    context.exposeAction(reducerName, thunk2);
    if (fulfilled) context.addCase(thunk2.fulfilled, fulfilled);
    if (pending) context.addCase(thunk2.pending, pending);
    if (rejected) context.addCase(thunk2.rejected, rejected);
    if (settled) context.addMatcher(thunk2.settled, settled);
    context.exposeCaseReducer(reducerName, {
      fulfilled: fulfilled || noop$1,
      pending: pending || noop$1,
      rejected: rejected || noop$1,
      settled: settled || noop$1
    });
  }
  function noop$1() {
  }
  var task = "task";
  var listener = "listener";
  var completed = "completed";
  var cancelled = "cancelled";
  var taskCancelled = `task-${cancelled}`;
  var taskCompleted = `task-${completed}`;
  var listenerCancelled = `${listener}-${cancelled}`;
  var listenerCompleted = `${listener}-${completed}`;
  var TaskAbortError = class {
    code;
    name = "TaskAbortError";
    message;
    constructor(code) {
      this.code = code;
      this.message = `${task} ${cancelled} (reason: ${code})`;
    }
  };
  var assertFunction = (func, expected) => {
    if (typeof func !== "function") throw new TypeError(true ? formatProdErrorMessage2(32) : `${expected} is not a function`);
  };
  var noop3 = () => {
  };
  var catchRejection = (promise, onError = noop3) => {
    promise.catch(onError);
    return promise;
  };
  var addAbortSignalListener = (abortSignal, callback) => {
    abortSignal.addEventListener("abort", callback, { once: true });
    return () => abortSignal.removeEventListener("abort", callback);
  };
  var validateActive = (signal) => {
    if (signal.aborted) throw new TaskAbortError(signal.reason);
  };
  function raceWithSignal(signal, promise) {
    let cleanup = noop3;
    return new Promise((resolve, reject) => {
      const notifyRejection = () => reject(new TaskAbortError(signal.reason));
      if (signal.aborted) {
        notifyRejection();
        return;
      }
      cleanup = addAbortSignalListener(signal, notifyRejection);
      promise.finally(() => cleanup()).then(resolve, reject);
    }).finally(() => {
      cleanup = noop3;
    });
  }
  var runTask = async (task2, cleanUp) => {
    try {
      await Promise.resolve();
      return {
        status: "ok",
        value: await task2()
      };
    } catch (error) {
      return {
        status: error instanceof TaskAbortError ? "cancelled" : "rejected",
        error
      };
    } finally {
      cleanUp?.();
    }
  };
  var createPause = (signal) => {
    return (promise) => {
      return catchRejection(raceWithSignal(signal, promise).then((output) => {
        validateActive(signal);
        return output;
      }));
    };
  };
  var createDelay = (signal) => {
    const pause = createPause(signal);
    return (timeoutMs) => {
      let timeoutId;
      return catchRejection(pause(new Promise((resolve) => {
        timeoutId = setTimeout(resolve, timeoutMs);
      })).finally(() => clearTimeout(timeoutId)));
    };
  };
  var { assign } = Object;
  var INTERNAL_NIL_TOKEN = {};
  var alm = "listenerMiddleware";
  var joinAll = async (promises) => {
    while (promises.size) await Promise.all(promises);
  };
  var createFork = (parentAbortSignal, parentBlockingPromises, api) => {
    return (taskExecutor, opts) => {
      assertFunction(taskExecutor, "taskExecutor");
      const childAbortController = new AbortController();
      const { signal } = childAbortController;
      const unlinkFromParent = addAbortSignalListener(parentAbortSignal, () => childAbortController.abort(parentAbortSignal.reason));
      const result = runTask(async () => {
        validateActive(parentAbortSignal);
        validateActive(signal);
        const childBlockingPromises = /* @__PURE__ */ new Set();
        let result2;
        try {
          result2 = await taskExecutor({
            getState: api.getState,
            dispatch: api.dispatch,
            pause: createPause(signal),
            delay: createDelay(signal),
            signal,
            fork: createFork(signal, childBlockingPromises, api)
          });
        } finally {
          await joinAll(childBlockingPromises);
        }
        validateActive(signal);
        return result2;
      }, () => {
        unlinkFromParent();
        childAbortController.abort(taskCompleted);
      });
      if (opts?.autoJoin) {
        const blocking = result.then(() => {
          parentBlockingPromises.delete(blocking);
        });
        parentBlockingPromises.add(blocking);
      }
      return {
        result: createPause(parentAbortSignal)(result),
        cancel() {
          childAbortController.abort(taskCancelled);
        }
      };
    };
  };
  var createTakePattern = (startListening, signal) => {
    const take = async (predicate, timeout) => {
      validateActive(signal);
      let unsubscribe = noop3;
      const promises = [new Promise((resolve, reject) => {
        let stopListening = startListening({
          predicate,
          effect: (action, listenerApi) => {
            listenerApi.unsubscribe();
            resolve([
              action,
              listenerApi.getState(),
              listenerApi.getOriginalState()
            ]);
          }
        });
        unsubscribe = () => {
          stopListening();
          reject();
        };
      })];
      let timeoutId;
      if (timeout != null) promises.push(new Promise((resolve) => {
        timeoutId = setTimeout(resolve, timeout, null);
      }));
      try {
        const output = await raceWithSignal(signal, Promise.race(promises));
        validateActive(signal);
        return output;
      } finally {
        clearTimeout(timeoutId);
        unsubscribe();
      }
    };
    return ((predicate, timeout) => catchRejection(take(predicate, timeout)));
  };
  var getListenerEntryPropsFrom = (options) => {
    let { type, actionCreator, matcher, predicate, effect } = options;
    if (type) predicate = createAction(type).match;
    else if (actionCreator) {
      type = actionCreator.type;
      predicate = actionCreator.match;
    } else if (matcher) predicate = matcher;
    else if (!predicate) throw new Error(true ? formatProdErrorMessage2(21) : "Creating or removing a listener requires one of the known fields for matching an action");
    assertFunction(effect, "options.listener");
    return {
      predicate,
      type,
      effect
    };
  };
  var createListenerEntry = /* @__PURE__ */ assign((options) => {
    const { type, predicate, effect } = getListenerEntryPropsFrom(options);
    return {
      id: nanoid(),
      effect,
      type,
      predicate,
      pending: /* @__PURE__ */ new Set(),
      unsubscribe: () => {
        throw new Error(true ? formatProdErrorMessage2(22) : "Unsubscribe not initialized");
      }
    };
  }, { withTypes: () => createListenerEntry });
  var findListenerEntry = (listenerMap, options) => {
    const { type, effect, predicate } = getListenerEntryPropsFrom(options);
    return Array.from(listenerMap.values()).find((entry) => {
      return (typeof type === "string" ? entry.type === type : entry.predicate === predicate) && entry.effect === effect;
    });
  };
  var unsubscribeEntry = (entry, options) => {
    entry.unsubscribe();
    if (options?.cancelActive) entry.pending.forEach((controller) => {
      controller.abort(listenerCancelled);
    });
  };
  var safelyNotifyError = (errorHandler, errorToNotify, errorInfo) => {
    try {
      errorHandler(errorToNotify, errorInfo);
    } catch (errorHandlerError) {
      setTimeout(() => {
        throw errorHandlerError;
      }, 0);
    }
  };
  var addListener = /* @__PURE__ */ assign(/* @__PURE__ */ createAction(`${alm}/add`), { withTypes: () => addListener });
  var clearAllListeners = /* @__PURE__ */ createAction(`${alm}/removeAll`);
  var removeListener = /* @__PURE__ */ assign(/* @__PURE__ */ createAction(`${alm}/remove`), { withTypes: () => removeListener });
  var defaultErrorHandler = (...args) => {
    console.error(`${alm}/error`, ...args);
  };
  var createListenerMiddleware = (middlewareOptions = {}) => {
    const listenerMap = /* @__PURE__ */ new Map();
    const executingControllers = /* @__PURE__ */ new Set();
    const { extra, onError = defaultErrorHandler } = middlewareOptions;
    assertFunction(onError, "onError");
    let snapshot;
    const getSnapshot = () => {
      if (!snapshot) {
        const entries = Array.from(listenerMap.values());
        const types = /* @__PURE__ */ new Set();
        let anyType = false;
        for (const entry of entries) if (typeof entry.type === "string") types.add(entry.type);
        else anyType = true;
        snapshot = {
          entries,
          types,
          anyType
        };
      }
      return snapshot;
    };
    const addToListenerMap = (entry) => {
      if (!listenerMap.has(entry.id)) {
        listenerMap.set(entry.id, entry);
        snapshot = void 0;
      }
    };
    const insertEntry = (entry) => {
      entry.unsubscribe = () => {
        if (listenerMap.delete(entry.id)) snapshot = void 0;
      };
      addToListenerMap(entry);
      return (cancelOptions) => unsubscribeEntry(entry, cancelOptions);
    };
    const startListening = ((options) => {
      const entry = findListenerEntry(listenerMap, options) ?? createListenerEntry(options);
      return insertEntry(entry);
    });
    assign(startListening, { withTypes: () => startListening });
    const stopListening = (options) => {
      const entry = findListenerEntry(listenerMap, options);
      if (entry) unsubscribeEntry(entry, options);
      return !!entry;
    };
    assign(stopListening, { withTypes: () => stopListening });
    const notifyListener = async (entry, action, api, getOriginalState) => {
      const internalTaskController = new AbortController();
      const { signal } = internalTaskController;
      const take = createTakePattern(startListening, signal);
      const autoJoinPromises = /* @__PURE__ */ new Set();
      try {
        entry.pending.add(internalTaskController);
        executingControllers.add(internalTaskController);
        await entry.effect(action, assign({}, api, {
          getOriginalState,
          condition: (predicate, timeout) => take(predicate, timeout).then(Boolean),
          take,
          delay: createDelay(signal),
          pause: createPause(signal),
          extra,
          signal,
          fork: createFork(signal, autoJoinPromises, api),
          unsubscribe: entry.unsubscribe,
          subscribe: () => {
            addToListenerMap(entry);
          },
          cancelActiveListeners: () => {
            entry.pending.forEach((controller, _, set3) => {
              if (controller !== internalTaskController) {
                controller.abort(listenerCancelled);
                set3.delete(controller);
              }
            });
          },
          cancel: () => {
            internalTaskController.abort(listenerCancelled);
            entry.pending.delete(internalTaskController);
          },
          throwIfCancelled: () => {
            validateActive(signal);
          }
        }));
      } catch (listenerError) {
        if (!(listenerError instanceof TaskAbortError)) safelyNotifyError(onError, listenerError, { raisedBy: "effect" });
      } finally {
        await joinAll(autoJoinPromises);
        internalTaskController.abort(listenerCompleted);
        executingControllers.delete(internalTaskController);
        entry.pending.delete(internalTaskController);
      }
    };
    const clearListenerMiddleware = () => {
      executingControllers.forEach((controller) => {
        controller.abort(listenerCancelled);
      });
      listenerMap.clear();
      snapshot = void 0;
    };
    const middleware = (api) => (next) => (action) => {
      if (!isAction(action)) return next(action);
      if (addListener.match(action)) return startListening(action.payload);
      if (clearAllListeners.match(action)) {
        clearListenerMiddleware();
        return;
      }
      if (removeListener.match(action)) return stopListening(action.payload);
      let originalState = api.getState();
      const getOriginalState = () => {
        if (originalState === INTERNAL_NIL_TOKEN) throw new Error(true ? formatProdErrorMessage2(23) : `${alm}: getOriginalState can only be called synchronously`);
        return originalState;
      };
      let result;
      try {
        result = next(action);
        const { entries, types, anyType } = getSnapshot();
        if (anyType || types.has(action.type)) {
          const currentState = api.getState();
          for (const entry of entries) {
            if (typeof entry.type === "string" && entry.type !== action.type) continue;
            let runListener = false;
            try {
              runListener = entry.predicate(action, currentState, originalState);
            } catch (predicateError) {
              safelyNotifyError(onError, predicateError, { raisedBy: "predicate" });
            }
            if (!runListener) continue;
            notifyListener(entry, action, api, getOriginalState);
          }
        }
      } finally {
        originalState = INTERNAL_NIL_TOKEN;
      }
      return result;
    };
    return {
      middleware,
      startListening,
      stopListening,
      clearListeners: clearListenerMiddleware
    };
  };
  var ORIGINAL_STATE = Symbol.for("rtk-state-proxy-original");
  function formatProdErrorMessage2(code) {
    return `Minified Redux Toolkit error #${code}; visit https://redux-toolkit.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
  }

  // .local/recharts-baseline/src/state/layoutSlice.ts
  var initialState = {
    layoutType: "horizontal",
    width: 0,
    height: 0,
    margin: { top: 5, right: 5, bottom: 5, left: 5 },
    scale: 1
  };
  var chartLayoutSlice = createSlice({
    name: "chartLayout",
    initialState,
    reducers: {
      setLayout(state, action) {
        state.layoutType = action.payload;
      },
      setChartSize(state, action) {
        state.width = action.payload.width;
        state.height = action.payload.height;
      },
      setMargin(state, action) {
        state.margin.top = action.payload.top;
        state.margin.right = action.payload.right;
        state.margin.bottom = action.payload.bottom;
        state.margin.left = action.payload.left;
      },
      setScale(state, action) {
        state.scale = action.payload;
      }
    }
  });
  var { setMargin, setLayout, setChartSize, setScale } = chartLayoutSlice.actions;
  var chartLayoutReducer = chartLayoutSlice.reducer;

  // .local/recharts-baseline/src/util/PolarUtils.ts
  var import_react9 = __toESM(require_react());
  var RADIAN2 = Math.PI / 180;
  var radianToDegree = (angleInRadian) => angleInRadian * 180 / Math.PI;
  var polarToCartesian = (cx, cy, radius, angle) => ({
    x: cx + Math.cos(-RADIAN2 * angle) * radius,
    y: cy + Math.sin(-RADIAN2 * angle) * radius
  });
  var getMaxRadius = (width, height, offset = {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  }) => Math.min(
    Math.abs(width - (offset.left || 0) - (offset.right || 0)),
    Math.abs(height - (offset.top || 0) - (offset.bottom || 0))
  ) / 2;
  var distanceBetweenPoints = (point3, anotherPoint) => {
    const { x: x1, y: y1 } = point3;
    const { x: x2, y: y2 } = anotherPoint;
    return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
  };
  var getAngleOfPoint = ({ x: x2, y: y2 }, { cx, cy }) => {
    const radius = distanceBetweenPoints({ x: x2, y: y2 }, { x: cx, y: cy });
    if (radius <= 0) {
      return { radius, angle: 0 };
    }
    const cos2 = (x2 - cx) / radius;
    let angleInRadian = Math.acos(cos2);
    if (y2 > cy) {
      angleInRadian = 2 * Math.PI - angleInRadian;
    }
    return { radius, angle: radianToDegree(angleInRadian), angleInRadian };
  };
  var formatAngleOfSector = ({ startAngle, endAngle }) => {
    const startCnt = Math.floor(startAngle / 360);
    const endCnt = Math.floor(endAngle / 360);
    const min2 = Math.min(startCnt, endCnt);
    return {
      startAngle: startAngle - min2 * 360,
      endAngle: endAngle - min2 * 360
    };
  };
  var reverseFormatAngleOfSector = (angle, { startAngle, endAngle }) => {
    const startCnt = Math.floor(startAngle / 360);
    const endCnt = Math.floor(endAngle / 360);
    const min2 = Math.min(startCnt, endCnt);
    return angle + min2 * 360;
  };
  var inRangeOfSector = ({ x: x2, y: y2 }, viewBox) => {
    const { radius, angle } = getAngleOfPoint({ x: x2, y: y2 }, viewBox);
    const { innerRadius, outerRadius } = viewBox;
    if (radius < innerRadius || radius > outerRadius) {
      return null;
    }
    if (radius === 0) {
      return null;
    }
    const { startAngle, endAngle } = formatAngleOfSector(viewBox);
    let formatAngle = angle;
    let inRange2;
    if (startAngle <= endAngle) {
      while (formatAngle > endAngle) {
        formatAngle -= 360;
      }
      while (formatAngle < startAngle) {
        formatAngle += 360;
      }
      inRange2 = formatAngle >= startAngle && formatAngle <= endAngle;
    } else {
      while (formatAngle > startAngle) {
        formatAngle -= 360;
      }
      while (formatAngle < endAngle) {
        formatAngle += 360;
      }
      inRange2 = formatAngle >= endAngle && formatAngle <= startAngle;
    }
    if (inRange2) {
      return { ...viewBox, radius, angle: reverseFormatAngleOfSector(formatAngle, viewBox) };
    }
    return null;
  };

  // .local/recharts-baseline/src/util/ChartUtils.ts
  function getValueByDataKey(obj, dataKey, defaultValue) {
    if (isNullish(obj) || isNullish(dataKey)) {
      return defaultValue;
    }
    if (isNumOrStr(dataKey)) {
      return get(obj, dataKey, defaultValue);
    }
    if (typeof dataKey === "function") {
      return dataKey(obj);
    }
    return defaultValue;
  }
  var calculateActiveTickIndex = (coordinate, ticks2, unsortedTicks, axisType, range4) => {
    let index = -1;
    const len = ticks2?.length ?? 0;
    if (len <= 1 || coordinate == null) {
      return 0;
    }
    if (axisType === "angleAxis" && range4 != null && Math.abs(Math.abs(range4[1] - range4[0]) - 360) <= 1e-6) {
      for (let i = 0; i < len; i++) {
        const before = i > 0 ? unsortedTicks[i - 1].coordinate : unsortedTicks[len - 1].coordinate;
        const cur = unsortedTicks[i].coordinate;
        const after = i >= len - 1 ? unsortedTicks[0].coordinate : unsortedTicks[i + 1].coordinate;
        let sameDirectionCoord;
        if (mathSign(cur - before) !== mathSign(after - cur)) {
          const diffInterval = [];
          if (mathSign(after - cur) === mathSign(range4[1] - range4[0])) {
            sameDirectionCoord = after;
            const curInRange = cur + range4[1] - range4[0];
            diffInterval[0] = Math.min(curInRange, (curInRange + before) / 2);
            diffInterval[1] = Math.max(curInRange, (curInRange + before) / 2);
          } else {
            sameDirectionCoord = before;
            const afterInRange = after + range4[1] - range4[0];
            diffInterval[0] = Math.min(cur, (afterInRange + cur) / 2);
            diffInterval[1] = Math.max(cur, (afterInRange + cur) / 2);
          }
          const sameInterval = [
            Math.min(cur, (sameDirectionCoord + cur) / 2),
            Math.max(cur, (sameDirectionCoord + cur) / 2)
          ];
          if (coordinate > sameInterval[0] && coordinate <= sameInterval[1] || coordinate >= diffInterval[0] && coordinate <= diffInterval[1]) {
            ({ index } = unsortedTicks[i]);
            break;
          }
        } else {
          const minValue = Math.min(before, after);
          const maxValue = Math.max(before, after);
          if (coordinate > (minValue + cur) / 2 && coordinate <= (maxValue + cur) / 2) {
            ({ index } = unsortedTicks[i]);
            break;
          }
        }
      }
    } else if (ticks2) {
      for (let i = 0; i < len; i++) {
        if (i === 0 && coordinate <= (ticks2[i].coordinate + ticks2[i + 1].coordinate) / 2 || i > 0 && i < len - 1 && coordinate > (ticks2[i].coordinate + ticks2[i - 1].coordinate) / 2 && coordinate <= (ticks2[i].coordinate + ticks2[i + 1].coordinate) / 2 || i === len - 1 && coordinate > (ticks2[i].coordinate + ticks2[i - 1].coordinate) / 2) {
          ({ index } = ticks2[i]);
          break;
        }
      }
    }
    return index;
  };
  var appendOffsetOfLegend = (offset, legendSettings, legendSize) => {
    if (legendSettings && legendSize) {
      const { width: boxWidth, height: boxHeight } = legendSize;
      const { align, verticalAlign, layout } = legendSettings;
      if ((layout === "vertical" || layout === "horizontal" && verticalAlign === "middle") && align !== "center" && isNumber(offset[align])) {
        return { ...offset, [align]: offset[align] + (boxWidth || 0) };
      }
      if ((layout === "horizontal" || layout === "vertical" && align === "center") && verticalAlign !== "middle" && isNumber(offset[verticalAlign])) {
        return { ...offset, [verticalAlign]: offset[verticalAlign] + (boxHeight || 0) };
      }
    }
    return offset;
  };
  var isCategoricalAxis = (layout, axisType) => layout === "horizontal" && axisType === "xAxis" || layout === "vertical" && axisType === "yAxis" || layout === "centric" && axisType === "angleAxis" || layout === "radial" && axisType === "radiusAxis";
  var getCoordinatesOfGrid = (ticks2, minValue, maxValue, syncWithTicks) => {
    if (syncWithTicks) {
      return ticks2.map((entry) => entry.coordinate);
    }
    let hasMin, hasMax;
    const values = ticks2.map((entry) => {
      if (entry.coordinate === minValue) {
        hasMin = true;
      }
      if (entry.coordinate === maxValue) {
        hasMax = true;
      }
      return entry.coordinate;
    });
    if (!hasMin) {
      values.push(minValue);
    }
    if (!hasMax) {
      values.push(maxValue);
    }
    return values;
  };
  var getTicksOfAxis = (axis, isGrid, isAll) => {
    if (!axis) {
      return null;
    }
    const {
      duplicateDomain,
      type,
      range: range4,
      scale,
      realScaleType,
      isCategorical,
      categoricalDomain,
      tickCount,
      ticks: ticks2,
      niceTicks,
      axisType
    } = axis;
    if (!scale) {
      return null;
    }
    const offsetForBand = realScaleType === "scaleBand" && scale.bandwidth ? scale.bandwidth() / 2 : 2;
    let offset = (isGrid || isAll) && type === "category" && scale.bandwidth ? scale.bandwidth() / offsetForBand : 0;
    offset = axisType === "angleAxis" && range4 && range4.length >= 2 ? mathSign(range4[0] - range4[1]) * 2 * offset : offset;
    if (isGrid && (ticks2 || niceTicks)) {
      const result = (ticks2 || niceTicks || []).map((entry, index) => {
        const scaleContent = duplicateDomain ? duplicateDomain.indexOf(entry) : entry;
        return {
          // If the scaleContent is not a number, the coordinate will be NaN.
          // That could be the case for example with a PointScale and a string as domain.
          coordinate: scale(scaleContent) + offset,
          value: entry,
          offset,
          index
        };
      });
      return result.filter((row) => !isNan(row.coordinate));
    }
    if (isCategorical && categoricalDomain) {
      return categoricalDomain.map(
        (entry, index) => ({
          coordinate: scale(entry) + offset,
          value: entry,
          index,
          offset
        })
      );
    }
    if (scale.ticks && !isAll && tickCount != null) {
      return scale.ticks(tickCount).map(
        (entry, index) => ({ coordinate: scale(entry) + offset, value: entry, offset, index })
      );
    }
    return scale.domain().map(
      (entry, index) => ({
        coordinate: scale(entry) + offset,
        value: duplicateDomain ? duplicateDomain[entry] : entry,
        index,
        offset
      })
    );
  };
  var EPS2 = 1e-4;
  var checkDomainOfScale = (scale) => {
    const domain = scale.domain();
    if (!domain || domain.length <= 2) {
      return;
    }
    const len = domain.length;
    const range4 = scale.range();
    const minValue = Math.min(range4[0], range4[1]) - EPS2;
    const maxValue = Math.max(range4[0], range4[1]) + EPS2;
    const first = scale(domain[0]);
    const last3 = scale(domain[len - 1]);
    if (first < minValue || first > maxValue || last3 < minValue || last3 > maxValue) {
      scale.domain([domain[0], domain[len - 1]]);
    }
  };
  var offsetSign = (series2) => {
    const n = series2.length;
    if (n <= 0) {
      return;
    }
    for (let j = 0, m = series2[0].length; j < m; ++j) {
      let positive = 0;
      let negative = 0;
      for (let i = 0; i < n; ++i) {
        const value2 = isNan(series2[i][j][1]) ? series2[i][j][0] : series2[i][j][1];
        if (value2 >= 0) {
          series2[i][j][0] = positive;
          series2[i][j][1] = positive + value2;
          positive = series2[i][j][1];
        } else {
          series2[i][j][0] = negative;
          series2[i][j][1] = negative + value2;
          negative = series2[i][j][1];
        }
      }
    }
  };
  var offsetPositive = (series2) => {
    const n = series2.length;
    if (n <= 0) {
      return;
    }
    for (let j = 0, m = series2[0].length; j < m; ++j) {
      let positive = 0;
      for (let i = 0; i < n; ++i) {
        const value2 = isNan(series2[i][j][1]) ? series2[i][j][0] : series2[i][j][1];
        if (value2 >= 0) {
          series2[i][j][0] = positive;
          series2[i][j][1] = positive + value2;
          positive = series2[i][j][1];
        } else {
          series2[i][j][0] = 0;
          series2[i][j][1] = 0;
        }
      }
    }
  };
  var STACK_OFFSET_MAP = {
    sign: offsetSign,
    // @ts-expect-error definitelytyped types are incorrect
    expand,
    // @ts-expect-error definitelytyped types are incorrect
    none: none$1,
    // @ts-expect-error definitelytyped types are incorrect
    silhouette,
    // @ts-expect-error definitelytyped types are incorrect
    wiggle,
    positive: offsetPositive
  };
  var getStackedData = (data, dataKeys, offsetType) => {
    const offsetAccessor = STACK_OFFSET_MAP[offsetType];
    const stack2 = stack().keys(dataKeys).value((d, key) => +getValueByDataKey(d, key, 0)).order(none).offset(offsetAccessor);
    return stack2(data);
  };
  function getNormalizedStackId(publicStackId) {
    return publicStackId == null ? void 0 : String(publicStackId);
  }
  function getCateCoordinateOfLine({
    axis,
    ticks: ticks2,
    bandSize,
    entry,
    index,
    dataKey
  }) {
    if (axis.type === "category") {
      if (!axis.allowDuplicatedCategory && axis.dataKey && !isNullish(entry[axis.dataKey])) {
        const matchedTick = findEntryInArray(ticks2, "value", entry[axis.dataKey]);
        if (matchedTick) {
          return matchedTick.coordinate + bandSize / 2;
        }
      }
      return ticks2[index] ? ticks2[index].coordinate + bandSize / 2 : null;
    }
    const value2 = getValueByDataKey(entry, !isNullish(dataKey) ? dataKey : axis.dataKey);
    return !isNullish(value2) ? axis.scale(value2) : null;
  }
  var getDomainOfSingle = (data) => {
    const flat = data.flat(2).filter(isNumber);
    return [Math.min(...flat), Math.max(...flat)];
  };
  var makeDomainFinite = (domain) => {
    return [domain[0] === Infinity ? 0 : domain[0], domain[1] === -Infinity ? 0 : domain[1]];
  };
  var getDomainOfStackGroups = (stackGroups, startIndex, endIndex) => {
    if (stackGroups == null) {
      return void 0;
    }
    return makeDomainFinite(
      Object.keys(stackGroups).reduce(
        (result, stackId) => {
          const group = stackGroups[stackId];
          const { stackedData } = group;
          const domain = stackedData.reduce(
            (res, entry) => {
              const s2 = getDomainOfSingle(entry.slice(startIndex, endIndex + 1));
              return [Math.min(res[0], s2[0]), Math.max(res[1], s2[1])];
            },
            [Infinity, -Infinity]
          );
          return [Math.min(domain[0], result[0]), Math.max(domain[1], result[1])];
        },
        [Infinity, -Infinity]
      )
    );
  };
  var MIN_VALUE_REG = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/;
  var MAX_VALUE_REG = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/;
  var getBandSizeOfAxis = (axis, ticks2, isBar) => {
    if (axis && axis.scale && axis.scale.bandwidth) {
      const bandWidth = axis.scale.bandwidth();
      if (!isBar || bandWidth > 0) {
        return bandWidth;
      }
    }
    if (axis && ticks2 && ticks2.length >= 2) {
      const orderedTicks = sortBy(ticks2, (o) => o.coordinate);
      let bandSize = Infinity;
      for (let i = 1, len = orderedTicks.length; i < len; i++) {
        const cur = orderedTicks[i];
        const prev = orderedTicks[i - 1];
        bandSize = Math.min((cur.coordinate || 0) - (prev.coordinate || 0), bandSize);
      }
      return bandSize === Infinity ? 0 : bandSize;
    }
    return isBar ? void 0 : 0;
  };
  function getTooltipEntry({
    tooltipEntrySettings,
    dataKey,
    payload,
    value: value2,
    name
  }) {
    return {
      ...tooltipEntrySettings,
      dataKey,
      payload,
      value: value2,
      name
    };
  }
  function getTooltipNameProp(nameFromItem, dataKey) {
    if (nameFromItem) {
      return String(nameFromItem);
    }
    if (typeof dataKey === "string") {
      return dataKey;
    }
    return void 0;
  }
  function inRange(x2, y2, layout, polarViewBox, offset) {
    if (layout === "horizontal" || layout === "vertical") {
      const isInRange = x2 >= offset.left && x2 <= offset.left + offset.width && y2 >= offset.top && y2 <= offset.top + offset.height;
      return isInRange ? { x: x2, y: y2 } : null;
    }
    if (polarViewBox) {
      return inRangeOfSector({ x: x2, y: y2 }, polarViewBox);
    }
    return null;
  }
  var getActiveCoordinate = (layout, tooltipTicks, activeIndex, rangeObj) => {
    const entry = tooltipTicks.find((tick) => tick && tick.index === activeIndex);
    if (entry) {
      if (layout === "horizontal") {
        return { x: entry.coordinate, y: rangeObj.y };
      }
      if (layout === "vertical") {
        return { x: rangeObj.x, y: entry.coordinate };
      }
      if (layout === "centric") {
        const angle2 = entry.coordinate;
        const { radius: radius2 } = rangeObj;
        return {
          ...rangeObj,
          ...polarToCartesian(rangeObj.cx, rangeObj.cy, radius2, angle2),
          angle: angle2,
          radius: radius2
        };
      }
      const radius = entry.coordinate;
      const { angle } = rangeObj;
      return {
        ...rangeObj,
        ...polarToCartesian(rangeObj.cx, rangeObj.cy, radius, angle),
        angle,
        radius
      };
    }
    return { x: 0, y: 0 };
  };
  var calculateTooltipPos = (rangeObj, layout) => {
    if (layout === "horizontal") {
      return rangeObj.x;
    }
    if (layout === "vertical") {
      return rangeObj.y;
    }
    if (layout === "centric") {
      return rangeObj.angle;
    }
    return rangeObj.radius;
  };

  // .local/recharts-baseline/src/state/selectors/containerSelectors.ts
  var selectChartWidth = (state) => state.layout.width;
  var selectChartHeight = (state) => state.layout.height;
  var selectContainerScale = (state) => state.layout.scale;
  var selectMargin = (state) => state.layout.margin;

  // .local/recharts-baseline/src/state/selectors/selectAllAxes.ts
  var selectAllXAxes = createSelector(
    (state) => state.cartesianAxis.xAxis,
    (xAxisMap) => {
      return Object.values(xAxisMap);
    }
  );
  var selectAllYAxes = createSelector(
    (state) => state.cartesianAxis.yAxis,
    (yAxisMap) => {
      return Object.values(yAxisMap);
    }
  );

  // .local/recharts-baseline/src/util/Constants.ts
  var DATA_ITEM_INDEX_ATTRIBUTE_NAME = "data-recharts-item-index";
  var DATA_ITEM_DATAKEY_ATTRIBUTE_NAME = "data-recharts-item-data-key";
  var DEFAULT_Y_AXIS_WIDTH = 60;

  // .local/recharts-baseline/src/state/selectors/selectChartOffset.ts
  var selectBrushHeight = (state) => state.brush.height;
  var selectChartOffset = createSelector(
    [
      selectChartWidth,
      selectChartHeight,
      selectMargin,
      selectBrushHeight,
      selectAllXAxes,
      selectAllYAxes,
      selectLegendSettings,
      selectLegendSize
    ],
    (chartWidth, chartHeight, margin, brushHeight, xAxes, yAxes, legendSettings, legendSize) => {
      const offsetH = yAxes.reduce(
        (result, entry) => {
          const { orientation } = entry;
          if (!entry.mirror && !entry.hide) {
            const width = typeof entry.width === "number" ? entry.width : DEFAULT_Y_AXIS_WIDTH;
            return { ...result, [orientation]: result[orientation] + width };
          }
          return result;
        },
        { left: margin.left || 0, right: margin.right || 0 }
      );
      const offsetV = xAxes.reduce(
        (result, entry) => {
          const { orientation } = entry;
          if (!entry.mirror && !entry.hide) {
            return { ...result, [orientation]: get(result, `${orientation}`) + entry.height };
          }
          return result;
        },
        { top: margin.top || 0, bottom: margin.bottom || 0 }
      );
      let offset = { ...offsetV, ...offsetH };
      const brushBottom = offset.bottom;
      offset.bottom += brushHeight;
      offset = appendOffsetOfLegend(offset, legendSettings, legendSize);
      const offsetWidth = chartWidth - offset.left - offset.right;
      const offsetHeight = chartHeight - offset.top - offset.bottom;
      return {
        brushBottom,
        ...offset,
        // never return negative values for height and width
        width: Math.max(offsetWidth, 0),
        height: Math.max(offsetHeight, 0)
      };
    }
  );
  var selectChartViewBox = createSelector(
    selectChartOffset,
    (offset) => ({
      x: offset.left,
      y: offset.top,
      width: offset.width,
      height: offset.height
    })
  );
  var selectAxisViewBox = createSelector(
    selectChartWidth,
    selectChartHeight,
    (width, height) => ({
      x: 0,
      y: 0,
      width,
      height
    })
  );

  // .local/recharts-baseline/src/context/PanoramaContext.tsx
  var React5 = __toESM(require_react());
  var import_react10 = __toESM(require_react());
  var PanoramaContext = (0, import_react10.createContext)(null);
  var useIsPanorama = () => (0, import_react10.useContext)(PanoramaContext) != null;

  // .local/recharts-baseline/src/state/selectors/brushSelectors.ts
  var selectBrushSettings = (state) => state.brush;
  var selectBrushDimensions = createSelector(
    [selectBrushSettings, selectChartOffset, selectMargin],
    (brushSettings, offset, margin) => ({
      height: brushSettings.height,
      x: isNumber(brushSettings.x) ? brushSettings.x : offset.left,
      y: isNumber(brushSettings.y) ? brushSettings.y : offset.top + offset.height + offset.brushBottom - (margin?.bottom || 0),
      width: isNumber(brushSettings.width) ? brushSettings.width : offset.width
    })
  );

  // .local/recharts-baseline/src/context/chartLayoutContext.tsx
  var useViewBox = () => {
    const panorama = useIsPanorama();
    const rootViewBox = useAppSelector(selectChartViewBox);
    const brushDimensions = useAppSelector(selectBrushDimensions);
    const brushPadding = useAppSelector(selectBrushSettings)?.padding;
    if (!panorama || !brushDimensions || !brushPadding) {
      return rootViewBox;
    }
    return {
      width: brushDimensions.width - brushPadding.left - brushPadding.right,
      height: brushDimensions.height - brushPadding.top - brushPadding.bottom,
      x: brushPadding.left,
      y: brushPadding.top
    };
  };
  var manyComponentsThrowErrorsIfOffsetIsUndefined = {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
    height: 0,
    brushBottom: 0
  };
  var useOffset = () => {
    return useAppSelector(selectChartOffset) ?? manyComponentsThrowErrorsIfOffsetIsUndefined;
  };
  var useChartWidth = () => {
    return useAppSelector(selectChartWidth);
  };
  var useChartHeight = () => {
    return useAppSelector(selectChartHeight);
  };
  var manyComponentsThrowErrorsIfMarginIsUndefined = {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  var useMargin = () => {
    return useAppSelector((state) => state.layout.margin) ?? manyComponentsThrowErrorsIfMarginIsUndefined;
  };
  var selectChartLayout = (state) => state.layout.layoutType;
  var useChartLayout = () => useAppSelector(selectChartLayout);

  // configs/task-deps/node_modules/immer/dist/immer.mjs
  var NOTHING2 = Symbol.for("immer-nothing");
  var DRAFTABLE2 = Symbol.for("immer-draftable");
  var DRAFT_STATE2 = Symbol.for("immer-state");
  function die2(error, ...args) {
    if (false) {
      const e = errors[error];
      const msg = typeof e === "function" ? e.apply(null, args) : e;
      throw new Error(`[Immer] ${msg}`);
    }
    throw new Error(
      `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
    );
  }
  var getPrototypeOf2 = Object.getPrototypeOf;
  function isDraft2(value2) {
    return !!value2 && !!value2[DRAFT_STATE2];
  }
  function isDraftable2(value2) {
    if (!value2)
      return false;
    return isPlainObject3(value2) || Array.isArray(value2) || !!value2[DRAFTABLE2] || !!value2.constructor?.[DRAFTABLE2] || isMap2(value2) || isSet2(value2);
  }
  var objectCtorString2 = Object.prototype.constructor.toString();
  var cachedCtorStrings2 = /* @__PURE__ */ new WeakMap();
  function isPlainObject3(value2) {
    if (!value2 || typeof value2 !== "object")
      return false;
    const proto2 = Object.getPrototypeOf(value2);
    if (proto2 === null || proto2 === Object.prototype)
      return true;
    const Ctor = Object.hasOwnProperty.call(proto2, "constructor") && proto2.constructor;
    if (Ctor === Object)
      return true;
    if (typeof Ctor !== "function")
      return false;
    let ctorString = cachedCtorStrings2.get(Ctor);
    if (ctorString === void 0) {
      ctorString = Function.toString.call(Ctor);
      cachedCtorStrings2.set(Ctor, ctorString);
    }
    return ctorString === objectCtorString2;
  }
  function each2(obj, iter, strict = true) {
    if (getArchtype2(obj) === 0) {
      const keys = strict ? Reflect.ownKeys(obj) : Object.keys(obj);
      keys.forEach((key) => {
        iter(key, obj[key], obj);
      });
    } else {
      obj.forEach((entry, index) => iter(index, entry, obj));
    }
  }
  function getArchtype2(thing) {
    const state = thing[DRAFT_STATE2];
    return state ? state.type_ : Array.isArray(thing) ? 1 : isMap2(thing) ? 2 : isSet2(thing) ? 3 : 0;
  }
  function has3(thing, prop) {
    return getArchtype2(thing) === 2 ? thing.has(prop) : Object.prototype.hasOwnProperty.call(thing, prop);
  }
  function set2(thing, propOrOldValue, value2) {
    const t = getArchtype2(thing);
    if (t === 2)
      thing.set(propOrOldValue, value2);
    else if (t === 3) {
      thing.add(value2);
    } else
      thing[propOrOldValue] = value2;
  }
  function is2(x2, y2) {
    if (x2 === y2) {
      return x2 !== 0 || 1 / x2 === 1 / y2;
    } else {
      return x2 !== x2 && y2 !== y2;
    }
  }
  function isMap2(target) {
    return target instanceof Map;
  }
  function isSet2(target) {
    return target instanceof Set;
  }
  function latest2(state) {
    return state.copy_ || state.base_;
  }
  function shallowCopy2(base, strict) {
    if (isMap2(base)) {
      return new Map(base);
    }
    if (isSet2(base)) {
      return new Set(base);
    }
    if (Array.isArray(base))
      return Array.prototype.slice.call(base);
    const isPlain = isPlainObject3(base);
    if (strict === true || strict === "class_only" && !isPlain) {
      const descriptors = Object.getOwnPropertyDescriptors(base);
      delete descriptors[DRAFT_STATE2];
      let keys = Reflect.ownKeys(descriptors);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const desc = descriptors[key];
        if (desc.writable === false) {
          desc.writable = true;
          desc.configurable = true;
        }
        if (desc.get || desc.set)
          descriptors[key] = {
            configurable: true,
            writable: true,
            // could live with !!desc.set as well here...
            enumerable: desc.enumerable,
            value: base[key]
          };
      }
      return Object.create(getPrototypeOf2(base), descriptors);
    } else {
      const proto2 = getPrototypeOf2(base);
      if (proto2 !== null && isPlain) {
        return { ...base };
      }
      const obj = Object.create(proto2);
      return Object.assign(obj, base);
    }
  }
  function freeze2(obj, deep = false) {
    if (isFrozen2(obj) || isDraft2(obj) || !isDraftable2(obj))
      return obj;
    if (getArchtype2(obj) > 1) {
      Object.defineProperties(obj, {
        set: dontMutateMethodOverride2,
        add: dontMutateMethodOverride2,
        clear: dontMutateMethodOverride2,
        delete: dontMutateMethodOverride2
      });
    }
    Object.freeze(obj);
    if (deep)
      Object.values(obj).forEach((value2) => freeze2(value2, true));
    return obj;
  }
  function dontMutateFrozenCollections2() {
    die2(2);
  }
  var dontMutateMethodOverride2 = {
    value: dontMutateFrozenCollections2
  };
  function isFrozen2(obj) {
    if (obj === null || typeof obj !== "object")
      return true;
    return Object.isFrozen(obj);
  }
  var plugins2 = {};
  function getPlugin2(pluginKey) {
    const plugin = plugins2[pluginKey];
    if (!plugin) {
      die2(0, pluginKey);
    }
    return plugin;
  }
  var currentScope2;
  function getCurrentScope2() {
    return currentScope2;
  }
  function createScope2(parent_, immer_) {
    return {
      drafts_: [],
      parent_,
      immer_,
      // Whenever the modified draft contains a draft from another scope, we
      // need to prevent auto-freezing so the unowned draft can be finalized.
      canAutoFreeze_: true,
      unfinalizedDrafts_: 0
    };
  }
  function usePatchesInScope2(scope, patchListener) {
    if (patchListener) {
      getPlugin2("Patches");
      scope.patches_ = [];
      scope.inversePatches_ = [];
      scope.patchListener_ = patchListener;
    }
  }
  function revokeScope2(scope) {
    leaveScope2(scope);
    scope.drafts_.forEach(revokeDraft2);
    scope.drafts_ = null;
  }
  function leaveScope2(scope) {
    if (scope === currentScope2) {
      currentScope2 = scope.parent_;
    }
  }
  function enterScope2(immer22) {
    return currentScope2 = createScope2(currentScope2, immer22);
  }
  function revokeDraft2(draft) {
    const state = draft[DRAFT_STATE2];
    if (state.type_ === 0 || state.type_ === 1)
      state.revoke_();
    else
      state.revoked_ = true;
  }
  function processResult2(result, scope) {
    scope.unfinalizedDrafts_ = scope.drafts_.length;
    const baseDraft = scope.drafts_[0];
    const isReplaced = result !== void 0 && result !== baseDraft;
    if (isReplaced) {
      if (baseDraft[DRAFT_STATE2].modified_) {
        revokeScope2(scope);
        die2(4);
      }
      if (isDraftable2(result)) {
        result = finalize2(scope, result);
        if (!scope.parent_)
          maybeFreeze2(scope, result);
      }
      if (scope.patches_) {
        getPlugin2("Patches").generateReplacementPatches_(
          baseDraft[DRAFT_STATE2].base_,
          result,
          scope.patches_,
          scope.inversePatches_
        );
      }
    } else {
      result = finalize2(scope, baseDraft, []);
    }
    revokeScope2(scope);
    if (scope.patches_) {
      scope.patchListener_(scope.patches_, scope.inversePatches_);
    }
    return result !== NOTHING2 ? result : void 0;
  }
  function finalize2(rootScope, value2, path2) {
    if (isFrozen2(value2))
      return value2;
    const useStrictIteration = rootScope.immer_.shouldUseStrictIteration();
    const state = value2[DRAFT_STATE2];
    if (!state) {
      each2(
        value2,
        (key, childValue) => finalizeProperty(rootScope, state, value2, key, childValue, path2),
        useStrictIteration
      );
      return value2;
    }
    if (state.scope_ !== rootScope)
      return value2;
    if (!state.modified_) {
      maybeFreeze2(rootScope, state.base_, true);
      return state.base_;
    }
    if (!state.finalized_) {
      state.finalized_ = true;
      state.scope_.unfinalizedDrafts_--;
      const result = state.copy_;
      let resultEach = result;
      let isSet22 = false;
      if (state.type_ === 3) {
        resultEach = new Set(result);
        result.clear();
        isSet22 = true;
      }
      each2(
        resultEach,
        (key, childValue) => finalizeProperty(
          rootScope,
          state,
          result,
          key,
          childValue,
          path2,
          isSet22
        ),
        useStrictIteration
      );
      maybeFreeze2(rootScope, result, false);
      if (path2 && rootScope.patches_) {
        getPlugin2("Patches").generatePatches_(
          state,
          path2,
          rootScope.patches_,
          rootScope.inversePatches_
        );
      }
    }
    return state.copy_;
  }
  function finalizeProperty(rootScope, parentState, targetObject, prop, childValue, rootPath, targetIsSet) {
    if (childValue == null) {
      return;
    }
    if (typeof childValue !== "object" && !targetIsSet) {
      return;
    }
    const childIsFrozen = isFrozen2(childValue);
    if (childIsFrozen && !targetIsSet) {
      return;
    }
    if (false)
      die2(5);
    if (isDraft2(childValue)) {
      const path2 = rootPath && parentState && parentState.type_ !== 3 && // Set objects are atomic since they have no keys.
      !has3(parentState.assigned_, prop) ? rootPath.concat(prop) : void 0;
      const res = finalize2(rootScope, childValue, path2);
      set2(targetObject, prop, res);
      if (isDraft2(res)) {
        rootScope.canAutoFreeze_ = false;
      } else
        return;
    } else if (targetIsSet) {
      targetObject.add(childValue);
    }
    if (isDraftable2(childValue) && !childIsFrozen) {
      if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
        return;
      }
      if (parentState && parentState.base_ && parentState.base_[prop] === childValue && childIsFrozen) {
        return;
      }
      finalize2(rootScope, childValue);
      if ((!parentState || !parentState.scope_.parent_) && typeof prop !== "symbol" && (isMap2(targetObject) ? targetObject.has(prop) : Object.prototype.propertyIsEnumerable.call(targetObject, prop)))
        maybeFreeze2(rootScope, childValue);
    }
  }
  function maybeFreeze2(scope, value2, deep = false) {
    if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
      freeze2(value2, deep);
    }
  }
  function createProxyProxy2(base, parent) {
    const isArray2 = Array.isArray(base);
    const state = {
      type_: isArray2 ? 1 : 0,
      // Track which produce call this is associated with.
      scope_: parent ? parent.scope_ : getCurrentScope2(),
      // True for both shallow and deep changes.
      modified_: false,
      // Used during finalization.
      finalized_: false,
      // Track which properties have been assigned (true) or deleted (false).
      assigned_: {},
      // The parent draft state.
      parent_: parent,
      // The base state.
      base_: base,
      // The base proxy.
      draft_: null,
      // set below
      // The base copy with any updated values.
      copy_: null,
      // Called by the `produce` function.
      revoke_: null,
      isManual_: false
    };
    let target = state;
    let traps = objectTraps2;
    if (isArray2) {
      target = [state];
      traps = arrayTraps2;
    }
    const { revoke, proxy } = Proxy.revocable(target, traps);
    state.draft_ = proxy;
    state.revoke_ = revoke;
    return proxy;
  }
  var objectTraps2 = {
    get(state, prop) {
      if (prop === DRAFT_STATE2)
        return state;
      const source = latest2(state);
      if (!has3(source, prop)) {
        return readPropFromProto2(state, source, prop);
      }
      const value2 = source[prop];
      if (state.finalized_ || !isDraftable2(value2)) {
        return value2;
      }
      if (value2 === peek2(state.base_, prop)) {
        prepareCopy2(state);
        return state.copy_[prop] = createProxy2(value2, state);
      }
      return value2;
    },
    has(state, prop) {
      return prop in latest2(state);
    },
    ownKeys(state) {
      return Reflect.ownKeys(latest2(state));
    },
    set(state, prop, value2) {
      const desc = getDescriptorFromProto2(latest2(state), prop);
      if (desc?.set) {
        desc.set.call(state.draft_, value2);
        return true;
      }
      if (!state.modified_) {
        const current22 = peek2(latest2(state), prop);
        const currentState = current22?.[DRAFT_STATE2];
        if (currentState && currentState.base_ === value2) {
          state.copy_[prop] = value2;
          state.assigned_[prop] = false;
          return true;
        }
        if (is2(value2, current22) && (value2 !== void 0 || has3(state.base_, prop)))
          return true;
        prepareCopy2(state);
        markChanged2(state);
      }
      if (state.copy_[prop] === value2 && // special case: handle new props with value 'undefined'
      (value2 !== void 0 || prop in state.copy_) || // special case: NaN
      Number.isNaN(value2) && Number.isNaN(state.copy_[prop]))
        return true;
      state.copy_[prop] = value2;
      state.assigned_[prop] = true;
      return true;
    },
    deleteProperty(state, prop) {
      if (peek2(state.base_, prop) !== void 0 || prop in state.base_) {
        state.assigned_[prop] = false;
        prepareCopy2(state);
        markChanged2(state);
      } else {
        delete state.assigned_[prop];
      }
      if (state.copy_) {
        delete state.copy_[prop];
      }
      return true;
    },
    // Note: We never coerce `desc.value` into an Immer draft, because we can't make
    // the same guarantee in ES5 mode.
    getOwnPropertyDescriptor(state, prop) {
      const owner = latest2(state);
      const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
      if (!desc)
        return desc;
      return {
        writable: true,
        configurable: state.type_ !== 1 || prop !== "length",
        enumerable: desc.enumerable,
        value: owner[prop]
      };
    },
    defineProperty() {
      die2(11);
    },
    getPrototypeOf(state) {
      return getPrototypeOf2(state.base_);
    },
    setPrototypeOf() {
      die2(12);
    }
  };
  var arrayTraps2 = {};
  each2(objectTraps2, (key, fn) => {
    arrayTraps2[key] = function() {
      arguments[0] = arguments[0][0];
      return fn.apply(this, arguments);
    };
  });
  arrayTraps2.deleteProperty = function(state, prop) {
    if (false)
      die2(13);
    return arrayTraps2.set.call(this, state, prop, void 0);
  };
  arrayTraps2.set = function(state, prop, value2) {
    if (false)
      die2(14);
    return objectTraps2.set.call(this, state[0], prop, value2, state[0]);
  };
  function peek2(draft, prop) {
    const state = draft[DRAFT_STATE2];
    const source = state ? latest2(state) : draft;
    return source[prop];
  }
  function readPropFromProto2(state, source, prop) {
    const desc = getDescriptorFromProto2(source, prop);
    return desc ? `value` in desc ? desc.value : (
      // This is a very special case, if the prop is a getter defined by the
      // prototype, we should invoke it with the draft as context!
      desc.get?.call(state.draft_)
    ) : void 0;
  }
  function getDescriptorFromProto2(source, prop) {
    if (!(prop in source))
      return void 0;
    let proto2 = getPrototypeOf2(source);
    while (proto2) {
      const desc = Object.getOwnPropertyDescriptor(proto2, prop);
      if (desc)
        return desc;
      proto2 = getPrototypeOf2(proto2);
    }
    return void 0;
  }
  function markChanged2(state) {
    if (!state.modified_) {
      state.modified_ = true;
      if (state.parent_) {
        markChanged2(state.parent_);
      }
    }
  }
  function prepareCopy2(state) {
    if (!state.copy_) {
      state.copy_ = shallowCopy2(
        state.base_,
        state.scope_.immer_.useStrictShallowCopy_
      );
    }
  }
  var Immer22 = class {
    constructor(config) {
      this.autoFreeze_ = true;
      this.useStrictShallowCopy_ = false;
      this.useStrictIteration_ = true;
      this.produce = (base, recipe, patchListener) => {
        if (typeof base === "function" && typeof recipe !== "function") {
          const defaultBase = recipe;
          recipe = base;
          const self2 = this;
          return function curriedProduce(base2 = defaultBase, ...args) {
            return self2.produce(base2, (draft) => recipe.call(this, draft, ...args));
          };
        }
        if (typeof recipe !== "function")
          die2(6);
        if (patchListener !== void 0 && typeof patchListener !== "function")
          die2(7);
        let result;
        if (isDraftable2(base)) {
          const scope = enterScope2(this);
          const proxy = createProxy2(base, void 0);
          let hasError = true;
          try {
            result = recipe(proxy);
            hasError = false;
          } finally {
            if (hasError)
              revokeScope2(scope);
            else
              leaveScope2(scope);
          }
          usePatchesInScope2(scope, patchListener);
          return processResult2(result, scope);
        } else if (!base || typeof base !== "object") {
          result = recipe(base);
          if (result === void 0)
            result = base;
          if (result === NOTHING2)
            result = void 0;
          if (this.autoFreeze_)
            freeze2(result, true);
          if (patchListener) {
            const p = [];
            const ip = [];
            getPlugin2("Patches").generateReplacementPatches_(base, result, p, ip);
            patchListener(p, ip);
          }
          return result;
        } else
          die2(1, base);
      };
      this.produceWithPatches = (base, recipe) => {
        if (typeof base === "function") {
          return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
        }
        let patches, inversePatches;
        const result = this.produce(base, recipe, (p, ip) => {
          patches = p;
          inversePatches = ip;
        });
        return [result, patches, inversePatches];
      };
      if (typeof config?.autoFreeze === "boolean")
        this.setAutoFreeze(config.autoFreeze);
      if (typeof config?.useStrictShallowCopy === "boolean")
        this.setUseStrictShallowCopy(config.useStrictShallowCopy);
      if (typeof config?.useStrictIteration === "boolean")
        this.setUseStrictIteration(config.useStrictIteration);
    }
    createDraft(base) {
      if (!isDraftable2(base))
        die2(8);
      if (isDraft2(base))
        base = current2(base);
      const scope = enterScope2(this);
      const proxy = createProxy2(base, void 0);
      proxy[DRAFT_STATE2].isManual_ = true;
      leaveScope2(scope);
      return proxy;
    }
    finishDraft(draft, patchListener) {
      const state = draft && draft[DRAFT_STATE2];
      if (!state || !state.isManual_)
        die2(9);
      const { scope_: scope } = state;
      usePatchesInScope2(scope, patchListener);
      return processResult2(void 0, scope);
    }
    /**
     * Pass true to automatically freeze all copies created by Immer.
     *
     * By default, auto-freezing is enabled.
     */
    setAutoFreeze(value2) {
      this.autoFreeze_ = value2;
    }
    /**
     * Pass true to enable strict shallow copy.
     *
     * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
     */
    setUseStrictShallowCopy(value2) {
      this.useStrictShallowCopy_ = value2;
    }
    /**
     * Pass false to use faster iteration that skips non-enumerable properties
     * but still handles symbols for compatibility.
     *
     * By default, strict iteration is enabled (includes all own properties).
     */
    setUseStrictIteration(value2) {
      this.useStrictIteration_ = value2;
    }
    shouldUseStrictIteration() {
      return this.useStrictIteration_;
    }
    applyPatches(base, patches) {
      let i;
      for (i = patches.length - 1; i >= 0; i--) {
        const patch = patches[i];
        if (patch.path.length === 0 && patch.op === "replace") {
          base = patch.value;
          break;
        }
      }
      if (i > -1) {
        patches = patches.slice(i + 1);
      }
      const applyPatchesImpl = getPlugin2("Patches").applyPatches_;
      if (isDraft2(base)) {
        return applyPatchesImpl(base, patches);
      }
      return this.produce(
        base,
        (draft) => applyPatchesImpl(draft, patches)
      );
    }
  };
  function createProxy2(value2, parent) {
    const draft = isMap2(value2) ? getPlugin2("MapSet").proxyMap_(value2, parent) : isSet2(value2) ? getPlugin2("MapSet").proxySet_(value2, parent) : createProxyProxy2(value2, parent);
    const scope = parent ? parent.scope_ : getCurrentScope2();
    scope.drafts_.push(draft);
    return draft;
  }
  function current2(value2) {
    if (!isDraft2(value2))
      die2(10, value2);
    return currentImpl2(value2);
  }
  function currentImpl2(value2) {
    if (!isDraftable2(value2) || isFrozen2(value2))
      return value2;
    const state = value2[DRAFT_STATE2];
    let copy2;
    let strict = true;
    if (state) {
      if (!state.modified_)
        return state.base_;
      state.finalized_ = true;
      copy2 = shallowCopy2(value2, state.scope_.immer_.useStrictShallowCopy_);
      strict = state.scope_.immer_.shouldUseStrictIteration();
    } else {
      copy2 = shallowCopy2(value2, true);
    }
    each2(
      copy2,
      (key, childValue) => {
        set2(copy2, key, currentImpl2(childValue));
      },
      strict
    );
    if (state) {
      state.finalized_ = false;
    }
    return copy2;
  }
  var immer2 = new Immer22();
  var produce2 = immer2.produce;
  function castDraft(value2) {
    return value2;
  }

  // .local/recharts-baseline/src/state/legendSlice.ts
  var initialState2 = {
    settings: {
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      itemSorter: "value"
    },
    size: {
      width: 0,
      height: 0
    },
    payload: []
  };
  var legendSlice = createSlice({
    name: "legend",
    initialState: initialState2,
    reducers: {
      setLegendSize(state, action) {
        state.size.width = action.payload.width;
        state.size.height = action.payload.height;
      },
      setLegendSettings(state, action) {
        state.settings.align = action.payload.align;
        state.settings.layout = action.payload.layout;
        state.settings.verticalAlign = action.payload.verticalAlign;
        state.settings.itemSorter = action.payload.itemSorter;
      },
      addLegendPayload(state, action) {
        state.payload.push(castDraft(action.payload));
      },
      removeLegendPayload(state, action) {
        const index = current(state).payload.indexOf(castDraft(action.payload));
        if (index > -1) {
          state.payload.splice(index, 1);
        }
      }
    }
  });
  var { setLegendSize, setLegendSettings, addLegendPayload, removeLegendPayload } = legendSlice.actions;
  var legendReducer = legendSlice.reducer;

  // .local/recharts-baseline/src/component/Legend.tsx
  function defaultUniqBy(entry) {
    return entry.value;
  }
  function LegendContent(props) {
    const { contextPayload, ...otherProps } = props;
    const finalPayload = getUniqPayload(contextPayload, props.payloadUniqBy, defaultUniqBy);
    const contentProps = {
      ...otherProps,
      payload: finalPayload
    };
    if (React6.isValidElement(props.content)) {
      return React6.cloneElement(props.content, contentProps);
    }
    if (typeof props.content === "function") {
      return React6.createElement(props.content, contentProps);
    }
    return /* @__PURE__ */ React6.createElement(DefaultLegendContent, { ...contentProps });
  }
  function getDefaultPosition(style, props, margin, chartWidth, chartHeight, box) {
    const { layout, align, verticalAlign } = props;
    let hPos, vPos;
    if (!style || (style.left === void 0 || style.left === null) && (style.right === void 0 || style.right === null)) {
      if (align === "center" && layout === "vertical") {
        hPos = { left: ((chartWidth || 0) - box.width) / 2 };
      } else {
        hPos = align === "right" ? { right: margin && margin.right || 0 } : { left: margin && margin.left || 0 };
      }
    }
    if (!style || (style.top === void 0 || style.top === null) && (style.bottom === void 0 || style.bottom === null)) {
      if (verticalAlign === "middle") {
        vPos = { top: ((chartHeight || 0) - box.height) / 2 };
      } else {
        vPos = verticalAlign === "bottom" ? { bottom: margin && margin.bottom || 0 } : { top: margin && margin.top || 0 };
      }
    }
    return { ...hPos, ...vPos };
  }
  function LegendSettingsDispatcher(props) {
    const dispatch = useAppDispatch();
    (0, import_react12.useEffect)(() => {
      dispatch(setLegendSettings(props));
    }, [dispatch, props]);
    return null;
  }
  function LegendSizeDispatcher(props) {
    const dispatch = useAppDispatch();
    (0, import_react12.useEffect)(() => {
      dispatch(setLegendSize(props));
      return () => {
        dispatch(setLegendSize({ width: 0, height: 0 }));
      };
    }, [dispatch, props]);
    return null;
  }
  function LegendWrapper(props) {
    const contextPayload = useLegendPayload();
    const legendPortalFromContext = useLegendPortal();
    const margin = useMargin();
    const { width: widthFromProps, height: heightFromProps, wrapperStyle, portal: portalFromProps } = props;
    const [lastBoundingBox, updateBoundingBox] = useElementOffset([contextPayload]);
    const chartWidth = useChartWidth();
    const chartHeight = useChartHeight();
    const maxWidth = chartWidth - (margin.left || 0) - (margin.right || 0);
    const widthOrHeight = Legend.getWidthOrHeight(props.layout, heightFromProps, widthFromProps, maxWidth);
    const outerStyle = portalFromProps ? wrapperStyle : {
      position: "absolute",
      width: widthOrHeight?.width || widthFromProps || "auto",
      height: widthOrHeight?.height || heightFromProps || "auto",
      ...getDefaultPosition(wrapperStyle, props, margin, chartWidth, chartHeight, lastBoundingBox),
      ...wrapperStyle
    };
    const legendPortal = portalFromProps ?? legendPortalFromContext;
    if (legendPortal == null) {
      return null;
    }
    const legendElement = /* @__PURE__ */ React6.createElement("div", { className: "recharts-legend-wrapper", style: outerStyle, ref: updateBoundingBox }, /* @__PURE__ */ React6.createElement(
      LegendSettingsDispatcher,
      {
        layout: props.layout,
        align: props.align,
        verticalAlign: props.verticalAlign,
        itemSorter: props.itemSorter
      }
    ), /* @__PURE__ */ React6.createElement(LegendSizeDispatcher, { width: lastBoundingBox.width, height: lastBoundingBox.height }), /* @__PURE__ */ React6.createElement(
      LegendContent,
      {
        ...props,
        ...widthOrHeight,
        margin,
        chartWidth,
        chartHeight,
        contextPayload
      }
    ));
    return (0, import_react_dom.createPortal)(legendElement, legendPortal);
  }
  var Legend = class extends import_react12.PureComponent {
    static {
      this.displayName = "Legend";
    }
    static {
      this.defaultProps = {
        align: "center",
        iconSize: 14,
        itemSorter: "value",
        layout: "horizontal",
        verticalAlign: "bottom"
      };
    }
    static getWidthOrHeight(layout, height, width, maxWidth) {
      if (layout === "vertical" && isNumber(height)) {
        return {
          height
        };
      }
      if (layout === "horizontal") {
        return {
          width: width || maxWidth
        };
      }
      return null;
    }
    render() {
      return /* @__PURE__ */ React6.createElement(LegendWrapper, { ...this.props });
    }
  };

  // .local/recharts-baseline/src/component/Tooltip.tsx
  var React15 = __toESM(require_react());
  var import_react19 = __toESM(require_react());
  var import_react_dom2 = __toESM(require_react_dom());

  // .local/recharts-baseline/src/component/DefaultTooltipContent.tsx
  var React7 = __toESM(require_react());
  function defaultFormatter(value2) {
    return Array.isArray(value2) && isNumOrStr(value2[0]) && isNumOrStr(value2[1]) ? value2.join(" ~ ") : value2;
  }
  var DefaultTooltipContent = (props) => {
    const {
      separator = " : ",
      contentStyle = {},
      itemStyle = {},
      labelStyle = {},
      payload,
      formatter,
      itemSorter,
      wrapperClassName,
      labelClassName,
      label,
      labelFormatter,
      accessibilityLayer = false
    } = props;
    const renderContent2 = () => {
      if (payload && payload.length) {
        const listStyle = { padding: 0, margin: 0 };
        const items = (itemSorter ? sortBy(payload, itemSorter) : payload).map(
          (entry, i) => {
            if (entry.type === "none") {
              return null;
            }
            const finalFormatter = entry.formatter || formatter || defaultFormatter;
            const { value: value2, name } = entry;
            let finalValue = value2;
            let finalName = name;
            if (finalFormatter) {
              const formatted = finalFormatter(value2, name, entry, i, payload);
              if (Array.isArray(formatted)) {
                [finalValue, finalName] = formatted;
              } else if (formatted != null) {
                finalValue = formatted;
              } else {
                return null;
              }
            }
            const finalItemStyle = {
              display: "block",
              paddingTop: 4,
              paddingBottom: 4,
              color: entry.color || "#000",
              ...itemStyle
            };
            return (
              // eslint-disable-next-line react/no-array-index-key
              /* @__PURE__ */ React7.createElement("li", { className: "recharts-tooltip-item", key: `tooltip-item-${i}`, style: finalItemStyle }, isNumOrStr(finalName) ? /* @__PURE__ */ React7.createElement("span", { className: "recharts-tooltip-item-name" }, finalName) : null, isNumOrStr(finalName) ? /* @__PURE__ */ React7.createElement("span", { className: "recharts-tooltip-item-separator" }, separator) : null, /* @__PURE__ */ React7.createElement("span", { className: "recharts-tooltip-item-value" }, finalValue), /* @__PURE__ */ React7.createElement("span", { className: "recharts-tooltip-item-unit" }, entry.unit || ""))
            );
          }
        );
        return /* @__PURE__ */ React7.createElement("ul", { className: "recharts-tooltip-item-list", style: listStyle }, items);
      }
      return null;
    };
    const finalStyle = {
      margin: 0,
      padding: 10,
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      whiteSpace: "nowrap",
      ...contentStyle
    };
    const finalLabelStyle = {
      margin: 0,
      ...labelStyle
    };
    const hasLabel = !isNullish(label);
    let finalLabel = hasLabel ? label : "";
    const wrapperCN = clsx("recharts-default-tooltip", wrapperClassName);
    const labelCN = clsx("recharts-tooltip-label", labelClassName);
    if (hasLabel && labelFormatter && payload !== void 0 && payload !== null) {
      finalLabel = labelFormatter(label, payload);
    }
    const accessibilityAttributes = accessibilityLayer ? {
      role: "status",
      "aria-live": "assertive"
    } : {};
    return /* @__PURE__ */ React7.createElement("div", { className: wrapperCN, style: finalStyle, ...accessibilityAttributes }, /* @__PURE__ */ React7.createElement("p", { className: labelCN, style: finalLabelStyle }, React7.isValidElement(finalLabel) ? finalLabel : `${finalLabel}`), renderContent2());
  };

  // .local/recharts-baseline/src/component/TooltipBoundingBox.tsx
  var React8 = __toESM(require_react());
  var import_react13 = __toESM(require_react());

  // .local/recharts-baseline/src/util/tooltip/translate.ts
  var CSS_CLASS_PREFIX = "recharts-tooltip-wrapper";
  var TOOLTIP_HIDDEN = { visibility: "hidden" };
  function getTooltipCSSClassName({
    coordinate,
    translateX,
    translateY
  }) {
    return clsx(CSS_CLASS_PREFIX, {
      [`${CSS_CLASS_PREFIX}-right`]: isNumber(translateX) && coordinate && isNumber(coordinate.x) && translateX >= coordinate.x,
      [`${CSS_CLASS_PREFIX}-left`]: isNumber(translateX) && coordinate && isNumber(coordinate.x) && translateX < coordinate.x,
      [`${CSS_CLASS_PREFIX}-bottom`]: isNumber(translateY) && coordinate && isNumber(coordinate.y) && translateY >= coordinate.y,
      [`${CSS_CLASS_PREFIX}-top`]: isNumber(translateY) && coordinate && isNumber(coordinate.y) && translateY < coordinate.y
    });
  }
  function getTooltipTranslateXY({
    allowEscapeViewBox,
    coordinate,
    key,
    offsetTopLeft,
    position,
    reverseDirection,
    tooltipDimension,
    viewBox,
    viewBoxDimension
  }) {
    if (position && isNumber(position[key])) {
      return position[key];
    }
    const negative = coordinate[key] - tooltipDimension - (offsetTopLeft > 0 ? offsetTopLeft : 0);
    const positive = coordinate[key] + offsetTopLeft;
    if (allowEscapeViewBox[key]) {
      return reverseDirection[key] ? negative : positive;
    }
    const viewBoxKey = viewBox[key];
    if (viewBoxKey == null) {
      return 0;
    }
    if (reverseDirection[key]) {
      const tooltipBoundary2 = negative;
      const viewBoxBoundary2 = viewBoxKey;
      if (tooltipBoundary2 < viewBoxBoundary2) {
        return Math.max(positive, viewBoxKey);
      }
      return Math.max(negative, viewBoxKey);
    }
    if (viewBoxDimension == null) {
      return 0;
    }
    const tooltipBoundary = positive + tooltipDimension;
    const viewBoxBoundary = viewBoxKey + viewBoxDimension;
    if (tooltipBoundary > viewBoxBoundary) {
      return Math.max(negative, viewBoxKey);
    }
    return Math.max(positive, viewBoxKey);
  }
  function getTransformStyle({
    translateX,
    translateY,
    useTranslate3d
  }) {
    return {
      transform: useTranslate3d ? `translate3d(${translateX}px, ${translateY}px, 0)` : `translate(${translateX}px, ${translateY}px)`
    };
  }
  function getTooltipTranslate({
    allowEscapeViewBox,
    coordinate,
    offsetTopLeft,
    position,
    reverseDirection,
    tooltipBox,
    useTranslate3d,
    viewBox
  }) {
    let cssProperties, translateX, translateY;
    if (tooltipBox.height > 0 && tooltipBox.width > 0 && coordinate) {
      translateX = getTooltipTranslateXY({
        allowEscapeViewBox,
        coordinate,
        key: "x",
        offsetTopLeft,
        position,
        reverseDirection,
        tooltipDimension: tooltipBox.width,
        viewBox,
        viewBoxDimension: viewBox.width
      });
      translateY = getTooltipTranslateXY({
        allowEscapeViewBox,
        coordinate,
        key: "y",
        offsetTopLeft,
        position,
        reverseDirection,
        tooltipDimension: tooltipBox.height,
        viewBox,
        viewBoxDimension: viewBox.height
      });
      cssProperties = getTransformStyle({
        translateX,
        translateY,
        useTranslate3d
      });
    } else {
      cssProperties = TOOLTIP_HIDDEN;
    }
    return {
      cssProperties,
      cssClasses: getTooltipCSSClassName({
        translateX,
        translateY,
        coordinate
      })
    };
  }

  // .local/recharts-baseline/src/component/TooltipBoundingBox.tsx
  var TooltipBoundingBox = class extends import_react13.PureComponent {
    constructor() {
      super(...arguments);
      this.state = {
        dismissed: false,
        dismissedAtCoordinate: { x: 0, y: 0 }
      };
      this.handleKeyDown = (event) => {
        if (event.key === "Escape") {
          this.setState({
            dismissed: true,
            dismissedAtCoordinate: {
              x: this.props.coordinate?.x ?? 0,
              y: this.props.coordinate?.y ?? 0
            }
          });
        }
      };
    }
    componentDidMount() {
      document.addEventListener("keydown", this.handleKeyDown);
    }
    componentWillUnmount() {
      document.removeEventListener("keydown", this.handleKeyDown);
    }
    componentDidUpdate() {
      if (!this.state.dismissed) {
        return;
      }
      if (this.props.coordinate?.x !== this.state.dismissedAtCoordinate.x || this.props.coordinate?.y !== this.state.dismissedAtCoordinate.y) {
        this.state.dismissed = false;
      }
    }
    render() {
      const {
        active,
        allowEscapeViewBox,
        animationDuration,
        animationEasing,
        children,
        coordinate,
        hasPayload,
        isAnimationActive,
        offset,
        position,
        reverseDirection,
        useTranslate3d,
        viewBox,
        wrapperStyle,
        lastBoundingBox,
        innerRef,
        hasPortalFromProps
      } = this.props;
      const { cssClasses, cssProperties } = getTooltipTranslate({
        allowEscapeViewBox,
        coordinate,
        offsetTopLeft: offset,
        position,
        reverseDirection,
        tooltipBox: {
          height: lastBoundingBox.height,
          width: lastBoundingBox.width
        },
        useTranslate3d,
        viewBox
      });
      const positionStyles = hasPortalFromProps ? {} : {
        transition: isAnimationActive && active ? `transform ${animationDuration}ms ${animationEasing}` : void 0,
        ...cssProperties,
        pointerEvents: "none",
        visibility: !this.state.dismissed && active && hasPayload ? "visible" : "hidden",
        position: "absolute",
        top: 0,
        left: 0
      };
      const outerStyle = {
        ...positionStyles,
        visibility: !this.state.dismissed && active && hasPayload ? "visible" : "hidden",
        ...wrapperStyle
      };
      return (
        // This element allow listening to the `Escape` key. See https://github.com/recharts/recharts/pull/2925
        /* @__PURE__ */ React8.createElement(
          "div",
          {
            xmlns: "http://www.w3.org/1999/xhtml",
            tabIndex: -1,
            className: cssClasses,
            style: outerStyle,
            ref: innerRef
          },
          children
        )
      );
    }
  };

  // .local/recharts-baseline/src/util/Global.ts
  var parseIsSsrByDefault = () => !(typeof window !== "undefined" && window.document && Boolean(window.document.createElement) && window.setTimeout);
  var Global = {
    isSsr: parseIsSsrByDefault()
  };

  // .local/recharts-baseline/src/context/accessibilityContext.tsx
  var useAccessibilityLayer = () => useAppSelector((state) => state.rootProps.accessibilityLayer);

  // .local/recharts-baseline/src/component/Cursor.tsx
  var React14 = __toESM(require_react());
  var import_react16 = __toESM(require_react());

  // .local/recharts-baseline/src/shape/Curve.tsx
  var React9 = __toESM(require_react());

  // .local/recharts-baseline/src/util/isWellBehavedNumber.ts
  function isWellBehavedNumber(n) {
    return Number.isFinite(n);
  }
  function isPositiveNumber(n) {
    return typeof n === "number" && n > 0 && Number.isFinite(n);
  }

  // .local/recharts-baseline/src/shape/Curve.tsx
  var CURVE_FACTORIES = {
    curveBasisClosed: basisClosed,
    curveBasisOpen: basisOpen,
    curveBasis: basis,
    curveBumpX: bumpX,
    curveBumpY: bumpY,
    curveLinearClosed: linearClosed,
    curveLinear,
    curveMonotoneX: monotoneX,
    curveMonotoneY: monotoneY,
    curveNatural: natural,
    curveStep: step,
    curveStepAfter: stepAfter,
    curveStepBefore: stepBefore
  };
  var defined = (p) => isWellBehavedNumber(p.x) && isWellBehavedNumber(p.y);
  var getX = (p) => p.x;
  var getY = (p) => p.y;
  var getCurveFactory = (type, layout) => {
    if (typeof type === "function") {
      return type;
    }
    const name = `curve${upperFirst(type)}`;
    if ((name === "curveMonotone" || name === "curveBump") && layout) {
      return CURVE_FACTORIES[`${name}${layout === "vertical" ? "Y" : "X"}`];
    }
    return CURVE_FACTORIES[name] || curveLinear;
  };
  var getPath = ({
    type = "linear",
    points = [],
    baseLine,
    layout,
    connectNulls = false
  }) => {
    const curveFactory = getCurveFactory(type, layout);
    const formatPoints = connectNulls ? points.filter(defined) : points;
    let lineFunction;
    if (Array.isArray(baseLine)) {
      const formatBaseLine = connectNulls ? baseLine.filter((base) => defined(base)) : baseLine;
      const areaPoints = formatPoints.map((entry, index) => ({ ...entry, base: formatBaseLine[index] }));
      if (layout === "vertical") {
        lineFunction = area().y(getY).x1(getX).x0((d) => d.base.x);
      } else {
        lineFunction = area().x(getX).y1(getY).y0((d) => d.base.y);
      }
      lineFunction.defined(defined).curve(curveFactory);
      return lineFunction(areaPoints);
    }
    if (layout === "vertical" && isNumber(baseLine)) {
      lineFunction = area().y(getY).x1(getX).x0(baseLine);
    } else if (isNumber(baseLine)) {
      lineFunction = area().x(getX).y1(getY).y0(baseLine);
    } else {
      lineFunction = line().x(getX).y(getY);
    }
    lineFunction.defined(defined).curve(curveFactory);
    return lineFunction(formatPoints);
  };
  var Curve = (props) => {
    const { className, points, path: path2, pathRef } = props;
    if ((!points || !points.length) && !path2) {
      return null;
    }
    const realPath = points && points.length ? getPath(props) : path2;
    return /* @__PURE__ */ React9.createElement(
      "path",
      {
        ...filterProps(props, false),
        ...adaptEventHandlers(props),
        className: clsx("recharts-curve", className),
        d: realPath === null ? void 0 : realPath,
        ref: pathRef
      }
    );
  };

  // .local/recharts-baseline/src/shape/Cross.tsx
  var React10 = __toESM(require_react());
  var getPath2 = (x2, y2, width, height, top, left) => {
    return `M${x2},${top}v${height}M${left},${y2}h${width}`;
  };
  var Cross = ({
    x: x2 = 0,
    y: y2 = 0,
    top = 0,
    left = 0,
    width = 0,
    height = 0,
    className,
    ...rest
  }) => {
    const props = { x: x2, y: y2, top, left, width, height, ...rest };
    if (!isNumber(x2) || !isNumber(y2) || !isNumber(width) || !isNumber(height) || !isNumber(top) || !isNumber(left)) {
      return null;
    }
    return /* @__PURE__ */ React10.createElement(
      "path",
      {
        ...filterProps(props, true),
        className: clsx("recharts-cross", className),
        d: getPath2(x2, y2, width, height, top, left)
      }
    );
  };

  // .local/recharts-baseline/src/util/cursor/getCursorRectangle.ts
  function getCursorRectangle(layout, activeCoordinate, offset, tooltipAxisBandSize) {
    const halfSize = tooltipAxisBandSize / 2;
    return {
      stroke: "none",
      fill: "#ccc",
      x: layout === "horizontal" ? activeCoordinate.x - halfSize : offset.left + 0.5,
      y: layout === "horizontal" ? offset.top + 0.5 : activeCoordinate.y - halfSize,
      width: layout === "horizontal" ? tooltipAxisBandSize : offset.width - 1,
      height: layout === "horizontal" ? offset.height - 1 : tooltipAxisBandSize
    };
  }

  // .local/recharts-baseline/src/shape/Rectangle.tsx
  var React12 = __toESM(require_react());
  var import_react15 = __toESM(require_react());

  // .local/recharts-baseline/src/util/resolveDefaultProps.tsx
  function resolveDefaultProps(realProps, defaultProps6) {
    const resolvedProps = { ...realProps };
    const dp = defaultProps6;
    const keys = Object.keys(defaultProps6);
    const withDefaults = keys.reduce((acc, key) => {
      if (acc[key] === void 0 && dp[key] !== void 0) {
        acc[key] = dp[key];
      }
      return acc;
    }, resolvedProps);
    return withDefaults;
  }

  // .local/recharts-baseline/src/animation/Animate.tsx
  var React11 = __toESM(require_react());
  var import_react14 = __toESM(require_react());

  // configs/task-deps/node_modules/es-toolkit/dist/function/noop.mjs
  function noop4() {
  }

  // configs/task-deps/node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
  function isPlainObject4(value2) {
    if (!value2 || typeof value2 !== "object") return false;
    const proto2 = Object.getPrototypeOf(value2);
    if (!(proto2 === null || proto2 === Object.prototype || Object.getPrototypeOf(proto2) === null)) return false;
    return Object.prototype.toString.call(value2) === "[object Object]";
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/baseIsEqualWith.mjs
  function baseIsEqualWith(a2, b, areValuesEqual) {
    return isEqualWithImpl(a2, b, void 0, void 0, void 0, void 0, areValuesEqual);
  }
  function isEqualWithImpl(a2, b, property2, aParent, bParent, stack2, areValuesEqual) {
    const result = areValuesEqual(a2, b, property2, aParent, bParent, stack2);
    if (result !== void 0) return result;
    if (typeof a2 === typeof b) switch (typeof a2) {
      case "bigint":
      case "string":
      case "boolean":
      case "symbol":
      case "undefined":
        return a2 === b;
      case "number":
        return a2 === b || Object.is(a2, b);
      case "function":
        return a2 === b;
      case "object":
        return areObjectsEqual(a2, b, stack2, areValuesEqual);
    }
    return areObjectsEqual(a2, b, stack2, areValuesEqual);
  }
  function areObjectsEqual(a2, b, stack2, areValuesEqual) {
    var _stack;
    if (Object.is(a2, b)) return true;
    let aTag = getTag(a2);
    let bTag = getTag(b);
    if (aTag === "[object Arguments]") aTag = objectTag;
    if (bTag === "[object Arguments]") bTag = objectTag;
    if (aTag !== bTag) return false;
    switch (aTag) {
      case stringTag:
        return a2.toString() === b.toString();
      case numberTag: {
        const x2 = a2.valueOf();
        const y2 = b.valueOf();
        return eq(x2, y2);
      }
      case booleanTag:
      case dateTag:
      case symbolTag:
        return Object.is(a2.valueOf(), b.valueOf());
      case regexpTag:
        return a2.source === b.source && a2.flags === b.flags;
      case functionTag:
        return a2 === b;
    }
    stack2 = (_stack = stack2) !== null && _stack !== void 0 ? _stack : /* @__PURE__ */ new Map();
    const aStack = stack2.get(a2);
    const bStack = stack2.get(b);
    if (aStack != null && bStack != null) return aStack === b;
    stack2.set(a2, b);
    stack2.set(b, a2);
    try {
      switch (aTag) {
        case mapTag:
          if (a2.size !== b.size) return false;
          for (const [key, value2] of a2.entries()) if (!b.has(key) || !isEqualWithImpl(value2, b.get(key), key, a2, b, stack2, areValuesEqual)) return false;
          return true;
        case setTag: {
          if (a2.size !== b.size) return false;
          const aValues = Array.from(a2.values());
          const bValues = Array.from(b.values());
          for (let i = 0; i < aValues.length; i++) {
            const aValue = aValues[i];
            const index = bValues.findIndex((bValue) => {
              return isEqualWithImpl(aValue, bValue, void 0, a2, b, stack2, areValuesEqual);
            });
            if (index === -1) return false;
            bValues.splice(index, 1);
          }
          return true;
        }
        case arrayTag:
        case uint8ArrayTag:
        case uint8ClampedArrayTag:
        case uint16ArrayTag:
        case uint32ArrayTag:
        case bigUint64ArrayTag:
        case int8ArrayTag:
        case int16ArrayTag:
        case int32ArrayTag:
        case bigInt64ArrayTag:
        case float32ArrayTag:
        case float64ArrayTag:
          if (isBuffer(a2) !== isBuffer(b)) return false;
          if (a2.length !== b.length) return false;
          for (let i = 0; i < a2.length; i++) if (!isEqualWithImpl(a2[i], b[i], i, a2, b, stack2, areValuesEqual)) return false;
          return true;
        case arrayBufferTag:
          if (a2.byteLength !== b.byteLength) return false;
          return areObjectsEqual(new Uint8Array(a2), new Uint8Array(b), stack2, areValuesEqual);
        case dataViewTag:
          if (a2.byteLength !== b.byteLength || a2.byteOffset !== b.byteOffset) return false;
          return areObjectsEqual(new Uint8Array(a2), new Uint8Array(b), stack2, areValuesEqual);
        case errorTag:
          return a2.name === b.name && a2.message === b.message;
        case objectTag: {
          if (!(areObjectsEqual(a2.constructor, b.constructor, stack2, areValuesEqual) || isPlainObject4(a2) && isPlainObject4(b))) return false;
          const aKeys = [...Object.keys(a2), ...getSymbols(a2)];
          const bKeys = [...Object.keys(b), ...getSymbols(b)];
          if (aKeys.length !== bKeys.length) return false;
          for (let i = 0; i < aKeys.length; i++) {
            const propKey = aKeys[i];
            const aProp = a2[propKey];
            if (!hasOwn(b, propKey)) return false;
            const bProp = b[propKey];
            if (!isEqualWithImpl(aProp, bProp, propKey, a2, b, stack2, areValuesEqual)) return false;
          }
          return true;
        }
        default:
          return false;
      }
    } finally {
      stack2.delete(a2);
      stack2.delete(b);
    }
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isEqual.mjs
  function isEqual(a2, b) {
    return baseIsEqualWith(a2, b, noop4);
  }

  // .local/recharts-baseline/src/animation/AnimationManager.ts
  function createAnimateManager(timeoutController) {
    let currStyle = {};
    let handleChange = () => null;
    let shouldStop = false;
    let cancelTimeout = null;
    const setStyle = (_style) => {
      if (shouldStop) {
        return;
      }
      if (Array.isArray(_style)) {
        if (!_style.length) {
          return;
        }
        const styles = _style;
        const [curr, ...restStyles] = styles;
        if (typeof curr === "number") {
          cancelTimeout = timeoutController.setTimeout(setStyle.bind(null, restStyles), curr);
          return;
        }
        setStyle(curr);
        cancelTimeout = timeoutController.setTimeout(setStyle.bind(null, restStyles));
        return;
      }
      if (typeof _style === "object") {
        currStyle = _style;
        handleChange(currStyle);
      }
      if (typeof _style === "function") {
        _style();
      }
    };
    return {
      stop: () => {
        shouldStop = true;
      },
      start: (style) => {
        shouldStop = false;
        if (cancelTimeout) {
          cancelTimeout();
          cancelTimeout = null;
        }
        setStyle(style);
      },
      subscribe: (_handleChange) => {
        handleChange = _handleChange;
        return () => {
          handleChange = () => null;
        };
      },
      getTimeoutController: () => timeoutController
    };
  }

  // .local/recharts-baseline/src/animation/easing.ts
  var ACCURACY = 1e-4;
  var cubicBezierFactor = (c1, c2) => [0, 3 * c1, 3 * c2 - 6 * c1, 3 * c1 - 3 * c2 + 1];
  var evaluatePolynomial = (params, t) => params.map((param, i) => param * t ** i).reduce((pre, curr) => pre + curr);
  var cubicBezier = (c1, c2) => (t) => {
    const params = cubicBezierFactor(c1, c2);
    return evaluatePolynomial(params, t);
  };
  var derivativeCubicBezier = (c1, c2) => (t) => {
    const params = cubicBezierFactor(c1, c2);
    const newParams = [...params.map((param, i) => param * i).slice(1), 0];
    return evaluatePolynomial(newParams, t);
  };
  var configBezier = (...args) => {
    let x1, x2, y1, y2;
    if (args.length === 1) {
      switch (args[0]) {
        case "linear":
          [x1, y1, x2, y2] = [0, 0, 1, 1];
          break;
        case "ease":
          [x1, y1, x2, y2] = [0.25, 0.1, 0.25, 1];
          break;
        case "ease-in":
          [x1, y1, x2, y2] = [0.42, 0, 1, 1];
          break;
        case "ease-out":
          [x1, y1, x2, y2] = [0.42, 0, 0.58, 1];
          break;
        case "ease-in-out":
          [x1, y1, x2, y2] = [0, 0, 0.58, 1];
          break;
        default: {
          const easing = args[0].split("(");
          if (easing[0] === "cubic-bezier" && easing[1].split(")")[0].split(",").length === 4) {
            [x1, y1, x2, y2] = easing[1].split(")")[0].split(",").map((x3) => parseFloat(x3));
          }
        }
      }
    } else if (args.length === 4) {
      [x1, y1, x2, y2] = args;
    }
    const curveX = cubicBezier(x1, x2);
    const curveY = cubicBezier(y1, y2);
    const derCurveX = derivativeCubicBezier(x1, x2);
    const rangeValue = (value2) => {
      if (value2 > 1) {
        return 1;
      }
      if (value2 < 0) {
        return 0;
      }
      return value2;
    };
    const bezier = (_t) => {
      const t = _t > 1 ? 1 : _t;
      let x3 = t;
      for (let i = 0; i < 8; ++i) {
        const evalT = curveX(x3) - t;
        const derVal = derCurveX(x3);
        if (Math.abs(evalT - t) < ACCURACY || derVal < ACCURACY) {
          return curveY(x3);
        }
        x3 = rangeValue(x3 - evalT / derVal);
      }
      return curveY(x3);
    };
    bezier.isStepper = false;
    return bezier;
  };
  var configSpring = (config = {}) => {
    const { stiff = 100, damping = 8, dt = 17 } = config;
    const stepper = (currX, destX, currV) => {
      const FSpring = -(currX - destX) * stiff;
      const FDamping = currV * damping;
      const newV = currV + (FSpring - FDamping) * dt / 1e3;
      const newX = currV * dt / 1e3 + currX;
      if (Math.abs(newX - destX) < ACCURACY && Math.abs(newV) < ACCURACY) {
        return [destX, 0];
      }
      return [newX, newV];
    };
    stepper.isStepper = true;
    stepper.dt = dt;
    return stepper;
  };
  var configEasing = (easing) => {
    if (typeof easing === "string") {
      switch (easing) {
        case "ease":
        case "ease-in-out":
        case "ease-out":
        case "ease-in":
        case "linear":
          return configBezier(easing);
        case "spring":
          return configSpring();
        default:
          if (easing.split("(")[0] === "cubic-bezier") {
            return configBezier(easing);
          }
      }
    }
    if (typeof easing === "function") {
      return easing;
    }
    return null;
  };

  // .local/recharts-baseline/src/animation/util.ts
  var getDashCase = (name) => name.replace(/([A-Z])/g, (v) => `-${v.toLowerCase()}`);
  var getTransitionVal = (props, duration, easing) => props.map((prop) => `${getDashCase(prop)} ${duration}ms ${easing}`).join(",");
  var getIntersectionKeys = (preObj, nextObj) => [Object.keys(preObj), Object.keys(nextObj)].reduce((a2, b) => a2.filter((c2) => b.includes(c2)));
  var mapObject = (fn, obj) => Object.keys(obj).reduce(
    (res, key) => ({
      ...res,
      [key]: fn(key, obj[key])
    }),
    {}
  );

  // .local/recharts-baseline/src/animation/configUpdate.ts
  var alpha = (begin, end, k2) => begin + (end - begin) * k2;
  var needContinue = ({ from, to }) => from !== to;
  var calStepperVals = (easing, preVals, steps) => {
    const nextStepVals = mapObject((key, val) => {
      if (needContinue(val)) {
        const [newX, newV] = easing(val.from, val.to, val.velocity);
        return {
          ...val,
          from: newX,
          velocity: newV
        };
      }
      return val;
    }, preVals);
    if (steps < 1) {
      return mapObject((key, val) => {
        if (needContinue(val)) {
          return {
            ...val,
            velocity: alpha(val.velocity, nextStepVals[key].velocity, steps),
            from: alpha(val.from, nextStepVals[key].from, steps)
          };
        }
        return val;
      }, preVals);
    }
    return calStepperVals(easing, nextStepVals, steps - 1);
  };
  function createStepperUpdate(from, to, easing, interKeys, render, timeoutController) {
    let preTime;
    let stepperStyle = interKeys.reduce(
      (res, key) => ({
        ...res,
        [key]: {
          from: from[key],
          velocity: 0,
          to: to[key]
        }
      }),
      {}
    );
    const getCurrStyle = () => mapObject((key, val) => val.from, stepperStyle);
    const shouldStopAnimation = () => !Object.values(stepperStyle).filter(needContinue).length;
    let stopAnimation = null;
    const stepperUpdate = (now) => {
      if (!preTime) {
        preTime = now;
      }
      const deltaTime = now - preTime;
      const steps = deltaTime / easing.dt;
      stepperStyle = calStepperVals(easing, stepperStyle, steps);
      render({
        ...from,
        ...to,
        ...getCurrStyle()
      });
      preTime = now;
      if (!shouldStopAnimation()) {
        stopAnimation = timeoutController.setTimeout(stepperUpdate);
      }
    };
    return () => {
      stopAnimation = timeoutController.setTimeout(stepperUpdate);
      return () => {
        stopAnimation();
      };
    };
  }
  function createTimingUpdate(from, to, easing, duration, interKeys, render, timeoutController) {
    let stopAnimation = null;
    const timingStyle = interKeys.reduce(
      (res, key) => ({
        ...res,
        [key]: [from[key], to[key]]
      }),
      {}
    );
    let beginTime;
    const timingUpdate = (now) => {
      if (!beginTime) {
        beginTime = now;
      }
      const t = (now - beginTime) / duration;
      const currStyle = mapObject((key, val) => alpha(...val, easing(t)), timingStyle);
      render({
        ...from,
        ...to,
        ...currStyle
      });
      if (t < 1) {
        stopAnimation = timeoutController.setTimeout(timingUpdate);
      } else {
        const finalStyle = mapObject((key, val) => alpha(...val, easing(1)), timingStyle);
        render({
          ...from,
          ...to,
          ...finalStyle
        });
      }
    };
    return () => {
      stopAnimation = timeoutController.setTimeout(timingUpdate);
      return () => {
        stopAnimation();
      };
    };
  }
  var configUpdate_default = (from, to, easing, duration, render, timeoutController) => {
    const interKeys = getIntersectionKeys(from, to);
    return easing.isStepper === true ? createStepperUpdate(from, to, easing, interKeys, render, timeoutController) : createTimingUpdate(from, to, easing, duration, interKeys, render, timeoutController);
  };

  // .local/recharts-baseline/src/animation/timeoutController.ts
  var RequestAnimationFrameTimeoutController = class {
    setTimeout(callback, delay = 0) {
      const startTime = performance.now();
      let requestId = null;
      const executeCallback = (now) => {
        if (now - startTime >= delay) {
          callback(now);
        } else if (typeof requestAnimationFrame === "function") {
          requestId = requestAnimationFrame(executeCallback);
        }
      };
      requestId = requestAnimationFrame(executeCallback);
      return () => {
        cancelAnimationFrame(requestId);
      };
    }
  };

  // .local/recharts-baseline/src/animation/Animate.tsx
  function createDefaultAnimationManager() {
    return createAnimateManager(new RequestAnimationFrameTimeoutController());
  }
  var AnimateImpl = class extends import_react14.PureComponent {
    constructor(props, context) {
      super(props, context);
      this.mounted = false;
      this.manager = null;
      this.stopJSAnimation = null;
      this.unSubscribe = null;
      const { isActive, attributeName, from, to, children, duration, animationManager } = this.props;
      this.manager = animationManager;
      this.handleStyleChange = this.handleStyleChange.bind(this);
      this.changeStyle = this.changeStyle.bind(this);
      if (!isActive || duration <= 0) {
        this.state = { style: {} };
        if (typeof children === "function") {
          this.state = { style: to };
        }
        return;
      }
      if (from) {
        if (typeof children === "function") {
          this.state = {
            style: from
          };
          return;
        }
        this.state = {
          style: attributeName ? { [attributeName]: from } : from
        };
      } else {
        this.state = { style: {} };
      }
    }
    static {
      this.displayName = "Animate";
    }
    static {
      this.defaultProps = {
        begin: 0,
        duration: 1e3,
        attributeName: "",
        easing: "ease",
        isActive: true,
        canBegin: true,
        onAnimationEnd: () => {
        },
        onAnimationStart: () => {
        }
      };
    }
    componentDidMount() {
      const { isActive, canBegin } = this.props;
      this.mounted = true;
      if (!isActive || !canBegin) {
        return;
      }
      this.runAnimation(this.props);
    }
    componentDidUpdate(prevProps) {
      const { isActive, canBegin, attributeName, shouldReAnimate, to, from: currentFrom } = this.props;
      const { style } = this.state;
      if (!canBegin) {
        return;
      }
      if (!isActive) {
        const newState = {
          style: attributeName ? { [attributeName]: to } : to
        };
        if (this.state && style) {
          if (attributeName && style[attributeName] !== to || !attributeName && style !== to) {
            this.setState(newState);
          }
        }
        return;
      }
      if (isEqual(prevProps.to, to) && prevProps.canBegin && prevProps.isActive) {
        return;
      }
      const isTriggered = !prevProps.canBegin || !prevProps.isActive;
      this.manager.stop();
      if (this.stopJSAnimation) {
        this.stopJSAnimation();
      }
      const from = isTriggered || shouldReAnimate ? currentFrom : prevProps.to;
      if (this.state && style) {
        const newState = {
          style: attributeName ? { [attributeName]: from } : from
        };
        if (attributeName && style[attributeName] !== from || !attributeName && style !== from) {
          this.setState(newState);
        }
      }
      this.runAnimation({
        ...this.props,
        from,
        begin: 0
      });
    }
    componentWillUnmount() {
      this.mounted = false;
      const { onAnimationEnd } = this.props;
      if (this.unSubscribe) {
        this.unSubscribe();
      }
      this.manager.stop();
      if (this.stopJSAnimation) {
        this.stopJSAnimation();
      }
      if (onAnimationEnd) {
        onAnimationEnd();
      }
    }
    handleStyleChange(style) {
      this.changeStyle(style);
    }
    changeStyle(style) {
      if (this.mounted) {
        this.setState({
          style
        });
      }
    }
    runJSAnimation(props) {
      const { from, to, duration, easing, begin, onAnimationEnd, onAnimationStart } = props;
      const startAnimation = configUpdate_default(
        from,
        to,
        configEasing(easing),
        duration,
        this.changeStyle,
        this.manager.getTimeoutController()
      );
      const finalStartAnimation = () => {
        this.stopJSAnimation = startAnimation();
      };
      this.manager.start([onAnimationStart, begin, finalStartAnimation, duration, onAnimationEnd]);
    }
    runAnimation(props) {
      const { begin, duration, attributeName, to: propsTo, easing, onAnimationStart, onAnimationEnd, children } = props;
      this.unSubscribe = this.manager.subscribe(this.handleStyleChange);
      if (typeof easing === "function" || typeof children === "function" || easing === "spring") {
        this.runJSAnimation(props);
        return;
      }
      const to = attributeName ? { [attributeName]: propsTo } : propsTo;
      const transition = getTransitionVal(Object.keys(to), duration, easing);
      this.manager.start([onAnimationStart, begin, { ...to, transition }, duration, onAnimationEnd]);
    }
    render() {
      const {
        children,
        begin,
        duration,
        attributeName,
        easing,
        isActive,
        from,
        to,
        canBegin,
        onAnimationEnd,
        shouldReAnimate,
        onAnimationReStart,
        animationManager,
        ...others
      } = this.props;
      const count = import_react14.Children.count(children);
      const stateStyle = this.state.style;
      if (typeof children === "function") {
        return children(stateStyle);
      }
      if (!isActive || count === 0 || duration <= 0) {
        return children;
      }
      const cloneContainer = (container) => {
        const { style = {}, className } = container.props;
        const res = (0, import_react14.cloneElement)(container, {
          ...others,
          style: {
            ...style,
            ...stateStyle
          },
          className
        });
        return res;
      };
      if (count === 1) {
        return cloneContainer(import_react14.Children.only(children));
      }
      return /* @__PURE__ */ React11.createElement("div", null, import_react14.Children.map(children, (child) => cloneContainer(child)));
    }
  };
  var AnimationManagerContext = (0, import_react14.createContext)(null);
  function Animate(props) {
    const contextAnimationManager = (0, import_react14.useContext)(AnimationManagerContext);
    return /* @__PURE__ */ React11.createElement(
      AnimateImpl,
      {
        ...props,
        animationManager: props.animationManager ?? contextAnimationManager ?? createDefaultAnimationManager()
      }
    );
  }

  // .local/recharts-baseline/src/shape/Rectangle.tsx
  var getRectanglePath = (x2, y2, width, height, radius) => {
    const maxRadius = Math.min(Math.abs(width) / 2, Math.abs(height) / 2);
    const ySign = height >= 0 ? 1 : -1;
    const xSign = width >= 0 ? 1 : -1;
    const clockWise = height >= 0 && width >= 0 || height < 0 && width < 0 ? 1 : 0;
    let path2;
    if (maxRadius > 0 && radius instanceof Array) {
      const newRadius = [0, 0, 0, 0];
      for (let i = 0, len = 4; i < len; i++) {
        newRadius[i] = radius[i] > maxRadius ? maxRadius : radius[i];
      }
      path2 = `M${x2},${y2 + ySign * newRadius[0]}`;
      if (newRadius[0] > 0) {
        path2 += `A ${newRadius[0]},${newRadius[0]},0,0,${clockWise},${x2 + xSign * newRadius[0]},${y2}`;
      }
      path2 += `L ${x2 + width - xSign * newRadius[1]},${y2}`;
      if (newRadius[1] > 0) {
        path2 += `A ${newRadius[1]},${newRadius[1]},0,0,${clockWise},
        ${x2 + width},${y2 + ySign * newRadius[1]}`;
      }
      path2 += `L ${x2 + width},${y2 + height - ySign * newRadius[2]}`;
      if (newRadius[2] > 0) {
        path2 += `A ${newRadius[2]},${newRadius[2]},0,0,${clockWise},
        ${x2 + width - xSign * newRadius[2]},${y2 + height}`;
      }
      path2 += `L ${x2 + xSign * newRadius[3]},${y2 + height}`;
      if (newRadius[3] > 0) {
        path2 += `A ${newRadius[3]},${newRadius[3]},0,0,${clockWise},
        ${x2},${y2 + height - ySign * newRadius[3]}`;
      }
      path2 += "Z";
    } else if (maxRadius > 0 && radius === +radius && radius > 0) {
      const newRadius = Math.min(maxRadius, radius);
      path2 = `M ${x2},${y2 + ySign * newRadius}
            A ${newRadius},${newRadius},0,0,${clockWise},${x2 + xSign * newRadius},${y2}
            L ${x2 + width - xSign * newRadius},${y2}
            A ${newRadius},${newRadius},0,0,${clockWise},${x2 + width},${y2 + ySign * newRadius}
            L ${x2 + width},${y2 + height - ySign * newRadius}
            A ${newRadius},${newRadius},0,0,${clockWise},${x2 + width - xSign * newRadius},${y2 + height}
            L ${x2 + xSign * newRadius},${y2 + height}
            A ${newRadius},${newRadius},0,0,${clockWise},${x2},${y2 + height - ySign * newRadius} Z`;
    } else {
      path2 = `M ${x2},${y2} h ${width} v ${height} h ${-width} Z`;
    }
    return path2;
  };
  var defaultProps = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    // The radius of border
    // The radius of four corners when radius is a number
    // The radius of left-top, right-top, right-bottom, left-bottom when radius is an array
    radius: 0,
    isAnimationActive: false,
    isUpdateAnimationActive: false,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease"
  };
  var Rectangle = (rectangleProps) => {
    const props = resolveDefaultProps(rectangleProps, defaultProps);
    const pathRef = (0, import_react15.useRef)(null);
    const [totalLength, setTotalLength] = (0, import_react15.useState)(-1);
    (0, import_react15.useEffect)(() => {
      if (pathRef.current && pathRef.current.getTotalLength) {
        try {
          const pathTotalLength = pathRef.current.getTotalLength();
          if (pathTotalLength) {
            setTotalLength(pathTotalLength);
          }
        } catch {
        }
      }
    }, []);
    const { x: x2, y: y2, width, height, radius, className } = props;
    const { animationEasing, animationDuration, animationBegin, isAnimationActive, isUpdateAnimationActive } = props;
    if (x2 !== +x2 || y2 !== +y2 || width !== +width || height !== +height || width === 0 || height === 0) {
      return null;
    }
    const layerClass = clsx("recharts-rectangle", className);
    if (!isUpdateAnimationActive) {
      return /* @__PURE__ */ React12.createElement("path", { ...filterProps(props, true), className: layerClass, d: getRectanglePath(x2, y2, width, height, radius) });
    }
    return /* @__PURE__ */ React12.createElement(
      Animate,
      {
        canBegin: totalLength > 0,
        from: { width, height, x: x2, y: y2 },
        to: { width, height, x: x2, y: y2 },
        duration: animationDuration,
        animationEasing,
        isActive: isUpdateAnimationActive
      },
      ({ width: currWidth, height: currHeight, x: currX, y: currY }) => /* @__PURE__ */ React12.createElement(
        Animate,
        {
          canBegin: totalLength > 0,
          from: `0px ${totalLength === -1 ? 1 : totalLength}px`,
          to: `${totalLength}px 0px`,
          attributeName: "strokeDasharray",
          begin: animationBegin,
          duration: animationDuration,
          isActive: isAnimationActive,
          easing: animationEasing
        },
        /* @__PURE__ */ React12.createElement(
          "path",
          {
            ...filterProps(props, true),
            className: layerClass,
            d: getRectanglePath(currX, currY, currWidth, currHeight, radius),
            ref: pathRef
          }
        )
      )
    );
  };

  // .local/recharts-baseline/src/util/cursor/getRadialCursorPoints.ts
  function getRadialCursorPoints(activeCoordinate) {
    const { cx, cy, radius, startAngle, endAngle } = activeCoordinate;
    const startPoint = polarToCartesian(cx, cy, radius, startAngle);
    const endPoint = polarToCartesian(cx, cy, radius, endAngle);
    return {
      points: [startPoint, endPoint],
      cx,
      cy,
      radius,
      startAngle,
      endAngle
    };
  }

  // .local/recharts-baseline/src/shape/Sector.tsx
  var React13 = __toESM(require_react());
  var getDeltaAngle = (startAngle, endAngle) => {
    const sign2 = mathSign(endAngle - startAngle);
    const deltaAngle = Math.min(Math.abs(endAngle - startAngle), 359.999);
    return sign2 * deltaAngle;
  };
  var getTangentCircle = ({
    cx,
    cy,
    radius,
    angle,
    sign: sign2,
    isExternal,
    cornerRadius,
    cornerIsExternal
  }) => {
    const centerRadius = cornerRadius * (isExternal ? 1 : -1) + radius;
    const theta = Math.asin(cornerRadius / centerRadius) / RADIAN2;
    const centerAngle = cornerIsExternal ? angle : angle + sign2 * theta;
    const center = polarToCartesian(cx, cy, centerRadius, centerAngle);
    const circleTangency = polarToCartesian(cx, cy, radius, centerAngle);
    const lineTangencyAngle = cornerIsExternal ? angle - sign2 * theta : angle;
    const lineTangency = polarToCartesian(cx, cy, centerRadius * Math.cos(theta * RADIAN2), lineTangencyAngle);
    return { center, circleTangency, lineTangency, theta };
  };
  var getSectorPath = ({ cx, cy, innerRadius, outerRadius, startAngle, endAngle }) => {
    const angle = getDeltaAngle(startAngle, endAngle);
    const tempEndAngle = startAngle + angle;
    const outerStartPoint = polarToCartesian(cx, cy, outerRadius, startAngle);
    const outerEndPoint = polarToCartesian(cx, cy, outerRadius, tempEndAngle);
    let path2 = `M ${outerStartPoint.x},${outerStartPoint.y}
    A ${outerRadius},${outerRadius},0,
    ${+(Math.abs(angle) > 180)},${+(startAngle > tempEndAngle)},
    ${outerEndPoint.x},${outerEndPoint.y}
  `;
    if (innerRadius > 0) {
      const innerStartPoint = polarToCartesian(cx, cy, innerRadius, startAngle);
      const innerEndPoint = polarToCartesian(cx, cy, innerRadius, tempEndAngle);
      path2 += `L ${innerEndPoint.x},${innerEndPoint.y}
            A ${innerRadius},${innerRadius},0,
            ${+(Math.abs(angle) > 180)},${+(startAngle <= tempEndAngle)},
            ${innerStartPoint.x},${innerStartPoint.y} Z`;
    } else {
      path2 += `L ${cx},${cy} Z`;
    }
    return path2;
  };
  var getSectorWithCorner = ({
    cx,
    cy,
    innerRadius,
    outerRadius,
    cornerRadius,
    forceCornerRadius,
    cornerIsExternal,
    startAngle,
    endAngle
  }) => {
    const sign2 = mathSign(endAngle - startAngle);
    const {
      circleTangency: soct,
      lineTangency: solt,
      theta: sot
    } = getTangentCircle({
      cx,
      cy,
      radius: outerRadius,
      angle: startAngle,
      sign: sign2,
      cornerRadius,
      cornerIsExternal
    });
    const {
      circleTangency: eoct,
      lineTangency: eolt,
      theta: eot
    } = getTangentCircle({
      cx,
      cy,
      radius: outerRadius,
      angle: endAngle,
      sign: -sign2,
      cornerRadius,
      cornerIsExternal
    });
    const outerArcAngle = cornerIsExternal ? Math.abs(startAngle - endAngle) : Math.abs(startAngle - endAngle) - sot - eot;
    if (outerArcAngle < 0) {
      if (forceCornerRadius) {
        return `M ${solt.x},${solt.y}
        a${cornerRadius},${cornerRadius},0,0,1,${cornerRadius * 2},0
        a${cornerRadius},${cornerRadius},0,0,1,${-cornerRadius * 2},0
      `;
      }
      return getSectorPath({
        cx,
        cy,
        innerRadius,
        outerRadius,
        startAngle,
        endAngle
      });
    }
    let path2 = `M ${solt.x},${solt.y}
    A${cornerRadius},${cornerRadius},0,0,${+(sign2 < 0)},${soct.x},${soct.y}
    A${outerRadius},${outerRadius},0,${+(outerArcAngle > 180)},${+(sign2 < 0)},${eoct.x},${eoct.y}
    A${cornerRadius},${cornerRadius},0,0,${+(sign2 < 0)},${eolt.x},${eolt.y}
  `;
    if (innerRadius > 0) {
      const {
        circleTangency: sict,
        lineTangency: silt,
        theta: sit
      } = getTangentCircle({
        cx,
        cy,
        radius: innerRadius,
        angle: startAngle,
        sign: sign2,
        isExternal: true,
        cornerRadius,
        cornerIsExternal
      });
      const {
        circleTangency: eict,
        lineTangency: eilt,
        theta: eit
      } = getTangentCircle({
        cx,
        cy,
        radius: innerRadius,
        angle: endAngle,
        sign: -sign2,
        isExternal: true,
        cornerRadius,
        cornerIsExternal
      });
      const innerArcAngle = cornerIsExternal ? Math.abs(startAngle - endAngle) : Math.abs(startAngle - endAngle) - sit - eit;
      if (innerArcAngle < 0 && cornerRadius === 0) {
        return `${path2}L${cx},${cy}Z`;
      }
      path2 += `L${eilt.x},${eilt.y}
      A${cornerRadius},${cornerRadius},0,0,${+(sign2 < 0)},${eict.x},${eict.y}
      A${innerRadius},${innerRadius},0,${+(innerArcAngle > 180)},${+(sign2 > 0)},${sict.x},${sict.y}
      A${cornerRadius},${cornerRadius},0,0,${+(sign2 < 0)},${silt.x},${silt.y}Z`;
    } else {
      path2 += `L${cx},${cy}Z`;
    }
    return path2;
  };
  var defaultProps2 = {
    cx: 0,
    cy: 0,
    innerRadius: 0,
    outerRadius: 0,
    startAngle: 0,
    endAngle: 0,
    cornerRadius: 0,
    forceCornerRadius: false,
    cornerIsExternal: false
  };
  var Sector = (sectorProps) => {
    const props = resolveDefaultProps(sectorProps, defaultProps2);
    const {
      cx,
      cy,
      innerRadius,
      outerRadius,
      cornerRadius,
      forceCornerRadius,
      cornerIsExternal,
      startAngle,
      endAngle,
      className
    } = props;
    if (outerRadius < innerRadius || startAngle === endAngle) {
      return null;
    }
    const layerClass = clsx("recharts-sector", className);
    const deltaRadius = outerRadius - innerRadius;
    const cr = getPercentValue(cornerRadius, deltaRadius, 0, true);
    let path2;
    if (cr > 0 && Math.abs(startAngle - endAngle) < 360) {
      path2 = getSectorWithCorner({
        cx,
        cy,
        innerRadius,
        outerRadius,
        cornerRadius: Math.min(cr, deltaRadius / 2),
        forceCornerRadius,
        cornerIsExternal,
        startAngle,
        endAngle
      });
    } else {
      path2 = getSectorPath({ cx, cy, innerRadius, outerRadius, startAngle, endAngle });
    }
    return /* @__PURE__ */ React13.createElement("path", { ...filterProps(props, true), className: layerClass, d: path2 });
  };

  // .local/recharts-baseline/src/util/cursor/getCursorPoints.ts
  function getCursorPoints(layout, activeCoordinate, offset) {
    let x1, y1, x2, y2;
    if (layout === "horizontal") {
      x1 = activeCoordinate.x;
      x2 = x1;
      y1 = offset.top;
      y2 = offset.top + offset.height;
    } else if (layout === "vertical") {
      y1 = activeCoordinate.y;
      y2 = y1;
      x1 = offset.left;
      x2 = offset.left + offset.width;
    } else if (activeCoordinate.cx != null && activeCoordinate.cy != null) {
      if (layout === "centric") {
        const { cx, cy, innerRadius, outerRadius, angle } = activeCoordinate;
        const innerPoint = polarToCartesian(cx, cy, innerRadius, angle);
        const outerPoint = polarToCartesian(cx, cy, outerRadius, angle);
        x1 = innerPoint.x;
        y1 = innerPoint.y;
        x2 = outerPoint.x;
        y2 = outerPoint.y;
      } else {
        return getRadialCursorPoints(activeCoordinate);
      }
    }
    return [
      { x: x1, y: y1 },
      { x: x2, y: y2 }
    ];
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/util/toNumber.mjs
  function toNumber(value2) {
    if (isSymbol(value2)) return NaN;
    return Number(value2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/util/toFinite.mjs
  function toFinite(value2) {
    if (!value2) return value2 === 0 ? value2 : 0;
    value2 = toNumber(value2);
    if (value2 === Infinity || value2 === -Infinity) return (value2 < 0 ? -1 : 1) * Number.MAX_VALUE;
    return value2 === value2 ? value2 : 0;
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/math/range.mjs
  function range(start, end, step2) {
    if (step2 && typeof step2 !== "number" && isIterateeCall(start, end, step2)) end = step2 = void 0;
    start = toFinite(start);
    if (end === void 0) {
      end = start;
      start = 0;
    } else end = toFinite(end);
    step2 = step2 === void 0 ? start < end ? 1 : -1 : toFinite(step2);
    const length = Math.max(Math.ceil((end - start) / (step2 || 1)), 0);
    const result = new Array(length);
    for (let index = 0; index < length; index++) {
      result[index] = start;
      start += step2;
    }
    return result;
  }

  // configs/task-deps/node_modules/victory-vendor/es/d3-scale.js
  var d3_scale_exports = {};
  __export(d3_scale_exports, {
    scaleBand: () => band,
    scaleDiverging: () => diverging,
    scaleDivergingLog: () => divergingLog,
    scaleDivergingPow: () => divergingPow,
    scaleDivergingSqrt: () => divergingSqrt,
    scaleDivergingSymlog: () => divergingSymlog,
    scaleIdentity: () => identity4,
    scaleImplicit: () => implicit,
    scaleLinear: () => linear2,
    scaleLog: () => log,
    scaleOrdinal: () => ordinal,
    scalePoint: () => point2,
    scalePow: () => pow,
    scaleQuantile: () => quantile2,
    scaleQuantize: () => quantize,
    scaleRadial: () => radial,
    scaleSequential: () => sequential,
    scaleSequentialLog: () => sequentialLog,
    scaleSequentialPow: () => sequentialPow,
    scaleSequentialQuantile: () => sequentialQuantile,
    scaleSequentialSqrt: () => sequentialSqrt,
    scaleSequentialSymlog: () => sequentialSymlog,
    scaleSqrt: () => sqrt2,
    scaleSymlog: () => symlog,
    scaleThreshold: () => threshold,
    scaleTime: () => time,
    scaleUtc: () => utcTime,
    tickFormat: () => tickFormat
  });

  // configs/task-deps/node_modules/d3-array/dist/d3-array.mjs
  function ascending(a2, b) {
    return a2 == null || b == null ? NaN : a2 < b ? -1 : a2 > b ? 1 : a2 >= b ? 0 : NaN;
  }
  function descending(a2, b) {
    return a2 == null || b == null ? NaN : b < a2 ? -1 : b > a2 ? 1 : b >= a2 ? 0 : NaN;
  }
  function bisector(f) {
    let compare1, compare2, delta;
    if (f.length !== 2) {
      compare1 = ascending;
      compare2 = (d, x2) => ascending(f(d), x2);
      delta = (d, x2) => f(d) - x2;
    } else {
      compare1 = f === ascending || f === descending ? f : zero;
      compare2 = f;
      delta = f;
    }
    function left(a2, x2, lo = 0, hi = a2.length) {
      if (lo < hi) {
        if (compare1(x2, x2) !== 0) return hi;
        do {
          const mid = lo + hi >>> 1;
          if (compare2(a2[mid], x2) < 0) lo = mid + 1;
          else hi = mid;
        } while (lo < hi);
      }
      return lo;
    }
    function right(a2, x2, lo = 0, hi = a2.length) {
      if (lo < hi) {
        if (compare1(x2, x2) !== 0) return hi;
        do {
          const mid = lo + hi >>> 1;
          if (compare2(a2[mid], x2) <= 0) lo = mid + 1;
          else hi = mid;
        } while (lo < hi);
      }
      return lo;
    }
    function center(a2, x2, lo = 0, hi = a2.length) {
      const i = left(a2, x2, lo, hi - 1);
      return i > lo && delta(a2[i - 1], x2) > -delta(a2[i], x2) ? i - 1 : i;
    }
    return { left, center, right };
  }
  function zero() {
    return 0;
  }
  function number(x2) {
    return x2 === null ? NaN : +x2;
  }
  function* numbers(values, valueof) {
    if (valueof === void 0) {
      for (let value2 of values) {
        if (value2 != null && (value2 = +value2) >= value2) {
          yield value2;
        }
      }
    } else {
      let index = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index, values)) != null && (value2 = +value2) >= value2) {
          yield value2;
        }
      }
    }
  }
  var ascendingBisect = bisector(ascending);
  var bisectRight = ascendingBisect.right;
  var bisectLeft = ascendingBisect.left;
  var bisectCenter = bisector(number).center;
  var blur2 = Blur2(blurf);
  var blurImage = Blur2(blurfImage);
  function Blur2(blur) {
    return function(data, rx, ry = rx) {
      if (!((rx = +rx) >= 0)) throw new RangeError("invalid rx");
      if (!((ry = +ry) >= 0)) throw new RangeError("invalid ry");
      let { data: values, width, height } = data;
      if (!((width = Math.floor(width)) >= 0)) throw new RangeError("invalid width");
      if (!((height = Math.floor(height !== void 0 ? height : values.length / width)) >= 0)) throw new RangeError("invalid height");
      if (!width || !height || !rx && !ry) return data;
      const blurx = rx && blur(rx);
      const blury = ry && blur(ry);
      const temp = values.slice();
      if (blurx && blury) {
        blurh(blurx, temp, values, width, height);
        blurh(blurx, values, temp, width, height);
        blurh(blurx, temp, values, width, height);
        blurv(blury, values, temp, width, height);
        blurv(blury, temp, values, width, height);
        blurv(blury, values, temp, width, height);
      } else if (blurx) {
        blurh(blurx, values, temp, width, height);
        blurh(blurx, temp, values, width, height);
        blurh(blurx, values, temp, width, height);
      } else if (blury) {
        blurv(blury, values, temp, width, height);
        blurv(blury, temp, values, width, height);
        blurv(blury, values, temp, width, height);
      }
      return data;
    };
  }
  function blurh(blur, T, S, w, h) {
    for (let y2 = 0, n = w * h; y2 < n; ) {
      blur(T, S, y2, y2 += w, 1);
    }
  }
  function blurv(blur, T, S, w, h) {
    for (let x2 = 0, n = w * h; x2 < w; ++x2) {
      blur(T, S, x2, x2 + n, w);
    }
  }
  function blurfImage(radius) {
    const blur = blurf(radius);
    return (T, S, start, stop, step2) => {
      start <<= 2, stop <<= 2, step2 <<= 2;
      blur(T, S, start + 0, stop + 0, step2);
      blur(T, S, start + 1, stop + 1, step2);
      blur(T, S, start + 2, stop + 2, step2);
      blur(T, S, start + 3, stop + 3, step2);
    };
  }
  function blurf(radius) {
    const radius0 = Math.floor(radius);
    if (radius0 === radius) return bluri(radius);
    const t = radius - radius0;
    const w = 2 * radius + 1;
    return (T, S, start, stop, step2) => {
      if (!((stop -= step2) >= start)) return;
      let sum = radius0 * S[start];
      const s0 = step2 * radius0;
      const s1 = s0 + step2;
      for (let i = start, j = start + s0; i < j; i += step2) {
        sum += S[Math.min(stop, i)];
      }
      for (let i = start, j = stop; i <= j; i += step2) {
        sum += S[Math.min(stop, i + s0)];
        T[i] = (sum + t * (S[Math.max(start, i - s1)] + S[Math.min(stop, i + s1)])) / w;
        sum -= S[Math.max(start, i - s0)];
      }
    };
  }
  function bluri(radius) {
    const w = 2 * radius + 1;
    return (T, S, start, stop, step2) => {
      if (!((stop -= step2) >= start)) return;
      let sum = radius * S[start];
      const s2 = step2 * radius;
      for (let i = start, j = start + s2; i < j; i += step2) {
        sum += S[Math.min(stop, i)];
      }
      for (let i = start, j = stop; i <= j; i += step2) {
        sum += S[Math.min(stop, i + s2)];
        T[i] = sum / w;
        sum -= S[Math.max(start, i - s2)];
      }
    };
  }
  var InternMap = class extends Map {
    constructor(entries, key = keyof) {
      super();
      Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: key } });
      if (entries != null) for (const [key2, value2] of entries) this.set(key2, value2);
    }
    get(key) {
      return super.get(intern_get(this, key));
    }
    has(key) {
      return super.has(intern_get(this, key));
    }
    set(key, value2) {
      return super.set(intern_set(this, key), value2);
    }
    delete(key) {
      return super.delete(intern_delete(this, key));
    }
  };
  function intern_get({ _intern, _key }, value2) {
    const key = _key(value2);
    return _intern.has(key) ? _intern.get(key) : value2;
  }
  function intern_set({ _intern, _key }, value2) {
    const key = _key(value2);
    if (_intern.has(key)) return _intern.get(key);
    _intern.set(key, value2);
    return value2;
  }
  function intern_delete({ _intern, _key }, value2) {
    const key = _key(value2);
    if (_intern.has(key)) {
      value2 = _intern.get(key);
      _intern.delete(key);
    }
    return value2;
  }
  function keyof(value2) {
    return value2 !== null && typeof value2 === "object" ? value2.valueOf() : value2;
  }
  function compareDefined(compare = ascending) {
    if (compare === ascending) return ascendingDefined;
    if (typeof compare !== "function") throw new TypeError("compare is not a function");
    return (a2, b) => {
      const x2 = compare(a2, b);
      if (x2 || x2 === 0) return x2;
      return (compare(b, b) === 0) - (compare(a2, a2) === 0);
    };
  }
  function ascendingDefined(a2, b) {
    return (a2 == null || !(a2 >= a2)) - (b == null || !(b >= b)) || (a2 < b ? -1 : a2 > b ? 1 : 0);
  }
  var array2 = Array.prototype;
  var slice2 = array2.slice;
  var e10 = Math.sqrt(50);
  var e5 = Math.sqrt(10);
  var e2 = Math.sqrt(2);
  function tickSpec(start, stop, count) {
    const step2 = (stop - start) / Math.max(0, count), power = Math.floor(Math.log10(step2)), error = step2 / Math.pow(10, power), factor = error >= e10 ? 10 : error >= e5 ? 5 : error >= e2 ? 2 : 1;
    let i1, i2, inc;
    if (power < 0) {
      inc = Math.pow(10, -power) / factor;
      i1 = Math.round(start * inc);
      i2 = Math.round(stop * inc);
      if (i1 / inc < start) ++i1;
      if (i2 / inc > stop) --i2;
      inc = -inc;
    } else {
      inc = Math.pow(10, power) * factor;
      i1 = Math.round(start / inc);
      i2 = Math.round(stop / inc);
      if (i1 * inc < start) ++i1;
      if (i2 * inc > stop) --i2;
    }
    if (i2 < i1 && 0.5 <= count && count < 2) return tickSpec(start, stop, count * 2);
    return [i1, i2, inc];
  }
  function ticks(start, stop, count) {
    stop = +stop, start = +start, count = +count;
    if (!(count > 0)) return [];
    if (start === stop) return [start];
    const reverse2 = stop < start, [i1, i2, inc] = reverse2 ? tickSpec(stop, start, count) : tickSpec(start, stop, count);
    if (!(i2 >= i1)) return [];
    const n = i2 - i1 + 1, ticks2 = new Array(n);
    if (reverse2) {
      if (inc < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) / -inc;
      else for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) * inc;
    } else {
      if (inc < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) / -inc;
      else for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) * inc;
    }
    return ticks2;
  }
  function tickIncrement(start, stop, count) {
    stop = +stop, start = +start, count = +count;
    return tickSpec(start, stop, count)[2];
  }
  function tickStep(start, stop, count) {
    stop = +stop, start = +start, count = +count;
    const reverse2 = stop < start, inc = reverse2 ? tickIncrement(stop, start, count) : tickIncrement(start, stop, count);
    return (reverse2 ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
  }
  function max(values, valueof) {
    let max2;
    if (valueof === void 0) {
      for (const value2 of values) {
        if (value2 != null && (max2 < value2 || max2 === void 0 && value2 >= value2)) {
          max2 = value2;
        }
      }
    } else {
      let index = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index, values)) != null && (max2 < value2 || max2 === void 0 && value2 >= value2)) {
          max2 = value2;
        }
      }
    }
    return max2;
  }
  function min(values, valueof) {
    let min2;
    if (valueof === void 0) {
      for (const value2 of values) {
        if (value2 != null && (min2 > value2 || min2 === void 0 && value2 >= value2)) {
          min2 = value2;
        }
      }
    } else {
      let index = -1;
      for (let value2 of values) {
        if ((value2 = valueof(value2, ++index, values)) != null && (min2 > value2 || min2 === void 0 && value2 >= value2)) {
          min2 = value2;
        }
      }
    }
    return min2;
  }
  function quickselect(array3, k2, left = 0, right = Infinity, compare) {
    k2 = Math.floor(k2);
    left = Math.floor(Math.max(0, left));
    right = Math.floor(Math.min(array3.length - 1, right));
    if (!(left <= k2 && k2 <= right)) return array3;
    compare = compare === void 0 ? ascendingDefined : compareDefined(compare);
    while (right > left) {
      if (right - left > 600) {
        const n = right - left + 1;
        const m = k2 - left + 1;
        const z = Math.log(n);
        const s2 = 0.5 * Math.exp(2 * z / 3);
        const sd = 0.5 * Math.sqrt(z * s2 * (n - s2) / n) * (m - n / 2 < 0 ? -1 : 1);
        const newLeft = Math.max(left, Math.floor(k2 - m * s2 / n + sd));
        const newRight = Math.min(right, Math.floor(k2 + (n - m) * s2 / n + sd));
        quickselect(array3, k2, newLeft, newRight, compare);
      }
      const t = array3[k2];
      let i = left;
      let j = right;
      swap(array3, left, k2);
      if (compare(array3[right], t) > 0) swap(array3, left, right);
      while (i < j) {
        swap(array3, i, j), ++i, --j;
        while (compare(array3[i], t) < 0) ++i;
        while (compare(array3[j], t) > 0) --j;
      }
      if (compare(array3[left], t) === 0) swap(array3, left, j);
      else ++j, swap(array3, j, right);
      if (j <= k2) left = j + 1;
      if (k2 <= j) right = j - 1;
    }
    return array3;
  }
  function swap(array3, i, j) {
    const t = array3[i];
    array3[i] = array3[j];
    array3[j] = t;
  }
  function quantile(values, p, valueof) {
    values = Float64Array.from(numbers(values, valueof));
    if (!(n = values.length) || isNaN(p = +p)) return;
    if (p <= 0 || n < 2) return min(values);
    if (p >= 1) return max(values);
    var n, i = (n - 1) * p, i0 = Math.floor(i), value0 = max(quickselect(values, i0).subarray(0, i0 + 1)), value1 = min(values.subarray(i0 + 1));
    return value0 + (value1 - value0) * (i - i0);
  }
  function quantileSorted(values, p, valueof = number) {
    if (!(n = values.length) || isNaN(p = +p)) return;
    if (p <= 0 || n < 2) return +valueof(values[0], 0, values);
    if (p >= 1) return +valueof(values[n - 1], n - 1, values);
    var n, i = (n - 1) * p, i0 = Math.floor(i), value0 = +valueof(values[i0], i0, values), value1 = +valueof(values[i0 + 1], i0 + 1, values);
    return value0 + (value1 - value0) * (i - i0);
  }
  function range2(start, stop, step2) {
    start = +start, stop = +stop, step2 = (n = arguments.length) < 2 ? (stop = start, start = 0, 1) : n < 3 ? 1 : +step2;
    var i = -1, n = Math.max(0, Math.ceil((stop - start) / step2)) | 0, range4 = new Array(n);
    while (++i < n) {
      range4[i] = start + i * step2;
    }
    return range4;
  }
  var shuffle = shuffler(Math.random);
  function shuffler(random) {
    return function shuffle2(array3, i0 = 0, i1 = array3.length) {
      let m = i1 - (i0 = +i0);
      while (m) {
        const i = random() * m-- | 0, t = array3[m + i0];
        array3[m + i0] = array3[i + i0];
        array3[i + i0] = t;
      }
      return array3;
    };
  }

  // configs/task-deps/node_modules/d3-color/dist/d3-color.mjs
  function define2(constructor, factory, prototype) {
    constructor.prototype = factory.prototype = prototype;
    prototype.constructor = constructor;
  }
  function extend(parent, definition) {
    var prototype = Object.create(parent.prototype);
    for (var key in definition) prototype[key] = definition[key];
    return prototype;
  }
  function Color() {
  }
  var darker = 0.7;
  var brighter = 1 / darker;
  var reI = "\\s*([+-]?\\d+)\\s*";
  var reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
  var reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
  var reHex = /^#([0-9a-f]{3,8})$/;
  var reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`);
  var reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`);
  var reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`);
  var reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`);
  var reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`);
  var reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);
  var named = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
  };
  define2(Color, color, {
    copy(channels) {
      return Object.assign(new this.constructor(), this, channels);
    },
    displayable() {
      return this.rgb().displayable();
    },
    hex: color_formatHex,
    // Deprecated! Use color.formatHex.
    formatHex: color_formatHex,
    formatHex8: color_formatHex8,
    formatHsl: color_formatHsl,
    formatRgb: color_formatRgb,
    toString: color_formatRgb
  });
  function color_formatHex() {
    return this.rgb().formatHex();
  }
  function color_formatHex8() {
    return this.rgb().formatHex8();
  }
  function color_formatHsl() {
    return hslConvert(this).formatHsl();
  }
  function color_formatRgb() {
    return this.rgb().formatRgb();
  }
  function color(format2) {
    var m, l;
    format2 = (format2 + "").trim().toLowerCase();
    return (m = reHex.exec(format2)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) : l === 3 ? new Rgb(m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, (m & 15) << 4 | m & 15, 1) : l === 8 ? rgba(m >> 24 & 255, m >> 16 & 255, m >> 8 & 255, (m & 255) / 255) : l === 4 ? rgba(m >> 12 & 15 | m >> 8 & 240, m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, ((m & 15) << 4 | m & 15) / 255) : null) : (m = reRgbInteger.exec(format2)) ? new Rgb(m[1], m[2], m[3], 1) : (m = reRgbPercent.exec(format2)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) : (m = reRgbaInteger.exec(format2)) ? rgba(m[1], m[2], m[3], m[4]) : (m = reRgbaPercent.exec(format2)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) : (m = reHslPercent.exec(format2)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) : (m = reHslaPercent.exec(format2)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) : named.hasOwnProperty(format2) ? rgbn(named[format2]) : format2 === "transparent" ? new Rgb(NaN, NaN, NaN, 0) : null;
  }
  function rgbn(n) {
    return new Rgb(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
  }
  function rgba(r2, g, b, a2) {
    if (a2 <= 0) r2 = g = b = NaN;
    return new Rgb(r2, g, b, a2);
  }
  function rgbConvert(o) {
    if (!(o instanceof Color)) o = color(o);
    if (!o) return new Rgb();
    o = o.rgb();
    return new Rgb(o.r, o.g, o.b, o.opacity);
  }
  function rgb(r2, g, b, opacity) {
    return arguments.length === 1 ? rgbConvert(r2) : new Rgb(r2, g, b, opacity == null ? 1 : opacity);
  }
  function Rgb(r2, g, b, opacity) {
    this.r = +r2;
    this.g = +g;
    this.b = +b;
    this.opacity = +opacity;
  }
  define2(Rgb, rgb, extend(Color, {
    brighter(k2) {
      k2 = k2 == null ? brighter : Math.pow(brighter, k2);
      return new Rgb(this.r * k2, this.g * k2, this.b * k2, this.opacity);
    },
    darker(k2) {
      k2 = k2 == null ? darker : Math.pow(darker, k2);
      return new Rgb(this.r * k2, this.g * k2, this.b * k2, this.opacity);
    },
    rgb() {
      return this;
    },
    clamp() {
      return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
    },
    displayable() {
      return -0.5 <= this.r && this.r < 255.5 && (-0.5 <= this.g && this.g < 255.5) && (-0.5 <= this.b && this.b < 255.5) && (0 <= this.opacity && this.opacity <= 1);
    },
    hex: rgb_formatHex,
    // Deprecated! Use color.formatHex.
    formatHex: rgb_formatHex,
    formatHex8: rgb_formatHex8,
    formatRgb: rgb_formatRgb,
    toString: rgb_formatRgb
  }));
  function rgb_formatHex() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
  }
  function rgb_formatHex8() {
    return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function rgb_formatRgb() {
    const a2 = clampa(this.opacity);
    return `${a2 === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a2 === 1 ? ")" : `, ${a2})`}`;
  }
  function clampa(opacity) {
    return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
  }
  function clampi(value2) {
    return Math.max(0, Math.min(255, Math.round(value2) || 0));
  }
  function hex(value2) {
    value2 = clampi(value2);
    return (value2 < 16 ? "0" : "") + value2.toString(16);
  }
  function hsla(h, s2, l, a2) {
    if (a2 <= 0) h = s2 = l = NaN;
    else if (l <= 0 || l >= 1) h = s2 = NaN;
    else if (s2 <= 0) h = NaN;
    return new Hsl(h, s2, l, a2);
  }
  function hslConvert(o) {
    if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
    if (!(o instanceof Color)) o = color(o);
    if (!o) return new Hsl();
    if (o instanceof Hsl) return o;
    o = o.rgb();
    var r2 = o.r / 255, g = o.g / 255, b = o.b / 255, min2 = Math.min(r2, g, b), max2 = Math.max(r2, g, b), h = NaN, s2 = max2 - min2, l = (max2 + min2) / 2;
    if (s2) {
      if (r2 === max2) h = (g - b) / s2 + (g < b) * 6;
      else if (g === max2) h = (b - r2) / s2 + 2;
      else h = (r2 - g) / s2 + 4;
      s2 /= l < 0.5 ? max2 + min2 : 2 - max2 - min2;
      h *= 60;
    } else {
      s2 = l > 0 && l < 1 ? 0 : h;
    }
    return new Hsl(h, s2, l, o.opacity);
  }
  function hsl(h, s2, l, opacity) {
    return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s2, l, opacity == null ? 1 : opacity);
  }
  function Hsl(h, s2, l, opacity) {
    this.h = +h;
    this.s = +s2;
    this.l = +l;
    this.opacity = +opacity;
  }
  define2(Hsl, hsl, extend(Color, {
    brighter(k2) {
      k2 = k2 == null ? brighter : Math.pow(brighter, k2);
      return new Hsl(this.h, this.s, this.l * k2, this.opacity);
    },
    darker(k2) {
      k2 = k2 == null ? darker : Math.pow(darker, k2);
      return new Hsl(this.h, this.s, this.l * k2, this.opacity);
    },
    rgb() {
      var h = this.h % 360 + (this.h < 0) * 360, s2 = isNaN(h) || isNaN(this.s) ? 0 : this.s, l = this.l, m2 = l + (l < 0.5 ? l : 1 - l) * s2, m1 = 2 * l - m2;
      return new Rgb(
        hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
        hsl2rgb(h, m1, m2),
        hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
        this.opacity
      );
    },
    clamp() {
      return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
    },
    displayable() {
      return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && (0 <= this.l && this.l <= 1) && (0 <= this.opacity && this.opacity <= 1);
    },
    formatHsl() {
      const a2 = clampa(this.opacity);
      return `${a2 === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a2 === 1 ? ")" : `, ${a2})`}`;
    }
  }));
  function clamph(value2) {
    value2 = (value2 || 0) % 360;
    return value2 < 0 ? value2 + 360 : value2;
  }
  function clampt(value2) {
    return Math.max(0, Math.min(1, value2 || 0));
  }
  function hsl2rgb(h, m1, m2) {
    return (h < 60 ? m1 + (m2 - m1) * h / 60 : h < 180 ? m2 : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60 : m1) * 255;
  }
  var radians = Math.PI / 180;
  var degrees = 180 / Math.PI;
  var K = 18;
  var Xn = 0.96422;
  var Yn = 1;
  var Zn = 0.82521;
  var t0 = 4 / 29;
  var t1 = 6 / 29;
  var t2 = 3 * t1 * t1;
  var t3 = t1 * t1 * t1;
  function labConvert(o) {
    if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
    if (o instanceof Hcl) return hcl2lab(o);
    if (!(o instanceof Rgb)) o = rgbConvert(o);
    var r2 = rgb2lrgb(o.r), g = rgb2lrgb(o.g), b = rgb2lrgb(o.b), y2 = xyz2lab((0.2225045 * r2 + 0.7168786 * g + 0.0606169 * b) / Yn), x2, z;
    if (r2 === g && g === b) x2 = z = y2;
    else {
      x2 = xyz2lab((0.4360747 * r2 + 0.3850649 * g + 0.1430804 * b) / Xn);
      z = xyz2lab((0.0139322 * r2 + 0.0971045 * g + 0.7141733 * b) / Zn);
    }
    return new Lab(116 * y2 - 16, 500 * (x2 - y2), 200 * (y2 - z), o.opacity);
  }
  function lab(l, a2, b, opacity) {
    return arguments.length === 1 ? labConvert(l) : new Lab(l, a2, b, opacity == null ? 1 : opacity);
  }
  function Lab(l, a2, b, opacity) {
    this.l = +l;
    this.a = +a2;
    this.b = +b;
    this.opacity = +opacity;
  }
  define2(Lab, lab, extend(Color, {
    brighter(k2) {
      return new Lab(this.l + K * (k2 == null ? 1 : k2), this.a, this.b, this.opacity);
    },
    darker(k2) {
      return new Lab(this.l - K * (k2 == null ? 1 : k2), this.a, this.b, this.opacity);
    },
    rgb() {
      var y2 = (this.l + 16) / 116, x2 = isNaN(this.a) ? y2 : y2 + this.a / 500, z = isNaN(this.b) ? y2 : y2 - this.b / 200;
      x2 = Xn * lab2xyz(x2);
      y2 = Yn * lab2xyz(y2);
      z = Zn * lab2xyz(z);
      return new Rgb(
        lrgb2rgb(3.1338561 * x2 - 1.6168667 * y2 - 0.4906146 * z),
        lrgb2rgb(-0.9787684 * x2 + 1.9161415 * y2 + 0.033454 * z),
        lrgb2rgb(0.0719453 * x2 - 0.2289914 * y2 + 1.4052427 * z),
        this.opacity
      );
    }
  }));
  function xyz2lab(t) {
    return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
  }
  function lab2xyz(t) {
    return t > t1 ? t * t * t : t2 * (t - t0);
  }
  function lrgb2rgb(x2) {
    return 255 * (x2 <= 31308e-7 ? 12.92 * x2 : 1.055 * Math.pow(x2, 1 / 2.4) - 0.055);
  }
  function rgb2lrgb(x2) {
    return (x2 /= 255) <= 0.04045 ? x2 / 12.92 : Math.pow((x2 + 0.055) / 1.055, 2.4);
  }
  function hclConvert(o) {
    if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
    if (!(o instanceof Lab)) o = labConvert(o);
    if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
    var h = Math.atan2(o.b, o.a) * degrees;
    return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
  }
  function hcl(h, c2, l, opacity) {
    return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c2, l, opacity == null ? 1 : opacity);
  }
  function Hcl(h, c2, l, opacity) {
    this.h = +h;
    this.c = +c2;
    this.l = +l;
    this.opacity = +opacity;
  }
  function hcl2lab(o) {
    if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
    var h = o.h * radians;
    return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
  }
  define2(Hcl, hcl, extend(Color, {
    brighter(k2) {
      return new Hcl(this.h, this.c, this.l + K * (k2 == null ? 1 : k2), this.opacity);
    },
    darker(k2) {
      return new Hcl(this.h, this.c, this.l - K * (k2 == null ? 1 : k2), this.opacity);
    },
    rgb() {
      return hcl2lab(this).rgb();
    }
  }));
  var A = -0.14861;
  var B = 1.78277;
  var C = -0.29227;
  var D = -0.90649;
  var E = 1.97294;
  var ED = E * D;
  var EB = E * B;
  var BC_DA = B * C - D * A;
  function cubehelixConvert(o) {
    if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
    if (!(o instanceof Rgb)) o = rgbConvert(o);
    var r2 = o.r / 255, g = o.g / 255, b = o.b / 255, l = (BC_DA * b + ED * r2 - EB * g) / (BC_DA + ED - EB), bl = b - l, k2 = (E * (g - l) - C * bl) / D, s2 = Math.sqrt(k2 * k2 + bl * bl) / (E * l * (1 - l)), h = s2 ? Math.atan2(k2, bl) * degrees - 120 : NaN;
    return new Cubehelix(h < 0 ? h + 360 : h, s2, l, o.opacity);
  }
  function cubehelix(h, s2, l, opacity) {
    return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s2, l, opacity == null ? 1 : opacity);
  }
  function Cubehelix(h, s2, l, opacity) {
    this.h = +h;
    this.s = +s2;
    this.l = +l;
    this.opacity = +opacity;
  }
  define2(Cubehelix, cubehelix, extend(Color, {
    brighter(k2) {
      k2 = k2 == null ? brighter : Math.pow(brighter, k2);
      return new Cubehelix(this.h, this.s, this.l * k2, this.opacity);
    },
    darker(k2) {
      k2 = k2 == null ? darker : Math.pow(darker, k2);
      return new Cubehelix(this.h, this.s, this.l * k2, this.opacity);
    },
    rgb() {
      var h = isNaN(this.h) ? 0 : (this.h + 120) * radians, l = +this.l, a2 = isNaN(this.s) ? 0 : this.s * l * (1 - l), cosh2 = Math.cos(h), sinh2 = Math.sin(h);
      return new Rgb(
        255 * (l + a2 * (A * cosh2 + B * sinh2)),
        255 * (l + a2 * (C * cosh2 + D * sinh2)),
        255 * (l + a2 * (E * cosh2)),
        this.opacity
      );
    }
  }));

  // configs/task-deps/node_modules/d3-interpolate/dist/d3-interpolate.mjs
  function basis2(t13, v0, v1, v2, v3) {
    var t22 = t13 * t13, t32 = t22 * t13;
    return ((1 - 3 * t13 + 3 * t22 - t32) * v0 + (4 - 6 * t22 + 3 * t32) * v1 + (1 + 3 * t13 + 3 * t22 - 3 * t32) * v2 + t32 * v3) / 6;
  }
  function basis$1(values) {
    var n = values.length - 1;
    return function(t) {
      var i = t <= 0 ? t = 0 : t >= 1 ? (t = 1, n - 1) : Math.floor(t * n), v1 = values[i], v2 = values[i + 1], v0 = i > 0 ? values[i - 1] : 2 * v1 - v2, v3 = i < n - 1 ? values[i + 2] : 2 * v2 - v1;
      return basis2((t - i / n) * n, v0, v1, v2, v3);
    };
  }
  function basisClosed2(values) {
    var n = values.length;
    return function(t) {
      var i = Math.floor(((t %= 1) < 0 ? ++t : t) * n), v0 = values[(i + n - 1) % n], v1 = values[i % n], v2 = values[(i + 1) % n], v3 = values[(i + 2) % n];
      return basis2((t - i / n) * n, v0, v1, v2, v3);
    };
  }
  var constant2 = (x2) => () => x2;
  function linear(a2, d) {
    return function(t) {
      return a2 + t * d;
    };
  }
  function exponential(a2, b, y2) {
    return a2 = Math.pow(a2, y2), b = Math.pow(b, y2) - a2, y2 = 1 / y2, function(t) {
      return Math.pow(a2 + t * b, y2);
    };
  }
  function hue$1(a2, b) {
    var d = b - a2;
    return d ? linear(a2, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant2(isNaN(a2) ? b : a2);
  }
  function gamma(y2) {
    return (y2 = +y2) === 1 ? nogamma : function(a2, b) {
      return b - a2 ? exponential(a2, b, y2) : constant2(isNaN(a2) ? b : a2);
    };
  }
  function nogamma(a2, b) {
    var d = b - a2;
    return d ? linear(a2, d) : constant2(isNaN(a2) ? b : a2);
  }
  var rgb2 = (function rgbGamma(y2) {
    var color2 = gamma(y2);
    function rgb3(start, end) {
      var r2 = color2((start = rgb(start)).r, (end = rgb(end)).r), g = color2(start.g, end.g), b = color2(start.b, end.b), opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.r = r2(t);
        start.g = g(t);
        start.b = b(t);
        start.opacity = opacity(t);
        return start + "";
      };
    }
    rgb3.gamma = rgbGamma;
    return rgb3;
  })(1);
  function rgbSpline(spline) {
    return function(colors) {
      var n = colors.length, r2 = new Array(n), g = new Array(n), b = new Array(n), i, color2;
      for (i = 0; i < n; ++i) {
        color2 = rgb(colors[i]);
        r2[i] = color2.r || 0;
        g[i] = color2.g || 0;
        b[i] = color2.b || 0;
      }
      r2 = spline(r2);
      g = spline(g);
      b = spline(b);
      color2.opacity = 1;
      return function(t) {
        color2.r = r2(t);
        color2.g = g(t);
        color2.b = b(t);
        return color2 + "";
      };
    };
  }
  var rgbBasis = rgbSpline(basis$1);
  var rgbBasisClosed = rgbSpline(basisClosed2);
  function numberArray(a2, b) {
    if (!b) b = [];
    var n = a2 ? Math.min(b.length, a2.length) : 0, c2 = b.slice(), i;
    return function(t) {
      for (i = 0; i < n; ++i) c2[i] = a2[i] * (1 - t) + b[i] * t;
      return c2;
    };
  }
  function isNumberArray(x2) {
    return ArrayBuffer.isView(x2) && !(x2 instanceof DataView);
  }
  function genericArray(a2, b) {
    var nb = b ? b.length : 0, na = a2 ? Math.min(nb, a2.length) : 0, x2 = new Array(na), c2 = new Array(nb), i;
    for (i = 0; i < na; ++i) x2[i] = value(a2[i], b[i]);
    for (; i < nb; ++i) c2[i] = b[i];
    return function(t) {
      for (i = 0; i < na; ++i) c2[i] = x2[i](t);
      return c2;
    };
  }
  function date(a2, b) {
    var d = /* @__PURE__ */ new Date();
    return a2 = +a2, b = +b, function(t) {
      return d.setTime(a2 * (1 - t) + b * t), d;
    };
  }
  function number2(a2, b) {
    return a2 = +a2, b = +b, function(t) {
      return a2 * (1 - t) + b * t;
    };
  }
  function object(a2, b) {
    var i = {}, c2 = {}, k2;
    if (a2 === null || typeof a2 !== "object") a2 = {};
    if (b === null || typeof b !== "object") b = {};
    for (k2 in b) {
      if (k2 in a2) {
        i[k2] = value(a2[k2], b[k2]);
      } else {
        c2[k2] = b[k2];
      }
    }
    return function(t) {
      for (k2 in i) c2[k2] = i[k2](t);
      return c2;
    };
  }
  var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
  var reB = new RegExp(reA.source, "g");
  function zero2(b) {
    return function() {
      return b;
    };
  }
  function one(b) {
    return function(t) {
      return b(t) + "";
    };
  }
  function string(a2, b) {
    var bi = reA.lastIndex = reB.lastIndex = 0, am, bm, bs, i = -1, s2 = [], q = [];
    a2 = a2 + "", b = b + "";
    while ((am = reA.exec(a2)) && (bm = reB.exec(b))) {
      if ((bs = bm.index) > bi) {
        bs = b.slice(bi, bs);
        if (s2[i]) s2[i] += bs;
        else s2[++i] = bs;
      }
      if ((am = am[0]) === (bm = bm[0])) {
        if (s2[i]) s2[i] += bm;
        else s2[++i] = bm;
      } else {
        s2[++i] = null;
        q.push({ i, x: number2(am, bm) });
      }
      bi = reB.lastIndex;
    }
    if (bi < b.length) {
      bs = b.slice(bi);
      if (s2[i]) s2[i] += bs;
      else s2[++i] = bs;
    }
    return s2.length < 2 ? q[0] ? one(q[0].x) : zero2(b) : (b = q.length, function(t) {
      for (var i2 = 0, o; i2 < b; ++i2) s2[(o = q[i2]).i] = o.x(t);
      return s2.join("");
    });
  }
  function value(a2, b) {
    var t = typeof b, c2;
    return b == null || t === "boolean" ? constant2(b) : (t === "number" ? number2 : t === "string" ? (c2 = color(b)) ? (b = c2, rgb2) : string : b instanceof color ? rgb2 : b instanceof Date ? date : isNumberArray(b) ? numberArray : Array.isArray(b) ? genericArray : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object : number2)(a2, b);
  }
  function round(a2, b) {
    return a2 = +a2, b = +b, function(t) {
      return Math.round(a2 * (1 - t) + b * t);
    };
  }
  var degrees2 = 180 / Math.PI;
  var identity2 = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1
  };
  function decompose(a2, b, c2, d, e, f) {
    var scaleX, scaleY, skewX;
    if (scaleX = Math.sqrt(a2 * a2 + b * b)) a2 /= scaleX, b /= scaleX;
    if (skewX = a2 * c2 + b * d) c2 -= a2 * skewX, d -= b * skewX;
    if (scaleY = Math.sqrt(c2 * c2 + d * d)) c2 /= scaleY, d /= scaleY, skewX /= scaleY;
    if (a2 * d < b * c2) a2 = -a2, b = -b, skewX = -skewX, scaleX = -scaleX;
    return {
      translateX: e,
      translateY: f,
      rotate: Math.atan2(b, a2) * degrees2,
      skewX: Math.atan(skewX) * degrees2,
      scaleX,
      scaleY
    };
  }
  var svgNode;
  function parseCss(value2) {
    const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value2 + "");
    return m.isIdentity ? identity2 : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
  }
  function parseSvg(value2) {
    if (value2 == null) return identity2;
    if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
    svgNode.setAttribute("transform", value2);
    if (!(value2 = svgNode.transform.baseVal.consolidate())) return identity2;
    value2 = value2.matrix;
    return decompose(value2.a, value2.b, value2.c, value2.d, value2.e, value2.f);
  }
  function interpolateTransform(parse, pxComma, pxParen, degParen) {
    function pop(s2) {
      return s2.length ? s2.pop() + " " : "";
    }
    function translate(xa, ya, xb, yb, s2, q) {
      if (xa !== xb || ya !== yb) {
        var i = s2.push("translate(", null, pxComma, null, pxParen);
        q.push({ i: i - 4, x: number2(xa, xb) }, { i: i - 2, x: number2(ya, yb) });
      } else if (xb || yb) {
        s2.push("translate(" + xb + pxComma + yb + pxParen);
      }
    }
    function rotate(a2, b, s2, q) {
      if (a2 !== b) {
        if (a2 - b > 180) b += 360;
        else if (b - a2 > 180) a2 += 360;
        q.push({ i: s2.push(pop(s2) + "rotate(", null, degParen) - 2, x: number2(a2, b) });
      } else if (b) {
        s2.push(pop(s2) + "rotate(" + b + degParen);
      }
    }
    function skewX(a2, b, s2, q) {
      if (a2 !== b) {
        q.push({ i: s2.push(pop(s2) + "skewX(", null, degParen) - 2, x: number2(a2, b) });
      } else if (b) {
        s2.push(pop(s2) + "skewX(" + b + degParen);
      }
    }
    function scale(xa, ya, xb, yb, s2, q) {
      if (xa !== xb || ya !== yb) {
        var i = s2.push(pop(s2) + "scale(", null, ",", null, ")");
        q.push({ i: i - 4, x: number2(xa, xb) }, { i: i - 2, x: number2(ya, yb) });
      } else if (xb !== 1 || yb !== 1) {
        s2.push(pop(s2) + "scale(" + xb + "," + yb + ")");
      }
    }
    return function(a2, b) {
      var s2 = [], q = [];
      a2 = parse(a2), b = parse(b);
      translate(a2.translateX, a2.translateY, b.translateX, b.translateY, s2, q);
      rotate(a2.rotate, b.rotate, s2, q);
      skewX(a2.skewX, b.skewX, s2, q);
      scale(a2.scaleX, a2.scaleY, b.scaleX, b.scaleY, s2, q);
      a2 = b = null;
      return function(t) {
        var i = -1, n = q.length, o;
        while (++i < n) s2[(o = q[i]).i] = o.x(t);
        return s2.join("");
      };
    };
  }
  var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
  var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");
  var epsilon22 = 1e-12;
  function cosh(x2) {
    return ((x2 = Math.exp(x2)) + 1 / x2) / 2;
  }
  function sinh(x2) {
    return ((x2 = Math.exp(x2)) - 1 / x2) / 2;
  }
  function tanh(x2) {
    return ((x2 = Math.exp(2 * x2)) - 1) / (x2 + 1);
  }
  var zoom = (function zoomRho(rho, rho2, rho4) {
    function zoom2(p0, p1) {
      var ux0 = p0[0], uy0 = p0[1], w0 = p0[2], ux1 = p1[0], uy1 = p1[1], w1 = p1[2], dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy, i, S;
      if (d2 < epsilon22) {
        S = Math.log(w1 / w0) / rho;
        i = function(t) {
          return [
            ux0 + t * dx,
            uy0 + t * dy,
            w0 * Math.exp(rho * t * S)
          ];
        };
      } else {
        var d1 = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1), b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
        S = (r1 - r0) / rho;
        i = function(t) {
          var s2 = t * S, coshr0 = cosh(r0), u = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s2 + r0) - sinh(r0));
          return [
            ux0 + u * dx,
            uy0 + u * dy,
            w0 * coshr0 / cosh(rho * s2 + r0)
          ];
        };
      }
      i.duration = Math.abs(S) * 1e3 * rho / Math.SQRT2;
      return i;
    }
    zoom2.rho = function(_) {
      var _1 = Math.max(1e-3, +_), _2 = _1 * _1, _4 = _2 * _2;
      return zoomRho(_1, _2, _4);
    };
    return zoom2;
  })(Math.SQRT2, 2, 4);
  function hsl2(hue) {
    return function(start, end) {
      var h = hue((start = hsl(start)).h, (end = hsl(end)).h), s2 = nogamma(start.s, end.s), l = nogamma(start.l, end.l), opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.h = h(t);
        start.s = s2(t);
        start.l = l(t);
        start.opacity = opacity(t);
        return start + "";
      };
    };
  }
  var hsl_default = hsl2(hue$1);
  var hslLong = hsl2(nogamma);
  function hcl2(hue) {
    return function(start, end) {
      var h = hue((start = hcl(start)).h, (end = hcl(end)).h), c2 = nogamma(start.c, end.c), l = nogamma(start.l, end.l), opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.h = h(t);
        start.c = c2(t);
        start.l = l(t);
        start.opacity = opacity(t);
        return start + "";
      };
    };
  }
  var hcl_default = hcl2(hue$1);
  var hclLong = hcl2(nogamma);
  function cubehelix2(hue) {
    return (function cubehelixGamma(y2) {
      y2 = +y2;
      function cubehelix3(start, end) {
        var h = hue((start = cubehelix(start)).h, (end = cubehelix(end)).h), s2 = nogamma(start.s, end.s), l = nogamma(start.l, end.l), opacity = nogamma(start.opacity, end.opacity);
        return function(t) {
          start.h = h(t);
          start.s = s2(t);
          start.l = l(Math.pow(t, y2));
          start.opacity = opacity(t);
          return start + "";
        };
      }
      cubehelix3.gamma = cubehelixGamma;
      return cubehelix3;
    })(1);
  }
  var cubehelix_default = cubehelix2(hue$1);
  var cubehelixLong = cubehelix2(nogamma);
  function piecewise(interpolate, values) {
    if (values === void 0) values = interpolate, interpolate = value;
    var i = 0, n = values.length - 1, v = values[0], I = new Array(n < 0 ? 0 : n);
    while (i < n) I[i] = interpolate(v, v = values[++i]);
    return function(t) {
      var i2 = Math.max(0, Math.min(n - 1, Math.floor(t *= n)));
      return I[i2](t - i2);
    };
  }

  // configs/task-deps/node_modules/d3-format/dist/d3-format.mjs
  function formatDecimal(x2) {
    return Math.abs(x2 = Math.round(x2)) >= 1e21 ? x2.toLocaleString("en").replace(/,/g, "") : x2.toString(10);
  }
  function formatDecimalParts(x2, p) {
    if (!isFinite(x2) || x2 === 0) return null;
    var i = (x2 = p ? x2.toExponential(p - 1) : x2.toExponential()).indexOf("e"), coefficient = x2.slice(0, i);
    return [
      coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
      +x2.slice(i + 1)
    ];
  }
  function exponent(x2) {
    return x2 = formatDecimalParts(Math.abs(x2)), x2 ? x2[1] : NaN;
  }
  function formatGroup(grouping, thousands) {
    return function(value2, width) {
      var i = value2.length, t = [], j = 0, g = grouping[0], length = 0;
      while (i > 0 && g > 0) {
        if (length + g + 1 > width) g = Math.max(1, width - length);
        t.push(value2.substring(i -= g, i + g));
        if ((length += g + 1) > width) break;
        g = grouping[j = (j + 1) % grouping.length];
      }
      return t.reverse().join(thousands);
    };
  }
  function formatNumerals(numerals) {
    return function(value2) {
      return value2.replace(/[0-9]/g, function(i) {
        return numerals[+i];
      });
    };
  }
  var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function formatSpecifier(specifier) {
    if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
    var match;
    return new FormatSpecifier({
      fill: match[1],
      align: match[2],
      sign: match[3],
      symbol: match[4],
      zero: match[5],
      width: match[6],
      comma: match[7],
      precision: match[8] && match[8].slice(1),
      trim: match[9],
      type: match[10]
    });
  }
  formatSpecifier.prototype = FormatSpecifier.prototype;
  function FormatSpecifier(specifier) {
    this.fill = specifier.fill === void 0 ? " " : specifier.fill + "";
    this.align = specifier.align === void 0 ? ">" : specifier.align + "";
    this.sign = specifier.sign === void 0 ? "-" : specifier.sign + "";
    this.symbol = specifier.symbol === void 0 ? "" : specifier.symbol + "";
    this.zero = !!specifier.zero;
    this.width = specifier.width === void 0 ? void 0 : +specifier.width;
    this.comma = !!specifier.comma;
    this.precision = specifier.precision === void 0 ? void 0 : +specifier.precision;
    this.trim = !!specifier.trim;
    this.type = specifier.type === void 0 ? "" : specifier.type + "";
  }
  FormatSpecifier.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function formatTrim(s2) {
    out: for (var n = s2.length, i = 1, i0 = -1, i1; i < n; ++i) {
      switch (s2[i]) {
        case ".":
          i0 = i1 = i;
          break;
        case "0":
          if (i0 === 0) i0 = i;
          i1 = i;
          break;
        default:
          if (!+s2[i]) break out;
          if (i0 > 0) i0 = 0;
          break;
      }
    }
    return i0 > 0 ? s2.slice(0, i0) + s2.slice(i1 + 1) : s2;
  }
  var prefixExponent;
  function formatPrefixAuto(x2, p) {
    var d = formatDecimalParts(x2, p);
    if (!d) return prefixExponent = void 0, x2.toPrecision(p);
    var coefficient = d[0], exponent2 = d[1], i = exponent2 - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent2 / 3))) * 3) + 1, n = coefficient.length;
    return i === n ? coefficient : i > n ? coefficient + new Array(i - n + 1).join("0") : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i) : "0." + new Array(1 - i).join("0") + formatDecimalParts(x2, Math.max(0, p + i - 1))[0];
  }
  function formatRounded(x2, p) {
    var d = formatDecimalParts(x2, p);
    if (!d) return x2 + "";
    var coefficient = d[0], exponent2 = d[1];
    return exponent2 < 0 ? "0." + new Array(-exponent2).join("0") + coefficient : coefficient.length > exponent2 + 1 ? coefficient.slice(0, exponent2 + 1) + "." + coefficient.slice(exponent2 + 1) : coefficient + new Array(exponent2 - coefficient.length + 2).join("0");
  }
  var formatTypes = {
    "%": (x2, p) => (x2 * 100).toFixed(p),
    "b": (x2) => Math.round(x2).toString(2),
    "c": (x2) => x2 + "",
    "d": formatDecimal,
    "e": (x2, p) => x2.toExponential(p),
    "f": (x2, p) => x2.toFixed(p),
    "g": (x2, p) => x2.toPrecision(p),
    "o": (x2) => Math.round(x2).toString(8),
    "p": (x2, p) => formatRounded(x2 * 100, p),
    "r": formatRounded,
    "s": formatPrefixAuto,
    "X": (x2) => Math.round(x2).toString(16).toUpperCase(),
    "x": (x2) => Math.round(x2).toString(16)
  };
  function identity3(x2) {
    return x2;
  }
  var map = Array.prototype.map;
  var prefixes = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function formatLocale(locale3) {
    var group = locale3.grouping === void 0 || locale3.thousands === void 0 ? identity3 : formatGroup(map.call(locale3.grouping, Number), locale3.thousands + ""), currencyPrefix = locale3.currency === void 0 ? "" : locale3.currency[0] + "", currencySuffix = locale3.currency === void 0 ? "" : locale3.currency[1] + "", decimal = locale3.decimal === void 0 ? "." : locale3.decimal + "", numerals = locale3.numerals === void 0 ? identity3 : formatNumerals(map.call(locale3.numerals, String)), percent = locale3.percent === void 0 ? "%" : locale3.percent + "", minus = locale3.minus === void 0 ? "\u2212" : locale3.minus + "", nan = locale3.nan === void 0 ? "NaN" : locale3.nan + "";
    function newFormat(specifier, options) {
      specifier = formatSpecifier(specifier);
      var fill = specifier.fill, align = specifier.align, sign2 = specifier.sign, symbol = specifier.symbol, zero3 = specifier.zero, width = specifier.width, comma = specifier.comma, precision = specifier.precision, trim = specifier.trim, type = specifier.type;
      if (type === "n") comma = true, type = "g";
      else if (!formatTypes[type]) precision === void 0 && (precision = 12), trim = true, type = "g";
      if (zero3 || fill === "0" && align === "=") zero3 = true, fill = "0", align = "=";
      var prefix = (options && options.prefix !== void 0 ? options.prefix : "") + (symbol === "$" ? currencyPrefix : symbol === "#" && /[boxX]/.test(type) ? "0" + type.toLowerCase() : ""), suffix = (symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") + (options && options.suffix !== void 0 ? options.suffix : "");
      var formatType = formatTypes[type], maybeSuffix = /[defgprs%]/.test(type);
      precision = precision === void 0 ? 6 : /[gprs]/.test(type) ? Math.max(1, Math.min(21, precision)) : Math.max(0, Math.min(20, precision));
      function format2(value2) {
        var valuePrefix = prefix, valueSuffix = suffix, i, n, c2;
        if (type === "c") {
          valueSuffix = formatType(value2) + valueSuffix;
          value2 = "";
        } else {
          value2 = +value2;
          var valueNegative = value2 < 0 || 1 / value2 < 0;
          value2 = isNaN(value2) ? nan : formatType(Math.abs(value2), precision);
          if (trim) value2 = formatTrim(value2);
          if (valueNegative && +value2 === 0 && sign2 !== "+") valueNegative = false;
          valuePrefix = (valueNegative ? sign2 === "(" ? sign2 : minus : sign2 === "-" || sign2 === "(" ? "" : sign2) + valuePrefix;
          valueSuffix = (type === "s" && !isNaN(value2) && prefixExponent !== void 0 ? prefixes[8 + prefixExponent / 3] : "") + valueSuffix + (valueNegative && sign2 === "(" ? ")" : "");
          if (maybeSuffix) {
            i = -1, n = value2.length;
            while (++i < n) {
              if (c2 = value2.charCodeAt(i), 48 > c2 || c2 > 57) {
                valueSuffix = (c2 === 46 ? decimal + value2.slice(i + 1) : value2.slice(i)) + valueSuffix;
                value2 = value2.slice(0, i);
                break;
              }
            }
          }
        }
        if (comma && !zero3) value2 = group(value2, Infinity);
        var length = valuePrefix.length + value2.length + valueSuffix.length, padding = length < width ? new Array(width - length + 1).join(fill) : "";
        if (comma && zero3) value2 = group(padding + value2, padding.length ? width - valueSuffix.length : Infinity), padding = "";
        switch (align) {
          case "<":
            value2 = valuePrefix + value2 + valueSuffix + padding;
            break;
          case "=":
            value2 = valuePrefix + padding + value2 + valueSuffix;
            break;
          case "^":
            value2 = padding.slice(0, length = padding.length >> 1) + valuePrefix + value2 + valueSuffix + padding.slice(length);
            break;
          default:
            value2 = padding + valuePrefix + value2 + valueSuffix;
            break;
        }
        return numerals(value2);
      }
      format2.toString = function() {
        return specifier + "";
      };
      return format2;
    }
    function formatPrefix2(specifier, value2) {
      var e = Math.max(-8, Math.min(8, Math.floor(exponent(value2) / 3))) * 3, k2 = Math.pow(10, -e), f = newFormat((specifier = formatSpecifier(specifier), specifier.type = "f", specifier), { suffix: prefixes[8 + e / 3] });
      return function(value3) {
        return f(k2 * value3);
      };
    }
    return {
      format: newFormat,
      formatPrefix: formatPrefix2
    };
  }
  var locale;
  var format;
  var formatPrefix;
  defaultLocale({
    thousands: ",",
    grouping: [3],
    currency: ["$", ""]
  });
  function defaultLocale(definition) {
    locale = formatLocale(definition);
    format = locale.format;
    formatPrefix = locale.formatPrefix;
    return locale;
  }
  function precisionFixed(step2) {
    return Math.max(0, -exponent(Math.abs(step2)));
  }
  function precisionPrefix(step2, value2) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent(value2) / 3))) * 3 - exponent(Math.abs(step2)));
  }
  function precisionRound(step2, max2) {
    step2 = Math.abs(step2), max2 = Math.abs(max2) - step2;
    return Math.max(0, exponent(max2) - exponent(step2)) + 1;
  }

  // configs/task-deps/node_modules/d3-time/dist/d3-time.mjs
  var t02 = /* @__PURE__ */ new Date();
  var t12 = /* @__PURE__ */ new Date();
  function timeInterval(floori, offseti, count, field) {
    function interval(date3) {
      return floori(date3 = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+date3)), date3;
    }
    interval.floor = (date3) => {
      return floori(date3 = /* @__PURE__ */ new Date(+date3)), date3;
    };
    interval.ceil = (date3) => {
      return floori(date3 = new Date(date3 - 1)), offseti(date3, 1), floori(date3), date3;
    };
    interval.round = (date3) => {
      const d0 = interval(date3), d1 = interval.ceil(date3);
      return date3 - d0 < d1 - date3 ? d0 : d1;
    };
    interval.offset = (date3, step2) => {
      return offseti(date3 = /* @__PURE__ */ new Date(+date3), step2 == null ? 1 : Math.floor(step2)), date3;
    };
    interval.range = (start, stop, step2) => {
      const range4 = [];
      start = interval.ceil(start);
      step2 = step2 == null ? 1 : Math.floor(step2);
      if (!(start < stop) || !(step2 > 0)) return range4;
      let previous;
      do
        range4.push(previous = /* @__PURE__ */ new Date(+start)), offseti(start, step2), floori(start);
      while (previous < start && start < stop);
      return range4;
    };
    interval.filter = (test) => {
      return timeInterval((date3) => {
        if (date3 >= date3) while (floori(date3), !test(date3)) date3.setTime(date3 - 1);
      }, (date3, step2) => {
        if (date3 >= date3) {
          if (step2 < 0) while (++step2 <= 0) {
            while (offseti(date3, -1), !test(date3)) {
            }
          }
          else while (--step2 >= 0) {
            while (offseti(date3, 1), !test(date3)) {
            }
          }
        }
      });
    };
    if (count) {
      interval.count = (start, end) => {
        t02.setTime(+start), t12.setTime(+end);
        floori(t02), floori(t12);
        return Math.floor(count(t02, t12));
      };
      interval.every = (step2) => {
        step2 = Math.floor(step2);
        return !isFinite(step2) || !(step2 > 0) ? null : !(step2 > 1) ? interval : interval.filter(field ? (d) => field(d) % step2 === 0 : (d) => interval.count(0, d) % step2 === 0);
      };
    }
    return interval;
  }
  var millisecond = timeInterval(() => {
  }, (date3, step2) => {
    date3.setTime(+date3 + step2);
  }, (start, end) => {
    return end - start;
  });
  millisecond.every = (k2) => {
    k2 = Math.floor(k2);
    if (!isFinite(k2) || !(k2 > 0)) return null;
    if (!(k2 > 1)) return millisecond;
    return timeInterval((date3) => {
      date3.setTime(Math.floor(date3 / k2) * k2);
    }, (date3, step2) => {
      date3.setTime(+date3 + step2 * k2);
    }, (start, end) => {
      return (end - start) / k2;
    });
  };
  var milliseconds = millisecond.range;
  var durationSecond = 1e3;
  var durationMinute = durationSecond * 60;
  var durationHour = durationMinute * 60;
  var durationDay = durationHour * 24;
  var durationWeek = durationDay * 7;
  var durationMonth = durationDay * 30;
  var durationYear = durationDay * 365;
  var second = timeInterval((date3) => {
    date3.setTime(date3 - date3.getMilliseconds());
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationSecond);
  }, (start, end) => {
    return (end - start) / durationSecond;
  }, (date3) => {
    return date3.getUTCSeconds();
  });
  var seconds = second.range;
  var timeMinute = timeInterval((date3) => {
    date3.setTime(date3 - date3.getMilliseconds() - date3.getSeconds() * durationSecond);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationMinute);
  }, (start, end) => {
    return (end - start) / durationMinute;
  }, (date3) => {
    return date3.getMinutes();
  });
  var timeMinutes = timeMinute.range;
  var utcMinute = timeInterval((date3) => {
    date3.setUTCSeconds(0, 0);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationMinute);
  }, (start, end) => {
    return (end - start) / durationMinute;
  }, (date3) => {
    return date3.getUTCMinutes();
  });
  var utcMinutes = utcMinute.range;
  var timeHour = timeInterval((date3) => {
    date3.setTime(date3 - date3.getMilliseconds() - date3.getSeconds() * durationSecond - date3.getMinutes() * durationMinute);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationHour);
  }, (start, end) => {
    return (end - start) / durationHour;
  }, (date3) => {
    return date3.getHours();
  });
  var timeHours = timeHour.range;
  var utcHour = timeInterval((date3) => {
    date3.setUTCMinutes(0, 0, 0);
  }, (date3, step2) => {
    date3.setTime(+date3 + step2 * durationHour);
  }, (start, end) => {
    return (end - start) / durationHour;
  }, (date3) => {
    return date3.getUTCHours();
  });
  var utcHours = utcHour.range;
  var timeDay = timeInterval(
    (date3) => date3.setHours(0, 0, 0, 0),
    (date3, step2) => date3.setDate(date3.getDate() + step2),
    (start, end) => (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationDay,
    (date3) => date3.getDate() - 1
  );
  var timeDays = timeDay.range;
  var utcDay = timeInterval((date3) => {
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCDate(date3.getUTCDate() + step2);
  }, (start, end) => {
    return (end - start) / durationDay;
  }, (date3) => {
    return date3.getUTCDate() - 1;
  });
  var utcDays = utcDay.range;
  var unixDay = timeInterval((date3) => {
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCDate(date3.getUTCDate() + step2);
  }, (start, end) => {
    return (end - start) / durationDay;
  }, (date3) => {
    return Math.floor(date3 / durationDay);
  });
  var unixDays = unixDay.range;
  function timeWeekday(i) {
    return timeInterval((date3) => {
      date3.setDate(date3.getDate() - (date3.getDay() + 7 - i) % 7);
      date3.setHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setDate(date3.getDate() + step2 * 7);
    }, (start, end) => {
      return (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationWeek;
    });
  }
  var timeSunday = timeWeekday(0);
  var timeMonday = timeWeekday(1);
  var timeTuesday = timeWeekday(2);
  var timeWednesday = timeWeekday(3);
  var timeThursday = timeWeekday(4);
  var timeFriday = timeWeekday(5);
  var timeSaturday = timeWeekday(6);
  var timeSundays = timeSunday.range;
  var timeMondays = timeMonday.range;
  var timeTuesdays = timeTuesday.range;
  var timeWednesdays = timeWednesday.range;
  var timeThursdays = timeThursday.range;
  var timeFridays = timeFriday.range;
  var timeSaturdays = timeSaturday.range;
  function utcWeekday(i) {
    return timeInterval((date3) => {
      date3.setUTCDate(date3.getUTCDate() - (date3.getUTCDay() + 7 - i) % 7);
      date3.setUTCHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setUTCDate(date3.getUTCDate() + step2 * 7);
    }, (start, end) => {
      return (end - start) / durationWeek;
    });
  }
  var utcSunday = utcWeekday(0);
  var utcMonday = utcWeekday(1);
  var utcTuesday = utcWeekday(2);
  var utcWednesday = utcWeekday(3);
  var utcThursday = utcWeekday(4);
  var utcFriday = utcWeekday(5);
  var utcSaturday = utcWeekday(6);
  var utcSundays = utcSunday.range;
  var utcMondays = utcMonday.range;
  var utcTuesdays = utcTuesday.range;
  var utcWednesdays = utcWednesday.range;
  var utcThursdays = utcThursday.range;
  var utcFridays = utcFriday.range;
  var utcSaturdays = utcSaturday.range;
  var timeMonth = timeInterval((date3) => {
    date3.setDate(1);
    date3.setHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setMonth(date3.getMonth() + step2);
  }, (start, end) => {
    return end.getMonth() - start.getMonth() + (end.getFullYear() - start.getFullYear()) * 12;
  }, (date3) => {
    return date3.getMonth();
  });
  var timeMonths = timeMonth.range;
  var utcMonth = timeInterval((date3) => {
    date3.setUTCDate(1);
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCMonth(date3.getUTCMonth() + step2);
  }, (start, end) => {
    return end.getUTCMonth() - start.getUTCMonth() + (end.getUTCFullYear() - start.getUTCFullYear()) * 12;
  }, (date3) => {
    return date3.getUTCMonth();
  });
  var utcMonths = utcMonth.range;
  var timeYear = timeInterval((date3) => {
    date3.setMonth(0, 1);
    date3.setHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setFullYear(date3.getFullYear() + step2);
  }, (start, end) => {
    return end.getFullYear() - start.getFullYear();
  }, (date3) => {
    return date3.getFullYear();
  });
  timeYear.every = (k2) => {
    return !isFinite(k2 = Math.floor(k2)) || !(k2 > 0) ? null : timeInterval((date3) => {
      date3.setFullYear(Math.floor(date3.getFullYear() / k2) * k2);
      date3.setMonth(0, 1);
      date3.setHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setFullYear(date3.getFullYear() + step2 * k2);
    });
  };
  var timeYears = timeYear.range;
  var utcYear = timeInterval((date3) => {
    date3.setUTCMonth(0, 1);
    date3.setUTCHours(0, 0, 0, 0);
  }, (date3, step2) => {
    date3.setUTCFullYear(date3.getUTCFullYear() + step2);
  }, (start, end) => {
    return end.getUTCFullYear() - start.getUTCFullYear();
  }, (date3) => {
    return date3.getUTCFullYear();
  });
  utcYear.every = (k2) => {
    return !isFinite(k2 = Math.floor(k2)) || !(k2 > 0) ? null : timeInterval((date3) => {
      date3.setUTCFullYear(Math.floor(date3.getUTCFullYear() / k2) * k2);
      date3.setUTCMonth(0, 1);
      date3.setUTCHours(0, 0, 0, 0);
    }, (date3, step2) => {
      date3.setUTCFullYear(date3.getUTCFullYear() + step2 * k2);
    });
  };
  var utcYears = utcYear.range;
  function ticker(year, month, week, day, hour, minute) {
    const tickIntervals = [
      [second, 1, durationSecond],
      [second, 5, 5 * durationSecond],
      [second, 15, 15 * durationSecond],
      [second, 30, 30 * durationSecond],
      [minute, 1, durationMinute],
      [minute, 5, 5 * durationMinute],
      [minute, 15, 15 * durationMinute],
      [minute, 30, 30 * durationMinute],
      [hour, 1, durationHour],
      [hour, 3, 3 * durationHour],
      [hour, 6, 6 * durationHour],
      [hour, 12, 12 * durationHour],
      [day, 1, durationDay],
      [day, 2, 2 * durationDay],
      [week, 1, durationWeek],
      [month, 1, durationMonth],
      [month, 3, 3 * durationMonth],
      [year, 1, durationYear]
    ];
    function ticks2(start, stop, count) {
      const reverse2 = stop < start;
      if (reverse2) [start, stop] = [stop, start];
      const interval = count && typeof count.range === "function" ? count : tickInterval(start, stop, count);
      const ticks3 = interval ? interval.range(start, +stop + 1) : [];
      return reverse2 ? ticks3.reverse() : ticks3;
    }
    function tickInterval(start, stop, count) {
      const target = Math.abs(stop - start) / count;
      const i = bisector(([, , step3]) => step3).right(tickIntervals, target);
      if (i === tickIntervals.length) return year.every(tickStep(start / durationYear, stop / durationYear, count));
      if (i === 0) return millisecond.every(Math.max(tickStep(start, stop, count), 1));
      const [t, step2] = tickIntervals[target / tickIntervals[i - 1][2] < tickIntervals[i][2] / target ? i - 1 : i];
      return t.every(step2);
    }
    return [ticks2, tickInterval];
  }
  var [utcTicks, utcTickInterval] = ticker(utcYear, utcMonth, utcSunday, unixDay, utcHour, utcMinute);
  var [timeTicks, timeTickInterval] = ticker(timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute);

  // configs/task-deps/node_modules/d3-time-format/dist/d3-time-format.mjs
  function localDate(d) {
    if (0 <= d.y && d.y < 100) {
      var date3 = new Date(-1, d.m, d.d, d.H, d.M, d.S, d.L);
      date3.setFullYear(d.y);
      return date3;
    }
    return new Date(d.y, d.m, d.d, d.H, d.M, d.S, d.L);
  }
  function utcDate(d) {
    if (0 <= d.y && d.y < 100) {
      var date3 = new Date(Date.UTC(-1, d.m, d.d, d.H, d.M, d.S, d.L));
      date3.setUTCFullYear(d.y);
      return date3;
    }
    return new Date(Date.UTC(d.y, d.m, d.d, d.H, d.M, d.S, d.L));
  }
  function newDate(y2, m, d) {
    return { y: y2, m, d, H: 0, M: 0, S: 0, L: 0 };
  }
  function formatLocale2(locale3) {
    var locale_dateTime = locale3.dateTime, locale_date = locale3.date, locale_time = locale3.time, locale_periods = locale3.periods, locale_weekdays = locale3.days, locale_shortWeekdays = locale3.shortDays, locale_months = locale3.months, locale_shortMonths = locale3.shortMonths;
    var periodRe = formatRe(locale_periods), periodLookup = formatLookup(locale_periods), weekdayRe = formatRe(locale_weekdays), weekdayLookup = formatLookup(locale_weekdays), shortWeekdayRe = formatRe(locale_shortWeekdays), shortWeekdayLookup = formatLookup(locale_shortWeekdays), monthRe = formatRe(locale_months), monthLookup = formatLookup(locale_months), shortMonthRe = formatRe(locale_shortMonths), shortMonthLookup = formatLookup(locale_shortMonths);
    var formats = {
      "a": formatShortWeekday,
      "A": formatWeekday,
      "b": formatShortMonth,
      "B": formatMonth,
      "c": null,
      "d": formatDayOfMonth,
      "e": formatDayOfMonth,
      "f": formatMicroseconds,
      "g": formatYearISO,
      "G": formatFullYearISO,
      "H": formatHour24,
      "I": formatHour12,
      "j": formatDayOfYear,
      "L": formatMilliseconds,
      "m": formatMonthNumber,
      "M": formatMinutes,
      "p": formatPeriod,
      "q": formatQuarter,
      "Q": formatUnixTimestamp,
      "s": formatUnixTimestampSeconds,
      "S": formatSeconds,
      "u": formatWeekdayNumberMonday,
      "U": formatWeekNumberSunday,
      "V": formatWeekNumberISO,
      "w": formatWeekdayNumberSunday,
      "W": formatWeekNumberMonday,
      "x": null,
      "X": null,
      "y": formatYear,
      "Y": formatFullYear,
      "Z": formatZone,
      "%": formatLiteralPercent
    };
    var utcFormats = {
      "a": formatUTCShortWeekday,
      "A": formatUTCWeekday,
      "b": formatUTCShortMonth,
      "B": formatUTCMonth,
      "c": null,
      "d": formatUTCDayOfMonth,
      "e": formatUTCDayOfMonth,
      "f": formatUTCMicroseconds,
      "g": formatUTCYearISO,
      "G": formatUTCFullYearISO,
      "H": formatUTCHour24,
      "I": formatUTCHour12,
      "j": formatUTCDayOfYear,
      "L": formatUTCMilliseconds,
      "m": formatUTCMonthNumber,
      "M": formatUTCMinutes,
      "p": formatUTCPeriod,
      "q": formatUTCQuarter,
      "Q": formatUnixTimestamp,
      "s": formatUnixTimestampSeconds,
      "S": formatUTCSeconds,
      "u": formatUTCWeekdayNumberMonday,
      "U": formatUTCWeekNumberSunday,
      "V": formatUTCWeekNumberISO,
      "w": formatUTCWeekdayNumberSunday,
      "W": formatUTCWeekNumberMonday,
      "x": null,
      "X": null,
      "y": formatUTCYear,
      "Y": formatUTCFullYear,
      "Z": formatUTCZone,
      "%": formatLiteralPercent
    };
    var parses = {
      "a": parseShortWeekday,
      "A": parseWeekday,
      "b": parseShortMonth,
      "B": parseMonth,
      "c": parseLocaleDateTime,
      "d": parseDayOfMonth,
      "e": parseDayOfMonth,
      "f": parseMicroseconds,
      "g": parseYear,
      "G": parseFullYear,
      "H": parseHour24,
      "I": parseHour24,
      "j": parseDayOfYear,
      "L": parseMilliseconds,
      "m": parseMonthNumber,
      "M": parseMinutes,
      "p": parsePeriod,
      "q": parseQuarter,
      "Q": parseUnixTimestamp,
      "s": parseUnixTimestampSeconds,
      "S": parseSeconds,
      "u": parseWeekdayNumberMonday,
      "U": parseWeekNumberSunday,
      "V": parseWeekNumberISO,
      "w": parseWeekdayNumberSunday,
      "W": parseWeekNumberMonday,
      "x": parseLocaleDate,
      "X": parseLocaleTime,
      "y": parseYear,
      "Y": parseFullYear,
      "Z": parseZone,
      "%": parseLiteralPercent
    };
    formats.x = newFormat(locale_date, formats);
    formats.X = newFormat(locale_time, formats);
    formats.c = newFormat(locale_dateTime, formats);
    utcFormats.x = newFormat(locale_date, utcFormats);
    utcFormats.X = newFormat(locale_time, utcFormats);
    utcFormats.c = newFormat(locale_dateTime, utcFormats);
    function newFormat(specifier, formats2) {
      return function(date3) {
        var string2 = [], i = -1, j = 0, n = specifier.length, c2, pad2, format2;
        if (!(date3 instanceof Date)) date3 = /* @__PURE__ */ new Date(+date3);
        while (++i < n) {
          if (specifier.charCodeAt(i) === 37) {
            string2.push(specifier.slice(j, i));
            if ((pad2 = pads[c2 = specifier.charAt(++i)]) != null) c2 = specifier.charAt(++i);
            else pad2 = c2 === "e" ? " " : "0";
            if (format2 = formats2[c2]) c2 = format2(date3, pad2);
            string2.push(c2);
            j = i + 1;
          }
        }
        string2.push(specifier.slice(j, i));
        return string2.join("");
      };
    }
    function newParse(specifier, Z) {
      return function(string2) {
        var d = newDate(1900, void 0, 1), i = parseSpecifier(d, specifier, string2 += "", 0), week, day;
        if (i != string2.length) return null;
        if ("Q" in d) return new Date(d.Q);
        if ("s" in d) return new Date(d.s * 1e3 + ("L" in d ? d.L : 0));
        if (Z && !("Z" in d)) d.Z = 0;
        if ("p" in d) d.H = d.H % 12 + d.p * 12;
        if (d.m === void 0) d.m = "q" in d ? d.q : 0;
        if ("V" in d) {
          if (d.V < 1 || d.V > 53) return null;
          if (!("w" in d)) d.w = 1;
          if ("Z" in d) {
            week = utcDate(newDate(d.y, 0, 1)), day = week.getUTCDay();
            week = day > 4 || day === 0 ? utcMonday.ceil(week) : utcMonday(week);
            week = utcDay.offset(week, (d.V - 1) * 7);
            d.y = week.getUTCFullYear();
            d.m = week.getUTCMonth();
            d.d = week.getUTCDate() + (d.w + 6) % 7;
          } else {
            week = localDate(newDate(d.y, 0, 1)), day = week.getDay();
            week = day > 4 || day === 0 ? timeMonday.ceil(week) : timeMonday(week);
            week = timeDay.offset(week, (d.V - 1) * 7);
            d.y = week.getFullYear();
            d.m = week.getMonth();
            d.d = week.getDate() + (d.w + 6) % 7;
          }
        } else if ("W" in d || "U" in d) {
          if (!("w" in d)) d.w = "u" in d ? d.u % 7 : "W" in d ? 1 : 0;
          day = "Z" in d ? utcDate(newDate(d.y, 0, 1)).getUTCDay() : localDate(newDate(d.y, 0, 1)).getDay();
          d.m = 0;
          d.d = "W" in d ? (d.w + 6) % 7 + d.W * 7 - (day + 5) % 7 : d.w + d.U * 7 - (day + 6) % 7;
        }
        if ("Z" in d) {
          d.H += d.Z / 100 | 0;
          d.M += d.Z % 100;
          return utcDate(d);
        }
        return localDate(d);
      };
    }
    function parseSpecifier(d, specifier, string2, j) {
      var i = 0, n = specifier.length, m = string2.length, c2, parse;
      while (i < n) {
        if (j >= m) return -1;
        c2 = specifier.charCodeAt(i++);
        if (c2 === 37) {
          c2 = specifier.charAt(i++);
          parse = parses[c2 in pads ? specifier.charAt(i++) : c2];
          if (!parse || (j = parse(d, string2, j)) < 0) return -1;
        } else if (c2 != string2.charCodeAt(j++)) {
          return -1;
        }
      }
      return j;
    }
    function parsePeriod(d, string2, i) {
      var n = periodRe.exec(string2.slice(i));
      return n ? (d.p = periodLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseShortWeekday(d, string2, i) {
      var n = shortWeekdayRe.exec(string2.slice(i));
      return n ? (d.w = shortWeekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseWeekday(d, string2, i) {
      var n = weekdayRe.exec(string2.slice(i));
      return n ? (d.w = weekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseShortMonth(d, string2, i) {
      var n = shortMonthRe.exec(string2.slice(i));
      return n ? (d.m = shortMonthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseMonth(d, string2, i) {
      var n = monthRe.exec(string2.slice(i));
      return n ? (d.m = monthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
    }
    function parseLocaleDateTime(d, string2, i) {
      return parseSpecifier(d, locale_dateTime, string2, i);
    }
    function parseLocaleDate(d, string2, i) {
      return parseSpecifier(d, locale_date, string2, i);
    }
    function parseLocaleTime(d, string2, i) {
      return parseSpecifier(d, locale_time, string2, i);
    }
    function formatShortWeekday(d) {
      return locale_shortWeekdays[d.getDay()];
    }
    function formatWeekday(d) {
      return locale_weekdays[d.getDay()];
    }
    function formatShortMonth(d) {
      return locale_shortMonths[d.getMonth()];
    }
    function formatMonth(d) {
      return locale_months[d.getMonth()];
    }
    function formatPeriod(d) {
      return locale_periods[+(d.getHours() >= 12)];
    }
    function formatQuarter(d) {
      return 1 + ~~(d.getMonth() / 3);
    }
    function formatUTCShortWeekday(d) {
      return locale_shortWeekdays[d.getUTCDay()];
    }
    function formatUTCWeekday(d) {
      return locale_weekdays[d.getUTCDay()];
    }
    function formatUTCShortMonth(d) {
      return locale_shortMonths[d.getUTCMonth()];
    }
    function formatUTCMonth(d) {
      return locale_months[d.getUTCMonth()];
    }
    function formatUTCPeriod(d) {
      return locale_periods[+(d.getUTCHours() >= 12)];
    }
    function formatUTCQuarter(d) {
      return 1 + ~~(d.getUTCMonth() / 3);
    }
    return {
      format: function(specifier) {
        var f = newFormat(specifier += "", formats);
        f.toString = function() {
          return specifier;
        };
        return f;
      },
      parse: function(specifier) {
        var p = newParse(specifier += "", false);
        p.toString = function() {
          return specifier;
        };
        return p;
      },
      utcFormat: function(specifier) {
        var f = newFormat(specifier += "", utcFormats);
        f.toString = function() {
          return specifier;
        };
        return f;
      },
      utcParse: function(specifier) {
        var p = newParse(specifier += "", true);
        p.toString = function() {
          return specifier;
        };
        return p;
      }
    };
  }
  var pads = { "-": "", "_": " ", "0": "0" };
  var numberRe = /^\s*\d+/;
  var percentRe = /^%/;
  var requoteRe = /[\\^$*+?|[\]().{}]/g;
  function pad(value2, fill, width) {
    var sign2 = value2 < 0 ? "-" : "", string2 = (sign2 ? -value2 : value2) + "", length = string2.length;
    return sign2 + (length < width ? new Array(width - length + 1).join(fill) + string2 : string2);
  }
  function requote(s2) {
    return s2.replace(requoteRe, "\\$&");
  }
  function formatRe(names) {
    return new RegExp("^(?:" + names.map(requote).join("|") + ")", "i");
  }
  function formatLookup(names) {
    return new Map(names.map((name, i) => [name.toLowerCase(), i]));
  }
  function parseWeekdayNumberSunday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 1));
    return n ? (d.w = +n[0], i + n[0].length) : -1;
  }
  function parseWeekdayNumberMonday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 1));
    return n ? (d.u = +n[0], i + n[0].length) : -1;
  }
  function parseWeekNumberSunday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.U = +n[0], i + n[0].length) : -1;
  }
  function parseWeekNumberISO(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.V = +n[0], i + n[0].length) : -1;
  }
  function parseWeekNumberMonday(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.W = +n[0], i + n[0].length) : -1;
  }
  function parseFullYear(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 4));
    return n ? (d.y = +n[0], i + n[0].length) : -1;
  }
  function parseYear(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), i + n[0].length) : -1;
  }
  function parseZone(d, string2, i) {
    var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(string2.slice(i, i + 6));
    return n ? (d.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), i + n[0].length) : -1;
  }
  function parseQuarter(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 1));
    return n ? (d.q = n[0] * 3 - 3, i + n[0].length) : -1;
  }
  function parseMonthNumber(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.m = n[0] - 1, i + n[0].length) : -1;
  }
  function parseDayOfMonth(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.d = +n[0], i + n[0].length) : -1;
  }
  function parseDayOfYear(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 3));
    return n ? (d.m = 0, d.d = +n[0], i + n[0].length) : -1;
  }
  function parseHour24(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.H = +n[0], i + n[0].length) : -1;
  }
  function parseMinutes(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.M = +n[0], i + n[0].length) : -1;
  }
  function parseSeconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 2));
    return n ? (d.S = +n[0], i + n[0].length) : -1;
  }
  function parseMilliseconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 3));
    return n ? (d.L = +n[0], i + n[0].length) : -1;
  }
  function parseMicroseconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i, i + 6));
    return n ? (d.L = Math.floor(n[0] / 1e3), i + n[0].length) : -1;
  }
  function parseLiteralPercent(d, string2, i) {
    var n = percentRe.exec(string2.slice(i, i + 1));
    return n ? i + n[0].length : -1;
  }
  function parseUnixTimestamp(d, string2, i) {
    var n = numberRe.exec(string2.slice(i));
    return n ? (d.Q = +n[0], i + n[0].length) : -1;
  }
  function parseUnixTimestampSeconds(d, string2, i) {
    var n = numberRe.exec(string2.slice(i));
    return n ? (d.s = +n[0], i + n[0].length) : -1;
  }
  function formatDayOfMonth(d, p) {
    return pad(d.getDate(), p, 2);
  }
  function formatHour24(d, p) {
    return pad(d.getHours(), p, 2);
  }
  function formatHour12(d, p) {
    return pad(d.getHours() % 12 || 12, p, 2);
  }
  function formatDayOfYear(d, p) {
    return pad(1 + timeDay.count(timeYear(d), d), p, 3);
  }
  function formatMilliseconds(d, p) {
    return pad(d.getMilliseconds(), p, 3);
  }
  function formatMicroseconds(d, p) {
    return formatMilliseconds(d, p) + "000";
  }
  function formatMonthNumber(d, p) {
    return pad(d.getMonth() + 1, p, 2);
  }
  function formatMinutes(d, p) {
    return pad(d.getMinutes(), p, 2);
  }
  function formatSeconds(d, p) {
    return pad(d.getSeconds(), p, 2);
  }
  function formatWeekdayNumberMonday(d) {
    var day = d.getDay();
    return day === 0 ? 7 : day;
  }
  function formatWeekNumberSunday(d, p) {
    return pad(timeSunday.count(timeYear(d) - 1, d), p, 2);
  }
  function dISO(d) {
    var day = d.getDay();
    return day >= 4 || day === 0 ? timeThursday(d) : timeThursday.ceil(d);
  }
  function formatWeekNumberISO(d, p) {
    d = dISO(d);
    return pad(timeThursday.count(timeYear(d), d) + (timeYear(d).getDay() === 4), p, 2);
  }
  function formatWeekdayNumberSunday(d) {
    return d.getDay();
  }
  function formatWeekNumberMonday(d, p) {
    return pad(timeMonday.count(timeYear(d) - 1, d), p, 2);
  }
  function formatYear(d, p) {
    return pad(d.getFullYear() % 100, p, 2);
  }
  function formatYearISO(d, p) {
    d = dISO(d);
    return pad(d.getFullYear() % 100, p, 2);
  }
  function formatFullYear(d, p) {
    return pad(d.getFullYear() % 1e4, p, 4);
  }
  function formatFullYearISO(d, p) {
    var day = d.getDay();
    d = day >= 4 || day === 0 ? timeThursday(d) : timeThursday.ceil(d);
    return pad(d.getFullYear() % 1e4, p, 4);
  }
  function formatZone(d) {
    var z = d.getTimezoneOffset();
    return (z > 0 ? "-" : (z *= -1, "+")) + pad(z / 60 | 0, "0", 2) + pad(z % 60, "0", 2);
  }
  function formatUTCDayOfMonth(d, p) {
    return pad(d.getUTCDate(), p, 2);
  }
  function formatUTCHour24(d, p) {
    return pad(d.getUTCHours(), p, 2);
  }
  function formatUTCHour12(d, p) {
    return pad(d.getUTCHours() % 12 || 12, p, 2);
  }
  function formatUTCDayOfYear(d, p) {
    return pad(1 + utcDay.count(utcYear(d), d), p, 3);
  }
  function formatUTCMilliseconds(d, p) {
    return pad(d.getUTCMilliseconds(), p, 3);
  }
  function formatUTCMicroseconds(d, p) {
    return formatUTCMilliseconds(d, p) + "000";
  }
  function formatUTCMonthNumber(d, p) {
    return pad(d.getUTCMonth() + 1, p, 2);
  }
  function formatUTCMinutes(d, p) {
    return pad(d.getUTCMinutes(), p, 2);
  }
  function formatUTCSeconds(d, p) {
    return pad(d.getUTCSeconds(), p, 2);
  }
  function formatUTCWeekdayNumberMonday(d) {
    var dow = d.getUTCDay();
    return dow === 0 ? 7 : dow;
  }
  function formatUTCWeekNumberSunday(d, p) {
    return pad(utcSunday.count(utcYear(d) - 1, d), p, 2);
  }
  function UTCdISO(d) {
    var day = d.getUTCDay();
    return day >= 4 || day === 0 ? utcThursday(d) : utcThursday.ceil(d);
  }
  function formatUTCWeekNumberISO(d, p) {
    d = UTCdISO(d);
    return pad(utcThursday.count(utcYear(d), d) + (utcYear(d).getUTCDay() === 4), p, 2);
  }
  function formatUTCWeekdayNumberSunday(d) {
    return d.getUTCDay();
  }
  function formatUTCWeekNumberMonday(d, p) {
    return pad(utcMonday.count(utcYear(d) - 1, d), p, 2);
  }
  function formatUTCYear(d, p) {
    return pad(d.getUTCFullYear() % 100, p, 2);
  }
  function formatUTCYearISO(d, p) {
    d = UTCdISO(d);
    return pad(d.getUTCFullYear() % 100, p, 2);
  }
  function formatUTCFullYear(d, p) {
    return pad(d.getUTCFullYear() % 1e4, p, 4);
  }
  function formatUTCFullYearISO(d, p) {
    var day = d.getUTCDay();
    d = day >= 4 || day === 0 ? utcThursday(d) : utcThursday.ceil(d);
    return pad(d.getUTCFullYear() % 1e4, p, 4);
  }
  function formatUTCZone() {
    return "+0000";
  }
  function formatLiteralPercent() {
    return "%";
  }
  function formatUnixTimestamp(d) {
    return +d;
  }
  function formatUnixTimestampSeconds(d) {
    return Math.floor(+d / 1e3);
  }
  var locale2;
  var timeFormat;
  var timeParse;
  var utcFormat;
  var utcParse;
  defaultLocale2({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: ["AM", "PM"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  });
  function defaultLocale2(definition) {
    locale2 = formatLocale2(definition);
    timeFormat = locale2.format;
    timeParse = locale2.parse;
    utcFormat = locale2.utcFormat;
    utcParse = locale2.utcParse;
    return locale2;
  }
  var isoSpecifier = "%Y-%m-%dT%H:%M:%S.%LZ";
  function formatIsoNative(date3) {
    return date3.toISOString();
  }
  var formatIso = Date.prototype.toISOString ? formatIsoNative : utcFormat(isoSpecifier);
  function parseIsoNative(string2) {
    var date3 = new Date(string2);
    return isNaN(date3) ? null : date3;
  }
  var parseIso = +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? parseIsoNative : utcParse(isoSpecifier);

  // configs/task-deps/node_modules/d3-scale/dist/d3-scale.mjs
  function initRange(domain, range4) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(domain);
        break;
      default:
        this.range(range4).domain(domain);
        break;
    }
    return this;
  }
  function initInterpolator(domain, interpolator) {
    switch (arguments.length) {
      case 0:
        break;
      case 1: {
        if (typeof domain === "function") this.interpolator(domain);
        else this.range(domain);
        break;
      }
      default: {
        this.domain(domain);
        if (typeof interpolator === "function") this.interpolator(interpolator);
        else this.range(interpolator);
        break;
      }
    }
    return this;
  }
  var implicit = Symbol("implicit");
  function ordinal() {
    var index = new InternMap(), domain = [], range4 = [], unknown = implicit;
    function scale(d) {
      let i = index.get(d);
      if (i === void 0) {
        if (unknown !== implicit) return unknown;
        index.set(d, i = domain.push(d) - 1);
      }
      return range4[i % range4.length];
    }
    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [], index = new InternMap();
      for (const value2 of _) {
        if (index.has(value2)) continue;
        index.set(value2, domain.push(value2) - 1);
      }
      return scale;
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), scale) : range4.slice();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return ordinal(domain, range4).unknown(unknown);
    };
    initRange.apply(scale, arguments);
    return scale;
  }
  function band() {
    var scale = ordinal().unknown(void 0), domain = scale.domain, ordinalRange = scale.range, r0 = 0, r1 = 1, step2, bandwidth, round2 = false, paddingInner = 0, paddingOuter = 0, align = 0.5;
    delete scale.unknown;
    function rescale() {
      var n = domain().length, reverse2 = r1 < r0, start = reverse2 ? r1 : r0, stop = reverse2 ? r0 : r1;
      step2 = (stop - start) / Math.max(1, n - paddingInner + paddingOuter * 2);
      if (round2) step2 = Math.floor(step2);
      start += (stop - start - step2 * (n - paddingInner)) * align;
      bandwidth = step2 * (1 - paddingInner);
      if (round2) start = Math.round(start), bandwidth = Math.round(bandwidth);
      var values = range2(n).map(function(i) {
        return start + step2 * i;
      });
      return ordinalRange(reverse2 ? values.reverse() : values);
    }
    scale.domain = function(_) {
      return arguments.length ? (domain(_), rescale()) : domain();
    };
    scale.range = function(_) {
      return arguments.length ? ([r0, r1] = _, r0 = +r0, r1 = +r1, rescale()) : [r0, r1];
    };
    scale.rangeRound = function(_) {
      return [r0, r1] = _, r0 = +r0, r1 = +r1, round2 = true, rescale();
    };
    scale.bandwidth = function() {
      return bandwidth;
    };
    scale.step = function() {
      return step2;
    };
    scale.round = function(_) {
      return arguments.length ? (round2 = !!_, rescale()) : round2;
    };
    scale.padding = function(_) {
      return arguments.length ? (paddingInner = Math.min(1, paddingOuter = +_), rescale()) : paddingInner;
    };
    scale.paddingInner = function(_) {
      return arguments.length ? (paddingInner = Math.min(1, _), rescale()) : paddingInner;
    };
    scale.paddingOuter = function(_) {
      return arguments.length ? (paddingOuter = +_, rescale()) : paddingOuter;
    };
    scale.align = function(_) {
      return arguments.length ? (align = Math.max(0, Math.min(1, _)), rescale()) : align;
    };
    scale.copy = function() {
      return band(domain(), [r0, r1]).round(round2).paddingInner(paddingInner).paddingOuter(paddingOuter).align(align);
    };
    return initRange.apply(rescale(), arguments);
  }
  function pointish(scale) {
    var copy2 = scale.copy;
    scale.padding = scale.paddingOuter;
    delete scale.paddingInner;
    delete scale.paddingOuter;
    scale.copy = function() {
      return pointish(copy2());
    };
    return scale;
  }
  function point2() {
    return pointish(band.apply(null, arguments).paddingInner(1));
  }
  function constants(x2) {
    return function() {
      return x2;
    };
  }
  function number$1(x2) {
    return +x2;
  }
  var unit = [0, 1];
  function identity$1(x2) {
    return x2;
  }
  function normalize(a2, b) {
    return (b -= a2 = +a2) ? function(x2) {
      return (x2 - a2) / b;
    } : constants(isNaN(b) ? NaN : 0.5);
  }
  function clamper(a2, b) {
    var t;
    if (a2 > b) t = a2, a2 = b, b = t;
    return function(x2) {
      return Math.max(a2, Math.min(b, x2));
    };
  }
  function bimap(domain, range4, interpolate) {
    var d0 = domain[0], d1 = domain[1], r0 = range4[0], r1 = range4[1];
    if (d1 < d0) d0 = normalize(d1, d0), r0 = interpolate(r1, r0);
    else d0 = normalize(d0, d1), r0 = interpolate(r0, r1);
    return function(x2) {
      return r0(d0(x2));
    };
  }
  function polymap(domain, range4, interpolate) {
    var j = Math.min(domain.length, range4.length) - 1, d = new Array(j), r2 = new Array(j), i = -1;
    if (domain[j] < domain[0]) {
      domain = domain.slice().reverse();
      range4 = range4.slice().reverse();
    }
    while (++i < j) {
      d[i] = normalize(domain[i], domain[i + 1]);
      r2[i] = interpolate(range4[i], range4[i + 1]);
    }
    return function(x2) {
      var i2 = bisectRight(domain, x2, 1, j) - 1;
      return r2[i2](d[i2](x2));
    };
  }
  function copy$1(source, target) {
    return target.domain(source.domain()).range(source.range()).interpolate(source.interpolate()).clamp(source.clamp()).unknown(source.unknown());
  }
  function transformer$2() {
    var domain = unit, range4 = unit, interpolate$1 = value, transform, untransform, unknown, clamp = identity$1, piecewise2, output, input;
    function rescale() {
      var n = Math.min(domain.length, range4.length);
      if (clamp !== identity$1) clamp = clamper(domain[0], domain[n - 1]);
      piecewise2 = n > 2 ? polymap : bimap;
      output = input = null;
      return scale;
    }
    function scale(x2) {
      return x2 == null || isNaN(x2 = +x2) ? unknown : (output || (output = piecewise2(domain.map(transform), range4, interpolate$1)))(transform(clamp(x2)));
    }
    scale.invert = function(y2) {
      return clamp(untransform((input || (input = piecewise2(range4, domain.map(transform), number2)))(y2)));
    };
    scale.domain = function(_) {
      return arguments.length ? (domain = Array.from(_, number$1), rescale()) : domain.slice();
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), rescale()) : range4.slice();
    };
    scale.rangeRound = function(_) {
      return range4 = Array.from(_), interpolate$1 = round, rescale();
    };
    scale.clamp = function(_) {
      return arguments.length ? (clamp = _ ? true : identity$1, rescale()) : clamp !== identity$1;
    };
    scale.interpolate = function(_) {
      return arguments.length ? (interpolate$1 = _, rescale()) : interpolate$1;
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    return function(t, u) {
      transform = t, untransform = u;
      return rescale();
    };
  }
  function continuous() {
    return transformer$2()(identity$1, identity$1);
  }
  function tickFormat(start, stop, count, specifier) {
    var step2 = tickStep(start, stop, count), precision;
    specifier = formatSpecifier(specifier == null ? ",f" : specifier);
    switch (specifier.type) {
      case "s": {
        var value2 = Math.max(Math.abs(start), Math.abs(stop));
        if (specifier.precision == null && !isNaN(precision = precisionPrefix(step2, value2))) specifier.precision = precision;
        return formatPrefix(specifier, value2);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        if (specifier.precision == null && !isNaN(precision = precisionRound(step2, Math.max(Math.abs(start), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
        break;
      }
      case "f":
      case "%": {
        if (specifier.precision == null && !isNaN(precision = precisionFixed(step2))) specifier.precision = precision - (specifier.type === "%") * 2;
        break;
      }
    }
    return format(specifier);
  }
  function linearish(scale) {
    var domain = scale.domain;
    scale.ticks = function(count) {
      var d = domain();
      return ticks(d[0], d[d.length - 1], count == null ? 10 : count);
    };
    scale.tickFormat = function(count, specifier) {
      var d = domain();
      return tickFormat(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
    };
    scale.nice = function(count) {
      if (count == null) count = 10;
      var d = domain();
      var i0 = 0;
      var i1 = d.length - 1;
      var start = d[i0];
      var stop = d[i1];
      var prestep;
      var step2;
      var maxIter = 10;
      if (stop < start) {
        step2 = start, start = stop, stop = step2;
        step2 = i0, i0 = i1, i1 = step2;
      }
      while (maxIter-- > 0) {
        step2 = tickIncrement(start, stop, count);
        if (step2 === prestep) {
          d[i0] = start;
          d[i1] = stop;
          return domain(d);
        } else if (step2 > 0) {
          start = Math.floor(start / step2) * step2;
          stop = Math.ceil(stop / step2) * step2;
        } else if (step2 < 0) {
          start = Math.ceil(start * step2) / step2;
          stop = Math.floor(stop * step2) / step2;
        } else {
          break;
        }
        prestep = step2;
      }
      return scale;
    };
    return scale;
  }
  function linear2() {
    var scale = continuous();
    scale.copy = function() {
      return copy$1(scale, linear2());
    };
    initRange.apply(scale, arguments);
    return linearish(scale);
  }
  function identity4(domain) {
    var unknown;
    function scale(x2) {
      return x2 == null || isNaN(x2 = +x2) ? unknown : x2;
    }
    scale.invert = scale;
    scale.domain = scale.range = function(_) {
      return arguments.length ? (domain = Array.from(_, number$1), scale) : domain.slice();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return identity4(domain).unknown(unknown);
    };
    domain = arguments.length ? Array.from(domain, number$1) : [0, 1];
    return linearish(scale);
  }
  function nice(domain, interval) {
    domain = domain.slice();
    var i0 = 0, i1 = domain.length - 1, x0 = domain[i0], x1 = domain[i1], t;
    if (x1 < x0) {
      t = i0, i0 = i1, i1 = t;
      t = x0, x0 = x1, x1 = t;
    }
    domain[i0] = interval.floor(x0);
    domain[i1] = interval.ceil(x1);
    return domain;
  }
  function transformLog(x2) {
    return Math.log(x2);
  }
  function transformExp(x2) {
    return Math.exp(x2);
  }
  function transformLogn(x2) {
    return -Math.log(-x2);
  }
  function transformExpn(x2) {
    return -Math.exp(-x2);
  }
  function pow10(x2) {
    return isFinite(x2) ? +("1e" + x2) : x2 < 0 ? 0 : x2;
  }
  function powp(base) {
    return base === 10 ? pow10 : base === Math.E ? Math.exp : (x2) => Math.pow(base, x2);
  }
  function logp(base) {
    return base === Math.E ? Math.log : base === 10 && Math.log10 || base === 2 && Math.log2 || (base = Math.log(base), (x2) => Math.log(x2) / base);
  }
  function reflect(f) {
    return (x2, k2) => -f(-x2, k2);
  }
  function loggish(transform) {
    const scale = transform(transformLog, transformExp);
    const domain = scale.domain;
    let base = 10;
    let logs;
    let pows;
    function rescale() {
      logs = logp(base), pows = powp(base);
      if (domain()[0] < 0) {
        logs = reflect(logs), pows = reflect(pows);
        transform(transformLogn, transformExpn);
      } else {
        transform(transformLog, transformExp);
      }
      return scale;
    }
    scale.base = function(_) {
      return arguments.length ? (base = +_, rescale()) : base;
    };
    scale.domain = function(_) {
      return arguments.length ? (domain(_), rescale()) : domain();
    };
    scale.ticks = (count) => {
      const d = domain();
      let u = d[0];
      let v = d[d.length - 1];
      const r2 = v < u;
      if (r2) [u, v] = [v, u];
      let i = logs(u);
      let j = logs(v);
      let k2;
      let t;
      const n = count == null ? 10 : +count;
      let z = [];
      if (!(base % 1) && j - i < n) {
        i = Math.floor(i), j = Math.ceil(j);
        if (u > 0) for (; i <= j; ++i) {
          for (k2 = 1; k2 < base; ++k2) {
            t = i < 0 ? k2 / pows(-i) : k2 * pows(i);
            if (t < u) continue;
            if (t > v) break;
            z.push(t);
          }
        }
        else for (; i <= j; ++i) {
          for (k2 = base - 1; k2 >= 1; --k2) {
            t = i > 0 ? k2 / pows(-i) : k2 * pows(i);
            if (t < u) continue;
            if (t > v) break;
            z.push(t);
          }
        }
        if (z.length * 2 < n) z = ticks(u, v, n);
      } else {
        z = ticks(i, j, Math.min(j - i, n)).map(pows);
      }
      return r2 ? z.reverse() : z;
    };
    scale.tickFormat = (count, specifier) => {
      if (count == null) count = 10;
      if (specifier == null) specifier = base === 10 ? "s" : ",";
      if (typeof specifier !== "function") {
        if (!(base % 1) && (specifier = formatSpecifier(specifier)).precision == null) specifier.trim = true;
        specifier = format(specifier);
      }
      if (count === Infinity) return specifier;
      const k2 = Math.max(1, base * count / scale.ticks().length);
      return (d) => {
        let i = d / pows(Math.round(logs(d)));
        if (i * base < base - 0.5) i *= base;
        return i <= k2 ? specifier(d) : "";
      };
    };
    scale.nice = () => {
      return domain(nice(domain(), {
        floor: (x2) => pows(Math.floor(logs(x2))),
        ceil: (x2) => pows(Math.ceil(logs(x2)))
      }));
    };
    return scale;
  }
  function log() {
    const scale = loggish(transformer$2()).domain([1, 10]);
    scale.copy = () => copy$1(scale, log()).base(scale.base());
    initRange.apply(scale, arguments);
    return scale;
  }
  function transformSymlog(c2) {
    return function(x2) {
      return Math.sign(x2) * Math.log1p(Math.abs(x2 / c2));
    };
  }
  function transformSymexp(c2) {
    return function(x2) {
      return Math.sign(x2) * Math.expm1(Math.abs(x2)) * c2;
    };
  }
  function symlogish(transform) {
    var c2 = 1, scale = transform(transformSymlog(c2), transformSymexp(c2));
    scale.constant = function(_) {
      return arguments.length ? transform(transformSymlog(c2 = +_), transformSymexp(c2)) : c2;
    };
    return linearish(scale);
  }
  function symlog() {
    var scale = symlogish(transformer$2());
    scale.copy = function() {
      return copy$1(scale, symlog()).constant(scale.constant());
    };
    return initRange.apply(scale, arguments);
  }
  function transformPow(exponent2) {
    return function(x2) {
      return x2 < 0 ? -Math.pow(-x2, exponent2) : Math.pow(x2, exponent2);
    };
  }
  function transformSqrt(x2) {
    return x2 < 0 ? -Math.sqrt(-x2) : Math.sqrt(x2);
  }
  function transformSquare(x2) {
    return x2 < 0 ? -x2 * x2 : x2 * x2;
  }
  function powish(transform) {
    var scale = transform(identity$1, identity$1), exponent2 = 1;
    function rescale() {
      return exponent2 === 1 ? transform(identity$1, identity$1) : exponent2 === 0.5 ? transform(transformSqrt, transformSquare) : transform(transformPow(exponent2), transformPow(1 / exponent2));
    }
    scale.exponent = function(_) {
      return arguments.length ? (exponent2 = +_, rescale()) : exponent2;
    };
    return linearish(scale);
  }
  function pow() {
    var scale = powish(transformer$2());
    scale.copy = function() {
      return copy$1(scale, pow()).exponent(scale.exponent());
    };
    initRange.apply(scale, arguments);
    return scale;
  }
  function sqrt2() {
    return pow.apply(null, arguments).exponent(0.5);
  }
  function square2(x2) {
    return Math.sign(x2) * x2 * x2;
  }
  function unsquare(x2) {
    return Math.sign(x2) * Math.sqrt(Math.abs(x2));
  }
  function radial() {
    var squared = continuous(), range4 = [0, 1], round2 = false, unknown;
    function scale(x2) {
      var y2 = unsquare(squared(x2));
      return isNaN(y2) ? unknown : round2 ? Math.round(y2) : y2;
    }
    scale.invert = function(y2) {
      return squared.invert(square2(y2));
    };
    scale.domain = function(_) {
      return arguments.length ? (squared.domain(_), scale) : squared.domain();
    };
    scale.range = function(_) {
      return arguments.length ? (squared.range((range4 = Array.from(_, number$1)).map(square2)), scale) : range4.slice();
    };
    scale.rangeRound = function(_) {
      return scale.range(_).round(true);
    };
    scale.round = function(_) {
      return arguments.length ? (round2 = !!_, scale) : round2;
    };
    scale.clamp = function(_) {
      return arguments.length ? (squared.clamp(_), scale) : squared.clamp();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return radial(squared.domain(), range4).round(round2).clamp(squared.clamp()).unknown(unknown);
    };
    initRange.apply(scale, arguments);
    return linearish(scale);
  }
  function quantile2() {
    var domain = [], range4 = [], thresholds = [], unknown;
    function rescale() {
      var i = 0, n = Math.max(1, range4.length);
      thresholds = new Array(n - 1);
      while (++i < n) thresholds[i - 1] = quantileSorted(domain, i / n);
      return scale;
    }
    function scale(x2) {
      return x2 == null || isNaN(x2 = +x2) ? unknown : range4[bisectRight(thresholds, x2)];
    }
    scale.invertExtent = function(y2) {
      var i = range4.indexOf(y2);
      return i < 0 ? [NaN, NaN] : [
        i > 0 ? thresholds[i - 1] : domain[0],
        i < thresholds.length ? thresholds[i] : domain[domain.length - 1]
      ];
    };
    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [];
      for (let d of _) if (d != null && !isNaN(d = +d)) domain.push(d);
      domain.sort(ascending);
      return rescale();
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), rescale()) : range4.slice();
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.quantiles = function() {
      return thresholds.slice();
    };
    scale.copy = function() {
      return quantile2().domain(domain).range(range4).unknown(unknown);
    };
    return initRange.apply(scale, arguments);
  }
  function quantize() {
    var x0 = 0, x1 = 1, n = 1, domain = [0.5], range4 = [0, 1], unknown;
    function scale(x2) {
      return x2 != null && x2 <= x2 ? range4[bisectRight(domain, x2, 0, n)] : unknown;
    }
    function rescale() {
      var i = -1;
      domain = new Array(n);
      while (++i < n) domain[i] = ((i + 1) * x1 - (i - n) * x0) / (n + 1);
      return scale;
    }
    scale.domain = function(_) {
      return arguments.length ? ([x0, x1] = _, x0 = +x0, x1 = +x1, rescale()) : [x0, x1];
    };
    scale.range = function(_) {
      return arguments.length ? (n = (range4 = Array.from(_)).length - 1, rescale()) : range4.slice();
    };
    scale.invertExtent = function(y2) {
      var i = range4.indexOf(y2);
      return i < 0 ? [NaN, NaN] : i < 1 ? [x0, domain[0]] : i >= n ? [domain[n - 1], x1] : [domain[i - 1], domain[i]];
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : scale;
    };
    scale.thresholds = function() {
      return domain.slice();
    };
    scale.copy = function() {
      return quantize().domain([x0, x1]).range(range4).unknown(unknown);
    };
    return initRange.apply(linearish(scale), arguments);
  }
  function threshold() {
    var domain = [0.5], range4 = [0, 1], unknown, n = 1;
    function scale(x2) {
      return x2 != null && x2 <= x2 ? range4[bisectRight(domain, x2, 0, n)] : unknown;
    }
    scale.domain = function(_) {
      return arguments.length ? (domain = Array.from(_), n = Math.min(domain.length, range4.length - 1), scale) : domain.slice();
    };
    scale.range = function(_) {
      return arguments.length ? (range4 = Array.from(_), n = Math.min(domain.length, range4.length - 1), scale) : range4.slice();
    };
    scale.invertExtent = function(y2) {
      var i = range4.indexOf(y2);
      return [domain[i - 1], domain[i]];
    };
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    scale.copy = function() {
      return threshold().domain(domain).range(range4).unknown(unknown);
    };
    return initRange.apply(scale, arguments);
  }
  function date2(t) {
    return new Date(t);
  }
  function number3(t) {
    return t instanceof Date ? +t : Math.round(t);
  }
  function calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2) {
    var scale = continuous(), invert = scale.invert, domain = scale.domain;
    var formatMillisecond = format2(".%L"), formatSecond = format2(":%S"), formatMinute = format2("%I:%M"), formatHour = format2("%I %p"), formatDay = format2("%a %d"), formatWeek = format2("%b %d"), formatMonth = format2("%B"), formatYear2 = format2("%Y");
    function tickFormat2(date3) {
      return (second2(date3) < date3 ? formatMillisecond : minute(date3) < date3 ? formatSecond : hour(date3) < date3 ? formatMinute : day(date3) < date3 ? formatHour : month(date3) < date3 ? week(date3) < date3 ? formatDay : formatWeek : year(date3) < date3 ? formatMonth : formatYear2)(date3);
    }
    scale.invert = function(y2) {
      return new Date(Math.round(invert(y2)));
    };
    scale.domain = function(_) {
      return arguments.length ? domain(Array.from(_, number3)) : domain().map(date2);
    };
    scale.ticks = function(interval) {
      var d = domain();
      return ticks2(d[0], d[d.length - 1], interval == null ? 10 : interval);
    };
    scale.tickFormat = function(count, specifier) {
      return specifier == null ? tickFormat2 : format2(specifier);
    };
    scale.nice = function(interval) {
      var d = domain();
      if (!interval || typeof interval.range !== "function") interval = tickInterval(d[0], d[d.length - 1], interval == null ? 10 : interval);
      return interval ? domain(nice(d, interval)) : scale;
    };
    scale.copy = function() {
      return copy$1(scale, calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2));
    };
    return scale;
  }
  function time() {
    return initRange.apply(calendar(timeTicks, timeTickInterval, timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute, second, timeFormat).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
  }
  function utcTime() {
    return initRange.apply(calendar(utcTicks, utcTickInterval, utcYear, utcMonth, utcSunday, utcDay, utcHour, utcMinute, second, utcFormat).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
  }
  function transformer$1() {
    var x0 = 0, x1 = 1, t03, t13, k10, transform, interpolator = identity$1, clamp = false, unknown;
    function scale(x2) {
      return x2 == null || isNaN(x2 = +x2) ? unknown : interpolator(k10 === 0 ? 0.5 : (x2 = (transform(x2) - t03) * k10, clamp ? Math.max(0, Math.min(1, x2)) : x2));
    }
    scale.domain = function(_) {
      return arguments.length ? ([x0, x1] = _, t03 = transform(x0 = +x0), t13 = transform(x1 = +x1), k10 = t03 === t13 ? 0 : 1 / (t13 - t03), scale) : [x0, x1];
    };
    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, scale) : clamp;
    };
    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };
    function range4(interpolate) {
      return function(_) {
        var r0, r1;
        return arguments.length ? ([r0, r1] = _, interpolator = interpolate(r0, r1), scale) : [interpolator(0), interpolator(1)];
      };
    }
    scale.range = range4(value);
    scale.rangeRound = range4(round);
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    return function(t) {
      transform = t, t03 = t(x0), t13 = t(x1), k10 = t03 === t13 ? 0 : 1 / (t13 - t03);
      return scale;
    };
  }
  function copy(source, target) {
    return target.domain(source.domain()).interpolator(source.interpolator()).clamp(source.clamp()).unknown(source.unknown());
  }
  function sequential() {
    var scale = linearish(transformer$1()(identity$1));
    scale.copy = function() {
      return copy(scale, sequential());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialLog() {
    var scale = loggish(transformer$1()).domain([1, 10]);
    scale.copy = function() {
      return copy(scale, sequentialLog()).base(scale.base());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialSymlog() {
    var scale = symlogish(transformer$1());
    scale.copy = function() {
      return copy(scale, sequentialSymlog()).constant(scale.constant());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialPow() {
    var scale = powish(transformer$1());
    scale.copy = function() {
      return copy(scale, sequentialPow()).exponent(scale.exponent());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function sequentialSqrt() {
    return sequentialPow.apply(null, arguments).exponent(0.5);
  }
  function sequentialQuantile() {
    var domain = [], interpolator = identity$1;
    function scale(x2) {
      if (x2 != null && !isNaN(x2 = +x2)) return interpolator((bisectRight(domain, x2, 1) - 1) / (domain.length - 1));
    }
    scale.domain = function(_) {
      if (!arguments.length) return domain.slice();
      domain = [];
      for (let d of _) if (d != null && !isNaN(d = +d)) domain.push(d);
      domain.sort(ascending);
      return scale;
    };
    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };
    scale.range = function() {
      return domain.map((d, i) => interpolator(i / (domain.length - 1)));
    };
    scale.quantiles = function(n) {
      return Array.from({ length: n + 1 }, (_, i) => quantile(domain, i / n));
    };
    scale.copy = function() {
      return sequentialQuantile(interpolator).domain(domain);
    };
    return initInterpolator.apply(scale, arguments);
  }
  function transformer() {
    var x0 = 0, x1 = 0.5, x2 = 1, s2 = 1, t03, t13, t22, k10, k21, interpolator = identity$1, transform, clamp = false, unknown;
    function scale(x3) {
      return x3 == null || isNaN(x3 = +x3) ? unknown : (x3 = 0.5 + ((x3 = +transform(x3)) - t13) * (s2 * x3 < s2 * t13 ? k10 : k21), interpolator(clamp ? Math.max(0, Math.min(1, x3)) : x3));
    }
    scale.domain = function(_) {
      return arguments.length ? ([x0, x1, x2] = _, t03 = transform(x0 = +x0), t13 = transform(x1 = +x1), t22 = transform(x2 = +x2), k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03), k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13), s2 = t13 < t03 ? -1 : 1, scale) : [x0, x1, x2];
    };
    scale.clamp = function(_) {
      return arguments.length ? (clamp = !!_, scale) : clamp;
    };
    scale.interpolator = function(_) {
      return arguments.length ? (interpolator = _, scale) : interpolator;
    };
    function range4(interpolate) {
      return function(_) {
        var r0, r1, r2;
        return arguments.length ? ([r0, r1, r2] = _, interpolator = piecewise(interpolate, [r0, r1, r2]), scale) : [interpolator(0), interpolator(0.5), interpolator(1)];
      };
    }
    scale.range = range4(value);
    scale.rangeRound = range4(round);
    scale.unknown = function(_) {
      return arguments.length ? (unknown = _, scale) : unknown;
    };
    return function(t) {
      transform = t, t03 = t(x0), t13 = t(x1), t22 = t(x2), k10 = t03 === t13 ? 0 : 0.5 / (t13 - t03), k21 = t13 === t22 ? 0 : 0.5 / (t22 - t13), s2 = t13 < t03 ? -1 : 1;
      return scale;
    };
  }
  function diverging() {
    var scale = linearish(transformer()(identity$1));
    scale.copy = function() {
      return copy(scale, diverging());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingLog() {
    var scale = loggish(transformer()).domain([0.1, 1, 10]);
    scale.copy = function() {
      return copy(scale, divergingLog()).base(scale.base());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingSymlog() {
    var scale = symlogish(transformer());
    scale.copy = function() {
      return copy(scale, divergingSymlog()).constant(scale.constant());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingPow() {
    var scale = powish(transformer());
    scale.copy = function() {
      return copy(scale, divergingPow()).exponent(scale.exponent());
    };
    return initInterpolator.apply(scale, arguments);
  }
  function divergingSqrt() {
    return divergingPow.apply(null, arguments).exponent(0.5);
  }

  // .local/recharts-baseline/src/state/selectors/dataSelectors.ts
  var selectChartDataWithIndexes = (state) => state.chartData;
  var selectChartDataAndAlwaysIgnoreIndexes = createSelector(
    [selectChartDataWithIndexes],
    (dataState) => {
      const dataEndIndex = dataState.chartData != null ? dataState.chartData.length - 1 : 0;
      return {
        chartData: dataState.chartData,
        computedData: dataState.computedData,
        dataEndIndex,
        dataStartIndex: 0
      };
    }
  );
  var selectChartDataWithIndexesIfNotInPanorama = (state, _xAxisId, _yAxisId, isPanorama) => {
    if (isPanorama) {
      return selectChartDataAndAlwaysIgnoreIndexes(state);
    }
    return selectChartDataWithIndexes(state);
  };

  // .local/recharts-baseline/src/util/isDomainSpecifiedByUser.ts
  function isWellFormedNumberDomain(v) {
    if (Array.isArray(v) && v.length === 2) {
      const [min2, max2] = v;
      if (isWellBehavedNumber(min2) && isWellBehavedNumber(max2)) {
        return true;
      }
    }
    return false;
  }
  function extendDomain(providedDomain, boundaryDomain, allowDataOverflow) {
    if (allowDataOverflow) {
      return providedDomain;
    }
    return [Math.min(providedDomain[0], boundaryDomain[0]), Math.max(providedDomain[1], boundaryDomain[1])];
  }
  function numericalDomainSpecifiedWithoutRequiringData(userDomain, allowDataOverflow) {
    if (!allowDataOverflow) {
      return void 0;
    }
    if (typeof userDomain === "function") {
      return void 0;
    }
    if (Array.isArray(userDomain) && userDomain.length === 2) {
      const [providedMin, providedMax] = userDomain;
      let finalMin, finalMax;
      if (isWellBehavedNumber(providedMin)) {
        finalMin = providedMin;
      } else if (typeof providedMin === "function") {
        return void 0;
      }
      if (isWellBehavedNumber(providedMax)) {
        finalMax = providedMax;
      } else if (typeof providedMax === "function") {
        return void 0;
      }
      const candidate = [finalMin, finalMax];
      if (isWellFormedNumberDomain(candidate)) {
        return candidate;
      }
    }
    return void 0;
  }
  function parseNumericalUserDomain(userDomain, dataDomain, allowDataOverflow) {
    if (!allowDataOverflow && dataDomain == null) {
      return void 0;
    }
    if (typeof userDomain === "function" && dataDomain != null) {
      try {
        const result = userDomain(dataDomain, allowDataOverflow);
        if (isWellFormedNumberDomain(result)) {
          return extendDomain(result, dataDomain, allowDataOverflow);
        }
      } catch {
      }
    }
    if (Array.isArray(userDomain) && userDomain.length === 2) {
      const [providedMin, providedMax] = userDomain;
      let finalMin, finalMax;
      if (providedMin === "auto") {
        if (dataDomain != null) {
          finalMin = Math.min(...dataDomain);
        }
      } else if (isNumber(providedMin)) {
        finalMin = providedMin;
      } else if (typeof providedMin === "function") {
        try {
          if (dataDomain != null) {
            finalMin = providedMin(dataDomain?.[0]);
          }
        } catch {
        }
      } else if (typeof providedMin === "string" && MIN_VALUE_REG.test(providedMin)) {
        const match = MIN_VALUE_REG.exec(providedMin);
        if (match == null || dataDomain == null) {
          finalMin = void 0;
        } else {
          const value2 = +match[1];
          finalMin = dataDomain[0] - value2;
        }
      } else {
        finalMin = dataDomain?.[0];
      }
      if (providedMax === "auto") {
        if (dataDomain != null) {
          finalMax = Math.max(...dataDomain);
        }
      } else if (isNumber(providedMax)) {
        finalMax = providedMax;
      } else if (typeof providedMax === "function") {
        try {
          if (dataDomain != null) {
            finalMax = providedMax(dataDomain?.[1]);
          }
        } catch {
        }
      } else if (typeof providedMax === "string" && MAX_VALUE_REG.test(providedMax)) {
        const match = MAX_VALUE_REG.exec(providedMax);
        if (match == null || dataDomain == null) {
          finalMax = void 0;
        } else {
          const value2 = +match[1];
          finalMax = dataDomain[1] + value2;
        }
      } else {
        finalMax = dataDomain?.[1];
      }
      const candidate = [finalMin, finalMax];
      if (isWellFormedNumberDomain(candidate)) {
        if (dataDomain == null) {
          return candidate;
        }
        return extendDomain(candidate, dataDomain, allowDataOverflow);
      }
    }
    return void 0;
  }

  // .local/recharts-baseline/src/util/scale/getNiceTickValues.ts
  var import_decimal2 = __toESM(require_decimal());

  // .local/recharts-baseline/src/util/scale/util/utils.ts
  var identity5 = (i) => i;
  var PLACE_HOLDER = {
    "@@functional/placeholder": true
  };
  var isPlaceHolder = (val) => val === PLACE_HOLDER;
  var curry0 = (fn) => function _curried(...args) {
    if (args.length === 0 || args.length === 1 && isPlaceHolder(args[0])) {
      return _curried;
    }
    return fn(...args);
  };
  var curryN = (n, fn) => {
    if (n === 1) {
      return fn;
    }
    return curry0((...args) => {
      const argsLength = args.filter((arg) => arg !== PLACE_HOLDER).length;
      if (argsLength >= n) {
        return fn(...args);
      }
      return curryN(
        n - argsLength,
        curry0((...restArgs) => {
          const newArgs = args.map((arg) => isPlaceHolder(arg) ? restArgs.shift() : arg);
          return fn(...newArgs, ...restArgs);
        })
      );
    });
  };
  var curry = (fn) => curryN(fn.length, fn);
  var range3 = (begin, end) => {
    const arr = [];
    for (let i = begin; i < end; ++i) {
      arr[i - begin] = i;
    }
    return arr;
  };
  var map2 = curry((fn, arr) => {
    if (Array.isArray(arr)) {
      return arr.map(fn);
    }
    return Object.keys(arr).map((key) => arr[key]).map(fn);
  });
  var compose2 = (...args) => {
    if (!args.length) {
      return identity5;
    }
    const fns = args.reverse();
    const firstFn = fns[0];
    const tailsFn = fns.slice(1);
    return (...composeArgs) => tailsFn.reduce((res, fn) => fn(res), firstFn(...composeArgs));
  };
  var reverse = (arr) => {
    if (Array.isArray(arr)) {
      return arr.reverse();
    }
    return arr.split("").reverse().join("");
  };
  var memoize = (fn) => {
    let lastArgs = null;
    let lastResult2 = null;
    return ((...args) => {
      if (lastArgs && args.every((val, i) => val === lastArgs?.[i])) {
        return lastResult2;
      }
      lastArgs = args;
      lastResult2 = fn(...args);
      return lastResult2;
    });
  };

  // .local/recharts-baseline/src/util/scale/util/arithmetic.ts
  var import_decimal = __toESM(require_decimal());
  function getDigitCount(value2) {
    let result;
    if (value2 === 0) {
      result = 1;
    } else {
      result = Math.floor(new import_decimal.default(value2).abs().log(10).toNumber()) + 1;
    }
    return result;
  }
  function rangeStep(start, end, step2) {
    let num = new import_decimal.default(start);
    let i = 0;
    const result = [];
    while (num.lt(end) && i < 1e5) {
      result.push(num.toNumber());
      num = num.add(step2);
      i++;
    }
    return result;
  }
  var interpolateNumber2 = curry((a2, b, t) => {
    const newA = +a2;
    const newB = +b;
    return newA + t * (newB - newA);
  });
  var uninterpolateNumber = curry((a2, b, x2) => {
    let diff = b - +a2;
    diff = diff || Infinity;
    return (x2 - a2) / diff;
  });
  var uninterpolateTruncation = curry((a2, b, x2) => {
    let diff = b - +a2;
    diff = diff || Infinity;
    return Math.max(0, Math.min(1, (x2 - a2) / diff));
  });

  // .local/recharts-baseline/src/util/scale/getNiceTickValues.ts
  var getValidInterval = ([min2, max2]) => {
    let [validMin, validMax] = [min2, max2];
    if (min2 > max2) {
      [validMin, validMax] = [max2, min2];
    }
    return [validMin, validMax];
  };
  var getFormatStep = (roughStep, allowDecimals, correctionFactor) => {
    if (roughStep.lte(0)) {
      return new import_decimal2.default(0);
    }
    const digitCount = getDigitCount(roughStep.toNumber());
    const digitCountValue = new import_decimal2.default(10).pow(digitCount);
    const stepRatio = roughStep.div(digitCountValue);
    const stepRatioScale = digitCount !== 1 ? 0.05 : 0.1;
    const amendStepRatio = new import_decimal2.default(Math.ceil(stepRatio.div(stepRatioScale).toNumber())).add(correctionFactor).mul(stepRatioScale);
    const formatStep = amendStepRatio.mul(digitCountValue);
    return allowDecimals ? new import_decimal2.default(formatStep.toNumber()) : new import_decimal2.default(Math.ceil(formatStep.toNumber()));
  };
  var getTickOfSingleValue = (value2, tickCount, allowDecimals) => {
    let step2 = new import_decimal2.default(1);
    let middle = new import_decimal2.default(value2);
    if (!middle.isint() && allowDecimals) {
      const absVal = Math.abs(value2);
      if (absVal < 1) {
        step2 = new import_decimal2.default(10).pow(getDigitCount(value2) - 1);
        middle = new import_decimal2.default(Math.floor(middle.div(step2).toNumber())).mul(step2);
      } else if (absVal > 1) {
        middle = new import_decimal2.default(Math.floor(value2));
      }
    } else if (value2 === 0) {
      middle = new import_decimal2.default(Math.floor((tickCount - 1) / 2));
    } else if (!allowDecimals) {
      middle = new import_decimal2.default(Math.floor(value2));
    }
    const middleIndex = Math.floor((tickCount - 1) / 2);
    const fn = compose2(
      map2((n) => middle.add(new import_decimal2.default(n - middleIndex).mul(step2)).toNumber()),
      range3
    );
    return fn(0, tickCount);
  };
  var calculateStep = (min2, max2, tickCount, allowDecimals, correctionFactor = 0) => {
    if (!Number.isFinite((max2 - min2) / (tickCount - 1))) {
      return {
        step: new import_decimal2.default(0),
        tickMin: new import_decimal2.default(0),
        tickMax: new import_decimal2.default(0)
      };
    }
    const step2 = getFormatStep(new import_decimal2.default(max2).sub(min2).div(tickCount - 1), allowDecimals, correctionFactor);
    let middle;
    if (min2 <= 0 && max2 >= 0) {
      middle = new import_decimal2.default(0);
    } else {
      middle = new import_decimal2.default(min2).add(max2).div(2);
      middle = middle.sub(new import_decimal2.default(middle).mod(step2));
    }
    let belowCount = Math.ceil(middle.sub(min2).div(step2).toNumber());
    let upCount = Math.ceil(new import_decimal2.default(max2).sub(middle).div(step2).toNumber());
    const scaleCount = belowCount + upCount + 1;
    if (scaleCount > tickCount) {
      return calculateStep(min2, max2, tickCount, allowDecimals, correctionFactor + 1);
    }
    if (scaleCount < tickCount) {
      upCount = max2 > 0 ? upCount + (tickCount - scaleCount) : upCount;
      belowCount = max2 > 0 ? belowCount : belowCount + (tickCount - scaleCount);
    }
    return {
      step: step2,
      tickMin: middle.sub(new import_decimal2.default(belowCount).mul(step2)),
      tickMax: middle.add(new import_decimal2.default(upCount).mul(step2))
    };
  };
  function getNiceTickValuesFn([min2, max2], tickCount = 6, allowDecimals = true) {
    const count = Math.max(tickCount, 2);
    const [cormin, cormax] = getValidInterval([min2, max2]);
    if (cormin === -Infinity || cormax === Infinity) {
      const values2 = cormax === Infinity ? [cormin, ...range3(0, tickCount - 1).map(() => Infinity)] : [...range3(0, tickCount - 1).map(() => -Infinity), cormax];
      return min2 > max2 ? reverse(values2) : values2;
    }
    if (cormin === cormax) {
      return getTickOfSingleValue(cormin, tickCount, allowDecimals);
    }
    const { step: step2, tickMin, tickMax } = calculateStep(cormin, cormax, count, allowDecimals, 0);
    const values = rangeStep(tickMin, tickMax.add(new import_decimal2.default(0.1).mul(step2)), step2);
    return min2 > max2 ? reverse(values) : values;
  }
  function getTickValuesFixedDomainFn([min2, max2], tickCount, allowDecimals = true) {
    const [cormin, cormax] = getValidInterval([min2, max2]);
    if (cormin === -Infinity || cormax === Infinity) {
      return [min2, max2];
    }
    if (cormin === cormax) {
      return [cormin];
    }
    const count = Math.max(tickCount, 2);
    const step2 = getFormatStep(new import_decimal2.default(cormax).sub(cormin).div(count - 1), allowDecimals, 0);
    const values = [
      ...rangeStep(new import_decimal2.default(cormin), new import_decimal2.default(cormax).sub(new import_decimal2.default(0.99).mul(step2)), step2),
      cormax
    ];
    return min2 > max2 ? reverse(values) : values;
  }
  var getNiceTickValues = memoize(getNiceTickValuesFn);
  var getTickValuesFixedDomain = memoize(getTickValuesFixedDomainFn);

  // .local/recharts-baseline/src/state/selectors/rootPropsSelectors.ts
  var selectBarCategoryGap = (state) => state.rootProps.barCategoryGap;
  var selectStackOffsetType = (state) => state.rootProps.stackOffset;
  var selectChartName = (state) => state.options.chartName;
  var selectSyncId = (state) => state.rootProps.syncId;
  var selectSyncMethod = (state) => state.rootProps.syncMethod;
  var selectEventEmitter = (state) => state.options.eventEmitter;

  // .local/recharts-baseline/src/polar/defaultPolarAngleAxisProps.tsx
  var defaultPolarAngleAxisProps = {
    allowDuplicatedCategory: true,
    // if I set this to false then Tooltip synchronisation stops working in Radar, wtf
    angleAxisId: 0,
    axisLine: true,
    cx: 0,
    cy: 0,
    orientation: "outer",
    reversed: false,
    scale: "auto",
    tick: true,
    tickLine: true,
    tickSize: 8,
    type: "category"
  };

  // .local/recharts-baseline/src/polar/defaultPolarRadiusAxisProps.tsx
  var defaultPolarRadiusAxisProps = {
    allowDataOverflow: false,
    allowDuplicatedCategory: true,
    angle: 0,
    axisLine: true,
    cx: 0,
    cy: 0,
    orientation: "right",
    radiusAxisId: 0,
    scale: "auto",
    stroke: "#ccc",
    tick: true,
    tickCount: 5,
    type: "number"
  };

  // .local/recharts-baseline/src/state/selectors/combiners/combineAxisRangeWithReverse.ts
  var combineAxisRangeWithReverse = (axisSettings, axisRange) => {
    if (!axisSettings || !axisRange) {
      return void 0;
    }
    if (axisSettings?.reversed) {
      return [axisRange[1], axisRange[0]];
    }
    return axisRange;
  };

  // .local/recharts-baseline/src/state/selectors/polarAxisSelectors.ts
  var implicitAngleAxis = {
    allowDataOverflow: false,
    allowDecimals: false,
    allowDuplicatedCategory: false,
    // defaultPolarAngleAxisProps.allowDuplicatedCategory has it set to true but the actual axis rendering ignores the prop because reasons,
    dataKey: void 0,
    domain: void 0,
    id: defaultPolarAngleAxisProps.angleAxisId,
    includeHidden: false,
    name: void 0,
    reversed: defaultPolarAngleAxisProps.reversed,
    scale: defaultPolarAngleAxisProps.scale,
    tick: defaultPolarAngleAxisProps.tick,
    tickCount: void 0,
    ticks: void 0,
    type: defaultPolarAngleAxisProps.type,
    unit: void 0
  };
  var implicitRadiusAxis = {
    allowDataOverflow: defaultPolarRadiusAxisProps.allowDataOverflow,
    allowDecimals: false,
    allowDuplicatedCategory: defaultPolarRadiusAxisProps.allowDuplicatedCategory,
    dataKey: void 0,
    domain: void 0,
    id: defaultPolarRadiusAxisProps.radiusAxisId,
    includeHidden: false,
    name: void 0,
    reversed: false,
    scale: defaultPolarRadiusAxisProps.scale,
    tick: defaultPolarRadiusAxisProps.tick,
    tickCount: defaultPolarRadiusAxisProps.tickCount,
    ticks: void 0,
    type: defaultPolarRadiusAxisProps.type,
    unit: void 0
  };
  var implicitRadialBarAngleAxis = {
    allowDataOverflow: false,
    allowDecimals: false,
    allowDuplicatedCategory: defaultPolarAngleAxisProps.allowDuplicatedCategory,
    dataKey: void 0,
    domain: void 0,
    id: defaultPolarAngleAxisProps.angleAxisId,
    includeHidden: false,
    name: void 0,
    reversed: false,
    scale: defaultPolarAngleAxisProps.scale,
    tick: defaultPolarAngleAxisProps.tick,
    tickCount: void 0,
    ticks: void 0,
    type: "number",
    unit: void 0
  };
  var implicitRadialBarRadiusAxis = {
    allowDataOverflow: defaultPolarRadiusAxisProps.allowDataOverflow,
    allowDecimals: false,
    allowDuplicatedCategory: defaultPolarRadiusAxisProps.allowDuplicatedCategory,
    dataKey: void 0,
    domain: void 0,
    id: defaultPolarRadiusAxisProps.radiusAxisId,
    includeHidden: false,
    name: void 0,
    reversed: false,
    scale: defaultPolarRadiusAxisProps.scale,
    tick: defaultPolarRadiusAxisProps.tick,
    tickCount: defaultPolarRadiusAxisProps.tickCount,
    ticks: void 0,
    type: "category",
    unit: void 0
  };
  var selectAngleAxis = (state, angleAxisId) => {
    if (state.polarAxis.angleAxis[angleAxisId] != null) {
      return state.polarAxis.angleAxis[angleAxisId];
    }
    if (state.layout.layoutType === "radial") {
      return implicitRadialBarAngleAxis;
    }
    return implicitAngleAxis;
  };
  var selectRadiusAxis = (state, radiusAxisId) => {
    if (state.polarAxis.radiusAxis[radiusAxisId] != null) {
      return state.polarAxis.radiusAxis[radiusAxisId];
    }
    if (state.layout.layoutType === "radial") {
      return implicitRadialBarRadiusAxis;
    }
    return implicitRadiusAxis;
  };
  var selectPolarOptions = (state) => state.polarOptions;
  var selectMaxRadius = createSelector(
    [selectChartWidth, selectChartHeight, selectChartOffset],
    getMaxRadius
  );
  var selectInnerRadius = createSelector(
    [selectPolarOptions, selectMaxRadius],
    (polarChartOptions, maxRadius) => {
      if (polarChartOptions == null) {
        return void 0;
      }
      return getPercentValue(polarChartOptions.innerRadius, maxRadius, 0);
    }
  );
  var selectOuterRadius = createSelector(
    [selectPolarOptions, selectMaxRadius],
    (polarChartOptions, maxRadius) => {
      if (polarChartOptions == null) {
        return void 0;
      }
      return getPercentValue(polarChartOptions.outerRadius, maxRadius, maxRadius * 0.8);
    }
  );
  var combineAngleAxisRange = (polarOptions) => {
    if (polarOptions == null) {
      return [0, 0];
    }
    const { startAngle, endAngle } = polarOptions;
    return [startAngle, endAngle];
  };
  var selectAngleAxisRange = createSelector(
    [selectPolarOptions],
    combineAngleAxisRange
  );
  var selectAngleAxisRangeWithReversed = createSelector([selectAngleAxis, selectAngleAxisRange], combineAxisRangeWithReverse);
  var selectRadiusAxisRange = createSelector([selectMaxRadius, selectInnerRadius, selectOuterRadius], (maxRadius, innerRadius, outerRadius) => {
    if (maxRadius == null || innerRadius == null || outerRadius == null) {
      return void 0;
    }
    return [innerRadius, outerRadius];
  });
  var selectRadiusAxisRangeWithReversed = createSelector([selectRadiusAxis, selectRadiusAxisRange], combineAxisRangeWithReverse);
  var selectPolarViewBox = createSelector(
    [selectChartLayout, selectPolarOptions, selectInnerRadius, selectOuterRadius, selectChartWidth, selectChartHeight],
    (layout, polarOptions, innerRadius, outerRadius, width, height) => {
      if (layout !== "centric" && layout !== "radial" || polarOptions == null || innerRadius == null || outerRadius == null) {
        return void 0;
      }
      const { cx, cy, startAngle, endAngle } = polarOptions;
      return {
        cx: getPercentValue(cx, width, width / 2),
        cy: getPercentValue(cy, height, height / 2),
        innerRadius,
        outerRadius,
        startAngle,
        endAngle,
        clockWise: false
      };
    }
  );

  // .local/recharts-baseline/src/state/selectors/pickAxisType.ts
  var pickAxisType = (_state, axisType) => axisType;

  // .local/recharts-baseline/src/state/selectors/pickAxisId.ts
  var pickAxisId = (_state, _axisType, axisId) => axisId;

  // .local/recharts-baseline/src/state/selectors/axisSelectors.ts
  var defaultNumericDomain = [0, "auto"];
  var implicitXAxis = {
    allowDataOverflow: false,
    allowDecimals: true,
    allowDuplicatedCategory: true,
    angle: 0,
    dataKey: void 0,
    domain: void 0,
    height: 30,
    hide: true,
    id: 0,
    includeHidden: false,
    interval: "preserveEnd",
    minTickGap: 5,
    mirror: false,
    name: void 0,
    orientation: "bottom",
    padding: { left: 0, right: 0 },
    reversed: false,
    scale: "auto",
    tick: true,
    tickCount: 5,
    tickFormatter: void 0,
    ticks: void 0,
    type: "category",
    unit: void 0
  };
  var selectXAxisSettings = (state, axisId) => {
    const axis = state.cartesianAxis.xAxis[axisId];
    if (axis == null) {
      return implicitXAxis;
    }
    return axis;
  };
  var implicitYAxis = {
    allowDataOverflow: false,
    allowDecimals: true,
    allowDuplicatedCategory: true,
    angle: 0,
    dataKey: void 0,
    domain: defaultNumericDomain,
    hide: true,
    id: 0,
    includeHidden: false,
    interval: "preserveEnd",
    minTickGap: 5,
    mirror: false,
    name: void 0,
    orientation: "left",
    padding: { top: 0, bottom: 0 },
    reversed: false,
    scale: "auto",
    tick: true,
    tickCount: 5,
    tickFormatter: void 0,
    ticks: void 0,
    type: "number",
    unit: void 0,
    width: DEFAULT_Y_AXIS_WIDTH
  };
  var selectYAxisSettings = (state, axisId) => {
    const axis = state.cartesianAxis.yAxis[axisId];
    if (axis == null) {
      return implicitYAxis;
    }
    return axis;
  };
  var implicitZAxis = {
    domain: [0, "auto"],
    includeHidden: false,
    reversed: false,
    allowDataOverflow: false,
    allowDuplicatedCategory: false,
    dataKey: void 0,
    id: 0,
    name: "",
    range: [64, 64],
    scale: "auto",
    type: "number",
    unit: ""
  };
  var selectZAxisSettings = (state, axisId) => {
    const axis = state.cartesianAxis.zAxis[axisId];
    if (axis == null) {
      return implicitZAxis;
    }
    return axis;
  };
  var selectBaseAxis = (state, axisType, axisId) => {
    switch (axisType) {
      case "xAxis": {
        return selectXAxisSettings(state, axisId);
      }
      case "yAxis": {
        return selectYAxisSettings(state, axisId);
      }
      case "zAxis": {
        return selectZAxisSettings(state, axisId);
      }
      case "angleAxis": {
        return selectAngleAxis(state, axisId);
      }
      case "radiusAxis": {
        return selectRadiusAxis(state, axisId);
      }
      default:
        throw new Error(`Unexpected axis type: ${axisType}`);
    }
  };
  var selectCartesianAxisSettings = (state, axisType, axisId) => {
    switch (axisType) {
      case "xAxis": {
        return selectXAxisSettings(state, axisId);
      }
      case "yAxis": {
        return selectYAxisSettings(state, axisId);
      }
      default:
        throw new Error(`Unexpected axis type: ${axisType}`);
    }
  };
  var selectAxisSettings = (state, axisType, axisId) => {
    switch (axisType) {
      case "xAxis": {
        return selectXAxisSettings(state, axisId);
      }
      case "yAxis": {
        return selectYAxisSettings(state, axisId);
      }
      case "angleAxis": {
        return selectAngleAxis(state, axisId);
      }
      case "radiusAxis": {
        return selectRadiusAxis(state, axisId);
      }
      default:
        throw new Error(`Unexpected axis type: ${axisType}`);
    }
  };
  var selectHasBar = (state) => state.graphicalItems.countOfBars > 0;
  function itemAxisPredicate(axisType, axisId) {
    return (item) => {
      switch (axisType) {
        case "xAxis":
          return "xAxisId" in item && item.xAxisId === axisId;
        case "yAxis":
          return "yAxisId" in item && item.yAxisId === axisId;
        case "zAxis":
          return "zAxisId" in item && item.zAxisId === axisId;
        case "angleAxis":
          return "angleAxisId" in item && item.angleAxisId === axisId;
        case "radiusAxis":
          return "radiusAxisId" in item && item.radiusAxisId === axisId;
        default:
          return false;
      }
    };
  }
  var selectUnfilteredCartesianItems = (state) => state.graphicalItems.cartesianItems;
  var selectAxisPredicate = createSelector([pickAxisType, pickAxisId], itemAxisPredicate);
  var combineGraphicalItemsSettings = (graphicalItems, axisSettings, axisPredicate) => graphicalItems.filter(axisPredicate).filter((item) => {
    if (axisSettings?.includeHidden === true) {
      return true;
    }
    return !item.hide;
  });
  var selectCartesianItemsSettings = createSelector(
    [selectUnfilteredCartesianItems, selectBaseAxis, selectAxisPredicate],
    combineGraphicalItemsSettings
  );
  var filterGraphicalNotStackedItems = (cartesianItems) => cartesianItems.filter((item) => item.stackId === void 0);
  var selectCartesianItemsSettingsExceptStacked = createSelector(
    [selectCartesianItemsSettings],
    filterGraphicalNotStackedItems
  );
  var combineGraphicalItemsData = (cartesianItems) => cartesianItems.map((item) => item.data).filter(Boolean).flat(1);
  var selectCartesianGraphicalItemsData = createSelector([selectCartesianItemsSettings], combineGraphicalItemsData);
  var combineDisplayedData = (graphicalItemsData, { chartData = [], dataStartIndex, dataEndIndex }) => {
    if (graphicalItemsData.length > 0) {
      return graphicalItemsData;
    }
    return chartData.slice(dataStartIndex, dataEndIndex + 1);
  };
  var selectDisplayedData = createSelector(
    [selectCartesianGraphicalItemsData, selectChartDataWithIndexesIfNotInPanorama],
    combineDisplayedData
  );
  var combineAppliedValues = (data, axisSettings, items) => {
    if (axisSettings?.dataKey != null) {
      return data.map((item) => ({ value: getValueByDataKey(item, axisSettings.dataKey) }));
    }
    if (items.length > 0) {
      return items.map((item) => item.dataKey).flatMap((dataKey) => data.map((entry) => ({ value: getValueByDataKey(entry, dataKey) })));
    }
    return data.map((entry) => ({ value: entry }));
  };
  var selectAllAppliedValues = createSelector(
    [selectDisplayedData, selectBaseAxis, selectCartesianItemsSettings],
    combineAppliedValues
  );
  function isErrorBarRelevantForAxisType(axisType, errorBar) {
    switch (axisType) {
      case "xAxis":
        return errorBar.direction === "x";
      case "yAxis":
        return errorBar.direction === "y";
      default:
        return false;
    }
  }
  function onlyAllowNumbers(data) {
    return data.filter((v) => isNumOrStr(v) || v instanceof Date).map(Number).filter((n) => isNan(n) === false);
  }
  function getErrorDomainByDataKey(entry, appliedValue, relevantErrorBars) {
    if (!relevantErrorBars || typeof appliedValue !== "number" || isNan(appliedValue)) {
      return [];
    }
    if (!relevantErrorBars.length) {
      return [];
    }
    return onlyAllowNumbers(
      relevantErrorBars.flatMap((eb) => {
        const errorValue = getValueByDataKey(entry, eb.dataKey);
        let lowBound, highBound;
        if (Array.isArray(errorValue)) {
          [lowBound, highBound] = errorValue;
        } else {
          lowBound = highBound = errorValue;
        }
        if (!isWellBehavedNumber(lowBound) || !isWellBehavedNumber(highBound)) {
          return void 0;
        }
        return [appliedValue - lowBound, appliedValue + highBound];
      })
    );
  }
  var combineStackGroups = (displayedData, items, stackOffsetType) => {
    const initialItemsGroups = {};
    const itemsGroup = items.reduce(
      (acc, item) => {
        if (item.stackId == null) {
          return acc;
        }
        if (acc[item.stackId] == null) {
          acc[item.stackId] = [];
        }
        acc[item.stackId].push(item);
        return acc;
      },
      initialItemsGroups
    );
    return Object.fromEntries(
      Object.entries(itemsGroup).map(([stackId, graphicalItems]) => {
        const dataKeys = graphicalItems.map((i) => i.dataKey);
        return [
          stackId,
          {
            // @ts-expect-error getStackedData requires that the input is array of objects, Recharts does not test for that
            stackedData: getStackedData(displayedData, dataKeys, stackOffsetType),
            graphicalItems
          }
        ];
      })
    );
  };
  var selectStackGroups = createSelector(
    [selectDisplayedData, selectCartesianItemsSettings, selectStackOffsetType],
    combineStackGroups
  );
  var combineDomainOfStackGroups = (stackGroups, { dataStartIndex, dataEndIndex }, axisType) => {
    if (axisType === "zAxis") {
      return void 0;
    }
    const domainOfStackGroups = getDomainOfStackGroups(stackGroups, dataStartIndex, dataEndIndex);
    if (domainOfStackGroups != null && domainOfStackGroups[0] === 0 && domainOfStackGroups[1] === 0) {
      return void 0;
    }
    return domainOfStackGroups;
  };
  var selectDomainOfStackGroups = createSelector(
    [selectStackGroups, selectChartDataWithIndexes, pickAxisType],
    combineDomainOfStackGroups
  );
  var combineAppliedNumericalValuesIncludingErrorValues = (data, axisSettings, items, axisType) => {
    if (items.length > 0) {
      return data.flatMap((entry) => {
        return items.flatMap((item) => {
          const relevantErrorBars = item.errorBars?.filter(
            (errorBar) => isErrorBarRelevantForAxisType(axisType, errorBar)
          );
          const valueByDataKey = getValueByDataKey(entry, axisSettings.dataKey ?? item.dataKey);
          return {
            value: valueByDataKey,
            errorDomain: getErrorDomainByDataKey(entry, valueByDataKey, relevantErrorBars)
          };
        });
      }).filter(Boolean);
    }
    if (axisSettings?.dataKey != null) {
      return data.map(
        (item) => ({
          value: getValueByDataKey(item, axisSettings.dataKey),
          errorDomain: []
        })
      );
    }
    return data.map((entry) => ({ value: entry, errorDomain: [] }));
  };
  var selectAllAppliedNumericalValuesIncludingErrorValues = createSelector(
    selectDisplayedData,
    selectBaseAxis,
    selectCartesianItemsSettingsExceptStacked,
    pickAxisType,
    combineAppliedNumericalValuesIncludingErrorValues
  );
  function onlyAllowNumbersAndStringsAndDates(item) {
    const { value: value2 } = item;
    if (isNumOrStr(value2) || value2 instanceof Date) {
      return value2;
    }
    return void 0;
  }
  var computeNumericalDomain = (dataWithErrorDomains) => {
    const allDataSquished = dataWithErrorDomains.flatMap((d) => [d.value, d.errorDomain]).flat(1);
    const onlyNumbers = onlyAllowNumbers(allDataSquished);
    if (onlyNumbers.length === 0) {
      return void 0;
    }
    return [Math.min(...onlyNumbers), Math.max(...onlyNumbers)];
  };
  var computeDomainOfTypeCategory = (allDataSquished, axisSettings, isCategorical) => {
    const categoricalDomain = allDataSquished.map(onlyAllowNumbersAndStringsAndDates).filter((v) => v != null);
    if (isCategorical && (axisSettings.dataKey == null || axisSettings.allowDuplicatedCategory && hasDuplicate(categoricalDomain))) {
      return range(0, allDataSquished.length);
    }
    if (axisSettings.allowDuplicatedCategory) {
      return categoricalDomain;
    }
    return Array.from(new Set(categoricalDomain));
  };
  var getDomainDefinition = (axisSettings) => {
    if (axisSettings == null || !("domain" in axisSettings)) {
      return defaultNumericDomain;
    }
    if (axisSettings.domain != null) {
      return axisSettings.domain;
    }
    if (axisSettings.ticks != null) {
      if (axisSettings.type === "number") {
        const allValues = onlyAllowNumbers(axisSettings.ticks);
        return [Math.min(...allValues), Math.max(...allValues)];
      }
      if (axisSettings.type === "category") {
        return axisSettings.ticks.map(String);
      }
    }
    return axisSettings?.domain ?? defaultNumericDomain;
  };
  var mergeDomains = (...domains) => {
    const allDomains = domains.filter(Boolean);
    if (allDomains.length === 0) {
      return void 0;
    }
    const allValues = allDomains.flat();
    const min2 = Math.min(...allValues);
    const max2 = Math.max(...allValues);
    return [min2, max2];
  };
  var selectReferenceDots = (state) => state.referenceElements.dots;
  var filterReferenceElements = (elements, axisType, axisId) => {
    return elements.filter((el) => el.ifOverflow === "extendDomain").filter((el) => {
      if (axisType === "xAxis") {
        return el.xAxisId === axisId;
      }
      return el.yAxisId === axisId;
    });
  };
  var selectReferenceDotsByAxis = createSelector(
    [selectReferenceDots, pickAxisType, pickAxisId],
    filterReferenceElements
  );
  var selectReferenceAreas = (state) => state.referenceElements.areas;
  var selectReferenceAreasByAxis = createSelector(
    [selectReferenceAreas, pickAxisType, pickAxisId],
    filterReferenceElements
  );
  var selectReferenceLines = (state) => state.referenceElements.lines;
  var selectReferenceLinesByAxis = createSelector(
    [selectReferenceLines, pickAxisType, pickAxisId],
    filterReferenceElements
  );
  var combineDotsDomain = (dots, axisType) => {
    const allCoords = onlyAllowNumbers(dots.map((dot) => axisType === "xAxis" ? dot.x : dot.y));
    if (allCoords.length === 0) {
      return void 0;
    }
    return [Math.min(...allCoords), Math.max(...allCoords)];
  };
  var selectReferenceDotsDomain = createSelector(selectReferenceDotsByAxis, pickAxisType, combineDotsDomain);
  var combineAreasDomain = (areas, axisType) => {
    const allCoords = onlyAllowNumbers(
      areas.flatMap((area2) => [axisType === "xAxis" ? area2.x1 : area2.y1, axisType === "xAxis" ? area2.x2 : area2.y2])
    );
    if (allCoords.length === 0) {
      return void 0;
    }
    return [Math.min(...allCoords), Math.max(...allCoords)];
  };
  var selectReferenceAreasDomain = createSelector([selectReferenceAreasByAxis, pickAxisType], combineAreasDomain);
  var combineLinesDomain = (lines, axisType) => {
    const allCoords = onlyAllowNumbers(lines.map((line2) => axisType === "xAxis" ? line2.x : line2.y));
    if (allCoords.length === 0) {
      return void 0;
    }
    return [Math.min(...allCoords), Math.max(...allCoords)];
  };
  var selectReferenceLinesDomain = createSelector(selectReferenceLinesByAxis, pickAxisType, combineLinesDomain);
  var selectReferenceElementsDomain = createSelector(
    selectReferenceDotsDomain,
    selectReferenceLinesDomain,
    selectReferenceAreasDomain,
    (dotsDomain, linesDomain, areasDomain) => {
      return mergeDomains(dotsDomain, areasDomain, linesDomain);
    }
  );
  var selectDomainDefinition = createSelector([selectBaseAxis], getDomainDefinition);
  var combineNumericalDomain = (axisSettings, domainDefinition, domainOfStackGroups, allDataWithErrorDomains, referenceElementsDomain) => {
    const domainFromUserPreference = numericalDomainSpecifiedWithoutRequiringData(
      domainDefinition,
      axisSettings.allowDataOverflow
    );
    if (domainFromUserPreference != null) {
      return domainFromUserPreference;
    }
    return parseNumericalUserDomain(
      domainDefinition,
      mergeDomains(domainOfStackGroups, referenceElementsDomain, computeNumericalDomain(allDataWithErrorDomains)),
      axisSettings.allowDataOverflow
    );
  };
  var selectNumericalDomain = createSelector(
    [
      selectBaseAxis,
      selectDomainDefinition,
      selectDomainOfStackGroups,
      selectAllAppliedNumericalValuesIncludingErrorValues,
      selectReferenceElementsDomain
    ],
    combineNumericalDomain
  );
  var expandDomain = [0, 1];
  var combineAxisDomain = (axisSettings, layout, displayedData, allAppliedValues, stackOffsetType, axisType, numericalDomain) => {
    if (axisSettings == null || displayedData == null || displayedData.length === 0) {
      return void 0;
    }
    const { dataKey, type } = axisSettings;
    const isCategorical = isCategoricalAxis(layout, axisType);
    if (isCategorical && dataKey == null) {
      return range(0, displayedData.length);
    }
    if (type === "category") {
      return computeDomainOfTypeCategory(allAppliedValues, axisSettings, isCategorical);
    }
    if (stackOffsetType === "expand") {
      return expandDomain;
    }
    return numericalDomain;
  };
  var selectAxisDomain = createSelector(
    [
      selectBaseAxis,
      selectChartLayout,
      selectDisplayedData,
      selectAllAppliedValues,
      selectStackOffsetType,
      pickAxisType,
      selectNumericalDomain
    ],
    combineAxisDomain
  );
  var combineRealScaleType = (axisConfig, layout, hasBar, chartType, axisType) => {
    if (axisConfig == null) {
      return void 0;
    }
    const { scale, type } = axisConfig;
    if (scale === "auto") {
      if (layout === "radial" && axisType === "radiusAxis") {
        return "band";
      }
      if (layout === "radial" && axisType === "angleAxis") {
        return "linear";
      }
      if (type === "category" && chartType && (chartType.indexOf("LineChart") >= 0 || chartType.indexOf("AreaChart") >= 0 || chartType.indexOf("ComposedChart") >= 0 && !hasBar)) {
        return "point";
      }
      if (type === "category") {
        return "band";
      }
      return "linear";
    }
    if (typeof scale === "string") {
      const name = `scale${upperFirst(scale)}`;
      return name in d3_scale_exports ? name : "point";
    }
    return void 0;
  };
  var selectRealScaleType = createSelector(
    [selectBaseAxis, selectChartLayout, selectHasBar, selectChartName, pickAxisType],
    combineRealScaleType
  );
  function getD3ScaleFromType(realScaleType) {
    if (realScaleType == null) {
      return void 0;
    }
    if (realScaleType in d3_scale_exports) {
      return d3_scale_exports[realScaleType]();
    }
    const name = `scale${upperFirst(realScaleType)}`;
    if (name in d3_scale_exports) {
      return d3_scale_exports[name]();
    }
    return void 0;
  }
  function combineScaleFunction(axis, realScaleType, axisDomain, axisRange) {
    if (axisDomain == null || axisRange == null) {
      return void 0;
    }
    if (typeof axis.scale === "function") {
      return axis.scale.copy().domain(axisDomain).range(axisRange);
    }
    const d3ScaleFunction = getD3ScaleFromType(realScaleType);
    if (d3ScaleFunction == null) {
      return void 0;
    }
    const scale = d3ScaleFunction.domain(axisDomain).range(axisRange);
    checkDomainOfScale(scale);
    return scale;
  }
  var combineNiceTicks = (axisDomain, axisSettings, realScaleType) => {
    const domainDefinition = getDomainDefinition(axisSettings);
    if (realScaleType !== "auto" && realScaleType !== "linear") {
      return void 0;
    }
    if (axisSettings != null && axisSettings.tickCount && Array.isArray(domainDefinition) && (domainDefinition[0] === "auto" || domainDefinition[1] === "auto") && isWellFormedNumberDomain(axisDomain)) {
      return getNiceTickValues(axisDomain, axisSettings.tickCount, axisSettings.allowDecimals);
    }
    if (axisSettings != null && axisSettings.tickCount && axisSettings.type === "number" && isWellFormedNumberDomain(axisDomain)) {
      return getTickValuesFixedDomain(axisDomain, axisSettings.tickCount, axisSettings.allowDecimals);
    }
    return void 0;
  };
  var selectNiceTicks = createSelector(
    [selectAxisDomain, selectAxisSettings, selectRealScaleType],
    combineNiceTicks
  );
  var combineAxisDomainWithNiceTicks = (axisSettings, domain, niceTicks, axisType) => {
    if (
      /*
       * Angle axis for some reason uses nice ticks when rendering axis tick labels,
       * but doesn't use nice ticks for extending domain like all the other axes do.
       * Not really sure why? Is there a good reason,
       * or is it just because someone added support for nice ticks to the other axes and forgot this one?
       */
      axisType !== "angleAxis" && axisSettings?.type === "number" && isWellFormedNumberDomain(domain) && Array.isArray(niceTicks) && niceTicks.length > 0
    ) {
      const minFromDomain = domain[0];
      const minFromTicks = niceTicks[0];
      const maxFromDomain = domain[1];
      const maxFromTicks = niceTicks[niceTicks.length - 1];
      return [Math.min(minFromDomain, minFromTicks), Math.max(maxFromDomain, maxFromTicks)];
    }
    return domain;
  };
  var selectAxisDomainIncludingNiceTicks = createSelector(
    [selectBaseAxis, selectAxisDomain, selectNiceTicks, pickAxisType],
    combineAxisDomainWithNiceTicks
  );
  var selectSmallestDistanceBetweenValues = createSelector(
    selectAllAppliedValues,
    selectBaseAxis,
    (allDataSquished, axisSettings) => {
      if (!axisSettings || axisSettings.type !== "number") {
        return void 0;
      }
      let smallestDistanceBetweenValues = Infinity;
      const sortedValues = Array.from(onlyAllowNumbers(allDataSquished.map((d) => d.value))).sort((a2, b) => a2 - b);
      if (sortedValues.length < 2) {
        return Infinity;
      }
      const diff = sortedValues[sortedValues.length - 1] - sortedValues[0];
      if (diff === 0) {
        return Infinity;
      }
      for (let i = 0; i < sortedValues.length - 1; i++) {
        const distance = sortedValues[i + 1] - sortedValues[i];
        smallestDistanceBetweenValues = Math.min(smallestDistanceBetweenValues, distance);
      }
      return smallestDistanceBetweenValues / diff;
    }
  );
  var selectCalculatedPadding = createSelector(
    selectSmallestDistanceBetweenValues,
    selectChartLayout,
    selectBarCategoryGap,
    selectChartOffset,
    (_1, _2, _3, padding) => padding,
    (smallestDistanceInPercent, layout, barCategoryGap, offset, padding) => {
      if (!isWellBehavedNumber(smallestDistanceInPercent)) {
        return 0;
      }
      const rangeWidth = layout === "vertical" ? offset.height : offset.width;
      if (padding === "gap") {
        return smallestDistanceInPercent * rangeWidth / 2;
      }
      if (padding === "no-gap") {
        const gap = getPercentValue(barCategoryGap, smallestDistanceInPercent * rangeWidth);
        const halfBand = smallestDistanceInPercent * rangeWidth / 2;
        return halfBand - gap - (halfBand - gap) / rangeWidth * gap;
      }
      return 0;
    }
  );
  var selectCalculatedXAxisPadding = (state, axisId) => {
    const xAxisSettings = selectXAxisSettings(state, axisId);
    if (xAxisSettings == null || typeof xAxisSettings.padding !== "string") {
      return 0;
    }
    return selectCalculatedPadding(state, "xAxis", axisId, xAxisSettings.padding);
  };
  var selectCalculatedYAxisPadding = (state, axisId) => {
    const yAxisSettings = selectYAxisSettings(state, axisId);
    if (yAxisSettings == null || typeof yAxisSettings.padding !== "string") {
      return 0;
    }
    return selectCalculatedPadding(state, "yAxis", axisId, yAxisSettings.padding);
  };
  var selectXAxisPadding = createSelector(
    selectXAxisSettings,
    selectCalculatedXAxisPadding,
    (xAxisSettings, calculated) => {
      if (xAxisSettings == null) {
        return { left: 0, right: 0 };
      }
      const { padding } = xAxisSettings;
      if (typeof padding === "string") {
        return { left: calculated, right: calculated };
      }
      return {
        left: (padding.left ?? 0) + calculated,
        right: (padding.right ?? 0) + calculated
      };
    }
  );
  var selectYAxisPadding = createSelector(
    selectYAxisSettings,
    selectCalculatedYAxisPadding,
    (yAxisSettings, calculated) => {
      if (yAxisSettings == null) {
        return { top: 0, bottom: 0 };
      }
      const { padding } = yAxisSettings;
      if (typeof padding === "string") {
        return { top: calculated, bottom: calculated };
      }
      return {
        top: (padding.top ?? 0) + calculated,
        bottom: (padding.bottom ?? 0) + calculated
      };
    }
  );
  var combineXAxisRange = createSelector(
    [
      selectChartOffset,
      selectXAxisPadding,
      selectBrushDimensions,
      selectBrushSettings,
      (_state, _axisId, isPanorama) => isPanorama
    ],
    (offset, padding, brushDimensions, { padding: brushPadding }, isPanorama) => {
      if (isPanorama) {
        return [brushPadding.left, brushDimensions.width - brushPadding.right];
      }
      return [offset.left + padding.left, offset.left + offset.width - padding.right];
    }
  );
  var combineYAxisRange = createSelector(
    [
      selectChartOffset,
      selectChartLayout,
      selectYAxisPadding,
      selectBrushDimensions,
      selectBrushSettings,
      (_state, _axisId, isPanorama) => isPanorama
    ],
    (offset, layout, padding, brushDimensions, { padding: brushPadding }, isPanorama) => {
      if (isPanorama) {
        return [brushDimensions.height - brushPadding.bottom, brushPadding.top];
      }
      if (layout === "horizontal") {
        return [offset.top + offset.height - padding.bottom, offset.top + padding.top];
      }
      return [offset.top + padding.top, offset.top + offset.height - padding.bottom];
    }
  );
  var selectAxisRange = (state, axisType, axisId, isPanorama) => {
    switch (axisType) {
      case "xAxis":
        return combineXAxisRange(state, axisId, isPanorama);
      case "yAxis":
        return combineYAxisRange(state, axisId, isPanorama);
      case "zAxis":
        return selectZAxisSettings(state, axisId)?.range;
      case "angleAxis":
        return selectAngleAxisRange(state);
      case "radiusAxis":
        return selectRadiusAxisRange(state, axisId);
      default:
        return void 0;
    }
  };
  var selectAxisRangeWithReverse = createSelector([selectBaseAxis, selectAxisRange], combineAxisRangeWithReverse);
  var selectAxisScale = createSelector(
    [selectBaseAxis, selectRealScaleType, selectAxisDomainIncludingNiceTicks, selectAxisRangeWithReverse],
    combineScaleFunction
  );
  var selectErrorBarsSettings = createSelector(
    selectCartesianItemsSettings,
    pickAxisType,
    (items, axisType) => {
      return items.flatMap((item) => {
        return item.errorBars ?? [];
      }).filter((e) => {
        return isErrorBarRelevantForAxisType(axisType, e);
      });
    }
  );
  function compareIds(a2, b) {
    if (a2.id < b.id) {
      return -1;
    }
    if (a2.id > b.id) {
      return 1;
    }
    return 0;
  }
  var pickAxisOrientation = (_state, orientation) => orientation;
  var pickMirror = (_state, _orientation, mirror) => mirror;
  var selectAllXAxesWithOffsetType = createSelector(
    selectAllXAxes,
    pickAxisOrientation,
    pickMirror,
    (allAxes, orientation, mirror) => allAxes.filter((axis) => axis.orientation === orientation).filter((axis) => axis.mirror === mirror).sort(compareIds)
  );
  var selectAllYAxesWithOffsetType = createSelector(
    selectAllYAxes,
    pickAxisOrientation,
    pickMirror,
    (allAxes, orientation, mirror) => allAxes.filter((axis) => axis.orientation === orientation).filter((axis) => axis.mirror === mirror).sort(compareIds)
  );
  var getXAxisSize = (offset, axisSettings) => {
    return {
      width: offset.width,
      height: axisSettings.height
    };
  };
  var getYAxisSize = (offset, axisSettings) => {
    const width = typeof axisSettings.width === "number" ? axisSettings.width : DEFAULT_Y_AXIS_WIDTH;
    return {
      width,
      height: offset.height
    };
  };
  var selectXAxisSize = createSelector(
    selectChartOffset,
    selectXAxisSettings,
    getXAxisSize
  );
  var combineXAxisPositionStartingPoint = (offset, orientation, chartHeight) => {
    switch (orientation) {
      case "top":
        return offset.top;
      case "bottom":
        return chartHeight - offset.bottom;
      default:
        return 0;
    }
  };
  var combineYAxisPositionStartingPoint = (offset, orientation, chartWidth) => {
    switch (orientation) {
      case "left":
        return offset.left;
      case "right":
        return chartWidth - offset.right;
      default:
        return 0;
    }
  };
  var selectAllXAxesOffsetSteps = createSelector(
    selectChartHeight,
    selectChartOffset,
    selectAllXAxesWithOffsetType,
    pickAxisOrientation,
    pickMirror,
    (chartHeight, offset, allAxesWithSameOffsetType, orientation, mirror) => {
      const steps = {};
      let position;
      allAxesWithSameOffsetType.forEach((axis) => {
        const axisSize = getXAxisSize(offset, axis);
        if (position == null) {
          position = combineXAxisPositionStartingPoint(offset, orientation, chartHeight);
        }
        const needSpace = orientation === "top" && !mirror || orientation === "bottom" && mirror;
        steps[axis.id] = position - Number(needSpace) * axisSize.height;
        position += (needSpace ? -1 : 1) * axisSize.height;
      });
      return steps;
    }
  );
  var selectAllYAxesOffsetSteps = createSelector(
    selectChartWidth,
    selectChartOffset,
    selectAllYAxesWithOffsetType,
    pickAxisOrientation,
    pickMirror,
    (chartWidth, offset, allAxesWithSameOffsetType, orientation, mirror) => {
      const steps = {};
      let position;
      allAxesWithSameOffsetType.forEach((axis) => {
        const axisSize = getYAxisSize(offset, axis);
        if (position == null) {
          position = combineYAxisPositionStartingPoint(offset, orientation, chartWidth);
        }
        const needSpace = orientation === "left" && !mirror || orientation === "right" && mirror;
        steps[axis.id] = position - Number(needSpace) * axisSize.width;
        position += (needSpace ? -1 : 1) * axisSize.width;
      });
      return steps;
    }
  );
  var selectXAxisPosition = (state, axisId) => {
    const offset = selectChartOffset(state);
    const axisSettings = selectXAxisSettings(state, axisId);
    if (axisSettings == null) {
      return void 0;
    }
    const allSteps = selectAllXAxesOffsetSteps(state, axisSettings.orientation, axisSettings.mirror);
    const stepOfThisAxis = allSteps[axisId];
    if (stepOfThisAxis == null) {
      return { x: offset.left, y: 0 };
    }
    return { x: offset.left, y: stepOfThisAxis };
  };
  var selectYAxisPosition = (state, axisId) => {
    const offset = selectChartOffset(state);
    const axisSettings = selectYAxisSettings(state, axisId);
    if (axisSettings == null) {
      return void 0;
    }
    const allSteps = selectAllYAxesOffsetSteps(state, axisSettings.orientation, axisSettings.mirror);
    const stepOfThisAxis = allSteps[axisId];
    if (stepOfThisAxis == null) {
      return { x: 0, y: offset.top };
    }
    return { x: stepOfThisAxis, y: offset.top };
  };
  var selectYAxisSize = createSelector(
    selectChartOffset,
    selectYAxisSettings,
    (offset, axisSettings) => {
      const width = typeof axisSettings.width === "number" ? axisSettings.width : DEFAULT_Y_AXIS_WIDTH;
      return {
        width,
        height: offset.height
      };
    }
  );
  var combineDuplicateDomain = (chartLayout, appliedValues, axis, axisType) => {
    if (axis == null) {
      return void 0;
    }
    const { allowDuplicatedCategory, type, dataKey } = axis;
    const isCategorical = isCategoricalAxis(chartLayout, axisType);
    const allData = appliedValues.map((av) => av.value);
    if (dataKey && isCategorical && type === "category" && allowDuplicatedCategory && hasDuplicate(allData)) {
      return allData;
    }
    return void 0;
  };
  var selectDuplicateDomain = createSelector(
    [selectChartLayout, selectAllAppliedValues, selectBaseAxis, pickAxisType],
    combineDuplicateDomain
  );
  var combineCategoricalDomain = (layout, appliedValues, axis, axisType) => {
    if (axis == null || axis.dataKey == null) {
      return void 0;
    }
    const { type, scale } = axis;
    const isCategorical = isCategoricalAxis(layout, axisType);
    if (isCategorical && (type === "number" || scale !== "auto")) {
      return appliedValues.map((d) => d.value);
    }
    return void 0;
  };
  var selectCategoricalDomain = createSelector(
    [selectChartLayout, selectAllAppliedValues, selectAxisSettings, pickAxisType],
    combineCategoricalDomain
  );
  var selectAxisPropsNeededForCartesianGridTicksGenerator = createSelector(
    [
      selectChartLayout,
      selectCartesianAxisSettings,
      selectRealScaleType,
      selectAxisScale,
      selectDuplicateDomain,
      selectCategoricalDomain,
      selectAxisRange,
      selectNiceTicks,
      pickAxisType
    ],
    (layout, axis, realScaleType, scale, duplicateDomain, categoricalDomain, axisRange, niceTicks, axisType) => {
      if (axis == null) {
        return null;
      }
      const isCategorical = isCategoricalAxis(layout, axisType);
      return {
        angle: axis.angle,
        interval: axis.interval,
        minTickGap: axis.minTickGap,
        orientation: axis.orientation,
        tick: axis.tick,
        tickCount: axis.tickCount,
        tickFormatter: axis.tickFormatter,
        ticks: axis.ticks,
        type: axis.type,
        unit: axis.unit,
        axisType,
        categoricalDomain,
        duplicateDomain,
        isCategorical,
        niceTicks,
        range: axisRange,
        realScaleType,
        scale
      };
    }
  );
  var combineAxisTicks = (layout, axis, realScaleType, scale, niceTicks, axisRange, duplicateDomain, categoricalDomain, axisType) => {
    if (axis == null || scale == null) {
      return void 0;
    }
    const isCategorical = isCategoricalAxis(layout, axisType);
    const { type, ticks: ticks2, tickCount } = axis;
    const offsetForBand = realScaleType === "scaleBand" && typeof scale.bandwidth === "function" ? scale.bandwidth() / 2 : 2;
    let offset = type === "category" && scale.bandwidth ? scale.bandwidth() / offsetForBand : 0;
    offset = axisType === "angleAxis" && axisRange != null && axisRange.length >= 2 ? mathSign(axisRange[0] - axisRange[1]) * 2 * offset : offset;
    const ticksOrNiceTicks = ticks2 || niceTicks;
    if (ticksOrNiceTicks) {
      const result = ticksOrNiceTicks.map((entry, index) => {
        const scaleContent = duplicateDomain ? duplicateDomain.indexOf(entry) : entry;
        return {
          index,
          // If the scaleContent is not a number, the coordinate will be NaN.
          // That could be the case for example with a PointScale and a string as domain.
          coordinate: scale(scaleContent) + offset,
          value: entry,
          offset
        };
      });
      return result.filter((row) => !isNan(row.coordinate));
    }
    if (isCategorical && categoricalDomain) {
      return categoricalDomain.map(
        (entry, index) => ({
          coordinate: scale(entry) + offset,
          value: entry,
          index,
          offset
        })
      );
    }
    if (scale.ticks) {
      return scale.ticks(tickCount).map((entry) => ({ coordinate: scale(entry) + offset, value: entry, offset }));
    }
    return scale.domain().map(
      (entry, index) => ({
        coordinate: scale(entry) + offset,
        value: duplicateDomain ? duplicateDomain[entry] : entry,
        index,
        offset
      })
    );
  };
  var selectTicksOfAxis = createSelector(
    [
      selectChartLayout,
      selectAxisSettings,
      selectRealScaleType,
      selectAxisScale,
      selectNiceTicks,
      selectAxisRange,
      selectDuplicateDomain,
      selectCategoricalDomain,
      pickAxisType
    ],
    combineAxisTicks
  );
  var combineGraphicalItemTicks = (layout, axis, scale, axisRange, duplicateDomain, categoricalDomain, axisType) => {
    if (axis == null || scale == null || axisRange == null || axisRange[0] === axisRange[1]) {
      return void 0;
    }
    const isCategorical = isCategoricalAxis(layout, axisType);
    const { tickCount } = axis;
    let offset = 0;
    offset = axisType === "angleAxis" && axisRange?.length >= 2 ? mathSign(axisRange[0] - axisRange[1]) * 2 * offset : offset;
    if (isCategorical && categoricalDomain) {
      return categoricalDomain.map(
        (entry, index) => ({
          coordinate: scale(entry) + offset,
          value: entry,
          index,
          offset
        })
      );
    }
    if (scale.ticks) {
      return scale.ticks(tickCount).map((entry) => ({ coordinate: scale(entry) + offset, value: entry, offset }));
    }
    return scale.domain().map(
      (entry, index) => ({
        coordinate: scale(entry) + offset,
        value: duplicateDomain ? duplicateDomain[entry] : entry,
        index,
        offset
      })
    );
  };
  var selectTicksOfGraphicalItem = createSelector(
    [
      selectChartLayout,
      selectAxisSettings,
      selectAxisScale,
      selectAxisRange,
      selectDuplicateDomain,
      selectCategoricalDomain,
      pickAxisType
    ],
    combineGraphicalItemTicks
  );
  var selectAxisWithScale = createSelector(
    selectBaseAxis,
    selectAxisScale,
    (axis, scale) => {
      if (axis == null || scale == null) {
        return void 0;
      }
      return {
        ...axis,
        scale
      };
    }
  );
  var selectZAxisScale = createSelector(
    [selectBaseAxis, selectRealScaleType, selectAxisDomain, selectAxisRangeWithReverse],
    combineScaleFunction
  );
  var selectZAxisWithScale = createSelector(
    (state, _axisType, axisId) => selectZAxisSettings(state, axisId),
    selectZAxisScale,
    (axis, scale) => {
      if (axis == null || scale == null) {
        return void 0;
      }
      return {
        ...axis,
        scale
      };
    }
  );
  var selectChartDirection = createSelector(
    [selectChartLayout, selectAllXAxes, selectAllYAxes],
    (layout, allXAxes, allYAxes) => {
      switch (layout) {
        case "horizontal": {
          return allXAxes.some((axis) => axis.reversed) ? "right-to-left" : "left-to-right";
        }
        case "vertical": {
          return allYAxes.some((axis) => axis.reversed) ? "bottom-to-top" : "top-to-bottom";
        }
        // TODO: make this better. For now, right arrow triggers "forward", left arrow "back"
        // however, the tooltip moves an unintuitive direction because of how the indices are rendered
        case "centric":
        case "radial": {
          return "left-to-right";
        }
        default: {
          return void 0;
        }
      }
    }
  );

  // .local/recharts-baseline/src/state/selectors/selectTooltipEventType.ts
  var selectDefaultTooltipEventType = (state) => state.options.defaultTooltipEventType;
  var selectValidateTooltipEventTypes = (state) => state.options.validateTooltipEventTypes;
  function combineTooltipEventType(shared2, defaultTooltipEventType, validateTooltipEventTypes) {
    if (shared2 == null) {
      return defaultTooltipEventType;
    }
    const eventType = shared2 ? "axis" : "item";
    if (validateTooltipEventTypes == null) {
      return defaultTooltipEventType;
    }
    return validateTooltipEventTypes.includes(eventType) ? eventType : defaultTooltipEventType;
  }
  function selectTooltipEventType(state, shared2) {
    const defaultTooltipEventType = selectDefaultTooltipEventType(state);
    const validateTooltipEventTypes = selectValidateTooltipEventTypes(state);
    return combineTooltipEventType(shared2, defaultTooltipEventType, validateTooltipEventTypes);
  }
  function useTooltipEventType(shared2) {
    return useAppSelector((state) => selectTooltipEventType(state, shared2));
  }

  // .local/recharts-baseline/src/state/selectors/combiners/combineActiveLabel.ts
  var combineActiveLabel = (tooltipTicks, activeIndex) => {
    const n = Number(activeIndex);
    if (isNan(n) || activeIndex == null) {
      return void 0;
    }
    return n >= 0 ? tooltipTicks?.[n]?.value : void 0;
  };

  // .local/recharts-baseline/src/state/selectors/selectTooltipSettings.ts
  var selectTooltipSettings = (state) => state.tooltip.settings;

  // .local/recharts-baseline/src/state/tooltipSlice.ts
  var noInteraction = {
    active: false,
    index: null,
    dataKey: void 0,
    coordinate: void 0
  };
  var initialState3 = {
    itemInteraction: {
      click: noInteraction,
      hover: noInteraction
    },
    axisInteraction: {
      click: noInteraction,
      hover: noInteraction
    },
    keyboardInteraction: noInteraction,
    syncInteraction: {
      active: false,
      index: null,
      dataKey: void 0,
      label: void 0,
      coordinate: void 0
    },
    tooltipItemPayloads: [],
    settings: {
      shared: void 0,
      trigger: "hover",
      axisId: 0,
      active: false,
      defaultIndex: void 0
    }
  };
  var tooltipSlice = createSlice({
    name: "tooltip",
    initialState: initialState3,
    reducers: {
      addTooltipEntrySettings(state, action) {
        state.tooltipItemPayloads.push(castDraft(action.payload));
      },
      removeTooltipEntrySettings(state, action) {
        const index = current(state).tooltipItemPayloads.indexOf(castDraft(action.payload));
        if (index > -1) {
          state.tooltipItemPayloads.splice(index, 1);
        }
      },
      setTooltipSettingsState(state, action) {
        state.settings = action.payload;
      },
      setActiveMouseOverItemIndex(state, action) {
        state.syncInteraction.active = false;
        state.keyboardInteraction.active = false;
        state.itemInteraction.hover.active = true;
        state.itemInteraction.hover.index = action.payload.activeIndex;
        state.itemInteraction.hover.dataKey = action.payload.activeDataKey;
        state.itemInteraction.hover.coordinate = action.payload.activeCoordinate;
      },
      mouseLeaveChart(state) {
        state.itemInteraction.hover.active = false;
        state.axisInteraction.hover.active = false;
      },
      mouseLeaveItem(state) {
        state.itemInteraction.hover.active = false;
      },
      setActiveClickItemIndex(state, action) {
        state.syncInteraction.active = false;
        state.itemInteraction.click.active = true;
        state.keyboardInteraction.active = false;
        state.itemInteraction.click.index = action.payload.activeIndex;
        state.itemInteraction.click.dataKey = action.payload.activeDataKey;
        state.itemInteraction.click.coordinate = action.payload.activeCoordinate;
      },
      setMouseOverAxisIndex(state, action) {
        state.syncInteraction.active = false;
        state.axisInteraction.hover.active = true;
        state.keyboardInteraction.active = false;
        state.axisInteraction.hover.index = action.payload.activeIndex;
        state.axisInteraction.hover.dataKey = action.payload.activeDataKey;
        state.axisInteraction.hover.coordinate = action.payload.activeCoordinate;
      },
      setMouseClickAxisIndex(state, action) {
        state.syncInteraction.active = false;
        state.keyboardInteraction.active = false;
        state.axisInteraction.click.active = true;
        state.axisInteraction.click.index = action.payload.activeIndex;
        state.axisInteraction.click.dataKey = action.payload.activeDataKey;
        state.axisInteraction.click.coordinate = action.payload.activeCoordinate;
      },
      setSyncInteraction(state, action) {
        state.syncInteraction = action.payload;
      },
      setKeyboardInteraction(state, action) {
        state.keyboardInteraction.active = action.payload.active;
        state.keyboardInteraction.index = action.payload.activeIndex;
        state.keyboardInteraction.coordinate = action.payload.activeCoordinate;
        state.keyboardInteraction.dataKey = action.payload.activeDataKey;
      }
    }
  });
  var {
    addTooltipEntrySettings,
    removeTooltipEntrySettings,
    setTooltipSettingsState,
    setActiveMouseOverItemIndex,
    mouseLeaveItem,
    mouseLeaveChart,
    setActiveClickItemIndex,
    setMouseOverAxisIndex,
    setMouseClickAxisIndex,
    setSyncInteraction,
    setKeyboardInteraction
  } = tooltipSlice.actions;
  var tooltipReducer = tooltipSlice.reducer;

  // .local/recharts-baseline/src/state/selectors/combiners/combineTooltipInteractionState.ts
  function chooseAppropriateMouseInteraction(tooltipState, tooltipEventType, trigger) {
    if (tooltipEventType === "axis") {
      if (trigger === "click") {
        return tooltipState.axisInteraction.click;
      }
      return tooltipState.axisInteraction.hover;
    }
    if (trigger === "click") {
      return tooltipState.itemInteraction.click;
    }
    return tooltipState.itemInteraction.hover;
  }
  function hasBeenActivePreviously(tooltipInteractionState) {
    return tooltipInteractionState.index != null;
  }
  var combineTooltipInteractionState = (tooltipState, tooltipEventType, trigger, defaultIndex) => {
    if (tooltipEventType == null) {
      return noInteraction;
    }
    const appropriateMouseInteraction = chooseAppropriateMouseInteraction(tooltipState, tooltipEventType, trigger);
    if (appropriateMouseInteraction == null) {
      return noInteraction;
    }
    if (appropriateMouseInteraction.active) {
      return appropriateMouseInteraction;
    }
    if (tooltipState.keyboardInteraction.active) {
      return tooltipState.keyboardInteraction;
    }
    if (tooltipState.syncInteraction.active && tooltipState.syncInteraction.index != null) {
      return tooltipState.syncInteraction;
    }
    const activeFromProps = tooltipState.settings.active === true;
    if (hasBeenActivePreviously(appropriateMouseInteraction)) {
      if (activeFromProps) {
        return {
          ...appropriateMouseInteraction,
          active: true
        };
      }
    } else if (defaultIndex != null) {
      return {
        active: true,
        coordinate: void 0,
        dataKey: void 0,
        index: defaultIndex
      };
    }
    return {
      ...noInteraction,
      coordinate: appropriateMouseInteraction.coordinate
    };
  };

  // .local/recharts-baseline/src/state/selectors/combiners/combineActiveTooltipIndex.ts
  var combineActiveTooltipIndex = (tooltipInteraction, chartData) => {
    const desiredIndex = tooltipInteraction?.index;
    if (desiredIndex == null) {
      return null;
    }
    const indexAsNumber = Number(desiredIndex);
    if (!isWellBehavedNumber(indexAsNumber)) {
      return desiredIndex;
    }
    const lowerLimit = 0;
    let upperLimit = Infinity;
    if (chartData.length > 0) {
      upperLimit = chartData.length - 1;
    }
    return String(Math.max(lowerLimit, Math.min(indexAsNumber, upperLimit)));
  };

  // .local/recharts-baseline/src/state/selectors/combiners/combineCoordinateForDefaultIndex.ts
  var combineCoordinateForDefaultIndex = (width, height, layout, offset, tooltipTicks, defaultIndex, tooltipConfigurations, tooltipPayloadSearcher) => {
    if (defaultIndex == null || tooltipPayloadSearcher == null) {
      return void 0;
    }
    const firstConfiguration = tooltipConfigurations[0];
    const maybePosition = firstConfiguration == null ? void 0 : tooltipPayloadSearcher(firstConfiguration.positions, defaultIndex);
    if (maybePosition != null) {
      return maybePosition;
    }
    const tick = tooltipTicks?.[Number(defaultIndex)];
    if (!tick) {
      return void 0;
    }
    switch (layout) {
      case "horizontal": {
        return {
          x: tick.coordinate,
          y: (offset.top + height) / 2
        };
      }
      default: {
        return {
          x: (offset.left + width) / 2,
          y: tick.coordinate
        };
      }
    }
  };

  // .local/recharts-baseline/src/state/selectors/combiners/combineTooltipPayloadConfigurations.ts
  var combineTooltipPayloadConfigurations = (tooltipState, tooltipEventType, trigger, defaultIndex) => {
    if (tooltipEventType === "axis") {
      return tooltipState.tooltipItemPayloads;
    }
    if (tooltipState.tooltipItemPayloads.length === 0) {
      return [];
    }
    let filterByDataKey;
    if (trigger === "hover") {
      filterByDataKey = tooltipState.itemInteraction.hover.dataKey;
    } else {
      filterByDataKey = tooltipState.itemInteraction.click.dataKey;
    }
    if (filterByDataKey == null && defaultIndex != null) {
      return [tooltipState.tooltipItemPayloads[0]];
    }
    return tooltipState.tooltipItemPayloads.filter((tpc) => tpc.settings?.dataKey === filterByDataKey);
  };

  // .local/recharts-baseline/src/state/selectors/selectTooltipPayloadSearcher.ts
  var selectTooltipPayloadSearcher = (state) => state.options.tooltipPayloadSearcher;

  // .local/recharts-baseline/src/state/selectors/selectTooltipState.ts
  var selectTooltipState = (state) => state.tooltip;

  // .local/recharts-baseline/src/state/selectors/tooltipSelectors.ts
  var selectTooltipAxisType = (state) => {
    const layout = selectChartLayout(state);
    if (layout === "horizontal") {
      return "xAxis";
    }
    if (layout === "vertical") {
      return "yAxis";
    }
    if (layout === "centric") {
      return "angleAxis";
    }
    return "radiusAxis";
  };
  var selectTooltipAxisId = (state) => state.tooltip.settings.axisId;
  var selectTooltipAxis = (state) => {
    const axisType = selectTooltipAxisType(state);
    const axisId = selectTooltipAxisId(state);
    return selectAxisSettings(state, axisType, axisId);
  };
  var selectTooltipAxisRealScaleType = createSelector(
    [selectTooltipAxis, selectChartLayout, selectHasBar, selectChartName, selectTooltipAxisType],
    combineRealScaleType
  );
  var selectAllUnfilteredGraphicalItems = createSelector(
    [
      (state) => state.graphicalItems.cartesianItems,
      (state) => state.graphicalItems.polarItems
    ],
    (cartesianItems, polarItems) => [...cartesianItems, ...polarItems]
  );
  var selectTooltipAxisPredicate = createSelector([selectTooltipAxisType, selectTooltipAxisId], itemAxisPredicate);
  var selectAllGraphicalItemsSettings = createSelector(
    [selectAllUnfilteredGraphicalItems, selectTooltipAxis, selectTooltipAxisPredicate],
    combineGraphicalItemsSettings
  );
  var selectTooltipGraphicalItemsData = createSelector(
    [selectAllGraphicalItemsSettings],
    combineGraphicalItemsData
  );
  var selectTooltipDisplayedData = createSelector(
    [selectTooltipGraphicalItemsData, selectChartDataWithIndexes],
    combineDisplayedData
  );
  var selectAllTooltipAppliedValues = createSelector(
    [selectTooltipDisplayedData, selectTooltipAxis, selectAllGraphicalItemsSettings],
    combineAppliedValues
  );
  var selectTooltipAxisDomainDefinition = createSelector(
    [selectTooltipAxis],
    getDomainDefinition
  );
  var selectTooltipStackGroups = createSelector(
    [selectTooltipDisplayedData, selectAllGraphicalItemsSettings, selectStackOffsetType],
    combineStackGroups
  );
  var selectTooltipDomainOfStackGroups = createSelector(
    [selectTooltipStackGroups, selectChartDataWithIndexes, selectTooltipAxisType],
    combineDomainOfStackGroups
  );
  var selectTooltipItemsSettingsExceptStacked = createSelector([selectAllGraphicalItemsSettings], filterGraphicalNotStackedItems);
  var selectTooltipAllAppliedNumericalValuesIncludingErrorValues = createSelector(
    [selectTooltipDisplayedData, selectTooltipAxis, selectTooltipItemsSettingsExceptStacked, selectTooltipAxisType],
    combineAppliedNumericalValuesIncludingErrorValues
  );
  var selectReferenceDotsByTooltipAxis = createSelector([selectReferenceDots, selectTooltipAxisType, selectTooltipAxisId], filterReferenceElements);
  var selectTooltipReferenceDotsDomain = createSelector(
    [selectReferenceDotsByTooltipAxis, selectTooltipAxisType],
    combineDotsDomain
  );
  var selectReferenceAreasByTooltipAxis = createSelector(
    [selectReferenceAreas, selectTooltipAxisType, selectTooltipAxisId],
    filterReferenceElements
  );
  var selectTooltipReferenceAreasDomain = createSelector(
    [selectReferenceAreasByTooltipAxis, selectTooltipAxisType],
    combineAreasDomain
  );
  var selectReferenceLinesByTooltipAxis = createSelector(
    [selectReferenceLines, selectTooltipAxisType, selectTooltipAxisId],
    filterReferenceElements
  );
  var selectTooltipReferenceLinesDomain = createSelector(
    [selectReferenceLinesByTooltipAxis, selectTooltipAxisType],
    combineLinesDomain
  );
  var selectTooltipReferenceElementsDomain = createSelector(
    [selectTooltipReferenceDotsDomain, selectTooltipReferenceLinesDomain, selectTooltipReferenceAreasDomain],
    mergeDomains
  );
  var selectTooltipNumericalDomain = createSelector(
    [
      selectTooltipAxis,
      selectTooltipAxisDomainDefinition,
      selectTooltipDomainOfStackGroups,
      selectTooltipAllAppliedNumericalValuesIncludingErrorValues,
      selectTooltipReferenceElementsDomain
    ],
    combineNumericalDomain
  );
  var selectTooltipAxisDomain = createSelector(
    [
      selectTooltipAxis,
      selectChartLayout,
      selectTooltipDisplayedData,
      selectAllTooltipAppliedValues,
      selectStackOffsetType,
      selectTooltipAxisType,
      selectTooltipNumericalDomain
    ],
    combineAxisDomain
  );
  var selectTooltipNiceTicks = createSelector(
    [selectTooltipAxisDomain, selectTooltipAxis, selectTooltipAxisRealScaleType],
    combineNiceTicks
  );
  var selectTooltipAxisDomainIncludingNiceTicks = createSelector(
    [selectTooltipAxis, selectTooltipAxisDomain, selectTooltipNiceTicks, selectTooltipAxisType],
    combineAxisDomainWithNiceTicks
  );
  var selectTooltipAxisRange = (state) => {
    const axisType = selectTooltipAxisType(state);
    const axisId = selectTooltipAxisId(state);
    const isPanorama = false;
    return selectAxisRange(state, axisType, axisId, isPanorama);
  };
  var selectTooltipAxisRangeWithReverse = createSelector(
    [selectTooltipAxis, selectTooltipAxisRange],
    combineAxisRangeWithReverse
  );
  var selectTooltipAxisScale = createSelector(
    [
      selectTooltipAxis,
      selectTooltipAxisRealScaleType,
      selectTooltipAxisDomainIncludingNiceTicks,
      selectTooltipAxisRangeWithReverse
    ],
    combineScaleFunction
  );
  var selectTooltipDuplicateDomain = createSelector(
    [selectChartLayout, selectAllTooltipAppliedValues, selectTooltipAxis, selectTooltipAxisType],
    combineDuplicateDomain
  );
  var selectTooltipCategoricalDomain = createSelector(
    [selectChartLayout, selectAllTooltipAppliedValues, selectTooltipAxis, selectTooltipAxisType],
    combineCategoricalDomain
  );
  var combineTicksOfTooltipAxis = (layout, axis, realScaleType, scale, range4, duplicateDomain, categoricalDomain, axisType) => {
    if (!axis) {
      return void 0;
    }
    const { type } = axis;
    const isCategorical = isCategoricalAxis(layout, axisType);
    if (!scale) {
      return void 0;
    }
    const offsetForBand = realScaleType === "scaleBand" && scale.bandwidth ? scale.bandwidth() / 2 : 2;
    let offset = type === "category" && scale.bandwidth ? scale.bandwidth() / offsetForBand : 0;
    offset = axisType === "angleAxis" && range4 != null && range4?.length >= 2 ? mathSign(range4[0] - range4[1]) * 2 * offset : offset;
    if (isCategorical && categoricalDomain) {
      return categoricalDomain.map(
        (entry, index) => ({
          coordinate: scale(entry) + offset,
          value: entry,
          index,
          offset
        })
      );
    }
    return scale.domain().map(
      (entry, index) => ({
        coordinate: scale(entry) + offset,
        value: duplicateDomain ? duplicateDomain[entry] : entry,
        index,
        offset
      })
    );
  };
  var selectTooltipAxisTicks = createSelector(
    [
      selectChartLayout,
      selectTooltipAxis,
      selectTooltipAxisRealScaleType,
      selectTooltipAxisScale,
      selectTooltipAxisRange,
      selectTooltipDuplicateDomain,
      selectTooltipCategoricalDomain,
      selectTooltipAxisType
    ],
    combineTicksOfTooltipAxis
  );
  var selectTooltipEventType2 = createSelector(
    [selectDefaultTooltipEventType, selectValidateTooltipEventTypes, selectTooltipSettings],
    (defaultTooltipEventType, validateTooltipEventType, settings) => combineTooltipEventType(settings.shared, defaultTooltipEventType, validateTooltipEventType)
  );
  var selectTooltipTrigger = (state) => state.tooltip.settings.trigger;
  var selectDefaultIndex = (state) => state.tooltip.settings.defaultIndex;
  var selectTooltipInteractionState = createSelector(
    [selectTooltipState, selectTooltipEventType2, selectTooltipTrigger, selectDefaultIndex],
    combineTooltipInteractionState
  );
  var selectActiveTooltipIndex = createSelector(
    [selectTooltipInteractionState, selectTooltipDisplayedData],
    combineActiveTooltipIndex
  );
  var selectActiveLabel = createSelector(
    [selectTooltipAxisTicks, selectActiveTooltipIndex],
    combineActiveLabel
  );
  var selectActiveTooltipDataKey = createSelector(
    [selectTooltipInteractionState],
    (tooltipInteraction) => {
      if (!tooltipInteraction) {
        return void 0;
      }
      return tooltipInteraction.dataKey;
    }
  );
  var selectTooltipPayloadConfigurations = createSelector(
    [selectTooltipState, selectTooltipEventType2, selectTooltipTrigger, selectDefaultIndex],
    combineTooltipPayloadConfigurations
  );
  var selectTooltipCoordinateForDefaultIndex = createSelector(
    [
      selectChartWidth,
      selectChartHeight,
      selectChartLayout,
      selectChartOffset,
      selectTooltipAxisTicks,
      selectDefaultIndex,
      selectTooltipPayloadConfigurations,
      selectTooltipPayloadSearcher
    ],
    combineCoordinateForDefaultIndex
  );
  var selectActiveTooltipCoordinate = createSelector(
    [selectTooltipInteractionState, selectTooltipCoordinateForDefaultIndex],
    (tooltipInteractionState, defaultIndexCoordinate) => {
      if (tooltipInteractionState?.coordinate) {
        return tooltipInteractionState.coordinate;
      }
      return defaultIndexCoordinate;
    }
  );
  var selectIsTooltipActive = createSelector(
    [selectTooltipInteractionState],
    (tooltipInteractionState) => tooltipInteractionState.active
  );

  // .local/recharts-baseline/src/context/useTooltipAxis.ts
  var useTooltipAxis = () => useAppSelector(selectTooltipAxis);
  var useTooltipAxisBandSize = () => {
    const tooltipAxis = useTooltipAxis();
    const tooltipTicks = useAppSelector(selectTooltipAxisTicks);
    const tooltipAxisScale = useAppSelector(selectTooltipAxisScale);
    return getBandSizeOfAxis({ ...tooltipAxis, scale: tooltipAxisScale }, tooltipTicks);
  };

  // .local/recharts-baseline/src/state/selectors/selectors.ts
  var useChartName = () => {
    return useAppSelector(selectChartName);
  };
  var pickTooltipEventType = (_state, tooltipEventType) => tooltipEventType;
  var pickTrigger = (_state, _tooltipEventType, trigger) => trigger;
  var pickDefaultIndex = (_state, _tooltipEventType, _trigger, defaultIndex) => defaultIndex;
  function getSliced(arr, startIndex, endIndex) {
    if (!Array.isArray(arr)) {
      return arr;
    }
    if (arr && startIndex + endIndex !== 0) {
      return arr.slice(startIndex, endIndex + 1);
    }
    return arr;
  }
  var selectOrderedTooltipTicks = createSelector(
    selectTooltipAxisTicks,
    (ticks2) => sortBy(ticks2, (o) => o.coordinate)
  );
  var selectTooltipInteractionState2 = createSelector(
    [selectTooltipState, pickTooltipEventType, pickTrigger, pickDefaultIndex],
    combineTooltipInteractionState
  );
  var selectActiveIndex = createSelector(
    [selectTooltipInteractionState2, selectTooltipDisplayedData],
    combineActiveTooltipIndex
  );
  var selectTooltipDataKey = (state, tooltipEventType, trigger) => {
    if (tooltipEventType == null) {
      return void 0;
    }
    const tooltipState = selectTooltipState(state);
    if (tooltipEventType === "axis") {
      if (trigger === "hover") {
        return tooltipState.axisInteraction.hover.dataKey;
      }
      return tooltipState.axisInteraction.click.dataKey;
    }
    if (trigger === "hover") {
      return tooltipState.itemInteraction.hover.dataKey;
    }
    return tooltipState.itemInteraction.click.dataKey;
  };
  var selectTooltipPayloadConfigurations2 = createSelector(
    [selectTooltipState, pickTooltipEventType, pickTrigger, pickDefaultIndex],
    combineTooltipPayloadConfigurations
  );
  var selectCoordinateForDefaultIndex = createSelector(
    [
      selectChartWidth,
      selectChartHeight,
      selectChartLayout,
      selectChartOffset,
      selectTooltipAxisTicks,
      pickDefaultIndex,
      selectTooltipPayloadConfigurations2,
      selectTooltipPayloadSearcher
    ],
    combineCoordinateForDefaultIndex
  );
  var selectActiveCoordinate = createSelector(
    [selectTooltipInteractionState2, selectCoordinateForDefaultIndex],
    (tooltipInteractionState, defaultIndexCoordinate) => {
      return tooltipInteractionState.coordinate ?? defaultIndexCoordinate;
    }
  );
  var selectActiveLabel2 = createSelector(selectTooltipAxisTicks, selectActiveIndex, combineActiveLabel);
  function selectFinalData(dataDefinedOnItem, dataDefinedOnChart) {
    if (dataDefinedOnItem != null) {
      return dataDefinedOnItem;
    }
    return dataDefinedOnChart;
  }
  var combineTooltipPayload = (tooltipPayloadConfigurations, activeIndex, chartDataState, tooltipAxis, activeLabel, tooltipPayloadSearcher, tooltipEventType) => {
    if (activeIndex == null || tooltipPayloadSearcher == null) {
      return void 0;
    }
    const { chartData, computedData, dataStartIndex, dataEndIndex } = chartDataState;
    const init = [];
    return tooltipPayloadConfigurations.reduce((agg, { dataDefinedOnItem, settings }) => {
      const finalData = selectFinalData(dataDefinedOnItem, chartData);
      const sliced = getSliced(finalData, dataStartIndex, dataEndIndex);
      const finalDataKey = settings?.dataKey ?? tooltipAxis?.dataKey;
      const finalNameKey = settings?.nameKey;
      let tooltipPayload;
      if (tooltipAxis?.dataKey && !tooltipAxis?.allowDuplicatedCategory && Array.isArray(sliced) && /*
       * If the tooltipEventType is 'axis', we should search for the dataKey in the sliced data
       * because thanks to allowDuplicatedCategory=false, the order of elements in the array
       * no longer matches the order of elements in the original data
       * and so we need to search by the active dataKey + label rather than by index.
       *
       * On the other hand the tooltipEventType 'item' should always search by index
       * because we get the index from interacting over the individual elements
       * which is always accurate, irrespective of the allowDuplicatedCategory setting.
       */
      tooltipEventType === "axis") {
        tooltipPayload = findEntryInArray(sliced, tooltipAxis.dataKey, activeLabel);
      } else {
        tooltipPayload = tooltipPayloadSearcher(sliced, activeIndex, computedData, finalNameKey);
      }
      if (Array.isArray(tooltipPayload)) {
        tooltipPayload.forEach((item) => {
          const newSettings = {
            ...settings,
            name: item.name,
            unit: item.unit,
            // color and fill are erased to keep 100% the identical behaviour to recharts 2.x - but there's nothing stopping us from returning them here. It's technically a breaking change.
            color: void 0,
            // color and fill are erased to keep 100% the identical behaviour to recharts 2.x - but there's nothing stopping us from returning them here. It's technically a breaking change.
            fill: void 0
          };
          agg.push(
            getTooltipEntry({
              tooltipEntrySettings: newSettings,
              dataKey: item.dataKey,
              payload: item.payload,
              // @ts-expect-error getValueByDataKey does not validate the output type
              value: getValueByDataKey(item.payload, item.dataKey),
              name: item.name
            })
          );
        });
      } else {
        agg.push(
          getTooltipEntry({
            tooltipEntrySettings: settings,
            dataKey: finalDataKey,
            payload: tooltipPayload,
            // @ts-expect-error getValueByDataKey does not validate the output type
            value: getValueByDataKey(tooltipPayload, finalDataKey),
            // @ts-expect-error getValueByDataKey does not validate the output type
            name: getValueByDataKey(tooltipPayload, finalNameKey) ?? settings?.name
          })
        );
      }
      return agg;
    }, init);
  };
  var selectTooltipPayload = createSelector(
    [
      selectTooltipPayloadConfigurations2,
      selectActiveIndex,
      selectChartDataWithIndexes,
      selectTooltipAxis,
      selectActiveLabel2,
      selectTooltipPayloadSearcher,
      pickTooltipEventType
    ],
    combineTooltipPayload
  );
  var selectIsTooltipActive2 = createSelector(
    [selectTooltipInteractionState2],
    (tooltipInteractionState) => {
      return { isActive: tooltipInteractionState.active, activeIndex: tooltipInteractionState.index };
    }
  );
  var combineActiveProps = (chartEvent, layout, polarViewBox, tooltipAxisType, tooltipAxisRange, tooltipTicks, orderedTooltipTicks, offset) => {
    if (!chartEvent || !layout || !tooltipAxisType || !tooltipAxisRange || !tooltipTicks) {
      return void 0;
    }
    const rangeObj = inRange(chartEvent.chartX, chartEvent.chartY, layout, polarViewBox, offset);
    if (!rangeObj) {
      return void 0;
    }
    const pos = calculateTooltipPos(rangeObj, layout);
    const activeIndex = calculateActiveTickIndex(
      pos,
      orderedTooltipTicks,
      tooltipTicks,
      tooltipAxisType,
      tooltipAxisRange
    );
    const activeCoordinate = getActiveCoordinate(layout, tooltipTicks, activeIndex, rangeObj);
    return { activeIndex: String(activeIndex), activeCoordinate };
  };

  // .local/recharts-baseline/src/component/Cursor.tsx
  function CursorInternal(props) {
    const { coordinate, payload, index, offset, tooltipAxisBandSize, layout, cursor, tooltipEventType, chartName } = props;
    const activeCoordinate = coordinate;
    const activePayload = payload;
    const activeTooltipIndex = index;
    if (!cursor || !activeCoordinate || chartName !== "ScatterChart" && tooltipEventType !== "axis") {
      return null;
    }
    let restProps, cursorComp;
    if (chartName === "ScatterChart") {
      restProps = activeCoordinate;
      cursorComp = Cross;
    } else if (chartName === "BarChart") {
      restProps = getCursorRectangle(layout, activeCoordinate, offset, tooltipAxisBandSize);
      cursorComp = Rectangle;
    } else if (layout === "radial") {
      const { cx, cy, radius, startAngle, endAngle } = getRadialCursorPoints(activeCoordinate);
      restProps = {
        cx,
        cy,
        startAngle,
        endAngle,
        innerRadius: radius,
        outerRadius: radius
      };
      cursorComp = Sector;
    } else {
      restProps = { points: getCursorPoints(layout, activeCoordinate, offset) };
      cursorComp = Curve;
    }
    const extraClassName = typeof cursor === "object" && "className" in cursor ? cursor.className : void 0;
    const cursorProps = {
      stroke: "#ccc",
      pointerEvents: "none",
      ...offset,
      ...restProps,
      ...filterProps(cursor, false),
      payload: activePayload,
      payloadIndex: activeTooltipIndex,
      className: clsx("recharts-tooltip-cursor", extraClassName)
    };
    return (0, import_react16.isValidElement)(cursor) ? (0, import_react16.cloneElement)(cursor, cursorProps) : (0, import_react16.createElement)(cursorComp, cursorProps);
  }
  function Cursor(props) {
    const tooltipAxisBandSize = useTooltipAxisBandSize();
    const offset = useOffset();
    const layout = useChartLayout();
    const chartName = useChartName();
    return /* @__PURE__ */ React14.createElement(
      CursorInternal,
      {
        ...props,
        coordinate: props.coordinate,
        index: props.index,
        payload: props.payload,
        offset,
        layout,
        tooltipAxisBandSize,
        chartName
      }
    );
  }

  // .local/recharts-baseline/src/context/tooltipPortalContext.tsx
  var import_react17 = __toESM(require_react());
  var TooltipPortalContext = (0, import_react17.createContext)(null);
  var useTooltipPortal = () => (0, import_react17.useContext)(TooltipPortalContext);

  // .local/recharts-baseline/src/synchronisation/useChartSynchronisation.tsx
  var import_react18 = __toESM(require_react());

  // configs/task-deps/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // .local/recharts-baseline/src/util/Events.ts
  var eventCenter = new eventemitter3_default();
  var TOOLTIP_SYNC_EVENT = "recharts.syncEvent.tooltip";
  var BRUSH_SYNC_EVENT = "recharts.syncEvent.brush";

  // .local/recharts-baseline/src/state/optionsSlice.ts
  function arrayTooltipSearcher(data, strIndex) {
    if (!strIndex) return void 0;
    const numIndex = Number.parseInt(strIndex, 10);
    if (isNan(numIndex)) {
      return void 0;
    }
    return data?.[numIndex];
  }
  var initialState4 = {
    chartName: "",
    tooltipPayloadSearcher: void 0,
    eventEmitter: void 0,
    defaultTooltipEventType: "axis"
  };
  var optionsSlice = createSlice({
    name: "options",
    initialState: initialState4,
    reducers: {
      createEventEmitter: (state) => {
        if (state.eventEmitter == null) {
          state.eventEmitter = Symbol("rechartsEventEmitter");
        }
      }
    }
  });
  var optionsReducer = optionsSlice.reducer;
  var { createEventEmitter } = optionsSlice.actions;

  // .local/recharts-baseline/src/synchronisation/syncSelectors.ts
  function selectSynchronisedTooltipState(state) {
    return state.tooltip.syncInteraction;
  }

  // .local/recharts-baseline/src/state/chartDataSlice.ts
  var initialChartDataState = {
    chartData: void 0,
    computedData: void 0,
    dataStartIndex: 0,
    dataEndIndex: 0
  };
  var chartDataSlice = createSlice({
    name: "chartData",
    initialState: initialChartDataState,
    reducers: {
      setChartData(state, action) {
        state.chartData = action.payload;
        if (action.payload == null) {
          state.dataStartIndex = 0;
          state.dataEndIndex = 0;
          return;
        }
        if (action.payload.length > 0 && state.dataEndIndex !== action.payload.length - 1) {
          state.dataEndIndex = action.payload.length - 1;
        }
      },
      setComputedData(state, action) {
        state.computedData = action.payload;
      },
      setDataStartEndIndexes(state, action) {
        const { startIndex, endIndex } = action.payload;
        if (startIndex != null) {
          state.dataStartIndex = startIndex;
        }
        if (endIndex != null) {
          state.dataEndIndex = endIndex;
        }
      }
    }
  });
  var { setChartData, setDataStartEndIndexes, setComputedData } = chartDataSlice.actions;
  var chartDataReducer = chartDataSlice.reducer;

  // .local/recharts-baseline/src/synchronisation/useChartSynchronisation.tsx
  var noop5 = () => {
  };
  function useTooltipSyncEventsListener() {
    const mySyncId = useAppSelector(selectSyncId);
    const myEventEmitter = useAppSelector(selectEventEmitter);
    const dispatch = useAppDispatch();
    const syncMethod = useAppSelector(selectSyncMethod);
    const tooltipTicks = useAppSelector(selectTooltipAxisTicks);
    const layout = useChartLayout();
    const viewBox = useViewBox();
    const className = useAppSelector((state) => state.rootProps.className);
    (0, import_react18.useEffect)(() => {
      if (mySyncId == null) {
        return noop5;
      }
      const listener2 = (incomingSyncId, action, emitter) => {
        if (myEventEmitter === emitter) {
          return;
        }
        if (mySyncId !== incomingSyncId) {
          return;
        }
        if (syncMethod === "index") {
          dispatch(action);
          return;
        }
        if (tooltipTicks == null) {
          return;
        }
        let activeTick;
        if (typeof syncMethod === "function") {
          const syncMethodParam = {
            activeTooltipIndex: action.payload.index == null ? void 0 : Number(action.payload.index),
            isTooltipActive: action.payload.active,
            activeIndex: action.payload.index == null ? void 0 : Number(action.payload.index),
            activeLabel: action.payload.label,
            activeDataKey: action.payload.dataKey,
            activeCoordinate: action.payload.coordinate
          };
          const activeTooltipIndex = syncMethod(tooltipTicks, syncMethodParam);
          activeTick = tooltipTicks[activeTooltipIndex];
        } else if (syncMethod === "value") {
          activeTick = tooltipTicks.find((tick) => String(tick.value) === action.payload.label);
        }
        const { coordinate } = action.payload;
        if (activeTick == null || action.payload.active === false || coordinate == null || viewBox == null) {
          dispatch(
            setSyncInteraction({
              active: false,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0
            })
          );
          return;
        }
        const { x: x2, y: y2 } = coordinate;
        const validateChartX = Math.min(x2, viewBox.x + viewBox.width);
        const validateChartY = Math.min(y2, viewBox.y + viewBox.height);
        const activeCoordinate = {
          x: layout === "horizontal" ? activeTick.coordinate : validateChartX,
          y: layout === "horizontal" ? validateChartY : activeTick.coordinate
        };
        const syncAction = setSyncInteraction({
          active: action.payload.active,
          coordinate: activeCoordinate,
          dataKey: action.payload.dataKey,
          index: String(activeTick.index),
          label: action.payload.label
        });
        dispatch(syncAction);
      };
      eventCenter.on(TOOLTIP_SYNC_EVENT, listener2);
      return () => {
        eventCenter.off(TOOLTIP_SYNC_EVENT, listener2);
      };
    }, [className, dispatch, myEventEmitter, mySyncId, syncMethod, tooltipTicks, layout, viewBox]);
  }
  function useBrushSyncEventsListener() {
    const mySyncId = useAppSelector(selectSyncId);
    const myEventEmitter = useAppSelector(selectEventEmitter);
    const dispatch = useAppDispatch();
    (0, import_react18.useEffect)(() => {
      if (mySyncId == null) {
        return noop5;
      }
      const listener2 = (incomingSyncId, action, emitter) => {
        if (myEventEmitter === emitter) {
          return;
        }
        if (mySyncId === incomingSyncId) {
          dispatch(setDataStartEndIndexes(action));
        }
      };
      eventCenter.on(BRUSH_SYNC_EVENT, listener2);
      return () => {
        eventCenter.off(BRUSH_SYNC_EVENT, listener2);
      };
    }, [dispatch, myEventEmitter, mySyncId]);
  }
  function useSynchronisedEventsFromOtherCharts() {
    const dispatch = useAppDispatch();
    (0, import_react18.useEffect)(() => {
      dispatch(createEventEmitter());
    }, [dispatch]);
    useTooltipSyncEventsListener();
    useBrushSyncEventsListener();
  }
  function useTooltipChartSynchronisation(tooltipEventType, trigger, activeCoordinate, activeLabel, activeIndex, isTooltipActive) {
    const activeDataKey = useAppSelector((state) => selectTooltipDataKey(state, tooltipEventType, trigger));
    const eventEmitterSymbol = useAppSelector(selectEventEmitter);
    const syncId = useAppSelector(selectSyncId);
    const syncMethod = useAppSelector(selectSyncMethod);
    const tooltipState = useAppSelector(selectSynchronisedTooltipState);
    const isReceivingSynchronisation = tooltipState?.active;
    (0, import_react18.useEffect)(() => {
      if (isReceivingSynchronisation) {
        return;
      }
      if (syncId == null) {
        return;
      }
      if (eventEmitterSymbol == null) {
        return;
      }
      const syncAction = setSyncInteraction({
        active: isTooltipActive,
        coordinate: activeCoordinate,
        dataKey: activeDataKey,
        index: activeIndex,
        label: typeof activeLabel === "number" ? String(activeLabel) : activeLabel
      });
      eventCenter.emit(TOOLTIP_SYNC_EVENT, syncId, syncAction, eventEmitterSymbol);
    }, [
      isReceivingSynchronisation,
      activeCoordinate,
      activeDataKey,
      activeIndex,
      activeLabel,
      eventEmitterSymbol,
      syncId,
      syncMethod,
      isTooltipActive
    ]);
  }

  // .local/recharts-baseline/src/component/Tooltip.tsx
  function defaultUniqBy2(entry) {
    return entry.dataKey;
  }
  function renderContent(content, props) {
    if (React15.isValidElement(content)) {
      return React15.cloneElement(content, props);
    }
    if (typeof content === "function") {
      return React15.createElement(content, props);
    }
    return /* @__PURE__ */ React15.createElement(DefaultTooltipContent, { ...props });
  }
  var emptyPayload = [];
  var defaultTooltipProps = {
    allowEscapeViewBox: { x: false, y: false },
    animationDuration: 400,
    animationEasing: "ease",
    axisId: 0,
    contentStyle: {},
    cursor: true,
    filterNull: true,
    isAnimationActive: !Global.isSsr,
    itemSorter: "name",
    itemStyle: {},
    labelStyle: {},
    offset: 10,
    reverseDirection: { x: false, y: false },
    separator: " : ",
    trigger: "hover",
    useTranslate3d: false,
    wrapperStyle: {}
  };
  function Tooltip(outsideProps) {
    const props = resolveDefaultProps(outsideProps, defaultTooltipProps);
    const {
      active: activeFromProps,
      allowEscapeViewBox,
      animationDuration,
      animationEasing,
      content,
      filterNull,
      isAnimationActive,
      offset,
      payloadUniqBy,
      position,
      reverseDirection,
      useTranslate3d,
      wrapperStyle,
      cursor,
      shared: shared2,
      trigger,
      defaultIndex,
      portal: portalFromProps,
      axisId
    } = props;
    const dispatch = useAppDispatch();
    const defaultIndexAsString = typeof defaultIndex === "number" ? String(defaultIndex) : defaultIndex;
    (0, import_react19.useEffect)(() => {
      dispatch(
        setTooltipSettingsState({
          shared: shared2,
          trigger,
          axisId,
          active: activeFromProps,
          defaultIndex: defaultIndexAsString
        })
      );
    }, [dispatch, shared2, trigger, axisId, activeFromProps, defaultIndexAsString]);
    const viewBox = useViewBox();
    const accessibilityLayer = useAccessibilityLayer();
    const tooltipEventType = useTooltipEventType(shared2);
    const { activeIndex, isActive } = useAppSelector(
      (state) => selectIsTooltipActive2(state, tooltipEventType, trigger, defaultIndexAsString)
    );
    const payloadFromRedux = useAppSelector(
      (state) => selectTooltipPayload(state, tooltipEventType, trigger, defaultIndexAsString)
    );
    const labelFromRedux = useAppSelector(
      (state) => selectActiveLabel2(state, tooltipEventType, trigger, defaultIndexAsString)
    );
    const coordinate = useAppSelector(
      (state) => selectActiveCoordinate(state, tooltipEventType, trigger, defaultIndexAsString)
    );
    const payload = payloadFromRedux;
    const tooltipPortalFromContext = useTooltipPortal();
    const finalIsActive = activeFromProps ?? isActive;
    const [lastBoundingBox, updateBoundingBox] = useElementOffset([payload, finalIsActive]);
    const finalLabel = tooltipEventType === "axis" ? labelFromRedux : void 0;
    useTooltipChartSynchronisation(tooltipEventType, trigger, coordinate, finalLabel, activeIndex, finalIsActive);
    const tooltipPortal = portalFromProps ?? tooltipPortalFromContext;
    if (tooltipPortal == null) {
      return null;
    }
    let finalPayload = payload ?? emptyPayload;
    if (!finalIsActive) {
      finalPayload = emptyPayload;
    }
    if (filterNull && finalPayload.length) {
      finalPayload = getUniqPayload(
        payload.filter((entry) => entry.value != null && (entry.hide !== true || props.includeHidden)),
        payloadUniqBy,
        defaultUniqBy2
      );
    }
    const hasPayload = finalPayload.length > 0;
    const tooltipElement = /* @__PURE__ */ React15.createElement(
      TooltipBoundingBox,
      {
        allowEscapeViewBox,
        animationDuration,
        animationEasing,
        isAnimationActive,
        active: finalIsActive,
        coordinate,
        hasPayload,
        offset,
        position,
        reverseDirection,
        useTranslate3d,
        viewBox,
        wrapperStyle,
        lastBoundingBox,
        innerRef: updateBoundingBox,
        hasPortalFromProps: Boolean(portalFromProps)
      },
      renderContent(content, {
        ...props,
        // @ts-expect-error renderContent method expects the payload to be mutable, TODO make it immutable
        payload: finalPayload,
        label: finalLabel,
        active: finalIsActive,
        coordinate,
        accessibilityLayer
      })
    );
    return /* @__PURE__ */ React15.createElement(React15.Fragment, null, (0, import_react_dom2.createPortal)(tooltipElement, tooltipPortal), finalIsActive && /* @__PURE__ */ React15.createElement(
      Cursor,
      {
        cursor,
        tooltipEventType,
        coordinate,
        payload,
        index: activeIndex
      }
    ));
  }

  // .local/recharts-baseline/src/util/LogUtils.ts
  var isDev = false;
  var warn = (condition, format2, ...args) => {
    if (isDev && typeof console !== "undefined" && console.warn) {
      if (format2 === void 0) {
        console.warn("LogUtils requires an error message argument");
      }
      if (!condition) {
        if (format2 === void 0) {
          console.warn(
            "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings."
          );
        } else {
          let argIndex = 0;
          console.warn(format2.replace(/%s/g, () => args[argIndex++]));
        }
      }
    }
  };

  // .local/recharts-baseline/src/component/Cell.tsx
  var Cell = (_props) => null;
  Cell.displayName = "Cell";

  // .local/recharts-baseline/src/component/Text.tsx
  var React16 = __toESM(require_react());
  var import_react20 = __toESM(require_react());

  // .local/recharts-baseline/src/util/DOMUtils.ts
  var stringCache = {
    widthCache: {},
    cacheCount: 0
  };
  var MAX_CACHE_NUM = 2e3;
  var SPAN_STYLE = {
    position: "absolute",
    top: "-20000px",
    left: 0,
    padding: 0,
    margin: 0,
    border: "none",
    whiteSpace: "pre"
  };
  var MEASUREMENT_SPAN_ID = "recharts_measurement_span";
  function removeInvalidKeys(obj) {
    const copyObj = { ...obj };
    Object.keys(copyObj).forEach((key) => {
      if (!copyObj[key]) {
        delete copyObj[key];
      }
    });
    return copyObj;
  }
  var getStringSize = (text, style = {}) => {
    if (text === void 0 || text === null || Global.isSsr) {
      return { width: 0, height: 0 };
    }
    const copyStyle = removeInvalidKeys(style);
    const cacheKey = JSON.stringify({ text, copyStyle });
    if (stringCache.widthCache[cacheKey]) {
      return stringCache.widthCache[cacheKey];
    }
    try {
      let measurementSpan = document.getElementById(MEASUREMENT_SPAN_ID);
      if (!measurementSpan) {
        measurementSpan = document.createElement("span");
        measurementSpan.setAttribute("id", MEASUREMENT_SPAN_ID);
        measurementSpan.setAttribute("aria-hidden", "true");
        document.body.appendChild(measurementSpan);
      }
      const measurementSpanStyle = { ...SPAN_STYLE, ...copyStyle };
      Object.assign(measurementSpan.style, measurementSpanStyle);
      measurementSpan.textContent = `${text}`;
      const rect = measurementSpan.getBoundingClientRect();
      const result = { width: rect.width, height: rect.height };
      stringCache.widthCache[cacheKey] = result;
      if (++stringCache.cacheCount > MAX_CACHE_NUM) {
        stringCache.cacheCount = 0;
        stringCache.widthCache = {};
      }
      return result;
    } catch {
      return { width: 0, height: 0 };
    }
  };

  // .local/recharts-baseline/src/util/ReduceCSSCalc.ts
  var MULTIPLY_OR_DIVIDE_REGEX = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/;
  var ADD_OR_SUBTRACT_REGEX = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/;
  var CSS_LENGTH_UNIT_REGEX = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/;
  var NUM_SPLIT_REGEX = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/;
  var CONVERSION_RATES = {
    cm: 96 / 2.54,
    mm: 96 / 25.4,
    pt: 96 / 72,
    pc: 96 / 6,
    in: 96,
    Q: 96 / (2.54 * 40),
    px: 1
  };
  var FIXED_CSS_LENGTH_UNITS = Object.keys(CONVERSION_RATES);
  var STR_NAN = "NaN";
  function convertToPx(value2, unit2) {
    return value2 * CONVERSION_RATES[unit2];
  }
  var DecimalCSS = class _DecimalCSS {
    constructor(num, unit2) {
      this.num = num;
      this.unit = unit2;
      this.num = num;
      this.unit = unit2;
      if (isNan(num)) {
        this.unit = "";
      }
      if (unit2 !== "" && !CSS_LENGTH_UNIT_REGEX.test(unit2)) {
        this.num = NaN;
        this.unit = "";
      }
      if (FIXED_CSS_LENGTH_UNITS.includes(unit2)) {
        this.num = convertToPx(num, unit2);
        this.unit = "px";
      }
    }
    static parse(str) {
      const [, numStr, unit2] = NUM_SPLIT_REGEX.exec(str) ?? [];
      return new _DecimalCSS(parseFloat(numStr), unit2 ?? "");
    }
    add(other) {
      if (this.unit !== other.unit) {
        return new _DecimalCSS(NaN, "");
      }
      return new _DecimalCSS(this.num + other.num, this.unit);
    }
    subtract(other) {
      if (this.unit !== other.unit) {
        return new _DecimalCSS(NaN, "");
      }
      return new _DecimalCSS(this.num - other.num, this.unit);
    }
    multiply(other) {
      if (this.unit !== "" && other.unit !== "" && this.unit !== other.unit) {
        return new _DecimalCSS(NaN, "");
      }
      return new _DecimalCSS(this.num * other.num, this.unit || other.unit);
    }
    divide(other) {
      if (this.unit !== "" && other.unit !== "" && this.unit !== other.unit) {
        return new _DecimalCSS(NaN, "");
      }
      return new _DecimalCSS(this.num / other.num, this.unit || other.unit);
    }
    toString() {
      return `${this.num}${this.unit}`;
    }
    isNaN() {
      return isNan(this.num);
    }
  };
  function calculateArithmetic(expr) {
    if (expr.includes(STR_NAN)) {
      return STR_NAN;
    }
    let newExpr = expr;
    while (newExpr.includes("*") || newExpr.includes("/")) {
      const [, leftOperand, operator, rightOperand] = MULTIPLY_OR_DIVIDE_REGEX.exec(newExpr) ?? [];
      const lTs = DecimalCSS.parse(leftOperand ?? "");
      const rTs = DecimalCSS.parse(rightOperand ?? "");
      const result = operator === "*" ? lTs.multiply(rTs) : lTs.divide(rTs);
      if (result.isNaN()) {
        return STR_NAN;
      }
      newExpr = newExpr.replace(MULTIPLY_OR_DIVIDE_REGEX, result.toString());
    }
    while (newExpr.includes("+") || /.-\d+(?:\.\d+)?/.test(newExpr)) {
      const [, leftOperand, operator, rightOperand] = ADD_OR_SUBTRACT_REGEX.exec(newExpr) ?? [];
      const lTs = DecimalCSS.parse(leftOperand ?? "");
      const rTs = DecimalCSS.parse(rightOperand ?? "");
      const result = operator === "+" ? lTs.add(rTs) : lTs.subtract(rTs);
      if (result.isNaN()) {
        return STR_NAN;
      }
      newExpr = newExpr.replace(ADD_OR_SUBTRACT_REGEX, result.toString());
    }
    return newExpr;
  }
  var PARENTHESES_REGEX = /\(([^()]*)\)/;
  function calculateParentheses(expr) {
    let newExpr = expr;
    let match;
    while ((match = PARENTHESES_REGEX.exec(newExpr)) != null) {
      const [, parentheticalExpression] = match;
      newExpr = newExpr.replace(PARENTHESES_REGEX, calculateArithmetic(parentheticalExpression));
    }
    return newExpr;
  }
  function evaluateExpression(expression) {
    let newExpr = expression.replace(/\s+/g, "");
    newExpr = calculateParentheses(newExpr);
    newExpr = calculateArithmetic(newExpr);
    return newExpr;
  }
  function safeEvaluateExpression(expression) {
    try {
      return evaluateExpression(expression);
    } catch {
      return STR_NAN;
    }
  }
  function reduceCSSCalc(expression) {
    const result = safeEvaluateExpression(expression.slice(5, -1));
    if (result === STR_NAN) {
      return "";
    }
    return result;
  }

  // .local/recharts-baseline/src/component/Text.tsx
  var BREAKING_SPACES = /[ \f\n\r\t\v\u2028\u2029]+/;
  var calculateWordWidths = ({ children, breakAll, style }) => {
    try {
      let words = [];
      if (!isNullish(children)) {
        if (breakAll) {
          words = children.toString().split("");
        } else {
          words = children.toString().split(BREAKING_SPACES);
        }
      }
      const wordsWithComputedWidth = words.map((word) => ({ word, width: getStringSize(word, style).width }));
      const spaceWidth = breakAll ? 0 : getStringSize("\xA0", style).width;
      return { wordsWithComputedWidth, spaceWidth };
    } catch {
      return null;
    }
  };
  var calculateWordsByLines = ({ maxLines, children, style, breakAll }, initialWordsWithComputedWith, spaceWidth, lineWidth, scaleToFit) => {
    const shouldLimitLines = isNumber(maxLines);
    const text = children;
    const calculate = (words = []) => words.reduce((result, { word, width }) => {
      const currentLine = result[result.length - 1];
      if (currentLine && (lineWidth == null || scaleToFit || currentLine.width + width + spaceWidth < Number(lineWidth))) {
        currentLine.words.push(word);
        currentLine.width += width + spaceWidth;
      } else {
        const newLine = { words: [word], width };
        result.push(newLine);
      }
      return result;
    }, []);
    const originalResult = calculate(initialWordsWithComputedWith);
    const findLongestLine = (words) => words.reduce((a2, b) => a2.width > b.width ? a2 : b);
    if (!shouldLimitLines || scaleToFit) {
      return originalResult;
    }
    const overflows = originalResult.length > maxLines || findLongestLine(originalResult).width > Number(lineWidth);
    if (!overflows) {
      return originalResult;
    }
    const suffix = "\u2026";
    const checkOverflow = (index) => {
      const tempText = text.slice(0, index);
      const words = calculateWordWidths({
        breakAll,
        style,
        children: tempText + suffix
      }).wordsWithComputedWidth;
      const result = calculate(words);
      const doesOverflow = result.length > maxLines || findLongestLine(result).width > Number(lineWidth);
      return [doesOverflow, result];
    };
    let start = 0;
    let end = text.length - 1;
    let iterations = 0;
    let trimmedResult;
    while (start <= end && iterations <= text.length - 1) {
      const middle = Math.floor((start + end) / 2);
      const prev = middle - 1;
      const [doesPrevOverflow, result] = checkOverflow(prev);
      const [doesMiddleOverflow] = checkOverflow(middle);
      if (!doesPrevOverflow && !doesMiddleOverflow) {
        start = middle + 1;
      }
      if (doesPrevOverflow && doesMiddleOverflow) {
        end = middle - 1;
      }
      if (!doesPrevOverflow && doesMiddleOverflow) {
        trimmedResult = result;
        break;
      }
      iterations++;
    }
    return trimmedResult || originalResult;
  };
  var getWordsWithoutCalculate = (children) => {
    const words = !isNullish(children) ? children.toString().split(BREAKING_SPACES) : [];
    return [{ words }];
  };
  var getWordsByLines = ({ width, scaleToFit, children, style, breakAll, maxLines }) => {
    if ((width || scaleToFit) && !Global.isSsr) {
      let wordsWithComputedWidth, spaceWidth;
      const wordWidths = calculateWordWidths({ breakAll, children, style });
      if (wordWidths) {
        const { wordsWithComputedWidth: wcw, spaceWidth: sw } = wordWidths;
        wordsWithComputedWidth = wcw;
        spaceWidth = sw;
      } else {
        return getWordsWithoutCalculate(children);
      }
      return calculateWordsByLines(
        { breakAll, children, maxLines, style },
        wordsWithComputedWidth,
        spaceWidth,
        width,
        scaleToFit
      );
    }
    return getWordsWithoutCalculate(children);
  };
  var DEFAULT_FILL = "#808080";
  var Text = (0, import_react20.forwardRef)(
    ({
      x: propsX = 0,
      y: propsY = 0,
      lineHeight = "1em",
      // Magic number from d3
      capHeight = "0.71em",
      scaleToFit = false,
      textAnchor = "start",
      // Maintain compat with existing charts / default SVG behavior
      verticalAnchor = "end",
      fill = DEFAULT_FILL,
      ...props
    }, ref) => {
      const wordsByLines = (0, import_react20.useMemo)(() => {
        return getWordsByLines({
          breakAll: props.breakAll,
          children: props.children,
          maxLines: props.maxLines,
          scaleToFit,
          style: props.style,
          width: props.width
        });
      }, [props.breakAll, props.children, props.maxLines, scaleToFit, props.style, props.width]);
      const { dx, dy, angle, className, breakAll, ...textProps } = props;
      if (!isNumOrStr(propsX) || !isNumOrStr(propsY)) {
        return null;
      }
      const x2 = propsX + (isNumber(dx) ? dx : 0);
      const y2 = propsY + (isNumber(dy) ? dy : 0);
      let startDy;
      switch (verticalAnchor) {
        case "start":
          startDy = reduceCSSCalc(`calc(${capHeight})`);
          break;
        case "middle":
          startDy = reduceCSSCalc(`calc(${(wordsByLines.length - 1) / 2} * -${lineHeight} + (${capHeight} / 2))`);
          break;
        default:
          startDy = reduceCSSCalc(`calc(${wordsByLines.length - 1} * -${lineHeight})`);
          break;
      }
      const transforms = [];
      if (scaleToFit) {
        const lineWidth = wordsByLines[0].width;
        const { width } = props;
        transforms.push(`scale(${isNumber(width) ? width / lineWidth : 1})`);
      }
      if (angle) {
        transforms.push(`rotate(${angle}, ${x2}, ${y2})`);
      }
      if (transforms.length) {
        textProps.transform = transforms.join(" ");
      }
      return /* @__PURE__ */ React16.createElement(
        "text",
        {
          ...filterProps(textProps, true),
          ref,
          x: x2,
          y: y2,
          className: clsx("recharts-text", className),
          textAnchor,
          fill: fill.includes("url") ? DEFAULT_FILL : fill
        },
        wordsByLines.map((line2, index) => {
          const words = line2.words.join(breakAll ? "" : " ");
          return (
            // duplicate words will cause duplicate keys
            // eslint-disable-next-line react/no-array-index-key
            /* @__PURE__ */ React16.createElement("tspan", { x: x2, dy: index === 0 ? startDy : lineHeight, key: `${words}-${index}` }, words)
          );
        })
      );
    }
  );
  Text.displayName = "Text";

  // .local/recharts-baseline/src/component/Label.tsx
  var React17 = __toESM(require_react());
  var import_react21 = __toESM(require_react());
  var getLabel = (props) => {
    const { value: value2, formatter } = props;
    const label = isNullish(props.children) ? value2 : props.children;
    if (typeof formatter === "function") {
      return formatter(label);
    }
    return label;
  };
  var isLabelContentAFunction = (content) => {
    return content != null && typeof content === "function";
  };
  var getDeltaAngle2 = (startAngle, endAngle) => {
    const sign2 = mathSign(endAngle - startAngle);
    const deltaAngle = Math.min(Math.abs(endAngle - startAngle), 360);
    return sign2 * deltaAngle;
  };
  var renderRadialLabel = (labelProps, label, attrs) => {
    const { position, viewBox, offset, className } = labelProps;
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, clockWise } = viewBox;
    const radius = (innerRadius + outerRadius) / 2;
    const deltaAngle = getDeltaAngle2(startAngle, endAngle);
    const sign2 = deltaAngle >= 0 ? 1 : -1;
    let labelAngle, direction;
    if (position === "insideStart") {
      labelAngle = startAngle + sign2 * offset;
      direction = clockWise;
    } else if (position === "insideEnd") {
      labelAngle = endAngle - sign2 * offset;
      direction = !clockWise;
    } else if (position === "end") {
      labelAngle = endAngle + sign2 * offset;
      direction = clockWise;
    }
    direction = deltaAngle <= 0 ? direction : !direction;
    const startPoint = polarToCartesian(cx, cy, radius, labelAngle);
    const endPoint = polarToCartesian(cx, cy, radius, labelAngle + (direction ? 1 : -1) * 359);
    const path2 = `M${startPoint.x},${startPoint.y}
    A${radius},${radius},0,1,${direction ? 0 : 1},
    ${endPoint.x},${endPoint.y}`;
    const id = isNullish(labelProps.id) ? uniqueId("recharts-radial-line-") : labelProps.id;
    return /* @__PURE__ */ React17.createElement("text", { ...attrs, dominantBaseline: "central", className: clsx("recharts-radial-bar-label", className) }, /* @__PURE__ */ React17.createElement("defs", null, /* @__PURE__ */ React17.createElement("path", { id, d: path2 })), /* @__PURE__ */ React17.createElement("textPath", { xlinkHref: `#${id}` }, label));
  };
  var getAttrsOfPolarLabel = (props) => {
    const { viewBox, offset, position } = props;
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle } = viewBox;
    const midAngle = (startAngle + endAngle) / 2;
    if (position === "outside") {
      const { x: x3, y: y3 } = polarToCartesian(cx, cy, outerRadius + offset, midAngle);
      return {
        x: x3,
        y: y3,
        textAnchor: x3 >= cx ? "start" : "end",
        verticalAnchor: "middle"
      };
    }
    if (position === "center") {
      return {
        x: cx,
        y: cy,
        textAnchor: "middle",
        verticalAnchor: "middle"
      };
    }
    if (position === "centerTop") {
      return {
        x: cx,
        y: cy,
        textAnchor: "middle",
        verticalAnchor: "start"
      };
    }
    if (position === "centerBottom") {
      return {
        x: cx,
        y: cy,
        textAnchor: "middle",
        verticalAnchor: "end"
      };
    }
    const r2 = (innerRadius + outerRadius) / 2;
    const { x: x2, y: y2 } = polarToCartesian(cx, cy, r2, midAngle);
    return {
      x: x2,
      y: y2,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  };
  var getAttrsOfCartesianLabel = (props, viewBox) => {
    const { parentViewBox, offset, position } = props;
    const { x: x2, y: y2, width, height } = viewBox;
    const verticalSign = height >= 0 ? 1 : -1;
    const verticalOffset = verticalSign * offset;
    const verticalEnd = verticalSign > 0 ? "end" : "start";
    const verticalStart = verticalSign > 0 ? "start" : "end";
    const horizontalSign = width >= 0 ? 1 : -1;
    const horizontalOffset = horizontalSign * offset;
    const horizontalEnd = horizontalSign > 0 ? "end" : "start";
    const horizontalStart = horizontalSign > 0 ? "start" : "end";
    if (position === "top") {
      const attrs = {
        x: x2 + width / 2,
        y: y2 - verticalSign * offset,
        textAnchor: "middle",
        verticalAnchor: verticalEnd
      };
      return {
        ...attrs,
        ...parentViewBox ? {
          height: Math.max(y2 - parentViewBox.y, 0),
          width
        } : {}
      };
    }
    if (position === "bottom") {
      const attrs = {
        x: x2 + width / 2,
        y: y2 + height + verticalOffset,
        textAnchor: "middle",
        verticalAnchor: verticalStart
      };
      return {
        ...attrs,
        ...parentViewBox ? {
          height: Math.max(
            parentViewBox.y + parentViewBox.height - (y2 + height),
            0
          ),
          width
        } : {}
      };
    }
    if (position === "left") {
      const attrs = {
        x: x2 - horizontalOffset,
        y: y2 + height / 2,
        textAnchor: horizontalEnd,
        verticalAnchor: "middle"
      };
      return {
        ...attrs,
        ...parentViewBox ? {
          width: Math.max(attrs.x - parentViewBox.x, 0),
          height
        } : {}
      };
    }
    if (position === "right") {
      const attrs = {
        x: x2 + width + horizontalOffset,
        y: y2 + height / 2,
        textAnchor: horizontalStart,
        verticalAnchor: "middle"
      };
      return {
        ...attrs,
        ...parentViewBox ? {
          width: Math.max(
            parentViewBox.x + parentViewBox.width - attrs.x,
            0
          ),
          height
        } : {}
      };
    }
    const sizeAttrs = parentViewBox ? { width, height } : {};
    if (position === "insideLeft") {
      return {
        x: x2 + horizontalOffset,
        y: y2 + height / 2,
        textAnchor: horizontalStart,
        verticalAnchor: "middle",
        ...sizeAttrs
      };
    }
    if (position === "insideRight") {
      return {
        x: x2 + width - horizontalOffset,
        y: y2 + height / 2,
        textAnchor: horizontalEnd,
        verticalAnchor: "middle",
        ...sizeAttrs
      };
    }
    if (position === "insideTop") {
      return {
        x: x2 + width / 2,
        y: y2 + verticalOffset,
        textAnchor: "middle",
        verticalAnchor: verticalStart,
        ...sizeAttrs
      };
    }
    if (position === "insideBottom") {
      return {
        x: x2 + width / 2,
        y: y2 + height - verticalOffset,
        textAnchor: "middle",
        verticalAnchor: verticalEnd,
        ...sizeAttrs
      };
    }
    if (position === "insideTopLeft") {
      return {
        x: x2 + horizontalOffset,
        y: y2 + verticalOffset,
        textAnchor: horizontalStart,
        verticalAnchor: verticalStart,
        ...sizeAttrs
      };
    }
    if (position === "insideTopRight") {
      return {
        x: x2 + width - horizontalOffset,
        y: y2 + verticalOffset,
        textAnchor: horizontalEnd,
        verticalAnchor: verticalStart,
        ...sizeAttrs
      };
    }
    if (position === "insideBottomLeft") {
      return {
        x: x2 + horizontalOffset,
        y: y2 + height - verticalOffset,
        textAnchor: horizontalStart,
        verticalAnchor: verticalEnd,
        ...sizeAttrs
      };
    }
    if (position === "insideBottomRight") {
      return {
        x: x2 + width - horizontalOffset,
        y: y2 + height - verticalOffset,
        textAnchor: horizontalEnd,
        verticalAnchor: verticalEnd,
        ...sizeAttrs
      };
    }
    if (!!position && typeof position === "object" && (isNumber(position.x) || isPercent(position.x)) && (isNumber(position.y) || isPercent(position.y))) {
      return {
        x: x2 + getPercentValue(position.x, width),
        y: y2 + getPercentValue(position.y, height),
        textAnchor: "end",
        verticalAnchor: "end",
        ...sizeAttrs
      };
    }
    return {
      x: x2 + width / 2,
      y: y2 + height / 2,
      textAnchor: "middle",
      verticalAnchor: "middle",
      ...sizeAttrs
    };
  };
  var isPolar = (viewBox) => "cx" in viewBox && isNumber(viewBox.cx);
  function Label({ offset = 5, ...restProps }) {
    const props = { offset, ...restProps };
    const {
      viewBox: viewBoxFromProps,
      position,
      value: value2,
      children,
      content,
      className = "",
      textBreakAll,
      labelRef
    } = props;
    const viewBoxFromContext = useViewBox();
    const viewBox = viewBoxFromProps || viewBoxFromContext;
    if (!viewBox || isNullish(value2) && isNullish(children) && !(0, import_react21.isValidElement)(content) && typeof content !== "function") {
      return null;
    }
    if ((0, import_react21.isValidElement)(content)) {
      const { labelRef: _, ...propsWithoutLabelRef } = props;
      return (0, import_react21.cloneElement)(content, propsWithoutLabelRef);
    }
    let label;
    if (typeof content === "function") {
      label = (0, import_react21.createElement)(content, props);
      if ((0, import_react21.isValidElement)(label)) {
        return label;
      }
    } else {
      label = getLabel(props);
    }
    const isPolarLabel = isPolar(viewBox);
    const attrs = filterProps(props, true);
    if (isPolarLabel && (position === "insideStart" || position === "insideEnd" || position === "end")) {
      return renderRadialLabel(props, label, attrs);
    }
    const positionAttrs = isPolarLabel ? getAttrsOfPolarLabel(props) : getAttrsOfCartesianLabel(props, viewBox);
    return /* @__PURE__ */ React17.createElement(
      Text,
      {
        ref: labelRef,
        className: clsx("recharts-label", className),
        ...attrs,
        ...positionAttrs,
        breakAll: textBreakAll
      },
      label
    );
  }
  Label.displayName = "Label";
  var parseViewBox = (props) => {
    const {
      cx,
      cy,
      angle,
      startAngle,
      endAngle,
      r: r2,
      radius,
      innerRadius,
      outerRadius,
      x: x2,
      y: y2,
      top,
      left,
      width,
      height,
      clockWise,
      labelViewBox
    } = props;
    if (labelViewBox) {
      return labelViewBox;
    }
    if (isNumber(width) && isNumber(height)) {
      if (isNumber(x2) && isNumber(y2)) {
        return { x: x2, y: y2, width, height };
      }
      if (isNumber(top) && isNumber(left)) {
        return { x: top, y: left, width, height };
      }
    }
    if (isNumber(x2) && isNumber(y2)) {
      return { x: x2, y: y2, width: 0, height: 0 };
    }
    if (isNumber(cx) && isNumber(cy)) {
      return {
        cx,
        cy,
        startAngle: startAngle || angle || 0,
        endAngle: endAngle || angle || 0,
        innerRadius: innerRadius || 0,
        outerRadius: outerRadius || radius || r2 || 0,
        clockWise
      };
    }
    if (props.viewBox) {
      return props.viewBox;
    }
    return void 0;
  };
  var parseLabel = (label, viewBox, labelRef) => {
    if (!label) {
      return null;
    }
    const commonProps = { viewBox, labelRef };
    if (label === true) {
      return /* @__PURE__ */ React17.createElement(Label, { key: "label-implicit", ...commonProps });
    }
    if (isNumOrStr(label)) {
      return /* @__PURE__ */ React17.createElement(Label, { key: "label-implicit", value: label, ...commonProps });
    }
    if ((0, import_react21.isValidElement)(label)) {
      if (label.type === Label) {
        return (0, import_react21.cloneElement)(label, { key: "label-implicit", ...commonProps });
      }
      return /* @__PURE__ */ React17.createElement(Label, { key: "label-implicit", content: label, ...commonProps });
    }
    if (isLabelContentAFunction(label)) {
      return /* @__PURE__ */ React17.createElement(Label, { key: "label-implicit", content: label, ...commonProps });
    }
    if (label && typeof label === "object") {
      return /* @__PURE__ */ React17.createElement(Label, { ...label, key: "label-implicit", ...commonProps });
    }
    return null;
  };
  var renderCallByParent = (parentProps, viewBox, checkPropsLabel = true) => {
    if (!parentProps || !parentProps.children && checkPropsLabel && !parentProps.label) {
      return null;
    }
    const { children, labelRef } = parentProps;
    const parentViewBox = parseViewBox(parentProps);
    const explicitChildren = findAllByType(children, Label).map((child, index) => {
      return (0, import_react21.cloneElement)(child, {
        viewBox: viewBox || parentViewBox,
        // eslint-disable-next-line react/no-array-index-key
        key: `label-${index}`
      });
    });
    if (!checkPropsLabel) {
      return explicitChildren;
    }
    const implicitLabel = parseLabel(parentProps.label, viewBox || parentViewBox, labelRef);
    return [implicitLabel, ...explicitChildren];
  };
  Label.parseViewBox = parseViewBox;
  Label.renderCallByParent = renderCallByParent;

  // .local/recharts-baseline/src/component/LabelList.tsx
  var React18 = __toESM(require_react());
  var import_react22 = __toESM(require_react());

  // configs/task-deps/node_modules/es-toolkit/dist/array/last.mjs
  function last(arr) {
    return arr[arr.length - 1];
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
  function toArray2(value2) {
    return Array.isArray(value2) ? value2 : Array.from(value2);
  }

  // configs/task-deps/node_modules/es-toolkit/dist/compat/array/last.mjs
  function last2(array3) {
    if (!isArrayLike(array3) || array3.length === 0) return;
    return last(toArray2(array3));
  }

  // .local/recharts-baseline/src/component/LabelList.tsx
  var defaultAccessor = (entry) => Array.isArray(entry.value) ? last2(entry.value) : entry.value;
  function LabelList({ valueAccessor = defaultAccessor, ...restProps }) {
    const { data, dataKey, clockWise, id, textBreakAll, ...others } = restProps;
    if (!data || !data.length) {
      return null;
    }
    return /* @__PURE__ */ React18.createElement(Layer, { className: "recharts-label-list" }, data.map((entry, index) => {
      const value2 = isNullish(dataKey) ? valueAccessor(entry, index) : getValueByDataKey(entry && entry.payload, dataKey);
      const idProps = isNullish(id) ? {} : { id: `${id}-${index}` };
      return /* @__PURE__ */ React18.createElement(
        Label,
        {
          ...filterProps(entry, true),
          ...others,
          ...idProps,
          parentViewBox: entry.parentViewBox,
          value: value2,
          textBreakAll,
          viewBox: Label.parseViewBox(isNullish(clockWise) ? entry : { ...entry, clockWise }),
          key: `label-${index}`,
          index
        }
      );
    }));
  }
  LabelList.displayName = "LabelList";
  function parseLabelList(label, data) {
    if (!label) {
      return null;
    }
    if (label === true) {
      return /* @__PURE__ */ React18.createElement(LabelList, { key: "labelList-implicit", data });
    }
    if (React18.isValidElement(label) || isLabelContentAFunction(label)) {
      return /* @__PURE__ */ React18.createElement(LabelList, { key: "labelList-implicit", data, content: label });
    }
    if (typeof label === "object") {
      return /* @__PURE__ */ React18.createElement(LabelList, { data, ...label, key: "labelList-implicit" });
    }
    return null;
  }
  function renderCallByParent2(parentProps, data, checkPropsLabel = true) {
    if (!parentProps || !parentProps.children && checkPropsLabel && !parentProps.label) {
      return null;
    }
    const { children } = parentProps;
    const explicitChildren = findAllByType(children, LabelList).map(
      (child, index) => (0, import_react22.cloneElement)(child, {
        data,
        // eslint-disable-next-line react/no-array-index-key
        key: `labelList-${index}`
      })
    );
    if (!checkPropsLabel) {
      return explicitChildren;
    }
    const implicitLabelList = parseLabelList(parentProps.label, data);
    return [implicitLabelList, ...explicitChildren];
  }
  LabelList.renderCallByParent = renderCallByParent2;

  // .local/recharts-baseline/src/state/polarAxisSlice.ts
  var initialState5 = {
    radiusAxis: {},
    angleAxis: {}
  };
  var polarAxisSlice = createSlice({
    name: "polarAxis",
    initialState: initialState5,
    reducers: {
      addRadiusAxis(state, action) {
        state.radiusAxis[action.payload.id] = castDraft(action.payload);
      },
      removeRadiusAxis(state, action) {
        delete state.radiusAxis[action.payload.id];
      },
      addAngleAxis(state, action) {
        state.angleAxis[action.payload.id] = castDraft(action.payload);
      },
      removeAngleAxis(state, action) {
        delete state.angleAxis[action.payload.id];
      }
    }
  });
  var { addRadiusAxis, removeRadiusAxis, addAngleAxis, removeAngleAxis } = polarAxisSlice.actions;
  var polarAxisReducer = polarAxisSlice.reducer;

  // .local/recharts-baseline/src/state/SetGraphicalItem.ts
  var import_react23 = __toESM(require_react());

  // .local/recharts-baseline/src/state/graphicalItemsSlice.ts
  var initialState6 = {
    countOfBars: 0,
    cartesianItems: [],
    polarItems: []
  };
  var graphicalItemsSlice = createSlice({
    name: "graphicalItems",
    initialState: initialState6,
    reducers: {
      addBar(state) {
        state.countOfBars += 1;
      },
      removeBar(state) {
        state.countOfBars -= 1;
      },
      addCartesianGraphicalItem(state, action) {
        state.cartesianItems.push(castDraft(action.payload));
      },
      removeCartesianGraphicalItem(state, action) {
        const index = current(state).cartesianItems.indexOf(castDraft(action.payload));
        if (index > -1) {
          state.cartesianItems.splice(index, 1);
        }
      },
      addPolarGraphicalItem(state, action) {
        state.polarItems.push(castDraft(action.payload));
      },
      removePolarGraphicalItem(state, action) {
        const index = current(state).polarItems.indexOf(castDraft(action.payload));
        if (index > -1) {
          state.polarItems.splice(index, 1);
        }
      }
    }
  });
  var {
    addBar,
    removeBar,
    addCartesianGraphicalItem,
    removeCartesianGraphicalItem,
    addPolarGraphicalItem,
    removePolarGraphicalItem
  } = graphicalItemsSlice.actions;
  var graphicalItemsReducer = graphicalItemsSlice.reducer;

  // .local/recharts-baseline/src/state/SetGraphicalItem.ts
  function SetCartesianGraphicalItem(props) {
    const dispatch = useAppDispatch();
    (0, import_react23.useEffect)(() => {
      const settings = {
        ...props,
        stackId: getNormalizedStackId(props.stackId)
      };
      dispatch(addCartesianGraphicalItem(settings));
      return () => {
        dispatch(removeCartesianGraphicalItem(settings));
      };
    }, [dispatch, props]);
    return null;
  }

  // .local/recharts-baseline/src/util/ActiveShapeUtils.tsx
  var React20 = __toESM(require_react());
  var import_react25 = __toESM(require_react());

  // configs/task-deps/node_modules/es-toolkit/dist/compat/predicate/isPlainObject.mjs
  function isPlainObject5(object2) {
    if (typeof object2 !== "object") return false;
    if (object2 == null) return false;
    if (Object.getPrototypeOf(object2) === null) return true;
    if (Object.prototype.toString.call(object2) !== "[object Object]") {
      var _Object$getOwnPropert;
      const tag = object2[Symbol.toStringTag];
      if (tag == null) return false;
      if (!((_Object$getOwnPropert = Object.getOwnPropertyDescriptor(object2, Symbol.toStringTag)) === null || _Object$getOwnPropert === void 0 ? void 0 : _Object$getOwnPropert.writable)) return false;
      return object2.toString() === `[object ${tag}]`;
    }
    let proto2 = object2;
    while (Object.getPrototypeOf(proto2) !== null) proto2 = Object.getPrototypeOf(proto2);
    return Object.getPrototypeOf(object2) === proto2;
  }

  // .local/recharts-baseline/src/shape/Trapezoid.tsx
  var React19 = __toESM(require_react());
  var import_react24 = __toESM(require_react());
  var getTrapezoidPath = (x2, y2, upperWidth, lowerWidth, height) => {
    const widthGap = upperWidth - lowerWidth;
    let path2;
    path2 = `M ${x2},${y2}`;
    path2 += `L ${x2 + upperWidth},${y2}`;
    path2 += `L ${x2 + upperWidth - widthGap / 2},${y2 + height}`;
    path2 += `L ${x2 + upperWidth - widthGap / 2 - lowerWidth},${y2 + height}`;
    path2 += `L ${x2},${y2} Z`;
    return path2;
  };
  var defaultProps3 = {
    x: 0,
    y: 0,
    upperWidth: 0,
    lowerWidth: 0,
    height: 0,
    isUpdateAnimationActive: false,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease"
  };
  var Trapezoid = (props) => {
    const trapezoidProps = resolveDefaultProps(props, defaultProps3);
    const pathRef = (0, import_react24.useRef)();
    const [totalLength, setTotalLength] = (0, import_react24.useState)(-1);
    (0, import_react24.useEffect)(() => {
      if (pathRef.current && pathRef.current.getTotalLength) {
        try {
          const pathTotalLength = pathRef.current.getTotalLength();
          if (pathTotalLength) {
            setTotalLength(pathTotalLength);
          }
        } catch {
        }
      }
    }, []);
    const { x: x2, y: y2, upperWidth, lowerWidth, height, className } = trapezoidProps;
    const { animationEasing, animationDuration, animationBegin, isUpdateAnimationActive } = trapezoidProps;
    if (x2 !== +x2 || y2 !== +y2 || upperWidth !== +upperWidth || lowerWidth !== +lowerWidth || height !== +height || upperWidth === 0 && lowerWidth === 0 || height === 0) {
      return null;
    }
    const layerClass = clsx("recharts-trapezoid", className);
    if (!isUpdateAnimationActive) {
      return /* @__PURE__ */ React19.createElement("g", null, /* @__PURE__ */ React19.createElement(
        "path",
        {
          ...filterProps(trapezoidProps, true),
          className: layerClass,
          d: getTrapezoidPath(x2, y2, upperWidth, lowerWidth, height)
        }
      ));
    }
    return /* @__PURE__ */ React19.createElement(
      Animate,
      {
        canBegin: totalLength > 0,
        from: { upperWidth: 0, lowerWidth: 0, height, x: x2, y: y2 },
        to: { upperWidth, lowerWidth, height, x: x2, y: y2 },
        duration: animationDuration,
        animationEasing,
        isActive: isUpdateAnimationActive
      },
      ({
        upperWidth: currUpperWidth,
        lowerWidth: currLowerWidth,
        height: currHeight,
        x: currX,
        y: currY
      }) => /* @__PURE__ */ React19.createElement(
        Animate,
        {
          canBegin: totalLength > 0,
          from: `0px ${totalLength === -1 ? 1 : totalLength}px`,
          to: `${totalLength}px 0px`,
          attributeName: "strokeDasharray",
          begin: animationBegin,
          duration: animationDuration,
          easing: animationEasing
        },
        /* @__PURE__ */ React19.createElement(
          "path",
          {
            ...filterProps(trapezoidProps, true),
            className: layerClass,
            d: getTrapezoidPath(currX, currY, currUpperWidth, currLowerWidth, currHeight),
            ref: pathRef
          }
        )
      )
    );
  };

  // .local/recharts-baseline/src/util/ActiveShapeUtils.tsx
  function defaultPropTransformer(option, props) {
    return {
      ...props,
      ...option
    };
  }
  function isSymbolsProps(shapeType, _elementProps) {
    return shapeType === "symbols";
  }
  function ShapeSelector({
    shapeType,
    elementProps
  }) {
    switch (shapeType) {
      case "rectangle":
        return /* @__PURE__ */ React20.createElement(Rectangle, { ...elementProps });
      case "trapezoid":
        return /* @__PURE__ */ React20.createElement(Trapezoid, { ...elementProps });
      case "sector":
        return /* @__PURE__ */ React20.createElement(Sector, { ...elementProps });
      case "symbols":
        if (isSymbolsProps(shapeType, elementProps)) {
          return /* @__PURE__ */ React20.createElement(Symbols, { ...elementProps });
        }
        break;
      default:
        return null;
    }
  }
  function getPropsFromShapeOption(option) {
    if ((0, import_react25.isValidElement)(option)) {
      return option.props;
    }
    return option;
  }
  function Shape({
    option,
    shapeType,
    propTransformer = defaultPropTransformer,
    activeClassName = "recharts-active-shape",
    isActive,
    ...props
  }) {
    let shape;
    if ((0, import_react25.isValidElement)(option)) {
      shape = (0, import_react25.cloneElement)(option, { ...props, ...getPropsFromShapeOption(option) });
    } else if (typeof option === "function") {
      shape = option(props);
    } else if (isPlainObject5(option) && typeof option !== "boolean") {
      const nextProps = propTransformer(option, props);
      shape = /* @__PURE__ */ React20.createElement(ShapeSelector, { shapeType, elementProps: nextProps });
    } else {
      const elementProps = props;
      shape = /* @__PURE__ */ React20.createElement(ShapeSelector, { shapeType, elementProps });
    }
    if (isActive) {
      return /* @__PURE__ */ React20.createElement(Layer, { className: activeClassName }, shape);
    }
    return shape;
  }

  // .local/recharts-baseline/src/context/tooltipContext.tsx
  var useMouseEnterItemDispatch = (onMouseEnterFromProps, dataKey) => {
    const dispatch = useAppDispatch();
    return (data, index) => (event) => {
      onMouseEnterFromProps?.(data, index, event);
      dispatch(
        setActiveMouseOverItemIndex({
          activeIndex: String(index),
          activeDataKey: dataKey,
          activeCoordinate: data.tooltipPosition
        })
      );
    };
  };
  var useMouseLeaveItemDispatch = (onMouseLeaveFromProps) => {
    const dispatch = useAppDispatch();
    return (data, index) => (event) => {
      onMouseLeaveFromProps?.(data, index, event);
      dispatch(mouseLeaveItem());
    };
  };
  var useMouseClickItemDispatch = (onMouseClickFromProps, dataKey) => {
    const dispatch = useAppDispatch();
    return (data, index) => (event) => {
      onMouseClickFromProps?.(data, index, event);
      dispatch(
        setActiveClickItemIndex({
          activeIndex: String(index),
          activeDataKey: dataKey,
          activeCoordinate: data.tooltipPosition
        })
      );
    };
  };

  // .local/recharts-baseline/src/state/SetTooltipEntrySettings.tsx
  var import_react26 = __toESM(require_react());
  function SetTooltipEntrySettings({ fn, args }) {
    const dispatch = useAppDispatch();
    const isPanorama = useIsPanorama();
    (0, import_react26.useEffect)(() => {
      if (isPanorama) {
        return void 0;
      }
      const tooltipEntrySettings = fn(args);
      dispatch(addTooltipEntrySettings(tooltipEntrySettings));
      return () => {
        dispatch(removeTooltipEntrySettings(tooltipEntrySettings));
      };
    }, [fn, args, dispatch, isPanorama]);
    return null;
  }

  // .local/recharts-baseline/src/state/SetLegendPayload.ts
  var import_react27 = __toESM(require_react());
  var noop6 = () => {
  };
  function SetLegendPayload({ legendPayload }) {
    const dispatch = useAppDispatch();
    const isPanorama = useIsPanorama();
    (0, import_react27.useEffect)(() => {
      if (isPanorama) {
        return noop6;
      }
      dispatch(addLegendPayload(legendPayload));
      return () => {
        dispatch(removeLegendPayload(legendPayload));
      };
    }, [dispatch, isPanorama, legendPayload]);
    return null;
  }

  // .local/recharts-baseline/src/util/useAnimationId.tsx
  var import_react28 = __toESM(require_react());
  function useAnimationId(input, prefix = "animation-") {
    const animationId = (0, import_react28.useRef)(uniqueId(prefix));
    const prevProps = (0, import_react28.useRef)(input);
    if (prevProps.current !== input) {
      animationId.current = uniqueId(prefix);
      prevProps.current = input;
    }
    return animationId.current;
  }

  // .local/recharts-baseline/src/context/CartesianGraphicalItemContext.tsx
  var React21 = __toESM(require_react());
  var import_react29 = __toESM(require_react());
  var noop7 = () => {
  };
  var ErrorBarDirectionDispatchContext = (0, import_react29.createContext)({
    addErrorBar: noop7,
    removeErrorBar: noop7
  });
  var initialContextState = {
    data: [],
    xAxisId: "xAxis-0",
    yAxisId: "yAxis-0",
    dataPointFormatter: () => ({ x: 0, y: 0, value: 0 }),
    errorBarOffset: 0
  };
  var ErrorBarContext = (0, import_react29.createContext)(initialContextState);
  function SetErrorBarContext(props) {
    const { children, ...rest } = props;
    return /* @__PURE__ */ React21.createElement(ErrorBarContext.Provider, { value: rest }, children);
  }
  var CartesianGraphicalItemContext = ({
    children,
    xAxisId,
    yAxisId,
    zAxisId,
    dataKey,
    data,
    stackId,
    hide,
    type,
    barSize
  }) => {
    const [errorBars, updateErrorBars] = React21.useState([]);
    const addErrorBar = (0, import_react29.useCallback)(
      (errorBar) => {
        updateErrorBars((prev) => [...prev, errorBar]);
      },
      [updateErrorBars]
    );
    const removeErrorBar = (0, import_react29.useCallback)(
      (errorBar) => {
        updateErrorBars((prev) => prev.filter((eb) => eb !== errorBar));
      },
      [updateErrorBars]
    );
    const isPanorama = useIsPanorama();
    return /* @__PURE__ */ React21.createElement(ErrorBarDirectionDispatchContext.Provider, { value: { addErrorBar, removeErrorBar } }, /* @__PURE__ */ React21.createElement(
      SetCartesianGraphicalItem,
      {
        type,
        data,
        xAxisId,
        yAxisId,
        zAxisId,
        dataKey,
        errorBars,
        stackId,
        hide,
        barSize,
        isPanorama
      }
    ), children);
  };

  // .local/recharts-baseline/src/cartesian/GraphicalItemClipPath.tsx
  var React22 = __toESM(require_react());
  function useNeedsClip(xAxisId, yAxisId) {
    const xAxis = useAppSelector((state) => selectXAxisSettings(state, xAxisId));
    const yAxis = useAppSelector((state) => selectYAxisSettings(state, yAxisId));
    const needClipX = xAxis?.allowDataOverflow ?? implicitXAxis.allowDataOverflow;
    const needClipY = yAxis?.allowDataOverflow ?? implicitYAxis.allowDataOverflow;
    const needClip = needClipX || needClipY;
    return { needClip, needClipX, needClipY };
  }
  function GraphicalItemClipPath({ xAxisId, yAxisId, clipPathId }) {
    const offset = useOffset();
    const { needClipX, needClipY, needClip } = useNeedsClip(xAxisId, yAxisId);
    if (!needClip) {
      return null;
    }
    const { left, top, width, height } = offset;
    return /* @__PURE__ */ React22.createElement("clipPath", { id: `clipPath-${clipPathId}` }, /* @__PURE__ */ React22.createElement(
      "rect",
      {
        x: needClipX ? left : left - width / 2,
        y: needClipY ? top : top - height / 2,
        width: needClipX ? width : width * 2,
        height: needClipY ? height : height * 2
      }
    ));
  }

  // .local/recharts-baseline/src/context/chartDataContext.tsx
  var import_react30 = __toESM(require_react());
  var ChartDataContextProvider = (props) => {
    const { chartData } = props;
    const dispatch = useAppDispatch();
    const isPanorama = useIsPanorama();
    (0, import_react30.useEffect)(() => {
      if (isPanorama) {
        return () => {
        };
      }
      dispatch(setChartData(chartData));
      return () => {
        dispatch(setChartData(void 0));
      };
    }, [chartData, dispatch, isPanorama]);
    return null;
  };

  // .local/recharts-baseline/src/state/brushSlice.ts
  var initialState7 = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    padding: { top: 0, right: 0, bottom: 0, left: 0 }
  };
  var brushSlice = createSlice({
    name: "brush",
    initialState: initialState7,
    reducers: {
      setBrushSettings(_state, action) {
        if (action.payload == null) {
          return initialState7;
        }
        return action.payload;
      }
    }
  });
  var { setBrushSettings } = brushSlice.actions;
  var brushReducer = brushSlice.reducer;

  // .local/recharts-baseline/src/util/CartesianUtils.ts
  var ScaleHelper = class _ScaleHelper {
    static {
      this.EPS = 1e-4;
    }
    static create(obj) {
      return new _ScaleHelper(obj);
    }
    constructor(scale) {
      this.scale = scale;
    }
    get domain() {
      return this.scale.domain;
    }
    get range() {
      return this.scale.range;
    }
    get rangeMin() {
      return this.range()[0];
    }
    get rangeMax() {
      return this.range()[1];
    }
    get bandwidth() {
      return this.scale.bandwidth;
    }
    apply(value2, { bandAware, position } = {}) {
      if (value2 === void 0) {
        return void 0;
      }
      if (position) {
        switch (position) {
          case "start": {
            return this.scale(value2);
          }
          case "middle": {
            const offset = this.bandwidth ? this.bandwidth() / 2 : 0;
            return this.scale(value2) + offset;
          }
          case "end": {
            const offset = this.bandwidth ? this.bandwidth() : 0;
            return this.scale(value2) + offset;
          }
          default: {
            return this.scale(value2);
          }
        }
      }
      if (bandAware) {
        const offset = this.bandwidth ? this.bandwidth() / 2 : 0;
        return this.scale(value2) + offset;
      }
      return this.scale(value2);
    }
    isInRange(value2) {
      const range4 = this.range();
      const first = range4[0];
      const last3 = range4[range4.length - 1];
      return first <= last3 ? value2 >= first && value2 <= last3 : value2 >= last3 && value2 <= first;
    }
  };
  function normalizeAngle(angle) {
    return (angle % 180 + 180) % 180;
  }
  var getAngledRectangleWidth = ({ width, height }, angle = 0) => {
    const normalizedAngle = normalizeAngle(angle);
    const angleRadians = normalizedAngle * Math.PI / 180;
    const angleThreshold = Math.atan(height / width);
    const angledWidth = angleRadians > angleThreshold && angleRadians < Math.PI - angleThreshold ? height / Math.sin(angleRadians) : width / Math.cos(angleRadians);
    return Math.abs(angledWidth);
  };

  // .local/recharts-baseline/src/state/referenceElementsSlice.ts
  var initialState8 = {
    dots: [],
    areas: [],
    lines: []
  };
  var referenceElementsSlice = createSlice({
    name: "referenceElements",
    initialState: initialState8,
    reducers: {
      addDot: (state, action) => {
        state.dots.push(action.payload);
      },
      removeDot: (state, action) => {
        const index = current(state).dots.findIndex((dot) => dot === action.payload);
        if (index !== -1) {
          state.dots.splice(index, 1);
        }
      },
      addArea: (state, action) => {
        state.areas.push(action.payload);
      },
      removeArea: (state, action) => {
        const index = current(state).areas.findIndex((area2) => area2 === action.payload);
        if (index !== -1) {
          state.areas.splice(index, 1);
        }
      },
      addLine: (state, action) => {
        state.lines.push(action.payload);
      },
      removeLine: (state, action) => {
        const index = current(state).lines.findIndex((line2) => line2 === action.payload);
        if (index !== -1) {
          state.lines.splice(index, 1);
        }
      }
    }
  });
  var { addDot, removeDot, addArea, removeArea, addLine, removeLine } = referenceElementsSlice.actions;
  var referenceElementsReducer = referenceElementsSlice.reducer;

  // .local/recharts-baseline/src/container/ClipPathProvider.tsx
  var React23 = __toESM(require_react());
  var import_react31 = __toESM(require_react());
  var ClipPathIdContext = (0, import_react31.createContext)(void 0);
  var ClipPathProvider = ({ children }) => {
    const [clipPathId] = (0, import_react31.useState)(`${uniqueId("recharts")}-clip`);
    const offset = useOffset();
    if (offset == null) {
      return null;
    }
    const { left, top, height, width } = offset;
    return /* @__PURE__ */ React23.createElement(ClipPathIdContext.Provider, { value: clipPathId }, /* @__PURE__ */ React23.createElement("defs", null, /* @__PURE__ */ React23.createElement("clipPath", { id: clipPathId }, /* @__PURE__ */ React23.createElement("rect", { x: left, y: top, height, width }))), children);
  };

  // .local/recharts-baseline/src/cartesian/CartesianAxis.tsx
  var React24 = __toESM(require_react());
  var import_react32 = __toESM(require_react());

  // .local/recharts-baseline/src/util/ShallowEqual.ts
  function shallowEqual(a2, b) {
    for (const key in a2) {
      if ({}.hasOwnProperty.call(a2, key) && (!{}.hasOwnProperty.call(b, key) || a2[key] !== b[key])) {
        return false;
      }
    }
    for (const key in b) {
      if ({}.hasOwnProperty.call(b, key) && !{}.hasOwnProperty.call(a2, key)) {
        return false;
      }
    }
    return true;
  }

  // .local/recharts-baseline/src/util/getEveryNthWithCondition.ts
  function getEveryNthWithCondition(array3, n, isValid) {
    if (n < 1) {
      return [];
    }
    if (n === 1 && isValid === void 0) {
      return array3;
    }
    const result = [];
    for (let i = 0; i < array3.length; i += n) {
      if (isValid === void 0 || isValid(array3[i]) === true) {
        result.push(array3[i]);
      } else {
        return void 0;
      }
    }
    return result;
  }

  // .local/recharts-baseline/src/util/TickUtils.ts
  function getAngledTickWidth(contentSize, unitSize, angle) {
    const size = { width: contentSize.width + unitSize.width, height: contentSize.height + unitSize.height };
    return getAngledRectangleWidth(size, angle);
  }
  function getTickBoundaries(viewBox, sign2, sizeKey) {
    const isWidth = sizeKey === "width";
    const { x: x2, y: y2, width, height } = viewBox;
    if (sign2 === 1) {
      return {
        start: isWidth ? x2 : y2,
        end: isWidth ? x2 + width : y2 + height
      };
    }
    return {
      start: isWidth ? x2 + width : y2 + height,
      end: isWidth ? x2 : y2
    };
  }
  function isVisible(sign2, tickPosition, getSize, start, end) {
    if (sign2 * tickPosition < sign2 * start || sign2 * tickPosition > sign2 * end) {
      return false;
    }
    const size = getSize();
    return sign2 * (tickPosition - sign2 * size / 2 - start) >= 0 && sign2 * (tickPosition + sign2 * size / 2 - end) <= 0;
  }
  function getNumberIntervalTicks(ticks2, interval) {
    return getEveryNthWithCondition(ticks2, interval + 1);
  }

  // .local/recharts-baseline/src/cartesian/getEquidistantTicks.ts
  function getEquidistantTicks(sign2, boundaries, getTickSize, ticks2, minTickGap) {
    const result = (ticks2 || []).slice();
    const { start: initialStart, end } = boundaries;
    let index = 0;
    let stepsize = 1;
    let start = initialStart;
    while (stepsize <= result.length) {
      const entry = ticks2?.[index];
      if (entry === void 0) {
        return getEveryNthWithCondition(ticks2, stepsize);
      }
      const i = index;
      let size;
      const getSize = () => {
        if (size === void 0) {
          size = getTickSize(entry, i);
        }
        return size;
      };
      const tickCoord = entry.coordinate;
      const isShow = index === 0 || isVisible(sign2, tickCoord, getSize, start, end);
      if (!isShow) {
        index = 0;
        start = initialStart;
        stepsize += 1;
      }
      if (isShow) {
        start = tickCoord + sign2 * (getSize() / 2 + minTickGap);
        index += stepsize;
      }
    }
    return [];
  }

  // .local/recharts-baseline/src/cartesian/getTicks.ts
  function getTicksEnd(sign2, boundaries, getTickSize, ticks2, minTickGap) {
    const result = (ticks2 || []).slice();
    const len = result.length;
    const { start } = boundaries;
    let { end } = boundaries;
    for (let i = len - 1; i >= 0; i--) {
      let entry = result[i];
      let size;
      const getSize = () => {
        if (size === void 0) {
          size = getTickSize(entry, i);
        }
        return size;
      };
      if (i === len - 1) {
        const gap = sign2 * (entry.coordinate + sign2 * getSize() / 2 - end);
        result[i] = entry = {
          ...entry,
          tickCoord: gap > 0 ? entry.coordinate - gap * sign2 : entry.coordinate
        };
      } else {
        result[i] = entry = { ...entry, tickCoord: entry.coordinate };
      }
      const isShow = isVisible(sign2, entry.tickCoord, getSize, start, end);
      if (isShow) {
        end = entry.tickCoord - sign2 * (getSize() / 2 + minTickGap);
        result[i] = { ...entry, isShow: true };
      }
    }
    return result;
  }
  function getTicksStart(sign2, boundaries, getTickSize, ticks2, minTickGap, preserveEnd) {
    const result = (ticks2 || []).slice();
    const len = result.length;
    let { start, end } = boundaries;
    if (preserveEnd) {
      let tail = ticks2[len - 1];
      const tailSize = getTickSize(tail, len - 1);
      const tailGap = sign2 * (tail.coordinate + sign2 * tailSize / 2 - end);
      result[len - 1] = tail = {
        ...tail,
        tickCoord: tailGap > 0 ? tail.coordinate - tailGap * sign2 : tail.coordinate
      };
      const isTailShow = isVisible(sign2, tail.tickCoord, () => tailSize, start, end);
      if (isTailShow) {
        end = tail.tickCoord - sign2 * (tailSize / 2 + minTickGap);
        result[len - 1] = { ...tail, isShow: true };
      }
    }
    const count = preserveEnd ? len - 1 : len;
    for (let i = 0; i < count; i++) {
      let entry = result[i];
      let size;
      const getSize = () => {
        if (size === void 0) {
          size = getTickSize(entry, i);
        }
        return size;
      };
      if (i === 0) {
        const gap = sign2 * (entry.coordinate - sign2 * getSize() / 2 - start);
        result[i] = entry = {
          ...entry,
          tickCoord: gap < 0 ? entry.coordinate - gap * sign2 : entry.coordinate
        };
      } else {
        result[i] = entry = { ...entry, tickCoord: entry.coordinate };
      }
      const isShow = isVisible(sign2, entry.tickCoord, getSize, start, end);
      if (isShow) {
        start = entry.tickCoord + sign2 * (getSize() / 2 + minTickGap);
        result[i] = { ...entry, isShow: true };
      }
    }
    return result;
  }
  function getTicks(props, fontSize, letterSpacing) {
    const { tick, ticks: ticks2, viewBox, minTickGap, orientation, interval, tickFormatter, unit: unit2, angle } = props;
    if (!ticks2 || !ticks2.length || !tick) {
      return [];
    }
    if (isNumber(interval) || Global.isSsr) {
      return getNumberIntervalTicks(ticks2, isNumber(interval) ? interval : 0) ?? [];
    }
    let candidates = [];
    const sizeKey = orientation === "top" || orientation === "bottom" ? "width" : "height";
    const unitSize = unit2 && sizeKey === "width" ? getStringSize(unit2, { fontSize, letterSpacing }) : { width: 0, height: 0 };
    const getTickSize = (content, index) => {
      const value2 = typeof tickFormatter === "function" ? tickFormatter(content.value, index) : content.value;
      return sizeKey === "width" ? getAngledTickWidth(getStringSize(value2, { fontSize, letterSpacing }), unitSize, angle) : getStringSize(value2, { fontSize, letterSpacing })[sizeKey];
    };
    const sign2 = ticks2.length >= 2 ? mathSign(ticks2[1].coordinate - ticks2[0].coordinate) : 1;
    const boundaries = getTickBoundaries(viewBox, sign2, sizeKey);
    if (interval === "equidistantPreserveStart") {
      return getEquidistantTicks(sign2, boundaries, getTickSize, ticks2, minTickGap);
    }
    if (interval === "preserveStart" || interval === "preserveStartEnd") {
      candidates = getTicksStart(sign2, boundaries, getTickSize, ticks2, minTickGap, interval === "preserveStartEnd");
    } else {
      candidates = getTicksEnd(sign2, boundaries, getTickSize, ticks2, minTickGap);
    }
    return candidates.filter((entry) => entry.isShow);
  }

  // .local/recharts-baseline/src/cartesian/CartesianAxis.tsx
  var CartesianAxis = class _CartesianAxis extends import_react32.Component {
    static {
      this.displayName = "CartesianAxis";
    }
    static {
      this.defaultProps = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        viewBox: { x: 0, y: 0, width: 0, height: 0 },
        // The orientation of axis
        orientation: "bottom",
        // The ticks
        ticks: [],
        stroke: "#666",
        tickLine: true,
        axisLine: true,
        tick: true,
        mirror: false,
        minTickGap: 5,
        // The width or height of tick
        tickSize: 6,
        tickMargin: 2,
        interval: "preserveEnd"
      };
    }
    constructor(props) {
      super(props);
      this.tickRefs = React24.createRef();
      this.tickRefs.current = [];
      this.state = { fontSize: "", letterSpacing: "" };
    }
    shouldComponentUpdate({ viewBox, ...restProps }, nextState) {
      const { viewBox: viewBoxOld, ...restPropsOld } = this.props;
      return !shallowEqual(viewBox, viewBoxOld) || !shallowEqual(restProps, restPropsOld) || !shallowEqual(nextState, this.state);
    }
    /**
     * Calculate the coordinates of endpoints in ticks
     * @param  data The data of a simple tick
     * @return (x1, y1): The coordinate of endpoint close to tick text
     *  (x2, y2): The coordinate of endpoint close to axis
     */
    getTickLineCoord(data) {
      const { x: x2, y: y2, width, height, orientation, tickSize, mirror, tickMargin } = this.props;
      let x1, x22, y1, y22, tx, ty;
      const sign2 = mirror ? -1 : 1;
      const finalTickSize = data.tickSize || tickSize;
      const tickCoord = isNumber(data.tickCoord) ? data.tickCoord : data.coordinate;
      switch (orientation) {
        case "top":
          x1 = x22 = data.coordinate;
          y22 = y2 + +!mirror * height;
          y1 = y22 - sign2 * finalTickSize;
          ty = y1 - sign2 * tickMargin;
          tx = tickCoord;
          break;
        case "left":
          y1 = y22 = data.coordinate;
          x22 = x2 + +!mirror * width;
          x1 = x22 - sign2 * finalTickSize;
          tx = x1 - sign2 * tickMargin;
          ty = tickCoord;
          break;
        case "right":
          y1 = y22 = data.coordinate;
          x22 = x2 + +mirror * width;
          x1 = x22 + sign2 * finalTickSize;
          tx = x1 + sign2 * tickMargin;
          ty = tickCoord;
          break;
        default:
          x1 = x22 = data.coordinate;
          y22 = y2 + +mirror * height;
          y1 = y22 + sign2 * finalTickSize;
          ty = y1 + sign2 * tickMargin;
          tx = tickCoord;
          break;
      }
      return { line: { x1, y1, x2: x22, y2: y22 }, tick: { x: tx, y: ty } };
    }
    getTickTextAnchor() {
      const { orientation, mirror } = this.props;
      let textAnchor;
      switch (orientation) {
        case "left":
          textAnchor = mirror ? "start" : "end";
          break;
        case "right":
          textAnchor = mirror ? "end" : "start";
          break;
        default:
          textAnchor = "middle";
          break;
      }
      return textAnchor;
    }
    getTickVerticalAnchor() {
      const { orientation, mirror } = this.props;
      switch (orientation) {
        case "left":
        case "right":
          return "middle";
        case "top":
          return mirror ? "start" : "end";
        default:
          return mirror ? "end" : "start";
      }
    }
    renderAxisLine() {
      const { x: x2, y: y2, width, height, orientation, mirror, axisLine } = this.props;
      let props = {
        ...filterProps(this.props, false),
        ...filterProps(axisLine, false),
        fill: "none"
      };
      if (orientation === "top" || orientation === "bottom") {
        const needHeight = +(orientation === "top" && !mirror || orientation === "bottom" && mirror);
        props = {
          ...props,
          x1: x2,
          y1: y2 + needHeight * height,
          x2: x2 + width,
          y2: y2 + needHeight * height
        };
      } else {
        const needWidth = +(orientation === "left" && !mirror || orientation === "right" && mirror);
        props = {
          ...props,
          x1: x2 + needWidth * width,
          y1: y2,
          x2: x2 + needWidth * width,
          y2: y2 + height
        };
      }
      return /* @__PURE__ */ React24.createElement("line", { ...props, className: clsx("recharts-cartesian-axis-line", get(axisLine, "className")) });
    }
    static renderTickItem(option, props, value2) {
      let tickItem;
      const combinedClassName = clsx(props.className, "recharts-cartesian-axis-tick-value");
      if (React24.isValidElement(option)) {
        tickItem = React24.cloneElement(option, { ...props, className: combinedClassName });
      } else if (typeof option === "function") {
        tickItem = option({ ...props, className: combinedClassName });
      } else {
        let className = "recharts-cartesian-axis-tick-value";
        if (typeof option !== "boolean") {
          className = clsx(className, option.className);
        }
        tickItem = /* @__PURE__ */ React24.createElement(Text, { ...props, className }, value2);
      }
      return tickItem;
    }
    /**
     * render the ticks
     * @param {string} fontSize Fontsize to consider for tick spacing
     * @param {string} letterSpacing Letter spacing to consider for tick spacing
     * @param {Array} ticks The ticks to actually render (overrides what was passed in props)
     * @return {ReactElement | null} renderedTicks
     */
    renderTicks(fontSize, letterSpacing, ticks2 = []) {
      const { tickLine, stroke, tick, tickFormatter, unit: unit2 } = this.props;
      const finalTicks = getTicks({ ...this.props, ticks: ticks2 }, fontSize, letterSpacing);
      const textAnchor = this.getTickTextAnchor();
      const verticalAnchor = this.getTickVerticalAnchor();
      const axisProps = filterProps(this.props, false);
      const customTickProps = filterProps(tick, false);
      const tickLineProps = {
        ...axisProps,
        fill: "none",
        ...filterProps(tickLine, false)
      };
      const items = finalTicks.map((entry, i) => {
        const { line: lineCoord, tick: tickCoord } = this.getTickLineCoord(entry);
        const tickProps = {
          textAnchor,
          verticalAnchor,
          ...axisProps,
          stroke: "none",
          fill: stroke,
          ...customTickProps,
          ...tickCoord,
          index: i,
          payload: entry,
          visibleTicksCount: finalTicks.length,
          tickFormatter
        };
        return /* @__PURE__ */ React24.createElement(
          Layer,
          {
            className: "recharts-cartesian-axis-tick",
            key: `tick-${entry.value}-${entry.coordinate}-${entry.tickCoord}`,
            ...adaptEventsOfChild(this.props, entry, i)
          },
          tickLine && /* @__PURE__ */ React24.createElement(
            "line",
            {
              ...tickLineProps,
              ...lineCoord,
              className: clsx("recharts-cartesian-axis-tick-line", get(tickLine, "className"))
            }
          ),
          tick && _CartesianAxis.renderTickItem(
            tick,
            tickProps,
            `${typeof tickFormatter === "function" ? tickFormatter(entry.value, i) : entry.value}${unit2 || ""}`
          )
        );
      });
      return items.length > 0 ? /* @__PURE__ */ React24.createElement("g", { className: "recharts-cartesian-axis-ticks" }, items) : null;
    }
    render() {
      const { axisLine, width, height, className, hide } = this.props;
      if (hide) {
        return null;
      }
      const { ticks: ticks2 } = this.props;
      if (width != null && width <= 0 || height != null && height <= 0) {
        return null;
      }
      return /* @__PURE__ */ React24.createElement(
        Layer,
        {
          className: clsx("recharts-cartesian-axis", className),
          ref: (ref) => {
            if (ref) {
              const tickNodes = ref.getElementsByClassName("recharts-cartesian-axis-tick-value");
              this.tickRefs.current = Array.from(tickNodes);
              const tick = tickNodes[0];
              if (tick) {
                const calculatedFontSize = window.getComputedStyle(tick).fontSize;
                const calculatedLetterSpacing = window.getComputedStyle(tick).letterSpacing;
                if (calculatedFontSize !== this.state.fontSize || calculatedLetterSpacing !== this.state.letterSpacing) {
                  this.setState({
                    fontSize: window.getComputedStyle(tick).fontSize,
                    letterSpacing: window.getComputedStyle(tick).letterSpacing
                  });
                }
              }
            }
          }
        },
        axisLine && this.renderAxisLine(),
        this.renderTicks(this.state.fontSize, this.state.letterSpacing, ticks2),
        Label.renderCallByParent(this.props)
      );
    }
  };

  // .local/recharts-baseline/src/cartesian/CartesianGrid.tsx
  var React25 = __toESM(require_react());
  var Background = (props) => {
    const { fill } = props;
    if (!fill || fill === "none") {
      return null;
    }
    const { fillOpacity, x: x2, y: y2, width, height, ry } = props;
    return /* @__PURE__ */ React25.createElement(
      "rect",
      {
        x: x2,
        y: y2,
        ry,
        width,
        height,
        stroke: "none",
        fill,
        fillOpacity,
        className: "recharts-cartesian-grid-bg"
      }
    );
  };
  function renderLineItem(option, props) {
    let lineItem;
    if (React25.isValidElement(option)) {
      lineItem = React25.cloneElement(option, props);
    } else if (typeof option === "function") {
      lineItem = option(props);
    } else {
      const { x1, y1, x2, y2, key, ...others } = props;
      const { offset: __, ...restOfFilteredProps } = filterProps(others, false);
      lineItem = /* @__PURE__ */ React25.createElement("line", { ...restOfFilteredProps, x1, y1, x2, y2, fill: "none", key });
    }
    return lineItem;
  }
  function HorizontalGridLines(props) {
    const { x: x2, width, horizontal = true, horizontalPoints } = props;
    if (!horizontal || !horizontalPoints || !horizontalPoints.length) {
      return null;
    }
    const { xAxisId, yAxisId, ...otherLineItemProps } = props;
    const items = horizontalPoints.map((entry, i) => {
      const lineItemProps = {
        ...otherLineItemProps,
        x1: x2,
        y1: entry,
        x2: x2 + width,
        y2: entry,
        key: `line-${i}`,
        index: i
      };
      return renderLineItem(horizontal, lineItemProps);
    });
    return /* @__PURE__ */ React25.createElement("g", { className: "recharts-cartesian-grid-horizontal" }, items);
  }
  function VerticalGridLines(props) {
    const { y: y2, height, vertical = true, verticalPoints } = props;
    if (!vertical || !verticalPoints || !verticalPoints.length) {
      return null;
    }
    const { xAxisId, yAxisId, ...otherLineItemProps } = props;
    const items = verticalPoints.map((entry, i) => {
      const lineItemProps = {
        ...otherLineItemProps,
        x1: entry,
        y1: y2,
        x2: entry,
        y2: y2 + height,
        key: `line-${i}`,
        index: i
      };
      return renderLineItem(vertical, lineItemProps);
    });
    return /* @__PURE__ */ React25.createElement("g", { className: "recharts-cartesian-grid-vertical" }, items);
  }
  function HorizontalStripes(props) {
    const { horizontalFill, fillOpacity, x: x2, y: y2, width, height, horizontalPoints, horizontal = true } = props;
    if (!horizontal || !horizontalFill || !horizontalFill.length) {
      return null;
    }
    const roundedSortedHorizontalPoints = horizontalPoints.map((e) => Math.round(e + y2 - y2)).sort((a2, b) => a2 - b);
    if (y2 !== roundedSortedHorizontalPoints[0]) {
      roundedSortedHorizontalPoints.unshift(0);
    }
    const items = roundedSortedHorizontalPoints.map((entry, i) => {
      const lastStripe = !roundedSortedHorizontalPoints[i + 1];
      const lineHeight = lastStripe ? y2 + height - entry : roundedSortedHorizontalPoints[i + 1] - entry;
      if (lineHeight <= 0) {
        return null;
      }
      const colorIndex = i % horizontalFill.length;
      return /* @__PURE__ */ React25.createElement(
        "rect",
        {
          key: `react-${i}`,
          y: entry,
          x: x2,
          height: lineHeight,
          width,
          stroke: "none",
          fill: horizontalFill[colorIndex],
          fillOpacity,
          className: "recharts-cartesian-grid-bg"
        }
      );
    });
    return /* @__PURE__ */ React25.createElement("g", { className: "recharts-cartesian-gridstripes-horizontal" }, items);
  }
  function VerticalStripes(props) {
    const { vertical = true, verticalFill, fillOpacity, x: x2, y: y2, width, height, verticalPoints } = props;
    if (!vertical || !verticalFill || !verticalFill.length) {
      return null;
    }
    const roundedSortedVerticalPoints = verticalPoints.map((e) => Math.round(e + x2 - x2)).sort((a2, b) => a2 - b);
    if (x2 !== roundedSortedVerticalPoints[0]) {
      roundedSortedVerticalPoints.unshift(0);
    }
    const items = roundedSortedVerticalPoints.map((entry, i) => {
      const lastStripe = !roundedSortedVerticalPoints[i + 1];
      const lineWidth = lastStripe ? x2 + width - entry : roundedSortedVerticalPoints[i + 1] - entry;
      if (lineWidth <= 0) {
        return null;
      }
      const colorIndex = i % verticalFill.length;
      return /* @__PURE__ */ React25.createElement(
        "rect",
        {
          key: `react-${i}`,
          x: entry,
          y: y2,
          width: lineWidth,
          height,
          stroke: "none",
          fill: verticalFill[colorIndex],
          fillOpacity,
          className: "recharts-cartesian-grid-bg"
        }
      );
    });
    return /* @__PURE__ */ React25.createElement("g", { className: "recharts-cartesian-gridstripes-vertical" }, items);
  }
  var defaultVerticalCoordinatesGenerator = ({ xAxis, width, height, offset }, syncWithTicks) => getCoordinatesOfGrid(
    getTicks({
      ...CartesianAxis.defaultProps,
      ...xAxis,
      ticks: getTicksOfAxis(xAxis, true),
      viewBox: { x: 0, y: 0, width, height }
    }),
    offset.left,
    offset.left + offset.width,
    syncWithTicks
  );
  var defaultHorizontalCoordinatesGenerator = ({ yAxis, width, height, offset }, syncWithTicks) => getCoordinatesOfGrid(
    getTicks({
      ...CartesianAxis.defaultProps,
      ...yAxis,
      ticks: getTicksOfAxis(yAxis, true),
      viewBox: { x: 0, y: 0, width, height }
    }),
    offset.top,
    offset.top + offset.height,
    syncWithTicks
  );
  var defaultProps4 = {
    horizontal: true,
    vertical: true,
    // The ordinates of horizontal grid lines
    horizontalPoints: [],
    // The abscissas of vertical grid lines
    verticalPoints: [],
    stroke: "#ccc",
    fill: "none",
    // The fill of colors of grid lines
    verticalFill: [],
    horizontalFill: [],
    xAxisId: 0,
    yAxisId: 0
  };
  function CartesianGrid(props) {
    const chartWidth = useChartWidth();
    const chartHeight = useChartHeight();
    const offset = useOffset();
    const propsIncludingDefaults = {
      ...resolveDefaultProps(props, defaultProps4),
      x: isNumber(props.x) ? props.x : offset.left,
      y: isNumber(props.y) ? props.y : offset.top,
      width: isNumber(props.width) ? props.width : offset.width,
      height: isNumber(props.height) ? props.height : offset.height
    };
    const { xAxisId, yAxisId, x: x2, y: y2, width, height, syncWithTicks, horizontalValues, verticalValues } = propsIncludingDefaults;
    const isPanorama = useIsPanorama();
    const xAxis = useAppSelector(
      (state) => selectAxisPropsNeededForCartesianGridTicksGenerator(state, "xAxis", xAxisId, isPanorama)
    );
    const yAxis = useAppSelector(
      (state) => selectAxisPropsNeededForCartesianGridTicksGenerator(state, "yAxis", yAxisId, isPanorama)
    );
    if (!isNumber(width) || width <= 0 || !isNumber(height) || height <= 0 || !isNumber(x2) || x2 !== +x2 || !isNumber(y2) || y2 !== +y2) {
      return null;
    }
    const verticalCoordinatesGenerator = propsIncludingDefaults.verticalCoordinatesGenerator || defaultVerticalCoordinatesGenerator;
    const horizontalCoordinatesGenerator = propsIncludingDefaults.horizontalCoordinatesGenerator || defaultHorizontalCoordinatesGenerator;
    let { horizontalPoints, verticalPoints } = propsIncludingDefaults;
    if ((!horizontalPoints || !horizontalPoints.length) && typeof horizontalCoordinatesGenerator === "function") {
      const isHorizontalValues = horizontalValues && horizontalValues.length;
      const generatorResult = horizontalCoordinatesGenerator(
        {
          yAxis: yAxis ? {
            ...yAxis,
            ticks: isHorizontalValues ? horizontalValues : yAxis.ticks
          } : void 0,
          width: chartWidth,
          height: chartHeight,
          offset
        },
        isHorizontalValues ? true : syncWithTicks
      );
      warn(
        Array.isArray(generatorResult),
        `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof generatorResult}]`
      );
      if (Array.isArray(generatorResult)) {
        horizontalPoints = generatorResult;
      }
    }
    if ((!verticalPoints || !verticalPoints.length) && typeof verticalCoordinatesGenerator === "function") {
      const isVerticalValues = verticalValues && verticalValues.length;
      const generatorResult = verticalCoordinatesGenerator(
        {
          xAxis: xAxis ? {
            ...xAxis,
            ticks: isVerticalValues ? verticalValues : xAxis.ticks
          } : void 0,
          width: chartWidth,
          height: chartHeight,
          offset
        },
        isVerticalValues ? true : syncWithTicks
      );
      warn(
        Array.isArray(generatorResult),
        `verticalCoordinatesGenerator should return Array but instead it returned [${typeof generatorResult}]`
      );
      if (Array.isArray(generatorResult)) {
        verticalPoints = generatorResult;
      }
    }
    return /* @__PURE__ */ React25.createElement("g", { className: "recharts-cartesian-grid" }, /* @__PURE__ */ React25.createElement(
      Background,
      {
        fill: propsIncludingDefaults.fill,
        fillOpacity: propsIncludingDefaults.fillOpacity,
        x: propsIncludingDefaults.x,
        y: propsIncludingDefaults.y,
        width: propsIncludingDefaults.width,
        height: propsIncludingDefaults.height,
        ry: propsIncludingDefaults.ry
      }
    ), /* @__PURE__ */ React25.createElement(HorizontalStripes, { ...propsIncludingDefaults, horizontalPoints }), /* @__PURE__ */ React25.createElement(VerticalStripes, { ...propsIncludingDefaults, verticalPoints }), /* @__PURE__ */ React25.createElement(
      HorizontalGridLines,
      {
        ...propsIncludingDefaults,
        offset,
        horizontalPoints,
        xAxis,
        yAxis
      }
    ), /* @__PURE__ */ React25.createElement(
      VerticalGridLines,
      {
        ...propsIncludingDefaults,
        offset,
        verticalPoints,
        xAxis,
        yAxis
      }
    ));
  }
  CartesianGrid.displayName = "CartesianGrid";

  // .local/recharts-baseline/src/cartesian/Scatter.tsx
  var React28 = __toESM(require_react());
  var import_react34 = __toESM(require_react());

  // .local/recharts-baseline/src/cartesian/ZAxis.tsx
  var React26 = __toESM(require_react());
  var import_react33 = __toESM(require_react());

  // .local/recharts-baseline/src/state/cartesianAxisSlice.ts
  var initialState9 = {
    xAxis: {},
    yAxis: {},
    zAxis: {}
  };
  var cartesianAxisSlice = createSlice({
    name: "cartesianAxis",
    initialState: initialState9,
    reducers: {
      addXAxis(state, action) {
        state.xAxis[action.payload.id] = castDraft(action.payload);
      },
      removeXAxis(state, action) {
        delete state.xAxis[action.payload.id];
      },
      addYAxis(state, action) {
        state.yAxis[action.payload.id] = castDraft(action.payload);
      },
      removeYAxis(state, action) {
        delete state.yAxis[action.payload.id];
      },
      addZAxis(state, action) {
        state.zAxis[action.payload.id] = castDraft(action.payload);
      },
      removeZAxis(state, action) {
        delete state.zAxis[action.payload.id];
      },
      updateYAxisWidth(state, action) {
        const { id, width } = action.payload;
        if (state.yAxis[id]) {
          state.yAxis[id] = {
            ...state.yAxis[id],
            width
          };
        }
      }
    }
  });
  var { addXAxis, removeXAxis, addYAxis, removeYAxis, addZAxis, removeZAxis, updateYAxisWidth } = cartesianAxisSlice.actions;
  var cartesianAxisReducer = cartesianAxisSlice.reducer;

  // .local/recharts-baseline/src/cartesian/ZAxis.tsx
  function SetZAxisSettings(settings) {
    const dispatch = useAppDispatch();
    (0, import_react33.useEffect)(() => {
      dispatch(addZAxis(settings));
      return () => {
        dispatch(removeZAxis(settings));
      };
    }, [settings, dispatch]);
    return null;
  }
  var ZAxis = class extends import_react33.Component {
    static {
      this.displayName = "ZAxis";
    }
    static {
      this.defaultProps = {
        zAxisId: 0,
        range: implicitZAxis.range,
        scale: implicitZAxis.scale,
        type: implicitZAxis.type
      };
    }
    render() {
      return /* @__PURE__ */ React26.createElement(
        SetZAxisSettings,
        {
          domain: this.props.domain,
          id: this.props.zAxisId,
          dataKey: this.props.dataKey,
          name: this.props.name,
          unit: this.props.unit,
          range: this.props.range,
          scale: this.props.scale,
          type: this.props.type,
          allowDuplicatedCategory: implicitZAxis.allowDuplicatedCategory,
          allowDataOverflow: implicitZAxis.allowDataOverflow,
          reversed: implicitZAxis.reversed,
          includeHidden: implicitZAxis.includeHidden
        }
      );
    }
  };

  // .local/recharts-baseline/src/util/ScatterUtils.tsx
  var React27 = __toESM(require_react());
  function ScatterSymbol({
    option,
    isActive,
    ...props
  }) {
    if (typeof option === "string") {
      return /* @__PURE__ */ React27.createElement(Shape, { option: /* @__PURE__ */ React27.createElement(Symbols, { type: option, ...props }), isActive, shapeType: "symbols", ...props });
    }
    return /* @__PURE__ */ React27.createElement(Shape, { option, isActive, shapeType: "symbols", ...props });
  }

  // .local/recharts-baseline/src/state/selectors/scatterSelectors.ts
  var selectXAxisWithScale = (state, xAxisId, _yAxisId, _zAxisId, _scatterSettings, _cells, isPanorama) => selectAxisWithScale(state, "xAxis", xAxisId, isPanorama);
  var selectXAxisTicks = (state, xAxisId, _yAxisId, _zAxisId, _scatterSettings, _cells, isPanorama) => selectTicksOfGraphicalItem(state, "xAxis", xAxisId, isPanorama);
  var selectYAxisWithScale = (state, _xAxisId, yAxisId, _zAxisId, _scatterSettings, _cells, isPanorama) => selectAxisWithScale(state, "yAxis", yAxisId, isPanorama);
  var selectYAxisTicks = (state, _xAxisId, yAxisId, _zAxisId, _scatterSettings, _cells, isPanorama) => selectTicksOfGraphicalItem(state, "yAxis", yAxisId, isPanorama);
  var selectZAxis = (state, _xAxisId, _yAxisId, zAxisId) => selectZAxisWithScale(state, "zAxis", zAxisId, false);
  var pickScatterSettings = (_state, _xAxisId, _yAxisId, _zAxisId, scatterSettings) => scatterSettings;
  var pickCells = (_state, _xAxisId, _yAxisId, _zAxisId, _scatterSettings, cells) => cells;
  var scatterChartDataSelector = (state, xAxisId, yAxisId, _zAxisId, _scatterSettings, _cells, isPanorama) => selectChartDataWithIndexesIfNotInPanorama(state, xAxisId, yAxisId, isPanorama);
  var selectSynchronisedScatterSettings = createSelector(
    [selectUnfilteredCartesianItems, pickScatterSettings],
    (graphicalItems, scatterSettingsFromProps) => {
      if (graphicalItems.some(
        (cgis) => cgis.type === "scatter" && scatterSettingsFromProps.dataKey === cgis.dataKey && scatterSettingsFromProps.data === cgis.data
      )) {
        return scatterSettingsFromProps;
      }
      return void 0;
    }
  );
  var selectScatterPoints = createSelector(
    [
      scatterChartDataSelector,
      selectXAxisWithScale,
      selectXAxisTicks,
      selectYAxisWithScale,
      selectYAxisTicks,
      selectZAxis,
      selectSynchronisedScatterSettings,
      pickCells
    ],
    ({ chartData, dataStartIndex, dataEndIndex }, xAxis, xAxisTicks, yAxis, yAxisTicks, zAxis, scatterSettings, cells) => {
      if (scatterSettings == null) {
        return void 0;
      }
      let displayedData;
      if (scatterSettings?.data != null && scatterSettings.data.length > 0) {
        displayedData = scatterSettings.data;
      } else {
        displayedData = chartData?.slice(dataStartIndex, dataEndIndex + 1);
      }
      if (displayedData == null || xAxis == null || yAxis == null || xAxisTicks == null || yAxisTicks == null || xAxisTicks?.length === 0 || yAxisTicks?.length === 0) {
        return void 0;
      }
      return computeScatterPoints({
        displayedData,
        xAxis,
        yAxis,
        zAxis,
        scatterSettings,
        xAxisTicks,
        yAxisTicks,
        cells
      });
    }
  );

  // .local/recharts-baseline/src/cartesian/Scatter.tsx
  var computeLegendPayloadFromScatterProps = (props) => {
    const { dataKey, name, fill, legendType, hide } = props;
    return [
      {
        inactive: hide,
        dataKey,
        type: legendType,
        color: fill,
        value: getTooltipNameProp(name, dataKey),
        payload: props
      }
    ];
  };
  function ScatterLine({ points, props }) {
    const { line: line2, lineType, lineJointType } = props;
    if (!line2) {
      return null;
    }
    const scatterProps = filterProps(props, false);
    const customLineProps = filterProps(line2, false);
    let linePoints, lineItem;
    if (lineType === "joint") {
      linePoints = points.map((entry) => ({ x: entry.cx, y: entry.cy }));
    } else if (lineType === "fitting") {
      const { xmin, xmax, a: a2, b } = getLinearRegression(points);
      const linearExp = (x2) => a2 * x2 + b;
      linePoints = [
        { x: xmin, y: linearExp(xmin) },
        { x: xmax, y: linearExp(xmax) }
      ];
    }
    const lineProps = {
      ...scatterProps,
      fill: "none",
      stroke: scatterProps && scatterProps.fill,
      ...customLineProps,
      points: linePoints
    };
    if (React28.isValidElement(line2)) {
      lineItem = React28.cloneElement(line2, lineProps);
    } else if (typeof line2 === "function") {
      lineItem = line2(lineProps);
    } else {
      lineItem = /* @__PURE__ */ React28.createElement(Curve, { ...lineProps, type: lineJointType });
    }
    return /* @__PURE__ */ React28.createElement(Layer, { className: "recharts-scatter-line", key: "recharts-scatter-line" }, lineItem);
  }
  function ScatterSymbols(props) {
    const { points, showLabels, allOtherScatterProps } = props;
    const { shape, activeShape, dataKey } = allOtherScatterProps;
    const baseProps = filterProps(allOtherScatterProps, false);
    const activeIndex = useAppSelector(selectActiveTooltipIndex);
    const {
      onMouseEnter: onMouseEnterFromProps,
      onClick: onItemClickFromProps,
      onMouseLeave: onMouseLeaveFromProps,
      ...restOfAllOtherProps
    } = allOtherScatterProps;
    const onMouseEnterFromContext = useMouseEnterItemDispatch(onMouseEnterFromProps, allOtherScatterProps.dataKey);
    const onMouseLeaveFromContext = useMouseLeaveItemDispatch(onMouseLeaveFromProps);
    const onClickFromContext = useMouseClickItemDispatch(onItemClickFromProps, allOtherScatterProps.dataKey);
    if (points == null) {
      return null;
    }
    return /* @__PURE__ */ React28.createElement(React28.Fragment, null, /* @__PURE__ */ React28.createElement(ScatterLine, { points, props: allOtherScatterProps }), points.map((entry, i) => {
      const isActive = activeShape && activeIndex === String(i);
      const option = isActive ? activeShape : shape;
      const symbolProps = {
        key: `symbol-${i}`,
        ...baseProps,
        ...entry,
        [DATA_ITEM_INDEX_ATTRIBUTE_NAME]: i,
        [DATA_ITEM_DATAKEY_ATTRIBUTE_NAME]: String(dataKey)
      };
      return /* @__PURE__ */ React28.createElement(
        Layer,
        {
          className: "recharts-scatter-symbol",
          ...adaptEventsOfChild(restOfAllOtherProps, entry, i),
          onMouseEnter: onMouseEnterFromContext(entry, i),
          onMouseLeave: onMouseLeaveFromContext(entry, i),
          onClick: onClickFromContext(entry, i),
          key: `symbol-${entry?.cx}-${entry?.cy}-${entry?.size}-${i}`
        },
        /* @__PURE__ */ React28.createElement(ScatterSymbol, { option, isActive, ...symbolProps })
      );
    }), showLabels && LabelList.renderCallByParent(allOtherScatterProps, points));
  }
  function SymbolsWithAnimation({
    previousPointsRef,
    props
  }) {
    const { points, isAnimationActive, animationBegin, animationDuration, animationEasing } = props;
    const prevPoints = previousPointsRef.current;
    const animationId = useAnimationId(props, "recharts-scatter-");
    const [isAnimating, setIsAnimating] = (0, import_react34.useState)(false);
    const handleAnimationEnd = (0, import_react34.useCallback)(() => {
      setIsAnimating(false);
    }, []);
    const handleAnimationStart = (0, import_react34.useCallback)(() => {
      setIsAnimating(true);
    }, []);
    return /* @__PURE__ */ React28.createElement(
      Animate,
      {
        begin: animationBegin,
        duration: animationDuration,
        isActive: isAnimationActive,
        easing: animationEasing,
        from: { t: 0 },
        to: { t: 1 },
        onAnimationEnd: handleAnimationEnd,
        onAnimationStart: handleAnimationStart,
        key: animationId
      },
      ({ t }) => {
        const stepData = t === 1 ? points : points.map((entry, index) => {
          const prev = prevPoints && prevPoints[index];
          if (prev) {
            const interpolatorCx = interpolateNumber(prev.cx, entry.cx);
            const interpolatorCy = interpolateNumber(prev.cy, entry.cy);
            const interpolatorSize = interpolateNumber(prev.size, entry.size);
            return {
              ...entry,
              cx: interpolatorCx(t),
              cy: interpolatorCy(t),
              size: interpolatorSize(t)
            };
          }
          const interpolator = interpolateNumber(0, entry.size);
          return { ...entry, size: interpolator(t) };
        });
        if (t > 0) {
          previousPointsRef.current = stepData;
        }
        return /* @__PURE__ */ React28.createElement(Layer, null, /* @__PURE__ */ React28.createElement(ScatterSymbols, { points: stepData, allOtherScatterProps: props, showLabels: !isAnimating }));
      }
    );
  }
  function RenderSymbols(props) {
    const { points, isAnimationActive } = props;
    const previousPointsRef = (0, import_react34.useRef)(null);
    const prevPoints = previousPointsRef.current;
    if (isAnimationActive && points && points.length && (!prevPoints || prevPoints !== points)) {
      return /* @__PURE__ */ React28.createElement(SymbolsWithAnimation, { props, previousPointsRef });
    }
    return /* @__PURE__ */ React28.createElement(ScatterSymbols, { points, allOtherScatterProps: props, showLabels: true });
  }
  function getTooltipEntrySettings(props) {
    const { dataKey, points, stroke, strokeWidth, fill, name, hide, tooltipType } = props;
    return {
      dataDefinedOnItem: points?.map((p) => p.tooltipPayload),
      positions: points?.map((p) => p.tooltipPosition),
      settings: {
        stroke,
        strokeWidth,
        fill,
        nameKey: void 0,
        dataKey,
        name: getTooltipNameProp(name, dataKey),
        hide,
        type: tooltipType,
        color: fill,
        unit: ""
        // why doesn't Scatter support unit?
      }
    };
  }
  function computeScatterPoints({
    displayedData,
    xAxis,
    yAxis,
    zAxis,
    scatterSettings,
    xAxisTicks,
    yAxisTicks,
    cells
  }) {
    const xAxisDataKey = isNullish(xAxis.dataKey) ? scatterSettings.dataKey : xAxis.dataKey;
    const yAxisDataKey = isNullish(yAxis.dataKey) ? scatterSettings.dataKey : yAxis.dataKey;
    const zAxisDataKey = zAxis && zAxis.dataKey;
    const defaultRangeZ = zAxis ? zAxis.range : ZAxis.defaultProps.range;
    const defaultZ = defaultRangeZ && defaultRangeZ[0];
    const xBandSize = xAxis.scale.bandwidth ? xAxis.scale.bandwidth() : 0;
    const yBandSize = yAxis.scale.bandwidth ? yAxis.scale.bandwidth() : 0;
    return displayedData.map((entry, index) => {
      const x2 = getValueByDataKey(entry, xAxisDataKey);
      const y2 = getValueByDataKey(entry, yAxisDataKey);
      const z = !isNullish(zAxisDataKey) && getValueByDataKey(entry, zAxisDataKey) || "-";
      const tooltipPayload = [
        {
          // @ts-expect-error name prop should not have dataKey in it
          name: isNullish(xAxis.dataKey) ? scatterSettings.name : xAxis.name || xAxis.dataKey,
          unit: xAxis.unit || "",
          // @ts-expect-error getValueByDataKey does not validate the output type
          value: x2,
          payload: entry,
          dataKey: xAxisDataKey,
          type: scatterSettings.tooltipType
        },
        {
          // @ts-expect-error name prop should not have dataKey in it
          name: isNullish(yAxis.dataKey) ? scatterSettings.name : yAxis.name || yAxis.dataKey,
          unit: yAxis.unit || "",
          // @ts-expect-error getValueByDataKey does not validate the output type
          value: y2,
          payload: entry,
          dataKey: yAxisDataKey,
          type: scatterSettings.tooltipType
        }
      ];
      if (z !== "-") {
        tooltipPayload.push({
          // @ts-expect-error name prop should not have dataKey in it
          name: zAxis.name || zAxis.dataKey,
          unit: zAxis.unit || "",
          // @ts-expect-error getValueByDataKey does not validate the output type
          value: z,
          payload: entry,
          dataKey: zAxisDataKey,
          type: scatterSettings.tooltipType
        });
      }
      const cx = getCateCoordinateOfLine({
        axis: xAxis,
        ticks: xAxisTicks,
        bandSize: xBandSize,
        entry,
        index,
        dataKey: xAxisDataKey
      });
      const cy = getCateCoordinateOfLine({
        axis: yAxis,
        ticks: yAxisTicks,
        bandSize: yBandSize,
        entry,
        index,
        dataKey: yAxisDataKey
      });
      const size = z !== "-" ? zAxis.scale(z) : defaultZ;
      const radius = Math.sqrt(Math.max(size, 0) / Math.PI);
      return {
        ...entry,
        cx,
        cy,
        x: cx - radius,
        y: cy - radius,
        width: 2 * radius,
        height: 2 * radius,
        size,
        node: { x: x2, y: y2, z },
        tooltipPayload,
        tooltipPosition: { x: cx, y: cy },
        payload: entry,
        ...cells && cells[index] && cells[index].props
      };
    });
  }
  var errorBarDataPointFormatter = (dataPoint, dataKey, direction) => {
    return {
      x: dataPoint.cx,
      y: dataPoint.cy,
      value: direction === "x" ? +dataPoint.node.x : +dataPoint.node.y,
      // @ts-expect-error getValueByDataKey does not validate the output type
      errorVal: getValueByDataKey(dataPoint, dataKey)
    };
  };
  function ScatterWithId(props) {
    const idRef = (0, import_react34.useRef)(uniqueId("recharts-scatter-"));
    const { hide, points, className, needClip, xAxisId, yAxisId, id, children } = props;
    if (hide) {
      return null;
    }
    const layerClass = clsx("recharts-scatter", className);
    const clipPathId = isNullish(id) ? idRef.current : id;
    return /* @__PURE__ */ React28.createElement(Layer, { className: layerClass, clipPath: needClip ? `url(#clipPath-${clipPathId})` : null }, needClip && /* @__PURE__ */ React28.createElement("defs", null, /* @__PURE__ */ React28.createElement(GraphicalItemClipPath, { clipPathId, xAxisId, yAxisId })), /* @__PURE__ */ React28.createElement(
      SetErrorBarContext,
      {
        xAxisId,
        yAxisId,
        data: points,
        dataPointFormatter: errorBarDataPointFormatter,
        errorBarOffset: 0
      },
      children
    ), /* @__PURE__ */ React28.createElement(Layer, { key: "recharts-scatter-symbols" }, /* @__PURE__ */ React28.createElement(RenderSymbols, { ...props })));
  }
  var defaultScatterProps = {
    xAxisId: 0,
    yAxisId: 0,
    zAxisId: 0,
    legendType: "circle",
    lineType: "joint",
    lineJointType: "linear",
    data: [],
    shape: "circle",
    hide: false,
    isAnimationActive: !Global.isSsr,
    animationBegin: 0,
    animationDuration: 400,
    animationEasing: "linear"
  };
  function ScatterImpl(props) {
    const {
      animationBegin,
      animationDuration,
      animationEasing,
      hide,
      isAnimationActive,
      legendType,
      lineJointType,
      lineType,
      shape,
      xAxisId,
      yAxisId,
      zAxisId,
      ...everythingElse
    } = resolveDefaultProps(props, defaultScatterProps);
    const { needClip } = useNeedsClip(xAxisId, yAxisId);
    const cells = (0, import_react34.useMemo)(() => findAllByType(props.children, Cell), [props.children]);
    const scatterSettings = (0, import_react34.useMemo)(
      () => ({
        name: props.name,
        tooltipType: props.tooltipType,
        data: props.data,
        dataKey: props.dataKey
      }),
      [props.data, props.dataKey, props.name, props.tooltipType]
    );
    const isPanorama = useIsPanorama();
    const points = useAppSelector((state) => {
      return selectScatterPoints(state, xAxisId, yAxisId, zAxisId, scatterSettings, cells, isPanorama);
    });
    if (needClip == null) {
      return null;
    }
    return /* @__PURE__ */ React28.createElement(React28.Fragment, null, /* @__PURE__ */ React28.createElement(SetTooltipEntrySettings, { fn: getTooltipEntrySettings, args: { ...props, points } }), /* @__PURE__ */ React28.createElement(
      ScatterWithId,
      {
        ...everythingElse,
        xAxisId,
        yAxisId,
        zAxisId,
        lineType,
        lineJointType,
        legendType,
        shape,
        hide,
        isAnimationActive,
        animationBegin,
        animationDuration,
        animationEasing,
        points,
        needClip
      }
    ));
  }
  var Scatter = class extends import_react34.Component {
    static {
      this.displayName = "Scatter";
    }
    static {
      this.defaultProps = defaultScatterProps;
    }
    render() {
      return /* @__PURE__ */ React28.createElement(
        CartesianGraphicalItemContext,
        {
          type: "scatter",
          data: this.props.data,
          xAxisId: this.props.xAxisId,
          yAxisId: this.props.yAxisId,
          zAxisId: this.props.zAxisId,
          dataKey: this.props.dataKey,
          stackId: void 0,
          hide: this.props.hide,
          barSize: void 0
        },
        /* @__PURE__ */ React28.createElement(SetLegendPayload, { legendPayload: computeLegendPayloadFromScatterProps(this.props) }),
        /* @__PURE__ */ React28.createElement(ScatterImpl, { ...this.props })
      );
    }
  };

  // .local/recharts-baseline/src/cartesian/XAxis.tsx
  var React29 = __toESM(require_react());
  var import_react35 = __toESM(require_react());
  function SetXAxisSettings(props) {
    const dispatch = useAppDispatch();
    const settings = (0, import_react35.useMemo)(() => {
      const { children, ...rest } = props;
      return rest;
    }, [props]);
    const synchronizedSettings = useAppSelector((state) => selectXAxisSettings(state, settings.id));
    const settingsAreSynchronized = settings === synchronizedSettings;
    (0, import_react35.useEffect)(() => {
      dispatch(addXAxis(settings));
      return () => {
        dispatch(removeXAxis(settings));
      };
    }, [settings, dispatch]);
    if (settingsAreSynchronized) {
      return props.children;
    }
    return null;
  }
  var XAxisImpl = (props) => {
    const { xAxisId, className } = props;
    const viewBox = useAppSelector(selectAxisViewBox);
    const isPanorama = useIsPanorama();
    const axisType = "xAxis";
    const scale = useAppSelector((state) => selectAxisScale(state, axisType, xAxisId, isPanorama));
    const cartesianTickItems = useAppSelector((state) => selectTicksOfAxis(state, axisType, xAxisId, isPanorama));
    const axisSize = useAppSelector((state) => selectXAxisSize(state, xAxisId));
    const position = useAppSelector((state) => selectXAxisPosition(state, xAxisId));
    if (axisSize == null || position == null) {
      return null;
    }
    const { dangerouslySetInnerHTML, ticks: ticks2, ...allOtherProps } = props;
    return /* @__PURE__ */ React29.createElement(
      CartesianAxis,
      {
        ...allOtherProps,
        scale,
        x: position.x,
        y: position.y,
        width: axisSize.width,
        height: axisSize.height,
        className: clsx(`recharts-${axisType} ${axisType}`, className),
        viewBox,
        ticks: cartesianTickItems
      }
    );
  };
  var XAxisSettingsDispatcher = (props) => {
    return /* @__PURE__ */ React29.createElement(
      SetXAxisSettings,
      {
        interval: props.interval ?? "preserveEnd",
        id: props.xAxisId,
        scale: props.scale,
        type: props.type,
        padding: props.padding,
        allowDataOverflow: props.allowDataOverflow,
        domain: props.domain,
        dataKey: props.dataKey,
        allowDuplicatedCategory: props.allowDuplicatedCategory,
        allowDecimals: props.allowDecimals,
        tickCount: props.tickCount,
        includeHidden: props.includeHidden ?? false,
        reversed: props.reversed,
        ticks: props.ticks,
        height: props.height,
        orientation: props.orientation,
        mirror: props.mirror,
        hide: props.hide,
        unit: props.unit,
        name: props.name,
        angle: props.angle ?? 0,
        minTickGap: props.minTickGap ?? 5,
        tick: props.tick ?? true,
        tickFormatter: props.tickFormatter
      },
      /* @__PURE__ */ React29.createElement(XAxisImpl, { ...props })
    );
  };
  var XAxis = class extends import_react35.Component {
    static {
      this.displayName = "XAxis";
    }
    static {
      this.defaultProps = {
        allowDataOverflow: implicitXAxis.allowDataOverflow,
        allowDecimals: implicitXAxis.allowDecimals,
        allowDuplicatedCategory: implicitXAxis.allowDuplicatedCategory,
        height: implicitXAxis.height,
        hide: false,
        mirror: implicitXAxis.mirror,
        orientation: implicitXAxis.orientation,
        padding: implicitXAxis.padding,
        reversed: implicitXAxis.reversed,
        scale: implicitXAxis.scale,
        tickCount: implicitXAxis.tickCount,
        type: implicitXAxis.type,
        xAxisId: 0
      };
    }
    render() {
      return /* @__PURE__ */ React29.createElement(XAxisSettingsDispatcher, { ...this.props });
    }
  };

  // .local/recharts-baseline/src/cartesian/YAxis.tsx
  var React30 = __toESM(require_react());
  var import_react36 = __toESM(require_react());

  // .local/recharts-baseline/src/util/YAxisUtils.tsx
  var getCalculatedYAxisWidth = ({
    ticks: ticks2,
    label,
    labelGapWithTick = 5,
    // Default gap between label and tick
    tickSize = 0,
    tickMargin = 0
  }) => {
    let maxTickWidth = 0;
    if (ticks2) {
      ticks2.forEach((tickNode) => {
        if (tickNode) {
          const bbox = tickNode.getBoundingClientRect();
          if (bbox.width > maxTickWidth) {
            maxTickWidth = bbox.width;
          }
        }
      });
      const labelWidth = label ? label.getBoundingClientRect().width : 0;
      const tickWidth = tickSize + tickMargin;
      const updatedYAxisWidth = maxTickWidth + tickWidth + labelWidth + (label ? labelGapWithTick : 0);
      return Math.round(updatedYAxisWidth);
    }
    return 0;
  };

  // .local/recharts-baseline/src/cartesian/YAxis.tsx
  function SetYAxisSettings(settings) {
    const dispatch = useAppDispatch();
    (0, import_react36.useEffect)(() => {
      dispatch(addYAxis(settings));
      return () => {
        dispatch(removeYAxis(settings));
      };
    }, [settings, dispatch]);
    return null;
  }
  var YAxisImpl = (props) => {
    const { yAxisId, className, width, label } = props;
    const cartesianAxisRef = (0, import_react36.useRef)(null);
    const labelRef = (0, import_react36.useRef)(null);
    const viewBox = useAppSelector(selectAxisViewBox);
    const isPanorama = useIsPanorama();
    const dispatch = useAppDispatch();
    const axisType = "yAxis";
    const scale = useAppSelector((state) => selectAxisScale(state, axisType, yAxisId, isPanorama));
    const axisSize = useAppSelector((state) => selectYAxisSize(state, yAxisId));
    const position = useAppSelector((state) => selectYAxisPosition(state, yAxisId));
    const cartesianTickItems = useAppSelector((state) => selectTicksOfAxis(state, axisType, yAxisId, isPanorama));
    (0, import_react36.useLayoutEffect)(() => {
      if (width !== "auto" || !axisSize || isLabelContentAFunction(label) || (0, import_react36.isValidElement)(label)) return;
      const axisComponent = cartesianAxisRef.current;
      const tickNodes = axisComponent?.tickRefs?.current;
      const { tickSize, tickMargin } = axisComponent.props;
      const updatedYAxisWidth = getCalculatedYAxisWidth({
        ticks: tickNodes,
        label: labelRef.current,
        labelGapWithTick: 5,
        tickSize,
        tickMargin
      });
      if (Math.round(axisSize.width) !== Math.round(updatedYAxisWidth))
        dispatch(updateYAxisWidth({ id: yAxisId, width: updatedYAxisWidth }));
    }, [
      cartesianAxisRef,
      cartesianAxisRef?.current?.tickRefs?.current,
      // required to do re-calculation when using brush
      axisSize?.width,
      axisSize,
      dispatch,
      label,
      yAxisId,
      width
    ]);
    if (axisSize == null || position == null) {
      return null;
    }
    const { dangerouslySetInnerHTML, ticks: ticks2, ...allOtherProps } = props;
    return /* @__PURE__ */ React30.createElement(
      CartesianAxis,
      {
        ...allOtherProps,
        ref: cartesianAxisRef,
        labelRef,
        scale,
        x: position.x,
        y: position.y,
        width: axisSize.width,
        height: axisSize.height,
        className: clsx(`recharts-${axisType} ${axisType}`, className),
        viewBox,
        ticks: cartesianTickItems
      }
    );
  };
  var YAxisSettingsDispatcher = (props) => {
    return /* @__PURE__ */ React30.createElement(React30.Fragment, null, /* @__PURE__ */ React30.createElement(
      SetYAxisSettings,
      {
        interval: props.interval ?? "preserveEnd",
        id: props.yAxisId,
        scale: props.scale,
        type: props.type,
        domain: props.domain,
        allowDataOverflow: props.allowDataOverflow,
        dataKey: props.dataKey,
        allowDuplicatedCategory: props.allowDuplicatedCategory,
        allowDecimals: props.allowDecimals,
        tickCount: props.tickCount,
        padding: props.padding,
        includeHidden: props.includeHidden ?? false,
        reversed: props.reversed,
        ticks: props.ticks,
        width: props.width,
        orientation: props.orientation,
        mirror: props.mirror,
        hide: props.hide,
        unit: props.unit,
        name: props.name,
        angle: props.angle ?? 0,
        minTickGap: props.minTickGap ?? 5,
        tick: props.tick ?? true,
        tickFormatter: props.tickFormatter
      }
    ), /* @__PURE__ */ React30.createElement(YAxisImpl, { ...props }));
  };
  var YAxisDefaultProps = {
    allowDataOverflow: implicitYAxis.allowDataOverflow,
    allowDecimals: implicitYAxis.allowDecimals,
    allowDuplicatedCategory: implicitYAxis.allowDuplicatedCategory,
    hide: false,
    mirror: implicitYAxis.mirror,
    orientation: implicitYAxis.orientation,
    padding: implicitYAxis.padding,
    reversed: implicitYAxis.reversed,
    scale: implicitYAxis.scale,
    tickCount: implicitYAxis.tickCount,
    type: implicitYAxis.type,
    width: implicitYAxis.width,
    yAxisId: 0
  };
  var YAxis = class extends import_react36.Component {
    static {
      this.displayName = "YAxis";
    }
    static {
      this.defaultProps = YAxisDefaultProps;
    }
    render() {
      return /* @__PURE__ */ React30.createElement(YAxisSettingsDispatcher, { ...this.props });
    }
  };

  // .local/recharts-baseline/src/chart/CartesianChart.tsx
  var React36 = __toESM(require_react());
  var import_react44 = __toESM(require_react());

  // .local/recharts-baseline/src/state/RechartsStoreProvider.tsx
  var React32 = __toESM(require_react());
  var import_react37 = __toESM(require_react());

  // configs/task-deps/node_modules/react-redux/dist/react-redux.mjs
  var React31 = __toESM(require_react(), 1);
  var import_with_selector2 = __toESM(require_with_selector2(), 1);
  var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
  var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
  var ForwardRef = REACT_FORWARD_REF_TYPE;
  var Memo = REACT_MEMO_TYPE;
  function defaultNoopBatch(callback) {
    callback();
  }
  function createListenerCollection() {
    let first = null;
    let last3 = null;
    return {
      clear() {
        first = null;
        last3 = null;
      },
      notify() {
        defaultNoopBatch(() => {
          let listener2 = first;
          while (listener2) {
            listener2.callback();
            listener2 = listener2.next;
          }
        });
      },
      get() {
        const listeners = [];
        let listener2 = first;
        while (listener2) {
          listeners.push(listener2);
          listener2 = listener2.next;
        }
        return listeners;
      },
      subscribe(callback) {
        let isSubscribed = true;
        const listener2 = last3 = {
          callback,
          next: null,
          prev: last3
        };
        if (listener2.prev) listener2.prev.next = listener2;
        else first = listener2;
        return function unsubscribe() {
          if (!isSubscribed || first === null) return;
          isSubscribed = false;
          if (listener2.next) listener2.next.prev = listener2.prev;
          else last3 = listener2.prev;
          if (listener2.prev) listener2.prev.next = listener2.next;
          else first = listener2.next;
        };
      }
    };
  }
  var nullListeners = {
    notify() {
    },
    get: () => []
  };
  function createSubscription(store, parentSub) {
    let unsubscribe;
    let listeners = nullListeners;
    let subscriptionsAmount = 0;
    let selfSubscribed = false;
    function addNestedSub(listener2) {
      trySubscribe();
      const cleanupListener = listeners.subscribe(listener2);
      let removed = false;
      return () => {
        if (!removed) {
          removed = true;
          cleanupListener();
          tryUnsubscribe();
        }
      };
    }
    function notifyNestedSubs() {
      listeners.notify();
    }
    function handleChangeWrapper() {
      if (subscription.onStateChange) subscription.onStateChange();
    }
    function isSubscribed() {
      return selfSubscribed;
    }
    function trySubscribe() {
      subscriptionsAmount++;
      if (!unsubscribe) {
        unsubscribe = parentSub ? parentSub.addNestedSub(handleChangeWrapper) : store.subscribe(handleChangeWrapper);
        listeners = createListenerCollection();
      }
    }
    function tryUnsubscribe() {
      subscriptionsAmount--;
      if (unsubscribe && subscriptionsAmount === 0) {
        unsubscribe();
        unsubscribe = void 0;
        listeners.clear();
        listeners = nullListeners;
      }
    }
    function trySubscribeSelf() {
      if (!selfSubscribed) {
        selfSubscribed = true;
        trySubscribe();
      }
    }
    function tryUnsubscribeSelf() {
      if (selfSubscribed) {
        selfSubscribed = false;
        tryUnsubscribe();
      }
    }
    const subscription = {
      addNestedSub,
      notifyNestedSubs,
      handleChangeWrapper,
      isSubscribed,
      trySubscribe: trySubscribeSelf,
      tryUnsubscribe: tryUnsubscribeSelf,
      getListeners: () => listeners
    };
    return subscription;
  }
  var canUseDOM = () => !!(typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined");
  var isDOM = /* @__PURE__ */ canUseDOM();
  var isRunningInReactNative = () => typeof navigator !== "undefined" && navigator.product === "ReactNative";
  var isReactNative = /* @__PURE__ */ isRunningInReactNative();
  var getUseIsomorphicLayoutEffect = () => isDOM || isReactNative ? React31.useLayoutEffect : React31.useEffect;
  var useIsomorphicLayoutEffect = /* @__PURE__ */ getUseIsomorphicLayoutEffect();
  var FORWARD_REF_STATICS = {
    $$typeof: true,
    render: true,
    defaultProps: true,
    displayName: true,
    propTypes: true
  };
  var MEMO_STATICS = {
    $$typeof: true,
    compare: true,
    defaultProps: true,
    displayName: true,
    propTypes: true,
    type: true
  };
  var TYPE_STATICS = {
    [ForwardRef]: FORWARD_REF_STATICS,
    [Memo]: MEMO_STATICS
  };
  var objectPrototype = Object.prototype;
  var ContextKey = /* @__PURE__ */ Symbol.for(`react-redux-context`);
  var gT = typeof globalThis !== "undefined" ? globalThis : {};
  function getContext() {
    if (!React31.createContext) return {};
    const contextMap = gT[ContextKey] ??= /* @__PURE__ */ new Map();
    let realContext = contextMap.get(React31.createContext);
    if (!realContext) {
      realContext = React31.createContext(null);
      if (false) realContext.displayName = "ReactRedux";
      contextMap.set(React31.createContext, realContext);
    }
    return realContext;
  }
  var ReactReduxContext = /* @__PURE__ */ getContext();
  function Provider(providerProps) {
    if (false) {
      if (typeof useIsomorphicLayoutEffect !== "function") throw new Error('The React Redux `<Provider>` component requires React hooks that are not available in a React Server Component. This usually means you are rendering `<Provider>` in a Server Component. Add the `"use client"` directive to the top of the file that renders `<Provider>` (or a parent that ends up rendering it) so it is treated as a Client Component. See https://react.dev/reference/rsc/use-client for more information.');
    }
    const { children, context, serverState, store } = providerProps;
    const contextValue = React31.useMemo(() => {
      const subscription = createSubscription(store);
      const baseContextValue = {
        store,
        subscription,
        getServerState: serverState != null ? () => serverState : void 0
      };
      if (true) return baseContextValue;
      else {
        const { identityFunctionCheck = "once", stabilityCheck = "once" } = providerProps;
        return /* @__PURE__ */ Object.assign(baseContextValue, {
          stabilityCheck,
          identityFunctionCheck
        });
      }
    }, [store, serverState]);
    const previousState = React31.useMemo(() => store.getState(), [store]);
    useIsomorphicLayoutEffect(() => {
      const { subscription } = contextValue;
      subscription.onStateChange = subscription.notifyNestedSubs;
      subscription.trySubscribe();
      if (previousState !== store.getState()) subscription.notifyNestedSubs();
      return () => {
        subscription.tryUnsubscribe();
        subscription.onStateChange = void 0;
      };
    }, [contextValue, previousState]);
    const Context2 = context || ReactReduxContext;
    return /* @__PURE__ */ React31.createElement(Context2.Provider, { value: contextValue }, children);
  }

  // .local/recharts-baseline/src/state/selectors/selectActivePropsFromChartPointer.ts
  var pickChartPointer = (_state, chartPointer) => chartPointer;
  var selectActivePropsFromChartPointer = createSelector(
    [
      pickChartPointer,
      selectChartLayout,
      selectPolarViewBox,
      selectTooltipAxisType,
      selectTooltipAxisRangeWithReverse,
      selectTooltipAxisTicks,
      selectOrderedTooltipTicks,
      selectChartOffset
    ],
    combineActiveProps
  );

  // .local/recharts-baseline/src/util/getChartPointer.ts
  var getChartPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width / event.currentTarget.offsetWidth;
    const scaleY = rect.height / event.currentTarget.offsetHeight;
    return {
      /*
       * Here it's important to use:
       * - event.clientX and event.clientY to get the mouse position relative to the viewport, including scroll.
       * - pageX and pageY are not used because they are relative to the whole document, and ignore scroll.
       * - rect.left and rect.top are used to get the position of the chart relative to the viewport.
       * - offsetX and offsetY are not used because they are relative to the offset parent
       *  which may or may not be the same as the clientX and clientY, depending on the position of the chart in the DOM
       *  and surrounding element styles. CSS position: relative, absolute, fixed, will change the offset parent.
       * - scaleX and scaleY are necessary for when the chart element is scaled using CSS `transform: scale(N)`.
       */
      chartX: Math.round((event.clientX - rect.left) / scaleX),
      chartY: Math.round((event.clientY - rect.top) / scaleY)
    };
  };

  // .local/recharts-baseline/src/state/mouseEventsMiddleware.ts
  var mouseClickAction = createAction("mouseClick");
  var mouseClickMiddleware = createListenerMiddleware();
  mouseClickMiddleware.startListening({
    actionCreator: mouseClickAction,
    effect: (action, listenerApi) => {
      const mousePointer = action.payload;
      const activeProps = selectActivePropsFromChartPointer(listenerApi.getState(), getChartPointer(mousePointer));
      if (activeProps?.activeIndex != null) {
        listenerApi.dispatch(
          setMouseClickAxisIndex({
            activeIndex: activeProps.activeIndex,
            activeDataKey: void 0,
            activeCoordinate: activeProps.activeCoordinate
          })
        );
      }
    }
  });
  var mouseMoveAction = createAction("mouseMove");
  var mouseMoveMiddleware = createListenerMiddleware();
  mouseMoveMiddleware.startListening({
    actionCreator: mouseMoveAction,
    effect: (action, listenerApi) => {
      const mousePointer = action.payload;
      const state = listenerApi.getState();
      const tooltipEventType = selectTooltipEventType(state, state.tooltip.settings.shared);
      const activeProps = selectActivePropsFromChartPointer(state, getChartPointer(mousePointer));
      if (tooltipEventType === "axis") {
        if (activeProps?.activeIndex != null) {
          listenerApi.dispatch(
            setMouseOverAxisIndex({
              activeIndex: activeProps.activeIndex,
              activeDataKey: void 0,
              activeCoordinate: activeProps.activeCoordinate
            })
          );
        } else {
          listenerApi.dispatch(mouseLeaveChart());
        }
      }
    }
  });

  // .local/recharts-baseline/src/state/reduxDevtoolsJsonStringifyReplacer.ts
  function reduxDevtoolsJsonStringifyReplacer(_key, value2) {
    if (value2 instanceof HTMLElement) {
      return `HTMLElement <${value2.tagName} class="${value2.className}">`;
    }
    if (value2 === window) {
      return "global.window";
    }
    return value2;
  }

  // .local/recharts-baseline/src/state/rootPropsSlice.ts
  var initialState10 = {
    accessibilityLayer: true,
    barCategoryGap: "10%",
    barGap: 4,
    barSize: void 0,
    className: void 0,
    maxBarSize: void 0,
    stackOffset: "none",
    syncId: void 0,
    syncMethod: "index"
  };
  var rootPropsSlice = createSlice({
    name: "rootProps",
    initialState: initialState10,
    reducers: {
      updateOptions: (state, action) => {
        state.accessibilityLayer = action.payload.accessibilityLayer;
        state.barCategoryGap = action.payload.barCategoryGap;
        state.barGap = action.payload.barGap ?? initialState10.barGap;
        state.barSize = action.payload.barSize;
        state.maxBarSize = action.payload.maxBarSize;
        state.stackOffset = action.payload.stackOffset;
        state.syncId = action.payload.syncId;
        state.syncMethod = action.payload.syncMethod;
        state.className = action.payload.className;
      }
    }
  });
  var rootPropsReducer = rootPropsSlice.reducer;
  var { updateOptions } = rootPropsSlice.actions;

  // .local/recharts-baseline/src/state/polarOptionsSlice.ts
  var polarOptionsSlice = createSlice({
    name: "polarOptions",
    initialState: null,
    reducers: {
      updatePolarOptions: (_state, action) => {
        return action.payload;
      }
    }
  });
  var { updatePolarOptions } = polarOptionsSlice.actions;
  var polarOptionsReducer = polarOptionsSlice.reducer;

  // .local/recharts-baseline/src/state/keyboardEventsMiddleware.ts
  var keyDownAction = createAction("keyDown");
  var focusAction = createAction("focus");
  var keyboardEventsMiddleware = createListenerMiddleware();
  keyboardEventsMiddleware.startListening({
    actionCreator: keyDownAction,
    effect: (action, listenerApi) => {
      const state = listenerApi.getState();
      const accessibilityLayerIsActive = state.rootProps.accessibilityLayer !== false;
      if (!accessibilityLayerIsActive) {
        return;
      }
      const { keyboardInteraction } = state.tooltip;
      const key = action.payload;
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Enter") {
        return;
      }
      const currentIndex = Number(
        combineActiveTooltipIndex(keyboardInteraction, selectTooltipDisplayedData(state))
      );
      const tooltipTicks = selectTooltipAxisTicks(state);
      if (key === "Enter") {
        const coordinate2 = selectCoordinateForDefaultIndex(state, "axis", "hover", String(keyboardInteraction.index));
        listenerApi.dispatch(
          setKeyboardInteraction({
            active: !keyboardInteraction.active,
            activeIndex: keyboardInteraction.index,
            activeDataKey: keyboardInteraction.dataKey,
            activeCoordinate: coordinate2
          })
        );
        return;
      }
      const direction = selectChartDirection(state);
      const directionMultiplier = direction === "left-to-right" ? 1 : -1;
      const movement = key === "ArrowRight" ? 1 : -1;
      const nextIndex = currentIndex + movement * directionMultiplier;
      if (tooltipTicks == null || nextIndex >= tooltipTicks.length || nextIndex < 0) {
        return;
      }
      const coordinate = selectCoordinateForDefaultIndex(state, "axis", "hover", String(nextIndex));
      listenerApi.dispatch(
        setKeyboardInteraction({
          active: true,
          activeIndex: nextIndex.toString(),
          activeDataKey: void 0,
          activeCoordinate: coordinate
        })
      );
    }
  });
  keyboardEventsMiddleware.startListening({
    actionCreator: focusAction,
    effect: (_action, listenerApi) => {
      const state = listenerApi.getState();
      const accessibilityLayerIsActive = state.rootProps.accessibilityLayer !== false;
      if (!accessibilityLayerIsActive) {
        return;
      }
      const { keyboardInteraction } = state.tooltip;
      if (keyboardInteraction.active) {
        return;
      }
      if (keyboardInteraction.index == null) {
        const nextIndex = "0";
        const coordinate = selectCoordinateForDefaultIndex(state, "axis", "hover", String(nextIndex));
        listenerApi.dispatch(
          setKeyboardInteraction({
            activeDataKey: void 0,
            active: true,
            activeIndex: nextIndex,
            activeCoordinate: coordinate
          })
        );
      }
    }
  });

  // .local/recharts-baseline/src/state/externalEventsMiddleware.ts
  var externalEventAction = createAction("externalEvent");
  var externalEventsMiddleware = createListenerMiddleware();
  externalEventsMiddleware.startListening({
    actionCreator: externalEventAction,
    effect: (action, listenerApi) => {
      if (action.payload.handler == null) {
        return;
      }
      const state = listenerApi.getState();
      const nextState = {
        activeCoordinate: selectActiveTooltipCoordinate(state),
        activeDataKey: selectActiveTooltipDataKey(state),
        activeIndex: selectActiveTooltipIndex(state),
        activeLabel: selectActiveLabel(state),
        activeTooltipIndex: selectActiveTooltipIndex(state),
        isTooltipActive: selectIsTooltipActive(state)
      };
      action.payload.handler(nextState, action.payload.reactEvent);
    }
  });

  // .local/recharts-baseline/src/state/selectors/touchSelectors.ts
  var selectAllTooltipPayloadConfiguration = createSelector([selectTooltipState], (tooltipState) => tooltipState.tooltipItemPayloads);
  var selectTooltipCoordinate = createSelector(
    [
      selectAllTooltipPayloadConfiguration,
      selectTooltipPayloadSearcher,
      (_state, tooltipIndex, _dataKey) => tooltipIndex,
      (_state, _tooltipIndex, dataKey) => dataKey
    ],
    (allTooltipConfigurations, tooltipPayloadSearcher, tooltipIndex, dataKey) => {
      const mostRelevantTooltipConfiguration = allTooltipConfigurations.find((tooltipConfiguration) => {
        return tooltipConfiguration.settings.dataKey === dataKey;
      });
      if (mostRelevantTooltipConfiguration == null) {
        return void 0;
      }
      const { positions } = mostRelevantTooltipConfiguration;
      if (positions == null) {
        return void 0;
      }
      const maybePosition = tooltipPayloadSearcher(positions, tooltipIndex);
      return maybePosition;
    }
  );

  // .local/recharts-baseline/src/state/touchEventsMiddleware.ts
  var touchEventAction = createAction("touchMove");
  var touchEventMiddleware = createListenerMiddleware();
  touchEventMiddleware.startListening({
    actionCreator: touchEventAction,
    effect: (action, listenerApi) => {
      const touchEvent = action.payload;
      const state = listenerApi.getState();
      const tooltipEventType = selectTooltipEventType(state, state.tooltip.settings.shared);
      if (tooltipEventType === "axis") {
        const activeProps = selectActivePropsFromChartPointer(
          state,
          getChartPointer({
            clientX: touchEvent.touches[0].clientX,
            clientY: touchEvent.touches[0].clientY,
            currentTarget: touchEvent.currentTarget
          })
        );
        if (activeProps?.activeIndex != null) {
          listenerApi.dispatch(
            setMouseOverAxisIndex({
              activeIndex: activeProps.activeIndex,
              activeDataKey: void 0,
              activeCoordinate: activeProps.activeCoordinate
            })
          );
        }
      } else if (tooltipEventType === "item") {
        const touch = touchEvent.touches[0];
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        if (!target || !target.getAttribute) {
          return;
        }
        const itemIndex = target.getAttribute(DATA_ITEM_INDEX_ATTRIBUTE_NAME);
        const dataKey = target.getAttribute(DATA_ITEM_DATAKEY_ATTRIBUTE_NAME) ?? void 0;
        const coordinate = selectTooltipCoordinate(listenerApi.getState(), itemIndex, dataKey);
        listenerApi.dispatch(
          setActiveMouseOverItemIndex({
            activeDataKey: dataKey,
            activeIndex: itemIndex,
            activeCoordinate: coordinate
          })
        );
      }
    }
  });

  // .local/recharts-baseline/src/state/store.ts
  var rootReducer = combineReducers({
    brush: brushReducer,
    cartesianAxis: cartesianAxisReducer,
    chartData: chartDataReducer,
    graphicalItems: graphicalItemsReducer,
    layout: chartLayoutReducer,
    legend: legendReducer,
    options: optionsReducer,
    polarAxis: polarAxisReducer,
    polarOptions: polarOptionsReducer,
    referenceElements: referenceElementsReducer,
    rootProps: rootPropsReducer,
    tooltip: tooltipReducer
  });
  var createRechartsStore = (preloadedState, chartName = "Chart") => {
    return configureStore({
      reducer: rootReducer,
      // redux-toolkit v1 types are unhappy with the preloadedState type. Remove the `as any` when bumping to v2
      preloadedState,
      // @ts-expect-error redux-toolkit v1 types are unhappy with the middleware array. Remove this comment when bumping to v2
      middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false
      }).concat([
        mouseClickMiddleware.middleware,
        mouseMoveMiddleware.middleware,
        keyboardEventsMiddleware.middleware,
        externalEventsMiddleware.middleware,
        touchEventMiddleware.middleware
      ]),
      devTools: {
        serialize: {
          replacer: reduxDevtoolsJsonStringifyReplacer
        },
        name: `recharts-${chartName}`
      }
    });
  };

  // .local/recharts-baseline/src/state/RechartsStoreProvider.tsx
  function RechartsStoreProvider({ preloadedState, children, reduxStoreName }) {
    const isPanorama = useIsPanorama();
    const storeRef = (0, import_react37.useRef)(null);
    if (isPanorama) {
      return children;
    }
    if (storeRef.current == null) {
      storeRef.current = createRechartsStore(preloadedState, reduxStoreName);
    }
    const nonNullContext = RechartsReduxContext;
    return /* @__PURE__ */ React32.createElement(Provider, { context: nonNullContext, store: storeRef.current }, children);
  }

  // .local/recharts-baseline/src/state/ReportMainChartProps.ts
  var import_react38 = __toESM(require_react());
  function ReportMainChartProps({ layout, width, height, margin }) {
    const dispatch = useAppDispatch();
    const isPanorama = useIsPanorama();
    (0, import_react38.useEffect)(() => {
      if (!isPanorama) {
        dispatch(setLayout(layout));
        dispatch(setChartSize({ width, height }));
        dispatch(setMargin(margin));
      }
    }, [dispatch, isPanorama, layout, width, height, margin]);
    return null;
  }

  // .local/recharts-baseline/src/state/ReportChartProps.tsx
  var import_react39 = __toESM(require_react());
  function ReportChartProps(props) {
    const dispatch = useAppDispatch();
    (0, import_react39.useEffect)(() => {
      dispatch(updateOptions(props));
    }, [dispatch, props]);
    return null;
  }

  // .local/recharts-baseline/src/chart/CategoricalChart.tsx
  var React35 = __toESM(require_react());
  var import_react43 = __toESM(require_react());

  // .local/recharts-baseline/src/container/RootSurface.tsx
  var React33 = __toESM(require_react());
  var import_react40 = __toESM(require_react());
  var FULL_WIDTH_AND_HEIGHT = { width: "100%", height: "100%" };
  var MainChartSurface = (0, import_react40.forwardRef)((props, ref) => {
    const width = useChartWidth();
    const height = useChartHeight();
    const hasAccessibilityLayer = useAccessibilityLayer();
    if (!isPositiveNumber(width) || !isPositiveNumber(height)) {
      return null;
    }
    const { children, otherAttributes, title, desc } = props;
    let tabIndex, role;
    if (typeof otherAttributes.tabIndex === "number") {
      tabIndex = otherAttributes.tabIndex;
    } else {
      tabIndex = hasAccessibilityLayer ? 0 : void 0;
    }
    if (typeof otherAttributes.role === "string") {
      role = otherAttributes.role;
    } else {
      role = hasAccessibilityLayer ? "application" : void 0;
    }
    return /* @__PURE__ */ React33.createElement(
      Surface,
      {
        ...otherAttributes,
        title,
        desc,
        role,
        tabIndex,
        width,
        height,
        style: FULL_WIDTH_AND_HEIGHT,
        ref
      },
      children
    );
  });
  var BrushPanoramaSurface = ({ children }) => {
    const brushDimensions = useAppSelector(selectBrushDimensions);
    if (!brushDimensions) {
      return null;
    }
    const { width, height, y: y2, x: x2 } = brushDimensions;
    return /* @__PURE__ */ React33.createElement(Surface, { width, height, x: x2, y: y2 }, children);
  };
  var RootSurface = (0, import_react40.forwardRef)(
    ({ children, ...rest }, ref) => {
      const isPanorama = useIsPanorama();
      if (isPanorama) {
        return /* @__PURE__ */ React33.createElement(BrushPanoramaSurface, null, children);
      }
      return /* @__PURE__ */ React33.createElement(MainChartSurface, { ref, ...rest }, children);
    }
  );

  // .local/recharts-baseline/src/chart/RechartsWrapper.tsx
  var React34 = __toESM(require_react());
  var import_react42 = __toESM(require_react());

  // .local/recharts-baseline/src/util/useReportScale.ts
  var import_react41 = __toESM(require_react());
  function useReportScale() {
    const dispatch = useAppDispatch();
    const [ref, setRef] = (0, import_react41.useState)(null);
    const scale = useAppSelector(selectContainerScale);
    (0, import_react41.useEffect)(() => {
      if (ref == null) {
        return;
      }
      const rect = ref.getBoundingClientRect();
      const newScale = rect.width / ref.offsetWidth;
      if (isWellBehavedNumber(newScale) && newScale !== scale) {
        dispatch(setScale(newScale));
      }
    }, [ref, dispatch, scale]);
    return setRef;
  }

  // .local/recharts-baseline/src/chart/RechartsWrapper.tsx
  var RechartsWrapper = (0, import_react42.forwardRef)(
    ({
      children,
      className,
      height,
      onClick,
      onContextMenu,
      onDoubleClick,
      onMouseDown,
      onMouseEnter,
      onMouseLeave,
      onMouseMove,
      onMouseUp,
      onTouchEnd,
      onTouchMove,
      onTouchStart,
      style,
      width
    }, ref) => {
      const dispatch = useAppDispatch();
      const [tooltipPortal, setTooltipPortal] = (0, import_react42.useState)(null);
      const [legendPortal, setLegendPortal] = (0, import_react42.useState)(null);
      useSynchronisedEventsFromOtherCharts();
      const setScaleRef = useReportScale();
      const innerRef = (0, import_react42.useCallback)(
        (node) => {
          setScaleRef(node);
          if (typeof ref === "function") {
            ref(node);
          }
          setTooltipPortal(node);
          setLegendPortal(node);
        },
        [setScaleRef, ref, setTooltipPortal, setLegendPortal]
      );
      const myOnClick = (0, import_react42.useCallback)(
        (e) => {
          dispatch(mouseClickAction(e));
          dispatch(externalEventAction({ handler: onClick, reactEvent: e }));
        },
        [dispatch, onClick]
      );
      const myOnMouseEnter = (0, import_react42.useCallback)(
        (e) => {
          dispatch(mouseMoveAction(e));
          dispatch(externalEventAction({ handler: onMouseEnter, reactEvent: e }));
        },
        [dispatch, onMouseEnter]
      );
      const myOnMouseLeave = (0, import_react42.useCallback)(
        (e) => {
          dispatch(mouseLeaveChart());
          dispatch(externalEventAction({ handler: onMouseLeave, reactEvent: e }));
        },
        [dispatch, onMouseLeave]
      );
      const myOnMouseMove = (0, import_react42.useCallback)(
        (e) => {
          dispatch(mouseMoveAction(e));
          dispatch(externalEventAction({ handler: onMouseMove, reactEvent: e }));
        },
        [dispatch, onMouseMove]
      );
      const onFocus = (0, import_react42.useCallback)(() => {
        dispatch(focusAction());
      }, [dispatch]);
      const onKeyDown = (0, import_react42.useCallback)(
        (e) => {
          dispatch(keyDownAction(e.key));
        },
        [dispatch]
      );
      const myOnContextMenu = (0, import_react42.useCallback)(
        (e) => {
          dispatch(externalEventAction({ handler: onContextMenu, reactEvent: e }));
        },
        [dispatch, onContextMenu]
      );
      const myOnDoubleClick = (0, import_react42.useCallback)(
        (e) => {
          dispatch(externalEventAction({ handler: onDoubleClick, reactEvent: e }));
        },
        [dispatch, onDoubleClick]
      );
      const myOnMouseDown = (0, import_react42.useCallback)(
        (e) => {
          dispatch(externalEventAction({ handler: onMouseDown, reactEvent: e }));
        },
        [dispatch, onMouseDown]
      );
      const myOnMouseUp = (0, import_react42.useCallback)(
        (e) => {
          dispatch(externalEventAction({ handler: onMouseUp, reactEvent: e }));
        },
        [dispatch, onMouseUp]
      );
      const myOnTouchStart = (0, import_react42.useCallback)(
        (e) => {
          dispatch(externalEventAction({ handler: onTouchStart, reactEvent: e }));
        },
        [dispatch, onTouchStart]
      );
      const myOnTouchMove = (0, import_react42.useCallback)(
        (e) => {
          dispatch(touchEventAction(e));
          dispatch(externalEventAction({ handler: onTouchMove, reactEvent: e }));
        },
        [dispatch, onTouchMove]
      );
      const myOnTouchEnd = (0, import_react42.useCallback)(
        (e) => {
          dispatch(externalEventAction({ handler: onTouchEnd, reactEvent: e }));
        },
        [dispatch, onTouchEnd]
      );
      return /* @__PURE__ */ React34.createElement(TooltipPortalContext.Provider, { value: tooltipPortal }, /* @__PURE__ */ React34.createElement(LegendPortalContext.Provider, { value: legendPortal }, /* @__PURE__ */ React34.createElement(
        "div",
        {
          className: clsx("recharts-wrapper", className),
          style: { position: "relative", cursor: "default", width, height, ...style },
          role: "application",
          onClick: myOnClick,
          onContextMenu: myOnContextMenu,
          onDoubleClick: myOnDoubleClick,
          onFocus,
          onKeyDown,
          onMouseDown: myOnMouseDown,
          onMouseEnter: myOnMouseEnter,
          onMouseLeave: myOnMouseLeave,
          onMouseMove: myOnMouseMove,
          onMouseUp: myOnMouseUp,
          onTouchEnd: myOnTouchEnd,
          onTouchMove: myOnTouchMove,
          onTouchStart: myOnTouchStart,
          ref: innerRef
        },
        children
      )));
    }
  );

  // .local/recharts-baseline/src/chart/CategoricalChart.tsx
  var CategoricalChart = (0, import_react43.forwardRef)(
    (props, ref) => {
      const { children, className, width, height, style, compact, title, desc, ...others } = props;
      const attrs = filterProps(others, false);
      if (compact) {
        return /* @__PURE__ */ React35.createElement(RootSurface, { otherAttributes: attrs, title, desc }, children);
      }
      return /* @__PURE__ */ React35.createElement(
        RechartsWrapper,
        {
          className,
          style,
          width,
          height,
          onClick: props.onClick,
          onMouseLeave: props.onMouseLeave,
          onMouseEnter: props.onMouseEnter,
          onMouseMove: props.onMouseMove,
          onMouseDown: props.onMouseDown,
          onMouseUp: props.onMouseUp,
          onContextMenu: props.onContextMenu,
          onDoubleClick: props.onDoubleClick,
          onTouchStart: props.onTouchStart,
          onTouchMove: props.onTouchMove,
          onTouchEnd: props.onTouchEnd
        },
        /* @__PURE__ */ React35.createElement(RootSurface, { otherAttributes: attrs, title, desc, ref }, /* @__PURE__ */ React35.createElement(ClipPathProvider, null, children))
      );
    }
  );

  // .local/recharts-baseline/src/chart/CartesianChart.tsx
  var defaultMargin = { top: 5, right: 5, bottom: 5, left: 5 };
  var defaultProps5 = {
    accessibilityLayer: true,
    layout: "horizontal",
    stackOffset: "none",
    barCategoryGap: "10%",
    barGap: 4,
    margin: defaultMargin,
    reverseStackOrder: false,
    syncMethod: "index"
  };
  var CartesianChart = (0, import_react44.forwardRef)(function CartesianChart2(props, ref) {
    const rootChartProps = resolveDefaultProps(props.categoricalChartProps, defaultProps5);
    const { width, height, ...otherCategoricalProps } = rootChartProps;
    if (!isPositiveNumber(width) || !isPositiveNumber(height)) {
      return null;
    }
    const {
      chartName,
      defaultTooltipEventType,
      validateTooltipEventTypes,
      tooltipPayloadSearcher,
      categoricalChartProps
    } = props;
    const options = {
      chartName,
      defaultTooltipEventType,
      validateTooltipEventTypes,
      tooltipPayloadSearcher,
      eventEmitter: void 0
    };
    return /* @__PURE__ */ React36.createElement(RechartsStoreProvider, { preloadedState: { options }, reduxStoreName: categoricalChartProps.id ?? chartName }, /* @__PURE__ */ React36.createElement(ChartDataContextProvider, { chartData: categoricalChartProps.data }), /* @__PURE__ */ React36.createElement(
      ReportMainChartProps,
      {
        width,
        height,
        layout: rootChartProps.layout,
        margin: rootChartProps.margin
      }
    ), /* @__PURE__ */ React36.createElement(
      ReportChartProps,
      {
        accessibilityLayer: rootChartProps.accessibilityLayer,
        barCategoryGap: rootChartProps.barCategoryGap,
        maxBarSize: rootChartProps.maxBarSize,
        stackOffset: rootChartProps.stackOffset,
        barGap: rootChartProps.barGap,
        barSize: rootChartProps.barSize,
        syncId: rootChartProps.syncId,
        syncMethod: rootChartProps.syncMethod,
        className: rootChartProps.className
      }
    ), /* @__PURE__ */ React36.createElement(CategoricalChart, { ...otherCategoricalProps, width, height, ref }));
  });

  // .local/recharts-baseline/src/chart/ScatterChart.tsx
  var React37 = __toESM(require_react());
  var import_react45 = __toESM(require_react());
  var allowedTooltipTypes = ["item"];
  var ScatterChart = (0, import_react45.forwardRef)((props, ref) => {
    return /* @__PURE__ */ React37.createElement(
      CartesianChart,
      {
        chartName: "ScatterChart",
        defaultTooltipEventType: "item",
        validateTooltipEventTypes: allowedTooltipTypes,
        tooltipPayloadSearcher: arrayTooltipSearcher,
        categoricalChartProps: props,
        ref
      }
    );
  });

  // evidence/source-qualification/20261125-source-gate/baseline/three-series.json
  var three_series_default = {
    series: [
      {
        name: "Cedar",
        color: "#166534",
        points: [
          {
            pointId: "cedar-0",
            series: "Cedar",
            x: 7,
            y: 13,
            z: 19
          },
          {
            pointId: "cedar-1",
            series: "Cedar",
            x: 27,
            y: 33,
            z: 39
          }
        ]
      },
      {
        name: "Maple",
        color: "#9333ea",
        points: [
          {
            pointId: "maple-0",
            series: "Maple",
            x: 47,
            y: 53,
            z: 59
          },
          {
            pointId: "maple-1",
            series: "Maple",
            x: 67,
            y: 73,
            z: 79
          }
        ]
      },
      {
        name: "Pine",
        color: "#0369a1",
        points: [
          {
            pointId: "pine-0",
            series: "Pine",
            x: 17,
            y: 43,
            z: 83
          },
          {
            pointId: "pine-1",
            series: "Pine",
            x: 87,
            y: 23,
            z: 93
          }
        ]
      }
    ]
  };

  // task/tools/app.jsx
  function EvidenceTooltip(props) {
    const rows = (props.payload || []).map((entry) => {
      const data = entry.payload?.payload || entry.payload;
      return {
        dataKey: entry.dataKey,
        name: entry.name,
        value: entry.value,
        pointId: data?.pointId ?? null,
        series: data?.series ?? null,
        x: data?.x ?? null,
        y: data?.y ?? null,
        z: data?.z ?? null
      };
    });
    const observation = { active: Boolean(props.active), rows };
    (0, import_react46.useEffect)(() => {
      window.tooltipObservation = observation;
    });
    return /* @__PURE__ */ import_react46.default.createElement("div", { "data-testid": "observed-tooltip", "data-active": String(Boolean(props.active)) }, /* @__PURE__ */ import_react46.default.createElement(DefaultTooltipContent, { ...props }), props.active && /* @__PURE__ */ import_react46.default.createElement("div", { className: "identity-panel" }, /* @__PURE__ */ import_react46.default.createElement("strong", null, "Unfiltered payload identities"), rows.map((r2, i) => /* @__PURE__ */ import_react46.default.createElement("div", { key: i }, r2.series, " / ", r2.pointId, " / ", r2.dataKey, ": ", r2.value))));
  }
  var query = new URLSearchParams(location.search);
  var order = query.get("order") === "reverse" ? [...three_series_default.series].reverse() : three_series_default.series;
  var series = query.get("single") === "true" ? order.slice(0, 1) : order;
  var shared = query.get("shared") === "false" ? { shared: false } : {};
  function App() {
    return /* @__PURE__ */ import_react46.default.createElement("main", null, /* @__PURE__ */ import_react46.default.createElement("header", null, /* @__PURE__ */ import_react46.default.createElement("p", { className: "eyebrow" }, "LOCAL CODING WORKFLOW \xB7 BROWSER EVIDENCE"), /* @__PURE__ */ import_react46.default.createElement("h1", null, "One scatter point, one tooltip item"), /* @__PURE__ */ import_react46.default.createElement("p", null, "Recharts ", /* @__PURE__ */ import_react46.default.createElement("strong", null, "3.0.2 source"), " \xB7 ", series.length, " series \xB7 ", query.get("order") || "forward", " order \xB7 ", Object.hasOwn(shared, "shared") ? "shared=false" : "default item mode"), /* @__PURE__ */ import_react46.default.createElement("p", null, "The tooltip should contain the hovered point\u2019s X, Y and Z values, with no values from another series.")), /* @__PURE__ */ import_react46.default.createElement("section", { className: "chart-card" }, /* @__PURE__ */ import_react46.default.createElement(ScatterChart, { width: 860, height: 440, margin: { top: 28, right: 64, bottom: 24, left: 20 } }, /* @__PURE__ */ import_react46.default.createElement(CartesianGrid, { strokeDasharray: "3 3" }), /* @__PURE__ */ import_react46.default.createElement(XAxis, { type: "number", dataKey: "x", name: "X", domain: [0, 100], ticks: [0, 20, 40, 60, 80, 100] }), /* @__PURE__ */ import_react46.default.createElement(YAxis, { type: "number", dataKey: "y", name: "Y", domain: [0, 100], ticks: [0, 20, 40, 60, 80, 100] }), /* @__PURE__ */ import_react46.default.createElement(ZAxis, { type: "number", dataKey: "z", name: "Z", range: [180, 180] }), /* @__PURE__ */ import_react46.default.createElement(Tooltip, { ...shared, isAnimationActive: false, content: /* @__PURE__ */ import_react46.default.createElement(EvidenceTooltip, null) }), /* @__PURE__ */ import_react46.default.createElement(Legend, null), series.map((s2) => /* @__PURE__ */ import_react46.default.createElement(Scatter, { key: s2.name, name: s2.name, data: s2.points, fill: s2.color, isAnimationActive: false })))), /* @__PURE__ */ import_react46.default.createElement("section", { className: "source-card" }, /* @__PURE__ */ import_react46.default.createElement("h2", null, "Explicit source data"), /* @__PURE__ */ import_react46.default.createElement("table", null, /* @__PURE__ */ import_react46.default.createElement("thead", null, /* @__PURE__ */ import_react46.default.createElement("tr", null, /* @__PURE__ */ import_react46.default.createElement("th", null, "Series"), /* @__PURE__ */ import_react46.default.createElement("th", null, "Point"), /* @__PURE__ */ import_react46.default.createElement("th", null, "X"), /* @__PURE__ */ import_react46.default.createElement("th", null, "Y"), /* @__PURE__ */ import_react46.default.createElement("th", null, "Z"))), /* @__PURE__ */ import_react46.default.createElement("tbody", null, series.flatMap((s2) => s2.points.map((p) => /* @__PURE__ */ import_react46.default.createElement("tr", { key: p.pointId }, /* @__PURE__ */ import_react46.default.createElement("td", null, p.series), /* @__PURE__ */ import_react46.default.createElement("td", null, p.pointId), /* @__PURE__ */ import_react46.default.createElement("td", null, p.x), /* @__PURE__ */ import_react46.default.createElement("td", null, p.y), /* @__PURE__ */ import_react46.default.createElement("td", null, p.z)))))), /* @__PURE__ */ import_react46.default.createElement("p", { className: "note" }, "Synthetic coordinates; the same page and assertion run against both unmodified releases. This view reports the selected source build.")));
  }
  window.screeningFixture = { series };
  window.tooltipObservation = { active: false, rows: [] };
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ import_react46.default.createElement(App, null));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-is/cjs/react-is.production.min.js:
  (**
   * @license React
   * react-is.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim.production.js:
  (**
   * @license React
   * use-sync-external-store-shim.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js:
  (**
   * @license React
   * use-sync-external-store-shim/with-selector.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

decimal.js-light/decimal.js:
  (*! decimal.js-light v2.5.1 https://github.com/MikeMcl/decimal.js-light/LICENCE *)

use-sync-external-store/cjs/use-sync-external-store-with-selector.production.js:
  (**
   * @license React
   * use-sync-external-store-with-selector.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/

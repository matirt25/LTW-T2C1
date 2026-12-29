var Or = { exports: {} }, ri = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var x0;
function Yx() {
  if (x0) return ri;
  x0 = 1;
  var N = Symbol.for("react.transitional.element"), E = Symbol.for("react.fragment");
  function q(o, U, V) {
    var le = null;
    if (V !== void 0 && (le = "" + V), U.key !== void 0 && (le = "" + U.key), "key" in U) {
      V = {};
      for (var $ in U)
        $ !== "key" && (V[$] = U[$]);
    } else V = U;
    return U = V.ref, {
      $$typeof: N,
      type: o,
      key: le,
      ref: U !== void 0 ? U : null,
      props: V
    };
  }
  return ri.Fragment = E, ri.jsx = q, ri.jsxs = q, ri;
}
var p0;
function Vx() {
  return p0 || (p0 = 1, Or.exports = Yx()), Or.exports;
}
var u = Vx(), Mr = { exports: {} }, se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var b0;
function Gx() {
  if (b0) return se;
  b0 = 1;
  var N = Symbol.for("react.transitional.element"), E = Symbol.for("react.portal"), q = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), U = Symbol.for("react.profiler"), V = Symbol.for("react.consumer"), le = Symbol.for("react.context"), $ = Symbol.for("react.forward_ref"), M = Symbol.for("react.suspense"), ue = Symbol.for("react.memo"), R = Symbol.for("react.lazy"), x = Symbol.for("react.activity"), k = Symbol.for("react.view_transition"), K = Symbol.iterator;
  function he(f) {
    return f === null || typeof f != "object" ? null : (f = K && f[K] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var ce = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, w = Object.assign, A = {};
  function C(f, O, W) {
    this.props = f, this.context = O, this.refs = A, this.updater = W || ce;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(f, O) {
    if (typeof f != "object" && typeof f != "function" && f != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, f, O, "setState");
  }, C.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function re() {
  }
  re.prototype = C.prototype;
  function ge(f, O, W) {
    this.props = f, this.context = O, this.refs = A, this.updater = W || ce;
  }
  var ye = ge.prototype = new re();
  ye.constructor = ge, w(ye, C.prototype), ye.isPureReactComponent = !0;
  var j = Array.isArray;
  function D() {
  }
  var H = { H: null, A: null, T: null, S: null }, F = Object.prototype.hasOwnProperty;
  function De(f, O, W) {
    var P = W.ref;
    return {
      $$typeof: N,
      type: f,
      key: O,
      ref: P !== void 0 ? P : null,
      props: W
    };
  }
  function ke(f, O) {
    return De(f.type, O, f.props);
  }
  function Be(f) {
    return typeof f == "object" && f !== null && f.$$typeof === N;
  }
  function Te(f) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(W) {
      return O[W];
    });
  }
  var vt = /\/+/g;
  function _e(f, O) {
    return typeof f == "object" && f !== null && f.key != null ? Te("" + f.key) : O.toString(36);
  }
  function B(f) {
    switch (f.status) {
      case "fulfilled":
        return f.value;
      case "rejected":
        throw f.reason;
      default:
        switch (typeof f.status == "string" ? f.then(D, D) : (f.status = "pending", f.then(
          function(O) {
            f.status === "pending" && (f.status = "fulfilled", f.value = O);
          },
          function(O) {
            f.status === "pending" && (f.status = "rejected", f.reason = O);
          }
        )), f.status) {
          case "fulfilled":
            return f.value;
          case "rejected":
            throw f.reason;
        }
    }
    throw f;
  }
  function I(f, O, W, P, z) {
    var ae = typeof f;
    (ae === "undefined" || ae === "boolean") && (f = null);
    var J = !1;
    if (f === null) J = !0;
    else
      switch (ae) {
        case "bigint":
        case "string":
        case "number":
          J = !0;
          break;
        case "object":
          switch (f.$$typeof) {
            case N:
            case E:
              J = !0;
              break;
            case R:
              return J = f._init, I(
                J(f._payload),
                O,
                W,
                P,
                z
              );
          }
      }
    if (J)
      return z = z(f), J = P === "" ? "." + _e(f, 0) : P, j(z) ? (W = "", J != null && (W = J.replace(vt, "$&/") + "/"), I(z, O, W, "", function(zt) {
        return zt;
      })) : z != null && (Be(z) && (z = ke(
        z,
        W + (z.key == null || f && f.key === z.key ? "" : ("" + z.key).replace(
          vt,
          "$&/"
        ) + "/") + J
      )), O.push(z)), 1;
    J = 0;
    var L = P === "" ? "." : P + ":";
    if (j(f))
      for (var te = 0; te < f.length; te++)
        P = f[te], ae = L + _e(P, te), J += I(
          P,
          O,
          W,
          ae,
          z
        );
    else if (te = he(f), typeof te == "function")
      for (f = te.call(f), te = 0; !(P = f.next()).done; )
        P = P.value, ae = L + _e(P, te++), J += I(
          P,
          O,
          W,
          ae,
          z
        );
    else if (ae === "object") {
      if (typeof f.then == "function")
        return I(
          B(f),
          O,
          W,
          P,
          z
        );
      throw O = String(f), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return J;
  }
  function p(f, O, W) {
    if (f == null) return f;
    var P = [], z = 0;
    return I(f, P, "", "", function(ae) {
      return O.call(W, ae, z++);
    }), P;
  }
  function Z(f) {
    if (f._status === -1) {
      var O = f._result, W = O();
      W.then(
        function(P) {
          (f._status === 0 || f._status === -1) && (f._status = 1, f._result = P, W.status === void 0 && (W.status = "fulfilled", W.value = P));
        },
        function(P) {
          (f._status === 0 || f._status === -1) && (f._status = 2, f._result = P, W.status === void 0 && (W.status = "rejected", W.reason = P));
        }
      ), f._status === -1 && (f._status = 0, f._result = W);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var _ = typeof reportError == "function" ? reportError : function(f) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof f == "object" && f !== null && typeof f.message == "string" ? String(f.message) : String(f),
        error: f
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", f);
      return;
    }
    console.error(f);
  };
  function ie(f) {
    var O = H.T, W = {};
    W.types = O !== null ? O.types : null, H.T = W;
    try {
      var P = f(), z = H.S;
      z !== null && z(W, P), typeof P == "object" && P !== null && typeof P.then == "function" && P.then(D, _);
    } catch (ae) {
      _(ae);
    } finally {
      O !== null && W.types !== null && (O.types = W.types), H.T = O;
    }
  }
  function oe(f) {
    var O = H.T;
    if (O !== null) {
      var W = O.types;
      W === null ? O.types = [f] : W.indexOf(f) === -1 && W.push(f);
    } else ie(oe.bind(null, f));
  }
  var Qe = {
    map: p,
    forEach: function(f, O, W) {
      p(
        f,
        function() {
          O.apply(this, arguments);
        },
        W
      );
    },
    count: function(f) {
      var O = 0;
      return p(f, function() {
        O++;
      }), O;
    },
    toArray: function(f) {
      return p(f, function(O) {
        return O;
      }) || [];
    },
    only: function(f) {
      if (!Be(f))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return f;
    }
  };
  return se.Activity = x, se.Children = Qe, se.Component = C, se.Fragment = q, se.Profiler = U, se.PureComponent = ge, se.StrictMode = o, se.Suspense = M, se.ViewTransition = k, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(f) {
      return H.H.useMemoCache(f);
    }
  }, se.addTransitionType = oe, se.cache = function(f) {
    return function() {
      return f.apply(null, arguments);
    };
  }, se.cacheSignal = function() {
    return null;
  }, se.cloneElement = function(f, O, W) {
    if (f == null)
      throw Error(
        "The argument must be a React element, but you passed " + f + "."
      );
    var P = w({}, f.props), z = f.key;
    if (O != null)
      for (ae in O.key !== void 0 && (z = "" + O.key), O)
        !F.call(O, ae) || ae === "key" || ae === "__self" || ae === "__source" || ae === "ref" && O.ref === void 0 || (P[ae] = O[ae]);
    var ae = arguments.length - 2;
    if (ae === 1) P.children = W;
    else if (1 < ae) {
      for (var J = Array(ae), L = 0; L < ae; L++)
        J[L] = arguments[L + 2];
      P.children = J;
    }
    return De(f.type, z, P);
  }, se.createContext = function(f) {
    return f = {
      $$typeof: le,
      _currentValue: f,
      _currentValue2: f,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, f.Provider = f, f.Consumer = {
      $$typeof: V,
      _context: f
    }, f;
  }, se.createElement = function(f, O, W) {
    var P, z = {}, ae = null;
    if (O != null)
      for (P in O.key !== void 0 && (ae = "" + O.key), O)
        F.call(O, P) && P !== "key" && P !== "__self" && P !== "__source" && (z[P] = O[P]);
    var J = arguments.length - 2;
    if (J === 1) z.children = W;
    else if (1 < J) {
      for (var L = Array(J), te = 0; te < J; te++)
        L[te] = arguments[te + 2];
      z.children = L;
    }
    if (f && f.defaultProps)
      for (P in J = f.defaultProps, J)
        z[P] === void 0 && (z[P] = J[P]);
    return De(f, ae, z);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(f) {
    return { $$typeof: $, render: f };
  }, se.isValidElement = Be, se.lazy = function(f) {
    return {
      $$typeof: R,
      _payload: { _status: -1, _result: f },
      _init: Z
    };
  }, se.memo = function(f, O) {
    return {
      $$typeof: ue,
      type: f,
      compare: O === void 0 ? null : O
    };
  }, se.startTransition = ie, se.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, se.use = function(f) {
    return H.H.use(f);
  }, se.useActionState = function(f, O, W) {
    return H.H.useActionState(f, O, W);
  }, se.useCallback = function(f, O) {
    return H.H.useCallback(f, O);
  }, se.useContext = function(f) {
    return H.H.useContext(f);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(f, O) {
    return H.H.useDeferredValue(f, O);
  }, se.useEffect = function(f, O) {
    return H.H.useEffect(f, O);
  }, se.useEffectEvent = function(f) {
    return H.H.useEffectEvent(f);
  }, se.useId = function() {
    return H.H.useId();
  }, se.useImperativeHandle = function(f, O, W) {
    return H.H.useImperativeHandle(f, O, W);
  }, se.useInsertionEffect = function(f, O) {
    return H.H.useInsertionEffect(f, O);
  }, se.useLayoutEffect = function(f, O) {
    return H.H.useLayoutEffect(f, O);
  }, se.useMemo = function(f, O) {
    return H.H.useMemo(f, O);
  }, se.useOptimistic = function(f, O) {
    return H.H.useOptimistic(f, O);
  }, se.useReducer = function(f, O, W) {
    return H.H.useReducer(f, O, W);
  }, se.useRef = function(f) {
    return H.H.useRef(f);
  }, se.useState = function(f) {
    return H.H.useState(f);
  }, se.useSyncExternalStore = function(f, O, W) {
    return H.H.useSyncExternalStore(
      f,
      O,
      W
    );
  }, se.useTransition = function() {
    return H.H.useTransition();
  }, se.version = "19.3.1", se;
}
var v0;
function qr() {
  return v0 || (v0 = 1, Mr.exports = Gx()), Mr.exports;
}
var Y = qr(), zr = { exports: {} }, oi = {}, wr = { exports: {} }, Dr = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var y0;
function Kx() {
  return y0 || (y0 = 1, (function(N) {
    function E(B, I) {
      var p = B.length;
      B.push(I);
      e: for (; 0 < p; ) {
        var Z = p - 1 >>> 1, _ = B[Z];
        if (0 < U(_, I))
          B[Z] = I, B[p] = _, p = Z;
        else break e;
      }
    }
    function q(B) {
      return B.length === 0 ? null : B[0];
    }
    function o(B) {
      if (B.length === 0) return null;
      var I = B[0], p = B.pop();
      if (p !== I) {
        B[0] = p;
        e: for (var Z = 0, _ = B.length, ie = _ >>> 1; Z < ie; ) {
          var oe = 2 * (Z + 1) - 1, Qe = B[oe], f = oe + 1, O = B[f];
          if (0 > U(Qe, p))
            f < _ && 0 > U(O, Qe) ? (B[Z] = O, B[f] = p, Z = f) : (B[Z] = Qe, B[oe] = p, Z = oe);
          else if (f < _ && 0 > U(O, p))
            B[Z] = O, B[f] = p, Z = f;
          else break e;
        }
      }
      return I;
    }
    function U(B, I) {
      var p = B.sortIndex - I.sortIndex;
      return p !== 0 ? p : B.id - I.id;
    }
    if (N.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var V = performance;
      N.unstable_now = function() {
        return V.now();
      };
    } else {
      var le = Date, $ = le.now();
      N.unstable_now = function() {
        return le.now() - $;
      };
    }
    var M = [], ue = [], R = 1, x = null, k = 3, K = !1, he = !1, ce = !1, w = !1, A = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, re = typeof setImmediate < "u" ? setImmediate : null;
    function ge(B) {
      for (var I = q(ue); I !== null; ) {
        if (I.callback === null) o(ue);
        else if (I.startTime <= B)
          o(ue), I.sortIndex = I.expirationTime, E(M, I);
        else break;
        I = q(ue);
      }
    }
    function ye(B) {
      if (ce = !1, ge(B), !he)
        if (q(M) !== null)
          he = !0, j || (j = !0, Be());
        else {
          var I = q(ue);
          I !== null && _e(ye, I.startTime - B);
        }
    }
    var j = !1, D = -1, H = 5, F = -1;
    function De() {
      return w ? !0 : !(N.unstable_now() - F < H);
    }
    function ke() {
      if (w = !1, j) {
        var B = N.unstable_now();
        F = B;
        var I = !0;
        try {
          e: {
            he = !1, ce && (ce = !1, C(D), D = -1), K = !0;
            var p = k;
            try {
              t: {
                for (ge(B), x = q(M); x !== null && !(x.expirationTime > B && De()); ) {
                  var Z = x.callback;
                  if (typeof Z == "function") {
                    x.callback = null, k = x.priorityLevel;
                    var _ = Z(
                      x.expirationTime <= B
                    );
                    if (B = N.unstable_now(), typeof _ == "function") {
                      x.callback = _, ge(B), I = !0;
                      break t;
                    }
                    x === q(M) && o(M), ge(B);
                  } else o(M);
                  x = q(M);
                }
                if (x !== null) I = !0;
                else {
                  var ie = q(ue);
                  ie !== null && _e(
                    ye,
                    ie.startTime - B
                  ), I = !1;
                }
              }
              break e;
            } finally {
              x = null, k = p, K = !1;
            }
            I = void 0;
          }
        } finally {
          I ? Be() : j = !1;
        }
      }
    }
    var Be;
    if (typeof re == "function")
      Be = function() {
        re(ke);
      };
    else if (typeof MessageChannel < "u") {
      var Te = new MessageChannel(), vt = Te.port2;
      Te.port1.onmessage = ke, Be = function() {
        vt.postMessage(null);
      };
    } else
      Be = function() {
        A(ke, 0);
      };
    function _e(B, I) {
      D = A(function() {
        B(N.unstable_now());
      }, I);
    }
    N.unstable_IdlePriority = 5, N.unstable_ImmediatePriority = 1, N.unstable_LowPriority = 4, N.unstable_NormalPriority = 3, N.unstable_Profiling = null, N.unstable_UserBlockingPriority = 2, N.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, N.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : H = 0 < B ? Math.floor(1e3 / B) : 5;
    }, N.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, N.unstable_next = function(B) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = k;
      }
      var p = k;
      k = I;
      try {
        return B();
      } finally {
        k = p;
      }
    }, N.unstable_requestPaint = function() {
      w = !0;
    }, N.unstable_runWithPriority = function(B, I) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var p = k;
      k = B;
      try {
        return I();
      } finally {
        k = p;
      }
    }, N.unstable_scheduleCallback = function(B, I, p) {
      var Z = N.unstable_now();
      switch (typeof p == "object" && p !== null ? (p = p.delay, p = typeof p == "number" && 0 < p ? Z + p : Z) : p = Z, B) {
        case 1:
          var _ = -1;
          break;
        case 2:
          _ = 250;
          break;
        case 5:
          _ = 1073741823;
          break;
        case 4:
          _ = 1e4;
          break;
        default:
          _ = 5e3;
      }
      return _ = p + _, B = {
        id: R++,
        callback: I,
        priorityLevel: B,
        startTime: p,
        expirationTime: _,
        sortIndex: -1
      }, p > Z ? (B.sortIndex = p, E(ue, B), q(M) === null && B === q(ue) && (ce ? (C(D), D = -1) : ce = !0, _e(ye, p - Z))) : (B.sortIndex = _, E(M, B), he || K || (he = !0, j || (j = !0, Be()))), B;
    }, N.unstable_shouldYield = De, N.unstable_wrapCallback = function(B) {
      var I = k;
      return function() {
        var p = k;
        k = I;
        try {
          return B.apply(this, arguments);
        } finally {
          k = p;
        }
      };
    };
  })(Dr)), Dr;
}
var N0;
function Xx() {
  return N0 || (N0 = 1, wr.exports = Kx()), wr.exports;
}
var Rr = { exports: {} }, st = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var j0;
function Zx() {
  if (j0) return st;
  j0 = 1;
  var N = qr();
  function E(R) {
    var x = "https://react.dev/errors/" + R;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var k = 2; k < arguments.length; k++)
        x += "&args[]=" + encodeURIComponent(arguments[k]);
    }
    return "Minified React error #" + R + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function q() {
  }
  var o = {
    d: {
      f: q,
      r: function() {
        throw Error(E(522));
      },
      D: q,
      C: q,
      L: q,
      m: q,
      X: q,
      S: q,
      M: q
    },
    p: 0,
    findDOMNode: null
  }, U = Symbol.for("react.portal"), V = Symbol.for("react.recoverable"), le = Symbol.for("react.optimistic_key");
  function $(R, x, k) {
    var K = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: U,
      key: K == null ? null : K === le ? le : "" + K,
      children: R,
      containerInfo: x,
      implementation: k
    };
  }
  var M = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function ue(R, x) {
    if (R === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, st.browser = function(R) {
    return { $$typeof: V, _reason: R };
  }, st.createPortal = function(R, x) {
    var k = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(E(299));
    return $(R, x, null, k);
  }, st.flushSync = function(R) {
    var x = M.T, k = o.p;
    try {
      if (M.T = null, o.p = 2, R) return R();
    } finally {
      M.T = x, o.p = k, o.d.f();
    }
  }, st.preconnect = function(R, x) {
    typeof R == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, o.d.C(R, x));
  }, st.prefetchDNS = function(R) {
    typeof R == "string" && o.d.D(R);
  }, st.preinit = function(R, x) {
    if (typeof R == "string" && x && typeof x.as == "string") {
      var k = x.as, K = ue(k, x.crossOrigin), he = typeof x.integrity == "string" ? x.integrity : void 0, ce = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      k === "style" ? o.d.S(
        R,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: K,
          integrity: he,
          fetchPriority: ce
        }
      ) : k === "script" && o.d.X(R, {
        crossOrigin: K,
        integrity: he,
        fetchPriority: ce,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, st.preinitModule = function(R, x) {
    if (typeof R == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var k = ue(
            x.as,
            x.crossOrigin
          );
          o.d.M(R, {
            crossOrigin: k,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0,
            fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
          });
        }
      } else x == null && o.d.M(R);
  }, st.preload = function(R, x) {
    if (typeof R == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var k = x.as, K = ue(k, x.crossOrigin);
      o.d.L(R, k, {
        crossOrigin: K,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0,
        type: typeof x.type == "string" ? x.type : void 0,
        fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
        referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
        imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
        imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
        media: typeof x.media == "string" ? x.media : void 0
      });
    }
  }, st.preloadModule = function(R, x) {
    if (typeof R == "string")
      if (x) {
        var k = ue(x.as, x.crossOrigin);
        o.d.m(R, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: k,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0
        });
      } else o.d.m(R);
  }, st.requestFormReset = function(R) {
    o.d.r(R);
  }, st.unstable_batchedUpdates = function(R, x) {
    return R(x);
  }, st.useFormState = function(R, x, k) {
    return M.H.useFormState(R, x, k);
  }, st.useFormStatus = function() {
    return M.H.useHostTransitionStatus();
  }, st.version = "19.3.1", st;
}
var S0;
function Jx() {
  if (S0) return Rr.exports;
  S0 = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (E) {
        console.error(E);
      }
  }
  return N(), Rr.exports = Zx(), Rr.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var T0;
function $x() {
  if (T0) return oi;
  T0 = 1;
  var N = Xx(), E = qr(), q = Jx();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function U(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function V(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function le(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function $(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function M(e) {
    if (V(e) !== e)
      throw Error(o(188));
  }
  function ue(e) {
    var t = e.alternate;
    if (!t) {
      if (t = V(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return M(n), e;
          if (i === a) return M(n), t;
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var s = !1, c = n.child; c; ) {
          if (c === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (c === a) {
            s = !0, a = n, l = i;
            break;
          }
          c = c.sibling;
        }
        if (!s) {
          for (c = i.child; c; ) {
            if (c === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (c === a) {
              s = !0, a = i, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!s) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? e : t;
  }
  function R(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = R(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function x(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && x(
        e.child,
        t,
        l,
        a,
        n,
        i
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function k(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function K(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function he(e) {
    var t = [null, null], l = k(e);
    return l === null || ce(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function ce(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && ce(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function w(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var A = null, C = null;
  function re(e, t, l) {
    return e === l ? !0 : e === t ? (A = e, !0) : !1;
  }
  function ge(e, t, l) {
    return e === l ? (C = e, !1) : e === t ? (C !== null && (A = e), !0) : !1;
  }
  function ye(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function j(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var D = Object.assign, H = Symbol.for("react.element"), F = Symbol.for("react.transitional.element"), De = Symbol.for("react.portal"), ke = Symbol.for("react.fragment"), Be = Symbol.for("react.strict_mode"), Te = Symbol.for("react.profiler"), vt = Symbol.for("react.consumer"), _e = Symbol.for("react.context"), B = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), p = Symbol.for("react.suspense_list"), Z = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), ie = Symbol.for("react.activity"), oe = Symbol.for("react.legacy_hidden"), Qe = Symbol.for("react.memo_cache_sentinel"), f = Symbol.for("react.view_transition"), O = Symbol.for("react.recoverable"), W = Symbol.iterator;
  function P(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var z = Symbol.for("react.client.reference");
  function ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === z ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ke:
        return "Fragment";
      case Te:
        return "Profiler";
      case Be:
        return "StrictMode";
      case I:
        return "Suspense";
      case p:
        return "SuspenseList";
      case ie:
        return "Activity";
      case f:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case De:
          return "Portal";
        case _e:
          return e.displayName || "Context";
        case vt:
          return (e._context.displayName || "Context") + ".Consumer";
        case B:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Z:
          return t = e.displayName || null, t !== null ? t : ae(e.type) || "Memo";
        case _:
          t = e._payload, e = e._init;
          try {
            return ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var J = Array.isArray, L = E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, te = q.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, zt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Il = [], Na = -1;
  function Zt(e) {
    return { current: e };
  }
  function et(e) {
    0 > Na || (e.current = Il[Na], Il[Na] = null, Na--);
  }
  function Re(e, t) {
    Na++, Il[Na] = e.current, e.current = t;
  }
  var Jt = Zt(null), gn = Zt(null), Nl = Zt(null), mi = Zt(null);
  function gi(e, t) {
    switch (Re(Nl, t), Re(gn, e), Re(Jt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Ch(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Ch(t), e = Eh(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    et(Jt), Re(Jt, e);
  }
  function ja() {
    et(Jt), et(gn), et(Nl);
  }
  function $u(e) {
    var t = e.memoizedState;
    t !== null && (on._currentValue = t.memoizedState, Re(mi, e)), t = Jt.current;
    var l = Eh(t, e.type);
    t !== l && (Re(gn, e), Re(Jt, l));
  }
  function xi(e) {
    gn.current === e && (et(Jt), et(gn)), mi.current === e && (et(mi), on._currentValue = zt);
  }
  var Fu, Gr;
  function jl(e) {
    if (Fu === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Fu = t && t[1] || "", Gr = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Fu + e + Gr;
  }
  var Iu = !1;
  function Wu(e, t) {
    if (!e || Iu) return "";
    Iu = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (Q) {
                  var h = Q;
                }
                Reflect.construct(e, [], T);
              } else {
                try {
                  T.call();
                } catch (Q) {
                  h = Q;
                }
                T = !1;
                try {
                  var v = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), T = !0, new e();
                } finally {
                  T && (v !== void 0 ? Object.defineProperty(e.prototype, "props", v) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                h = Q;
              }
              (T = e()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (Q) {
            if (Q && h && typeof Q.stack == "string")
              return [Q.stack, h.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = a.DetermineComponentFrameRoot(), s = i[0], c = i[1];
      if (s && c) {
        var r = s.split(`
`), g = c.split(`
`);
        for (n = a = 0; a < r.length && !r[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < g.length && !g[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === r.length || n === g.length)
          for (a = r.length - 1, n = g.length - 1; 1 <= a && 0 <= n && r[a] !== g[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (r[a] !== g[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || r[a] !== g[n]) {
                  var y = `
` + r[a].replace(" at new ", " at ");
                  return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Iu = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? jl(l) : "";
  }
  function X0(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return jl(e.type);
      case 16:
        return jl("Lazy");
      case 13:
        return e.child !== t && t !== null ? jl("Suspense Fallback") : jl("Suspense");
      case 19:
        return jl("SuspenseList");
      case 0:
      case 15:
        return Wu(e.type, !1);
      case 11:
        return Wu(e.type.render, !1);
      case 1:
        return Wu(e.type, !0);
      case 31:
        return jl("Activity");
      case 30:
        return jl("ViewTransition");
      default:
        return "";
    }
  }
  function Kr(e) {
    try {
      var t = "", l = null;
      do
        t += X0(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Pu = Object.prototype.hasOwnProperty, es = N.unstable_scheduleCallback, ts = N.unstable_cancelCallback, Z0 = N.unstable_shouldYield, J0 = N.unstable_requestPaint, yt = N.unstable_now, $0 = N.unstable_getCurrentPriorityLevel, Xr = N.unstable_ImmediatePriority, Zr = N.unstable_UserBlockingPriority, pi = N.unstable_NormalPriority, F0 = N.unstable_LowPriority, Jr = N.unstable_IdlePriority, I0 = N.log, W0 = N.unstable_setDisableYieldValue, xn = null, Nt = null;
  function Sl(e) {
    if (typeof I0 == "function" && W0(e), Nt && typeof Nt.setStrictMode == "function")
      try {
        Nt.setStrictMode(xn, e);
      } catch {
      }
  }
  var jt = Math.clz32 ? Math.clz32 : tm, P0 = Math.log, em = Math.LN2;
  function tm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (P0(e) / em | 0) | 0;
  }
  var bi = 256, vi = 262144, yi = 4194304;
  function Wl(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return 64;
      case 128:
        return 128;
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Ni(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~i, a !== 0 ? n = Wl(a) : (s &= c, s !== 0 ? n = Wl(s) : l || (l = c & ~e, l !== 0 && (n = Wl(l))))) : (c = a & ~i, c !== 0 ? n = Wl(c) : s !== 0 ? n = Wl(s) : l || (l = a & ~e, l !== 0 && (n = Wl(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function pn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function $r(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - jt(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function lm(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Fr() {
    var e = yi;
    return yi <<= 1, (yi & 62914560) === 0 && (yi = 4194304), e;
  }
  function ls(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function bn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function am(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, r = e.expirationTimes, g = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var y = 31 - jt(l), T = 1 << y;
      c[y] = 0, r[y] = -1;
      var h = g[y];
      if (h !== null)
        for (g[y] = null, y = 0; y < h.length; y++) {
          var v = h[y];
          v !== null && (v.lane &= -536870913);
        }
      l &= ~T;
    }
    a !== 0 && Ir(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function Ir(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - jt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Wr(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - jt(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function Pr(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : as(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function as(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function ns(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function eo() {
    var e = te.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : r0(e.type));
  }
  function to(e, t) {
    var l = te.p;
    try {
      return te.p = e, t();
    } finally {
      te.p = l;
    }
  }
  var ul = Math.random().toString(36).slice(2), tt = "__reactFiber$" + ul, ht = "__reactProps$" + ul, Sa = "__reactContainer$" + ul, lo = "__reactEvents$" + ul, nm = "__reactListeners$" + ul, im = "__reactHandles$" + ul, ao = "__reactResources$" + ul, vn = "__reactMarker$" + ul, ji = "__reactLoad$" + ul;
  function Si(e) {
    delete e[tt], delete e[ht], delete e[nm], delete e[im];
  }
  function Pl(e) {
    var t;
    if (t = e[tt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Sa] || l[tt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Vh(e); e !== null; ) {
            if (l = e[tt]) return l;
            e = Vh(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ta(e) {
    if (e = e[tt] || e[Sa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function yn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ca(e) {
    var t = e[ao];
    return t || (t = e[ao] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Fe(e) {
    e[vn] = !0;
  }
  function no(e) {
    e[ji] = void 0;
  }
  var io = /* @__PURE__ */ new Set(), uo = {};
  function ea(e, t) {
    Ea(e, t), Ea(e + "Capture", t);
  }
  function Ea(e, t) {
    for (uo[e] = t, e = 0; e < t.length; e++)
      io.add(t[e]);
  }
  var um = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), so = {}, co = {};
  function sm(e) {
    return Pu.call(co, e) ? !0 : Pu.call(so, e) ? !1 : um.test(e) ? co[e] = !0 : (so[e] = !0, !1);
  }
  var je = !1;
  function ro() {
    var e = je;
    return je = !1, e;
  }
  function Ti(e, t, l) {
    if (sm(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Ci(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function sl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function St(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function oo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function cm(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function is(e) {
    if (!e._valueTracker) {
      var t = oo(e) ? "checked" : "value";
      e._valueTracker = cm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function fo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = oo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var rm = /[\n"\\]/g;
  function wt(e) {
    return e.replace(
      rm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function us(e, t, l, a, n, i, s, c) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + St(t)) : e.value !== "" + St(t) && (e.value = "" + St(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? ss(e, St(e.value)) : ss(e, St(t)) : l != null ? ss(e, St(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + St(c) : e.removeAttribute("name");
  }
  function ho(e, t, l, a, n, i, s, c) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        is(e);
        return;
      }
      l = l != null ? "" + St(l) : "", t = t != null ? "" + St(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), is(e);
  }
  function ss(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function _a(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + St(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function mo(e, t, l) {
    if (t != null && (t = "" + St(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + St(l) : "";
  }
  function go(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (J(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = St(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), is(e);
  }
  function Aa(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var om = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function xo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || om.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function po(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", je = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (xo(e, n, a), je = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && xo(e, i, t[i]);
  }
  function cs(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var dm = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), fm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ei(e) {
    return fm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function $t() {
  }
  var rs = null;
  function os(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Oa = null, Ma = null;
  function bo(e) {
    var t = Ta(e);
    if (t && (e = t.stateNode)) {
      var l = e[ht] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (us(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + wt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[ht] || null;
                if (!n) throw Error(o(90));
                us(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && fo(a);
          }
          break e;
        case "textarea":
          mo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && _a(e, !!l.multiple, t, !1);
      }
    }
  }
  var ds = !1;
  function vo(e, t, l) {
    if (ds) return e(t, l);
    ds = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (ds = !1, (Oa !== null || Ma !== null) && (Eu(), Oa && (t = Oa, e = Ma, Ma = Oa = null, bo(t), e)))
        for (t = 0; t < e.length; t++) bo(e[t]);
    }
  }
  function Nn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[ht] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, t, typeof l)
      );
    return l;
  }
  var cl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fs = !1;
  if (cl)
    try {
      var jn = {};
      Object.defineProperty(jn, "passive", {
        get: function() {
          fs = !0;
        }
      }), window.addEventListener("test", jn, jn), window.removeEventListener("test", jn, jn);
    } catch {
      fs = !1;
    }
  var Tl = null, hs = null, _i = null;
  function yo() {
    if (_i) return _i;
    var e, t = hs, l = t.length, a, n = "value" in Tl ? Tl.value : Tl.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return _i = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Ai(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Oi() {
    return !0;
  }
  function No() {
    return !1;
  }
  function rt(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(i) : i[c]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Oi : No, this.isPropagationStopped = No, this;
    }
    return D(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Oi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Oi);
      },
      persist: function() {
      },
      isPersistent: Oi
    }), t;
  }
  var Cl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Mi = rt(Cl), Sn = D({}, Cl, { view: 0, detail: 0 }), hm = rt(Sn), ms, gs, Tn, zi = D({}, Sn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ps,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Tn && (Tn && e.type === "mousemove" ? (ms = e.screenX - Tn.screenX, gs = e.screenY - Tn.screenY) : gs = ms = 0, Tn = e), ms);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : gs;
    }
  }), jo = rt(zi), mm = D({}, zi, { dataTransfer: 0 }), gm = rt(mm), xm = D({}, Sn, { relatedTarget: 0 }), xs = rt(xm), pm = D({}, Cl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), bm = rt(pm), vm = D({}, Cl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ym = rt(vm), Nm = D({}, Cl, { data: 0 }), So = rt(Nm), jm = {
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
  }, Sm = {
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
  }, Tm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Cm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Tm[e]) ? !!t[e] : !1;
  }
  function ps() {
    return Cm;
  }
  var Em = D({}, Sn, {
    key: function(e) {
      if (e.key) {
        var t = jm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Sm[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ps,
    charCode: function(e) {
      return e.type === "keypress" ? Ai(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), _m = rt(Em), Am = D({}, zi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), To = rt(Am), Om = D({}, Cl, { submitter: 0 }), Mm = rt(Om), zm = D({}, Sn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ps
  }), wm = rt(zm), Dm = D({}, Cl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Rm = rt(Dm), Hm = D({}, zi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Um = rt(Hm), km = D({}, Cl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Bm = rt(km), qm = [9, 13, 27, 32], bs = cl && "CompositionEvent" in window, Cn = null;
  cl && "documentMode" in document && (Cn = document.documentMode);
  var Lm = cl && "TextEvent" in window && !Cn, Co = cl && (!bs || Cn && 8 < Cn && 11 >= Cn), Eo = " ", _o = !1;
  function Ao(e, t) {
    switch (e) {
      case "keyup":
        return qm.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Oo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var za = !1;
  function Qm(e, t) {
    switch (e) {
      case "compositionend":
        return Oo(t);
      case "keypress":
        return t.which !== 32 ? null : (_o = !0, Eo);
      case "textInput":
        return e = t.data, e === Eo && _o ? null : e;
      default:
        return null;
    }
  }
  function Ym(e, t) {
    if (za)
      return e === "compositionend" || !bs && Ao(e, t) ? (e = yo(), _i = hs = Tl = null, za = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Co && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Vm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Mo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Vm[e.type] : t === "textarea";
  }
  function zo(e, t, l, a) {
    Oa ? Ma ? Ma.push(a) : Ma = [a] : Oa = a, t = wu(t, "onChange"), 0 < t.length && (l = new Mi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var En = null, _n = null;
  function Gm(e) {
    vh(e, 0);
  }
  function wi(e) {
    var t = yn(e);
    if (fo(t)) return e;
  }
  function wo(e, t) {
    if (e === "change") return t;
  }
  var Do = !1;
  if (cl) {
    var vs;
    if (cl) {
      var ys = "oninput" in document;
      if (!ys) {
        var Ro = document.createElement("div");
        Ro.setAttribute("oninput", "return;"), ys = typeof Ro.oninput == "function";
      }
      vs = ys;
    } else vs = !1;
    Do = vs && (!document.documentMode || 9 < document.documentMode);
  }
  function Ho() {
    En && (En.detachEvent("onpropertychange", Uo), _n = En = null);
  }
  function Uo(e) {
    if (e.propertyName === "value" && wi(_n)) {
      var t = [];
      zo(
        t,
        _n,
        e,
        os(e)
      ), vo(Gm, t);
    }
  }
  function Km(e, t, l) {
    e === "focusin" ? (Ho(), En = t, _n = l, En.attachEvent("onpropertychange", Uo)) : e === "focusout" && Ho();
  }
  function Xm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return wi(_n);
  }
  function Zm(e, t) {
    if (e === "click") return wi(t);
  }
  function Jm(e, t) {
    if (e === "input" || e === "change")
      return wi(t);
  }
  function $m(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Tt = typeof Object.is == "function" ? Object.is : $m;
  function An(e, t) {
    if (Tt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Pu.call(t, n) || !Tt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ns(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ko(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Bo(e, t) {
    var l = ko(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = ko(l);
    }
  }
  function qo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? qo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Lo(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ns(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Ns(e.document);
    }
    return t;
  }
  function js(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Fm = cl && "documentMode" in document && 11 >= document.documentMode, wa = null, Ss = null, On = null, Ts = !1;
  function Qo(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ts || wa == null || wa !== Ns(a) || (a = wa, "selectionStart" in a && js(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), On && An(On, a) || (On = a, a = wu(Ss, "onSelect"), 0 < a.length && (t = new Mi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = wa)));
  }
  function ta(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Da = {
    animationend: ta("Animation", "AnimationEnd"),
    animationiteration: ta("Animation", "AnimationIteration"),
    animationstart: ta("Animation", "AnimationStart"),
    transitionrun: ta("Transition", "TransitionRun"),
    transitionstart: ta("Transition", "TransitionStart"),
    transitioncancel: ta("Transition", "TransitionCancel"),
    transitionend: ta("Transition", "TransitionEnd")
  }, Cs = {}, Yo = {};
  cl && (Yo = document.createElement("div").style, "AnimationEvent" in window || (delete Da.animationend.animation, delete Da.animationiteration.animation, delete Da.animationstart.animation), "TransitionEvent" in window || delete Da.transitionend.transition);
  function la(e) {
    if (Cs[e]) return Cs[e];
    if (!Da[e]) return e;
    var t = Da[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Yo)
        return Cs[e] = t[l];
    return e;
  }
  var Vo = la("animationend"), Go = la("animationiteration"), Ko = la("animationstart"), Im = la("transitionrun"), Wm = la("transitionstart"), Pm = la("transitioncancel"), Xo = la("transitionend"), Zo = /* @__PURE__ */ new Map(), Es = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Es.push("scrollEnd");
  function Qt(e, t) {
    Zo.set(e, t), ea(t, [e]);
  }
  var eg = 0;
  function rl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Kt.identifierPrefix;
    var l = eg++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function Jo(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Pa;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function ol(e, t) {
    return e = Jo(e), t = Jo(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Di = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Dt = [], Ra = 0, _s = 0;
  function Ri() {
    for (var e = Ra, t = _s = Ra = 0; t < e; ) {
      var l = Dt[t];
      Dt[t++] = null;
      var a = Dt[t];
      Dt[t++] = null;
      var n = Dt[t];
      Dt[t++] = null;
      var i = Dt[t];
      if (Dt[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && $o(l, n, i);
    }
  }
  function Hi(e, t, l, a) {
    Dt[Ra++] = e, Dt[Ra++] = t, Dt[Ra++] = l, Dt[Ra++] = a, _s |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function As(e, t, l, a) {
    return Hi(e, t, l, a), Ui(e);
  }
  function aa(e, t) {
    return Hi(e, null, null, t), Ui(e);
  }
  function $o(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - jt(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Ui(e) {
    if (50 < In)
      throw In = 0, Cu = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ha = {};
  function tg(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function mt(e, t, l, a) {
    return new tg(e, t, l, a);
  }
  function Os(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function dl(e, t) {
    var l = e.alternate;
    return l === null ? (l = mt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Fo(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ki(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") Os(a) && (s = 1);
    else if (typeof a == "string")
      s = Ox(
        e,
        l,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case ie:
          return e = mt(31, l, t, n), e.elementType = ie, e.lanes = i, e;
        case ke:
          return na(l.children, n, i, t);
        case Be:
          s = 8, n |= 24;
          break;
        case Te:
          return e = mt(12, l, t, n | 2), e.elementType = Te, e.lanes = i, e;
        case I:
          return e = mt(13, l, t, n), e.elementType = I, e.lanes = i, e;
        case p:
          return e = mt(19, l, t, n), e.elementType = p, e.lanes = i, e;
        case oe:
        case f:
          return e = n | 32, e = mt(30, l, t, e), e.elementType = f, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case _e:
                s = 10;
                break e;
              case vt:
                s = 9;
                break e;
              case B:
                s = 11;
                break e;
              case Z:
                s = 14;
                break e;
              case _:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = mt(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function na(e, t, l, a) {
    return e = mt(7, e, a, t), e.lanes = l, e;
  }
  function Ms(e, t, l) {
    return e = mt(6, e, null, t), e.lanes = l, e;
  }
  function Io(e) {
    var t = mt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function zs(e, t, l) {
    return t = mt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Wo = /* @__PURE__ */ new WeakMap();
  function Rt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Wo.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Kr(t)
      }, Wo.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Kr(t)
    };
  }
  var Ua = [], ka = 0, Bi = null, Mn = 0, Ht = [], Ut = 0, El = null, Ft = 1, It = "";
  function fl(e, t) {
    Ua[ka++] = Mn, Ua[ka++] = Bi, Bi = e, Mn = t;
  }
  function Po(e, t, l) {
    Ht[Ut++] = Ft, Ht[Ut++] = It, Ht[Ut++] = El, El = e;
    var a = Ft;
    e = It;
    var n = 32 - jt(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - jt(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, Ft = 1 << 32 - jt(t) + n | l << n | a, It = i + e;
    } else
      Ft = 1 << i | l << n | a, It = e;
  }
  function qi(e) {
    e.return !== null && (fl(e, 1), Po(e, 1, 0));
  }
  function ws(e) {
    for (; e === Bi; )
      Bi = Ua[--ka], Ua[ka] = null, Mn = Ua[--ka], Ua[ka] = null;
    for (; e === El; )
      El = Ht[--Ut], Ht[Ut] = null, It = Ht[--Ut], Ht[Ut] = null, Ft = Ht[--Ut], Ht[Ut] = null;
  }
  function ed(e, t) {
    Ht[Ut++] = Ft, Ht[Ut++] = It, Ht[Ut++] = El, Ft = t.id, It = t.overflow, El = e;
  }
  var Ie = null, He = null, me = !1, _l = null, kt = !1, Ds = Error(o(519));
  function Al(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw zn(Rt(t, e)), Ds;
  }
  function td(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[tt] = e, t[ht] = a, l) {
      case "dialog":
        pe("cancel", t), pe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        pe("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Pn.length; l++)
          pe(Pn[l], t);
        break;
      case "source":
        pe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        pe("error", t), pe("load", t);
        break;
      case "details":
        pe("toggle", t);
        break;
      case "input":
        pe("invalid", t), ho(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        pe("invalid", t);
        break;
      case "textarea":
        pe("invalid", t), go(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Sh(t.textContent, l) ? (a.popover != null && (pe("beforetoggle", t), pe("toggle", t)), a.onScroll != null && pe("scroll", t), a.onScrollEnd != null && pe("scrollend", t), a.onClick != null && (t.onclick = $t), t = !0) : t = !1, t || Al(e, !0);
  }
  function Li(e) {
    for (Ie = e.return; Ie; )
      switch (Ie.tag) {
        case 5:
        case 31:
        case 13:
          kt = !1;
          return;
        case 27:
        case 3:
          kt = !0;
          return;
        default:
          Ie = Ie.return;
      }
  }
  function Ba(e) {
    if (e !== Ie) return !1;
    if (!me) return Li(e), me = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || rr(e.type, e.memoizedProps)), l = !l), l && He && Al(e), Li(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      He = Yh(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      He = Yh(e);
    } else
      t === 27 ? (t = He, Gl(e.type) ? (e = br, br = null, He = e) : He = t) : He = Ie ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ia() {
    He = Ie = null, me = !1;
  }
  function Rs() {
    var e = _l;
    return e !== null && (pt === null ? pt = e : pt.push.apply(
      pt,
      e
    ), _l = null), e;
  }
  function zn(e) {
    _l === null ? _l = [e] : _l.push(e);
  }
  var Hs = Zt(null), ua = null, hl = null;
  function Ol(e, t, l) {
    Re(Hs, t._currentValue), t._currentValue = l;
  }
  function ml(e) {
    e._currentValue = Hs.current, et(Hs);
  }
  function Qi(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Us(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var c = i;
          i = n;
          for (var r = 0; r < t.length; r++)
            if (c.context === t[r]) {
              i.lanes |= l, c = i.alternate, c !== null && (c.lanes |= l), Qi(
                i.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          i = c.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(o(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), Qi(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), Qi(
          n.return,
          l,
          e
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function sa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(o(387));
        if (s = s.memoizedProps, s !== null) {
          var c = n.type;
          Tt(n.pendingProps.value, s.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === mi.current) {
        if (s = n.alternate, s === null) throw Error(o(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(on) : e = [on]);
      }
      n = n.return;
    }
    return e !== null && Us(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Yi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Tt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ca(e) {
    ua = e, hl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function lt(e) {
    return ld(ua, e);
  }
  function Vi(e, t) {
    return ua === null && ca(e), ld(e, t);
  }
  function ld(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, hl === null) {
      if (e === null) throw Error(o(308));
      hl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else hl = hl.next = t;
    return l;
  }
  var lg = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, ag = N.unstable_scheduleCallback, ng = N.unstable_NormalPriority, Ke = {
    $$typeof: _e,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ks() {
    return {
      controller: new lg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function wn(e) {
    e.refCount--, e.refCount === 0 && ag(ng, function() {
      e.controller.abort();
    });
  }
  function ad(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Dn = null;
  function ig(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Rn = null, Bs = 0, ra = 0, qa = null;
  function ug(e, t) {
    if (Rn === null) {
      var l = Rn = [];
      Bs = 0, ra = er(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Bs++, t.then(nd, nd), t;
  }
  function nd() {
    if (--Bs === 0 && (Dn = null, Rn !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var e = Rn;
      Rn = null, ra = 0, qa = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function sg(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var id = L.S;
  L.S = function(e, t) {
    if (Wf = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && ug(e, t), Dn !== null)
      for (var l = an; l !== null; )
        ad(l, Dn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = an; a !== null; )
        ad(a, l), a = a.next;
      if (ra !== 0) {
        a = Dn, a === null && (a = Dn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    id !== null && id(e, t);
  };
  var oa = Zt(null);
  function qs() {
    var e = oa.current;
    return e !== null ? e : we.pooledCache;
  }
  function Gi(e, t) {
    t === null ? Re(oa, oa.current) : Re(oa, t.pool);
  }
  function ud() {
    var e = qs();
    return e === null ? null : { parent: Ke._currentValue, pool: e };
  }
  var La = Error(o(460)), Ls = Error(o(474)), Ki = Error(o(542)), Xi = { then: function() {
  } };
  function sd(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function cd(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then($t, $t), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, od(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then($t, $t);
        else {
          if (e = we, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, od(e), e;
        }
        throw fa = t, La;
    }
  }
  function da(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (fa = l, La) : l;
    }
  }
  var fa = null;
  function rd() {
    if (fa === null) throw Error(o(459));
    var e = fa;
    return fa = null, e;
  }
  function od(e) {
    if (e === La || e === Ki)
      throw Error(o(483));
  }
  var Qa = null, Hn = 0;
  function Zi(e) {
    var t = Hn;
    return Hn += 1, Qa === null && (Qa = []), cd(Qa, e, t);
  }
  function Ml(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ji(e, t) {
    throw t.$$typeof === H ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function dd(e) {
    function t(m, d) {
      if (e) {
        var b = m.deletions;
        b === null ? (m.deletions = [d], m.flags |= 16) : b.push(d);
      }
    }
    function l(m, d) {
      if (!e) return null;
      for (; d !== null; )
        t(m, d), d = d.sibling;
      return null;
    }
    function a(m) {
      for (var d = /* @__PURE__ */ new Map(); m !== null; )
        m.key === null ? d.set(m.index, m) : d.set(m.key, m), m = m.sibling;
      return d;
    }
    function n(m, d) {
      return m = dl(m, d), m.index = 0, m.sibling = null, m;
    }
    function i(m, d, b) {
      return m.index = b, e ? (b = m.alternate, b !== null ? (b = b.index, b < d ? (m.flags |= 2, d) : b) : (m.flags |= 134217730, d)) : (m.flags |= 1048576, d);
    }
    function s(m) {
      return e && m.alternate === null && (m.flags |= 134217730), m;
    }
    function c(m, d, b, S) {
      return d === null || d.tag !== 6 ? (d = Ms(b, m.mode, S), d.return = m, d) : (d = n(d, b), d.return = m, d);
    }
    function r(m, d, b, S) {
      var G = b.type;
      return G === ke ? (m = y(
        m,
        d,
        b.props.children,
        S,
        b.key
      ), Ml(m, b), m) : d !== null && (d.elementType === G || typeof G == "object" && G !== null && G.$$typeof === _ && da(G) === d.type) ? (d = n(d, b.props), Ml(d, b), d.return = m, d) : (d = ki(
        b.type,
        b.key,
        b.props,
        null,
        m.mode,
        S
      ), Ml(d, b), d.return = m, d);
    }
    function g(m, d, b, S) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== b.containerInfo || d.stateNode.implementation !== b.implementation ? (d = zs(b, m.mode, S), d.return = m, d) : (d = n(d, b.children || []), d.return = m, d);
    }
    function y(m, d, b, S, G) {
      return d === null || d.tag !== 7 ? (d = na(
        b,
        m.mode,
        S,
        G
      ), d.return = m, d) : (d = n(d, b), d.return = m, d);
    }
    function T(m, d, b) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Ms(
          "" + d,
          m.mode,
          b
        ), d.return = m, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case F:
            return b = ki(
              d.type,
              d.key,
              d.props,
              null,
              m.mode,
              b
            ), Ml(b, d), b.return = m, b;
          case De:
            return d = zs(
              d,
              m.mode,
              b
            ), d.return = m, d;
          case _:
            return d = da(d), T(m, d, b);
        }
        if (J(d) || P(d))
          return d = na(
            d,
            m.mode,
            b,
            null
          ), d.return = m, d;
        if (typeof d.then == "function")
          return T(m, Zi(d), b);
        if (d.$$typeof === _e)
          return T(
            m,
            Vi(m, d),
            b
          );
        Ji(m, d);
      }
      return null;
    }
    function h(m, d, b, S) {
      var G = d !== null ? d.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint")
        return G !== null ? null : c(m, d, "" + b, S);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case F:
            return b.key === G ? r(m, d, b, S) : null;
          case De:
            return b.key === G ? g(m, d, b, S) : null;
          case _:
            return b = da(b), h(m, d, b, S);
        }
        if (J(b) || P(b))
          return G !== null ? null : y(m, d, b, S, null);
        if (typeof b.then == "function")
          return h(
            m,
            d,
            Zi(b),
            S
          );
        if (b.$$typeof === _e)
          return h(
            m,
            d,
            Vi(m, b),
            S
          );
        Ji(m, b);
      }
      return null;
    }
    function v(m, d, b, S, G) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return m = m.get(b) || null, c(d, m, "" + S, G);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case F:
            return m = m.get(
              S.key === null ? b : S.key
            ) || null, r(d, m, S, G);
          case De:
            return m = m.get(
              S.key === null ? b : S.key
            ) || null, g(d, m, S, G);
          case _:
            return S = da(S), v(
              m,
              d,
              b,
              S,
              G
            );
        }
        if (J(S) || P(S))
          return m = m.get(b) || null, y(d, m, S, G, null);
        if (typeof S.then == "function")
          return v(
            m,
            d,
            b,
            Zi(S),
            G
          );
        if (S.$$typeof === _e)
          return v(
            m,
            d,
            b,
            Vi(d, S),
            G
          );
        Ji(d, S);
      }
      return null;
    }
    function Q(m, d, b, S) {
      for (var G = null, ve = null, ee = d, ne = d = 0, Je = null; ee !== null && ne < b.length; ne++) {
        ee.index > ne ? (Je = ee, ee = null) : Je = ee.sibling;
        var Ne = h(
          m,
          ee,
          b[ne],
          S
        );
        if (Ne === null) {
          ee === null && (ee = Je);
          break;
        }
        e && ee && Ne.alternate === null && t(m, ee), d = i(Ne, d, ne), ve === null ? G = Ne : ve.sibling = Ne, ve = Ne, ee = Je;
      }
      if (ne === b.length)
        return l(m, ee), me && fl(m, ne), G;
      if (ee === null) {
        for (; ne < b.length; ne++)
          ee = T(m, b[ne], S), ee !== null && (d = i(
            ee,
            d,
            ne
          ), ve === null ? G = ee : ve.sibling = ee, ve = ee);
        return me && fl(m, ne), G;
      }
      for (ee = a(ee); ne < b.length; ne++)
        Je = v(
          ee,
          m,
          ne,
          b[ne],
          S
        ), Je !== null && (e && (Ne = Je.alternate, Ne !== null && ee.delete(Ne.key === null ? ne : Ne.key)), d = i(
          Je,
          d,
          ne
        ), ve === null ? G = Je : ve.sibling = Je, ve = Je);
      return e && ee.forEach(function($l) {
        return t(m, $l);
      }), me && fl(m, ne), G;
    }
    function X(m, d, b, S) {
      if (b == null) throw Error(o(151));
      for (var G = null, ve = null, ee = d, ne = d = 0, Je = null, Ne = b.next(); ee !== null && !Ne.done; ne++, Ne = b.next()) {
        ee.index > ne ? (Je = ee, ee = null) : Je = ee.sibling;
        var $l = h(m, ee, Ne.value, S);
        if ($l === null) {
          ee === null && (ee = Je);
          break;
        }
        e && ee && $l.alternate === null && t(m, ee), d = i($l, d, ne), ve === null ? G = $l : ve.sibling = $l, ve = $l, ee = Je;
      }
      if (Ne.done)
        return l(m, ee), me && fl(m, ne), G;
      if (ee === null) {
        for (; !Ne.done; ne++, Ne = b.next())
          Ne = T(m, Ne.value, S), Ne !== null && (d = i(Ne, d, ne), ve === null ? G = Ne : ve.sibling = Ne, ve = Ne);
        return me && fl(m, ne), G;
      }
      for (ee = a(ee); !Ne.done; ne++, Ne = b.next())
        Ne = v(ee, m, ne, Ne.value, S), Ne !== null && (e && (Je = Ne.alternate, Je !== null && ee.delete(
          Je.key === null ? ne : Je.key
        )), d = i(Ne, d, ne), ve === null ? G = Ne : ve.sibling = Ne, ve = Ne);
      return e && ee.forEach(function(Qx) {
        return t(m, Qx);
      }), me && fl(m, ne), G;
    }
    function fe(m, d, b, S) {
      if (typeof b == "object" && b !== null && b.type === ke && b.key === null && b.props.ref === void 0 && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case F:
            e: {
              for (var G = b.key; d !== null; ) {
                if (d.key === G) {
                  if (G = b.type, G === ke) {
                    if (d.tag === 7) {
                      l(
                        m,
                        d.sibling
                      ), S = n(
                        d,
                        b.props.children
                      ), Ml(S, b), S.return = m, m = S;
                      break e;
                    }
                  } else if (d.elementType === G || typeof G == "object" && G !== null && G.$$typeof === _ && da(G) === d.type) {
                    l(
                      m,
                      d.sibling
                    ), S = n(d, b.props), Ml(S, b), S.return = m, m = S;
                    break e;
                  }
                  l(m, d);
                  break;
                } else t(m, d);
                d = d.sibling;
              }
              b.type === ke ? (S = na(
                b.props.children,
                m.mode,
                S,
                b.key
              ), Ml(S, b), S.return = m, m = S) : (S = ki(
                b.type,
                b.key,
                b.props,
                null,
                m.mode,
                S
              ), Ml(S, b), S.return = m, m = S);
            }
            return s(m);
          case De:
            e: {
              for (G = b.key; d !== null; ) {
                if (d.key === G)
                  if (d.tag === 4 && d.stateNode.containerInfo === b.containerInfo && d.stateNode.implementation === b.implementation) {
                    l(
                      m,
                      d.sibling
                    ), S = n(d, b.children || []), S.return = m, m = S;
                    break e;
                  } else {
                    l(m, d);
                    break;
                  }
                else t(m, d);
                d = d.sibling;
              }
              S = zs(b, m.mode, S), S.return = m, m = S;
            }
            return s(m);
          case _:
            return b = da(b), fe(
              m,
              d,
              b,
              S
            );
        }
        if (J(b))
          return Q(
            m,
            d,
            b,
            S
          );
        if (P(b)) {
          if (G = P(b), typeof G != "function") throw Error(o(150));
          return b = G.call(b), X(
            m,
            d,
            b,
            S
          );
        }
        if (typeof b.then == "function")
          return fe(
            m,
            d,
            Zi(b),
            S
          );
        if (b.$$typeof === _e)
          return fe(
            m,
            d,
            Vi(m, b),
            S
          );
        Ji(m, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" || typeof b == "bigint" ? (b = "" + b, d !== null && d.tag === 6 ? (l(m, d.sibling), S = n(d, b), S.return = m, m = S) : (l(m, d), S = Ms(b, m.mode, S), S.return = m, m = S), s(m)) : l(m, d);
    }
    return function(m, d, b, S) {
      try {
        Hn = 0;
        var G = fe(
          m,
          d,
          b,
          S
        );
        return Qa = null, G;
      } catch (ee) {
        if (ee === La || ee === Ki) throw ee;
        var ve = mt(29, ee, null, m.mode);
        return ve.lanes = S, ve.return = m, ve;
      } finally {
      }
    };
  }
  var ha = dd(!0), fd = dd(!1), zl = !1;
  function Qs(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ys(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function wl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Dl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ce & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Ui(e), $o(e, null, l), t;
    }
    return Hi(e, a, t, l), Ui(e);
  }
  function Un(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Wr(e, l);
    }
  }
  function Vs(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, l = l.next;
        } while (l !== null);
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var Gs = !1;
  function kn() {
    if (Gs) {
      var e = qa;
      if (e !== null) throw e;
    }
  }
  function Bn(e, t, l, a) {
    Gs = !1;
    var n = e.updateQueue;
    zl = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var r = c, g = r.next;
      r.next = null, s === null ? i = g : s.next = g, s = r;
      var y = e.alternate;
      y !== null && (y = y.updateQueue, c = y.lastBaseUpdate, c !== s && (c === null ? y.firstBaseUpdate = g : c.next = g, y.lastBaseUpdate = r));
    }
    if (i !== null) {
      var T = n.baseState;
      s = 0, y = g = r = null, c = i;
      do {
        var h = c.lane & -536870913, v = h !== c.lane;
        if (v ? (be & h) === h : (a & h) === h) {
          h !== 0 && h === ra && (Gs = !0), y !== null && (y = y.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, X = c;
            h = t;
            var fe = l;
            switch (X.tag) {
              case 1:
                if (Q = X.payload, typeof Q == "function") {
                  T = Q.call(fe, T, h);
                  break e;
                }
                T = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = X.payload, h = typeof Q == "function" ? Q.call(fe, T, h) : Q, h == null) break e;
                T = D({}, T, h);
                break e;
              case 2:
                zl = !0;
            }
          }
          h = c.callback, h !== null && (e.flags |= 64, v && (e.flags |= 8192), v = n.callbacks, v === null ? n.callbacks = [h] : v.push(h));
        } else
          v = {
            lane: h,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, y === null ? (g = y = v, r = T) : y = y.next = v, s |= h;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          v = c, c = v.next, v.next = null, n.lastBaseUpdate = v, n.shared.pending = null;
        }
      } while (!0);
      y === null && (r = T), n.baseState = r, n.firstBaseUpdate = g, n.lastBaseUpdate = y, i === null && (n.shared.lanes = 0), Ll |= s, e.lanes = s, e.memoizedState = T;
    }
  }
  function hd(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function md(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        hd(l[e], t);
  }
  var Rl = Zt(null), $i = Zt(0);
  function gd(e, t) {
    e = vl, Re($i, e), Re(Rl, t), vl = e | t.baseLanes;
  }
  function Ks() {
    Re($i, vl), Re(Rl, Rl.current);
  }
  function Xs() {
    vl = $i.current, et(Rl), et($i);
  }
  var at = Zt(null), ct = null;
  function Hl(e) {
    var t = e.alternate;
    Re(nt, nt.current & 1), Re(at, e), ct === null && (t === null || Rl.current !== null || t.memoizedState !== null) && (ct = e);
  }
  function Zs(e) {
    Re(nt, nt.current), Re(at, e), ct === null && (ct = e);
  }
  function xd(e) {
    e.tag === 22 ? (Re(nt, nt.current), Re(at, e), ct === null && (ct = e)) : Ul();
  }
  function Ul() {
    Re(nt, nt.current), Re(at, at.current);
  }
  function Ct(e) {
    et(at), ct === e && (ct = null), et(nt);
  }
  var nt = Zt(0);
  function qn(e, t) {
    Re(at, at.current), Re(nt, t);
  }
  function Js(e) {
    et(nt), et(at), ct === e && (ct = null);
  }
  function Fi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || xr(l) || pr(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var gl = 0, de = null, ze = null, Xe = null, Ii = !1, Ya = !1, ma = !1, Wi = 0, Ln = 0, Va = null, cg = 0;
  function Ye() {
    throw Error(o(321));
  }
  function $s(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Tt(e[l], t[l])) return !1;
    return !0;
  }
  function Fs(e, t, l, a, n, i) {
    return gl = i, de = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, L.H = e === null || e.memoizedState === null ? Pd : ef, ma = !1, i = l(a, n), ma = !1, Ya && (i = bd(
      t,
      l,
      a,
      n
    )), pd(e), i;
  }
  function pd(e) {
    L.H = iu;
    var t = ze !== null && ze.next !== null;
    if (gl = 0, Xe = ze = de = null, Ii = !1, Ln = 0, Va = null, t) throw Error(o(300));
    e === null || Ze || (e = e.dependencies, e !== null && Yi(e) && (Ze = !0));
  }
  function bd(e, t, l, a) {
    de = e;
    var n = 0;
    do {
      if (Ya && (Va = null), Ln = 0, Ya = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Xe = ze = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      L.H = xg, i = t(l, a);
    } while (Ya);
    return i;
  }
  function rg() {
    var e = L.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Qn(t) : t, e = e.useState()[0], (ze !== null ? ze.memoizedState : null) !== e && (de.flags |= 1024), t;
  }
  function Is() {
    var e = Wi !== 0;
    return Wi = 0, e;
  }
  function Ws(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Ps(e) {
    if (Ii) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ii = !1;
    }
    gl = 0, Xe = ze = de = null, Ya = !1, Ln = Wi = 0, Va = null;
  }
  function ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xe === null ? de.memoizedState = Xe = e : Xe = Xe.next = e, Xe;
  }
  function Ge() {
    if (ze === null) {
      var e = de.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ze.next;
    var t = Xe === null ? de.memoizedState : Xe.next;
    if (t !== null)
      Xe = t, ze = e;
    else {
      if (e === null)
        throw de.alternate === null ? Error(o(467)) : Error(o(310));
      ze = e, e = {
        memoizedState: ze.memoizedState,
        baseState: ze.baseState,
        baseQueue: ze.baseQueue,
        queue: ze.queue,
        next: null
      }, Xe === null ? de.memoizedState = Xe = e : Xe = Xe.next = e;
    }
    return Xe;
  }
  function Pi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Qn(e) {
    var t = Ln;
    return Ln += 1, Va === null && (Va = []), e = cd(Va, e, t), t = de, (Xe === null ? t.memoizedState : Xe.next) === null && (t = t.alternate, L.H = t === null || t.memoizedState === null ? Pd : ef), e;
  }
  function eu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Qn(e);
      if (e.$$typeof === O) return;
      if (e.$$typeof === _e) return lt(e);
    }
    throw Error(o(438, String(e)));
  }
  function ec(e) {
    var t = null, l = de.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = de.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Pi(), de.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Qe;
    return t.index++, l;
  }
  function xl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function tu(e) {
    var t = Ge();
    return tc(t, ze, e);
  }
  function tc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var c = s = null, r = null, g = t, y = !1;
      do {
        var T = g.lane & -536870913;
        if (T !== g.lane ? (be & T) === T : (gl & T) === T) {
          var h = g.revertLane;
          if (h === 0)
            r !== null && (r = r.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }), T === ra && (y = !0);
          else if ((gl & h) === h) {
            g = g.next, h === ra && (y = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: g.revertLane,
              gesture: null,
              action: g.action,
              hasEagerState: g.hasEagerState,
              eagerState: g.eagerState,
              next: null
            }, r === null ? (c = r = T, s = i) : r = r.next = T, de.lanes |= h, Ll |= h;
          T = g.action, ma && l(i, T), i = g.hasEagerState ? g.eagerState : l(i, T);
        } else
          h = {
            lane: T,
            revertLane: g.revertLane,
            gesture: g.gesture,
            action: g.action,
            hasEagerState: g.hasEagerState,
            eagerState: g.eagerState,
            next: null
          }, r === null ? (c = r = h, s = i) : r = r.next = h, de.lanes |= T, Ll |= T;
        g = g.next;
      } while (g !== null && g !== t);
      if (r === null ? s = i : r.next = c, !Tt(i, e.memoizedState) && (Ze = !0, y && (l = qa, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = r, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function lc(e) {
    var t = Ge(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Tt(i, t.memoizedState) || (Ze = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function vd(e, t, l) {
    var a = de, n = Ge(), i = me;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var s = !Tt(
      (ze || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, Ze = !0), n = n.queue, ic(jd.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || Xe !== null && (Xe.memoizedState.tag & 1) !== 0, Ga(
      e ? 9 : 8,
      { destroy: void 0 },
      Nd.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, we === null) throw Error(o(349));
      i || (gl & 127) !== 0 || yd(a, t, l);
    }
    return l;
  }
  function yd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = de.updateQueue, t === null ? (t = Pi(), de.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Nd(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Sd(t) && Td(e);
  }
  function jd(e, t, l) {
    return l(function() {
      Sd(t) && Td(e);
    });
  }
  function Sd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Tt(e, l);
    } catch {
      return !0;
    }
  }
  function Td(e) {
    var t = aa(e, 2);
    t !== null && bt(t, e, 2);
  }
  function ac(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), ma) {
        Sl(!0);
        try {
          l();
        } finally {
          Sl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xl,
      lastRenderedState: e
    }, t;
  }
  function Cd(e, t, l, a) {
    return e.baseState = l, tc(
      e,
      ze,
      typeof a == "function" ? a : xl
    );
  }
  function og(e, t, l, a, n) {
    if (nu(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      L.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Ed(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Ed(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = L.T, s = {};
      s.types = i !== null ? i.types : null, L.T = s;
      try {
        var c = l(n, a), r = L.S;
        r !== null && r(s, c), _d(e, t, c);
      } catch (g) {
        nc(e, t, g);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), L.T = i;
      }
    } else
      try {
        i = l(n, a), _d(e, t, i);
      } catch (g) {
        nc(e, t, g);
      }
  }
  function _d(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Ad(e, t, a);
      },
      function(a) {
        return nc(e, t, a);
      }
    ) : Ad(e, t, l);
  }
  function Ad(e, t, l) {
    t.status = "fulfilled", t.value = l, Od(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Ed(e, l)));
  }
  function nc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Od(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Od(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Md(e, t) {
    return t;
  }
  function zd(e, t) {
    if (me) {
      var l = we.formState;
      if (l !== null) {
        e: {
          var a = de;
          if (me) {
            if (He) {
              t: {
                for (var n = He, i = kt; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = qt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                He = qt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Al(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = ot(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Md,
      lastRenderedState: t
    }, l.queue = a, l = Fd.bind(
      null,
      de,
      a
    ), a.dispatch = l, a = ac(!1), i = oc.bind(
      null,
      de,
      !1,
      a.queue
    ), a = ot(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = og.bind(
      null,
      de,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function wd(e) {
    var t = Ge();
    return Dd(t, ze, e);
  }
  function Dd(e, t, l) {
    if (t = tc(
      e,
      t,
      Md
    )[0], e = tu(xl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Qn(t);
      } catch (s) {
        throw s === La ? Ki : s;
      }
    else a = t;
    t = Ge();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (de.flags |= 2048, Ga(
      9,
      { destroy: void 0 },
      dg.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function dg(e, t) {
    e.action = t;
  }
  function Rd(e) {
    var t = Ge(), l = ze;
    if (l !== null)
      return Dd(t, l, e);
    Ge(), t = t.memoizedState, l = Ge();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Ga(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = de.updateQueue, t === null && (t = Pi(), de.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Hd() {
    return Ge().memoizedState;
  }
  function lu(e, t, l, a) {
    var n = ot();
    de.flags |= e, n.memoizedState = Ga(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function au(e, t, l, a) {
    var n = Ge();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    ze !== null && a !== null && $s(a, ze.memoizedState.deps) ? n.memoizedState = Ga(t, i, l, a) : (de.flags |= e, n.memoizedState = Ga(
      1 | t,
      i,
      l,
      a
    ));
  }
  function Ud(e, t) {
    lu(8390656, 8, e, t);
  }
  function ic(e, t) {
    au(2048, 8, e, t);
  }
  function fg(e) {
    de.flags |= 4;
    var t = de.updateQueue;
    if (t === null)
      t = Pi(), de.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function kd(e) {
    var t = Ge().memoizedState;
    return fg({ ref: t, nextImpl: e }), function() {
      if ((Ce & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Bd(e, t) {
    return au(4, 2, e, t);
  }
  function qd(e, t) {
    return au(4, 4, e, t);
  }
  function Ld(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Qd(e, t, l) {
    l = l != null ? l.concat([e]) : null, au(4, 4, Ld.bind(null, t, e), l);
  }
  function uc() {
  }
  function Yd(e, t) {
    var l = Ge();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && $s(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Vd(e, t) {
    var l = Ge();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && $s(t, a[1]))
      return a[0];
    if (a = e(), ma) {
      Sl(!0);
      try {
        e();
      } finally {
        Sl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function sc(e, t, l) {
    return l === void 0 || (gl & 1073741824) !== 0 && (be & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = eh(), de.lanes |= e, Ll |= e, l);
  }
  function Gd(e, t, l, a) {
    return Tt(l, t) ? l : Rl.current !== null ? (e = sc(e, l, a), Tt(e, t) || (Ze = !0), e) : (gl & 106) === 0 || (gl & 1073741824) !== 0 && (be & 261930) === 0 ? (Ze = !0, e.memoizedState = l) : (e = eh(), de.lanes |= e, Ll |= e, t);
  }
  function Kd(e, t, l, a, n) {
    var i = te.p;
    te.p = i !== 0 && 8 > i ? i : 8;
    var s = L.T, c = {};
    c.types = s !== null ? s.types : null, L.T = c, oc(e, !1, t, l);
    try {
      var r = n(), g = L.S;
      if (g !== null && g(c, r), r !== null && typeof r == "object" && typeof r.then == "function") {
        var y = sg(
          r,
          a
        );
        Yn(
          e,
          t,
          y,
          Ot(e)
        );
      } else
        Yn(
          e,
          t,
          a,
          Ot(e)
        );
    } catch (T) {
      Yn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        Ot()
      );
    } finally {
      te.p = i, s !== null && c.types !== null && (s.types = c.types), L.T = s;
    }
  }
  function hg() {
  }
  function cc(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = Xd(e).queue;
    Kd(
      e,
      n,
      t,
      zt,
      l === null ? hg : function() {
        return Zd(e), l(a);
      }
    );
  }
  function Xd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: zt,
      baseState: zt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xl,
        lastRenderedState: zt
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Zd(e) {
    var t = Xd(e);
    t.next === null && (t = e.alternate.memoizedState), Yn(
      e,
      t.next.queue,
      {},
      Ot()
    );
  }
  function rc() {
    return lt(on);
  }
  function Jd() {
    return Ge().memoizedState;
  }
  function $d() {
    return Ge().memoizedState;
  }
  function mg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ot();
          e = wl(l);
          var a = Dl(t, e, l);
          a !== null && (bt(a, t, l), Un(a, t, l)), t = { cache: ks() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function gg(e, t, l) {
    var a = Ot();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, nu(e) ? Id(t, l) : (l = As(e, t, l, a), l !== null && (bt(l, e, a), Wd(l, t, a)));
  }
  function Fd(e, t, l) {
    var a = Ot();
    Yn(e, t, l, a);
  }
  function Yn(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (nu(e)) Id(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, c = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = c, Tt(c, s))
            return Hi(e, t, n, 0), we === null && Ri(), !1;
        } catch {
        } finally {
        }
      if (l = As(e, t, n, a), l !== null)
        return bt(l, e, a), Wd(l, t, a), !0;
    }
    return !1;
  }
  function oc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: er(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, nu(e)) {
      if (t) throw Error(o(479));
    } else
      t = As(
        e,
        l,
        a,
        2
      ), t !== null && bt(t, e, 2);
  }
  function nu(e) {
    var t = e.alternate;
    return e === de || t !== null && t === de;
  }
  function Id(e, t) {
    Ya = Ii = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Wd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Wr(e, l);
    }
  }
  var iu = {
    readContext: lt,
    use: eu,
    useCallback: Ye,
    useContext: Ye,
    useEffect: Ye,
    useImperativeHandle: Ye,
    useLayoutEffect: Ye,
    useInsertionEffect: Ye,
    useMemo: Ye,
    useReducer: Ye,
    useRef: Ye,
    useState: Ye,
    useDebugValue: Ye,
    useDeferredValue: Ye,
    useTransition: Ye,
    useSyncExternalStore: Ye,
    useId: Ye,
    useHostTransitionStatus: Ye,
    useFormState: Ye,
    useActionState: Ye,
    useOptimistic: Ye,
    useMemoCache: Ye,
    useCacheRefresh: Ye,
    useEffectEvent: Ye
  }, Pd = {
    readContext: lt,
    use: eu,
    useCallback: function(e, t) {
      return ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: lt,
    useEffect: Ud,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, lu(
        4194308,
        4,
        Ld.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return lu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      lu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = ot();
      t = t === void 0 ? null : t;
      var a = e();
      if (ma) {
        Sl(!0);
        try {
          e();
        } finally {
          Sl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ot();
      if (l !== void 0) {
        var n = l(t);
        if (ma) {
          Sl(!0);
          try {
            l(t);
          } finally {
            Sl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = gg.bind(
        null,
        de,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ac(e);
      var t = e.queue, l = Fd.bind(null, de, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: uc,
    useDeferredValue: function(e, t) {
      var l = ot();
      return sc(l, e, t);
    },
    useTransition: function() {
      var e = ac(!1);
      return e = Kd.bind(
        null,
        de,
        e.queue,
        !0,
        !1
      ), ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = de, n = ot();
      if (me) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), we === null)
          throw Error(o(349));
        (be & 127) !== 0 || yd(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, Ud(jd.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, Ga(
        9,
        { destroy: void 0 },
        Nd.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = ot(), t = we.identifierPrefix;
      if (me) {
        var l = It, a = Ft;
        l = (a & ~(1 << 32 - jt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Wi++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = cg++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: rc,
    useFormState: zd,
    useActionState: zd,
    useOptimistic: function(e) {
      var t = ot();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = oc.bind(
        null,
        de,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: ec,
    useCacheRefresh: function() {
      return ot().memoizedState = mg.bind(
        null,
        de
      );
    },
    useEffectEvent: function(e) {
      var t = ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ce & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, ef = {
    readContext: lt,
    use: eu,
    useCallback: Yd,
    useContext: lt,
    useEffect: ic,
    useImperativeHandle: Qd,
    useInsertionEffect: Bd,
    useLayoutEffect: qd,
    useMemo: Vd,
    useReducer: tu,
    useRef: Hd,
    useState: function() {
      return tu(xl);
    },
    useDebugValue: uc,
    useDeferredValue: function(e, t) {
      var l = Ge();
      return Gd(
        l,
        ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = tu(xl)[0], t = Ge().memoizedState;
      return [
        typeof e == "boolean" ? e : Qn(e),
        t
      ];
    },
    useSyncExternalStore: vd,
    useId: Jd,
    useHostTransitionStatus: rc,
    useFormState: wd,
    useActionState: wd,
    useOptimistic: function(e, t) {
      var l = Ge();
      return Cd(l, ze, e, t);
    },
    useMemoCache: ec,
    useCacheRefresh: $d,
    useEffectEvent: kd
  }, xg = {
    readContext: lt,
    use: eu,
    useCallback: Yd,
    useContext: lt,
    useEffect: ic,
    useImperativeHandle: Qd,
    useInsertionEffect: Bd,
    useLayoutEffect: qd,
    useMemo: Vd,
    useReducer: lc,
    useRef: Hd,
    useState: function() {
      return lc(xl);
    },
    useDebugValue: uc,
    useDeferredValue: function(e, t) {
      var l = Ge();
      return ze === null ? sc(l, e, t) : Gd(
        l,
        ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = lc(xl)[0], t = Ge().memoizedState;
      return [
        typeof e == "boolean" ? e : Qn(e),
        t
      ];
    },
    useSyncExternalStore: vd,
    useId: Jd,
    useHostTransitionStatus: rc,
    useFormState: Rd,
    useActionState: Rd,
    useOptimistic: function(e, t) {
      var l = Ge();
      return ze !== null ? Cd(l, ze, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: ec,
    useCacheRefresh: $d,
    useEffectEvent: kd
  };
  function dc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : D({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var fc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ot(), n = wl(a);
      n.payload = t, l != null && (n.callback = l), t = Dl(e, n, a), t !== null && (bt(t, e, a), Un(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ot(), n = wl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Dl(e, n, a), t !== null && (bt(t, e, a), Un(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ot(), a = wl(l);
      a.tag = 2, t != null && (a.callback = t), t = Dl(e, a, l), t !== null && (bt(t, e, l), Un(t, e, l));
    }
  };
  function tf(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !An(l, a) || !An(n, i) : !0;
  }
  function lf(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && fc.enqueueReplaceState(t, t.state, null);
  }
  function ga(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = D({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function af(e) {
    Di(e);
  }
  function nf(e) {
    console.error(e);
  }
  function uf(e) {
    Di(e);
  }
  function uu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function sf(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function hc(e, t, l) {
    return l = wl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      uu(e, t);
    }, l;
  }
  function cf(e) {
    return e = wl(e), e.tag = 3, e;
  }
  function rf(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        sf(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      sf(t, l, a), typeof n != "function" && (Ql === null ? Ql = /* @__PURE__ */ new Set([this]) : Ql.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function pg(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && sa(
        t,
        l,
        n,
        !0
      ), l = at.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ct === null ? _u() : l.alternate === null && Ve === 0 && (Ve = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Xi ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Ic(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Xi ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Ic(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return Ic(e, a, n), _u(), !1;
    }
    if (me)
      return t = at.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Ds && (e = Error(o(422), { cause: a }), zn(Rt(e, l)))) : (a !== Ds && (t = Error(o(423), {
        cause: a
      }), zn(
        Rt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Rt(a, l), n = hc(
        e.stateNode,
        a,
        n
      ), Vs(e, n), Ve !== 4 && (Ve = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = Rt(i, l), Fn === null ? Fn = [i] : Fn.push(i), Ve !== 4 && (Ve = 2), t === null) return !0;
    a = Rt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = hc(l.stateNode, a, e), Vs(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Ql === null || !Ql.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = cf(n), rf(
              n,
              e,
              l,
              a
            ), Vs(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var mc = Error(o(461)), Ze = !1;
  function $e(e, t, l, a) {
    t.child = e === null ? fd(t, null, l, a) : ha(
      t,
      e.child,
      l,
      a
    );
  }
  function of(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var c in a)
        c !== "ref" && (s[c] = a[c]);
    } else s = a;
    return ca(t), a = Fs(
      e,
      t,
      l,
      s,
      i,
      n
    ), c = Is(), e !== null && !Ze ? (Ws(e, t, n), pl(e, t, n)) : (me && c && qi(t), t.flags |= 1, $e(e, t, a, n), t.child);
  }
  function df(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !Os(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, ff(
        e,
        t,
        i,
        a,
        n
      )) : (e = ki(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !jc(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : An, l(s, a) && e.ref === t.ref)
        return pl(e, t, n);
    }
    return t.flags |= 1, e = dl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ff(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (An(i, a) && e.ref === t.ref)
        if (Ze = !1, t.pendingProps = a = i, jc(e, n))
          (e.flags & 131072) !== 0 && (Ze = !0);
        else
          return t.lanes = e.lanes, pl(e, t, n);
    }
    return gc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function hf(e, t, l, a) {
    var n = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, t.child = null;
        return mf(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Gi(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? gd(t, i) : Ks(), xd(t);
      else
        return a = t.lanes = 536870912, mf(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (Gi(t, i.cachePool), gd(t, i), Ul(), t.memoizedState = null) : (e !== null && Gi(t, null), Ks(), Ul());
    return $e(e, t, n, l), t.child;
  }
  function Vn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function mf(e, t, l, a, n) {
    var i = qs();
    return i = i === null ? null : { parent: Ke._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && Gi(t, null), Ks(), xd(t), e !== null && sa(e, t, a, !0), t.childLanes = n, null;
  }
  function su(e, t) {
    return t = cu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function gf(e, t, l) {
    return ha(t, e.child, null, l), e = su(t, t.pendingProps), e.flags |= 2, Ct(t), t.memoizedState = null, e;
  }
  function bg(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (me) {
        if (a.mode === "hidden")
          return e = su(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Vn(null, e);
        if (Zs(t), (e = He) ? (e = Qh(
          e,
          kt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: El !== null ? { id: Ft, overflow: It } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Io(e), l.return = t, t.child = l, Ie = t, He = null)) : e = null, e === null) throw Al(t);
        return t.lanes = 536870912, null;
      }
      return su(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (Zs(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = gf(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Ze || sa(e, t, l, !1), n = (l & e.childLanes) !== 0, Ze || n) {
        if (Rl.current === null) {
          if (a = we, a !== null && (s = Pr(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, aa(e, s), bt(a, e, s), mc;
          _u();
        }
        t = gf(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, He = qt(s.nextSibling), Ie = t, me = !0, _l = null, kt = !1, e !== null && ed(t, e), t = su(t, a), t.flags |= 134221824;
      return t;
    }
    return e = dl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ka(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function gc(e, t, l, a, n) {
    return ca(t), l = Fs(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = Is(), e !== null && !Ze ? (Ws(e, t, n), pl(e, t, n)) : (me && a && qi(t), t.flags |= 1, $e(e, t, l, n), t.child);
  }
  function xf(e, t, l, a, n, i) {
    return ca(t), t.updateQueue = null, l = bd(
      t,
      a,
      l,
      n
    ), pd(e), a = Is(), e !== null && !Ze ? (Ws(e, t, i), pl(e, t, i)) : (me && a && qi(t), t.flags |= 1, $e(e, t, l, i), t.child);
  }
  function pf(e, t, l, a, n) {
    if (ca(t), t.stateNode === null) {
      var i = Ha, s = l.contextType;
      typeof s == "object" && s !== null && (i = lt(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = fc, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, Qs(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? lt(s) : Ha, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (dc(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && fc.enqueueReplaceState(i, i.state, null), Bn(t, a, i, n), kn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var c = t.memoizedProps, r = ga(l, c);
      i.props = r;
      var g = i.context, y = l.contextType;
      s = Ha, typeof y == "object" && y !== null && (s = lt(y));
      var T = l.getDerivedStateFromProps;
      y = typeof T == "function" || typeof i.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, y || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c || g !== s) && lf(
        t,
        i,
        a,
        s
      ), zl = !1;
      var h = t.memoizedState;
      i.state = h, Bn(t, a, i, n), kn(), g = t.memoizedState, c || h !== g || zl ? (typeof T == "function" && (dc(
        t,
        l,
        T,
        a
      ), g = t.memoizedState), (r = zl || tf(
        t,
        l,
        r,
        a,
        h,
        g,
        s
      )) ? (y || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = g), i.props = a, i.state = g, i.context = s, a = r) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, Ys(e, t), s = t.memoizedProps, y = ga(l, s), i.props = y, T = t.pendingProps, h = i.context, g = l.contextType, r = Ha, typeof g == "object" && g !== null && (r = lt(g)), c = l.getDerivedStateFromProps, (g = typeof c == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== T || h !== r) && lf(
        t,
        i,
        a,
        r
      ), zl = !1, h = t.memoizedState, i.state = h, Bn(t, a, i, n), kn();
      var v = t.memoizedState;
      s !== T || h !== v || zl || e !== null && e.dependencies !== null && Yi(e.dependencies) ? (typeof c == "function" && (dc(
        t,
        l,
        c,
        a
      ), v = t.memoizedState), (y = zl || tf(
        t,
        l,
        y,
        a,
        h,
        v,
        r
      ) || e !== null && e.dependencies !== null && Yi(e.dependencies)) ? (g || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, v, r), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        v,
        r
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = v), i.props = a, i.state = v, i.context = r, a = y) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, Ka(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = ha(
      t,
      e.child,
      null,
      n
    ), t.child = ha(
      t,
      null,
      l,
      n
    )) : $e(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = pl(
      e,
      t,
      n
    ), e;
  }
  function bf(e, t, l, a) {
    return ia(), t.flags |= 256, $e(e, t, l, a), t.child;
  }
  var xc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function pc(e) {
    return { baseLanes: e, cachePool: ud() };
  }
  function bc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= At), e;
  }
  function vf(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (nt.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (me) {
        if (n ? Hl(t) : Ul(), (e = He) ? (e = Qh(
          e,
          kt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: El !== null ? { id: Ft, overflow: It } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Io(e), l.return = t, t.child = l, Ie = t, He = null)) : e = null, e === null) throw Al(t);
        return pr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Ul(), n = t.mode, i = cu(
        { mode: "hidden", children: i },
        n
      ), a = na(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = pc(l), a.childLanes = bc(
        e,
        s,
        l
      ), t.memoizedState = xc, Vn(null, a)) : (Hl(t), vc(t, i));
    }
    var c = e.memoizedState;
    if (c !== null) {
      var r = c.dehydrated;
      if (r !== null)
        return vg(
          e,
          t,
          i,
          s,
          a,
          r,
          c,
          l
        );
    }
    return n ? (Ul(), n = a.fallback, i = t.mode, c = e.child, r = c.sibling, a = dl(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, r !== null ? n = dl(r, n) : (n = na(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, Vn(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = pc(l) : (i = n.cachePool, i !== null ? (c = Ke._currentValue, i = i.parent !== c ? { parent: c, pool: c } : i) : i = ud(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = bc(
      e,
      s,
      l
    ), t.memoizedState = xc, Vn(e.child, a)) : (Hl(t), l = e.child, e = l.sibling, l = dl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function vc(e, t) {
    return t = cu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function cu(e, t) {
    return e = mt(22, e, null, t), e.lanes = 0, e;
  }
  function ru(e, t, l) {
    return ha(t, e.child, null, l), e = vc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function vg(e, t, l, a, n, i, s, c) {
    if (l)
      return t.flags & 256 ? (Hl(t), t.flags &= -257, ru(
        e,
        t,
        c
      )) : t.memoizedState !== null ? (Ul(), t.child = e.child, t.flags |= 128, null) : (Ul(), i = n.fallback, s = t.mode, n = cu(
        { mode: "visible", children: n.children },
        s
      ), i = na(
        i,
        s,
        c,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, ha(t, e.child, null, c), n = t.child, n.memoizedState = pc(c), n.childLanes = bc(
        e,
        a,
        c
      ), t.memoizedState = xc, Vn(null, n));
    if (Hl(t), pr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var r = a.dgst;
      return a = r, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, zn({ value: n, source: null, stack: null })), ru(
        e,
        t,
        c
      );
    }
    if (Ze || sa(e, t, c, !1), a = (c & e.childLanes) !== 0, Ze || a) {
      if (Rl.current !== null)
        return ru(
          e,
          t,
          c
        );
      if (a = we, a !== null && (n = Pr(
        a,
        c
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, aa(e, n), bt(a, e, n), mc;
      return xr(i) || _u(), ru(
        e,
        t,
        c
      );
    }
    return xr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, He = qt(i.nextSibling), Ie = t, me = !0, _l = null, kt = !1, e !== null && ed(t, e), t = vc(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function yf(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Qi(e.return, t, l);
  }
  function Nf(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Fi(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function ou(e, t, l, a, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function yc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Nc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = nt.current;
    if (t.flags & 128)
      return qn(t, s), null;
    var c = (s & 2) !== 0;
    if (c ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, qn(t, s), n === "backwards" && e !== null ? (yc(e), $e(e, t, a, l), yc(e)) : $e(e, t, a, l), a = me ? Mn : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && yf(e, l, t);
        else if (e.tag === 19)
          yf(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        l = Nf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, yc(t)), ou(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Fi(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        ou(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        ou(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Nf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), ou(
          t,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return t.child;
  }
  function jf(e, t, l) {
    var a = t.pendingProps;
    return Ol(t, t.type, a.value), $e(e, t, a.children, l), t.child;
  }
  function pl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Ll |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (sa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, l = dl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = dl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Yi(e)));
  }
  function yg(e, t, l) {
    switch (t.tag) {
      case 3:
        gi(t, t.stateNode.containerInfo), Ol(t, Ke, e.memoizedState.cache), ia();
        break;
      case 27:
      case 5:
        $u(t);
        break;
      case 4:
        gi(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ol(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Zs(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Hl(t), t.flags |= 128, null;
          a = sa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? vf(e, t, l) : (Hl(t), e = pl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Hl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Nc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (sa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Nc(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), qn(t, nt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, hf(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Ol(t, Ke, e.memoizedState.cache);
    }
    return pl(e, t, l);
  }
  function Sf(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ze = !0;
      else {
        if (!jc(e, l) && (t.flags & 128) === 0)
          return Ze = !1, yg(
            e,
            t,
            l
          );
        Ze = (e.flags & 131072) !== 0;
      }
    else
      Ze = !1, me && (t.flags & 1048576) !== 0 && Po(t, Mn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = da(t.elementType), t.type = e, typeof e == "function")
            Os(e) ? (a = ga(e, a), t.tag = 1, t = pf(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = gc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === B) {
                t.tag = 11, t = of(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === Z) {
                t.tag = 14, t = df(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === _e) {
                t.tag = 10, t.type = e, t = jf(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = ae(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return gc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = ga(
          a,
          t.pendingProps
        ), pf(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (gi(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, Ys(e, t), Bn(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, Ol(t, Ke, a), a !== i.cache && Us(
            t,
            [Ke],
            l,
            !0
          ), kn(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = bf(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Rt(
                Error(o(424)),
                t
              ), zn(n), t = bf(
                e,
                t,
                a,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (He = qt(e.firstChild), Ie = t, me = !0, _l = null, kt = !0, l = fd(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ia(), a === n) {
              t = pl(
                e,
                t,
                l
              );
              break e;
            }
            $e(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ka(e, t), e === null ? (l = Jh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : me || (t.stateNode = _h(
          t.type,
          t.pendingProps,
          Nl.current,
          t
        )) : t.memoizedState = Jh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return $u(t), e === null && me && (a = t.stateNode = Gh(
          t.type,
          t.pendingProps,
          Nl.current
        ), Ie = t, kt = !0, n = He, Gl(t.type) ? (br = n, He = qt(a.firstChild)) : He = n), $e(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ka(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && me && ((n = a = He) && (a = mx(
          a,
          t.type,
          t.pendingProps,
          kt
        ), a !== null ? (t.stateNode = a, Ie = t, He = qt(a.firstChild), kt = !1, n = !0) : n = !1), n || Al(t)), $u(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, rr(n, i) ? a = null : s !== null && rr(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = Fs(
          e,
          t,
          rg,
          null,
          null,
          l
        ), on._currentValue = n), Ka(e, t), $e(e, t, a, l), t.child;
      case 6:
        return e === null && me && ((e = l = He) && (l = gx(
          l,
          t.pendingProps,
          kt
        ), l !== null ? (t.stateNode = l, Ie = t, He = null, e = !0) : e = !1), e || Al(t)), null;
      case 13:
        return vf(e, t, l);
      case 4:
        return gi(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ha(
          t,
          null,
          a,
          l
        ) : $e(e, t, a, l), t.child;
      case 11:
        return of(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, Ka(e, t), $e(e, t, a, l), t.child;
      case 8:
        return $e(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return $e(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return jf(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ca(t), n = lt(n), a = a(n), t.flags |= 1, $e(e, t, a, l), t.child;
      case 14:
        return df(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return ff(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Nc(e, t, l);
      case 31:
        return bg(e, t, l);
      case 22:
        return hf(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return ca(t), a = lt(Ke), e === null ? (n = qs(), n === null && (n = we, i = ks(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, Qs(t), Ol(t, Ke, n)) : ((e.lanes & l) !== 0 && (Ys(e, t), Bn(t, null, null, l), kn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Ol(t, Ke, a)) : (a = i.cache, Ol(t, Ke, a), a !== n.cache && Us(
          t,
          [Ke],
          l,
          !0
        ))), $e(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : me && qi(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ka(e, t), $e(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function bl(e) {
    e.flags |= 4;
  }
  function Sc(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? Wh(t, a) : Wh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (nh()) e.flags |= 8192;
        else
          throw fa = Xi, Ls;
    } else e.flags &= -16777217;
  }
  function Tf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Ph(t))
      if (nh()) e.flags |= 8192;
      else
        throw fa = Xi, Ls;
  }
  function du(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Fr() : 536870912, e.lanes |= t, Fa |= t);
  }
  function Gn(e, t) {
    if (!me)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Ue(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Ng(e, t, l) {
    var a = t.pendingProps;
    switch (ws(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ue(t), null;
      case 1:
        return Ue(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), ml(Ke), ja(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Ba(t) ? bl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Rs())), Ue(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (bl(t), i !== null ? (Ue(t), Tf(t, i)) : (Ue(t), Sc(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (bl(t), Ue(t), Tf(t, i)) : (Ue(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && bl(t), Ue(t), Sc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (xi(t), l = Nl.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && bl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ue(t), t.subtreeFlags &= -33554433, null;
          }
          e = Jt.current, Ba(t) ? td(t) : (e = Gh(n, a, l), t.stateNode = e, bl(t));
        }
        return Ue(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (xi(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && bl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ue(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = Jt.current, Ba(t))
            td(t);
          else {
            var s = ti(
              Nl.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? s.createElement(n, { is: a.is }) : s.createElement(n);
                }
            }
            i[tt] = t, i[ht] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (ut(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && bl(t);
          }
        }
        return Ue(t), t.subtreeFlags &= -33554433, Sc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && bl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = Nl.current, Ba(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = Ie, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[tt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Sh(e.nodeValue, l)), e || Al(t, !0);
          } else
            e = ti(e).createTextNode(
              a
            ), e[tt] = t, t.stateNode = e;
        }
        return Ue(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ba(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[tt] = t;
            } else
              ia(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ue(t), e = !1;
          } else
            l = Rs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ct(t), t) : (Ct(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ue(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Ba(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[tt] = t;
            } else
              ia(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ue(t), n = !1;
          } else
            n = Rs(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Ct(t), t) : (Ct(t), null);
        }
        return Ct(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), du(t, t.updateQueue), Ue(t), null);
      case 4:
        return ja(), e === null && nr(t.stateNode.containerInfo), t.flags |= 67108864, Ue(t), null;
      case 10:
        return ml(t.type), Ue(t), null;
      case 19:
        if (Js(t), a = t.memoizedState, a === null) return Ue(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) Gn(a, !1);
          else {
            if (Ve !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = Fi(e), i !== null) {
                  for (t.flags |= 128, Gn(a, !1), e = i.updateQueue, t.updateQueue = e, du(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Fo(l, e), l = l.sibling;
                  return qn(
                    t,
                    nt.current & 1 | 2
                  ), me && fl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && yt() > Su && (t.flags |= 128, n = !0, Gn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Fi(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, du(t, e), Gn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !me)
                return Ue(t), null;
            } else
              2 * yt() - a.renderingStartTime > Su && l !== 536870912 && (t.flags |= 128, n = !0, Gn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = yt(), e.sibling = null, i = nt.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || me ? qn(t, i) : (l = i, Re(at, t), Re(nt, l), ct === null && (ct = t)), me && fl(t, a.treeForkCount), e;
        }
        return Ue(t), null;
      case 22:
      case 23:
        return Ct(t), Xs(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ue(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ue(t), l = t.updateQueue, l !== null && du(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && et(oa), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ml(Ke), Ue(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ue(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function jg(e, t) {
    switch (ws(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ml(Ke), ja(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return xi(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ct(t), t.alternate === null)
            throw Error(o(340));
          ia();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ct(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ia();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Js(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ja(), null;
      case 10:
        return ml(t.type), null;
      case 22:
      case 23:
        return Ct(t), Xs(), e !== null && et(oa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ml(Ke), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Cf(e, t) {
    switch (ws(t), t.tag) {
      case 3:
        ml(Ke), ja();
        break;
      case 26:
      case 27:
      case 5:
        xi(t);
        break;
      case 4:
        ja();
        break;
      case 31:
        t.memoizedState !== null && Ct(t);
        break;
      case 13:
        Ct(t);
        break;
      case 19:
        Js(t);
        break;
      case 10:
        ml(t.type);
        break;
      case 22:
      case 23:
        Ct(t), Xs(), e !== null && et(oa);
        break;
      case 24:
        ml(Ke);
    }
  }
  function Kn(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, s = l.inst;
            a = i(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      Oe(t, t.return, c);
    }
  }
  function kl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, c = s.destroy;
            if (c !== void 0) {
              s.destroy = void 0, n = t;
              var r = l, g = c;
              try {
                g();
              } catch (y) {
                Oe(
                  n,
                  r,
                  y
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (y) {
      Oe(t, t.return, y);
    }
  }
  function Ef(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        md(t, l);
      } catch (a) {
        Oe(e, e.return, a);
      }
    }
  }
  function _f(e, t, l) {
    l.props = ga(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  function Wt(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, i = rl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Rh(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Mt(e);
              x(
                e.child,
                !1,
                fx,
                s,
                void 0,
                void 0
              ), e.stateNode = s;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (c) {
      Oe(e, t, c);
    }
  }
  function it(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Oe(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Oe(e, t, n);
        }
      else l.current = null;
  }
  function fu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        Lh(
          e.stateNode,
          t[l]
        );
  }
  function Af(e) {
    for (var t = e.return; t !== null && (Cc(t) && Lh(e.stateNode, t.stateNode), !Tc(t)); )
      t = t.return;
  }
  function Xn(e) {
    for (var t = e.return; t !== null && (Cc(t) && hx(e.stateNode, t.stateNode), !Tc(t)); )
      t = t.return;
  }
  function Tc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Cc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ec(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function _c(e, t, l) {
    try {
      var a = e.stateNode;
      Jg(a, e.type, l, t), a[ht] = t;
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function Of(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Gl(e.type) || e.tag === 4;
  }
  function Ac(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Of(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Gl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Oc(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = $t)), fu(e, a), je = !0;
    else if (n !== 4 && (n === 27 && (fu(e, a), a = null, Gl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Oc(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Oc(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function hu(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), fu(e, a), je = !0;
    else if (n !== 4 && (n === 27 && (fu(e, a), a = null, Gl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (hu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        hu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Mf(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ut(t, a, l), t[tt] = e, t[ht] = l;
    } catch (i) {
      Oe(e, e.return, i);
    }
  }
  var mu = !1, Et = null;
  function zf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (mu = !0);
  }
  var Pt = null;
  function wf() {
    var e = Pt;
    return Pt = null, e;
  }
  var gt = 0;
  function Xa(e, t, l, a, n) {
    return gt = 0, Df(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Df(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var c = fr(s);
          a.push(c), c.view && (i = !0);
        } else
          i || fr(s).view && (i = !0);
        mu = !0, wh(
          s,
          gt === 0 ? t : t + "_" + gt,
          l
        ), gt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Df(
        e.child,
        t,
        l,
        a,
        n
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function el(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Dh(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || el(
        e.child,
        t
      )), e = e.sibling;
  }
  function gu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (gu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var l = t.name;
          t = ol(t.default, t.share), t !== "none" && (Xa(
            e,
            l,
            t,
            null,
            !1
          ) || el(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Mc(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = rl(a, l), i = ol(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Xa(e, n, i, null, !1) ? (gu(e), l.paired || t || en(e, a.onEnter)) : el(e.child, !1) : gu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Mc(e, t), e = e.sibling;
    else gu(e);
  }
  function zc(e) {
    if (Et !== null && Et.size !== 0) {
      var t = Et;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = ol(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Xa(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, en(e, l.onShare)) : el(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            zc(e);
          }
          e = e.sibling;
        }
    }
  }
  function wc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = rl(t, e.stateNode), a = Et !== null ? Et.get(l) : void 0, n = ol(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Xa(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Et.delete(l), en(e, t.onShare)) : en(e, t.onExit) : el(e.child, !1)), Et !== null && zc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        wc(e), e = e.sibling;
    else
      Et !== null && zc(e);
  }
  function Rf(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = rl(t, e.stateNode);
        t = ol(t.default, t.update), e.flags &= -5, t !== "none" && Xa(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Rf(e);
      e = e.sibling;
    }
  }
  function Dc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, el(e.child, !1));
          }
          Dc(e);
        }
        e = e.sibling;
      }
  }
  function xu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, el(e.child, !1), Dc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        xu(e), e = e.sibling;
    else Dc(e);
  }
  function Hf(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? el(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Hf(e), e = e.sibling;
  }
  function Rc(e, t, l, a, n, i, s) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var r = t.stateNode;
        if (i !== null && gt < i.length) {
          var g = i[gt], y = fr(r);
          (g.view || y.view) && (c = !0);
          var T;
          if (T = (e.flags & 4) === 0)
            if (y.clip) T = !0;
            else {
              T = g.rect;
              var h = y.rect;
              T = T.y !== h.y || T.x !== h.x || T.height !== h.height || T.width !== h.width;
            }
          T && (e.flags |= 4), y.abs ? y = !g.abs : (g = g.rect, y = y.rect, y = g.height !== y.height || g.width !== y.width), y && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && wh(
          r,
          gt === 0 ? l : l + "_" + gt,
          n
        ), c && (e.flags & 4) !== 0 || (Pt === null && (Pt = []), Pt.push(
          r,
          gt === 0 ? a : a + "_" + gt,
          t.memoizedProps
        )), gt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : Rc(
        e,
        t.child,
        l,
        a,
        n,
        i,
        s
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Uf(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = rl(l, a), i = ol(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var c = e.child;
        gt = 0, n = Rc(
          a,
          c,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && en(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Uf(e);
      e = e.sibling;
    }
  }
  var We = !1, Ee = !1, tl = !1, Hc = !1, kf = typeof WeakSet == "function" ? WeakSet : Set, Pe = null, ll = !1, Zn = !1, pu = !1, Uc = !1;
  function Sg(e, t, l) {
    if (e = e.containerInfo, sr = dn, e = Lo(e), js(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var c = 0, r = -1, g = -1, y = 0, T = 0, h = e, v = null;
            t: for (; ; ) {
              for (var Q; h !== a || i !== 0 && h.nodeType !== 3 || (r = c + i), h !== s || n !== 0 && h.nodeType !== 3 || (g = c + n), h.nodeType === 3 && (c += h.nodeValue.length), (Q = h.firstChild) !== null; )
                v = h, h = Q;
              for (; ; ) {
                if (h === e) break t;
                if (v === a && ++y === i && (r = c), v === s && ++T === n && (g = c), (Q = h.nextSibling) !== null) break;
                h = v, v = h.parentNode;
              }
              h = Q;
            }
            a = r === -1 || g === -1 ? null : { start: r, end: g };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (cr = { focusedElem: e, selectionRange: a }, dn = !1, l = (l & 335544064) === l, Pe = t, t = l ? 9270 : 1024; Pe !== null; ) {
      if (e = Pe, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && wc(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && zf(e), bu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && wc(a), bu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && zf(e), bu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Pe = a) : (l && Rf(e), bu(l));
      }
    }
    Et = null;
  }
  function bu(e) {
    for (; Pe !== null; ) {
      var t = Pe, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = t.stateNode;
            try {
              var s = ga(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              Oe(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              gr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  gr(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = rl(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = ol(n.default, n.update), n !== "none" && Xa(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Pe = a;
        break;
      }
      Pe = t.return;
    }
  }
  function Bf(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        al(e, l), a & 4 && Kn(5, l);
        break;
      case 1:
        if (al(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Oe(l, l.return, s);
            }
          else {
            var n = ga(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              Oe(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Ef(l), a & 512 && Wt(l, l.return);
        break;
      case 3:
        if (al(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            md(e, t);
          } catch (s) {
            Oe(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Mf(l);
      case 26:
      case 5:
        al(e, l), t === null && a & 4 && Ec(l), a & 512 && Wt(l, l.return);
        break;
      case 12:
        al(e, l);
        break;
      case 31:
        al(e, l), a & 4 && Yf(e, l);
        break;
      case 13:
        al(e, l), a & 4 && Vf(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Hg.bind(
          null,
          l
        ), xx(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || We, !a) {
          var i = t !== null && t.memoizedState !== null || Ee;
          t = We, n = Ee, We = a, (Ee = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Gt(
            e,
            l,
            a
          )) : al(e, l), We = t, Ee = n;
        }
        break;
      case 30:
        al(e, l), a & 512 && Wt(l, l.return);
        break;
      case 7:
        a & 512 && Wt(l, l.return);
      default:
        al(e, l);
    }
  }
  function kc(e, t) {
    for (e = e.child; e !== null; )
      qf(e, t), e = e.sibling;
  }
  function qf(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (r) {
          Oe(e, e.return, r);
        }
        Bc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (r) {
          Oe(e, e.return, r);
        }
        break;
      case 18:
        try {
          var c = e.stateNode;
          t ? zh(c, !0) : zh(e.stateNode, !1);
        } catch (r) {
          Oe(e, e.return, r);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && kc(e, t);
        break;
      default:
        kc(e, t);
    }
  }
  function Bc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              qf(l, a);
              break e;
            case 22:
              l.memoizedState === null && Bc(l, a);
              break e;
            default:
              Bc(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function Lf(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Lf(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Si(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var qe = null, xt = !1;
  function Yt(e, t, l) {
    for (l = l.child; l !== null; )
      Qf(e, t, l), l = l.sibling;
  }
  function Qf(e, t, l) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount(xn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ee || it(l, t), Yt(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ee && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ee || it(l, t), Xn(l);
        var a = qe, n = xt;
        Gl(l.type) && (qe = l.stateNode, xt = !1), Yt(
          e,
          t,
          l
        ), Kh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), qe = a, xt = n;
        break;
      case 5:
        Ee || it(l, t), Xn(l);
      case 6:
        if (l.tag === 6 && Xn(l), a = qe, n = xt, qe = null, Yt(
          e,
          t,
          l
        ), qe = a, xt = n, qe !== null)
          if (xt)
            try {
              (qe.nodeType === 9 ? qe.body : qe.nodeName === "HTML" ? qe.ownerDocument.body : qe).removeChild(l.stateNode), je = !0;
            } catch (i) {
              Oe(
                l,
                t,
                i
              );
            }
          else
            try {
              qe.removeChild(l.stateNode), je = !0;
            } catch (i) {
              Oe(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        qe !== null && (xt ? (e = qe, Mh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), fn(e)) : Mh(qe, l.stateNode));
        break;
      case 4:
        a = qe, n = xt, qe = l.stateNode.containerInfo, xt = !0, Yt(
          e,
          t,
          l
        ), qe = a, xt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        kl(2, l, t), Ee || kl(4, l, t), Yt(
          e,
          t,
          l
        );
        break;
      case 1:
        Ee || (it(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && _f(
          l,
          t,
          a
        )), Yt(
          e,
          t,
          l
        );
        break;
      case 21:
        Yt(
          e,
          t,
          l
        );
        break;
      case 22:
        Ee = (a = Ee) || l.memoizedState !== null, Yt(
          e,
          t,
          l
        ), Ee = a;
        break;
      case 30:
        it(l, t), Yt(
          e,
          t,
          l
        );
        break;
      case 7:
        Ee || it(l, t), Yt(
          e,
          t,
          l
        );
        break;
      default:
        Yt(
          e,
          t,
          l
        );
    }
  }
  function Yf(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        fn(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
    }
  }
  function Vf(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        fn(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
  }
  function Tg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new kf()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new kf()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function vu(e, t) {
    var l = Tg(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Ug.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function dt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, c = t, r = c;
        e: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (Gl(r.type)) {
                qe = r.stateNode, xt = !1;
                break e;
              }
              break;
            case 5:
              qe = r.stateNode, xt = !1;
              break e;
            case 3:
            case 4:
              qe = r.stateNode.containerInfo, xt = !0;
              break e;
          }
          r = r.return;
        }
        if (qe === null) throw Error(o(160));
        Qf(s, c, i), qe = null, xt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Gf(t, e, l), t = t.sibling;
  }
  var Vt = null;
  function Gf(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var s = a[i];
            s.ref.impl = s.nextImpl;
          }
        dt(t, e, l), ft(e), n & 4 && (kl(3, e, e.return), Kn(3, e), kl(5, e, e.return));
        break;
      case 1:
        dt(t, e, l), ft(e), n & 512 && (Ee || a === null || it(a, a.return)), n & 64 && We && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = Vt, dt(t, e, l), ft(e), n & 512 && (Ee || a === null || it(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (We)
                  e.stateNode = _h(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[vn] || a[tt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ut(a, t, l), a[tt] = e, Fe(a), t = a;
                        break e;
                      case "link":
                        if (i = Ih(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ut(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = Ih(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ut(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[tt] = e, Fe(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                We || jr(i, e.type, e.stateNode);
            else
              e.stateNode = Fh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || Ee || t.parentNode.removeChild(t)) : n.count--, l === null ? We || jr(i, e.type, e.stateNode) : Fh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && _c(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        dt(t, e, l), ft(e), n & 512 && (Ee || a === null || it(a, a.return)), a !== null && n & 4 && _c(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = tl, tl = !1, dt(t, e, l), tl = i, ft(e), n & 512 && (Ee || a === null || it(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Aa(t, ""), je = !0;
          } catch (y) {
            Oe(e, e.return, y);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, _c(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Hc = !0);
        break;
      case 6:
        if (dt(t, e, l), ft(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, je = !0;
          } catch (y) {
            Oe(e, e.return, y);
          }
        }
        break;
      case 3:
        if (je = !1, Ru = null, i = Vt, Vt = li(t.containerInfo), dt(t, e, l), Vt = i, ft(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fn(t.containerInfo);
          } catch (y) {
            Oe(e, e.return, y);
          }
        Hc && (Hc = !1, Kf(e)), je = !1;
        break;
      case 4:
        n = tl, tl = We, a = ro(), i = Vt, Vt = li(
          e.stateNode.containerInfo
        ), dt(t, e, l), ft(e), Vt = i, je && Zn && (pu = !0), je = a, tl = n;
        break;
      case 12:
        dt(t, e, l), ft(e);
        break;
      case 31:
        dt(t, e, l), ft(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, vu(e, t)));
        break;
      case 13:
        dt(t, e, l), ft(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ju = yt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, vu(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var c = We, r = Ee, g = tl;
        We = c || i, tl = g || i, Ee = r || s, dt(t, e, l), Ee = r, tl = g, We = c, ft(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || We || Ee || (t = s || Ee, l = We, a = Ee, We = i || We, Ee = t, Bl(e, 2), We = l, Ee = a), !i && tl || kc(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, vu(e, l))));
        break;
      case 19:
        dt(t, e, l), ft(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, vu(e, t)));
        break;
      case 30:
        n & 512 && (Ee || a === null || it(a, a.return)), n = ro(), i = Zn, s = (l & 335544064) === l, c = e.memoizedProps, Zn = s && ol(
          c.default,
          c.update
        ) !== "none", dt(t, e, l), ft(e), s && a !== null && je && (e.flags |= 4), Zn = i, je = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ee || a === null || it(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        dt(t, e, l), ft(e);
    }
  }
  function ft(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Of(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Cc(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Tc(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, r = Ac(e);
            hu(
              e,
              r,
              c,
              s
            );
            break;
          case 5:
            var g = l.stateNode;
            l.flags & 32 && (Aa(g, ""), l.flags &= -33);
            var y = Ac(e);
            hu(
              e,
              y,
              g,
              s
            );
            break;
          case 3:
          case 4:
            var T = l.stateNode.containerInfo, h = Ac(e);
            Oc(
              e,
              h,
              T,
              s
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (v) {
        Oe(e, e.return, v);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Kf(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Kf(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, dn = !0, t.reset(), dn = !1), e = e.sibling;
      }
  }
  function Za(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Xf(t, e), t = t.sibling;
    else Uf(t);
  }
  function Xf(e, t) {
    var l = e.alternate;
    if (l === null) Mc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Uc = ll = !1, wf(), Za(t, e), !ll && !pu) {
            if (e = Pt, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                Dh(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Uc = !0;
          }
          Pt = null;
          break;
        case 5:
          Za(t, e);
          break;
        case 4:
          a = ll, ll = !1, Za(t, e), ll && (pu = !0), ll = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Mc(e, !1) : Za(t, e));
          break;
        case 30:
          a = ll, n = wf(), ll = !1, Za(t, e), ll && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = rl(i, s), s = rl(l.memoizedProps, s);
          var c = ol(i.default, i.update);
          c === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, gt = 0, t = Rc(
            e,
            l,
            t,
            s,
            c,
            i,
            !0
          ), gt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (en(
            e,
            e.memoizedProps.onUpdate
          ), Pt = n) : n !== null && (n.push.apply(n, Pt), Pt = n), ll = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Za(t, e);
      }
  }
  function al(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Bf(e, t.alternate, t), t = t.sibling;
  }
  function Bl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          kl(4, l, l.return), Bl(
            l,
            a
          );
          break;
        case 1:
          it(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && _f(
            l,
            l.return,
            n
          ), Bl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Kh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          it(l, l.return), l.tag !== 5 && l.tag !== 27 || Xn(l), Bl(
            l,
            a
          );
          break;
        case 6:
          Xn(l);
          break;
        case 26:
          it(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ee || n.parentNode.removeChild(n), Bl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Bl(
            l,
            a
          );
          break;
        case 30:
          it(l, l.return), Bl(
            l,
            a
          );
          break;
        case 7:
          it(l, l.return);
        default:
          Bl(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Gt(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, s = i.flags, c = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Gt(
            n,
            i,
            l
          ), Kn(4, i);
          break;
        case 1:
          if (Gt(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (y) {
              Oe(a, a.return, y);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var r = a.stateNode;
            try {
              var g = n.shared.hiddenCallbacks;
              if (g !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < g.length; n++)
                  hd(g[n], r);
            } catch (y) {
              Oe(a, a.return, y);
            }
          }
          c && s & 64 && Ef(i), Wt(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Mf(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Af(i), Gt(
            n,
            i,
            l
          ), c && a === null && s & 4 && Ec(i), Wt(i, i.return);
          break;
        case 6:
          Af(i);
          break;
        case 26:
          r = i.stateNode, i.memoizedState !== null || r === null || We || jr(
            li(r.ownerDocument),
            i.type,
            r
          ), Gt(
            n,
            i,
            l
          ), c && a === null && s & 4 && Ec(i), Wt(i, i.return);
          break;
        case 12:
          Gt(
            n,
            i,
            l
          );
          break;
        case 31:
          Gt(
            n,
            i,
            l
          ), c && s & 4 && Yf(n, i);
          break;
        case 13:
          Gt(
            n,
            i,
            l
          ), c && s & 4 && Vf(n, i);
          break;
        case 22:
          i.memoizedState === null && Gt(
            n,
            i,
            l
          ), Wt(i, i.return);
          break;
        case 30:
          Gt(
            n,
            i,
            l
          ), Wt(i, i.return);
          break;
        case 7:
          Wt(i, i.return);
        default:
          Gt(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function qc(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && wn(l));
  }
  function Lc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && wn(e));
  }
  function Bt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Zf(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && Hf(t);
  }
  function Zf(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && xu(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Bt(
          e,
          t,
          l,
          a
        ), i & 2048 && Kn(9, t);
        break;
      case 1:
        Bt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Bt(
          e,
          t,
          l,
          a
        ), n && Uc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && wn(i)));
        break;
      case 12:
        if (i & 2048) {
          Bt(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, c = s.id, r = s.onPostCommit;
            typeof r == "function" && r(
              c,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (g) {
            Oe(t, t.return, g);
          }
        } else
          Bt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Bt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Bt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, c = t.alternate, t.memoizedState !== null ? (n && c !== null && c.memoizedState === null && xu(c), s._visibility & 2 ? Bt(
          e,
          t,
          l,
          a
        ) : Jn(
          e,
          t
        )) : (n && c !== null && c.memoizedState !== null && xu(t), s._visibility & 2 ? Bt(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, Ja(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && qc(c, t);
        break;
      case 24:
        Bt(
          e,
          t,
          l,
          a
        ), i & 2048 && Lc(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (el(i.child, !0), el(t.child, !0))), Bt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Bt(
          e,
          t,
          l,
          a
        );
    }
  }
  function Ja(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, c = l, r = a, g = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Ja(
            i,
            s,
            c,
            r,
            n
          ), Kn(8, s);
          break;
        case 23:
          break;
        case 22:
          var y = s.stateNode;
          s.memoizedState !== null ? y._visibility & 2 ? Ja(
            i,
            s,
            c,
            r,
            n
          ) : Jn(
            i,
            s
          ) : (y._visibility |= 2, Ja(
            i,
            s,
            c,
            r,
            n
          )), n && g & 2048 && qc(
            s.alternate,
            s
          );
          break;
        case 24:
          Ja(
            i,
            s,
            c,
            r,
            n
          ), n && g & 2048 && Lc(s.alternate, s);
          break;
        default:
          Ja(
            i,
            s,
            c,
            r,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Jn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            Jn(l, a), n & 2048 && qc(
              a.alternate,
              a
            );
            break;
          case 24:
            Jn(l, a), n & 2048 && Lc(a.alternate, a);
            break;
          default:
            Jn(l, a);
        }
        t = t.sibling;
      }
  }
  var xa = 8192;
  function pa(e, t, l) {
    if (e.subtreeFlags & xa)
      for (e = e.child; e !== null; )
        Jf(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function Jf(e, t, l) {
    switch (e.tag) {
      case 26:
        pa(
          e,
          t,
          l
        ), e.flags & xa && (e.memoizedState !== null ? Mx(
          l,
          Vt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && t0(l, e)));
        break;
      case 5:
        pa(
          e,
          t,
          l
        ), e.flags & xa && (e = e.stateNode, (t & 335544128) === t && t0(l, e));
        break;
      case 3:
      case 4:
        var a = Vt;
        Vt = li(e.stateNode.containerInfo), pa(
          e,
          t,
          l
        ), Vt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = xa, xa = 16777216, pa(
          e,
          t,
          l
        ), xa = a) : pa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & xa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Et === null && (Et = /* @__PURE__ */ new Map()), Et.set(a, n);
        }
        pa(
          e,
          t,
          l
        );
        break;
      default:
        pa(
          e,
          t,
          l
        );
    }
  }
  function $f(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function $n(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Pe = a, If(
            a,
            e
          );
        }
      $f(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Ff(e), e = e.sibling;
  }
  function Ff(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        $n(e), e.flags & 2048 && kl(9, e, e.return);
        break;
      case 3:
        $n(e);
        break;
      case 12:
        $n(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, yu(e)) : $n(e);
        break;
      default:
        $n(e);
    }
  }
  function yu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          Pe = a, If(
            a,
            e
          );
        }
      $f(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, t, t.return), yu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, yu(t));
          break;
        default:
          yu(t);
      }
      e = e.sibling;
    }
  }
  function If(e, t) {
    for (; Pe !== null; ) {
      var l = Pe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          kl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          wn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Pe = a;
      else
        e: for (l = e; Pe !== null; ) {
          a = Pe;
          var n = a.sibling, i = a.return;
          if (Lf(a), a === l) {
            Pe = null;
            break e;
          }
          if (n !== null) {
            n.return = i, Pe = n;
            break e;
          }
          Pe = i;
        }
    }
  }
  var Cg = {
    getCacheForType: function(e) {
      var t = lt(Ke), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return lt(Ke).controller.signal;
    }
  }, Eg = typeof WeakMap == "function" ? WeakMap : Map, Ce = 0, we = null, xe = null, be = 0, Ae = 0, _t = null, ql = !1, $a = !1, Qc = !1, vl = 0, Ve = 0, Ll = 0, ba = 0, Nu = 0, At = 0, Fa = 0, Fn = null, pt = null, Yc = !1, ju = 0, Wf = 0, Su = 1 / 0, Tu = null, Ql = null, Le = 0, Kt = null, va = null, nl = 0, Vc = 0, Gc = null, Pf = null, Ia = null, Wa = null, Pa = null, In = 0, Cu = null;
  function Ot() {
    return (Ce & 2) !== 0 && be !== 0 ? be & -be : L.T !== null ? er() : eo();
  }
  function eh() {
    if (At === 0)
      if ((be & 536870912) === 0 || me) {
        var e = vi;
        vi <<= 1, (vi & 3932160) === 0 && (vi = 262144), At = e;
      } else At = 536870912;
    return e = at.current, e !== null && (e.flags |= 32), At;
  }
  function en(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Rh(
        rl(e.memoizedProps, l)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function bt(e, t, l) {
    (e === we && (Ae === 2 || Ae === 9) || e.cancelPendingCommit !== null) && (tn(e, 0), Yl(
      e,
      be,
      At,
      !1
    )), bn(e, l), ((Ce & 2) === 0 || e !== we) && (e === we && ((Ce & 2) === 0 && (ba |= l), Ve === 4 && Yl(
      e,
      be,
      At,
      !1
    )), il(e));
  }
  function th(e, t, l) {
    if ((Ce & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || pn(e, t), n = a ? Og(e, t) : Xc(e, t, !0), i = a;
    do {
      if (n === 0) {
        $a && !a && Yl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !_g(l)) {
          n = Xc(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var c = e;
              n = Fn;
              var r = c.current.memoizedState.isDehydrated;
              if (r && (tn(c, s).flags |= 256), s = Xc(
                c,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (Qc && !r) {
                  c.errorRecoveryDisabledLanes |= i, ba |= i, n = 4;
                  break e;
                }
                i = pt, pt = n, i !== null && (pt === null ? pt = i : pt.push.apply(
                  pt,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          tn(e, 0), Yl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Yl(
                a,
                t,
                At,
                !ql
              );
              break e;
            case 2:
              pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = ju + 300 - yt(), 10 < n)) {
            if (Yl(
              a,
              t,
              At,
              !ql
            ), Ni(a, 0, !0) !== 0) break e;
            nl = t, a.timeoutHandle = dr(
              lh.bind(
                null,
                a,
                l,
                pt,
                Tu,
                Yc,
                t,
                At,
                ba,
                Fa,
                ql,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          lh(
            a,
            l,
            pt,
            Tu,
            Yc,
            t,
            At,
            ba,
            Fa,
            ql,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    il(e);
  }
  function lh(e, t, l, a, n, i, s, c, r, g, y, T, h, v) {
    e.timeoutHandle = -1;
    var Q = t.subtreeFlags, X = (i & 335544064) === i;
    if (T = null, (X || Q & 8192 || (Q & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $t
    }, Et = null, Jf(
      t,
      i,
      T
    ), X && (Q = T, X = e.containerInfo, X = (X.nodeType === 9 ? X : X.ownerDocument).__reactViewTransition, X != null && (Q.count++, Q.waitingForViewTransition = !0, Q = ii.bind(Q), X.finished.then(Q, Q))), Q = (i & 62914560) === i ? ju - yt() : (i & 4194048) === i ? Wf - yt() : 0, Q = zx(
      T,
      Q
    ), Q !== null)) {
      nl = i, e.cancelPendingCommit = Q(
        oh.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          s,
          c,
          r,
          g,
          y,
          T,
          null,
          h,
          v
        )
      ), Yl(e, i, s, !g);
      return;
    }
    oh(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      c,
      r,
      g,
      y,
      T
    );
  }
  function _g(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Tt(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Yl(e, t, l, a) {
    t = $r(e, t), t &= ~Nu, t &= ~ba, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - jt(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && Ir(e, l, t);
  }
  function Eu() {
    return (Ce & 6) === 0 ? (Wn(0), !1) : !0;
  }
  function Kc() {
    if (xe !== null) {
      if (Ae === 0)
        var e = xe.return;
      else
        e = xe, hl = ua = null, Ps(e), Qa = null, Hn = 0, e = xe;
      for (; e !== null; )
        Cf(e.alternate, e), e = e.return;
      xe = null;
    }
  }
  function tn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Ig(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), nl = 0, Kc(), we = e, xe = l = dl(e.current, null), be = t, Ae = 0, _t = null, ql = !1, $a = pn(e, t), Qc = !1, Fa = At = Nu = ba = Ll = Ve = 0, pt = Fn = null, Yc = !1, vl = $r(e, t), Ri(), l;
  }
  function ah(e, t) {
    de = null, L.H = iu, t === La || t === Ki ? (t = rd(), Ae = 3) : t === Ls ? (t = rd(), Ae = 4) : Ae = t === mc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, xe === null && (Ve = 1, uu(
      e,
      Rt(t, e.current)
    ));
  }
  function nh() {
    var e = at.current;
    return e === null ? !0 : (be & 4194048) === be ? ct === null : (be & 62914560) === be || (be & 536870912) !== 0 ? e === ct : !1;
  }
  function ih() {
    var e = L.H;
    return L.H = iu, e === null ? iu : e;
  }
  function uh() {
    var e = L.A;
    return L.A = Cg, e;
  }
  function _u() {
    Ve = 4, ql || (be & 4194048) !== be && at.current !== null || ($a = !0), (Ll & 134217727) === 0 && (ba & 134217727) === 0 || we === null || Yl(
      we,
      be,
      At,
      !1
    );
  }
  function Xc(e, t, l) {
    var a = Ce;
    Ce |= 2;
    var n = ih(), i = uh();
    (we !== e || be !== t) && (Tu = null, tn(e, t)), t = !1;
    var s = Ve;
    e: do
      try {
        if (Ae !== 0 && xe !== null) {
          var c = xe, r = _t;
          switch (Ae) {
            case 8:
              Kc(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              at.current === null && (t = !0);
              var g = Ae;
              if (Ae = 0, _t = null, ln(e, c, r, g), l && $a) {
                s = 0;
                break e;
              }
              break;
            default:
              g = Ae, Ae = 0, _t = null, ln(e, c, r, g);
          }
        }
        Ag(), s = Ve;
        break;
      } catch (y) {
        ah(e, y);
      }
    while (!0);
    return t && e.shellSuspendCounter++, hl = ua = null, Ce = a, L.H = n, L.A = i, xe === null && (we = null, be = 0, Ri()), s;
  }
  function Ag() {
    for (; xe !== null; ) sh(xe);
  }
  function Og(e, t) {
    var l = Ce;
    Ce |= 2;
    var a = ih(), n = uh();
    we !== e || be !== t ? (Tu = null, Su = yt() + 500, tn(e, t)) : $a = pn(
      e,
      t
    );
    e: do
      try {
        if (Ae !== 0 && xe !== null) {
          t = xe;
          var i = _t;
          t: switch (Ae) {
            case 1:
              Ae = 0, _t = null, ln(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (sd(i)) {
                Ae = 0, _t = null, ch(t);
                break;
              }
              t = function() {
                Ae !== 2 && Ae !== 9 || we !== e || (Ae = 7), il(e);
              }, i.then(t, t);
              break e;
            case 3:
              Ae = 7;
              break e;
            case 4:
              Ae = 5;
              break e;
            case 7:
              sd(i) ? (Ae = 0, _t = null, ch(t)) : (Ae = 0, _t = null, ln(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (xe.tag) {
                case 26:
                  s = xe.memoizedState;
                case 5:
                case 27:
                  var c = xe;
                  if (s ? Ph(s) : c.stateNode.complete) {
                    Ae = 0, _t = null;
                    var r = c.sibling;
                    if (r !== null) xe = r;
                    else {
                      var g = c.return;
                      g !== null ? (xe = g, Au(g)) : xe = null;
                    }
                    break t;
                  }
              }
              Ae = 0, _t = null, ln(e, t, i, 5);
              break;
            case 6:
              Ae = 0, _t = null, ln(e, t, i, 6);
              break;
            case 8:
              Kc(), Ve = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        Mg();
        break;
      } catch (y) {
        ah(e, y);
      }
    while (!0);
    return hl = ua = null, L.H = a, L.A = n, Ce = l, xe !== null ? 0 : (we = null, be = 0, Ri(), Ve);
  }
  function Mg() {
    for (; xe !== null && !Z0(); )
      sh(xe);
  }
  function sh(e) {
    var t = Sf(e.alternate, e, vl);
    e.memoizedProps = e.pendingProps, t === null ? Au(e) : xe = t;
  }
  function ch(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = xf(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          be
        );
        break;
      case 11:
        t = xf(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          be
        );
        break;
      case 5:
        Ps(t);
        var a = t;
        a === Ie && (me ? (Li(a), a.tag === 5 && a.stateNode != null && (He = a.stateNode)) : (Li(a), me = !0));
      default:
        Cf(l, t), t = xe = Fo(t, vl), t = Sf(l, t, vl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Au(e) : xe = t;
  }
  function ln(e, t, l, a) {
    hl = ua = null, Ps(t), Qa = null, Hn = 0;
    var n = t.return;
    try {
      if (pg(
        e,
        n,
        t,
        l,
        be
      )) {
        Ve = 1, uu(
          e,
          Rt(l, e.current)
        ), xe = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw xe = n, i;
      Ve = 1, uu(
        e,
        Rt(l, e.current)
      ), xe = null;
      return;
    }
    t.flags & 32768 ? (me || a === 1 ? e = !0 : $a || (be & 536870912) !== 0 ? e = !1 : (ql = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = at.current, a !== null && a.tag === 13 && (a.flags |= 16384))), rh(t, e)) : Au(t);
  }
  function Au(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        rh(
          t,
          ql
        );
        return;
      }
      e = t.return;
      var l = Ng(
        t.alternate,
        t,
        vl
      );
      if (l !== null) {
        xe = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        xe = t;
        return;
      }
      xe = t = e;
    } while (t !== null);
    Ve === 0 && (Ve = 5);
  }
  function rh(e, t) {
    do {
      var l = jg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, xe = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        xe = e;
        return;
      }
      xe = e = l;
    } while (e !== null);
    Ve = 6, xe = null;
  }
  function oh(e, t, l, a, n, i, s, c, r, g, y, T) {
    e.cancelPendingCommit = null;
    do
      Ou();
    while (Le !== 0);
    if ((Ce & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === we && (xe = we = null, be = 0), va = t, Kt = e, nl = l, Gc = n, Pf = a, zg(
        e,
        t,
        l,
        s,
        c,
        r,
        T
      );
    }
  }
  function zg(e, t, l, a, n, i, s) {
    var c = t.lanes | t.childLanes;
    if (Vc = c, c |= _s, am(
      e,
      l,
      c,
      a,
      n,
      i
    ), Wa = null, (l & 335544064) === l ? (Pa = ig(e), a = 10262) : (Pa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, kg(pi, function() {
      return Fc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), mu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = L.T, L.T = null, n = te.p, te.p = 2, i = Ce, Ce |= 4;
      try {
        Sg(e, t, l);
      } finally {
        Ce = i, te.p = n, L.T = a;
      }
    }
    Le = 1, mu ? Ia = ax(
      s,
      e.containerInfo,
      Pa,
      Zc,
      Jc,
      Dg,
      $c,
      Fc,
      wg
    ) : (Zc(), Jc(), $c());
  }
  function wg(e) {
    if (Le !== 0) {
      var t = Kt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Dg() {
    Le === 3 && (Le = 0, Xf(va, Kt), Le = 4);
  }
  function Zc() {
    if (Le === 1) {
      Le = 0;
      var e = Kt, t = va, l = nl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = L.T, L.T = null;
        var n = te.p;
        te.p = 2;
        var i = Ce;
        Ce |= 4;
        try {
          Zn = pu = !1, Gf(t, e, l), l = cr;
          var s = Lo(e.containerInfo), c = l.focusedElem, r = l.selectionRange;
          if (s !== c && c && c.ownerDocument && qo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (r !== null && js(c)) {
              var g = r.start, y = r.end;
              if (y === void 0 && (y = g), "selectionStart" in c)
                c.selectionStart = g, c.selectionEnd = Math.min(
                  y,
                  c.value.length
                );
              else {
                var T = c.ownerDocument || document, h = T && T.defaultView || window;
                if (h.getSelection) {
                  var v = h.getSelection(), Q = c.textContent.length, X = Math.min(r.start, Q), fe = r.end === void 0 ? X : Math.min(r.end, Q);
                  !v.extend && X > fe && (s = fe, fe = X, X = s);
                  var m = Bo(
                    c,
                    X
                  ), d = Bo(
                    c,
                    fe
                  );
                  if (m && d && (v.rangeCount !== 1 || v.anchorNode !== m.node || v.anchorOffset !== m.offset || v.focusNode !== d.node || v.focusOffset !== d.offset)) {
                    var b = T.createRange();
                    b.setStart(m.node, m.offset), v.removeAllRanges(), X > fe ? (v.addRange(b), v.extend(d.node, d.offset)) : (b.setEnd(d.node, d.offset), v.addRange(b));
                  }
                }
              }
            }
            for (T = [], v = c; v = v.parentNode; )
              v.nodeType === 1 && T.push({
                element: v,
                left: v.scrollLeft,
                top: v.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < T.length; c++) {
              var S = T[c];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          dn = !!sr, cr = sr = null;
        } finally {
          Ce = i, te.p = n, L.T = a;
        }
      }
      e.current = t, Le = 2;
    }
  }
  function Jc() {
    if (Le === 2) {
      Le = 0;
      var e = Kt, t = va, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = L.T, L.T = null;
        var a = te.p;
        te.p = 2;
        var n = Ce;
        Ce |= 4;
        try {
          Bf(e, t.alternate, t);
        } finally {
          Ce = n, te.p = a, L.T = l;
        }
      }
      Le = 3;
    }
  }
  function $c() {
    if (Le === 4 || Le === 3) {
      Le = 0;
      var e = Ia;
      Ia = null, J0();
      var t = Kt, l = va, a = nl, n = Pf, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Le = 5 : (Le = 0, va = Kt = null, dh(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Ql = null), ns(a), l = l.stateNode, Nt && typeof Nt.onCommitFiberRoot == "function")
        try {
          Nt.onCommitFiberRoot(
            xn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = L.T, i = te.p, te.p = 2, L.T = null;
        try {
          for (var s = t.onRecoverableError, c = 0; c < n.length; c++) {
            var r = n[c];
            s(r.value, {
              componentStack: r.stack
            });
          }
        } finally {
          L.T = l, te.p = i;
        }
      }
      if (n = Wa, s = Pa, Pa = null, n !== null && (Wa = null, s === null && (s = []), e !== null))
        for (r = 0; r < n.length; r++)
          l = (0, n[r])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (nl & 3) !== 0 && Ou(), il(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Cu ? In++ : (In = 0, Cu = t) : (In = 0, Cu = null), Wn(0);
    }
  }
  function dh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, wn(t)));
  }
  function Ou() {
    return Ia !== null && (Ia.skipTransition(), Ia = null), Zc(), Jc(), $c(), Fc();
  }
  function Fc() {
    if (Le !== 5) return !1;
    var e = Kt, t = Vc;
    Vc = 0;
    var l = ns(nl), a = L.T, n = te.p;
    try {
      te.p = 32 > l ? 32 : l, L.T = null, l = Gc, Gc = null;
      var i = Kt, s = nl;
      if (Le = 0, va = Kt = null, nl = 0, (Ce & 6) !== 0) throw Error(o(331));
      var c = Ce;
      if (Ce |= 4, Ff(i.current), Zf(
        i,
        i.current,
        s,
        l
      ), Ce = c, Wn(0, !1), Nt && typeof Nt.onPostCommitFiberRoot == "function")
        try {
          Nt.onPostCommitFiberRoot(xn, i);
        } catch {
        }
      return !0;
    } finally {
      te.p = n, L.T = a, dh(e, t);
    }
  }
  function fh(e, t, l) {
    t = Rt(l, t), t = hc(e.stateNode, t, 2), e = Dl(e, t, 2), e !== null && (bn(e, 2), il(e));
  }
  function Oe(e, t, l) {
    if (e.tag === 3)
      fh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          fh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ql === null || !Ql.has(a))) {
            e = Rt(l, e), l = cf(2), a = Dl(t, l, 2), a !== null && (rf(
              l,
              a,
              t,
              e
            ), bn(a, 2), il(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ic(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Eg();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (Qc = !0, n.add(l), e = Rg.bind(null, e, t, l), t.then(e, e));
  }
  function Rg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, we === e && (be & l) === l && ((Ve === 4 || Ve === 3 && (be & 62914560) === be && 300 > yt() - ju) && (Ce & 2) === 0 ? tn(e, 0) : Nu |= l, Fa === be && (Fa = 0)), il(e);
  }
  function hh(e, t) {
    t === 0 && (t = Fr()), e = aa(e, t), e !== null && (bn(e, t), il(e));
  }
  function Hg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), hh(e, l);
  }
  function Ug(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), hh(e, l);
  }
  function kg(e, t) {
    return es(e, t);
  }
  var an = null, nn = null, Wc = !1, Mu = !1, Pc = !1, Vl = 0;
  function il(e) {
    e !== nn && e.next === null && (nn === null ? an = nn = e : nn = nn.next = e), Mu = !0, Wc || (Wc = !0, qg());
  }
  function Wn(e, t) {
    if (!Pc && Mu) {
      Pc = !0;
      do
        for (var l = !1, a = an; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, c = a.pingedLanes;
              i = (1 << 31 - jt(42 | e) + 1) - 1, i &= n & ~(s & ~c), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, ph(a, i));
          } else
            i = be, i = Ni(
              a,
              a === we ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || pn(a, i) || (l = !0, ph(a, i));
          a = a.next;
        }
      while (l);
      Pc = !1;
    }
  }
  function Bg() {
    mh();
  }
  function mh() {
    Mu = Wc = !1;
    var e = 0;
    Vl !== 0 && Fg() && (e = Vl);
    for (var t = yt(), l = null, a = an; a !== null; ) {
      var n = a.next, i = gh(a, t);
      i === 0 ? (a.next = null, l === null ? an = n : l.next = n, n === null && (nn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Mu = !0)), a = n;
    }
    Le !== 0 && Le !== 5 || Wn(e), Vl !== 0 && (Vl = 0);
  }
  function gh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - jt(i), c = 1 << s, r = n[s];
      r === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[s] = lm(c, t)) : r <= t && (e.expiredLanes |= c), i &= ~c;
    }
    if (t = we, l = be, l = Ni(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ae === 2 || Ae === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ts(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || pn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && ts(a), ns(l)) {
        case 2:
        case 8:
          l = Zr;
          break;
        case 32:
          l = pi;
          break;
        case 268435456:
          l = Jr;
          break;
        default:
          l = pi;
      }
      return a = xh.bind(null, e), l = es(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && ts(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function xh(e, t) {
    if (Le !== 0 && Le !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Ou() && e.callbackNode !== l)
      return null;
    var a = be;
    return a = Ni(
      e,
      e === we ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (th(e, a, t), gh(e, yt()), e.callbackNode != null && e.callbackNode === l ? xh.bind(null, e) : null);
  }
  function ph(e, t) {
    if (Ou()) return null;
    th(e, t, !0);
  }
  function qg() {
    Wg(function() {
      (Ce & 6) !== 0 ? es(
        Xr,
        Bg
      ) : mh();
    });
  }
  function er() {
    if (Vl === 0) {
      var e = ra;
      e === 0 && (e = bi, bi <<= 1, (bi & 261888) === 0 && (bi = 256)), Vl = e;
    }
    return Vl;
  }
  function bh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ei(e);
  }
  function Lg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = bh(
        (n[ht] || null).action
      ), s = a.submitter;
      s && (t = (t = s[ht] || null) ? bh(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var c = new Mi(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Vl !== 0) {
                  var r = new FormData(n, s);
                  cc(
                    l,
                    {
                      pending: !0,
                      data: r,
                      method: n.method,
                      action: i
                    },
                    null,
                    r
                  );
                }
              } else
                typeof i == "function" && (c.preventDefault(), r = new FormData(n, s), cc(
                  l,
                  {
                    pending: !0,
                    data: r,
                    method: n.method,
                    action: i
                  },
                  i,
                  r
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var tr = 0; tr < Es.length; tr++) {
    var lr = Es[tr], Qg = lr.toLowerCase(), Yg = lr[0].toUpperCase() + lr.slice(1);
    Qt(
      Qg,
      "on" + Yg
    );
  }
  Qt(Vo, "onAnimationEnd"), Qt(Go, "onAnimationIteration"), Qt(Ko, "onAnimationStart"), Qt("dblclick", "onDoubleClick"), Qt("focusin", "onFocus"), Qt("focusout", "onBlur"), Qt(Im, "onTransitionRun"), Qt(Wm, "onTransitionStart"), Qt(Pm, "onTransitionCancel"), Qt(Xo, "onTransitionEnd"), Ea("onMouseEnter", ["mouseout", "mouseover"]), Ea("onMouseLeave", ["mouseout", "mouseover"]), Ea("onPointerEnter", ["pointerout", "pointerover"]), Ea("onPointerLeave", ["pointerout", "pointerover"]), ea(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ea(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ea("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ea(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ea(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Pn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Vg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pn)
  );
  function vh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var c = a[s], r = c.instance, g = c.currentTarget;
            if (c = c.listener, r !== i && n.isPropagationStopped())
              break e;
            i = c, n.currentTarget = g;
            try {
              i(n);
            } catch (y) {
              Di(y);
            }
            n.currentTarget = null, i = r;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (c = a[s], r = c.instance, g = c.currentTarget, c = c.listener, r !== i && n.isPropagationStopped())
              break e;
            i = c, n.currentTarget = g;
            try {
              i(n);
            } catch (y) {
              Di(y);
            }
            n.currentTarget = null, i = r;
          }
      }
    }
  }
  function pe(e, t) {
    var l = t[lo];
    l === void 0 && (l = t[lo] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (yh(t, e, 2, !1), l.add(a));
  }
  function ar(e, t, l) {
    var a = 0;
    t && (a |= 4), yh(
      l,
      e,
      a,
      t
    );
  }
  var zu = "_reactListening" + Math.random().toString(36).slice(2);
  function nr(e) {
    if (!e[zu]) {
      e[zu] = !0, io.forEach(function(l) {
        l !== "selectionchange" && (Vg.has(l) || ar(l, !1, e), ar(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[zu] || (t[zu] = !0, ar("selectionchange", !1, t));
    }
  }
  function yh(e, t, l, a) {
    switch (r0(t)) {
      case 2:
        var n = Hx;
        break;
      case 8:
        n = Ux;
        break;
      default:
        n = Tr;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !fs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function ir(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var r = s.tag;
              if ((r === 3 || r === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; c !== null; ) {
            if (s = Pl(c), s === null) return;
            if (r = s.tag, r === 5 || r === 6 || r === 26 || r === 27) {
              a = i = s;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    vo(function() {
      var g = i, y = os(l), T = [];
      e: {
        var h = Zo.get(e);
        if (h !== void 0) {
          var v = Mi, Q = e;
          switch (e) {
            case "keypress":
              if (Ai(l) === 0) break e;
            case "keydown":
            case "keyup":
              v = _m;
              break;
            case "focusin":
              Q = "focus", v = xs;
              break;
            case "focusout":
              Q = "blur", v = xs;
              break;
            case "beforeblur":
            case "afterblur":
              v = xs;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              v = jo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              v = gm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              v = wm;
              break;
            case Vo:
            case Go:
            case Ko:
              v = bm;
              break;
            case Xo:
              v = Rm;
              break;
            case "scroll":
            case "scrollend":
              v = hm;
              break;
            case "wheel":
              v = Um;
              break;
            case "copy":
            case "cut":
            case "paste":
              v = ym;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              v = To;
              break;
            case "submit":
              v = Mm;
              break;
            case "toggle":
            case "beforetoggle":
              v = Bm;
          }
          var X = (t & 4) !== 0, fe = !X && (e === "scroll" || e === "scrollend"), m = X ? h !== null ? h + "Capture" : null : h;
          X = [];
          for (var d = g, b; d !== null; ) {
            var S = d;
            if (b = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || b === null || m === null || (S = Nn(d, m), S != null && X.push(
              ei(d, S, b)
            )), fe) break;
            d = d.return;
          }
          0 < X.length && (h = new v(
            h,
            Q,
            null,
            l,
            y
          ), T.push({ event: h, listeners: X }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (v = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", v && l !== rs && (Q = l.relatedTarget || l.fromElement) && (Pl(Q) || Q[Sa]))
            break e;
          (h || v) && (Q = y.window === y ? y : (v = y.ownerDocument) ? v.defaultView || v.parentWindow : window, h ? (v = l.relatedTarget || l.toElement, h = g, v = v ? Pl(v) : null, v !== null && (fe = V(v), X = v.tag, v !== fe || X !== 5 && X !== 27 && X !== 6) && (v = null)) : (h = null, v = g), h !== v && (X = jo, S = "onMouseLeave", m = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (X = To, S = "onPointerLeave", m = "onPointerEnter", d = "pointer"), fe = h == null ? Q : yn(h), b = v == null ? Q : yn(v), Q = new X(
            S,
            d + "leave",
            h,
            l,
            y
          ), Q.target = fe, Q.relatedTarget = b, S = null, Pl(y) === g && (X = new X(
            m,
            d + "enter",
            v,
            l,
            y
          ), X.target = b, X.relatedTarget = fe, S = X), fe = S, X = h && v ? j(
            h,
            v,
            Gg
          ) : null, h !== null && Nh(
            T,
            Q,
            h,
            X,
            !1
          ), v !== null && fe !== null && Nh(
            T,
            fe,
            v,
            X,
            !0
          )));
        }
        e: {
          if (h = g ? yn(g) : window, v = h.nodeName && h.nodeName.toLowerCase(), v === "select" || v === "input" && h.type === "file")
            var G = wo;
          else if (Mo(h))
            if (Do)
              G = Jm;
            else {
              G = Xm;
              var ve = Km;
            }
          else
            v = h.nodeName, !v || v.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? g && cs(g.elementType) && (G = wo) : G = Zm;
          if (G && (G = G(e, g))) {
            zo(
              T,
              G,
              l,
              y
            );
            break e;
          }
          ve && ve(e, h, g);
        }
        switch (ve = g ? yn(g) : window, e) {
          case "focusin":
            (Mo(ve) || ve.contentEditable === "true") && (wa = ve, Ss = g, On = null);
            break;
          case "focusout":
            On = Ss = wa = null;
            break;
          case "mousedown":
            Ts = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ts = !1, Qo(T, l, y);
            break;
          case "selectionchange":
            if (Fm) break;
          case "keydown":
          case "keyup":
            Qo(T, l, y);
        }
        var ee;
        if (bs)
          e: {
            switch (e) {
              case "compositionstart":
                var ne = "onCompositionStart";
                break e;
              case "compositionend":
                ne = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ne = "onCompositionUpdate";
                break e;
            }
            ne = void 0;
          }
        else
          za ? Ao(e, l) && (ne = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ne = "onCompositionStart");
        ne && (Co && l.locale !== "ko" && (za || ne !== "onCompositionStart" ? ne === "onCompositionEnd" && za && (ee = yo()) : (Tl = y, hs = "value" in Tl ? Tl.value : Tl.textContent, za = !0)), ve = wu(g, ne), 0 < ve.length && (ne = new So(
          ne,
          e,
          null,
          l,
          y
        ), T.push({ event: ne, listeners: ve }), ee ? ne.data = ee : (ee = Oo(l), ee !== null && (ne.data = ee)))), (ee = Lm ? Qm(e, l) : Ym(e, l)) && (ne = wu(g, "onBeforeInput"), 0 < ne.length && (ve = new So(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          y
        ), T.push({
          event: ve,
          listeners: ne
        }), ve.data = ee)), Lg(
          T,
          e,
          g,
          l,
          y
        );
      }
      vh(T, t);
    });
  }
  function ei(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function wu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Nn(e, l), n != null && a.unshift(
        ei(e, n, i)
      ), n = Nn(e, t), n != null && a.push(
        ei(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Gg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Nh(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var c = l, r = c.alternate, g = c.stateNode;
      if (c = c.tag, r !== null && r === a) break;
      c !== 5 && c !== 26 && c !== 27 || g === null || (r = g, n ? (g = Nn(l, i), g != null && s.unshift(
        ei(l, g, r)
      )) : n || (g = Nn(l, i), g != null && s.push(
        ei(l, g, r)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Kg = /\r\n?/g, Xg = /\u0000|\uFFFD/g;
  function jh(e) {
    return (typeof e == "string" ? e : "" + e).replace(Kg, `
`).replace(Xg, "");
  }
  function Sh(e, t) {
    return t = jh(t), jh(e) === t;
  }
  function Me(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Aa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Aa(e, "" + a);
        else return;
        break;
      case "className":
        Ci(e, "class", a);
        break;
      case "tabIndex":
        Ci(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ci(e, l, a);
        break;
      case "style":
        po(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Ci(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Ei(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Me(e, t, "name", n.name, n, null), Me(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Me(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Me(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Me(e, t, "encType", n.encType, n, null), Me(e, t, "method", n.method, n, null), Me(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Ei(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = $t);
        return;
      case "onScroll":
        a != null && pe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && pe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = Ei(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        pe("beforetoggle", e), pe("toggle", e), Ti(e, "popover", a);
        break;
      case "xlinkActuate":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        sl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        sl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        sl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        sl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ti(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = dm.get(l) || l, Ti(e, l, a);
        else return;
    }
    je = !0;
  }
  function ur(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        po(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Aa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Aa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && pe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && pe("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = $t);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!uo.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[ht] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            je = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Ti(e, l, a);
          }
        return;
    }
    je = !0;
  }
  function ut(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        pe("error", e), pe("load", e);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Me(e, t, i, s, l, null);
              }
          }
        n && Me(e, t, "srcSet", l.srcSet, l, null), a && Me(e, t, "src", l.src, l, null);
        return;
      case "input":
        pe("invalid", e);
        var c = i = s = n = null, r = null, g = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var y = l[a];
            if (y != null)
              switch (a) {
                case "name":
                  n = y;
                  break;
                case "type":
                  s = y;
                  break;
                case "checked":
                  r = y;
                  break;
                case "defaultChecked":
                  g = y;
                  break;
                case "value":
                  i = y;
                  break;
                case "defaultValue":
                  c = y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (y != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Me(e, t, a, y, l, null);
              }
          }
        ho(
          e,
          i,
          c,
          r,
          g,
          s,
          n,
          !1
        );
        return;
      case "select":
        pe("invalid", e), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                i = c;
                break;
              case "defaultValue":
                s = c;
                break;
              case "multiple":
                a = c;
              default:
                Me(e, t, n, c, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? _a(e, !!a, t, !1) : l != null && _a(e, !!a, l, !0);
        return;
      case "textarea":
        pe("invalid", e), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (c = l[s], c != null))
            switch (s) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                i = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(o(91));
                break;
              default:
                Me(e, t, s, c, l, null);
            }
        go(e, a, n, i);
        return;
      case "option":
        for (r in l)
          if (l.hasOwnProperty(r) && (a = l[r], a != null))
            switch (r) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Me(e, t, r, a, l, null);
            }
        return;
      case "dialog":
        pe("beforetoggle", e), pe("toggle", e), pe("cancel", e), pe("close", e);
        break;
      case "iframe":
      case "object":
        pe("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Pn.length; a++)
          pe(Pn[a], e);
        break;
      case "image":
        pe("error", e), pe("load", e);
        break;
      case "details":
        pe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        pe("error", e), pe("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (g in l)
          if (l.hasOwnProperty(g) && (a = l[g], a != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Me(e, t, g, a, l, null);
            }
        return;
      default:
        if (cs(t)) {
          for (y in l)
            l.hasOwnProperty(y) && (a = l[y], a !== void 0 && ur(
              e,
              t,
              y,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Me(e, t, c, a, l, null));
  }
  var Zg = {};
  function Jg(e, t, l, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, i = null, s = null, c = null, r = null, g = null, y = null;
        for (v in l) {
          var T = l[v];
          if (l.hasOwnProperty(v) && T != null)
            switch (v) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                r = T;
              default:
                a.hasOwnProperty(v) || Me(e, t, v, null, a, T);
            }
        }
        for (var h in a) {
          var v = a[h];
          if (T = l[h], a.hasOwnProperty(h) && (v != null || T != null))
            switch (h) {
              case "type":
                v !== T && (je = !0), i = v;
                break;
              case "name":
                v !== T && (je = !0), n = v;
                break;
              case "checked":
                v !== T && (je = !0), g = v;
                break;
              case "defaultChecked":
                v !== T && (je = !0), y = v;
                break;
              case "value":
                v !== T && (je = !0), s = v;
                break;
              case "defaultValue":
                v !== T && (je = !0), c = v;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(o(137, t));
                break;
              default:
                v !== T && Me(
                  e,
                  t,
                  h,
                  v,
                  a,
                  T
                );
            }
        }
        us(
          e,
          s,
          c,
          r,
          g,
          y,
          i,
          n
        );
        return;
      case "select":
        v = s = c = h = null;
        for (i in l)
          if (r = l[i], l.hasOwnProperty(i) && r != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                v = r;
              default:
                a.hasOwnProperty(i) || Me(
                  e,
                  t,
                  i,
                  null,
                  a,
                  r
                );
            }
        for (n in a)
          if (i = a[n], r = l[n], a.hasOwnProperty(n) && (i != null || r != null))
            switch (n) {
              case "value":
                i !== r && (je = !0), h = i;
                break;
              case "defaultValue":
                i !== r && (je = !0), c = i;
                break;
              case "multiple":
                i !== r && (je = !0), s = i;
              default:
                i !== r && Me(
                  e,
                  t,
                  n,
                  i,
                  a,
                  r
                );
            }
        t = c, l = s, a = v, h != null ? _a(e, !!l, h, !1) : !!a != !!l && (t != null ? _a(e, !!l, t, !0) : _a(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        v = h = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Me(e, t, c, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (je = !0), h = n;
                break;
              case "defaultValue":
                n !== i && (je = !0), v = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Me(e, t, s, n, a, i);
            }
        mo(e, h, v);
        return;
      case "option":
        for (var Q in l)
          if (h = l[Q], l.hasOwnProperty(Q) && h != null && !a.hasOwnProperty(Q))
            switch (Q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Me(
                  e,
                  t,
                  Q,
                  null,
                  a,
                  h
                );
            }
        for (r in a)
          if (h = a[r], v = l[r], a.hasOwnProperty(r) && h !== v && (h != null || v != null))
            switch (r) {
              case "selected":
                h !== v && (je = !0), e.selected = h && typeof h != "function" && typeof h != "symbol";
                break;
              default:
                Me(
                  e,
                  t,
                  r,
                  h,
                  a,
                  v
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var X in l)
          h = l[X], l.hasOwnProperty(X) && h != null && !a.hasOwnProperty(X) && Me(e, t, X, null, a, h);
        for (g in a)
          if (h = a[g], v = l[g], a.hasOwnProperty(g) && h !== v && (h != null || v != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null)
                  throw Error(o(137, t));
                break;
              default:
                Me(
                  e,
                  t,
                  g,
                  h,
                  a,
                  v
                );
            }
        return;
      default:
        if (cs(t)) {
          for (var fe in l)
            h = l[fe], l.hasOwnProperty(fe) && h !== void 0 && !a.hasOwnProperty(fe) && ur(
              e,
              t,
              fe,
              void 0,
              a,
              h
            );
          for (y in a)
            h = a[y], v = l[y], !a.hasOwnProperty(y) || h === v || h === void 0 && v === void 0 || ur(
              e,
              t,
              y,
              h,
              a,
              v
            );
          return;
        }
    }
    for (var m in l)
      h = l[m], l.hasOwnProperty(m) && h != null && !a.hasOwnProperty(m) && Me(e, t, m, null, a, h);
    for (T in a)
      h = a[T], v = l[T], !a.hasOwnProperty(T) || h === v || h == null && v == null || Me(e, t, T, h, a, v);
  }
  function Th(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function $g() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, c = n.duration;
        if (i && c && Th(s)) {
          for (s = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var r = l[a], g = r.startTime;
            if (g > c) break;
            var y = r.transferSize, T = r.initiatorType;
            y && Th(T) && (r = r.responseEnd, s += y * (r < c ? 1 : (c - g) / (r - g)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var sr = null, cr = null;
  function ti(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Ch(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Eh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function _h(e, t, l, a) {
    return l = ti(
      l
    ).createElement(e), l[tt] = a, l[ht] = t, ut(l, e, t), Fe(l), l;
  }
  function rr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var or = null;
  function Fg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === or ? !1 : (or = e, !0) : (or = null, !1);
  }
  var dr = typeof setTimeout == "function" ? setTimeout : void 0, Ig = typeof clearTimeout == "function" ? clearTimeout : void 0, Ah = typeof Promise == "function" ? Promise : void 0, Oh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : dr, Wg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ah < "u" ? function(e) {
    return Ah.resolve(null).then(e).catch(Pg);
  } : dr;
  function Pg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Gl(e) {
    return e === "head";
  }
  function Mh(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), fn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          vr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, vr(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, c = i.nodeName;
            i[vn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && vr(e.ownerDocument.body);
      l = n;
    } while (l);
    fn(t);
  }
  function zh(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function wh(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Dh(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function ex(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function fr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return ex(t, l, e);
  }
  function tx(e) {
    return e.documentElement.clientHeight;
  }
  function lx(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function ax(e, t, l, a, n, i, s, c, r) {
    var g = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var y = g.startViewTransition({
        update: function() {
          var h = g.defaultView, v = h.navigation && h.navigation.transition, Q = g.fonts.status;
          a();
          var X = [];
          if (Q === "loaded" && (tx(g), g.fonts.status === "loading" && X.push(g.fonts.ready)), Q = X.length, e !== null)
            for (var fe = e.suspenseyImages, m = 0, d = 0; d < fe.length; d++) {
              var b = fe[d];
              if (!b.complete) {
                var S = b.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < h.innerHeight && S.left < h.innerWidth) {
                  if (m += e0(b), m > Hu) {
                    X.length = Q;
                    break;
                  }
                  b = new Promise(
                    lx.bind(b)
                  ), X.push(b);
                }
              }
            }
          if (0 < X.length)
            return h = Promise.race([
              Promise.all(X),
              new Promise(function(G) {
                return setTimeout(G, 500);
              })
            ]).then(n, n), (v ? Promise.allSettled([v.finished, h]) : h).then(i, i);
          if (n(), v)
            return v.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      g.__reactViewTransition = y;
      var T = [];
      return y.ready.then(
        function() {
          for (var h = g.documentElement.getAnimations({
            subtree: !0
          }), v = 0; v < h.length; v++) {
            var Q = h[v], X = Q.effect, fe = X.pseudoElement;
            if (fe != null && fe.startsWith("::view-transition")) {
              T.push(Q), Q = X.getKeyframes();
              for (var m = fe = void 0, d = !0, b = 0; b < Q.length; b++) {
                var S = Q[b], G = S.width;
                if (fe === void 0) fe = G;
                else if (fe !== G) {
                  d = !1;
                  break;
                }
                if (G = S.height, m === void 0) m = G;
                else if (m !== G) {
                  d = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              d && fe !== void 0 && m !== void 0 && (X.setKeyframes(Q), d = getComputedStyle(
                X.target,
                X.pseudoElement
              ), d.width !== fe || d.height !== m) && (d = Q[0], d.width = fe, d.height = m, d = Q[Q.length - 1], d.width = fe, d.height = m, X.setKeyframes(Q));
            }
          }
          s();
        },
        function(h) {
          g.__reactViewTransition === y && (g.__reactViewTransition = null);
          try {
            if (typeof h == "object" && h !== null)
              switch (h.name) {
                case "InvalidStateError":
                  (h.message === "View transition was skipped because document visibility state is hidden." || h.message === "Skipping view transition because document visibility state has become hidden." || h.message === "Skipping view transition because viewport size changed." || h.message === "Transition was aborted because of invalid state") && (h = null);
              }
            h !== null && r(h);
          } finally {
            a(), n(), s();
          }
        }
      ), y.finished.finally(function() {
        for (var h = 0; h < T.length; h++)
          T[h].cancel();
        g.__reactViewTransition === y && (g.__reactViewTransition = null), c();
      }), y;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function ya(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ya.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : D({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ya.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, ya.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Rh(e) {
    return {
      name: e,
      group: new ya("group", e),
      imagePair: new ya("image-pair", e),
      old: new ya("old", e),
      new: new ya("new", e)
    };
  }
  function Mt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Mt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Uh(i, e, t, l) === -1) {
        var s = this, c = t;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(r) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = un(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: n
        }), x(
          this._fragmentFiber.child,
          !1,
          nx,
          e,
          c,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function nx(e, t, l, a) {
    return w(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Mt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = Uh(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = un(n.optionsOrUseCapture), x(
        this._fragmentFiber.child,
        !1,
        ix,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function ix(e, t, l, a) {
    return w(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function un(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Hh(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Uh(e, t, l, a) {
    if (e.length === 0) return -1;
    a = Hh(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && Hh(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Mt.prototype.dispatchEvent = function(e) {
    var t = k(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = w(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            un(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            un(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Mt.prototype.focus = function(e) {
    x(
      this._fragmentFiber.child,
      !0,
      kh,
      e,
      void 0,
      void 0
    );
  };
  function kh(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), px(e, t));
  }
  Mt.prototype.focusLast = function(e) {
    var t = [];
    x(
      this._fragmentFiber.child,
      !0,
      hr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !kh(t[l], e); l--) ;
  };
  function hr(e, t) {
    return t.push(e), !1;
  }
  Mt.prototype.blur = function() {
    var e = k(
      this._fragmentFiber
    );
    e !== null && (e = w(e), e = ti(e).activeElement, e !== null && x(
      this._fragmentFiber.child,
      !1,
      ux,
      e,
      void 0,
      void 0
    ));
  };
  function ux(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Mt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), x(
      this._fragmentFiber.child,
      !1,
      sx,
      e,
      void 0,
      void 0
    );
  };
  function sx(e, t) {
    return e.tag === 6 || (e = w(e), t.observe(e)), !1;
  }
  Mt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), x(
        this._fragmentFiber.child,
        !1,
        cx,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Xt.length; l++) {
        var a = Xt[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Xt[t++] = a;
      }
      Xt.length = t;
    }
  };
  function cx(e, t) {
    return e.tag === 6 || (e = w(e), t.unobserve(e)), !1;
  }
  var Xt = [], mr = !1;
  function rx(e, t, l) {
    Xt.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), mr || (mr = !0, bx(function() {
      mr = !1;
      var a = Xt;
      Xt = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Mt.prototype.getClientRects = function() {
    var e = [];
    return x(
      this._fragmentFiber.child,
      !1,
      ox,
      e,
      void 0,
      void 0
    ), e;
  };
  function ox(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = w(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Mt.prototype.getRootNode = function(e) {
    var t = k(
      this._fragmentFiber
    );
    return t === null ? this : w(t).getRootNode(e);
  }, Mt.prototype.compareDocumentPosition = function(e) {
    var t = k(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    x(
      this._fragmentFiber.child,
      !1,
      hr,
      l,
      void 0,
      void 0
    );
    var a = w(t);
    if (l.length === 0) {
      if (l = a, K(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = he(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = w(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = w(l[0]), n = w(l[l.length - 1]);
    var i = K(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), c = n.compareDocumentPosition(e), r = s & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || r || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || dx(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function dx(e, t, l, a, n) {
    var i = Pl(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      e: {
        for (i = t, t = k(t); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== t && i.alternate !== t)) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = j(
      l,
      i,
      ye
    ), t === null ? t = !1 : (x(
      t,
      !0,
      re,
      i,
      l
    ), i = A, A = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = j(
      a,
      i,
      ye
    ), t === null ? t = !1 : (x(
      t,
      !0,
      ge,
      i,
      a
    ), i = A, C = A = null, t = i !== null)), t) : !1;
  }
  function Bh(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Mt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    x(
      this._fragmentFiber.child,
      !1,
      hr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = he(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || k(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = w(a), Bh(e, l);
        return;
      }
      if (a = w(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = w(n), Bh(n, l)) : w(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function fx(e, t) {
    return e = w(e), qh(e, t), !1;
  }
  function qh(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Lh(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          un(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, c = 0; c < Xt.length; c++) {
        var r = Xt[c];
        (r.fragmentInstance !== t || r.observer !== i || r.instance !== e) && (Xt[s++] = r);
      }
      Xt.length = s, i.observe(e);
    }), qh(e, t));
  }
  function hx(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          un(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? rx(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function gr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          gr(l), Si(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function mx(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[vn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = qt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function gx(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Qh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function xr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function pr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function xx(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function qt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var br = null;
  function Yh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return qt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Vh(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function px(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function bx(e) {
    Oh(function() {
      Oh(function(t) {
        return e(t);
      });
    });
  }
  function Gh(e, t, l) {
    switch (t = ti(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function Kh(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Me(e, t, a, null, Zg, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === $t && (e.onclick = null), Si(e);
  }
  function vr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Si(e);
  }
  var Lt = /* @__PURE__ */ new Map(), Xh = /* @__PURE__ */ new Set();
  function li(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var yl = te.d;
  te.d = {
    f: vx,
    r: yx,
    D: Nx,
    C: jx,
    L: Sx,
    m: Tx,
    X: Ex,
    S: Cx,
    M: _x
  };
  function vx() {
    var e = yl.f(), t = Eu();
    return e || t;
  }
  function yx(e) {
    var t = Ta(e);
    t !== null && t.tag === 5 && t.type === "form" ? Zd(t) : yl.r(e);
  }
  var sn = typeof document > "u" ? null : document;
  function Zh(e, t, l) {
    var a = sn;
    if (a && typeof t == "string" && t) {
      var n = wt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Xh.has(n) || (Xh.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ut(t, "link", e), Fe(t), a.head.appendChild(t)));
    }
  }
  function Nx(e) {
    yl.D(e), Zh("dns-prefetch", e, null);
  }
  function jx(e, t) {
    yl.C(e, t), Zh("preconnect", e, t);
  }
  function Sx(e, t, l) {
    yl.L(e, t, l);
    var a = sn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + wt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + wt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + wt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + wt(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = cn(e);
          break;
        case "script":
          i = rn(e);
      }
      if (!(Lt.has(i) || (e = D(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Lt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(ai(i)) || t === "script" && a.querySelector(ni(i))))) {
        var s = a.createElement("link");
        ut(s, "link", e), t === "style" && (s[ji] = !0, s.onload = s.onerror = function() {
          no(s);
        }), Fe(s), a.head.appendChild(s);
      }
    }
  }
  function Tx(e, t) {
    yl.m(e, t);
    var l = sn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + wt(a) + '"][href="' + wt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = rn(e);
      }
      if (!Lt.has(i) && (e = D({ rel: "modulepreload", href: e }, t), Lt.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ni(i)))
              return;
        }
        a = l.createElement("link"), ut(a, "link", e), Fe(a), l.head.appendChild(a);
      }
    }
  }
  function Cx(e, t, l) {
    yl.S(e, t, l);
    var a = sn;
    if (a && e) {
      var n = Ca(a).hoistableStyles, i = cn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var c = { loading: 0, preload: null };
        if (s = a.querySelector(
          ai(i)
        ))
          c.loading = 5;
        else {
          e = D(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Lt.get(i)) && yr(e, l);
          var r = s = a.createElement("link");
          Fe(r), ut(r, "link", e), r._p = new Promise(function(g, y) {
            r.onload = g, r.onerror = y;
          }), r.addEventListener("load", function() {
            c.loading |= 1;
          }), r.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Du(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: c
        }, n.set(i, s);
      }
    }
  }
  function Ex(e, t) {
    yl.X(e, t);
    var l = sn;
    if (l && e) {
      var a = Ca(l).hoistableScripts, n = rn(e), i = a.get(n);
      i || (i = l.querySelector(ni(n)), i || (e = D({ src: e, async: !0 }, t), (t = Lt.get(n)) && Nr(e, t), i = l.createElement("script"), Fe(i), ut(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function _x(e, t) {
    yl.M(e, t);
    var l = sn;
    if (l && e) {
      var a = Ca(l).hoistableScripts, n = rn(e), i = a.get(n);
      i || (i = l.querySelector(ni(n)), i || (e = D({ src: e, async: !0, type: "module" }, t), (t = Lt.get(n)) && Nr(e, t), i = l.createElement("script"), Fe(i), ut(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function Jh(e, t, l, a) {
    var n = (n = Nl.current) ? li(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = cn(l.href), t = Ca(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = cn(l.href);
          var i = Ca(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            ai(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = Lt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Lt.set(e, i)), Ax(
            n,
            e,
            i,
            s.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = rn(l), t = Ca(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function cn(e) {
    return 'href="' + wt(e) + '"';
  }
  function ai(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function $h(e) {
    return D({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ax(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ji] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ji] = !0, t.onload = t.onerror = no.bind(null, t), ut(t, "link", l), Fe(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function rn(e) {
    return '[src="' + wt(e) + '"]';
  }
  function ni(e) {
    return "script[async]" + e;
  }
  function Fh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + wt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, Fe(a), a;
          var n = D({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Fe(a), ut(a, "style", n), Du(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = cn(l.href);
          var i = e.querySelector(
            ai(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, Fe(i), i;
          a = $h(l), (n = Lt.get(n)) && yr(a, n), i = (e.ownerDocument || e).createElement("link"), Fe(i);
          var s = i;
          return s._p = new Promise(function(c, r) {
            s.onload = c, s.onerror = r;
          }), ut(i, "link", a), t.state.loading |= 4, Du(i, l.precedence, e), t.instance = i;
        case "script":
          return i = rn(l.src), (n = e.querySelector(
            ni(i)
          )) ? (t.instance = n, Fe(n), n) : (a = l, (n = Lt.get(i)) && (a = D({}, l), Nr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), Fe(n), ut(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Du(a, l.precedence, e));
    return t.instance;
  }
  function Du(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var c = a[s];
      if (c.dataset.precedence === t) i = c;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function yr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Nr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ru = null;
  function Ih(e, t, l) {
    if (Ru === null) {
      var a = /* @__PURE__ */ new Map(), n = Ru = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ru, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[vn] || i[tt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var c = a.get(s);
        c ? c.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function jr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Ox(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Wh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ph(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function e0(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function t0(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += e0(t), e.suspenseyImages.push(t)), e = wx.bind(e), t.decode().then(e, e));
  }
  function Mx(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = cn(a.href), i = t.querySelector(
          ai(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ii.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, Fe(i);
          return;
        }
        i = t.ownerDocument || t, a = $h(a), (n = Lt.get(n)) && yr(a, n), i = i.createElement("link"), Fe(i);
        var s = i;
        s._p = new Promise(function(c, r) {
          s.onload = c, s.onerror = r;
        }), ut(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = ii.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Hu = 0;
  function zx(e, t) {
    return e.stylesheets && e.count === 0 && ku(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ku(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Hu === 0 && (Hu = 62500 * $g());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ku(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Hu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function l0(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ku(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ii() {
    this.count--, l0(this);
  }
  function wx() {
    this.imgCount--, l0(this);
  }
  var Uu = null;
  function ku(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Uu = /* @__PURE__ */ new Map(), t.forEach(Dx, e), Uu = null, ii.call(e));
  }
  function Dx(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Uu.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Uu.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = ii.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var on = {
    $$typeof: _e,
    Provider: null,
    Consumer: null,
    _currentValue: zt,
    _currentValue2: zt,
    _threadCount: 0
  };
  function Rx(e, t, l, a, n, i, s, c, r) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ls(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ls(0), this.hiddenUpdates = ls(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = r, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function a0(e, t, l, a, n, i, s, c, r, g, y, T) {
    return e = new Rx(
      e,
      t,
      l,
      s,
      r,
      g,
      y,
      T,
      c
    ), t = 1, i === !0 && (t |= 24), i = mt(3, null, null, t), e.current = i, i.stateNode = e, t = ks(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, Qs(i), e;
  }
  function n0(e) {
    return e ? (e = Ha, e) : Ha;
  }
  function i0(e, t, l, a, n, i) {
    n = n0(n), a.context === null ? a.context = n : a.pendingContext = n, a = wl(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Dl(e, a, t), l !== null && (bt(l, e, t), Un(l, e, t));
  }
  function u0(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Sr(e, t) {
    u0(e, t), (e = e.alternate) && u0(e, t);
  }
  function s0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = aa(e, 67108864);
      t !== null && bt(t, e, 67108864), Sr(e, 67108864);
    }
  }
  function c0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ot();
      t = as(t);
      var l = aa(e, t);
      l !== null && bt(l, e, t), Sr(e, t);
    }
  }
  var dn = !0;
  function Hx(e, t, l, a) {
    var n = L.T;
    L.T = null;
    var i = te.p;
    try {
      te.p = 2, Tr(e, t, l, a);
    } finally {
      te.p = i, L.T = n;
    }
  }
  function Ux(e, t, l, a) {
    var n = L.T;
    L.T = null;
    var i = te.p;
    try {
      te.p = 8, Tr(e, t, l, a);
    } finally {
      te.p = i, L.T = n;
    }
  }
  function Tr(e, t, l, a) {
    if (dn) {
      var n = Cr(a);
      if (n === null)
        ir(
          e,
          t,
          a,
          Bu,
          l
        ), o0(e, a);
      else if (Bx(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (o0(e, a), t & 4 && -1 < kx.indexOf(e)) {
        for (; n !== null; ) {
          var i = Ta(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = Wl(i.pendingLanes);
                  if (s !== 0) {
                    var c = i;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; s; ) {
                      var r = 1 << 31 - jt(s);
                      c.entanglements[1] |= r, s &= ~r;
                    }
                    il(i), (Ce & 6) === 0 && (Su = yt() + 500, Wn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = aa(i, 2), c !== null && bt(c, i, 2), Eu(), Sr(i, 2);
            }
          if (i = Cr(a), i === null && ir(
            e,
            t,
            a,
            Bu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        ir(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Cr(e) {
    return e = os(e), Er(e);
  }
  var Bu = null;
  function Er(e) {
    if (Bu = null, e = Pl(e), e !== null) {
      var t = V(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = le(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = $(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Bu = e, null;
  }
  function r0(e) {
    switch (e) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch ($0()) {
          case Xr:
            return 2;
          case Zr:
            return 8;
          case pi:
          case F0:
            return 32;
          case Jr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _r = !1, Kl = null, Xl = null, Zl = null, ui = /* @__PURE__ */ new Map(), si = /* @__PURE__ */ new Map(), Jl = [], kx = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function o0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Kl = null;
        break;
      case "dragenter":
      case "dragleave":
        Xl = null;
        break;
      case "mouseover":
      case "mouseout":
        Zl = null;
        break;
      case "pointerover":
      case "pointerout":
        ui.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        si.delete(t.pointerId);
    }
  }
  function ci(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = Ta(t), t !== null && s0(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Bx(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Kl = ci(
          Kl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Xl = ci(
          Xl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Zl = ci(
          Zl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return ui.set(
          i,
          ci(
            ui.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, si.set(
          i,
          ci(
            si.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function d0(e) {
    var t = Pl(e.target);
    if (t !== null) {
      var l = V(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = le(l), t !== null) {
            e.blockedOn = t, to(e.priority, function() {
              c0(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = $(l), t !== null) {
            e.blockedOn = t, to(e.priority, function() {
              c0(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function qu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Cr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        rs = a, l.target.dispatchEvent(a), rs = null;
      } else
        return t = Ta(l), t !== null && s0(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function f0(e, t, l) {
    qu(e) && l.delete(t);
  }
  function qx() {
    _r = !1, Kl !== null && qu(Kl) && (Kl = null), Xl !== null && qu(Xl) && (Xl = null), Zl !== null && qu(Zl) && (Zl = null), ui.forEach(f0), si.forEach(f0);
  }
  function Lu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, _r || (_r = !0, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      qx
    )));
  }
  var Qu = null;
  function h0(e) {
    Qu !== e && (Qu = e, N.unstable_scheduleCallback(
      N.unstable_NormalPriority,
      function() {
        Qu === e && (Qu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Er(a || l) === null)
              continue;
            break;
          }
          var i = Ta(l);
          i !== null && (e.splice(t, 3), t -= 3, cc(
            i,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function fn(e) {
    function t(r) {
      return Lu(r, e);
    }
    Kl !== null && Lu(Kl, e), Xl !== null && Lu(Xl, e), Zl !== null && Lu(Zl, e), ui.forEach(t), si.forEach(t);
    for (var l = 0; l < Jl.length; l++) {
      var a = Jl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Jl.length && (l = Jl[0], l.blockedOn === null); )
      d0(l), l.blockedOn === null && Jl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[ht] || null;
        if (typeof i == "function")
          s || h0(l);
        else if (s) {
          var c = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[ht] || null)
              c = s.formAction;
            else if (Er(n) !== null) continue;
          } else c = s.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), h0(l);
        }
      }
  }
  function m0() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Ar(e) {
    this._internalRoot = e;
  }
  Yu.prototype.render = Ar.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = Ot();
    i0(l, a, e, t, null, null);
  }, Yu.prototype.unmount = Ar.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      i0(e.current, 2, null, e, null, null), Eu(), t[Sa] = null;
    }
  };
  function Yu(e) {
    this._internalRoot = e;
  }
  Yu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = eo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Jl.length && t !== 0 && t < Jl[l].priority; l++) ;
      Jl.splice(l, 0, e), l === 0 && d0(e);
    }
  };
  var g0 = E.version;
  if (g0 !== "19.3.1")
    throw Error(
      o(
        527,
        g0,
        "19.3.1"
      )
    );
  te.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = ue(t), e = e !== null ? R(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Lx = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Vu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Vu.isDisabled && Vu.supportsFiber)
      try {
        xn = Vu.inject(
          Lx
        ), Nt = Vu;
      } catch {
      }
  }
  return oi.createRoot = function(e, t) {
    if (!U(e)) throw Error(o(299));
    var l = !1, a = "", n = af, i = nf, s = uf;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = a0(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      s,
      m0
    ), e[Sa] = t.current, nr(e), new Ar(t);
  }, oi.hydrateRoot = function(e, t, l) {
    if (!U(e)) throw Error(o(299));
    var a = !1, n = "", i = af, s = nf, c = uf, r = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (r = l.formState)), t = a0(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      r,
      i,
      s,
      c,
      m0
    ), t.context = n0(null), l = t.current, a = Ot(), a = as(a), n = wl(a), n.callback = null, Dl(l, n, a), l = a, t.current.lanes = l, bn(t, l), il(t), e[Sa] = t.current, nr(e), new Yu(t);
  }, oi.version = "19.3.1", oi;
}
var C0;
function Fx() {
  if (C0) return zr.exports;
  C0 = 1;
  function N() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N);
      } catch (E) {
        console.error(E);
      }
  }
  return N(), zr.exports = $x(), zr.exports;
}
var Ix = Fx();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wx = (N) => N.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), R0 = (...N) => N.filter((E, q, o) => !!E && E.trim() !== "" && o.indexOf(E) === q).join(" ").trim();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Px = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ep = Y.forwardRef(
  ({
    color: N = "currentColor",
    size: E = 24,
    strokeWidth: q = 2,
    absoluteStrokeWidth: o,
    className: U = "",
    children: V,
    iconNode: le,
    ...$
  }, M) => Y.createElement(
    "svg",
    {
      ref: M,
      ...Px,
      width: E,
      height: E,
      stroke: N,
      strokeWidth: o ? Number(q) * 24 / Number(E) : q,
      className: R0("lucide", U),
      ...$
    },
    [
      ...le.map(([ue, R]) => Y.createElement(ue, R)),
      ...Array.isArray(V) ? V : [V]
    ]
  )
);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Se = (N, E) => {
  const q = Y.forwardRef(
    ({ className: o, ...U }, V) => Y.createElement(ep, {
      ref: V,
      iconNode: E,
      className: R0(`lucide-${Wx(N)}`, o),
      ...U
    })
  );
  return q.displayName = `${N}`, q;
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tp = Se("Activity", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xu = Se("ArrowLeftRight", [
  ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
  ["path", { d: "M4 7h16", key: "6tx8e3" }],
  ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
  ["path", { d: "M20 17H4", key: "h6l3hr" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H0 = Se("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lp = Se("Bell", [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ap = Se("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kr = Se("CalendarCheck", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const np = Se("CalendarClock", [
  ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ip = Se("CalendarDays", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mn = Se("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const up = Se("CopyCheck", [
  ["path", { d: "m12 15 2 2 4-4", key: "2c609p" }],
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sp = Se("FileCheck2", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m3 15 2 2 4-4", key: "1lhrkk" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Br = Se("FilePenLine", [
  [
    "path",
    {
      d: "m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2",
      key: "142zxg"
    }
  ],
  [
    "path",
    {
      d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
      key: "2t3380"
    }
  ],
  ["path", { d: "M8 18h1", key: "13wk12" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cp = Se("FilePlus2", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M3 15h6", key: "4e2qda" }],
  ["path", { d: "M6 12v6", key: "1u72j0" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U0 = Se("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k0 = Se("GraduationCap", [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0"
    }
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rp = Se("LayoutGrid", [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lr = Se("Lock", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const op = Se("Palette", [
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  [
    "path",
    {
      d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
      key: "12rzf8"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dp = Se("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fp = Se("Power", [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qr = Se("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fi = Se("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yr = Se("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vr = Se("ShieldAlert", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ju = Se("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B0 = Se("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hp = Se("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q0 = Se("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L0 = Se("UserMinus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zu = Se("UserPlus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q0 = Se("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y0 = Se("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Gu = [
  {
    id: "hr",
    label: "Chuyên viên Nhân sự (HR)",
    short: "Chuyên viên HR",
    badge: "Toàn quyền đơn vị · Xem hồ sơ đầy đủ",
    canViewPii: !0,
    canCreateOnboarding: !0,
    canApproveOnboarding: !1,
    canApproveTransfer: !1,
    canManageContract: !0,
    canApproveLeave: !1,
    canRunAi: !0,
    scopeNote: "Quản lý hồ sơ, tiếp nhận, soạn hợp đồng, bàn giao và xem trường PII trong đơn vị được giao."
  },
  {
    id: "manager",
    label: "Quản lý trực tiếp / Người duyệt",
    short: "Quản lý trực tiếp",
    badge: "Duyệt đơn · Ẩn thông tin cá nhân nhạy cảm",
    canViewPii: !1,
    canCreateOnboarding: !1,
    canApproveOnboarding: !0,
    canApproveTransfer: !0,
    canManageContract: !1,
    canApproveLeave: !0,
    canRunAi: !1,
    scopeNote: "Duyệt tiếp nhận, điều chuyển, nghỉ phép và tiếp nhận bàn giao; thông tin định danh cá nhân (CCCD, MST) được che theo phân quyền."
  },
  {
    id: "employee",
    label: "Nhân viên (Tự phục vụ)",
    short: "Nhân viên",
    badge: "Chỉ hồ sơ cá nhân",
    canViewPii: !0,
    canCreateOnboarding: !1,
    canApproveOnboarding: !1,
    canApproveTransfer: !1,
    canManageContract: !1,
    canApproveLeave: !1,
    canRunAi: !0,
    scopeNote: "Chỉ xem hồ sơ của chính mình, gửi đơn nghỉ phép, quản lý quyền xử lý CV và chọn mục tiêu đào tạo tự nguyện."
  },
  {
    id: "ai_delegate",
    label: "Chuyên viên Đào tạo & Phát triển (L&D)",
    short: "Chuyên viên L&D",
    badge: "Chỉ hồ sơ đã đồng ý xử lý CV",
    canViewPii: !1,
    canCreateOnboarding: !1,
    canApproveOnboarding: !1,
    canApproveTransfer: !1,
    canManageContract: !1,
    canApproveLeave: !1,
    canRunAi: !0,
    scopeNote: "Chỉ phân tích kỹ năng và đề xuất khóa học trên các hồ sơ đã có xác nhận đồng ý; không có quyền chỉnh sửa hồ sơ gốc."
  }
], E0 = [
  {
    id: "emp-001",
    code: "EMP-2026-001",
    fullName: "Trần Quốc Bảo",
    initials: "TB",
    email: "bao.tran@erp-demo.test",
    phone: "0901 000 101",
    department: "Phòng Kỹ thuật Phần mềm",
    deptCode: "ENG",
    jobTitle: "Trưởng phòng Kỹ thuật",
    manager: "Nguyễn Hoàng Long",
    startDate: "01/06/2024",
    status: "active",
    stage: "approved",
    version: 3,
    isSelf: !1,
    pii: { cccd: "079091004512", taxCode: "8492019283", dob: "14/05/1991", address: "Quận 3, TP. Hồ Chí Minh" },
    checklist: [
      { code: "ID_VERIFIED", label: "Đối chiếu CCCD/Định danh", done: !0 },
      { code: "CONTRACT_TERMS", label: "Thống nhất điều khoản tiếp nhận", done: !0 },
      { code: "SECURITY_POLICY", label: "Ký cam kết bảo mật & PII", done: !0 }
    ],
    resume: { file: "cv_tran_quoc_bao_v2.pdf", consent: !0, updatedAt: "10/06/2024" },
    accessHandoff: "confirmed"
  },
  {
    id: "emp-002",
    code: "EMP-2026-002",
    fullName: "Nguyễn Thảo Vy",
    initials: "NV",
    email: "vy.nguyen@erp-demo.test",
    phone: "0901 000 102",
    department: "Phòng Kỹ thuật Phần mềm",
    deptCode: "ENG",
    jobTitle: "Kỹ sư Phần mềm Senior (Backend)",
    manager: "Trần Quốc Bảo",
    startDate: "10/02/2025",
    status: "active",
    stage: "approved",
    version: 2,
    isSelf: !0,
    pii: { cccd: "079196008821", taxCode: "8611029384", dob: "22/09/1996", address: "TP. Thủ Đức, TP. Hồ Chí Minh" },
    checklist: [
      { code: "ID_VERIFIED", label: "Đối chiếu CCCD/Định danh", done: !0 },
      { code: "CONTRACT_TERMS", label: "Thống nhất điều khoản tiếp nhận", done: !0 },
      { code: "SECURITY_POLICY", label: "Ký cam kết bảo mật & PII", done: !0 }
    ],
    resume: { file: "cv_bilingual_nguyen_thao_vy_v3.pdf", consent: !0, updatedAt: "15/12/2026" },
    accessHandoff: "confirmed"
  },
  {
    id: "emp-003",
    code: "EMP-2026-003",
    fullName: "Lê Minh Khôi",
    initials: "LK",
    email: "khoi.le@erp-demo.test",
    phone: "0901 000 103",
    department: "Phòng Kỹ thuật Phần mềm",
    deptCode: "ENG",
    jobTitle: "Kỹ sư Hệ thống & Nền tảng",
    manager: "Trần Quốc Bảo",
    startDate: "05/05/2025",
    status: "active",
    stage: "approved",
    version: 4,
    isSelf: !1,
    pii: { cccd: "079097002290", taxCode: "8733018492", dob: "03/11/1997", address: "Quận Bình Thạnh, TP. Hồ Chí Minh" },
    checklist: [
      { code: "ID_VERIFIED", label: "Đối chiếu CCCD/Định danh", done: !0 },
      { code: "CONTRACT_TERMS", label: "Thống nhất điều khoản tiếp nhận", done: !0 },
      { code: "SECURITY_POLICY", label: "Ký cam kết bảo mật & PII", done: !0 }
    ],
    resume: { file: "cv_le_minh_khoi_v4.pdf", consent: !0, updatedAt: "27/12/2026" },
    accessHandoff: "confirmed"
  },
  {
    id: "emp-004",
    code: "EMP-2026-004",
    fullName: "Phạm Thu Hà",
    initials: "PH",
    email: "ha.pham@erp-demo.test",
    phone: "0901 000 104",
    department: "Phòng Nhân sự",
    deptCode: "HR",
    jobTitle: "Chuyên viên Tuyển dụng & Đào tạo",
    manager: "Trần Quốc Bảo",
    startDate: "05/01/2027",
    status: "pending_onboarding",
    stage: "pending_approval",
    version: 2,
    isSelf: !1,
    pii: { cccd: "079199007741", taxCode: "8922011402", dob: "18/03/1999", address: "Quận 7, TP. Hồ Chí Minh" },
    checklist: [
      { code: "ID_VERIFIED", label: "Đối chiếu CCCD/Định danh", done: !0 },
      { code: "CONTRACT_TERMS", label: "Thống nhất điều khoản tiếp nhận", done: !0 },
      { code: "SECURITY_POLICY", label: "Ký cam kết bảo mật & PII", done: !0 }
    ],
    resume: { file: "cv_pham_thu_ha_v1.pdf", consent: !0, updatedAt: "26/12/2026" },
    accessHandoff: "pending"
  },
  {
    id: "emp-005",
    code: "EMP-2026-005",
    fullName: "Đỗ Gia Huy",
    initials: "DH",
    email: "huy.do@erp-demo.test",
    phone: "0901 000 105",
    department: "Phòng Vận hành & QA",
    deptCode: "OPS",
    jobTitle: "Kỹ sư Kiểm thử Tự động (QA)",
    manager: "Trần Quốc Bảo",
    startDate: "12/01/2027",
    status: "pending_onboarding",
    stage: "draft",
    version: 1,
    isSelf: !1,
    pii: { cccd: "079200001928", taxCode: "9011284756", dob: "29/08/2000", address: "Quận Phú Nhuận, TP. Hồ Chí Minh" },
    checklist: [
      { code: "ID_VERIFIED", label: "Đối chiếu CCCD/Định danh", done: !0 },
      { code: "CONTRACT_TERMS", label: "Thống nhất điều khoản tiếp nhận", done: !1 },
      { code: "SECURITY_POLICY", label: "Ký cam kết bảo mật & PII", done: !1 }
    ],
    resume: { file: "cv_do_gia_huy_v1.pdf", consent: !1, updatedAt: "28/12/2026" },
    accessHandoff: "none"
  }
], _0 = [
  {
    id: "mov-01",
    empCode: "EMP-2026-002",
    empName: "Nguyễn Thảo Vy",
    type: "Bổ nhiệm / Thăng chức",
    effectiveDate: "2026-10-01",
    effectiveLabel: "01/10/2026",
    retroactive: !1,
    status: "applied",
    version: 2,
    basis: "QĐ-2026/NS-074",
    reason: "Thăng bậc Tech Lead phụ trách kiến trúc Modular Monolith sau kỳ đánh giá Q3.",
    before: { dept: "Phòng Kỹ thuật Phần mềm (Nhóm Core)", title: "Kỹ sư Phần mềm Senior", manager: "Trần Quốc Bảo" },
    after: { dept: "Phòng Kiến trúc Nền tảng (ENG-ARCH)", title: "Tech Lead Phân hệ Nền tảng", manager: "Nguyễn Hoàng Long" },
    planningSync: "dispatched"
  },
  {
    id: "mov-02",
    empCode: "EMP-2026-003",
    empName: "Lê Minh Khôi",
    type: "Điều chuyển đơn vị",
    effectiveDate: "2027-01-15",
    effectiveLabel: "15/01/2027",
    retroactive: !1,
    status: "proposed",
    version: 1,
    basis: "QĐ-2026/NS-092",
    reason: "Tăng cường nhân lực độ tin cậy hạ tầng SRE sang khối Vận hành & QA.",
    before: { dept: "Phòng Kỹ thuật Phần mềm", title: "Kỹ sư Hệ thống & Nền tảng", manager: "Trần Quốc Bảo" },
    after: { dept: "Phòng Vận hành & QA", title: "Chuyên gia SRE", manager: "Võ Thành Đạt" },
    planningSync: "pending"
  },
  {
    id: "mov-03",
    empCode: "EMP-2026-001",
    empName: "Trần Quốc Bảo",
    type: "Điều chỉnh hồ sơ (Hồi tố)",
    effectiveDate: "2026-11-01",
    effectiveLabel: "01/11/2026",
    retroactive: !0,
    status: "proposed",
    version: 1,
    basis: "QĐ-2026/NS-095",
    reason: "Bổ sung kiêm nhiệm điều phối nghiệp vụ chuyển đổi số (yêu cầu đối soát hồi tố).",
    before: { dept: "Phòng Kỹ thuật Phần mềm", title: "Trưởng phòng Kỹ thuật", manager: "Nguyễn Hoàng Long" },
    after: { dept: "Phòng Kỹ thuật Phần mềm", title: "Trưởng phòng Kỹ thuật & Vận hành HR", manager: "Nguyễn Hoàng Long" },
    planningSync: "pending"
  }
], A0 = [
  {
    id: "ctr-01",
    empCode: "EMP-2026-002",
    empName: "Nguyễn Thảo Vy",
    type: "DEFINITE_12M",
    template: "HDLD-CHUAN-2026",
    versionNo: 1,
    validFrom: "01/02/2026",
    validTo: "31/01/2027",
    status: "active",
    expiringSoon: !0,
    signatures: "2/2 chữ ký hợp lệ",
    sha256: "e3b0c44298fc1c14...8a92f1",
    terms: "Hợp đồng xác định thời hạn 12 tháng · Nhắc gia hạn trước 30 ngày · Bản PDF ký số lưu kho riêng bất biến.",
    handoff: "Documents & Sign (pending ack)"
  },
  {
    id: "ctr-02",
    empCode: "EMP-2026-003",
    empName: "Lê Minh Khôi",
    type: "INDEFINITE",
    template: "HDLD-KTH-2026",
    versionNo: 2,
    validFrom: "01/02/2027",
    validTo: "Không thời hạn",
    status: "pending_signature",
    expiringSoon: !1,
    signatures: "1/2 (Chờ chữ ký đại diện)",
    sha256: "Chưa phát sinh (chờ đủ chữ ký)",
    terms: "Gia hạn từ Bản 1 (giữ nguyên tệp PDF bản ký gốc Bản 1 không ghi đè).",
    handoff: "Sign (pending signature)"
  },
  {
    id: "ctr-03",
    empCode: "EMP-2026-004",
    empName: "Phạm Thu Hà",
    type: "PROBATION_2M",
    template: "HDTV-2M-2026",
    versionNo: 1,
    validFrom: "05/01/2027",
    validTo: "04/03/2027",
    status: "pending_approval",
    expiringSoon: !1,
    signatures: "0/2",
    sha256: "Chưa ký",
    terms: "Hợp đồng thử việc 60 ngày cho nhân sự mới tiếp nhận (ẩn khỏi danh sách nhân viên tới khi Chờ ký).",
    handoff: "Chưa phát sinh"
  }
], O0 = [
  {
    id: "lv-01",
    empCode: "EMP-2026-002",
    empName: "Nguyễn Thảo Vy",
    type: "ANNUAL_2026",
    typeLabel: "Phép năm hưởng lương",
    period: "05/01/2027 – 06/01/2027",
    days: 2,
    status: "pending_approval",
    shiftConflict: !0,
    version: 2,
    reason: "Nghỉ phép gia đình; đã bàn giao trực hệ thống cho Lê Minh Khôi.",
    planningEvent: "Chờ duyệt (chỉ phát sau commit)"
  },
  {
    id: "lv-02",
    empCode: "EMP-2026-003",
    empName: "Lê Minh Khôi",
    type: "ANNUAL_2026",
    typeLabel: "Phép năm hưởng lương",
    period: "12/01/2027",
    days: 1,
    status: "approved",
    shiftConflict: !1,
    version: 3,
    reason: "Giải quyết hồ sơ cá nhân tại địa phương.",
    planningEvent: "employee.availability.changed (pending)"
  }
], M0 = [
  { id: "job-skill-004", type: "Phân tích kỹ năng CV", target: "cv_le_minh_khoi_v4.pdf", status: "completed", attempts: 1, key: "skill:emp-003:v4", updated: "29/12/2026 18:10" },
  { id: "job-sync-019", type: "Đồng bộ Lịch khả dụng (Planning)", target: "Cập nhật lịch nghỉ phép (lv-02)", status: "pending", attempts: 1, key: "leave:lv-02:approve", updated: "29/12/2026 18:14" },
  { id: "job-sync-022", type: "Đồng bộ Ký số hợp đồng (Sign)", target: "Trình ký hợp đồng (ctr-02)", status: "pending", attempts: 1, key: "contract:ctr-02:approve", updated: "29/12/2026 18:20" },
  { id: "job-skill-005", type: "Phân tích kỹ năng CV", target: "cv_do_gia_huy_v1.pdf", status: "expired", attempts: 1, key: "skill:emp-005:v1", updated: "29/12/2026 18:25", note: "Dừng xử lý: nhân viên chưa xác nhận đồng ý xử lý CV" },
  { id: "job-sync-025", type: "Đồng bộ Thu hồi quyền truy cập", target: "Thu hồi tài khoản nghỉ việc (emp-003)", status: "failed", attempts: 2, key: "offboard:003:revoke", updated: "29/12/2026 18:32", note: "Dịch vụ định danh tạm gián đoạn (503) · Có thể thử lại an toàn" }
], z0 = [
  { id: "aud-1", time: "29/12/2026 18:30", actor: "Trần Quốc Bảo (HR)", action: "onboarding.submitted", target: "EMP-2026-004 (v2)", diff: "Bản nháp → Chờ phê duyệt", piiSafe: !0 },
  { id: "aud-2", time: "29/12/2026 18:22", actor: "Nguyễn Hoàng Long (Quản lý)", action: "movement.applied", target: "EMP-2026-002 (v2)", diff: "Đã duyệt → Áp dụng hiệu lực (01/10/2026)", piiSafe: !0 },
  { id: "aud-3", time: "29/12/2026 18:15", actor: "Trần Quốc Bảo (HR)", action: "contract.signed", target: "ctr-01 · Bản 1 (v4)", diff: "Chờ ký → Có hiệu lực · Đã xác thực toàn vẹn PDF", piiSafe: !0 },
  { id: "aud-4", time: "29/12/2026 18:05", actor: "Hệ thống Phân tích kỹ năng", action: "skill.suggestion.published", target: "EMP-2026-003 · Bản v4", diff: "2 đề xuất chờ duyệt · 1 giữ lại do phủ định · 1 ngoài danh mục", piiSafe: !0 },
  { id: "aud-5", time: "29/12/2026 17:50", actor: "Hệ thống Bảo mật", action: "pii.access.redacted", target: "EMP-2026-004", diff: "Đã ẩn CCCD và Mã số thuế theo phân quyền Quản lý trực tiếp", piiSafe: !0 }
];
function hn({ open: N, onClose: E, titleId: q, title: o, maxWidth: U = "max-w-md", children: V }) {
  const le = Y.useRef(null);
  return Y.useEffect(() => {
    const $ = le.current;
    $ && (N && !$.open ? typeof $.showModal == "function" && $.showModal() : !N && $.open && $.close());
  }, [N]), /* @__PURE__ */ u.jsxs(
    "dialog",
    {
      ref: le,
      onCancel: ($) => {
        $.preventDefault(), E == null || E();
      },
      onClose: () => E == null ? void 0 : E(),
      "aria-labelledby": q,
      className: `m-auto w-full ${U} rounded-2xl border border-slate-200 bg-white p-6`,
      children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ u.jsx("h1", { id: q, className: "text-lg font-extrabold text-slate-900", children: o }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              onClick: E,
              "aria-label": "Đóng hộp thoại",
              className: "cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700",
              children: /* @__PURE__ */ u.jsx(Y0, { className: "h-4 w-4", "aria-hidden": "true" })
            }
          )
        ] }),
        V
      ]
    }
  );
}
function Fl({ tone: N = "indigo", children: E }) {
  const q = {
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-800",
    amber: "border-amber-200 bg-amber-50 text-amber-900",
    indigo: "border-indigo-200 bg-indigo-50 text-indigo-800",
    rose: "border-rose-200 bg-rose-50 text-rose-800",
    slate: "border-slate-200 bg-slate-100 text-slate-700"
  }, o = {
    emerald: "bg-emerald-600",
    amber: "bg-amber-500",
    indigo: "bg-indigo-600",
    rose: "bg-rose-600",
    slate: "bg-slate-500"
  };
  return /* @__PURE__ */ u.jsxs("span", { className: `inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${q[N] || q.indigo}`, children: [
    /* @__PURE__ */ u.jsx("span", { className: `h-1.5 w-1.5 rounded-full ${o[N] || o.indigo}`, "aria-hidden": "true" }),
    /* @__PURE__ */ u.jsx("span", { children: E })
  ] });
}
function hi({ role: N }) {
  if (!N) return null;
  const E = {
    hr: {
      wrap: "border-indigo-200 bg-gradient-to-r from-indigo-50 via-violet-50/70 to-white text-indigo-950",
      icon: "text-indigo-600",
      pill: "bg-indigo-600 text-white"
    },
    manager: {
      wrap: "border-teal-200 bg-gradient-to-r from-teal-50 via-cyan-50/70 to-white text-teal-950",
      icon: "text-teal-600",
      pill: "bg-teal-600 text-white"
    },
    employee: {
      wrap: "border-emerald-200 bg-gradient-to-r from-emerald-50 via-teal-50/60 to-white text-emerald-950",
      icon: "text-emerald-600",
      pill: "bg-emerald-600 text-white"
    },
    ai_delegate: {
      wrap: "border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/70 to-white text-amber-950",
      icon: "text-orange-600",
      pill: "bg-orange-600 text-white"
    }
  }, q = E[N.id] || E.hr;
  return /* @__PURE__ */ u.jsxs("div", { className: `flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2 text-xs shadow-sm ${q.wrap}`, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ u.jsx(Vr, { className: `h-4 w-4 shrink-0 ${q.icon}`, "aria-hidden": "true" }),
      /* @__PURE__ */ u.jsx("span", { className: "font-bold", children: N.label })
    ] }),
    /* @__PURE__ */ u.jsx("span", { className: `rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${q.pill}`, children: N.badge })
  ] });
}
function mp({ role: N, employees: E, setEmployees: q, onLogAudit: o, onNotify: U }) {
  var W, P;
  const [V, le] = Y.useState(""), [$, M] = Y.useState(""), [ue, R] = Y.useState(((W = E[3]) == null ? void 0 : W.id) || ((P = E[0]) == null ? void 0 : P.id)), [x, k] = Y.useState(!1), [K, he] = Y.useState(!1), [ce, w] = Y.useState(""), [A, C] = Y.useState(""), [re, ge] = Y.useState("EMP-2027-006"), [ye, j] = Y.useState("Võ Minh Nhật"), [D, H] = Y.useState("nhat.vo@erp-demo.test"), [F, De] = Y.useState("Phòng Kỹ thuật Phần mềm"), [ke, Be] = Y.useState("Kỹ sư Frontend React"), [Te, vt] = Y.useState("req-onb-2027-006"), [_e, B] = Y.useState(() => /* @__PURE__ */ new Set()), I = Y.useMemo(() => E.filter((z) => {
    var ae;
    if (N.id === "employee" && !z.isSelf || N.id === "ai_delegate" && !((ae = z.resume) != null && ae.consent) || $ && z.status !== $) return !1;
    if (V.trim()) {
      const J = V.toLowerCase();
      return z.fullName.toLowerCase().includes(J) || z.code.toLowerCase().includes(J) || z.department.toLowerCase().includes(J) || z.jobTitle.toLowerCase().includes(J);
    }
    return !0;
  }), [E, N, $, V]), p = Y.useMemo(
    () => I.find((z) => z.id === ue) || I[0] || null,
    [I, ue]
  ), Z = p ? N.id === "hr" || N.id === "employee" && p.isSelf : !1, _ = (z, ae) => {
    N.canCreateOnboarding && (q(
      (J) => J.map((L) => L.id !== z || L.status === "active" ? L : {
        ...L,
        version: L.version + 1,
        checklist: L.checklist.map((te) => te.code === ae ? { ...te, done: !te.done } : te)
      })
    ), U(`Đã cập nhật mục checklist ${ae} cho hồ sơ.`));
  }, ie = (z) => {
    q(
      (ae) => ae.map(
        (J) => J.id === z ? { ...J, resume: { ...J.resume, consent: !J.resume.consent, updatedAt: "29/12/2026" } } : J
      )
    ), o("document.consent.updated", (p == null ? void 0 : p.code) || z, "Cập nhật ai_processing_consent trên CV nguồn"), U("Đã cập nhật trạng thái đồng ý (Consent AI) trên tài liệu CV.");
  }, oe = (z) => {
    const ae = z.checklist.filter((J) => !J.done);
    if (ae.length > 0) {
      U(`Không thể trình duyệt: còn thiếu ${ae.length} mục thủ tục bắt buộc.`);
      return;
    }
    q(
      (J) => J.map((L) => L.id === z.id ? { ...L, stage: "pending_approval", version: L.version + 1 } : L)
    ), o("onboarding.submitted", `${z.code} (v${z.version + 1})`, "draft → pending_approval"), U(`Đã trình hồ sơ ${z.code} cho Quản lý xác nhận.`);
  }, Qe = (z) => {
    q(
      (ae) => ae.map(
        (J) => J.id === z.id ? { ...J, status: "active", stage: "approved", accessHandoff: "pending", version: J.version + 1 } : J
      )
    ), o("onboarding.activated", `${z.code} (v${z.version + 1})`, "pending_onboarding → active · queued access handoff"), U(`Đã kích hoạt hồ sơ ${z.code} và đẩy sự kiện bàn giao cấp quyền (pending).`);
  }, f = () => {
    if (!p) return;
    const z = ce.trim() || "Cần bổ sung bản đối chiếu giấy tờ định danh";
    q(
      (ae) => ae.map(
        (J) => J.id === p.id ? { ...J, stage: "rejected", rejectionReason: z, version: J.version + 1 } : J
      )
    ), o("onboarding.rejected", `${p.code} (v${p.version + 1})`, `pending_approval → rejected (${z})`), he(!1), w(""), U(`Đã trả lại hồ sơ ${p.code} kèm lý do kiểm toán.`);
  }, O = (z) => {
    var te, zt;
    if (z.preventDefault(), _e.has(Te)) {
      C(
        `Yêu cầu với mã chống trùng "${Te}" đã được xử lý trước đó — hệ thống trả về đúng 1 hồ sơ gốc, không tạo trùng nhân viên.`
      );
      return;
    }
    const ae = ye.trim().split(/\s+/), J = ((((te = ae[0]) == null ? void 0 : te[0]) || "N") + (((zt = ae[ae.length - 1]) == null ? void 0 : zt[0]) || "")).toUpperCase(), L = {
      id: `emp-${Date.now()}`,
      code: re.trim().toUpperCase(),
      fullName: ye.trim(),
      initials: J,
      email: D.trim(),
      phone: "0909 000 888",
      department: F,
      deptCode: F.includes("Nhân sự") ? "HR" : "ENG",
      jobTitle: ke.trim(),
      manager: "Trần Quốc Bảo",
      startDate: "15/01/2027",
      status: "pending_onboarding",
      stage: "draft",
      version: 1,
      isSelf: !1,
      pii: { cccd: "079201005599", taxCode: "9123456789", dob: "10/10/2001", address: "Quận 1, TP. Hồ Chí Minh" },
      checklist: [
        { code: "ID_VERIFIED", label: "Đối chiếu CCCD/Định danh", done: !0 },
        { code: "CONTRACT_TERMS", label: "Thống nhất điều khoản tiếp nhận", done: !1 },
        { code: "SECURITY_POLICY", label: "Ký cam kết bảo mật & PII", done: !1 }
      ],
      resume: { file: `cv_${re.toLowerCase()}.pdf`, consent: !1, updatedAt: "29/12/2026" },
      accessHandoff: "none"
    };
    q((Il) => [L, ...Il]), B((Il) => new Set(Il).add(Te)), R(L.id), C(`Tạo thành công hồ sơ ${L.code} với mã yêu cầu "${Te}". Nếu gửi lặp lại với cùng mã này, hệ thống sẽ tự động chống trùng.`), o("onboarding.created", `${L.code} (v1)`, `idempotency_key=${Te}`), U(`Đã khởi tạo hồ sơ tiếp nhận ${L.code}.`);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ u.jsx(hi, { role: N }),
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800", children: "Hồ sơ nhân sự" }),
        /* @__PURE__ */ u.jsx("h2", { className: "mt-1.5 text-xl font-extrabold text-slate-900", children: "Tiếp nhận nhân viên mới & Danh bạ" })
      ] }),
      N.canCreateOnboarding && /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            k(!0), C("");
          },
          className: "hr-btn-accent text-xs",
          children: [
            /* @__PURE__ */ u.jsx(Zu, { className: "h-4 w-4", "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsx("span", { children: "Tạo hồ sơ tiếp nhận" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "hr-card grid gap-3 p-3.5 sm:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "relative sm:col-span-7", children: [
        /* @__PURE__ */ u.jsx(Yr, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400", "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(
          "input",
          {
            type: "search",
            value: V,
            onChange: (z) => le(z.target.value),
            placeholder: "Tìm theo mã NV, họ tên, đơn vị, chức danh...",
            className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "sm:col-span-5", children: /* @__PURE__ */ u.jsxs(
        "select",
        {
          value: $,
          onChange: (z) => M(z.target.value),
          "aria-label": "Lọc trạng thái nhân sự",
          className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900",
          children: [
            /* @__PURE__ */ u.jsxs("option", { value: "", children: [
              "Tất cả trạng thái (",
              I.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("option", { value: "active", children: "Đang làm việc (active)" }),
            /* @__PURE__ */ u.jsx("option", { value: "pending_onboarding", children: "Chờ tiếp nhận (pending_onboarding)" })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hr-card overflow-hidden lg:col-span-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500", children: [
          "Danh sách trong phạm vi quyền (",
          I.length,
          ")"
        ] }),
        /* @__PURE__ */ u.jsx("ul", { className: "divide-y divide-slate-100", children: I.map((z, ae) => {
          const J = (p == null ? void 0 : p.id) === z.id, L = ["", "hr-avatar-teal", "hr-avatar-amber", "hr-avatar-rose", "hr-avatar-emerald"], te = L[ae % L.length];
          return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              onClick: () => R(z.id),
              className: `flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${J ? "border-l-4 border-l-indigo-600 bg-indigo-50/70" : "hover:bg-slate-50"}`,
              children: [
                /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ u.jsx("span", { className: `hr-avatar ${te}`, "aria-hidden": "true", children: z.initials }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("p", { className: "text-sm font-bold text-slate-900", children: z.fullName }),
                    /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-[11px] text-slate-500", children: [
                      z.code,
                      " · ",
                      z.deptCode,
                      " · v",
                      z.version
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(Fl, { tone: z.status === "active" ? "emerald" : z.stage === "rejected" ? "rose" : "amber", children: z.status === "active" ? "Đang làm" : z.stage === "pending_approval" ? "Chờ duyệt" : z.stage === "rejected" ? "Trả lại" : "Nháp" })
              ]
            }
          ) }, z.id);
        }) })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "space-y-4 lg:col-span-7", children: p ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("section", { className: "hr-card p-5", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ u.jsx("span", { className: "hr-avatar h-12 w-12 rounded-2xl text-sm", "aria-hidden": "true", children: p.initials }),
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("h3", { className: "text-lg font-extrabold text-slate-900", children: p.fullName }),
                /* @__PURE__ */ u.jsxs("p", { className: "text-xs text-slate-600", children: [
                  p.jobTitle,
                  " · ",
                  p.department
                ] })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap gap-2", children: [
              p.status === "pending_onboarding" && p.stage !== "pending_approval" && N.canCreateOnboarding && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => oe(p), className: "hr-btn-primary text-xs", children: "Trình duyệt kích hoạt" }),
              p.status === "pending_onboarding" && p.stage === "pending_approval" && N.canApproveOnboarding && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => he(!0), className: "min-h-[38px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100", children: "Từ chối" }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Qe(p), className: "min-h-[38px] cursor-pointer rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700", children: "Xác nhận & Kích hoạt" })
              ] })
            ] })
          ] }),
          p.rejectionReason && /* @__PURE__ */ u.jsxs("div", { className: "mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Lý do trả lại gần nhất:" }),
            " ",
            p.rejectionReason
          ] }),
          /* @__PURE__ */ u.jsxs("dl", { className: "mt-4 grid gap-3 text-xs sm:grid-cols-3", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-slate-50 p-2.5", children: [
              /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "Email công việc" }),
              /* @__PURE__ */ u.jsx("dd", { className: "mt-0.5 font-semibold text-slate-900", children: p.email })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-slate-50 p-2.5", children: [
              /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "Ngày bắt đầu" }),
              /* @__PURE__ */ u.jsx("dd", { className: "hr-mono mt-0.5 font-semibold text-slate-900", children: p.startDate })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-slate-50 p-2.5", children: [
              /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "Bàn giao cấp quyền Core" }),
              /* @__PURE__ */ u.jsx("dd", { className: "hr-mono mt-0.5 font-bold text-indigo-700", children: p.accessHandoff })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "mt-4", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "mb-2 flex items-center justify-between text-xs", children: [
              /* @__PURE__ */ u.jsx("span", { className: "font-bold uppercase tracking-wider text-slate-500", children: "Checklist hồ sơ bắt buộc" }),
              /* @__PURE__ */ u.jsxs("span", { className: "hr-mono font-bold text-indigo-700", children: [
                p.checklist.filter((z) => z.done).length,
                "/",
                p.checklist.length,
                " hoàn tất"
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { className: "space-y-1.5", children: p.checklist.map((z) => /* @__PURE__ */ u.jsxs("label", { className: "flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs hover:bg-slate-50", children: [
              /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: z.done,
                    disabled: !N.canCreateOnboarding || p.status === "active",
                    onChange: () => _(p.id, z.code),
                    className: "h-4 w-4 accent-indigo-600"
                  }
                ),
                /* @__PURE__ */ u.jsx("span", { className: "hr-mono font-semibold text-slate-500", children: z.code }),
                /* @__PURE__ */ u.jsx("span", { className: "font-medium text-slate-900", children: z.label })
              ] }),
              /* @__PURE__ */ u.jsx("span", { className: `font-semibold ${z.done ? "text-emerald-700" : "text-amber-700"}`, children: z.done ? "Đã đủ" : "Thiếu" })
            ] }, z.code)) })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ u.jsxs("section", { className: "hr-card border-indigo-200 p-4", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ u.jsxs("h4", { className: "flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-800", children: [
                /* @__PURE__ */ u.jsx(Lr, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ u.jsx("span", { children: "Thông tin định danh (Bảo mật)" })
              ] }),
              /* @__PURE__ */ u.jsx("span", { className: "text-[10px] font-bold text-indigo-600", children: "Tách quyền xem" })
            ] }),
            Z ? /* @__PURE__ */ u.jsxs("dl", { className: "space-y-1.5 text-xs", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "CCCD:" }),
                /* @__PURE__ */ u.jsx("dd", { className: "hr-mono font-bold text-slate-900", children: p.pii.cccd })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "Mã số thuế:" }),
                /* @__PURE__ */ u.jsx("dd", { className: "hr-mono font-bold text-slate-900", children: p.pii.taxCode })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "Ngày sinh:" }),
                /* @__PURE__ */ u.jsx("dd", { className: "hr-mono font-semibold text-slate-900", children: p.pii.dob })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between gap-2", children: [
                /* @__PURE__ */ u.jsx("dt", { className: "text-slate-500", children: "Địa chỉ:" }),
                /* @__PURE__ */ u.jsx("dd", { className: "text-right text-slate-800", children: p.pii.address })
              ] })
            ] }) : /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-900", children: [
              /* @__PURE__ */ u.jsx("p", { className: "font-bold", children: "Đã che trường nhạy cảm PII" }),
              /* @__PURE__ */ u.jsxs("p", { className: "mt-1", children: [
                "Vai trò ",
                /* @__PURE__ */ u.jsx("strong", { children: N.short }),
                " không có quyền ",
                /* @__PURE__ */ u.jsx("span", { className: "hr-mono", children: "employees.pii.view" }),
                " — server loại bỏ CCCD, MST và địa chỉ khỏi phản hồi."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("section", { className: "hr-card p-4", children: [
            /* @__PURE__ */ u.jsx("div", { className: "mb-2 flex items-center justify-between", children: /* @__PURE__ */ u.jsxs("h4", { className: "flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600", children: [
              /* @__PURE__ */ u.jsx(U0, { className: "h-3.5 w-3.5 text-indigo-600", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsx("span", { children: "Tài liệu CV & Consent AI" })
            ] }) }),
            /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-xs font-bold text-slate-900", children: p.resume.file }),
            /* @__PURE__ */ u.jsxs("p", { className: "mt-1 text-xs text-slate-500", children: [
              "Kho riêng tư (private local disk) · Cập nhật ",
              p.resume.updatedAt
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "mt-3 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ u.jsx(Fl, { tone: p.resume.consent ? "emerald" : "amber", children: p.resume.consent ? "Đã cấp Consent AI" : "Chưa có Consent (Chặn AI)" }),
              (N.id === "hr" || N.id === "employee" && p.isSelf) && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => ie(p.id), className: "hr-btn-secondary min-h-[32px] px-2.5 py-1 text-[11px]", children: p.resume.consent ? "Thu hồi" : "Cấp consent" })
            ] })
          ] })
        ] })
      ] }) : /* @__PURE__ */ u.jsx("div", { className: "hr-card p-8 text-center text-sm text-slate-500", children: "Không có hồ sơ nào trong bộ lọc hiện tại." }) })
    ] }),
    /* @__PURE__ */ u.jsx(hn, { open: x, onClose: () => k(!1), titleId: "onb-create-title", title: "Tạo hồ sơ tiếp nhận nhân viên mới", maxWidth: "max-w-lg", children: /* @__PURE__ */ u.jsxs("form", { onSubmit: O, className: "mt-4 space-y-3 text-xs", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-indigo-950", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-1.5 font-bold", children: [
          /* @__PURE__ */ u.jsx(up, { className: "h-4 w-4 text-indigo-600", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx("span", { children: "Mã chống gửi trùng:" }),
          /* @__PURE__ */ u.jsx("span", { className: "hr-mono rounded bg-white px-1.5 py-0.5 text-[11px]", children: Te })
        ] }),
        /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-[11px] text-indigo-900", children: "Bấm “Lưu hồ sơ” lặp lại với cùng mã này để kiểm tra cơ chế chống tạo trùng nhân viên." })
      ] }),
      A && /* @__PURE__ */ u.jsxs("div", { role: "status", className: "flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-950", children: [
        /* @__PURE__ */ u.jsx(mn, { className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600", "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx("span", { children: A })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
        /* @__PURE__ */ u.jsxs("label", { className: "block font-semibold text-slate-700", children: [
          "Mã nhân viên",
          /* @__PURE__ */ u.jsx("input", { value: re, onChange: (z) => ge(z.target.value), required: !0, className: "hr-mono mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "block font-semibold text-slate-700", children: [
          "Họ và tên",
          /* @__PURE__ */ u.jsx("input", { value: ye, onChange: (z) => j(z.target.value), required: !0, className: "mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "block font-semibold text-slate-700", children: [
          "Email công việc",
          /* @__PURE__ */ u.jsx("input", { type: "email", value: D, onChange: (z) => H(z.target.value), required: !0, className: "mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "block font-semibold text-slate-700", children: [
          "Phòng ban",
          /* @__PURE__ */ u.jsxs("select", { value: F, onChange: (z) => De(z.target.value), className: "mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3", children: [
            /* @__PURE__ */ u.jsx("option", { children: "Phòng Kỹ thuật Phần mềm" }),
            /* @__PURE__ */ u.jsx("option", { children: "Phòng Nhân sự" }),
            /* @__PURE__ */ u.jsx("option", { children: "Phòng Vận hành & QA" })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { className: "block font-semibold text-slate-700 sm:col-span-2", children: [
          "Chức danh đã duyệt",
          /* @__PURE__ */ u.jsx("input", { value: ke, onChange: (z) => Be(z.target.value), required: !0, className: "mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3", children: [
        /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
          vt(`req-onb-${Math.floor(Math.random() * 900 + 100)}`), C("");
        }, className: "hr-btn-secondary text-xs", children: "Sinh key mới" }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => k(!1), className: "hr-btn-secondary text-xs", children: "Đóng" }),
          /* @__PURE__ */ u.jsx("button", { type: "submit", className: "hr-btn-primary text-xs", children: "Lưu hồ sơ tiếp nhận" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ u.jsxs(hn, { open: K, onClose: () => he(!1), titleId: "onb-reject-title", title: "Từ chối & trả lại hồ sơ tiếp nhận", children: [
      /* @__PURE__ */ u.jsxs("p", { className: "mt-1 text-xs text-slate-600", children: [
        "Hồ sơ giữ trạng thái ",
        /* @__PURE__ */ u.jsx("span", { className: "hr-mono", children: "pending_onboarding" }),
        " và lưu lý do vào nhật ký kiểm toán."
      ] }),
      /* @__PURE__ */ u.jsx(
        "textarea",
        {
          rows: 3,
          value: ce,
          onChange: (z) => w(z.target.value),
          placeholder: "Nhập lý do yêu cầu bổ sung hồ sơ...",
          className: "mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        }
      ),
      /* @__PURE__ */ u.jsxs("div", { className: "mt-4 flex justify-end gap-2", children: [
        /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => he(!1), className: "hr-btn-secondary text-xs", children: "Hủy" }),
        /* @__PURE__ */ u.jsx("button", { type: "button", onClick: f, className: "inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700", children: "Xác nhận từ chối" })
      ] })
    ] })
  ] });
}
function gp({ role: N, movements: E, setMovements: q, onLogAudit: o, onNotify: U }) {
  var ye;
  const [V, le] = Y.useState((ye = E[0]) == null ? void 0 : ye.id), [$, M] = Y.useState("2026-09-30"), [ue, R] = Y.useState(""), [x, k] = Y.useState(""), [K, he] = Y.useState(!1), [ce, w] = Y.useState(""), A = E.find((j) => j.id === V) || E[0], C = $ >= "2026-10-01", re = (j) => {
    if (j.retroactive && ue.trim().length < 5) {
      U("Biến động hồi tố bắt buộc nhập ghi chú đối soát lịch/công trước khi duyệt.");
      return;
    }
    q(
      (D) => D.map(
        (H) => H.id === j.id ? {
          ...H,
          status: "approved",
          version: H.version + 1,
          reconciliationNote: j.retroactive ? ue.trim() : null,
          planningSync: "queued_for_effective_date"
        } : H
      )
    ), o("movement.approved", `${j.empCode} (${j.basis})`, `proposed → approved · hiệu lực ${j.effectiveLabel}`), R(""), U(`Đã phê duyệt đề nghị ${j.basis}. Chỉ chuyển quyền quản lý và thông báo Planning đúng ngày hiệu lực.`);
  }, ge = () => {
    if (!A) return;
    const j = ce.trim() || "Chưa khớp kế hoạch định biên phòng ban Q1";
    q(
      (D) => D.map((H) => H.id === A.id ? { ...H, status: "rejected", decisionReason: j, version: H.version + 1 } : H)
    ), o("movement.rejected", `${A.empCode} (${A.basis})`, `proposed → rejected (${j})`), he(!1), w(""), U(`Đã từ chối đề nghị ${A.basis}; phân công hiện hành của nhân sự giữ nguyên.`);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ u.jsx(hi, { role: N }),
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero !border-t-teal-600 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-teal-100 px-2.5 py-0.5 text-xs font-bold text-teal-900", children: "Biến động nhân sự" }),
        /* @__PURE__ */ u.jsx("h2", { className: "mt-1.5 text-xl font-extrabold text-slate-900", children: "Điều chuyển, Bổ nhiệm & Lịch sử cơ cấu" })
      ] }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          onClick: () => k(
            "Phát hiện trùng thời điểm hiệu lực (409 Conflict): Nhân viên EMP-2026-003 đã có quyết định điều chuyển chờ áp dụng ngày 15/01/2027 — hệ thống từ chối ghi đè."
          ),
          className: "hr-btn-secondary text-xs",
          children: [
            /* @__PURE__ */ u.jsx(q0, { className: "h-3.5 w-3.5 text-amber-600", "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsx("span", { children: "Kiểm tra trùng lịch hiệu lực" })
          ]
        }
      )
    ] }),
    x && /* @__PURE__ */ u.jsxs("div", { role: "alert", className: "flex items-start justify-between gap-3 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900", children: [
      /* @__PURE__ */ u.jsx("span", { children: x }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => k(""), className: "cursor-pointer underline", children: "Ẩn" })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "hr-card hr-kpi-teal p-5", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm", children: /* @__PURE__ */ u.jsx(np, { className: "h-5 w-5", "aria-hidden": "true" }) }),
          /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Tra cứu cơ cấu tổ chức theo ngày hiệu lực" }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              onClick: () => M("2026-09-30"),
              className: `min-h-[36px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold ${C ? "border-slate-300 bg-white text-slate-700" : "border-indigo-600 bg-indigo-600 text-white"}`,
              children: "30/09/2026 (Trước hiệu lực)"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              onClick: () => M("2026-10-01"),
              className: `min-h-[36px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold ${C ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300 bg-white text-slate-700"}`,
              children: "01/10/2026 (Đúng ngày hiệu lực)"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs sm:grid-cols-4", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-slate-500", children: "Ngày tra cứu" }),
          /* @__PURE__ */ u.jsx("p", { className: "hr-mono mt-0.5 font-extrabold text-indigo-700", children: $ })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-slate-500", children: "Đơn vị hiệu lực lúc đó" }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-0.5 font-bold text-slate-900", children: C ? "Phòng Kiến trúc Nền tảng (ENG-ARCH)" : "Phòng Kỹ thuật Phần mềm (Nhóm Core)" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-slate-500", children: "Chức danh hiệu lực" }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-0.5 font-bold text-slate-900", children: C ? "Tech Lead Phân hệ Nền tảng" : "Kỹ sư Phần mềm Senior" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-slate-500", children: "Quản lý có phạm vi quyền" }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-0.5 font-bold text-emerald-800", children: C ? "Nguyễn Hoàng Long (Mới)" : "Trần Quốc Bảo (Cũ — chưa mở quyền mới sớm)" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hr-card overflow-hidden lg:col-span-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500", children: [
          "Đề nghị biến động nhân sự (",
          E.length,
          ")"
        ] }),
        /* @__PURE__ */ u.jsx("ul", { className: "divide-y divide-slate-100", children: E.map((j) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            onClick: () => le(j.id),
            className: `flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${(A == null ? void 0 : A.id) === j.id ? "bg-indigo-50/70" : "hover:bg-slate-50"}`,
            children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("p", { className: "text-sm font-bold text-slate-900", children: j.empName }),
                /* @__PURE__ */ u.jsxs("p", { className: "text-xs text-slate-600", children: [
                  j.type,
                  " · ",
                  /* @__PURE__ */ u.jsx("span", { className: "hr-mono", children: j.effectiveLabel })
                ] }),
                j.retroactive && /* @__PURE__ */ u.jsx("span", { className: "mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900", children: "Hồi tố · Cần đối soát" })
              ] }),
              /* @__PURE__ */ u.jsx(Fl, { tone: j.status === "applied" || j.status === "approved" ? "emerald" : j.status === "rejected" ? "rose" : "amber", children: j.status === "applied" ? "Đã áp dụng" : j.status === "approved" ? "Đã duyệt" : j.status === "rejected" ? "Từ chối" : "Đề nghị" })
            ]
          }
        ) }, j.id)) })
      ] }),
      A && /* @__PURE__ */ u.jsxs("div", { className: "hr-card space-y-4 p-5 lg:col-span-7", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3", children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-xs font-bold text-indigo-700", children: [
              A.basis,
              " · ",
              A.empCode,
              " · v",
              A.version
            ] }),
            /* @__PURE__ */ u.jsxs("h3", { className: "text-lg font-extrabold text-slate-900", children: [
              A.type,
              " — ",
              A.empName
            ] }),
            /* @__PURE__ */ u.jsxs("p", { className: "text-xs text-slate-600", children: [
              "Lý do: ",
              A.reason
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs(Fl, { tone: "indigo", children: [
            "Planning: ",
            A.planningSync
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs", children: [
            /* @__PURE__ */ u.jsx("p", { className: "mb-2 font-bold uppercase tracking-wider text-slate-500", children: "Trước thay đổi" }),
            /* @__PURE__ */ u.jsx("p", { className: "font-semibold text-slate-900", children: A.before.dept }),
            /* @__PURE__ */ u.jsxs("p", { className: "mt-1 text-slate-700", children: [
              "Chức danh: ",
              A.before.title
            ] }),
            /* @__PURE__ */ u.jsxs("p", { className: "mt-1 text-slate-600", children: [
              "Quản lý: ",
              A.before.manager
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 text-xs", children: [
            /* @__PURE__ */ u.jsxs("p", { className: "mb-2 flex items-center gap-1 font-bold uppercase tracking-wider text-indigo-700", children: [
              /* @__PURE__ */ u.jsx(H0, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsxs("span", { children: [
                "Sau thay đổi (",
                A.effectiveLabel,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("p", { className: "font-bold text-indigo-950", children: A.after.dept }),
            /* @__PURE__ */ u.jsxs("p", { className: "mt-1 font-semibold text-slate-900", children: [
              "Chức danh: ",
              A.after.title
            ] }),
            /* @__PURE__ */ u.jsxs("p", { className: "mt-1 text-slate-700", children: [
              "Quản lý mới: ",
              A.after.manager
            ] })
          ] })
        ] }),
        A.decisionReason && /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900", children: [
          /* @__PURE__ */ u.jsx("strong", { children: "Lý do từ chối:" }),
          " ",
          A.decisionReason
        ] }),
        A.status === "proposed" && N.canApproveTransfer && /* @__PURE__ */ u.jsxs("div", { className: "space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4", children: [
          A.retroactive && /* @__PURE__ */ u.jsxs("label", { className: "block text-xs font-semibold text-amber-950", children: [
            "Bắt buộc ghi nhận đối soát hồi tố (lịch làm việc, công/lương liên quan) *",
            /* @__PURE__ */ u.jsx(
              "input",
              {
                value: ue,
                onChange: (j) => R(j.target.value),
                placeholder: "VD: Đã đối soát Timesheets tháng 11, không lệch ca công bố...",
                className: "mt-1 min-h-[40px] w-full rounded-lg border border-amber-300 bg-white px-3 text-slate-900"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => he(!0), className: "min-h-[38px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100", children: "Từ chối đề nghị" }),
            /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => re(A), className: "min-h-[38px] cursor-pointer rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700", children: [
              /* @__PURE__ */ u.jsx(mn, { className: "mr-1 inline h-3.5 w-3.5", "aria-hidden": "true" }),
              "Phê duyệt biến động"
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs(hn, { open: K, onClose: () => he(!1), titleId: "mov-reject-title", title: "Từ chối đề nghị điều chuyển", children: [
      /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-xs text-slate-600", children: "Phân công hiện hành được giữ nguyên; bản đề nghị gốc lưu lại kèm lý do." }),
      /* @__PURE__ */ u.jsx(
        "textarea",
        {
          rows: 3,
          value: ce,
          onChange: (j) => w(j.target.value),
          placeholder: "Nhập lý do từ chối...",
          className: "mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        }
      ),
      /* @__PURE__ */ u.jsxs("div", { className: "mt-4 flex justify-end gap-2", children: [
        /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => he(!1), className: "hr-btn-secondary text-xs", children: "Hủy" }),
        /* @__PURE__ */ u.jsx("button", { type: "button", onClick: ge, className: "inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700", children: "Xác nhận từ chối" })
      ] })
    ] })
  ] });
}
function xp({ role: N, contracts: E, setContracts: q, onLogAudit: o, onNotify: U }) {
  var R;
  const V = Y.useMemo(() => N.id === "employee" ? E.filter((x) => x.empCode === "EMP-2026-002" && !["draft", "pending_approval", "rejected"].includes(x.status)) : E, [E, N]), [le, $] = Y.useState((R = V[0]) == null ? void 0 : R.id), M = V.find((x) => x.id === le) || V[0] || null, ue = (x) => {
    const k = {
      id: `ctr-ren-${Date.now()}`,
      empCode: x.empCode,
      empName: x.empName,
      type: "INDEFINITE",
      template: "HDLD-KTH-2026",
      versionNo: x.versionNo + 1,
      validFrom: "01/02/2027",
      validTo: "Không thời hạn",
      status: "pending_signature",
      expiringSoon: !1,
      signatures: "0/2 (Chờ ký bản gia hạn)",
      sha256: "Chưa phát sinh — tệp PDF Bản " + x.versionNo + " giữ nguyên bất biến",
      terms: `Gia hạn kế tiếp từ Bản ${x.versionNo} (${x.validFrom} – ${x.validTo}). Không ghi đè checksum bản gốc (${x.sha256}).`,
      handoff: "Sign (pending signature)"
    };
    q((K) => [k, ...K]), $(k.id), o("contract.renewed", `${x.empCode} · Bản ${k.versionNo}`, `Tạo phiên bản gia hạn mới; tệp ký gốc ${x.sha256} giữ nguyên bất biến`), U(`Đã tạo Bản ${k.versionNo} gia hạn cho ${x.empName}. Bản ký gốc Bản ${x.versionNo} vẫn được giữ nguyên vẹn.`);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ u.jsx(hi, { role: N }),
    /* @__PURE__ */ u.jsx("header", { className: "hr-hero !border-t-amber-600 flex flex-wrap items-center justify-between gap-3", children: /* @__PURE__ */ u.jsxs("div", { children: [
      /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900", children: "Quản lý hợp đồng" }),
      /* @__PURE__ */ u.jsx("h2", { className: "mt-1.5 text-xl font-extrabold text-slate-900", children: "Hợp đồng lao động & Gia hạn phiên bản" })
    ] }) }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hr-card overflow-hidden lg:col-span-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500", children: [
          "Hợp đồng trong phạm vi (",
          V.length,
          ")"
        ] }),
        /* @__PURE__ */ u.jsx("ul", { className: "divide-y divide-slate-100", children: V.map((x) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            onClick: () => $(x.id),
            className: `flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${(M == null ? void 0 : M.id) === x.id ? "bg-indigo-50/70" : "hover:bg-slate-50"}`,
            children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsxs("p", { className: "text-sm font-bold text-slate-900", children: [
                  x.empName,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "hr-mono text-xs text-indigo-700", children: [
                    "· Bản ",
                    x.versionNo
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-[11px] text-slate-500", children: [
                  x.validFrom,
                  " – ",
                  x.validTo
                ] }),
                x.expiringSoon && /* @__PURE__ */ u.jsx("span", { className: "mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900", children: "Nhắc sắp hết hạn ≤ 30 ngày" })
              ] }),
              /* @__PURE__ */ u.jsx(Fl, { tone: x.status === "active" ? "emerald" : x.status === "pending_signature" ? "indigo" : "amber", children: x.status === "active" ? "Có hiệu lực" : x.status === "pending_signature" ? "Chờ ký" : "Đang xét duyệt" })
            ]
          }
        ) }, x.id)) })
      ] }),
      M && /* @__PURE__ */ u.jsxs("div", { className: "hr-card space-y-4 p-5 lg:col-span-7", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3", children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-xs font-bold text-indigo-700", children: [
              M.empCode,
              " · ",
              M.template,
              " · Bản ",
              M.versionNo
            ] }),
            /* @__PURE__ */ u.jsxs("h3", { className: "text-lg font-extrabold text-slate-900", children: [
              M.empName,
              " — ",
              M.type
            ] }),
            /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-xs text-slate-600", children: [
              "Hiệu lực: ",
              M.validFrom,
              " – ",
              M.validTo
            ] })
          ] }),
          M.status === "active" && N.canManageContract && /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => ue(M), className: "hr-btn-accent text-xs", children: [
            /* @__PURE__ */ u.jsx(cp, { className: "h-4 w-4", "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Gia hạn (tạo Bản ",
              M.versionNo + 1,
              ")"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800", children: M.terms }),
        /* @__PURE__ */ u.jsxs("dl", { className: "grid gap-3 text-xs sm:grid-cols-2", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-emerald-200 bg-emerald-50/50 p-3", children: [
            /* @__PURE__ */ u.jsxs("dt", { className: "flex items-center gap-1 font-bold text-emerald-900", children: [
              /* @__PURE__ */ u.jsx(sp, { className: "h-3.5 w-3.5" }),
              " Trạng thái chữ ký"
            ] }),
            /* @__PURE__ */ u.jsx("dd", { className: "mt-1 font-semibold text-slate-900", children: M.signatures })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-indigo-200 bg-indigo-50/50 p-3", children: [
            /* @__PURE__ */ u.jsxs("dt", { className: "flex items-center gap-1 font-bold text-indigo-900", children: [
              /* @__PURE__ */ u.jsx(Ju, { className: "h-3.5 w-3.5" }),
              " Mã xác thực toàn vẹn PDF (SHA-256)"
            ] }),
            /* @__PURE__ */ u.jsx("dd", { className: "hr-mono mt-1 text-[11px] font-bold text-slate-900", children: M.sha256 })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("p", { className: "text-xs text-slate-500", children: [
          "Đồng bộ ngoài module: ",
          /* @__PURE__ */ u.jsx("strong", { className: "hr-mono text-indigo-700", children: M.handoff }),
          " (chỉ truyền tham chiếu logic, không gửi tệp PDF thô trong event)."
        ] })
      ] })
    ] })
  ] });
}
function pp({ role: N, leaves: E, setLeaves: q, onLogAudit: o, onNotify: U }) {
  var K, he, ce;
  const [V, le] = Y.useState(12), [$, M] = Y.useState([
    { id: "tx-0", date: "01/01/2026", label: "Cấp quỹ phép năm 2026", delta: "+12 ngày phép", key: "grant:2026" }
  ]), [ue, R] = Y.useState(() => /* @__PURE__ */ new Set()), x = (w) => {
    const A = `leave:${w.id}:approve`;
    if (ue.has(A)) {
      U("Đơn nghỉ phép này đã được phê duyệt trước đó — hệ thống giữ nguyên số dư, không trừ phép lần hai.");
      return;
    }
    le((C) => Math.max(0, C - w.days)), R((C) => new Set(C).add(A)), M((C) => [
      { id: `tx-${Date.now()}`, date: "29/12/2026", label: `Trừ phép đơn ${w.empCode} (${w.period})`, delta: `-${w.days} ngày phép`, key: A },
      ...C
    ]), q(
      (C) => C.map(
        (re) => re.id === w.id ? { ...re, status: "approved", version: re.version + 1, planningEvent: "employee.availability.changed (dispatched)" } : re
      )
    ), o("leave.approved", `${w.empCode} (${w.period})`, `pending_approval → approved · debit ${w.days} ngày · notify Planning`), U(`Đã duyệt đơn nghỉ ${w.period}, trừ đúng ${w.days} ngày phép và cập nhật lịch khả dụng Planning!`);
  }, k = (w) => {
    le((A) => A + w.days), M((A) => [
      { id: `tx-${Date.now()}`, date: "29/12/2026", label: `Hoàn phép sau đối soát hủy (${w.period})`, delta: `+${w.days} ngày phép`, key: `leave:${w.id}:refund` },
      ...A
    ]), q(
      (A) => A.map(
        (C) => C.id === w.id ? { ...C, status: "cancelled", version: C.version + 1, planningEvent: "employee.availability.changed (leave_cancelled)" } : C
      )
    ), o("leave.refunded", `${w.empCode} (${w.period})`, `approved → cancelled · hoàn +${w.days} ngày phép`), U(`Đã đối soát hủy đơn và hoàn lại ${w.days} ngày phép vào sổ cái.`);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ u.jsx(hi, { role: N }),
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero !border-t-emerald-600 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900", children: "Quản lý nghỉ phép" }),
        /* @__PURE__ */ u.jsx("h2", { className: "mt-1.5 text-xl font-extrabold text-slate-900", children: "Nghỉ phép, Quỹ phép năm & Lịch khả dụng" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-500 to-teal-600 px-4 py-2.5 text-right text-white shadow-sm", children: [
        /* @__PURE__ */ u.jsx("span", { className: "block text-[10px] font-bold uppercase tracking-wider text-emerald-100", children: "Số dư quỹ phép năm (Nguyễn Thảo Vy)" }),
        /* @__PURE__ */ u.jsxs("span", { className: "hr-mono text-xl font-extrabold", children: [
          V,
          " ngày phép"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "hr-card p-4", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
        /* @__PURE__ */ u.jsxs("h3", { className: "flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600", children: [
          /* @__PURE__ */ u.jsx(ip, { className: "h-4 w-4 text-indigo-600", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx("span", { children: "Lịch khả dụng nguồn lực tuần 05/01 – 12/01/2027 (Đồng bộ Planning)" })
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "text-[11px] text-slate-500", children: "Ca đã công bố không bị xóa tự động khi giao ca" })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "grid grid-cols-6 gap-2 text-center text-xs", children: [
        { day: "T2 · 05/01", state: ((K = E[0]) == null ? void 0 : K.status) === "approved" ? "leave" : "conflict" },
        { day: "T3 · 06/01", state: ((he = E[0]) == null ? void 0 : he.status) === "approved" ? "leave" : "conflict" },
        { day: "T4 · 07/01", state: "avail" },
        { day: "T5 · 08/01", state: "avail" },
        { day: "T6 · 09/01", state: "avail" },
        { day: "T2 · 12/01", state: ((ce = E[1]) == null ? void 0 : ce.status) === "approved" ? "leave" : "avail" }
      ].map((w) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: `rounded-xl border p-2.5 ${w.state === "leave" ? "border-rose-200 bg-rose-50 text-rose-900" : w.state === "conflict" ? "border-amber-300 bg-amber-50 text-amber-950" : "border-emerald-200 bg-emerald-50/60 text-emerald-900"}`,
          children: [
            /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-[11px] font-bold", children: w.day }),
            /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-[11px] font-semibold", children: w.state === "leave" ? "Nghỉ đã duyệt" : w.state === "conflict" ? "Giao ca công bố" : "Khả dụng 100%" })
          ]
        },
        w.day
      )) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsx("div", { className: "space-y-3 lg:col-span-7", children: E.map((w) => /* @__PURE__ */ u.jsxs("article", { className: "hr-card space-y-3 p-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-xs font-bold text-indigo-700", children: [
              w.empCode,
              " · ",
              w.typeLabel,
              " · v",
              w.version
            ] }),
            /* @__PURE__ */ u.jsxs("h3", { className: "text-base font-extrabold text-slate-900", children: [
              w.empName,
              " · ",
              w.period,
              " (",
              w.days,
              " ngày phép)"
            ] })
          ] }),
          /* @__PURE__ */ u.jsx(Fl, { tone: w.status === "approved" ? "emerald" : w.status === "cancelled" ? "slate" : "amber", children: w.status === "approved" ? "Đã duyệt" : w.status === "cancelled" ? "Đã hủy & hoàn phép" : "Đang xét duyệt" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { className: "rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700", children: w.reason }),
        w.shiftConflict && /* @__PURE__ */ u.jsxs("div", { className: "flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950", children: [
          /* @__PURE__ */ u.jsx(q0, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-700", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Cảnh báo giao ca đã công bố:" }),
            " Hệ thống giữ nguyên ca gốc và phát sự kiện đối soát sang phân hệ Planning sau commit."
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "hr-mono text-slate-500", children: [
            "Planning: ",
            w.planningEvent
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2", children: [
            w.status === "pending_approval" && N.canApproveLeave && /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => x(w), className: "min-h-[36px] cursor-pointer rounded-lg bg-emerald-600 px-3.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700", children: [
              "Phê duyệt & Trừ ",
              w.days,
              " ngày"
            ] }),
            w.status === "approved" && N.canApproveLeave && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => x(w), className: "hr-btn-secondary min-h-[36px] px-3 py-1 text-xs", children: "Kiểm tra duyệt lặp" }),
              /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => k(w), className: "min-h-[36px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100", children: [
                /* @__PURE__ */ u.jsx(fi, { className: "mr-1 inline h-3.5 w-3.5", "aria-hidden": "true" }),
                "Đối soát hủy & Hoàn phép"
              ] })
            ] })
          ] })
        ] })
      ] }, w.id)) }),
      /* @__PURE__ */ u.jsxs("aside", { className: "hr-card p-5 lg:col-span-5", children: [
        /* @__PURE__ */ u.jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Sổ cái biến động phép" }),
        /* @__PURE__ */ u.jsx("ul", { className: "mt-4 divide-y divide-slate-100 text-xs", children: $.map((w) => /* @__PURE__ */ u.jsxs("li", { className: "flex items-start justify-between gap-2 py-2.5", children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsx("p", { className: "font-semibold text-slate-900", children: w.label }),
            /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-[10px] text-slate-400", children: [
              w.date,
              " · ",
              w.key
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("span", { className: `hr-mono font-extrabold ${w.delta.startsWith("-") ? "text-rose-700" : "text-emerald-700"}`, children: w.delta })
        ] }, w.id)) })
      ] })
    ] })
  ] });
}
const Hr = {
  khoi: {
    initials: "LK",
    code: "EMP-2026-003",
    version: 2,
    name: "Lê Minh Khôi",
    meta: "Kỹ sư Hệ thống & Nền tảng · Phòng Kỹ thuật Phần mềm · Mốc chấm dứt quyền: 31/01/2027 17:00 (+07:00)",
    revoked: !1,
    work: [
      { id: "w1", title: "Bàn giao tài liệu vận hành ERP.Core", assignee: "Trần Quốc Bảo (Quản lý trực tiếp)", done: !0, ref: "DOC-HO-2027-01" },
      { id: "w2", title: "Chuyển quyền phụ trách 2 nhiệm vụ dự án mở", assignee: "Nguyễn Thảo Vy (Phòng Kỹ thuật)", done: !1, ref: "TASK-HO-2027-04" }
    ],
    assets: [
      { code: "AST-LAP-019", name: "Laptop doanh nghiệp Dell Latitude", returned: !0, note: "Biên bản #BB-019 (IT xác nhận)" },
      { code: "AST-CARD-088", name: "Thẻ từ ra vào tòa nhà", returned: !1, note: "Đang theo dõi đối soát — không làm chậm mốc thu hồi quyền truy cập" }
    ],
    handoffs: [
      { id: "h1", target: "identity_access", title: "Thu hồi phiên ERP.Core & quyền access Employees", eventType: "employee.offboarding.revoke", key: "offboard:003:revoke", status: "pending" },
      { id: "h2", target: "planning", title: "Ngừng khả dụng nguồn lực trên phân hệ Planning", eventType: "employee.availability.changed", key: "offboard:003:plan", status: "pending" }
    ],
    audits: [
      { action: "offboarding.opened", v: 1, detail: "Khởi tạo hồ sơ nghỉ việc theo QĐ #QD-2027-NV-05 · HR Specialist" },
      { action: "handover.work.confirmed", v: 2, detail: "Trần Quốc Bảo xác nhận tiếp nhận tài liệu vận hành ERP.Core" }
    ]
  },
  ha: {
    initials: "PH",
    code: "EMP-2026-004",
    version: 4,
    name: "Phạm Thu Hà",
    meta: "Chuyên viên Tuyển dụng & Đào tạo · Phòng Nhân sự · Mốc chấm dứt quyền: 15/02/2027 17:00 (+07:00)",
    revoked: !1,
    work: [
      { id: "w1", title: "Bàn giao danh mục hồ sơ ứng viên & hợp đồng", assignee: "Trần Quốc Bảo (Quản lý trực tiếp)", done: !0, ref: "DOC-HO-2027-11" },
      { id: "w2", title: "Đối soát tạm ứng công tác", assignee: "Phòng Kế toán (Accounting)", done: !0, ref: "FIN-HO-2027-02" }
    ],
    assets: [
      { code: "AST-LAP-007", name: "MacBook Air M2 công ty", returned: !0, note: "Biên bản #BB-031" },
      { code: "AST-SIM-012", name: "SIM hotline doanh nghiệp", returned: !0, note: "Biên bản #BB-032" }
    ],
    handoffs: [
      { id: "h1", target: "identity_access", title: "Thu hồi phiên ERP.Core & quyền access Employees", eventType: "employee.offboarding.revoke", key: "offboard:004:revoke", status: "pending" },
      { id: "h2", target: "planning", title: "Ngừng khả dụng nguồn lực trên phân hệ Planning", eventType: "employee.availability.changed", key: "offboard:004:plan", status: "pending" }
    ],
    audits: [
      { action: "offboarding.opened", v: 1, detail: "Khởi tạo hồ sơ nghỉ việc theo đơn tự nguyện #NV-2027-18" },
      { action: "handover.all_items.verified", v: 4, detail: "Hoàn tất 100% bàn giao công việc & tài sản trước ngày nghỉ" }
    ]
  }
}, bp = ["Quyết định nghỉ", "Lập danh mục", "Xác nhận bàn giao", "Thu hồi quyền", "Lưu trữ bất biến"];
function V0({ initialContext: N = {} }) {
  const [E, q] = Y.useState("khoi"), [o, U] = Y.useState(() => structuredClone(Hr.khoi)), [V, le] = Y.useState("work"), [$, M] = Y.useState(""), [ue, R] = Y.useState(!1), x = Y.useRef([]), k = [
    { id: "work", label: "Công việc & Nhiệm vụ" },
    { id: "assets", label: "Tài sản thu hồi" },
    { id: "access", label: "Thu hồi quyền & Đồng bộ" },
    { id: "audit", label: "Nhật ký hoạt động" }
  ], K = Y.useMemo(() => {
    const j = o.work.filter((Te) => Te.done).length, D = o.assets.filter((Te) => Te.returned).length, H = o.work.length + o.assets.length, F = j + D, De = o.assets.length - D, ke = o.revoked ? De === 0 && j === o.work.length ? 5 : 4 : F === H ? 4 : 3, Be = o.revoked ? ke === 5 ? 100 : 85 : Math.round(30 + F / H * 45);
    return { workDone: j, assetDone: D, total: H, done: F, unreturned: De, currentStep: ke, pct: Be };
  }, [o]), he = (j) => {
    q(j), U(structuredClone(Hr[j])), M("");
  }, ce = () => {
    U(structuredClone(Hr[E])), M("Đã khôi phục dữ liệu hồ sơ về trạng thái ban đầu.");
  }, w = (j) => {
    U((D) => {
      if (!D.work[j] || D.work[j].done) return D;
      const H = structuredClone(D);
      return H.work[j].done = !0, H.version += 1, H.audits.push({
        action: "handover.work.confirmed",
        v: H.version,
        detail: `Xác nhận tiếp nhận "${H.work[j].title}" (${H.work[j].ref})`
      }), H;
    }), M(`Đã xác nhận tiếp nhận hạng mục "${o.work[j].title}".`);
  }, A = (j) => {
    const D = o.assets[j];
    D && (U((H) => {
      const F = structuredClone(H);
      return F.assets[j].returned = !F.assets[j].returned, F.version += 1, F.audits.push({
        action: F.assets[j].returned ? "handover.asset.returned" : "handover.asset.flagged_unreturned",
        v: F.version,
        detail: `${F.assets[j].code} (${F.assets[j].name}) → ${F.assets[j].returned ? "Đã hoàn trả" : "Đánh dấu chưa hoàn trả"}`
      }), F;
    }), M(`Cập nhật đối soát tài sản ${D.code}.`));
  }, C = () => {
    U((j) => {
      const D = structuredClone(j);
      return D.handoffs[0].status = "failed", D.version += 1, D.audits.push({
        action: "access.revoke.handoff_failed",
        v: D.version,
        detail: "Dịch vụ định danh trả lỗi 503 → giữ trạng thái thất bại để thử lại an toàn, không báo thành công giả."
      }), D;
    }), M("Đã mô phỏng lỗi kết nối 503 trên kênh đồng bộ thu hồi quyền.");
  }, re = () => {
    U((j) => {
      const D = structuredClone(j);
      return D.handoffs.forEach((H) => {
        H.status = "confirmed";
      }), D.version += 1, D.audits.push({
        action: "access.revoke.retried_idempotent",
        v: D.version,
        detail: "Thử lại đồng bộ thành công với cùng mã yêu cầu — không phát sinh bản ghi trùng."
      }), D;
    }), M("Thử lại đồng bộ thu hồi quyền thành công (không phát sinh bản ghi trùng).");
  }, ge = () => {
    U((j) => {
      const D = structuredClone(j);
      D.revoked = !0, D.handoffs.forEach((F) => {
        F.status = "confirmed";
      }), D.version += 1;
      const H = D.assets.filter((F) => !F.returned).length;
      return D.audits.push({
        action: "access.revoked_at_cutoff",
        v: D.version,
        detail: H > 0 ? `Thu hồi quyền đúng mốc hiệu lực dù còn ${H} tài sản đang đối soát. Toàn bộ lịch sử nhân sự được bảo toàn.` : "Thu hồi quyền đúng mốc hiệu lực và chuyển hồ sơ sang lưu trữ bất biến."
      }), D;
    }), R(!1), M("Đã gửi yêu cầu thu hồi quyền đúng mốc hiệu lực và bảo toàn lịch sử hồ sơ.");
  }, ye = (j, D) => {
    var F;
    let H = null;
    j.key === "ArrowRight" && (H = (D + 1) % k.length), j.key === "ArrowLeft" && (H = (D - 1 + k.length) % k.length), j.key === "Home" && (H = 0), j.key === "End" && (H = k.length - 1), H !== null && (j.preventDefault(), le(k[H].id), (F = x.current[H]) == null || F.focus());
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero !border-t-rose-600", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ u.jsx("span", { className: "hr-avatar hr-avatar-rose h-14 w-14 rounded-2xl text-base", "aria-hidden": "true", children: o.initials }),
          /* @__PURE__ */ u.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ u.jsxs("span", { className: "hr-mono rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-800", children: [
                o.code,
                " · v",
                o.version
              ] }),
              /* @__PURE__ */ u.jsx("span", { className: `inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${o.revoked ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"}`, children: o.revoked ? K.unreturned > 0 ? `Đã thu hồi quyền đúng mốc · Còn ${K.unreturned} tài sản đối soát` : "Đã đóng hồ sơ & thu hồi quyền hoàn tất" : K.unreturned > 0 ? `Đang bàn giao · Còn ${K.unreturned} tài sản chưa trả` : "Đã đủ bàn giao · Chờ thu hồi quyền" }),
              N.actorName && /* @__PURE__ */ u.jsxs("span", { className: "rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600", children: [
                "Người xử lý: ",
                N.actorName
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("h1", { className: "text-2xl font-extrabold tracking-tight text-slate-900", children: [
              o.name,
              " — Nghỉ việc & Bàn giao"
            ] }),
            /* @__PURE__ */ u.jsx("p", { className: "text-sm text-slate-600", children: o.meta })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [
          /* @__PURE__ */ u.jsx("label", { htmlFor: "off-case-select", className: "sr-only", children: "Chọn hồ sơ nghỉ việc" }),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              id: "off-case-select",
              value: E,
              onChange: (j) => he(j.target.value),
              className: "min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm",
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "khoi", children: "Lê Minh Khôi (Còn tồn thẻ ra vào)" }),
                /* @__PURE__ */ u.jsx("option", { value: "ha", children: "Phạm Thu Hà (Đã bàn giao đủ hạng mục)" })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: ce, className: "hr-btn-secondary text-xs", children: [
            /* @__PURE__ */ u.jsx(fi, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsx("span", { children: "Đặt lại" })
          ] }),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              disabled: o.revoked,
              onClick: () => R(!0),
              className: `inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 ${o.revoked ? "cursor-not-allowed opacity-60" : ""}`,
              children: [
                /* @__PURE__ */ u.jsx(Lr, { className: "h-4 w-4", "aria-hidden": "true" }),
                /* @__PURE__ */ u.jsx("span", { children: o.revoked ? "Đã thu hồi quyền truy cập" : "Thu hồi quyền đúng mốc" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "mt-5 border-t border-slate-200/80 pt-4", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "mb-2 flex items-center justify-between text-xs", children: [
          /* @__PURE__ */ u.jsx("span", { className: "font-bold uppercase tracking-wider text-slate-500", children: "Tiến độ quy trình nghỉ việc" }),
          /* @__PURE__ */ u.jsxs("span", { className: "hr-mono font-bold text-indigo-700", children: [
            "Bàn giao ",
            K.done,
            "/",
            K.total,
            " hạng mục · Bước ",
            K.currentStep,
            "/5"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "h-2 w-full overflow-hidden rounded-full bg-slate-200/80", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("div", { className: "h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-300", style: { width: `${K.pct}%` } }) }),
        /* @__PURE__ */ u.jsx("nav", { "aria-label": "Tiến độ quy trình nghỉ việc", className: "mt-3", children: /* @__PURE__ */ u.jsx("ol", { className: "grid gap-2 sm:grid-cols-5", children: bp.map((j, D) => {
          const H = D + 1, F = H < K.currentStep || K.currentStep === 5 && H === 5, De = H === K.currentStep && !F;
          return /* @__PURE__ */ u.jsxs(
            "li",
            {
              "aria-current": De ? "step" : void 0,
              className: `flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold ${F ? "bg-emerald-50/70 text-slate-900" : De ? "bg-indigo-50 text-indigo-950 ring-1 ring-indigo-200" : "bg-white/70 text-slate-500"}`,
              children: [
                /* @__PURE__ */ u.jsx("span", { className: `inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${F ? "bg-emerald-600 text-white" : De ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-600"}`, children: F ? "✓" : H }),
                /* @__PURE__ */ u.jsx("span", { children: j })
              ]
            },
            j
          );
        }) }) })
      ] })
    ] }),
    $ && /* @__PURE__ */ u.jsxs("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-950 shadow-sm", children: [
      /* @__PURE__ */ u.jsx(mn, { className: "h-4 w-4 shrink-0 text-indigo-600", "aria-hidden": "true" }),
      /* @__PURE__ */ u.jsx("span", { children: $ })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "hr-card overflow-hidden", children: [
      /* @__PURE__ */ u.jsx("div", { role: "tablist", "aria-label": "Danh mục bàn giao nghỉ việc", className: "hr-tablist bg-slate-50/70 px-4 pt-2", children: k.map((j, D) => {
        const H = V === j.id;
        return /* @__PURE__ */ u.jsxs(
          "button",
          {
            ref: (F) => {
              x.current[D] = F;
            },
            type: "button",
            role: "tab",
            id: `tab-${j.id}`,
            "aria-selected": H,
            tabIndex: H ? 0 : -1,
            onClick: () => le(j.id),
            onKeyDown: (F) => ye(F, D),
            className: "hr-tab",
            children: [
              /* @__PURE__ */ u.jsx("span", { children: j.label }),
              j.id === "work" && /* @__PURE__ */ u.jsxs("span", { className: "hr-mono ml-1.5 rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] text-indigo-800", children: [
                K.workDone,
                "/",
                o.work.length
              ] }),
              j.id === "assets" && /* @__PURE__ */ u.jsxs("span", { className: "hr-mono ml-1.5 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-900", children: [
                K.assetDone,
                "/",
                o.assets.length
              ] }),
              j.id === "audit" && /* @__PURE__ */ u.jsx("span", { className: "hr-mono ml-1.5 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] text-slate-700", children: o.audits.length })
            ]
          },
          j.id
        );
      }) }),
      V === "work" && /* @__PURE__ */ u.jsx("div", { role: "tabpanel", "aria-labelledby": "tab-work", tabIndex: 0, className: "p-5", children: /* @__PURE__ */ u.jsx("div", { className: "hr-table-region border-0 shadow-none", tabIndex: 0, role: "region", "aria-labelledby": "work-handover-caption", children: /* @__PURE__ */ u.jsxs("table", { className: "min-w-full border-separate border-spacing-0 text-sm", children: [
        /* @__PURE__ */ u.jsx("caption", { id: "work-handover-caption", className: "sr-only", children: "Danh sách bàn giao công việc" }),
        /* @__PURE__ */ u.jsx("thead", { className: "bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500", children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Hạng mục bàn giao" }),
          /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Người tiếp nhận" }),
          /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Trạng thái" }),
          /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3 text-right", children: "Thao tác" })
        ] }) }),
        /* @__PURE__ */ u.jsx("tbody", { className: "divide-y divide-slate-100", children: o.work.map((j, D) => /* @__PURE__ */ u.jsxs("tr", { className: "hover:bg-slate-50/80", children: [
          /* @__PURE__ */ u.jsxs("th", { scope: "row", className: "px-4 py-3.5 text-left font-semibold text-slate-900", children: [
            j.title,
            /* @__PURE__ */ u.jsx("div", { className: "hr-mono text-[11px] font-normal text-slate-500", children: j.ref })
          ] }),
          /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5 text-slate-700", children: j.assignee }),
          /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5", children: j.done ? /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800", children: "Đã xác nhận" }) : /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900", children: "Chờ người nhận xác nhận" }) }),
          /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5 text-right", children: j.done ? /* @__PURE__ */ u.jsx("span", { className: "text-xs font-medium text-slate-400", children: "Hoàn tất" }) : /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => w(D), className: "hr-btn-primary min-h-[34px] px-3 py-1 text-xs", children: "Xác nhận tiếp nhận" }) })
        ] }, j.id)) })
      ] }) }) }),
      V === "assets" && /* @__PURE__ */ u.jsxs("div", { role: "tabpanel", "aria-labelledby": "tab-assets", tabIndex: 0, className: "space-y-3 p-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-xs text-rose-950", children: [
          /* @__PURE__ */ u.jsx(Vr, { className: "mt-0.5 h-4 w-4 shrink-0 text-rose-600", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Quy định bảo mật:" }),
            " Dù còn tài sản chưa hoàn trả, hệ thống vẫn thực hiện thu hồi quyền truy cập đúng mốc hiệu lực và tách riêng biên bản đối soát tài sản."
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "hr-table-region border-0 shadow-none", tabIndex: 0, role: "region", "aria-labelledby": "asset-handover-caption", children: /* @__PURE__ */ u.jsxs("table", { className: "min-w-full border-separate border-spacing-0 text-sm", children: [
          /* @__PURE__ */ u.jsx("caption", { id: "asset-handover-caption", className: "sr-only", children: "Danh sách tài sản cần hoàn trả" }),
          /* @__PURE__ */ u.jsx("thead", { className: "bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500", children: /* @__PURE__ */ u.jsxs("tr", { children: [
            /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Mã tài sản" }),
            /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Tên tài sản" }),
            /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Tình trạng" }),
            /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3 text-right", children: "Cập nhật" })
          ] }) }),
          /* @__PURE__ */ u.jsx("tbody", { className: "divide-y divide-slate-100", children: o.assets.map((j, D) => /* @__PURE__ */ u.jsxs("tr", { className: "hover:bg-slate-50/80", children: [
            /* @__PURE__ */ u.jsx("th", { scope: "row", className: "hr-mono px-4 py-3.5 text-left text-xs font-bold text-slate-900", children: j.code }),
            /* @__PURE__ */ u.jsxs("td", { className: "px-4 py-3.5 font-medium text-slate-800", children: [
              j.name,
              /* @__PURE__ */ u.jsx("div", { className: "text-xs font-normal text-slate-500", children: j.note })
            ] }),
            /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5", children: j.returned ? /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800", children: "Đã hoàn trả" }) : /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800", children: "Chưa hoàn trả" }) }),
            /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A(D), className: "hr-btn-secondary min-h-[34px] px-3 py-1 text-xs", children: j.returned ? "Đánh dấu chưa trả" : "Ghi nhận hoàn trả" }) })
          ] }, j.code)) })
        ] }) })
      ] }),
      V === "access" && /* @__PURE__ */ u.jsxs("div", { role: "tabpanel", "aria-labelledby": "tab-access", tabIndex: 0, className: "space-y-4 p-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "text-xs text-slate-700", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Đồng bộ liên phân hệ:" }),
            " Theo dõi trạng thái thu hồi tài khoản ERP.Core và ngừng lịch làm việc; hỗ trợ thử lại an toàn khi dịch vụ gián đoạn."
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: C, className: "hr-btn-secondary text-xs", children: "Kiểm tra lỗi kết nối (503)" }),
            /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: re, className: "hr-btn-primary text-xs", children: [
              /* @__PURE__ */ u.jsx(Qr, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsx("span", { children: "Thử lại đồng bộ" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("ul", { className: "divide-y divide-slate-100 text-sm", children: o.handoffs.map((j) => /* @__PURE__ */ u.jsxs("li", { className: "flex flex-wrap items-center justify-between gap-3 py-3.5", children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsx("p", { className: "font-bold text-slate-900", children: j.title }),
            /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-xs text-slate-500", children: [
              j.target,
              " · ",
              j.eventType,
              " · ",
              j.key,
              " · v",
              o.version
            ] })
          ] }),
          j.status === "confirmed" ? /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800", children: "Đã đồng bộ đúng mốc" }) : j.status === "failed" ? /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800", children: "Lỗi kết nối · Có thể thử lại" }) : /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900", children: "Chờ đến mốc hiệu lực" })
        ] }, j.id)) })
      ] }),
      V === "audit" && /* @__PURE__ */ u.jsx("div", { role: "tabpanel", "aria-labelledby": "tab-audit", tabIndex: 0, className: "p-5", children: /* @__PURE__ */ u.jsx("ol", { className: "space-y-3.5 text-xs", children: [...o.audits].reverse().map((j, D) => /* @__PURE__ */ u.jsxs("li", { className: "border-l-2 border-indigo-400 pl-3.5", children: [
        /* @__PURE__ */ u.jsxs("p", { className: "font-bold text-slate-900", children: [
          j.action,
          " ",
          /* @__PURE__ */ u.jsxs("span", { className: "hr-mono font-normal text-slate-500", children: [
            "(v",
            j.v,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("p", { className: "text-slate-600", children: j.detail })
      ] }, `${j.action}-${j.v}-${D}`)) }) })
    ] }),
    /* @__PURE__ */ u.jsxs(
      hn,
      {
        open: ue,
        onClose: () => R(!1),
        titleId: "mock-revoke-title",
        title: "Xác nhận thu hồi quyền truy cập đúng mốc",
        children: [
          /* @__PURE__ */ u.jsx("p", { className: "mt-2 text-sm leading-relaxed text-slate-600", children: K.unreturned > 0 ? `Nhân viên ${o.name} vẫn còn ${K.unreturned} tài sản chưa hoàn trả. Hệ thống vẫn tiến hành thu hồi quyền truy cập đúng mốc đã duyệt và tách riêng biên bản đối soát tài sản, đồng thời giữ nguyên toàn bộ lịch sử công tác.` : `Xác nhận thu hồi quyền truy cập ERP.Core cho ${o.name} đúng mốc hiệu lực và chuyển hồ sơ sang lưu trữ bất biến.` }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950", children: "Chế độ dữ liệu xem trước — thay đổi chỉ lưu tạm trên phiên trình duyệt hiện tại." }),
          /* @__PURE__ */ u.jsxs("div", { className: "mt-5 flex justify-end gap-2.5", children: [
            /* @__PURE__ */ u.jsx("button", { type: "button", autoFocus: !0, onClick: () => R(!1), className: "hr-btn-secondary", children: "Hủy bỏ" }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: ge, className: "inline-flex min-h-[42px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700", children: "Xác nhận thu hồi quyền" })
          ] })
        ]
      }
    )
  ] });
}
const di = {
  khoi: {
    file: "cv_le_minh_khoi_v4.pdf",
    version: 4,
    consent: "granted",
    label: "Lê Minh Khôi · CV Tiếng Việt",
    blocks: [
      { id: "s1", meta: "Trang 1 · Dòng 12–16 · Kinh nghiệm cốt lõi", before: "Hơn 3 năm phát triển hệ thống ERP trên ", mark: "PHP 8.3 và Laravel modular monolith", after: ", thiết kế kiểm soát truy cập RBAC theo phòng ban.", tone: "indigo" },
      { id: "s2", meta: "Trang 1 · Dòng 20–23 · Kiến trúc dữ liệu", before: "Triển khai đồng bộ sự kiện liên phân hệ qua mẫu ", mark: "Transactional Outbox & Idempotency Key", after: " trên MySQL và PostgreSQL.", tone: "indigo" },
      { id: "s4", meta: "Trang 1 · Dòng 29 · Công cụ nội bộ", before: "Vận hành script đóng gói bằng công cụ riêng ", mark: "NovaFlow Internal CLI", after: " của nhóm dự án cũ.", tone: "slate" },
      { id: "s3", meta: "Trang 2 · Dòng 08 · Mục tiêu học tập", before: "Định hướng quý tới đăng ký khóa container vì hiện tại ", mark: "chưa học Docker và Kubernetes", after: ".", tone: "amber" }
    ],
    suggestions: [
      { id: "s1", name: "Laravel Framework", code: "SKL-PHP-LARAVEL", confidence: 0.94, kind: "proposed", evidence: "Trang 1, dòng 13: “...PHP 8.3 và Laravel modular monolith...”", reason: "" },
      { id: "s2", name: "Transactional Outbox & Idempotency", code: "SKL-ARCH-OUTBOX", confidence: 0.89, kind: "proposed", evidence: "Trang 1, dòng 21: “...Transactional Outbox & Idempotency Key...”", reason: "" },
      { id: "s3", name: "Docker & Kubernetes (Phủ định)", code: "CHUA-DU-CAN-CU", confidence: 0.18, kind: "abstained", evidence: "Trang 2, dòng 08: “...hiện tại chưa học Docker và Kubernetes.”", note: "Phát hiện ngữ cảnh phủ định “chưa học” — hệ thống tự giữ lại và khóa xác nhận tự động." },
      { id: "s4", name: "“NovaFlow Internal CLI”", code: "NGOAI-DANH-MUC", confidence: 0.41, kind: "unknown", evidence: "Trang 1, dòng 29: “...NovaFlow Internal CLI...”", note: "Không khớp mã trong từ điển kỹ năng chuẩn v2026.1 — cần ánh xạ thủ công nếu phù hợp." }
    ]
  },
  vy: {
    file: "cv_bilingual_nguyen_thao_vy_v3.pdf",
    version: 3,
    consent: "granted",
    label: "Nguyễn Thảo Vy · CV Song ngữ Anh – Việt",
    blocks: [
      { id: "s1", meta: "Trang 1 · Kinh nghiệm chính", before: "Led backend team building ", mark: "RESTful API & RBAC Security Policies", after: " cho hệ thống ERP đa CSDL.", tone: "indigo" },
      { id: "s2", meta: "Trang 1 · Cơ sở dữ liệu", before: "Optimized multi-DBMS migrations across ", mark: "MySQL 8, PostgreSQL 15 & SQL Server", after: " with zero downtime.", tone: "indigo" },
      { id: "s3", meta: "Trang 2 · Thực thể trùng tên viết tắt", before: "Previously interned at ", mark: "GO Logistics Corp (Công ty vận tải GO)", after: " as business analyst.", tone: "amber" }
    ],
    suggestions: [
      { id: "s1", name: "Kiểm soát truy cập RBAC & API Security", code: "SKL-SEC-RBAC", confidence: 0.93, kind: "proposed", evidence: "Trang 1: “...RESTful API & RBAC Security Policies...”", reason: "" },
      { id: "s2", name: "Quản trị & Tối ưu Đa CSDL (Multi-DBMS)", code: "SKL-DATA-MULTIDB", confidence: 0.91, kind: "proposed", evidence: "Trang 1: “...MySQL 8, PostgreSQL 15 & SQL Server...”", reason: "" },
      { id: "s3", name: "Ngôn ngữ Go (Trùng tên doanh nghiệp)", code: "CHUA-DU-CAN-CU", confidence: 0.22, kind: "abstained", evidence: "Trang 2: “...interned at GO Logistics Corp...”", note: "Phân biệt tên doanh nghiệp “GO Logistics” với ngôn ngữ lập trình Go — hệ thống chủ động không đề xuất." }
    ]
  },
  huy: {
    file: "cv_do_gia_huy_v1.pdf",
    version: 1,
    consent: "missing",
    label: "Đỗ Gia Huy · Chưa đồng ý xử lý CV",
    blocks: [],
    suggestions: []
  }
}, w0 = [
  { name: "PHP 8.3", code: "SKL-PHP-CORE", by: "Chủ hồ sơ · Khai báo thủ công" },
  { name: "SQL & Thiết kế CSDL quan hệ", code: "SKL-DATA-SQL", by: "HR Specialist · Chứng chỉ xác minh" }
], Ur = [
  ["SKL-PHP-LARAVEL", "Laravel Framework"],
  ["SKL-ARCH-MODULAR", "Kiến trúc Modular Monolith"],
  ["SKL-ARCH-OUTBOX", "Transactional Outbox & Idempotency"],
  ["SKL-SEC-RBAC", "Kiểm soát truy cập RBAC/Policy"],
  ["SKL-DATA-MULTIDB", "Quản trị & Tối ưu Đa CSDL"]
];
function G0({ initialContext: N = {}, onLogAudit: E, onNotify: q }) {
  const [o, U] = Y.useState("khoi"), [V, le] = Y.useState("granted"), [$, M] = Y.useState(
    "Đã xác nhận đồng ý xử lý CV · Sẵn sàng đối chiếu (Phiên bản nguồn v4 · Hoàn tất phân tích)"
  ), [ue, R] = Y.useState(!1), [x, k] = Y.useState(null), [K, he] = Y.useState(() => structuredClone(di.khoi.suggestions)), [ce, w] = Y.useState(() => structuredClone(w0)), [A, C] = Y.useState(null), [re, ge] = Y.useState(`${Ur[0][0]}|${Ur[0][1]}`), [ye, j] = Y.useState(null), [D, H] = Y.useState(""), F = di[o], De = (p) => {
    const Z = di[p];
    U(p), he(structuredClone(Z.suggestions)), k(null), ke(Z.consent, Z.file, Z.version);
  }, ke = (p, Z = F.file, _ = F.version) => {
    le(p), R(!1);
    const ie = {
      granted: `Đã xác nhận đồng ý xử lý · Tệp ${Z} (Phiên bản v${_}) đã sẵn sàng đối chiếu.`,
      missing: `Không thể phân tích: Tệp ${Z} chưa được nhân viên xác nhận đồng ý xử lý tự động.`,
      revoked: `Quyền xử lý đối với ${Z} đã bị thu hồi: toàn bộ đề xuất cũ đã hết hiệu lực, hồ sơ kỹ năng chính thức giữ nguyên.`,
      model_down: "Dịch vụ phân tích nội bộ tạm thời không phản hồi (503). Hồ sơ nhân sự gốc vẫn hoạt động bình thường."
    };
    M(ie[p] || ie.granted);
  }, Be = () => {
    V === "granted" && (R(!0), M(`Đang phân tích ${F.file}: kiểm tra quyền đồng ý → trích đoạn kỹ năng → đối chiếu từ điển v2026.1...`), setTimeout(() => {
      R(!1), k("s1"), M(`Đã hoàn tất phân tích ${F.file} (Phiên bản nguồn v${F.version}).`), E == null || E("skill.analysis.completed", F.file, `Phiên bản nguồn v${F.version} · Chờ nhân sự kiểm duyệt`);
    }, 400));
  }, Te = (p, Z, _) => {
    const ie = K.find((f) => f.id === p);
    if (!ie) return;
    const oe = Z || ie.code, Qe = _ || ie.name;
    he(
      (f) => f.map((O) => O.id === p ? { ...O, code: oe, name: Qe, kind: "accepted" } : O)
    ), w((f) => f.some((O) => O.code === oe) ? f : [{ name: Qe, code: oe, by: `Bạn xác nhận (${F.file} · v${F.version})` }, ...f]), M(`Đã xác nhận "${Qe}" (${oe}) vào Hồ sơ kỹ năng chính thức.`), E == null || E("skill.suggestion.accepted", oe, `Đưa "${Qe}" vào emp_employee_skills`), q == null || q(`Đã xác nhận kỹ năng ${Qe} (${oe}) vào hồ sơ chính thức.`);
  }, vt = () => {
    const p = D.trim() || "Không phản ánh đúng năng lực thực tế", Z = K.find((_) => _.id === ye);
    he(
      (_) => _.map((ie) => ie.id === ye ? { ...ie, kind: "rejected", reason: p } : ie)
    ), j(null), H(""), M(`Đã từ chối đề xuất "${(Z == null ? void 0 : Z.name) ?? ""}" kèm lý do kiểm toán (không ghi vào hồ sơ chính thức).`), E == null || E("skill.suggestion.rejected", (Z == null ? void 0 : Z.code) || "skill", `Lý do: ${p}`);
  }, _e = () => {
    U("khoi"), he(structuredClone(di.khoi.suggestions)), w(structuredClone(w0)), le("granted"), k(null), R(!1), M("Đã khôi phục dữ liệu đối chiếu kỹ năng về trạng thái ban đầu.");
  }, B = K.filter((p) => p.kind === "proposed").length, I = ue ? "border-indigo-200 bg-indigo-50 text-indigo-950" : V === "granted" ? "border-emerald-200 bg-emerald-50/90 text-emerald-950" : V === "missing" ? "border-rose-300 bg-rose-50 text-rose-950" : V === "revoked" ? "border-amber-300 bg-amber-50 text-amber-950" : "border-slate-300 bg-slate-100 text-slate-900";
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero !border-t-violet-600", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-900", children: "Phân tích kỹ năng" }),
            /* @__PURE__ */ u.jsx("span", { className: "rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800", children: "Cần nhân sự xác nhận" }),
            N.actorName && /* @__PURE__ */ u.jsxs("span", { className: "rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600", children: [
              "Người duyệt: ",
              N.actorName
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("h1", { className: "text-2xl font-extrabold tracking-tight text-slate-900", children: "Phân tích & chuẩn hóa kỹ năng từ hồ sơ CV" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Chọn hồ sơ CV",
              value: o,
              onChange: (p) => De(p.target.value),
              className: "min-h-[42px] rounded-lg border border-indigo-300 bg-white px-3 py-2 text-xs font-bold text-indigo-950 shadow-sm",
              children: Object.entries(di).map(([p, Z]) => /* @__PURE__ */ u.jsx("option", { value: p, children: Z.label }, p))
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              id: "mock-consent-state",
              "aria-label": "Trạng thái quyền xử lý CV",
              value: V,
              onChange: (p) => ke(p.target.value),
              className: "min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm",
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "granted", children: "Đã đồng ý xử lý" }),
                /* @__PURE__ */ u.jsx("option", { value: "missing", children: "Chưa đồng ý xử lý" }),
                /* @__PURE__ */ u.jsx("option", { value: "revoked", children: "Đã thu hồi đồng ý" }),
                /* @__PURE__ */ u.jsx("option", { value: "model_down", children: "Dịch vụ phân tích gián đoạn" })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: Be, className: "hr-btn-primary text-xs", children: [
            /* @__PURE__ */ u.jsx(Qr, { className: `h-3.5 w-3.5 ${ue ? "animate-spin" : ""}`, "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsx("span", { children: "Phân tích lại" })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: _e, className: "hr-btn-secondary text-xs", children: [
            /* @__PURE__ */ u.jsx(fi, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsx("span", { children: "Đặt lại" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: `mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs ${I}`, children: [
        /* @__PURE__ */ u.jsx("span", { className: "font-semibold", children: $ }),
        /* @__PURE__ */ u.jsx("span", { className: "text-[11px] opacity-80", children: "Từ điển v2026.1" })
      ] })
    ] }),
    V !== "granted" ? /* @__PURE__ */ u.jsxs("div", { className: "hr-card flex flex-col items-center justify-center border-rose-200 bg-rose-50/40 p-10 text-center", children: [
      /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700", children: /* @__PURE__ */ u.jsx(Vr, { className: "h-6 w-6", "aria-hidden": "true" }) }),
      /* @__PURE__ */ u.jsx("h2", { className: "mt-3 text-base font-extrabold text-slate-900", children: "Đã chặn hiển thị & công bố kết quả AI theo quy tắc bảo mật" }),
      /* @__PURE__ */ u.jsx("p", { className: "mt-1 max-w-lg text-xs text-slate-600", children: $ })
    ] }) : /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("section", { "aria-labelledby": "cv-preview-heading", className: "hr-card flex flex-col overflow-hidden lg:col-span-4", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700", children: /* @__PURE__ */ u.jsx(U0, { className: "h-4 w-4", "aria-hidden": "true" }) }),
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsx("h2", { id: "cv-preview-heading", className: "text-xs font-bold text-slate-900", children: F.file }),
              /* @__PURE__ */ u.jsxs("p", { className: "hr-mono text-[11px] text-slate-500", children: [
                "source_version=",
                F.version,
                " · consent=granted"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("span", { className: "rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800", children: "Private Disk" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "space-y-3.5 p-4 text-xs leading-relaxed text-slate-700", children: F.blocks.map((p) => /* @__PURE__ */ u.jsxs("div", { className: `rounded-lg border p-3 ${p.tone === "amber" ? "border-amber-200/80 bg-amber-50/40" : "border-slate-100 bg-slate-50/70"}`, children: [
          /* @__PURE__ */ u.jsx("p", { className: `hr-mono text-[10px] font-bold uppercase ${p.tone === "amber" ? "text-amber-700" : "text-slate-400"}`, children: p.meta }),
          /* @__PURE__ */ u.jsxs("p", { className: "mt-1", children: [
            p.before,
            /* @__PURE__ */ u.jsx("mark", { className: `rounded px-1 py-0.5 font-semibold transition-all ${p.tone === "amber" ? "bg-amber-200/80 text-amber-950" : p.tone === "slate" ? "bg-slate-200 text-slate-900" : "bg-indigo-100 text-indigo-950"} ${x === p.id ? "ring-2 ring-indigo-600" : ""}`, children: p.mark }),
            p.after
          ] })
        ] }, p.id)) })
      ] }),
      /* @__PURE__ */ u.jsxs("section", { "aria-labelledby": "ai-suggestions-heading", className: "space-y-3 lg:col-span-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between px-1", children: [
          /* @__PURE__ */ u.jsxs("h2", { id: "ai-suggestions-heading", className: "text-sm font-extrabold text-slate-900", children: [
            "Đề xuất chờ duyệt (",
            B,
            ")"
          ] }),
          /* @__PURE__ */ u.jsx("span", { className: "hr-mono text-[11px] text-slate-500", children: "taxonomy=v2026.1" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "space-y-3", children: K.map((p) => {
          const Z = Math.round(p.confidence * 100), _ = p.kind === "accepted" ? "border-emerald-200 bg-emerald-50/40" : p.kind === "rejected" ? "border-rose-200 bg-rose-50/30 opacity-80" : p.kind === "abstained" ? "border-amber-200 bg-amber-50/40" : "border-slate-200 bg-white";
          return /* @__PURE__ */ u.jsxs("article", { className: `hr-card ${_} p-4 transition-colors`, children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                  /* @__PURE__ */ u.jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: p.name }),
                  /* @__PURE__ */ u.jsx("span", { className: "hr-mono rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-indigo-800", children: p.code })
                ] }),
                p.kind === "proposed" && /* @__PURE__ */ u.jsx("span", { className: "inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-900", children: "Đề xuất · Chờ xác nhận" }),
                p.kind === "accepted" && /* @__PURE__ */ u.jsx("span", { className: "inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900", children: "Đã xác nhận vào hồ sơ" }),
                p.kind === "rejected" && /* @__PURE__ */ u.jsx("span", { className: "inline-block rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-900", children: "Đã từ chối" }),
                p.kind === "abstained" && /* @__PURE__ */ u.jsx("span", { className: "inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900", children: "Giữ lại · Không tự đề xuất" }),
                p.kind === "unknown" && /* @__PURE__ */ u.jsx("span", { className: "inline-block rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-800", children: "Ngoài danh mục chuẩn" })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "w-20 text-right", children: [
                /* @__PURE__ */ u.jsxs("span", { className: `hr-mono text-xs font-extrabold ${Z >= 80 ? "text-emerald-700" : "text-amber-700"}`, children: [
                  Z,
                  "%"
                ] }),
                /* @__PURE__ */ u.jsx("div", { className: "mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("div", { className: `h-full rounded-full ${Z >= 80 ? "bg-emerald-500" : "bg-amber-500"}`, style: { width: `${Z}%` } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                onClick: () => k(p.id),
                className: "mt-2.5 w-full cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40",
                children: [
                  /* @__PURE__ */ u.jsx("strong", { className: "text-slate-900", children: "Soi bằng chứng CV:" }),
                  " ",
                  p.evidence
                ]
              }
            ),
            p.note && /* @__PURE__ */ u.jsx("p", { className: "mt-2 text-xs text-slate-600", children: p.note }),
            p.kind === "rejected" && p.reason && /* @__PURE__ */ u.jsxs("p", { className: "mt-2 text-xs font-medium text-rose-800", children: [
              "Lý do từ chối: ",
              p.reason
            ] }),
            p.kind === "proposed" && /* @__PURE__ */ u.jsxs("div", { className: "mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
                j(p.id), H("");
              }, className: "min-h-[36px] cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800 hover:bg-rose-100", children: "Từ chối" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(p.id), className: "hr-btn-secondary min-h-[36px] px-3 py-1 text-xs", children: "Chỉnh mã chuẩn" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Te(p.id), className: "min-h-[36px] cursor-pointer rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700", children: "Chấp nhận" })
            ] }),
            p.kind === "unknown" && /* @__PURE__ */ u.jsx("div", { className: "mt-3 flex justify-end border-t border-slate-100 pt-3", children: /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(p.id), className: "hr-btn-secondary min-h-[36px] px-3 py-1 text-xs", children: "Ánh xạ thủ công sang mã chuẩn" }) })
          ] }, p.id);
        }) })
      ] }),
      /* @__PURE__ */ u.jsx("aside", { className: "space-y-4 lg:col-span-3", children: /* @__PURE__ */ u.jsxs("section", { "aria-labelledby": "official-skills-heading", className: "hr-card p-5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ u.jsx("h2", { id: "official-skills-heading", className: "text-sm font-extrabold text-slate-900", children: "Hồ sơ chính thức" }),
          /* @__PURE__ */ u.jsx("span", { className: "hr-mono rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800", children: ce.length })
        ] }),
        /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-xs text-slate-500", children: "Chỉ ghi nhận kỹ năng đã có người xác nhận (tách bạch khỏi gợi ý AI)." }),
        /* @__PURE__ */ u.jsx("ul", { className: "mt-4 divide-y divide-slate-100 text-sm", children: ce.map((p) => /* @__PURE__ */ u.jsxs("li", { className: "py-2.5", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-1.5 font-bold text-slate-900", children: [
              /* @__PURE__ */ u.jsx(mn, { className: "h-3.5 w-3.5 shrink-0 text-emerald-600", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsx("span", { children: p.name })
            ] }),
            /* @__PURE__ */ u.jsx("span", { className: "hr-mono rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-800", children: p.code })
          ] }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-0.5 text-[11px] text-slate-500", children: p.by })
        ] }, p.code)) })
      ] }) })
    ] }),
    /* @__PURE__ */ u.jsxs(hn, { open: !!A, onClose: () => C(null), titleId: "edit-skill-title", title: "Chỉnh mã kỹ năng chuẩn trước khi xác nhận", children: [
      /* @__PURE__ */ u.jsxs("p", { className: "mt-1 text-xs text-slate-600", children: [
        "Ánh xạ lại gợi ý sang đúng mã trong từ điển ",
        /* @__PURE__ */ u.jsx("span", { className: "hr-mono", children: "taxonomy v2026.1" }),
        "."
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "mt-4 space-y-3", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("label", { htmlFor: "mock-taxonomy-select", className: "mb-1 block text-xs font-semibold text-slate-700", children: "Chọn mã kỹ năng chuẩn" }),
          /* @__PURE__ */ u.jsx("select", { id: "mock-taxonomy-select", value: re, onChange: (p) => ge(p.target.value), className: "min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900", children: Ur.map(([p, Z]) => /* @__PURE__ */ u.jsxs("option", { value: `${p}|${Z}`, children: [
            p,
            " — ",
            Z
          ] }, p)) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(null), className: "hr-btn-secondary", children: "Hủy" }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                const [p, Z] = re.split("|"), _ = A;
                C(null), _ && Te(_, p, Z);
              },
              className: "hr-btn-primary",
              children: "Cập nhật & Xác nhận"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs(hn, { open: !!ye, onClose: () => j(null), titleId: "reject-skill-title", title: "Từ chối đề xuất kỹ năng", children: [
      /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-xs text-slate-600", children: "Lưu lý do từ chối để đối soát; kỹ năng bị từ chối tuyệt đối không ghi vào hồ sơ chính thức." }),
      /* @__PURE__ */ u.jsxs("div", { className: "mt-4 space-y-3", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsxs("label", { htmlFor: "mock-reject-skill-reason", className: "mb-1 block text-xs font-semibold text-slate-700", children: [
            "Lý do từ chối ",
            /* @__PURE__ */ u.jsx("span", { className: "text-rose-600", children: "*" })
          ] }),
          /* @__PURE__ */ u.jsx("textarea", { id: "mock-reject-skill-reason", rows: 3, value: D, onChange: (p) => H(p.target.value), placeholder: "VD: Chỉ tham gia review tài liệu, chưa trực tiếp triển khai...", className: "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => j(null), className: "hr-btn-secondary", children: "Đóng" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: vt, className: "inline-flex min-h-[42px] cursor-pointer items-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700", children: "Xác nhận từ chối" })
        ] })
      ] })
    ] })
  ] });
}
const vp = [
  {
    code: "CRS-ARCH-201",
    goal: "arch",
    title: "Thiết kế Modular Monolith & Hàng đợi giao dịch (Transactional Outbox)",
    targetSkill: "Kiến trúc phân tán",
    prereq: "PHP 8.3 (Đạt) · Laravel Core (Đạt)",
    match: 96,
    duration: "12 giờ · Đang mở đăng ký",
    reason: "Bù trực tiếp khoảng trống kỹ năng đồng bộ sự kiện liên phân hệ theo mục tiêu Kiến trúc phân tán."
  },
  {
    code: "CRS-SEC-105",
    goal: "sec",
    title: "Kiểm soát truy cập RBAC/Policy & Bảo vệ dữ liệu nhạy cảm (PII)",
    targetSkill: "Bảo mật & PII",
    prereq: "PHP 8.3 (Đạt)",
    match: 92,
    duration: "8 giờ · Đang mở đăng ký",
    reason: "Củng cố trực tiếp kỹ thuật tách quyền PII, chống IDOR và kiểm toán truy cập tài liệu riêng tư."
  },
  {
    code: "CRS-DB-210",
    goal: "db",
    title: "Tối ưu truy vấn & Khóa đồng thời trên MySQL, PostgreSQL, SQL Server",
    targetSkill: "Tối ưu đa CSDL",
    prereq: "SQL & DB Design (Đạt)",
    match: 89,
    duration: "10 giờ · Đang mở đăng ký",
    reason: "Đáp ứng mục tiêu vận hành đa hệ quản trị CSDL, xử lý khóa bi quan/lạc quan và hiệu lực thời gian."
  },
  {
    code: "CRS-ARCH-240",
    goal: "arch",
    title: "Thiết kế API Idempotency & Đối soát trạng thái bất đồng bộ",
    targetSkill: "Kiến trúc phân tán",
    prereq: "PHP 8.3 (Đạt) · SQL & DB Design (Đạt)",
    match: 85,
    duration: "6 giờ · Đang mở đăng ký",
    reason: "Nâng cao năng lực chống ghi trùng khi client/worker retry trên môi trường phân tán."
  }
], yp = [
  { id: "arch", label: "Kiến trúc phân tán" },
  { id: "sec", label: "Bảo mật & PII" },
  { id: "db", label: "Tối ưu đa CSDL" }
];
function K0({ initialContext: N = {} }) {
  const [E, q] = Y.useState("ready"), [o, U] = Y.useState(() => /* @__PURE__ */ new Set(["arch", "sec", "db"])), [V, le] = Y.useState([]), [$, M] = Y.useState(() => /* @__PURE__ */ new Set()), [ue, R] = Y.useState(""), x = Y.useMemo(
    () => vp.filter((A) => o.has(A.goal) && !$.has(A.code)).slice(0, 5),
    [o, $]
  ), k = (A) => {
    U((C) => {
      const re = new Set(C);
      return re.has(A) ? re.delete(A) : re.add(A), re;
    });
  }, K = (A) => {
    V.some((C) => C.code === A.code) || V.length >= 5 || (le((C) => [...C, A]), R(`Đã thêm "${A.code}" vào kế hoạch học tập tự nguyện (không tự động ghi danh).`));
  }, he = (A) => {
    le((C) => C.filter((re) => re.code !== A));
  }, ce = (A) => {
    M((C) => new Set(C).add(A)), he(A), R(`Đã ẩn khóa học ${A} khỏi danh sách gợi ý.`);
  }, w = () => {
    q("ready"), U(/* @__PURE__ */ new Set(["arch", "sec", "db"])), le([]), M(/* @__PURE__ */ new Set()), R("Đã khôi phục danh sách gợi ý khóa học về trạng thái ban đầu.");
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ u.jsx("header", { className: "hr-hero !border-t-orange-500", children: /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-900", children: "Đào tạo & Phát triển" }),
          /* @__PURE__ */ u.jsx("span", { className: "rounded-full border border-indigo-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-indigo-700", children: "Tối đa 5 gợi ý · Tự nguyện" }),
          N.actorName && /* @__PURE__ */ u.jsxs("span", { className: "rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600", children: [
            "Nhân sự: ",
            N.actorName
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("h1", { className: "text-2xl font-extrabold tracking-tight text-slate-900", children: "Gợi ý lộ trình đào tạo nội bộ" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ u.jsx("label", { htmlFor: "mock-training-state", className: "sr-only", children: "Chế độ xem điều kiện hồ sơ" }),
        /* @__PURE__ */ u.jsxs(
          "select",
          {
            id: "mock-training-state",
            value: E,
            onChange: (A) => q(A.target.value),
            className: "min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm",
            children: [
              /* @__PURE__ */ u.jsx("option", { value: "ready", children: "Đủ điều kiện (Xếp hạng theo mục tiêu chọn)" }),
              /* @__PURE__ */ u.jsx("option", { value: "no_skills", children: "Chưa có kỹ năng xác nhận" }),
              /* @__PURE__ */ u.jsx("option", { value: "no_match", children: "Không có khóa khớp tiên quyết" }),
              /* @__PURE__ */ u.jsx("option", { value: "opt_out", children: "Ẩn lịch sử tương tác (Opt-out)" })
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: w, className: "hr-btn-secondary text-xs", children: [
          /* @__PURE__ */ u.jsx(fi, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx("span", { children: "Đặt lại" })
        ] })
      ] })
    ] }) }),
    ue && /* @__PURE__ */ u.jsxs("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-950", children: [
      /* @__PURE__ */ u.jsx(mn, { className: "h-4 w-4 shrink-0 text-indigo-600", "aria-hidden": "true" }),
      /* @__PURE__ */ u.jsx("span", { children: ue })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-6 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("aside", { className: "space-y-4 lg:col-span-4", children: [
        /* @__PURE__ */ u.jsxs("section", { "aria-labelledby": "goal-context-heading", className: "hr-card space-y-4 p-5", children: [
          /* @__PURE__ */ u.jsx("h2", { id: "goal-context-heading", className: "text-sm font-extrabold text-slate-900", children: "1. Hồ sơ đầu vào & Mục tiêu tự chọn" }),
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-500", children: "Kỹ năng chính thức đã xác minh" }),
            /* @__PURE__ */ u.jsxs("div", { className: "mt-2 flex flex-wrap gap-1.5", children: [
              /* @__PURE__ */ u.jsx("span", { className: "inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900", children: "✓ PHP 8.3" }),
              /* @__PURE__ */ u.jsx("span", { className: "inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900", children: "✓ SQL & DB Design" }),
              /* @__PURE__ */ u.jsx("span", { className: "inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900", children: "✓ Laravel Core" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsx("p", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-500", children: "Chọn mục tiêu phát triển (nhấn để lọc)" }),
            /* @__PURE__ */ u.jsx("div", { className: "mt-2 flex flex-wrap gap-2", children: yp.map((A) => {
              const C = o.has(A.id);
              return /* @__PURE__ */ u.jsx(
                "button",
                {
                  type: "button",
                  "aria-pressed": C,
                  onClick: () => k(A.id),
                  className: `cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${C ? "border-indigo-600 bg-indigo-600 text-white shadow-sm" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`,
                  children: A.label
                },
                A.id
              );
            }) })
          ] }),
          /* @__PURE__ */ u.jsxs("details", { className: "hr-disclosure bg-slate-50/70", children: [
            /* @__PURE__ */ u.jsx("summary", { children: "Đã lọc bỏ 3 khóa không đủ điều kiện" }),
            /* @__PURE__ */ u.jsxs("ul", { className: "space-y-1.5 border-t border-slate-200 px-3.5 py-2.5 text-xs text-slate-600", children: [
              /* @__PURE__ */ u.jsxs("li", { children: [
                /* @__PURE__ */ u.jsx("span", { className: "font-semibold text-rose-700", children: "[Ngừng mở]" }),
                " CRS-LEG-090 — Quản trị Monolith cũ"
              ] }),
              /* @__PURE__ */ u.jsxs("li", { children: [
                /* @__PURE__ */ u.jsx("span", { className: "font-semibold text-rose-700", children: "[Đã đóng kỳ]" }),
                " CRS-OPS-101 — Vận hành On-Prem đợt 2025"
              ] }),
              /* @__PURE__ */ u.jsxs("li", { children: [
                /* @__PURE__ */ u.jsx("span", { className: "font-semibold text-amber-800", children: "[Thiếu tiên quyết]" }),
                " CRS-K8S-302 — Yêu cầu chứng chỉ Docker cơ bản"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("section", { "aria-labelledby": "voluntary-plan-heading", className: "hr-card border-indigo-200 p-5", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ u.jsxs("h2", { id: "voluntary-plan-heading", className: "flex items-center gap-1.5 text-sm font-extrabold text-slate-900", children: [
              /* @__PURE__ */ u.jsx(ap, { className: "h-4 w-4 text-indigo-600", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsx("span", { children: "2. Kế hoạch tự nguyện" })
            ] }),
            /* @__PURE__ */ u.jsxs("span", { className: "hr-mono rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800", children: [
              V.length,
              "/5"
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-xs text-slate-500", children: "Danh sách lưu nháp cá nhân — không tự động đăng ký lớp hay sửa lịch công tác." }),
          /* @__PURE__ */ u.jsx("ul", { className: "mt-3 divide-y divide-slate-100 text-xs", children: V.length === 0 ? /* @__PURE__ */ u.jsx("li", { className: "py-4 text-center text-slate-400", children: "Chưa chọn khóa học nào. Nhấn “Thêm vào kế hoạch” ở danh sách bên phải." }) : V.map((A) => /* @__PURE__ */ u.jsxs("li", { className: "flex items-center justify-between gap-2 py-2.5", children: [
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-[11px] font-bold text-indigo-700", children: A.code }),
              /* @__PURE__ */ u.jsx("p", { className: "font-semibold text-slate-900", children: A.title })
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => he(A.code), className: "cursor-pointer rounded-md p-1 text-rose-700 hover:bg-rose-50", "aria-label": `Gỡ ${A.code}`, children: /* @__PURE__ */ u.jsx(Y0, { className: "h-4 w-4", "aria-hidden": "true" }) })
          ] }, A.code)) })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("section", { "aria-labelledby": "rec-list-heading", className: "space-y-4 lg:col-span-8", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 px-1", children: [
          /* @__PURE__ */ u.jsxs("h2", { id: "rec-list-heading", className: "text-base font-extrabold text-slate-900", children: [
            "Khóa học đề xuất phù hợp nhất (",
            E === "no_skills" || E === "no_match" ? 0 : x.length,
            " / tối đa 5)"
          ] }),
          /* @__PURE__ */ u.jsx("span", { className: "text-xs text-slate-500", children: "Tối đa 5 khóa phù hợp nhất" })
        ] }),
        E === "no_skills" && /* @__PURE__ */ u.jsxs("div", { role: "status", className: "hr-card border-amber-200 bg-amber-50 p-6 text-sm text-amber-950", children: [
          /* @__PURE__ */ u.jsx("p", { className: "font-extrabold", children: "Chưa có dữ liệu kỹ năng chính thức" }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-xs", children: "Hồ sơ hiện chưa có kỹ năng nào được xác nhận. Hãy xác nhận kỹ năng tại mục Phân tích kỹ năng trước khi xem gợi ý khóa học." })
        ] }),
        E !== "no_skills" && (E === "no_match" || x.length === 0) && /* @__PURE__ */ u.jsxs("div", { role: "status", className: "hr-card border-amber-200 bg-amber-50 p-6 text-sm text-amber-950", children: [
          /* @__PURE__ */ u.jsx("p", { className: "font-extrabold", children: "Chưa tìm thấy khóa học phù hợp" }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-1 text-xs", children: "Sau khi lọc các khóa đã ngừng mở và điều kiện tiên quyết theo mục tiêu đã chọn, hiện chưa có khóa học nào phù hợp để đề xuất." })
        ] }),
        E === "opt_out" && x.length > 0 && /* @__PURE__ */ u.jsxs("div", { role: "status", className: "hr-card border-amber-200 bg-amber-50 p-4 text-xs text-amber-950", children: [
          /* @__PURE__ */ u.jsx("p", { className: "font-bold", children: "Chế độ Opt-out hành vi đang bật" }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-0.5", children: "Xếp hạng bên dưới chỉ dựa thuần túy trên kỹ năng đã xác nhận + mục tiêu tự chọn, hoàn toàn không đọc lịch sử lượt xem đào tạo trước đó." })
        ] }),
        E !== "no_skills" && E !== "no_match" && x.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "space-y-3.5", children: x.map((A, C) => {
          const re = V.some((ge) => ge.code === A.code);
          return /* @__PURE__ */ u.jsxs("article", { className: "hr-card p-5 transition-shadow hover:shadow-md", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
                  /* @__PURE__ */ u.jsxs("span", { className: "inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-extrabold text-white", children: [
                    "#",
                    C + 1
                  ] }),
                  /* @__PURE__ */ u.jsx("span", { className: "hr-mono rounded bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-800", children: A.code }),
                  /* @__PURE__ */ u.jsx("span", { className: "rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800", children: A.duration })
                ] }),
                /* @__PURE__ */ u.jsx("h3", { className: "text-base font-extrabold text-slate-900", children: A.title })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "w-24 text-right", children: [
                /* @__PURE__ */ u.jsx("span", { className: "block text-[10px] font-bold uppercase text-slate-400", children: "Độ khớp" }),
                /* @__PURE__ */ u.jsxs("span", { className: "hr-mono text-sm font-extrabold text-indigo-700", children: [
                  A.match,
                  "%"
                ] }),
                /* @__PURE__ */ u.jsx("div", { className: "mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("div", { className: "h-full rounded-full bg-indigo-600", style: { width: `${A.match}%` } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("dl", { className: "mt-3.5 grid gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs sm:grid-cols-2", children: [
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("dt", { className: "font-semibold text-slate-500", children: "Mục tiêu bù đắp" }),
                /* @__PURE__ */ u.jsx("dd", { className: "mt-0.5 font-bold text-slate-900", children: A.targetSkill })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsx("dt", { className: "font-semibold text-slate-500", children: "Điều kiện tiên quyết" }),
                /* @__PURE__ */ u.jsxs("dd", { className: "mt-0.5 font-semibold text-emerald-800", children: [
                  "✓ ",
                  A.prereq
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "sm:col-span-2", children: [
                /* @__PURE__ */ u.jsx("dt", { className: "font-semibold text-slate-500", children: "Giải thích lý do đề xuất" }),
                /* @__PURE__ */ u.jsx("dd", { className: "mt-0.5 text-slate-700", children: A.reason })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3", children: [
              /* @__PURE__ */ u.jsx("span", { className: "text-xs text-slate-500", children: "Tự nguyện · Không tự động ghi danh vào lớp học" }),
              /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => ce(A.code), className: "hr-btn-secondary min-h-[36px] px-3 py-1 text-xs", children: "Ẩn gợi ý" }),
                re ? /* @__PURE__ */ u.jsx("span", { className: "inline-flex min-h-[36px] items-center rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800", children: "✓ Đã trong kế hoạch" }) : /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => K(A), className: "hr-btn-primary min-h-[36px] px-3.5 py-1 text-xs", children: [
                  /* @__PURE__ */ u.jsx(dp, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                  /* @__PURE__ */ u.jsx("span", { children: "Thêm vào kế hoạch" })
                ] })
              ] })
            ] })
          ] }, A.code);
        }) })
      ] })
    ] })
  ] });
}
const D0 = ["#4f46e5", "#0d9488", "#f59e0b", "#e11d48", "#7c3aed"];
function Ku({ points: N, stroke: E }) {
  return /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 88 26", className: "h-6 w-20 shrink-0", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx(
    "polyline",
    {
      fill: "none",
      stroke: E,
      strokeWidth: "2.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      points: N
    }
  ) });
}
function Np({ role: N, employees: E, movements: q, contracts: o, leaves: U, jobs: V, onNavigate: le }) {
  const $ = N.id === "employee" ? E.filter((C) => C.isSelf) : E, M = $.filter((C) => C.status === "active").length, ue = $.filter((C) => C.status === "pending_onboarding").length, R = q.filter((C) => C.status === "proposed").length, x = o.filter((C) => C.expiringSoon).length, k = U.filter((C) => C.status === "pending_approval").length, K = V.filter((C) => C.status === "failed").length, he = $.length ? Math.round(M / $.length * 100) : 0, ce = Y.useMemo(() => {
    const C = {};
    $.forEach((ge) => {
      C[ge.deptCode] = C[ge.deptCode] || { code: ge.deptCode, name: ge.department, count: 0 }, C[ge.deptCode].count += 1;
    });
    const re = $.length || 1;
    return Object.values(C).sort((ge, ye) => ye.count - ge.count).map((ge, ye) => ({
      ...ge,
      pct: Math.round(ge.count / re * 100),
      color: D0[ye % D0.length]
    }));
  }, [$]), w = Y.useMemo(() => {
    if (ce.length === 0) return "conic-gradient(#e2e8f0 0% 100%)";
    let C = 0;
    const re = ce.map((ge) => {
      const ye = C;
      return C += ge.pct, `${ge.color} ${ye}% ${Math.min(100, C)}%`;
    });
    return C < 100 && re.push(`${ce[ce.length - 1].color} ${C}% 100%`), `conic-gradient(${re.join(", ")})`;
  }, [ce]), A = ue + R + x + k;
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ u.jsx(hi, { role: N }),
    /* @__PURE__ */ u.jsx("section", { className: "hr-hero", children: /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-0.5 text-[11px] font-bold text-white shadow-sm", children: [
            /* @__PURE__ */ u.jsx(hp, { className: "h-3 w-3", "aria-hidden": "true" }),
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Tỷ lệ nhân sự chính thức ",
              he,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-0.5 text-[11px] font-bold text-orange-800", children: [
            A,
            " đầu việc cần xử lý"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("h2", { className: "text-xl font-extrabold tracking-tight text-slate-900", children: "Tổng quan vận hành Nhân sự hôm nay" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [
        /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("uc01"), className: "hr-btn-accent text-xs", children: [
          /* @__PURE__ */ u.jsx(Zu, { className: "h-4 w-4", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx("span", { children: "Tiếp nhận nhân sự" })
        ] }),
        /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("uc02"), className: "hr-btn-secondary text-xs", children: [
          /* @__PURE__ */ u.jsx(Xu, { className: "h-4 w-4 text-teal-600", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx("span", { children: "Xem điều chuyển" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4", children: [
      /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("uc01"), className: "hr-card-interactive hr-kpi-indigo group cursor-pointer p-4 text-left", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-indigo-900/70", children: "Nhân sự" }),
          /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm", children: /* @__PURE__ */ u.jsx(Q0, { className: "h-4 w-4", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "mt-3 flex items-end justify-between gap-2", children: [
          /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-3xl font-extrabold text-slate-900", children: $.length }),
          /* @__PURE__ */ u.jsx(Ku, { points: "2,20 20,17 38,18 56,11 72,8 86,4", stroke: "#4f46e5" })
        ] }),
        /* @__PURE__ */ u.jsxs("p", { className: "mt-2 text-xs text-slate-600", children: [
          "Chính thức: ",
          /* @__PURE__ */ u.jsx("strong", { className: "text-emerald-700", children: M }),
          " · Tiếp nhận: ",
          /* @__PURE__ */ u.jsx("strong", { className: "text-indigo-700", children: ue })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("uc02"), className: "hr-card-interactive hr-kpi-teal group cursor-pointer p-4 text-left", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-teal-900/70", children: "Biến động" }),
          /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm", children: /* @__PURE__ */ u.jsx(Xu, { className: "h-4 w-4", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "mt-3 flex items-end justify-between gap-2", children: [
          /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-3xl font-extrabold text-slate-900", children: R }),
          /* @__PURE__ */ u.jsx(Ku, { points: "2,18 22,12 42,16 62,9 86,7", stroke: "#0d9488" })
        ] }),
        /* @__PURE__ */ u.jsxs("p", { className: "mt-2 text-xs text-slate-600", children: [
          "Tra cứu cơ cấu theo mốc ",
          /* @__PURE__ */ u.jsx("span", { className: "hr-mono font-semibold text-teal-800", children: "30/09 → 01/10" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("uc03"), className: "hr-card-interactive hr-kpi-amber group cursor-pointer p-4 text-left", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-amber-900/70", children: "Hợp đồng" }),
          /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm", children: /* @__PURE__ */ u.jsx(Br, { className: "h-4 w-4", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "mt-3 flex items-end justify-between gap-2", children: [
          /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-3xl font-extrabold text-slate-900", children: x }),
          /* @__PURE__ */ u.jsx(Ku, { points: "2,14 24,16 44,10 66,13 86,6", stroke: "#d97706" })
        ] }),
        /* @__PURE__ */ u.jsxs("p", { className: "mt-2 text-xs text-slate-600", children: [
          "Sắp hết hạn · Tổng ",
          /* @__PURE__ */ u.jsx("strong", { className: "hr-mono text-slate-900", children: o.length }),
          " bản hợp đồng"
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("uc04"), className: "hr-card-interactive hr-kpi-emerald group cursor-pointer p-4 text-left", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-900/70", children: "Nghỉ phép" }),
          /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm", children: /* @__PURE__ */ u.jsx(kr, { className: "h-4 w-4", "aria-hidden": "true" }) })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "mt-3 flex items-end justify-between gap-2", children: [
          /* @__PURE__ */ u.jsx("p", { className: "hr-mono text-3xl font-extrabold text-slate-900", children: k }),
          /* @__PURE__ */ u.jsx(Ku, { points: "2,20 22,14 44,15 64,8 86,10", stroke: "#059669" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { className: "mt-2 text-xs text-slate-600", children: "Đơn chờ duyệt · Đồng bộ lịch khả dụng" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsxs("section", { className: "hr-card p-5 lg:col-span-6", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Phân bổ nhân sự theo phòng ban" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => le("uc01"), className: "cursor-pointer text-xs font-bold text-indigo-600 hover:text-indigo-800", children: "Mở danh bạ →" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "mt-5 flex flex-col items-center gap-5 sm:flex-row", children: [
          /* @__PURE__ */ u.jsx(
            "div",
            {
              className: "hr-donut",
              style: { background: w },
              role: "img",
              "aria-label": `Biểu đồ tỷ trọng nhân sự gồm ${ce.map((C) => `${C.name} ${C.pct}%`).join(", ")}`,
              children: /* @__PURE__ */ u.jsxs("div", { className: "hr-donut-hole", children: [
                /* @__PURE__ */ u.jsx("span", { className: "hr-mono text-2xl font-extrabold text-slate-900", children: $.length }),
                /* @__PURE__ */ u.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-500", children: "Nhân sự" })
              ] })
            }
          ),
          /* @__PURE__ */ u.jsx("ul", { className: "w-full flex-1 space-y-3", children: ce.map((C) => /* @__PURE__ */ u.jsxs("li", { children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
              /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-2 font-semibold text-slate-800", children: [
                /* @__PURE__ */ u.jsx("span", { className: "h-2.5 w-2.5 shrink-0 rounded-full", style: { backgroundColor: C.color }, "aria-hidden": "true" }),
                /* @__PURE__ */ u.jsx("span", { children: C.name })
              ] }),
              /* @__PURE__ */ u.jsxs("span", { className: "hr-mono font-bold text-slate-700", children: [
                C.count,
                " NV (",
                C.pct,
                "%)"
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { className: "mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100", children: /* @__PURE__ */ u.jsx("div", { className: "h-full rounded-full", style: { width: `${Math.max(8, C.pct)}%`, backgroundColor: C.color } }) })
          ] }, C.code)) })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("section", { className: "hr-card p-5 lg:col-span-6", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsx("h3", { className: "text-sm font-extrabold text-slate-900", children: "Kết nối liên phân hệ ERP.Core" }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => le("ui10"), className: "cursor-pointer text-xs font-bold text-orange-600 hover:text-orange-800", children: [
            "Xem tác vụ (",
            K,
            " lỗi) →"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("ul", { className: "mt-4 space-y-2.5 text-xs", children: [
          { name: "Planning (Lịch khả dụng nguồn lực)", payload: "Đồng bộ ngày hiệu lực và trạng thái khả dụng sau khi duyệt", tone: "emerald", border: "border-l-emerald-500", status: "Đang kết nối" },
          { name: "Documents & Sign (Ký số & Lưu trữ)", payload: "Chỉ gửi mã tham chiếu tài liệu và mã xác thực toàn vẹn PDF", tone: "indigo", border: "border-l-indigo-500", status: "Chờ xác nhận" },
          { name: "Quản lý truy cập (Identity & Access)", payload: "Thu hồi phiên đăng nhập đúng mốc, hỗ trợ thử lại an toàn", tone: K > 0 ? "rose" : "emerald", border: K > 0 ? "border-l-rose-500" : "border-l-emerald-500", status: K > 0 ? "1 tác vụ cần thử lại" : "Ổn định" },
          { name: "Phân tích năng lực & Đào tạo nội bộ", payload: "Xử lý nội bộ có kiểm duyệt từ nhân sự và quản lý", tone: "amber", border: "border-l-amber-500", status: "Chế độ xem trước" }
        ].map((C) => /* @__PURE__ */ u.jsxs("li", { className: `flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 border-l-4 ${C.border} bg-slate-50/60 px-3 py-2.5`, children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsx("p", { className: "font-bold text-slate-900", children: C.name }),
            /* @__PURE__ */ u.jsx("p", { className: "text-[11px] text-slate-500", children: C.payload })
          ] }),
          /* @__PURE__ */ u.jsx(Fl, { tone: C.tone, children: C.status })
        ] }, C.name)) })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "space-y-3", children: [
      /* @__PURE__ */ u.jsx("h3", { className: "text-xs font-extrabold uppercase tracking-widest text-slate-500", children: "Truy cập nhanh các nghiệp vụ" }),
      /* @__PURE__ */ u.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4", children: [
        { id: "uc01", tag: "Tiếp nhận", name: "Hồ sơ & Tiếp nhận", sub: "Danh mục thủ tục · Bảo mật", icon: Zu, cardCls: "hr-kpi-indigo", iconCls: "bg-indigo-600 text-white", tagCls: "text-indigo-700" },
        { id: "uc02", tag: "Điều chuyển", name: "Điều chuyển & Cơ cấu", sub: "Tra cứu theo ngày · Hồi tố", icon: Xu, cardCls: "hr-kpi-teal", iconCls: "bg-teal-600 text-white", tagCls: "text-teal-700" },
        { id: "uc03", tag: "Hợp đồng", name: "Hợp đồng & Gia hạn", sub: "Bản ký bất biến · Nhắc hạn", icon: Br, cardCls: "hr-kpi-amber", iconCls: "bg-amber-600 text-white", tagCls: "text-amber-800" },
        { id: "uc04", tag: "Nghỉ phép", name: "Nghỉ phép & Khả dụng", sub: "Quỹ phép năm · Cảnh báo ca", icon: kr, cardCls: "hr-kpi-emerald", iconCls: "bg-emerald-600 text-white", tagCls: "text-emerald-700" },
        { id: "uc05", tag: "Nghỉ việc", name: "Nghỉ việc & Bàn giao", sub: "Tài sản · Thu hồi quyền", icon: L0, cardCls: "hr-kpi-rose", iconCls: "bg-rose-600 text-white", tagCls: "text-rose-700" },
        { id: "uc06", tag: "Kỹ năng", name: "Phân tích kỹ năng", sub: "Đối chiếu CV · Phê duyệt", icon: B0, cardCls: "hr-kpi-violet", iconCls: "bg-violet-600 text-white", tagCls: "text-violet-700" },
        { id: "uc07", tag: "Đào tạo", name: "Lộ trình đào tạo", sub: "Khóa học gợi ý · Tự nguyện", icon: k0, cardCls: "hr-kpi-amber", iconCls: "bg-orange-600 text-white", tagCls: "text-orange-700" },
        { id: "ui11", tag: "Kiểm toán", name: "Nhật ký hoạt động", sub: "Truy vết thay đổi · Bảo mật", icon: Ju, cardCls: "hr-kpi-teal", iconCls: "bg-slate-800 text-white", tagCls: "text-slate-700" }
      ].map((C) => {
        const re = C.icon;
        return /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            onClick: () => le(C.id),
            className: `hr-card-interactive ${C.cardCls} group flex cursor-pointer items-center justify-between gap-2 p-4 text-left`,
            children: [
              /* @__PURE__ */ u.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ u.jsx("span", { className: `inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${C.iconCls}`, children: /* @__PURE__ */ u.jsx(re, { className: "h-4 w-4", "aria-hidden": "true" }) }),
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsx("span", { className: `text-[10px] font-extrabold uppercase tracking-wider ${C.tagCls}`, children: C.tag }),
                  /* @__PURE__ */ u.jsx("p", { className: "text-sm font-extrabold text-slate-900 group-hover:text-indigo-700", children: C.name }),
                  /* @__PURE__ */ u.jsx("p", { className: "text-[11px] text-slate-500", children: C.sub })
                ] })
              ] }),
              /* @__PURE__ */ u.jsx(H0, { className: "h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-slate-900", "aria-hidden": "true" })
            ]
          },
          C.id
        );
      }) })
    ] })
  ] });
}
function jp({ jobs: N, setJobs: E, onLogAudit: q, onNotify: o }) {
  const [U, V] = Y.useState(""), le = U ? N.filter((M) => M.status === U) : N, $ = (M) => {
    E(
      (ue) => ue.map(
        (R) => R.id === M.id ? { ...R, status: "completed", attempts: R.attempts + 1, note: "Thử lại thành công cùng mã yêu cầu (không lặp hiệu ứng)", updated: "29/12/2026 19:25" } : R
      )
    ), q("job.retried_idempotent", M.id, `Lỗi → Hoàn tất · key=${M.key}`), o(`Đã thử lại an toàn tác vụ ${M.id} (không phát sinh bản ghi trùng).`);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-900", children: "Vận hành & Đồng bộ" }),
        /* @__PURE__ */ u.jsx("h2", { className: "mt-1.5 text-xl font-extrabold text-slate-900", children: "Theo dõi tác vụ nền & Đồng bộ liên phân hệ" })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "flex flex-wrap gap-1.5", children: [
        { id: "", label: "Tất cả" },
        { id: "pending", label: "Đang chờ" },
        { id: "failed", label: "Cần thử lại" },
        { id: "completed", label: "Hoàn tất" },
        { id: "expired", label: "Hết hiệu lực" }
      ].map((M) => /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          onClick: () => V(M.id),
          className: `min-h-[34px] cursor-pointer rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${U === M.id ? "border-slate-900 bg-slate-900 text-white shadow-sm" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`,
          children: M.label
        },
        M.id || "all"
      )) })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "hr-table-region", tabIndex: 0, role: "region", "aria-label": "Bảng theo dõi tác vụ nền", children: /* @__PURE__ */ u.jsxs("table", { className: "min-w-full border-separate border-spacing-0 text-sm", children: [
      /* @__PURE__ */ u.jsx("thead", { className: "bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500", children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Mã tác vụ & Loại" }),
        /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Đối tượng / Sự kiện" }),
        /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Mã chống trùng" }),
        /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3", children: "Trạng thái" }),
        /* @__PURE__ */ u.jsx("th", { scope: "col", className: "border-b border-slate-200 px-4 py-3 text-right", children: "Thao tác" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { className: "divide-y divide-slate-100 text-xs", children: le.map((M) => /* @__PURE__ */ u.jsxs("tr", { className: "hover:bg-slate-50", children: [
        /* @__PURE__ */ u.jsxs("th", { scope: "row", className: "px-4 py-3.5 text-left", children: [
          /* @__PURE__ */ u.jsx("span", { className: "hr-mono font-bold text-indigo-700", children: M.id }),
          /* @__PURE__ */ u.jsx("div", { className: "font-semibold text-slate-900", children: M.type })
        ] }),
        /* @__PURE__ */ u.jsxs("td", { className: "px-4 py-3.5 text-slate-700", children: [
          /* @__PURE__ */ u.jsx("div", { className: "font-medium", children: M.target }),
          M.note && /* @__PURE__ */ u.jsx("div", { className: "mt-0.5 text-[11px] text-slate-500", children: M.note })
        ] }),
        /* @__PURE__ */ u.jsx("td", { className: "hr-mono px-4 py-3.5 text-slate-600", children: M.key }),
        /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ u.jsxs(Fl, { tone: M.status === "completed" ? "emerald" : M.status === "failed" ? "rose" : M.status === "expired" ? "slate" : "amber", children: [
          M.status === "completed" ? "Hoàn tất" : M.status === "failed" ? "Lỗi kết nối" : M.status === "expired" ? "Hết hiệu lực" : "Đang chờ",
          " (#",
          M.attempts,
          ")"
        ] }) }),
        /* @__PURE__ */ u.jsx("td", { className: "px-4 py-3.5 text-right", children: M.status === "failed" ? /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => $(M), className: "hr-btn-accent min-h-[34px] px-3 py-1 text-xs", children: [
          /* @__PURE__ */ u.jsx(Qr, { className: "h-3 w-3", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx("span", { children: "Thử lại" })
        ] }) : /* @__PURE__ */ u.jsx("span", { className: "hr-mono text-[11px] text-slate-400", children: M.updated }) })
      ] }, M.id)) })
    ] }) })
  ] });
}
function Sp({ audits: N }) {
  const [E, q] = Y.useState(""), o = N.filter(
    (U) => !E.trim() || U.action.toLowerCase().includes(E.toLowerCase()) || U.target.toLowerCase().includes(E.toLowerCase()) || U.actor.toLowerCase().includes(E.toLowerCase()) || U.diff.toLowerCase().includes(E.toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "hr-hero flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900", children: "Kiểm toán hệ thống" }),
        /* @__PURE__ */ u.jsx("h2", { className: "mt-1.5 text-xl font-extrabold text-slate-900", children: "Nhật ký hoạt động bất biến" })
      ] }),
      /* @__PURE__ */ u.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800", children: [
        /* @__PURE__ */ u.jsx(Ju, { className: "h-4 w-4", "aria-hidden": "true" }),
        "Không ghi CCCD / CV thô / Token"
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "hr-card p-3.5", children: /* @__PURE__ */ u.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ u.jsx(Yr, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400", "aria-hidden": "true" }),
      /* @__PURE__ */ u.jsx(
        "input",
        {
          type: "search",
          value: E,
          onChange: (U) => q(U.target.value),
          placeholder: "Lọc theo mã hành động, đối tượng, người thao tác...",
          className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900"
        }
      )
    ] }) }),
    /* @__PURE__ */ u.jsx("div", { className: "hr-card p-5", children: /* @__PURE__ */ u.jsx("ol", { className: "space-y-4 text-xs", children: o.map((U, V) => /* @__PURE__ */ u.jsxs(
      "li",
      {
        className: `flex flex-wrap items-start justify-between gap-2 border-l-4 pl-4 ${V % 3 === 0 ? "border-indigo-500" : V % 3 === 1 ? "border-teal-500" : "border-amber-500"}`,
        children: [
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsxs("p", { className: "font-bold text-slate-900", children: [
              /* @__PURE__ */ u.jsx("span", { className: "hr-mono text-indigo-700", children: U.action }),
              " · ",
              U.target
            ] }),
            /* @__PURE__ */ u.jsx("p", { className: "mt-0.5 text-slate-700", children: U.diff }),
            /* @__PURE__ */ u.jsxs("p", { className: "mt-0.5 text-[11px] text-slate-500", children: [
              "Chủ thể: ",
              U.actor
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("span", { className: "hr-mono rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600", children: U.time })
        ]
      },
      U.id
    )) }) })
  ] });
}
const Tp = [
  { id: "indigo", label: "Xanh Đêm & Cam", dot: "bg-indigo-500", ring: "ring-indigo-400" },
  { id: "terracotta", label: "Cam Đất Ấm", dot: "bg-orange-500", ring: "ring-orange-400" },
  { id: "emerald", label: "Ngọc Lục Bảo", dot: "bg-emerald-500", ring: "ring-emerald-400" }
], Cp = [
  {
    title: "Tổng quan",
    items: [
      { id: "dashboard", label: "Bảng điều phối", icon: rp, dot: "bg-amber-400", iconBg: "bg-amber-500/20 text-amber-300" }
    ]
  },
  {
    title: "Nghiệp vụ nhân sự",
    items: [
      { id: "uc01", label: "Hồ sơ & Tiếp nhận", icon: Zu, dot: "bg-indigo-400", iconBg: "bg-indigo-500/20 text-indigo-300" },
      { id: "uc02", label: "Điều chuyển & Cơ cấu", icon: Xu, dot: "bg-teal-400", iconBg: "bg-teal-500/20 text-teal-300" },
      { id: "uc03", label: "Hợp đồng lao động", icon: Br, dot: "bg-amber-400", iconBg: "bg-amber-500/20 text-amber-300" },
      { id: "uc04", label: "Nghỉ phép & Khả dụng", icon: kr, dot: "bg-emerald-400", iconBg: "bg-emerald-500/20 text-emerald-300" },
      { id: "uc05", label: "Quy trình nghỉ việc", icon: L0, dot: "bg-rose-400", iconBg: "bg-rose-500/20 text-rose-300" }
    ]
  },
  {
    title: "Phát triển năng lực",
    items: [
      { id: "uc06", label: "Phân tích kỹ năng", icon: B0, dot: "bg-violet-400", iconBg: "bg-violet-500/20 text-violet-300" },
      { id: "uc07", label: "Lộ trình đào tạo", icon: k0, dot: "bg-fuchsia-400", iconBg: "bg-fuchsia-500/20 text-fuchsia-300" }
    ]
  },
  {
    title: "Hệ thống & Bảo mật",
    items: [
      { id: "ui10", label: "Tác vụ & Đồng bộ", icon: tp, dot: "bg-sky-400", iconBg: "bg-sky-500/20 text-sky-300" },
      { id: "ui11", label: "Nhật ký hoạt động", icon: Ju, dot: "bg-lime-400", iconBg: "bg-lime-500/20 text-lime-300" }
    ]
  }
];
function Ep({ initialContext: N = {} }) {
  const [E, q] = Y.useState("dashboard"), [o, U] = Y.useState("indigo"), [V, le] = Y.useState("hr"), [$, M] = Y.useState(!0), [ue, R] = Y.useState(""), [x, k] = Y.useState(!1), [K, he] = Y.useState(() => structuredClone(E0)), [ce, w] = Y.useState(() => structuredClone(_0)), [A, C] = Y.useState(() => structuredClone(A0)), [re, ge] = Y.useState(() => structuredClone(O0)), [ye, j] = Y.useState(() => structuredClone(M0)), [D, H] = Y.useState(() => structuredClone(z0)), [F, De] = Y.useState([
    { id: "n1", text: "Hợp đồng của Nguyễn Thảo Vy (EMP-2026-002) sắp hết hạn trong 30 ngày", target: "uc03", unread: !0, tone: "amber" },
    { id: "n2", text: "Đơn nghỉ phép của Nguyễn Thảo Vy trùng ca trực đã công bố", target: "uc04", unread: !0, tone: "emerald" },
    { id: "n3", text: "1 tác vụ thu hồi quyền truy cập cần thử lại đồng bộ", target: "ui10", unread: !0, tone: "rose" }
  ]), [ke, Be] = Y.useState(""), Te = Y.useMemo(() => Gu.find((_) => _.id === V) || Gu[0], [V]), vt = Y.useMemo(() => ({
    uc01: K.filter((_) => _.status === "pending_onboarding").length,
    uc02: ce.filter((_) => _.status === "proposed").length,
    uc03: A.filter((_) => _.expiringSoon).length,
    uc04: re.filter((_) => _.status === "pending_approval").length,
    ui10: ye.filter((_) => _.status === "failed").length
  }), [K, ce, A, re, ye]), _e = (_, ie, oe) => {
    H((Qe) => [
      {
        id: `aud-${Date.now()}`,
        time: "Vừa xong",
        actor: `${N.actorName || "Quản trị"} (${Te.short})`,
        action: _,
        target: ie,
        diff: oe,
        piiSafe: !0
      },
      ...Qe
    ]);
  }, B = (_) => {
    Be(_), De((ie) => [{ id: `n-${Date.now()}`, text: _, target: E, unread: !0, tone: "indigo" }, ...ie].slice(0, 8));
  }, I = () => {
    he(structuredClone(E0)), w(structuredClone(_0)), C(structuredClone(A0)), ge(structuredClone(O0)), j(structuredClone(M0)), H(structuredClone(z0)), M(!0), le("hr"), Be("Đã khôi phục toàn bộ dữ liệu làm việc về trạng thái ban đầu.");
  }, p = Y.useMemo(() => {
    const _ = ue.trim().toLowerCase();
    if (!_) return [];
    const ie = [];
    return K.forEach((oe) => {
      (oe.fullName.toLowerCase().includes(_) || oe.code.toLowerCase().includes(_)) && ie.push({ label: `${oe.code} — ${oe.fullName}`, sub: `Hồ sơ nhân sự · ${oe.department}`, target: "uc01" });
    }), ce.forEach((oe) => {
      (oe.empName.toLowerCase().includes(_) || oe.basis.toLowerCase().includes(_)) && ie.push({ label: `${oe.basis} — ${oe.empName}`, sub: `Điều chuyển · ${oe.type}`, target: "uc02" });
    }), A.forEach((oe) => {
      (oe.empName.toLowerCase().includes(_) || oe.template.toLowerCase().includes(_)) && ie.push({ label: `${oe.template} — ${oe.empName}`, sub: `Hợp đồng · Bản ${oe.versionNo}`, target: "uc03" });
    }), ie.slice(0, 6);
  }, [ue, K, ce, A]), Z = F.filter((_) => _.unread).length;
  return /* @__PURE__ */ u.jsxs("div", { "data-hr-theme": o, className: "space-y-4", children: [
    /* @__PURE__ */ u.jsx("div", { className: "hr-hero-dark !overflow-visible !px-4 !py-3.5", children: /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-sm font-extrabold text-white shadow-md", children: "HR" }),
        /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ u.jsx("h1", { className: "text-base font-extrabold tracking-tight text-white", children: "Quản trị Nhân sự" }),
          /* @__PURE__ */ u.jsx("span", { className: "rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200", children: "ERP.Core" })
        ] }) })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ u.jsx(Yr, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-300", "aria-hidden": "true" }),
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "search",
              value: ue,
              onChange: (_) => R(_.target.value),
              placeholder: "Tìm nhanh NV, QĐ, HĐ...",
              "aria-label": "Tìm nhanh toàn phân hệ",
              className: "min-h-[38px] w-44 rounded-lg border border-white/15 bg-white/10 pl-8 pr-2.5 text-xs text-white placeholder-slate-300 focus:border-amber-400 focus:bg-slate-900 sm:w-52"
            }
          ),
          p.length > 0 && /* @__PURE__ */ u.jsx("ul", { className: "absolute right-0 top-11 z-40 w-72 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white p-1.5 text-slate-900 shadow-2xl", children: p.map((_, ie) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                q(_.target), R("");
              },
              className: "w-full cursor-pointer rounded-lg px-2.5 py-2 text-left text-xs hover:bg-indigo-50",
              children: [
                /* @__PURE__ */ u.jsx("p", { className: "font-bold text-slate-900", children: _.label }),
                /* @__PURE__ */ u.jsx("p", { className: "text-[11px] text-slate-500", children: _.sub })
              ]
            }
          ) }, ie)) })
        ] }),
        /* @__PURE__ */ u.jsx("label", { htmlFor: "studio-role-select", className: "sr-only", children: "Chọn vai trò xem" }),
        /* @__PURE__ */ u.jsx(
          "select",
          {
            id: "studio-role-select",
            value: V,
            onChange: (_) => {
              var ie;
              le(_.target.value), Be(`Đã chuyển sang góc nhìn vai trò: ${(ie = Gu.find((oe) => oe.id === _.target.value)) == null ? void 0 : ie.label}`);
            },
            className: "min-h-[38px] cursor-pointer rounded-lg border border-amber-400/40 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-white",
            children: Gu.map((_) => /* @__PURE__ */ u.jsxs("option", { value: _.id, className: "bg-slate-900 text-white", children: [
              "Vai trò: ",
              _.short
            ] }, _.id))
          }
        ),
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            role: "group",
            "aria-label": "Chọn bảng màu giao diện",
            className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5",
            children: [
              /* @__PURE__ */ u.jsx(op, { className: "h-3.5 w-3.5 text-amber-300", "aria-hidden": "true" }),
              Tp.map((_) => /* @__PURE__ */ u.jsx(
                "button",
                {
                  type: "button",
                  title: `Bảng màu: ${_.label}`,
                  "aria-label": `Chọn bảng màu ${_.label}`,
                  "aria-pressed": o === _.id,
                  onClick: () => U(_.id),
                  className: `h-4 w-4 cursor-pointer rounded-full transition-transform ${_.dot} ${o === _.id ? "scale-110 ring-2 ring-white ring-offset-1 ring-offset-slate-900" : "opacity-70 hover:opacity-100"}`
                },
                _.id
              ))
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            onClick: () => M((_) => !_),
            title: "Bật hoặc tắt trạng thái hoạt động của phân hệ Nhân sự",
            className: `inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${$ ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30" : "border-rose-400 bg-rose-600 text-white hover:bg-rose-700"}`,
            children: [
              /* @__PURE__ */ u.jsx(fp, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsx("span", { children: $ ? "Đang bật" : "Đã tắt" })
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                k((_) => !_), De((_) => _.map((ie) => ({ ...ie, unread: !1 })));
              },
              "aria-label": "Thông báo công việc",
              className: "relative inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20",
              children: [
                /* @__PURE__ */ u.jsx(lp, { className: "h-4 w-4", "aria-hidden": "true" }),
                Z > 0 && /* @__PURE__ */ u.jsx("span", { className: "absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white shadow", children: Z })
              ]
            }
          ),
          x && /* @__PURE__ */ u.jsxs("div", { className: "absolute right-0 top-11 z-40 w-80 rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "mb-2 flex items-center justify-between border-b border-slate-100 pb-2", children: [
              /* @__PURE__ */ u.jsx("span", { className: "text-xs font-extrabold text-slate-900", children: "Thông báo công việc" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => k(!1), className: "cursor-pointer text-[11px] font-semibold text-indigo-600", children: "Đóng" })
            ] }),
            /* @__PURE__ */ u.jsx("ul", { className: "divide-y divide-slate-100 text-xs", children: F.map((_) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  q(_.target), k(!1);
                },
                className: "flex w-full cursor-pointer items-start gap-2 py-2 text-left text-slate-700 hover:text-indigo-700",
                children: [
                  /* @__PURE__ */ u.jsx("span", { className: `mt-1.5 h-2 w-2 shrink-0 rounded-full ${_.tone === "rose" ? "bg-rose-500" : _.tone === "amber" ? "bg-amber-500" : _.tone === "emerald" ? "bg-emerald-500" : "bg-indigo-500"}`, "aria-hidden": "true" }),
                  /* @__PURE__ */ u.jsx("span", { children: _.text })
                ]
              }
            ) }, _.id)) })
          ] })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            onClick: I,
            title: "Khôi phục dữ liệu ban đầu",
            "aria-label": "Khôi phục dữ liệu ban đầu",
            className: "inline-flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white",
            children: /* @__PURE__ */ u.jsx(fi, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
          }
        )
      ] })
    ] }) }),
    ke && /* @__PURE__ */ u.jsxs("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-2.5 text-xs font-semibold text-emerald-950 shadow-sm", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ u.jsx(mn, { className: "h-4 w-4 shrink-0 text-emerald-600", "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx("span", { children: ke })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Be(""), className: "cursor-pointer text-[11px] font-bold text-emerald-800 underline", children: "Ẩn" })
    ] }),
    $ ? /* @__PURE__ */ u.jsxs("div", { className: "grid gap-5 lg:grid-cols-12", children: [
      /* @__PURE__ */ u.jsx("aside", { className: "lg:col-span-3", children: /* @__PURE__ */ u.jsxs("nav", { "aria-label": "Danh mục nghiệp vụ Nhân sự", className: "hr-sidebar-dark sticky top-4 flex flex-col gap-4 p-3.5", children: [
        Cp.map((_) => /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("p", { className: "px-2.5 pb-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400", children: _.title }),
          /* @__PURE__ */ u.jsx("ul", { className: "space-y-1", children: _.items.map((ie) => {
            const oe = ie.icon, Qe = E === ie.id, f = vt[ie.id] || 0;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                onClick: () => q(ie.id),
                "aria-current": Qe ? "page" : void 0,
                className: `group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${Qe ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-md" : "text-slate-200 hover:bg-white/10 hover:text-white"}`,
                children: [
                  /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-2.5", children: [
                    /* @__PURE__ */ u.jsx("span", { className: `inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${Qe ? "bg-white/20 text-white" : ie.iconBg}`, children: /* @__PURE__ */ u.jsx(oe, { className: "h-3.5 w-3.5", "aria-hidden": "true" }) }),
                    /* @__PURE__ */ u.jsx("span", { children: ie.label })
                  ] }),
                  f > 0 && /* @__PURE__ */ u.jsx("span", { className: `hr-mono rounded-full px-1.5 py-0.5 text-[10px] font-bold ${Qe ? "bg-white/25 text-white" : ie.id === "ui10" ? "bg-rose-500/30 text-rose-200" : "bg-amber-400/20 text-amber-200"}`, children: f })
                ]
              }
            ) }, ie.id);
          }) })
        ] }, _.title)),
        /* @__PURE__ */ u.jsxs("div", { className: "mt-1 rounded-xl border border-white/10 bg-white/5 p-3 text-xs", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-1.5 font-bold text-amber-300", children: [
              /* @__PURE__ */ u.jsx(Q0, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              /* @__PURE__ */ u.jsx("span", { children: Te.short })
            ] }),
            /* @__PURE__ */ u.jsxs("span", { className: "hr-mono rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300", children: [
              K.filter((_) => _.status === "active").length,
              "/",
              K.length,
              " chính thức"
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("p", { className: "mt-1.5 text-[11px] leading-relaxed text-slate-300", children: Te.badge })
        ] })
      ] }) }),
      /* @__PURE__ */ u.jsxs("div", { className: "hr-view-enter min-w-0 lg:col-span-9", children: [
        E === "dashboard" && /* @__PURE__ */ u.jsx(
          Np,
          {
            role: Te,
            employees: K,
            movements: ce,
            contracts: A,
            leaves: re,
            jobs: ye,
            onNavigate: q
          }
        ),
        E === "uc01" && /* @__PURE__ */ u.jsx(
          mp,
          {
            role: Te,
            employees: K,
            setEmployees: he,
            onLogAudit: _e,
            onNotify: B
          }
        ),
        E === "uc02" && /* @__PURE__ */ u.jsx(
          gp,
          {
            role: Te,
            movements: ce,
            setMovements: w,
            onLogAudit: _e,
            onNotify: B
          }
        ),
        E === "uc03" && /* @__PURE__ */ u.jsx(
          xp,
          {
            role: Te,
            contracts: A,
            setContracts: C,
            onLogAudit: _e,
            onNotify: B
          }
        ),
        E === "uc04" && /* @__PURE__ */ u.jsx(
          pp,
          {
            role: Te,
            leaves: re,
            setLeaves: ge,
            onLogAudit: _e,
            onNotify: B
          }
        ),
        E === "uc05" && /* @__PURE__ */ u.jsx(V0, { initialContext: N }),
        E === "uc06" && /* @__PURE__ */ u.jsx(G0, { initialContext: N, onLogAudit: _e, onNotify: B }),
        E === "uc07" && /* @__PURE__ */ u.jsx(K0, { initialContext: N }),
        E === "ui10" && /* @__PURE__ */ u.jsx(jp, { jobs: ye, setJobs: j, onLogAudit: _e, onNotify: B }),
        E === "ui11" && /* @__PURE__ */ u.jsx(Sp, { audits: D })
      ] }, E)
    ] }) : /* @__PURE__ */ u.jsxs("div", { className: "hr-card flex flex-col items-center justify-center border-rose-200 bg-gradient-to-b from-rose-50/70 to-white px-6 py-16 text-center", children: [
      /* @__PURE__ */ u.jsx("span", { className: "inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-lg", children: /* @__PURE__ */ u.jsx(Lr, { className: "h-7 w-7", "aria-hidden": "true" }) }),
      /* @__PURE__ */ u.jsx("p", { className: "mt-4 text-xs font-bold uppercase tracking-wider text-rose-700", children: "404 · Phân hệ tạm ngừng hoạt động" }),
      /* @__PURE__ */ u.jsx("h2", { className: "mt-1 text-xl font-extrabold text-slate-900", children: "Phân hệ Nhân sự đang bị tắt trong Cấu hình hệ thống" }),
      /* @__PURE__ */ u.jsx("p", { className: "mt-2 max-w-lg text-sm text-slate-600", children: "Khi quản trị viên tắt phân hệ Nhân sự tại Cấu hình hệ thống, toàn bộ trang làm việc, API, tải tệp và tác vụ nền đều bị chặn truy cập để đảm bảo an toàn dữ liệu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => M(!0), className: "hr-btn-accent mt-5", children: "Bật lại phân hệ Nhân sự" })
    ] })
  ] });
}
const _p = {
  "week2-studio": Ep,
  offboarding: V0,
  skills: G0,
  training: K0
};
document.querySelectorAll("[data-react-mock]").forEach((N) => {
  const E = N.getAttribute("data-react-mock"), q = _p[E];
  if (!q) return;
  let o = {};
  const U = N.getAttribute("data-props");
  if (U)
    try {
      o = JSON.parse(U);
    } catch {
      o = {};
    }
  Ix.createRoot(N).render(/* @__PURE__ */ u.jsx(q, { initialContext: o }));
});

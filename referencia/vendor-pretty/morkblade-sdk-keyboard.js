import e, { UsbDetect as t } from "@sparklinkplayjoy/morkblade-hid";
export { UsbDetect } from "@sparklinkplayjoy/morkblade-hid";
import r, {
  constantsParam as s,
} from "@sparklinkplayjoy/morkblade-protocol-keyboard";
import a from "@sparklinkplayjoy/morkblade-protocol-keyboard-v2";
var i =
  "undefined" != typeof globalThis
    ? globalThis
    : "undefined" != typeof window
      ? window
      : "undefined" != typeof global
        ? global
        : "undefined" != typeof self
          ? self
          : {};
function o(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var n = { exports: {} };
var c,
  l = { exports: {} };
function h() {
  return (
    c ||
      ((c = 1),
      (l.exports =
        ((e =
          e ||
          (function (e, t) {
            var r;
            if (
              ("undefined" != typeof window &&
                window.crypto &&
                (r = window.crypto),
              "undefined" != typeof self && self.crypto && (r = self.crypto),
              "undefined" != typeof globalThis &&
                globalThis.crypto &&
                (r = globalThis.crypto),
              !r &&
                "undefined" != typeof window &&
                window.msCrypto &&
                (r = window.msCrypto),
              !r && void 0 !== i && i.crypto && (r = i.crypto),
              !r)
            )
              try {
                r = require("crypto");
              } catch (e) {}
            var s = function () {
                if (r) {
                  if ("function" == typeof r.getRandomValues)
                    try {
                      return r.getRandomValues(new Uint32Array(1))[0];
                    } catch (e) {}
                  if ("function" == typeof r.randomBytes)
                    try {
                      return r.randomBytes(4).readInt32LE();
                    } catch (e) {}
                }
                throw new Error(
                  "Native crypto module could not be used to get secure random number.",
                );
              },
              a =
                Object.create ||
                (function () {
                  function e() {}
                  return function (t) {
                    var r;
                    return (
                      (e.prototype = t),
                      (r = new e()),
                      (e.prototype = null),
                      r
                    );
                  };
                })(),
              o = {},
              n = (o.lib = {}),
              c = (n.Base = {
                extend: function (e) {
                  var t = a(this);
                  return (
                    e && t.mixIn(e),
                    (t.hasOwnProperty("init") && this.init !== t.init) ||
                      (t.init = function () {
                        t.$super.init.apply(this, arguments);
                      }),
                    (t.init.prototype = t),
                    (t.$super = this),
                    t
                  );
                },
                create: function () {
                  var e = this.extend();
                  return (e.init.apply(e, arguments), e);
                },
                init: function () {},
                mixIn: function (e) {
                  for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
                  e.hasOwnProperty("toString") && (this.toString = e.toString);
                },
                clone: function () {
                  return this.init.prototype.extend(this);
                },
              }),
              l = (n.WordArray = c.extend({
                init: function (e, r) {
                  ((e = this.words = e || []),
                    (this.sigBytes = r != t ? r : 4 * e.length));
                },
                toString: function (e) {
                  return (e || u).stringify(this);
                },
                concat: function (e) {
                  var t = this.words,
                    r = e.words,
                    s = this.sigBytes,
                    a = e.sigBytes;
                  if ((this.clamp(), s % 4))
                    for (var i = 0; i < a; i++) {
                      var o = (r[i >>> 2] >>> (24 - (i % 4) * 8)) & 255;
                      t[(s + i) >>> 2] |= o << (24 - ((s + i) % 4) * 8);
                    }
                  else
                    for (var n = 0; n < a; n += 4)
                      t[(s + n) >>> 2] = r[n >>> 2];
                  return ((this.sigBytes += a), this);
                },
                clamp: function () {
                  var t = this.words,
                    r = this.sigBytes;
                  ((t[r >>> 2] &= 4294967295 << (32 - (r % 4) * 8)),
                    (t.length = e.ceil(r / 4)));
                },
                clone: function () {
                  var e = c.clone.call(this);
                  return ((e.words = this.words.slice(0)), e);
                },
                random: function (e) {
                  for (var t = [], r = 0; r < e; r += 4) t.push(s());
                  return new l.init(t, e);
                },
              })),
              h = (o.enc = {}),
              u = (h.Hex = {
                stringify: function (e) {
                  for (
                    var t = e.words, r = e.sigBytes, s = [], a = 0;
                    a < r;
                    a++
                  ) {
                    var i = (t[a >>> 2] >>> (24 - (a % 4) * 8)) & 255;
                    (s.push((i >>> 4).toString(16)),
                      s.push((15 & i).toString(16)));
                  }
                  return s.join("");
                },
                parse: function (e) {
                  for (var t = e.length, r = [], s = 0; s < t; s += 2)
                    r[s >>> 3] |=
                      parseInt(e.substr(s, 2), 16) << (24 - (s % 8) * 4);
                  return new l.init(r, t / 2);
                },
              }),
              d = (h.Latin1 = {
                stringify: function (e) {
                  for (
                    var t = e.words, r = e.sigBytes, s = [], a = 0;
                    a < r;
                    a++
                  ) {
                    var i = (t[a >>> 2] >>> (24 - (a % 4) * 8)) & 255;
                    s.push(String.fromCharCode(i));
                  }
                  return s.join("");
                },
                parse: function (e) {
                  for (var t = e.length, r = [], s = 0; s < t; s++)
                    r[s >>> 2] |= (255 & e.charCodeAt(s)) << (24 - (s % 4) * 8);
                  return new l.init(r, t);
                },
              }),
              g = (h.Utf8 = {
                stringify: function (e) {
                  try {
                    return decodeURIComponent(escape(d.stringify(e)));
                  } catch (e) {
                    throw new Error("Malformed UTF-8 data");
                  }
                },
                parse: function (e) {
                  return d.parse(unescape(encodeURIComponent(e)));
                },
              }),
              y = (n.BufferedBlockAlgorithm = c.extend({
                reset: function () {
                  ((this._data = new l.init()), (this._nDataBytes = 0));
                },
                _append: function (e) {
                  ("string" == typeof e && (e = g.parse(e)),
                    this._data.concat(e),
                    (this._nDataBytes += e.sigBytes));
                },
                _process: function (t) {
                  var r,
                    s = this._data,
                    a = s.words,
                    i = s.sigBytes,
                    o = this.blockSize,
                    n = i / (4 * o),
                    c =
                      (n = t
                        ? e.ceil(n)
                        : e.max((0 | n) - this._minBufferSize, 0)) * o,
                    h = e.min(4 * c, i);
                  if (c) {
                    for (var u = 0; u < c; u += o) this._doProcessBlock(a, u);
                    ((r = a.splice(0, c)), (s.sigBytes -= h));
                  }
                  return new l.init(r, h);
                },
                clone: function () {
                  var e = c.clone.call(this);
                  return ((e._data = this._data.clone()), e);
                },
                _minBufferSize: 0,
              }));
            n.Hasher = y.extend({
              cfg: c.extend(),
              init: function (e) {
                ((this.cfg = this.cfg.extend(e)), this.reset());
              },
              reset: function () {
                (y.reset.call(this), this._doReset());
              },
              update: function (e) {
                return (this._append(e), this._process(), this);
              },
              finalize: function (e) {
                return (e && this._append(e), this._doFinalize());
              },
              blockSize: 16,
              _createHelper: function (e) {
                return function (t, r) {
                  return new e.init(r).finalize(t);
                };
              },
              _createHmacHelper: function (e) {
                return function (t, r) {
                  return new p.HMAC.init(e, r).finalize(t);
                };
              },
            });
            var p = (o.algo = {});
            return o;
          })(Math)),
        e))),
    l.exports
  );
  var e;
}
var u,
  d = { exports: {} };
function g() {
  return u
    ? d.exports
    : ((u = 1),
      (d.exports =
        ((o = h()),
        (r = (t = o).lib),
        (s = r.Base),
        (a = r.WordArray),
        ((i = t.x64 = {}).Word = s.extend({
          init: function (e, t) {
            ((this.high = e), (this.low = t));
          },
        })),
        (i.WordArray = s.extend({
          init: function (t, r) {
            ((t = this.words = t || []),
              (this.sigBytes = r != e ? r : 8 * t.length));
          },
          toX32: function () {
            for (var e = this.words, t = e.length, r = [], s = 0; s < t; s++) {
              var i = e[s];
              (r.push(i.high), r.push(i.low));
            }
            return a.create(r, this.sigBytes);
          },
          clone: function () {
            for (
              var e = s.clone.call(this),
                t = (e.words = this.words.slice(0)),
                r = t.length,
                a = 0;
              a < r;
              a++
            )
              t[a] = t[a].clone();
            return e;
          },
        })),
        o)));
  var e, t, r, s, a, i, o;
}
var y,
  p = { exports: {} };
function f() {
  return (
    y ||
      ((y = 1),
      (p.exports =
        ((e = h()),
        (function () {
          if ("function" == typeof ArrayBuffer) {
            var t = e.lib.WordArray,
              r = t.init,
              s = (t.init = function (e) {
                if (
                  (e instanceof ArrayBuffer && (e = new Uint8Array(e)),
                  (e instanceof Int8Array ||
                    ("undefined" != typeof Uint8ClampedArray &&
                      e instanceof Uint8ClampedArray) ||
                    e instanceof Int16Array ||
                    e instanceof Uint16Array ||
                    e instanceof Int32Array ||
                    e instanceof Uint32Array ||
                    e instanceof Float32Array ||
                    e instanceof Float64Array) &&
                    (e = new Uint8Array(e.buffer, e.byteOffset, e.byteLength)),
                  e instanceof Uint8Array)
                ) {
                  for (var t = e.byteLength, s = [], a = 0; a < t; a++)
                    s[a >>> 2] |= e[a] << (24 - (a % 4) * 8);
                  r.call(this, s, t);
                } else r.apply(this, arguments);
              });
            s.prototype = t;
          }
        })(),
        e.lib.WordArray))),
    p.exports
  );
  var e;
}
var v,
  m = { exports: {} };
function w() {
  return v
    ? m.exports
    : ((v = 1),
      (m.exports =
        ((e = h()),
        (function () {
          var t = e,
            r = t.lib.WordArray,
            s = t.enc;
          function a(e) {
            return ((e << 8) & 4278255360) | ((e >>> 8) & 16711935);
          }
          ((s.Utf16 = s.Utf16BE =
            {
              stringify: function (e) {
                for (
                  var t = e.words, r = e.sigBytes, s = [], a = 0;
                  a < r;
                  a += 2
                ) {
                  var i = (t[a >>> 2] >>> (16 - (a % 4) * 8)) & 65535;
                  s.push(String.fromCharCode(i));
                }
                return s.join("");
              },
              parse: function (e) {
                for (var t = e.length, s = [], a = 0; a < t; a++)
                  s[a >>> 1] |= e.charCodeAt(a) << (16 - (a % 2) * 16);
                return r.create(s, 2 * t);
              },
            }),
            (s.Utf16LE = {
              stringify: function (e) {
                for (
                  var t = e.words, r = e.sigBytes, s = [], i = 0;
                  i < r;
                  i += 2
                ) {
                  var o = a((t[i >>> 2] >>> (16 - (i % 4) * 8)) & 65535);
                  s.push(String.fromCharCode(o));
                }
                return s.join("");
              },
              parse: function (e) {
                for (var t = e.length, s = [], i = 0; i < t; i++)
                  s[i >>> 1] |= a(e.charCodeAt(i) << (16 - (i % 2) * 16));
                return r.create(s, 2 * t);
              },
            }));
        })(),
        e.enc.Utf16)));
  var e;
}
var B,
  D = { exports: {} };
function S() {
  return B
    ? D.exports
    : ((B = 1),
      (D.exports =
        ((e = h()),
        (function () {
          var t = e,
            r = t.lib.WordArray;
          function s(e, t, s) {
            for (var a = [], i = 0, o = 0; o < t; o++)
              if (o % 4) {
                var n =
                  (s[e.charCodeAt(o - 1)] << ((o % 4) * 2)) |
                  (s[e.charCodeAt(o)] >>> (6 - (o % 4) * 2));
                ((a[i >>> 2] |= n << (24 - (i % 4) * 8)), i++);
              }
            return r.create(a, i);
          }
          t.enc.Base64 = {
            stringify: function (e) {
              var t = e.words,
                r = e.sigBytes,
                s = this._map;
              e.clamp();
              for (var a = [], i = 0; i < r; i += 3)
                for (
                  var o =
                      (((t[i >>> 2] >>> (24 - (i % 4) * 8)) & 255) << 16) |
                      (((t[(i + 1) >>> 2] >>> (24 - ((i + 1) % 4) * 8)) &
                        255) <<
                        8) |
                      ((t[(i + 2) >>> 2] >>> (24 - ((i + 2) % 4) * 8)) & 255),
                    n = 0;
                  n < 4 && i + 0.75 * n < r;
                  n++
                )
                  a.push(s.charAt((o >>> (6 * (3 - n))) & 63));
              var c = s.charAt(64);
              if (c) for (; a.length % 4;) a.push(c);
              return a.join("");
            },
            parse: function (e) {
              var t = e.length,
                r = this._map,
                a = this._reverseMap;
              if (!a) {
                a = this._reverseMap = [];
                for (var i = 0; i < r.length; i++) a[r.charCodeAt(i)] = i;
              }
              var o = r.charAt(64);
              if (o) {
                var n = e.indexOf(o);
                -1 !== n && (t = n);
              }
              return s(e, t, a);
            },
            _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          };
        })(),
        e.enc.Base64)));
  var e;
}
var C,
  k = { exports: {} };
function _() {
  return C
    ? k.exports
    : ((C = 1),
      (k.exports =
        ((e = h()),
        (function () {
          var t = e,
            r = t.lib.WordArray;
          function s(e, t, s) {
            for (var a = [], i = 0, o = 0; o < t; o++)
              if (o % 4) {
                var n =
                  (s[e.charCodeAt(o - 1)] << ((o % 4) * 2)) |
                  (s[e.charCodeAt(o)] >>> (6 - (o % 4) * 2));
                ((a[i >>> 2] |= n << (24 - (i % 4) * 8)), i++);
              }
            return r.create(a, i);
          }
          t.enc.Base64url = {
            stringify: function (e, t) {
              void 0 === t && (t = !0);
              var r = e.words,
                s = e.sigBytes,
                a = t ? this._safe_map : this._map;
              e.clamp();
              for (var i = [], o = 0; o < s; o += 3)
                for (
                  var n =
                      (((r[o >>> 2] >>> (24 - (o % 4) * 8)) & 255) << 16) |
                      (((r[(o + 1) >>> 2] >>> (24 - ((o + 1) % 4) * 8)) &
                        255) <<
                        8) |
                      ((r[(o + 2) >>> 2] >>> (24 - ((o + 2) % 4) * 8)) & 255),
                    c = 0;
                  c < 4 && o + 0.75 * c < s;
                  c++
                )
                  i.push(a.charAt((n >>> (6 * (3 - c))) & 63));
              var l = a.charAt(64);
              if (l) for (; i.length % 4;) i.push(l);
              return i.join("");
            },
            parse: function (e, t) {
              void 0 === t && (t = !0);
              var r = e.length,
                a = t ? this._safe_map : this._map,
                i = this._reverseMap;
              if (!i) {
                i = this._reverseMap = [];
                for (var o = 0; o < a.length; o++) i[a.charCodeAt(o)] = o;
              }
              var n = a.charAt(64);
              if (n) {
                var c = e.indexOf(n);
                -1 !== c && (r = c);
              }
              return s(e, r, i);
            },
            _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
            _safe_map:
              "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
          };
        })(),
        e.enc.Base64url)));
  var e;
}
var b,
  R = { exports: {} };
function L() {
  return (
    b ||
      ((b = 1),
      (R.exports =
        ((e = h()),
        (function (t) {
          var r = e,
            s = r.lib,
            a = s.WordArray,
            i = s.Hasher,
            o = r.algo,
            n = [];
          !(function () {
            for (var e = 0; e < 64; e++)
              n[e] = (4294967296 * t.abs(t.sin(e + 1))) | 0;
          })();
          var c = (o.MD5 = i.extend({
            _doReset: function () {
              this._hash = new a.init([
                1732584193, 4023233417, 2562383102, 271733878,
              ]);
            },
            _doProcessBlock: function (e, t) {
              for (var r = 0; r < 16; r++) {
                var s = t + r,
                  a = e[s];
                e[s] =
                  (16711935 & ((a << 8) | (a >>> 24))) |
                  (4278255360 & ((a << 24) | (a >>> 8)));
              }
              var i = this._hash.words,
                o = e[t + 0],
                c = e[t + 1],
                g = e[t + 2],
                y = e[t + 3],
                p = e[t + 4],
                f = e[t + 5],
                v = e[t + 6],
                m = e[t + 7],
                w = e[t + 8],
                B = e[t + 9],
                D = e[t + 10],
                S = e[t + 11],
                C = e[t + 12],
                k = e[t + 13],
                _ = e[t + 14],
                b = e[t + 15],
                R = i[0],
                L = i[1],
                x = i[2],
                T = i[3];
              ((R = l(R, L, x, T, o, 7, n[0])),
                (T = l(T, R, L, x, c, 12, n[1])),
                (x = l(x, T, R, L, g, 17, n[2])),
                (L = l(L, x, T, R, y, 22, n[3])),
                (R = l(R, L, x, T, p, 7, n[4])),
                (T = l(T, R, L, x, f, 12, n[5])),
                (x = l(x, T, R, L, v, 17, n[6])),
                (L = l(L, x, T, R, m, 22, n[7])),
                (R = l(R, L, x, T, w, 7, n[8])),
                (T = l(T, R, L, x, B, 12, n[9])),
                (x = l(x, T, R, L, D, 17, n[10])),
                (L = l(L, x, T, R, S, 22, n[11])),
                (R = l(R, L, x, T, C, 7, n[12])),
                (T = l(T, R, L, x, k, 12, n[13])),
                (x = l(x, T, R, L, _, 17, n[14])),
                (R = h(
                  R,
                  (L = l(L, x, T, R, b, 22, n[15])),
                  x,
                  T,
                  c,
                  5,
                  n[16],
                )),
                (T = h(T, R, L, x, v, 9, n[17])),
                (x = h(x, T, R, L, S, 14, n[18])),
                (L = h(L, x, T, R, o, 20, n[19])),
                (R = h(R, L, x, T, f, 5, n[20])),
                (T = h(T, R, L, x, D, 9, n[21])),
                (x = h(x, T, R, L, b, 14, n[22])),
                (L = h(L, x, T, R, p, 20, n[23])),
                (R = h(R, L, x, T, B, 5, n[24])),
                (T = h(T, R, L, x, _, 9, n[25])),
                (x = h(x, T, R, L, y, 14, n[26])),
                (L = h(L, x, T, R, w, 20, n[27])),
                (R = h(R, L, x, T, k, 5, n[28])),
                (T = h(T, R, L, x, g, 9, n[29])),
                (x = h(x, T, R, L, m, 14, n[30])),
                (R = u(
                  R,
                  (L = h(L, x, T, R, C, 20, n[31])),
                  x,
                  T,
                  f,
                  4,
                  n[32],
                )),
                (T = u(T, R, L, x, w, 11, n[33])),
                (x = u(x, T, R, L, S, 16, n[34])),
                (L = u(L, x, T, R, _, 23, n[35])),
                (R = u(R, L, x, T, c, 4, n[36])),
                (T = u(T, R, L, x, p, 11, n[37])),
                (x = u(x, T, R, L, m, 16, n[38])),
                (L = u(L, x, T, R, D, 23, n[39])),
                (R = u(R, L, x, T, k, 4, n[40])),
                (T = u(T, R, L, x, o, 11, n[41])),
                (x = u(x, T, R, L, y, 16, n[42])),
                (L = u(L, x, T, R, v, 23, n[43])),
                (R = u(R, L, x, T, B, 4, n[44])),
                (T = u(T, R, L, x, C, 11, n[45])),
                (x = u(x, T, R, L, b, 16, n[46])),
                (R = d(
                  R,
                  (L = u(L, x, T, R, g, 23, n[47])),
                  x,
                  T,
                  o,
                  6,
                  n[48],
                )),
                (T = d(T, R, L, x, m, 10, n[49])),
                (x = d(x, T, R, L, _, 15, n[50])),
                (L = d(L, x, T, R, f, 21, n[51])),
                (R = d(R, L, x, T, C, 6, n[52])),
                (T = d(T, R, L, x, y, 10, n[53])),
                (x = d(x, T, R, L, D, 15, n[54])),
                (L = d(L, x, T, R, c, 21, n[55])),
                (R = d(R, L, x, T, w, 6, n[56])),
                (T = d(T, R, L, x, b, 10, n[57])),
                (x = d(x, T, R, L, v, 15, n[58])),
                (L = d(L, x, T, R, k, 21, n[59])),
                (R = d(R, L, x, T, p, 6, n[60])),
                (T = d(T, R, L, x, S, 10, n[61])),
                (x = d(x, T, R, L, g, 15, n[62])),
                (L = d(L, x, T, R, B, 21, n[63])),
                (i[0] = (i[0] + R) | 0),
                (i[1] = (i[1] + L) | 0),
                (i[2] = (i[2] + x) | 0),
                (i[3] = (i[3] + T) | 0));
            },
            _doFinalize: function () {
              var e = this._data,
                r = e.words,
                s = 8 * this._nDataBytes,
                a = 8 * e.sigBytes;
              r[a >>> 5] |= 128 << (24 - (a % 32));
              var i = t.floor(s / 4294967296),
                o = s;
              ((r[15 + (((a + 64) >>> 9) << 4)] =
                (16711935 & ((i << 8) | (i >>> 24))) |
                (4278255360 & ((i << 24) | (i >>> 8)))),
                (r[14 + (((a + 64) >>> 9) << 4)] =
                  (16711935 & ((o << 8) | (o >>> 24))) |
                  (4278255360 & ((o << 24) | (o >>> 8)))),
                (e.sigBytes = 4 * (r.length + 1)),
                this._process());
              for (var n = this._hash, c = n.words, l = 0; l < 4; l++) {
                var h = c[l];
                c[l] =
                  (16711935 & ((h << 8) | (h >>> 24))) |
                  (4278255360 & ((h << 24) | (h >>> 8)));
              }
              return n;
            },
            clone: function () {
              var e = i.clone.call(this);
              return ((e._hash = this._hash.clone()), e);
            },
          }));
          function l(e, t, r, s, a, i, o) {
            var n = e + ((t & r) | (~t & s)) + a + o;
            return ((n << i) | (n >>> (32 - i))) + t;
          }
          function h(e, t, r, s, a, i, o) {
            var n = e + ((t & s) | (r & ~s)) + a + o;
            return ((n << i) | (n >>> (32 - i))) + t;
          }
          function u(e, t, r, s, a, i, o) {
            var n = e + (t ^ r ^ s) + a + o;
            return ((n << i) | (n >>> (32 - i))) + t;
          }
          function d(e, t, r, s, a, i, o) {
            var n = e + (r ^ (t | ~s)) + a + o;
            return ((n << i) | (n >>> (32 - i))) + t;
          }
          ((r.MD5 = i._createHelper(c)), (r.HmacMD5 = i._createHmacHelper(c)));
        })(Math),
        e.MD5))),
    R.exports
  );
  var e;
}
var x,
  T = { exports: {} };
function P() {
  return x
    ? T.exports
    : ((x = 1),
      (T.exports =
        ((n = h()),
        (t = (e = n).lib),
        (r = t.WordArray),
        (s = t.Hasher),
        (a = e.algo),
        (i = []),
        (o = a.SHA1 =
          s.extend({
            _doReset: function () {
              this._hash = new r.init([
                1732584193, 4023233417, 2562383102, 271733878, 3285377520,
              ]);
            },
            _doProcessBlock: function (e, t) {
              for (
                var r = this._hash.words,
                  s = r[0],
                  a = r[1],
                  o = r[2],
                  n = r[3],
                  c = r[4],
                  l = 0;
                l < 80;
                l++
              ) {
                if (l < 16) i[l] = 0 | e[t + l];
                else {
                  var h = i[l - 3] ^ i[l - 8] ^ i[l - 14] ^ i[l - 16];
                  i[l] = (h << 1) | (h >>> 31);
                }
                var u = ((s << 5) | (s >>> 27)) + c + i[l];
                ((u +=
                  l < 20
                    ? 1518500249 + ((a & o) | (~a & n))
                    : l < 40
                      ? 1859775393 + (a ^ o ^ n)
                      : l < 60
                        ? ((a & o) | (a & n) | (o & n)) - 1894007588
                        : (a ^ o ^ n) - 899497514),
                  (c = n),
                  (n = o),
                  (o = (a << 30) | (a >>> 2)),
                  (a = s),
                  (s = u));
              }
              ((r[0] = (r[0] + s) | 0),
                (r[1] = (r[1] + a) | 0),
                (r[2] = (r[2] + o) | 0),
                (r[3] = (r[3] + n) | 0),
                (r[4] = (r[4] + c) | 0));
            },
            _doFinalize: function () {
              var e = this._data,
                t = e.words,
                r = 8 * this._nDataBytes,
                s = 8 * e.sigBytes;
              return (
                (t[s >>> 5] |= 128 << (24 - (s % 32))),
                (t[14 + (((s + 64) >>> 9) << 4)] = Math.floor(r / 4294967296)),
                (t[15 + (((s + 64) >>> 9) << 4)] = r),
                (e.sigBytes = 4 * t.length),
                this._process(),
                this._hash
              );
            },
            clone: function () {
              var e = s.clone.call(this);
              return ((e._hash = this._hash.clone()), e);
            },
          })),
        (e.SHA1 = s._createHelper(o)),
        (e.HmacSHA1 = s._createHmacHelper(o)),
        n.SHA1)));
  var e, t, r, s, a, i, o, n;
}
var A,
  M = { exports: {} };
function K() {
  return A
    ? M.exports
    : ((A = 1),
      (M.exports =
        ((e = h()),
        (function (t) {
          var r = e,
            s = r.lib,
            a = s.WordArray,
            i = s.Hasher,
            o = r.algo,
            n = [],
            c = [];
          !(function () {
            function e(e) {
              for (var r = t.sqrt(e), s = 2; s <= r; s++)
                if (!(e % s)) return !1;
              return !0;
            }
            function r(e) {
              return (4294967296 * (e - (0 | e))) | 0;
            }
            for (var s = 2, a = 0; a < 64;)
              (e(s) &&
                (a < 8 && (n[a] = r(t.pow(s, 0.5))),
                (c[a] = r(t.pow(s, 1 / 3))),
                a++),
                s++);
          })();
          var l = [],
            h = (o.SHA256 = i.extend({
              _doReset: function () {
                this._hash = new a.init(n.slice(0));
              },
              _doProcessBlock: function (e, t) {
                for (
                  var r = this._hash.words,
                    s = r[0],
                    a = r[1],
                    i = r[2],
                    o = r[3],
                    n = r[4],
                    h = r[5],
                    u = r[6],
                    d = r[7],
                    g = 0;
                  g < 64;
                  g++
                ) {
                  if (g < 16) l[g] = 0 | e[t + g];
                  else {
                    var y = l[g - 15],
                      p =
                        ((y << 25) | (y >>> 7)) ^
                        ((y << 14) | (y >>> 18)) ^
                        (y >>> 3),
                      f = l[g - 2],
                      v =
                        ((f << 15) | (f >>> 17)) ^
                        ((f << 13) | (f >>> 19)) ^
                        (f >>> 10);
                    l[g] = p + l[g - 7] + v + l[g - 16];
                  }
                  var m = (s & a) ^ (s & i) ^ (a & i),
                    w =
                      ((s << 30) | (s >>> 2)) ^
                      ((s << 19) | (s >>> 13)) ^
                      ((s << 10) | (s >>> 22)),
                    B =
                      d +
                      (((n << 26) | (n >>> 6)) ^
                        ((n << 21) | (n >>> 11)) ^
                        ((n << 7) | (n >>> 25))) +
                      ((n & h) ^ (~n & u)) +
                      c[g] +
                      l[g];
                  ((d = u),
                    (u = h),
                    (h = n),
                    (n = (o + B) | 0),
                    (o = i),
                    (i = a),
                    (a = s),
                    (s = (B + (w + m)) | 0));
                }
                ((r[0] = (r[0] + s) | 0),
                  (r[1] = (r[1] + a) | 0),
                  (r[2] = (r[2] + i) | 0),
                  (r[3] = (r[3] + o) | 0),
                  (r[4] = (r[4] + n) | 0),
                  (r[5] = (r[5] + h) | 0),
                  (r[6] = (r[6] + u) | 0),
                  (r[7] = (r[7] + d) | 0));
              },
              _doFinalize: function () {
                var e = this._data,
                  r = e.words,
                  s = 8 * this._nDataBytes,
                  a = 8 * e.sigBytes;
                return (
                  (r[a >>> 5] |= 128 << (24 - (a % 32))),
                  (r[14 + (((a + 64) >>> 9) << 4)] = t.floor(s / 4294967296)),
                  (r[15 + (((a + 64) >>> 9) << 4)] = s),
                  (e.sigBytes = 4 * r.length),
                  this._process(),
                  this._hash
                );
              },
              clone: function () {
                var e = i.clone.call(this);
                return ((e._hash = this._hash.clone()), e);
              },
            }));
          ((r.SHA256 = i._createHelper(h)),
            (r.HmacSHA256 = i._createHmacHelper(h)));
        })(Math),
        e.SHA256)));
  var e;
}
var V,
  E = { exports: {} };
var F,
  H = { exports: {} };
function G() {
  return (
    F ||
      ((F = 1),
      (H.exports =
        ((e = h()),
        g(),
        (function () {
          var t = e,
            r = t.lib.Hasher,
            s = t.x64,
            a = s.Word,
            i = s.WordArray,
            o = t.algo;
          function n() {
            return a.create.apply(a, arguments);
          }
          var c = [
              n(1116352408, 3609767458),
              n(1899447441, 602891725),
              n(3049323471, 3964484399),
              n(3921009573, 2173295548),
              n(961987163, 4081628472),
              n(1508970993, 3053834265),
              n(2453635748, 2937671579),
              n(2870763221, 3664609560),
              n(3624381080, 2734883394),
              n(310598401, 1164996542),
              n(607225278, 1323610764),
              n(1426881987, 3590304994),
              n(1925078388, 4068182383),
              n(2162078206, 991336113),
              n(2614888103, 633803317),
              n(3248222580, 3479774868),
              n(3835390401, 2666613458),
              n(4022224774, 944711139),
              n(264347078, 2341262773),
              n(604807628, 2007800933),
              n(770255983, 1495990901),
              n(1249150122, 1856431235),
              n(1555081692, 3175218132),
              n(1996064986, 2198950837),
              n(2554220882, 3999719339),
              n(2821834349, 766784016),
              n(2952996808, 2566594879),
              n(3210313671, 3203337956),
              n(3336571891, 1034457026),
              n(3584528711, 2466948901),
              n(113926993, 3758326383),
              n(338241895, 168717936),
              n(666307205, 1188179964),
              n(773529912, 1546045734),
              n(1294757372, 1522805485),
              n(1396182291, 2643833823),
              n(1695183700, 2343527390),
              n(1986661051, 1014477480),
              n(2177026350, 1206759142),
              n(2456956037, 344077627),
              n(2730485921, 1290863460),
              n(2820302411, 3158454273),
              n(3259730800, 3505952657),
              n(3345764771, 106217008),
              n(3516065817, 3606008344),
              n(3600352804, 1432725776),
              n(4094571909, 1467031594),
              n(275423344, 851169720),
              n(430227734, 3100823752),
              n(506948616, 1363258195),
              n(659060556, 3750685593),
              n(883997877, 3785050280),
              n(958139571, 3318307427),
              n(1322822218, 3812723403),
              n(1537002063, 2003034995),
              n(1747873779, 3602036899),
              n(1955562222, 1575990012),
              n(2024104815, 1125592928),
              n(2227730452, 2716904306),
              n(2361852424, 442776044),
              n(2428436474, 593698344),
              n(2756734187, 3733110249),
              n(3204031479, 2999351573),
              n(3329325298, 3815920427),
              n(3391569614, 3928383900),
              n(3515267271, 566280711),
              n(3940187606, 3454069534),
              n(4118630271, 4000239992),
              n(116418474, 1914138554),
              n(174292421, 2731055270),
              n(289380356, 3203993006),
              n(460393269, 320620315),
              n(685471733, 587496836),
              n(852142971, 1086792851),
              n(1017036298, 365543100),
              n(1126000580, 2618297676),
              n(1288033470, 3409855158),
              n(1501505948, 4234509866),
              n(1607167915, 987167468),
              n(1816402316, 1246189591),
            ],
            l = [];
          !(function () {
            for (var e = 0; e < 80; e++) l[e] = n();
          })();
          var h = (o.SHA512 = r.extend({
            _doReset: function () {
              this._hash = new i.init([
                new a.init(1779033703, 4089235720),
                new a.init(3144134277, 2227873595),
                new a.init(1013904242, 4271175723),
                new a.init(2773480762, 1595750129),
                new a.init(1359893119, 2917565137),
                new a.init(2600822924, 725511199),
                new a.init(528734635, 4215389547),
                new a.init(1541459225, 327033209),
              ]);
            },
            _doProcessBlock: function (e, t) {
              for (
                var r = this._hash.words,
                  s = r[0],
                  a = r[1],
                  i = r[2],
                  o = r[3],
                  n = r[4],
                  h = r[5],
                  u = r[6],
                  d = r[7],
                  g = s.high,
                  y = s.low,
                  p = a.high,
                  f = a.low,
                  v = i.high,
                  m = i.low,
                  w = o.high,
                  B = o.low,
                  D = n.high,
                  S = n.low,
                  C = h.high,
                  k = h.low,
                  _ = u.high,
                  b = u.low,
                  R = d.high,
                  L = d.low,
                  x = g,
                  T = y,
                  P = p,
                  A = f,
                  M = v,
                  K = m,
                  V = w,
                  E = B,
                  F = D,
                  H = S,
                  G = C,
                  O = k,
                  W = _,
                  z = b,
                  Q = R,
                  I = L,
                  N = 0;
                N < 80;
                N++
              ) {
                var U,
                  j,
                  $ = l[N];
                if (N < 16)
                  ((j = $.high = 0 | e[t + 2 * N]),
                    (U = $.low = 0 | e[t + 2 * N + 1]));
                else {
                  var X = l[N - 15],
                    Y = X.high,
                    q = X.low,
                    J =
                      ((Y >>> 1) | (q << 31)) ^
                      ((Y >>> 8) | (q << 24)) ^
                      (Y >>> 7),
                    Z =
                      ((q >>> 1) | (Y << 31)) ^
                      ((q >>> 8) | (Y << 24)) ^
                      ((q >>> 7) | (Y << 25)),
                    ee = l[N - 2],
                    te = ee.high,
                    re = ee.low,
                    se =
                      ((te >>> 19) | (re << 13)) ^
                      ((te << 3) | (re >>> 29)) ^
                      (te >>> 6),
                    ae =
                      ((re >>> 19) | (te << 13)) ^
                      ((re << 3) | (te >>> 29)) ^
                      ((re >>> 6) | (te << 26)),
                    ie = l[N - 7],
                    oe = ie.high,
                    ne = ie.low,
                    ce = l[N - 16],
                    le = ce.high,
                    he = ce.low;
                  ((j =
                    (j =
                      (j = J + oe + ((U = Z + ne) >>> 0 < Z >>> 0 ? 1 : 0)) +
                      se +
                      ((U += ae) >>> 0 < ae >>> 0 ? 1 : 0)) +
                    le +
                    ((U += he) >>> 0 < he >>> 0 ? 1 : 0)),
                    ($.high = j),
                    ($.low = U));
                }
                var ue,
                  de = (F & G) ^ (~F & W),
                  ge = (H & O) ^ (~H & z),
                  ye = (x & P) ^ (x & M) ^ (P & M),
                  pe = (T & A) ^ (T & K) ^ (A & K),
                  fe =
                    ((x >>> 28) | (T << 4)) ^
                    ((x << 30) | (T >>> 2)) ^
                    ((x << 25) | (T >>> 7)),
                  ve =
                    ((T >>> 28) | (x << 4)) ^
                    ((T << 30) | (x >>> 2)) ^
                    ((T << 25) | (x >>> 7)),
                  me =
                    ((F >>> 14) | (H << 18)) ^
                    ((F >>> 18) | (H << 14)) ^
                    ((F << 23) | (H >>> 9)),
                  we =
                    ((H >>> 14) | (F << 18)) ^
                    ((H >>> 18) | (F << 14)) ^
                    ((H << 23) | (F >>> 9)),
                  Be = c[N],
                  De = Be.high,
                  Se = Be.low,
                  Ce = Q + me + ((ue = I + we) >>> 0 < I >>> 0 ? 1 : 0),
                  ke = ve + pe;
                ((Q = W),
                  (I = z),
                  (W = G),
                  (z = O),
                  (G = F),
                  (O = H),
                  (F =
                    (V +
                      (Ce =
                        (Ce =
                          (Ce =
                            Ce + de + ((ue += ge) >>> 0 < ge >>> 0 ? 1 : 0)) +
                          De +
                          ((ue += Se) >>> 0 < Se >>> 0 ? 1 : 0)) +
                        j +
                        ((ue += U) >>> 0 < U >>> 0 ? 1 : 0)) +
                      ((H = (E + ue) | 0) >>> 0 < E >>> 0 ? 1 : 0)) |
                    0),
                  (V = M),
                  (E = K),
                  (M = P),
                  (K = A),
                  (P = x),
                  (A = T),
                  (x =
                    (Ce +
                      (fe + ye + (ke >>> 0 < ve >>> 0 ? 1 : 0)) +
                      ((T = (ue + ke) | 0) >>> 0 < ue >>> 0 ? 1 : 0)) |
                    0));
              }
              ((y = s.low = y + T),
                (s.high = g + x + (y >>> 0 < T >>> 0 ? 1 : 0)),
                (f = a.low = f + A),
                (a.high = p + P + (f >>> 0 < A >>> 0 ? 1 : 0)),
                (m = i.low = m + K),
                (i.high = v + M + (m >>> 0 < K >>> 0 ? 1 : 0)),
                (B = o.low = B + E),
                (o.high = w + V + (B >>> 0 < E >>> 0 ? 1 : 0)),
                (S = n.low = S + H),
                (n.high = D + F + (S >>> 0 < H >>> 0 ? 1 : 0)),
                (k = h.low = k + O),
                (h.high = C + G + (k >>> 0 < O >>> 0 ? 1 : 0)),
                (b = u.low = b + z),
                (u.high = _ + W + (b >>> 0 < z >>> 0 ? 1 : 0)),
                (L = d.low = L + I),
                (d.high = R + Q + (L >>> 0 < I >>> 0 ? 1 : 0)));
            },
            _doFinalize: function () {
              var e = this._data,
                t = e.words,
                r = 8 * this._nDataBytes,
                s = 8 * e.sigBytes;
              return (
                (t[s >>> 5] |= 128 << (24 - (s % 32))),
                (t[30 + (((s + 128) >>> 10) << 5)] = Math.floor(
                  r / 4294967296,
                )),
                (t[31 + (((s + 128) >>> 10) << 5)] = r),
                (e.sigBytes = 4 * t.length),
                this._process(),
                this._hash.toX32()
              );
            },
            clone: function () {
              var e = r.clone.call(this);
              return ((e._hash = this._hash.clone()), e);
            },
            blockSize: 32,
          }));
          ((t.SHA512 = r._createHelper(h)),
            (t.HmacSHA512 = r._createHmacHelper(h)));
        })(),
        e.SHA512))),
    H.exports
  );
  var e;
}
var O,
  W = { exports: {} };
var z,
  Q = { exports: {} };
function I() {
  return z
    ? Q.exports
    : ((z = 1),
      (Q.exports =
        ((e = h()),
        g(),
        (function (t) {
          var r = e,
            s = r.lib,
            a = s.WordArray,
            i = s.Hasher,
            o = r.x64.Word,
            n = r.algo,
            c = [],
            l = [],
            h = [];
          !(function () {
            for (var e = 1, t = 0, r = 0; r < 24; r++) {
              c[e + 5 * t] = (((r + 1) * (r + 2)) / 2) % 64;
              var s = (2 * e + 3 * t) % 5;
              ((e = t % 5), (t = s));
            }
            for (e = 0; e < 5; e++)
              for (t = 0; t < 5; t++)
                l[e + 5 * t] = t + ((2 * e + 3 * t) % 5) * 5;
            for (var a = 1, i = 0; i < 24; i++) {
              for (var n = 0, u = 0, d = 0; d < 7; d++) {
                if (1 & a) {
                  var g = (1 << d) - 1;
                  g < 32 ? (u ^= 1 << g) : (n ^= 1 << (g - 32));
                }
                128 & a ? (a = (a << 1) ^ 113) : (a <<= 1);
              }
              h[i] = o.create(n, u);
            }
          })();
          var u = [];
          !(function () {
            for (var e = 0; e < 25; e++) u[e] = o.create();
          })();
          var d = (n.SHA3 = i.extend({
            cfg: i.cfg.extend({ outputLength: 512 }),
            _doReset: function () {
              for (var e = (this._state = []), t = 0; t < 25; t++)
                e[t] = new o.init();
              this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32;
            },
            _doProcessBlock: function (e, t) {
              for (
                var r = this._state, s = this.blockSize / 2, a = 0;
                a < s;
                a++
              ) {
                var i = e[t + 2 * a],
                  o = e[t + 2 * a + 1];
                ((i =
                  (16711935 & ((i << 8) | (i >>> 24))) |
                  (4278255360 & ((i << 24) | (i >>> 8)))),
                  (o =
                    (16711935 & ((o << 8) | (o >>> 24))) |
                    (4278255360 & ((o << 24) | (o >>> 8)))),
                  ((L = r[a]).high ^= o),
                  (L.low ^= i));
              }
              for (var n = 0; n < 24; n++) {
                for (var d = 0; d < 5; d++) {
                  for (var g = 0, y = 0, p = 0; p < 5; p++)
                    ((g ^= (L = r[d + 5 * p]).high), (y ^= L.low));
                  var f = u[d];
                  ((f.high = g), (f.low = y));
                }
                for (d = 0; d < 5; d++) {
                  var v = u[(d + 4) % 5],
                    m = u[(d + 1) % 5],
                    w = m.high,
                    B = m.low;
                  for (
                    g = v.high ^ ((w << 1) | (B >>> 31)),
                      y = v.low ^ ((B << 1) | (w >>> 31)),
                      p = 0;
                    p < 5;
                    p++
                  )
                    (((L = r[d + 5 * p]).high ^= g), (L.low ^= y));
                }
                for (var D = 1; D < 25; D++) {
                  var S = (L = r[D]).high,
                    C = L.low,
                    k = c[D];
                  k < 32
                    ? ((g = (S << k) | (C >>> (32 - k))),
                      (y = (C << k) | (S >>> (32 - k))))
                    : ((g = (C << (k - 32)) | (S >>> (64 - k))),
                      (y = (S << (k - 32)) | (C >>> (64 - k))));
                  var _ = u[l[D]];
                  ((_.high = g), (_.low = y));
                }
                var b = u[0],
                  R = r[0];
                for (b.high = R.high, b.low = R.low, d = 0; d < 5; d++)
                  for (p = 0; p < 5; p++) {
                    var L = r[(D = d + 5 * p)],
                      x = u[D],
                      T = u[((d + 1) % 5) + 5 * p],
                      P = u[((d + 2) % 5) + 5 * p];
                    ((L.high = x.high ^ (~T.high & P.high)),
                      (L.low = x.low ^ (~T.low & P.low)));
                  }
                L = r[0];
                var A = h[n];
                ((L.high ^= A.high), (L.low ^= A.low));
              }
            },
            _doFinalize: function () {
              var e = this._data,
                r = e.words;
              this._nDataBytes;
              var s = 8 * e.sigBytes,
                i = 32 * this.blockSize;
              ((r[s >>> 5] |= 1 << (24 - (s % 32))),
                (r[((t.ceil((s + 1) / i) * i) >>> 5) - 1] |= 128),
                (e.sigBytes = 4 * r.length),
                this._process());
              for (
                var o = this._state,
                  n = this.cfg.outputLength / 8,
                  c = n / 8,
                  l = [],
                  h = 0;
                h < c;
                h++
              ) {
                var u = o[h],
                  d = u.high,
                  g = u.low;
                ((d =
                  (16711935 & ((d << 8) | (d >>> 24))) |
                  (4278255360 & ((d << 24) | (d >>> 8)))),
                  (g =
                    (16711935 & ((g << 8) | (g >>> 24))) |
                    (4278255360 & ((g << 24) | (g >>> 8)))),
                  l.push(g),
                  l.push(d));
              }
              return new a.init(l, n);
            },
            clone: function () {
              for (
                var e = i.clone.call(this),
                  t = (e._state = this._state.slice(0)),
                  r = 0;
                r < 25;
                r++
              )
                t[r] = t[r].clone();
              return e;
            },
          }));
          ((r.SHA3 = i._createHelper(d)),
            (r.HmacSHA3 = i._createHmacHelper(d)));
        })(Math),
        e.SHA3)));
  var e;
}
var N,
  U = { exports: {} };
var j,
  $ = { exports: {} };
function X() {
  return j
    ? $.exports
    : ((j = 1),
      ($.exports =
        ((e = h()),
        (r = (t = e).lib.Base),
        (s = t.enc.Utf8),
        void (t.algo.HMAC = r.extend({
          init: function (e, t) {
            ((e = this._hasher = new e.init()),
              "string" == typeof t && (t = s.parse(t)));
            var r = e.blockSize,
              a = 4 * r;
            (t.sigBytes > a && (t = e.finalize(t)), t.clamp());
            for (
              var i = (this._oKey = t.clone()),
                o = (this._iKey = t.clone()),
                n = i.words,
                c = o.words,
                l = 0;
              l < r;
              l++
            )
              ((n[l] ^= 1549556828), (c[l] ^= 909522486));
            ((i.sigBytes = o.sigBytes = a), this.reset());
          },
          reset: function () {
            var e = this._hasher;
            (e.reset(), e.update(this._iKey));
          },
          update: function (e) {
            return (this._hasher.update(e), this);
          },
          finalize: function (e) {
            var t = this._hasher,
              r = t.finalize(e);
            return (t.reset(), t.finalize(this._oKey.clone().concat(r)));
          },
        })))));
  var e, t, r, s;
}
var Y,
  q = { exports: {} };
var J,
  Z = { exports: {} };
function ee() {
  return J
    ? Z.exports
    : ((J = 1),
      (Z.exports =
        ((n = h()),
        P(),
        X(),
        (t = (e = n).lib),
        (r = t.Base),
        (s = t.WordArray),
        (a = e.algo),
        (i = a.MD5),
        (o = a.EvpKDF =
          r.extend({
            cfg: r.extend({ keySize: 4, hasher: i, iterations: 1 }),
            init: function (e) {
              this.cfg = this.cfg.extend(e);
            },
            compute: function (e, t) {
              for (
                var r,
                  a = this.cfg,
                  i = a.hasher.create(),
                  o = s.create(),
                  n = o.words,
                  c = a.keySize,
                  l = a.iterations;
                n.length < c;
              ) {
                (r && i.update(r), (r = i.update(e).finalize(t)), i.reset());
                for (var h = 1; h < l; h++) ((r = i.finalize(r)), i.reset());
                o.concat(r);
              }
              return ((o.sigBytes = 4 * c), o);
            },
          })),
        (e.EvpKDF = function (e, t, r) {
          return o.create(r).compute(e, t);
        }),
        n.EvpKDF)));
  var e, t, r, s, a, i, o, n;
}
var te,
  re = { exports: {} };
function se() {
  return te
    ? re.exports
    : ((te = 1),
      (re.exports =
        ((e = h()),
        ee(),
        void (
          e.lib.Cipher ||
          (function (t) {
            var r = e,
              s = r.lib,
              a = s.Base,
              i = s.WordArray,
              o = s.BufferedBlockAlgorithm,
              n = r.enc;
            n.Utf8;
            var c = n.Base64,
              l = r.algo.EvpKDF,
              h = (s.Cipher = o.extend({
                cfg: a.extend(),
                createEncryptor: function (e, t) {
                  return this.create(this._ENC_XFORM_MODE, e, t);
                },
                createDecryptor: function (e, t) {
                  return this.create(this._DEC_XFORM_MODE, e, t);
                },
                init: function (e, t, r) {
                  ((this.cfg = this.cfg.extend(r)),
                    (this._xformMode = e),
                    (this._key = t),
                    this.reset());
                },
                reset: function () {
                  (o.reset.call(this), this._doReset());
                },
                process: function (e) {
                  return (this._append(e), this._process());
                },
                finalize: function (e) {
                  return (e && this._append(e), this._doFinalize());
                },
                keySize: 4,
                ivSize: 4,
                _ENC_XFORM_MODE: 1,
                _DEC_XFORM_MODE: 2,
                _createHelper: (function () {
                  function e(e) {
                    return "string" == typeof e ? w : v;
                  }
                  return function (t) {
                    return {
                      encrypt: function (r, s, a) {
                        return e(s).encrypt(t, r, s, a);
                      },
                      decrypt: function (r, s, a) {
                        return e(s).decrypt(t, r, s, a);
                      },
                    };
                  };
                })(),
              }));
            s.StreamCipher = h.extend({
              _doFinalize: function () {
                return this._process(!0);
              },
              blockSize: 1,
            });
            var u = (r.mode = {}),
              d = (s.BlockCipherMode = a.extend({
                createEncryptor: function (e, t) {
                  return this.Encryptor.create(e, t);
                },
                createDecryptor: function (e, t) {
                  return this.Decryptor.create(e, t);
                },
                init: function (e, t) {
                  ((this._cipher = e), (this._iv = t));
                },
              })),
              g = (u.CBC = (function () {
                var e = d.extend();
                function r(e, r, s) {
                  var a,
                    i = this._iv;
                  i ? ((a = i), (this._iv = t)) : (a = this._prevBlock);
                  for (var o = 0; o < s; o++) e[r + o] ^= a[o];
                }
                return (
                  (e.Encryptor = e.extend({
                    processBlock: function (e, t) {
                      var s = this._cipher,
                        a = s.blockSize;
                      (r.call(this, e, t, a),
                        s.encryptBlock(e, t),
                        (this._prevBlock = e.slice(t, t + a)));
                    },
                  })),
                  (e.Decryptor = e.extend({
                    processBlock: function (e, t) {
                      var s = this._cipher,
                        a = s.blockSize,
                        i = e.slice(t, t + a);
                      (s.decryptBlock(e, t),
                        r.call(this, e, t, a),
                        (this._prevBlock = i));
                    },
                  })),
                  e
                );
              })()),
              y = ((r.pad = {}).Pkcs7 = {
                pad: function (e, t) {
                  for (
                    var r = 4 * t,
                      s = r - (e.sigBytes % r),
                      a = (s << 24) | (s << 16) | (s << 8) | s,
                      o = [],
                      n = 0;
                    n < s;
                    n += 4
                  )
                    o.push(a);
                  var c = i.create(o, s);
                  e.concat(c);
                },
                unpad: function (e) {
                  var t = 255 & e.words[(e.sigBytes - 1) >>> 2];
                  e.sigBytes -= t;
                },
              });
            s.BlockCipher = h.extend({
              cfg: h.cfg.extend({ mode: g, padding: y }),
              reset: function () {
                var e;
                h.reset.call(this);
                var t = this.cfg,
                  r = t.iv,
                  s = t.mode;
                (this._xformMode == this._ENC_XFORM_MODE
                  ? (e = s.createEncryptor)
                  : ((e = s.createDecryptor), (this._minBufferSize = 1)),
                  this._mode && this._mode.__creator == e
                    ? this._mode.init(this, r && r.words)
                    : ((this._mode = e.call(s, this, r && r.words)),
                      (this._mode.__creator = e)));
              },
              _doProcessBlock: function (e, t) {
                this._mode.processBlock(e, t);
              },
              _doFinalize: function () {
                var e,
                  t = this.cfg.padding;
                return (
                  this._xformMode == this._ENC_XFORM_MODE
                    ? (t.pad(this._data, this.blockSize),
                      (e = this._process(!0)))
                    : ((e = this._process(!0)), t.unpad(e)),
                  e
                );
              },
              blockSize: 4,
            });
            var p = (s.CipherParams = a.extend({
                init: function (e) {
                  this.mixIn(e);
                },
                toString: function (e) {
                  return (e || this.formatter).stringify(this);
                },
              })),
              f = ((r.format = {}).OpenSSL = {
                stringify: function (e) {
                  var t = e.ciphertext,
                    r = e.salt;
                  return (
                    r
                      ? i.create([1398893684, 1701076831]).concat(r).concat(t)
                      : t
                  ).toString(c);
                },
                parse: function (e) {
                  var t,
                    r = c.parse(e),
                    s = r.words;
                  return (
                    1398893684 == s[0] &&
                      1701076831 == s[1] &&
                      ((t = i.create(s.slice(2, 4))),
                      s.splice(0, 4),
                      (r.sigBytes -= 16)),
                    p.create({ ciphertext: r, salt: t })
                  );
                },
              }),
              v = (s.SerializableCipher = a.extend({
                cfg: a.extend({ format: f }),
                encrypt: function (e, t, r, s) {
                  s = this.cfg.extend(s);
                  var a = e.createEncryptor(r, s),
                    i = a.finalize(t),
                    o = a.cfg;
                  return p.create({
                    ciphertext: i,
                    key: r,
                    iv: o.iv,
                    algorithm: e,
                    mode: o.mode,
                    padding: o.padding,
                    blockSize: e.blockSize,
                    formatter: s.format,
                  });
                },
                decrypt: function (e, t, r, s) {
                  return (
                    (s = this.cfg.extend(s)),
                    (t = this._parse(t, s.format)),
                    e.createDecryptor(r, s).finalize(t.ciphertext)
                  );
                },
                _parse: function (e, t) {
                  return "string" == typeof e ? t.parse(e, this) : e;
                },
              })),
              m = ((r.kdf = {}).OpenSSL = {
                execute: function (e, t, r, s, a) {
                  if ((s || (s = i.random(8)), a))
                    o = l.create({ keySize: t + r, hasher: a }).compute(e, s);
                  else var o = l.create({ keySize: t + r }).compute(e, s);
                  var n = i.create(o.words.slice(t), 4 * r);
                  return (
                    (o.sigBytes = 4 * t),
                    p.create({ key: o, iv: n, salt: s })
                  );
                },
              }),
              w = (s.PasswordBasedCipher = v.extend({
                cfg: v.cfg.extend({ kdf: m }),
                encrypt: function (e, t, r, s) {
                  var a = (s = this.cfg.extend(s)).kdf.execute(
                    r,
                    e.keySize,
                    e.ivSize,
                    s.salt,
                    s.hasher,
                  );
                  s.iv = a.iv;
                  var i = v.encrypt.call(this, e, t, a.key, s);
                  return (i.mixIn(a), i);
                },
                decrypt: function (e, t, r, s) {
                  ((s = this.cfg.extend(s)), (t = this._parse(t, s.format)));
                  var a = s.kdf.execute(
                    r,
                    e.keySize,
                    e.ivSize,
                    t.salt,
                    s.hasher,
                  );
                  return ((s.iv = a.iv), v.decrypt.call(this, e, t, a.key, s));
                },
              }));
          })()
        ))));
  var e;
}
var ae,
  ie = { exports: {} };
function oe() {
  return ae
    ? ie.exports
    : ((ae = 1),
      (ie.exports =
        ((e = h()),
        se(),
        (e.mode.CFB = (function () {
          var t = e.lib.BlockCipherMode.extend();
          function r(e, t, r, s) {
            var a,
              i = this._iv;
            (i
              ? ((a = i.slice(0)), (this._iv = void 0))
              : (a = this._prevBlock),
              s.encryptBlock(a, 0));
            for (var o = 0; o < r; o++) e[t + o] ^= a[o];
          }
          return (
            (t.Encryptor = t.extend({
              processBlock: function (e, t) {
                var s = this._cipher,
                  a = s.blockSize;
                (r.call(this, e, t, a, s),
                  (this._prevBlock = e.slice(t, t + a)));
              },
            })),
            (t.Decryptor = t.extend({
              processBlock: function (e, t) {
                var s = this._cipher,
                  a = s.blockSize,
                  i = e.slice(t, t + a);
                (r.call(this, e, t, a, s), (this._prevBlock = i));
              },
            })),
            t
          );
        })()),
        e.mode.CFB)));
  var e;
}
var ne,
  ce = { exports: {} };
function le() {
  return ne
    ? ce.exports
    : ((ne = 1),
      (ce.exports =
        ((r = h()),
        se(),
        (r.mode.CTR =
          ((e = r.lib.BlockCipherMode.extend()),
          (t = e.Encryptor =
            e.extend({
              processBlock: function (e, t) {
                var r = this._cipher,
                  s = r.blockSize,
                  a = this._iv,
                  i = this._counter;
                a && ((i = this._counter = a.slice(0)), (this._iv = void 0));
                var o = i.slice(0);
                (r.encryptBlock(o, 0), (i[s - 1] = (i[s - 1] + 1) | 0));
                for (var n = 0; n < s; n++) e[t + n] ^= o[n];
              },
            })),
          (e.Decryptor = t),
          e)),
        r.mode.CTR)));
  var e, t, r;
}
var he,
  ue = { exports: {} };
function de() {
  return he
    ? ue.exports
    : ((he = 1),
      (ue.exports =
        ((e = h()),
        se(),
        /** @preserve
         * Counter block mode compatible with  Dr Brian Gladman fileenc.c
         * derived from CryptoJS.mode.CTR
         * Jan Hruby jhruby.web@gmail.com
         */
        (e.mode.CTRGladman = (function () {
          var t = e.lib.BlockCipherMode.extend();
          function r(e) {
            if (255 & ~(e >> 24)) e += 1 << 24;
            else {
              var t = (e >> 16) & 255,
                r = (e >> 8) & 255,
                s = 255 & e;
              (255 === t
                ? ((t = 0),
                  255 === r ? ((r = 0), 255 === s ? (s = 0) : ++s) : ++r)
                : ++t,
                (e = 0),
                (e += t << 16),
                (e += r << 8),
                (e += s));
            }
            return e;
          }
          function s(e) {
            return (0 === (e[0] = r(e[0])) && (e[1] = r(e[1])), e);
          }
          var a = (t.Encryptor = t.extend({
            processBlock: function (e, t) {
              var r = this._cipher,
                a = r.blockSize,
                i = this._iv,
                o = this._counter;
              (i && ((o = this._counter = i.slice(0)), (this._iv = void 0)),
                s(o));
              var n = o.slice(0);
              r.encryptBlock(n, 0);
              for (var c = 0; c < a; c++) e[t + c] ^= n[c];
            },
          }));
          return ((t.Decryptor = a), t);
        })()),
        e.mode.CTRGladman)));
  var e;
}
var ge,
  ye = { exports: {} };
function pe() {
  return ge
    ? ye.exports
    : ((ge = 1),
      (ye.exports =
        ((r = h()),
        se(),
        (r.mode.OFB =
          ((e = r.lib.BlockCipherMode.extend()),
          (t = e.Encryptor =
            e.extend({
              processBlock: function (e, t) {
                var r = this._cipher,
                  s = r.blockSize,
                  a = this._iv,
                  i = this._keystream;
                (a && ((i = this._keystream = a.slice(0)), (this._iv = void 0)),
                  r.encryptBlock(i, 0));
                for (var o = 0; o < s; o++) e[t + o] ^= i[o];
              },
            })),
          (e.Decryptor = t),
          e)),
        r.mode.OFB)));
  var e, t, r;
}
var fe,
  ve = { exports: {} };
var me,
  we = { exports: {} };
var Be,
  De = { exports: {} };
var Se,
  Ce = { exports: {} };
var ke,
  _e = { exports: {} };
var be,
  Re = { exports: {} };
var Le,
  xe = { exports: {} };
var Te,
  Pe = { exports: {} };
var Ae,
  Me = { exports: {} };
function Ke() {
  return Ae
    ? Me.exports
    : ((Ae = 1),
      (Me.exports =
        ((e = h()),
        S(),
        L(),
        ee(),
        se(),
        (function () {
          var t = e,
            r = t.lib,
            s = r.WordArray,
            a = r.BlockCipher,
            i = t.algo,
            o = [
              57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59,
              51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23,
              15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13,
              5, 28, 20, 12, 4,
            ],
            n = [
              14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8,
              16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40, 51, 45, 33,
              48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32,
            ],
            c = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28],
            l = [
              {
                0: 8421888,
                268435456: 32768,
                536870912: 8421378,
                805306368: 2,
                1073741824: 512,
                1342177280: 8421890,
                1610612736: 8389122,
                1879048192: 8388608,
                2147483648: 514,
                2415919104: 8389120,
                2684354560: 33280,
                2952790016: 8421376,
                3221225472: 32770,
                3489660928: 8388610,
                3758096384: 0,
                4026531840: 33282,
                134217728: 0,
                402653184: 8421890,
                671088640: 33282,
                939524096: 32768,
                1207959552: 8421888,
                1476395008: 512,
                1744830464: 8421378,
                2013265920: 2,
                2281701376: 8389120,
                2550136832: 33280,
                2818572288: 8421376,
                3087007744: 8389122,
                3355443200: 8388610,
                3623878656: 32770,
                3892314112: 514,
                4160749568: 8388608,
                1: 32768,
                268435457: 2,
                536870913: 8421888,
                805306369: 8388608,
                1073741825: 8421378,
                1342177281: 33280,
                1610612737: 512,
                1879048193: 8389122,
                2147483649: 8421890,
                2415919105: 8421376,
                2684354561: 8388610,
                2952790017: 33282,
                3221225473: 514,
                3489660929: 8389120,
                3758096385: 32770,
                4026531841: 0,
                134217729: 8421890,
                402653185: 8421376,
                671088641: 8388608,
                939524097: 512,
                1207959553: 32768,
                1476395009: 8388610,
                1744830465: 2,
                2013265921: 33282,
                2281701377: 32770,
                2550136833: 8389122,
                2818572289: 514,
                3087007745: 8421888,
                3355443201: 8389120,
                3623878657: 0,
                3892314113: 33280,
                4160749569: 8421378,
              },
              {
                0: 1074282512,
                16777216: 16384,
                33554432: 524288,
                50331648: 1074266128,
                67108864: 1073741840,
                83886080: 1074282496,
                100663296: 1073758208,
                117440512: 16,
                134217728: 540672,
                150994944: 1073758224,
                167772160: 1073741824,
                184549376: 540688,
                201326592: 524304,
                218103808: 0,
                234881024: 16400,
                251658240: 1074266112,
                8388608: 1073758208,
                25165824: 540688,
                41943040: 16,
                58720256: 1073758224,
                75497472: 1074282512,
                92274688: 1073741824,
                109051904: 524288,
                125829120: 1074266128,
                142606336: 524304,
                159383552: 0,
                176160768: 16384,
                192937984: 1074266112,
                209715200: 1073741840,
                226492416: 540672,
                243269632: 1074282496,
                260046848: 16400,
                268435456: 0,
                285212672: 1074266128,
                301989888: 1073758224,
                318767104: 1074282496,
                335544320: 1074266112,
                352321536: 16,
                369098752: 540688,
                385875968: 16384,
                402653184: 16400,
                419430400: 524288,
                436207616: 524304,
                452984832: 1073741840,
                469762048: 540672,
                486539264: 1073758208,
                503316480: 1073741824,
                520093696: 1074282512,
                276824064: 540688,
                293601280: 524288,
                310378496: 1074266112,
                327155712: 16384,
                343932928: 1073758208,
                360710144: 1074282512,
                377487360: 16,
                394264576: 1073741824,
                411041792: 1074282496,
                427819008: 1073741840,
                444596224: 1073758224,
                461373440: 524304,
                478150656: 0,
                494927872: 16400,
                511705088: 1074266128,
                528482304: 540672,
              },
              {
                0: 260,
                1048576: 0,
                2097152: 67109120,
                3145728: 65796,
                4194304: 65540,
                5242880: 67108868,
                6291456: 67174660,
                7340032: 67174400,
                8388608: 67108864,
                9437184: 67174656,
                10485760: 65792,
                11534336: 67174404,
                12582912: 67109124,
                13631488: 65536,
                14680064: 4,
                15728640: 256,
                524288: 67174656,
                1572864: 67174404,
                2621440: 0,
                3670016: 67109120,
                4718592: 67108868,
                5767168: 65536,
                6815744: 65540,
                7864320: 260,
                8912896: 4,
                9961472: 256,
                11010048: 67174400,
                12058624: 65796,
                13107200: 65792,
                14155776: 67109124,
                15204352: 67174660,
                16252928: 67108864,
                16777216: 67174656,
                17825792: 65540,
                18874368: 65536,
                19922944: 67109120,
                20971520: 256,
                22020096: 67174660,
                23068672: 67108868,
                24117248: 0,
                25165824: 67109124,
                26214400: 67108864,
                27262976: 4,
                28311552: 65792,
                29360128: 67174400,
                30408704: 260,
                31457280: 65796,
                32505856: 67174404,
                17301504: 67108864,
                18350080: 260,
                19398656: 67174656,
                20447232: 0,
                21495808: 65540,
                22544384: 67109120,
                23592960: 256,
                24641536: 67174404,
                25690112: 65536,
                26738688: 67174660,
                27787264: 65796,
                28835840: 67108868,
                29884416: 67109124,
                30932992: 67174400,
                31981568: 4,
                33030144: 65792,
              },
              {
                0: 2151682048,
                65536: 2147487808,
                131072: 4198464,
                196608: 2151677952,
                262144: 0,
                327680: 4198400,
                393216: 2147483712,
                458752: 4194368,
                524288: 2147483648,
                589824: 4194304,
                655360: 64,
                720896: 2147487744,
                786432: 2151678016,
                851968: 4160,
                917504: 4096,
                983040: 2151682112,
                32768: 2147487808,
                98304: 64,
                163840: 2151678016,
                229376: 2147487744,
                294912: 4198400,
                360448: 2151682112,
                425984: 0,
                491520: 2151677952,
                557056: 4096,
                622592: 2151682048,
                688128: 4194304,
                753664: 4160,
                819200: 2147483648,
                884736: 4194368,
                950272: 4198464,
                1015808: 2147483712,
                1048576: 4194368,
                1114112: 4198400,
                1179648: 2147483712,
                1245184: 0,
                1310720: 4160,
                1376256: 2151678016,
                1441792: 2151682048,
                1507328: 2147487808,
                1572864: 2151682112,
                1638400: 2147483648,
                1703936: 2151677952,
                1769472: 4198464,
                1835008: 2147487744,
                1900544: 4194304,
                1966080: 64,
                2031616: 4096,
                1081344: 2151677952,
                1146880: 2151682112,
                1212416: 0,
                1277952: 4198400,
                1343488: 4194368,
                1409024: 2147483648,
                1474560: 2147487808,
                1540096: 64,
                1605632: 2147483712,
                1671168: 4096,
                1736704: 2147487744,
                1802240: 2151678016,
                1867776: 4160,
                1933312: 2151682048,
                1998848: 4194304,
                2064384: 4198464,
              },
              {
                0: 128,
                4096: 17039360,
                8192: 262144,
                12288: 536870912,
                16384: 537133184,
                20480: 16777344,
                24576: 553648256,
                28672: 262272,
                32768: 16777216,
                36864: 537133056,
                40960: 536871040,
                45056: 553910400,
                49152: 553910272,
                53248: 0,
                57344: 17039488,
                61440: 553648128,
                2048: 17039488,
                6144: 553648256,
                10240: 128,
                14336: 17039360,
                18432: 262144,
                22528: 537133184,
                26624: 553910272,
                30720: 536870912,
                34816: 537133056,
                38912: 0,
                43008: 553910400,
                47104: 16777344,
                51200: 536871040,
                55296: 553648128,
                59392: 16777216,
                63488: 262272,
                65536: 262144,
                69632: 128,
                73728: 536870912,
                77824: 553648256,
                81920: 16777344,
                86016: 553910272,
                90112: 537133184,
                94208: 16777216,
                98304: 553910400,
                102400: 553648128,
                106496: 17039360,
                110592: 537133056,
                114688: 262272,
                118784: 536871040,
                122880: 0,
                126976: 17039488,
                67584: 553648256,
                71680: 16777216,
                75776: 17039360,
                79872: 537133184,
                83968: 536870912,
                88064: 17039488,
                92160: 128,
                96256: 553910272,
                100352: 262272,
                104448: 553910400,
                108544: 0,
                112640: 553648128,
                116736: 16777344,
                120832: 262144,
                124928: 537133056,
                129024: 536871040,
              },
              {
                0: 268435464,
                256: 8192,
                512: 270532608,
                768: 270540808,
                1024: 268443648,
                1280: 2097152,
                1536: 2097160,
                1792: 268435456,
                2048: 0,
                2304: 268443656,
                2560: 2105344,
                2816: 8,
                3072: 270532616,
                3328: 2105352,
                3584: 8200,
                3840: 270540800,
                128: 270532608,
                384: 270540808,
                640: 8,
                896: 2097152,
                1152: 2105352,
                1408: 268435464,
                1664: 268443648,
                1920: 8200,
                2176: 2097160,
                2432: 8192,
                2688: 268443656,
                2944: 270532616,
                3200: 0,
                3456: 270540800,
                3712: 2105344,
                3968: 268435456,
                4096: 268443648,
                4352: 270532616,
                4608: 270540808,
                4864: 8200,
                5120: 2097152,
                5376: 268435456,
                5632: 268435464,
                5888: 2105344,
                6144: 2105352,
                6400: 0,
                6656: 8,
                6912: 270532608,
                7168: 8192,
                7424: 268443656,
                7680: 270540800,
                7936: 2097160,
                4224: 8,
                4480: 2105344,
                4736: 2097152,
                4992: 268435464,
                5248: 268443648,
                5504: 8200,
                5760: 270540808,
                6016: 270532608,
                6272: 270540800,
                6528: 270532616,
                6784: 8192,
                7040: 2105352,
                7296: 2097160,
                7552: 0,
                7808: 268435456,
                8064: 268443656,
              },
              {
                0: 1048576,
                16: 33555457,
                32: 1024,
                48: 1049601,
                64: 34604033,
                80: 0,
                96: 1,
                112: 34603009,
                128: 33555456,
                144: 1048577,
                160: 33554433,
                176: 34604032,
                192: 34603008,
                208: 1025,
                224: 1049600,
                240: 33554432,
                8: 34603009,
                24: 0,
                40: 33555457,
                56: 34604032,
                72: 1048576,
                88: 33554433,
                104: 33554432,
                120: 1025,
                136: 1049601,
                152: 33555456,
                168: 34603008,
                184: 1048577,
                200: 1024,
                216: 34604033,
                232: 1,
                248: 1049600,
                256: 33554432,
                272: 1048576,
                288: 33555457,
                304: 34603009,
                320: 1048577,
                336: 33555456,
                352: 34604032,
                368: 1049601,
                384: 1025,
                400: 34604033,
                416: 1049600,
                432: 1,
                448: 0,
                464: 34603008,
                480: 33554433,
                496: 1024,
                264: 1049600,
                280: 33555457,
                296: 34603009,
                312: 1,
                328: 33554432,
                344: 1048576,
                360: 1025,
                376: 34604032,
                392: 33554433,
                408: 34603008,
                424: 0,
                440: 34604033,
                456: 1049601,
                472: 1024,
                488: 33555456,
                504: 1048577,
              },
              {
                0: 134219808,
                1: 131072,
                2: 134217728,
                3: 32,
                4: 131104,
                5: 134350880,
                6: 134350848,
                7: 2048,
                8: 134348800,
                9: 134219776,
                10: 133120,
                11: 134348832,
                12: 2080,
                13: 0,
                14: 134217760,
                15: 133152,
                2147483648: 2048,
                2147483649: 134350880,
                2147483650: 134219808,
                2147483651: 134217728,
                2147483652: 134348800,
                2147483653: 133120,
                2147483654: 133152,
                2147483655: 32,
                2147483656: 134217760,
                2147483657: 2080,
                2147483658: 131104,
                2147483659: 134350848,
                2147483660: 0,
                2147483661: 134348832,
                2147483662: 134219776,
                2147483663: 131072,
                16: 133152,
                17: 134350848,
                18: 32,
                19: 2048,
                20: 134219776,
                21: 134217760,
                22: 134348832,
                23: 131072,
                24: 0,
                25: 131104,
                26: 134348800,
                27: 134219808,
                28: 134350880,
                29: 133120,
                30: 2080,
                31: 134217728,
                2147483664: 131072,
                2147483665: 2048,
                2147483666: 134348832,
                2147483667: 133152,
                2147483668: 32,
                2147483669: 134348800,
                2147483670: 134217728,
                2147483671: 134219808,
                2147483672: 134350880,
                2147483673: 134217760,
                2147483674: 134219776,
                2147483675: 0,
                2147483676: 133120,
                2147483677: 2080,
                2147483678: 131104,
                2147483679: 134350848,
              },
            ],
            h = [
              4160749569, 528482304, 33030144, 2064384, 129024, 8064, 504,
              2147483679,
            ],
            u = (i.DES = a.extend({
              _doReset: function () {
                for (var e = this._key.words, t = [], r = 0; r < 56; r++) {
                  var s = o[r] - 1;
                  t[r] = (e[s >>> 5] >>> (31 - (s % 32))) & 1;
                }
                for (var a = (this._subKeys = []), i = 0; i < 16; i++) {
                  var l = (a[i] = []),
                    h = c[i];
                  for (r = 0; r < 24; r++)
                    ((l[(r / 6) | 0] |=
                      t[(n[r] - 1 + h) % 28] << (31 - (r % 6))),
                      (l[4 + ((r / 6) | 0)] |=
                        t[28 + ((n[r + 24] - 1 + h) % 28)] << (31 - (r % 6))));
                  for (l[0] = (l[0] << 1) | (l[0] >>> 31), r = 1; r < 7; r++)
                    l[r] = l[r] >>> (4 * (r - 1) + 3);
                  l[7] = (l[7] << 5) | (l[7] >>> 27);
                }
                var u = (this._invSubKeys = []);
                for (r = 0; r < 16; r++) u[r] = a[15 - r];
              },
              encryptBlock: function (e, t) {
                this._doCryptBlock(e, t, this._subKeys);
              },
              decryptBlock: function (e, t) {
                this._doCryptBlock(e, t, this._invSubKeys);
              },
              _doCryptBlock: function (e, t, r) {
                ((this._lBlock = e[t]),
                  (this._rBlock = e[t + 1]),
                  d.call(this, 4, 252645135),
                  d.call(this, 16, 65535),
                  g.call(this, 2, 858993459),
                  g.call(this, 8, 16711935),
                  d.call(this, 1, 1431655765));
                for (var s = 0; s < 16; s++) {
                  for (
                    var a = r[s],
                      i = this._lBlock,
                      o = this._rBlock,
                      n = 0,
                      c = 0;
                    c < 8;
                    c++
                  )
                    n |= l[c][((o ^ a[c]) & h[c]) >>> 0];
                  ((this._lBlock = o), (this._rBlock = i ^ n));
                }
                var u = this._lBlock;
                ((this._lBlock = this._rBlock),
                  (this._rBlock = u),
                  d.call(this, 1, 1431655765),
                  g.call(this, 8, 16711935),
                  g.call(this, 2, 858993459),
                  d.call(this, 16, 65535),
                  d.call(this, 4, 252645135),
                  (e[t] = this._lBlock),
                  (e[t + 1] = this._rBlock));
              },
              keySize: 2,
              ivSize: 2,
              blockSize: 2,
            }));
          function d(e, t) {
            var r = ((this._lBlock >>> e) ^ this._rBlock) & t;
            ((this._rBlock ^= r), (this._lBlock ^= r << e));
          }
          function g(e, t) {
            var r = ((this._rBlock >>> e) ^ this._lBlock) & t;
            ((this._lBlock ^= r), (this._rBlock ^= r << e));
          }
          t.DES = a._createHelper(u);
          var y = (i.TripleDES = a.extend({
            _doReset: function () {
              var e = this._key.words;
              if (2 !== e.length && 4 !== e.length && e.length < 6)
                throw new Error(
                  "Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.",
                );
              var t = e.slice(0, 2),
                r = e.length < 4 ? e.slice(0, 2) : e.slice(2, 4),
                a = e.length < 6 ? e.slice(0, 2) : e.slice(4, 6);
              ((this._des1 = u.createEncryptor(s.create(t))),
                (this._des2 = u.createEncryptor(s.create(r))),
                (this._des3 = u.createEncryptor(s.create(a))));
            },
            encryptBlock: function (e, t) {
              (this._des1.encryptBlock(e, t),
                this._des2.decryptBlock(e, t),
                this._des3.encryptBlock(e, t));
            },
            decryptBlock: function (e, t) {
              (this._des3.decryptBlock(e, t),
                this._des2.encryptBlock(e, t),
                this._des1.decryptBlock(e, t));
            },
            keySize: 6,
            ivSize: 2,
            blockSize: 2,
          }));
          t.TripleDES = a._createHelper(y);
        })(),
        e.TripleDES)));
  var e;
}
var Ve,
  Ee = { exports: {} };
var Fe,
  He = { exports: {} };
var Ge,
  Oe = { exports: {} };
var We,
  ze = { exports: {} };
function Qe() {
  return We
    ? ze.exports
    : ((We = 1),
      (ze.exports =
        ((e = h()),
        S(),
        L(),
        ee(),
        se(),
        (function () {
          var t = e,
            r = t.lib.BlockCipher,
            s = t.algo;
          const a = 16,
            i = [
              608135816, 2242054355, 320440878, 57701188, 2752067618, 698298832,
              137296536, 3964562569, 1160258022, 953160567, 3193202383,
              887688300, 3232508343, 3380367581, 1065670069, 3041331479,
              2450970073, 2306472731,
            ],
            o = [
              [
                3509652390, 2564797868, 805139163, 3491422135, 3101798381,
                1780907670, 3128725573, 4046225305, 614570311, 3012652279,
                134345442, 2240740374, 1667834072, 1901547113, 2757295779,
                4103290238, 227898511, 1921955416, 1904987480, 2182433518,
                2069144605, 3260701109, 2620446009, 720527379, 3318853667,
                677414384, 3393288472, 3101374703, 2390351024, 1614419982,
                1822297739, 2954791486, 3608508353, 3174124327, 2024746970,
                1432378464, 3864339955, 2857741204, 1464375394, 1676153920,
                1439316330, 715854006, 3033291828, 289532110, 2706671279,
                2087905683, 3018724369, 1668267050, 732546397, 1947742710,
                3462151702, 2609353502, 2950085171, 1814351708, 2050118529,
                680887927, 999245976, 1800124847, 3300911131, 1713906067,
                1641548236, 4213287313, 1216130144, 1575780402, 4018429277,
                3917837745, 3693486850, 3949271944, 596196993, 3549867205,
                258830323, 2213823033, 772490370, 2760122372, 1774776394,
                2652871518, 566650946, 4142492826, 1728879713, 2882767088,
                1783734482, 3629395816, 2517608232, 2874225571, 1861159788,
                326777828, 3124490320, 2130389656, 2716951837, 967770486,
                1724537150, 2185432712, 2364442137, 1164943284, 2105845187,
                998989502, 3765401048, 2244026483, 1075463327, 1455516326,
                1322494562, 910128902, 469688178, 1117454909, 936433444,
                3490320968, 3675253459, 1240580251, 122909385, 2157517691,
                634681816, 4142456567, 3825094682, 3061402683, 2540495037,
                79693498, 3249098678, 1084186820, 1583128258, 426386531,
                1761308591, 1047286709, 322548459, 995290223, 1845252383,
                2603652396, 3431023940, 2942221577, 3202600964, 3727903485,
                1712269319, 422464435, 3234572375, 1170764815, 3523960633,
                3117677531, 1434042557, 442511882, 3600875718, 1076654713,
                1738483198, 4213154764, 2393238008, 3677496056, 1014306527,
                4251020053, 793779912, 2902807211, 842905082, 4246964064,
                1395751752, 1040244610, 2656851899, 3396308128, 445077038,
                3742853595, 3577915638, 679411651, 2892444358, 2354009459,
                1767581616, 3150600392, 3791627101, 3102740896, 284835224,
                4246832056, 1258075500, 768725851, 2589189241, 3069724005,
                3532540348, 1274779536, 3789419226, 2764799539, 1660621633,
                3471099624, 4011903706, 913787905, 3497959166, 737222580,
                2514213453, 2928710040, 3937242737, 1804850592, 3499020752,
                2949064160, 2386320175, 2390070455, 2415321851, 4061277028,
                2290661394, 2416832540, 1336762016, 1754252060, 3520065937,
                3014181293, 791618072, 3188594551, 3933548030, 2332172193,
                3852520463, 3043980520, 413987798, 3465142937, 3030929376,
                4245938359, 2093235073, 3534596313, 375366246, 2157278981,
                2479649556, 555357303, 3870105701, 2008414854, 3344188149,
                4221384143, 3956125452, 2067696032, 3594591187, 2921233993,
                2428461, 544322398, 577241275, 1471733935, 610547355,
                4027169054, 1432588573, 1507829418, 2025931657, 3646575487,
                545086370, 48609733, 2200306550, 1653985193, 298326376,
                1316178497, 3007786442, 2064951626, 458293330, 2589141269,
                3591329599, 3164325604, 727753846, 2179363840, 146436021,
                1461446943, 4069977195, 705550613, 3059967265, 3887724982,
                4281599278, 3313849956, 1404054877, 2845806497, 146425753,
                1854211946,
              ],
              [
                1266315497, 3048417604, 3681880366, 3289982499, 290971e4,
                1235738493, 2632868024, 2414719590, 3970600049, 1771706367,
                1449415276, 3266420449, 422970021, 1963543593, 2690192192,
                3826793022, 1062508698, 1531092325, 1804592342, 2583117782,
                2714934279, 4024971509, 1294809318, 4028980673, 1289560198,
                2221992742, 1669523910, 35572830, 157838143, 1052438473,
                1016535060, 1802137761, 1753167236, 1386275462, 3080475397,
                2857371447, 1040679964, 2145300060, 2390574316, 1461121720,
                2956646967, 4031777805, 4028374788, 33600511, 2920084762,
                1018524850, 629373528, 3691585981, 3515945977, 2091462646,
                2486323059, 586499841, 988145025, 935516892, 3367335476,
                2599673255, 2839830854, 265290510, 3972581182, 2759138881,
                3795373465, 1005194799, 847297441, 406762289, 1314163512,
                1332590856, 1866599683, 4127851711, 750260880, 613907577,
                1450815602, 3165620655, 3734664991, 3650291728, 3012275730,
                3704569646, 1427272223, 778793252, 1343938022, 2676280711,
                2052605720, 1946737175, 3164576444, 3914038668, 3967478842,
                3682934266, 1661551462, 3294938066, 4011595847, 840292616,
                3712170807, 616741398, 312560963, 711312465, 1351876610,
                322626781, 1910503582, 271666773, 2175563734, 1594956187,
                70604529, 3617834859, 1007753275, 1495573769, 4069517037,
                2549218298, 2663038764, 504708206, 2263041392, 3941167025,
                2249088522, 1514023603, 1998579484, 1312622330, 694541497,
                2582060303, 2151582166, 1382467621, 776784248, 2618340202,
                3323268794, 2497899128, 2784771155, 503983604, 4076293799,
                907881277, 423175695, 432175456, 1378068232, 4145222326,
                3954048622, 3938656102, 3820766613, 2793130115, 2977904593,
                26017576, 3274890735, 3194772133, 1700274565, 1756076034,
                4006520079, 3677328699, 720338349, 1533947780, 354530856,
                688349552, 3973924725, 1637815568, 332179504, 3949051286,
                53804574, 2852348879, 3044236432, 1282449977, 3583942155,
                3416972820, 4006381244, 1617046695, 2628476075, 3002303598,
                1686838959, 431878346, 2686675385, 1700445008, 1080580658,
                1009431731, 832498133, 3223435511, 2605976345, 2271191193,
                2516031870, 1648197032, 4164389018, 2548247927, 300782431,
                375919233, 238389289, 3353747414, 2531188641, 2019080857,
                1475708069, 455242339, 2609103871, 448939670, 3451063019,
                1395535956, 2413381860, 1841049896, 1491858159, 885456874,
                4264095073, 4001119347, 1565136089, 3898914787, 1108368660,
                540939232, 1173283510, 2745871338, 3681308437, 4207628240,
                3343053890, 4016749493, 1699691293, 1103962373, 3625875870,
                2256883143, 3830138730, 1031889488, 3479347698, 1535977030,
                4236805024, 3251091107, 2132092099, 1774941330, 1199868427,
                1452454533, 157007616, 2904115357, 342012276, 595725824,
                1480756522, 206960106, 497939518, 591360097, 863170706,
                2375253569, 3596610801, 1814182875, 2094937945, 3421402208,
                1082520231, 3463918190, 2785509508, 435703966, 3908032597,
                1641649973, 2842273706, 3305899714, 1510255612, 2148256476,
                2655287854, 3276092548, 4258621189, 236887753, 3681803219,
                274041037, 1734335097, 3815195456, 3317970021, 1899903192,
                1026095262, 4050517792, 356393447, 2410691914, 3873677099,
                3682840055,
              ],
              [
                3913112168, 2491498743, 4132185628, 2489919796, 1091903735,
                1979897079, 3170134830, 3567386728, 3557303409, 857797738,
                1136121015, 1342202287, 507115054, 2535736646, 337727348,
                3213592640, 1301675037, 2528481711, 1895095763, 1721773893,
                3216771564, 62756741, 2142006736, 835421444, 2531993523,
                1442658625, 3659876326, 2882144922, 676362277, 1392781812,
                170690266, 3921047035, 1759253602, 3611846912, 1745797284,
                664899054, 1329594018, 3901205900, 3045908486, 2062866102,
                2865634940, 3543621612, 3464012697, 1080764994, 553557557,
                3656615353, 3996768171, 991055499, 499776247, 1265440854,
                648242737, 3940784050, 980351604, 3713745714, 1749149687,
                3396870395, 4211799374, 3640570775, 1161844396, 3125318951,
                1431517754, 545492359, 4268468663, 3499529547, 1437099964,
                2702547544, 3433638243, 2581715763, 2787789398, 1060185593,
                1593081372, 2418618748, 4260947970, 69676912, 2159744348,
                86519011, 2512459080, 3838209314, 1220612927, 3339683548,
                133810670, 1090789135, 1078426020, 1569222167, 845107691,
                3583754449, 4072456591, 1091646820, 628848692, 1613405280,
                3757631651, 526609435, 236106946, 48312990, 2942717905,
                3402727701, 1797494240, 859738849, 992217954, 4005476642,
                2243076622, 3870952857, 3732016268, 765654824, 3490871365,
                2511836413, 1685915746, 3888969200, 1414112111, 2273134842,
                3281911079, 4080962846, 172450625, 2569994100, 980381355,
                4109958455, 2819808352, 2716589560, 2568741196, 3681446669,
                3329971472, 1835478071, 660984891, 3704678404, 4045999559,
                3422617507, 3040415634, 1762651403, 1719377915, 3470491036,
                2693910283, 3642056355, 3138596744, 1364962596, 2073328063,
                1983633131, 926494387, 3423689081, 2150032023, 4096667949,
                1749200295, 3328846651, 309677260, 2016342300, 1779581495,
                3079819751, 111262694, 1274766160, 443224088, 298511866,
                1025883608, 3806446537, 1145181785, 168956806, 3641502830,
                3584813610, 1689216846, 3666258015, 3200248200, 1692713982,
                2646376535, 4042768518, 1618508792, 1610833997, 3523052358,
                4130873264, 2001055236, 3610705100, 2202168115, 4028541809,
                2961195399, 1006657119, 2006996926, 3186142756, 1430667929,
                3210227297, 1314452623, 4074634658, 4101304120, 2273951170,
                1399257539, 3367210612, 3027628629, 1190975929, 2062231137,
                2333990788, 2221543033, 2438960610, 1181637006, 548689776,
                2362791313, 3372408396, 3104550113, 3145860560, 296247880,
                1970579870, 3078560182, 3769228297, 1714227617, 3291629107,
                3898220290, 166772364, 1251581989, 493813264, 448347421,
                195405023, 2709975567, 677966185, 3703036547, 1463355134,
                2715995803, 1338867538, 1343315457, 2802222074, 2684532164,
                233230375, 2599980071, 2000651841, 3277868038, 1638401717,
                4028070440, 3237316320, 6314154, 819756386, 300326615,
                590932579, 1405279636, 3267499572, 3150704214, 2428286686,
                3959192993, 3461946742, 1862657033, 1266418056, 963775037,
                2089974820, 2263052895, 1917689273, 448879540, 3550394620,
                3981727096, 150775221, 3627908307, 1303187396, 508620638,
                2975983352, 2726630617, 1817252668, 1876281319, 1457606340,
                908771278, 3720792119, 3617206836, 2455994898, 1729034894,
                1080033504,
              ],
              [
                976866871, 3556439503, 2881648439, 1522871579, 1555064734,
                1336096578, 3548522304, 2579274686, 3574697629, 3205460757,
                3593280638, 3338716283, 3079412587, 564236357, 2993598910,
                1781952180, 1464380207, 3163844217, 3332601554, 1699332808,
                1393555694, 1183702653, 3581086237, 1288719814, 691649499,
                2847557200, 2895455976, 3193889540, 2717570544, 1781354906,
                1676643554, 2592534050, 3230253752, 1126444790, 2770207658,
                2633158820, 2210423226, 2615765581, 2414155088, 3127139286,
                673620729, 2805611233, 1269405062, 4015350505, 3341807571,
                4149409754, 1057255273, 2012875353, 2162469141, 2276492801,
                2601117357, 993977747, 3918593370, 2654263191, 753973209,
                36408145, 2530585658, 25011837, 3520020182, 2088578344,
                530523599, 2918365339, 1524020338, 1518925132, 3760827505,
                3759777254, 1202760957, 3985898139, 3906192525, 674977740,
                4174734889, 2031300136, 2019492241, 3983892565, 4153806404,
                3822280332, 352677332, 2297720250, 60907813, 90501309,
                3286998549, 1016092578, 2535922412, 2839152426, 457141659,
                509813237, 4120667899, 652014361, 1966332200, 2975202805,
                55981186, 2327461051, 676427537, 3255491064, 2882294119,
                3433927263, 1307055953, 942726286, 933058658, 2468411793,
                3933900994, 4215176142, 1361170020, 2001714738, 2830558078,
                3274259782, 1222529897, 1679025792, 2729314320, 3714953764,
                1770335741, 151462246, 3013232138, 1682292957, 1483529935,
                471910574, 1539241949, 458788160, 3436315007, 1807016891,
                3718408830, 978976581, 1043663428, 3165965781, 1927990952,
                4200891579, 2372276910, 3208408903, 3533431907, 1412390302,
                2931980059, 4132332400, 1947078029, 3881505623, 4168226417,
                2941484381, 1077988104, 1320477388, 886195818, 18198404,
                3786409e3, 2509781533, 112762804, 3463356488, 1866414978,
                891333506, 18488651, 661792760, 1628790961, 3885187036,
                3141171499, 876946877, 2693282273, 1372485963, 791857591,
                2686433993, 3759982718, 3167212022, 3472953795, 2716379847,
                445679433, 3561995674, 3504004811, 3574258232, 54117162,
                3331405415, 2381918588, 3769707343, 4154350007, 1140177722,
                4074052095, 668550556, 3214352940, 367459370, 261225585,
                2610173221, 4209349473, 3468074219, 3265815641, 314222801,
                3066103646, 3808782860, 282218597, 3406013506, 3773591054,
                379116347, 1285071038, 846784868, 2669647154, 3771962079,
                3550491691, 2305946142, 453669953, 1268987020, 3317592352,
                3279303384, 3744833421, 2610507566, 3859509063, 266596637,
                3847019092, 517658769, 3462560207, 3443424879, 370717030,
                4247526661, 2224018117, 4143653529, 4112773975, 2788324899,
                2477274417, 1456262402, 2901442914, 1517677493, 1846949527,
                2295493580, 3734397586, 2176403920, 1280348187, 1908823572,
                3871786941, 846861322, 1172426758, 3287448474, 3383383037,
                1655181056, 3139813346, 901632758, 1897031941, 2986607138,
                3066810236, 3447102507, 1393639104, 373351379, 950779232,
                625454576, 3124240540, 4148612726, 2007998917, 544563296,
                2244738638, 2330496472, 2058025392, 1291430526, 424198748,
                50039436, 29584100, 3605783033, 2429876329, 2791104160,
                1057563949, 3255363231, 3075367218, 3463963227, 1469046755,
                985887462,
              ],
            ];
          var n = { pbox: [], sbox: [] };
          function c(e, t) {
            let r = (t >> 24) & 255,
              s = (t >> 16) & 255,
              a = (t >> 8) & 255,
              i = 255 & t,
              o = e.sbox[0][r] + e.sbox[1][s];
            return ((o ^= e.sbox[2][a]), (o += e.sbox[3][i]), o);
          }
          function l(e, t, r) {
            let s,
              i = t,
              o = r;
            for (let t = 0; t < a; ++t)
              ((i ^= e.pbox[t]), (o = c(e, i) ^ o), (s = i), (i = o), (o = s));
            return (
              (s = i),
              (i = o),
              (o = s),
              (o ^= e.pbox[a]),
              (i ^= e.pbox[a + 1]),
              { left: i, right: o }
            );
          }
          function h(e, t, r) {
            let s,
              i = t,
              o = r;
            for (let t = a + 1; t > 1; --t)
              ((i ^= e.pbox[t]), (o = c(e, i) ^ o), (s = i), (i = o), (o = s));
            return (
              (s = i),
              (i = o),
              (o = s),
              (o ^= e.pbox[1]),
              (i ^= e.pbox[0]),
              { left: i, right: o }
            );
          }
          function u(e, t, r) {
            for (let t = 0; t < 4; t++) {
              e.sbox[t] = [];
              for (let r = 0; r < 256; r++) e.sbox[t][r] = o[t][r];
            }
            let s = 0;
            for (let o = 0; o < a + 2; o++)
              ((e.pbox[o] = i[o] ^ t[s]), s++, s >= r && (s = 0));
            let n = 0,
              c = 0,
              h = 0;
            for (let t = 0; t < a + 2; t += 2)
              ((h = l(e, n, c)),
                (n = h.left),
                (c = h.right),
                (e.pbox[t] = n),
                (e.pbox[t + 1] = c));
            for (let t = 0; t < 4; t++)
              for (let r = 0; r < 256; r += 2)
                ((h = l(e, n, c)),
                  (n = h.left),
                  (c = h.right),
                  (e.sbox[t][r] = n),
                  (e.sbox[t][r + 1] = c));
            return !0;
          }
          var d = (s.Blowfish = r.extend({
            _doReset: function () {
              if (this._keyPriorReset !== this._key) {
                var e = (this._keyPriorReset = this._key),
                  t = e.words,
                  r = e.sigBytes / 4;
                u(n, t, r);
              }
            },
            encryptBlock: function (e, t) {
              var r = l(n, e[t], e[t + 1]);
              ((e[t] = r.left), (e[t + 1] = r.right));
            },
            decryptBlock: function (e, t) {
              var r = h(n, e[t], e[t + 1]);
              ((e[t] = r.left), (e[t + 1] = r.right));
            },
            blockSize: 2,
            keySize: 4,
            ivSize: 2,
          }));
          t.Blowfish = r._createHelper(d);
        })(),
        e.Blowfish)));
  var e;
}
var Ie;
var Ne,
  Ue,
  je,
  $e,
  Xe,
  Ye,
  qe =
    (Ie ||
      ((Ie = 1),
      (n.exports = (function (e) {
        return e;
      })(
        h(),
        g(),
        f(),
        w(),
        S(),
        _(),
        L(),
        P(),
        K(),
        V ||
          ((V = 1),
          (E.exports =
            ((Ye = h()),
            K(),
            (Ue = (Ne = Ye).lib.WordArray),
            (je = Ne.algo),
            ($e = je.SHA256),
            (Xe = je.SHA224 =
              $e.extend({
                _doReset: function () {
                  this._hash = new Ue.init([
                    3238371032, 914150663, 812702999, 4144912697, 4290775857,
                    1750603025, 1694076839, 3204075428,
                  ]);
                },
                _doFinalize: function () {
                  var e = $e._doFinalize.call(this);
                  return ((e.sigBytes -= 4), e);
                },
              })),
            (Ne.SHA224 = $e._createHelper(Xe)),
            (Ne.HmacSHA224 = $e._createHmacHelper(Xe)),
            Ye.SHA224))),
        G(),
        (function () {
          return O
            ? W.exports
            : ((O = 1),
              (W.exports =
                ((n = h()),
                g(),
                G(),
                (t = (e = n).x64),
                (r = t.Word),
                (s = t.WordArray),
                (a = e.algo),
                (i = a.SHA512),
                (o = a.SHA384 =
                  i.extend({
                    _doReset: function () {
                      this._hash = new s.init([
                        new r.init(3418070365, 3238371032),
                        new r.init(1654270250, 914150663),
                        new r.init(2438529370, 812702999),
                        new r.init(355462360, 4144912697),
                        new r.init(1731405415, 4290775857),
                        new r.init(2394180231, 1750603025),
                        new r.init(3675008525, 1694076839),
                        new r.init(1203062813, 3204075428),
                      ]);
                    },
                    _doFinalize: function () {
                      var e = i._doFinalize.call(this);
                      return ((e.sigBytes -= 16), e);
                    },
                  })),
                (e.SHA384 = i._createHelper(o)),
                (e.HmacSHA384 = i._createHmacHelper(o)),
                n.SHA384)));
          var e, t, r, s, a, i, o, n;
        })(),
        I(),
        (function () {
          return N
            ? U.exports
            : ((N = 1),
              (U.exports =
                ((e = h()),
                /** @preserve
			(c) 2012 by Cédric Mesnil. All rights reserved.

			Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

			    - Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
			    - Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

			THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
			*/
                (function () {
                  var t = e,
                    r = t.lib,
                    s = r.WordArray,
                    a = r.Hasher,
                    i = t.algo,
                    o = s.create([
                      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7,
                      4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10,
                      14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11,
                      10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7,
                      12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13,
                    ]),
                    n = s.create([
                      5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6,
                      11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5,
                      1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1,
                      3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4,
                      1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11,
                    ]),
                    c = s.create([
                      11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7,
                      6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11,
                      13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11,
                      12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15,
                      5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6,
                    ]),
                    l = s.create([
                      8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9,
                      13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7,
                      15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5,
                      8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12,
                      9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11,
                    ]),
                    h = s.create([
                      0, 1518500249, 1859775393, 2400959708, 2840853838,
                    ]),
                    u = s.create([
                      1352829926, 1548603684, 1836072691, 2053994217, 0,
                    ]),
                    d = (i.RIPEMD160 = a.extend({
                      _doReset: function () {
                        this._hash = s.create([
                          1732584193, 4023233417, 2562383102, 271733878,
                          3285377520,
                        ]);
                      },
                      _doProcessBlock: function (e, t) {
                        for (var r = 0; r < 16; r++) {
                          var s = t + r,
                            a = e[s];
                          e[s] =
                            (16711935 & ((a << 8) | (a >>> 24))) |
                            (4278255360 & ((a << 24) | (a >>> 8)));
                        }
                        var i,
                          d,
                          w,
                          B,
                          D,
                          S,
                          C,
                          k,
                          _,
                          b,
                          R,
                          L = this._hash.words,
                          x = h.words,
                          T = u.words,
                          P = o.words,
                          A = n.words,
                          M = c.words,
                          K = l.words;
                        for (
                          S = i = L[0],
                            C = d = L[1],
                            k = w = L[2],
                            _ = B = L[3],
                            b = D = L[4],
                            r = 0;
                          r < 80;
                          r += 1
                        )
                          ((R = (i + e[t + P[r]]) | 0),
                            (R +=
                              r < 16
                                ? g(d, w, B) + x[0]
                                : r < 32
                                  ? y(d, w, B) + x[1]
                                  : r < 48
                                    ? p(d, w, B) + x[2]
                                    : r < 64
                                      ? f(d, w, B) + x[3]
                                      : v(d, w, B) + x[4]),
                            (R = ((R = m((R |= 0), M[r])) + D) | 0),
                            (i = D),
                            (D = B),
                            (B = m(w, 10)),
                            (w = d),
                            (d = R),
                            (R = (S + e[t + A[r]]) | 0),
                            (R +=
                              r < 16
                                ? v(C, k, _) + T[0]
                                : r < 32
                                  ? f(C, k, _) + T[1]
                                  : r < 48
                                    ? p(C, k, _) + T[2]
                                    : r < 64
                                      ? y(C, k, _) + T[3]
                                      : g(C, k, _) + T[4]),
                            (R = ((R = m((R |= 0), K[r])) + b) | 0),
                            (S = b),
                            (b = _),
                            (_ = m(k, 10)),
                            (k = C),
                            (C = R));
                        ((R = (L[1] + w + _) | 0),
                          (L[1] = (L[2] + B + b) | 0),
                          (L[2] = (L[3] + D + S) | 0),
                          (L[3] = (L[4] + i + C) | 0),
                          (L[4] = (L[0] + d + k) | 0),
                          (L[0] = R));
                      },
                      _doFinalize: function () {
                        var e = this._data,
                          t = e.words,
                          r = 8 * this._nDataBytes,
                          s = 8 * e.sigBytes;
                        ((t[s >>> 5] |= 128 << (24 - (s % 32))),
                          (t[14 + (((s + 64) >>> 9) << 4)] =
                            (16711935 & ((r << 8) | (r >>> 24))) |
                            (4278255360 & ((r << 24) | (r >>> 8)))),
                          (e.sigBytes = 4 * (t.length + 1)),
                          this._process());
                        for (
                          var a = this._hash, i = a.words, o = 0;
                          o < 5;
                          o++
                        ) {
                          var n = i[o];
                          i[o] =
                            (16711935 & ((n << 8) | (n >>> 24))) |
                            (4278255360 & ((n << 24) | (n >>> 8)));
                        }
                        return a;
                      },
                      clone: function () {
                        var e = a.clone.call(this);
                        return ((e._hash = this._hash.clone()), e);
                      },
                    }));
                  function g(e, t, r) {
                    return e ^ t ^ r;
                  }
                  function y(e, t, r) {
                    return (e & t) | (~e & r);
                  }
                  function p(e, t, r) {
                    return (e | ~t) ^ r;
                  }
                  function f(e, t, r) {
                    return (e & r) | (t & ~r);
                  }
                  function v(e, t, r) {
                    return e ^ (t | ~r);
                  }
                  function m(e, t) {
                    return (e << t) | (e >>> (32 - t));
                  }
                  ((t.RIPEMD160 = a._createHelper(d)),
                    (t.HmacRIPEMD160 = a._createHmacHelper(d)));
                })(),
                e.RIPEMD160)));
          var e;
        })(),
        X(),
        (function () {
          return (
            Y ||
              ((Y = 1),
              (q.exports =
                ((c = h()),
                K(),
                X(),
                (t = (e = c).lib),
                (r = t.Base),
                (s = t.WordArray),
                (a = e.algo),
                (i = a.SHA256),
                (o = a.HMAC),
                (n = a.PBKDF2 =
                  r.extend({
                    cfg: r.extend({ keySize: 4, hasher: i, iterations: 25e4 }),
                    init: function (e) {
                      this.cfg = this.cfg.extend(e);
                    },
                    compute: function (e, t) {
                      for (
                        var r = this.cfg,
                          a = o.create(r.hasher, e),
                          i = s.create(),
                          n = s.create([1]),
                          c = i.words,
                          l = n.words,
                          h = r.keySize,
                          u = r.iterations;
                        c.length < h;
                      ) {
                        var d = a.update(t).finalize(n);
                        a.reset();
                        for (
                          var g = d.words, y = g.length, p = d, f = 1;
                          f < u;
                          f++
                        ) {
                          ((p = a.finalize(p)), a.reset());
                          for (var v = p.words, m = 0; m < y; m++) g[m] ^= v[m];
                        }
                        (i.concat(d), l[0]++);
                      }
                      return ((i.sigBytes = 4 * h), i);
                    },
                  })),
                (e.PBKDF2 = function (e, t, r) {
                  return n.create(r).compute(e, t);
                }),
                c.PBKDF2))),
            q.exports
          );
          var e, t, r, s, a, i, o, n, c;
        })(),
        ee(),
        se(),
        oe(),
        le(),
        de(),
        pe(),
        (function () {
          return fe
            ? ve.exports
            : ((fe = 1),
              (ve.exports =
                ((t = h()),
                se(),
                (t.mode.ECB =
                  (((e = t.lib.BlockCipherMode.extend()).Encryptor = e.extend({
                    processBlock: function (e, t) {
                      this._cipher.encryptBlock(e, t);
                    },
                  })),
                  (e.Decryptor = e.extend({
                    processBlock: function (e, t) {
                      this._cipher.decryptBlock(e, t);
                    },
                  })),
                  e)),
                t.mode.ECB)));
          var e, t;
        })(),
        (function () {
          return me
            ? we.exports
            : ((me = 1),
              (we.exports =
                ((e = h()),
                se(),
                (e.pad.AnsiX923 = {
                  pad: function (e, t) {
                    var r = e.sigBytes,
                      s = 4 * t,
                      a = s - (r % s),
                      i = r + a - 1;
                    (e.clamp(),
                      (e.words[i >>> 2] |= a << (24 - (i % 4) * 8)),
                      (e.sigBytes += a));
                  },
                  unpad: function (e) {
                    var t = 255 & e.words[(e.sigBytes - 1) >>> 2];
                    e.sigBytes -= t;
                  },
                }),
                e.pad.Ansix923)));
          var e;
        })(),
        (function () {
          return Be
            ? De.exports
            : ((Be = 1),
              (De.exports =
                ((e = h()),
                se(),
                (e.pad.Iso10126 = {
                  pad: function (t, r) {
                    var s = 4 * r,
                      a = s - (t.sigBytes % s);
                    t.concat(e.lib.WordArray.random(a - 1)).concat(
                      e.lib.WordArray.create([a << 24], 1),
                    );
                  },
                  unpad: function (e) {
                    var t = 255 & e.words[(e.sigBytes - 1) >>> 2];
                    e.sigBytes -= t;
                  },
                }),
                e.pad.Iso10126)));
          var e;
        })(),
        (function () {
          return Se
            ? Ce.exports
            : ((Se = 1),
              (Ce.exports =
                ((e = h()),
                se(),
                (e.pad.Iso97971 = {
                  pad: function (t, r) {
                    (t.concat(e.lib.WordArray.create([2147483648], 1)),
                      e.pad.ZeroPadding.pad(t, r));
                  },
                  unpad: function (t) {
                    (e.pad.ZeroPadding.unpad(t), t.sigBytes--);
                  },
                }),
                e.pad.Iso97971)));
          var e;
        })(),
        (function () {
          return ke
            ? _e.exports
            : ((ke = 1),
              (_e.exports =
                ((e = h()),
                se(),
                (e.pad.ZeroPadding = {
                  pad: function (e, t) {
                    var r = 4 * t;
                    (e.clamp(), (e.sigBytes += r - (e.sigBytes % r || r)));
                  },
                  unpad: function (e) {
                    var t = e.words,
                      r = e.sigBytes - 1;
                    for (r = e.sigBytes - 1; r >= 0; r--)
                      if ((t[r >>> 2] >>> (24 - (r % 4) * 8)) & 255) {
                        e.sigBytes = r + 1;
                        break;
                      }
                  },
                }),
                e.pad.ZeroPadding)));
          var e;
        })(),
        (function () {
          return be
            ? Re.exports
            : ((be = 1),
              (Re.exports =
                ((e = h()),
                se(),
                (e.pad.NoPadding = {
                  pad: function () {},
                  unpad: function () {},
                }),
                e.pad.NoPadding)));
          var e;
        })(),
        (function () {
          return Le
            ? xe.exports
            : ((Le = 1),
              (xe.exports =
                ((s = h()),
                se(),
                (t = (e = s).lib.CipherParams),
                (r = e.enc.Hex),
                (e.format.Hex = {
                  stringify: function (e) {
                    return e.ciphertext.toString(r);
                  },
                  parse: function (e) {
                    var s = r.parse(e);
                    return t.create({ ciphertext: s });
                  },
                }),
                s.format.Hex)));
          var e, t, r, s;
        })(),
        (function () {
          return Te
            ? Pe.exports
            : ((Te = 1),
              (Pe.exports =
                ((e = h()),
                S(),
                L(),
                ee(),
                se(),
                (function () {
                  var t = e,
                    r = t.lib.BlockCipher,
                    s = t.algo,
                    a = [],
                    i = [],
                    o = [],
                    n = [],
                    c = [],
                    l = [],
                    h = [],
                    u = [],
                    d = [],
                    g = [];
                  !(function () {
                    for (var e = [], t = 0; t < 256; t++)
                      e[t] = t < 128 ? t << 1 : (t << 1) ^ 283;
                    var r = 0,
                      s = 0;
                    for (t = 0; t < 256; t++) {
                      var y = s ^ (s << 1) ^ (s << 2) ^ (s << 3) ^ (s << 4);
                      ((y = (y >>> 8) ^ (255 & y) ^ 99),
                        (a[r] = y),
                        (i[y] = r));
                      var p = e[r],
                        f = e[p],
                        v = e[f],
                        m = (257 * e[y]) ^ (16843008 * y);
                      ((o[r] = (m << 24) | (m >>> 8)),
                        (n[r] = (m << 16) | (m >>> 16)),
                        (c[r] = (m << 8) | (m >>> 24)),
                        (l[r] = m),
                        (m =
                          (16843009 * v) ^
                          (65537 * f) ^
                          (257 * p) ^
                          (16843008 * r)),
                        (h[y] = (m << 24) | (m >>> 8)),
                        (u[y] = (m << 16) | (m >>> 16)),
                        (d[y] = (m << 8) | (m >>> 24)),
                        (g[y] = m),
                        r
                          ? ((r = p ^ e[e[e[v ^ p]]]), (s ^= e[e[s]]))
                          : (r = s = 1));
                    }
                  })();
                  var y = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
                    p = (s.AES = r.extend({
                      _doReset: function () {
                        if (
                          !this._nRounds ||
                          this._keyPriorReset !== this._key
                        ) {
                          for (
                            var e = (this._keyPriorReset = this._key),
                              t = e.words,
                              r = e.sigBytes / 4,
                              s = 4 * ((this._nRounds = r + 6) + 1),
                              i = (this._keySchedule = []),
                              o = 0;
                            o < s;
                            o++
                          )
                            o < r
                              ? (i[o] = t[o])
                              : ((l = i[o - 1]),
                                o % r
                                  ? r > 6 &&
                                    o % r == 4 &&
                                    (l =
                                      (a[l >>> 24] << 24) |
                                      (a[(l >>> 16) & 255] << 16) |
                                      (a[(l >>> 8) & 255] << 8) |
                                      a[255 & l])
                                  : ((l =
                                      (a[(l = (l << 8) | (l >>> 24)) >>> 24] <<
                                        24) |
                                      (a[(l >>> 16) & 255] << 16) |
                                      (a[(l >>> 8) & 255] << 8) |
                                      a[255 & l]),
                                    (l ^= y[(o / r) | 0] << 24)),
                                (i[o] = i[o - r] ^ l));
                          for (
                            var n = (this._invKeySchedule = []), c = 0;
                            c < s;
                            c++
                          ) {
                            if (((o = s - c), c % 4)) var l = i[o];
                            else l = i[o - 4];
                            n[c] =
                              c < 4 || o <= 4
                                ? l
                                : h[a[l >>> 24]] ^
                                  u[a[(l >>> 16) & 255]] ^
                                  d[a[(l >>> 8) & 255]] ^
                                  g[a[255 & l]];
                          }
                        }
                      },
                      encryptBlock: function (e, t) {
                        this._doCryptBlock(
                          e,
                          t,
                          this._keySchedule,
                          o,
                          n,
                          c,
                          l,
                          a,
                        );
                      },
                      decryptBlock: function (e, t) {
                        var r = e[t + 1];
                        ((e[t + 1] = e[t + 3]),
                          (e[t + 3] = r),
                          this._doCryptBlock(
                            e,
                            t,
                            this._invKeySchedule,
                            h,
                            u,
                            d,
                            g,
                            i,
                          ),
                          (r = e[t + 1]),
                          (e[t + 1] = e[t + 3]),
                          (e[t + 3] = r));
                      },
                      _doCryptBlock: function (e, t, r, s, a, i, o, n) {
                        for (
                          var c = this._nRounds,
                            l = e[t] ^ r[0],
                            h = e[t + 1] ^ r[1],
                            u = e[t + 2] ^ r[2],
                            d = e[t + 3] ^ r[3],
                            g = 4,
                            y = 1;
                          y < c;
                          y++
                        ) {
                          var p =
                              s[l >>> 24] ^
                              a[(h >>> 16) & 255] ^
                              i[(u >>> 8) & 255] ^
                              o[255 & d] ^
                              r[g++],
                            f =
                              s[h >>> 24] ^
                              a[(u >>> 16) & 255] ^
                              i[(d >>> 8) & 255] ^
                              o[255 & l] ^
                              r[g++],
                            v =
                              s[u >>> 24] ^
                              a[(d >>> 16) & 255] ^
                              i[(l >>> 8) & 255] ^
                              o[255 & h] ^
                              r[g++],
                            m =
                              s[d >>> 24] ^
                              a[(l >>> 16) & 255] ^
                              i[(h >>> 8) & 255] ^
                              o[255 & u] ^
                              r[g++];
                          ((l = p), (h = f), (u = v), (d = m));
                        }
                        ((p =
                          ((n[l >>> 24] << 24) |
                            (n[(h >>> 16) & 255] << 16) |
                            (n[(u >>> 8) & 255] << 8) |
                            n[255 & d]) ^
                          r[g++]),
                          (f =
                            ((n[h >>> 24] << 24) |
                              (n[(u >>> 16) & 255] << 16) |
                              (n[(d >>> 8) & 255] << 8) |
                              n[255 & l]) ^
                            r[g++]),
                          (v =
                            ((n[u >>> 24] << 24) |
                              (n[(d >>> 16) & 255] << 16) |
                              (n[(l >>> 8) & 255] << 8) |
                              n[255 & h]) ^
                            r[g++]),
                          (m =
                            ((n[d >>> 24] << 24) |
                              (n[(l >>> 16) & 255] << 16) |
                              (n[(h >>> 8) & 255] << 8) |
                              n[255 & u]) ^
                            r[g++]),
                          (e[t] = p),
                          (e[t + 1] = f),
                          (e[t + 2] = v),
                          (e[t + 3] = m));
                      },
                      keySize: 8,
                    }));
                  t.AES = r._createHelper(p);
                })(),
                e.AES)));
          var e;
        })(),
        Ke(),
        (function () {
          return Ve
            ? Ee.exports
            : ((Ve = 1),
              (Ee.exports =
                ((e = h()),
                S(),
                L(),
                ee(),
                se(),
                (function () {
                  var t = e,
                    r = t.lib.StreamCipher,
                    s = t.algo,
                    a = (s.RC4 = r.extend({
                      _doReset: function () {
                        for (
                          var e = this._key,
                            t = e.words,
                            r = e.sigBytes,
                            s = (this._S = []),
                            a = 0;
                          a < 256;
                          a++
                        )
                          s[a] = a;
                        a = 0;
                        for (var i = 0; a < 256; a++) {
                          var o = a % r,
                            n = (t[o >>> 2] >>> (24 - (o % 4) * 8)) & 255;
                          i = (i + s[a] + n) % 256;
                          var c = s[a];
                          ((s[a] = s[i]), (s[i] = c));
                        }
                        this._i = this._j = 0;
                      },
                      _doProcessBlock: function (e, t) {
                        e[t] ^= i.call(this);
                      },
                      keySize: 8,
                      ivSize: 0,
                    }));
                  function i() {
                    for (
                      var e = this._S, t = this._i, r = this._j, s = 0, a = 0;
                      a < 4;
                      a++
                    ) {
                      r = (r + e[(t = (t + 1) % 256)]) % 256;
                      var i = e[t];
                      ((e[t] = e[r]),
                        (e[r] = i),
                        (s |= e[(e[t] + e[r]) % 256] << (24 - 8 * a)));
                    }
                    return ((this._i = t), (this._j = r), s);
                  }
                  t.RC4 = r._createHelper(a);
                  var o = (s.RC4Drop = a.extend({
                    cfg: a.cfg.extend({ drop: 192 }),
                    _doReset: function () {
                      a._doReset.call(this);
                      for (var e = this.cfg.drop; e > 0; e--) i.call(this);
                    },
                  }));
                  t.RC4Drop = r._createHelper(o);
                })(),
                e.RC4)));
          var e;
        })(),
        (function () {
          return Fe
            ? He.exports
            : ((Fe = 1),
              (He.exports =
                ((e = h()),
                S(),
                L(),
                ee(),
                se(),
                (function () {
                  var t = e,
                    r = t.lib.StreamCipher,
                    s = t.algo,
                    a = [],
                    i = [],
                    o = [],
                    n = (s.Rabbit = r.extend({
                      _doReset: function () {
                        for (
                          var e = this._key.words, t = this.cfg.iv, r = 0;
                          r < 4;
                          r++
                        )
                          e[r] =
                            (16711935 & ((e[r] << 8) | (e[r] >>> 24))) |
                            (4278255360 & ((e[r] << 24) | (e[r] >>> 8)));
                        var s = (this._X = [
                            e[0],
                            (e[3] << 16) | (e[2] >>> 16),
                            e[1],
                            (e[0] << 16) | (e[3] >>> 16),
                            e[2],
                            (e[1] << 16) | (e[0] >>> 16),
                            e[3],
                            (e[2] << 16) | (e[1] >>> 16),
                          ]),
                          a = (this._C = [
                            (e[2] << 16) | (e[2] >>> 16),
                            (4294901760 & e[0]) | (65535 & e[1]),
                            (e[3] << 16) | (e[3] >>> 16),
                            (4294901760 & e[1]) | (65535 & e[2]),
                            (e[0] << 16) | (e[0] >>> 16),
                            (4294901760 & e[2]) | (65535 & e[3]),
                            (e[1] << 16) | (e[1] >>> 16),
                            (4294901760 & e[3]) | (65535 & e[0]),
                          ]);
                        for (this._b = 0, r = 0; r < 4; r++) c.call(this);
                        for (r = 0; r < 8; r++) a[r] ^= s[(r + 4) & 7];
                        if (t) {
                          var i = t.words,
                            o = i[0],
                            n = i[1],
                            l =
                              (16711935 & ((o << 8) | (o >>> 24))) |
                              (4278255360 & ((o << 24) | (o >>> 8))),
                            h =
                              (16711935 & ((n << 8) | (n >>> 24))) |
                              (4278255360 & ((n << 24) | (n >>> 8))),
                            u = (l >>> 16) | (4294901760 & h),
                            d = (h << 16) | (65535 & l);
                          for (
                            a[0] ^= l,
                              a[1] ^= u,
                              a[2] ^= h,
                              a[3] ^= d,
                              a[4] ^= l,
                              a[5] ^= u,
                              a[6] ^= h,
                              a[7] ^= d,
                              r = 0;
                            r < 4;
                            r++
                          )
                            c.call(this);
                        }
                      },
                      _doProcessBlock: function (e, t) {
                        var r = this._X;
                        (c.call(this),
                          (a[0] = r[0] ^ (r[5] >>> 16) ^ (r[3] << 16)),
                          (a[1] = r[2] ^ (r[7] >>> 16) ^ (r[5] << 16)),
                          (a[2] = r[4] ^ (r[1] >>> 16) ^ (r[7] << 16)),
                          (a[3] = r[6] ^ (r[3] >>> 16) ^ (r[1] << 16)));
                        for (var s = 0; s < 4; s++)
                          ((a[s] =
                            (16711935 & ((a[s] << 8) | (a[s] >>> 24))) |
                            (4278255360 & ((a[s] << 24) | (a[s] >>> 8)))),
                            (e[t + s] ^= a[s]));
                      },
                      blockSize: 4,
                      ivSize: 2,
                    }));
                  function c() {
                    for (var e = this._X, t = this._C, r = 0; r < 8; r++)
                      i[r] = t[r];
                    for (
                      t[0] = (t[0] + 1295307597 + this._b) | 0,
                        t[1] =
                          (t[1] +
                            3545052371 +
                            (t[0] >>> 0 < i[0] >>> 0 ? 1 : 0)) |
                          0,
                        t[2] =
                          (t[2] +
                            886263092 +
                            (t[1] >>> 0 < i[1] >>> 0 ? 1 : 0)) |
                          0,
                        t[3] =
                          (t[3] +
                            1295307597 +
                            (t[2] >>> 0 < i[2] >>> 0 ? 1 : 0)) |
                          0,
                        t[4] =
                          (t[4] +
                            3545052371 +
                            (t[3] >>> 0 < i[3] >>> 0 ? 1 : 0)) |
                          0,
                        t[5] =
                          (t[5] +
                            886263092 +
                            (t[4] >>> 0 < i[4] >>> 0 ? 1 : 0)) |
                          0,
                        t[6] =
                          (t[6] +
                            1295307597 +
                            (t[5] >>> 0 < i[5] >>> 0 ? 1 : 0)) |
                          0,
                        t[7] =
                          (t[7] +
                            3545052371 +
                            (t[6] >>> 0 < i[6] >>> 0 ? 1 : 0)) |
                          0,
                        this._b = t[7] >>> 0 < i[7] >>> 0 ? 1 : 0,
                        r = 0;
                      r < 8;
                      r++
                    ) {
                      var s = e[r] + t[r],
                        a = 65535 & s,
                        n = s >>> 16,
                        c = ((((a * a) >>> 17) + a * n) >>> 15) + n * n,
                        l =
                          (((4294901760 & s) * s) | 0) +
                          (((65535 & s) * s) | 0);
                      o[r] = c ^ l;
                    }
                    ((e[0] =
                      (o[0] +
                        ((o[7] << 16) | (o[7] >>> 16)) +
                        ((o[6] << 16) | (o[6] >>> 16))) |
                      0),
                      (e[1] =
                        (o[1] + ((o[0] << 8) | (o[0] >>> 24)) + o[7]) | 0),
                      (e[2] =
                        (o[2] +
                          ((o[1] << 16) | (o[1] >>> 16)) +
                          ((o[0] << 16) | (o[0] >>> 16))) |
                        0),
                      (e[3] =
                        (o[3] + ((o[2] << 8) | (o[2] >>> 24)) + o[1]) | 0),
                      (e[4] =
                        (o[4] +
                          ((o[3] << 16) | (o[3] >>> 16)) +
                          ((o[2] << 16) | (o[2] >>> 16))) |
                        0),
                      (e[5] =
                        (o[5] + ((o[4] << 8) | (o[4] >>> 24)) + o[3]) | 0),
                      (e[6] =
                        (o[6] +
                          ((o[5] << 16) | (o[5] >>> 16)) +
                          ((o[4] << 16) | (o[4] >>> 16))) |
                        0),
                      (e[7] =
                        (o[7] + ((o[6] << 8) | (o[6] >>> 24)) + o[5]) | 0));
                  }
                  t.Rabbit = r._createHelper(n);
                })(),
                e.Rabbit)));
          var e;
        })(),
        (function () {
          return Ge
            ? Oe.exports
            : ((Ge = 1),
              (Oe.exports =
                ((e = h()),
                S(),
                L(),
                ee(),
                se(),
                (function () {
                  var t = e,
                    r = t.lib.StreamCipher,
                    s = t.algo,
                    a = [],
                    i = [],
                    o = [],
                    n = (s.RabbitLegacy = r.extend({
                      _doReset: function () {
                        var e = this._key.words,
                          t = this.cfg.iv,
                          r = (this._X = [
                            e[0],
                            (e[3] << 16) | (e[2] >>> 16),
                            e[1],
                            (e[0] << 16) | (e[3] >>> 16),
                            e[2],
                            (e[1] << 16) | (e[0] >>> 16),
                            e[3],
                            (e[2] << 16) | (e[1] >>> 16),
                          ]),
                          s = (this._C = [
                            (e[2] << 16) | (e[2] >>> 16),
                            (4294901760 & e[0]) | (65535 & e[1]),
                            (e[3] << 16) | (e[3] >>> 16),
                            (4294901760 & e[1]) | (65535 & e[2]),
                            (e[0] << 16) | (e[0] >>> 16),
                            (4294901760 & e[2]) | (65535 & e[3]),
                            (e[1] << 16) | (e[1] >>> 16),
                            (4294901760 & e[3]) | (65535 & e[0]),
                          ]);
                        this._b = 0;
                        for (var a = 0; a < 4; a++) c.call(this);
                        for (a = 0; a < 8; a++) s[a] ^= r[(a + 4) & 7];
                        if (t) {
                          var i = t.words,
                            o = i[0],
                            n = i[1],
                            l =
                              (16711935 & ((o << 8) | (o >>> 24))) |
                              (4278255360 & ((o << 24) | (o >>> 8))),
                            h =
                              (16711935 & ((n << 8) | (n >>> 24))) |
                              (4278255360 & ((n << 24) | (n >>> 8))),
                            u = (l >>> 16) | (4294901760 & h),
                            d = (h << 16) | (65535 & l);
                          for (
                            s[0] ^= l,
                              s[1] ^= u,
                              s[2] ^= h,
                              s[3] ^= d,
                              s[4] ^= l,
                              s[5] ^= u,
                              s[6] ^= h,
                              s[7] ^= d,
                              a = 0;
                            a < 4;
                            a++
                          )
                            c.call(this);
                        }
                      },
                      _doProcessBlock: function (e, t) {
                        var r = this._X;
                        (c.call(this),
                          (a[0] = r[0] ^ (r[5] >>> 16) ^ (r[3] << 16)),
                          (a[1] = r[2] ^ (r[7] >>> 16) ^ (r[5] << 16)),
                          (a[2] = r[4] ^ (r[1] >>> 16) ^ (r[7] << 16)),
                          (a[3] = r[6] ^ (r[3] >>> 16) ^ (r[1] << 16)));
                        for (var s = 0; s < 4; s++)
                          ((a[s] =
                            (16711935 & ((a[s] << 8) | (a[s] >>> 24))) |
                            (4278255360 & ((a[s] << 24) | (a[s] >>> 8)))),
                            (e[t + s] ^= a[s]));
                      },
                      blockSize: 4,
                      ivSize: 2,
                    }));
                  function c() {
                    for (var e = this._X, t = this._C, r = 0; r < 8; r++)
                      i[r] = t[r];
                    for (
                      t[0] = (t[0] + 1295307597 + this._b) | 0,
                        t[1] =
                          (t[1] +
                            3545052371 +
                            (t[0] >>> 0 < i[0] >>> 0 ? 1 : 0)) |
                          0,
                        t[2] =
                          (t[2] +
                            886263092 +
                            (t[1] >>> 0 < i[1] >>> 0 ? 1 : 0)) |
                          0,
                        t[3] =
                          (t[3] +
                            1295307597 +
                            (t[2] >>> 0 < i[2] >>> 0 ? 1 : 0)) |
                          0,
                        t[4] =
                          (t[4] +
                            3545052371 +
                            (t[3] >>> 0 < i[3] >>> 0 ? 1 : 0)) |
                          0,
                        t[5] =
                          (t[5] +
                            886263092 +
                            (t[4] >>> 0 < i[4] >>> 0 ? 1 : 0)) |
                          0,
                        t[6] =
                          (t[6] +
                            1295307597 +
                            (t[5] >>> 0 < i[5] >>> 0 ? 1 : 0)) |
                          0,
                        t[7] =
                          (t[7] +
                            3545052371 +
                            (t[6] >>> 0 < i[6] >>> 0 ? 1 : 0)) |
                          0,
                        this._b = t[7] >>> 0 < i[7] >>> 0 ? 1 : 0,
                        r = 0;
                      r < 8;
                      r++
                    ) {
                      var s = e[r] + t[r],
                        a = 65535 & s,
                        n = s >>> 16,
                        c = ((((a * a) >>> 17) + a * n) >>> 15) + n * n,
                        l =
                          (((4294901760 & s) * s) | 0) +
                          (((65535 & s) * s) | 0);
                      o[r] = c ^ l;
                    }
                    ((e[0] =
                      (o[0] +
                        ((o[7] << 16) | (o[7] >>> 16)) +
                        ((o[6] << 16) | (o[6] >>> 16))) |
                      0),
                      (e[1] =
                        (o[1] + ((o[0] << 8) | (o[0] >>> 24)) + o[7]) | 0),
                      (e[2] =
                        (o[2] +
                          ((o[1] << 16) | (o[1] >>> 16)) +
                          ((o[0] << 16) | (o[0] >>> 16))) |
                        0),
                      (e[3] =
                        (o[3] + ((o[2] << 8) | (o[2] >>> 24)) + o[1]) | 0),
                      (e[4] =
                        (o[4] +
                          ((o[3] << 16) | (o[3] >>> 16)) +
                          ((o[2] << 16) | (o[2] >>> 16))) |
                        0),
                      (e[5] =
                        (o[5] + ((o[4] << 8) | (o[4] >>> 24)) + o[3]) | 0),
                      (e[6] =
                        (o[6] +
                          ((o[5] << 16) | (o[5] >>> 16)) +
                          ((o[4] << 16) | (o[4] >>> 16))) |
                        0),
                      (e[7] =
                        (o[7] + ((o[6] << 8) | (o[6] >>> 24)) + o[5]) | 0));
                  }
                  t.RabbitLegacy = r._createHelper(n);
                })(),
                e.RabbitLegacy)));
          var e;
        })(),
        Qe(),
      ))),
    n.exports),
  Je = o(qe);
const Ze = {
    type: "object",
    properties: {
      area: { type: "enum", values: ["Keyboard", "Decorate1"] },
      config: { type: "enum", values: ["Base", "Palette", "ColorCorrection"] },
      data: {
        type: "optional",
        valueType: {
          type: "object",
          properties: {
            open: {
              type: "enum",
              values: ["Open", "OpenUp", "OpenDown", "Close"],
            },
            mode: "number",
            luminance: "number",
            speed: "number",
            direction: { type: "enum", values: ["Forward", "Backward"] },
            selectStaticColor: "number",
          },
        },
      },
    },
  },
  et = [1732584193, 4023233417, 2562383102, 271733878],
  tt = [1696822273, 1930445398, 4020996557, 3130580222],
  rt = (e, t) => {
    const r = new Array(244),
      s = t.length;
    for (let e = 0; e < 244; e++) r[e] = 255;
    const a = s - e + 1;
    if (a < 244) for (let s = 0; s < a - 1; s++) r[s] = t[e++];
    else for (let s = 0; s < 244; s++) r[s] = t[e++];
    return r;
  },
  st = (e) =>
    new Promise((t) => {
      setTimeout(t, e);
    }),
  at = (e, t) => {
    let r = e[0],
      s = e[1],
      a = 0;
    for (let e = 0; e < 16; e++)
      ((a = (a + 2654435769) >>> 0),
        (r = (r + (((s << 4) + t[0]) ^ (s + a) ^ ((s >>> 5) + t[1]))) >>> 0),
        (s = (s + (((r << 4) + t[2]) ^ (r + a) ^ ((r >>> 5) + t[3]))) >>> 0));
    return ((e[0] = r), (e[1] = s), e);
  },
  it = (e) => (e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24)) >>> 0,
  ot = (e) => [255 & e, (e >> 8) & 255, (e >> 16) & 255, (e >> 24) & 255],
  nt = (e, t, r, s) => {
    const a = [],
      i = t.slice();
    for (let t = 0; t < 4; t++) a[t] = it(e.slice(4 * t, 4 * (t + 1)));
    let o = [];
    var n, c, l;
    ((o = at(a.slice(0, 2), i)),
      (a[0] = o[0]),
      (a[1] = o[1]),
      (o = at(a.slice(1, 3), i)),
      (a[1] = o[0]),
      (a[2] = o[1]),
      (o = at(a.slice(2, 4), i)),
      (a[2] = o[0]),
      (a[3] = o[1]),
      (a[4] = a[0]),
      (o = at(a.slice(3, 5), i)),
      (a[3] = o[0]),
      (a[4] = o[1]),
      (a[0] = a[4]),
      (i[0] =
        ((n = i[0]), (c = a[0]), (l = r[0]), (((n & c) | (~n & l)) >>> 0) + s)),
      (i[1] = ((e, t, r) => ((e & r) | (t & ~r)) >>> 0)(i[1], a[1], r[1]) + s),
      (i[2] = ((e, t, r) => (e ^ t ^ r) >>> 0)(i[2], a[2], r[2]) + s),
      (i[3] = ((e, t) => (t ^ (1164387073 | e)) >>> 0)(i[3], a[3]) + s),
      (o = at(a.slice(0, 2), i)),
      (a[0] = o[0]),
      (a[1] = o[1]),
      (o = at(a.slice(1, 3), i)),
      (a[1] = o[0]),
      (a[2] = o[1]),
      (o = at(a.slice(2, 4), i)),
      (a[2] = o[0]),
      (a[3] = o[1]),
      (a[4] = a[0]),
      (o = at(a.slice(3, 5), i)),
      (a[3] = o[0]),
      (a[4] = o[1]),
      (a[0] = a[4]));
    let h = [];
    return (
      (h = h.concat(ot(a[0]))),
      (h = h.concat(ot(a[1]))),
      (h = h.concat(ot(a[2]))),
      (h = h.concat(ot(a[3]))),
      h
    );
  },
  ct = (e, t, r) => {
    for (let s = 0; s < r; s++) {
      e ^= t[s];
      for (let t = 0; t < 8; t++) 1 & e ? (e = (e >> 1) ^ 33800) : (e >>= 1);
    }
    return e;
  },
  lt = (e) => Object.prototype.toString.call(e).slice(8, -1).toLowerCase(),
  ht = (e) => "object" === lt(e),
  ut = (e) => "array" === lt(e);
class dt {
  static validateLightConfig(e) {
    if ("boolean" != typeof e.open) return "light.open must be boolean";
    if ("string" != typeof e.mode) return "light.mode must be string";
    if (!ut(e.staticColors)) return "light.staticColors must be array";
    if ("number" != typeof e.luminance || e.luminance < 0 || e.luminance > 100)
      return "light.luminance must be number between 0 and 100";
    if (e.custom && ut(e.custom.data))
      for (const t of e.custom.data) {
        if (
          "number" != typeof t.key ||
          "number" != typeof t.x ||
          "number" != typeof t.y
        )
          return "Invalid custom light data format";
        if (!ut(t.color)) return "light.custom.data.color must be array";
      }
    return null;
  }
  static validatePerformance(e) {
    const t = [
      { key: "isGlobalTriggering", type: "boolean" },
      { key: "globalTriggeringValue", type: "number" },
      { key: "isRt", type: "boolean" },
      { key: "isSingle", type: "boolean" },
      { key: "singleTriggeringValue", type: "number" },
      { key: "rtPressValue", type: "number" },
      { key: "rtReleaseValue", type: "number" },
      { key: "axisID", type: "number" },
      { key: "deadBandPressValue", type: "number" },
      { key: "deadBandReleaseValue", type: "number" },
      { key: "axisV2Id", type: "number" },
    ];
    for (const { key: r, type: s } of t)
      if (typeof e[r] !== s) return `performance.${r} must be ${s}`;
    return null;
  }
  static validateAdvancedKey(e) {
    if (0 === Object.keys(e).length) return null;
    if ("string" != typeof e.advancedType)
      return "advancedKeys.advancedType must be string";
    if ("number" != typeof e.value) return "advancedKeys.value must be number";
    const t = ["dks", "mpt", "mt", "tgl", "end", "socd", "macro"];
    for (const r of t) {
      const t = e[r];
      if (void 0 !== t && "object" != typeof t)
        return `${r} must be an object if defined`;
    }
    return null;
  }
  static validateCustomKey(e) {
    const t = ["fn0", "fn1", "fn2", "fn3"];
    for (const r of t) {
      const t = e[r];
      if (null !== t) {
        if ("object" != typeof t) return `${r} must be an object or null`;
        if ("number" != typeof t.keyValue)
          return `${r}.keyValue must be a number`;
        if ("number" != typeof t.bindKeyValue)
          return `${r}.bindKeyValue must be a number`;
      }
    }
    return null;
  }
  static validateKeyboards(e) {
    if (!ut(e)) return "keyboards must be array";
    for (const t of e) {
      const {
        x: e,
        y: r,
        keyValue: s,
        performance: a,
        advancedKeys: i,
        customKeys: o,
      } = t;
      if ("number" != typeof e) return "keyboards.x must be number";
      if ("number" != typeof r) return "keyboards.y must be number";
      if ("number" != typeof s) return "keyboards.keyValue must be number";
      if (!ht(a)) return "keyboards.performance must be object";
      if (!ht(i)) return "keyboards.advancedKeys must be object";
      if (!ht(o)) return "keyboards.customKeys must be object";
      const n = this.validatePerformance(a);
      if (n) return n;
      const c = this.validateAdvancedKey(i);
      if (c) return c;
      const l = this.validateCustomKey(o);
      if (l) return l;
    }
    return null;
  }
  static validateType(e, t, r = "") {
    const s = [];
    if ("string" == typeof t)
      this.validatePrimitive(e, t) ||
        s.push({
          path: r,
          message: `Expected ${t}, got ${typeof e}`,
          value: e,
          expected: t,
        });
    else if ("array" === t.type)
      Array.isArray(e)
        ? e.forEach((e, a) => {
            const i = this.validateType(e, t.itemType, `${r}[${a}]`);
            s.push(...i.errors);
          })
        : s.push({
            path: r,
            message: "Expected array",
            value: e,
            expected: "array",
          });
    else if ("object" === t.type)
      if ("object" != typeof e || null === e)
        s.push({
          path: r,
          message: "Expected object",
          value: e,
          expected: "object",
        });
      else
        for (const [a, i] of Object.entries(t.properties)) {
          const t = this.validateType(e[a], i, `${r}.${a}`);
          s.push(...t.errors);
        }
    else if ("optional" === t.type) {
      if (void 0 !== e) {
        const a = this.validateType(e, t.valueType, r);
        s.push(...a.errors);
      }
    } else if ("enum" === t.type)
      t.values.includes(e) ||
        s.push({
          path: r,
          message: `Expected one of ${t.values.join(", ")}, got ${e}`,
          value: e,
          expected: `enum(${t.values.join(", ")})`,
        });
    else if ("union" === t.type) {
      t.types.map((t) => this.validateType(e, t, r)).some((e) => e.valid) ||
        s.push({
          path: r,
          message: "Value does not match any of the expected types",
          value: e,
          expected: `union(${t.types.map((e) => this.getTypeName(e)).join(" | ")})`,
        });
    } else if ("custom" === t.type)
      t.validate(e) ||
        s.push({
          path: r,
          message: t.message || "Custom validation failed",
          value: e,
          expected: "custom",
        });
    else if ("range" === t.type)
      if ("number" != typeof e)
        s.push({
          path: r,
          message: "Expected number for range validation",
          value: e,
          expected: "number",
        });
      else {
        const { min: a, max: i, exclusive: o } = t;
        (void 0 !== a &&
          (o ? e <= a : e < a) &&
          s.push({
            path: r,
            message: `Value must be ${o ? "greater than" : "greater than or equal to"} ${a}`,
            value: e,
            expected: `range(${a}, ${i})`,
          }),
          void 0 !== i &&
            (o ? e >= i : e > i) &&
            s.push({
              path: r,
              message: `Value must be ${o ? "less than" : "less than or equal to"} ${i}`,
              value: e,
              expected: `range(${a}, ${i})`,
            }));
      }
    else if ("pattern" === t.type)
      "string" != typeof e
        ? s.push({
            path: r,
            message: "Expected string for pattern validation",
            value: e,
            expected: "string",
          })
        : t.pattern.test(e) ||
          s.push({
            path: r,
            message: t.message || `Value does not match pattern ${t.pattern}`,
            value: e,
            expected: `pattern(${t.pattern})`,
          });
    else if ("length" === t.type) {
      const a = Array.isArray(e) || "string" == typeof e ? e.length : void 0;
      if (void 0 === a)
        s.push({
          path: r,
          message: "Expected array or string for length validation",
          value: e,
          expected: "array | string",
        });
      else {
        const { min: i, max: o } = t;
        (void 0 !== i &&
          a < i &&
          s.push({
            path: r,
            message: `Length must be at least ${i}`,
            value: e,
            expected: `length(${i}, ${o})`,
          }),
          void 0 !== o &&
            a > o &&
            s.push({
              path: r,
              message: `Length must be at most ${o}`,
              value: e,
              expected: `length(${i}, ${o})`,
            }));
      }
    }
    return { valid: 0 === s.length, errors: s };
  }
  static validatePrimitive(e, t) {
    switch (t) {
      case "string":
        return "string" == typeof e;
      case "number":
        return "number" == typeof e && !Number.isNaN(e);
      case "boolean":
        return "boolean" == typeof e;
      case "null":
        return null === e;
      case "undefined":
        return void 0 === e;
      default:
        return !1;
    }
  }
  static getTypeName(e) {
    return "string" == typeof e ? e : e.type;
  }
  static validateConfig(e) {
    try {
      const t =
        this.validateLightConfig(e.light.main) ||
        this.validateLightConfig(e.light.logo);
      if (t) return { isValid: !1, error: t };
      const r = this.validateKeyboards(e.keyboards);
      return (
        console.log("config.keyboards: ", e.keyboards),
        r
          ? { isValid: !1, error: r }
          : "number" != typeof e.system.rateOfReturn ||
              "number" != typeof e.system.topDeadBandSwitch
            ? { isValid: !1, error: "Invalid system configuration" }
            : { isValid: !0 }
      );
    } catch (e) {
      return { isValid: !1, error: `Validation failed: ${e.message}` };
    }
  }
}
const gt = "fDPy6vvnpPsYm2T0g1bh";
class yt {
  keyBoard;
  advancedKeysSdkMap;
  success = !1;
  constructor(e) {
    ((this.keyBoard = e),
      (this.advancedKeysSdkMap = {
        1: this.keyBoard.setDks,
        2: this.keyBoard.setMpt,
        3: this.keyBoard.setMT,
        4: this.keyBoard.setTGL,
        5: this.keyBoard.setEND,
        6: this.keyBoard.setMacro,
        8: this.keyBoard.setSocd,
        9: this.keyBoard.setRS,
      }));
  }
  encryptData(e, t) {
    try {
      const r = JSON.stringify(e);
      return Je.AES.encrypt(r, t).toString();
    } catch (e) {
      throw new Error(`加密数据失败: ${e.message}`);
    }
  }
  async exportEncryptedJSON(e, t) {
    try {
      const r = { data: this.encryptData(e, gt) };
      console.log("exportData: ", r);
      const s = new Blob([JSON.stringify(r)], { type: "application/json" }),
        a = URL.createObjectURL(s),
        i = document.createElement("a");
      ((i.href = a),
        (i.download = t),
        document.body.appendChild(i),
        i.click(),
        document.body.removeChild(i),
        URL.revokeObjectURL(a));
    } catch (e) {
      throw new Error(`导出文件失败: ${e.message}`);
    }
  }
  async importEncryptedJSON(e) {
    try {
      return new Promise((t, r) => {
        const s = new FileReader();
        ((s.onload = async (e) => {
          try {
            const s = e.target?.result,
              a = JSON.parse(s),
              i = JSON.parse(Je.AES.decrypt(a.data, gt).toString(Je.enc.Utf8));
            console.log("decryptedData: ", i);
            this.validateKeyboardConfig(i) || r(new Error("配置验证失败"));
            const o = await this.setImportData(i);
            t(o);
          } catch (e) {
            r(new Error(`解析文件失败: ${e.message}`));
          }
        }),
          (s.onerror = () => r(new Error("读取文件失败"))),
          s.readAsText(e));
      });
    } catch (e) {
      throw new Error(`导入文件失败: ${e.message}`);
    }
  }
  validateKeyboardConfig(e) {
    const t = dt.validateConfig(e);
    return t.isValid
      ? (console.log("配置验证通过"), !0)
      : (console.error("配置验证失败:", t.error), !1);
  }
  async setImportData(e) {
    try {
      const { light: t, system: r, keyboards: s, macro: a } = e;
      return (
        await this.setKeyboards(s),
        await this.setLighting(t),
        await this.setSystem(r),
        this.setMacro(a),
        { success: !0 }
      );
    } catch (e) {
      return { success: !1, error: e.message };
    }
  }
  async setLighting(e) {
    const { main: t, logo: r } = e;
    (await this.setMainLighting(t), await this.setLogoLighting(r));
  }
  async setMainLighting(e) {
    const {
      mode: t,
      staticColors: r,
      selectStaticColor: s,
      luminance: a,
      speed: i,
      sleepTime: o,
      direction: n,
      dynamic: c,
      custom: l,
    } = e;
    if (
      (await this.keyBoard.setLighting({
        type: t,
        colors: r,
        staticColor: s,
        luminance: a,
        speed: i,
        sleepDelay: o,
        direction: n,
        mode: c,
        superResponse: !0,
      }),
      "custom" === t && l?.data && l.data.length > 0)
    ) {
      const e = l.data.map((e) => {
          const { key: t, color: r } = e,
            [s, a, i] = r;
          return this.keyBoard.setCustomLighting({ key: t, r: s, g: a, b: i });
        }),
        t = await Promise.all(e);
      console.log("main custom: ", t);
    }
  }
  async setLogoLighting(e) {
    const {
      mode: t,
      staticColors: r,
      selectStaticColor: s,
      luminance: a,
      speed: i,
      sleepTime: o,
      direction: n,
      dynamic: c,
    } = e;
    await this.keyBoard.setLogoLighting({
      type: t,
      colors: r,
      staticColor: s,
      luminance: a,
      speed: i,
      sleepDelay: o,
      direction: n,
      mode: c,
      superResponse: !0,
    });
  }
  async setKeyboards(e) {
    try {
      const t = [];
      for (const r of e) {
        const {
            keyValue: e,
            performance: s,
            advancedKeys: a,
            customKeys: i,
          } = r,
          o = await this.setAdvancedKeys(e, a).catch((e) => ({ error: e })),
          n = await this.setPerformance(e, s).catch((e) => ({ error: e })),
          c = await this.setCustomKeys(i).catch((e) => ({ error: e }));
        t.push({ advancedKeysRes: o, performanceRes: n, customKeysRes: c });
      }
      const r = await Promise.allSettled(t);
      return (
        console.log("result: ", r),
        r.forEach((e, t) => {
          "fulfilled" === e.status
            ? console.log(`Keyboard ${t} results: `, e.value)
            : console.error(`Keyboard ${t} failed: `, e.reason);
        }),
        r
      );
    } catch (e) {
      console.error("setKeyboards error: ", e);
    }
  }
  async setPerformance(e, t) {
    const {
      isGlobalTriggering: r,
      globalTriggeringValue: s,
      isRt: a,
      isSingle: i,
      singleTriggeringValue: o,
      rtPressValue: n,
      rtReleaseValue: c,
      deadBandPressValue: l,
      deadBandReleaseValue: h,
      advancedKeyMode: u,
    } = t;
    let d = "global";
    d = r ? "global" : a ? "rt" : "single";
    const g = this.keyBoard.setPerformanceMode(e, d, u),
      y = [];
    (r
      ? y.push(
          this.keyBoard.setDB({
            globalTouchTravel: s,
            pressDead: l,
            releaseDead: h,
          }),
        )
      : y.push(this.keyBoard.setDp(e, l), this.keyBoard.setDr(e, h)),
      a &&
        y.push(
          this.keyBoard.setRtPressTravel(e, n),
          this.keyBoard.setRtReleaseTravel(e, c),
        ),
      i && y.push(this.keyBoard.setSingleTravel(e, e, o)));
    return [g, ...(await Promise.allSettled(y))];
  }
  async setAdvancedKeys(e, t) {
    try {
      const {
          advancedType: r,
          value: s,
          dks: a,
          mpt: i,
          mt: o,
          tgl: n,
          end: c,
          socd: l,
          macro: h,
        } = t,
        u = this.advancedKeysSdkMap[s];
      let d;
      if ("dks" === r) {
        const { dks: t, trps: r, db: s, db2: i } = a,
          o = this.getValues(t),
          n = this.getValues(r),
          c = [1e3 * s, 1e3 * i];
        d = await u({ key: e, dks: o, trps: n, dbs: c });
      } else if ("mpt" === r) d = await u({ key: e, ...i });
      else if ("mt" === r) {
        const { dksAll: t, delay: r } = o,
          s = this.getValues(t);
        d = await u({ key: e, dks: s, delay: r / 10 });
      } else if ("tgl" === r) {
        const { dks: t, delay: r } = n;
        d = await u({ key: e, dks: t, delay: r });
      } else if ("end" === r) {
        const { dks: t, delay: r } = c;
        d = await u({ key: e, dks: t, delay: r });
      } else if ("socd" === r) d = await u(l);
      else if ("macro" === r) {
        const { macros: t, ...r } = h;
        d = await u({ key: e, ...r }, t);
      }
      return d;
    } catch (e) {
      throw (
        console.log("error: ", e),
        new Error(`高级键设置失败: ${e.message}`)
      );
    }
  }
  async setCustomKeys(e) {
    const { fn0: t, fn1: r, fn2: s, fn3: a } = e,
      i = [];
    for (let e = 0; e < 4; e++) {
      const o = [t, r, s, a][e];
      if (o) {
        const { keyValue: t, bindKeyValue: r } = o,
          s = await this.keyBoard.setKey([{ key: t, layout: e, value: r }]);
        i.push(Promise.resolve(s));
      } else i.push(Promise.resolve(null));
    }
    return await Promise.allSettled(i);
  }
  async setSystem(e) {
    const { rateOfReturn: t, topDeadBandSwitch: r } = e;
    (await this.keyBoard.setTopDeadSwitch(r),
      await this.keyBoard.setRateOfReturn(t));
  }
  setMacro(e) {
    const { list: t } = e;
    localStorage.setItem("MacroList", JSON.stringify(t));
  }
  getValues(e) {
    return Object.entries(e).map((e) => e[1]);
  }
}
const { infoProtocol: pt, systemProtocol: ft } = r;
class vt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  delay(e = 10) {
    return new Promise((t) => {
      setTimeout(t, e);
    });
  }
  async getBaseInfo() {
    const e = pt.cmdSync();
    try {
      const t = await this.deviceBase.sendData(e);
      return pt.getCmdSync(t);
    } catch (e) {
      return e;
    }
  }
  async getApi(e) {
    const t = pt.cmd(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return pt.getCmd(e);
    } catch (e) {
      return e;
    }
  }
  async setRateOfReturn(e) {
    const t = pt.cmd({ type: "ORDER_TYPE_ROES", hArgs: [e] });
    try {
      const e = await this.deviceBase.sendData(t);
      return pt.getCmd(e);
    } catch (e) {
      return e;
    }
  }
  async calibrationStart() {
    const e = pt.cmd({ type: "ORDER_TYPE_START_CALIBRATION" });
    try {
      const t = await this.deviceBase.sendData(e);
      console.log("resultData", t);
      return pt.getCmd(t);
    } catch (e) {
      return e;
    }
  }
  async calibrationEnd() {
    const e = pt.cmd({ type: "ORDER_TYPE_CLOSE_CALIBRATION" });
    try {
      const t = await this.deviceBase.sendData(e);
      return pt.getCmd(t);
    } catch (e) {
      return e;
    }
  }
  async setPic(e, t, r, s) {
    const a = ft.picStart(e, t),
      i = ft.picWrite(r, e, s);
    try {
      await this.deviceBase.sendData(a);
      for (const e of i) await this.deviceBase.sendData(e);
      return !0;
    } catch (e) {
      return e;
    }
  }
  async switchConfig(e) {
    const t = pt.cmd({ type: "ORDER_TYPE_CONFIG", hArgs: [e] });
    try {
      const e = await this.deviceBase.sendData(t);
      return pt.getCmd(e);
    } catch (e) {
      return e;
    }
  }
  async switchSystemMode(e) {
    const t =
        "win" === e ? "ORDER_TYPE_SET_WIN_MODEL" : "ORDER_TYPE_SET_MAC_MODEL",
      r = pt.cmd({ type: t, hArgs: [1] });
    try {
      const e = await this.deviceBase.sendData(r);
      return pt.getCmd(e);
    } catch (e) {
      return e;
    }
  }
  async setTopDeadSwitch(e) {
    const t = pt.cmd({ type: "ORDER_TYPE_TOP_DEAD_SWITCH", hArgs: [e] });
    try {
      const e = await this.deviceBase.sendData(t);
      return pt.getCmd(e);
    } catch (e) {
      return e;
    }
  }
  async factoryDataReset() {
    const e = pt.cmd({ type: "ORDER_TYPE_RESTORE_FACTORY_SETTINGS" });
    try {
      if (await this.deviceBase.sendData(e)) return !0;
    } catch (e) {
      return e;
    }
  }
  async getSaturation() {
    const e = pt.cmd({ type: "QUERY_LIGHT_FIX_RGB" });
    try {
      const t = await this.deviceBase.sendData(e);
      return pt.getCmd(t);
    } catch (e) {
      return e;
    }
  }
}
const { systemProtocol: mt } = r,
  { BLControls: wt } = s,
  {
    BL_SIGN: Bt,
    BL_WRITE: Dt,
    BL_ERASE: St,
    BL_REBOOT: Ct,
    BL_TOBOOT: kt,
  } = wt;
class _t {
  deviceBase;
  sn = [];
  KeyboardRunMode;
  addr = 0;
  device = null;
  static instance;
  baseInfo = null;
  initPromise;
  constructor(e) {
    this.deviceBase = e;
  }
  async init() {
    const e = await this.getDevice();
    return 0 === e.length
      ? "toBootFirst"
      : (await this.getDeviceBaseInfo(this.deviceBase), e);
  }
  async getDevice() {
    const e = await this.deviceBase.getHidDevices();
    if (e.length > 1) {
      const t = e.find((e) => !0 === e.opened);
      return ((this.device = t), !1 === t.opened ? [] : e);
    }
    const [t] = e;
    return ((this.device = t), t && !1 === t?.opened ? [] : e);
  }
  async getDeviceBaseInfo(e) {
    const t = new vt(e);
    this.baseInfo = await t.getBaseInfo();
    const { KeyboardRunMode: r, KeyboardSN: s } = this.baseInfo;
    this.KeyboardRunMode = r;
    const a = [];
    for (let e = 0; e < 16; e++) a[e] = s.charCodeAt(e);
    this.sn = a;
  }
  async getSignProtocol(e, t, r) {
    const s = mt.blSIGN(e, r, t),
      a = await this.deviceBase.sendData(s);
    return mt.getSignature(a);
  }
  async getEraseProtocol(e) {
    const t = mt.blERASE(e);
    return await this.deviceBase.sendData(t);
  }
  async getSwitchBoot() {
    const e = mt.blREBOOT();
    return await this.deviceBase.sendData(e);
  }
  async getWriteProtocol(e, t = 3) {
    const r = mt.blWRITE(e);
    for (let e = 0; e < r.length; e++) {
      const t = r[e];
      try {
        this.device.sendReport(0, t);
      } catch (e) {
        throw new Error(e.message);
      }
    }
    try {
      const e = await Promise.race([
        this.receiveReport(this.device),
        this.timeout(1e3),
      ]);
      return mt.getWrite(new Uint8Array(e.slice(4)));
    } catch (r) {
      if (t > 0) return this.getWriteProtocol(e, t - 1);
      throw new Error(r.message);
    }
  }
  receiveReport(e) {
    return new Promise((t) => {
      const r = (s) => {
        const { data: a } = s;
        (e.removeEventListener("inputreport", r), t(a.buffer));
      };
      e.addEventListener("inputreport", r);
    });
  }
  timeout(e) {
    return new Promise((t, r) => {
      setTimeout(() => {
        r(new Error("inputreport timed out"));
      }, e);
    });
  }
  async getCrcProtocol(e) {
    const t = mt.blRCRC(e),
      r = await this.deviceBase.sendData(t);
    return mt.getCrc(r);
  }
  async getSwitchAPPProtocol(e, t) {
    const r = mt.blTOAPP(e, t);
    return await this.deviceBase.sendData(r);
  }
  async toBoot() {
    (await this.init(), await st(200));
    const { sn: e } = this,
      { signature: t, signSuccess: r } = await this.getSignProtocol(
        Bt,
        e,
        nt(e, et, tt, Bt),
      );
    if (!r) throw new Error("获取签名失败");
    (await st(10),
      await this.getSignProtocol(St, t, nt(t, et, tt, St)),
      await st(10),
      await this.getEraseProtocol(0),
      await st(10));
    const { signature: s, signSuccess: a } = await this.getSignProtocol(
      Bt,
      e,
      nt(e, et, tt, Bt),
    );
    if (!a) throw new Error("解锁toBoot签名失败");
    (await st(10),
      await this.getSignProtocol(Ct, s, nt(s, et, tt, Ct)),
      await st(10),
      await this.getSwitchBoot());
  }
  async updateDrive(
    e,
    r,
    s = { toBootDelay: 4e3, writeDelay: 30, toAppDelay: 4e3 },
  ) {
    (t.setUpgrading(!0),
      r?.({ current: 0, total: e.length, updateStatus: "beforeToBoot" }),
      console.log("toboot before"),
      await this.toBoot(),
      console.log("toboot after", this.KeyboardRunMode),
      r?.({ current: 0, total: e.length, updateStatus: "afterToBoot" }),
      r?.({ current: 0, total: e.length, updateStatus: "beforeToBootDelay" }),
      await st(s.toBootDelay),
      r?.({ current: 0, total: e.length, updateStatus: "afterToBootDelay" }),
      t.setUpgradingAfterBoot(!0));
    if ("toBootFirst" === (await this.init())) {
      let e;
      (0 === (await this.deviceBase.getHidDevices()).length ||
        (await this.deviceBase.hidRequestDevice()),
        (e = await this.deviceBase.getDevices()));
      const t = e.find((e) => !1 === e.data?.opened);
      (await this.deviceBase.init(t.id),
        (this.device = t.data),
        await this.getDeviceBaseInfo(this.deviceBase));
    }
    if ((await st(30), 0 === this.KeyboardRunMode))
      throw new Error("The keyboard is not in upgrade mode");
    try {
      const t = ((e) => {
        const t = e.length,
          r = t % 512,
          s = 0 === r ? 0 : 512 - r;
        if (0 === s) return e;
        const a = new Uint8Array(t + s);
        a.set(e);
        for (let e = t; e < a.length; e++) a[e] = 255;
        return a;
      })(e);
      return (console.log("data512: ", t), await this.updateStart(t, r, s));
    } catch (e) {
      throw new Error(e.message);
    }
  }
  async updateStart(
    e,
    r,
    s = { toBootDelay: 4e3, writeDelay: 30, toAppDelay: 4e3 },
  ) {
    const { sn: a } = this,
      { signature: i, signSuccess: o } = await this.getSignProtocol(
        Bt,
        a,
        nt(a, et, tt, Bt),
      );
    if (!o) throw new Error("烧录异常：解锁erase签名失败");
    (await st(10),
      this.getSignProtocol(St, i, nt(a, et, tt, St)),
      await st(10),
      this.getEraseProtocol(e.length),
      await st(100));
    const { signature: n, signSuccess: c } = await this.getSignProtocol(
      Bt,
      a,
      nt(a, et, tt, Bt),
    );
    if (!c) throw new Error("烧录异常：解锁write签名失败");
    (await st(10),
      await this.getSignProtocol(Dt, n, nt(n, et, tt, Dt)),
      await st(10));
    let l = 244;
    r?.({ current: 0, total: e.length, updateStatus: "beforeWrite" });
    for (let t = 0; this.addr + l <= e.length; t++)
      try {
        const t = rt(this.addr, e);
        await st(s.writeDelay);
        const { currentUpdateAddress: a } = await this.getWriteProtocol({
          addr: this.addr,
          size: l,
          codes: t,
        });
        ((this.addr = a),
          this.addr + l >= e.length && 244 === l && (l = e.length - this.addr),
          r &&
            r({
              current: this.addr,
              total: e.length,
              updateStatus: "isWriting",
            }));
      } catch (e) {
        throw new Error(`烧录异常： ${e.message}`);
      }
    if (this.addr + 244 >= e.length) {
      st(20);
      try {
        await st(20);
        const a = await this.getCrcProtocol(e.length);
        if (
          ((e) => {
            const t = new Uint8Array(512);
            let r = 0;
            const s = e.length;
            for (let a = 0; a < s; a += 512) {
              let i = s - a;
              (i > 512 && (i = 512),
                t.set(e.slice(a, a + i)),
                (r = ct(r, t, i)));
            }
            return r;
          })(e) === a
        ) {
          (console.log("check======"),
            r?.({ current: 100, total: e.length, updateStatus: "afterWrite" }),
            t.setUpgradingAfterBoot(!1),
            r?.({
              current: 100,
              total: e.length,
              updateStatus: "beforeToApp",
            }));
          const i = await this.toApp(e, a);
          return (
            r?.({ current: 100, total: e.length, updateStatus: "AfterToApp" }),
            t.setUpgrading(!1),
            r?.({
              current: 100,
              total: e.length,
              updateStatus: "beforeToAppDelay",
            }),
            await st(s.toAppDelay),
            r?.({
              current: 100,
              total: e.length,
              updateStatus: "AfterToAppDelay",
            }),
            i
          );
        }
        throw new Error("crc校验异常，跳转失败");
      } catch (e) {
        throw new Error(e.message);
      } finally {
        t.setUpgrading(!1);
      }
    }
  }
  async toApp(e, t) {
    let r = !1;
    try {
      const { sn: s } = this,
        { signature: a, signSuccess: i } = await this.getSignProtocol(
          Bt,
          s,
          nt(s, et, tt, Bt),
        );
      if (!i) throw new Error("跳转异常：解锁签名失败");
      await st(10);
      const { signSuccess: o } = await this.getSignProtocol(
        kt,
        a,
        nt(a, et, tt, kt),
      );
      if (!o) throw new Error("跳转异常：解锁跳转签名失败");
      (await st(10), await this.getSwitchAPPProtocol(e.length, t), (r = !0));
    } catch (e) {
      throw ((r = !1), new Error(e.message));
    }
    return { success: r };
  }
  resetUpgradeStatus() {
    (t.setUpgrading(!1), t.setUpgradingAfterBoot(!1));
  }
}
const { KeyLayout: bt, KeyTouchMode: Rt } = s,
  { higherKeyProtocol: Lt, keyProtocol: xt } = r;
class Tt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getDks(e, t = "Layout_DKS1") {
    const r = bt[t],
      s = xt.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s);
      return Lt.getDks(e);
    } catch (e) {
      return e;
    }
  }
  async getDksAll(e) {
    const {
        Layout_DKS1: t,
        Layout_DKS2: r,
        Layout_DKS3: s,
        Layout_DKS4: a,
      } = bt,
      i = xt.cmdLayout(!0, { key: e, layout: t }),
      o = xt.cmdLayout(!0, { key: e, layout: r }),
      n = xt.cmdLayout(!0, { key: e, layout: s }),
      c = xt.cmdLayout(!0, { key: e, layout: a });
    try {
      const e = await this.deviceBase.sendData(i),
        t = await this.deviceBase.sendData(o),
        r = await this.deviceBase.sendData(n),
        s = await this.deviceBase.sendData(c),
        a = Lt.getDks(e),
        l = Lt.getDks(t),
        h = Lt.getDks(r),
        u = Lt.getDks(s);
      return { dks1: a.dks, dks2: l.dks, dks3: h.dks, dks4: u.dks };
    } catch (e) {
      return e;
    }
  }
  async getTrps(e, t) {
    const r = bt[t],
      s = xt.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s);
      return Lt.getTrps(e);
    } catch (e) {
      return e;
    }
  }
  async getTrpsAll(e) {
    const {
        Layout_TRPS1: t,
        Layout_TRPS2: r,
        Layout_TRPS3: s,
        Layout_TRPS4: a,
      } = bt,
      i = xt.cmdLayout(!0, { key: e, layout: t }),
      o = xt.cmdLayout(!0, { key: e, layout: r }),
      n = xt.cmdLayout(!0, { key: e, layout: s }),
      c = xt.cmdLayout(!0, { key: e, layout: a });
    try {
      const e = await this.deviceBase.sendData(i),
        t = await this.deviceBase.sendData(o),
        r = await this.deviceBase.sendData(n),
        s = await this.deviceBase.sendData(c),
        a = Lt.getTrps(e),
        l = Lt.getTrps(t),
        h = Lt.getTrps(r),
        u = Lt.getTrps(s);
      return { trps1: a.trps, trps2: l.trps, trps3: h.trps, trps4: u.trps };
    } catch (e) {
      return e;
    }
  }
  async getMtorTgl(e) {
    const t = bt.Layout_MTDelay,
      r = xt.cmdLayout(!0, { key: e, layout: t });
    try {
      const e = await this.deviceBase.sendData(r);
      return Lt.getMtorTgl(e);
    } catch (e) {
      return e;
    }
  }
  async setDKS(e) {
    const t = Lt.cmdDKS(!1, e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getDks(e);
    } catch (e) {
      return e;
    }
  }
  async getMPT(e) {
    const t = Lt.cmdMPT(!0, { key: e });
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getMptData(e);
    } catch (e) {
      return e;
    }
  }
  async setMPT(e, t = "1.0.5") {
    const r = Lt.cmdMPT(!1, e);
    try {
      const e = await this.deviceBase.sendData(r);
      return Lt.getMptData(e);
    } catch (e) {
      return e;
    }
  }
  async setMT(e, t = "1.0.5") {
    const r = Lt.cmdMT(!1, e);
    try {
      const e = await this.deviceBase.sendData(r);
      return Lt.getMtRecdata(e);
    } catch (e) {
      return e;
    }
  }
  async getMT(e) {
    const {
        Layout_DKS1: t,
        Layout_DKS2: r,
        Layout_DKS3: s,
        Layout_DKS4: a,
      } = bt,
      i = xt.cmdLayout(!0, { key: e, layout: t }),
      o = xt.cmdLayout(!0, { key: e, layout: r }),
      n = xt.cmdLayout(!0, { key: e, layout: s }),
      c = xt.cmdLayout(!0, { key: e, layout: a });
    try {
      const e = await this.deviceBase.sendData(i),
        t = await this.deviceBase.sendData(o),
        r = await this.deviceBase.sendData(n),
        s = await this.deviceBase.sendData(c),
        a = Lt.getDks(e),
        l = Lt.getDks(t),
        h = Lt.getDks(r),
        u = Lt.getDks(s);
      return { dks1: a.dks, dks2: l.dks, dks3: h.dks, dks4: u.dks };
    } catch (e) {
      return e;
    }
  }
  async getTGL(e) {
    const t = Lt.cmdTGL(!0, { key: e });
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getTglData(e);
    } catch (e) {
      return e;
    }
  }
  async setTGL(e, t = "1.0.5") {
    const r = Lt.cmdTGL(!1, e);
    try {
      const e = await this.deviceBase.sendData(r);
      return Lt.getTglData(e);
    } catch (e) {
      return e;
    }
  }
  async getEND(e) {
    const t = Lt.cmdEND(!0, { key: e });
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getEndData(e);
    } catch (e) {
      return e;
    }
  }
  async setEND(e, t = "1.0.5") {
    const r = Lt.cmdEND(!1, e, t);
    try {
      const e = await this.deviceBase.sendData(r);
      return Lt.getEndData(e);
    } catch (e) {
      return e;
    }
  }
  async oldSocd(e) {
    const { Layout_DKS1: t } = bt,
      r = xt.cmdLayout(!0, { key: e, layout: t }),
      s = await this.deviceBase.sendData(r),
      a = Lt.getDks(s),
      { dks: i } = a,
      o = (i >> 8) & 255,
      n = 255 & i;
    return {
      row1: (o >> 5) & 7,
      col1: 31 & o,
      row2: (n >> 5) & 7,
      col2: 31 & n,
      fromLayout: !0,
    };
  }
  async getSocd(e, t = "1.0.5") {
    const r = Lt.cmdSOCD(!0, e, t);
    try {
      const s = await this.deviceBase.sendData(r),
        a = Lt.getSocdData(s, t),
        { pos1: i, pos2: o } = a;
      if (0 !== i && 0 !== o) return a;
      const n = await this.oldSocd(e);
      return { ...a, ...n };
    } catch (e) {
      return e;
    }
  }
  async setSocd(e, t = "1.0.5") {
    const r =
      (((e, t) => {
        const r = e.split(".").map(Number),
          s = t.split(".").map(Number),
          a = Math.max(r.length, s.length);
        for (; r.length < a;) r.push(0);
        for (; s.length < a;) s.push(0);
        for (let e = 0; e < a; e++) {
          if (r[e] > s[e]) return "greater";
          if (r[e] < s[e]) return "less";
        }
      })(t, "1.0.5"),
      e);
    console.log();
    const s = Lt.cmdSOCD(!1, r, t);
    try {
      const e = await this.deviceBase.sendData(s);
      return Lt.getSocdData(e, t);
    } catch (e) {
      return e;
    }
  }
  async getRS(e) {
    const t = Lt.cmdRS(!0, { key: e, dks: 0 });
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getRsData(e);
    } catch (e) {
      return e;
    }
  }
  async setRS(e) {
    const t = Lt.cmdRS(!1, e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getRsData(e);
    } catch (e) {
      return e;
    }
  }
  async getMacro(e) {
    const t = Lt.modeMacro(!0, e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Lt.getModeMacro(e);
    } catch (e) {
      return e;
    }
  }
  async setMacro(e, t, r, s = "1.0.5") {
    let a = 0,
      i = 0;
    const o = new Uint16Array(9),
      n = new Array(9),
      c = new Uint32Array(9);
    for (i = 0; i < 9; i++) ((o[i] = 0), (n[i] = 0), (c[i] = 0));
    ((i = 0), (a = 256));
    for (let e = 0; e < t.length; e++)
      if (
        ((o[i] = t[e].keyCode),
        (n[i] = t[e].status),
        (c[i] = t[e].timeDifference),
        i++,
        a++,
        9 === i)
      ) {
        const e = Lt.cmdMacro(!1, a - i, i, o, n, c);
        (await this.deviceBase.sendData(e), (i = 0));
      }
    if (i > 0) {
      const e = Lt.cmdMacro(!1, a - i, i, o, n, c);
      await this.deviceBase.sendData(e);
    }
    let l = 0;
    "quick" === r ? (l = 2) : "single" === r && (l = 1);
    const { key: h, index: u, len: d, mode: g, num: y, delay: p } = e,
      f = (l << 4) | 6;
    await this.deviceBase.sendData(
      xt.cmdLayout(!1, { key: h, layout: 8, value: f }),
    );
    const v = Lt.modeMacro(!1, h, u, d, g, y, p);
    try {
      return await this.deviceBase.sendData(v);
    } catch (e) {
      return e;
    }
  }
  async deleteKey(e, t) {
    console.log("deleteKey params: ", e, t);
    const r = Rt[t] << 4,
      s = xt.cmdLayout(!1, { key: e, layout: 8, value: r });
    try {
      return await this.deviceBase.sendData(s);
    } catch (e) {
      return e;
    }
  }
}
const { keyProtocol: Pt } = r;
class At {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async defKey() {
    const e = Pt.cmdDefKey(0, 1),
      t = Pt.cmdDefKey(2, 3),
      r = Pt.cmdDefKey(4, 5);
    try {
      const s = await this.deviceBase.sendData(e),
        a = await this.deviceBase.sendData(t),
        i = [s, a, await this.deviceBase.sendData(r)];
      let o = [];
      for (let e = 0; e < i.length; e++) {
        const t = Pt.getDefKey(i[e]);
        o = [...o, ...t];
      }
      return o;
    } catch (e) {
      return e;
    }
  }
  async getLayoutKeyInfo(e) {
    const t = Pt.cmdKey(!0, e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Pt.getFnLayoutKeyRecdata(e);
    } catch (e) {
      return e;
    }
  }
  async updateKey(e) {
    const t = Pt.cmdKey(!1, e),
      r = await this.deviceBase.sendData(t);
    if (!r) throw new Error("No response received");
    const s = new Uint8Array(r.buffer);
    return Pt.getFnLayoutKeyRecdata(s);
  }
}
const { lightingProtocol: Mt } = r;
class Kt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  light = {
    open: !1,
    direction: !1,
    superResponse: !1,
    speed: 0,
    colors: [],
    mode: 0,
    luminance: 0,
    sleepDelay: 0,
    staticColor: 0,
  };
  async closedLighting() {
    const e = { ...this.light, open: !1 },
      t = Mt.cmdPRGB(!1, e);
    try {
      return (await this.deviceBase.sendData(t), !0);
    } catch (e) {
      return e;
    }
  }
  async getLighting() {
    const e = Mt.cmdPRGB(!0, this.light);
    try {
      const t = await this.deviceBase.sendData(e),
        r = Mt.getPRGB(t);
      return ((this.light = r), r);
    } catch (e) {
      return e;
    }
  }
  async setLighting(e) {
    const {
        direction: t,
        superResponse: r,
        speed: s,
        colors: a,
        mode: i,
        luminance: o,
        sleepDelay: n,
        staticColor: c,
        type: l,
      } = e,
      h = {
        direction: t,
        superResponse: r,
        speed: s,
        mode: i,
        luminance: o,
        sleepDelay: n,
        colors: a,
        staticColor: c,
      };
    "dynamic" === l
      ? (h.staticColor = 0)
      : "static" === l
        ? (h.mode = 0)
        : "custom" === l && (h.mode = 21);
    const u = { ...h, open: !0 };
    this.light = u;
    const d = Mt.cmdPRGB(!1, u);
    try {
      return await this.deviceBase.sendData(d);
    } catch (e) {
      return e;
    }
  }
  async getLogoLighting() {
    const e = Mt.cmdLogoRGB(!0, this.light);
    try {
      const t = await this.deviceBase.sendData(e),
        r = Mt.getPRGB(t);
      return ((this.light = r), r);
    } catch (e) {
      return e;
    }
  }
  async setLogoLighting(e) {
    const {
        direction: t,
        superResponse: r,
        speed: s,
        colors: a,
        mode: i,
        luminance: o,
        sleepDelay: n,
        staticColor: c,
        type: l,
      } = e,
      h = {
        direction: t,
        superResponse: r,
        speed: s,
        mode: i,
        luminance: o,
        sleepDelay: n,
        colors: a,
        staticColor: c,
      };
    "dynamic" === l
      ? (h.staticColor = 0)
      : "static" === l
        ? (h.mode = 0)
        : "custom" === l && (h.mode = 21);
    const u = { ...h, open: !0 };
    this.light = u;
    const d = Mt.cmdLogoRGB(!1, u);
    try {
      return await this.deviceBase.sendData(d);
    } catch (e) {
      return e;
    }
  }
  async getCustomLighting(e) {
    const t = Mt.cmdSingleRGB(!0, { key: e });
    try {
      const e = await this.deviceBase.sendData(t);
      return Mt.getSingleRGB(e);
    } catch (e) {
      return e;
    }
  }
  async setCustomLighting(e) {
    const t = Mt.cmdSingleRGB(!1, e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Mt.getSingleRGB(e);
    } catch (e) {
      return e;
    }
  }
  async saveCustomLighting() {
    const e = Mt.cmdSingleRGB(!1, { key: 254, r: 254, g: 254, b: 254 });
    console.log("saveCustomLightingsaveCustomLighting");
    try {
      return await this.deviceBase.sendData(e);
    } catch (e) {
      return e;
    }
  }
  async setLightingSaturation(e) {
    const t = Mt.cmdRGBSaturation(!1, e);
    try {
      return await this.deviceBase.sendData(t);
    } catch (e) {
      return e;
    }
  }
}
const { performanceProtocol: Vt, keyProtocol: Et } = r,
  { KeyLayout: Ft, KeyTouchMode: Ht } = s;
class Gt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getGlobalTouchTravel() {
    const e = Vt.cmdDB(!0);
    try {
      const t = await this.deviceBase.sendData(e);
      return Vt.getGlobalTouchTravel(t);
    } catch (e) {
      return e;
    }
  }
  async setDB(e) {
    const { globalTouchTravel: t, pressDead: r, releaseDead: s } = e,
      a = Vt.cmdDB(!1, {
        globalTouchTravel: 1e3 * t,
        pressDead: 1e3 * r,
        releaseDead: 1e3 * s,
      });
    try {
      const e = await this.deviceBase.sendData(a);
      return Vt.getGlobalTouchTravel(e);
    } catch (e) {
      return e;
    }
  }
  async getPerformanceMode(e) {
    const { Layout_Mode: t } = Ft,
      r = Et.cmdLayout(!0, { key: e, layout: t });
    try {
      const e = await this.deviceBase.sendData(r);
      return Et.getLayoutModel(e);
    } catch (e) {
      return e;
    }
  }
  async setPerformanceMode(e, t, r) {
    const { Layout_Mode: s } = Ft,
      a = (Ht[t] << 4) | r,
      i = Et.cmdLayout(!1, { key: e, layout: s, value: a });
    try {
      const e = await this.deviceBase.sendData(i);
      return Et.getLayoutModel(e);
    } catch (e) {
      return e;
    }
  }
  async getDksTravel(e, t = "Layout_DB1") {
    const r = Ft[t],
      s = Et.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s);
      return Vt.getDksTravel(e);
    } catch (e) {
      return e;
    }
  }
  async setDksTravel(e, t, r = "Layout_DB1") {
    const s = Ft[r],
      a = Et.cmdLayout(!1, { key: e, layout: s, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(a);
      return Vt.getDksTravel(e);
    } catch (e) {
      return e;
    }
  }
  async getDbTravel(e, t = "Layout_DB1") {
    const r = Ft[t],
      s = Et.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s);
      return Vt.getDksTravel(e);
    } catch (e) {
      return e;
    }
  }
  async setDbTravel(e, t, r = "Layout_DB1") {
    const s = Ft[r],
      a = Et.cmdLayout(!1, { key: e, layout: s, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(a);
      return Vt.getDksTravel(e);
    } catch (e) {
      return e;
    }
  }
  async getRtTravel(e) {
    const { Layout_RTP: t, Layout_RTR: r } = Ft,
      s = Et.cmdLayout(!0, { key: e, layout: t }),
      a = Et.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s),
        t = await this.deviceBase.sendData(a),
        r = Vt.getRtTravel(e);
      return { pressTravel: r, releaseTravel: Vt.getRtTravel(t) };
    } catch (e) {
      return e;
    }
  }
  async setRtPressTravel(e, t) {
    const { Layout_RTP: r } = Ft,
      s = Et.cmdLayout(!1, { key: e, layout: r, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(s);
      return { pressTravel: Vt.getRtTravel(e) };
    } catch (e) {
      return e;
    }
  }
  async setRtReleaseTravel(e, t) {
    const { Layout_RTR: r } = Ft,
      s = Et.cmdLayout(!1, { key: e, layout: r, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(s);
      return { releaseTravel: Vt.getRtTravel(e) };
    } catch (e) {
      return e;
    }
  }
  async getSingleTravel(e, t = 2) {
    const { Layout_DB0: r } = Ft,
      s = Et.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s);
      return Vt.getSingleTravel(e, t);
    } catch (e) {
      return e;
    }
  }
  async setSingleTravel(e, t, r = 2) {
    const { Layout_DB0: s } = Ft,
      a = Et.cmdLayout(!1, { key: e, layout: s, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(a);
      return Vt.getSingleTravel(e, r);
    } catch (e) {
      return e;
    }
  }
  async getDpDr(e) {
    const { Layout_DP: t, Layout_DR: r } = Ft,
      s = Et.cmdLayout(!0, { key: e, layout: t }),
      a = Et.cmdLayout(!0, { key: e, layout: r });
    try {
      const e = await this.deviceBase.sendData(s),
        t = await this.deviceBase.sendData(a),
        r = Vt.getDpDr(e);
      return { pressDead: r, releaseDead: Vt.getDpDr(t) };
    } catch (e) {
      return e;
    }
  }
  async setDp(e, t) {
    const { Layout_DP: r } = Ft,
      s = Et.cmdLayout(!1, { key: e, layout: r, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(s);
      return Vt.getDpDr(e);
    } catch (e) {
      return e;
    }
  }
  async setDr(e, t) {
    const { Layout_DR: r } = Ft,
      s = Et.cmdLayout(!1, { key: e, layout: r, value: 1e3 * t });
    try {
      const e = await this.deviceBase.sendData(s);
      return Vt.getDpDr(e);
    } catch (e) {
      return e;
    }
  }
  async getAxis(e) {
    const { Layout_AXIS: t } = Ft,
      r = Et.cmdLayout(!0, { key: e, layout: t });
    try {
      const e = await this.deviceBase.sendData(r);
      return Vt.getAxis(e);
    } catch (e) {
      return e;
    }
  }
  async setAxis(e, t) {
    const { Layout_AXIS: r } = Ft,
      s = Et.cmdLayout(!1, { key: e, layout: r, value: t });
    try {
      const e = await this.deviceBase.sendData(s);
      return Vt.getAxis(e);
    } catch (e) {
      return e;
    }
  }
  async getRm6X21Travel03() {
    const e = Vt.rm6X21Pack(3, 1),
      t = await this.deviceBase.sendDataAndWaitMultiple(e, 3),
      r = Uint8Array.from(
        t.flatMap((e) => [...new Uint8Array(e.buffer)]),
      ).slice(4);
    return Vt.getRm6X21data(r);
  }
  async getRm6X21Travel021() {
    const e = Vt.rm6X21Pack(2, 1),
      t = await this.deviceBase.sendDataAndWaitMultiple(e, 3),
      r = Uint8Array.from(
        t.flatMap((e) => [...new Uint8Array(e.buffer)]),
      ).slice(4);
    return Vt.getRm6X21data(r);
  }
  async getRm6X21Travel022() {
    const e = Vt.rm6X21Pack(2, 2),
      t = await this.deviceBase.sendDataAndWaitMultiple(e, 3),
      r = Uint8Array.from(
        t.flatMap((e) => [...new Uint8Array(e.buffer)]),
      ).slice(4);
    return Vt.getRm6X21data(r);
  }
  async getRm6X21Travel061() {
    const e = Vt.rm6X21Pack(6, 1),
      t = await this.deviceBase.sendDataAndWaitMultiple(e, 3),
      r = Uint8Array.from(
        t.flatMap((e) => [...new Uint8Array(e.buffer)]),
      ).slice(4);
    return Vt.getRm6X21data(r);
  }
  async getRm6X21Travel062() {
    const e = Vt.rm6X21Pack(6, 2),
      t = await this.deviceBase.sendDataAndWaitMultiple(e, 3),
      r = Uint8Array.from(
        t.flatMap((e) => [...new Uint8Array(e.buffer)]),
      ).slice(4);
    return Vt.getRm6X21data(r);
  }
  async getRm6X21Travel() {
    try {
      const e = await this.getRm6X21Travel03(),
        t = await this.getRm6X21Travel021(),
        r = await this.getRm6X21Travel022();
      return { status: e, travels: [...t, ...r] };
    } catch (e) {
      return e;
    }
  }
  async getRm6X21Calibration() {
    try {
      const e = await this.getRm6X21Travel021(),
        t = await this.getRm6X21Travel022(),
        r = await this.getRm6X21Travel061(),
        s = await this.getRm6X21Travel062();
      return { travels: [...e, ...t], calibrations: [...r, ...s] };
    } catch (e) {
      return e;
    }
  }
}
const { deviceProtocol: Ot } = a;
class Wt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getDeviceProtocol() {
    const e = Ot.getDeviceProtocol();
    try {
      const t = await this.deviceBase.sendData(e);
      return [Ot.getDeviceProtocolData(t), e, t];
    } catch (e) {
      return e;
    }
  }
  async getDevicesInfo() {
    const e = Ot.getDeviceInfo();
    try {
      const t = await this.deviceBase.sendData(e);
      return [Ot.getDeviceInfoData(t), e, t];
    } catch (e) {
      return e;
    }
  }
}
const { globalSettingProtocol: zt } = a;
class Qt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getBlackoutStatus() {
    return this.deviceBase.sendProtocol(
      () => zt.getBlackoutProtocol(),
      (e) => zt.getBlackoutProtocolResult(e),
    );
  }
  async openBlackout() {
    return this.deviceBase.sendProtocol(() => zt.getOpenBlackoutProtocol());
  }
  async closeBlackout() {
    return this.deviceBase.sendProtocol(() => zt.getCloseBlackoutProtocol());
  }
  async GFSRestore(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSRestore(e),
      (e) => zt.GFSRestoreResult(e),
    );
  }
  async GFSParamSave(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSParamSave(e),
      (e) => zt.GFSParamSaveResult(e),
    );
  }
  async getSystemTypeList({ crwType: e, writeType: t }) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSSystemSettingList(e, t),
      (e) => zt.GFSSystemSettingResultList(e),
    );
  }
  async GFSSystemSetting({ crwType: e, writeType: t }) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSSystemSetting(e, t),
      (e) => zt.GFSSystemSettingResult(e),
    );
  }
  async GFSRateOfReturnList() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSRateOfReturnList(),
      (e) => zt.GFSRateOfReturnListResult(e),
    );
  }
  async GFSRateOfReturn({ crwType: e, writeType: t }) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSRateOfReturn(e, t),
      (e) => zt.GFSRateOfReturnResult(e),
    );
  }
  async getConfigList(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSConfigSwitchList(e),
      (e) => zt.GFSConfigSwitchListResult(e),
    );
  }
  async getRtPrecision() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSRtPrecisionGet(),
      (e) => zt.GFSRtPrecisionGetResult(e),
    );
  }
  async getMacroSpaceInfo() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSMacroSpaceInfoGet(),
      (e) => zt.GFSMacroSpaceInfoGetResult(e),
    );
  }
  async getConfigName(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSConfigNameGet(e),
      (e) => zt.GFSConfigNameGetResult(e),
    );
  }
  async setConfigName(e, t) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSConfigNameSet(e, t),
      (e) => zt.GFSConfigNameSetResult(e),
    );
  }
  async GFSConfigSwitch(e, t) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSConfigSwitch(e, t),
      (e) => zt.GFSConfigSwitchResult(e),
    );
  }
  async GFSCalibration(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSCalibration(e),
      (e) => zt.GFSCalibrationResult(e),
    );
  }
  async getAxisList(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSAxisLibQuery(e),
      (e) => zt.GFSAxisLibQueryAllResult(e),
    );
  }
  async getCurrentAxis(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSAxisLibQuery(e),
      (e) => zt.GFSAxisLibQueryCurrentResult(e),
    );
  }
  async getLightingArea() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSLightingAreaQuery(),
      (e) => zt.GFSLightingAreaQueryResult(e),
    );
  }
  async openWebDriver(e = 1, t = 2, r = 0) {
    return this.deviceBase.sendProtocol(() => zt.GFSOpenWebDriver(e, t, r));
  }
  async setDefaultAxis(e) {
    return this.deviceBase.sendProtocol(() => zt.GFSDefaultAxisSet(e));
  }
  async getDefaultAxis() {
    return this.deviceBase.sendProtocol(() => zt.GFSDefaultAxisGet());
  }
  async getDoubleLighting() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSDoubleLightingQuery(),
      (e) => zt.GFSDoubleLightingResult(e),
    );
  }
  async getSpecialLighting() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSSpecialLightingQuery(),
      (e) => zt.GFSSpecialLightingResult(e),
    );
  }
  async getLightingSleepTime() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSLightingSleepTimeGet(),
      (e) => zt.GFSLightingSleepTimeResult(e),
    );
  }
  async setLightingSleepTime(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSLightingSleepTimeSet(e),
      (e) => zt.GFSLightingSleepTimeResult(e),
    );
  }
  async getDeviceShellColor(e) {
    return this.deviceBase.sendProtocol(
      () => zt.getDeviceShellColor(e),
      (e) => zt.getDeviceShellColorData(e),
    );
  }
  async setDeviceShellColor(e, t) {
    return this.deviceBase.sendProtocol(
      () => zt.setDeviceShellColor(e, t),
      (e) => zt.setDeviceShellColorData(e),
    );
  }
  async setShakeOptimizationSwitch(e) {
    return this.deviceBase.sendProtocol(
      () => zt.GFSShakeOptimizationSwitchSet(e),
      (e) => zt.GFSShakeOptimizationSwitchSetResult(e),
    );
  }
  async getShakeOptimizationSwitch() {
    return this.deviceBase.sendProtocol(
      () => zt.GFSShakeOptimizationSwitchGet(),
      (e) => zt.GFSShakeOptimizationSwitchGetResult(e),
    );
  }
}
const { higherKeyProtocol: It } = a;
class Nt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  getHigherKey = async (e) => {
    const t = It.getHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyUnpackData(e);
    } catch (e) {
      return e;
    }
  };
  async setHigherKeyNONE(e) {
    e.mode = "NONE";
    const t = It.setHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyNoneData(e);
    } catch (e) {
      return e;
    }
  }
  async setHigherKeyDKS(e) {
    e.mode = "DKS";
    const t = It.setHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyDKSData(e);
    } catch (e) {
      return e;
    }
  }
  async setHigherKeyMPT(e) {
    e.mode = "MPT";
    const t = It.setHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyMPTData(e);
    } catch (e) {
      return e;
    }
  }
  async setHigherKeyMT(e) {
    e.mode = "MT";
    const t = It.setHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyMTData(e);
    } catch (e) {
      return e;
    }
  }
  async setHigherKeyTGL(e) {
    e.mode = "TGL";
    const t = It.setHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyTGLData(e);
    } catch (e) {
      return e;
    }
  }
  async setHigherKeyEND(e) {
    e.mode = "END";
    const t = It.setHigherKeyData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyENDData(e);
    } catch (e) {
      return e;
    }
  }
  async setHigherKeySOCD(e) {
    e.mode = "SOCD";
    const t = It.setHigherKeyData(e),
      [r, s] = t;
    try {
      const e = await this.deviceBase.sendData(r),
        t = await this.deviceBase.sendData(s),
        a = It.higherKeySOCDData(e);
      return [a, It.higherKeySOCDData(t), e, t];
    } catch (e) {
      return e;
    }
  }
  async setHigherKeyRS(e) {
    const t = It.setHigherKeyData({ ...e, mode: "RS" });
    try {
      const e = await this.deviceBase.sendData(t);
      return It.higherKeyRSData(e);
    } catch (e) {
      return e;
    }
  }
}
const { keyProtocol: Ut } = a;
class jt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getKeyLayoutStyle(e) {
    const t = Ut.getKeyLayoutStylePack(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Ut.keyLayoutStyleResult(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async getKeyLayout(e) {
    const t = Ut.getKeyLayoutPack(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Ut.keyLayoutResult(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async setKeyLayout(e) {
    const t = Ut.setKeyLayoutPack(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Ut.keyLayoutResult(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async getKeyCode(e) {
    const t = Ut.getKeyCodePack(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Ut.keyCodeResult(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async setKeyCode(e) {
    const t = Ut.setKeyCodePack(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Ut.keyCodeResult(e), t, e];
    } catch (e) {
      return e;
    }
  }
}
const { lightingProtocol: $t } = a;
class Xt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getLightingBase(e, t = "SingleLighting") {
    const r = $t.getLightingBaseProtocol(e);
    try {
      const e = await this.deviceBase.sendData(r);
      return $t.lightingBaseData(e, t);
    } catch (e) {
      return e;
    }
  }
  async setLightingBase(e, t = "SingleLighting") {
    return this.deviceBase.sendProtocol(
      () => $t.setLightingBaseProtocol(e),
      (e) => $t.lightingBaseData(e, t),
    );
  }
  async getLightingPalette(e) {
    return this.deviceBase.sendProtocol(
      () => $t.getLightingBaseProtocol(e),
      (e) => $t.lightingPaletteData(e),
    );
  }
  async setLightingPalette(e) {
    return this.deviceBase.sendProtocol(
      () => $t.setLightingPaletteProtocol(e),
      (e) => $t.lightingPaletteData(e),
    );
  }
  async setLightingColorCorrection(e) {
    return this.deviceBase.sendProtocol(
      () => $t.setLightingColorCorrectionProtocol(e),
      (e) => $t.lightingColorCorrectionData(e),
    );
  }
  async getLightingColorCorrection(e) {
    return this.deviceBase.sendProtocol(
      () => $t.getLightingBaseProtocol(e),
      (e) => $t.lightingColorCorrectionData(e),
    );
  }
  async getLightingCustom() {
    try {
      const e = [[], [], [], [], [], []];
      let t = 0,
        r = 0;
      const s = new Array(9).fill(0);
      for (let a = 0; a < s.length && !(t >= 6); a++) {
        const s = $t.getLightingCustom("Keyboard", a),
          i = await this.deviceBase.sendData(s),
          o = $t.lightingCustomData(i);
        let n = 0;
        for (; n < o.length && t < 6;) {
          const s = 21 - r,
            a = Math.min(s, o.length - n),
            i = o.slice(n, n + a);
          (e[t].push(...i), (r += a), (n += a), 21 === r && (t++, (r = 0)));
        }
      }
      return e;
    } catch (e) {
      return e;
    }
  }
  async saveLightingCustom() {
    try {
      const e = [[], [], [], [], [], []];
      let t = 0,
        r = 0;
      const s = new Array(9).fill(0);
      for (let a = 0; a < s.length && !(t >= 6); a++) {
        const s = $t.getLightingCustom("Keyboard", a),
          i = await this.deviceBase.sendData(s),
          o = $t.lightingCustomData(i);
        let n = 0;
        for (; n < o.length && t < 6;) {
          const s = 21 - r,
            a = Math.min(s, o.length - n),
            i = o.slice(n, n + a);
          (e[t].push(...i), (r += a), (n += a), 21 === r && (t++, (r = 0)));
        }
      }
      return e;
    } catch (e) {
      return e;
    }
  }
  async getDecorate1Custom(e) {
    const { rows: t, cols: r, area: s } = e;
    try {
      const e = Array(t)
        .fill(0)
        .map(() => []);
      let a = 0,
        i = 0;
      const o = Math.ceil((t * r) / 15),
        n = new Array(o).fill(0);
      for (let o = 0; o < n.length && !(a >= t); o++) {
        const n = $t.getLightingCustom(s, o),
          c = await this.deviceBase.sendData(n),
          l = $t.lightingCustomData(c);
        let h = 0;
        for (; h < l.length && a < t;) {
          const t = r - i,
            s = Math.min(t, l.length - h),
            o = l.slice(h, h + s);
          (e[a].push(...o), (i += s), (h += s), i === r && (a++, (i = 0)));
        }
      }
      return e;
    } catch (e) {
      return e;
    }
  }
  async setLightingCustom(e) {
    try {
      const t = new Array(9).fill(0);
      return t.map(async (t, r) => {
        const s = $t.getLightingCustomProtocol(e, r);
        return await this.deviceBase.sendData(s);
      });
    } catch (e) {
      return e;
    }
  }
  async setDecorate1Custom(e) {
    try {
      const { data: t } = e,
        r = t.flat(),
        s = new Array(Math.ceil(r.length / 15)).fill(0);
      return s.map(async (t, r) => {
        const s = $t.getLightingCustomProtocol(e, r);
        return await this.deviceBase.sendData(s);
      });
    } catch (e) {
      return e;
    }
  }
  async setLightingDirectDrive(
    e,
    { rows: t, cols: r } = { rows: 6, cols: 21 },
  ) {
    const { area: s, data: a } = e,
      i = [];
    let o = 0;
    for (let e = 0; e < a.length; e++)
      for (let t = 0; t < a[e].length; t++) i.push(a[e][t]);
    for (let e = 0; e < i.length; e += 15) {
      const t = i.slice(e, e + 15),
        r = $t.setLightingDirectDrive(s, t, o);
      try {
        (await this.deviceBase.sendDataNoResponse(r), o++);
      } catch (r) {
        throw (
          console.error(
            `发送第 ${o} 包（第 ${e}~${e + t.length - 1} 个数据）失败`,
            r,
          ),
          r
        );
      }
    }
    return { rows: t, cols: r };
  }
  async setLightingCaps(e) {
    try {
      const t = $t.setLightingCapsProtocol(e);
      return await this.deviceBase.sendData(t);
    } catch (e) {
      return e;
    }
  }
}
const { macroProtocol: Yt } = a;
class qt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getMacroData(e) {
    const t = Yt.macroData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Yt.macroRecData(e);
    } catch (e) {
      return e;
    }
  }
  async setMacroData(e) {
    const t = Yt.setMacroData(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Yt.macroRecData(e);
    } catch (e) {
      return e;
    }
  }
  async getMacroMode(e) {
    const t = Yt.macroMode(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Yt.macroModeRecData(e);
    } catch (e) {
      return e;
    }
  }
  async setMacroMode(e) {
    const t = Yt.setMacroMode(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return Yt.macroModeRecData(e);
    } catch (e) {
      return e;
    }
  }
}
const { performanceProtocol: Jt } = a;
class Zt {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getPerformance(e) {
    const t = Jt.getPerformance(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Jt.getPerformanceData(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async setPerformance(e) {
    const t = Jt.setPerformance(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Jt.getPerformanceData(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async getADC(e) {
    const t = Jt.getADC(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Jt.getADCData(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async getRoute(e) {
    const t = Jt.getRoute(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Jt.getRouteData(e), t, e];
    } catch (e) {
      return e;
    }
  }
  async getCalibrationStatus(e) {
    const t = Jt.getCalibrate(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return [Jt.getCalibrateData(e), t, e];
    } catch (e) {
      return e;
    }
  }
}
const { systemProtocol: er } = a;
class tr {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async appToBoot() {
    const e = er.getAppToBoot();
    return await this.deviceBase.sendData(e);
  }
  async bootToApp() {
    const e = er.getBootToApp();
    return await this.deviceBase.sendData(e);
  }
  async getValiDate() {
    const e = er.getValiDatePack();
    console.log("getValiDate protocol: ", e);
    const t = await this.deviceBase.sendData(e);
    return (console.log("getValiDate res: ", t), 1 === t[2]);
  }
  async getFlash(e) {
    const t = er.getFlash(e);
    try {
      const e = await this.deviceBase.sendData(t);
      return 4095 !== e[2];
    } catch (e) {
      throw new Error(e);
    }
  }
  delay(e) {
    return new Promise((t) => {
      setTimeout(t, e);
    });
  }
  async upgrade(e, r) {
    try {
      (console.log("upgradebin...", e, r),
        t.setUpgrading(!0),
        await this.appToBoot(),
        await this.delay(6e3),
        console.log("appToBoot end----"),
        t.setUpgradingAfterBoot(!0),
        await this.delay(1e3));
      const s = new Wt(this.deviceBase);
      console.log("device");
      const [{ runModeVersion: a }] = await s.getDevicesInfo();
      if ((console.log("runModeVersion", a), 0 === a))
        throw new Error("Device is not in boot mode");
      const i = 56,
        o = e.length;
      for (let t = 0; t < o; t += i) {
        const s = o - t,
          a = Math.min(i, s),
          n = e.slice(t, t + a);
        if ((await this.getFlash({ address: t, data: n }), r)) {
          const e = Math.min(t + a, o);
          r({ current: e, total: o, percentage: Math.floor((e / o) * 100) });
        }
      }
      const n = await this.getValiDate();
      if ((console.log("check", n), n))
        return (
          t.setUpgradingAfterBoot(!1),
          await this.bootToApp(),
          await this.delay(1500),
          t.setUpgrading(!1),
          !0
        );
      throw new Error("Vali Failed");
    } catch (e) {
      throw (console.log("upgrade error", e), new Error(e));
    } finally {
      t.setUpgrading(!1);
    }
  }
  resetUpgradeStatus() {
    (t.setUpgrading(!1), t.setUpgradingAfterBoot(!1));
  }
}
const { threeModeProtocol: rr } = a;
class sr {
  deviceBase;
  constructor(e) {
    this.deviceBase = e;
  }
  async getBasicInfo() {
    const e = rr.getBasicInfo();
    try {
      const t = await this.deviceBase.sendData(e);
      return rr.parseThreeModeBasicInfoData(t);
    } catch (e) {
      return e;
    }
  }
  async setSleepTime(e, t) {
    const r = { shallowSleepTime: e, deepSleepTime: t };
    return this.deviceBase.sendProtocol(
      () => rr.setSleepTime(r),
      (e) => rr.parseThreeModeSleepTime(e),
    );
  }
  async getSleepTime() {
    return this.deviceBase.sendProtocol(
      () => rr.getSleepTime(),
      (e) => rr.parseThreeModeGetSleepTimeData(e),
    );
  }
  getModeName(e) {
    return rr.getThreeModeName(e);
  }
}
const ar = {
    128: "getCmd",
    163: "getKey",
    171: "defKey",
    "2-5-3": "switchConfig",
    "5-1-*-0": "lightingBase",
    "5-1-*-1": "lightingPalette",
    "5-4-*-*": "lightingCustom",
  },
  { infoProtocol: ir, keyProtocol: or } = r,
  { lightingProtocol: nr, globalSettingProtocol: cr } = a,
  lr = {
    getCmd: (e) => ir.getCmd(e),
    getKey: (e) => or.getDefKey(e),
    defKey: (e) => or.getDefKey(e),
    lightingBase: (e, t = "SingleLighting") => nr.lightingBaseData(e, t),
    lightingPalette: (e) => nr.lightingPaletteData(e),
    lightingCustom: (e) => nr.lightingCustomData(e),
    switchConfig: (e) => cr.GFSConfigSwitchResult(e),
  };
class hr {
  static instance;
  hidService;
  eventHandlers = new Map();
  configs;
  usage;
  uagePage;
  usagePageV2;
  devices = [];
  id = "";
  globalCommandQueue = {};
  globalCommandQueueMultiple = {};
  lamp = "SingleLighting";
  constructor({ configs: r, usage: s, usagePage: a, usagePageV2: i }) {
    ((this.configs = r),
      (this.usage = Array.isArray(s) ? s : [s]),
      (this.uagePage = Array.isArray(a) ? a : [a]),
      (this.usagePageV2 = Array.isArray(i) ? i : [i]),
      (this.hidService = e.getInstance({ configs: r, usage: s, usagePage: a })),
      this.setupEventListeners(),
      t.bindToDeviceBase(this),
      t.startMonitoring());
  }
  static getInstance(e) {
    return (this.instance || (this.instance = new hr(e)), this.instance);
  }
  setupEventListeners() {
    (this.hidService.on("deviceStatus", (e) => {
      this.emit("deviceStatus", e);
    }),
      this.hidService.on(
        "deviceInfo",
        ({ status: e, device: t, deviceList: r }) => {
          (console.log("deviceInfo changed:", e, t, r),
            this.emit("deviceInfo", {
              status: e,
              device: t
                ? {
                    data: t,
                    id: t.id,
                    usage: this.usage[0],
                    usagePage: t.collections?.[0]?.usagePage || -1,
                    vendorId: t.vendorId ?? -1,
                    productId: t.productId ?? -1,
                    productName: t.productName ?? "",
                  }
                : null,
              deviceList: r,
            }));
        },
      ),
      this.hidService.on("inputReport", ({ data: e }) => {
        const t = new Uint8Array(e.buffer),
          [r, s] = t;
        if (2 === r && 10 === s) {
          const [, , e] = t;
          this.lamp = 1 === e ? "DoubleLighting" : "SingleLighting";
        }
        const a = this.getSdkEventKey(t),
          [i, o] = ((e, t, r = "SingleLighting") => {
            let s = ar[e];
            if (!s)
              for (const [t, r] of Object.entries(ar))
                if (t.includes("*")) {
                  const a = t.replace(/\*/g, "\\d+");
                  if (new RegExp(`^${a}$`).test(e)) {
                    s = r;
                    break;
                  }
                } else if (
                  t.startsWith("^") &&
                  t.endsWith("$") &&
                  new RegExp(t).test(e)
                ) {
                  s = r;
                  break;
                }
            const a = lr[s];
            if (a) return "lightingBase" === s ? [s, a(t, r)] : [s, a(t)];
            return [null, new Error("eventName error")];
          })(a, t, this.lamp),
          n = Object.entries(ar).find(([, e]) => e === i)?.[0];
        this.emit(n, o);
      }),
      this.hidService.on("error", (e) => {
        this.emit("error", e);
      }));
  }
  on(e, t) {
    if ("function" != typeof t) throw new Error("Handler must be a function");
    const r = Object.entries(ar).find(([, t]) => t === e)?.[0],
      s = r || e,
      a = this.eventHandlers.get(s) || [];
    (a.push(t), this.eventHandlers.set(s, a));
  }
  getSdkEventKey(e) {
    const t = e[0].toString();
    let r = 3;
    if ("5" === t) r = 4;
    else if ("6" === t) {
      return `${e.slice(0, 2).join("-")}-${e[4]}`;
    }
    return e.slice(0, r).join("-");
  }
  emit(e, t) {
    (this.eventHandlers.get(e) || []).forEach((e) => e(t));
  }
  off(e, t) {
    const r = Object.entries(ar).find(([, t]) => t === e)?.[0],
      s = r || e;
    if (this.eventHandlers.has(s))
      if (t) {
        const e = this.eventHandlers.get(s),
          r = e.indexOf(t);
        (-1 !== r && e.splice(r, 1),
          0 === e.length && this.eventHandlers.delete(s));
      } else this.eventHandlers.delete(s);
  }
  async getDevices() {
    return ((this.devices = await this.hidService.devices()), this.devices);
  }
  async getHidDevices() {
    return this.hidService.getDevices();
  }
  async hidRequestDevice() {
    return this.hidService.requestDevice();
  }
  async closeDevice() {
    return this.hidService.closeDevice();
  }
  async init(e) {
    return (
      (this.id = e),
      (this.commandQueueWrapper.isFlushing = !1),
      (this.commandQueueWrapper.commandQueue = []),
      (this.commandQueueWrapperMultiple.isFlushing = !1),
      (this.commandQueueWrapperMultiple.commandQueue = []),
      this.hidService.initAndConnectDevice(e)
    );
  }
  async reconnection(e, t) {
    const r = await this.hidService.reconnection(e, t);
    return (
      (this.commandQueueWrapper.isFlushing = !1),
      (this.commandQueueWrapper.commandQueue = []),
      (this.commandQueueWrapperMultiple.isFlushing = !1),
      (this.commandQueueWrapperMultiple.commandQueue = []),
      r
    );
  }
  async sendData(e, t) {
    return new Promise((r, s) => {
      this.commandQueueWrapper.isFlushing ||
      this.commandQueueWrapperMultiple.isFlushing
        ? this.commandQueueWrapper.commandQueue.push({
            res: r,
            rej: s,
            args: e,
            timeout: t,
            sendTime: Date.now(),
          })
        : (this.commandQueueWrapper.commandQueue.push({
            res: r,
            rej: s,
            args: e,
            timeout: t,
            sendTime: Date.now(),
          }),
          this.flushQueue());
    });
  }
  get commandQueueWrapper() {
    return (
      this.globalCommandQueue[this.id] ||
        (this.globalCommandQueue[this.id] = {
          isFlushing: !1,
          commandQueue: [],
        }),
      this.globalCommandQueue[this.id]
    );
  }
  async flushQueue() {
    if (!0 !== this.commandQueueWrapper.isFlushing) {
      this.commandQueueWrapper.isFlushing = !0;
      try {
        for (
          ;
          0 !== this.commandQueueWrapper.commandQueue.length &&
          !0 === this.commandQueueWrapper.isFlushing;
        ) {
          const {
            res: e,
            rej: t,
            args: r,
            timeout: s,
            sendTime: a,
          } = this.commandQueueWrapper.commandQueue[0];
          try {
            if ("function" == typeof r) (await r(), e());
            else {
              const t = await this.hidService.sendReportAndWaitResponse(
                r,
                s,
                a,
              );
              e(
                this.usagePageV2.includes(this.hidService.deviceUsagePage)
                  ? new Uint8Array(t.buffer)
                  : new Uint8Array(t.buffer).slice(4),
              );
            }
            this.commandQueueWrapper.commandQueue.shift();
          } catch (e) {
            if ("Read timeout" === e.message) {
              (this.commandQueueWrapper.commandQueue.shift(), t(e));
              continue;
            }
            throw e;
          }
        }
      } finally {
        ((this.commandQueueWrapper.isFlushing = !1),
          0 === this.commandQueueWrapperMultiple.commandQueue.length ||
            this.commandQueueWrapperMultiple.isFlushing ||
            this.flushQueueMultiple());
      }
    }
  }
  async sendMultipleData(e, t) {
    return this.hidService.sendMultipleReportsAndWaitResponse(e, t);
  }
  async sendDataAndWaitMultiple(e, t, r) {
    return new Promise((s, a) => {
      this.commandQueueWrapperMultiple.isFlushing ||
      this.commandQueueWrapper.isFlushing
        ? this.commandQueueWrapperMultiple.commandQueue.push({
            res: s,
            rej: a,
            args: e,
            timeout: r,
            expectedResponses: t,
            sendTime: Date.now(),
          })
        : (this.commandQueueWrapperMultiple.commandQueue.push({
            res: s,
            rej: a,
            args: e,
            timeout: r,
            expectedResponses: t,
            sendTime: Date.now(),
          }),
          this.flushQueueMultiple());
    });
  }
  async flushQueueMultiple() {
    if (!0 !== this.commandQueueWrapperMultiple.isFlushing) {
      this.commandQueueWrapperMultiple.isFlushing = !0;
      try {
        for (
          ;
          0 !== this.commandQueueWrapperMultiple.commandQueue.length &&
          !0 === this.commandQueueWrapperMultiple.isFlushing;
        ) {
          const {
            res: e,
            rej: t,
            args: r,
            timeout: s,
            expectedResponses: a,
            sendTime: i,
          } = this.commandQueueWrapperMultiple.commandQueue[0];
          try {
            if ("function" == typeof r) (await r(), e());
            else {
              e(
                await this.hidService.sendReportAndWaitMultipleResponses(
                  r,
                  a,
                  s,
                  i,
                ),
              );
            }
            this.commandQueueWrapperMultiple.commandQueue.shift();
          } catch (e) {
            if ("Read timeout" === e.message) {
              (this.commandQueueWrapperMultiple.commandQueue.shift(), t(e));
              continue;
            }
            throw e;
          }
        }
      } finally {
        ((this.commandQueueWrapperMultiple.isFlushing = !1),
          0 === this.commandQueueWrapper.commandQueue.length ||
            this.commandQueueWrapper.isFlushing ||
            this.flushQueue());
      }
    }
  }
  get commandQueueWrapperMultiple() {
    return (
      this.globalCommandQueueMultiple[this.id] ||
        (this.globalCommandQueueMultiple[this.id] = {
          isFlushing: !1,
          commandQueue: [],
        }),
      this.globalCommandQueueMultiple[this.id]
    );
  }
  destroy() {
    t.stopMonitoring();
  }
  async sendProtocol(e, t = (e) => e, r = 1e3) {
    const s = e();
    return t(await this.sendData(s, r));
  }
  async sendDataNoResponse(e) {
    await this.hidService.sendDataNoResponse(e);
  }
}
class ur {
  deviceBase;
  higherKeyController;
  infoController;
  keyController;
  lightingController;
  performanceController;
  exportController;
  deviceControllerV2;
  globalSettingControllerV2;
  higherKeyControllerV2;
  keyControllerV2;
  lightingControllerV2;
  macroControllerV2;
  performanceControllerV2;
  systemControllerV2;
  threeModeControllerV2;
  constructor(e) {
    ((this.deviceBase = hr.getInstance(e)),
      (this.higherKeyController = new Tt(this.deviceBase)),
      (this.infoController = new vt(this.deviceBase)),
      (this.keyController = new At(this.deviceBase)),
      (this.lightingController = new Kt(this.deviceBase)),
      (this.performanceController = new Gt(this.deviceBase)),
      (this.exportController = new yt(this)),
      (this.deviceControllerV2 = new Wt(this.deviceBase)),
      (this.globalSettingControllerV2 = new Qt(this.deviceBase)),
      (this.higherKeyControllerV2 = new Nt(this.deviceBase)),
      (this.keyControllerV2 = new jt(this.deviceBase)),
      (this.lightingControllerV2 = new Xt(this.deviceBase)),
      (this.macroControllerV2 = new qt(this.deviceBase)),
      (this.performanceControllerV2 = new Zt(this.deviceBase)),
      (this.systemControllerV2 = new tr(this.deviceBase)),
      (this.threeModeControllerV2 = new sr(this.deviceBase)));
  }
  getDevices = async () => this.deviceBase.getDevices();
  init = (e) => this.deviceBase.init(e);
  on = (e, t) => this.deviceBase.on(e, t);
  off = (e) => this.deviceBase.off(e);
  closeDevice = () => this.deviceBase.closeDevice();
  reconnection = (e, t) => this.deviceBase.reconnection(e, t);
  getBaseInfo = () => this.infoController.getBaseInfo();
  getApi = (e) => this.infoController.getApi(e);
  setRateOfReturn = (e) => this.infoController.setRateOfReturn(e);
  calibrationStart = () => this.infoController.calibrationStart();
  calibrationEnd = () => this.infoController.calibrationEnd();
  switchConfig = (e) => this.infoController.switchConfig(e);
  switchSystemMode = (e) => this.infoController.switchSystemMode(e);
  getLighting = () => this.lightingController.getLighting();
  setLighting = (e) => this.lightingController.setLighting(e);
  getLogoLighting = () => this.lightingController.getLogoLighting();
  setLogoLighting = (e) => this.lightingController.setLogoLighting(e);
  getCustomLighting = (e) => this.lightingController.getCustomLighting(e);
  setCustomLighting = (e) => this.lightingController.setCustomLighting(e);
  saveCustomLighting = () => this.lightingController.saveCustomLighting();
  getSaturation = () => this.infoController.getSaturation();
  setLightingSaturation = (e) =>
    this.lightingController.setLightingSaturation(e);
  closedLighting = () => this.lightingController.closedLighting();
  defKey = () => this.keyController.defKey();
  getLayoutKeyInfo = (e) => this.keyController.getLayoutKeyInfo(e);
  setKey = (e) => this.keyController.updateKey(e);
  getGlobalTouchTravel = () =>
    this.performanceController.getGlobalTouchTravel();
  setDB = (e) => this.performanceController.setDB(e);
  getPerformanceMode = (e) => this.performanceController.getPerformanceMode(e);
  setPerformanceMode = (e, t, r) =>
    this.performanceController.setPerformanceMode(e, t, r);
  getDksTravel = (e, t = "Layout_DB1") =>
    this.performanceController.getDksTravel(e, t);
  setDksTravel = (e, t, r = "Layout_DB1") =>
    this.performanceController.setDksTravel(e, t, r);
  getDbTravel = (e, t = "Layout_DB1") =>
    this.performanceController.getDbTravel(e, t);
  setDbTravel = (e, t, r = "Layout_DB1") =>
    this.performanceController.setDbTravel(e, t, r);
  getRtTravel = (e) => this.performanceController.getRtTravel(e);
  setRtPressTravel = (e, t) =>
    this.performanceController.setRtPressTravel(e, t);
  setRtReleaseTravel = (e, t) =>
    this.performanceController.setRtReleaseTravel(e, t);
  getSingleTravel = (e, t = 2) =>
    this.performanceController.getSingleTravel(e, t);
  setSingleTravel = (e, t, r = 2) =>
    this.performanceController.setSingleTravel(e, t, r);
  getDpDr = (e) => this.performanceController.getDpDr(e);
  setDp = (e, t) => this.performanceController.setDp(e, t);
  setDr = (e, t) => this.performanceController.setDr(e, t);
  getAxisList = () =>
    this.infoController.getApi({ type: "ORDER_TYPE_AXOSOME" });
  getAxis = (e) => this.performanceController.getAxis(e);
  setAxis = (e, t) => this.performanceController.setAxis(e, t);
  getRm6X21Travel = () => this.performanceController.getRm6X21Travel();
  getRm6X21Calibration = () =>
    this.performanceController.getRm6X21Calibration();
  setDks = (e) => this.higherKeyController.setDKS(e);
  getDks = (e, t = "Layout_DKS1") => this.higherKeyController.getDks(e, t);
  getDksAll = (e) => this.higherKeyController.getDksAll(e);
  getTrps = (e, t) => this.higherKeyController.getTrps(e, t);
  getTrpsAll = (e) => this.higherKeyController.getTrpsAll(e);
  getMtorTgl = (e) => this.higherKeyController.getMtorTgl(e);
  setMT = (e) => this.higherKeyController.setMT(e);
  getMT = (e) => this.higherKeyController.getMT(e);
  setTGL = (e) => this.higherKeyController.setTGL(e);
  getTGL = (e) => this.higherKeyController.getTGL(e);
  setEND = (e, t = "1.0.5") => this.higherKeyController.setEND(e, t);
  getEND = (e) => this.higherKeyController.getEND(e);
  getSocd = (e, t = "1.0.5") => this.higherKeyController.getSocd(e, t);
  setSocd = (e, t = "1.0.5") => this.higherKeyController.setSocd(e, t);
  getMpt = (e) => this.higherKeyController.getMPT(e);
  setMpt = (e) => this.higherKeyController.setMPT(e);
  getRS = (e) => this.higherKeyController.getRS(e);
  setRS = (e) => this.higherKeyController.setRS(e);
  setMacro = (e, t, r) => this.higherKeyController.setMacro(e, t, r);
  getMacro = (e) => this.higherKeyController.getMacro(e);
  deleteKey = (e, t) => this.higherKeyController.deleteKey(e, t);
  setTopDeadSwitch = (e) => this.infoController.setTopDeadSwitch(e);
  updateBin = async (
    e,
    t,
    r = { toBootDelay: 4e3, writeDelay: 30, toAppDelay: 4e3 },
  ) => {
    try {
      if (e instanceof ArrayBuffer) {
        console.log("updatingBin---------------------\x3e");
        const s = new _t(this.deviceBase),
          a = new Uint8Array(e);
        return (console.log("binU8Data"), await s.updateDrive(a, t, r));
      }
      throw new Error("Provided file is not an ArrayBuffer");
    } catch (e) {
      throw new Error(e.message);
    }
  };
  exportConfig = (e, t = "keyboard_config.json") => {
    this.exportController.exportEncryptedJSON(e, t);
  };
  importConfig = async (e) =>
    await this.exportController.importEncryptedJSON(e);
  toBoot = async () => {
    try {
      const e = new _t(this.deviceBase);
      await e.toBoot();
    } catch (e) {
      throw new Error(e.message);
    }
  };
  factoryDataReset = () => this.infoController.factoryDataReset();
  getProtocolVersionV2 = async () =>
    this.deviceControllerV2.getDeviceProtocol();
  getDevicesInfoV2 = async () => this.deviceControllerV2.getDevicesInfo();
  getLightingBaseV2 = async (e, t = "SingleLighting") => {
    const r = dt.validateType(e, Ze);
    return r.valid ? this.lightingControllerV2.getLightingBase(e, t) : r.errors;
  };
  setLightingBaseV2 = async (e, t = "SingleLighting") =>
    this.lightingControllerV2.setLightingBase(e, t);
  getLightingPaletteV2 = async (e) =>
    this.lightingControllerV2.getLightingPalette(e);
  setLightingPaletteV2 = async (e) =>
    this.lightingControllerV2.setLightingPalette(e);
  getLightingColorCorrectionV2 = async (e) =>
    this.lightingControllerV2.getLightingColorCorrection(e);
  setLightingColorCorrectionV2 = async (e) =>
    this.lightingControllerV2.setLightingColorCorrection(e);
  getLightingCustomV2 = async () =>
    this.lightingControllerV2.getLightingCustom();
  setLightingCustomV2 = async (e) =>
    this.lightingControllerV2.setLightingCustom(e);
  getDecorate1CustomV2 = async (e) =>
    this.lightingControllerV2.getDecorate1Custom(e);
  setDecorate1CustomV2 = async (e) =>
    this.lightingControllerV2.setDecorate1Custom(e);
  setLightingCapsV2 = async (e) => this.lightingControllerV2.setLightingCaps(e);
  GFSRestoreV2 = async (e) => this.globalSettingControllerV2.GFSRestore(e);
  GFSParamSaveV2 = async (e) => this.globalSettingControllerV2.GFSParamSave(e);
  getSystemTypeListV2 = async () =>
    this.globalSettingControllerV2.getSystemTypeList({ crwType: "ReadList" });
  getSystemTypeV2 = async () =>
    this.globalSettingControllerV2.GFSSystemSetting({ crwType: "Read" });
  setSystemTypeV2 = async (e) =>
    this.globalSettingControllerV2.GFSSystemSetting({
      crwType: "Write",
      writeType: e,
    });
  getRateOfReturnListV2 = async () =>
    this.globalSettingControllerV2.GFSRateOfReturn({ crwType: "ReadList" });
  getRateOfReturnV2 = async () =>
    this.globalSettingControllerV2.GFSRateOfReturn({ crwType: "Read" });
  setRateOfReturnV2 = async (e) =>
    this.globalSettingControllerV2.GFSRateOfReturn({
      crwType: "Write",
      writeType: e,
    });
  getDoubleLightingV2 = async () =>
    this.globalSettingControllerV2.getDoubleLighting();
  getConfigListV2 = async () =>
    this.globalSettingControllerV2.getConfigList("ReadList");
  getConfigV2 = async () =>
    this.globalSettingControllerV2.GFSConfigSwitch("Read");
  setConfigV2 = async (e) =>
    this.globalSettingControllerV2.GFSConfigSwitch("Write", e);
  calibrationStartV2 = async () =>
    this.globalSettingControllerV2.GFSCalibration("Open");
  calibrationEndV2 = async () =>
    this.globalSettingControllerV2.GFSCalibration("Close");
  getAxisListV2 = async () => this.globalSettingControllerV2.getAxisList("All");
  getLightingAreaV2 = async () =>
    this.globalSettingControllerV2.getLightingArea();
  getKeyLayoutStyleV2 = async (e) => this.keyControllerV2.getKeyLayoutStyle(e);
  getKeyLayoutV2 = async (e) => this.keyControllerV2.getKeyLayout(e);
  setKeyLayoutV2 = async (e) => this.keyControllerV2.setKeyLayout(e);
  getKeyCodeV2 = async (e) => this.keyControllerV2.getKeyCode(e);
  setKeyCodeV2 = async (e) => this.keyControllerV2.setKeyCode(e);
  getPerformanceV2 = async (e) =>
    this.performanceControllerV2.getPerformance(e);
  setPerformanceV2 = async (e) =>
    this.performanceControllerV2.setPerformance(e);
  getADCSampleV2 = async (e) => this.performanceControllerV2.getADC(e);
  getRouteV2 = async (e) => this.performanceControllerV2.getRoute(e);
  getCalibrationStatusV2 = async (e) =>
    this.performanceControllerV2.getCalibrationStatus(e);
  getHigherKeyV2 = async (e) => this.higherKeyControllerV2.getHigherKey(e);
  setHigherKeyNONEV2 = async (e) =>
    this.higherKeyControllerV2.setHigherKeyNONE(e);
  setHigherKeyDKSV2 = async (e) =>
    this.higherKeyControllerV2.setHigherKeyDKS(e);
  setHigherKeyMPTV2 = async (e) =>
    this.higherKeyControllerV2.setHigherKeyMPT(e);
  setHigherKeyMTV2 = async (e) => this.higherKeyControllerV2.setHigherKeyMT(e);
  setHigherKeyTGLV2 = async (e) =>
    this.higherKeyControllerV2.setHigherKeyTGL(e);
  setHigherKeyENDV2 = async (e) =>
    this.higherKeyControllerV2.setHigherKeyEND(e);
  setHigherKeySOCDV2 = async (e) =>
    this.higherKeyControllerV2.setHigherKeySOCD(e);
  setHigherKeyRSV2 = async (e) => this.higherKeyControllerV2.setHigherKeyRS(e);
  getMacroDataV2 = async (e) => this.macroControllerV2.getMacroData(e);
  setMacroDataV2 = async (e) => this.macroControllerV2.setMacroData(e);
  getMacroModeV2 = async (e) => this.macroControllerV2.getMacroMode(e);
  setMacroModeV2 = async (e) => this.macroControllerV2.setMacroMode(e);
  upgradeV2 = async (e, t) => this.systemControllerV2.upgrade(e, t);
  appToBootV2 = async () => this.systemControllerV2.appToBoot();
  bootToAppV2 = async () => this.systemControllerV2.bootToApp();
  getLightingSleepTimeV2 = async () =>
    this.globalSettingControllerV2.getLightingSleepTime();
  setLightingSleepTimeV2 = async (e) =>
    this.globalSettingControllerV2.setLightingSleepTime(e);
  getThreeModeBasicInfoV2 = async () =>
    this.threeModeControllerV2.getBasicInfo();
  setThreeModeSleepTimeV2 = async (e, t) =>
    this.threeModeControllerV2.setSleepTime(e, t);
  getThreeModeSleepTimeV2 = async () =>
    this.threeModeControllerV2.getSleepTime();
  getThreeModeNameV2 = (e) => this.threeModeControllerV2.getModeName(e);
  setShakeOptimizationSwitch = async (e) =>
    this.globalSettingControllerV2.setShakeOptimizationSwitch(e);
  getShakeOptimizationSwitch = async () =>
    this.globalSettingControllerV2.getShakeOptimizationSwitch();
}
export { ur as XDKeyboard, ur as default };

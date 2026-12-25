/*!
 * sin, cos and atan2 (src/trig.ts) are ported from FreeBSD msun / fdlibm:
 * Copyright (C) 1993, 2004 by Sun Microsystems, Inc. All rights reserved.
 * Permission to use, copy, modify, and distribute this software is freely granted,
 * provided that this notice is preserved.
 */
import { counterTri as ge, worldFileToCrs as Ar, Transform as ns, validateWorldFile as ro, normalizeEdges as ss, rotateVerticesTriangle as De, transformArr as rs } from "@maplat/transform";
function Ne(n, t, e = {}) {
  const s = { type: "Feature" };
  return (e.id === 0 || e.id) && (s.id = e.id), e.bbox && (s.bbox = e.bbox), s.properties = t || {}, s.geometry = n, s;
}
function le(n, t, e = {}) {
  if (!n)
    throw new Error("coordinates is required");
  if (!Array.isArray(n))
    throw new Error("coordinates must be an Array");
  if (n.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!is(n[0]) || !is(n[1]))
    throw new Error("coordinates must contain numbers");
  return Ne({
    type: "Point",
    coordinates: n
  }, t, e);
}
function be(n, t, e = {}) {
  for (const r of n) {
    if (r.length < 4)
      throw new Error(
        "Each LinearRing of a Polygon must have 4 or more Positions."
      );
    if (r[r.length - 1].length !== r[0].length)
      throw new Error("First and last Position are not equivalent.");
    for (let o = 0; o < r[r.length - 1].length; o++)
      if (r[r.length - 1][o] !== r[0][o])
        throw new Error("First and last Position are not equivalent.");
  }
  return Ne({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function os(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return Ne({
    type: "LineString",
    coordinates: n
  }, t, e);
}
function bt(n, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = n, e;
}
function is(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function oo(n) {
  if (!n)
    throw new Error("coord is required");
  if (!Array.isArray(n)) {
    if (n.type === "Feature" && n.geometry !== null && n.geometry.type === "Point")
      return [...n.geometry.coordinates];
    if (n.type === "Point")
      return [...n.coordinates];
  }
  if (Array.isArray(n) && n.length >= 2 && !Array.isArray(n[0]) && !Array.isArray(n[1]))
    return [...n];
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function io(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function qn(n, t, e) {
  if (n !== null)
    for (var s, r, o, i, a, f, c, l = 0, u = 0, h, d = n.type, g = d === "FeatureCollection", p = d === "Feature", x = g ? n.features.length : 1, S = 0; S < x; S++) {
      c = g ? (
        // @ts-expect-error: Known type conflict
        n.features[S].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, h = c ? c.type === "GeometryCollection" : !1, a = h ? c.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var k = 0, m = 0;
        if (i = h ? c.geometries[b] : c, i !== null) {
          f = i.coordinates;
          var w = i.type;
          switch (l = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  f,
                  u,
                  S,
                  k,
                  m
                ) === !1
              )
                return !1;
              u++, k++;
              break;
            case "LineString":
            case "MultiPoint":
              for (s = 0; s < f.length; s++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    f[s],
                    u,
                    S,
                    k,
                    m
                  ) === !1
                )
                  return !1;
                u++, w === "MultiPoint" && k++;
              }
              w === "LineString" && k++;
              break;
            case "Polygon":
            case "MultiLineString":
              for (s = 0; s < f.length; s++) {
                for (r = 0; r < f[s].length - l; r++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      f[s][r],
                      u,
                      S,
                      k,
                      m
                    ) === !1
                  )
                    return !1;
                  u++;
                }
                w === "MultiLineString" && k++, w === "Polygon" && m++;
              }
              w === "Polygon" && k++;
              break;
            case "MultiPolygon":
              for (s = 0; s < f.length; s++) {
                for (m = 0, r = 0; r < f[s].length; r++) {
                  for (o = 0; o < f[s][r].length - l; o++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        f[s][r][o],
                        u,
                        S,
                        k,
                        m
                      ) === !1
                    )
                      return !1;
                    u++;
                  }
                  m++;
                }
                k++;
              }
              break;
            case "GeometryCollection":
              for (s = 0; s < i.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  qn(i.geometries[s], t, e) === !1
                )
                  return !1;
              break;
            default:
              throw new Error("Unknown Geometry Type");
          }
        }
      }
    }
}
const At = 11102230246251565e-32, tt = 134217729, Ir = (3 + 8 * At) * At;
function yt(n, t, e, s, r) {
  let o, i, a, f, c = t[0], l = s[0], u = 0, h = 0;
  l > c == l > -c ? (o = c, c = t[++u]) : (o = l, l = s[++h]);
  let d = 0;
  if (u < n && h < e)
    for (l > c == l > -c ? (i = c + o, a = o - (i - c), c = t[++u]) : (i = l + o, a = o - (i - l), l = s[++h]), o = i, a !== 0 && (r[d++] = a); u < n && h < e; )
      l > c == l > -c ? (i = o + c, f = i - o, a = o - (i - f) + (c - f), c = t[++u]) : (i = o + l, f = i - o, a = o - (i - f) + (l - f), l = s[++h]), o = i, a !== 0 && (r[d++] = a);
  for (; u < n; )
    i = o + c, f = i - o, a = o - (i - f) + (c - f), c = t[++u], o = i, a !== 0 && (r[d++] = a);
  for (; h < e; )
    i = o + l, f = i - o, a = o - (i - f) + (l - f), l = s[++h], o = i, a !== 0 && (r[d++] = a);
  return (o !== 0 || d === 0) && (r[d++] = o), d;
}
function Pt(n, t, e, s, r, o, i, a) {
  return yt(yt(n, t, e, s, i), i, r, o, a);
}
function W(n, t, e, s) {
  let r, o, i, a, f, c, l, u, h, d, g;
  l = tt * e, d = l - (l - e), g = e - d;
  let p = t[0];
  r = p * e, l = tt * p, u = l - (l - p), h = p - u, i = h * g - (r - u * d - h * d - u * g);
  let x = 0;
  i !== 0 && (s[x++] = i);
  for (let S = 1; S < n; S++)
    p = t[S], a = p * e, l = tt * p, u = l - (l - p), h = p - u, f = h * g - (a - u * d - h * d - u * g), o = r + f, c = o - r, i = r - (o - c) + (f - c), i !== 0 && (s[x++] = i), r = a + o, i = o - (r - a), i !== 0 && (s[x++] = i);
  return (r !== 0 || x === 0) && (s[x++] = r), x;
}
function Tr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function lt(n) {
  return new Float64Array(n);
}
const ao = (3 + 16 * At) * At, co = (2 + 12 * At) * At, fo = (9 + 64 * At) * At * At, he = lt(4), as = lt(8), cs = lt(12), fs = lt(16), It = lt(4);
function lo(n, t, e, s, r, o, i) {
  let a, f, c, l, u, h, d, g, p, x, S, b, k, m, w, v, E, M;
  const y = n - r, T = e - r, O = t - o, R = s - o;
  m = y * R, h = tt * y, d = h - (h - y), g = y - d, h = tt * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = O * T, h = tt * O, d = h - (h - O), g = O - d, h = tt * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, he[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, he[1] = k - (S + u) + (u - v), M = b + S, u = M - b, he[2] = b - (M - u) + (S - u), he[3] = M;
  let B = Tr(4, he), I = co * i;
  if (B >= I || -B >= I || (u = n - y, a = n - (y + u) + (u - r), u = e - T, c = e - (T + u) + (u - r), u = t - O, f = t - (O + u) + (u - o), u = s - R, l = s - (R + u) + (u - o), a === 0 && f === 0 && c === 0 && l === 0) || (I = fo * i + Ir * Math.abs(B), B += y * l + R * a - (O * c + T * f), B >= I || -B >= I)) return B;
  m = a * R, h = tt * a, d = h - (h - a), g = a - d, h = tt * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = f * T, h = tt * f, d = h - (h - f), g = f - d, h = tt * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, It[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, It[1] = k - (S + u) + (u - v), M = b + S, u = M - b, It[2] = b - (M - u) + (S - u), It[3] = M;
  const _ = yt(4, he, 4, It, as);
  m = y * l, h = tt * y, d = h - (h - y), g = y - d, h = tt * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = O * c, h = tt * O, d = h - (h - O), g = O - d, h = tt * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, It[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, It[1] = k - (S + u) + (u - v), M = b + S, u = M - b, It[2] = b - (M - u) + (S - u), It[3] = M;
  const A = yt(_, as, 4, It, cs);
  m = a * l, h = tt * a, d = h - (h - a), g = a - d, h = tt * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = f * c, h = tt * f, d = h - (h - f), g = f - d, h = tt * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, It[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, It[1] = k - (S + u) + (u - v), M = b + S, u = M - b, It[2] = b - (M - u) + (S - u), It[3] = M;
  const N = yt(A, cs, 4, It, fs);
  return fs[N - 1];
}
function ct(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), f = i - a, c = Math.abs(i + a);
  return Math.abs(f) >= ao * c ? f : -lo(n, t, e, s, r, o, c);
}
const uo = (10 + 96 * At) * At, ho = (4 + 48 * At) * At, go = (44 + 576 * At) * At * At, Qt = lt(4), Jt = lt(4), Zt = lt(4), Ut = lt(4), Xt = lt(4), qt = lt(4), Tt = lt(4), Ft = lt(4), vn = lt(8), bn = lt(8), yn = lt(8), xn = lt(8), kn = lt(8), Mn = lt(8), Le = lt(8), $e = lt(8), Ve = lt(8), oe = lt(4), ie = lt(4), ae = lt(4), nt = lt(8), ot = lt(16), dt = lt(16), gt = lt(16), ut = lt(32), te = lt(32), wt = lt(48), Rt = lt(64);
let ve = lt(1152), Sn = lt(1152);
function vt(n, t, e) {
  n = yt(n, ve, t, e, Sn);
  const s = ve;
  return ve = Sn, Sn = s, n;
}
function po(n, t, e, s, r, o, i, a, f) {
  let c, l, u, h, d, g, p, x, S, b, k, m, w, v, E, M, y, T, O, R, B, I, _, A, N, C, V, F, D, L, $, q, U, Y, X;
  const G = n - i, K = e - i, Q = r - i, Z = t - a, H = s - a, J = o - a;
  $ = K * J, _ = tt * K, A = _ - (_ - K), N = K - A, _ = tt * J, C = _ - (_ - J), V = J - C, q = N * V - ($ - A * C - N * C - A * V), U = Q * H, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * H, C = _ - (_ - H), V = H - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, Qt[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, Qt[1] = L - (F + I) + (I - U), X = D + F, I = X - D, Qt[2] = D - (X - I) + (F - I), Qt[3] = X, $ = Q * Z, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, q = N * V - ($ - A * C - N * C - A * V), U = G * J, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * J, C = _ - (_ - J), V = J - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, Jt[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, Jt[1] = L - (F + I) + (I - U), X = D + F, I = X - D, Jt[2] = D - (X - I) + (F - I), Jt[3] = X, $ = G * H, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * H, C = _ - (_ - H), V = H - C, q = N * V - ($ - A * C - N * C - A * V), U = K * Z, _ = tt * K, A = _ - (_ - K), N = K - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, Zt[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, Zt[1] = L - (F + I) + (I - U), X = D + F, I = X - D, Zt[2] = D - (X - I) + (F - I), Zt[3] = X, c = yt(
    yt(
      yt(
        W(W(4, Qt, G, nt), nt, G, ot),
        ot,
        W(W(4, Qt, Z, nt), nt, Z, dt),
        dt,
        ut
      ),
      ut,
      yt(
        W(W(4, Jt, K, nt), nt, K, ot),
        ot,
        W(W(4, Jt, H, nt), nt, H, dt),
        dt,
        te
      ),
      te,
      Rt
    ),
    Rt,
    yt(
      W(W(4, Zt, Q, nt), nt, Q, ot),
      ot,
      W(W(4, Zt, J, nt), nt, J, dt),
      dt,
      ut
    ),
    ut,
    ve
  );
  let it = Tr(c, ve), P = ho * f;
  if (it >= P || -it >= P || (I = n - G, l = n - (G + I) + (I - i), I = t - Z, d = t - (Z + I) + (I - a), I = e - K, u = e - (K + I) + (I - i), I = s - H, g = s - (H + I) + (I - a), I = r - Q, h = r - (Q + I) + (I - i), I = o - J, p = o - (J + I) + (I - a), l === 0 && u === 0 && h === 0 && d === 0 && g === 0 && p === 0) || (P = go * f + Ir * Math.abs(it), it += (G * G + Z * Z) * (K * p + J * u - (H * h + Q * g)) + 2 * (G * l + Z * d) * (K * J - H * Q) + ((K * K + H * H) * (Q * d + Z * h - (J * l + G * p)) + 2 * (K * u + H * g) * (Q * Z - J * G)) + ((Q * Q + J * J) * (G * g + H * l - (Z * u + K * d)) + 2 * (Q * h + J * p) * (G * H - Z * K)), it >= P || -it >= P))
    return it;
  if ((u !== 0 || g !== 0 || h !== 0 || p !== 0) && ($ = G * G, _ = tt * G, A = _ - (_ - G), N = G - A, q = N * N - ($ - A * A - (A + A) * N), U = Z * Z, _ = tt * Z, A = _ - (_ - Z), N = Z - A, Y = N * N - (U - A * A - (A + A) * N), F = q + Y, I = F - q, Ut[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Ut[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Ut[2] = D - (X - I) + (F - I), Ut[3] = X), (h !== 0 || p !== 0 || l !== 0 || d !== 0) && ($ = K * K, _ = tt * K, A = _ - (_ - K), N = K - A, q = N * N - ($ - A * A - (A + A) * N), U = H * H, _ = tt * H, A = _ - (_ - H), N = H - A, Y = N * N - (U - A * A - (A + A) * N), F = q + Y, I = F - q, Xt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Xt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Xt[2] = D - (X - I) + (F - I), Xt[3] = X), (l !== 0 || d !== 0 || u !== 0 || g !== 0) && ($ = Q * Q, _ = tt * Q, A = _ - (_ - Q), N = Q - A, q = N * N - ($ - A * A - (A + A) * N), U = J * J, _ = tt * J, A = _ - (_ - J), N = J - A, Y = N * N - (U - A * A - (A + A) * N), F = q + Y, I = F - q, qt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, qt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, qt[2] = D - (X - I) + (F - I), qt[3] = X), l !== 0 && (x = W(4, Qt, l, vn), c = vt(c, Pt(
    W(x, vn, 2 * G, ot),
    ot,
    W(W(4, qt, l, nt), nt, H, dt),
    dt,
    W(W(4, Xt, l, nt), nt, -J, gt),
    gt,
    ut,
    wt
  ), wt)), d !== 0 && (S = W(4, Qt, d, bn), c = vt(c, Pt(
    W(S, bn, 2 * Z, ot),
    ot,
    W(W(4, Xt, d, nt), nt, Q, dt),
    dt,
    W(W(4, qt, d, nt), nt, -K, gt),
    gt,
    ut,
    wt
  ), wt)), u !== 0 && (b = W(4, Jt, u, yn), c = vt(c, Pt(
    W(b, yn, 2 * K, ot),
    ot,
    W(W(4, Ut, u, nt), nt, J, dt),
    dt,
    W(W(4, qt, u, nt), nt, -Z, gt),
    gt,
    ut,
    wt
  ), wt)), g !== 0 && (k = W(4, Jt, g, xn), c = vt(c, Pt(
    W(k, xn, 2 * H, ot),
    ot,
    W(W(4, qt, g, nt), nt, G, dt),
    dt,
    W(W(4, Ut, g, nt), nt, -Q, gt),
    gt,
    ut,
    wt
  ), wt)), h !== 0 && (m = W(4, Zt, h, kn), c = vt(c, Pt(
    W(m, kn, 2 * Q, ot),
    ot,
    W(W(4, Xt, h, nt), nt, Z, dt),
    dt,
    W(W(4, Ut, h, nt), nt, -H, gt),
    gt,
    ut,
    wt
  ), wt)), p !== 0 && (w = W(4, Zt, p, Mn), c = vt(c, Pt(
    W(w, Mn, 2 * J, ot),
    ot,
    W(W(4, Ut, p, nt), nt, K, dt),
    dt,
    W(W(4, Xt, p, nt), nt, -G, gt),
    gt,
    ut,
    wt
  ), wt)), l !== 0 || d !== 0) {
    if (u !== 0 || g !== 0 || h !== 0 || p !== 0 ? ($ = u * J, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * J, C = _ - (_ - J), V = J - C, q = N * V - ($ - A * C - N * C - A * V), U = K * p, _ = tt * K, A = _ - (_ - K), N = K - A, _ = tt * p, C = _ - (_ - p), V = p - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, Tt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Tt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Tt[2] = D - (X - I) + (F - I), Tt[3] = X, $ = h * -H, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * -H, C = _ - (_ - -H), V = -H - C, q = N * V - ($ - A * C - N * C - A * V), U = Q * -g, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * -g, C = _ - (_ - -g), V = -g - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, Ft[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Ft[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Ft[2] = D - (X - I) + (F - I), Ft[3] = X, E = yt(4, Tt, 4, Ft, $e), $ = u * p, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * p, C = _ - (_ - p), V = p - C, q = N * V - ($ - A * C - N * C - A * V), U = h * g, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * g, C = _ - (_ - g), V = g - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, ie[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, ie[1] = L - (F + I) + (I - U), X = D + F, I = X - D, ie[2] = D - (X - I) + (F - I), ie[3] = X, T = 4) : ($e[0] = 0, E = 1, ie[0] = 0, T = 1), l !== 0) {
      const z = W(E, $e, l, gt);
      c = vt(c, yt(
        W(x, vn, l, ot),
        ot,
        W(z, gt, 2 * G, ut),
        ut,
        wt
      ), wt);
      const j = W(T, ie, l, nt);
      c = vt(c, Pt(
        W(j, nt, 2 * G, ot),
        ot,
        W(j, nt, l, dt),
        dt,
        W(z, gt, l, ut),
        ut,
        te,
        Rt
      ), Rt), g !== 0 && (c = vt(c, W(W(4, qt, l, nt), nt, g, ot), ot)), p !== 0 && (c = vt(c, W(W(4, Xt, -l, nt), nt, p, ot), ot));
    }
    if (d !== 0) {
      const z = W(E, $e, d, gt);
      c = vt(c, yt(
        W(S, bn, d, ot),
        ot,
        W(z, gt, 2 * Z, ut),
        ut,
        wt
      ), wt);
      const j = W(T, ie, d, nt);
      c = vt(c, Pt(
        W(j, nt, 2 * Z, ot),
        ot,
        W(j, nt, d, dt),
        dt,
        W(z, gt, d, ut),
        ut,
        te,
        Rt
      ), Rt);
    }
  }
  if (u !== 0 || g !== 0) {
    if (h !== 0 || p !== 0 || l !== 0 || d !== 0 ? ($ = h * Z, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, q = N * V - ($ - A * C - N * C - A * V), U = Q * d, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * d, C = _ - (_ - d), V = d - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, Tt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Tt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Tt[2] = D - (X - I) + (F - I), Tt[3] = X, R = -J, B = -p, $ = l * R, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * R, C = _ - (_ - R), V = R - C, q = N * V - ($ - A * C - N * C - A * V), U = G * B, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * B, C = _ - (_ - B), V = B - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, Ft[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Ft[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Ft[2] = D - (X - I) + (F - I), Ft[3] = X, M = yt(4, Tt, 4, Ft, Ve), $ = h * d, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * d, C = _ - (_ - d), V = d - C, q = N * V - ($ - A * C - N * C - A * V), U = l * p, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * p, C = _ - (_ - p), V = p - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, ae[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, ae[1] = L - (F + I) + (I - U), X = D + F, I = X - D, ae[2] = D - (X - I) + (F - I), ae[3] = X, O = 4) : (Ve[0] = 0, M = 1, ae[0] = 0, O = 1), u !== 0) {
      const z = W(M, Ve, u, gt);
      c = vt(c, yt(
        W(b, yn, u, ot),
        ot,
        W(z, gt, 2 * K, ut),
        ut,
        wt
      ), wt);
      const j = W(O, ae, u, nt);
      c = vt(c, Pt(
        W(j, nt, 2 * K, ot),
        ot,
        W(j, nt, u, dt),
        dt,
        W(z, gt, u, ut),
        ut,
        te,
        Rt
      ), Rt), p !== 0 && (c = vt(c, W(W(4, Ut, u, nt), nt, p, ot), ot)), d !== 0 && (c = vt(c, W(W(4, qt, -u, nt), nt, d, ot), ot));
    }
    if (g !== 0) {
      const z = W(M, Ve, g, gt);
      c = vt(c, yt(
        W(k, xn, g, ot),
        ot,
        W(z, gt, 2 * H, ut),
        ut,
        wt
      ), wt);
      const j = W(O, ae, g, nt);
      c = vt(c, Pt(
        W(j, nt, 2 * H, ot),
        ot,
        W(j, nt, g, dt),
        dt,
        W(z, gt, g, ut),
        ut,
        te,
        Rt
      ), Rt);
    }
  }
  if (h !== 0 || p !== 0) {
    if (l !== 0 || d !== 0 || u !== 0 || g !== 0 ? ($ = l * H, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * H, C = _ - (_ - H), V = H - C, q = N * V - ($ - A * C - N * C - A * V), U = G * g, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * g, C = _ - (_ - g), V = g - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, Tt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Tt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Tt[2] = D - (X - I) + (F - I), Tt[3] = X, R = -Z, B = -d, $ = u * R, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * R, C = _ - (_ - R), V = R - C, q = N * V - ($ - A * C - N * C - A * V), U = K * B, _ = tt * K, A = _ - (_ - K), N = K - A, _ = tt * B, C = _ - (_ - B), V = B - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, Ft[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Ft[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Ft[2] = D - (X - I) + (F - I), Ft[3] = X, v = yt(4, Tt, 4, Ft, Le), $ = l * g, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * g, C = _ - (_ - g), V = g - C, q = N * V - ($ - A * C - N * C - A * V), U = u * d, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * d, C = _ - (_ - d), V = d - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, oe[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, oe[1] = L - (F + I) + (I - U), X = D + F, I = X - D, oe[2] = D - (X - I) + (F - I), oe[3] = X, y = 4) : (Le[0] = 0, v = 1, oe[0] = 0, y = 1), h !== 0) {
      const z = W(v, Le, h, gt);
      c = vt(c, yt(
        W(m, kn, h, ot),
        ot,
        W(z, gt, 2 * Q, ut),
        ut,
        wt
      ), wt);
      const j = W(y, oe, h, nt);
      c = vt(c, Pt(
        W(j, nt, 2 * Q, ot),
        ot,
        W(j, nt, h, dt),
        dt,
        W(z, gt, h, ut),
        ut,
        te,
        Rt
      ), Rt), d !== 0 && (c = vt(c, W(W(4, Xt, h, nt), nt, d, ot), ot)), g !== 0 && (c = vt(c, W(W(4, Ut, -h, nt), nt, g, ot), ot));
    }
    if (p !== 0) {
      const z = W(v, Le, p, gt);
      c = vt(c, yt(
        W(w, Mn, p, ot),
        ot,
        W(z, gt, 2 * J, ut),
        ut,
        wt
      ), wt);
      const j = W(y, oe, p, nt);
      c = vt(c, Pt(
        W(j, nt, 2 * J, ot),
        ot,
        W(j, nt, p, dt),
        dt,
        W(z, gt, p, ut),
        ut,
        te,
        Rt
      ), Rt);
    }
  }
  return ve[c - 1];
}
function ke(n, t, e, s, r, o, i, a) {
  const f = n - i, c = e - i, l = r - i, u = t - a, h = s - a, d = o - a, g = c * d, p = l * h, x = f * f + u * u, S = l * u, b = f * d, k = c * c + h * h, m = f * h, w = c * u, v = l * l + d * d, E = x * (g - p) + k * (S - b) + v * (m - w), M = (Math.abs(g) + Math.abs(p)) * x + (Math.abs(S) + Math.abs(b)) * k + (Math.abs(m) + Math.abs(w)) * v, y = uo * M;
  return E > y || -E > y ? E : po(n, t, e, s, r, o, i, a, M);
}
function mo(n, t) {
  var e, s, r = 0, o, i, a, f, c, l, u, h = n[0], d = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], x = p.length - 1;
    if (l = p[0], l[0] !== p[x][0] && l[1] !== p[x][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = l[0] - h, a = l[1] - d, s; s < x; s++) {
      if (u = p[s + 1], f = u[0] - h, c = u[1] - d, a === 0 && c === 0) {
        if (f <= 0 && i >= 0 || i <= 0 && f >= 0)
          return 0;
      } else if (c >= 0 && a <= 0 || c <= 0 && a >= 0) {
        if (o = ct(i, f, a, c, 0, 0), o === 0)
          return 0;
        (o > 0 && c > 0 && a <= 0 || o < 0 && c <= 0 && a > 0) && r++;
      }
      l = u, a = c, i = f;
    }
  }
  return r % 2 !== 0;
}
function Qe(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = oo(n), r = io(t), o = r.type, i = t.bbox;
  let a = r.coordinates;
  if (i && wo(s, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var f = 0; f < a.length; ++f) {
    const c = mo(s, a[f]);
    if (c === 0 && !e.ignoreBoundary) return !0;
    if (c) return !0;
  }
  return !1;
}
function wo(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Yn {
  constructor(t = [], e = vo) {
    if (this.data = t, this.length = this.data.length, this.compare = e, this.length > 0)
      for (let s = (this.length >> 1) - 1; s >= 0; s--) this._down(s);
  }
  push(t) {
    this.data.push(t), this.length++, this._up(this.length - 1);
  }
  pop() {
    if (this.length === 0) return;
    const t = this.data[0], e = this.data.pop();
    return this.length--, this.length > 0 && (this.data[0] = e, this._down(0)), t;
  }
  peek() {
    return this.data[0];
  }
  _up(t) {
    const { data: e, compare: s } = this, r = e[t];
    for (; t > 0; ) {
      const o = t - 1 >> 1, i = e[o];
      if (s(r, i) >= 0) break;
      e[t] = i, t = o;
    }
    e[t] = r;
  }
  _down(t) {
    const { data: e, compare: s } = this, r = this.length >> 1, o = e[t];
    for (; t < r; ) {
      let i = (t << 1) + 1, a = e[i];
      const f = i + 1;
      if (f < this.length && s(e[f], a) < 0 && (i = f, a = e[f]), s(a, o) >= 0) break;
      e[t] = a, t = i;
    }
    e[t] = o;
  }
}
function vo(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const bo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yn
}, Symbol.toStringTag, { value: "Module" })), Ht = 11102230246251565e-32, _t = 134217729, yo = (3 + 8 * Ht) * Ht;
function En(n, t, e, s, r) {
  let o, i, a, f, c = t[0], l = s[0], u = 0, h = 0;
  l > c == l > -c ? (o = c, c = t[++u]) : (o = l, l = s[++h]);
  let d = 0;
  if (u < n && h < e)
    for (l > c == l > -c ? (i = c + o, a = o - (i - c), c = t[++u]) : (i = l + o, a = o - (i - l), l = s[++h]), o = i, a !== 0 && (r[d++] = a); u < n && h < e; )
      l > c == l > -c ? (i = o + c, f = i - o, a = o - (i - f) + (c - f), c = t[++u]) : (i = o + l, f = i - o, a = o - (i - f) + (l - f), l = s[++h]), o = i, a !== 0 && (r[d++] = a);
  for (; u < n; )
    i = o + c, f = i - o, a = o - (i - f) + (c - f), c = t[++u], o = i, a !== 0 && (r[d++] = a);
  for (; h < e; )
    i = o + l, f = i - o, a = o - (i - f) + (l - f), l = s[++h], o = i, a !== 0 && (r[d++] = a);
  return (o !== 0 || d === 0) && (r[d++] = o), d;
}
function xo(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Pe(n) {
  return new Float64Array(n);
}
const ko = (3 + 16 * Ht) * Ht, Mo = (2 + 12 * Ht) * Ht, So = (9 + 64 * Ht) * Ht * Ht, de = Pe(4), ls = Pe(8), us = Pe(12), hs = Pe(16), Ot = Pe(4);
function Eo(n, t, e, s, r, o, i) {
  let a, f, c, l, u, h, d, g, p, x, S, b, k, m, w, v, E, M;
  const y = n - r, T = e - r, O = t - o, R = s - o;
  m = y * R, h = _t * y, d = h - (h - y), g = y - d, h = _t * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = O * T, h = _t * O, d = h - (h - O), g = O - d, h = _t * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, de[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, de[1] = k - (S + u) + (u - v), M = b + S, u = M - b, de[2] = b - (M - u) + (S - u), de[3] = M;
  let B = xo(4, de), I = Mo * i;
  if (B >= I || -B >= I || (u = n - y, a = n - (y + u) + (u - r), u = e - T, c = e - (T + u) + (u - r), u = t - O, f = t - (O + u) + (u - o), u = s - R, l = s - (R + u) + (u - o), a === 0 && f === 0 && c === 0 && l === 0) || (I = So * i + yo * Math.abs(B), B += y * l + R * a - (O * c + T * f), B >= I || -B >= I)) return B;
  m = a * R, h = _t * a, d = h - (h - a), g = a - d, h = _t * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = f * T, h = _t * f, d = h - (h - f), g = f - d, h = _t * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, Ot[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, Ot[1] = k - (S + u) + (u - v), M = b + S, u = M - b, Ot[2] = b - (M - u) + (S - u), Ot[3] = M;
  const _ = En(4, de, 4, Ot, ls);
  m = y * l, h = _t * y, d = h - (h - y), g = y - d, h = _t * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = O * c, h = _t * O, d = h - (h - O), g = O - d, h = _t * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, Ot[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, Ot[1] = k - (S + u) + (u - v), M = b + S, u = M - b, Ot[2] = b - (M - u) + (S - u), Ot[3] = M;
  const A = En(_, ls, 4, Ot, us);
  m = a * l, h = _t * a, d = h - (h - a), g = a - d, h = _t * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = f * c, h = _t * f, d = h - (h - f), g = f - d, h = _t * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, Ot[0] = w - (S + u) + (u - E), b = m + S, u = b - m, k = m - (b - u) + (S - u), S = k - v, u = k - S, Ot[1] = k - (S + u) + (u - v), M = b + S, u = M - b, Ot[2] = b - (M - u) + (S - u), Ot[3] = M;
  const N = En(A, us, 4, Ot, hs);
  return hs[N - 1];
}
function ds(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), f = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return f;
  const c = Math.abs(i + a);
  return Math.abs(f) >= ko * c ? f : -Eo(n, t, e, s, r, o, c);
}
function _o(n, t) {
  const e = new Yn([], Fr);
  return Io(n, e), To(e, t);
}
function Fr(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function Ao(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Io(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      gs(e[s], t);
  } else
    gs(n, t);
}
var ze = 0, Ue = 0, Xe = 0;
function gs(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let o = 0; o < s[r].length; o++) {
      let i = s[r][o][0], a = null;
      Ue = Ue + 1;
      for (let f = 0; f < s[r][o].length - 1; f++) {
        a = s[r][o][f + 1];
        const c = new ps(i, ze, Ue, Xe), l = new ps(a, ze, Ue, Xe + 1);
        c.otherEvent = l, l.otherEvent = c, Fr(c, l) > 0 ? (l.isLeftEndpoint = !0, c.isLeftEndpoint = !1) : (c.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(c), t.push(l), i = a, Xe = Xe + 1;
      }
    }
  ze = ze + 1;
}
var ps = class {
  constructor(n, t, e, s) {
    this.p = {
      x: n[0],
      y: n[1]
    }, this.featureId = t, this.ringId = e, this.eventId = s, this.otherEvent = null, this.isLeftEndpoint = null;
  }
  isSamePoint(n) {
    return this.p.x === n.p.x && this.p.y === n.p.y;
  }
  asNewXY() {
    return [this.p.x, this.p.y];
  }
};
function To(n, t = !1) {
  const e = [], s = new Yn([], Ao);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const o = new Fo(r);
      for (let i = 0; i < s.data.length; i++) {
        const a = s.data[i];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const f = Oo(o, a);
        f !== !1 && e.push(f);
      }
      s.push(o);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Fo = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function Oo(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, o = n.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, f = t.rightSweepEvent.p.x, c = t.rightSweepEvent.p.y, l = ds(e, s, r, o, i, a), u = ds(e, s, r, o, f, c);
  if (l > 0 && u > 0) return !1;
  if (l < 0 && u < 0) return !1;
  if (n.leftSweepEvent.ringId === t.leftSweepEvent.ringId) {
    if (n.rightSweepEvent.isSamePoint(t.leftSweepEvent) || n.rightSweepEvent.isSamePoint(t.rightSweepEvent) || n.leftSweepEvent.isSamePoint(t.leftSweepEvent) || n.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return !1;
  } else {
    if (n.rightSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (n.rightSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
    if (n.leftSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (n.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
  }
  const h = (c - a) * (r - e) - (f - i) * (o - s), d = (f - i) * (s - a) - (c - a) * (e - i), g = (r - e) * (s - a) - (o - s) * (e - i);
  if (h === 0)
    return !1;
  const p = d / h, x = g / h;
  if (p >= 0 && p <= 1 && x >= 0 && x <= 1) {
    const S = e + p * (r - e), b = s + p * (o - s);
    return [S, b];
  }
  return !1;
}
function No(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let o = [];
  n.type === "FeatureCollection" ? o = o.concat(n.features) : n.type === "Feature" ? o.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && o.push(Ne(n)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(Ne(t));
  const i = _o(
    bt(o),
    r
  );
  let a = [];
  if (s) {
    const f = {};
    i.forEach((c) => {
      const l = c.join(",");
      f[l] || (f[l] = !0, a.push(c));
    });
  } else
    a = i;
  return bt(a.map((f) => le(f)));
}
function Ro(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Bo(n) {
  if (Object.prototype.hasOwnProperty.call(n, "__esModule")) return n;
  var t = n.default;
  if (typeof t == "function") {
    var e = function s() {
      var r = !1;
      try {
        r = this instanceof s;
      } catch {
      }
      return r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    e.prototype = t.prototype;
  } else e = {};
  return Object.defineProperty(e, "__esModule", { value: !0 }), Object.keys(n).forEach(function(s) {
    var r = Object.getOwnPropertyDescriptor(n, s);
    Object.defineProperty(e, s, r.get ? r : {
      enumerable: !0,
      get: function() {
        return n[s];
      }
    });
  }), e;
}
function Co(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return qn(
    n,
    function(o) {
      e += o[0], s += o[1], r++;
    },
    !0
  ), le([e / r, s / r], t.properties);
}
var qe = { exports: {} }, Je = { exports: {} }, Po = Je.exports, ms;
function Do() {
  return ms || (ms = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(Po, function() {
      function e(b, k, m, w, v) {
        (function E(M, y, T, O, R) {
          for (; O > T; ) {
            if (O - T > 600) {
              var B = O - T + 1, I = y - T + 1, _ = Math.log(B), A = 0.5 * Math.exp(2 * _ / 3), N = 0.5 * Math.sqrt(_ * A * (B - A) / B) * (I - B / 2 < 0 ? -1 : 1), C = Math.max(T, Math.floor(y - I * A / B + N)), V = Math.min(O, Math.floor(y + (B - I) * A / B + N));
              E(M, y, C, V, R);
            }
            var F = M[y], D = T, L = O;
            for (s(M, T, y), R(M[O], F) > 0 && s(M, T, O); D < L; ) {
              for (s(M, D, L), D++, L--; R(M[D], F) < 0; ) D++;
              for (; R(M[L], F) > 0; ) L--;
            }
            R(M[T], F) === 0 ? s(M, T, L) : s(M, ++L, O), L <= y && (T = L + 1), y <= L && (O = L - 1);
          }
        })(b, k, m || 0, w || b.length - 1, v || r);
      }
      function s(b, k, m) {
        var w = b[k];
        b[k] = b[m], b[m] = w;
      }
      function r(b, k) {
        return b < k ? -1 : b > k ? 1 : 0;
      }
      var o = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function i(b, k, m) {
        if (!m) return k.indexOf(b);
        for (var w = 0; w < k.length; w++) if (m(b, k[w])) return w;
        return -1;
      }
      function a(b, k) {
        f(b, 0, b.children.length, k, b);
      }
      function f(b, k, m, w, v) {
        v || (v = x(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var E = k; E < m; E++) {
          var M = b.children[E];
          c(v, b.leaf ? w(M) : M);
        }
        return v;
      }
      function c(b, k) {
        return b.minX = Math.min(b.minX, k.minX), b.minY = Math.min(b.minY, k.minY), b.maxX = Math.max(b.maxX, k.maxX), b.maxY = Math.max(b.maxY, k.maxY), b;
      }
      function l(b, k) {
        return b.minX - k.minX;
      }
      function u(b, k) {
        return b.minY - k.minY;
      }
      function h(b) {
        return (b.maxX - b.minX) * (b.maxY - b.minY);
      }
      function d(b) {
        return b.maxX - b.minX + (b.maxY - b.minY);
      }
      function g(b, k) {
        return b.minX <= k.minX && b.minY <= k.minY && k.maxX <= b.maxX && k.maxY <= b.maxY;
      }
      function p(b, k) {
        return k.minX <= b.maxX && k.minY <= b.maxY && k.maxX >= b.minX && k.maxY >= b.minY;
      }
      function x(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function S(b, k, m, w, v) {
        for (var E = [k, m]; E.length; ) if (!((m = E.pop()) - (k = E.pop()) <= w)) {
          var M = k + Math.ceil((m - k) / w / 2) * w;
          e(b, M, k, m, v), E.push(k, M, M, m);
        }
      }
      return o.prototype.all = function() {
        return this._all(this.data, []);
      }, o.prototype.search = function(b) {
        var k = this.data, m = [];
        if (!p(b, k)) return m;
        for (var w = this.toBBox, v = []; k; ) {
          for (var E = 0; E < k.children.length; E++) {
            var M = k.children[E], y = k.leaf ? w(M) : M;
            p(b, y) && (k.leaf ? m.push(M) : g(b, y) ? this._all(M, m) : v.push(M));
          }
          k = v.pop();
        }
        return m;
      }, o.prototype.collides = function(b) {
        var k = this.data;
        if (!p(b, k)) return !1;
        for (var m = []; k; ) {
          for (var w = 0; w < k.children.length; w++) {
            var v = k.children[w], E = k.leaf ? this.toBBox(v) : v;
            if (p(b, E)) {
              if (k.leaf || g(b, E)) return !0;
              m.push(v);
            }
          }
          k = m.pop();
        }
        return !1;
      }, o.prototype.load = function(b) {
        if (!b || !b.length) return this;
        if (b.length < this._minEntries) {
          for (var k = 0; k < b.length; k++) this.insert(b[k]);
          return this;
        }
        var m = this._build(b.slice(), 0, b.length - 1, 0);
        if (this.data.children.length) if (this.data.height === m.height) this._splitRoot(this.data, m);
        else {
          if (this.data.height < m.height) {
            var w = this.data;
            this.data = m, m = w;
          }
          this._insert(m, this.data.height - m.height - 1, !0);
        }
        else this.data = m;
        return this;
      }, o.prototype.insert = function(b) {
        return b && this._insert(b, this.data.height - 1), this;
      }, o.prototype.clear = function() {
        return this.data = x([]), this;
      }, o.prototype.remove = function(b, k) {
        if (!b) return this;
        for (var m, w, v, E = this.data, M = this.toBBox(b), y = [], T = []; E || y.length; ) {
          if (E || (E = y.pop(), w = y[y.length - 1], m = T.pop(), v = !0), E.leaf) {
            var O = i(b, E.children, k);
            if (O !== -1) return E.children.splice(O, 1), y.push(E), this._condense(y), this;
          }
          v || E.leaf || !g(E, M) ? w ? (m++, E = w.children[m], v = !1) : E = null : (y.push(E), T.push(m), m = 0, w = E, E = E.children[0]);
        }
        return this;
      }, o.prototype.toBBox = function(b) {
        return b;
      }, o.prototype.compareMinX = function(b, k) {
        return b.minX - k.minX;
      }, o.prototype.compareMinY = function(b, k) {
        return b.minY - k.minY;
      }, o.prototype.toJSON = function() {
        return this.data;
      }, o.prototype.fromJSON = function(b) {
        return this.data = b, this;
      }, o.prototype._all = function(b, k) {
        for (var m = []; b; ) b.leaf ? k.push.apply(k, b.children) : m.push.apply(m, b.children), b = m.pop();
        return k;
      }, o.prototype._build = function(b, k, m, w) {
        var v, E = m - k + 1, M = this._maxEntries;
        if (E <= M) return a(v = x(b.slice(k, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(E) / Math.log(M)), M = Math.ceil(E / Math.pow(M, w - 1))), (v = x([])).leaf = !1, v.height = w;
        var y = Math.ceil(E / M), T = y * Math.ceil(Math.sqrt(M));
        S(b, k, m, T, this.compareMinX);
        for (var O = k; O <= m; O += T) {
          var R = Math.min(O + T - 1, m);
          S(b, O, R, y, this.compareMinY);
          for (var B = O; B <= R; B += y) {
            var I = Math.min(B + y - 1, R);
            v.children.push(this._build(b, B, I, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, o.prototype._chooseSubtree = function(b, k, m, w) {
        for (; w.push(k), !k.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, E = 1 / 0, M = void 0, y = 0; y < k.children.length; y++) {
            var T = k.children[y], O = h(T), R = (B = b, I = T, (Math.max(I.maxX, B.maxX) - Math.min(I.minX, B.minX)) * (Math.max(I.maxY, B.maxY) - Math.min(I.minY, B.minY)) - O);
            R < E ? (E = R, v = O < v ? O : v, M = T) : R === E && O < v && (v = O, M = T);
          }
          k = M || k.children[0];
        }
        var B, I;
        return k;
      }, o.prototype._insert = function(b, k, m) {
        var w = m ? b : this.toBBox(b), v = [], E = this._chooseSubtree(w, this.data, k, v);
        for (E.children.push(b), c(E, w); k >= 0 && v[k].children.length > this._maxEntries; ) this._split(v, k), k--;
        this._adjustParentBBoxes(w, v, k);
      }, o.prototype._split = function(b, k) {
        var m = b[k], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var E = this._chooseSplitIndex(m, v, w), M = x(m.children.splice(E, m.children.length - E));
        M.height = m.height, M.leaf = m.leaf, a(m, this.toBBox), a(M, this.toBBox), k ? b[k - 1].children.push(M) : this._splitRoot(m, M);
      }, o.prototype._splitRoot = function(b, k) {
        this.data = x([b, k]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, o.prototype._chooseSplitIndex = function(b, k, m) {
        for (var w, v, E, M, y, T, O, R = 1 / 0, B = 1 / 0, I = k; I <= m - k; I++) {
          var _ = f(b, 0, I, this.toBBox), A = f(b, I, m, this.toBBox), N = (v = _, E = A, M = void 0, y = void 0, T = void 0, O = void 0, M = Math.max(v.minX, E.minX), y = Math.max(v.minY, E.minY), T = Math.min(v.maxX, E.maxX), O = Math.min(v.maxY, E.maxY), Math.max(0, T - M) * Math.max(0, O - y)), C = h(_) + h(A);
          N < R ? (R = N, w = I, B = C < B ? C : B) : N === R && C < B && (B = C, w = I);
        }
        return w || m - k;
      }, o.prototype._chooseSplitAxis = function(b, k, m) {
        var w = b.leaf ? this.compareMinX : l, v = b.leaf ? this.compareMinY : u;
        this._allDistMargin(b, k, m, w) < this._allDistMargin(b, k, m, v) && b.children.sort(w);
      }, o.prototype._allDistMargin = function(b, k, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, E = f(b, 0, k, v), M = f(b, m - k, m, v), y = d(E) + d(M), T = k; T < m - k; T++) {
          var O = b.children[T];
          c(E, b.leaf ? v(O) : O), y += d(E);
        }
        for (var R = m - k - 1; R >= k; R--) {
          var B = b.children[R];
          c(M, b.leaf ? v(B) : B), y += d(M);
        }
        return y;
      }, o.prototype._adjustParentBBoxes = function(b, k, m) {
        for (var w = m; w >= 0; w--) c(k[w], b);
      }, o.prototype._condense = function(b) {
        for (var k = b.length - 1, m = void 0; k >= 0; k--) b[k].children.length === 0 ? k > 0 ? (m = b[k - 1].children).splice(m.indexOf(b[k]), 1) : this.clear() : a(b[k], this.toBBox);
      }, o;
    });
  })(Je)), Je.exports;
}
const Lo = /* @__PURE__ */ Bo(bo);
var Me = { exports: {} }, _n, ws;
function $o() {
  return ws || (ws = 1, _n = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = (r - s) / 2, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[s + c * 2 + 0], h = e[s + c * 2 + 1], d = e[s + l * 2 + 0], g = e[s + l * 2 + 1], p = h > i != g > i && o < (d - u) * (i - h) / (g - h) + u;
      p && (a = !a);
    }
    return a;
  }), _n;
}
var An, vs;
function Vo() {
  return vs || (vs = 1, An = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = r - s, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[c + s][0], h = e[c + s][1], d = e[l + s][0], g = e[l + s][1], p = h > i != g > i && o < (d - u) * (i - h) / (g - h) + u;
      p && (a = !a);
    }
    return a;
  }), An;
}
var bs;
function zo() {
  if (bs) return Me.exports;
  bs = 1;
  var n = $o(), t = Vo();
  return Me.exports = function(s, r, o, i) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, o, i) : n(s, r, o, i);
  }, Me.exports.nested = t, Me.exports.flat = n, Me.exports;
}
var Ee = { exports: {} }, Uo = Ee.exports, ys;
function Xo() {
  return ys || (ys = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(Uo, function(e) {
      const r = 33306690738754706e-32;
      function o(p, x, S, b, k) {
        let m, w, v, E, M = x[0], y = b[0], T = 0, O = 0;
        y > M == y > -M ? (m = M, M = x[++T]) : (m = y, y = b[++O]);
        let R = 0;
        if (T < p && O < S) for (y > M == y > -M ? (v = m - ((w = M + m) - M), M = x[++T]) : (v = m - ((w = y + m) - y), y = b[++O]), m = w, v !== 0 && (k[R++] = v); T < p && O < S; ) y > M == y > -M ? (v = m - ((w = m + M) - (E = w - m)) + (M - E), M = x[++T]) : (v = m - ((w = m + y) - (E = w - m)) + (y - E), y = b[++O]), m = w, v !== 0 && (k[R++] = v);
        for (; T < p; ) v = m - ((w = m + M) - (E = w - m)) + (M - E), M = x[++T], m = w, v !== 0 && (k[R++] = v);
        for (; O < S; ) v = m - ((w = m + y) - (E = w - m)) + (y - E), y = b[++O], m = w, v !== 0 && (k[R++] = v);
        return m === 0 && R !== 0 || (k[R++] = m), R;
      }
      function i(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, f = 22204460492503146e-32, c = 11093356479670487e-47, l = i(4), u = i(8), h = i(12), d = i(16), g = i(4);
      e.orient2d = function(p, x, S, b, k, m) {
        const w = (x - m) * (S - k), v = (p - k) * (b - m), E = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return E;
        const M = Math.abs(w + v);
        return Math.abs(E) >= a * M ? E : -(function(y, T, O, R, B, I, _) {
          let A, N, C, V, F, D, L, $, q, U, Y, X, G, K, Q, Z, H, J;
          const it = y - B, P = O - B, z = T - I, j = R - I;
          F = (Q = ($ = it - (L = (D = 134217729 * it) - (D - it))) * (U = j - (q = (D = 134217729 * j) - (D - j))) - ((K = it * j) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = z - (L = (D = 134217729 * z) - (D - z))) * (U = P - (q = (D = 134217729 * P) - (D - P))) - ((Z = z * P) - L * q - $ * q - L * U))), l[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), l[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, l[2] = X - (J - F) + (Y - F), l[3] = J;
          let st = (function(zt, Kt) {
            let es = Kt[0];
            for (let wn = 1; wn < zt; wn++) es += Kt[wn];
            return es;
          })(4, l), et = f * _;
          if (st >= et || -st >= et || (A = y - (it + (F = y - it)) + (F - B), C = O - (P + (F = O - P)) + (F - B), N = T - (z + (F = T - z)) + (F - I), V = R - (j + (F = R - j)) + (F - I), A === 0 && N === 0 && C === 0 && V === 0) || (et = c * _ + r * Math.abs(st), (st += it * V + j * A - (z * C + P * N)) >= et || -st >= et)) return st;
          F = (Q = ($ = A - (L = (D = 134217729 * A) - (D - A))) * (U = j - (q = (D = 134217729 * j) - (D - j))) - ((K = A * j) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = N - (L = (D = 134217729 * N) - (D - N))) * (U = P - (q = (D = 134217729 * P) - (D - P))) - ((Z = N * P) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const ft = o(4, l, 4, g, u);
          F = (Q = ($ = it - (L = (D = 134217729 * it) - (D - it))) * (U = V - (q = (D = 134217729 * V) - (D - V))) - ((K = it * V) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = z - (L = (D = 134217729 * z) - (D - z))) * (U = C - (q = (D = 134217729 * C) - (D - C))) - ((Z = z * C) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const Mt = o(ft, u, 4, g, h);
          F = (Q = ($ = A - (L = (D = 134217729 * A) - (D - A))) * (U = V - (q = (D = 134217729 * V) - (D - V))) - ((K = A * V) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = N - (L = (D = 134217729 * N) - (D - N))) * (U = C - (q = (D = 134217729 * C) - (D - C))) - ((Z = N * C) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const St = o(Mt, h, 4, g, d);
          return d[St - 1];
        })(p, x, S, b, k, m, M);
      }, e.orient2dfast = function(p, x, S, b, k, m) {
        return (x - m) * (S - k) - (p - k) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(Ee, Ee.exports)), Ee.exports;
}
var xs;
function qo() {
  if (xs) return qe.exports;
  xs = 1;
  var n = Do(), t = Lo, e = zo(), s = Xo().orient2d;
  t.default && (t = t.default), qe.exports = r, qe.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var E = d(m), M = new n(16);
    M.toBBox = function(L) {
      return {
        minX: L[0],
        minY: L[1],
        maxX: L[0],
        maxY: L[1]
      };
    }, M.compareMinX = function(L, $) {
      return L[0] - $[0];
    }, M.compareMinY = function(L, $) {
      return L[1] - $[1];
    }, M.load(m);
    for (var y = [], T = 0, O; T < E.length; T++) {
      var R = E[T];
      M.remove(R), O = g(R, O), y.push(O);
    }
    var B = new n(16);
    for (T = 0; T < y.length; T++) B.insert(h(y[T]));
    for (var I = w * w, _ = v * v; y.length; ) {
      var A = y.shift(), N = A.p, C = A.next.p, V = p(N, C);
      if (!(V < _)) {
        var F = V / I;
        R = o(M, A.prev.p, N, C, A.next.next.p, F, B), R && Math.min(p(R, N), p(R, C)) <= F && (y.push(A), y.push(g(R, A)), M.remove(R), B.remove(A), B.insert(h(A)), B.insert(h(A.next)));
      }
    }
    A = O;
    var D = [];
    do
      D.push(A.p), A = A.next;
    while (A !== O);
    return D.push(A.p), D;
  }
  function o(m, w, v, E, M, y, T) {
    for (var O = new t([], i), R = m.data; R; ) {
      for (var B = 0; B < R.children.length; B++) {
        var I = R.children[B], _ = R.leaf ? x(I, v, E) : a(v, E, I);
        _ > y || O.push({
          node: I,
          dist: _
        });
      }
      for (; O.length && !O.peek().node.children; ) {
        var A = O.pop(), N = A.node, C = x(N, w, v), V = x(N, E, M);
        if (A.dist < C && A.dist < V && c(v, N, T) && c(E, N, T)) return N;
      }
      R = O.pop(), R && (R = R.node);
    }
    return null;
  }
  function i(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (f(m, v) || f(w, v)) return 0;
    var E = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (E === 0) return 0;
    var M = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (M === 0) return 0;
    var y = S(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (y === 0) return 0;
    var T = S(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return T === 0 ? 0 : Math.min(E, M, y, T);
  }
  function f(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function c(m, w, v) {
    for (var E = Math.min(m[0], w[0]), M = Math.min(m[1], w[1]), y = Math.max(m[0], w[0]), T = Math.max(m[1], w[1]), O = v.search({ minX: E, minY: M, maxX: y, maxY: T }), R = 0; R < O.length; R++)
      if (u(O[R].p, O[R].next.p, m, w)) return !1;
    return !0;
  }
  function l(m, w, v) {
    return s(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function u(m, w, v, E) {
    return m !== E && w !== v && l(m, w, v) > 0 != l(m, w, E) > 0 && l(v, E, m) > 0 != l(v, E, w) > 0;
  }
  function h(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function d(m) {
    for (var w = m[0], v = m[0], E = m[0], M = m[0], y = 0; y < m.length; y++) {
      var T = m[y];
      T[0] < w[0] && (w = T), T[0] > E[0] && (E = T), T[1] < v[1] && (v = T), T[1] > M[1] && (M = T);
    }
    var O = [w, v, E, M], R = O.slice();
    for (y = 0; y < m.length; y++)
      e(m[y], O) || R.push(m[y]);
    return k(R);
  }
  function g(m, w) {
    var v = {
      p: m,
      prev: null,
      next: null,
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0
    };
    return w ? (v.next = w.next, v.prev = w, w.next.prev = v, w.next = v) : (v.prev = v, v.next = v), v;
  }
  function p(m, w) {
    var v = m[0] - w[0], E = m[1] - w[1];
    return v * v + E * E;
  }
  function x(m, w, v) {
    var E = w[0], M = w[1], y = v[0] - E, T = v[1] - M;
    if (y !== 0 || T !== 0) {
      var O = ((m[0] - E) * y + (m[1] - M) * T) / (y * y + T * T);
      O > 1 ? (E = v[0], M = v[1]) : O > 0 && (E += y * O, M += T * O);
    }
    return y = m[0] - E, T = m[1] - M, y * y + T * T;
  }
  function S(m, w, v, E, M, y, T, O) {
    var R = v - m, B = E - w, I = T - M, _ = O - y, A = m - M, N = w - y, C = R * R + B * B, V = R * I + B * _, F = I * I + _ * _, D = R * A + B * N, L = I * A + _ * N, $ = C * F - V * V, q, U, Y, X, G = $, K = $;
    $ === 0 ? (U = 0, G = 1, X = L, K = F) : (U = V * L - F * D, X = C * L - V * D, U < 0 ? (U = 0, X = L, K = F) : U > G && (U = G, X = L + V, K = F)), X < 0 ? (X = 0, -D < 0 ? U = 0 : -D > C ? U = G : (U = -D, G = C)) : X > K && (X = K, -D + V < 0 ? U = 0 : -D + V > C ? U = G : (U = -D + V, G = C)), q = U === 0 ? 0 : U / G, Y = X === 0 ? 0 : X / K;
    var Q = (1 - q) * m + q * v, Z = (1 - q) * w + q * E, H = (1 - Y) * M + Y * T, J = (1 - Y) * y + Y * O, it = H - Q, P = J - Z;
    return it * it + P * P;
  }
  function b(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function k(m) {
    m.sort(b);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && l(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var E = [], M = m.length - 1; M >= 0; M--) {
      for (; E.length >= 2 && l(E[E.length - 2], E[E.length - 1], m[M]) <= 0; )
        E.pop();
      E.push(m[M]);
    }
    return E.pop(), w.pop(), w.concat(E);
  }
  return qe.exports;
}
var Yo = qo();
const jo = /* @__PURE__ */ Ro(Yo);
function ks(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (qn(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = jo(e, t.concavity);
  return s.length > 3 ? be([s], t.properties) : null;
}
const Ms = Math.pow(2, -52), Ye = new Uint32Array(512);
class ln {
  /**
   * Constructs a delaunay triangulation object given an array of points (`[x, y]` by default).
   * `getX` and `getY` are optional functions of the form `(point) => value` for custom point formats.
   *
   * @template P
   * @param {P[]} points
   * @param {(p: P) => number} [getX]
   * @param {(p: P) => number} [getY]
   */
  // @ts-expect-error TS2322
  static from(t, e = Qo, s = Jo) {
    const r = t.length, o = new Float64Array(r * 2);
    for (let i = 0; i < r; i++) {
      const a = t[i];
      o[2 * i] = e(a), o[2 * i + 1] = s(a);
    }
    return new ln(o);
  }
  /**
   * Constructs a delaunay triangulation object given an array of point coordinates of the form:
   * `[x0, y0, x1, y1, ...]` (use a typed array for best performance). Duplicate points are skipped.
   *
   * @param {T} coords
   */
  constructor(t) {
    const e = t.length >> 1;
    if (e > 0 && typeof t[0] != "number") throw new Error("Expected coords to contain numbers.");
    this.coords = t;
    const s = Math.max(2 * e - 5, 0);
    this._triangles = new Uint32Array(s * 3), this._halfedges = new Int32Array(s * 3), this._hashSize = Math.ceil(Math.sqrt(e)), this._hullPrev = new Uint32Array(e), this._hullNext = new Uint32Array(e), this._hullTri = new Uint32Array(e), this._hullHash = new Int32Array(this._hashSize), this._ids = new Uint32Array(e), this._dists = new Float64Array(e), this.trianglesLen = 0, this._cx = 0, this._cy = 0, this._hullStart = 0, this.hull = this._triangles, this.triangles = this._triangles, this.halfedges = this._halfedges, this.update();
  }
  /**
   * Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
   * Useful for iterative relaxation algorithms such as Lloyd's.
   */
  update() {
    const { coords: t, _hullPrev: e, _hullNext: s, _hullTri: r, _hullHash: o } = this, i = t.length >> 1;
    let a = 1 / 0, f = 1 / 0, c = -1 / 0, l = -1 / 0;
    for (let y = 0; y < i; y++) {
      const T = t[2 * y], O = t[2 * y + 1];
      T < a && (a = T), O < f && (f = O), T > c && (c = T), O > l && (l = O), this._ids[y] = y;
    }
    const u = (a + c) / 2, h = (f + l) / 2;
    let d = 0, g = 0, p = 0;
    for (let y = 0, T = 1 / 0; y < i; y++) {
      const O = In(u, h, t[2 * y], t[2 * y + 1]);
      O < T && (d = y, T = O);
    }
    const x = t[2 * d], S = t[2 * d + 1];
    for (let y = 0, T = 1 / 0; y < i; y++) {
      if (y === d) continue;
      const O = In(x, S, t[2 * y], t[2 * y + 1]);
      O < T && O > 0 && (g = y, T = O);
    }
    let b = t[2 * g], k = t[2 * g + 1], m = 1 / 0;
    for (let y = 0; y < i; y++) {
      if (y === d || y === g) continue;
      const T = Ho(x, S, b, k, t[2 * y], t[2 * y + 1]);
      T < m && (p = y, m = T);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let O = 0; O < i; O++)
        this._dists[O] = t[2 * O] - t[0] || t[2 * O + 1] - t[1];
      pe(this._ids, this._dists, 0, i - 1);
      const y = new Uint32Array(i);
      let T = 0;
      for (let O = 0, R = -1 / 0; O < i; O++) {
        const B = this._ids[O], I = this._dists[B];
        I > R && (y[T++] = B, R = I);
      }
      this.hull = y.subarray(0, T), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(x, S, b, k, w, v) < 0) {
      const y = g, T = b, O = k;
      g = p, b = w, k = v, p = y, w = T, v = O;
    }
    const E = Ko(x, S, b, k, w, v);
    this._cx = E.x, this._cy = E.y;
    for (let y = 0; y < i; y++)
      this._dists[y] = In(t[2 * y], t[2 * y + 1], E.x, E.y);
    pe(this._ids, this._dists, 0, i - 1), this._hullStart = d;
    let M = 3;
    s[d] = e[p] = g, s[g] = e[d] = p, s[p] = e[g] = d, r[d] = 0, r[g] = 1, r[p] = 2, o.fill(-1), o[this._hashKey(x, S)] = d, o[this._hashKey(b, k)] = g, o[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(d, g, p, -1, -1, -1);
    for (let y = 0, T = 0, O = 0; y < this._ids.length; y++) {
      const R = this._ids[y], B = t[2 * R], I = t[2 * R + 1];
      if (y > 0 && Math.abs(B - T) <= Ms && Math.abs(I - O) <= Ms || (T = B, O = I, R === d || R === g || R === p)) continue;
      let _ = 0;
      for (let F = 0, D = this._hashKey(B, I); F < this._hashSize && (_ = o[(D + F) % this._hashSize], !(_ !== -1 && _ !== s[_])); F++)
        ;
      _ = e[_];
      let A = _, N;
      for (; N = s[A], ct(B, I, t[2 * A], t[2 * A + 1], t[2 * N], t[2 * N + 1]) >= 0; )
        if (A = N, A === _) {
          A = -1;
          break;
        }
      if (A === -1) continue;
      let C = this._addTriangle(A, R, s[A], -1, -1, r[A]);
      r[R] = this._legalize(C + 2), r[A] = C, M++;
      let V = s[A];
      for (; N = s[V], ct(B, I, t[2 * V], t[2 * V + 1], t[2 * N], t[2 * N + 1]) < 0; )
        C = this._addTriangle(V, R, N, r[R], -1, r[V]), r[R] = this._legalize(C + 2), s[V] = V, M--, V = N;
      if (A === _)
        for (; N = e[A], ct(B, I, t[2 * N], t[2 * N + 1], t[2 * A], t[2 * A + 1]) < 0; )
          C = this._addTriangle(N, R, A, -1, r[A], r[N]), this._legalize(C + 2), r[N] = C, s[A] = A, M--, A = N;
      this._hullStart = e[R] = A, s[A] = e[V] = R, s[R] = V, o[this._hashKey(B, I)] = R, o[this._hashKey(t[2 * A], t[2 * A + 1])] = A;
    }
    this.hull = new Uint32Array(M);
    for (let y = 0, T = this._hullStart; y < M; y++)
      this.hull[y] = T, T = s[T];
    this.triangles = this._triangles.subarray(0, this.trianglesLen), this.halfedges = this._halfedges.subarray(0, this.trianglesLen);
  }
  /**
   * Calculate an angle-based key for the edge hash used for advancing convex hull.
   *
   * @param {number} x
   * @param {number} y
   * @private
   */
  _hashKey(t, e) {
    return Math.floor(Wo(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(t) {
    const { _triangles: e, _halfedges: s, coords: r } = this;
    let o = 0, i = 0;
    for (; ; ) {
      const a = s[t], f = t - t % 3;
      if (i = f + (t + 2) % 3, a === -1) {
        if (o === 0) break;
        t = Ye[--o];
        continue;
      }
      const c = a - a % 3, l = f + (t + 1) % 3, u = c + (a + 2) % 3, h = e[i], d = e[t], g = e[l], p = e[u];
      if (Go(
        r[2 * h],
        r[2 * h + 1],
        r[2 * d],
        r[2 * d + 1],
        r[2 * g],
        r[2 * g + 1],
        r[2 * p],
        r[2 * p + 1]
      )) {
        e[t] = p, e[a] = h;
        const S = s[u];
        if (S === -1) {
          let k = this._hullStart;
          do {
            if (this._hullTri[k] === u) {
              this._hullTri[k] = t;
              break;
            }
            k = this._hullPrev[k];
          } while (k !== this._hullStart);
        }
        this._link(t, S), this._link(a, s[i]), this._link(i, u);
        const b = c + (a + 1) % 3;
        o < Ye.length && (Ye[o++] = b);
      } else {
        if (o === 0) break;
        t = Ye[--o];
      }
    }
    return i;
  }
  /**
   * Link two half-edges to each other.
   * @param {number} a
   * @param {number} b
   * @private
   */
  _link(t, e) {
    this._halfedges[t] = e, e !== -1 && (this._halfedges[e] = t);
  }
  /**
   * Add a new triangle given vertex indices and adjacent half-edge ids.
   *
   * @param {number} i0
   * @param {number} i1
   * @param {number} i2
   * @param {number} a
   * @param {number} b
   * @param {number} c
   * @private
   */
  _addTriangle(t, e, s, r, o, i) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = e, this._triangles[a + 2] = s, this._link(a, r), this._link(a + 1, o), this._link(a + 2, i), this.trianglesLen += 3, a;
  }
}
function Wo(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function In(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function Go(n, t, e, s, r, o, i, a) {
  const f = n - i, c = t - a, l = e - i, u = s - a, h = r - i, d = o - a, g = f * f + c * c, p = l * l + u * u, x = h * h + d * d;
  return f * (u * x - p * d) - c * (l * x - p * h) + g * (l * d - u * h) < 0;
}
function Ho(n, t, e, s, r, o) {
  const i = e - n, a = s - t, f = r - n, c = o - t, l = i * i + a * a, u = f * f + c * c, h = 0.5 / (i * c - a * f), d = (c * l - a * u) * h, g = (i * u - f * l) * h;
  return d * d + g * g;
}
function Ko(n, t, e, s, r, o) {
  const i = e - n, a = s - t, f = r - n, c = o - t, l = i * i + a * a, u = f * f + c * c, h = 0.5 / (i * c - a * f), d = n + (c * l - a * u) * h, g = t + (i * u - f * l) * h;
  return { x: d, y: g };
}
function pe(n, t, e, s) {
  if (s - e <= 20)
    for (let r = e + 1; r <= s; r++) {
      const o = n[r], i = t[o];
      let a = r - 1;
      for (; a >= e && t[n[a]] > i; ) n[a + 1] = n[a--];
      n[a + 1] = o;
    }
  else {
    const r = e + s >> 1;
    let o = e + 1, i = s;
    Se(n, r, o), t[n[e]] > t[n[s]] && Se(n, e, s), t[n[o]] > t[n[s]] && Se(n, o, s), t[n[e]] > t[n[o]] && Se(n, e, o);
    const a = n[o], f = t[a];
    for (; ; ) {
      do
        o++;
      while (t[n[o]] < f);
      do
        i--;
      while (t[n[i]] > f);
      if (i < o) break;
      Se(n, o, i);
    }
    n[e + 1] = n[i], n[i] = a, s - o + 1 >= i - e ? (pe(n, t, o, s), pe(n, t, e, i - 1)) : (pe(n, t, e, i - 1), pe(n, t, o, s));
  }
}
function Se(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function Qo(n) {
  return n[0];
}
function Jo(n) {
  return n[1];
}
class Zo {
  bs;
  width;
  constructor(t, e) {
    this.width = t, this.bs = e;
  }
  /** Copy of the underlying bits (for restoring the set later with {@link load}). */
  copyBits() {
    return this.bs.slice();
  }
  /** Replace the contents with bits taken by {@link copyBits} from a set of the same length. */
  load(t) {
    return this.bs.set(t), this;
  }
  /**
   * Add a number to the set.
   *
   * @param idx The number to add. Must be 0 <= idx < len.
   */
  add(t) {
    const e = Math.floor(t / this.width), s = t % this.width;
    return this.bs[e] |= 1 << s, this;
  }
  /**
   * Delete a number from the set.
   *
   * @param idx The number to delete. Must be 0 <= idx < len.
   */
  delete(t) {
    const e = Math.floor(t / this.width), s = t % this.width;
    return this.bs[e] &= ~(1 << s), this;
  }
  /**
   * Add or delete a number in the set, depending on the second argument.
   *
   * @param idx The number to add or delete. Must be 0 <= idx < len.
   * @param val If true, add the number, otherwise delete.
   */
  set(t, e) {
    const s = Math.floor(t / this.width), o = 1 << t % this.width;
    return this.bs[s] ^= (-Number(e) ^ this.bs[s]) & o, e;
  }
  /**
   * Whether the number is in the set.
   *
   * @param idx The number to test. Must be 0 <= idx < len.
   */
  has(t) {
    const e = Math.floor(t / this.width), s = t % this.width;
    return (this.bs[e] & 1 << s) !== 0;
  }
  /**
   * The smallest number in the set that is >= `from`, or -1 if there is none.
   * Cells with no bits set are skipped as a whole.
   *
   * @param from The number to start from. Must be >= 0.
   */
  next(t) {
    const e = this.width, s = this.bs, r = s.length;
    let o = Math.floor(t / e);
    if (o >= r) return -1;
    const i = t % e;
    let a = s[o] >>> i << i;
    for (; ; ) {
      if (a !== 0) return o * e + (31 - Math.clz32(a & -a));
      if (o++, o >= r) return -1;
      a = s[o];
    }
  }
  /**
   * Iterate over the numbers that are in the set.
   */
  forEach(t) {
    const e = this.bs.length;
    for (let s = 0; s < e; s++) {
      let r = 0;
      for (; this.bs[s] && r < this.width; )
        this.bs[s] & 1 << r && t(s * this.width + r), r++;
    }
    return this;
  }
}
class Ss extends Zo {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Dt(n) {
  return n % 3 === 2 ? n - 2 : n + 1;
}
function Ct(n) {
  return n % 3 === 0 ? n + 2 : n - 1;
}
function tn(n, t, e, s, r, o, i, a) {
  const f = ct(n, t, r, o, i, a), c = ct(e, s, r, o, i, a);
  if (f > 0 && c > 0 || f < 0 && c < 0)
    return !1;
  const l = ct(r, o, n, t, e, s), u = ct(i, a, n, t, e, s);
  return l > 0 && u > 0 || l < 0 && u < 0 ? !1 : f === 0 && c === 0 && l === 0 && u === 0 ? !(Math.max(r, i) < Math.min(n, e) || Math.max(n, e) < Math.min(r, i) || Math.max(o, a) < Math.min(t, s) || Math.max(t, s) < Math.min(o, a)) : !0;
}
class ti {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ce extends ti {
  vertMap;
  flips;
  consd;
  /**
   * 全部の辺を調べる掃除（{@link delaunify} の最初の 1 回）が済んでいるか。済んだ後は、
   * 反転で触った辺（`flips` の印がある辺）だけを調べれば Delaunay 性が保たれる。
   * 掃除は制約を 1 本張るとき（`delaunify(true)`）にしか走らないので、制約を 1 本も張っていない網や、
   * 張った制約がすべて初めからある辺だった網は、まだ済んでいない。
   */
  cleaned = !1;
  /**
   * Create a Constrain instance.
   *
   * @param del The triangulation output from Delaunator.
   * @param edges If provided, constrain these edges via constrainAll.
   */
  constructor(t, e) {
    if (!t || typeof t != "object" || !t.triangles || !t.halfedges || !t.coords)
      throw new Error("Expected an object with Delaunator output");
    if (t.triangles.length % 3 || t.halfedges.length !== t.triangles.length || t.coords.length % 2)
      throw new Error("Delaunator output appears inconsistent");
    if (t.triangles.length < 3)
      throw new Error("No edges in triangulation");
    super(t);
    const s = 2 ** 32 - 1, r = t.coords.length >> 1, o = t.triangles.length;
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new Ss(o), this.consd = new Ss(o);
    for (let i = 0; i < o; i++) {
      const a = t.triangles[i];
      this.vertMap[a] === s && this.updateVert(i);
    }
    e && this.constrainAll(e);
  }
  /** 現在の三角網と制約の状態を控える（三角網の配列は複製する）。 */
  snapshot() {
    const { coords: t, hull: e, triangles: s, halfedges: r } = this.del;
    return {
      coords: t,
      hull: e,
      triangles: Uint32Array.from(s),
      halfedges: Int32Array.from(r),
      vertMap: this.vertMap.slice(),
      flips: this.flips.copyBits(),
      consd: this.consd.copyBits(),
      cleaned: this.cleaned
    };
  }
  /** {@link snapshot} で控えた状態を、新しい配列に複製して復元する（控えは何度でも使える）。 */
  static restore(t) {
    const e = new ce({
      coords: t.coords,
      hull: t.hull,
      triangles: t.triangles.slice(),
      halfedges: t.halfedges.slice()
    });
    return e.vertMap.set(t.vertMap), e.flips.load(t.flips), e.consd.load(t.consd), e.cleaned = t.cleaned, e;
  }
  /**
   * Constrain the triangulation such that there is an edge between p1 and p2.
   */
  constrainOne(t, e) {
    const { triangles: s, halfedges: r } = this.del;
    this.assertVertex(t, t, e), this.assertVertex(e, t, e), this.assertInTriangulation(t, t, e), this.assertInTriangulation(e, t, e);
    const o = this.vertMap[t], i = this.maxConstrainSteps();
    let a = 0, f = o;
    do {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = s[f], h = Dt(f);
      if (u === e)
        return this.protect(f);
      const d = Ct(f), g = s[d];
      if (g === e)
        return this.protect(h), h;
      if (this.intersectSegments(t, e, g, u)) {
        f = d;
        break;
      }
      f = r[h];
    } while (f !== -1 && f !== o);
    let c = f, l = -1;
    for (; f !== -1; ) {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = r[f], h = Ct(f), d = Ct(u), g = Dt(u);
      if (u === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(f))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, e, s[f]) || this.isCollinear(t, e, s[u]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        s[f],
        s[u],
        s[h],
        s[d]
      )) {
        if (l === -1 && (l = f), s[d] === e) {
          if (f === l)
            throw new Error("Infinite loop: non-convex quadrilateral");
          f = l, l = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          s[d],
          s[u]
        ))
          f = d;
        else if (this.intersectSegments(
          t,
          e,
          s[g],
          s[d]
        ))
          f = g;
        else if (l === f)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(f), this.intersectSegments(
        t,
        e,
        s[h],
        s[d]
      ) && (l === -1 && (l = h), l === h))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      s[d] === e ? (c = d, f = l, l = -1) : this.intersectSegments(
        t,
        e,
        s[g],
        s[d]
      ) && (f = g);
    }
    return this.protect(c), this.delaunify(!0), this.findEdge(t, e);
  }
  /**
   * Upper bound for the number of steps taken while constraining one edge.
   *
   * A constraint that crosses k edges is resolved in passes over the crossed
   * edges, so the number of steps can grow with k squared (for example when
   * the crossed edges fan out between two bowed rows of points). k is less
   * than the number of half-edges, so the square of that number is never
   * reached by a walk that terminates. The floor keeps tiny meshes away from
   * the limit.
   */
  maxConstrainSteps() {
    const t = this.del.triangles.length;
    return Math.max(t * t, 4096);
  }
  /**
   * Throw unless `vertex` is part of the triangulation. Delaunator leaves out
   * points that coincide with another point, so a valid point id may have no
   * triangle. An edge cannot start or end at such a point.
   */
  assertInTriangulation(t, e, s) {
    if (this.vertMap[t] >= this.del.triangles.length)
      throw new Error(
        `Invalid edge [${e}, ${s}]: vertex ${t} is not part of the triangulation`
      );
  }
  /**
   * Throw unless `vertex` is an id of a point given to Delaunator.
   */
  assertVertex(t, e, s) {
    const r = this.vertMap.length;
    if (!Number.isInteger(t) || t < 0 || t >= r)
      throw new Error(
        `Invalid edge [${String(e)}, ${String(s)}]: vertex ids must be integers from 0 to ${r - 1}`
      );
  }
  /**
   * Fix the Delaunay condition.
   *
   * 最初の 1 回（`deep` で、まだ掃除が済んでいないとき）だけは、制約でない全部の辺を調べる。
   * Delaunator の外接円の判定は浮動小数点なので、厳密な述語での掃除を 1 回は通すため。
   * その後は、反転で触った辺（`flips` の印がある辺）だけを調べる。掃除の後に Delaunay でなくなりうるのは、
   * 反転で触った辺とその周りだけで、{@link flipDiagonal} はそこに印を付けるから、結果は変わらない。
   */
  delaunify(t = !1) {
    const { halfedges: e } = this.del, s = this.flips, r = this.consd, o = e.length;
    let i = 0;
    const a = (c) => {
      if (r.has(c))
        return;
      s.delete(c);
      const l = e[c];
      l !== -1 && (s.delete(l), this.isDelaunay(c) || (this.flipDiagonal(c), i++));
    };
    let f = !(t && this.cleaned);
    do {
      if (i = 0, f)
        for (let c = 0; c < o; c++)
          a(c);
      else
        for (let c = s.next(0); c !== -1 && c < o; c = s.next(c + 1))
          a(c);
      f = !1;
    } while (t && i > 0);
    return t && (this.cleaned = !0), this;
  }
  /**
   * Call constrainOne on each edge.
   */
  constrainAll(t) {
    const e = t.length;
    for (let s = 0; s < e; s++) {
      const r = t[s];
      this.constrainOne(r[0], r[1]);
    }
    return this;
  }
  /**
   * 同じ群に属する点だけでできた三角形を、制約でない辺の反転で解消する（禁止制約）。
   *
   * 群の例: 四辺形の補助頂点の全体、必須エッジごとの端点と中継点。四辺形では角の前後の補助頂点を
   * 結ぶ弦（角と凸包の GCP の間をせき止める辺）が、必須エッジでは途中の点を飛ばす弦（片方の面で
   * 一直線に並び面積 0 になる三角形の辺）が反転される。
   *
   * 反転は、反転後の 2 つの三角形が `planes` のすべての面で、その面の三角網の向き（三角形の向きの
   * 多数決）と同じ向きの、面積 0 でない三角形になるときだけ行う。制約された辺・外周の辺は反転しない。
   * 違反が無くなるか、1 周して反転が起きなくなったら止める。
   *
   * @param groupsOf 点の番号から、その点が属する群の番号の配列（属さなければ空）
   * @param planes 向きを確かめる面の座標（`coords` と同じ並び）。既定は三角網を作った面だけ
   * @returns 反転した数と、解消できずに残った違反の三角形の数
   */
  forbidGroupTriangles(t, e = [this.del.coords]) {
    const { triangles: s, halfedges: r } = this.del, o = s.length / 3, i = (g, p, x) => {
      const S = t(p), b = t(x);
      return t(g).some((k) => S.includes(k) && b.includes(k));
    }, a = (g) => i(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), f = (g, p, x, S) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[x * 2], g[x * 2 + 1], g[S * 2], g[S * 2 + 1])), c = e.map((g) => {
      let p = 0;
      for (let x = 0; x < o; x++) p += f(g, s[x * 3], s[x * 3 + 1], s[x * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), l = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const x = s[g], S = s[Dt(g)], b = s[Ct(g)], k = s[Ct(p)];
      return e.every((m, w) => f(m, b, x, k) === c[w] && f(m, k, S, b) === c[w]);
    };
    let u = 0, h = !0;
    for (; h; ) {
      h = !1;
      for (let g = 0; g < o; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const x = g * 3 + p;
            if (!l(x)) continue;
            const S = r[x], b = s[x], k = s[Dt(x)], m = s[Ct(x)], w = s[Ct(S)];
            if (!(i(m, b, w) && i(w, k, m))) {
              this.protect(this.flipDiagonal(x)), u++, h = !0;
              break;
            }
          }
    }
    let d = 0;
    for (let g = 0; g < o; g++) a(g) && d++;
    return { flips: u, remaining: d };
  }
  /**
   * Whether an edge is constrained.
   */
  isConstrained(t) {
    return this.consd.has(t);
  }
  /**
   * Find the edge that points from p1 -> p2. If there is only an edge from
   * p2 -> p1 (i.e. it is on the hull), returns the negative id of it.
   */
  findEdge(t, e) {
    const s = this.vertMap[e], { triangles: r, halfedges: o } = this.del;
    if (!(s < r.length))
      return 1 / 0;
    let i = s, a, f = 0;
    do {
      if (++f > r.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (r[i] === t)
        return i;
      a = Dt(i), i = o[a];
    } while (i !== -1 && i !== s);
    return r[Dt(a)] === t ? -a : 1 / 0;
  }
  /**
   * Mark an edge as constrained, i.e. should not be touched by `delaunify`.
   */
  protect(t) {
    const e = this.del.halfedges[t], s = this.flips, r = this.consd;
    return s.delete(t), r.add(t), e !== -1 ? (s.delete(e), r.add(e), e) : -t;
  }
  /**
   * Mark an edge as flipped unless constrained.
   */
  markFlip(t) {
    const e = this.del.halfedges, s = this.flips;
    if (this.consd.has(t))
      return !1;
    const o = e[t];
    return o !== -1 && (s.add(t), s.add(o)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.flips, o = this.consd, i = s[t], a = Ct(t), f = Dt(t), c = Ct(i), l = Dt(i), u = s[a], h = s[c];
    if (o.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[c], s[t] = h, r.set(t, r.has(c)) || o.set(t, o.has(c)), h !== -1 && (s[h] = t), s[a] = c, e[i] = e[a], s[i] = u, r.set(i, r.has(a)) || o.set(i, o.has(a)), u !== -1 && (s[u] = i), s[c] = a, this.markFlip(t), this.markFlip(f), this.markFlip(i), this.markFlip(l), r.add(a), o.delete(a), r.add(c), o.delete(c), this.updateVert(t), this.updateVert(f), this.updateVert(i), this.updateVert(l), a;
  }
  /**
   * Whether point p1, p2, and p are collinear.
   */
  isCollinear(t, e, s) {
    const r = this.del.coords;
    return ct(
      r[t * 2],
      r[t * 2 + 1],
      r[e * 2],
      r[e * 2 + 1],
      r[s * 2],
      r[s * 2 + 1]
    ) === 0;
  }
  /**
   * Whether the triangle formed by p1, p2, p3 keeps px outside the circumcircle.
   */
  inCircle(t, e, s, r) {
    const o = this.del.coords;
    return ke(
      o[t * 2],
      o[t * 2 + 1],
      o[e * 2],
      o[e * 2 + 1],
      o[s * 2],
      o[s * 2 + 1],
      o[r * 2],
      o[r * 2 + 1]
    ) < 0;
  }
  /**
   * Whether the triangles sharing edg conform to the Delaunay condition.
   */
  isDelaunay(t) {
    const { triangles: e, halfedges: s } = this.del, r = s[t];
    if (r === -1)
      return !0;
    const o = e[Ct(t)], i = e[t], a = e[Dt(t)], f = e[Ct(r)];
    return !this.inCircle(o, i, a, f);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.vertMap, o = e[t];
    let i = Ct(t), a = s[i];
    for (; a !== -1 && a !== t; )
      i = Ct(a), a = s[i];
    return r[o] = i, i;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, s, r) {
    const o = this.del.coords;
    return t === s || t === r || e === s || e === r ? !1 : tn(
      o[t * 2],
      o[t * 2 + 1],
      o[e * 2],
      o[e * 2 + 1],
      o[s * 2],
      o[s * 2 + 1],
      o[r * 2],
      o[r * 2 + 1]
    );
  }
  static intersectSegments = tn;
}
const Es = 1e12, _s = 500;
function Re(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= Es && Math.abs(e) <= Es;
}
const jn = "pairs of finite numbers with absolute values at most 1e12";
function Wn(n, t) {
  const e = Math.max(n, t);
  return e > _s ? `too many bends (${e} on one side; at most ${_s})` : void 0;
}
function je(n, t, e) {
  return Dn(n, t, e).tin;
}
function Dn(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const o = n.features.map(
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < o.length; p++)
    if (!Re(o[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${jn}`
      );
  let i = r?.snapshot ? ce.restore(r.snapshot) : void 0;
  const a = i ? void 0 : ln.from(o);
  let f = i ? i.del : a, c = 0, l;
  const u = [];
  if (f.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!i) {
      i = new ce(f);
      try {
        i.constrainAll(t);
      } catch (S) {
        if (!s?.allowUnusableBoundary) throw S;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = i.snapshot());
    }
    const p = s ? r?.snapshot ?? i.snapshot() : void 0, x = (S) => {
      const b = ce.restore(p);
      return b.constrainAll(S), b;
    };
    for (const S of s?.hull ?? [])
      try {
        i.constrainOne(S[0], S[1]), u.push(S);
      } catch {
        i = x(u);
      }
    s?.boundary && (l = ei(i, s.boundary), l || (i = x(u))), s && ({ remaining: c } = i.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), c -= l?.size ?? 0), f = i.del;
  }
  const h = [];
  for (let p = 0; p < f.triangles.length; p += 3)
    l?.has(p / 3) || h.push([f.triangles[p], f.triangles[p + 1], f.triangles[p + 2]]);
  const d = ["a", "b", "c"];
  return { tin: bt(
    h.map((p) => {
      const x = {}, S = p.map((b, k) => {
        const m = n.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : x[d[k]] = m.properties[e], v;
      });
      return S[3] = S[0], be([S], x);
    })
  ), remaining: c, hasBoundary: l !== void 0, hull: u };
}
function ei(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, o = (c) => {
    const l = s[c], u = s[Dt(c)];
    return e.get(l) === u || e.get(u) === l;
  }, i = /* @__PURE__ */ new Set(), a = [], f = (c) => {
    const l = Math.floor(c / 3);
    i.has(l) || (i.add(l), a.push(l));
  };
  for (let c = 0; c < r.length; c++)
    r[c] === -1 && !o(c) && f(c);
  for (let c = 0; c < a.length; c++)
    for (let l = a[c] * 3; l < a[c] * 3 + 3; l++) {
      if (!e.has(s[l])) return;
      r[l] !== -1 && !o(l) && f(r[l]);
    }
  return i;
}
function ue(n) {
  const t = /* @__PURE__ */ new Map(), e = [];
  if (n.forEach(([f, c], l) => {
    let u = t.get(f);
    u || t.set(f, u = /* @__PURE__ */ new Set()), !u.has(c) && (u.add(c), e.push({ i: l, x: f, y: c }));
  }), e.length < 3) return [];
  const s = (f, c, l) => ct(f.x, f.y, c.x, c.y, l.x, l.y), r = [...e].sort((f, c) => f.x - c.x || f.y - c.y), o = (f) => {
    const c = [];
    for (const l of f) {
      for (; c.length >= 2 && s(c[c.length - 2], c[c.length - 1], l) <= 0; ) c.pop();
      c.push(l);
    }
    return c.pop(), c;
  }, i = [...o(r), ...o([...r].reverse())];
  if (i.length < 3) return [];
  const a = [];
  for (let f = 0; f < i.length; f++) {
    const c = i[f], l = i[(f + 1) % i.length], u = l.x - c.x, h = l.y - c.y, d = u * u + h * h, g = Math.min(c.x, l.x), p = Math.max(c.x, l.x), x = Math.min(c.y, l.y), S = Math.max(c.y, l.y), b = e.filter(
      (m) => m.x >= g && m.x <= p && m.y >= x && m.y <= S && m !== c && m !== l && s(c, l, m) === 0
    ).map((m) => ({ r: m, t: ((m.x - c.x) * u + (m.y - c.y) * h) / d })).filter(({ t: m }) => m > 0 && m < 1).sort((m, w) => m.t - w.t).map(({ r: m }) => m), k = [c, ...b, l];
    for (let m = 0; m + 1 < k.length; m++) a.push([k[m].i, k[m + 1].i]);
  }
  return a;
}
function _e([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
const ni = 0.7853981633974483, As = -0.16666666666666632, si = 0.00833333333332249, ri = -1984126982985795e-19, oi = 27557313707070068e-22, ii = -25050760253406863e-24, ai = 158969099521155e-24, ci = 0.0416666666666666, fi = -0.001388888888887411, li = 2480158728947673e-20, ui = -27557314351390663e-23, hi = 2087572321298175e-24, di = -11359647557788195e-27, gi = Math.PI / 2, pi = 0.6366197723675814, Tn = 1.5707963267341256, Is = 6077100506506192e-26, Ts = 6077100506303966e-26, Fs = 20222662487959506e-37, mi = 20222662487111665e-37, wi = 84784276603689e-45, un = new Float64Array(1), en = new Uint32Array(un.buffer);
un[0] = 1;
const Ln = en[1] !== 0 ? 1 : 0;
function jt(n) {
  return un[0] = n, en[Ln] & 2147483647;
}
function vi(n) {
  return en[Ln] = n, en[1 - Ln] = 0, un[0];
}
function Fe(n, t, e) {
  if (jt(n) < 1044381696) return n;
  const s = n * n, r = s * n, o = si + s * (ri + s * (oi + s * (ii + s * ai)));
  return e ? n - (s * (0.5 * t - r * o) - t - r * As) : n + r * (As + s * o);
}
function Oe(n, t) {
  const e = jt(n), s = n * n, r = s * (ci + s * (fi + s * (li + s * (ui + s * (hi + s * di)))));
  if (e < 1070805811) return 1 - (0.5 * s - (s * r - n * t));
  const o = e > 1072234496 ? 0.28125 : vi(e - 2097152), i = 0.5 * s - o;
  return 1 - o - (i - (s * r - n * t));
}
let kt = 0, $t = 0;
function Os(n, t) {
  kt = n - t, $t = n - kt - t;
}
const Ns = (n) => jt(n) >> 20 & 2047;
function Or(n) {
  const t = jt(n), e = Math.abs(n);
  let s;
  if (t < 1073928572)
    s = 1, t !== 1073291771 ? Os(e - Tn, Is) : Os(e - Tn - Ts, Fs);
  else {
    s = Math.floor(e * pi + 0.5);
    let r = e - s * Tn, o = s * Is;
    kt = r - o;
    const i = t >> 20;
    if (!(s < 32 && t !== jt(s * gi)) && i - Ns(kt) > 16) {
      let f = r;
      o = s * Ts, r = f - o, o = s * Fs - (f - r - o), kt = r - o, i - Ns(kt) > 49 && (f = r, o = s * mi, r = f - o, o = s * wi - (f - r - o), kt = r - o);
    }
    $t = r - kt - o;
  }
  return n > 0 ? s : (kt = -kt, $t = -$t, -s);
}
const Nr = 823549;
function nn(n) {
  if (!(Math.abs(n) <= Nr)) return Math.sin(n);
  if (jt(n) <= 1072243195) return Fe(n, 0, !1);
  switch (Or(n) & 3) {
    case 0:
      return Fe(kt, $t, !0);
    case 1:
      return Oe(kt, $t);
    case 2:
      return -Fe(kt, $t, !0);
    default:
      return -Oe(kt, $t);
  }
}
function sn(n) {
  if (!(Math.abs(n) <= Nr)) return Math.cos(n);
  const t = jt(n);
  if (t <= 1072243195) return t < 1044381696 ? 1 : Oe(n, 0);
  switch (Or(n) & 3) {
    case 0:
      return Oe(kt, $t);
    case 1:
      return -Fe(kt, $t, !0);
    case 2:
      return -Oe(kt, $t);
    default:
      return Fe(kt, $t, !0);
  }
}
const Rs = [0.4636476090008061, ni, 0.982793723247329, 1.5707963267948966], Bs = [
  22698777452961687e-33,
  3061616997868383e-32,
  13903311031230998e-33,
  6123233995736766e-32
], bi = 0.3333333333333293, yi = -0.19999999999876483, xi = 0.14285714272503466, ki = -0.11111110405462356, Mi = 0.09090887133436507, Si = -0.0769187620504483, Ei = 0.06661073137387531, _i = -0.058335701337905735, Ai = 0.049768779946159324, Ii = -0.036531572744216916, Ti = 0.016285820115365782;
function Fi(n) {
  const t = jt(n);
  if (t >= 1141899264) return Rs[3] + Bs[3];
  let e = -1;
  if (t < 1071382528) {
    if (t < 1044381696) return n;
  } else t < 1072037888 ? (e = 0, n = (2 * n - 1) / (2 + n)) : t < 1072889856 ? (e = 1, n = (n - 1) / (n + 1)) : t < 1073971200 ? (e = 2, n = (n - 1.5) / (1 + 1.5 * n)) : (e = 3, n = -1 / n);
  const s = n * n, r = s * s, o = s * (bi + r * (xi + r * (Mi + r * (Ei + r * (Ai + r * Ti))))), i = r * (yi + r * (ki + r * (Si + r * (_i + r * Ii))));
  return e < 0 ? n - n * (o + i) : Rs[e] - (n * (o + i) - Bs[e] - n);
}
const Cs = 12246467991473532e-32;
function Et(n, t) {
  if (n === 0 || t === 0 || !Number.isFinite(t) || !Number.isFinite(n)) return Math.atan2(n, t);
  const e = jt(n) - jt(t) >> 20;
  let s;
  return e > 60 ? n > 0 ? Math.PI / 2 : -Math.PI / 2 : (e < -60 && t < 0 ? s = 0 : s = Fi(Math.abs(n / t)), t > 0 ? n > 0 ? s : -s : n > 0 ? Math.PI - (s - Cs) : s - Cs - Math.PI);
}
function Yt(n, t, e) {
  return le(n, { target: { geom: t, index: e } });
}
function ne(n) {
  return le(n.properties.target.geom, {
    target: {
      geom: n.geometry.coordinates,
      index: n.properties.target.index
    }
  });
}
function Ps(n, t) {
  const e = n.length, s = t.geometry.coordinates;
  return Array.from({ length: e }, (r, o) => o).map((r) => {
    const o = (r + 1) % e, i = n[r], a = n[o], f = i.geometry.coordinates, c = Et(
      f[0] - s[0],
      f[1] - s[1]
    ), l = [t, i, a, t].map(
      (d) => d.geometry.coordinates
    ), u = {
      a: {
        geom: t.properties.target.geom,
        index: t.properties.target.index
      },
      b: {
        geom: i.properties.target.geom,
        index: i.properties.target.index
      },
      c: {
        geom: a.properties.target.geom,
        index: a.properties.target.index
      }
    }, h = bt([
      be([l], u)
    ]);
    return [c, h];
  }).reduce(
    (r, o) => (r[0].push(o[0]), r[1].push(o[1]), r),
    [[], []]
  );
}
const Gn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Oi(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function Ds(n, t, e) {
  return Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
}
function me(n, t = -1, e) {
  let s = 0;
  for (const r of n.features) {
    const { a: o, b: i, c: a } = r.properties;
    if (![o, i, a].some(
      ({ index: h }) => typeof h == "string" && h.startsWith("b")
    ) || e && [o, i, a].some(({ index: h }) => e(h))) continue;
    const [f, c, l] = r.geometry.coordinates[0];
    Ds(f, c, l) * Ds(o.geom, i.geom, a.geom) * t <= 0 && s++;
  }
  return s;
}
function ye(n, t, e) {
  if (n.some(([i, a]) => i === t[0] && a === t[1])) return !1;
  const s = n.map(
    ([i, a]) => Et(a - t[1], i - t[0])
  ), r = 2 * Math.PI;
  let o = 0;
  for (let i = 0; i < s.length; i++) {
    const f = (e * (s[(i + 1) % s.length] - s[i]) + r) % r;
    if (!(f > 0 && f < Math.PI)) return !1;
    o += f;
  }
  return Math.abs(o - r) < 1e-6;
}
function Ni(n, t) {
  const e = new Set(
    t.forw.map(({ geometry: r }) => String(r.coordinates))
  ), s = new Set(
    t.bakw.map(({ geometry: r }) => String(r.coordinates))
  );
  return n.filter(({ forw: r, bakw: o }) => {
    const i = String(r), a = String(o);
    return e.has(i) || s.has(a) ? !1 : (e.add(i), s.add(a), !0);
  });
}
function Ls(n, t, e, s, r, o = /* @__PURE__ */ new Set(), i, a) {
  const { minx: f, maxx: c, miny: l, maxy: u, centroid: h } = n, d = c - f, g = u - l, p = e.forw.length, x = Array.from({ length: p }, () => []);
  let S = 1;
  for (const [M, y] of e.edges)
    M < s && x[M].push(S), x[y].push(S), y < s && S++;
  const b = (M) => M.slice(0, p).map(({ geometry: y }) => y.coordinates), k = ue(b(e.forw)), m = {
    forw: k.filter((M) => !o.has(_e(M))),
    bakw: ue(b(e.bakw))
  }, w = [0], v = (M) => M >= p ? w : x[M];
  let E;
  for (const M of Gn) {
    const y = i?.get(M) ?? { forwReuse: {} };
    i?.set(M, y);
    const T = y.vertices ?? (y.vertices = Ni(
      t(
        {
          ...n,
          minx: f - M * d,
          maxx: c + M * d,
          miny: l - M * g,
          maxy: u + M * g
        },
        !0
      ),
      e
    ));
    if (r && (T.length < 4 || !T.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const O = T.map(
      ({ forw: X, bakw: G }, K) => Yt(X, G, `b${K}`)
    ), R = bt([...e.forw, ...O]), B = bt([
      ...e.bakw,
      ...O.map(ne)
    ]), I = [R, B].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [G, K]
            }
          }) => [G, K]
        )
      )
    ), A = r !== void 0 || ye(
      T.map((X) => X.forw),
      h.forw,
      -1
    ) && ye(
      T.map((X) => X.bakw),
      h.bakw,
      1
    ) ? T.map((X, G) => [
      p + G,
      p + (G + 1) % T.length
    ]) : void 0, N = { groupsOf: v, planes: I, boundary: A, allowUnusableBoundary: r !== void 0 }, C = r?.orientation ?? -1, V = Dn(
      R,
      e.edges,
      "target",
      { ...N, hull: m.forw },
      y.forwReuse
    ), F = y.geographic ?? (y.geographic = (() => {
      const X = Dn(B, e.edges, "target", {
        ...N,
        hull: m.bakw
      });
      return { built: X, flips: me(X.tin, C) };
    })()), D = F.built, L = V.tin, $ = {
      ...D.tin,
      features: [...D.tin.features]
    }, q = me(L, C) + F.flips, U = {
      vertices: T,
      forw: L,
      bakw: $,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: q,
        remainingForbiddenTriangles: V.remaining + D.remaining
      },
      hasMapBoundary: V.hasBoundary,
      hasBoundary: V.hasBoundary && D.hasBoundary,
      forwHull: { all: k, applied: V.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if ((a ? me(L, C, a) + me(D.tin, C, a) : q) === 0 && U.hasBoundary)
      return U;
    Oi(U, E) && (E = U);
  }
  return E;
}
const Ri = 1 / 256, $s = 1e-9;
function Bi(n, t) {
  const e = [[], [], [], []], s = [];
  return Object.keys(n).forEach((r) => {
    const o = n[r], i = o.forw, a = o.bakw, f = [
      i[0] - t.forw[0],
      i[1] - t.forw[1]
    ], c = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], l = { forw: f, bakw: c };
    if (s.push(l), f[0] === 0 || f[1] === 0)
      return;
    let u = 0;
    f[0] > 0 && (u += 1), f[1] > 0 && (u += 2), e[u].push(l);
  }), { perQuad: e, aggregate: s };
}
function Rr(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: o, bakw: i } = r, a = Math.hypot(o[0], o[1]), f = Math.hypot(i[0], i[1]);
    if (f === 0) return;
    const c = a / f, l = Et(o[0], o[1]) - Et(i[0], i[1]);
    t = Math.min(t, c), e += sn(l), s += nn(l);
  }), isFinite(t) ? [t, Et(s, e)] : [1, 0];
}
const Ci = 0.6, Pi = 3, Di = 0.5;
function Li(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += i[0] * i[0] + i[1] * i[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Di)))
    return [Math.hypot(t, e) / s, Et(e, t)];
}
function $i(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Ci * e);
  return Li(s.length >= Pi ? s : n) ?? Rr(n);
}
function Vi(n, t, e, s) {
  const { perQuad: r, aggregate: o } = Bi(n, t), i = r.every((l) => l.length > 0), a = e === "birdeye" ? i ? r : [o] : [o], f = s === "farLsq" ? $i : Rr, c = a.map((l) => f(l));
  return c.length === 1 ? [c[0], c[0], c[0], c[0]] : c;
}
function zi(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function Ui(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], o = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], i = Et(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + o * nn(i),
    t.bakw[1] - o * sn(i)
  ];
}
function Xi(n, t, e, s) {
  const r = t[0] - n[0], o = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = s[0] - e[0], a = s[1] - e[1], f = e[0] - n[0], c = e[1] - n[1], l = r * a - o * i;
  if (Math.abs(l) < 1e-12) return null;
  const u = (f * a - c * i) / l, h = (f * o - c * r) / l;
  return u <= 1e-10 || h < -1e-10 || h > 1 + 1e-10 ? null : { t: u, point: [n[0] + u * r, n[1] + u * o] };
}
function qi(n, t, e) {
  const s = e.length;
  let r = -1 / 0, o = null;
  for (let i = 0; i < s; i++) {
    const a = (i + 1) % s, f = Xi(
      n,
      t,
      e[i].bakw,
      e[a].bakw
    );
    f && f.t > r && (r = f.t, o = f.point);
  }
  return o;
}
function rn(n, t) {
  return Math.floor($n(n, t) / 10) % 36;
}
function $n(n, t) {
  const s = Et(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function Vs(n, t, e, s, r, o) {
  const i = t[0] - n[0], a = t[1] - n[1];
  if (i === 0 && a === 0) return null;
  const f = [];
  if (i !== 0)
    for (const l of [e, s]) {
      const u = (l - n[0]) / i;
      if (u > 0) {
        const h = n[1] + u * a;
        h >= r && h <= o && f.push({ t: u, x: l, y: h });
      }
    }
  if (a !== 0)
    for (const l of [r, o]) {
      const u = (l - n[1]) / a;
      if (u > 0) {
        const h = n[0] + u * i;
        h >= e && h <= s && f.push({ t: u, x: h, y: l });
      }
    }
  if (f.length === 0) return null;
  f.sort((l, u) => l.t - u.t);
  const c = f[0];
  return [c.x, c.y];
}
function Yi(n, t, e, s) {
  const r = n[0], o = n[1], i = t[0], a = t[1], f = e[0], c = e[1], l = s[0], u = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(f) && Number.isFinite(c) && Number.isFinite(l) && Number.isFinite(u)) || r === f || r === l || i === f || i === l || r === i && o === a || f === l && c === u) {
    const D = No(os([n, t]), os([e, s]));
    return D.features.length > 0 && D.features[0].geometry ? D.features[0].geometry.coordinates : null;
  }
  const h = r > i || r === i && o > a, d = h ? i : r, g = h ? a : o, p = h ? r : i, x = h ? o : a, S = f > l || f === l && c > u, b = S ? l : f, k = S ? u : c, m = S ? f : l, w = S ? c : u;
  let v, E, M, y, T, O, R, B;
  if (d < b) {
    if (p < b) return null;
    v = b, E = k, M = m, y = w, T = d, O = g, R = p, B = x;
  } else {
    if (m < d) return null;
    v = d, E = g, M = p, y = x, T = b, O = k, R = m, B = w;
  }
  const I = ct(v, E, M, y, T, O), _ = ct(v, E, M, y, R, B);
  if (I > 0 && _ > 0 || I < 0 && _ < 0) return null;
  const A = (B - O) * (M - v) - (R - T) * (y - E), N = (R - T) * (E - O) - (B - O) * (v - T), C = (M - v) * (E - O) - (y - E) * (v - T);
  if (A === 0) return null;
  const V = N / A, F = C / A;
  return V >= 0 && V <= 1 && F >= 0 && F <= 1 ? [v + V * (M - v), E + V * (y - E)] : null;
}
function zs(n, t, e, s = 0) {
  const r = n.length, o = new Array(r).fill(1), i = new Array(r).fill(!1);
  for (const a of t)
    for (let f = 0; f < r; f++) {
      const c = (f + 1) % r, l = Yi(
        n[f].bakw,
        n[c].bakw,
        e.bakw,
        a.bakw
      );
      if (l) {
        const u = Math.sqrt(
          Math.pow(a.bakw[0] - e.bakw[0], 2) + Math.pow(a.bakw[1] - e.bakw[1], 2)
        ), h = Math.sqrt(
          Math.pow(l[0] - e.bakw[0], 2) + Math.pow(l[1] - e.bakw[1], 2)
        ), d = u / h;
        d > o[f] && (o[f] = d), d > o[c] && (o[c] = d), i[f] = !0, i[c] = !0;
      }
    }
  n.forEach((a, f) => {
    const c = s > 0 && i[f] ? o[f] * (1 + s) : o[f];
    a.bakw = [
      (a.bakw[0] - e.bakw[0]) * c + e.bakw[0],
      (a.bakw[1] - e.bakw[1]) * c + e.bakw[1]
    ];
  });
}
function Hn(n, t, e, s, r) {
  const { convexBuf: o, centroid: i, allGcps: a, minx: f, maxx: c, miny: l, maxy: u } = n, h = r ? void 0 : Vi(o, i, t, s), g = [
    [f, l],
    [c, l],
    [c, u],
    [f, u]
  ].map((M) => ({
    forw: M,
    bakw: r ? r(M) : Ui(
      M,
      i,
      h[zi(M, i.forw)]
    )
  }));
  if (g.sort(
    (M, y) => Et(M.forw[0] - i.forw[0], M.forw[1] - i.forw[1]) - Et(y.forw[0] - i.forw[0], y.forw[1] - i.forw[1])
  ), r || zs(g, a, i, n.clearance ? Ri : 0), !e || n.ring?.cornersOnly) return g;
  const p = 4, x = g.map(
    (M) => Et(M.forw[0] - i.forw[0], M.forw[1] - i.forw[1])
  ), S = g.map(
    (M) => Et(
      M.bakw[0] - i.bakw[0],
      -(M.bakw[1] - i.bakw[1])
    )
  );
  function b(M) {
    for (let y = 0; y < p; y++) {
      const T = (y + 1) % p, O = x[y], R = y < p - 1 ? x[T] : x[T] + 2 * Math.PI;
      let B = M;
      for (; B < O; ) B += 2 * Math.PI;
      for (; B >= O + 2 * Math.PI; ) B -= 2 * Math.PI;
      if (B >= O && B < R)
        return { i: y, j: T, frac: (B - O) / (R - O) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function k(M) {
    const { i: y, j: T, frac: O } = b(M), R = S[y];
    let I = S[T] - R;
    for (; I > Math.PI; ) I -= 2 * Math.PI;
    for (; I < -Math.PI; ) I += 2 * Math.PI;
    return R + O * I;
  }
  const m = new Set(
    g.map(
      (M) => Math.floor($n(M.forw, i.forw) / 10) % 36
    )
  ), w = a.map((M) => ({
    forw: M.forw,
    bakw: M.bakw,
    angleDeg: $n(M.forw, i.forw),
    forwDist: Math.hypot(M.forw[0] - i.forw[0], M.forw[1] - i.forw[1])
  })), v = [];
  for (let M = 0; M < 36; M++) {
    if (m.has(M) || n.ring?.skipBins?.has(M)) continue;
    const y = M * 10, T = w.filter((F) => {
      if (F.forwDist === 0) return !1;
      const D = ((F.angleDeg - y) % 360 + 360) % 360;
      return D < 10 + $s || D > 360 - $s;
    });
    let O = null;
    if (T.length > 0) {
      const F = T.reduce((D, L) => L.forwDist > D.forwDist ? L : D);
      O = Vs(i.forw, F.forw, f, c, l, u);
    }
    if (!O) {
      const F = (y + 5) % 360 * (Math.PI / 180), D = [
        i.forw[0] + nn(F),
        i.forw[1] + sn(F)
      ];
      O = Vs(i.forw, D, f, c, l, u);
    }
    if (!O) continue;
    const [R, B] = O, I = 1e-9 * Math.max(c - f, u - l);
    if ([...g, ...v].some(
      (F) => Math.abs(F.forw[0] - R) <= I && Math.abs(F.forw[1] - B) <= I
    )) continue;
    if (r) {
      v.push({ forw: O, bakw: r(O) });
      continue;
    }
    const _ = [O[0] - i.forw[0], O[1] - i.forw[1]], A = Et(_[0], _[1]), N = k(A), C = [
      i.bakw[0] + nn(N),
      i.bakw[1] - sn(N)
    ], V = qi(i.bakw, C, g);
    V && v.push({ forw: O, bakw: V });
  }
  const E = [...g, ...v];
  return E.sort(
    (M, y) => Et(M.forw[0] - i.forw[0], M.forw[1] - i.forw[1]) - Et(y.forw[0] - i.forw[0], y.forw[1] - i.forw[1])
  ), r || zs(E, a, i), E;
}
function Br(n, t = !1) {
  return Hn(n, "plain", t, t ? "farLsq" : "min");
}
function Cr(n, t = !1) {
  return Hn(n, "birdeye", t, "min");
}
function Pr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Hn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const o = `${s}:${r}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
function Dr(n, t, e) {
  const s = n.map((a, f) => f).sort((a, f) => n[a].minx - n[f].minx), r = s.length, o = s.map((a) => t(a)), i = new Int32Array(r + 1);
  i[r] = r;
  for (let a = r - 1; a >= 0; a--) i[a] = o[a] ? a : i[a + 1];
  for (let a = 0; a < r; a++) {
    const f = n[s[a]];
    if (f.sign === 0) continue;
    const c = o[a];
    for (let l = c ? a + 1 : i[a + 1]; l < r; l = c ? l + 1 : i[l + 1]) {
      const u = n[s[l]];
      if (u.minx >= f.maxx) break;
      u.sign === 0 || u.miny >= f.maxy || f.miny >= u.maxy || e(s[a], s[l]);
    }
  }
}
const Us = (n) => typeof n == "string" && n.startsWith("b");
function ji(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((f) => s.sign * ct(i[0], i[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Wi(n) {
  const t = n.features.map((i) => {
    const { a, b: f, c } = i.properties, l = [a.geom, f.geom, c.geom], u = i.geometry.coordinates[0].slice(0, 3), h = l.map(([x]) => x), d = l.map(([, x]) => x), g = Math.sign(ct(u[0][0], u[0][1], u[1][0], u[1][1], u[2][0], u[2][1])), p = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [a.index, f.index, c.index],
      f: u,
      g: l,
      sign: p,
      ratio: g * p,
      aux: [a.index, f.index, c.index].some(Us),
      minx: Math.min(...h),
      maxx: Math.max(...h),
      miny: Math.min(...d),
      maxy: Math.max(...d)
    };
  }), e = t.map((i) => i.ratio), s = e.reduce((i, a) => i + a, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((i, a) => {
    i.aux && (e[a] === 0 || e[a] !== s) && r.add(a);
  }), Dr(t, (i) => t[i].aux, (i, a) => {
    ji(t[i], t[a]) && (r.add(i), r.add(a));
  });
  const o = /* @__PURE__ */ new Map();
  for (const i of r)
    t[i].ids.forEach((a, f) => {
      Us(a) && o.set(String(a), t[i].f[f]);
    });
  return [...o.values()];
}
function sf(n) {
  return Ze(n, 1 / 0);
}
const Xs = 1e5, Gi = 16;
function Ze(n, t) {
  return Ji(n), Qi(n) ? [] : Hi(n, t);
}
function Hi(n, t) {
  return new Zi(n).findSegmentIntersections(t).map(
    (r) => le([r.x, r.y])
  );
}
const Ki = 1 << 24;
function Qi(n) {
  const t = /* @__PURE__ */ new Map(), e = [], s = [], r = (_, A) => {
    let N = t.get(_);
    N || t.set(_, N = /* @__PURE__ */ new Map());
    let C = N.get(A);
    return C === void 0 && (C = e.length, N.set(A, C), e.push(_), s.push(A)), C;
  };
  let o = 0;
  for (const _ of n) o += _ ? _.length : 0;
  const i = o + 1, a = /* @__PURE__ */ new Set(), f = [], c = [];
  for (const _ of n) {
    const A = _ ? _.length : 0;
    if (A < 2) continue;
    let N = r(_[0][0], _[0][1]);
    for (let C = 1; C < A; C++) {
      const V = r(_[C][0], _[C][1]), F = N < V ? N * i + V : V * i + N;
      a.has(F) || (a.add(F), e[N] > e[V] ? (f.push(V), c.push(N)) : (f.push(N), c.push(V))), N = V;
    }
  }
  const l = f.length;
  if (l < 2) return !0;
  const u = new Float64Array(l), h = new Float64Array(l), d = new Float64Array(l), g = new Float64Array(l), p = new Float64Array(l), x = new Float64Array(l);
  let S = 1 / 0, b = -1 / 0, k = 0;
  for (let _ = 0; _ < l; _++)
    u[_] = e[f[_]], h[_] = s[f[_]], d[_] = e[c[_]], g[_] = s[c[_]], p[_] = Math.min(h[_], g[_]), x[_] = Math.max(h[_], g[_]), p[_] < S && (S = p[_]), x[_] > b && (b = x[_]), k += x[_] - p[_];
  const m = b - S, w = Lr(m, k / l);
  if (!(w <= Ki)) return !1;
  const v = Math.min(w, l), E = $r(v, S, m), M = new Int32Array(l), y = new Int32Array(l), T = new Uint32Array(v);
  for (let _ = 0; _ < l; _++) {
    M[_] = E(p[_]), y[_] = E(x[_]);
    for (let A = M[_]; A <= y[_]; A++) T[A]++;
  }
  const O = new Uint32Array(v + 1);
  for (let _ = 0; _ < v; _++) O[_ + 1] = O[_] + T[_];
  const R = new Uint32Array(l);
  for (let _ = 0; _ < l; _++) R[_] = _;
  R.sort((_, A) => u[_] - u[A]);
  const B = new Uint32Array(O[v]), I = O.slice(0, v);
  for (let _ = 0; _ < l; _++) {
    const A = R[_];
    for (let N = M[A]; N <= y[A]; N++) B[I[N]++] = A;
  }
  for (let _ = 0; _ < v; _++) {
    const A = O[_ + 1];
    for (let N = O[_]; N < A; N++) {
      const C = B[N], V = d[C], F = p[C], D = x[C];
      for (let L = N + 1; L < A; L++) {
        const $ = B[L];
        if (V < u[$]) break;
        if (!(D < p[$] || x[$] < F) && Vr(
          u[C],
          h[C],
          d[C],
          g[C],
          u[$],
          h[$],
          d[$],
          g[$]
        ))
          return !1;
      }
    }
  }
  return !0;
}
function Ji(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    Be(s) || fe(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, o = s.length; r < o; r++) {
      const i = s[r];
      (!Be(i) || !Number.isFinite(i[0]) || !Number.isFinite(i[1])) && fe(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(i)}`
      );
    }
  }
}
class Zi {
  /**
   * 座標データの配列
   * _xx, _yy: Float64Array形式で座標を保持
   * _ii: 各線分の開始インデックス
   * _nn: 各線分の頂点数
   */
  _xx;
  _yy;
  // coordinates data
  _ii;
  _nn;
  // indexes, sizes
  _zz = null;
  _zlimit = 0;
  // simplification
  _bb = null;
  _allBounds = null;
  // bounding boxes
  _arcIter = null;
  _filteredArcIter = null;
  // path iterators
  buf;
  /**
   * 線分群からArcCollectionを初期化
   * @param coords - 線分群の座標配列
   */
  constructor(t) {
    this.initArcs(t);
  }
  initArcs(t) {
    const e = [], s = [], r = t.map((o) => {
      const i = o ? o.length : 0;
      for (let a = 0; a < i; a++)
        e.push(o[a][0]), s.push(o[a][1]);
      return i;
    });
    this.initXYData(r, e, s);
  }
  initXYData(t, e, s) {
    const r = t.length;
    this._xx = new Float64Array(e), this._yy = new Float64Array(s), this._nn = new Uint32Array(t), this._zz = null, this._zlimit = 0, this._filteredArcIter = null, this._ii = new Uint32Array(r);
    let o = 0;
    for (let i = 0; i < r; i++)
      this._ii[i] = o, o += t[i];
    (o != this._xx.length || this._xx.length != this._yy.length) && fe("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new wa(this._xx, this._yy);
  }
  initBounds() {
    const t = this.calcArcBounds_(this._xx, this._yy, this._nn);
    this._bb = t.bb, this._allBounds = t.bounds;
  }
  /**
   * データの境界を計算
   * @returns バウンディングボックス情報
   */
  calcArcBounds_(t, e, s) {
    const r = s.length, o = new Float64Array(r * 4), i = new Ce();
    let a = 0, f, c, l;
    for (let u = 0; u < r; u++)
      f = s[u], f > 0 && (c = u * 4, l = va(t, e, a, f), o[c++] = l[0], o[c++] = l[1], o[c++] = l[2], o[c] = l[3], a += f, i.mergeBounds(l));
    return {
      bb: o,
      bounds: i
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new Ce();
  }
  // @cb function(i, j, xx, yy)
  forEachSegment(t) {
    let e = 0;
    for (let s = 0, r = this.size(); s < r; s++)
      e += this.forEachArcSegment(s, t);
    return e;
  }
  size() {
    return this._ii && this._ii.length || 0;
  }
  // @cb function(i, j, xx, yy)
  forEachArcSegment(t, e) {
    const s = t >= 0, r = s ? t : ~t, o = this.getRetainedInterval(), i = this._nn[r], a = s ? 1 : -1;
    let f = s ? this._ii[r] : this._ii[r] + i - 1, c = f, l = 0;
    for (let u = 1; u < i; u++)
      c += a, (o === 0 || this._zz[c] >= o) && (e(f, c, this._xx, this._yy), f = c, l++);
    return l;
  }
  getRetainedInterval() {
    return this._zlimit;
  }
  // Give access to raw data arrays...
  getVertexData() {
    return {
      xx: this._xx,
      yy: this._yy,
      zz: this._zz,
      bb: this._bb,
      nn: this._nn,
      ii: this._ii
    };
  }
  getUint32Array(t) {
    const e = t * 4;
    return (!this.buf || this.buf.byteLength < e) && (this.buf = new ArrayBuffer(e)), new Uint32Array(this.buf, 0, t);
  }
  // Return average magnitudes of dx, dy (with simplification)
  getAvgSegment2() {
    let t = 0, e = 0;
    const s = this.forEachSegment(
      (r, o, i, a) => {
        t += Math.abs(i[r] - i[o]), e += Math.abs(a[r] - a[o]);
      }
    );
    return [t / s || 0, e / s || 0];
  }
  /**
   * 交差判定のためのストライプ数を計算
   * 線分の平均長さに基づいて最適な分割数を決定
   */
  calcSegmentIntersectionStripeCount() {
    return Lr(
      this.getBounds().height(),
      this.getAvgSegment2()[1]
    );
  }
  /**
   * 線分の交差を検出
   * ストライプ分割による効率的な判定を実装
   *
   * @param limit - 返す交差点の件数の上限（同じ位置の交差は 1 件に数える）
   * @returns 検出された交差点の配列（同じ位置の重複なし）
   */
  findSegmentIntersections(t = 1 / 0) {
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, o = this.calcSegmentIntersectionStripeCount(), i = new Uint32Array(o), a = $r(o, s, r), f = o + 1;
    let c;
    this.forEachSegment(
      (k, m, w, v) => {
        let E = a(v[k]);
        const M = a(v[m]);
        let y = 0;
        for (; i[E] = i[E] + 2, E != M; )
          y++, y > f && fe(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${E}`,
            `s2=${M}`
          ), E += M > E ? 1 : -1;
      }
    );
    const l = this.getUint32Array(na(i));
    let u = 0;
    const h = [];
    sa(i, (k) => {
      const m = u;
      u += k, h.push(l.subarray(m, u));
    }), ra(i, 0), this.forEachSegment(
      (k, m, w, v) => {
        let E = a(v[k]);
        const M = a(v[m]);
        let y, T, O = 0;
        for (; y = i[E], i[E] = y + 2, T = h[E], T[y] = k, T[y + 1] = m, E != M; )
          O++, O > f && fe(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${E}`,
            `s2=${M}`
          ), E += M > E ? 1 : -1;
      }
    );
    const d = this.getVertexData(), g = t * Gi;
    let p = 0;
    const x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), b = (k) => {
      p++;
      const m = ma(k);
      return x.has(m) || (x.add(m), S.set(`${k.x}:${k.y}`, k)), S.size >= t || p >= g;
    };
    if (d.xx && d.yy)
      for (c = 0; c < o && !oa(h[c], d.xx, d.yy, b); c++)
        ;
    return Array.from(S.values());
  }
}
function Lr(n, t) {
  let e = 1;
  return t > 0 && n > 0 && (e = Math.ceil(n / t / 20)), e || 1;
}
function $r(n, t, e) {
  return n > 1 ? (s) => Math.floor((n - 1) * (s - t) / e) : () => 0;
}
function fe(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Be(n) {
  return n ? ea(n) ? !0 : ta(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function ta(n) {
  return n != null && n.toString === String.prototype.toString;
}
function ea(n) {
  return Array.isArray(n);
}
function na(n, t) {
  Be(n) || fe("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, o = n.length; r < o; r++)
    s = n[r], s && (e += s);
  return e;
}
function sa(n, t, e) {
  if (!Be(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function ra(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function oa(n, t, e, s) {
  const r = n.length - 2;
  let o, i, a, f, c, l, u, h, d, g, p, x, S, b, k, m, w;
  for (da(t, n), m = 0; m < r; ) {
    for (o = n[m], i = n[m + 1], c = t[o], l = t[i], d = e[o], g = e[i], w = m; w < r && (w += 2, a = n[w], u = t[a], !(l < u)); ) {
      if (p = e[a], f = n[w + 1], h = t[f], x = e[f], d >= p) {
        if (d > x && g > p && g > x) continue;
      } else if (d < x && g < p && g < x) continue;
      if (!(o == a || o == f || i == a || i == f) && (S = Vr(
        c,
        d,
        l,
        g,
        u,
        p,
        h,
        x
      ), S && (b = [o, i], k = [a, f], s(js(S, b, k, t, e)) || S.length == 4 && s(js(S.slice(2), b, k, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Vr(n, t, e, s, r, o, i, a) {
  if (qs(n, t, e, s, r, o, i, a) && Kn(e - n, s - t, i - r, a - o) !== 0)
    return null;
  const f = ia(n, t, e, s, r, o, i, a);
  let c = null;
  return f && (c = aa(n, t, e, s, r, o, i, a), c ? qs(n, t, e, s, r, o, i, a) && (c = null) : c = ha(n, t, e, s, r, o, i, a)), c;
}
function ia(n, t, e, s, r, o, i, a) {
  return Ae(n, t, e, s, r, o) * Ae(n, t, e, s, i, a) <= 0 && Ae(r, o, i, a, n, t) * Ae(r, o, i, a, e, s) <= 0;
}
function Ae(n, t, e, s, r, o) {
  return Kn(n - r, t - o, e - r, s - o);
}
function Kn(n, t, e, s) {
  return n * s - t * e;
}
function aa(n, t, e, s, r, o, i, a) {
  let f = We(n, t, e, s, r, o, i, a), c;
  return f && (c = fa(f[0], f[1], n, t, e, s, r, o, i, a), c == 1 ? f = We(e, s, n, t, r, o, i, a) : c == 2 ? f = We(r, o, i, a, n, t, e, s) : c == 3 && (f = We(i, a, r, o, n, t, e, s))), f && ua(f, n, t, e, s, r, o, i, a), f;
}
function We(n, t, e, s, r, o, i, a) {
  const f = Kn(e - n, s - t, i - r, a - o), c = 1e-18;
  let l;
  if (f === 0) return null;
  const u = Ae(r, o, i, a, n, t) / f;
  return f <= c && f >= -c ? l = ca(n, t, e, s, r, o, i, a) : l = [n + u * (e - n), t + u * (s - t)], l;
}
function ca(n, t, e, s, r, o, i, a) {
  let f = null;
  return !Wt(n, r, i) && !Wt(t, o, a) ? f = [n, t] : !Wt(e, r, i) && !Wt(s, o, a) ? f = [e, s] : !Wt(r, n, e) && !Wt(o, t, s) ? f = [r, o] : !Wt(i, n, e) && !Wt(a, t, s) && (f = [i, a]), f;
}
function Wt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function fa(n, t, ...e) {
  let s = -1, r = 1 / 0, o;
  for (let i = 0, a = 0, f = e.length; a < f; i++, a += 2)
    o = la(n, t, e[a], e[a + 1]), o < r && (r = o, s = i);
  return s;
}
function la(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function ua(n, t, e, s, r, o, i, a, f) {
  let c = n[0], l = n[1];
  c = Ge(c, t, s), c = Ge(c, o, a), l = Ge(l, e, r), l = Ge(l, i, f), n[0] = c, n[1] = l;
}
function Ge(n, t, e) {
  let s;
  return Wt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function ha(n, t, e, s, r, o, i, a) {
  const f = Math.min(n, e, r, i), c = Math.max(n, e, r, i), l = Math.min(t, s, o, a), u = Math.max(t, s, o, a), h = u - l > c - f;
  let d = [];
  return (h ? ee(t, l, u) : ee(n, f, c)) && d.push(n, t), (h ? ee(s, l, u) : ee(e, f, c)) && d.push(e, s), (h ? ee(o, l, u) : ee(r, f, c)) && d.push(r, o), (h ? ee(a, l, u) : ee(i, f, c)) && d.push(i, a), (d.length != 2 && d.length != 4 || d.length == 4 && d[0] == d[2] && d[1] == d[3]) && (d = null), d;
}
function qs(n, t, e, s, r, o, i, a) {
  return n == r && t == o || n == i && t == a || e == r && s == o || e == i && s == a;
}
function ee(n, t, e) {
  return n > t && n < e;
}
function da(n, t) {
  ga(n, t), zr(n, t, 0, t.length - 2);
}
function ga(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && pa(t, e, e + 1);
}
function pa(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function zr(n, t, e, s) {
  let r = e, o = s, i, a;
  for (; r < s; ) {
    for (i = n[t[e + s >> 2 << 1]]; r <= o; ) {
      for (; n[t[r]] < i; ) r += 2;
      for (; n[t[o]] > i; ) o -= 2;
      r <= o && (a = t[r], t[r] = t[o], t[o] = a, a = t[r + 1], t[r + 1] = t[o + 1], t[o + 1] = a, r += 2, o -= 2);
    }
    if (o - e < 40 ? Ys(n, t, e, o) : zr(n, t, e, o), s - r < 40) {
      Ys(n, t, r, s);
      return;
    }
    e = r, o = s;
  }
}
function Ys(n, t, e, s) {
  let r, o;
  for (let i = e + 2; i <= s; i += 2) {
    r = t[i], o = t[i + 1];
    let a;
    for (a = i - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = o;
  }
}
function js(n, t, e, s, r) {
  const o = n[0], i = n[1];
  t = Ws(o, i, t[0], t[1], s, r), e = Ws(o, i, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, f = a == t ? e : t;
  return { x: o, y: i, a, b: f };
}
function Ws(n, t, e, s, r, o) {
  let i = e < s ? e : s, a = i === e ? s : e;
  return r[i] == n && o[i] == t ? a = i : r[a] == n && o[a] == t && (i = a), [i, a];
}
function ma(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class wa {
  _i = 0;
  _n = 0;
  _inc = 1;
  _xx;
  _yy;
  i = 0;
  x = 0;
  y = 0;
  constructor(t, e) {
    this._xx = t, this._yy = e;
  }
}
function va(n, t, e, s) {
  let r = e | 0;
  const o = isNaN(s) ? n.length - r : s + r;
  let i, a, f, c, l, u;
  if (o > 0)
    f = l = n[r], c = u = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < o; r++)
    i = n[r], a = t[r], i < f && (f = i), i > l && (l = i), a < c && (c = a), a > u && (u = a);
  return [f, c, l, u];
}
class Ce {
  xmin;
  ymin;
  xmax;
  ymax;
  constructor(...t) {
    t.length > 0 && this.setBounds(t);
  }
  // Return a bounding box with the same extent as this one.
  cloneBounds() {
    return this.clone();
  }
  clone() {
    return new Ce(
      this.xmin,
      this.ymin,
      this.xmax,
      this.ymax
    );
  }
  width() {
    return this.xmax - this.xmin || 0;
  }
  height() {
    return this.ymax - this.ymin || 0;
  }
  setBounds(t, e, s, r) {
    let o, i, a, f;
    if (arguments.length == 1)
      if (Be(t)) {
        const c = t;
        o = c[0], i = c[1], a = c[2], f = c[3];
      } else {
        const c = t;
        o = c.xmin, i = c.ymin, a = c.xmax, f = c.ymax;
      }
    else
      o = t, i = e, a = s, f = r;
    return this.xmin = o, this.ymin = i, this.xmax = a, this.ymax = f, (o > a || i > f) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...e) {
    let s, r, o, i;
    return t instanceof Ce ? (s = t.xmin, r = t.ymin, o = t.xmax, i = t.ymax) : e.length == 3 ? (s = t, r = e[0], o = e[1], i = e[2]) : t.length == 4 ? (s = t[0], r = t[1], o = t[2], i = t[3]) : fe("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, o, i) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), o > this.xmax && (this.xmax = o), i > this.ymax && (this.ymax = i)), this;
  }
}
function Gs(n) {
  const { a: t, b: e, c: s } = n.properties;
  let r = `${t.index}`, o = `${e.index}`, i = `${s.index}`, a;
  return o < r && (a = r, r = o, o = a), i < o && (a = o, o = i, i = a, o < r && (a = r, r = o, o = a)), [`${r}-${o}`, `${r}-${i}`, `${o}-${i}`, `${r}-${o}-${i}`].sort();
}
function Ur(n) {
  const t = Gs(n.forw), e = n.forw.properties, s = n.bakw.properties;
  if (e.a.index === s.a.index && e.b.index === s.b.index && e.c.index === s.c.index)
    return t;
  const r = Gs(n.bakw);
  if (JSON.stringify(t) != JSON.stringify(r))
    throw `${JSON.stringify(n, null, 2)}
${JSON.stringify(t)}
${JSON.stringify(r)}`;
  return t;
}
function Xr(n, t, e) {
  const s = Ur(t);
  for (let r = 0; r < s.length; r++) {
    const o = s[r];
    n[o] || (n[o] = []), n[o].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function ba(n, t) {
  Ur(t).forEach((s) => {
    const r = n[s];
    if (!r) return;
    const o = r.filter((i) => i !== t);
    o.length === 0 ? delete n[s] : n[s] = o;
  });
}
function Fn(n, t = 1e-6) {
  const [e, s] = n[0], [r, o] = n[1], [i, a] = n[2];
  return Math.abs((r - e) * (a - s) - (i - e) * (o - s)) < t;
}
function ya(n, t) {
  const e = /* @__PURE__ */ new Set();
  return n.forEach((s) => {
    if (s.length !== 2) return;
    const r = s.map((o) => `${t?.[o] ?? o}`);
    e.add(r.sort().join("-"));
  }), e;
}
function Ie(n) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: n.properties[t],
    geom: n.geometry.coordinates[0][e]
  }));
}
const xa = 10, ka = 64;
function qr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return ka * Number.EPSILON * t * e;
}
function Te(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function Ma(n, t) {
  const e = qr([n[0], n[1], t[0], t[1]]), s = Te(t[0], t[1], n[0]), r = Te(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const i = Te(n[0], n[1], t[0]), a = Te(n[0], n[1], t[1]);
  return !(i > e && a > e || i < -e && a < -e);
}
function xe(n) {
  return Math.abs(Te(n[0], n[1], n[2])) <= qr(n);
}
function Sa(n) {
  return xe(n);
}
function Ea(n, t, e, s, r, o) {
  if (!n && !t) return !1;
  const i = n ? 0 : 1, a = 1 - i, f = e[i], c = e[a];
  if (!f || !c) return !1;
  const l = Bt(c.geom);
  let u = !1, h = !1;
  for (let d = 0; d <= 1; d++) {
    const g = s[d];
    if (!g) continue;
    const p = [String(g.prop.index), String(f.prop.index)].sort().join("-"), x = r[p];
    if (!x || x.length < 2) continue;
    const S = x.find(
      (O) => O.bakw !== o[i].bakw
    );
    if (!S) continue;
    const k = Ie(S.bakw).find(
      (O) => String(O.prop.index) !== String(g.prop.index) && String(O.prop.index) !== String(f.prop.index)
    );
    if (!k) continue;
    u = !0;
    const m = Bt(k.geom), w = Bt(g.geom), v = Bt(f.geom), E = v[0] - w[0], M = v[1] - w[1], y = E * (l[1] - w[1]) - M * (l[0] - w[0]), T = E * (m[1] - w[1]) - M * (m[0] - w[0]);
    if (y * T > 0) {
      h = !0;
      break;
    }
  }
  return u && !h;
}
function _a(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((l) => Bt(l.geom)), o = e.map((l) => Bt(l.geom)), i = r[1][0] - r[0][0], a = r[1][1] - r[0][1], f = i * (o[0][1] - r[0][1]) - a * (o[0][0] - r[0][0]), c = i * (o[1][1] - r[0][1]) - a * (o[1][0] - r[0][0]);
    return f * c < 0;
  }
  return !1;
}
function Aa(n, t, e, s, r) {
  const o = /* @__PURE__ */ new Set();
  try {
    return Ia(
      n,
      t,
      e,
      o,
      s,
      r
    );
  } finally {
    if (o.size > 0)
      for (const i of [n.forw, n.bakw])
        i && (i.features = i.features.filter((a) => !o.has(a)));
  }
}
function Ia(n, t, e, s, r, o) {
  const i = ya(e, r), a = /* @__PURE__ */ new Set();
  let f = !1;
  for (let c = 0; c < xa; c++) {
    let l = !1;
    for (const u of Object.keys(t)) {
      if (a.has(u)) continue;
      a.add(u);
      const h = t[u];
      if (!h || h.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || i.has(u)) continue;
      const g = Ie(h[0].bakw), p = Ie(h[1].bakw), x = Ie(h[0].forw), S = Ie(h[1].forw), b = d.map(
        (F) => g.find((D) => `${D.prop.index}` === F) || p.find((D) => `${D.prop.index}` === F)
      ), k = d.map(
        (F) => x.find((D) => `${D.prop.index}` === F) || S.find((D) => `${D.prop.index}` === F)
      );
      if (b.some((F) => !F) || k.some((F) => !F))
        continue;
      const m = [g, p].map(
        (F) => F.find((D) => !d.includes(`${D.prop.index}`))
      ), w = [x, S].map(
        (F) => F.find((D) => !d.includes(`${D.prop.index}`))
      );
      if (m.some((F) => !F) || w.some((F) => !F))
        continue;
      const v = h[0].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), E = h[1].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), M = h[0].forw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), y = h[1].forw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), T = Fn(v), O = Fn(E), R = o ? Fn : Sa, B = R(M), I = R(y), _ = Ea(
        T,
        O,
        m,
        b,
        t,
        h
      ), A = _a(
        B,
        I,
        m,
        b
      );
      if (!(_ || A || Hs(
        Bt(m[0].geom),
        E
      ) || Hs(
        Bt(m[1].geom),
        v
      )))
        continue;
      const C = k.map(
        (F) => Bt(F.geom)
      ), V = w.map(
        (F) => Bt(F.geom)
      );
      if (o) {
        const F = Ta([
          ...C,
          ...V
        ]), D = Fa(F), L = Ks(
          C[0],
          C[1],
          V[0]
        ) + Ks(
          C[0],
          C[1],
          V[1]
        );
        if (!Vn(D, L))
          continue;
      } else if (!Ma(
        C,
        V
      ))
        continue;
      for (const F of [h[0], h[1]])
        ba(t, F), s.add(F.forw), s.add(F.bakw);
      b.forEach((F) => {
        if (!F) return;
        const D = [
          F.geom,
          m[0].geom,
          m[1].geom,
          F.geom
        ], L = {
          a: F.prop,
          b: m[0].prop,
          c: m[1].prop
        }, $ = be([D], L), q = ge($);
        Xr(t, {
          forw: q,
          bakw: $
        }, n);
      }), l = !0, f = !0;
    }
    if (!l) break;
  }
  return f;
}
function Bt(n) {
  return [n[0], n[1]];
}
function Hs(n, t) {
  const [e, s] = t[0], [r, o] = t[1], [i, a] = t[2], f = i - e, c = a - s, l = r - e, u = o - s, h = n[0] - e, d = n[1] - s, g = f * f + c * c, p = f * l + c * u, x = f * h + c * d, S = l * l + u * u, b = l * h + u * d, k = g * S - p * p;
  if (k === 0) return !1;
  const m = 1 / k, w = (S * x - p * b) * m, v = (g * b - p * x) * m, E = 1e-9;
  return w >= -E && v >= -E && w + v <= 1 + E;
}
function Ta(n) {
  const t = n.map((i) => i.slice()).filter(
    (i, a, f) => f.findIndex(
      (c) => Vn(c[0], i[0]) && Vn(c[1], i[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (i, a) => i[0] === a[0] ? i[1] - a[1] : i[0] - a[0]
  ), s = (i, a, f) => (a[0] - i[0]) * (f[1] - i[1]) - (a[1] - i[1]) * (f[0] - i[0]), r = [];
  for (const i of e) {
    for (; r.length >= 2 && s(
      r[r.length - 2],
      r[r.length - 1],
      i
    ) <= 0; )
      r.pop();
    r.push(i);
  }
  const o = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const a = e[i];
    for (; o.length >= 2 && s(
      o[o.length - 2],
      o[o.length - 1],
      a
    ) <= 0; )
      o.pop();
    o.push(a);
  }
  return o.pop(), r.pop(), r.concat(o);
}
function Fa(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [o, i] = n[(e + 1) % n.length];
    t += s * i - o * r;
  }
  return Math.abs(t) / 2;
}
function Ks(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function Vn(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const Qs = ["a", "b", "c"], Js = (n) => [n[0], n[1]];
function Zs(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], o = Qs.map((a) => e.properties[a].geom), i = [];
    xe(r.map(Js)) && i.push("forw"), xe(o.map(Js)) && i.push("bakw"), i.length !== 0 && t.push({
      vertices: Qs.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: o.map((a) => [...a]),
      planes: i
    });
  }
  return t;
}
const Oa = 32, Na = (n) => [n[0], n[1]], On = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), we = (n) => xe(n.map(Na)), Qn = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, Ra = (n) => String(n).startsWith("b");
function Ba(n, t) {
  return Qn(n, t);
}
function Ca(n, t, e) {
  let s = n.slice();
  const r = [], o = /* @__PURE__ */ new Set(), i = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < Oa; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((c, l) => {
      for (let u = 0; u < 3; u++) {
        const h = Qn(c.ids[u], c.ids[(u + 1) % 3]), d = a.get(h);
        d ? d.push(l) : a.set(h, [l]);
      }
    });
    let f = !1;
    for (let c = 0; c < s.length; c++) {
      const l = s[c], u = we(l.paper), h = we(l.geo);
      if (!u && !h || o.has(i(l))) continue;
      const d = u !== h ? Pa(s, c, u ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!d) {
        o.add(i(l));
        continue;
      }
      s = s.filter((g, p) => p !== c && p !== d.neighbor).concat(d.triangles), r.push(d.point), f = !0;
      break;
    }
    if (!f) break;
  }
  return r.length > 0 ? { triangles: s, added: r } : void 0;
}
function Pa(n, t, e, s, r, o) {
  const i = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(Ra)) return;
  let f = 0, c = -1;
  for (let _ = 0; _ < 3; _++) {
    const A = a[e][(_ + 1) % 3], N = a[e][(_ + 2) % 3], C = Math.hypot(N[0] - A[0], N[1] - A[1]);
    C > c && (c = C, f = _);
  }
  const l = (f + 2) % 3, u = (f + 1) % 3, h = { id: a.ids[l], flat: a[e][l], full: a[i][l] }, d = { id: a.ids[f], flat: a[e][f], full: a[i][f] }, g = { id: a.ids[u], flat: a[e][u], full: a[i][u] };
  if (!(c > 0)) return;
  const p = ((d.flat[0] - h.flat[0]) * (g.flat[0] - h.flat[0]) + (d.flat[1] - h.flat[1]) * (g.flat[1] - h.flat[1])) / (c * c);
  if (!(p > 0 && p < 1)) return;
  const x = Qn(h.id, g.id);
  if (r.has(x)) return;
  const S = s.get(x) ?? [];
  if (S.length !== 2) return;
  const b = S[0] === t ? S[1] : S[0], k = n[b], m = k.ids.findIndex((_) => _ !== h.id && _ !== g.id);
  if (m < 0 || we(k.paper) || we(k.geo)) return;
  const w = { id: k.ids[m], flat: k[e][m], full: k[i][m] }, v = On(h.full, g.full, d.full), E = On(h.full, g.full, w.full);
  if (!(v * E < 0)) return;
  const M = Math.abs(v) / (Math.abs(v) + Math.abs(E));
  if (!(M > 0 && M < 1)) return;
  const y = {
    id: o,
    full: [h.full[0] + p * (g.full[0] - h.full[0]), h.full[1] + p * (g.full[1] - h.full[1])],
    flat: [d.flat[0] + M * (w.flat[0] - d.flat[0]), d.flat[1] + M * (w.flat[1] - d.flat[1])]
  }, T = (_, A, N) => {
    const C = { [e]: [_.flat, A.flat, N.flat], [i]: [_.full, A.full, N.full] };
    return { ids: [_.id, A.id, N.id], paper: C.paper, geo: C.geo };
  }, O = [T(y, h, d), T(y, d, g), T(y, g, w), T(y, w, h)], R = (_, A) => Math.sign(On(_[A][0], _[A][1], _[A][2])), B = T(h, g, w);
  for (const _ of O)
    if (we(_.paper) || we(_.geo) || R(_, "paper") !== R(B, "paper") || R(_, "geo") !== R(B, "geo")) return;
  const I = { [e]: y.flat, [i]: y.full };
  return {
    neighbor: b,
    triangles: O,
    point: { id: o, paper: I.paper, geo: I.geo, edge: [h.id, g.id], anchor: d.id }
  };
}
const Da = (n) => typeof n == "string" && n.startsWith("b");
function La(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((f) => s.sign * ct(i[0], i[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function $a(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((g) => {
    const { a: p, b: x, c: S } = g.properties, b = [p.geom, x.geom, S.geom], [k, m, w] = g.geometry.coordinates[0], v = b.map(([T]) => T), E = b.map(([, T]) => T), M = Math.sign(ct(k[0], k[1], m[0], m[1], w[0], w[1])), y = Math.sign(ct(b[0][0], b[0][1], b[1][0], b[1][1], b[2][0], b[2][1]));
    return {
      ids: [p.index, x.index, S.index].map(String),
      g: b,
      sign: y,
      ratio: M * y,
      aux: [p.index, x.index, S.index].some(Da),
      minx: Math.min(...v),
      maxx: Math.max(...v),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = s.map((g) => g.ratio), o = r.reduce((g, p) => g + p, 0) < 0 ? -1 : 1, i = (g, p) => g < p ? `${g}|${p}` : `${p}|${g}`, a = /* @__PURE__ */ new Map();
  s.forEach((g, p) => {
    for (let x = 0; x < 3; x++) {
      const S = i(g.ids[x], g.ids[(x + 1) % 3]), b = a.get(S);
      b ? b.push(p) : a.set(S, [p]);
    }
  });
  const f = ([g, p]) => i(String(e[g]), String(e[p])), c = /* @__PURE__ */ new Set();
  for (const g of t) for (const p of a.get(f(g)) ?? []) c.add(p);
  const l = (g) => s[g].aux || c.has(g), u = /* @__PURE__ */ new Set();
  if (s.forEach((g, p) => {
    l(p) && (r[p] === 0 || r[p] !== o) && u.add(p);
  }), Dr(s, l, (g, p) => {
    La(s[g], s[p]) && (u.add(g), u.add(p));
  }), u.size === 0) return [];
  const h = t.filter((g) => (a.get(f(g)) ?? []).some((p) => u.has(p)));
  if (h.length > 0) return h;
  const d = /* @__PURE__ */ new Set();
  for (const g of u) for (const p of s[g].ids) p.startsWith("b") || d.add(p);
  return t.filter(
    ([g, p]) => d.has(String(e[g])) || d.has(String(e[p]))
  );
}
const re = 0, on = (n) => n + 1, Vt = 1, Lt = 2, tr = 4, er = 1e-6, Va = 0.2, za = 4, Yr = Math.sign(
  ke(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function nr(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], o = n[(e + 2) % t];
    if (Gt(s, r, o) === 0 && (s[0] - r[0]) * (o[0] - r[0]) + (s[1] - r[1]) * (o[1] - r[1]) > 0)
      return !1;
    for (let i = e + 2; i < t; i++) {
      if (e === 0 && i === t - 1) continue;
      const a = n[i], f = n[(i + 1) % t];
      if (tn(s[0], s[1], r[0], r[1], a[0], a[1], f[0], f[1]))
        return !1;
    }
  }
  return !0;
}
const sr = 2 ** 26;
function at(n, t) {
  return n < t ? n * sr + t : t * sr + n;
}
const Gt = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), He = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class Ua {
  triangles;
  constructor(t) {
    this.triangles = t.map((e) => [...e]);
  }
  /**
   * `wrong` な三角形の辺のうち、固定されていない辺を反転して直す。
   *
   * @param accept 反転の前の 2 つの三角形・後の 2 つの三角形・後の対角線の鍵を受け取り、採るなら、
   *   新しく固定する辺の鍵の配列を返す（採らなければ undefined）
   * @param done 途中で止めてよいか
   * @returns 反転した数
   */
  repair(t, e, s, r = () => !1) {
    let o = 0;
    const i = this.triangles.length * 4 + 8;
    for (let a = 0; a < i && !r() && this.repairOne(t, e, s); a++)
      o++;
    return o;
  }
  repairOne(t, e, s) {
    const r = /* @__PURE__ */ new Map();
    this.triangles.forEach((o, i) => {
      for (let a = 0; a < 3; a++) {
        const f = at(o[a], o[(a + 1) % 3]), c = r.get(f);
        c ? c.push(i) : r.set(f, [i]);
      }
    });
    for (let o = 0; o < this.triangles.length; o++) {
      const i = this.triangles[o];
      if (t(i))
        for (let a = 0; a < 3; a++) {
          const f = i[a], c = i[(a + 1) % 3], l = i[(a + 2) % 3], u = at(f, c);
          if (s.has(u)) continue;
          const h = r.get(u);
          if (h.length !== 2) continue;
          const d = h[0] === o ? h[1] : h[0], g = this.triangles[d].find((S) => S !== f && S !== c), p = [
            [f, g, l],
            [g, c, l]
          ], x = e([i, this.triangles[d]], p, at(l, g));
          if (x) {
            for (const S of x) s.add(S);
            return this.triangles[o] = p[0], this.triangles[d] = p[1], !0;
          }
        }
    }
    return !1;
  }
}
class hn {
  vertices = /* @__PURE__ */ new Map();
  triangles = /* @__PURE__ */ new Map();
  /** 頂点 → その頂点を持つ三角形 */
  byVertex = /* @__PURE__ */ new Map();
  /** 辺 → その辺を持つ三角形（1 つなら網の外周の辺） */
  byEdge = /* @__PURE__ */ new Map();
  /** 辺の属性（{@link EDGE_REQUIRED}・{@link EDGE_HULL}・{@link EDGE_PROTECT} の和） */
  edgeFlags = /* @__PURE__ */ new Map();
  /** ok でない三角形 */
  bad = /* @__PURE__ */ new Set();
  /** 外周 ∂M が 1 本の輪で、両面とも単純か */
  boundarySimple = !0;
  /** 禁止制約の三角形の数（補助頂点だけの三角形・同じ必須エッジの点だけの三角形） */
  forbiddenBoundary = 0;
  forbiddenEdge = 0;
  /** 差し替えを当てた回数 */
  revision = 0;
  nextVertex = 0;
  nextTriangle = 0;
  /** 網の向き（紙の面の向きの符号 × 地理面の向きの符号） */
  sigma;
  /** 新しく作る三角形の、紙の面での頂点の並びの向き（取り込んだ網の多数決） */
  forwSign;
  constructor(t, e) {
    this.sigma = t, this.forwSign = e;
  }
  // ── 頂点・三角形・辺の表 ──
  addVertex(t, e, s, r = []) {
    const o = this.nextVertex++;
    return this.vertices.set(o, {
      ref: t,
      forw: pt(e),
      bakw: pt(s),
      groups: r
    }), this.byVertex.set(o, /* @__PURE__ */ new Set()), o;
  }
  /** 三角形を 1 つも持たない頂点を消す。 */
  dropVertex(t) {
    if (this.byVertex.get(t)?.size)
      throw new Error(`頂点 ${t} は三角形の頂点です`);
    this.vertices.delete(t), this.byVertex.delete(t), t === this.nextVertex - 1 && this.nextVertex--;
  }
  addTriangle(t, e, s) {
    const r = this.nextTriangle++, o = [t, e, s];
    this.triangles.set(r, o);
    for (let a = 0; a < 3; a++) {
      this.byVertex.get(o[a]).add(r);
      const f = at(o[a], o[(a + 1) % 3]), c = this.byEdge.get(f);
      c ? c.push(r) : this.byEdge.set(f, [r]);
    }
    this.ok(t, e, s) || this.bad.add(r);
    const i = this.forbiddenGroup(t, e, s);
    return i === re ? this.forbiddenBoundary++ : i !== void 0 && this.forbiddenEdge++, r;
  }
  removeTriangle(t) {
    const e = this.triangles.get(t);
    this.triangles.delete(t);
    for (let r = 0; r < 3; r++) {
      this.byVertex.get(e[r])?.delete(t);
      const o = at(e[r], e[(r + 1) % 3]), i = this.byEdge.get(o);
      i.length === 1 ? this.byEdge.delete(o) : i.splice(i.indexOf(t), 1);
    }
    this.bad.delete(t);
    const s = this.forbiddenGroup(e[0], e[1], e[2]);
    s === re ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
  }
  hasEdge(t, e) {
    return this.byEdge.has(at(t, e));
  }
  flagsOf(t, e) {
    return this.edgeFlags.get(at(t, e)) ?? 0;
  }
  setFlag(t, e, s) {
    const r = at(t, e);
    this.edgeFlags.set(r, (this.edgeFlags.get(r) ?? 0) | s);
  }
  clearFlag(t, e, s) {
    const r = at(t, e), o = (this.edgeFlags.get(r) ?? 0) & ~s;
    o ? this.edgeFlags.set(r, o) : this.edgeFlags.delete(r);
  }
  // ── 判定 ──
  /** 三角形の合格（S1）: 両面の向きの積が σ に等しい。面積 0 は不合格。向きは厳密な述語で取る。 */
  ok(t, e, s, r = this.vertexAt) {
    const o = r(t), i = r(e), a = r(s);
    return Gt(o.forw, i.forw, a.forw) * Gt(o.bakw, i.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, s, r = this.vertexAt) {
    if (!this.ok(t, e, s, r)) return !1;
    const o = r(t), i = r(e), a = r(s);
    return He(o.forw, i.forw, a.forw) >= er && He(o.bakw, i.bakw, a.bakw) >= er;
  }
  /** 3 頂点が同じ群に属するなら、その群の番号（禁止制約の違反）。属さなければ undefined。 */
  forbiddenGroup(t, e, s) {
    const r = this.vertices.get(e).groups, o = this.vertices.get(s).groups;
    return this.vertices.get(t).groups.find((i) => r.includes(i) && o.includes(i));
  }
  /** strict か（S1 と S2）。`bad` が空なだけでは足りない。 */
  isStrict() {
    return this.bad.size === 0 && this.boundarySimple;
  }
  vertexAt = (t) => this.vertices.get(t);
  // ── 範囲と輪 ──
  /** 頂点の星（その頂点を持つ三角形の全部）。 */
  star(t) {
    return new Set(this.byVertex.get(t));
  }
  /** 範囲に、頂点で接する三角形を 1 周足す。 */
  grow(t) {
    const e = new Set(t);
    for (const s of t)
      for (const r of this.triangles.get(s))
        for (const o of this.byVertex.get(r)) e.add(o);
    return e;
  }
  /** 三角形の頂点を、紙の面で正の向き（orient2d > 0）に並べ直す。面積 0 なら undefined。 */
  positive(t) {
    const [e, s, r] = this.triangles.get(t), o = Gt(
      this.vertices.get(e).forw,
      this.vertices.get(s).forw,
      this.vertices.get(r).forw
    );
    if (o !== 0)
      return o > 0 ? [e, s, r] : [e, r, s];
  }
  /**
   * 範囲の外周の輪を、有向の辺の列（範囲の内側が、紙の面で正の向きの側）で取る。
   * 範囲が円板でなければ（同じ頂点を 2 回通る・穴がある・離れている）undefined。
   */
  ringOf(t) {
    const e = /* @__PURE__ */ new Map();
    for (const o of t) {
      const i = this.positive(o);
      if (!i) return;
      for (let a = 0; a < 3; a++) {
        const f = i[a], c = i[(a + 1) % 3], l = this.byEdge.get(at(f, c));
        if (l.length > 2) return;
        if (!(l.length === 2 && t.has(l[0]) && t.has(l[1]))) {
          if (e.has(f)) return;
          e.set(f, c);
        }
      }
    }
    if (e.size < 3) return;
    const s = e.keys().next().value, r = [s];
    for (let o = e.get(s); o !== s; o = e.get(o)) {
      if (o === void 0 || r.length > e.size) return;
      r.push(o);
    }
    return r.length === e.size ? r : void 0;
  }
  // ── 差し替え ──
  /**
   * 範囲 R の外周の輪を固定して、内側だけを三角形分割し直す。
   * 失敗したときは、網を変えない。
   *
   * 新しい三角形に okNew でないものがあれば、R' の中の辺の反転で直す（重なりの解消）。禁止制約の
   * 三角形が増えたら、違反の三角形の所だけ反転で直し、反転した辺に protect を付ける。それでも残れば
   * "notStrict"・"forbidden" で失敗する。差し替えの後に、輪の辺を上限つきで磨く。
   */
  replace(t, e = {}) {
    const s = (P) => ({
      ok: !1,
      reason: P
    });
    if (!e.unlimited && t.size > this.triangles.size * Va)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), o = [], i = /* @__PURE__ */ new Set();
    let a = 0;
    for (const P of t) {
      const z = this.positive(P);
      if (!z) return s("notDisk");
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ft = this.byEdge.get(at(st, et));
        if (ft.length > 2) return s("notDisk");
        ft.length === 2 && t.has(ft[0]) && t.has(ft[1]) || ft.length === 1 && (r.has(st) || r.has(et)) || (ft.length === 1 && a++, o.push([st, et]), i.add(st).add(et));
      }
    }
    if (o.length < 3) return s("notDisk");
    const f = new Set(e.add ?? []);
    for (const P of t)
      for (const z of this.triangles.get(P))
        !i.has(z) && !r.has(z) && f.add(z);
    for (const P of r) {
      if (i.has(P)) return s("notDisk");
      for (const z of this.byVertex.get(P))
        if (!t.has(z)) return s("notDisk");
    }
    for (const P of e.move?.keys() ?? [])
      if (!f.has(P)) return s("notDisk");
    const c = (P) => {
      const z = e.move?.get(P), j = this.vertices.get(P);
      return z ? { ...j, ...z } : j;
    }, l = e.outerRing;
    if (l) {
      if (l.some((P) => !f.has(P))) return s("boundary");
      for (const P of ["forw", "bakw"])
        if (!nr(l.map((z) => c(z)[P])))
          return s("boundary");
    }
    const u = [...i, ...f], h = new Map(u.map((P, z) => [P, z])), d = /* @__PURE__ */ new Set(), g = [];
    for (const [P, z] of o)
      d.add(at(P, z)), g.push([h.get(P), h.get(z)]);
    const p = /* @__PURE__ */ new Set();
    if (l)
      for (let P = 0; P < l.length; P++) {
        const z = l[P], j = l[(P + 1) % l.length];
        p.add(at(z, j)), g.push([h.get(z), h.get(j)]);
      }
    const x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([P, z]) => at(P, z))
    );
    for (const P of t) {
      const z = this.triangles.get(P);
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ft = at(st, et);
        d.has(ft) || (S.add(ft), (this.edgeFlags.get(ft) ?? 0) & (Vt | Lt) && (r.has(st) || r.has(et) || b.has(ft) || x.set(ft, [st, et])));
      }
    }
    for (const [P, z] of e.constrain ?? []) {
      if (!h.has(P) || !h.has(z)) return s("constraint");
      const j = at(P, z);
      !d.has(j) && !p.has(j) && x.set(j, [P, z]);
    }
    for (const [P, z] of x.values())
      g.push([h.get(P), h.get(z)]);
    let k;
    const m = [];
    try {
      const P = ln.from(u.map((st) => c(st).forw));
      if (P.triangles.length === 0) return s("constraint");
      let z = new ce(P, g);
      const j = (e.soft ?? []).filter(
        ([st, et]) => h.has(st) && h.has(et) && !d.has(at(st, et)) && !p.has(at(st, et)) && !x.has(at(st, et))
      );
      if (j.length > 0) {
        const st = z.snapshot();
        for (const et of j)
          try {
            z.constrainOne(h.get(et[0]), h.get(et[1])), m.push([et[0], et[1], et[2]]);
          } catch {
            z = ce.restore(st), z.constrainAll(
              m.map(([ft, Mt]) => [
                h.get(ft),
                h.get(Mt)
              ])
            );
          }
      }
      k = z.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = k, E = w.length / 3, M = (P) => c(u[P]).forw;
    let y = 0, T = 0;
    for (let P = 0; P < E; P++) {
      const z = M(w[P * 3]), j = M(w[P * 3 + 1]), st = M(w[P * 3 + 2]), et = He(z, j, st);
      if (et > T) {
        const ft = Gt(z, j, st);
        ft !== 0 && (T = et, y = ft);
      }
    }
    if (y === 0) return s("count");
    const O = /* @__PURE__ */ new Map();
    for (let P = 0; P < w.length; P++)
      O.set(w[P] * u.length + w[Dt(P)], P);
    const R = /* @__PURE__ */ new Set();
    for (const [P, z] of o) {
      const j = h.get(P), st = h.get(z), et = O.get(
        y > 0 ? j * u.length + st : st * u.length + j
      );
      if (et === void 0) return s("pointOutside");
      R.add(et);
    }
    const B = (P) => p.size > 0 && p.has(at(u[w[P]], u[w[Dt(P)]])), I = /* @__PURE__ */ new Set(), _ = [];
    for (const P of R) {
      const z = Math.floor(P / 3);
      I.has(z) || (I.add(z), _.push(z));
    }
    for (let P = 0; P < _.length; P++)
      for (let z = _[P] * 3; z < _[P] * 3 + 3; z++) {
        if (R.has(z) || B(z)) continue;
        const j = v[z];
        if (j === -1 || R.has(j)) return s("pointOutside");
        const st = Math.floor(j / 3);
        I.has(st) || (I.add(st), _.push(st));
      }
    for (const P of R) {
      const z = v[P];
      if (z !== -1 && !R.has(z) && I.has(Math.floor(z / 3)))
        return s("pointOutside");
    }
    for (let P = 0; P < w.length; P++) {
      if (!B(P) || !I.has(Math.floor(P / 3))) continue;
      const z = v[P];
      if (z !== -1 && I.has(Math.floor(z / 3))) return s("boundary");
    }
    const A = [], N = /* @__PURE__ */ new Set();
    for (const P of I) {
      const z = u[w[P * 3]], j = u[w[P * 3 + 1]], st = u[w[P * 3 + 2]];
      N.add(z).add(j).add(st), A.push(y === this.forwSign ? [z, j, st] : [z, st, j]);
    }
    for (const P of f) if (!N.has(P)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [P, z, j] of A)
      C.add(at(P, z)).add(at(z, j)).add(at(j, P));
    for (const P of x.keys())
      if (!C.has(P)) return s("constraint");
    for (const P of p)
      if (!C.has(P)) return s("boundary");
    const V = m.map(([P, z]) => at(P, z)).filter((P) => C.has(P)), F = /* @__PURE__ */ new Set([
      ...d,
      ...p,
      ...x.keys(),
      ...V
    ]), D = new Ua(A), L = (P) => Gt(c(P[0]).forw, c(P[1]).forw, c(P[2]).forw) === this.forwSign && this.okNew(P[0], P[1], P[2], c), $ = (P) => this.forbiddenGroup(P[0], P[1], P[2]) !== void 0, q = e.allowBad || e.forwOnly, U = e.forwOnly ? 0 : D.repair(
      (P) => !this.okNew(P[0], P[1], P[2], c),
      (P, z) => z.every(L) ? [] : void 0,
      F
    );
    if (!q) {
      for (const P of D.triangles) if (!L(P)) return s("notStrict");
    }
    let Y = 0;
    for (const P of t) {
      const [z, j, st] = this.triangles.get(P);
      this.forbiddenGroup(z, j, st) !== void 0 && Y++;
    }
    const X = () => D.triangles.filter($).length, G = [];
    let K = 0;
    if (X() > Y && (K = D.repair(
      $,
      (P, z, j) => {
        if (z.every(L) && !(z.filter($).length >= P.filter($).length))
          return G.push(j), [j];
      },
      F,
      () => X() <= Y
    ), X() > Y && !q))
      return s("forbidden");
    A.splice(0, A.length, ...D.triangles);
    for (const [P, z] of e.move ?? []) {
      const j = this.vertices.get(P);
      j.forw = pt(z.forw), j.bakw = pt(z.bakw);
    }
    const Q = [...t];
    for (const P of Q) this.removeTriangle(P);
    const Z = A.map(([P, z, j]) => this.addTriangle(P, z, j));
    for (const P of S) {
      const z = (this.edgeFlags.get(P) ?? 0) & ~tr;
      z && this.byEdge.has(P) ? this.edgeFlags.set(P, z) : this.edgeFlags.delete(P);
    }
    for (const [P, z] of e.release ?? [])
      !r.has(P) && !r.has(z) && this.clearFlag(P, z, Vt);
    for (const [P, z, j] of e.constrain ?? [])
      j && this.setFlag(P, z, j);
    for (const [P, z, j] of m)
      j && this.hasEdge(P, z) && this.setFlag(P, z, j);
    for (const P of G)
      this.byEdge.has(P) && this.edgeFlags.set(P, (this.edgeFlags.get(P) ?? 0) | tr);
    for (const P of r) this.dropVertex(P);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const H = new Set(Q), J = new Set(Z);
    let it = 0;
    return e.noPolish || (it = this.polish(
      o,
      za * o.length,
      H,
      J,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...H],
      added: [...J],
      soft: m.map(([P, z]) => [P, z]),
      flips: {
        overlap: U,
        forbidden: K,
        polish: it
      }
    };
  }
  /**
   * 辺を共有する 2 つの三角形の対角線を入れ替える。新しい 2 つの三角形が、紙の面で正しい向き（凸な四辺形）で、
   * 両方 okNew で、禁止制約の違反を増やさないときだけ行う。行ったら、四辺形の外周の 4 辺を返す。
   */
  flipEdge(t, e, s, r, o = !1) {
    const i = this.byEdge.get(at(t, e));
    if (!i || i.length !== 2) return;
    const a = this.positive(i[0]);
    if (!a) return;
    const f = a.findIndex(
      (S, b) => (S === t || S === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), c = a[f], l = a[(f + 1) % 3], u = a[(f + 2) % 3], h = this.triangles.get(i[1]).find((S) => S !== t && S !== e), d = [
      [c, h, u],
      [h, l, u]
    ], g = this.vertexAt;
    for (const [S, b, k] of d)
      if (Gt(g(S).forw, g(b).forw, g(k).forw) <= 0 || !o && !this.okNew(S, b, k)) return;
    const p = (S) => S.filter(([b, k, m]) => this.forbiddenGroup(b, k, m) !== void 0).length, x = i.map((S) => this.triangles.get(S));
    if (!(p(d) > p(x))) {
      for (const S of [...i])
        this.removeTriangle(S), r?.has(S) ? r.delete(S) : s?.add(S);
      for (const [S, b, k] of d) {
        const m = this.forwSign > 0 ? this.addTriangle(S, b, k) : this.addTriangle(S, k, b);
        r?.add(m);
      }
      return [
        [c, h],
        [h, l],
        [l, u],
        [u, c]
      ];
    }
  }
  /**
   * 磨き: 与えた辺から始めて、制約（required・hull・protect）でなく、外接円の条件を満たさない辺を
   * 反転する。反転したら、四辺形の外周の 4 辺を調べ直す。調べる辺の数の上限で止める（全体を回らない）。
   * 外接円の判定は厳密な不等号（同じ円の上の 4 点では反転しない。往復して止まらなくなるのを防ぐ）。
   *
   * @returns 反転した辺の数
   */
  polish(t, e, s, r, o = !1) {
    const i = [...t];
    let a = 0;
    for (let f = 0; f < i.length && f < e; f++) {
      const [c, l] = i[f], u = at(c, l);
      if ((this.edgeFlags.get(u) ?? 0) !== 0) continue;
      const h = this.byEdge.get(u);
      if (!h || h.length !== 2) continue;
      const d = this.positive(h[0]);
      if (!d) continue;
      const g = this.triangles.get(h[1]).find((m) => m !== c && m !== l), [p, x, S, b] = [...d, g].map((m) => this.vertices.get(m).forw);
      if (ke(p[0], p[1], x[0], x[1], S[0], S[1], b[0], b[1]) * Yr <= 0)
        continue;
      const k = this.flipEdge(c, l, s, r, o);
      k && (a++, i.push(...k));
    }
    return a > 0 && this.revision++, a;
  }
  /**
   * 接続を変えずに、頂点の座標だけを変える（地理面だけの移動）。星の三角形の `bad` を
   * 判定し直す。採ってよいかどうか（星の三角形が全部 okNew か）は、呼び出し側が先に確かめる。
   */
  relocate(t, e, s) {
    const r = this.vertices.get(t);
    r.forw = pt(e), r.bakw = pt(s);
    for (const o of this.byVertex.get(t)) {
      const [i, a, f] = this.triangles.get(o);
      this.ok(i, a, f) ? this.bad.delete(o) : this.bad.add(o);
    }
    this.revision++;
  }
  // ── 外周 ──
  /** 網の外周 ∂M（対の無い辺）を、輪の頂点の列で取る。1 本の輪でなければ undefined。 */
  boundaryRing() {
    const t = /* @__PURE__ */ new Map();
    for (const [r, o] of this.byEdge) {
      if (o.length !== 1) continue;
      const i = this.positive(o[0]) ?? this.triangles.get(o[0]);
      for (let a = 0; a < 3; a++) {
        const f = i[a], c = i[(a + 1) % 3];
        if (at(f, c) === r) {
          if (t.has(f)) return;
          t.set(f, c);
        }
      }
    }
    if (t.size < 3) return;
    const e = t.keys().next().value, s = [e];
    for (let r = t.get(e); r !== e; r = t.get(r)) {
      if (r === void 0 || s.length > t.size) return;
      s.push(r);
    }
    return s.length === t.size ? s : void 0;
  }
  /** 外周 ∂M が 1 本の輪で、両面とも単純な多角形か（S2）を計算し直す。 */
  computeBoundarySimple() {
    const t = this.boundaryRing();
    return t ? ["forw", "bakw"].every(
      (e) => nr(t.map((s) => this.vertices.get(s)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new hn(this.sigma, this.forwSign);
    for (const [s, r] of this.vertices)
      e.vertices.set(
        s,
        t ? r : {
          ref: r.ref,
          forw: pt(r.forw),
          bakw: pt(r.bakw),
          groups: [...r.groups]
        }
      );
    for (const [s, r] of this.triangles)
      e.triangles.set(s, r);
    for (const [s, r] of this.byVertex)
      e.byVertex.set(s, new Set(r));
    for (const [s, r] of this.byEdge) e.byEdge.set(s, [...r]);
    for (const [s, r] of this.edgeFlags) e.edgeFlags.set(s, r);
    for (const s of this.bad) e.bad.add(s);
    return e.boundarySimple = this.boundarySimple, e.forbiddenBoundary = this.forbiddenBoundary, e.forbiddenEdge = this.forbiddenEdge, e.revision = this.revision, e.nextVertex = this.nextVertex, e.nextTriangle = this.nextTriangle, e;
  }
  /**
   * ok でない三角形を、その周りの組み直しで直す（辺の反転で直らなかったもの）。ok でない三角形を、頂点で
   * つながるかたまりに分け、かたまりごとに、周りを 1 周ずつ広げた範囲を差し替える（全部が okNew になる
   * 差し替えだけを採る）。
   *
   * @returns 直せなかった、ok でない三角形の数
   */
  healBad(t = 3) {
    const e = /* @__PURE__ */ new Set();
    for (const s of [...this.bad]) {
      if (e.has(s) || !this.bad.has(s)) continue;
      const r = /* @__PURE__ */ new Set([s]), o = [s];
      for (let a = 0; a < o.length; a++)
        for (const f of this.triangles.get(o[a]))
          for (const c of this.byVertex.get(f))
            this.bad.has(c) && !r.has(c) && (r.add(c), o.push(c));
      for (const a of r) e.add(a);
      let i = r;
      for (let a = 0; a < t; a++) {
        i = this.grow(i);
        const f = this.replace(i);
        if (f.ok || f.reason === "tooLarge") break;
      }
    }
    return this.bad.size;
  }
  /**
   * ok でない三角形を、その辺の反転で直す（重なりの解消。網の全体ではなく、ok でない三角形の所だけ）。
   * 必須エッジは反転しない。凸包の辺は反転してよい（今の `resolveOverlaps` と同じ扱い）。
   *
   * @returns 反転した辺の数
   */
  repairBad() {
    let t = 0;
    for (let e = 0; e < 4 && this.bad.size > 0; e++) {
      let s = !1;
      for (const r of [...this.bad]) {
        const o = this.bad.has(r) ? this.triangles.get(r) : void 0;
        if (o)
          for (let i = 0; i < 3; i++) {
            const a = o[i], f = o[(i + 1) % 3];
            if (!((this.edgeFlags.get(at(a, f)) ?? 0) & Vt) && this.flipEdge(a, f)) {
              this.edgeFlags.delete(at(a, f)), s = !0, t++;
              break;
            }
          }
      }
      if (!s) break;
    }
    return t > 0 && this.revision++, t;
  }
  // ── 全部の数え直し（試験用。製品のコードは呼ばない） ──
  audit() {
    const t = [];
    let e = 0, s = 0, r = 0, o = !0;
    const i = /* @__PURE__ */ new Map();
    for (const [h, [d, g, p]] of this.triangles) {
      this.ok(d, g, p) || t.push(h);
      const x = this.forbiddenGroup(d, g, p);
      x === re ? e++ : x !== void 0 && s++, r += He(
        this.vertices.get(d).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [S, b] of [
        [d, g],
        [g, p],
        [p, d]
      ]) {
        const k = at(S, b);
        i.set(k, (i.get(k) ?? 0) + 1), this.byEdge.get(k)?.includes(h) || (o = !1), this.byVertex.get(S)?.has(h) || (o = !1);
      }
    }
    let a = 0;
    for (const [h, d] of i)
      d > 2 && a++, this.byEdge.get(h)?.length !== d && (o = !1);
    i.size !== this.byEdge.size && (o = !1);
    let f = 0, c = 0;
    for (const [h, d] of this.byVertex)
      this.vertices.has(h) || (o = !1), d.size === 0 && c++, f += d.size;
    let l = 0;
    for (const [, h] of this.byEdge) {
      if (h.length !== 2) continue;
      const d = this.triangles.get(h[0]), g = this.triangles.get(h[1]), p = d.filter((w) => g.includes(w)), x = d.find((w) => !g.includes(w)), S = g.find((w) => !d.includes(w));
      if (p.length !== 2 || x === void 0 || S === void 0) {
        l++;
        continue;
      }
      const [b, k] = p.map((w) => this.vertices.get(w).forw);
      Gt(b, k, this.vertices.get(x).forw) * Gt(b, k, this.vertices.get(S).forw) !== -1 && l++;
    }
    f !== this.triangles.size * 3 && (o = !1);
    let u = 0;
    for (const [h, d] of this.edgeFlags)
      d & Vt && !this.byEdge.has(h) && u++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((h) => this.bad.has(h)),
      indexMatches: o,
      nonManifoldEdges: a,
      boundarySimple: this.computeBoundarySimple(),
      missingRequired: u,
      forbiddenBoundary: e,
      forbiddenEdge: s,
      forbiddenMatches: e === this.forbiddenBoundary && s === this.forbiddenEdge,
      forwArea: r,
      forwFolds: l,
      orphanVertices: c
    };
  }
}
const rr = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Nn(n, t, e, s, r) {
  const o = /* @__PURE__ */ new Map();
  for (const d of n) {
    const { index: g, geom: p } = d.properties.target;
    o.set(g, { forw: d.geometry.coordinates, bakw: p });
  }
  let i = 0, a = 0;
  for (const d of t.features) {
    const { a: g, b: p, c: x } = d.properties, [S, b, k] = [g, p, x].map(({ index: w }) => o.get(w));
    if (!S || !b || !k) return;
    const m = rr(S.forw, b.forw, k.forw);
    a += m, i += m * rr(S.bakw, b.bakw, k.bakw);
  }
  if ((i < 0 ? -1 : 1) !== r) return;
  const f = new hn(r, a < 0 ? -1 : 1), c = { mesh: f, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), u = n.map(() => []);
  let h = 1;
  for (const [d, g] of e)
    d < s && u[d].push(h), u[g].push(h), g < s && h++;
  n.forEach((d, g) => {
    const { index: p, geom: x } = d.properties.target, S = typeof p == "string" && p.startsWith("b"), b = f.addVertex(
      S ? { kind: "boundary", order: c.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      d.geometry.coordinates,
      x,
      S ? [re] : u[g]
    );
    l.set(p, b), c.indexOf.set(b, p), (S ? c.ring : c.interior).push(b);
  });
  for (const d of t.features) {
    const { a: g, b: p, c: x } = d.properties;
    f.addTriangle(l.get(g.index), l.get(p.index), l.get(x.index));
  }
  for (const [d, g] of e)
    f.setFlag(c.interior[d], c.interior[g], Vt);
  return f.boundarySimple = f.computeBoundarySimple(), c;
}
function Xa(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function qa(n) {
  return jr(n, n.mesh.triangles.values());
}
function jr(n, t) {
  const { mesh: e, indexOf: s } = n, r = [];
  for (const o of t) {
    const [i, a, f] = o.map((c) => e.vertices.get(c));
    r.push({
      type: "Feature",
      properties: {
        a: { geom: i.bakw, index: s.get(o[0]) },
        b: { geom: a.bakw, index: s.get(o[1]) },
        c: { geom: f.bakw, index: s.get(o[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[i.forw, a.forw, f.forw, i.forw]] }
    });
  }
  return { type: "FeatureCollection", features: r };
}
function Wr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let p = 0; p < s; p++)
    if (e.byEdge.get(at(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
    let x = 0;
    for (const S of e.byVertex.get(p)) {
      const b = e.triangles.get(S);
      for (let k = 0; k < 3; k++) {
        const m = b[k], w = b[(k + 1) % 3];
        (m === p || w === p) && e.byEdge.get(at(m, w)).length === 1 && x++;
      }
    }
    if (x !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of n.ring)
    for (const x of e.byVertex.get(p)) r.add(x);
  const o = (t.addPoints ?? []).map(({ index: p, forw: x, bakw: S }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, x, S)
  })), i = t.vertices.map(
    ({ forw: p, bakw: x }, S) => e.addVertex({ kind: "boundary", order: S }, p, x, [re])
  ), a = [...n.interior, ...o.map(({ vertex: p }) => p)], f = new Set(t.edit?.remove ?? []), c = [];
  for (const [p, x] of e.edgeFlags)
    x & Lt && c.push([p, x]);
  for (const [p, x] of c)
    x & ~Lt ? e.edgeFlags.set(p, x & ~Lt) : e.edgeFlags.delete(p);
  const l = [], u = [];
  for (const [p, x] of t.hull) {
    const S = a[p], b = a[x];
    if (S === void 0 || b === void 0 || f.has(S) || f.has(b)) continue;
    l.push([S, b]);
    const k = e.byEdge.get(at(S, b));
    k && !k.every((m) => r.has(m)) ? e.setFlag(S, b, Lt) : u.push([S, b, Lt]);
  }
  const h = e.replace(r, {
    ...t.edit,
    remove: [...n.ring, ...t.edit?.remove ?? []],
    add: [...i, ...o.map(({ vertex: p }) => p), ...t.edit?.add ?? []],
    outerRing: i,
    replacesWholeBoundary: !0,
    soft: u,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!h.ok) {
    for (const p of [...i].reverse()) e.dropVertex(p);
    for (const { vertex: p } of [...o].reverse()) e.dropVertex(p);
    for (const [p, x] of e.edgeFlags)
      x & Lt && (x & ~Lt ? e.edgeFlags.set(p, x & ~Lt) : e.edgeFlags.delete(p));
    for (const [p, x] of c) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | x);
    return h;
  }
  for (const p of n.ring) n.indexOf.delete(p);
  i.forEach((p, x) => n.indexOf.set(p, `b${x}`));
  for (const { index: p, vertex: x } of o) n.indexOf.set(x, p);
  n.ring = i, n.interior = a;
  const d = new Map(a.map((p, x) => [p, x])), g = [];
  for (const [p, x] of l)
    e.hasEdge(p, x) && (e.setFlag(p, x, Lt), g.push([d.get(p), d.get(x)]));
  return { ok: !0, applied: g, removed: h.removed, added: h.added };
}
function Ya(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const ja = 1e3, or = [5, 5, 12], Wa = 32, ir = 15e4, Ga = 1e3, Ha = 1e-7, zn = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Ka(n, t, e, s) {
  const r = n < t ? n : t, o = n < t ? t : n;
  let i = Math.imul(r + 1, 2654435761) ^ Math.imul(o + 1, 2246822507) ^ Math.imul(e + 1, 3266489909) ^ Math.imul(s + 1, 668265263);
  return i ^= i >>> 15, i = Math.imul(i, 739982445), i ^= i >>> 12, i = Math.imul(i, 695872825), i ^= i >>> 15, i >>> 0;
}
function Gr(n) {
  const [t, e, s] = [...n].sort((r, o) => r - o);
  return `${t},${e},${s}`;
}
function ar(n, t, e) {
  const s = (r, o, i) => {
    const a = o[0] - r[0], f = o[1] - r[1], c = i[0] - r[0], l = i[1] - r[1], u = (a * a + f * f) * (c * c + l * l);
    return u > 0 ? Math.abs(a * l - f * c) / Math.sqrt(u) : 0;
  };
  return Math.min(s(n, t, e), s(t, e, n), s(e, n, t));
}
function Qa(n) {
  const { triangles: t, byEdge: e, byVertex: s, vertexAt: r } = n, o = (l) => {
    const [u, h, d] = l.map(r);
    return Math.min(ar(u.forw, h.forw, d.forw), ar(u.bakw, h.bakw, d.bakw));
  }, i = /* @__PURE__ */ new Set();
  for (const [l, u] of t) n.original.has(Gr(u)) || i.add(l);
  const a = /* @__PURE__ */ new Map(), f = (l, u) => {
    const h = t.get(l), d = h[u], g = h[(u + 1) % 3], p = h[(u + 2) % 3], x = at(d, g);
    a.delete(x);
    const S = e.get(x);
    if (S.length !== 2 || n.required(x)) return;
    const b = S[0] === l ? S[1] : S[0];
    if (!i.has(l) && !i.has(b)) return;
    const k = t.get(b), m = k.find((E) => E !== d && E !== g);
    if (e.has(at(p, m))) return;
    const w = [
      [d, m, p],
      [m, g, p]
    ];
    if (n.forbidden(w[0]) || n.forbidden(w[1]) || !n.good(w[0]) || !n.good(w[1])) return;
    const v = Math.min(o(h), o(k));
    Math.min(o(w[0]), o(w[1])) > v * (1 + Ha) && a.set(x, { key: x, first: l, second: b, now: v, after: w });
  };
  for (const l of i) for (let u = 0; u < 3; u++) f(l, u);
  let c = 0;
  for (; c < Ga; c++) {
    let l;
    for (const p of a.values())
      (!l || p.now < l.now || p.now === l.now && p.key < l.key) && (l = p);
    if (!l) break;
    const [u, h] = t.get(l.first).filter((p) => t.get(l.second).includes(p)), d = /* @__PURE__ */ new Set([...t.get(l.first), ...t.get(l.second)]);
    n.remove(l.first), n.remove(l.second), i.delete(l.first), i.delete(l.second), a.delete(at(u, h));
    for (const p of l.after) i.add(n.add(p));
    const g = /* @__PURE__ */ new Set();
    for (const p of d) for (const x of s.get(p)) g.add(x);
    for (const p of g) for (let x = 0; x < 3; x++) f(p, x);
  }
  return c;
}
function Ja(n) {
  const t = [...n.triangles.keys()];
  if (t.length === 0) return;
  const e = /* @__PURE__ */ new Map(), s = t[0];
  e.set(s, [...n.triangles.get(s)]);
  const r = [s];
  for (let a = 0; a < r.length; a++) {
    const f = e.get(r[a]);
    for (let c = 0; c < 3; c++) {
      const l = f[c], u = f[(c + 1) % 3], h = n.byEdge.get(at(l, u));
      if (h.length > 2) return;
      for (const d of h) {
        if (d === r[a]) continue;
        const g = n.triangles.get(d), p = g.indexOf(u), S = g[(p + 1) % 3] === l ? [...g] : [g[0], g[2], g[1]], b = e.get(d);
        if (b) {
          const k = b.indexOf(u);
          if (b[(k + 1) % 3] !== l) return;
          continue;
        }
        e.set(d, S), r.push(d);
      }
    }
  }
  if (e.size !== t.length) return;
  let o = 0;
  for (const [a, f, c] of e.values())
    o += zn(n.vertices.get(a).forw, n.vertices.get(f).forw, n.vertices.get(c).forw);
  const i = (o < 0 ? -1 : 1) !== n.forwSign;
  return t.map((a) => {
    const [f, c, l] = e.get(a);
    return i ? [f, l, c] : [f, c, l];
  });
}
function Za(n, t, e = !0) {
  if (!n.boundarySimple) return;
  const s = Ja(n);
  if (!s) return;
  const r = (h) => n.vertices.get(h), o = /* @__PURE__ */ new Map();
  for (const [h, d] of n.vertices) o.set(h, d.groups.includes(re));
  const i = (h) => [h[0], h[1]], a = /* @__PURE__ */ new Map(), f = (h) => {
    const d = Math.min(h[0], h[1], h[2]), g = h.indexOf(d), p = `${h[g]},${h[(g + 1) % 3]},${h[(g + 2) % 3]}`, x = a.get(p);
    if (x !== void 0) return x;
    const S = r(h[0]), b = r(h[1]), k = r(h[2]), m = zn(S.forw, b.forw, k.forw), w = m === n.forwSign && m * zn(S.bakw, b.bakw, k.bakw) === n.sigma && !(o.get(h[0]) && o.get(h[1]) && o.get(h[2])) && !t([i(S.forw), i(b.forw), i(k.forw)]) && !t([i(S.bakw), i(b.bakw), i(k.bakw)]);
    return a.set(p, w), w;
  }, c = (h) => {
    const d = n.forbiddenGroup(h[0], h[1], h[2]);
    return d !== void 0 && d !== re;
  }, l = s.reduce((h, d) => h + (f(d) ? 0 : 1), 0);
  if (l === 0 || l > Wa) return;
  let u = 0;
  for (let h = 0; h < or.length && u < ir; h++) {
    const d = or[h], g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set();
    let b = 0;
    const k = (M) => {
      const y = b++;
      g.set(y, M);
      for (let T = 0; T < 3; T++) {
        const O = at(M[T], M[(T + 1) % 3]), R = p.get(O);
        R ? R.push(y) : p.set(O, [y]);
        let B = x.get(M[T]);
        B || x.set(M[T], B = /* @__PURE__ */ new Set()), B.add(y);
      }
      return f(M) || S.add(y), y;
    }, m = (M) => {
      const y = g.get(M);
      g.delete(M);
      for (let T = 0; T < 3; T++) {
        const O = at(y[T], y[(T + 1) % 3]), R = p.get(O);
        R.length === 1 ? p.delete(O) : R.splice(R.indexOf(M), 1), x.get(y[T]).delete(M);
      }
      S.delete(M);
    };
    for (const M of s) k([...M]);
    const w = /* @__PURE__ */ new Map();
    let v = S.size, E = 0;
    for (let M = 0; M < ja && S.size > 0 && u < ir; M++) {
      const y = /* @__PURE__ */ new Set();
      for (const R of S)
        for (const B of g.get(R))
          for (const I of x.get(B)) y.add(I);
      const T = /* @__PURE__ */ new Set();
      let O;
      for (const R of y) {
        const B = g.get(R);
        for (let I = 0; I < 3; I++) {
          const _ = B[I], A = B[(I + 1) % 3], N = B[(I + 2) % 3], C = at(_, A);
          if (T.has(C)) continue;
          T.add(C), u++;
          const V = p.get(C);
          if (V.length !== 2 || (n.edgeFlags.get(C) ?? 0) & Vt) continue;
          const F = V[0] === R ? V[1] : V[0], D = g.get(F), L = D.find((G) => G !== _ && G !== A), $ = at(N, L);
          if (p.has($)) continue;
          const q = [
            [_, L, N],
            [L, A, N]
          ];
          if ((c(q[0]) ? 1 : 0) + (c(q[1]) ? 1 : 0) - (c(B) ? 1 : 0) - (c(D) ? 1 : 0) > 0) continue;
          const Y = (f(q[0]) ? 0 : 1) + (f(q[1]) ? 0 : 1) - (S.has(R) ? 1 : 0) - (S.has(F) ? 1 : 0);
          if ((w.get($) ?? 0) > M && S.size + Y >= v) continue;
          const X = Ka(_, A, M, h);
          (!O || Y < O.delta || Y === O.delta && X < O.order) && (O = { delta: Y, order: X, first: R, second: F, after: q, key: C });
        }
      }
      if (!O) break;
      m(O.first), m(O.second), k(O.after[0]), k(O.after[1]), E++, w.set(O.key, M + d), S.size < v && (v = S.size);
    }
    if (S.size === 0) {
      const M = e ? Qa({
        triangles: g,
        byEdge: p,
        byVertex: x,
        add: k,
        remove: m,
        good: f,
        forbidden: c,
        vertexAt: r,
        required: (y) => ((n.edgeFlags.get(y) ?? 0) & Vt) !== 0,
        original: new Set(s.map(Gr))
      }) : 0;
      return { triangles: [...g.values()], flips: E, round: h, smoothed: M };
    }
  }
}
const tc = 4, Un = 32, ec = 1, nc = 1, sc = 0.4, Hr = 4, rc = 1e-4, Jn = 0.25, Kr = 0.01, se = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function Rn(n, t, e) {
  const s = t.filter((c) => !String(c.properties.target.index).startsWith("b")).map((c) => ({
    id: c.properties.target.index,
    paper: c.geometry.coordinates,
    geo: c.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = n.features.map((c) => {
    const { a: l, b: u, c: h } = c.properties, [d, g, p] = c.geometry.coordinates[0];
    r.add(se(l.index, u.index)), r.add(se(l.index, h.index)), r.add(se(u.index, h.index));
    const x = Math.sign(ct(d[0], d[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(l.geom[0], l.geom[1], u.geom[0], u.geom[1], h.geom[0], h.geom[1]));
    return x > 0 ? o++ : x < 0 && i++, {
      ids: [String(l.index), String(u.index), String(h.index)],
      paper: [d, g, p],
      geo: [l.geom, u.geom, h.geom],
      sign: x
    };
  }), f = e.filter(([c, l]) => !r.has(se(s[c].id, s[l].id)));
  return { points: s, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: f };
}
function Zn(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function Qr(n, [t, e], { lambda: s = Jn, epsilon: r = rc } = {}) {
  const { points: o, majority: i } = n, a = o[t], f = o[e], c = o.reduce((A, N) => A + N.paper[0], 0) / o.length, l = o.reduce((A, N) => A + N.paper[1], 0) / o.length, u = Math.sign(ct(a.paper[0], a.paper[1], f.paper[0], f.paper[1], c, l));
  if (u === 0) return;
  const h = u * i, d = [f.paper[0] - a.paper[0], f.paper[1] - a.paper[1]], g = [f.geo[0] - a.geo[0], f.geo[1] - a.geo[1]], p = Math.hypot(d[0], d[1]), x = Math.hypot(g[0], g[1]);
  if (!(p > 0 && x > 0)) return;
  const S = [];
  for (const A of o) {
    if (A === a || A === f) continue;
    const N = ct(a.geo[0], a.geo[1], f.geo[0], f.geo[1], A.geo[0], A.geo[1]);
    if (N * h >= 0) continue;
    const C = ((A.geo[0] - a.geo[0]) * g[0] + (A.geo[1] - a.geo[1]) * g[1]) / (x * x), V = ((A.paper[0] - a.paper[0]) * d[0] + (A.paper[1] - a.paper[1]) * d[1]) / (p * p);
    C > 0 && C < 1 && V > 0 && V < 1 && S.push({ id: A.id, u: C, t: V, d: Math.abs(N) / x });
  }
  const b = S.length > 0;
  b || S.push({ u: 0.5, t: 0.5, d: 0 });
  const k = S.reduce((A, N) => N.d > A.d ? N : A);
  let m = 0;
  for (const A of S)
    m = Math.max(m, A.u <= k.u ? A.d * k.u / A.u : A.d * (1 - k.u) / (1 - A.u));
  m *= 1 + s;
  const w = [-d[1] / p * u, d[0] / p * u], v = [-g[1] / x * h, g[0] / x * h], E = (A) => [
    a.paper[0] + A * d[0] + r * p * w[0],
    a.paper[1] + A * d[1] + r * p * w[1]
  ], M = (A, N, C, V) => ({
    paper: E(A),
    foot: [a.geo[0] + N * g[0], a.geo[1] + N * g[1]],
    normal: v,
    height: C,
    chord: x,
    protrusion: k.d,
    ...V === void 0 ? {} : { anchor: V }
  }), y = [M(k.t, k.u, m, b ? k.id : void 0)], T = [...S].sort((A, N) => A.u - N.u), O = [{ u: 0, d: 0 }], R = (A, N, C) => (N.u - A.u) * (C.d - A.d) - (N.d - A.d) * (C.u - A.u);
  for (const A of [...T, { u: 1, d: 0 }]) {
    for (; O.length >= 2 && R(O[O.length - 2], O[O.length - 1], A) >= 0; ) O.pop();
    O.push(A);
  }
  const B = s * k.d, I = [];
  let _ = 0;
  for (const A of O.slice(1, -1))
    A.t === void 0 || !(A.t > _) || (_ = A.t, I.push(M(A.t, A.u, A.d + B, b ? A.id : void 0)));
  return {
    edge: [a.id, f.id],
    variants: b && I.length > 1 ? [y, I] : [y]
  };
}
function oc(n, t, e, { lambda: s = Jn, mu: r = Kr, maxIterations: o = Hr } = {}) {
  let i = n.map((a, f) => ({ ray: { ...a }, index: f }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const f = e(i.map(({ ray: u }) => [u.paper, Zn(u)]));
    if (!f) return;
    let c = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [u, { ray: h }] of i.entries()) {
      const d = `e${t + u}`;
      let g = -1 / 0, p = 1 / 0, x = 0;
      for (const m of f.triangles) {
        const w = m.ids.indexOf(d);
        if (w < 0) continue;
        m.sign !== f.majority && x++;
        const v = m.geo[(w + 1) % 3], E = m.geo[(w + 2) % 3], M = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), y = ct(h.foot[0], h.foot[1], v[0], v[1], E[0], E[1]), T = ct(h.foot[0] + h.normal[0], h.foot[1] + h.normal[1], v[0], v[1], E[0], E[1]) - y, O = M * f.majority;
        if (T === 0) {
          y * O <= 0 && (g = 1 / 0);
          continue;
        }
        const R = -y / T;
        T * O > 0 ? g = Math.max(g, R) : p = Math.min(p, R);
      }
      if (!(g < p)) {
        l.add(u);
        continue;
      }
      const S = Math.min(Math.max(s * Math.max(g, h.protrusion), r * h.chord), (p - g) / 2), b = Math.max(g, 0) + S, k = Math.abs(b - h.height) > 1e-9 * h.chord;
      (x > 0 || k) && (k && (c = !0), h.height = b);
    }
    if (l.size > 0 && (i = i.filter((u, h) => !l.has(h)), c = !0), !c) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function ic(n, t) {
  const e = (i) => typeof i == "string" && i.startsWith("e") && Number(i.slice(1)) >= t ? Number(i.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: i } of n.triangles)
    s.add(se(i[0], i[1])), s.add(se(i[0], i[2])), s.add(se(i[1], i[2]));
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [i, a] of n.hullEdges) {
    const f = s.has(se(n.points[i].id, n.points[a].id));
    for (const c of [i, a]) {
      const l = e(n.points[c].id);
      l !== void 0 && (o.add(l), f || r.add(l));
    }
  }
  for (const i of n.points) {
    const a = e(i.id);
    a !== void 0 && !o.has(a) && r.add(a);
  }
  return r;
}
function ac(n, t) {
  const e = {
    rounds: 0,
    builds: 0,
    cost: 0,
    budget: 0,
    batches: 0,
    perEdge: 0,
    multiPoint: 0,
    culpritRetries: 0,
    extraBuilds: 0
  };
  let s = [], r = [], o = t, i = n.snapshot();
  const a = /* @__PURE__ */ new Set(), f = ec * n.baseCost;
  e.budget = f;
  const c = n.buildCost();
  let l = 0;
  const u = () => l * sc + n.buildCost() - c, h = () => u() >= f;
  let d = !1;
  const g = () => {
    const m = Math.ceil(f - u()), w = d && m < Math.ceil(f);
    return d = !1, !w || e.extraBuilds >= nc ? h() ? 0 : Math.max(1, m) : (e.extraBuilds++, Math.max(1, Math.ceil(f)));
  }, p = (m) => {
    if (!h())
      return e.builds++, l++, n.measure(m);
  }, x = (m) => [m.paper, Zn(m)], S = (m, w, v) => {
    const E = oc(
      m.map(({ ray: M }) => M),
      w,
      (M) => p([...s, ...M]),
      { maxIterations: v }
    );
    return E?.rays.map((M, y) => ({ ray: M, edge: m[E.kept[y]].edge }));
  }, b = (m, w) => m.length === w.length && m.every(({ ray: v }, E) => Math.abs(v.height - w[E].ray.height) <= 1e-9 * v.chord), k = (m) => {
    if (m.length === 0 || s.length + m.length > Un) return !1;
    const w = n.edgeBase + s.length;
    let v = S(m, w, 1), E = !1;
    for (; v && v.length > 0; ) {
      const M = g();
      if (M === 0) break;
      const y = [...s, ...v.map(({ ray: _ }) => x(_))];
      e.builds++;
      const T = n.build(y, M), O = T && "result" in T ? T : void 0, R = O ? ic(O.analysis, w) : void 0;
      if (O && R.size === 0)
        return r = r.concat(
          v.map(({ ray: _, edge: A }, N) => ({
            node: w + N,
            kind: "hullEdge",
            edge: A,
            ..._.anchor === void 0 ? {} : { anchor: _.anchor }
          }))
        ), s = y, o = O, i = n.snapshot(), !0;
      if (n.restore(i), O && R.size < v.length) {
        v = v.filter((_, A) => !R.has(w + A)), d = !0;
        continue;
      }
      const B = T && !("result" in T) ? T : void 0;
      if (B) {
        const _ = new Set(B.culprits.filter((A) => A >= w && A < w + v.length));
        if (_.size > 0 && _.size < v.length) {
          v = v.filter((A, N) => !_.has(w + N)), e.culpritRetries++, d = !0;
          continue;
        }
      }
      if (E) return !1;
      E = !0;
      const I = S(v, w, Hr);
      if (!I || b(I, v)) return !1;
      v = I;
    }
    return !1;
  };
  for (let m = 1; m <= tc && !h(); m++) {
    const { analysis: w } = o, v = [];
    for (const M of w.dropped) {
      const y = M.map((O) => w.points[O].paper.join(",")).join("|");
      if (a.has(y) || (a.add(y), s.length + v.length + 1 > Un)) continue;
      const T = Qr(w, M);
      T && v.push(T);
    }
    if (v.length === 0) break;
    e.rounds = m;
    const E = (M, y) => y.map((T) => ({ ray: T, edge: M.edge }));
    if (k(v.flatMap((M) => E(M, M.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const M of v)
      for (const [y, T] of M.variants.entries()) {
        if (h()) break;
        if (k(E(M, T))) {
          e.perEdge++, y > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(i), e.cost = u(), { pairs: s, records: r, result: o.result, diagnostics: e };
}
const cc = 32, fc = 64, lc = 1e-3, uc = 1e9, hc = Math.sign(ke(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1));
function dc(n, t, e, s) {
  const r = t.length, o = t.map((B) => ({
    id: B.properties.target.index,
    paper: B.geometry.coordinates,
    geo: B.properties.target.geom
  }));
  let i;
  const a = (B) => typeof B == "number" && o[B]?.id === B ? B : (i || (i = /* @__PURE__ */ new Map(), o.forEach((I, _) => i.set(I.id, _))), i.get(B)), f = n.features.length, c = new Int32Array(f * 3), l = new Int8Array(f), u = new Int8Array(f);
  let h = 0, d = 0;
  for (let B = 0; B < f; B++) {
    const { a: I, b: _, c: A } = n.features[B].properties, N = a(I.index), C = a(_.index), V = a(A.index);
    if (N === void 0 || C === void 0 || V === void 0) return { pairs: [], records: [], flips: 0 };
    c[B * 3] = N, c[B * 3 + 1] = C, c[B * 3 + 2] = V;
    const F = o[N], D = o[C], L = o[V];
    l[B] = Math.sign(ct(F.paper[0], F.paper[1], D.paper[0], D.paper[1], L.paper[0], L.paper[1])), u[B] = l[B] * Math.sign(ct(F.geo[0], F.geo[1], D.geo[0], D.geo[1], L.geo[0], L.geo[1])), u[B] > 0 ? h++ : u[B] < 0 && d++;
  }
  const g = h >= d ? 1 : -1, p = f - (g > 0 ? h : d), x = { pairs: [], records: [], flips: p };
  if (p === 0) return x;
  const S = new Int32Array(r + 1);
  for (let B = 0; B < c.length; B++) S[c[B] + 1]++;
  for (let B = 0; B < r; B++) S[B + 1] += S[B];
  const b = new Int32Array(c.length), k = S.slice(0, r);
  for (let B = 0; B < c.length; B++) b[k[c[B]]++] = Math.floor(B / 3);
  const m = (B, I, _) => {
    const [A, N] = S[I + 1] - S[I] <= S[_ + 1] - S[_] ? [I, _] : [_, I];
    for (let C = S[A]; C < S[A + 1]; C++) {
      const V = b[C];
      if (V !== B && (c[V * 3] === N || c[V * 3 + 1] === N || c[V * 3 + 2] === N)) return V;
    }
    return -1;
  };
  let w;
  const v = (B, I) => {
    if (e.length === 0) return !1;
    if (!w) {
      w = /* @__PURE__ */ new Set();
      for (const [_, A] of e) w.add(_ < A ? _ * r + A : A * r + _);
    }
    return w.has(B < I ? B * r + I : I * r + B);
  }, E = [];
  for (let B = 0; B < c.length; B++) {
    const I = Math.floor(B / 3);
    m(I, c[B], c[I * 3 + (B + 1) % 3]) < 0 && E.push(B);
  }
  const M = gc(o, c, l, u, g, E), y = new Uint8Array(f), T = new Int32Array(f);
  let O = 0, R = 0;
  for (let B = 0; B < E.length; B++) {
    if (!M[B]) continue;
    if (x.pairs.length >= Un || R >= cc) break;
    const I = E[B], _ = Math.floor(I / 3), A = I % 3, N = c[I], C = c[_ * 3 + (A + 1) % 3];
    if (v(N, C)) continue;
    R++;
    const V = Qr({ points: o, majority: g }, [N, C]), F = V?.variants[0][0];
    if (F?.anchor === void 0) continue;
    const [D, L] = F.paper, $ = (Q) => {
      const Z = o[c[Q * 3]].paper, H = o[c[Q * 3 + 1]].paper, J = o[c[Q * 3 + 2]].paper;
      return Math.sign(ke(Z[0], Z[1], H[0], H[1], J[0], J[1], D, L)) * l[Q] === hc;
    };
    if (!$(_)) continue;
    const q = [_];
    T[_] = ++O;
    let U = -1 / 0, Y = 1 / 0, X = !1, G = !0;
    for (let Q = 0; Q < q.length && G; Q++) {
      const Z = q[Q];
      y[Z] && (G = !1), u[Z] !== g && (X = !0);
      for (let H = 0; H < 3 && G; H++) {
        const J = c[Z * 3 + H], it = c[Z * 3 + (H + 1) % 3], P = m(Z, J, it);
        if (P < 0 && Z === _ && H === A) continue;
        if (P >= 0 && !v(J, it)) {
          if (T[P] === O) continue;
          if ($(P)) {
            T[P] = O, q.push(P);
            continue;
          }
        }
        const z = o[J], j = o[it], st = Math.sign(ct(z.paper[0], z.paper[1], j.paper[0], j.paper[1], D, L));
        if (st !== l[Z]) {
          G = !1;
          break;
        }
        const et = ct(z.geo[0], z.geo[1], j.geo[0], j.geo[1], F.foot[0], F.foot[1]), ft = ct(
          z.geo[0],
          z.geo[1],
          j.geo[0],
          j.geo[1],
          F.foot[0] + F.normal[0],
          F.foot[1] + F.normal[1]
        ) - et, Mt = st * g;
        if (ft === 0) {
          et * Mt <= 0 && (U = 1 / 0);
          continue;
        }
        const St = -et / ft;
        ft * Mt > 0 ? U = Math.max(U, St) : Y = Math.min(Y, St);
      }
    }
    if (!G || !X || !(U < Y)) continue;
    const K = Math.min(
      Math.max(Jn * Math.max(U, F.protrusion), Kr * F.chord),
      (Y - U) / 2
    );
    for (const Q of q) y[Q] = 1;
    x.records.push({
      node: s + x.pairs.length,
      kind: "hullEdge",
      edge: V.edge,
      anchor: F.anchor
    }), x.pairs.push([F.paper, Zn({ ...F, height: Math.max(U, 0) + K })]);
  }
  return x;
}
function gc(n, t, e, s, r, o) {
  const i = new Uint8Array(o.length), a = new Float64Array(o.length * 5);
  for (let c = 0; c < o.length; c++) {
    const l = Math.floor(o[c] / 3), u = n[t[o[c]]].paper, h = n[t[l * 3 + (o[c] + 1) % 3]].paper;
    a.set([u[0], u[1], h[0] - u[0], h[1] - u[1], Math.hypot(h[0] - u[0], h[1] - u[1])], c * 5);
  }
  let f = fc * n.length;
  for (let c = 0; c < e.length && f > 0; c++) {
    if (s[c] === r || e[c] === 0) continue;
    f -= o.length;
    const l = n[t[c * 3]].paper, u = n[t[c * 3 + 1]].paper, h = n[t[c * 3 + 2]].paper, d = u[0] - l[0], g = u[1] - l[1], p = h[0] - l[0], x = h[1] - l[1], S = 2 * (d * x - g * p), b = l[0] + (x * (d * d + g * g) - g * (p * p + x * x)) / S, k = l[1] + (d * (p * p + x * x) - p * (d * d + g * g)) / S, m = Math.hypot(b - l[0], k - l[1]);
    for (let w = 0; w < o.length; w++) {
      if (i[w]) continue;
      const v = a[w * 5 + 4];
      if (!(m < uc * v)) {
        i[w] = 1;
        continue;
      }
      const E = a[w * 5 + 2], M = a[w * 5 + 3], y = b - a[w * 5], T = k - a[w * 5 + 1], O = Math.min(1, Math.max(0, (y * E + T * M) / (v * v)));
      Math.hypot(y - O * E, T - O * M) <= m + lc * v && (i[w] = 1);
    }
  }
  return i;
}
function Bn(n) {
  let t = 0, e = 0;
  for (const s of n.features) {
    const { a: r, b: o, c: i } = s.properties, [a, f, c] = s.geometry.coordinates[0], l = Math.sign(ct(a[0], a[1], f[0], f[1], c[0], c[1])) * Math.sign(ct(r.geom[0], r.geom[1], o.geom[0], o.geom[1], i.geom[0], i.geom[1]));
    l > 0 ? t++ : l < 0 && e++;
  }
  return n.features.length - Math.max(t, e);
}
const Xn = new Float64Array(1), pc = new BigUint64Array(Xn.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Xn[0] = n, pc[0] += n > 0 ? 1n : -1n, Xn[0]);
}
function Nt(n) {
  return -ht(-n);
}
const cr = (() => {
  const n = 11102230246251565e-32;
  return ht(3 * n / (1 - 3 * n));
})(), xt = {
  add: (n, t) => [Nt(n[0] + t[0]), ht(n[1] + t[1])],
  sub: (n, t) => [Nt(n[0] - t[1]), ht(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [Nt(Math.min(...e)), ht(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (n) => n[0] <= 0 && n[1] >= 0 ? 0 : Math.min(Math.abs(n[0]), Math.abs(n[1])),
  absHi: (n) => Math.max(Math.abs(n[0]), Math.abs(n[1])),
  has0: (n) => n[0] <= 0 && n[1] >= 0
};
function Cn(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ht(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function an(n, t, e, s) {
  const r = ht(e + s);
  return [Nt(Nt(n - t) - r), ht(ht(n - t) + r)];
}
function mc(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const f of [n[0], n[e]])
    for (const c of [0, 1]) {
      const l = Cn(f[c]);
      r = ht(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const o = Nt(1 - ht(4 * t * cr)), i = ht(ht(s + r) / o), a = ht(ht(t * cr) * i);
  return {
    e: n.map((f) => [
      ht(Cn(f[0]) + a),
      ht(Cn(f[1]) + a)
    ]),
    Cplus: i
  };
}
function wc(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function fr(n, t = 2) {
  const { e } = mc(n, t), s = n.length - 1, r = [0], o = [0];
  let i = !0;
  for (let g = 1; g <= s; g++) {
    const p = an(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), x = an(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), S = xt.absLo(p), b = xt.absHi(p), k = xt.absLo(x), m = xt.absHi(x), w = Math.max(0, Nt(Math.sqrt(Nt(Nt(S * S) + Nt(k * k))))), v = ht(Math.sqrt(ht(ht(b * b) + ht(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (i = !1), r.push(w), o.push(v);
  }
  const a = [0], f = [0];
  for (let g = 1; g <= s; g++)
    a.push(Nt(a[g - 1] + r[g])), f.push(ht(f[g - 1] + o[g]));
  const c = new Array(s + 1).fill(0), l = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    c[g] = Nt(c[g + 1] + r[g + 1]), l[g] = ht(l[g + 1] + o[g + 1]);
  const u = wc(n), h = [], d = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      h.push([0, 0]), d.push(0);
      continue;
    }
    if (g === s) {
      h.push([1, 1]), d.push(0);
      continue;
    }
    const p = Math.max(0, Nt(a[g] / ht(a[g] + l[g]))), x = Math.min(1, ht(f[g] / Nt(f[g] + c[g])));
    h.push([p, x]), d.push(ht(Math.max(Math.abs(u[g] - p), Math.abs(u[g] - x))));
  }
  for (let g = 1; g <= s; g++) u[g] > u[g - 1] || (i = !1);
  return { I: h, E: d, r: u, e, ok: i };
}
const Ke = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], lr = (n) => [n[0], [-n[1][1], -n[1][0]]];
function vc(n, t, e, s) {
  const r = n.length - 1, o = (h, d, g, p) => [
    an(h[g][0], h[p][0], d[g][0], d[p][0]),
    an(h[g][1], h[p][1], d[g][1], d[p][1])
  ];
  let i = 0, a = -1;
  for (let h = 1; h <= r; h++) {
    const d = Math.hypot(n[h][0] - n[0][0], n[h][1] - n[0][1]);
    d > a && (a = d, i = h);
  }
  if (!(a > 0)) return !1;
  const f = o(n, e, i, 0), c = o(t, s, i, 0);
  if (xt.has0(f[0]) && xt.has0(f[1])) return !1;
  let l = !0, u = !0;
  for (let h = 1; h <= r; h++) {
    const d = o(t, s, h, 0), g = o(n, e, h, 0), p = Ke(d, f), x = Ke(g, c);
    xt.has0(xt.sub(p[0], x[0])) && xt.has0(xt.sub(p[1], x[1])) || (l = !1);
    const S = Ke(d, lr(f)), b = Ke(lr(g), c);
    if (xt.has0(xt.sub(S[0], b[0])) && xt.has0(xt.sub(S[1], b[1])) || (u = !1), !l && !u) return !1;
  }
  return l || u;
}
function bc(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const o = fr(n), i = fr(t);
  if (!o.ok || !i.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, f = 0, c = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(o.r[g] - i.r[g]) <= e || (a = !1), f = Math.max(f, o.E[g]), c = Math.max(c, i.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let g = 1; g <= r; g++) {
    if (o.I[g][1] < i.I[g][0] || i.I[g][1] < o.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ht(o.E[g] + i.E[g]), s);
    l.push(p);
    const x = ht(Math.abs(o.r[g] - i.r[g]));
    if (!(x <= e || x <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!vc(n, t, o.e, i.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const u = ht(f + c);
  let h = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(o.I[g][1], i.I[g][1]), x = Math.min(o.I[g + 1][0], i.I[g + 1][0]);
    h = Math.min(h, Nt(x - p));
  }
  const d = Math.max(e, Math.min(u, s));
  if (!(h > ht(d + u))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(o.r[g] - i.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const yc = 256 * Number.EPSILON, Jr = 4, xc = 1e-9;
function kc(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function Mc(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function Sc(n, t, e = Jr) {
  const s = (o) => {
    let i = 0;
    for (let f = 1; f < o.length; f++)
      i += Math.sqrt(
        Math.pow(o[f][0] - o[f - 1][0], 2) + Math.pow(o[f][1] - o[f - 1][1], 2)
      );
    const a = kc(Mc(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, r = yc + e * (s(n) + s(t));
  return Math.min(r, xc);
}
function Ec(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), o = new Int32Array(t.length).fill(-1), i = n.length - 2, a = t.length - 2;
  if (i < 1 || a < 1) return { illstToMerc: r, mercToIllst: o };
  const f = (v, E) => Math.abs(t[E + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === E && s[v] === !0;
  let c = i, l = -1, u = a, h = -1;
  for (let v = 0; v < i; v++)
    for (let E = 0; E < a; E++)
      f(v, E) && (c = Math.min(c, v), l = Math.max(l, v), u = Math.min(u, E), h = Math.max(h, E));
  if (l < 0) return { illstToMerc: r, mercToIllst: o };
  const d = l - c + 1, g = h - u + 1, p = g + 1, x = new Int32Array((d + 1) * p), S = new Float64Array((d + 1) * p), b = new Uint8Array((d + 1) * p), k = (v, E, M, y) => v > M || v === M && E < y;
  for (let v = 1; v <= d; v++)
    for (let E = 1; E <= g; E++) {
      const M = v * p + E, y = M - p, T = M - 1;
      let O = x[y], R = S[y], B = 0;
      k(x[T], S[T], O, R) && (O = x[T], R = S[T], B = 1);
      const I = c + v - 1, _ = u + E - 1;
      if (f(I, _)) {
        const A = y - 1, N = x[A] + 1, C = S[A] + Math.abs(t[_ + 1][3] - n[I + 1][3]);
        k(N, C, O, R) && (O = N, R = C, B = 2);
      }
      x[M] = O, S[M] = R, b[M] = B;
    }
  let m = d, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const E = c + m - 1 + 1, M = u + w - 1 + 1;
      r[E] = M, o[M] = E, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: o };
}
function Zr(n, t, e, s = Jr) {
  const r = Wn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const o = Sc(n, t, s);
  let i;
  e === "perPoint" && bc(n, t, o).ok && (i = n.map(() => !0));
  const a = [n, t].map((d) => {
    const g = d.map((x, S, b) => {
      if (S === 0) return 0;
      const k = b[S - 1];
      return Math.sqrt(
        Math.pow(x[0] - k[0], 2) + Math.pow(x[1] - k[1], 2)
      );
    }), p = g.reduce((x, S, b) => b === 0 ? [0] : (x.push(x[b - 1] + S), x), []);
    return p.map((x, S, b) => {
      const k = x / b[b.length - 1];
      return [d[S], g[S], p[S], k];
    });
  }), { illstToMerc: f, mercToIllst: c } = Ec(a[0], a[1], o, i), l = [f, c], u = (d, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - d) <= o) return !0;
    return !1;
  }, h = [];
  return a.forEach((d, g) => {
    const p = a[g ? 0 : 1];
    d.forEach((x, S) => {
      if (S === 0 || S === d.length - 1) return;
      const b = x[0], k = x[3], m = l[g][S];
      if (m >= 0) {
        g === 0 && h.push([b, p[m][0], k]);
        return;
      }
      if (!u(k, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], E = p[w + 1], M = v[3], y = E[3];
          if (M < k && y > k) {
            const T = (k - M) / (y - M), O = [
              (E[0][0] - v[0][0]) * T + v[0][0],
              (E[0][1] - v[0][1]) * T + v[0][1]
            ];
            h.push(
              g === 0 ? [b, O, k] : [O, b, k]
            );
            return;
          }
        }
    });
  }), h.sort((d, g) => d[2] - g[2]);
}
const to = /* @__PURE__ */ new WeakSet();
function _c(n) {
  to.add(n);
}
function eo(n) {
  return n !== void 0 && to.has(n);
}
const Ac = 5e-3, Ic = 0.999, ur = 1e-9, Tc = (n, t) => {
  const e = Et(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function hr(n, t) {
  const e = rn(n, t), s = Tc(n, t) - e * 10;
  return s < ur ? [e, (e + 35) % 36] : s > 10 - ur ? [e, (e + 1) % 36] : [e];
}
function dr(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], o = n[(s + 1) % n.length], i = Math.sign(ct(r[0], r[1], o[0], o[1], t[0], t[1]));
    if (i === 0) return !1;
    if (e === 0) e = i;
    else if (i !== e) return !1;
  }
  return e !== 0;
}
class ts {
  /** 両面の凸包（内側の点の全部で取る）と、凸包の辺の上にある頂点 */
  hull;
  hullVertices = /* @__PURE__ */ new Set();
  /** 対応点の外接矩形（紙の面）と、その端を与える頂点 */
  box;
  /** 区分ごとの、最も外側の点までの距離（点が無い区分は −1）と、その頂点 */
  binMax = new Array(36).fill(-1);
  binHolders = /* @__PURE__ */ new Set();
  /** 補助頂点の輪（地理面）と、扇形の中心 */
  ring;
  /** world file 外周の網では、地理面の中心を持たない（補助頂点の地理面の位置は、world file から直接決まる） */
  centroid;
  /** 内側の点（対応点と中継点）の紙の面の座標の和と数。帯を作ったときの平均 */
  sum = [0, 0];
  count = 0;
  mean0 = [0, 0];
  diagonal;
  constructor(t) {
    const { mesh: e } = t, s = (l) => e.vertices.get(l);
    this.ring = t.ring.map((l) => s(l).bakw);
    const r = [...t.gcps, ...t.nodeOrder()], o = new Set(t.supplements.map(({ vertex: l }) => l));
    for (const l of r)
      o.has(l) || (this.sum[0] += s(l).forw[0], this.sum[1] += s(l).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const i = (l) => {
      const u = ue(r.map((h) => s(h)[l]));
      for (const [h, d] of u)
        this.hullVertices.add(r[h]), this.hullVertices.add(r[d]);
      return u.map(([h]) => s(r[h])[l]);
    };
    this.hull = { forw: i("forw"), bakw: i("bakw") };
    const a = t.gcps.map((l) => s(l).forw[0]), f = t.gcps.map((l) => s(l).forw[1]);
    this.box = {
      minx: Math.min(...a),
      maxx: Math.max(...a),
      miny: Math.min(...f),
      maxy: Math.max(...f)
    }, this.diagonal = Math.hypot(
      this.box.maxx - this.box.minx,
      this.box.maxy - this.box.miny
    );
    const c = new Array(36).fill(void 0);
    for (const l of r) {
      const { forw: u } = s(l), h = this.forwDistance(u);
      if (h !== 0)
        for (const d of hr(u, this.centroid.forw))
          h > this.binMax[d] && (this.binMax[d] = h, c[d] = l);
    }
    for (const l of c)
      l !== void 0 && this.binHolders.add(l);
  }
  /**
   * 判定できない網（補助頂点の輪が網の外周でない網）では null。
   *
   * world file 外周の網は、補助頂点の地理面の位置を world file から直接決め、囲みの拡大を通らないので、
   * C5・C6（地理面の輪との関係）は見ない。紙の面の条件（C2〜C4・C7）は、扇形の網と同じ。
   */
  static of(t) {
    if (!t.centroid && !t.isWorldFile || t.ring.length < 3) return null;
    const e = t.mesh.boundaryRing();
    if (!e || e.length !== t.ring.length) return null;
    const s = new Set(t.ring);
    return e.every((r) => s.has(r)) ? new ts(t) : null;
  }
  forwDistance(t) {
    return Math.hypot(
      t[0] - this.centroid.forw[0],
      t[1] - this.centroid.forw[1]
    );
  }
  /**
   * 地理面で、重心から輪までの距離に対する、重心から点までの距離の比（輪の内側なら 1 未満）。
   * 輪と交わらない方向なら Infinity。
   */
  ringRatio(t) {
    const e = this.centroid.bakw;
    if (!e) return 0;
    const s = t[0] - e[0], r = t[1] - e[1];
    let o = 1 / 0;
    for (let i = 0; i < this.ring.length; i++) {
      const a = this.ring[i], f = this.ring[(i + 1) % this.ring.length], c = f[0] - a[0], l = f[1] - a[1], u = c * r - l * s;
      if (u === 0) continue;
      const h = (c * (a[1] - e[1]) - l * (a[0] - e[0])) / u, d = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / u;
      h > 0 && d >= 0 && d <= 1 && (o = Math.min(o, 1 / h));
    }
    return o;
  }
  /**
   * 編集が、帯を更新しなくてよい条件（C1〜C7）を全部満たすか。満たすなら、編集の後の座標の和と数を返す
   * （編集を当てた後に {@link commit} へ渡す）。満たさなければ undefined。網を動かす前に呼ぶ。
   */
  keeps(t, e) {
    const { box: s } = this;
    let r = this.sum[0], o = this.sum[1], i = this.count;
    for (const f of e) {
      if (f.vertex !== void 0) {
        const c = f.vertex, { forw: l, bakw: u } = t.mesh.vertices.get(c);
        if (this.hullVertices.has(c) || this.binHolders.has(c) || !(this.ringRatio(u) < Ic) || f.gcp && (l[0] === s.minx || l[0] === s.maxx || l[1] === s.miny || l[1] === s.maxy))
          return;
        f.counted && (r -= l[0], o -= l[1], i--);
      }
      if (f.to) {
        const { forw: c, bakw: l } = f.to;
        if (!dr(this.hull.forw, c) || !dr(this.hull.bakw, l) || f.gcp && !(c[0] > s.minx && c[0] < s.maxx && c[1] > s.miny && c[1] < s.maxy))
          return;
        const u = this.forwDistance(c);
        if (u > 0) {
          for (const h of hr(c, this.centroid.forw))
            if (!(u < this.binMax[h])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        f.counted && (r += c[0], o += c[1], i++);
      }
    }
    if (!(i === 0 || !(Math.hypot(
      r / i - this.mean0[0],
      o / i - this.mean0[1]
    ) <= Ac * this.diagonal)))
      return { sum: [r, o], count: i };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Fc = 1e-6;
function gr(n, t) {
  const e = (r, o) => Math.hypot(r[0] - o[0], r[1] - o[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [o, i, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (c) => e(o[c], i[c]) <= Fc * Math.max(e(o[c], a[c]), e(i[c], a[c]))
    ) && s.push(Oc(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const Oc = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, pr = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Nc = 1024 * 2 ** -51, Rc = 1024 * Number.EPSILON;
function Bc(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= Nc + Rc * Math.max(Math.abs(n), Math.abs(t));
}
class Cc {
  /** 対応点の頂点の id（compiled の `points` の並び） */
  gcps = [];
  /** 対応点の id（`PointId`）から、頂点の id を引く表 */
  pointVertex = /* @__PURE__ */ new Map();
  /** 必須エッジ（compiled の `edges` の並び） */
  edges = [];
  /** 補完点（compiled の `edgeNodes` の、中継点の後ろの並び） */
  supplements = [];
  /** 補助頂点の頂点の id（輪の中の順） */
  ring = [];
  /** 扇形の中心（最後に帯を作ったときの値。world file 外周では持たない） */
  centroid;
  /** 補完点の鍵の続き番号 */
  nextSupplement = 0;
  /**
   * 保存物を戻したときに、両面でほぼ同じ位置にあった 2 頂点の組（頂点の id の鍵。{@link markLegacyNeedles}）。
   * 戻した保存物だけが持つ。{@link hasCollapsedTriangles} は、この組を持つ三角形のつぶれだけを数えない。
   */
  legacyNeedles;
  bandStats;
  /**
   * 帯（補助頂点・重心）を更新しなくてよいかを判定するための量。最初に要るときに 1 回だけ作る。
   * 判定できない網（world file 外周・補助頂点の輪が閉じなかった網）では null。
   */
  band() {
    return this.bandStats === void 0 && (this.bandStats = ts.of(this)), this.bandStats;
  }
  /** world file 外周の網か（補助頂点の地理面の位置を、world file から直接決める。扇形の中心を持たない）。 */
  get isWorldFile() {
    return this.context.outer?.outerTransform === "worldFile";
  }
  /**
   * world file 外周の網の、紙の面から地理面（網の内部の座標系）への写像。world file 外周でなければ undefined。
   * follow では、GCP と同じく、地理面の Y を反転する。
   */
  worldFileProjection() {
    const t = this.context.outer;
    if (t?.outerTransform !== "worldFile") return;
    const e = t.worldFile, s = this.context.yaxisMode === "follow";
    return (r) => {
      const [o, i] = Ar(e, r);
      return [o, s ? -i : i];
    };
  }
  /**
   * world file 外周の網で、地理面の位置が world file の値（`worldFileProjection()(forw)`）と違う補助頂点の数。
   * world file 外周でなければ 0。全部組み直した compiled では、差は 0（同じ式で計算した値を、そのまま持つ）。
   * 照合はビット一致のままでよい: world file の変換は四則だけで、`Math.atan2` のような実装近似の
   * 関数を経ないので、エンジンや版が違っても同じ値になる。
   */
  worldFileMismatches() {
    const t = this.worldFileProjection();
    if (!t) return 0;
    let e = 0;
    for (const s of this.ring) {
      const { forw: r, bakw: o } = this.mesh.vertices.get(s), i = t(r);
      (i[0] !== o[0] || i[1] !== o[1]) && e++;
    }
    return e;
  }
  /** 補完点の一覧（compiled の `supplementPairs` に、座標を付けたもの。`Tin#supplementPairs` と同じ形）。 */
  supplementPairs() {
    const t = this.indexTable();
    return this.supplements.map((e) => {
      const { forw: s, bakw: r } = this.mesh.vertices.get(e.vertex);
      return {
        node: Number(t.get(e.vertex).slice(1)),
        kind: e.kind,
        edge: e.edge.map((o) => t.get(o)),
        ...e.anchor === void 0 ? {} : { anchor: t.get(e.anchor) },
        forw: pt(s),
        bakw: pt(r)
      };
    });
  }
  /**
   * 補完点の記録に、指す先の無いもの（補完点そのもの・分けた辺の端・載っていた点のどれかが、網に無い）が
   * あるか。局所の編集の歯止め（MaplatTin#134）: あれば、その網は書き出せないので、全部組み直しへ落とす。
   */
  hasDanglingSupplements() {
    const { vertices: t } = this.mesh;
    return this.supplements.some(
      (e) => !t.has(e.vertex) || e.edge.some((s) => !t.has(s)) || e.anchor !== void 0 && !t.has(e.anchor)
    );
  }
  /**
   * 保存物を戻した網の、今ある針（両面でほぼ同じ位置にある 2 頂点の組。{@link needlePairs}）を控える。
   * 古い版が保存した compiled には、必須エッジの同じ折れ点から、数 ULP だけ離れた中継点が 2 つできているものがあり、
   * その 2 点を持つ三角形は、座標の大きい面では、つぶれの幅の内側に入る（{@link hasCollapsedTriangles}）。
   * 控えるのは、戻した時点にある組だけ。編集で新しくできた組（対応点を、既にある点のごく近くへ足した、など）は、
   * 控えないので、つぶれと数える。
   */
  markLegacyNeedles() {
    const { mesh: t } = this, e = /* @__PURE__ */ new Set();
    for (const s of t.triangles.values()) {
      const r = s.map((o) => t.vertices.get(o));
      for (const o of gr(s, r)) e.add(o);
    }
    this.legacyNeedles = e;
  }
  /**
   * 片方の面でつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が、網にあるか。`Tin#updateTin()` の
   * strict の最終判定（MaplatTin#131）と同じ判定（幅は座標の大きさと広がりに比例）。局所の編集は、新しい
   * 三角形を面積の絶対値（2×面積 ≥ 1e-6）で受け入れるので、編集の後にこれで確かめる（MaplatTin#134）。
   *
   * 保存物を戻したときからある針（{@link markLegacyNeedles}）の三角形だけは数えない。古い版が保存した compiled
   * には、必須エッジの同じ折れ点から、数 ULP だけ離れた中継点が 2 つできているものがあり、その 2 点を持つ三角形は、
   * 両面で同じように細い（片方の面だけでつぶれた形ではなく、向きも両面で合う）が、座標の大きい面では、つぶれの
   * 幅の内側に入る。これを数えると、そういう保存物を戻した網への局所の編集が毎回全部組み直しへ落ち、保存物を戻して
   * 編集を続け、そのまま保存し直す経路（`collectIncrementalEvidence`）が使えなくなる。編集で新しくできた針は数える
   * （対応点を既にある点のごく近くへ足すと、局所では strict と報告され、全部組み直しは strict_error になる食い違いが
   * 出るため）。全部組み直し（`updateTin()`）の最終判定は、今までどおり、この針も数える。
   */
  hasCollapsedTriangles() {
    const { mesh: t } = this;
    for (const e of t.triangles.values()) {
      const s = e.map((r) => t.vertices.get(r));
      for (const r of ["forw", "bakw"]) {
        if (!xe(s.map((i) => [i[r][0], i[r][1]]))) continue;
        const o = this.legacyNeedles;
        if (!(o && gr(e, s).some((i) => o.has(i))))
          return !0;
      }
    }
    return !1;
  }
  /** 帯の判定のための量を捨てる（帯・凸包が変わったとき。次に要るときに作り直す）。 */
  resetBand() {
    this.bandStats = void 0;
  }
  /** 補助頂点の扇形の角度（compiled の `vertices_params`。紙の面・地理面）。world file 外周では undefined。 */
  verticesParams() {
    const t = this.centroid;
    if (t)
      return ["forw", "bakw"].map(
        (e) => this.ring.map((s) => {
          const r = this.mesh.vertices.get(s)[e];
          return Et(
            r[0] - t[e][0],
            r[1] - t[e][1]
          );
        })
      );
  }
  /**
   * 保存した扇形の角度（compiled の `vertices_params`）が、今の網から作り直した角度と同じかを
   * 許容幅つきで照合し、違う角の数を返す（0 なら同じ）。
   *
   * 形（面の数・面ごとの角の数）が違う、数値でない角があるときは、全部違うものとして数える。
   * world file 外周（角度を持たない）では常に 0。
   */
  verticesParamsMismatch(t) {
    const e = this.verticesParams();
    if (!e) return 0;
    if (!Array.isArray(t))
      return e.reduce((r, o) => r + Math.max(o.length, 1), 0);
    let s = 0;
    for (let r = e.length; r < t.length; r++) {
      const o = t[r];
      s += Array.isArray(o) ? Math.max(o.length, 1) : 1;
    }
    return e.forEach((r, o) => {
      const i = t[o];
      if (!Array.isArray(i) || i.length !== r.length) {
        s += Math.max(r.length, 1);
        return;
      }
      r.forEach((a, f) => {
        Bc(a, i[f]) || s++;
      });
    }), s;
  }
  /** 対応点と必須エッジ（`setPoints`・`setEdges` に入れる形。座標は内部の座標系）と、その id の並び。 */
  inputs() {
    const t = (s) => this.mesh.vertices.get(s), e = new Map(this.gcps.map((s, r) => [s, r]));
    return {
      points: this.gcps.map((s) => [
        pt(t(s).forw),
        pt(t(s).bakw)
      ]),
      edges: this.edges.map((s) => [
        s.forwNodes.map(pt),
        s.bakwNodes.map(pt),
        [e.get(s.start), e.get(s.end)]
      ]),
      pointIds: this.gcps.map(
        (s) => t(s).ref.id
      ),
      edgeIds: this.edges.map((s) => s.id)
    };
  }
  mesh;
  context;
  constructor(t, e) {
    this.mesh = t, this.context = e;
  }
  /** 中継点と補完点の頂点の id（compiled の `edgeNodes` の並び）。 */
  nodeOrder() {
    return [
      ...this.edges.flatMap((t) => t.nodes),
      ...this.supplements.map((t) => t.vertex)
    ];
  }
  /** 頂点の id から、compiled の番号（対応点は添字、中継点・補完点は `e{n}`、補助頂点は `b{n}`）を引く表。 */
  indexTable() {
    const t = /* @__PURE__ */ new Map();
    return this.gcps.forEach((e, s) => t.set(e, s)), this.nodeOrder().forEach((e, s) => t.set(e, `e${s}`)), this.ring.forEach((e, s) => t.set(e, `b${s}`)), t;
  }
  /** 網から compiled を書き出す（項目の並びは `Tin#getCompiled` と同じ）。 */
  toCompiled() {
    const { mesh: t, context: e } = this, s = (l) => t.vertices.get(l), r = (l) => [
      pt(s(l).forw),
      pt(s(l).bakw)
    ], o = this.indexTable(), i = {};
    i.version = e.version, i.points = this.gcps.map(r), i.weight_buffer = {};
    const a = this.ring.map(r);
    if (e.outer?.outerTransform === "worldFile")
      i.outerTransform = "worldFile", i.worldFile = e.outer.worldFile, i.vertices_points = a;
    else {
      const l = this.centroid;
      i.centroid_point = [
        pt(l.forw),
        pt(l.bakw)
      ], i.vertices_params = this.verticesParams(), i.vertices_points = a;
    }
    const f = t.revision > 0, c = f ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return i.strict_status = c, i.tins_points = [
      [...t.triangles.values()].map(
        (l) => l.map((u) => o.get(u))
      )
    ], !f && c === "strict_error" && e.kinks_points && (i.kinks_points = e.kinks_points), i.yaxisMode = e.yaxisMode, i.vertexMode = e.vertexMode, i.strictMode = e.strictMode, e.bounds ? (i.bounds = e.bounds, i.boundsPolygon = e.boundsPolygon, e.hasXy && (i.xy = e.xy), e.hasWh && (i.wh = e.wh)) : i.wh = e.wh, i.edges = this.edges.map(
      (l) => [
        l.forwNodes.map(pt),
        l.bakwNodes.map(pt),
        [o.get(l.start), o.get(l.end)]
      ]
    ), i.edgeNodes = this.nodeOrder().map(r), this.supplements.length > 0 && (i.supplementPairs = this.supplements.map((l) => ({
      node: Number(o.get(l.vertex).slice(1)),
      kind: l.kind,
      edge: l.edge.map((u) => o.get(u)),
      ...l.anchor === void 0 ? {} : { anchor: o.get(l.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (i.outerTransform = "extrapolate"), i;
  }
}
function mr(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, o = n.points, i = n.edgeNodes ?? [], a = n.vertices_points ?? [], f = o.length, c = (w) => {
    if (typeof w == "number") return o[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? i[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let l = 0, u = 0;
  for (const w of n.tins_points[0]) {
    const [v, E, M] = w.map(c);
    if (!v || !E || !M) return { reason: "inconsistent" };
    const y = pr(v[0], E[0], M[0]);
    u += y, l += y * pr(v[1], E[1], M[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const h = new hn(r, u < 0 ? -1 : 1), d = new Cc(h, {
    version: n.version,
    yaxisMode: n.yaxisMode,
    vertexMode: n.vertexMode,
    strictMode: n.strictMode,
    bounds: n.bounds,
    boundsPolygon: n.boundsPolygon,
    xy: n.xy,
    wh: n.wh,
    hasXy: "xy" in n,
    hasWh: "wh" in n,
    outer: s === "worldFile" ? {
      outerTransform: "worldFile",
      worldFile: n.worldFile
    } : s === "extrapolate" ? { outerTransform: "extrapolate" } : void 0,
    strict_status: n.strict_status,
    kinks_points: n.kinks_points
  }), g = /* @__PURE__ */ new Map();
  o.forEach(([w, v], E) => {
    const M = e.points?.[E] ?? E, y = h.addVertex({ kind: "gcp", id: M }, w, v);
    d.gcps.push(y), d.pointVertex.set(M, y), g.set(E, y);
  });
  const p = n.edges ?? [];
  if (d.edges = p.map(
    ([w, v, [E, M]], y) => ({
      id: e.edges?.[y] ?? y,
      start: g.get(E),
      end: g.get(M),
      forwNodes: w.map(pt),
      bakwNodes: v.map(pt),
      nodes: []
    })
  ), d.edges.some(({ start: w, end: v }) => w === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const x = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= f ? x.has(v - f) || x.set(v - f, w) : w++;
    if (w !== d.edges.length) return { reason: "inconsistent" };
  }
  i.forEach(([w, v], E) => {
    const M = x.get(E);
    let y;
    if (M !== void 0) {
      const T = d.edges[M];
      y = h.addVertex(
        { kind: "edgeNode", edge: T.id, order: T.nodes.length },
        w,
        v,
        [on(T.id)]
      ), T.nodes.push(y);
    } else
      y = h.addVertex(
        { kind: "supplement", key: `s${d.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${E}`, y);
  });
  for (const w of d.edges) {
    const v = on(w.id);
    h.vertices.get(w.start).groups.push(v), h.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], E) => {
    const M = h.addVertex({ kind: "boundary", order: E }, w, v, [
      re
    ]);
    d.ring.push(M), g.set(`b${E}`, M);
  });
  const S = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < i.length; w++) {
    if (x.has(w)) continue;
    const v = S.get(w), E = v?.edge.map((M) => g.get(M));
    if (!v || !E || E.some((M) => M === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && g.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    d.supplements.push({
      vertex: g.get(`e${w}`),
      kind: v.kind,
      edge: E,
      ...v.anchor === void 0 ? {} : { anchor: g.get(v.anchor) }
    });
  }
  if (n.centroid_point)
    d.centroid = {
      forw: pt(n.centroid_point[0]),
      bakw: pt(n.centroid_point[1])
    };
  else if (s !== "worldFile") return { reason: "inconsistent" };
  for (const w of n.tins_points[0]) {
    const [v, E, M] = w.map((y) => g.get(y));
    h.addTriangle(v, E, M);
  }
  const b = (w) => w < f ? g.get(w) : g.get(`e${w - f}`);
  for (const [w, v] of t) {
    const E = b(w), M = b(v);
    if (E === void 0 || M === void 0) return { reason: "inconsistent" };
    h.setFlag(E, M, Vt);
  }
  const k = [...d.gcps, ...d.nodeOrder()], m = ue(
    k.map((w) => h.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    h.hasEdge(k[w], k[v]) && h.setFlag(k[w], k[v], Lt);
  return h.boundarySimple = h.computeBoundarySimple(), { model: d };
}
const Pc = 3, mt = (n) => ({ ok: !1, reason: n }), no = { overlap: 0, forbidden: 0, polish: 0 }, wr = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), cn = (n, t) => n[0] === t[0] && n[1] === t[1];
function dn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const f = n.positive(a);
    return f !== void 0 && f.every((c, l) => wr(s(c), s(f[(l + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const f = n.positive(i);
    if (!f) break;
    let c, l = !1;
    for (let u = 0; u < 3 && c === void 0; u++) {
      const h = f[u], d = f[(u + 1) % 3];
      wr(s(h), s(d), t) >= 0 || (l = !0, c = n.byEdge.get(at(h, d)).find((g) => g !== i));
    }
    if (!l) return { triangle: i, path: o };
    if (c === void 0) break;
    i = c, o.push(i);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function so(n, t, e) {
  const s = (i) => n.vertices.get(i).forw, r = /* @__PURE__ */ new Set([e]), o = [e];
  for (let i = 0; i < o.length; i++) {
    const a = n.triangles.get(o[i]);
    for (let f = 0; f < 3; f++) {
      const c = at(a[f], a[(f + 1) % 3]);
      if (!((n.edgeFlags.get(c) ?? 0) & (Vt | Lt)))
        for (const l of n.byEdge.get(c)) {
          if (r.has(l)) continue;
          const u = n.positive(l);
          if (!u) continue;
          const [h, d, g] = u.map(s);
          ke(
            h[0],
            h[1],
            d[0],
            d[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * Yr > 0 && (r.add(l), o.push(l));
        }
    }
  }
  return r;
}
function vr(n, t, e, s) {
  const r = dn(n, t, s);
  if (!r) return;
  const o = (c) => n.vertices.get(c).forw, i = (c) => {
    const l = n.triangles.get(c);
    for (let u = 0; u < 3; u++) {
      const h = o(l[u]), d = o(l[(u + 1) % 3]);
      if (tn(t[0], t[1], e[0], e[1], h[0], h[1], d[0], d[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), f = [r.triangle];
  for (let c = 0; c < f.length; c++) {
    const l = n.triangles.get(f[c]);
    for (let u = 0; u < 3; u++)
      for (const h of n.byEdge.get(at(l[u], l[(u + 1) % 3])))
        a.has(h) || !i(h) || (a.add(h), f.push(h));
  }
  return a;
}
function gn(n, t, e) {
  if (e?.force) return () => n.resetBand();
  const s = n.band(), r = s?.keeps(n, t);
  if (!(!s || !r))
    return () => s.commit(r);
}
function pn(n, t, e, s) {
  let r = t, o;
  for (let i = 0; i <= Pc; i++) {
    const a = n.replace(r, e);
    if (a.ok)
      return {
        ok: !0,
        mode: "replaced",
        removed: a.removed,
        added: a.added,
        grown: i,
        size: r.size,
        flips: a.flips,
        vertices: s
      };
    if (o ??= a.reason, a.reason === "tooLarge") break;
    r = n.grow(r);
  }
  return mt(o ?? "notDisk");
}
function mn(n, t, e, s) {
  const { mesh: r } = n, o = (m) => e && m === e.vertex ? e : r.vertices.get(m), i = /* @__PURE__ */ new Set(), a = [], f = [], c = [], l = r.triangles.keys().next().value;
  if (l === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) i.add(v);
    const w = r.vertices.get(e.vertex);
    if (!cn(e.forw, w.forw)) {
      const v = dn(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((E) => E !== e.vertex && cn(r.vertices.get(E).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const E of v.path) i.add(E);
        for (const E of so(r, e.forw, v.triangle)) i.add(E);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, E = vr(r, r.vertices.get(v).forw, e.forw, l);
      if (!E) return mt("pointOutside");
      for (const M of E) i.add(M);
    }
  }
  const u = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const O = [w.start, ...w.nodes, w.end];
      for (let R = 0; R + 1 < O.length; R++) c.push([O[R], O[R + 1]]);
      if (w.nodes.length === 0)
        for (const R of r.byEdge.get(at(w.start, w.end)) ?? []) i.add(R);
      for (const R of w.nodes) {
        if (n.supplements.some((B) => B.edge.includes(R) || B.anchor === R))
          return mt("unsupported");
        for (const B of r.byVertex.get(R)) i.add(B);
        f.push(R), a.push({ vertex: R, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = o(w.start), E = o(w.end), M = m.forwNodes.length > 0 || m.bakwNodes.length > 0, y = M ? Zr(
      [v.forw, ...m.forwNodes, E.forw],
      [v.bakw, ...m.bakwNodes, E.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      eo(n) ? "legacy" : "perPoint"
    ).map(([O, R]) => [O, R]) : [];
    if (M && y.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), u.push({ spec: m, nodes: y });
    for (const [O, R] of y)
      a.push({ to: { forw: O, bakw: R }, gcp: !1, counted: !0 });
    const T = [v.forw, ...y.map(([O]) => O), E.forw];
    for (let O = 0; O + 1 < T.length; O++) {
      const R = vr(r, T[O], T[O + 1], l);
      if (!R) return mt("pointOutside");
      for (const B of R) i.add(B);
    }
  }
  if (c.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (m.has(v)) continue;
      const E = [v.start, ...v.nodes, v.end];
      for (let M = 0; M + 1 < E.length; M++) w.add(at(E[M], E[M + 1]));
    }
    for (let v = c.length - 1; v >= 0; v--)
      w.has(at(c[v][0], c[v][1])) && c.splice(v, 1);
  }
  const h = gn(n, a, s);
  if (!h) return mt("unsupported");
  const d = f.map((m) => r.vertices.get(m).ref), g = [], p = [], x = [], S = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of u) {
    const { edge: v } = m, E = on(v.id);
    if (m.fresh)
      for (const T of [v.start, v.end]) {
        const { groups: O } = r.vertices.get(T);
        O.includes(E) || (O.push(E), x.push({ vertex: T, group: E }));
      }
    const M = w.map(
      ([T, O], R) => r.addVertex({ kind: "edgeNode", edge: v.id, order: R }, T, O, [E])
    );
    g.push(...M), S.set(m, M);
    const y = [v.start, ...M, v.end];
    for (let T = 0; T + 1 < y.length; T++)
      p.push([y[T], y[T + 1], Vt]);
  }
  const b = {
    added: g,
    removed: d,
    moved: e ? [e.vertex] : []
  };
  let k;
  if (i.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      k = mt("constraint");
    else {
      for (const [m, w] of c) r.clearFlag(m, w, Vt);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, k = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: no, vertices: b };
    }
  else
    k = pn(
      r,
      i,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: g,
        remove: f,
        release: c,
        constrain: p
      },
      b
    );
  if (!k.ok) {
    for (const m of g) r.dropVertex(m);
    for (const { vertex: m, group: w } of x) {
      const { groups: v } = r.vertices.get(m);
      v.splice(v.indexOf(w), 1);
    }
    return k;
  }
  h();
  for (const m of t) {
    const { edge: w } = m;
    if (m.drop) {
      const v = on(w.id);
      for (const E of [w.start, w.end]) {
        const { groups: M } = r.vertices.get(E), y = M.indexOf(v);
        y !== -1 && M.splice(y, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = S.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return k;
}
function Dc(n, t, e, s) {
  const { mesh: r } = n, o = n.pointVertex.get(t);
  if (o === void 0) return mt("unknownPoint");
  const i = r.vertices.get(o), a = pt(e.forw ?? i.forw), f = pt(e.bakw ?? i.bakw), l = n.edges.filter(
    (u) => u.start === o || u.end === o
  ).filter((u) => u.nodes.length > 0).map(
    (u) => ({
      edge: u,
      fresh: !1,
      drop: !1,
      forwNodes: u.forwNodes,
      bakwNodes: u.bakwNodes
    })
  );
  if (l.length === 0 && cn(a, i.forw)) {
    const u = gn(
      n,
      [{ vertex: o, to: { forw: a, bakw: f }, gcp: !0, counted: !0 }],
      s
    );
    if (!u) return mt("unsupported");
    const h = r.star(o);
    if (h.size === 0) return mt("unsupported");
    const d = (p) => p === o ? { ...i, bakw: f } : r.vertices.get(p);
    if ([...h].every((p) => {
      const [x, S, b] = r.triangles.get(p);
      return r.okNew(x, S, b, d);
    }))
      return r.relocate(o, a, f), u(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: h.size,
        flips: no,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return mn(n, l, { vertex: o, forw: a, bakw: f }, s);
}
function Lc(n, t, e, s, r, o) {
  const { mesh: i } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = i.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const f = gn(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    o
  );
  if (!f) return mt("unsupported");
  const c = dn(i, e, a);
  if (!c) return mt("pointOutside");
  if (i.triangles.get(c.triangle).some((d) => cn(i.vertices.get(d).forw, e)))
    return mt("duplicate");
  const u = i.addVertex({ kind: "gcp", id: t }, e, s), h = pn(
    i,
    so(i, e, c.triangle),
    { add: [u] },
    { added: [u], removed: [], moved: [] }
  );
  return h.ok ? (f(), n.gcps.splice(r ?? n.gcps.length, 0, u), n.pointVertex.set(t, u), h) : (i.dropVertex(u), h);
}
function $c(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((c) => c.start === r || c.end === r) || n.supplements.some(
    (c) => c.edge.includes(r) || c.anchor === r
  ))
    return mt("unsupported");
  const o = gn(
    n,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!o) return mt("unsupported");
  const i = s.star(r);
  if (i.size === 0) return mt("unsupported");
  const a = s.vertices.get(r).ref, f = pn(
    s,
    i,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return f.ok && (o(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), f;
}
function Vc(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  const o = new Set(
    n.supplements.filter((a) => a.edge.includes(s) || a.anchor === s).map((a) => a.vertex)
  ), i = (a) => a.edge.some((f) => o.has(f)) || a.anchor !== void 0 && o.has(a.anchor);
  if (n.supplements.some((a) => !o.has(a.vertex) && i(a)))
    return [mt("unsupported")];
  for (const a of [...n.supplements]) {
    if (!a.edge.includes(s) && a.anchor !== s) continue;
    const f = e.star(a.vertex), c = e.vertices.get(a.vertex).ref, l = pn(
      e,
      f,
      { remove: [a.vertex] },
      { added: [], removed: [c], moved: [] }
    );
    if (r.push(l), !l.ok) break;
    n.supplements.splice(n.supplements.indexOf(a), 1), n.resetBand();
  }
  return r;
}
function zc(n, t, e, s, r = [], o = [], i, a) {
  if (n.edges.some((h) => h.id === t)) return mt("idInUse");
  const f = n.pointVertex.get(e), c = n.pointVertex.get(s);
  if (f === void 0 || c === void 0 || f === c)
    return mt("unknownPoint");
  const l = {
    id: t,
    start: f,
    end: c,
    forwNodes: r.map(pt),
    bakwNodes: o.map(pt),
    nodes: []
  }, u = mn(
    n,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: r, bakwNodes: o }],
    void 0,
    a
  );
  return u.ok && n.edges.splice(i ?? n.edges.length, 0, l), u;
}
function Uc(n, t, e) {
  const s = n.edges.find((o) => o.id === t);
  if (!s) return mt("unknownEdge");
  const r = mn(
    n,
    [{ edge: s, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && n.edges.splice(n.edges.indexOf(s), 1), r;
}
function Xc(n, t, e, s, r) {
  const o = n.edges.find((i) => i.id === t);
  return o ? mn(
    n,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function qc(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = ($) => e.vertices.get($), o = new Set(n.supplements.map(({ vertex: $ }) => $)), i = [...n.gcps, ...n.nodeOrder()], a = i.filter(($) => !o.has($));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let f = 0, c = 0;
  for (const $ of a)
    f += r($).forw[0], c += r($).forw[1];
  const l = [f / a.length, c / a.length], u = e.triangles.keys().next().value, h = u === void 0 ? void 0 : dn(e, l, u);
  if (!h) return { ok: !1, reason: "bandFailed" };
  const [d, g, p] = e.triangles.get(h.triangle).map(r), x = (g.forw[0] - d.forw[0]) * (p.forw[1] - d.forw[1]) - (p.forw[0] - d.forw[0]) * (g.forw[1] - d.forw[1]);
  if (x === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((l[0] - d.forw[0]) * (p.forw[1] - d.forw[1]) - (p.forw[0] - d.forw[0]) * (l[1] - d.forw[1])) / x, b = ((g.forw[0] - d.forw[0]) * (l[1] - d.forw[1]) - (l[0] - d.forw[0]) * (g.forw[1] - d.forw[1])) / x, k = {
    forw: l,
    bakw: [
      d.bakw[0] + S * (g.bakw[0] - d.bakw[0]) + b * (p.bakw[0] - d.bakw[0]),
      d.bakw[1] + S * (g.bakw[1] - d.bakw[1]) + b * (p.bakw[1] - d.bakw[1])
    ]
  }, m = n.centroid?.forw ?? l, w = {};
  for (const $ of ["forw", "bakw"])
    for (const [q] of ue(a.map((U) => r(U)[$]))) {
      const U = r(a[q]);
      w[`${U.forw[0]}:${U.forw[1]}`] = { forw: U.forw, bakw: U.bakw };
    }
  const v = n.gcps.map(($) => r($).forw[0]), E = n.gcps.map(($) => r($).forw[1]), M = Math.min(...v), y = Math.max(...v), T = Math.min(...E), O = Math.max(...E), R = {
    convexBuf: w,
    centroid: k,
    allGcps: i.map(($) => ({ forw: r($).forw, bakw: r($).bakw })),
    minx: M,
    maxx: y,
    miny: T,
    maxy: O
  }, B = s ? ($) => Pr($, s) : t === "birdeye" ? Cr : Br, I = new Set(n.ring.map(($) => rn(r($).forw, m))), _ = /* @__PURE__ */ new Set();
  for (let $ = 0; $ < 36; $++) I.has($) || _.add($);
  const A = n.ring.length <= 4 ? { cornersOnly: !0 } : _.size > 0 && n.ring.length < 36 ? { skipBins: _ } : void 0, N = A ? [A, void 0] : [void 0], C = ue(i.map(($) => r($).forw)), V = n.ring.map(($) => r($).ref), F = y - M, D = O - T;
  let L = "bandFailed";
  for (const $ of N) for (const q of Gn) {
    const U = B(
      {
        ...R,
        ...$ ? { ring: $ } : {},
        minx: M - q * F,
        maxx: y + q * F,
        miny: T - q * D,
        maxy: O + q * D
      },
      !0
    );
    if (U.length < 4 || !U.every(({ bakw: G }) => G.every(Number.isFinite)) || !s && (!ye(U.map((G) => G.forw), k.forw, -1) || !ye(U.map((G) => G.bakw), k.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: n.ring }, X = Wr(Y, { vertices: U, hull: C });
    if (!X.ok) {
      if (X.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      L = "bandFailed";
      continue;
    }
    return n.ring = Y.ring, s || (n.centroid = k), n.resetBand(), {
      ok: !0,
      removed: X.removed,
      added: X.added,
      removedVertices: V,
      addedVertices: Y.ring,
      margin: q
    };
  }
  return { ok: !1, reason: L };
}
const fn = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Yc(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), o = n.edges.map(
    ([d, g, [p, x]]) => ({ forwNodes: d, bakwNodes: g, start: n.pointIds[p], end: n.pointIds[x] })
  ), i = n.edgeIds.slice(), a = (d) => {
    const g = r.indexOf(d);
    if (g === -1) throw new Error(`applyEdits: 対応点 ${d} がありません`);
    return g;
  }, f = (d) => {
    const g = i.indexOf(d);
    if (g === -1) throw new Error(`applyEdits: 必須エッジ ${d} がありません`);
    return g;
  }, c = (d, g) => {
    if (d === void 0) return g;
    if (!Number.isInteger(d) || d < 0 || d > g)
      throw new Error(`applyEdits: position ${d} が範囲の外です`);
    return d;
  }, l = (...d) => {
    for (const g of d)
      if (!Re(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, u = (d, g) => {
    const p = Wn(d.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const d of t)
    switch (d.type) {
      case "addPoint": {
        if (!Number.isInteger(d.id) || r.includes(d.id))
          throw new Error(`applyEdits: 対応点の id ${d.id} は使えません`);
        l(d.forw, d.bakw);
        const g = c(d.position, s.length);
        s.splice(g, 0, [d.forw, fn(d.bakw, e)]), r.splice(g, 0, d.id);
        break;
      }
      case "removePoint": {
        const g = a(d.id);
        if (o.some((p) => p.start === d.id || p.end === d.id))
          throw new Error(`applyEdits: 対応点 ${d.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(d.id);
        d.forw && l(d.forw), d.bakw && l(d.bakw), s[g] = [
          d.forw ?? s[g][0],
          d.bakw ? fn(d.bakw, e) : s[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(d.id) || i.includes(d.id))
          throw new Error(`applyEdits: 必須エッジの id ${d.id} は使えません`);
        if (a(d.start), a(d.end), d.start === d.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        u(d.forwNodes, d.bakwNodes), l(...d.forwNodes, ...d.bakwNodes);
        const g = c(d.position, o.length);
        o.splice(g, 0, { forwNodes: d.forwNodes, bakwNodes: d.bakwNodes, start: d.start, end: d.end }), i.splice(g, 0, d.id);
        break;
      }
      case "removeEdge": {
        const g = f(d.id);
        o.splice(g, 1), i.splice(g, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const g = f(d.id);
        u(d.forwNodes, d.bakwNodes), l(...d.forwNodes, ...d.bakwNodes), o[g] = { ...o[g], forwNodes: d.forwNodes, bakwNodes: d.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${d.type} は扱えません`);
    }
  const h = new Map(r.map((d, g) => [d, g]));
  return {
    points: s,
    pointIds: r,
    edges: o.map((d) => [
      d.forwNodes,
      d.bakwNodes,
      [h.get(d.start), h.get(d.end)]
    ]),
    edgeIds: i
  };
}
const br = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function yr(n, t, e, s, r = !1) {
  const { mesh: o } = n, i = [...o.bad].sort((y, T) => y - T), a = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), c = (y) => JSON.stringify(y), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), d = (y, T) => {
    switch (y.type) {
      case "addPoint":
        return Lc(n, y.id, y.forw, fn(y.bakw, e), y.position, T);
      case "removePoint":
        return $c(n, y.id, T);
      case "movePoint":
        return Dc(
          n,
          y.id,
          { forw: y.forw, bakw: y.bakw ? fn(y.bakw, e) : void 0 },
          T
        );
      case "addEdge":
        return zc(n, y.id, y.start, y.end, y.forwNodes, y.bakwNodes, y.position, T);
      case "removeEdge":
        return Uc(n, y.id, T);
      case "replaceEdgeNodes":
        return Xc(n, y.id, y.forwNodes, y.bakwNodes, T);
    }
  };
  let g = r && s !== void 0, p = !1;
  const x = (y) => {
    for (const T of y.removed)
      f.delete(T) || a.add(T);
    for (const T of y.added) f.add(T);
    for (const T of y.vertices.removed) l.set(c(T), T);
    for (const T of y.vertices.added) u.add(T);
    for (const T of y.vertices.moved) h.add(T);
  };
  for (const y of t) {
    let T = d(y);
    if (!T.ok && T.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (y.type === "removePoint")
        for (const O of Vc(n, y.id)) {
          if (!O.ok) return { ok: !1, reason: br(O.reason) };
          x(O), p = !0, g = !0;
        }
      T = d(y, { force: !0 }), T.ok && (g = !0);
    }
    if (!T.ok) return { ok: !1, reason: br(T.reason) };
    x(T);
  }
  if (g) {
    const y = qc(n, s.vertexMode);
    if (!y.ok) return { ok: !1, reason: y.reason };
    for (const T of y.removed)
      f.delete(T) || a.add(T);
    for (const T of y.added) f.add(T);
    for (const T of y.removedVertices) l.set(c(T), T);
    for (const T of y.addedVertices) u.add(T);
  }
  const S = /* @__PURE__ */ new Map(), b = [];
  for (const y of h) {
    const T = o.vertices.get(y);
    T && !u.has(y) && S.set(c(T.ref), { ref: T.ref, forw: T.forw, bakw: T.bakw });
  }
  for (const y of u) {
    const T = o.vertices.get(y);
    if (!T) continue;
    const O = c(T.ref), R = { ref: T.ref, forw: T.forw, bakw: T.bakw };
    l.delete(O) ? S.set(O, R) : b.push(R);
  }
  const k = /* @__PURE__ */ new Set();
  for (const y of l.keys())
    S.has(y) && k.add(y);
  for (const y of k) l.delete(y);
  let m;
  const w = (y) => {
    m = m ? [Math.min(m[0], y[0]), Math.min(m[1], y[1]), Math.max(m[2], y[0]), Math.max(m[3], y[1])] : [y[0], y[1], y[0], y[1]];
  }, v = [];
  for (const y of f) {
    const T = o.triangles.get(y);
    if (!T) continue;
    const O = T.map((R) => {
      const B = o.vertices.get(R);
      return w(B.forw), B.ref;
    });
    v.push({ id: y, vertices: O });
  }
  for (const { forw: y } of S.values()) w(y);
  const E = [...o.bad].sort((y, T) => y - T), M = E.length !== i.length || E.some((y, T) => y !== i[T]);
  return {
    ok: !0,
    refreshed: g,
    patch: {
      strict_status: o.isStrict() ? "strict" : "strict_error",
      // 帯を差し替えたときだけ、重心と補助頂点の扇形の値を入れる
      ...g && n.centroid ? {
        centroid: { forw: [...n.centroid.forw], bakw: [...n.centroid.bakw] },
        verticesParams: n.verticesParams()
      } : {},
      // 補完点の一覧が変わったときだけ入れる
      ...p ? { supplementPairs: n.supplementPairs() } : {},
      ...S.size > 0 ? { movedVertices: [...S.values()] } : {},
      ...l.size > 0 ? { removedVertices: [...l.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...M ? { badTriangles: E } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const xr = 2.00704, kr = 3.00001, jc = 12, Wc = 4, Mr = 1, Sr = 4, Gc = 8, Hc = 24;
function Kc(n) {
  if (n.size === 0) return [];
  if (n.size >= 36) return [[...n].sort((e, s) => e - s)];
  const t = [];
  for (let e = 0; e < 36; e++) {
    if (!n.has(e) || n.has((e + 35) % 36)) continue;
    const s = [e];
    for (let r = (e + 1) % 36; n.has(r); r = (r + 1) % 36) s.push(r);
    t.push(s);
  }
  return t;
}
const Er = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Qc = 32, _r = 1e-6, Jc = 24;
class rt extends ns {
  importance;
  priority;
  pointsSet;
  useV2Algorithm;
  /** V3 で補完点を足すか（`Options#supplementPairs`）。 */
  useSupplementPairs;
  supplementRecords = [];
  /** loose 指定の補完点を足して組んでいる間だけ: 補完点の頂点（`"e{n}"`）なら true を返す。 */
  looseSupplementFilter;
  lastSupplementDiagnostics;
  lastBoundaryDiagnostics;
  /** `updateTin()` の中で三角網を組んだ試行の数（補助頂点の手当ての手間の上限に使う）。 */
  attemptTotal = 0;
  requestedWorldFile;
  compiledOuter;
  /** 局所更新のスイッチ（`Options#incremental`）。 */
  incremental;
  /** 組み直しの繰り返しを局所の操作に置き換えるスイッチ（`Options#incrementalRebuild`）。 */
  incrementalRebuild;
  /** 帯に触れる編集を局所に当てるスイッチ（`Options#incrementalBand`）。 */
  incrementalBand;
  /** strict にならなかった入力で、辺の反転の探索を試すスイッチ（`Options#strictFlipSearch`）。 */
  strictFlipSearch;
  /** 局所の試行で作った三角網（採用したら、地理面の三角網を足して、交差の数え上げで確かめる）。 */
  localTins = /* @__PURE__ */ new WeakSet();
  /** 局所の試行の結果が、今の交差の数え上げと食い違ったので、今の手順だけで組み直している。 */
  localRebuildDisabled = !1;
  lastRebuildDiagnostics;
  /** 輪を広げるときに、いちばん外の点の外側へ余裕を取って組んでいる（MaplatTin#133。`updateTin()` の中だけ）。 */
  ringClearance = !1;
  /** 直近の `updateTin()` の、試行の内訳（`incrementalRebuild` を入れたときだけ）。 */
  get rebuildDiagnostics() {
    if (!(!this.tins || !this.lastRebuildDiagnostics))
      return this.lastFlipSearch ? { ...this.lastRebuildDiagnostics, flipSearch: this.lastFlipSearch } : this.lastRebuildDiagnostics;
  }
  /** 直近の `updateTin()` が、辺の反転の探索で strict にしたときの、反転の回数と、やり直しの回（MaplatTin#101）。 */
  lastFlipSearch;
  mesh;
  meshFailure;
  /** 対応点・必須エッジの id（`points`・`edges` の並び）。undefined は、配列の添字が id。 */
  pointIds;
  edgeIds;
  /** `applyEdits` で進む版の番号。`setPoints` などで入力を入れ直すと 0 に戻る。 */
  editRevision = 0;
  /** 網が、`tins`・`points`・`edges` より先に進んでいる（局所更新を当てた後、まだ書き戻していない）。 */
  meshAhead = !1;
  /** 補助頂点・重心が最新でない（局所更新を当てた後、清書か帯の差し替えをするまで）。 */
  bandStale = !1;
  /** 今の三角網が、局所更新の網をそのまま保存した特例（`meshOrigin: "incremental"`）から来ているか。 */
  originIncremental = !1;
  /** 最後の全部組み直し・復元から重ねた、局所更新の回数。 */
  localEdits = 0;
  /**
   * 今の三角網の出どころ。`"incremental"` は、局所更新の網をそのまま保存した特例（読み込んだ compiled に
   * 印があった）。全部組み直す（`updateTin()`）と、印は外れる。
   */
  get meshOrigin() {
    return this.originIncremental ? "incremental" : void 0;
  }
  /**
   * 局所更新の網（今の三角網を取り込んだもの）。スイッチが切れている・三角網が無い・取り込めない網
   * （loose・V2 など。理由は `incrementalFailure`）のときは undefined。
   */
  get incrementalMesh() {
    return this.mesh;
  }
  /** 局所更新の網へ取り込めなかった理由（取り込めた・スイッチが切れているときは undefined）。 */
  get incrementalFailure() {
    return this.meshFailure;
  }
  /** `applyEdits` の版の番号。次の `applyEdits` に、前提として渡す。 */
  get revision() {
    return this.editRevision;
  }
  /** 網と、網から決まる状態を捨てる（入力や設定を入れ直したとき）。 */
  dropMesh() {
    this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.editRevision = 0, this.localEdits = 0;
  }
  /**
   * 局所更新を当てた網を、`points`・`edges`・`tins` などへ書き戻す（`transform()`・`getCompiled()` の前に
   * 自動で呼ばれる。全体を作り直すので、編集のたびには呼ばないこと。表示は `TinPatch` で足りる）。
   */
  syncFromMesh() {
    if (!this.meshAhead || !this.mesh) return;
    const t = this.mesh, e = t.toCompiled(), s = t.inputs(), { xy: r, wh: o } = this;
    super.setCompiled(e), Object.assign(this, { xy: r, wh: o }), delete this.kinks, this.pointsSet = void 0, this.pointIds = s.pointIds, this.edgeIds = s.edgeIds, this.supplementRecords = (e.supplementPairs ?? []).map((i) => ({
      ...i,
      edge: [...i.edge]
    })), this.pointsWeightBuffer = {}, this.compiledOuter?.outerTransform === "worldFile" && (this.compiledOuter = { ...this.compiledOuter, vertices_points: e.vertices_points }), this.meshAhead = !1;
  }
  /** 今の入力（対応点・必須エッジ。内部の座標系）と、その id の並び。 */
  currentInputs() {
    return this.meshAhead && this.mesh ? this.mesh.inputs() : {
      points: this.points,
      edges: this.edges ?? [],
      pointIds: this.pointIds ?? this.points.map((t, e) => e),
      edgeIds: this.edgeIds ?? (this.edges ?? []).map((t, e) => e)
    };
  }
  /**
   * 編集を当てる（MaplatTin#100 の第 2 段 a）。局所で済めば、網の差分を返す（`mode: "local"`）。済まなければ、
   * 編集を入力に当てて全部組み直し、その結果を返す（`mode: "full"`。理由は `fallbackReason`）。
   *
   * - `edits` は、全部が当たるか、全部組み直しか、のどちらか（一部だけ当たった網を返さない）。
   * - `baseRevision` が今の版（`revision`）と合わなければ、何も変えずに `"revisionMismatch"` を返す。
   *   呼び出し側は、最新の入力を `setPoints`・`setEdges` で入れ直して、`updateTin()` すること。
   * - 当てられない編集（id が無い・既に使われている・座標が有限でない）は、何も変えずに例外を投げる。
   * - 全部組み直しが例外を投げる入力（必須エッジが交差する・点が一直線、など）では、`updateTin()` と同じ
   *   例外を投げる。入力は編集の後の状態になり、三角網は無い。
   * - 局所で済むのは、スイッチ（`Options#incremental`）が入っていて、strict・strict_error の V3 の網で、
   *   帯（補助頂点・重心）を更新しなくてよい内側の編集だけ。
   * - 座標は、`setPoints` に渡すのと同じ、外の座標系（差分の座標は、compiled と同じ内部の座標系）。
   */
  applyEdits(t, e) {
    if (e !== void 0 && e !== this.editRevision)
      return {
        revision: this.editRevision,
        mode: "full",
        fallbackReason: "revisionMismatch",
        strict_status: this.strict_status,
        boundaryStale: this.bandStale
      };
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Yc(this.currentInputs(), t, s);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((f) => Qe(f[0], a)))
        o = "unsupported";
      else {
        const f = yr(
          this.mesh,
          t,
          s,
          this.incrementalBand ? { vertexMode: this.vertexMode } : void 0
        );
        if (!f.ok)
          o = f.reason;
        else if (this.mesh.hasDanglingSupplements())
          o = "unsupported";
        else if (this.mesh.hasCollapsedTriangles())
          o = "notStrict";
        else
          return this.afterLocalEdit(
            f.patch.strict_status,
            !(f.refreshed || this.mesh.isWorldFile)
          ), { revision: this.editRevision, mode: "local", boundaryStale: this.bandStale, ...f.patch };
      }
    }
    const i = this.editRevision + 1;
    return this.mesh = void 0, this.meshAhead = !1, this.points = r.points, this.edges = r.edges, this.edgeNodes = void 0, this.pointIds = r.pointIds, this.edgeIds = r.edgeIds, this.tins = void 0, this.indexedTins = void 0, this.editRevision = i, this.updateTin(), {
      revision: i,
      mode: "full",
      fallbackReason: o,
      strict_status: this.strict_status,
      boundaryStale: !1
    };
  }
  /** 紙の面と地理面の間で座標を変換する。局所更新を当てた後は、網から三角網を作り直してから変換する。 */
  transform(t, e, s) {
    return this.syncFromMesh(), super.transform(t, e, s);
  }
  /** 現在の三角網を V3 で生成したときの外周の診断。 */
  get boundaryDiagnostics() {
    return this.tins && !this.useV2Algorithm ? this.lastBoundaryDiagnostics : void 0;
  }
  /**
   * 今の三角網に残っている、つぶれた三角形（片方の面で 3 点が一直線に並ぶ三角形。MaplatTin#131）の一覧。
   * 座標は内部の座標（compiled と同じ）。無ければ空。
   *
   * 交差が無いのに `strict_status` が `strict_error` になるのは、つぶれた三角形が消せずに残ったとき
   * （`updateTin()` の strict の最終判定）。そのときの理由と場所を、ここで読める（交差の一覧 `kinks` は空）。
   * 判定は `updateTin()` の最終判定と同じ（{@link findCollapsedTriangles}。同じ関数で数える）。`setCompiled()` で
   * 読み込んだ三角網・局所更新を当てた後の網にも使える。局所の編集の判定が数えない針の三角形（古い版が
   * 保存した compiled の、数 ULP だけ離れた中継点が作るもの）も、最終判定と同じく数えるので、そういう
   * compiled を読み込んだ網では、`strict` でも載ることがある。
   *
   * V2 の網（strict の報告につぶれを含めない）・loose の網（面ごとに独立に組むので、片方の面のつぶれは
   * 逆変換を妨げない）・三角網がまだ無いときは、空を返す。
   */
  get collapsedTriangles() {
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === rt.STATUS_LOOSE ? [] : Zs(this.tins.forw.features);
  }
  /**
   * システムが足した補完点の一覧（今の三角網のもの）。座標は内部の座標（`edgeNodes` と同じ）。
   * 人間の対応点（`points`）には入らない。`updateTin()` のたびに、対応点だけから作り直される。
   */
  get supplementPairs() {
    if (!this.tins) return [];
    const t = this.edgeNodes ?? [];
    return this.supplementRecords.flatMap((e) => {
      const s = t[e.node];
      return s ? [{ ...e, forw: s[0], bakw: s[1] }] : [];
    });
  }
  /**
   * 直近の `updateTin()` の補完の手順の診断（足す手順に入らなかったときは undefined）。strict の手順の診断なので、
   * loose 指定では、補完点が付いても undefined。
   */
  get supplementDiagnostics() {
    return this.tins && !this.useV2Algorithm ? this.lastSupplementDiagnostics : void 0;
  }
  /**
   * Tinクラスのインスタンスを生成します
   * @param options - 初期化オプション
   */
  constructor(t = {}) {
    if (super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || rt.VERTEX_PLAIN), this.strictMode = t.strictMode || rt.MODE_AUTO, this.yaxisMode = t.yaxisMode || rt.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, this.useSupplementPairs = t.supplementPairs ?? !0, this.incremental = t.incremental ?? !1, this.incrementalRebuild = t.incrementalRebuild ?? !0, this.incrementalBand = t.incrementalBand ?? !1, this.strictFlipSearch = t.strictFlipSearch ?? !0, t.outerTransform === "worldFile") {
      if (this.useV2Algorithm) throw new Error("V2 では world file 外周を使えません");
      if (!t.worldFile) throw new Error("worldFile が必要です");
      ro(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? xr : kr;
  }
  /**
   * 制御点（GCP: Ground Control Points）を設定します。
   * 指定した点群に合わせて内部のTINキャッシュをリセットします。
   */
  setPoints(t) {
    this.syncFromMesh(), this.yaxisMode === rt.YAXIS_FOLLOW && (t = t.map((e) => [
      e[0],
      [e[1][0], -1 * e[1][1]]
    ])), this.points = t, this.pointIds = void 0, this.originIncremental = !1, this.dropMesh(), this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * エッジ（制約線）を設定します。
   * 制約線を正規化した上で、依存するキャッシュをリセットします。
   */
  setEdges(t = []) {
    this.syncFromMesh(), this.edges = ss(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.retireMesh(), this.bounds = t;
    let e = t[0][0], s = e, r = t[0][1], o = r;
    const i = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const f = t[a];
      f[0] < e && (e = f[0]), f[0] > s && (s = f[0]), f[1] < r && (r = f[1]), f[1] > o && (o = f[1]), i.push(f);
    }
    i.push(t[0]), this.boundsPolygon = be([i]), this.xy = [e, r], this.wh = [s - e, o - r], this.vertexMode = rt.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
  }
  /** 設定を変える前に、局所更新を当てた網を入力へ書き戻して、網を捨てる（id の並びと版は保つ）。 */
  retireMesh() {
    this.syncFromMesh(), this.mesh = void 0, this.meshFailure = void 0, this.bandStale = !1;
  }
  /**
   * 現在の設定を永続化可能な形式にコンパイルします
   */
  getCompiled() {
    if (this.meshAhead && this.mesh) {
      const e = this.mesh.toCompiled();
      return this.originIncremental && (e.meshOrigin = "incremental"), e;
    }
    const t = {};
    if (t.version = this.useV2Algorithm ? xr : kr, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
      Object.assign(t, this.compiledOuter);
    else {
      t.centroid_point = [
        this.centroid.forw.geometry.coordinates,
        this.centroid.forw.properties.target.geom
      ], t.vertices_params = [
        this.vertices_params.forw[0],
        this.vertices_params.bakw[0]
      ], t.vertices_points = [];
      const e = this.vertices_params.forw[1];
      if (e)
        for (let s = 0; s < e.length; s++) {
          const r = e[s].features[0], o = r.geometry.coordinates[0][1], i = r.properties.b.geom;
          t.vertices_points[s] = [o, i];
        }
    }
    if (t.strict_status = this.strict_status, t.tins_points = [[]], this.tins.forw.features.map((e) => {
      t.tins_points[0].push(
        ["a", "b", "c"].map(
          (s) => e.properties[s].index
        )
      );
    }), this.strict_status === rt.STATUS_LOOSE ? (t.tins_points[1] = [], this.tins.bakw.features.map((e) => {
      t.tins_points[1].push(
        ["a", "b", "c"].map(
          (s) => e.properties[s].index
        )
      );
    })) : this.strict_status === rt.STATUS_ERROR && this.kinks?.bakw && (t.kinks_points = this.kinks.bakw.features.map(
      (e) => e.geometry.coordinates
    )), t.yaxisMode = this.yaxisMode, t.vertexMode = this.vertexMode, t.strictMode = this.strictMode, this.bounds ? (t.bounds = this.bounds, t.boundsPolygon = this.boundsPolygon, this.useV2Algorithm && (t.xy = this.xy, t.wh = this.wh)) : t.wh = this.wh, t.edges = this.edges ?? [], t.edgeNodes = this.edgeNodes ?? [], this.supplementRecords.length > 0) {
      const e = this.supplementRecords.map((s) => ({
        ...s,
        edge: [...s.edge]
      }));
      t.supplementPairs = e;
    }
    return this.compiledOuter?.outerTransform === "extrapolate" && Object.assign(t, this.compiledOuter), this.originIncremental && (t.meshOrigin = "incremental"), t;
  }
  /** コンパイルされた設定を基底クラスで復元し、外周方式を次の生成にも引き継ぐ。 */
  setCompiled(t) {
    const e = "outerTransform" in t ? t : void 0;
    if (e?.outerTransform === "worldFile" && this.useV2Algorithm)
      throw new Error("V2 では world file 外周を使えません");
    const s = this.outerTransform === "worldFile" || e?.outerTransform === "worldFile";
    this.dropMesh(), this.pointIds = void 0, this.edgeIds = void 0, super.setCompiled(t), this.supplementRecords = (t.supplementPairs ?? []).map((r) => ({
      ...r,
      edge: [...r.edge]
    })), this.lastSupplementDiagnostics = void 0, s && (this.stateTriangle = void 0), this.requestedWorldFile = void 0, this.compiledOuter = void 0, e?.outerTransform === "worldFile" ? (this.requestedWorldFile = { ...e.worldFile }, this.compiledOuter = {
      outerTransform: "worldFile",
      worldFile: e.worldFile,
      vertices_points: e.vertices_points
    }) : e?.outerTransform === "extrapolate" && (this.compiledOuter = { outerTransform: "extrapolate" }), this.lastBoundaryDiagnostics = void 0, this.originIncremental = t.meshOrigin === "incremental";
  }
  /**
   * 保存した compiled から、三角網と局所更新の網を戻す（MaplatTin#100 (c)）。三角形分割はしない。
   *
   * 局所更新の網をそのまま保存した特例（`meshOrigin: "incremental"`）の地図は、`updateTin()` で開くと、
   * 清書と同じ strict_error に戻る。この口で開けば、保存した strict な網から、局所更新を続けられる。
   * 印の無い（全部組み直しの）compiled も、同じように戻せる（`updateTin()` を待たずに編集を始められる）。
   *
   * 戻すのは、対応点・必須エッジ・中継点と補完点（中継点がどの必須エッジの何番目か）・三角形・補助頂点・
   * 重心・補助頂点の扇形。凸包の辺の印は、内側の点の紙の面の凸包の辺のうち、網の辺にあるものに付け直す。
   * 戻した網で、S1（全部の三角形が ok）・S2（外周が両面で単純）・S3（必須エッジが全部ある）と、
   * 補助頂点 3 点だけの三角形が無いことを、全部を数えて確かめる。
   *
   * 失敗したとき（理由を返す）は、`setCompiled(compiled)` をした状態（変換はできる）で、網は持たない。
   * 印（`meshOrigin`）は外れる。`strict_status` は、次の 3 通り:
   * - compiled が strict と名乗っていて、網を調べて strict でないと分かったとき（`"notStrict"`・`"boundary"`）は、
   *   strict_error になる（逆変換は断られる。交差の一覧 `kinks` は持たない）
   * - compiled が strict と名乗っていて、ほかの理由で断ったときは、未確定（undefined）になる
   * - compiled が strict_error・loose と名乗っていたときは、その値のまま残る
   *
   * スイッチが切れている（`"disabled"`）ときは、`setCompiled(compiled)` と同じ（印も `strict_status` も compiled のまま）。
   * `"v2"`（読む前に断る）のときは、状態に触らない。
   * 呼び出し側は、対応点と必須エッジを入れ直して `updateTin()` すること。
   *
   * @param compiled 保存した compiled（座標は内部の座標系。follow では地理面の Y が反転済み）
   * @param inputs 呼び出し側が持つ対応点・必須エッジ（`setPoints`・`setEdges` に渡すのと同じ、外の座標系）。
   *   渡すと、compiled と合うかを確かめる（follow の反転は、ここで掛ける。呼び出し側で compiled と直接比べないこと）
   */
  restoreMesh(t, e) {
    const s = (d) => (d !== "disabled" && (this.originIncremental = !1, this.strict_status === rt.STATUS_STRICT && (this.strict_status = d === "notStrict" || d === "boundary" ? rt.STATUS_ERROR : void 0)), { ok: !1, reason: d });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, s("inconsistent");
    }
    if (!this.incremental) return s("disabled");
    const r = this.yaxisMode === rt.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], x) => {
      const [S, b] = this.points[x];
      return g[0] === S[0] && g[1] === S[1] && p[0] === b[0] && (r ? -1 * p[1] : p[1]) === b[1];
    })) || e?.edges && JSON.stringify(ss(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const o = this.edgeNodes ?? [], i = (d) => {
      const g = d.edgeNodes;
      return g.length + this.supplementRecords.length === o.length && g.every((x, S) => x.every((b, k) => b[0] === o[S][k][0] && b[1] === o[S][k][1])) ? d.edges : void 0;
    };
    let a, f = !1;
    try {
      if (a = i(this.buildPointsSet("perPoint")), !a) {
        const d = this.buildPointsSet("legacy");
        a = i(d), f = a !== void 0;
      }
    } catch {
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const c = mr(t, a);
    if (!("model" in c)) return s(c.reason);
    const { model: l } = c, u = l.mesh.audit();
    if (u.nonManifoldEdges > 0 || u.orphanVertices > 0 || !u.indexMatches) return s("inconsistent");
    if (u.bad.length > 0 || u.forwFolds > 0) return s("notStrict");
    if (!u.boundarySimple) return s("boundary");
    if (u.missingRequired > 0) return s("requiredEdge");
    if (u.forbiddenBoundary > 0) return s("forbidden");
    const h = t.vertices_params;
    return l.verticesParamsMismatch(h) > 0 ? s("verticesParams") : l.worldFileMismatches() > 0 ? s("inconsistent") : (l.markLegacyNeedles(), this.mesh = l, this.meshFailure = void 0, f && _c(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = yr(this.mesh, [], this.yaxisMode === rt.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
    if (!t.ok) return;
    const e = this.mesh.hasCollapsedTriangles() ? rt.STATUS_ERROR : t.patch.strict_status;
    return this.afterLocalEdit(e, !1), { revision: this.editRevision, mode: "local", boundaryStale: !1, ...t.patch, strict_status: e };
  }
  /** 局所更新を当てた後の、Tin の状態の更新。 */
  afterLocalEdit(t, e) {
    this.meshAhead = !0, this.bandStale = e, this.tins = void 0, this.indexedTins = void 0, this.pointsSet = void 0, delete this.kinks, this.strict_status = t, this.editRevision++, this.localEdits++;
  }
  /**
   * 局所更新の網を、そのまま保存してよいかの証拠を集める。
   * 清書（別のインスタンスでの全部組み直し）が strict にならず、この網が strict のときに使う。
   *
   * 網の全部を数え直し（差分管理の値を信用しない）、書き出した compiled を Transform で読み直して対応点の往復を
   * 確かめ、今の交差の数え上げを両面で 1 件まで走らせる。全体を回るので、保存のときだけ呼ぶこと。網は変えない。
   * 帯が最新でないと条件を満たさないので、先に `refreshBand()` を呼ぶ。
   *
   * @param rebuild 同じ入力を全部組み直したときの状態と交差の件数（診断に写すだけ）
   */
  collectIncrementalEvidence(t) {
    const e = {
      eligible: !1,
      failed: [],
      boundaryFresh: !this.bandStale,
      badTriangles: 0,
      forwFolds: 0,
      nonManifoldEdges: 0,
      indexMatches: !1,
      boundarySimple: !1,
      missingRequiredEdges: 0,
      boundaryOnlyTriangles: 0,
      remainingForbiddenTriangles: 0,
      gcpRoundTrip: { forward: 1 / 0, backward: 1 / 0 },
      sweepKinks: 0,
      editsSinceRebuild: this.localEdits,
      ...t ? { rebuildStatus: t.status, rebuildKinks: t.kinks } : {}
    }, s = this.mesh;
    if (!s)
      return e.failed.push("noMesh"), e;
    const { mesh: r } = s, o = r.audit();
    e.badTriangles = o.bad.length + (o.bad.length === 0 && s.hasCollapsedTriangles() ? 1 : 0), e.forwFolds = o.forwFolds, e.nonManifoldEdges = o.nonManifoldEdges, e.indexMatches = o.indexMatches && o.badMatches && o.orphanVertices === 0, e.boundarySimple = o.boundarySimple && s.worldFileMismatches() === 0, e.missingRequiredEdges = o.missingRequired, e.boundaryOnlyTriangles = o.forbiddenBoundary, e.remainingForbiddenTriangles = o.forbiddenEdge;
    const i = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new ns();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(i)));
      let f = 0, c = 0;
      const l = i.yaxisMode === rt.YAXIS_FOLLOW;
      for (const [u, h] of i.points) {
        const d = l ? [h[0], -1 * h[1]] : h, g = a.transform(u, !1), p = a.transform(d, !0);
        f = Math.max(f, g ? Math.hypot(g[0] - d[0], g[1] - d[1]) : 1 / 0), c = Math.max(c, p ? Math.hypot(p[0] - u[0], p[1] - u[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: f, backward: c };
    } catch {
    }
    for (const f of ["forw", "bakw"]) {
      const c = [...r.triangles.values()].map((l) => {
        const u = l.map((h) => r.vertices.get(h)[f]);
        return [...u, u[0]];
      });
      e.sweepKinks += Ze(c, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= _r && e.gcpRoundTrip.backward <= _r || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
  }
  /**
   * 幅と高さを設定します
   */
  setWh(t) {
    this.retireMesh(), this.wh = t || [100, 100], this.xy = [0, 0], this.bounds = void 0, this.boundsPolygon = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 頂点モードを設定します
   */
  setVertexMode(t) {
    this.retireMesh(), this.vertexMode = t, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 厳密性モードを設定します
   */
  setStrictMode(t) {
    this.retireMesh(), this.strictMode = t, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 厳密なTINを計算します
   *
   * @param kinkLimit - forw / bakw それぞれで残す交差（kinks）の件数の上限
   *   （同じ位置の交差を 1 件に数えた件数）。届いた時点で数え上げをやめます
   */
  calculateStrictTin(t = Xs) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (r) => ge(r)
    );
    this.tins.bakw = bt(t);
    const e = {};
    this.tins.forw.features.forEach((r, o) => {
      const i = this.tins.bakw.features[o];
      Xr(e, { forw: r, bakw: i });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    Aa(
      this.tins,
      e,
      this.pointsSet?.edges || [],
      s,
      this.useV2Algorithm
    );
  }
  /** `calculateStrictTin` の後半: 両面の交差を数え、`strict_status` と `kinks` を決める。 */
  detectStrictKinks(t) {
    const e = ["forw", "bakw"].map((s) => {
      const r = this.tins[s].features.map(
        (o) => o.geometry.coordinates[0]
      );
      return Ze(r, t);
    });
    e[0].length === 0 && e[1].length === 0 ? (this.strict_status = rt.STATUS_STRICT, delete this.kinks) : (this.strict_status = rt.STATUS_ERROR, this.kinks = {
      forw: bt(e[0]),
      bakw: bt(e[1])
    });
  }
  /**
   * strict の最終判定（MaplatTin#131）: つぶれた三角形（片方の面で 3 点が一直線。丸めの幅の内側を含む）が
   * 残る網は、その線の上で逆変換が 1 つに定まらない。strict が約束する 1 対 1 が成り立たないので、
   * 交差が無くても strict と報告しない。
   *
   * 判定は、網を組む手順と分けて `updateTin()` の最後にだけ行う。つぶれは対角線の入れ替えで消せない
   * ことがある（#131 の形）ので、組み直しの途中で「strict でない」と見なすと、消せないつぶれのために
   * 補完点・輪の手当てが空回りし、出力が変わってしまう。
   *
   * 先に {@link relieveCollapsedTriangles}（補完点を足してつぶれを消す手当て）を済ませておくこと。ここへ
   * つぶれが残って来るのは、手当てできなかった網だけ。
   *
   * @returns strict の指定が auto で、loose の三角網へ組み直す必要があるとき true
   */
  finalizeStrictStatus() {
    return this.useV2Algorithm || this.strict_status !== rt.STATUS_STRICT || !this.hasCollapsedTriangles() ? !1 : this.strictMode !== rt.MODE_STRICT ? !0 : (this.strict_status = rt.STATUS_ERROR, !1);
  }
  /**
   * 地理面・紙面のどちらかでつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が残るか。
   *
   * @param withBoundaryVertex true なら、補助頂点を含む三角形だけを見る
   */
  hasCollapsedTriangles(t = !1) {
    const e = Zs(this.tins?.forw?.features ?? []);
    return t ? e.some(({ vertices: s }) => s.some((r) => String(r).startsWith("b"))) : e.length > 0;
  }
  /**
   * つぶれた三角形の手当て（MaplatTin#131）: strict の網に、片方の面だけでつぶれた三角形が残るとき、
   * 補完点を 1 点足して消す（置き方は collapse-relief.ts）。つぶれた三角形と、いちばん長い辺を挟んだ隣の
   * 三角形の 2 つを、補完点を囲む 4 つの三角形に替えるだけで、ほかの三角形・補助頂点・重心には触らない。
   *
   * 足した点は、凸包の辺の補完点と同じく `edgeNodes` の末尾に入り、`supplementPairs` に
   * `kind: "collapsedTriangle"` で載る。入力ではないので、`updateTin()` のたびに作り直す。
   * 補完点を使わない指定（`supplementPairs: false`）・V2・strict でない網には足さない。
   */
  relieveCollapsedTriangles() {
    if (this.useV2Algorithm || !this.useSupplementPairs || this.strict_status !== rt.STATUS_STRICT || !this.tins?.forw || !this.pointsSet || !this.hasCollapsedTriangles()) return;
    const t = ["a", "b", "c"], e = (m) => m.map(String).sort().join("|"), s = this.tins.forw.features, r = s.map((m) => {
      const w = m.geometry.coordinates[0];
      return {
        ids: t.map((v) => m.properties[v].index),
        paper: [w[0], w[1], w[2]],
        geo: t.map((v) => m.properties[v].geom)
      };
    }), o = this.pointsSet.forw.features, i = (m) => o[m].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([m, w]) => Ba(i(m), i(w)))
    ), f = (this.edgeNodes ?? []).length, c = Ca(r, a, f);
    if (!c) return;
    const l = new Set(c.triangles.map(({ ids: m }) => e(m))), u = (m) => l.has(e(t.map((w) => m.properties[w].index))), h = new Set(r), d = c.triangles.filter((m) => !h.has(m)).map(
      (m) => be([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => ge(m));
    this.tins = {
      forw: bt([...s.filter(u), ...d]),
      bakw: bt([...g.filter(u), ...d.map((m) => ge(m))])
    };
    const p = [], x = [], S = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: E, anchor: M } of c.added) {
      const y = Yt(w, v, m);
      p.push(y), x.push(ne(y)), S.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: E, anchor: M }), this.edgeNodes.push([w, v]);
    }
    const b = (m) => String(m.properties.target.index).startsWith("b"), k = (m, w) => {
      const v = m.findIndex(b), E = v < 0 ? m.length : v;
      return bt([...m.slice(0, E), ...w, ...m.slice(E)]);
    };
    this.pointsSet = {
      forw: k(this.pointsSet.forw.features, p),
      bakw: k(this.pointsSet.bakw.features, x),
      edges: this.pointsSet.edges
    }, this.supplementRecords = [...this.supplementRecords, ...S], this.addIndexedTin();
  }
  /**
   * 点群セットを生成します。
   * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   *
   * 中継点の突き合わせは、この網が旧方式でしか再現できない（`restoreMesh` で旧方式だけが一致した）と
   * 覚えている間は旧方式、それ以外は新方式（既定）を使う。
   */
  generatePointsSet() {
    const t = this.buildPointsSet(eo(this.mesh) ? "legacy" : "perPoint");
    return this.edges || (this.edges = []), this.edgeNodes = t.edgeNodes, { forw: t.forw, bakw: t.bakw, edges: t.edges };
  }
  /**
   * 点群セットを作る本体（方式を受け取る非公開の処理）。
   * 中継点列と同じ走査で得た `edges`（必須エッジの区間の列）を返す。
   * `this.edgeNodes` を含め、保存済みの状態を上書きしない（復元の照合が一時的に試す）。
   */
  buildPointsSet(t) {
    const e = {
      forw: [],
      bakw: []
    };
    for (let a = 0; a < this.points.length; a++)
      Zc(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const f = this.points[a][0], c = this.points[a][1], l = Yt(f, c, a);
      e.forw.push(l), e.bakw.push(ne(l));
    }
    const s = [], r = [];
    let o = 0;
    const i = this.edges ?? [];
    for (let a = 0; a < i.length; a++)
      ef(i[a][2], this.points.length, a), tf(i[a], a);
    for (let a = 0; a < i.length; a++) {
      const f = i[a][2], c = Object.assign([], i[a][0]), l = Object.assign([], i[a][1]);
      if (c.length === 0 && l.length === 0) {
        s.push(f);
        continue;
      }
      c.unshift(this.points[f[0]][0]), c.push(this.points[f[1]][0]), l.unshift(this.points[f[0]][1]), l.push(this.points[f[1]][1]), Zr(c, l, t).forEach((u, h, d) => {
        r[o] = [
          u[0],
          u[1]
        ];
        const g = Yt(
          u[0],
          u[1],
          `e${o}`
        );
        o++, e.forw.push(g), e.bakw.push(ne(g)), h === 0 ? s.push([f[0], e.forw.length - 1]) : s.push([
          e.forw.length - 2,
          e.forw.length - 1
        ]), h === d.length - 1 && s.push([e.forw.length - 1, f[1]]);
      });
    }
    return {
      forw: e.forw,
      bakw: e.bakw,
      edges: s,
      edgeNodes: r
    };
  }
  /**
   * 入力データの検証と初期データの準備
   */
  validateAndPrepareInputs() {
    const t = this.xy[0] - 0.05 * this.wh[0], e = this.xy[0] + 1.05 * this.wh[0], s = this.xy[1] - 0.05 * this.wh[1], r = this.xy[1] + 1.05 * this.wh[1];
    if (this.bounds && !this.boundsPolygon) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
    const o = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((f, c) => f && (o ? Qe(c[0], o) : c[0][0] >= t && c[0][0] <= e && c[0][1] >= s && c[0][1] <= r), !0))
      throw "SOME POINTS OUTSIDE";
    let a = [];
    return this.wh && (a = [[t, s], [e, s], [t, r], [e, r]]), {
      pointsSet: this.generatePointsSet(),
      bbox: a,
      minx: t,
      maxx: e,
      miny: s,
      maxy: r
    };
  }
  /** 余白を加える前の GCP の外接矩形を求める。 */
  computeGcpBbox() {
    let t = 1 / 0, e = -1 / 0, s = 1 / 0, r = -1 / 0;
    for (const o of this.points) {
      const i = o[0][0], a = o[0][1];
      i < t && (t = i), i > e && (e = i), a < s && (s = a), a > r && (r = a);
    }
    return { minx: t, maxx: e, miny: s, maxy: r };
  }
  /**
   * TINネットワークを同期的に更新し、座標変換の準備を行います。
   * 重めの計算を伴うため、呼び出し側が非同期制御を行いたい場合は
   * {@link updateTinAsync} を利用してください。
   */
  updateTin() {
    if (this.meshAhead && this.mesh) {
      const e = this.mesh.inputs();
      this.points = e.points, this.edges = e.edges, this.pointIds = e.pointIds, this.edgeIds = e.edgeIds, this.edgeNodes = void 0;
    }
    this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.lastFlipSearch = void 0, this.buildAndFinalize() || this.reachStrictByFlipSearch(), this.finishUpdate();
  }
  /**
   * 全部を組み、つぶれた三角形の手当てと、strict の最終判定までを済ませる（`updateTin()` の本体）。
   *
   * @returns strict にならなかった理由が、つぶれた三角形（strict の最終判定）なら true。交差が残ったから・
   *   strict になった・loose 指定、なら false
   */
  buildAndFinalize() {
    if (this.ringClearance = !1, this.rebuildAll(), this.relieveCollapsedTriangles(), this.retryWithRingClearance()) return !this.isStrict();
    const t = this.isStrict();
    return this.finalizeStrictStatus() ? (this.rebuildAll(rt.MODE_LOOSE), !0) : t && !this.isStrict();
  }
  /**
   * 全部を組んでも strict にならなかった入力で、辺の反転の探索（incremental/flip-search.ts）を試す
   * （MaplatTin#101）。局所更新を重ねると届く strict な網が、全体から組む手順では出てこない、という隙間を埋める。
   *
   * 試すのは、今までの手順の結果が、交差が残って strict_error（strict 指定）・loose（auto）になった入力だけ。
   * strict になった入力には触らないので、その出力は変わらない。届かなければ、今までの結果のまま。
   * 交差は無いが、つぶれた三角形が残って strict にならなかった入力（MaplatTin#131 の最終判定）には、試さない
   * （そちらは、補完点と輪の手当てが受け持つ。呼び出し側で除く）。
   *
   * 探索は、紙の面の三角網（地理面へ写して、重なりを解消しきれなかったもの）から始める。auto が loose へ
   * 切り替えた網も、紙の面の三角網は同じもの（地理面だけを別に組み直している）なので、組み直さずに、そこから
   * 始められる。
   *
   * V3・V2 のどちらも同じ手順で試す。V2 の補助頂点は四隅だけで、探索は補助頂点の輪の辺を反転せず、補助頂点
   * だけの三角形も増やさない。扇形の外挿の網の向き（-1）が合わない網は、取り込みの段で断る（V2 でも同じ）。
   * 届いたら、続けて、細い三角形を減らす反転だけを行ってから採る（{@link searchStrictFlips}）。
   *
   * `strictFlipSearch: false`・`incrementalRebuild: false`・loose 指定・world file 外周の指定では、試さない。
   */
  reachStrictByFlipSearch() {
    if (!this.strictFlipSearch || !this.incrementalRebuild || this.requestedWorldFile || this.strictMode === rt.MODE_LOOSE) return;
    const t = this.strictMode === rt.MODE_STRICT ? rt.STATUS_ERROR : rt.STATUS_LOOSE;
    this.strict_status === t && this.adoptFlipSearch();
  }
  /**
   * 今の紙の面の三角網（strict_error・loose）から、辺の反転の探索で strict な網を探し、届いたら採る。
   *
   * 探索の判定（三角形ごとの向きと、つぶれ）とは別に、採る前に、今の交差の数え上げと、strict の最終判定
   * （つぶれた三角形が無いこと）で確かめる。食い違えば、もとの網へ戻す。
   *
   * @returns 採ったら true
   */
  adoptFlipSearch() {
    if (!this.tins?.forw || !this.pointsSet) return !1;
    const t = Nn(
      this.pointsSet.forw.features,
      this.tins.forw,
      this.pointsSet.edges,
      this.points.length,
      -1
    );
    if (!t) return !1;
    const e = Za(t.mesh, xe);
    if (!e) return !1;
    const s = this.captureBuild(), r = De(jr(t, e.triangles));
    return this.tins = { forw: r, bakw: bt(r.features.map((o) => ge(o))) }, this.detectStrictKinks(1), !this.isStrict() || this.hasCollapsedTriangles() ? (this.restoreBuild(s), !1) : (this.addIndexedTin(), this.lastFlipSearch = { flips: e.flips, round: e.round, smoothed: e.smoothed }, !0);
  }
  /**
   * 輪の手当て（MaplatTin#133）: 補助頂点を含むつぶれた三角形が残るとき、輪を、いちばん外の点の外側へ余裕を
   * 取って広げて、全部を組み直す。
   *
   * 輪は、地理面でいちばん外の点をちょうど通るまで広げる（boundary-vertices.ts の `checkAndAdjustVerticesN`）。
   * 辺の上の補助頂点は、広げた四隅の多角形の辺の上に置くので、その点と、同じ辺の上の補助頂点は一直線に並び、
   * それらを頂点にする三角形は地理面でつぶれる。外周の辺の上なので、補完点では消せない。余裕を取れば、点は
   * 輪の内側に入り、三角形は面積を持つ。
   *
   * 余裕を取るのは、つぶれた三角形が残る入力だけ（残らない入力の出力は変えない）。組み直した網が strict で、
   * つぶれた三角形が無いときだけ採る。そうでなければ、余裕を取らない網へ戻す（今までと同じ報告になる）。
   *
   * @returns 最終判定まで済んだら true（余裕を取った網を採った。または、採れずに auto で loose へ組み直した）。
   *   false なら、呼び出し側が最終判定をする（手当てが要らない・strict 指定で余裕を取らない網へ戻した）
   */
  retryWithRingClearance() {
    if (this.useV2Algorithm || this.strict_status !== rt.STATUS_STRICT || this.compiledOuter?.outerTransform === "worldFile" || !this.hasCollapsedTriangles(!0)) return !1;
    this.ringClearance = !0;
    let t = !1;
    try {
      this.rebuildAll(), this.relieveCollapsedTriangles(), t = this.isStrict() && !this.hasCollapsedTriangles();
    } catch {
    }
    return t ? (this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = { ...this.lastBoundaryDiagnostics, ringClearance: !0 }), !0) : (this.ringClearance = !1, this.strictMode === rt.MODE_STRICT ? (this.rebuildAll(), this.relieveCollapsedTriangles(), !1) : (this.rebuildAll(rt.MODE_LOOSE), !0));
  }
  /** `updateTin()` の最後: 局所更新のスイッチが入っていれば、採用した三角網を取り込む。 */
  finishUpdate() {
    if (this.incremental) {
      const t = mr(this.getCompiled(), this.pointsSet.edges, {
        points: this.pointIds,
        edges: this.edgeIds
      });
      "model" in t ? this.mesh = t.model : this.meshFailure = t.reason;
    }
  }
  /** 三角網を最初から全部組む（`updateTin()` の本体）。 */
  rebuildAll(t) {
    this.originIncremental = !1, this.localEdits = 0, this.lastBoundaryDiagnostics = void 0, this.supplementRecords = [], this.attemptTotal = 0, this.lastSupplementDiagnostics = void 0;
    let e = t ?? this.strictMode;
    e !== rt.MODE_STRICT && e !== rt.MODE_LOOSE && (e = rt.MODE_AUTO);
    const s = !this.useV2Algorithm, r = this.requestedWorldFile;
    if (r && !s) throw new Error("V2 では world file 外周を使えません");
    let o, i, a, f, c;
    if (s) {
      if (this.bounds) {
        const L = this.boundsPolygon;
        if (!L) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (q) => Qe(q[0], L)
        )) throw "SOME POINTS OUTSIDE";
      }
      o = this.generatePointsSet(), { minx: i, maxx: a, miny: f, maxy: c } = this.computeGcpBbox();
    } else {
      const L = this.validateAndPrepareInputs();
      o = L.pointsSet, i = L.minx, a = L.maxx, f = L.miny, c = L.maxy;
    }
    const l = {
      forw: bt([...o.forw]),
      bakw: bt([...o.bakw])
    }, u = je(
      l.forw,
      o.edges,
      "target"
    ), h = je(
      l.bakw,
      o.edges,
      "target"
    );
    if (u.features.length === 0 || h.features.length === 0)
      throw "TOO LINEAR1";
    const d = { forw: u, bakw: h }, g = Co(l.forw), p = ks(l.forw);
    if (!p) throw "TOO LINEAR2";
    const x = {}, S = p.geometry.coordinates[0];
    let b;
    try {
      b = S.map((L) => ({
        forw: L,
        bakw: Pn(le(L), u)
      })), b.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const k = ks(l.bakw);
    if (!k) throw "TOO LINEAR2";
    const m = k.geometry.coordinates[0];
    try {
      b = m.map((L) => ({
        bakw: L,
        forw: Pn(le(L), h)
      })), b.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const w = {
      forw: g.geometry.coordinates,
      bakw: Pn(g, u)
    }, v = Yt(w.forw, w.bakw, "c");
    this.centroid = {
      forw: v,
      bakw: ne(v)
    };
    const E = [
      ...this.points.map((L) => ({ forw: L[0], bakw: L[1] })),
      ...(this.edgeNodes ?? []).map((L) => ({ forw: L[0], bakw: L[1] }))
    ], M = {
      convexBuf: x,
      centroid: w,
      allGcps: E,
      minx: i,
      maxx: a,
      miny: f,
      maxy: c,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, y = e === rt.MODE_STRICT || e === rt.MODE_AUTO, T = (L, $, q) => {
      if (!y || this.isStrict() || !L.boundary) return { result: L };
      const U = () => ({
        build: this.captureBuild(),
        raw: [o.forw.slice(), o.bakw.slice()],
        gcps: E.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), Y = (P) => {
        o.forw.splice(0, o.forw.length, ...P.raw[0]), o.bakw.splice(0, o.bakw.length, ...P.raw[1]), E.splice(0, E.length, ...P.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...P.edgeNodes), this.restoreBuild(P.build), this.supplementRecords = P.supplementRecords, this.lastSupplementDiagnostics = P.supplementDiagnostics;
      }, X = U(), G = this.attemptTotal, K = () => this.attemptTotal - G, Q = (P, z) => {
        const j = z.map(([et]) => et), st = z.map(([, et]) => et);
        return (P[0] === Math.min(...j) || P[0] === Math.max(...j)) && (P[1] === Math.min(...st) || P[1] === Math.max(...st));
      }, Z = (P) => {
        o.forw.splice(0, o.forw.length, ...X.raw[0]), o.bakw.splice(0, o.bakw.length, ...X.raw[1]), E.splice(0, E.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const z = q(P);
        return { built: z, strict: z.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), J = L.boundary.vertices.map(({ forw: P }) => P), it = new Set(
        J.filter((P) => !Q(P, J)).map((P) => rn(P, w.forw))
      );
      try {
        let P = L;
        for (let z = 0; z < Wc && !(K() + $ >= Sr * $); z++) {
          const j = P.boundary.vertices.map(({ forw: ft }) => ft), st = H.size;
          for (const ft of Wi(this.tins.forw)) {
            if (Q(ft, j)) continue;
            const Mt = rn(ft, w.forw);
            for (let St = -Mr; St <= Mr; St++) H.add((Mt + St + 36) % 36);
          }
          if (H.size === st || H.size >= Hc) break;
          const et = Z({ skipBins: new Set(H) });
          if (!et.built.boundary)
            return Y(X), { result: L };
          if (et.strict) {
            let ft = { result: et.built, state: U() };
            for (const Mt of Kc(H)) {
              if (!Mt.some((Kt) => it.has(Kt))) continue;
              if (K() >= Gc * $) break;
              const St = new Set([...H].filter((Kt) => !Mt.includes(Kt))), zt = Z({ skipBins: St });
              if (zt.strict) {
                for (const Kt of Mt) H.delete(Kt);
                ft = { result: zt.built, state: U() };
              }
            }
            return Y(ft.state), { result: ft.result, kind: "thinned" };
          }
          P = et.built;
        }
        if (K() < Sr * $) {
          const z = Z({ cornersOnly: !0 });
          if (z.strict) return { result: z.built, kind: "corners" };
        }
      } catch {
      }
      return Y(X), { result: L };
    }, O = this.incrementalRebuild && !this.localRebuildDisabled && y, R = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? R : void 0;
    let B;
    const I = o.forw.length, _ = (L, $, q, U, Y) => {
      const X = L ? { ...M, ring: L } : M, G = a - i, K = c - f, Q = ue(o.forw.map(({ geometry: j }) => j.coordinates)), Z = Q.filter((j) => !$.has(_e(j))), H = o.forw.slice(I).map((j) => ({
        index: j.properties.target.index,
        forw: j.geometry.coordinates,
        bakw: j.properties.target.geom
      }));
      let J;
      for (const j of Gn) {
        const st = q.get(j) ?? { forwReuse: {} };
        q.set(j, st);
        const et = st.vertices ?? (st.vertices = U({
          ...X,
          minx: i - j * G,
          maxx: a + j * G,
          miny: f - j * K,
          maxy: c + j * K
        }, !0));
        if (Y) {
          if (et.length < 4 || !et.every(({ bakw: zt }) => zt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !ye(et.map((zt) => zt.forw), w.forw, -1) || !ye(et.map((zt) => zt.bakw), w.bakw, 1)
        ) continue;
        const ft = Xa(B), Mt = Wr(ft, { vertices: et, addPoints: H, hull: Z, forwOnly: !0 });
        if (!Mt.ok) continue;
        ft.mesh.repairBad(), ft.mesh.bad.size > 0 && ft.mesh.bad.size <= Qc && ft.mesh.healBad();
        const St = Ya(ft);
        if (!(Y && St > 0) && ((!J || St < J.flips) && (J = { build: ft, vertices: et, margin: j, flips: St, applied: Mt.applied }), St === 0))
          break;
      }
      if (!J) return;
      const it = {
        forw: J.vertices.map(({ forw: j, bakw: st }, et) => Yt(j, st, `b${et}`)),
        bakw: []
      };
      it.bakw = it.forw.map(ne), this.pointsSet = {
        forw: bt([...o.forw, ...it.forw]),
        bakw: bt([...o.bakw, ...it.bakw]),
        edges: o.edges
      };
      const P = De(qa(J.build));
      this.tins = { forw: P }, this.localTins.add(this.tins), this.strict_status = J.build.mesh.isStrict() ? rt.STATUS_STRICT : rt.STATUS_ERROR, delete this.kinks;
      const { mesh: z } = J.build;
      return {
        boundary: {
          vertices: J.vertices,
          forw: P,
          bakw: P,
          diagnostics: {
            margin: J.margin,
            boundaryTriangleFlips: J.flips,
            remainingForbiddenTriangles: z.forbiddenBoundary + z.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: Q, applied: J.applied }
        },
        verticesList: it
      };
    }, A = (L) => {
      if (!this.localTins.has(this.tins) || (R.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((U) => ge(U))), this.tins.forw.features.every((U) => {
        const { a: Y, b: X, c: G } = U.properties, [K, Q, Z] = U.geometry.coordinates[0];
        return Math.sign(ct(K[0], K[1], Q[0], Q[1], Z[0], Z[1])) * Math.sign(ct(Y.geom[0], Y.geom[1], X.geom[0], X.geom[1], G.geom[0], G.geom[1])) === L;
      }) && ["forw", "bakw"].every(
        (U) => Ze(
          this.tins[U].features.map((Y) => Y.geometry.coordinates[0]),
          1
        ).length === 0
      ) && this.isStrict())) return !0;
      this.localRebuildDisabled = !0;
      try {
        this.rebuildAll();
      } finally {
        this.localRebuildDisabled = !1;
      }
      return !1;
    }, N = (L, $) => {
      if (this.isStrict()) return L;
      const q = this.captureBuild(), U = performance.now(), Y = $();
      return R.localMs += performance.now() - U, Y && R.localAttempts++, Y && this.isStrict() ? Y : (this.restoreBuild(q), L);
    };
    if (r) {
      this.stateTriangle = void 0;
      const L = this.yaxisMode === rt.YAXIS_FOLLOW, $ = L ? 1 : -1, q = (H) => {
        const [J, it] = Ar(r, H);
        return [J, L ? -it : it];
      }, U = (H) => Pr(H, q), Y = (H) => this.buildWithSupplements(e, o, E, d, (J, it, P) => (z) => {
        if (B) {
          const et = performance.now(), ft = _(H, z, J, U, !0);
          if (R.localMs += performance.now() - et, ft)
            return R.localAttempts++, { boundary: ft.boundary };
          R.localFailures++;
        }
        R.fullAttempts++;
        const j = B !== void 0, st = { boundary: Ls(
          H ? { ...M, ring: H } : M,
          U,
          o,
          this.points.length,
          {
            orientation: $,
            accept: (et) => et.hasMapBoundary ? (O && !B && !H && !P && z.size === 0 && o.forw.length === I && et.hasBoundary && (B = Nn(
              [...o.forw, ...et.vertices.map(({ forw: ft, bakw: Mt }, St) => Yt(ft, Mt, `b${St}`))],
              et.forw,
              o.edges,
              this.points.length,
              $
            )), this.buildTin(o, et.vertices, it, et, z.size > 0, P), (this.strict_status !== rt.STATUS_LOOSE || et.hasBoundary) && me(this.tins.forw, $) === 0 && me(this.tins.bakw, $) === 0) : !1
          },
          z,
          J
        ) };
        return j || !B || !st.boundary ? st : N(st, () => {
          const et = _(H, z, J, U, !0);
          return et && { boundary: et.boundary };
        });
      }), X = this.attemptTotal, G = Y(), K = this.attemptTotal - X, { result: { boundary: Q }, kind: Z } = T(G, K, Y);
      if (B = void 0, Q) {
        if (!A($)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: Q.vertices.map(({ forw: z, bakw: j }) => [z, j])
        };
        const { centroid: H, xy: J, wh: it, kinks: P } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: H, xy: J, wh: it, kinks: P }), this.lastBoundaryDiagnostics = {
          ...Q.diagnostics,
          ...Z ? { ringRescue: Z } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const C = this.vertexMode === rt.VERTEX_BIRDEYE ? Cr : Br;
    let V, F, D;
    if (s) {
      const L = (Y) => this.buildWithSupplements(e, o, E, d, (X, G, K) => (Q) => {
        if (B) {
          const P = performance.now(), z = _(Y, Q, X, C, !1);
          if (R.localMs += performance.now() - P, z)
            return R.localAttempts++, z;
          R.localFailures++;
        }
        R.fullAttempts++;
        const Z = Y ? { ...M, ring: Y } : M, H = Ls(
          Z,
          C,
          o,
          this.points.length,
          void 0,
          Q,
          X,
          this.looseSupplementFilter
        ), J = B !== void 0;
        O && !B && !Y && !K && Q.size === 0 && o.forw.length === I && H?.hasBoundary && (B = Nn(
          [...o.forw, ...H.vertices.map(({ forw: P, bakw: z }, j) => Yt(P, z, `b${j}`))],
          H.forw,
          o.edges,
          this.points.length,
          -1
        ));
        const it = {
          boundary: H,
          verticesList: this.buildTin(
            o,
            H?.vertices ?? C(Z, !1),
            G,
            H,
            Q.size > 0,
            K
          )
        };
        return J || !B ? it : N(it, () => _(Y, Q, X, C, !1));
      }), $ = this.attemptTotal, q = L(), U = T(q, this.attemptTotal - $, L);
      if ({ boundary: V, verticesList: F } = U.result, D = U.kind, !A(-1)) return;
    } else
      F = this.buildTin(
        o,
        C(M, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: Ps(F.forw, this.centroid.forw),
      bakw: Ps(F.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = V && D ? { ...V.diagnostics, ringRescue: D } : V?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
      ...this.lastBoundaryDiagnostics,
      requestedOuterTransform: "worldFile",
      outerTransform: "extrapolate",
      fallbackReason: "boundaryFlips"
    });
  }
  /**
   * `buildWithHull` で三角網を組み、strict のために制約から外した凸包の辺があれば、システムが補完点を
   * 足して組み直す（#89）。外れた辺が無いとき、補完点を使わない指定のとき、V2 のときは、`buildWithHull` の
   * 結果をそのまま返す。
   *
   * 補完点は rawPointsSet と allGcps と edgeNodes の末尾に、添字 `e{n}` で足す（必須エッジの中継点の
   * 続き番号）。重心・扇形外挿の推定（pointsSetFC・convexBuf）には入れない。loose 指定では、strict の
   * 手順を走らせず、対応点だけの三角網の上で置き場所を決めてから 1 回だけ組む
   * （`buildLooseWithSupplements`。MaplatTin#95）。
   *
   * @param interior 対応点（と必須エッジの中継点）だけの、両面の三角網
   * @param makeAttempt 点群ごとの探索の入れ物と strict の方式・「三角網の向きを読むだけ」（交差を調べない）を
   *   受け取り、`buildWithHull` に渡す試行を返す
   */
  buildWithSupplements(t, e, s, r, o) {
    let i = 0;
    const a = (E, M, y) => {
      const T = o(E, M, y);
      return (O) => (i++, this.attemptTotal++, T(O));
    }, f = (E) => this.buildWithHull(E, a(/* @__PURE__ */ new Map(), E, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm) return f(t);
    if (t === rt.MODE_LOOSE)
      return this.buildLooseWithSupplements(e, s, r, () => f(t));
    const c = t, l = f(c), u = i;
    let h = 0;
    if (!l.boundary || this.strict_status !== rt.STATUS_STRICT) return l;
    const d = Rn(this.tins.forw, this.pointsSet.forw.features, l.boundary.forwHull.all);
    if (d.dropped.length === 0) return l;
    const g = this.edgeNodes.length, p = e.forw.length, x = s.length;
    let S = [], b;
    const k = (E, M) => E.length === M.length && E.every((y, T) => y.every((O, R) => O[0] === M[T][R][0] && O[1] === M[T][R][1])), m = (E) => {
      this.placeSupplements(e, s, { raw: p, gcps: x, edgeNodes: g }, E), S = E;
    }, v = ac({
      edgeBase: g,
      baseCost: u,
      buildCost: () => h,
      snapshot: () => ({ pairs: S, state: this.captureBuild() }),
      restore: ({ pairs: E, state: M }) => {
        m(E), this.restoreBuild(M);
      },
      measure: (E) => {
        m(E);
        const M = this.captureBuild();
        try {
          const y = /* @__PURE__ */ new Map();
          b = { pairs: E, cache: y };
          const { boundary: T } = o(y, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return T ? Rn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(M);
        }
      },
      build: (E, M) => {
        m(E);
        const y = b && k(b.pairs, E) ? b.cache : /* @__PURE__ */ new Map(), T = i;
        let O;
        const R = /* @__PURE__ */ new Set();
        try {
          O = this.buildWithHull(
            c,
            (B) => {
              if (i - T >= M) throw Er;
              return a(y, c, !1)(B);
            },
            (B, I) => {
              for (const _ of B)
                for (const A of _) {
                  const N = I[A];
                  if (typeof N != "string" || !N.startsWith("e")) continue;
                  const C = Number(N.slice(1));
                  C >= g && R.add(C);
                }
            }
          );
        } catch (B) {
          if (B !== Er) throw B;
          return h += i - T, { culprits: [...R] };
        }
        return h += i - T, !O.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...R] } : {
          result: O,
          analysis: Rn(this.tins.forw, this.pointsSet.forw.features, O.boundary.forwHull.all)
        };
      }
    }, { result: l, analysis: d });
    return this.supplementRecords = v.records, this.lastSupplementDiagnostics = v.diagnostics, v.result;
  }
  /**
   * 補完点を、点群（rawPointsSet・allGcps・edgeNodes）の末尾に置き直す（前に置いた補完点は除く）。
   *
   * @param base 補完点を除いた、それぞれの数
   * @param pairs 置く補完点（`[紙, 地理]`）の全部
   */
  placeSupplements(t, e, s, r) {
    t.forw.length = s.raw, t.bakw.length = s.raw, e.length = s.gcps, this.edgeNodes.length = s.edgeNodes;
    for (const [o, i] of r) {
      const a = Yt(o, i, `e${this.edgeNodes.length}`);
      this.edgeNodes.push([o, i]), t.forw.push(a), t.bakw.push(ne(a)), e.push({ forw: o, bakw: i });
    }
  }
  /**
   * loose 指定の三角網に、補完点を足して組む（MaplatTin#95）。
   *
   * loose の紙の面の三角網は、地理の面へ写して直す手順が無いので、凸包の辺の内側の点が地理の面で辺の外へ
   * 出る所で、地理の面の向きが逆の三角形ができる。その辺のすぐ外に補完点を置くと、逆の三角形が減る。
   *
   * 置き場所は、対応点だけの紙の面の三角網（`interior.forw`。重心を求めるために、必ず先に組んである）の上で、
   * 補完点の挿入を計算でなぞって決める（loose-supplement.ts）。三角網は、補完点を足した点群で 1 回だけ組む。
   * 足す点が無い入力は、今までと同じ 1 回の組み立てで、結果は 1 ビットも変わらない。
   *
   * 歯止め: 組んだ結果で、向きが逆の三角形の数を数え直す。紙の面の三角網の数が、足す前（対応点だけの
   * 三角網の数）より増えたとき・両面の三角網の合計が増えたとき・外周が成立しなかったとき・組めなかった
   * ときは、補完点を外して組み直す（今までと同じ結果になる）。
   *
   * @param run 今の点群で、loose の三角網を組む
   */
  buildLooseWithSupplements(t, e, s, r) {
    const o = { raw: t.forw.length, gcps: e.length, edgeNodes: this.edgeNodes.length };
    let i;
    try {
      i = dc(s.forw, t.forw, t.edges, o.edgeNodes);
    } catch {
      return r();
    }
    if (i.pairs.length === 0) return r();
    this.placeSupplements(t, e, o, i.pairs), this.looseSupplementFilter = (a) => typeof a == "string" && a.startsWith("e") && Number(a.slice(1)) >= o.edgeNodes;
    try {
      const a = r();
      if (a.boundary) {
        const f = Bn(this.tins.forw);
        if (f <= i.flips && f + Bn(this.tins.bakw) <= i.flips + Bn(s.bakw))
          return this.supplementRecords = i.records, a;
      }
    } catch {
    } finally {
      this.looseSupplementFilter = void 0;
    }
    return this.placeSupplements(t, e, o, []), r();
  }
  /**
   * 凸包の辺を全部制約にして三角網を組み、strict を壊したときは、壊した原因の凸包の辺だけを外して
   * 組み直す。strict に戻るか、外す辺が無くなるまで繰り返し（strict を壊さない範囲で、なるべく多くの
   * 凸包の辺を制約にする）、戻ったら、外した辺を 1 本ずつ制約に戻して strict を保てるか試す。
   *
   * strict に戻らないときは、外して得るものが無いので、凸包の辺を全部制約にした最初の三角網を採る。
   * 凸包の辺を全部外した三角網が strict になるときだけは、そちらを採る。
   *
   * 返す結果と `this` の状態（三角網・点群・strict の判定・交差）は、必ず同じ試行から来る。試行の結果は
   * 控えておき、採用する試行の状態を戻す（失敗した試行の状態を残さない）。同じ外す指定の試行は
   * 繰り返さない。strict でも auto でもない（loose の）ときは組み直さない。
   *
   * 外す辺がある試行（最初の試行以外）は、strict になるかどうかだけが要る（採用されるのは、交差が無い
   * strict の試行か、最初の試行だけ）ので、交差の数え上げは 1 件で止める（`buildTin` の onlyDetectKinks）。
   *
   * @param attempt 外す辺の鍵を受け取り、外周を探して `this.tins` などを組み、探索の結果を返す
   */
  buildWithHull(t, e, s) {
    const r = /* @__PURE__ */ new Map();
    let o;
    const i = (x) => [...x].sort().join(","), a = (x, S = !1) => {
      const b = i(x), k = r.get(b);
      if (k) return k;
      const m = e(x), w = {
        value: m,
        strict: m.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || S) && (w.state = this.captureBuild()), r.set(b, w), o = w, w;
    }, f = (x) => (o !== x && this.restoreBuild(x.state), o = x, x.value), c = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const u = new Set(c.value.boundary.forwHull.all.map(_e)), h = () => this.pointsSet.forw.features.map(
      (x) => x.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let g = c, p;
    for (let x = 0; x < jc; x++) {
      const S = $a(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        h()
      ).filter((b) => !d.has(_e(b)));
      if (x === 0 && s?.(S, h()), S.length === 0) break;
      for (const b of S) d.add(_e(b));
      if (g = a(d), !g.value.boundary) break;
      if (g.strict) {
        p = g;
        break;
      }
    }
    if (p) {
      let x = p;
      for (const S of [...d].slice(0, Jc)) {
        const b = new Set(d);
        b.delete(S);
        const k = a(b);
        k.strict && (d.delete(S), x = k);
      }
      return f(x);
    }
    if (d.size < u.size) {
      const x = a(u);
      if (x.strict) return f(x);
    }
    return f(c);
  }
  /** 今の三角網が strict か（組み立ての途中で `strict_status` が変わるので、型の絞り込みを避けて読む）。 */
  isStrict() {
    return this.strict_status === rt.STATUS_STRICT;
  }
  /** 三角網を組んだ結果の状態（試行ごとに控え、採用する試行の状態に戻す）。 */
  captureBuild() {
    return {
      tins: this.tins,
      pointsSet: this.pointsSet,
      strict_status: this.strict_status,
      kinks: this.kinks
    };
  }
  restoreBuild(t) {
    this.tins = t.tins, this.pointsSet = t.pointsSet, this.strict_status = t.strict_status, t.kinks ? this.kinks = t.kinks : delete this.kinks;
  }
  /** 補助頂点を含め、strictMode に従って実際に使う両方向の三角網を組む。 */
  buildTin(t, e, s, r, o = !1, i = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let f = 0; f < e.length; f++) {
      const c = e[f].forw, l = e[f].bakw, u = Yt(c, l, `b${f}`), h = ne(u);
      a.forw.push(u), a.bakw.push(h);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: De(
        r?.forw ?? je(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || o ? 1 : Xs
    )), (s === rt.MODE_LOOSE || s === rt.MODE_AUTO && this.strict_status === rt.STATUS_ERROR) && (this.tins.bakw = De(
      r?.bakw ?? je(this.pointsSet.bakw, t.edges, "target")
    ), delete this.kinks, this.strict_status = rt.STATUS_LOOSE), a;
  }
  /**
   * 非同期ラッパーを提供します。
   * 互換性のために Promise ベースの API を維持しますが、内部処理は同期的です。
   */
  async updateTinAsync() {
    this.updateTin();
  }
}
function Pn(n, t) {
  const [e, s] = n.geometry.coordinates, r = t.features;
  for (let o = 0; o < r.length; o++) {
    const [i, a, f] = r[o].geometry.coordinates[0];
    if (!(e < i[0] && e < a[0] && e < f[0]) && !(e > i[0] && e > a[0] && e > f[0]) && !(s < i[1] && s < a[1] && s < f[1]) && !(s > i[1] && s > a[1] && s > f[1]) && Qe(n, r[o]))
      return rs(n, bt([r[o]]));
  }
  return rs(n, t);
}
function Zc(n, t) {
  if (!Array.isArray(n) || !Re(n[0]) || !Re(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${jn}`
    );
}
function tf(n, t) {
  const [e, s] = n;
  for (const o of [e, s])
    if (!Array.isArray(o) || !o.every(Re))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${jn}`
      );
  const r = Wn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function ef(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  re as BOUNDARY_GROUP,
  Lt as EDGE_HULL,
  tr as EDGE_PROTECT,
  Vt as EDGE_REQUIRED,
  hn as IncrementalMesh,
  Es as MAX_ABS_COORDINATE,
  _s as MAX_EDGE_BENDS,
  Cc as MeshModel,
  rt as Tin,
  je as constrainedTin,
  ne as counterPoint,
  Yt as createPoint,
  rt as default,
  sf as findIntersections,
  xr as format_version,
  zc as insertEdge,
  Lc as insertPoint,
  Xr as insertSearchIndex,
  mr as meshFromCompiled,
  Dc as movePoint,
  Uc as removeEdge,
  $c as removePoint,
  Xc as replaceEdgeNodes,
  Ps as vertexCalc
};

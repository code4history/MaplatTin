/*!
 * sin, cos and atan2 (src/trig.ts) are ported from FreeBSD msun / fdlibm:
 * Copyright (C) 1993, 2004 by Sun Microsystems, Inc. All rights reserved.
 * Permission to use, copy, modify, and distribute this software is freely granted,
 * provided that this notice is preserved.
 */
import { counterTri as ge, worldFileToCrs as Tr, Transform as rs, validateWorldFile as io, normalizeEdges as os, rotateVerticesTriangle as De, transformArr as is } from "@maplat/transform";
function Oe(n, t, e = {}) {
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
  if (!cs(n[0]) || !cs(n[1]))
    throw new Error("coordinates must contain numbers");
  return Oe({
    type: "Point",
    coordinates: n
  }, t, e);
}
function ve(n, t, e = {}) {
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
  return Oe({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function as(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return Oe({
    type: "LineString",
    coordinates: n
  }, t, e);
}
function vt(n, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = n, e;
}
function cs(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function ao(n) {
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
function co(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function jn(n, t, e) {
  if (n !== null)
    for (var s, r, o, i, a, f, c, l = 0, u = 0, h, d = n.type, g = d === "FeatureCollection", m = d === "Feature", x = g ? n.features.length : 1, k = 0; k < x; k++) {
      c = g ? (
        // @ts-expect-error: Known type conflict
        n.features[k].geometry
      ) : m ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, h = c ? c.type === "GeometryCollection" : !1, a = h ? c.geometries.length : 1;
      for (var y = 0; y < a; y++) {
        var M = 0, p = 0;
        if (i = h ? c.geometries[y] : c, i !== null) {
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
                  k,
                  M,
                  p
                ) === !1
              )
                return !1;
              u++, M++;
              break;
            case "LineString":
            case "MultiPoint":
              for (s = 0; s < f.length; s++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    f[s],
                    u,
                    k,
                    M,
                    p
                  ) === !1
                )
                  return !1;
                u++, w === "MultiPoint" && M++;
              }
              w === "LineString" && M++;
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
                      k,
                      M,
                      p
                    ) === !1
                  )
                    return !1;
                  u++;
                }
                w === "MultiLineString" && M++, w === "Polygon" && p++;
              }
              w === "Polygon" && M++;
              break;
            case "MultiPolygon":
              for (s = 0; s < f.length; s++) {
                for (p = 0, r = 0; r < f[s].length; r++) {
                  for (o = 0; o < f[s][r].length - l; o++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        f[s][r][o],
                        u,
                        k,
                        M,
                        p
                      ) === !1
                    )
                      return !1;
                    u++;
                  }
                  p++;
                }
                M++;
              }
              break;
            case "GeometryCollection":
              for (s = 0; s < i.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  jn(i.geometries[s], t, e) === !1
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
const At = 11102230246251565e-32, tt = 134217729, Fr = (3 + 8 * At) * At;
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
  let m = t[0];
  r = m * e, l = tt * m, u = l - (l - m), h = m - u, i = h * g - (r - u * d - h * d - u * g);
  let x = 0;
  i !== 0 && (s[x++] = i);
  for (let k = 1; k < n; k++)
    m = t[k], a = m * e, l = tt * m, u = l - (l - m), h = m - u, f = h * g - (a - u * d - h * d - u * g), o = r + f, c = o - r, i = r - (o - c) + (f - c), i !== 0 && (s[x++] = i), r = a + o, i = o - (r - a), i !== 0 && (s[x++] = i);
  return (r !== 0 || x === 0) && (s[x++] = r), x;
}
function Nr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function lt(n) {
  return new Float64Array(n);
}
const fo = (3 + 16 * At) * At, lo = (2 + 12 * At) * At, uo = (9 + 64 * At) * At * At, he = lt(4), fs = lt(8), ls = lt(12), us = lt(16), It = lt(4);
function ho(n, t, e, s, r, o, i) {
  let a, f, c, l, u, h, d, g, m, x, k, y, M, p, w, b, S, _;
  const v = n - r, A = e - r, N = t - o, O = s - o;
  p = v * O, h = tt * v, d = h - (h - v), g = v - d, h = tt * O, m = h - (h - O), x = O - m, w = g * x - (p - d * m - g * m - d * x), b = N * A, h = tt * N, d = h - (h - N), g = N - d, h = tt * A, m = h - (h - A), x = A - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, he[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, he[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, he[2] = y - (_ - u) + (k - u), he[3] = _;
  let B = Nr(4, he), T = lo * i;
  if (B >= T || -B >= T || (u = n - v, a = n - (v + u) + (u - r), u = e - A, c = e - (A + u) + (u - r), u = t - N, f = t - (N + u) + (u - o), u = s - O, l = s - (O + u) + (u - o), a === 0 && f === 0 && c === 0 && l === 0) || (T = uo * i + Fr * Math.abs(B), B += v * l + O * a - (N * c + A * f), B >= T || -B >= T)) return B;
  p = a * O, h = tt * a, d = h - (h - a), g = a - d, h = tt * O, m = h - (h - O), x = O - m, w = g * x - (p - d * m - g * m - d * x), b = f * A, h = tt * f, d = h - (h - f), g = f - d, h = tt * A, m = h - (h - A), x = A - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, It[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, It[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, It[2] = y - (_ - u) + (k - u), It[3] = _;
  const E = yt(4, he, 4, It, fs);
  p = v * l, h = tt * v, d = h - (h - v), g = v - d, h = tt * l, m = h - (h - l), x = l - m, w = g * x - (p - d * m - g * m - d * x), b = N * c, h = tt * N, d = h - (h - N), g = N - d, h = tt * c, m = h - (h - c), x = c - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, It[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, It[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, It[2] = y - (_ - u) + (k - u), It[3] = _;
  const I = yt(E, fs, 4, It, ls);
  p = a * l, h = tt * a, d = h - (h - a), g = a - d, h = tt * l, m = h - (h - l), x = l - m, w = g * x - (p - d * m - g * m - d * x), b = f * c, h = tt * f, d = h - (h - f), g = f - d, h = tt * c, m = h - (h - c), x = c - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, It[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, It[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, It[2] = y - (_ - u) + (k - u), It[3] = _;
  const R = yt(I, ls, 4, It, us);
  return us[R - 1];
}
function ct(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), f = i - a, c = Math.abs(i + a);
  return Math.abs(f) >= fo * c ? f : -ho(n, t, e, s, r, o, c);
}
const go = (10 + 96 * At) * At, po = (4 + 48 * At) * At, mo = (44 + 576 * At) * At * At, Qt = lt(4), Jt = lt(4), Zt = lt(4), Ut = lt(4), Xt = lt(4), qt = lt(4), Tt = lt(4), Ft = lt(4), yn = lt(8), xn = lt(8), kn = lt(8), Mn = lt(8), Sn = lt(8), En = lt(8), Le = lt(8), $e = lt(8), Ve = lt(8), oe = lt(4), ie = lt(4), ae = lt(4), nt = lt(8), ot = lt(16), dt = lt(16), gt = lt(16), ut = lt(32), te = lt(32), wt = lt(48), Rt = lt(64);
let be = lt(1152), _n = lt(1152);
function bt(n, t, e) {
  n = yt(n, be, t, e, _n);
  const s = be;
  return be = _n, _n = s, n;
}
function wo(n, t, e, s, r, o, i, a, f) {
  let c, l, u, h, d, g, m, x, k, y, M, p, w, b, S, _, v, A, N, O, B, T, E, I, R, C, V, F, D, L, $, q, U, Y, X;
  const G = n - i, K = e - i, Q = r - i, Z = t - a, H = s - a, J = o - a;
  $ = K * J, E = tt * K, I = E - (E - K), R = K - I, E = tt * J, C = E - (E - J), V = J - C, q = R * V - ($ - I * C - R * C - I * V), U = Q * H, E = tt * Q, I = E - (E - Q), R = Q - I, E = tt * H, C = E - (E - H), V = H - C, Y = R * V - (U - I * C - R * C - I * V), F = q - Y, T = q - F, Qt[0] = q - (F + T) + (T - Y), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L - U, T = L - F, Qt[1] = L - (F + T) + (T - U), X = D + F, T = X - D, Qt[2] = D - (X - T) + (F - T), Qt[3] = X, $ = Q * Z, E = tt * Q, I = E - (E - Q), R = Q - I, E = tt * Z, C = E - (E - Z), V = Z - C, q = R * V - ($ - I * C - R * C - I * V), U = G * J, E = tt * G, I = E - (E - G), R = G - I, E = tt * J, C = E - (E - J), V = J - C, Y = R * V - (U - I * C - R * C - I * V), F = q - Y, T = q - F, Jt[0] = q - (F + T) + (T - Y), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L - U, T = L - F, Jt[1] = L - (F + T) + (T - U), X = D + F, T = X - D, Jt[2] = D - (X - T) + (F - T), Jt[3] = X, $ = G * H, E = tt * G, I = E - (E - G), R = G - I, E = tt * H, C = E - (E - H), V = H - C, q = R * V - ($ - I * C - R * C - I * V), U = K * Z, E = tt * K, I = E - (E - K), R = K - I, E = tt * Z, C = E - (E - Z), V = Z - C, Y = R * V - (U - I * C - R * C - I * V), F = q - Y, T = q - F, Zt[0] = q - (F + T) + (T - Y), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L - U, T = L - F, Zt[1] = L - (F + T) + (T - U), X = D + F, T = X - D, Zt[2] = D - (X - T) + (F - T), Zt[3] = X, c = yt(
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
    be
  );
  let it = Nr(c, be), P = po * f;
  if (it >= P || -it >= P || (T = n - G, l = n - (G + T) + (T - i), T = t - Z, d = t - (Z + T) + (T - a), T = e - K, u = e - (K + T) + (T - i), T = s - H, g = s - (H + T) + (T - a), T = r - Q, h = r - (Q + T) + (T - i), T = o - J, m = o - (J + T) + (T - a), l === 0 && u === 0 && h === 0 && d === 0 && g === 0 && m === 0) || (P = mo * f + Fr * Math.abs(it), it += (G * G + Z * Z) * (K * m + J * u - (H * h + Q * g)) + 2 * (G * l + Z * d) * (K * J - H * Q) + ((K * K + H * H) * (Q * d + Z * h - (J * l + G * m)) + 2 * (K * u + H * g) * (Q * Z - J * G)) + ((Q * Q + J * J) * (G * g + H * l - (Z * u + K * d)) + 2 * (Q * h + J * m) * (G * H - Z * K)), it >= P || -it >= P))
    return it;
  if ((u !== 0 || g !== 0 || h !== 0 || m !== 0) && ($ = G * G, E = tt * G, I = E - (E - G), R = G - I, q = R * R - ($ - I * I - (I + I) * R), U = Z * Z, E = tt * Z, I = E - (E - Z), R = Z - I, Y = R * R - (U - I * I - (I + I) * R), F = q + Y, T = F - q, Ut[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Ut[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Ut[2] = D - (X - T) + (F - T), Ut[3] = X), (h !== 0 || m !== 0 || l !== 0 || d !== 0) && ($ = K * K, E = tt * K, I = E - (E - K), R = K - I, q = R * R - ($ - I * I - (I + I) * R), U = H * H, E = tt * H, I = E - (E - H), R = H - I, Y = R * R - (U - I * I - (I + I) * R), F = q + Y, T = F - q, Xt[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Xt[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Xt[2] = D - (X - T) + (F - T), Xt[3] = X), (l !== 0 || d !== 0 || u !== 0 || g !== 0) && ($ = Q * Q, E = tt * Q, I = E - (E - Q), R = Q - I, q = R * R - ($ - I * I - (I + I) * R), U = J * J, E = tt * J, I = E - (E - J), R = J - I, Y = R * R - (U - I * I - (I + I) * R), F = q + Y, T = F - q, qt[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, qt[1] = L - (F - T) + (U - T), X = D + F, T = X - D, qt[2] = D - (X - T) + (F - T), qt[3] = X), l !== 0 && (x = W(4, Qt, l, yn), c = bt(c, Pt(
    W(x, yn, 2 * G, ot),
    ot,
    W(W(4, qt, l, nt), nt, H, dt),
    dt,
    W(W(4, Xt, l, nt), nt, -J, gt),
    gt,
    ut,
    wt
  ), wt)), d !== 0 && (k = W(4, Qt, d, xn), c = bt(c, Pt(
    W(k, xn, 2 * Z, ot),
    ot,
    W(W(4, Xt, d, nt), nt, Q, dt),
    dt,
    W(W(4, qt, d, nt), nt, -K, gt),
    gt,
    ut,
    wt
  ), wt)), u !== 0 && (y = W(4, Jt, u, kn), c = bt(c, Pt(
    W(y, kn, 2 * K, ot),
    ot,
    W(W(4, Ut, u, nt), nt, J, dt),
    dt,
    W(W(4, qt, u, nt), nt, -Z, gt),
    gt,
    ut,
    wt
  ), wt)), g !== 0 && (M = W(4, Jt, g, Mn), c = bt(c, Pt(
    W(M, Mn, 2 * H, ot),
    ot,
    W(W(4, qt, g, nt), nt, G, dt),
    dt,
    W(W(4, Ut, g, nt), nt, -Q, gt),
    gt,
    ut,
    wt
  ), wt)), h !== 0 && (p = W(4, Zt, h, Sn), c = bt(c, Pt(
    W(p, Sn, 2 * Q, ot),
    ot,
    W(W(4, Xt, h, nt), nt, Z, dt),
    dt,
    W(W(4, Ut, h, nt), nt, -H, gt),
    gt,
    ut,
    wt
  ), wt)), m !== 0 && (w = W(4, Zt, m, En), c = bt(c, Pt(
    W(w, En, 2 * J, ot),
    ot,
    W(W(4, Ut, m, nt), nt, K, dt),
    dt,
    W(W(4, Xt, m, nt), nt, -G, gt),
    gt,
    ut,
    wt
  ), wt)), l !== 0 || d !== 0) {
    if (u !== 0 || g !== 0 || h !== 0 || m !== 0 ? ($ = u * J, E = tt * u, I = E - (E - u), R = u - I, E = tt * J, C = E - (E - J), V = J - C, q = R * V - ($ - I * C - R * C - I * V), U = K * m, E = tt * K, I = E - (E - K), R = K - I, E = tt * m, C = E - (E - m), V = m - C, Y = R * V - (U - I * C - R * C - I * V), F = q + Y, T = F - q, Tt[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Tt[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Tt[2] = D - (X - T) + (F - T), Tt[3] = X, $ = h * -H, E = tt * h, I = E - (E - h), R = h - I, E = tt * -H, C = E - (E - -H), V = -H - C, q = R * V - ($ - I * C - R * C - I * V), U = Q * -g, E = tt * Q, I = E - (E - Q), R = Q - I, E = tt * -g, C = E - (E - -g), V = -g - C, Y = R * V - (U - I * C - R * C - I * V), F = q + Y, T = F - q, Ft[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Ft[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Ft[2] = D - (X - T) + (F - T), Ft[3] = X, S = yt(4, Tt, 4, Ft, $e), $ = u * m, E = tt * u, I = E - (E - u), R = u - I, E = tt * m, C = E - (E - m), V = m - C, q = R * V - ($ - I * C - R * C - I * V), U = h * g, E = tt * h, I = E - (E - h), R = h - I, E = tt * g, C = E - (E - g), V = g - C, Y = R * V - (U - I * C - R * C - I * V), F = q - Y, T = q - F, ie[0] = q - (F + T) + (T - Y), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L - U, T = L - F, ie[1] = L - (F + T) + (T - U), X = D + F, T = X - D, ie[2] = D - (X - T) + (F - T), ie[3] = X, A = 4) : ($e[0] = 0, S = 1, ie[0] = 0, A = 1), l !== 0) {
      const z = W(S, $e, l, gt);
      c = bt(c, yt(
        W(x, yn, l, ot),
        ot,
        W(z, gt, 2 * G, ut),
        ut,
        wt
      ), wt);
      const j = W(A, ie, l, nt);
      c = bt(c, Pt(
        W(j, nt, 2 * G, ot),
        ot,
        W(j, nt, l, dt),
        dt,
        W(z, gt, l, ut),
        ut,
        te,
        Rt
      ), Rt), g !== 0 && (c = bt(c, W(W(4, qt, l, nt), nt, g, ot), ot)), m !== 0 && (c = bt(c, W(W(4, Xt, -l, nt), nt, m, ot), ot));
    }
    if (d !== 0) {
      const z = W(S, $e, d, gt);
      c = bt(c, yt(
        W(k, xn, d, ot),
        ot,
        W(z, gt, 2 * Z, ut),
        ut,
        wt
      ), wt);
      const j = W(A, ie, d, nt);
      c = bt(c, Pt(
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
    if (h !== 0 || m !== 0 || l !== 0 || d !== 0 ? ($ = h * Z, E = tt * h, I = E - (E - h), R = h - I, E = tt * Z, C = E - (E - Z), V = Z - C, q = R * V - ($ - I * C - R * C - I * V), U = Q * d, E = tt * Q, I = E - (E - Q), R = Q - I, E = tt * d, C = E - (E - d), V = d - C, Y = R * V - (U - I * C - R * C - I * V), F = q + Y, T = F - q, Tt[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Tt[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Tt[2] = D - (X - T) + (F - T), Tt[3] = X, O = -J, B = -m, $ = l * O, E = tt * l, I = E - (E - l), R = l - I, E = tt * O, C = E - (E - O), V = O - C, q = R * V - ($ - I * C - R * C - I * V), U = G * B, E = tt * G, I = E - (E - G), R = G - I, E = tt * B, C = E - (E - B), V = B - C, Y = R * V - (U - I * C - R * C - I * V), F = q + Y, T = F - q, Ft[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Ft[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Ft[2] = D - (X - T) + (F - T), Ft[3] = X, _ = yt(4, Tt, 4, Ft, Ve), $ = h * d, E = tt * h, I = E - (E - h), R = h - I, E = tt * d, C = E - (E - d), V = d - C, q = R * V - ($ - I * C - R * C - I * V), U = l * m, E = tt * l, I = E - (E - l), R = l - I, E = tt * m, C = E - (E - m), V = m - C, Y = R * V - (U - I * C - R * C - I * V), F = q - Y, T = q - F, ae[0] = q - (F + T) + (T - Y), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L - U, T = L - F, ae[1] = L - (F + T) + (T - U), X = D + F, T = X - D, ae[2] = D - (X - T) + (F - T), ae[3] = X, N = 4) : (Ve[0] = 0, _ = 1, ae[0] = 0, N = 1), u !== 0) {
      const z = W(_, Ve, u, gt);
      c = bt(c, yt(
        W(y, kn, u, ot),
        ot,
        W(z, gt, 2 * K, ut),
        ut,
        wt
      ), wt);
      const j = W(N, ae, u, nt);
      c = bt(c, Pt(
        W(j, nt, 2 * K, ot),
        ot,
        W(j, nt, u, dt),
        dt,
        W(z, gt, u, ut),
        ut,
        te,
        Rt
      ), Rt), m !== 0 && (c = bt(c, W(W(4, Ut, u, nt), nt, m, ot), ot)), d !== 0 && (c = bt(c, W(W(4, qt, -u, nt), nt, d, ot), ot));
    }
    if (g !== 0) {
      const z = W(_, Ve, g, gt);
      c = bt(c, yt(
        W(M, Mn, g, ot),
        ot,
        W(z, gt, 2 * H, ut),
        ut,
        wt
      ), wt);
      const j = W(N, ae, g, nt);
      c = bt(c, Pt(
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
  if (h !== 0 || m !== 0) {
    if (l !== 0 || d !== 0 || u !== 0 || g !== 0 ? ($ = l * H, E = tt * l, I = E - (E - l), R = l - I, E = tt * H, C = E - (E - H), V = H - C, q = R * V - ($ - I * C - R * C - I * V), U = G * g, E = tt * G, I = E - (E - G), R = G - I, E = tt * g, C = E - (E - g), V = g - C, Y = R * V - (U - I * C - R * C - I * V), F = q + Y, T = F - q, Tt[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Tt[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Tt[2] = D - (X - T) + (F - T), Tt[3] = X, O = -Z, B = -d, $ = u * O, E = tt * u, I = E - (E - u), R = u - I, E = tt * O, C = E - (E - O), V = O - C, q = R * V - ($ - I * C - R * C - I * V), U = K * B, E = tt * K, I = E - (E - K), R = K - I, E = tt * B, C = E - (E - B), V = B - C, Y = R * V - (U - I * C - R * C - I * V), F = q + Y, T = F - q, Ft[0] = q - (F - T) + (Y - T), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L + U, T = F - L, Ft[1] = L - (F - T) + (U - T), X = D + F, T = X - D, Ft[2] = D - (X - T) + (F - T), Ft[3] = X, b = yt(4, Tt, 4, Ft, Le), $ = l * g, E = tt * l, I = E - (E - l), R = l - I, E = tt * g, C = E - (E - g), V = g - C, q = R * V - ($ - I * C - R * C - I * V), U = u * d, E = tt * u, I = E - (E - u), R = u - I, E = tt * d, C = E - (E - d), V = d - C, Y = R * V - (U - I * C - R * C - I * V), F = q - Y, T = q - F, oe[0] = q - (F + T) + (T - Y), D = $ + F, T = D - $, L = $ - (D - T) + (F - T), F = L - U, T = L - F, oe[1] = L - (F + T) + (T - U), X = D + F, T = X - D, oe[2] = D - (X - T) + (F - T), oe[3] = X, v = 4) : (Le[0] = 0, b = 1, oe[0] = 0, v = 1), h !== 0) {
      const z = W(b, Le, h, gt);
      c = bt(c, yt(
        W(p, Sn, h, ot),
        ot,
        W(z, gt, 2 * Q, ut),
        ut,
        wt
      ), wt);
      const j = W(v, oe, h, nt);
      c = bt(c, Pt(
        W(j, nt, 2 * Q, ot),
        ot,
        W(j, nt, h, dt),
        dt,
        W(z, gt, h, ut),
        ut,
        te,
        Rt
      ), Rt), d !== 0 && (c = bt(c, W(W(4, Xt, h, nt), nt, d, ot), ot)), g !== 0 && (c = bt(c, W(W(4, Ut, -h, nt), nt, g, ot), ot));
    }
    if (m !== 0) {
      const z = W(b, Le, m, gt);
      c = bt(c, yt(
        W(w, En, m, ot),
        ot,
        W(z, gt, 2 * J, ut),
        ut,
        wt
      ), wt);
      const j = W(v, oe, m, nt);
      c = bt(c, Pt(
        W(j, nt, 2 * J, ot),
        ot,
        W(j, nt, m, dt),
        dt,
        W(z, gt, m, ut),
        ut,
        te,
        Rt
      ), Rt);
    }
  }
  return be[c - 1];
}
function ke(n, t, e, s, r, o, i, a) {
  const f = n - i, c = e - i, l = r - i, u = t - a, h = s - a, d = o - a, g = c * d, m = l * h, x = f * f + u * u, k = l * u, y = f * d, M = c * c + h * h, p = f * h, w = c * u, b = l * l + d * d, S = x * (g - m) + M * (k - y) + b * (p - w), _ = (Math.abs(g) + Math.abs(m)) * x + (Math.abs(k) + Math.abs(y)) * M + (Math.abs(p) + Math.abs(w)) * b, v = go * _;
  return S > v || -S > v ? S : wo(n, t, e, s, r, o, i, a, _);
}
function bo(n, t) {
  var e, s, r = 0, o, i, a, f, c, l, u, h = n[0], d = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var m = t[e], x = m.length - 1;
    if (l = m[0], l[0] !== m[x][0] && l[1] !== m[x][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = l[0] - h, a = l[1] - d, s; s < x; s++) {
      if (u = m[s + 1], f = u[0] - h, c = u[1] - d, a === 0 && c === 0) {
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
function Ze(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = ao(n), r = co(t), o = r.type, i = t.bbox;
  let a = r.coordinates;
  if (i && vo(s, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var f = 0; f < a.length; ++f) {
    const c = bo(s, a[f]);
    if (c === 0 && !e.ignoreBoundary) return !0;
    if (c) return !0;
  }
  return !1;
}
function vo(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Wn {
  constructor(t = [], e = yo) {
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
function yo(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const xo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wn
}, Symbol.toStringTag, { value: "Module" })), Ht = 11102230246251565e-32, _t = 134217729, ko = (3 + 8 * Ht) * Ht;
function An(n, t, e, s, r) {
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
function Mo(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Pe(n) {
  return new Float64Array(n);
}
const So = (3 + 16 * Ht) * Ht, Eo = (2 + 12 * Ht) * Ht, _o = (9 + 64 * Ht) * Ht * Ht, de = Pe(4), hs = Pe(8), ds = Pe(12), gs = Pe(16), Nt = Pe(4);
function Ao(n, t, e, s, r, o, i) {
  let a, f, c, l, u, h, d, g, m, x, k, y, M, p, w, b, S, _;
  const v = n - r, A = e - r, N = t - o, O = s - o;
  p = v * O, h = _t * v, d = h - (h - v), g = v - d, h = _t * O, m = h - (h - O), x = O - m, w = g * x - (p - d * m - g * m - d * x), b = N * A, h = _t * N, d = h - (h - N), g = N - d, h = _t * A, m = h - (h - A), x = A - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, de[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, de[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, de[2] = y - (_ - u) + (k - u), de[3] = _;
  let B = Mo(4, de), T = Eo * i;
  if (B >= T || -B >= T || (u = n - v, a = n - (v + u) + (u - r), u = e - A, c = e - (A + u) + (u - r), u = t - N, f = t - (N + u) + (u - o), u = s - O, l = s - (O + u) + (u - o), a === 0 && f === 0 && c === 0 && l === 0) || (T = _o * i + ko * Math.abs(B), B += v * l + O * a - (N * c + A * f), B >= T || -B >= T)) return B;
  p = a * O, h = _t * a, d = h - (h - a), g = a - d, h = _t * O, m = h - (h - O), x = O - m, w = g * x - (p - d * m - g * m - d * x), b = f * A, h = _t * f, d = h - (h - f), g = f - d, h = _t * A, m = h - (h - A), x = A - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, Nt[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, Nt[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, Nt[2] = y - (_ - u) + (k - u), Nt[3] = _;
  const E = An(4, de, 4, Nt, hs);
  p = v * l, h = _t * v, d = h - (h - v), g = v - d, h = _t * l, m = h - (h - l), x = l - m, w = g * x - (p - d * m - g * m - d * x), b = N * c, h = _t * N, d = h - (h - N), g = N - d, h = _t * c, m = h - (h - c), x = c - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, Nt[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, Nt[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, Nt[2] = y - (_ - u) + (k - u), Nt[3] = _;
  const I = An(E, hs, 4, Nt, ds);
  p = a * l, h = _t * a, d = h - (h - a), g = a - d, h = _t * l, m = h - (h - l), x = l - m, w = g * x - (p - d * m - g * m - d * x), b = f * c, h = _t * f, d = h - (h - f), g = f - d, h = _t * c, m = h - (h - c), x = c - m, S = g * x - (b - d * m - g * m - d * x), k = w - S, u = w - k, Nt[0] = w - (k + u) + (u - S), y = p + k, u = y - p, M = p - (y - u) + (k - u), k = M - b, u = M - k, Nt[1] = M - (k + u) + (u - b), _ = y + k, u = _ - y, Nt[2] = y - (_ - u) + (k - u), Nt[3] = _;
  const R = An(I, ds, 4, Nt, gs);
  return gs[R - 1];
}
function ps(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), f = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return f;
  const c = Math.abs(i + a);
  return Math.abs(f) >= So * c ? f : -Ao(n, t, e, s, r, o, c);
}
function Io(n, t) {
  const e = new Wn([], Or);
  return Fo(n, e), No(e, t);
}
function Or(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function To(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Fo(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      ms(e[s], t);
  } else
    ms(n, t);
}
var ze = 0, Ue = 0, Xe = 0;
function ms(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let o = 0; o < s[r].length; o++) {
      let i = s[r][o][0], a = null;
      Ue = Ue + 1;
      for (let f = 0; f < s[r][o].length - 1; f++) {
        a = s[r][o][f + 1];
        const c = new ws(i, ze, Ue, Xe), l = new ws(a, ze, Ue, Xe + 1);
        c.otherEvent = l, l.otherEvent = c, Or(c, l) > 0 ? (l.isLeftEndpoint = !0, c.isLeftEndpoint = !1) : (c.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(c), t.push(l), i = a, Xe = Xe + 1;
      }
    }
  ze = ze + 1;
}
var ws = class {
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
function No(n, t = !1) {
  const e = [], s = new Wn([], To);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const o = new Oo(r);
      for (let i = 0; i < s.data.length; i++) {
        const a = s.data[i];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const f = Ro(o, a);
        f !== !1 && e.push(f);
      }
      s.push(o);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Oo = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function Ro(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, o = n.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, f = t.rightSweepEvent.p.x, c = t.rightSweepEvent.p.y, l = ps(e, s, r, o, i, a), u = ps(e, s, r, o, f, c);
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
  const m = d / h, x = g / h;
  if (m >= 0 && m <= 1 && x >= 0 && x <= 1) {
    const k = e + m * (r - e), y = s + m * (o - s);
    return [k, y];
  }
  return !1;
}
function Bo(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let o = [];
  n.type === "FeatureCollection" ? o = o.concat(n.features) : n.type === "Feature" ? o.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && o.push(Oe(n)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(Oe(t));
  const i = Io(
    vt(o),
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
  return vt(a.map((f) => le(f)));
}
function Co(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Po(n) {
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
function Do(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return jn(
    n,
    function(o) {
      e += o[0], s += o[1], r++;
    },
    !0
  ), le([e / r, s / r], t.properties);
}
var qe = { exports: {} }, tn = { exports: {} }, Lo = tn.exports, bs;
function $o() {
  return bs || (bs = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(Lo, function() {
      function e(y, M, p, w, b) {
        (function S(_, v, A, N, O) {
          for (; N > A; ) {
            if (N - A > 600) {
              var B = N - A + 1, T = v - A + 1, E = Math.log(B), I = 0.5 * Math.exp(2 * E / 3), R = 0.5 * Math.sqrt(E * I * (B - I) / B) * (T - B / 2 < 0 ? -1 : 1), C = Math.max(A, Math.floor(v - T * I / B + R)), V = Math.min(N, Math.floor(v + (B - T) * I / B + R));
              S(_, v, C, V, O);
            }
            var F = _[v], D = A, L = N;
            for (s(_, A, v), O(_[N], F) > 0 && s(_, A, N); D < L; ) {
              for (s(_, D, L), D++, L--; O(_[D], F) < 0; ) D++;
              for (; O(_[L], F) > 0; ) L--;
            }
            O(_[A], F) === 0 ? s(_, A, L) : s(_, ++L, N), L <= v && (A = L + 1), v <= L && (N = L - 1);
          }
        })(y, M, p || 0, w || y.length - 1, b || r);
      }
      function s(y, M, p) {
        var w = y[M];
        y[M] = y[p], y[p] = w;
      }
      function r(y, M) {
        return y < M ? -1 : y > M ? 1 : 0;
      }
      var o = function(y) {
        y === void 0 && (y = 9), this._maxEntries = Math.max(4, y), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function i(y, M, p) {
        if (!p) return M.indexOf(y);
        for (var w = 0; w < M.length; w++) if (p(y, M[w])) return w;
        return -1;
      }
      function a(y, M) {
        f(y, 0, y.children.length, M, y);
      }
      function f(y, M, p, w, b) {
        b || (b = x(null)), b.minX = 1 / 0, b.minY = 1 / 0, b.maxX = -1 / 0, b.maxY = -1 / 0;
        for (var S = M; S < p; S++) {
          var _ = y.children[S];
          c(b, y.leaf ? w(_) : _);
        }
        return b;
      }
      function c(y, M) {
        return y.minX = Math.min(y.minX, M.minX), y.minY = Math.min(y.minY, M.minY), y.maxX = Math.max(y.maxX, M.maxX), y.maxY = Math.max(y.maxY, M.maxY), y;
      }
      function l(y, M) {
        return y.minX - M.minX;
      }
      function u(y, M) {
        return y.minY - M.minY;
      }
      function h(y) {
        return (y.maxX - y.minX) * (y.maxY - y.minY);
      }
      function d(y) {
        return y.maxX - y.minX + (y.maxY - y.minY);
      }
      function g(y, M) {
        return y.minX <= M.minX && y.minY <= M.minY && M.maxX <= y.maxX && M.maxY <= y.maxY;
      }
      function m(y, M) {
        return M.minX <= y.maxX && M.minY <= y.maxY && M.maxX >= y.minX && M.maxY >= y.minY;
      }
      function x(y) {
        return { children: y, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function k(y, M, p, w, b) {
        for (var S = [M, p]; S.length; ) if (!((p = S.pop()) - (M = S.pop()) <= w)) {
          var _ = M + Math.ceil((p - M) / w / 2) * w;
          e(y, _, M, p, b), S.push(M, _, _, p);
        }
      }
      return o.prototype.all = function() {
        return this._all(this.data, []);
      }, o.prototype.search = function(y) {
        var M = this.data, p = [];
        if (!m(y, M)) return p;
        for (var w = this.toBBox, b = []; M; ) {
          for (var S = 0; S < M.children.length; S++) {
            var _ = M.children[S], v = M.leaf ? w(_) : _;
            m(y, v) && (M.leaf ? p.push(_) : g(y, v) ? this._all(_, p) : b.push(_));
          }
          M = b.pop();
        }
        return p;
      }, o.prototype.collides = function(y) {
        var M = this.data;
        if (!m(y, M)) return !1;
        for (var p = []; M; ) {
          for (var w = 0; w < M.children.length; w++) {
            var b = M.children[w], S = M.leaf ? this.toBBox(b) : b;
            if (m(y, S)) {
              if (M.leaf || g(y, S)) return !0;
              p.push(b);
            }
          }
          M = p.pop();
        }
        return !1;
      }, o.prototype.load = function(y) {
        if (!y || !y.length) return this;
        if (y.length < this._minEntries) {
          for (var M = 0; M < y.length; M++) this.insert(y[M]);
          return this;
        }
        var p = this._build(y.slice(), 0, y.length - 1, 0);
        if (this.data.children.length) if (this.data.height === p.height) this._splitRoot(this.data, p);
        else {
          if (this.data.height < p.height) {
            var w = this.data;
            this.data = p, p = w;
          }
          this._insert(p, this.data.height - p.height - 1, !0);
        }
        else this.data = p;
        return this;
      }, o.prototype.insert = function(y) {
        return y && this._insert(y, this.data.height - 1), this;
      }, o.prototype.clear = function() {
        return this.data = x([]), this;
      }, o.prototype.remove = function(y, M) {
        if (!y) return this;
        for (var p, w, b, S = this.data, _ = this.toBBox(y), v = [], A = []; S || v.length; ) {
          if (S || (S = v.pop(), w = v[v.length - 1], p = A.pop(), b = !0), S.leaf) {
            var N = i(y, S.children, M);
            if (N !== -1) return S.children.splice(N, 1), v.push(S), this._condense(v), this;
          }
          b || S.leaf || !g(S, _) ? w ? (p++, S = w.children[p], b = !1) : S = null : (v.push(S), A.push(p), p = 0, w = S, S = S.children[0]);
        }
        return this;
      }, o.prototype.toBBox = function(y) {
        return y;
      }, o.prototype.compareMinX = function(y, M) {
        return y.minX - M.minX;
      }, o.prototype.compareMinY = function(y, M) {
        return y.minY - M.minY;
      }, o.prototype.toJSON = function() {
        return this.data;
      }, o.prototype.fromJSON = function(y) {
        return this.data = y, this;
      }, o.prototype._all = function(y, M) {
        for (var p = []; y; ) y.leaf ? M.push.apply(M, y.children) : p.push.apply(p, y.children), y = p.pop();
        return M;
      }, o.prototype._build = function(y, M, p, w) {
        var b, S = p - M + 1, _ = this._maxEntries;
        if (S <= _) return a(b = x(y.slice(M, p + 1)), this.toBBox), b;
        w || (w = Math.ceil(Math.log(S) / Math.log(_)), _ = Math.ceil(S / Math.pow(_, w - 1))), (b = x([])).leaf = !1, b.height = w;
        var v = Math.ceil(S / _), A = v * Math.ceil(Math.sqrt(_));
        k(y, M, p, A, this.compareMinX);
        for (var N = M; N <= p; N += A) {
          var O = Math.min(N + A - 1, p);
          k(y, N, O, v, this.compareMinY);
          for (var B = N; B <= O; B += v) {
            var T = Math.min(B + v - 1, O);
            b.children.push(this._build(y, B, T, w - 1));
          }
        }
        return a(b, this.toBBox), b;
      }, o.prototype._chooseSubtree = function(y, M, p, w) {
        for (; w.push(M), !M.leaf && w.length - 1 !== p; ) {
          for (var b = 1 / 0, S = 1 / 0, _ = void 0, v = 0; v < M.children.length; v++) {
            var A = M.children[v], N = h(A), O = (B = y, T = A, (Math.max(T.maxX, B.maxX) - Math.min(T.minX, B.minX)) * (Math.max(T.maxY, B.maxY) - Math.min(T.minY, B.minY)) - N);
            O < S ? (S = O, b = N < b ? N : b, _ = A) : O === S && N < b && (b = N, _ = A);
          }
          M = _ || M.children[0];
        }
        var B, T;
        return M;
      }, o.prototype._insert = function(y, M, p) {
        var w = p ? y : this.toBBox(y), b = [], S = this._chooseSubtree(w, this.data, M, b);
        for (S.children.push(y), c(S, w); M >= 0 && b[M].children.length > this._maxEntries; ) this._split(b, M), M--;
        this._adjustParentBBoxes(w, b, M);
      }, o.prototype._split = function(y, M) {
        var p = y[M], w = p.children.length, b = this._minEntries;
        this._chooseSplitAxis(p, b, w);
        var S = this._chooseSplitIndex(p, b, w), _ = x(p.children.splice(S, p.children.length - S));
        _.height = p.height, _.leaf = p.leaf, a(p, this.toBBox), a(_, this.toBBox), M ? y[M - 1].children.push(_) : this._splitRoot(p, _);
      }, o.prototype._splitRoot = function(y, M) {
        this.data = x([y, M]), this.data.height = y.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, o.prototype._chooseSplitIndex = function(y, M, p) {
        for (var w, b, S, _, v, A, N, O = 1 / 0, B = 1 / 0, T = M; T <= p - M; T++) {
          var E = f(y, 0, T, this.toBBox), I = f(y, T, p, this.toBBox), R = (b = E, S = I, _ = void 0, v = void 0, A = void 0, N = void 0, _ = Math.max(b.minX, S.minX), v = Math.max(b.minY, S.minY), A = Math.min(b.maxX, S.maxX), N = Math.min(b.maxY, S.maxY), Math.max(0, A - _) * Math.max(0, N - v)), C = h(E) + h(I);
          R < O ? (O = R, w = T, B = C < B ? C : B) : R === O && C < B && (B = C, w = T);
        }
        return w || p - M;
      }, o.prototype._chooseSplitAxis = function(y, M, p) {
        var w = y.leaf ? this.compareMinX : l, b = y.leaf ? this.compareMinY : u;
        this._allDistMargin(y, M, p, w) < this._allDistMargin(y, M, p, b) && y.children.sort(w);
      }, o.prototype._allDistMargin = function(y, M, p, w) {
        y.children.sort(w);
        for (var b = this.toBBox, S = f(y, 0, M, b), _ = f(y, p - M, p, b), v = d(S) + d(_), A = M; A < p - M; A++) {
          var N = y.children[A];
          c(S, y.leaf ? b(N) : N), v += d(S);
        }
        for (var O = p - M - 1; O >= M; O--) {
          var B = y.children[O];
          c(_, y.leaf ? b(B) : B), v += d(_);
        }
        return v;
      }, o.prototype._adjustParentBBoxes = function(y, M, p) {
        for (var w = p; w >= 0; w--) c(M[w], y);
      }, o.prototype._condense = function(y) {
        for (var M = y.length - 1, p = void 0; M >= 0; M--) y[M].children.length === 0 ? M > 0 ? (p = y[M - 1].children).splice(p.indexOf(y[M]), 1) : this.clear() : a(y[M], this.toBBox);
      }, o;
    });
  })(tn)), tn.exports;
}
const Vo = /* @__PURE__ */ Po(xo);
var Me = { exports: {} }, In, vs;
function zo() {
  return vs || (vs = 1, In = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = (r - s) / 2, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[s + c * 2 + 0], h = e[s + c * 2 + 1], d = e[s + l * 2 + 0], g = e[s + l * 2 + 1], m = h > i != g > i && o < (d - u) * (i - h) / (g - h) + u;
      m && (a = !a);
    }
    return a;
  }), In;
}
var Tn, ys;
function Uo() {
  return ys || (ys = 1, Tn = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = r - s, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[c + s][0], h = e[c + s][1], d = e[l + s][0], g = e[l + s][1], m = h > i != g > i && o < (d - u) * (i - h) / (g - h) + u;
      m && (a = !a);
    }
    return a;
  }), Tn;
}
var xs;
function Xo() {
  if (xs) return Me.exports;
  xs = 1;
  var n = zo(), t = Uo();
  return Me.exports = function(s, r, o, i) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, o, i) : n(s, r, o, i);
  }, Me.exports.nested = t, Me.exports.flat = n, Me.exports;
}
var Ee = { exports: {} }, qo = Ee.exports, ks;
function Yo() {
  return ks || (ks = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(qo, function(e) {
      const r = 33306690738754706e-32;
      function o(m, x, k, y, M) {
        let p, w, b, S, _ = x[0], v = y[0], A = 0, N = 0;
        v > _ == v > -_ ? (p = _, _ = x[++A]) : (p = v, v = y[++N]);
        let O = 0;
        if (A < m && N < k) for (v > _ == v > -_ ? (b = p - ((w = _ + p) - _), _ = x[++A]) : (b = p - ((w = v + p) - v), v = y[++N]), p = w, b !== 0 && (M[O++] = b); A < m && N < k; ) v > _ == v > -_ ? (b = p - ((w = p + _) - (S = w - p)) + (_ - S), _ = x[++A]) : (b = p - ((w = p + v) - (S = w - p)) + (v - S), v = y[++N]), p = w, b !== 0 && (M[O++] = b);
        for (; A < m; ) b = p - ((w = p + _) - (S = w - p)) + (_ - S), _ = x[++A], p = w, b !== 0 && (M[O++] = b);
        for (; N < k; ) b = p - ((w = p + v) - (S = w - p)) + (v - S), v = y[++N], p = w, b !== 0 && (M[O++] = b);
        return p === 0 && O !== 0 || (M[O++] = p), O;
      }
      function i(m) {
        return new Float64Array(m);
      }
      const a = 33306690738754716e-32, f = 22204460492503146e-32, c = 11093356479670487e-47, l = i(4), u = i(8), h = i(12), d = i(16), g = i(4);
      e.orient2d = function(m, x, k, y, M, p) {
        const w = (x - p) * (k - M), b = (m - M) * (y - p), S = w - b;
        if (w === 0 || b === 0 || w > 0 != b > 0) return S;
        const _ = Math.abs(w + b);
        return Math.abs(S) >= a * _ ? S : -(function(v, A, N, O, B, T, E) {
          let I, R, C, V, F, D, L, $, q, U, Y, X, G, K, Q, Z, H, J;
          const it = v - B, P = N - B, z = A - T, j = O - T;
          F = (Q = ($ = it - (L = (D = 134217729 * it) - (D - it))) * (U = j - (q = (D = 134217729 * j) - (D - j))) - ((K = it * j) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = z - (L = (D = 134217729 * z) - (D - z))) * (U = P - (q = (D = 134217729 * P) - (D - P))) - ((Z = z * P) - L * q - $ * q - L * U))), l[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), l[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, l[2] = X - (J - F) + (Y - F), l[3] = J;
          let st = (function(zt, Kt) {
            let ss = Kt[0];
            for (let vn = 1; vn < zt; vn++) ss += Kt[vn];
            return ss;
          })(4, l), et = f * E;
          if (st >= et || -st >= et || (I = v - (it + (F = v - it)) + (F - B), C = N - (P + (F = N - P)) + (F - B), R = A - (z + (F = A - z)) + (F - T), V = O - (j + (F = O - j)) + (F - T), I === 0 && R === 0 && C === 0 && V === 0) || (et = c * E + r * Math.abs(st), (st += it * V + j * I - (z * C + P * R)) >= et || -st >= et)) return st;
          F = (Q = ($ = I - (L = (D = 134217729 * I) - (D - I))) * (U = j - (q = (D = 134217729 * j) - (D - j))) - ((K = I * j) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = R - (L = (D = 134217729 * R) - (D - R))) * (U = P - (q = (D = 134217729 * P) - (D - P))) - ((Z = R * P) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const ft = o(4, l, 4, g, u);
          F = (Q = ($ = it - (L = (D = 134217729 * it) - (D - it))) * (U = V - (q = (D = 134217729 * V) - (D - V))) - ((K = it * V) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = z - (L = (D = 134217729 * z) - (D - z))) * (U = C - (q = (D = 134217729 * C) - (D - C))) - ((Z = z * C) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const Mt = o(ft, u, 4, g, h);
          F = (Q = ($ = I - (L = (D = 134217729 * I) - (D - I))) * (U = V - (q = (D = 134217729 * V) - (D - V))) - ((K = I * V) - L * q - $ * q - L * U)) - (Y = Q - (H = ($ = R - (L = (D = 134217729 * R) - (D - R))) * (U = C - (q = (D = 134217729 * C) - (D - C))) - ((Z = R * C) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - H), F = (G = K - ((X = K + Y) - (F = X - K)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const St = o(Mt, h, 4, g, d);
          return d[St - 1];
        })(m, x, k, y, M, p, _);
      }, e.orient2dfast = function(m, x, k, y, M, p) {
        return (x - p) * (k - M) - (m - M) * (y - p);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(Ee, Ee.exports)), Ee.exports;
}
var Ms;
function jo() {
  if (Ms) return qe.exports;
  Ms = 1;
  var n = $o(), t = Vo, e = Xo(), s = Yo().orient2d;
  t.default && (t = t.default), qe.exports = r, qe.exports.default = r;
  function r(p, w, b) {
    w = Math.max(0, w === void 0 ? 2 : w), b = b || 0;
    var S = d(p), _ = new n(16);
    _.toBBox = function(L) {
      return {
        minX: L[0],
        minY: L[1],
        maxX: L[0],
        maxY: L[1]
      };
    }, _.compareMinX = function(L, $) {
      return L[0] - $[0];
    }, _.compareMinY = function(L, $) {
      return L[1] - $[1];
    }, _.load(p);
    for (var v = [], A = 0, N; A < S.length; A++) {
      var O = S[A];
      _.remove(O), N = g(O, N), v.push(N);
    }
    var B = new n(16);
    for (A = 0; A < v.length; A++) B.insert(h(v[A]));
    for (var T = w * w, E = b * b; v.length; ) {
      var I = v.shift(), R = I.p, C = I.next.p, V = m(R, C);
      if (!(V < E)) {
        var F = V / T;
        O = o(_, I.prev.p, R, C, I.next.next.p, F, B), O && Math.min(m(O, R), m(O, C)) <= F && (v.push(I), v.push(g(O, I)), _.remove(O), B.remove(I), B.insert(h(I)), B.insert(h(I.next)));
      }
    }
    I = N;
    var D = [];
    do
      D.push(I.p), I = I.next;
    while (I !== N);
    return D.push(I.p), D;
  }
  function o(p, w, b, S, _, v, A) {
    for (var N = new t([], i), O = p.data; O; ) {
      for (var B = 0; B < O.children.length; B++) {
        var T = O.children[B], E = O.leaf ? x(T, b, S) : a(b, S, T);
        E > v || N.push({
          node: T,
          dist: E
        });
      }
      for (; N.length && !N.peek().node.children; ) {
        var I = N.pop(), R = I.node, C = x(R, w, b), V = x(R, S, _);
        if (I.dist < C && I.dist < V && c(b, R, A) && c(S, R, A)) return R;
      }
      O = N.pop(), O && (O = O.node);
    }
    return null;
  }
  function i(p, w) {
    return p.dist - w.dist;
  }
  function a(p, w, b) {
    if (f(p, b) || f(w, b)) return 0;
    var S = k(p[0], p[1], w[0], w[1], b.minX, b.minY, b.maxX, b.minY);
    if (S === 0) return 0;
    var _ = k(p[0], p[1], w[0], w[1], b.minX, b.minY, b.minX, b.maxY);
    if (_ === 0) return 0;
    var v = k(p[0], p[1], w[0], w[1], b.maxX, b.minY, b.maxX, b.maxY);
    if (v === 0) return 0;
    var A = k(p[0], p[1], w[0], w[1], b.minX, b.maxY, b.maxX, b.maxY);
    return A === 0 ? 0 : Math.min(S, _, v, A);
  }
  function f(p, w) {
    return p[0] >= w.minX && p[0] <= w.maxX && p[1] >= w.minY && p[1] <= w.maxY;
  }
  function c(p, w, b) {
    for (var S = Math.min(p[0], w[0]), _ = Math.min(p[1], w[1]), v = Math.max(p[0], w[0]), A = Math.max(p[1], w[1]), N = b.search({ minX: S, minY: _, maxX: v, maxY: A }), O = 0; O < N.length; O++)
      if (u(N[O].p, N[O].next.p, p, w)) return !1;
    return !0;
  }
  function l(p, w, b) {
    return s(p[0], p[1], w[0], w[1], b[0], b[1]);
  }
  function u(p, w, b, S) {
    return p !== S && w !== b && l(p, w, b) > 0 != l(p, w, S) > 0 && l(b, S, p) > 0 != l(b, S, w) > 0;
  }
  function h(p) {
    var w = p.p, b = p.next.p;
    return p.minX = Math.min(w[0], b[0]), p.minY = Math.min(w[1], b[1]), p.maxX = Math.max(w[0], b[0]), p.maxY = Math.max(w[1], b[1]), p;
  }
  function d(p) {
    for (var w = p[0], b = p[0], S = p[0], _ = p[0], v = 0; v < p.length; v++) {
      var A = p[v];
      A[0] < w[0] && (w = A), A[0] > S[0] && (S = A), A[1] < b[1] && (b = A), A[1] > _[1] && (_ = A);
    }
    var N = [w, b, S, _], O = N.slice();
    for (v = 0; v < p.length; v++)
      e(p[v], N) || O.push(p[v]);
    return M(O);
  }
  function g(p, w) {
    var b = {
      p,
      prev: null,
      next: null,
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0
    };
    return w ? (b.next = w.next, b.prev = w, w.next.prev = b, w.next = b) : (b.prev = b, b.next = b), b;
  }
  function m(p, w) {
    var b = p[0] - w[0], S = p[1] - w[1];
    return b * b + S * S;
  }
  function x(p, w, b) {
    var S = w[0], _ = w[1], v = b[0] - S, A = b[1] - _;
    if (v !== 0 || A !== 0) {
      var N = ((p[0] - S) * v + (p[1] - _) * A) / (v * v + A * A);
      N > 1 ? (S = b[0], _ = b[1]) : N > 0 && (S += v * N, _ += A * N);
    }
    return v = p[0] - S, A = p[1] - _, v * v + A * A;
  }
  function k(p, w, b, S, _, v, A, N) {
    var O = b - p, B = S - w, T = A - _, E = N - v, I = p - _, R = w - v, C = O * O + B * B, V = O * T + B * E, F = T * T + E * E, D = O * I + B * R, L = T * I + E * R, $ = C * F - V * V, q, U, Y, X, G = $, K = $;
    $ === 0 ? (U = 0, G = 1, X = L, K = F) : (U = V * L - F * D, X = C * L - V * D, U < 0 ? (U = 0, X = L, K = F) : U > G && (U = G, X = L + V, K = F)), X < 0 ? (X = 0, -D < 0 ? U = 0 : -D > C ? U = G : (U = -D, G = C)) : X > K && (X = K, -D + V < 0 ? U = 0 : -D + V > C ? U = G : (U = -D + V, G = C)), q = U === 0 ? 0 : U / G, Y = X === 0 ? 0 : X / K;
    var Q = (1 - q) * p + q * b, Z = (1 - q) * w + q * S, H = (1 - Y) * _ + Y * A, J = (1 - Y) * v + Y * N, it = H - Q, P = J - Z;
    return it * it + P * P;
  }
  function y(p, w) {
    return p[0] === w[0] ? p[1] - w[1] : p[0] - w[0];
  }
  function M(p) {
    p.sort(y);
    for (var w = [], b = 0; b < p.length; b++) {
      for (; w.length >= 2 && l(w[w.length - 2], w[w.length - 1], p[b]) <= 0; )
        w.pop();
      w.push(p[b]);
    }
    for (var S = [], _ = p.length - 1; _ >= 0; _--) {
      for (; S.length >= 2 && l(S[S.length - 2], S[S.length - 1], p[_]) <= 0; )
        S.pop();
      S.push(p[_]);
    }
    return S.pop(), w.pop(), w.concat(S);
  }
  return qe.exports;
}
var Wo = jo();
const Go = /* @__PURE__ */ Co(Wo);
function Ss(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (jn(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = Go(e, t.concavity);
  return s.length > 3 ? ve([s], t.properties) : null;
}
const Es = Math.pow(2, -52), Ye = new Uint32Array(512);
class hn {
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
  static from(t, e = Zo, s = ti) {
    const r = t.length, o = new Float64Array(r * 2);
    for (let i = 0; i < r; i++) {
      const a = t[i];
      o[2 * i] = e(a), o[2 * i + 1] = s(a);
    }
    return new hn(o);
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
    for (let v = 0; v < i; v++) {
      const A = t[2 * v], N = t[2 * v + 1];
      A < a && (a = A), N < f && (f = N), A > c && (c = A), N > l && (l = N), this._ids[v] = v;
    }
    const u = (a + c) / 2, h = (f + l) / 2;
    let d = 0, g = 0, m = 0;
    for (let v = 0, A = 1 / 0; v < i; v++) {
      const N = Fn(u, h, t[2 * v], t[2 * v + 1]);
      N < A && (d = v, A = N);
    }
    const x = t[2 * d], k = t[2 * d + 1];
    for (let v = 0, A = 1 / 0; v < i; v++) {
      if (v === d) continue;
      const N = Fn(x, k, t[2 * v], t[2 * v + 1]);
      N < A && N > 0 && (g = v, A = N);
    }
    let y = t[2 * g], M = t[2 * g + 1], p = 1 / 0;
    for (let v = 0; v < i; v++) {
      if (v === d || v === g) continue;
      const A = Qo(x, k, y, M, t[2 * v], t[2 * v + 1]);
      A < p && (m = v, p = A);
    }
    let w = t[2 * m], b = t[2 * m + 1];
    if (p === 1 / 0) {
      for (let N = 0; N < i; N++)
        this._dists[N] = t[2 * N] - t[0] || t[2 * N + 1] - t[1];
      pe(this._ids, this._dists, 0, i - 1);
      const v = new Uint32Array(i);
      let A = 0;
      for (let N = 0, O = -1 / 0; N < i; N++) {
        const B = this._ids[N], T = this._dists[B];
        T > O && (v[A++] = B, O = T);
      }
      this.hull = v.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(x, k, y, M, w, b) < 0) {
      const v = g, A = y, N = M;
      g = m, y = w, M = b, m = v, w = A, b = N;
    }
    const S = Jo(x, k, y, M, w, b);
    this._cx = S.x, this._cy = S.y;
    for (let v = 0; v < i; v++)
      this._dists[v] = Fn(t[2 * v], t[2 * v + 1], S.x, S.y);
    pe(this._ids, this._dists, 0, i - 1), this._hullStart = d;
    let _ = 3;
    s[d] = e[m] = g, s[g] = e[d] = m, s[m] = e[g] = d, r[d] = 0, r[g] = 1, r[m] = 2, o.fill(-1), o[this._hashKey(x, k)] = d, o[this._hashKey(y, M)] = g, o[this._hashKey(w, b)] = m, this.trianglesLen = 0, this._addTriangle(d, g, m, -1, -1, -1);
    for (let v = 0, A = 0, N = 0; v < this._ids.length; v++) {
      const O = this._ids[v], B = t[2 * O], T = t[2 * O + 1];
      if (v > 0 && Math.abs(B - A) <= Es && Math.abs(T - N) <= Es || (A = B, N = T, O === d || O === g || O === m)) continue;
      let E = 0;
      for (let F = 0, D = this._hashKey(B, T); F < this._hashSize && (E = o[(D + F) % this._hashSize], !(E !== -1 && E !== s[E])); F++)
        ;
      E = e[E];
      let I = E, R;
      for (; R = s[I], ct(B, T, t[2 * I], t[2 * I + 1], t[2 * R], t[2 * R + 1]) >= 0; )
        if (I = R, I === E) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let C = this._addTriangle(I, O, s[I], -1, -1, r[I]);
      r[O] = this._legalize(C + 2), r[I] = C, _++;
      let V = s[I];
      for (; R = s[V], ct(B, T, t[2 * V], t[2 * V + 1], t[2 * R], t[2 * R + 1]) < 0; )
        C = this._addTriangle(V, O, R, r[O], -1, r[V]), r[O] = this._legalize(C + 2), s[V] = V, _--, V = R;
      if (I === E)
        for (; R = e[I], ct(B, T, t[2 * R], t[2 * R + 1], t[2 * I], t[2 * I + 1]) < 0; )
          C = this._addTriangle(R, O, I, -1, r[I], r[R]), this._legalize(C + 2), r[R] = C, s[I] = I, _--, I = R;
      this._hullStart = e[O] = I, s[I] = e[V] = O, s[O] = V, o[this._hashKey(B, T)] = O, o[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
    }
    this.hull = new Uint32Array(_);
    for (let v = 0, A = this._hullStart; v < _; v++)
      this.hull[v] = A, A = s[A];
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
    return Math.floor(Ho(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const c = a - a % 3, l = f + (t + 1) % 3, u = c + (a + 2) % 3, h = e[i], d = e[t], g = e[l], m = e[u];
      if (Ko(
        r[2 * h],
        r[2 * h + 1],
        r[2 * d],
        r[2 * d + 1],
        r[2 * g],
        r[2 * g + 1],
        r[2 * m],
        r[2 * m + 1]
      )) {
        e[t] = m, e[a] = h;
        const k = s[u];
        if (k === -1) {
          let M = this._hullStart;
          do {
            if (this._hullTri[M] === u) {
              this._hullTri[M] = t;
              break;
            }
            M = this._hullPrev[M];
          } while (M !== this._hullStart);
        }
        this._link(t, k), this._link(a, s[i]), this._link(i, u);
        const y = c + (a + 1) % 3;
        o < Ye.length && (Ye[o++] = y);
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
function Ho(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function Fn(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function Ko(n, t, e, s, r, o, i, a) {
  const f = n - i, c = t - a, l = e - i, u = s - a, h = r - i, d = o - a, g = f * f + c * c, m = l * l + u * u, x = h * h + d * d;
  return f * (u * x - m * d) - c * (l * x - m * h) + g * (l * d - u * h) < 0;
}
function Qo(n, t, e, s, r, o) {
  const i = e - n, a = s - t, f = r - n, c = o - t, l = i * i + a * a, u = f * f + c * c, h = 0.5 / (i * c - a * f), d = (c * l - a * u) * h, g = (i * u - f * l) * h;
  return d * d + g * g;
}
function Jo(n, t, e, s, r, o) {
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
function Zo(n) {
  return n[0];
}
function ti(n) {
  return n[1];
}
class ei {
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
class _s extends ei {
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
function nn(n, t, e, s, r, o, i, a) {
  const f = ct(n, t, r, o, i, a), c = ct(e, s, r, o, i, a);
  if (f > 0 && c > 0 || f < 0 && c < 0)
    return !1;
  const l = ct(r, o, n, t, e, s), u = ct(i, a, n, t, e, s);
  return l > 0 && u > 0 || l < 0 && u < 0 ? !1 : f === 0 && c === 0 && l === 0 && u === 0 ? !(Math.max(r, i) < Math.min(n, e) || Math.max(n, e) < Math.min(r, i) || Math.max(o, a) < Math.min(t, s) || Math.max(t, s) < Math.min(o, a)) : !0;
}
class ni {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ce extends ni {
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
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new _s(o), this.consd = new _s(o);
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
    const { triangles: s, halfedges: r } = this.del, o = s.length / 3, i = (g, m, x) => {
      const k = t(m), y = t(x);
      return t(g).some((M) => k.includes(M) && y.includes(M));
    }, a = (g) => i(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), f = (g, m, x, k) => Math.sign(ct(g[m * 2], g[m * 2 + 1], g[x * 2], g[x * 2 + 1], g[k * 2], g[k * 2 + 1])), c = e.map((g) => {
      let m = 0;
      for (let x = 0; x < o; x++) m += f(g, s[x * 3], s[x * 3 + 1], s[x * 3 + 2]);
      return m < 0 ? -1 : 1;
    }), l = (g) => {
      if (this.consd.has(g)) return !1;
      const m = r[g];
      if (m === -1) return !1;
      const x = s[g], k = s[Dt(g)], y = s[Ct(g)], M = s[Ct(m)];
      return e.every((p, w) => f(p, y, x, M) === c[w] && f(p, M, k, y) === c[w]);
    };
    let u = 0, h = !0;
    for (; h; ) {
      h = !1;
      for (let g = 0; g < o; g++)
        if (a(g))
          for (let m = 0; m < 3; m++) {
            const x = g * 3 + m;
            if (!l(x)) continue;
            const k = r[x], y = s[x], M = s[Dt(x)], p = s[Ct(x)], w = s[Ct(k)];
            if (!(i(p, y, w) && i(w, M, p))) {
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
    return t === s || t === r || e === s || e === r ? !1 : nn(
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
  static intersectSegments = nn;
}
const As = 1e12, Is = 500;
function Re(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= As && Math.abs(e) <= As;
}
const Gn = "pairs of finite numbers with absolute values at most 1e12";
function Hn(n, t) {
  const e = Math.max(n, t);
  return e > Is ? `too many bends (${e} on one side; at most ${Is})` : void 0;
}
function je(n, t, e) {
  return $n(n, t, e).tin;
}
function $n(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const o = n.features.map(
    (m) => m.geometry.coordinates
  );
  for (let m = 0; m < o.length; m++)
    if (!Re(o[m]))
      throw new Error(
        `Invalid point at points.features[${m}]: coordinates must be ${Gn}`
      );
  let i = r?.snapshot ? ce.restore(r.snapshot) : void 0;
  const a = i ? void 0 : hn.from(o);
  let f = i ? i.del : a, c = 0, l;
  const u = [];
  if (f.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!i) {
      i = new ce(f);
      try {
        i.constrainAll(t);
      } catch (k) {
        if (!s?.allowUnusableBoundary) throw k;
        return { tin: vt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = i.snapshot());
    }
    const m = s ? r?.snapshot ?? i.snapshot() : void 0, x = (k) => {
      const y = ce.restore(m);
      return y.constrainAll(k), y;
    };
    for (const k of s?.hull ?? [])
      try {
        i.constrainOne(k[0], k[1]), u.push(k);
      } catch {
        i = x(u);
      }
    s?.boundary && (l = si(i, s.boundary), l || (i = x(u))), s && ({ remaining: c } = i.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), c -= l?.size ?? 0), f = i.del;
  }
  const h = [];
  for (let m = 0; m < f.triangles.length; m += 3)
    l?.has(m / 3) || h.push([f.triangles[m], f.triangles[m + 1], f.triangles[m + 2]]);
  const d = ["a", "b", "c"];
  return { tin: vt(
    h.map((m) => {
      const x = {}, k = m.map((y, M) => {
        const p = n.features[y], w = p.geometry.coordinates, b = [w[0], w[1]];
        return w.length === 3 ? b[2] = w[2] : x[d[M]] = p.properties[e], b;
      });
      return k[3] = k[0], ve([k], x);
    })
  ), remaining: c, hasBoundary: l !== void 0, hull: u };
}
function si(n, t) {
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
  const t = new Float64Array(n.length * 2);
  n.forEach(([r, o], i) => {
    t[i * 2] = r, t[i * 2 + 1] = o;
  });
  const e = We.find((r) => oi(r.flat, t));
  if (e) return e.edges.map(([r, o]) => [r, o]);
  const s = ii(n);
  return We.unshift({ flat: t, edges: s }), We.length > ri && We.pop(), s.map(([r, o]) => [r, o]);
}
const We = [], ri = 4;
function oi(n, t) {
  if (n.length !== t.length) return !1;
  for (let e = 0; e < n.length; e++) if (!Object.is(n[e], t[e])) return !1;
  return !0;
}
function ii(n) {
  const t = n.map(([l, u], h) => ({ i: h, x: l, y: u })), e = [...t].sort((l, u) => l.x - u.x || l.y - u.y), s = new Uint8Array(t.length), r = [];
  for (const l of e) {
    const u = r[r.length - 1];
    u && u.x === l.x && u.y === l.y ? s[l.i] = 1 : r.push(l);
  }
  const o = t.filter(({ i: l }) => !s[l]);
  if (o.length < 3) return [];
  const i = (l, u, h) => ct(l.x, l.y, u.x, u.y, h.x, h.y), a = (l) => {
    const u = [];
    for (const h of l) {
      for (; u.length >= 2 && i(u[u.length - 2], u[u.length - 1], h) <= 0; ) u.pop();
      u.push(h);
    }
    return u.pop(), u;
  }, f = [...a(r), ...a([...r].reverse())];
  if (f.length < 3) return [];
  const c = [];
  for (let l = 0; l < f.length; l++) {
    const u = f[l], h = f[(l + 1) % f.length], d = h.x - u.x, g = h.y - u.y, m = d * d + g * g, x = Math.min(u.x, h.x), k = Math.max(u.x, h.x), y = Math.min(u.y, h.y), M = Math.max(u.y, h.y), p = o.filter(
      (b) => b.x >= x && b.x <= k && b.y >= y && b.y <= M && b !== u && b !== h && i(u, h, b) === 0
    ).map((b) => ({ r: b, t: ((b.x - u.x) * d + (b.y - u.y) * g) / m })).filter(({ t: b }) => b > 0 && b < 1).sort((b, S) => b.t - S.t).map(({ r: b }) => b), w = [u, ...p, h];
    for (let b = 0; b + 1 < w.length; b++) c.push([w[b].i, w[b + 1].i]);
  }
  return c;
}
function _e([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
const ai = 0.7853981633974483, Ts = -0.16666666666666632, ci = 0.00833333333332249, fi = -1984126982985795e-19, li = 27557313707070068e-22, ui = -25050760253406863e-24, hi = 158969099521155e-24, di = 0.0416666666666666, gi = -0.001388888888887411, pi = 2480158728947673e-20, mi = -27557314351390663e-23, wi = 2087572321298175e-24, bi = -11359647557788195e-27, vi = Math.PI / 2, yi = 0.6366197723675814, Nn = 1.5707963267341256, Fs = 6077100506506192e-26, Ns = 6077100506303966e-26, Os = 20222662487959506e-37, xi = 20222662487111665e-37, ki = 84784276603689e-45, dn = new Float64Array(1), sn = new Uint32Array(dn.buffer);
dn[0] = 1;
const Vn = sn[1] !== 0 ? 1 : 0;
function jt(n) {
  return dn[0] = n, sn[Vn] & 2147483647;
}
function Mi(n) {
  return sn[Vn] = n, sn[1 - Vn] = 0, dn[0];
}
function Fe(n, t, e) {
  if (jt(n) < 1044381696) return n;
  const s = n * n, r = s * n, o = ci + s * (fi + s * (li + s * (ui + s * hi)));
  return e ? n - (s * (0.5 * t - r * o) - t - r * Ts) : n + r * (Ts + s * o);
}
function Ne(n, t) {
  const e = jt(n), s = n * n, r = s * (di + s * (gi + s * (pi + s * (mi + s * (wi + s * bi)))));
  if (e < 1070805811) return 1 - (0.5 * s - (s * r - n * t));
  const o = e > 1072234496 ? 0.28125 : Mi(e - 2097152), i = 0.5 * s - o;
  return 1 - o - (i - (s * r - n * t));
}
let kt = 0, $t = 0;
function Rs(n, t) {
  kt = n - t, $t = n - kt - t;
}
const Bs = (n) => jt(n) >> 20 & 2047;
function Rr(n) {
  const t = jt(n), e = Math.abs(n);
  let s;
  if (t < 1073928572)
    s = 1, t !== 1073291771 ? Rs(e - Nn, Fs) : Rs(e - Nn - Ns, Os);
  else {
    s = Math.floor(e * yi + 0.5);
    let r = e - s * Nn, o = s * Fs;
    kt = r - o;
    const i = t >> 20;
    if (!(s < 32 && t !== jt(s * vi)) && i - Bs(kt) > 16) {
      let f = r;
      o = s * Ns, r = f - o, o = s * Os - (f - r - o), kt = r - o, i - Bs(kt) > 49 && (f = r, o = s * xi, r = f - o, o = s * ki - (f - r - o), kt = r - o);
    }
    $t = r - kt - o;
  }
  return n > 0 ? s : (kt = -kt, $t = -$t, -s);
}
const Br = 823549;
function rn(n) {
  if (!(Math.abs(n) <= Br)) return Math.sin(n);
  if (jt(n) <= 1072243195) return Fe(n, 0, !1);
  switch (Rr(n) & 3) {
    case 0:
      return Fe(kt, $t, !0);
    case 1:
      return Ne(kt, $t);
    case 2:
      return -Fe(kt, $t, !0);
    default:
      return -Ne(kt, $t);
  }
}
function on(n) {
  if (!(Math.abs(n) <= Br)) return Math.cos(n);
  const t = jt(n);
  if (t <= 1072243195) return t < 1044381696 ? 1 : Ne(n, 0);
  switch (Rr(n) & 3) {
    case 0:
      return Ne(kt, $t);
    case 1:
      return -Fe(kt, $t, !0);
    case 2:
      return -Ne(kt, $t);
    default:
      return Fe(kt, $t, !0);
  }
}
const Cs = [0.4636476090008061, ai, 0.982793723247329, 1.5707963267948966], Ps = [
  22698777452961687e-33,
  3061616997868383e-32,
  13903311031230998e-33,
  6123233995736766e-32
], Si = 0.3333333333333293, Ei = -0.19999999999876483, _i = 0.14285714272503466, Ai = -0.11111110405462356, Ii = 0.09090887133436507, Ti = -0.0769187620504483, Fi = 0.06661073137387531, Ni = -0.058335701337905735, Oi = 0.049768779946159324, Ri = -0.036531572744216916, Bi = 0.016285820115365782;
function Ci(n) {
  const t = jt(n);
  if (t >= 1141899264) return Cs[3] + Ps[3];
  let e = -1;
  if (t < 1071382528) {
    if (t < 1044381696) return n;
  } else t < 1072037888 ? (e = 0, n = (2 * n - 1) / (2 + n)) : t < 1072889856 ? (e = 1, n = (n - 1) / (n + 1)) : t < 1073971200 ? (e = 2, n = (n - 1.5) / (1 + 1.5 * n)) : (e = 3, n = -1 / n);
  const s = n * n, r = s * s, o = s * (Si + r * (_i + r * (Ii + r * (Fi + r * (Oi + r * Bi))))), i = r * (Ei + r * (Ai + r * (Ti + r * (Ni + r * Ri))));
  return e < 0 ? n - n * (o + i) : Cs[e] - (n * (o + i) - Ps[e] - n);
}
const Ds = 12246467991473532e-32;
function Et(n, t) {
  if (n === 0 || t === 0 || !Number.isFinite(t) || !Number.isFinite(n)) return Math.atan2(n, t);
  const e = jt(n) - jt(t) >> 20;
  let s;
  return e > 60 ? n > 0 ? Math.PI / 2 : -Math.PI / 2 : (e < -60 && t < 0 ? s = 0 : s = Ci(Math.abs(n / t)), t > 0 ? n > 0 ? s : -s : n > 0 ? Math.PI - (s - Ds) : s - Ds - Math.PI);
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
function Ls(n, t) {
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
    }, h = vt([
      ve([l], u)
    ]);
    return [c, h];
  }).reduce(
    (r, o) => (r[0].push(o[0]), r[1].push(o[1]), r),
    [[], []]
  );
}
const Kn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Pi(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function $s(n, t, e) {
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
    $s(f, c, l) * $s(o.geom, i.geom, a.geom) * t <= 0 && s++;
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
function Di(n, t) {
  const e = (c, l) => {
    const u = /* @__PURE__ */ new Map();
    for (const d of n) {
      const [g, m] = d[l], x = u.get(g);
      x ? x.add(m) : u.set(g, /* @__PURE__ */ new Set([m]));
    }
    const h = /* @__PURE__ */ new Map();
    for (const { geometry: d } of c) {
      const [g, m] = d.coordinates;
      if (!u.get(g)?.has(m)) continue;
      const x = h.get(g);
      x ? x.add(m) : h.set(g, /* @__PURE__ */ new Set([m]));
    }
    return h;
  }, s = e(t.forw, "forw"), r = e(t.bakw, "bakw"), o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (c, [l, u]) => c.get(l)?.has(u) === !0, f = (c, [l, u]) => {
    const h = c.get(l);
    h ? h.add(u) : c.set(l, /* @__PURE__ */ new Set([u]));
  };
  return n.filter(({ forw: c, bakw: l }) => a(s, c) || a(o, c) || a(r, l) || a(i, l) ? !1 : (f(o, c), f(i, l), !0));
}
function Vs(n, t, e, s, r, o = /* @__PURE__ */ new Set(), i, a) {
  const { minx: f, maxx: c, miny: l, maxy: u, centroid: h } = n, d = c - f, g = u - l, m = e.forw.length, x = Array.from({ length: m }, () => []);
  let k = 1;
  for (const [_, v] of e.edges)
    _ < s && x[_].push(k), x[v].push(k), v < s && k++;
  const y = (_) => _.slice(0, m).map(({ geometry: v }) => v.coordinates), M = ue(y(e.forw)), p = {
    forw: M.filter((_) => !o.has(_e(_))),
    bakw: ue(y(e.bakw))
  }, w = [0], b = (_) => _ >= m ? w : x[_];
  let S;
  for (const _ of Kn) {
    const v = i?.get(_) ?? { forwReuse: {} };
    i?.set(_, v);
    const A = v.vertices ?? (v.vertices = Di(
      t(
        {
          ...n,
          minx: f - _ * d,
          maxx: c + _ * d,
          miny: l - _ * g,
          maxy: u + _ * g
        },
        !0
      ),
      e
    ));
    if (r && (A.length < 4 || !A.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const N = A.map(
      ({ forw: X, bakw: G }, K) => Yt(X, G, `b${K}`)
    ), O = vt([...e.forw, ...N]), B = vt([
      ...e.bakw,
      ...N.map(ne)
    ]), T = [O, B].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [G, K]
            }
          }) => [G, K]
        )
      )
    ), I = r !== void 0 || ye(
      A.map((X) => X.forw),
      h.forw,
      -1
    ) && ye(
      A.map((X) => X.bakw),
      h.bakw,
      1
    ) ? A.map((X, G) => [
      m + G,
      m + (G + 1) % A.length
    ]) : void 0, R = { groupsOf: b, planes: T, boundary: I, allowUnusableBoundary: r !== void 0 }, C = r?.orientation ?? -1, V = $n(
      O,
      e.edges,
      "target",
      { ...R, hull: p.forw },
      v.forwReuse
    ), F = v.geographic ?? (v.geographic = (() => {
      const X = $n(B, e.edges, "target", {
        ...R,
        hull: p.bakw
      });
      return { built: X, flips: me(X.tin, C) };
    })()), D = F.built, L = V.tin, $ = {
      ...D.tin,
      features: [...D.tin.features]
    }, q = me(L, C) + F.flips, U = {
      vertices: A,
      forw: L,
      bakw: $,
      diagnostics: {
        margin: _,
        boundaryTriangleFlips: q,
        remainingForbiddenTriangles: V.remaining + D.remaining
      },
      hasMapBoundary: V.hasBoundary,
      hasBoundary: V.hasBoundary && D.hasBoundary,
      forwHull: { all: M, applied: V.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if ((a ? me(L, C, a) + me(D.tin, C, a) : q) === 0 && U.hasBoundary)
      return U;
    Pi(U, S) && (S = U);
  }
  return S;
}
const Li = 1 / 256, zs = 1e-9;
function $i(n, t) {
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
function Cr(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: o, bakw: i } = r, a = Math.hypot(o[0], o[1]), f = Math.hypot(i[0], i[1]);
    if (f === 0) return;
    const c = a / f, l = Et(o[0], o[1]) - Et(i[0], i[1]);
    t = Math.min(t, c), e += on(l), s += rn(l);
  }), isFinite(t) ? [t, Et(s, e)] : [1, 0];
}
const Vi = 0.6, zi = 3, Ui = 0.5;
function Xi(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += i[0] * i[0] + i[1] * i[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Ui)))
    return [Math.hypot(t, e) / s, Et(e, t)];
}
function qi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Vi * e);
  return Xi(s.length >= zi ? s : n) ?? Cr(n);
}
function Yi(n, t, e, s) {
  const { perQuad: r, aggregate: o } = $i(n, t), i = r.every((l) => l.length > 0), a = e === "birdeye" ? i ? r : [o] : [o], f = s === "farLsq" ? qi : Cr, c = a.map((l) => f(l));
  return c.length === 1 ? [c[0], c[0], c[0], c[0]] : c;
}
function ji(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function Wi(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], o = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], i = Et(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + o * rn(i),
    t.bakw[1] - o * on(i)
  ];
}
function Gi(n, t, e, s) {
  const r = t[0] - n[0], o = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = s[0] - e[0], a = s[1] - e[1], f = e[0] - n[0], c = e[1] - n[1], l = r * a - o * i;
  if (Math.abs(l) < 1e-12) return null;
  const u = (f * a - c * i) / l, h = (f * o - c * r) / l;
  return u <= 1e-10 || h < -1e-10 || h > 1 + 1e-10 ? null : { t: u, point: [n[0] + u * r, n[1] + u * o] };
}
function Hi(n, t, e) {
  const s = e.length;
  let r = -1 / 0, o = null;
  for (let i = 0; i < s; i++) {
    const a = (i + 1) % s, f = Gi(
      n,
      t,
      e[i].bakw,
      e[a].bakw
    );
    f && f.t > r && (r = f.t, o = f.point);
  }
  return o;
}
function an(n, t) {
  return Math.floor(zn(n, t) / 10) % 36;
}
function zn(n, t) {
  const s = Et(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function Us(n, t, e, s, r, o) {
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
function Ki(n, t, e, s) {
  const r = n[0], o = n[1], i = t[0], a = t[1], f = e[0], c = e[1], l = s[0], u = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(f) && Number.isFinite(c) && Number.isFinite(l) && Number.isFinite(u)) || r === f || r === l || i === f || i === l || r === i && o === a || f === l && c === u) {
    const D = Bo(as([n, t]), as([e, s]));
    return D.features.length > 0 && D.features[0].geometry ? D.features[0].geometry.coordinates : null;
  }
  const h = r > i || r === i && o > a, d = h ? i : r, g = h ? a : o, m = h ? r : i, x = h ? o : a, k = f > l || f === l && c > u, y = k ? l : f, M = k ? u : c, p = k ? f : l, w = k ? c : u;
  let b, S, _, v, A, N, O, B;
  if (d < y) {
    if (m < y) return null;
    b = y, S = M, _ = p, v = w, A = d, N = g, O = m, B = x;
  } else {
    if (p < d) return null;
    b = d, S = g, _ = m, v = x, A = y, N = M, O = p, B = w;
  }
  const T = ct(b, S, _, v, A, N), E = ct(b, S, _, v, O, B);
  if (T > 0 && E > 0 || T < 0 && E < 0) return null;
  const I = (B - N) * (_ - b) - (O - A) * (v - S), R = (O - A) * (S - N) - (B - N) * (b - A), C = (_ - b) * (S - N) - (v - S) * (b - A);
  if (I === 0) return null;
  const V = R / I, F = C / I;
  return V >= 0 && V <= 1 && F >= 0 && F <= 1 ? [b + V * (_ - b), S + V * (v - S)] : null;
}
function Xs(n, t, e, s = 0) {
  const r = n.length, o = new Array(r).fill(1), i = new Array(r).fill(!1), [a, f] = e.bakw, c = n.map((d, g) => {
    const [m, x] = d.bakw, [k, y] = n[(g + 1) % r].bakw;
    return Number.isFinite(m) && Number.isFinite(x) && Number.isFinite(k) && Number.isFinite(y);
  }), l = n.map((d, g) => Math.min(d.bakw[0], n[(g + 1) % r].bakw[0])), u = n.map((d, g) => Math.max(d.bakw[0], n[(g + 1) % r].bakw[0])), h = Number.isFinite(a) && Number.isFinite(f);
  for (const d of t) {
    const [g, m] = d.bakw, x = h && Number.isFinite(g) && Number.isFinite(m), k = Math.min(a, g), y = Math.max(a, g);
    for (let M = 0; M < r; M++) {
      if (x && c[M] && (u[M] < k || y < l[M])) continue;
      const p = (M + 1) % r, w = Ki(
        n[M].bakw,
        n[p].bakw,
        e.bakw,
        d.bakw
      );
      if (w) {
        const b = Math.sqrt(
          Math.pow(d.bakw[0] - e.bakw[0], 2) + Math.pow(d.bakw[1] - e.bakw[1], 2)
        ), S = Math.sqrt(
          Math.pow(w[0] - e.bakw[0], 2) + Math.pow(w[1] - e.bakw[1], 2)
        ), _ = b / S;
        _ > o[M] && (o[M] = _), _ > o[p] && (o[p] = _), i[M] = !0, i[p] = !0;
      }
    }
  }
  n.forEach((d, g) => {
    const m = s > 0 && i[g] ? o[g] * (1 + s) : o[g];
    d.bakw = [
      (d.bakw[0] - e.bakw[0]) * m + e.bakw[0],
      (d.bakw[1] - e.bakw[1]) * m + e.bakw[1]
    ];
  });
}
function Qn(n, t, e, s, r) {
  const { convexBuf: o, centroid: i, allGcps: a, minx: f, maxx: c, miny: l, maxy: u } = n, h = r ? void 0 : Yi(o, i, t, s), g = [
    [f, l],
    [c, l],
    [c, u],
    [f, u]
  ].map((v) => ({
    forw: v,
    bakw: r ? r(v) : Wi(
      v,
      i,
      h[ji(v, i.forw)]
    )
  }));
  if (g.sort(
    (v, A) => Et(v.forw[0] - i.forw[0], v.forw[1] - i.forw[1]) - Et(A.forw[0] - i.forw[0], A.forw[1] - i.forw[1])
  ), r || Xs(g, a, i, n.clearance ? Li : 0), !e || n.ring?.cornersOnly) return g;
  const m = 4, x = g.map(
    (v) => Et(v.forw[0] - i.forw[0], v.forw[1] - i.forw[1])
  ), k = g.map(
    (v) => Et(
      v.bakw[0] - i.bakw[0],
      -(v.bakw[1] - i.bakw[1])
    )
  );
  function y(v) {
    for (let A = 0; A < m; A++) {
      const N = (A + 1) % m, O = x[A], B = A < m - 1 ? x[N] : x[N] + 2 * Math.PI;
      let T = v;
      for (; T < O; ) T += 2 * Math.PI;
      for (; T >= O + 2 * Math.PI; ) T -= 2 * Math.PI;
      if (T >= O && T < B)
        return { i: A, j: N, frac: (T - O) / (B - O) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function M(v) {
    const { i: A, j: N, frac: O } = y(v), B = k[A];
    let E = k[N] - B;
    for (; E > Math.PI; ) E -= 2 * Math.PI;
    for (; E < -Math.PI; ) E += 2 * Math.PI;
    return B + O * E;
  }
  const p = new Set(
    g.map(
      (v) => Math.floor(zn(v.forw, i.forw) / 10) % 36
    )
  ), w = a.map((v) => ({
    forw: v.forw,
    bakw: v.bakw,
    angleDeg: zn(v.forw, i.forw),
    forwDist: Math.hypot(v.forw[0] - i.forw[0], v.forw[1] - i.forw[1])
  })), b = [], S = Array.from({ length: 36 }, () => []);
  for (const v of w) {
    if (v.forwDist === 0) continue;
    const A = Math.floor(v.angleDeg / 10);
    for (const N of [-1, 0, 1]) {
      const O = ((A + N) % 36 + 36) % 36, B = ((v.angleDeg - O * 10) % 360 + 360) % 360;
      (B < 10 + zs || B > 360 - zs) && S[O].push(v);
    }
  }
  for (let v = 0; v < 36; v++) {
    if (p.has(v) || n.ring?.skipBins?.has(v)) continue;
    const A = v * 10, N = S[v];
    let O = null;
    if (N.length > 0) {
      const D = N.reduce((L, $) => $.forwDist > L.forwDist ? $ : L);
      O = Us(i.forw, D.forw, f, c, l, u);
    }
    if (!O) {
      const D = (A + 5) % 360 * (Math.PI / 180), L = [
        i.forw[0] + rn(D),
        i.forw[1] + on(D)
      ];
      O = Us(i.forw, L, f, c, l, u);
    }
    if (!O) continue;
    const [B, T] = O, E = 1e-9 * Math.max(c - f, u - l);
    if ([...g, ...b].some(
      (D) => Math.abs(D.forw[0] - B) <= E && Math.abs(D.forw[1] - T) <= E
    )) continue;
    if (r) {
      b.push({ forw: O, bakw: r(O) });
      continue;
    }
    const I = [O[0] - i.forw[0], O[1] - i.forw[1]], R = Et(I[0], I[1]), C = M(R), V = [
      i.bakw[0] + rn(C),
      i.bakw[1] - on(C)
    ], F = Hi(i.bakw, V, g);
    F && b.push({ forw: O, bakw: F });
  }
  const _ = [...g, ...b];
  return _.sort(
    (v, A) => Et(v.forw[0] - i.forw[0], v.forw[1] - i.forw[1]) - Et(A.forw[0] - i.forw[0], A.forw[1] - i.forw[1])
  ), r || Xs(_, a, i), _;
}
function Pr(n, t = !1) {
  return Qn(n, "plain", t, t ? "farLsq" : "min");
}
function Dr(n, t = !1) {
  return Qn(n, "birdeye", t, "min");
}
function Lr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Qn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const o = `${s}:${r}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
function $r(n, t, e) {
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
const qs = (n) => typeof n == "string" && n.startsWith("b");
function Qi(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((f) => s.sign * ct(i[0], i[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Ji(n) {
  const t = n.features.map((i) => {
    const { a, b: f, c } = i.properties, l = [a.geom, f.geom, c.geom], u = i.geometry.coordinates[0].slice(0, 3), h = l.map(([x]) => x), d = l.map(([, x]) => x), g = Math.sign(ct(u[0][0], u[0][1], u[1][0], u[1][1], u[2][0], u[2][1])), m = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [a.index, f.index, c.index],
      f: u,
      g: l,
      sign: m,
      ratio: g * m,
      aux: [a.index, f.index, c.index].some(qs),
      minx: Math.min(...h),
      maxx: Math.max(...h),
      miny: Math.min(...d),
      maxy: Math.max(...d)
    };
  }), e = t.map((i) => i.ratio), s = e.reduce((i, a) => i + a, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((i, a) => {
    i.aux && (e[a] === 0 || e[a] !== s) && r.add(a);
  }), $r(t, (i) => t[i].aux, (i, a) => {
    Qi(t[i], t[a]) && (r.add(i), r.add(a));
  });
  const o = /* @__PURE__ */ new Map();
  for (const i of r)
    t[i].ids.forEach((a, f) => {
      qs(a) && o.set(String(a), t[i].f[f]);
    });
  return [...o.values()];
}
function lf(n) {
  return en(n, 1 / 0);
}
const Ys = 1e5, Zi = 16;
function en(n, t) {
  return sa(n), na(n) ? [] : ta(n, t);
}
function ta(n, t) {
  return new ra(n).findSegmentIntersections(t).map(
    (r) => le([r.x, r.y])
  );
}
const ea = 1 << 24;
function na(n) {
  const t = /* @__PURE__ */ new Map(), e = [], s = [], r = (E, I) => {
    let R = t.get(E);
    R || t.set(E, R = /* @__PURE__ */ new Map());
    let C = R.get(I);
    return C === void 0 && (C = e.length, R.set(I, C), e.push(E), s.push(I)), C;
  };
  let o = 0;
  for (const E of n) o += E ? E.length : 0;
  const i = o + 1, a = /* @__PURE__ */ new Set(), f = [], c = [];
  for (const E of n) {
    const I = E ? E.length : 0;
    if (I < 2) continue;
    let R = r(E[0][0], E[0][1]);
    for (let C = 1; C < I; C++) {
      const V = r(E[C][0], E[C][1]), F = R < V ? R * i + V : V * i + R;
      a.has(F) || (a.add(F), e[R] > e[V] ? (f.push(V), c.push(R)) : (f.push(R), c.push(V))), R = V;
    }
  }
  const l = f.length;
  if (l < 2) return !0;
  const u = new Float64Array(l), h = new Float64Array(l), d = new Float64Array(l), g = new Float64Array(l), m = new Float64Array(l), x = new Float64Array(l);
  let k = 1 / 0, y = -1 / 0, M = 0;
  for (let E = 0; E < l; E++)
    u[E] = e[f[E]], h[E] = s[f[E]], d[E] = e[c[E]], g[E] = s[c[E]], m[E] = Math.min(h[E], g[E]), x[E] = Math.max(h[E], g[E]), m[E] < k && (k = m[E]), x[E] > y && (y = x[E]), M += x[E] - m[E];
  const p = y - k, w = Vr(p, M / l);
  if (!(w <= ea)) return !1;
  const b = Math.min(w, l), S = zr(b, k, p), _ = new Int32Array(l), v = new Int32Array(l), A = new Uint32Array(b);
  for (let E = 0; E < l; E++) {
    _[E] = S(m[E]), v[E] = S(x[E]);
    for (let I = _[E]; I <= v[E]; I++) A[I]++;
  }
  const N = new Uint32Array(b + 1);
  for (let E = 0; E < b; E++) N[E + 1] = N[E] + A[E];
  const O = new Uint32Array(l);
  for (let E = 0; E < l; E++) O[E] = E;
  O.sort((E, I) => u[E] - u[I]);
  const B = new Uint32Array(N[b]), T = N.slice(0, b);
  for (let E = 0; E < l; E++) {
    const I = O[E];
    for (let R = _[I]; R <= v[I]; R++) B[T[R]++] = I;
  }
  for (let E = 0; E < b; E++) {
    const I = N[E + 1];
    for (let R = N[E]; R < I; R++) {
      const C = B[R], V = d[C], F = m[C], D = x[C];
      for (let L = R + 1; L < I; L++) {
        const $ = B[L];
        if (V < u[$]) break;
        if (!(D < m[$] || x[$] < F) && Ur(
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
function sa(n) {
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
class ra {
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
    (o != this._xx.length || this._xx.length != this._yy.length) && fe("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new ka(this._xx, this._yy);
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
      f = s[u], f > 0 && (c = u * 4, l = Ma(t, e, a, f), o[c++] = l[0], o[c++] = l[1], o[c++] = l[2], o[c] = l[3], a += f, i.mergeBounds(l));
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
    return Vr(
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
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, o = this.calcSegmentIntersectionStripeCount(), i = new Uint32Array(o), a = zr(o, s, r), f = o + 1;
    let c;
    this.forEachSegment(
      (M, p, w, b) => {
        let S = a(b[M]);
        const _ = a(b[p]);
        let v = 0;
        for (; i[S] = i[S] + 2, S != _; )
          v++, v > f && fe(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${_}`
          ), S += _ > S ? 1 : -1;
      }
    );
    const l = this.getUint32Array(aa(i));
    let u = 0;
    const h = [];
    ca(i, (M) => {
      const p = u;
      u += M, h.push(l.subarray(p, u));
    }), fa(i, 0), this.forEachSegment(
      (M, p, w, b) => {
        let S = a(b[M]);
        const _ = a(b[p]);
        let v, A, N = 0;
        for (; v = i[S], i[S] = v + 2, A = h[S], A[v] = M, A[v + 1] = p, S != _; )
          N++, N > f && fe(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${_}`
          ), S += _ > S ? 1 : -1;
      }
    );
    const d = this.getVertexData(), g = t * Zi;
    let m = 0;
    const x = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Map(), y = (M) => {
      m++;
      const p = xa(M);
      return x.has(p) || (x.add(p), k.set(`${M.x}:${M.y}`, M)), k.size >= t || m >= g;
    };
    if (d.xx && d.yy)
      for (c = 0; c < o && !la(h[c], d.xx, d.yy, y); c++)
        ;
    return Array.from(k.values());
  }
}
function Vr(n, t) {
  let e = 1;
  return t > 0 && n > 0 && (e = Math.ceil(n / t / 20)), e || 1;
}
function zr(n, t, e) {
  return n > 1 ? (s) => Math.floor((n - 1) * (s - t) / e) : () => 0;
}
function fe(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Be(n) {
  return n ? ia(n) ? !0 : oa(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function oa(n) {
  return n != null && n.toString === String.prototype.toString;
}
function ia(n) {
  return Array.isArray(n);
}
function aa(n, t) {
  Be(n) || fe("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, o = n.length; r < o; r++)
    s = n[r], s && (e += s);
  return e;
}
function ca(n, t, e) {
  if (!Be(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function fa(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function la(n, t, e, s) {
  const r = n.length - 2;
  let o, i, a, f, c, l, u, h, d, g, m, x, k, y, M, p, w;
  for (ba(t, n), p = 0; p < r; ) {
    for (o = n[p], i = n[p + 1], c = t[o], l = t[i], d = e[o], g = e[i], w = p; w < r && (w += 2, a = n[w], u = t[a], !(l < u)); ) {
      if (m = e[a], f = n[w + 1], h = t[f], x = e[f], d >= m) {
        if (d > x && g > m && g > x) continue;
      } else if (d < x && g < m && g < x) continue;
      if (!(o == a || o == f || i == a || i == f) && (k = Ur(
        c,
        d,
        l,
        g,
        u,
        m,
        h,
        x
      ), k && (y = [o, i], M = [a, f], s(Gs(k, y, M, t, e)) || k.length == 4 && s(Gs(k.slice(2), y, M, t, e)))))
        return !0;
    }
    p += 2;
  }
  return !1;
}
function Ur(n, t, e, s, r, o, i, a) {
  if (js(n, t, e, s, r, o, i, a) && Jn(e - n, s - t, i - r, a - o) !== 0)
    return null;
  const f = ua(n, t, e, s, r, o, i, a);
  let c = null;
  return f && (c = ha(n, t, e, s, r, o, i, a), c ? js(n, t, e, s, r, o, i, a) && (c = null) : c = wa(n, t, e, s, r, o, i, a)), c;
}
function ua(n, t, e, s, r, o, i, a) {
  return Ae(n, t, e, s, r, o) * Ae(n, t, e, s, i, a) <= 0 && Ae(r, o, i, a, n, t) * Ae(r, o, i, a, e, s) <= 0;
}
function Ae(n, t, e, s, r, o) {
  return Jn(n - r, t - o, e - r, s - o);
}
function Jn(n, t, e, s) {
  return n * s - t * e;
}
function ha(n, t, e, s, r, o, i, a) {
  let f = Ge(n, t, e, s, r, o, i, a), c;
  return f && (c = ga(f[0], f[1], n, t, e, s, r, o, i, a), c == 1 ? f = Ge(e, s, n, t, r, o, i, a) : c == 2 ? f = Ge(r, o, i, a, n, t, e, s) : c == 3 && (f = Ge(i, a, r, o, n, t, e, s))), f && ma(f, n, t, e, s, r, o, i, a), f;
}
function Ge(n, t, e, s, r, o, i, a) {
  const f = Jn(e - n, s - t, i - r, a - o), c = 1e-18;
  let l;
  if (f === 0) return null;
  const u = Ae(r, o, i, a, n, t) / f;
  return f <= c && f >= -c ? l = da(n, t, e, s, r, o, i, a) : l = [n + u * (e - n), t + u * (s - t)], l;
}
function da(n, t, e, s, r, o, i, a) {
  let f = null;
  return !Wt(n, r, i) && !Wt(t, o, a) ? f = [n, t] : !Wt(e, r, i) && !Wt(s, o, a) ? f = [e, s] : !Wt(r, n, e) && !Wt(o, t, s) ? f = [r, o] : !Wt(i, n, e) && !Wt(a, t, s) && (f = [i, a]), f;
}
function Wt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function ga(n, t, ...e) {
  let s = -1, r = 1 / 0, o;
  for (let i = 0, a = 0, f = e.length; a < f; i++, a += 2)
    o = pa(n, t, e[a], e[a + 1]), o < r && (r = o, s = i);
  return s;
}
function pa(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function ma(n, t, e, s, r, o, i, a, f) {
  let c = n[0], l = n[1];
  c = He(c, t, s), c = He(c, o, a), l = He(l, e, r), l = He(l, i, f), n[0] = c, n[1] = l;
}
function He(n, t, e) {
  let s;
  return Wt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function wa(n, t, e, s, r, o, i, a) {
  const f = Math.min(n, e, r, i), c = Math.max(n, e, r, i), l = Math.min(t, s, o, a), u = Math.max(t, s, o, a), h = u - l > c - f;
  let d = [];
  return (h ? ee(t, l, u) : ee(n, f, c)) && d.push(n, t), (h ? ee(s, l, u) : ee(e, f, c)) && d.push(e, s), (h ? ee(o, l, u) : ee(r, f, c)) && d.push(r, o), (h ? ee(a, l, u) : ee(i, f, c)) && d.push(i, a), (d.length != 2 && d.length != 4 || d.length == 4 && d[0] == d[2] && d[1] == d[3]) && (d = null), d;
}
function js(n, t, e, s, r, o, i, a) {
  return n == r && t == o || n == i && t == a || e == r && s == o || e == i && s == a;
}
function ee(n, t, e) {
  return n > t && n < e;
}
function ba(n, t) {
  va(n, t), Xr(n, t, 0, t.length - 2);
}
function va(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && ya(t, e, e + 1);
}
function ya(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function Xr(n, t, e, s) {
  let r = e, o = s, i, a;
  for (; r < s; ) {
    for (i = n[t[e + s >> 2 << 1]]; r <= o; ) {
      for (; n[t[r]] < i; ) r += 2;
      for (; n[t[o]] > i; ) o -= 2;
      r <= o && (a = t[r], t[r] = t[o], t[o] = a, a = t[r + 1], t[r + 1] = t[o + 1], t[o + 1] = a, r += 2, o -= 2);
    }
    if (o - e < 40 ? Ws(n, t, e, o) : Xr(n, t, e, o), s - r < 40) {
      Ws(n, t, r, s);
      return;
    }
    e = r, o = s;
  }
}
function Ws(n, t, e, s) {
  let r, o;
  for (let i = e + 2; i <= s; i += 2) {
    r = t[i], o = t[i + 1];
    let a;
    for (a = i - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = o;
  }
}
function Gs(n, t, e, s, r) {
  const o = n[0], i = n[1];
  t = Hs(o, i, t[0], t[1], s, r), e = Hs(o, i, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, f = a == t ? e : t;
  return { x: o, y: i, a, b: f };
}
function Hs(n, t, e, s, r, o) {
  let i = e < s ? e : s, a = i === e ? s : e;
  return r[i] == n && o[i] == t ? a = i : r[a] == n && o[a] == t && (i = a), [i, a];
}
function xa(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class ka {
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
function Ma(n, t, e, s) {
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
function Ks(n) {
  const { a: t, b: e, c: s } = n.properties;
  let r = `${t.index}`, o = `${e.index}`, i = `${s.index}`, a;
  return o < r && (a = r, r = o, o = a), i < o && (a = o, o = i, i = a, o < r && (a = r, r = o, o = a)), [`${r}-${o}`, `${r}-${i}`, `${o}-${i}`, `${r}-${o}-${i}`].sort();
}
function qr(n) {
  const t = Ks(n.forw), e = n.forw.properties, s = n.bakw.properties;
  if (e.a.index === s.a.index && e.b.index === s.b.index && e.c.index === s.c.index)
    return t;
  const r = Ks(n.bakw);
  if (JSON.stringify(t) != JSON.stringify(r))
    throw `${JSON.stringify(n, null, 2)}
${JSON.stringify(t)}
${JSON.stringify(r)}`;
  return t;
}
function Yr(n, t, e) {
  const s = qr(t);
  for (let r = 0; r < s.length; r++) {
    const o = s[r];
    n[o] || (n[o] = []), n[o].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function Sa(n, t) {
  qr(t).forEach((s) => {
    const r = n[s];
    if (!r) return;
    const o = r.filter((i) => i !== t);
    o.length === 0 ? delete n[s] : n[s] = o;
  });
}
function On(n, t = 1e-6) {
  const [e, s] = n[0], [r, o] = n[1], [i, a] = n[2];
  return Math.abs((r - e) * (a - s) - (i - e) * (o - s)) < t;
}
function Ea(n, t) {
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
const _a = 10, Aa = 64;
function jr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return Aa * Number.EPSILON * t * e;
}
function Te(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function Ia(n, t) {
  const e = jr([n[0], n[1], t[0], t[1]]), s = Te(t[0], t[1], n[0]), r = Te(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const i = Te(n[0], n[1], t[0]), a = Te(n[0], n[1], t[1]);
  return !(i > e && a > e || i < -e && a < -e);
}
function xe(n) {
  return Math.abs(Te(n[0], n[1], n[2])) <= jr(n);
}
function Ta(n) {
  return xe(n);
}
function Fa(n, t, e, s, r, o) {
  if (!n && !t) return !1;
  const i = n ? 0 : 1, a = 1 - i, f = e[i], c = e[a];
  if (!f || !c) return !1;
  const l = Bt(c.geom);
  let u = !1, h = !1;
  for (let d = 0; d <= 1; d++) {
    const g = s[d];
    if (!g) continue;
    const m = [String(g.prop.index), String(f.prop.index)].sort().join("-"), x = r[m];
    if (!x || x.length < 2) continue;
    const k = x.find(
      (N) => N.bakw !== o[i].bakw
    );
    if (!k) continue;
    const M = Ie(k.bakw).find(
      (N) => String(N.prop.index) !== String(g.prop.index) && String(N.prop.index) !== String(f.prop.index)
    );
    if (!M) continue;
    u = !0;
    const p = Bt(M.geom), w = Bt(g.geom), b = Bt(f.geom), S = b[0] - w[0], _ = b[1] - w[1], v = S * (l[1] - w[1]) - _ * (l[0] - w[0]), A = S * (p[1] - w[1]) - _ * (p[0] - w[0]);
    if (v * A > 0) {
      h = !0;
      break;
    }
  }
  return u && !h;
}
function Na(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((l) => Bt(l.geom)), o = e.map((l) => Bt(l.geom)), i = r[1][0] - r[0][0], a = r[1][1] - r[0][1], f = i * (o[0][1] - r[0][1]) - a * (o[0][0] - r[0][0]), c = i * (o[1][1] - r[0][1]) - a * (o[1][0] - r[0][0]);
    return f * c < 0;
  }
  return !1;
}
function Oa(n, t, e, s, r) {
  const o = /* @__PURE__ */ new Set();
  try {
    return Ra(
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
function Ra(n, t, e, s, r, o) {
  const i = Ea(e, r), a = /* @__PURE__ */ new Set();
  let f = !1;
  for (let c = 0; c < _a; c++) {
    let l = !1;
    for (const u of Object.keys(t)) {
      if (a.has(u)) continue;
      a.add(u);
      const h = t[u];
      if (!h || h.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || i.has(u)) continue;
      const g = Ie(h[0].bakw), m = Ie(h[1].bakw), x = Ie(h[0].forw), k = Ie(h[1].forw), y = d.map(
        (F) => g.find((D) => `${D.prop.index}` === F) || m.find((D) => `${D.prop.index}` === F)
      ), M = d.map(
        (F) => x.find((D) => `${D.prop.index}` === F) || k.find((D) => `${D.prop.index}` === F)
      );
      if (y.some((F) => !F) || M.some((F) => !F))
        continue;
      const p = [g, m].map(
        (F) => F.find((D) => !d.includes(`${D.prop.index}`))
      ), w = [x, k].map(
        (F) => F.find((D) => !d.includes(`${D.prop.index}`))
      );
      if (p.some((F) => !F) || w.some((F) => !F))
        continue;
      const b = h[0].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), S = h[1].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), _ = h[0].forw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), v = h[1].forw.geometry.coordinates[0].slice(0, 3).map((F) => Bt(F)), A = On(b), N = On(S), O = o ? On : Ta, B = O(_), T = O(v), E = Fa(
        A,
        N,
        p,
        y,
        t,
        h
      ), I = Na(
        B,
        T,
        p,
        y
      );
      if (!(E || I || Qs(
        Bt(p[0].geom),
        S
      ) || Qs(
        Bt(p[1].geom),
        b
      )))
        continue;
      const C = M.map(
        (F) => Bt(F.geom)
      ), V = w.map(
        (F) => Bt(F.geom)
      );
      if (o) {
        const F = Ba([
          ...C,
          ...V
        ]), D = Ca(F), L = Js(
          C[0],
          C[1],
          V[0]
        ) + Js(
          C[0],
          C[1],
          V[1]
        );
        if (!Un(D, L))
          continue;
      } else if (!Ia(
        C,
        V
      ))
        continue;
      for (const F of [h[0], h[1]])
        Sa(t, F), s.add(F.forw), s.add(F.bakw);
      y.forEach((F) => {
        if (!F) return;
        const D = [
          F.geom,
          p[0].geom,
          p[1].geom,
          F.geom
        ], L = {
          a: F.prop,
          b: p[0].prop,
          c: p[1].prop
        }, $ = ve([D], L), q = ge($);
        Yr(t, {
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
function Qs(n, t) {
  const [e, s] = t[0], [r, o] = t[1], [i, a] = t[2], f = i - e, c = a - s, l = r - e, u = o - s, h = n[0] - e, d = n[1] - s, g = f * f + c * c, m = f * l + c * u, x = f * h + c * d, k = l * l + u * u, y = l * h + u * d, M = g * k - m * m;
  if (M === 0) return !1;
  const p = 1 / M, w = (k * x - m * y) * p, b = (g * y - m * x) * p, S = 1e-9;
  return w >= -S && b >= -S && w + b <= 1 + S;
}
function Ba(n) {
  const t = n.map((i) => i.slice()).filter(
    (i, a, f) => f.findIndex(
      (c) => Un(c[0], i[0]) && Un(c[1], i[1])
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
function Ca(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [o, i] = n[(e + 1) % n.length];
    t += s * i - o * r;
  }
  return Math.abs(t) / 2;
}
function Js(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function Un(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const Zs = ["a", "b", "c"], tr = (n) => [n[0], n[1]];
function er(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], o = Zs.map((a) => e.properties[a].geom), i = [];
    xe(r.map(tr)) && i.push("forw"), xe(o.map(tr)) && i.push("bakw"), i.length !== 0 && t.push({
      vertices: Zs.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: o.map((a) => [...a]),
      planes: i
    });
  }
  return t;
}
const Pa = 32, Da = (n) => [n[0], n[1]], Rn = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), we = (n) => xe(n.map(Da)), Zn = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, La = (n) => String(n).startsWith("b");
function $a(n, t) {
  return Zn(n, t);
}
function Va(n, t, e) {
  let s = n.slice();
  const r = [], o = /* @__PURE__ */ new Set(), i = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < Pa; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((c, l) => {
      for (let u = 0; u < 3; u++) {
        const h = Zn(c.ids[u], c.ids[(u + 1) % 3]), d = a.get(h);
        d ? d.push(l) : a.set(h, [l]);
      }
    });
    let f = !1;
    for (let c = 0; c < s.length; c++) {
      const l = s[c], u = we(l.paper), h = we(l.geo);
      if (!u && !h || o.has(i(l))) continue;
      const d = u !== h ? za(s, c, u ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!d) {
        o.add(i(l));
        continue;
      }
      s = s.filter((g, m) => m !== c && m !== d.neighbor).concat(d.triangles), r.push(d.point), f = !0;
      break;
    }
    if (!f) break;
  }
  return r.length > 0 ? { triangles: s, added: r } : void 0;
}
function za(n, t, e, s, r, o) {
  const i = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(La)) return;
  let f = 0, c = -1;
  for (let E = 0; E < 3; E++) {
    const I = a[e][(E + 1) % 3], R = a[e][(E + 2) % 3], C = Math.hypot(R[0] - I[0], R[1] - I[1]);
    C > c && (c = C, f = E);
  }
  const l = (f + 2) % 3, u = (f + 1) % 3, h = { id: a.ids[l], flat: a[e][l], full: a[i][l] }, d = { id: a.ids[f], flat: a[e][f], full: a[i][f] }, g = { id: a.ids[u], flat: a[e][u], full: a[i][u] };
  if (!(c > 0)) return;
  const m = ((d.flat[0] - h.flat[0]) * (g.flat[0] - h.flat[0]) + (d.flat[1] - h.flat[1]) * (g.flat[1] - h.flat[1])) / (c * c);
  if (!(m > 0 && m < 1)) return;
  const x = Zn(h.id, g.id);
  if (r.has(x)) return;
  const k = s.get(x) ?? [];
  if (k.length !== 2) return;
  const y = k[0] === t ? k[1] : k[0], M = n[y], p = M.ids.findIndex((E) => E !== h.id && E !== g.id);
  if (p < 0 || we(M.paper) || we(M.geo)) return;
  const w = { id: M.ids[p], flat: M[e][p], full: M[i][p] }, b = Rn(h.full, g.full, d.full), S = Rn(h.full, g.full, w.full);
  if (!(b * S < 0)) return;
  const _ = Math.abs(b) / (Math.abs(b) + Math.abs(S));
  if (!(_ > 0 && _ < 1)) return;
  const v = {
    id: o,
    full: [h.full[0] + m * (g.full[0] - h.full[0]), h.full[1] + m * (g.full[1] - h.full[1])],
    flat: [d.flat[0] + _ * (w.flat[0] - d.flat[0]), d.flat[1] + _ * (w.flat[1] - d.flat[1])]
  }, A = (E, I, R) => {
    const C = { [e]: [E.flat, I.flat, R.flat], [i]: [E.full, I.full, R.full] };
    return { ids: [E.id, I.id, R.id], paper: C.paper, geo: C.geo };
  }, N = [A(v, h, d), A(v, d, g), A(v, g, w), A(v, w, h)], O = (E, I) => Math.sign(Rn(E[I][0], E[I][1], E[I][2])), B = A(h, g, w);
  for (const E of N)
    if (we(E.paper) || we(E.geo) || O(E, "paper") !== O(B, "paper") || O(E, "geo") !== O(B, "geo")) return;
  const T = { [e]: v.flat, [i]: v.full };
  return {
    neighbor: y,
    triangles: N,
    point: { id: o, paper: T.paper, geo: T.geo, edge: [h.id, g.id], anchor: d.id }
  };
}
const Ke = (n) => typeof n == "string" && n.startsWith("b");
function Ua(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((f) => s.sign * ct(i[0], i[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Xa(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((x) => {
    const { a: k, b: y, c: M } = x.properties, [p, w, b] = [k.geom, y.geom, M.geom], [S, _, v] = x.geometry.coordinates[0], A = Math.sign(ct(S[0], S[1], _[0], _[1], v[0], v[1])), N = Math.sign(ct(p[0], p[1], w[0], w[1], b[0], b[1]));
    return {
      ids: [k.index, y.index, M.index],
      g: [p, w, b],
      sign: N,
      ratio: A * N,
      aux: Ke(k.index) || Ke(y.index) || Ke(M.index),
      minx: Math.min(p[0], w[0], b[0]),
      maxx: Math.max(p[0], w[0], b[0]),
      miny: Math.min(p[1], w[1], b[1]),
      maxy: Math.max(p[1], w[1], b[1])
    };
  }), r = s.map((x) => x.ratio), o = r.reduce((x, k) => x + k, 0) < 0 ? -1 : 1, i = /* @__PURE__ */ new Map();
  for (const { ids: x } of s) for (const k of x) i.has(k) || i.set(k, i.size);
  const a = i.size, f = (x, k) => x < k ? x * a + k : k * a + x, c = /* @__PURE__ */ new Map();
  s.forEach((x, k) => {
    for (let y = 0; y < 3; y++) {
      const M = f(i.get(x.ids[y]), i.get(x.ids[(y + 1) % 3])), p = c.get(M);
      p ? p.push(k) : c.set(M, [k]);
    }
  });
  const l = ([x, k]) => {
    const y = i.get(e[x]), M = i.get(e[k]);
    return (y !== void 0 && M !== void 0 ? c.get(f(y, M)) : void 0) ?? [];
  }, u = /* @__PURE__ */ new Set();
  for (const x of t) for (const k of l(x)) u.add(k);
  const h = (x) => s[x].aux || u.has(x), d = /* @__PURE__ */ new Set();
  if (s.forEach((x, k) => {
    h(k) && (r[k] === 0 || r[k] !== o) && d.add(k);
  }), $r(s, h, (x, k) => {
    Ua(s[x], s[k]) && (d.add(x), d.add(k));
  }), d.size === 0) return [];
  const g = t.filter((x) => l(x).some((k) => d.has(k)));
  if (g.length > 0) return g;
  const m = /* @__PURE__ */ new Set();
  for (const x of d) for (const k of s[x].ids) Ke(k) || m.add(String(k));
  return t.filter(
    ([x, k]) => m.has(String(e[x])) || m.has(String(e[k]))
  );
}
const re = 0, cn = (n) => n + 1, Vt = 1, Lt = 2, nr = 4, sr = 1e-6, qa = 0.2, Ya = 4, Wr = Math.sign(
  ke(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function rr(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], o = n[(e + 2) % t];
    if (Gt(s, r, o) === 0 && (s[0] - r[0]) * (o[0] - r[0]) + (s[1] - r[1]) * (o[1] - r[1]) > 0)
      return !1;
    for (let i = e + 2; i < t; i++) {
      if (e === 0 && i === t - 1) continue;
      const a = n[i], f = n[(i + 1) % t];
      if (nn(s[0], s[1], r[0], r[1], a[0], a[1], f[0], f[1]))
        return !1;
    }
  }
  return !0;
}
const or = 2 ** 15, ja = 2 ** 26, Wa = 2 ** 30;
function at(n, t) {
  const e = n < t ? n : t, s = n < t ? t : n;
  return s < or ? e * or + s : Wa + e * ja + s;
}
const Gt = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Qe = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class Ga {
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
          const d = h[0] === o ? h[1] : h[0], g = this.triangles[d].find((k) => k !== f && k !== c), m = [
            [f, g, l],
            [g, c, l]
          ], x = e([i, this.triangles[d]], m, at(l, g));
          if (x) {
            for (const k of x) s.add(k);
            return this.triangles[o] = m[0], this.triangles[d] = m[1], !0;
          }
        }
    }
    return !1;
  }
}
class gn {
  vertices;
  triangles;
  /** 頂点 → その頂点を持つ三角形（書き換えるときは {@link ownersOfVertex} を通す） */
  byVertex;
  /** 辺 → その辺を持つ三角形（1 つなら網の外周の辺。書き換えるときは {@link ownersOfEdge} を通す） */
  byEdge;
  /** 辺の属性（{@link EDGE_REQUIRED}・{@link EDGE_HULL}・{@link EDGE_PROTECT} の和） */
  edgeFlags;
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
  /**
   * この網だけが持つ（複製と共有していない）`byVertex`・`byEdge` の中身。複製は、表の中身（Set・配列）を
   * 写さずに共有し、書き換えるときに、持ち主の網が自分の分を複製する（{@link clone}）。
   */
  owned = /* @__PURE__ */ new WeakSet();
  /** 網の向き（紙の面の向きの符号 × 地理面の向きの符号） */
  sigma;
  /** 新しく作る三角形の、紙の面での頂点の並びの向き（取り込んだ網の多数決） */
  forwSign;
  /**
   * @param from 複製のもと。頂点・三角形・辺の属性の表は、もとの挿入順のまま写す（三角網の書き出しの順が
   *   これで決まる）。頂点の中身と三角形の頂点の配列は共有する
   */
  constructor(t, e, s) {
    this.sigma = t, this.forwSign = e, this.vertices = new Map(s?.vertices), this.triangles = new Map(s?.triangles), this.edgeFlags = new Map(s?.edgeFlags), this.byVertex = new Map(s?.byVertex), this.byEdge = new Map(s?.byEdge);
  }
  /** 頂点の持ち主の Set を、書き換えてよい形で返す（複製と共有していれば、先に複製する）。 */
  ownersOfVertex(t) {
    const e = this.byVertex.get(t);
    if (!e || this.owned.has(e)) return e;
    const s = new Set(e);
    return this.owned.add(s), this.byVertex.set(t, s), s;
  }
  /** 辺の持ち主の配列を、書き換えてよい形で返す（複製と共有していれば、先に複製する）。 */
  ownersOfEdge(t) {
    const e = this.byEdge.get(t);
    if (!e || this.owned.has(e)) return e;
    const s = e.slice();
    return this.owned.add(s), this.byEdge.set(t, s), s;
  }
  // ── 頂点・三角形・辺の表 ──
  addVertex(t, e, s, r = []) {
    const o = this.nextVertex++;
    this.vertices.set(o, {
      ref: t,
      forw: pt(e),
      bakw: pt(s),
      groups: r
    });
    const i = /* @__PURE__ */ new Set();
    return this.owned.add(i), this.byVertex.set(o, i), o;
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
      this.ownersOfVertex(o[a]).add(r);
      const f = at(o[a], o[(a + 1) % 3]), c = this.ownersOfEdge(f);
      if (c) c.push(r);
      else {
        const l = [r];
        this.owned.add(l), this.byEdge.set(f, l);
      }
    }
    this.ok(t, e, s) || this.bad.add(r);
    const i = this.forbiddenGroup(t, e, s);
    return i === re ? this.forbiddenBoundary++ : i !== void 0 && this.forbiddenEdge++, r;
  }
  removeTriangle(t) {
    const e = this.triangles.get(t);
    this.triangles.delete(t);
    for (let r = 0; r < 3; r++) {
      this.ownersOfVertex(e[r])?.delete(t);
      const o = at(e[r], e[(r + 1) % 3]), i = this.byEdge.get(o);
      i.length === 1 ? this.byEdge.delete(o) : this.ownersOfEdge(o).splice(i.indexOf(t), 1);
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
    return Qe(o.forw, i.forw, a.forw) >= sr && Qe(o.bakw, i.bakw, a.bakw) >= sr;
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
    if (!e.unlimited && t.size > this.triangles.size * qa)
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
        if (!rr(l.map((z) => c(z)[P])))
          return s("boundary");
    }
    const u = [...i, ...f], h = new Map(u.map((P, z) => [P, z])), d = /* @__PURE__ */ new Set(), g = [];
    for (const [P, z] of o)
      d.add(at(P, z)), g.push([h.get(P), h.get(z)]);
    const m = /* @__PURE__ */ new Set();
    if (l)
      for (let P = 0; P < l.length; P++) {
        const z = l[P], j = l[(P + 1) % l.length];
        m.add(at(z, j)), g.push([h.get(z), h.get(j)]);
      }
    const x = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Set(), y = new Set(
      (e.release ?? []).map(([P, z]) => at(P, z))
    );
    for (const P of t) {
      const z = this.triangles.get(P);
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ft = at(st, et);
        d.has(ft) || (k.add(ft), (this.edgeFlags.get(ft) ?? 0) & (Vt | Lt) && (r.has(st) || r.has(et) || y.has(ft) || x.set(ft, [st, et])));
      }
    }
    for (const [P, z] of e.constrain ?? []) {
      if (!h.has(P) || !h.has(z)) return s("constraint");
      const j = at(P, z);
      !d.has(j) && !m.has(j) && x.set(j, [P, z]);
    }
    for (const [P, z] of x.values())
      g.push([h.get(P), h.get(z)]);
    let M;
    const p = [];
    try {
      const P = hn.from(u.map((st) => c(st).forw));
      if (P.triangles.length === 0) return s("constraint");
      let z = new ce(P, g);
      const j = (e.soft ?? []).filter(
        ([st, et]) => h.has(st) && h.has(et) && !d.has(at(st, et)) && !m.has(at(st, et)) && !x.has(at(st, et))
      );
      if (j.length > 0) {
        const st = z.snapshot();
        for (const et of j)
          try {
            z.constrainOne(h.get(et[0]), h.get(et[1])), p.push([et[0], et[1], et[2]]);
          } catch {
            z = ce.restore(st), z.constrainAll(
              p.map(([ft, Mt]) => [
                h.get(ft),
                h.get(Mt)
              ])
            );
          }
      }
      M = z.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: b } = M, S = w.length / 3, _ = (P) => c(u[P]).forw;
    let v = 0, A = 0;
    for (let P = 0; P < S; P++) {
      const z = _(w[P * 3]), j = _(w[P * 3 + 1]), st = _(w[P * 3 + 2]), et = Qe(z, j, st);
      if (et > A) {
        const ft = Gt(z, j, st);
        ft !== 0 && (A = et, v = ft);
      }
    }
    if (v === 0) return s("count");
    const N = /* @__PURE__ */ new Map();
    for (let P = 0; P < w.length; P++)
      N.set(w[P] * u.length + w[Dt(P)], P);
    const O = /* @__PURE__ */ new Set();
    for (const [P, z] of o) {
      const j = h.get(P), st = h.get(z), et = N.get(
        v > 0 ? j * u.length + st : st * u.length + j
      );
      if (et === void 0) return s("pointOutside");
      O.add(et);
    }
    const B = (P) => m.size > 0 && m.has(at(u[w[P]], u[w[Dt(P)]])), T = /* @__PURE__ */ new Set(), E = [];
    for (const P of O) {
      const z = Math.floor(P / 3);
      T.has(z) || (T.add(z), E.push(z));
    }
    for (let P = 0; P < E.length; P++)
      for (let z = E[P] * 3; z < E[P] * 3 + 3; z++) {
        if (O.has(z) || B(z)) continue;
        const j = b[z];
        if (j === -1 || O.has(j)) return s("pointOutside");
        const st = Math.floor(j / 3);
        T.has(st) || (T.add(st), E.push(st));
      }
    for (const P of O) {
      const z = b[P];
      if (z !== -1 && !O.has(z) && T.has(Math.floor(z / 3)))
        return s("pointOutside");
    }
    for (let P = 0; P < w.length; P++) {
      if (!B(P) || !T.has(Math.floor(P / 3))) continue;
      const z = b[P];
      if (z !== -1 && T.has(Math.floor(z / 3))) return s("boundary");
    }
    const I = [], R = /* @__PURE__ */ new Set();
    for (const P of T) {
      const z = u[w[P * 3]], j = u[w[P * 3 + 1]], st = u[w[P * 3 + 2]];
      R.add(z).add(j).add(st), I.push(v === this.forwSign ? [z, j, st] : [z, st, j]);
    }
    for (const P of f) if (!R.has(P)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [P, z, j] of I)
      C.add(at(P, z)).add(at(z, j)).add(at(j, P));
    for (const P of x.keys())
      if (!C.has(P)) return s("constraint");
    for (const P of m)
      if (!C.has(P)) return s("boundary");
    const V = p.map(([P, z]) => at(P, z)).filter((P) => C.has(P)), F = /* @__PURE__ */ new Set([
      ...d,
      ...m,
      ...x.keys(),
      ...V
    ]), D = new Ga(I), L = (P) => Gt(c(P[0]).forw, c(P[1]).forw, c(P[2]).forw) === this.forwSign && this.okNew(P[0], P[1], P[2], c), $ = (P) => this.forbiddenGroup(P[0], P[1], P[2]) !== void 0, q = e.allowBad || e.forwOnly, U = e.forwOnly ? 0 : D.repair(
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
    I.splice(0, I.length, ...D.triangles);
    for (const [P, z] of e.move ?? []) {
      const j = this.vertices.get(P);
      j.forw = pt(z.forw), j.bakw = pt(z.bakw);
    }
    const Q = [...t];
    for (const P of Q) this.removeTriangle(P);
    const Z = I.map(([P, z, j]) => this.addTriangle(P, z, j));
    for (const P of k) {
      const z = (this.edgeFlags.get(P) ?? 0) & ~nr;
      z && this.byEdge.has(P) ? this.edgeFlags.set(P, z) : this.edgeFlags.delete(P);
    }
    for (const [P, z] of e.release ?? [])
      !r.has(P) && !r.has(z) && this.clearFlag(P, z, Vt);
    for (const [P, z, j] of e.constrain ?? [])
      j && this.setFlag(P, z, j);
    for (const [P, z, j] of p)
      j && this.hasEdge(P, z) && this.setFlag(P, z, j);
    for (const P of G)
      this.byEdge.has(P) && this.edgeFlags.set(P, (this.edgeFlags.get(P) ?? 0) | nr);
    for (const P of r) this.dropVertex(P);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const H = new Set(Q), J = new Set(Z);
    let it = 0;
    return e.noPolish || (it = this.polish(
      o,
      Ya * o.length,
      H,
      J,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...H],
      added: [...J],
      soft: p.map(([P, z]) => [P, z]),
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
      (k, y) => (k === t || k === e) && (a[(y + 1) % 3] === t || a[(y + 1) % 3] === e)
    ), c = a[f], l = a[(f + 1) % 3], u = a[(f + 2) % 3], h = this.triangles.get(i[1]).find((k) => k !== t && k !== e), d = [
      [c, h, u],
      [h, l, u]
    ], g = this.vertexAt;
    for (const [k, y, M] of d)
      if (Gt(g(k).forw, g(y).forw, g(M).forw) <= 0 || !o && !this.okNew(k, y, M)) return;
    const m = (k) => k.filter(([y, M, p]) => this.forbiddenGroup(y, M, p) !== void 0).length, x = i.map((k) => this.triangles.get(k));
    if (!(m(d) > m(x))) {
      for (const k of [...i])
        this.removeTriangle(k), r?.has(k) ? r.delete(k) : s?.add(k);
      for (const [k, y, M] of d) {
        const p = this.forwSign > 0 ? this.addTriangle(k, y, M) : this.addTriangle(k, M, y);
        r?.add(p);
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
      const g = this.triangles.get(h[1]).find((p) => p !== c && p !== l), [m, x, k, y] = [...d, g].map((p) => this.vertices.get(p).forw);
      if (ke(m[0], m[1], x[0], x[1], k[0], k[1], y[0], y[1]) * Wr <= 0)
        continue;
      const M = this.flipEdge(c, l, s, r, o);
      M && (a++, i.push(...M));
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
      (e) => rr(t.map((s) => this.vertices.get(s)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new gn(this.sigma, this.forwSign, this);
    if (!t)
      for (const [s, r] of this.vertices)
        e.vertices.set(s, {
          ref: r.ref,
          forw: pt(r.forw),
          bakw: pt(r.bakw),
          groups: [...r.groups]
        });
    this.owned = /* @__PURE__ */ new WeakSet();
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
    for (const [h, [d, g, m]] of this.triangles) {
      this.ok(d, g, m) || t.push(h);
      const x = this.forbiddenGroup(d, g, m);
      x === re ? e++ : x !== void 0 && s++, r += Qe(
        this.vertices.get(d).forw,
        this.vertices.get(g).forw,
        this.vertices.get(m).forw
      ) / 2;
      for (const [k, y] of [
        [d, g],
        [g, m],
        [m, d]
      ]) {
        const M = at(k, y);
        i.set(M, (i.get(M) ?? 0) + 1), this.byEdge.get(M)?.includes(h) || (o = !1), this.byVertex.get(k)?.has(h) || (o = !1);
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
      const d = this.triangles.get(h[0]), g = this.triangles.get(h[1]), m = d.filter((w) => g.includes(w)), x = d.find((w) => !g.includes(w)), k = g.find((w) => !d.includes(w));
      if (m.length !== 2 || x === void 0 || k === void 0) {
        l++;
        continue;
      }
      const [y, M] = m.map((w) => this.vertices.get(w).forw);
      Gt(y, M, this.vertices.get(x).forw) * Gt(y, M, this.vertices.get(k).forw) !== -1 && l++;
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
const ir = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Bn(n, t, e, s, r) {
  const o = /* @__PURE__ */ new Map();
  for (const d of n) {
    const { index: g, geom: m } = d.properties.target;
    o.set(g, { forw: d.geometry.coordinates, bakw: m });
  }
  let i = 0, a = 0;
  for (const d of t.features) {
    const { a: g, b: m, c: x } = d.properties, [k, y, M] = [g, m, x].map(({ index: w }) => o.get(w));
    if (!k || !y || !M) return;
    const p = ir(k.forw, y.forw, M.forw);
    a += p, i += p * ir(k.bakw, y.bakw, M.bakw);
  }
  if ((i < 0 ? -1 : 1) !== r) return;
  const f = new gn(r, a < 0 ? -1 : 1), c = { mesh: f, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), u = n.map(() => []);
  let h = 1;
  for (const [d, g] of e)
    d < s && u[d].push(h), u[g].push(h), g < s && h++;
  n.forEach((d, g) => {
    const { index: m, geom: x } = d.properties.target, k = typeof m == "string" && m.startsWith("b"), y = f.addVertex(
      k ? { kind: "boundary", order: c.ring.length } : typeof m == "number" ? { kind: "gcp", id: m } : { kind: "edgeNode", edge: -1, order: g },
      d.geometry.coordinates,
      x,
      k ? [re] : u[g]
    );
    l.set(m, y), c.indexOf.set(y, m), (k ? c.ring : c.interior).push(y);
  });
  for (const d of t.features) {
    const { a: g, b: m, c: x } = d.properties;
    f.addTriangle(l.get(g.index), l.get(m.index), l.get(x.index));
  }
  for (const [d, g] of e)
    f.setFlag(c.interior[d], c.interior[g], Vt);
  return f.boundarySimple = f.computeBoundarySimple(), c;
}
function Ha(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function Ka(n) {
  return Gr(n, n.mesh.triangles.values());
}
function Gr(n, t) {
  const { mesh: e, indexOf: s } = n, r = [];
  for (const o of t) {
    const i = e.vertices.get(o[0]), a = e.vertices.get(o[1]), f = e.vertices.get(o[2]);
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
function Hr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let m = 0; m < s; m++)
    if (e.byEdge.get(at(n.ring[m], n.ring[(m + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const m of n.ring) {
    let x = 0;
    for (const k of e.byVertex.get(m)) {
      const y = e.triangles.get(k);
      for (let M = 0; M < 3; M++) {
        const p = y[M], w = y[(M + 1) % 3];
        (p === m || w === m) && e.byEdge.get(at(p, w)).length === 1 && x++;
      }
    }
    if (x !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const m of n.ring)
    for (const x of e.byVertex.get(m)) r.add(x);
  const o = (t.addPoints ?? []).map(({ index: m, forw: x, bakw: k }) => ({
    index: m,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, x, k)
  })), i = t.vertices.map(
    ({ forw: m, bakw: x }, k) => e.addVertex({ kind: "boundary", order: k }, m, x, [re])
  ), a = [...n.interior, ...o.map(({ vertex: m }) => m)], f = new Set(t.edit?.remove ?? []), c = [];
  for (const [m, x] of e.edgeFlags)
    x & Lt && c.push([m, x]);
  for (const [m, x] of c)
    x & ~Lt ? e.edgeFlags.set(m, x & ~Lt) : e.edgeFlags.delete(m);
  const l = [], u = [];
  for (const [m, x] of t.hull) {
    const k = a[m], y = a[x];
    if (k === void 0 || y === void 0 || f.has(k) || f.has(y)) continue;
    l.push([k, y]);
    const M = e.byEdge.get(at(k, y));
    M && !M.every((p) => r.has(p)) ? e.setFlag(k, y, Lt) : u.push([k, y, Lt]);
  }
  const h = e.replace(r, {
    ...t.edit,
    remove: [...n.ring, ...t.edit?.remove ?? []],
    add: [...i, ...o.map(({ vertex: m }) => m), ...t.edit?.add ?? []],
    outerRing: i,
    replacesWholeBoundary: !0,
    soft: u,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!h.ok) {
    for (const m of [...i].reverse()) e.dropVertex(m);
    for (const { vertex: m } of [...o].reverse()) e.dropVertex(m);
    for (const [m, x] of e.edgeFlags)
      x & Lt && (x & ~Lt ? e.edgeFlags.set(m, x & ~Lt) : e.edgeFlags.delete(m));
    for (const [m, x] of c) e.edgeFlags.set(m, (e.edgeFlags.get(m) ?? 0) | x);
    return h;
  }
  for (const m of n.ring) n.indexOf.delete(m);
  i.forEach((m, x) => n.indexOf.set(m, `b${x}`));
  for (const { index: m, vertex: x } of o) n.indexOf.set(x, m);
  n.ring = i, n.interior = a;
  const d = new Map(a.map((m, x) => [m, x])), g = [];
  for (const [m, x] of l)
    e.hasEdge(m, x) && (e.setFlag(m, x, Lt), g.push([d.get(m), d.get(x)]));
  return { ok: !0, applied: g, removed: h.removed, added: h.added };
}
function Qa(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const Ja = 1e3, ar = [5, 5, 12], Za = 32, cr = 15e4, tc = 1e3, ec = 1e-7, Xn = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function nc(n, t, e, s) {
  const r = n < t ? n : t, o = n < t ? t : n;
  let i = Math.imul(r + 1, 2654435761) ^ Math.imul(o + 1, 2246822507) ^ Math.imul(e + 1, 3266489909) ^ Math.imul(s + 1, 668265263);
  return i ^= i >>> 15, i = Math.imul(i, 739982445), i ^= i >>> 12, i = Math.imul(i, 695872825), i ^= i >>> 15, i >>> 0;
}
function Kr(n) {
  const [t, e, s] = [...n].sort((r, o) => r - o);
  return `${t},${e},${s}`;
}
function fr(n, t, e) {
  const s = (r, o, i) => {
    const a = o[0] - r[0], f = o[1] - r[1], c = i[0] - r[0], l = i[1] - r[1], u = (a * a + f * f) * (c * c + l * l);
    return u > 0 ? Math.abs(a * l - f * c) / Math.sqrt(u) : 0;
  };
  return Math.min(s(n, t, e), s(t, e, n), s(e, n, t));
}
function sc(n) {
  const { triangles: t, byEdge: e, byVertex: s, vertexAt: r } = n, o = (l) => {
    const [u, h, d] = l.map(r);
    return Math.min(fr(u.forw, h.forw, d.forw), fr(u.bakw, h.bakw, d.bakw));
  }, i = /* @__PURE__ */ new Set();
  for (const [l, u] of t) n.original.has(Kr(u)) || i.add(l);
  const a = /* @__PURE__ */ new Map(), f = (l, u) => {
    const h = t.get(l), d = h[u], g = h[(u + 1) % 3], m = h[(u + 2) % 3], x = at(d, g);
    a.delete(x);
    const k = e.get(x);
    if (k.length !== 2 || n.required(x)) return;
    const y = k[0] === l ? k[1] : k[0];
    if (!i.has(l) && !i.has(y)) return;
    const M = t.get(y), p = M.find((S) => S !== d && S !== g);
    if (e.has(at(m, p))) return;
    const w = [
      [d, p, m],
      [p, g, m]
    ];
    if (n.forbidden(w[0]) || n.forbidden(w[1]) || !n.good(w[0]) || !n.good(w[1])) return;
    const b = Math.min(o(h), o(M));
    Math.min(o(w[0]), o(w[1])) > b * (1 + ec) && a.set(x, { key: x, first: l, second: y, now: b, after: w });
  };
  for (const l of i) for (let u = 0; u < 3; u++) f(l, u);
  let c = 0;
  for (; c < tc; c++) {
    let l;
    for (const m of a.values())
      (!l || m.now < l.now || m.now === l.now && m.key < l.key) && (l = m);
    if (!l) break;
    const [u, h] = t.get(l.first).filter((m) => t.get(l.second).includes(m)), d = /* @__PURE__ */ new Set([...t.get(l.first), ...t.get(l.second)]);
    n.remove(l.first), n.remove(l.second), i.delete(l.first), i.delete(l.second), a.delete(at(u, h));
    for (const m of l.after) i.add(n.add(m));
    const g = /* @__PURE__ */ new Set();
    for (const m of d) for (const x of s.get(m)) g.add(x);
    for (const m of g) for (let x = 0; x < 3; x++) f(m, x);
  }
  return c;
}
function rc(n) {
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
        const g = n.triangles.get(d), m = g.indexOf(u), k = g[(m + 1) % 3] === l ? [...g] : [g[0], g[2], g[1]], y = e.get(d);
        if (y) {
          const M = y.indexOf(u);
          if (y[(M + 1) % 3] !== l) return;
          continue;
        }
        e.set(d, k), r.push(d);
      }
    }
  }
  if (e.size !== t.length) return;
  let o = 0;
  for (const [a, f, c] of e.values())
    o += Xn(n.vertices.get(a).forw, n.vertices.get(f).forw, n.vertices.get(c).forw);
  const i = (o < 0 ? -1 : 1) !== n.forwSign;
  return t.map((a) => {
    const [f, c, l] = e.get(a);
    return i ? [f, l, c] : [f, c, l];
  });
}
function oc(n, t, e = !0) {
  if (!n.boundarySimple) return;
  const s = rc(n);
  if (!s) return;
  const r = (h) => n.vertices.get(h), o = /* @__PURE__ */ new Map();
  for (const [h, d] of n.vertices) o.set(h, d.groups.includes(re));
  const i = (h) => [h[0], h[1]], a = /* @__PURE__ */ new Map(), f = (h) => {
    const d = Math.min(h[0], h[1], h[2]), g = h.indexOf(d), m = `${h[g]},${h[(g + 1) % 3]},${h[(g + 2) % 3]}`, x = a.get(m);
    if (x !== void 0) return x;
    const k = r(h[0]), y = r(h[1]), M = r(h[2]), p = Xn(k.forw, y.forw, M.forw), w = p === n.forwSign && p * Xn(k.bakw, y.bakw, M.bakw) === n.sigma && !(o.get(h[0]) && o.get(h[1]) && o.get(h[2])) && !t([i(k.forw), i(y.forw), i(M.forw)]) && !t([i(k.bakw), i(y.bakw), i(M.bakw)]);
    return a.set(m, w), w;
  }, c = (h) => {
    const d = n.forbiddenGroup(h[0], h[1], h[2]);
    return d !== void 0 && d !== re;
  }, l = s.reduce((h, d) => h + (f(d) ? 0 : 1), 0);
  if (l === 0 || l > Za) return;
  let u = 0;
  for (let h = 0; h < ar.length && u < cr; h++) {
    const d = ar[h], g = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Set();
    let y = 0;
    const M = (_) => {
      const v = y++;
      g.set(v, _);
      for (let A = 0; A < 3; A++) {
        const N = at(_[A], _[(A + 1) % 3]), O = m.get(N);
        O ? O.push(v) : m.set(N, [v]);
        let B = x.get(_[A]);
        B || x.set(_[A], B = /* @__PURE__ */ new Set()), B.add(v);
      }
      return f(_) || k.add(v), v;
    }, p = (_) => {
      const v = g.get(_);
      g.delete(_);
      for (let A = 0; A < 3; A++) {
        const N = at(v[A], v[(A + 1) % 3]), O = m.get(N);
        O.length === 1 ? m.delete(N) : O.splice(O.indexOf(_), 1), x.get(v[A]).delete(_);
      }
      k.delete(_);
    };
    for (const _ of s) M([..._]);
    const w = /* @__PURE__ */ new Map();
    let b = k.size, S = 0;
    for (let _ = 0; _ < Ja && k.size > 0 && u < cr; _++) {
      const v = /* @__PURE__ */ new Set();
      for (const O of k)
        for (const B of g.get(O))
          for (const T of x.get(B)) v.add(T);
      const A = /* @__PURE__ */ new Set();
      let N;
      for (const O of v) {
        const B = g.get(O);
        for (let T = 0; T < 3; T++) {
          const E = B[T], I = B[(T + 1) % 3], R = B[(T + 2) % 3], C = at(E, I);
          if (A.has(C)) continue;
          A.add(C), u++;
          const V = m.get(C);
          if (V.length !== 2 || (n.edgeFlags.get(C) ?? 0) & Vt) continue;
          const F = V[0] === O ? V[1] : V[0], D = g.get(F), L = D.find((G) => G !== E && G !== I), $ = at(R, L);
          if (m.has($)) continue;
          const q = [
            [E, L, R],
            [L, I, R]
          ];
          if ((c(q[0]) ? 1 : 0) + (c(q[1]) ? 1 : 0) - (c(B) ? 1 : 0) - (c(D) ? 1 : 0) > 0) continue;
          const Y = (f(q[0]) ? 0 : 1) + (f(q[1]) ? 0 : 1) - (k.has(O) ? 1 : 0) - (k.has(F) ? 1 : 0);
          if ((w.get($) ?? 0) > _ && k.size + Y >= b) continue;
          const X = nc(E, I, _, h);
          (!N || Y < N.delta || Y === N.delta && X < N.order) && (N = { delta: Y, order: X, first: O, second: F, after: q, key: C });
        }
      }
      if (!N) break;
      p(N.first), p(N.second), M(N.after[0]), M(N.after[1]), S++, w.set(N.key, _ + d), k.size < b && (b = k.size);
    }
    if (k.size === 0) {
      const _ = e ? sc({
        triangles: g,
        byEdge: m,
        byVertex: x,
        add: M,
        remove: p,
        good: f,
        forbidden: c,
        vertexAt: r,
        required: (v) => ((n.edgeFlags.get(v) ?? 0) & Vt) !== 0,
        original: new Set(s.map(Kr))
      }) : 0;
      return { triangles: [...g.values()], flips: S, round: h, smoothed: _ };
    }
  }
}
const ic = 4, qn = 32, ac = 1, cc = 1, fc = 0.4, Qr = 4, lc = 1e-4, ts = 0.25, Jr = 0.01, se = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function Cn(n, t, e) {
  const s = t.filter((c) => !String(c.properties.target.index).startsWith("b")).map((c) => ({
    id: c.properties.target.index,
    paper: c.geometry.coordinates,
    geo: c.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = n.features.map((c) => {
    const { a: l, b: u, c: h } = c.properties, [d, g, m] = c.geometry.coordinates[0];
    r.add(se(l.index, u.index)), r.add(se(l.index, h.index)), r.add(se(u.index, h.index));
    const x = Math.sign(ct(d[0], d[1], g[0], g[1], m[0], m[1])) * Math.sign(ct(l.geom[0], l.geom[1], u.geom[0], u.geom[1], h.geom[0], h.geom[1]));
    return x > 0 ? o++ : x < 0 && i++, {
      ids: [String(l.index), String(u.index), String(h.index)],
      paper: [d, g, m],
      geo: [l.geom, u.geom, h.geom],
      sign: x
    };
  }), f = e.filter(([c, l]) => !r.has(se(s[c].id, s[l].id)));
  return { points: s, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: f };
}
function es(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function Zr(n, [t, e], { lambda: s = ts, epsilon: r = lc } = {}) {
  const { points: o, majority: i } = n, a = o[t], f = o[e], c = o.reduce((I, R) => I + R.paper[0], 0) / o.length, l = o.reduce((I, R) => I + R.paper[1], 0) / o.length, u = Math.sign(ct(a.paper[0], a.paper[1], f.paper[0], f.paper[1], c, l));
  if (u === 0) return;
  const h = u * i, d = [f.paper[0] - a.paper[0], f.paper[1] - a.paper[1]], g = [f.geo[0] - a.geo[0], f.geo[1] - a.geo[1]], m = Math.hypot(d[0], d[1]), x = Math.hypot(g[0], g[1]);
  if (!(m > 0 && x > 0)) return;
  const k = [];
  for (const I of o) {
    if (I === a || I === f) continue;
    const R = ct(a.geo[0], a.geo[1], f.geo[0], f.geo[1], I.geo[0], I.geo[1]);
    if (R * h >= 0) continue;
    const C = ((I.geo[0] - a.geo[0]) * g[0] + (I.geo[1] - a.geo[1]) * g[1]) / (x * x), V = ((I.paper[0] - a.paper[0]) * d[0] + (I.paper[1] - a.paper[1]) * d[1]) / (m * m);
    C > 0 && C < 1 && V > 0 && V < 1 && k.push({ id: I.id, u: C, t: V, d: Math.abs(R) / x });
  }
  const y = k.length > 0;
  y || k.push({ u: 0.5, t: 0.5, d: 0 });
  const M = k.reduce((I, R) => R.d > I.d ? R : I);
  let p = 0;
  for (const I of k)
    p = Math.max(p, I.u <= M.u ? I.d * M.u / I.u : I.d * (1 - M.u) / (1 - I.u));
  p *= 1 + s;
  const w = [-d[1] / m * u, d[0] / m * u], b = [-g[1] / x * h, g[0] / x * h], S = (I) => [
    a.paper[0] + I * d[0] + r * m * w[0],
    a.paper[1] + I * d[1] + r * m * w[1]
  ], _ = (I, R, C, V) => ({
    paper: S(I),
    foot: [a.geo[0] + R * g[0], a.geo[1] + R * g[1]],
    normal: b,
    height: C,
    chord: x,
    protrusion: M.d,
    ...V === void 0 ? {} : { anchor: V }
  }), v = [_(M.t, M.u, p, y ? M.id : void 0)], A = [...k].sort((I, R) => I.u - R.u), N = [{ u: 0, d: 0 }], O = (I, R, C) => (R.u - I.u) * (C.d - I.d) - (R.d - I.d) * (C.u - I.u);
  for (const I of [...A, { u: 1, d: 0 }]) {
    for (; N.length >= 2 && O(N[N.length - 2], N[N.length - 1], I) >= 0; ) N.pop();
    N.push(I);
  }
  const B = s * M.d, T = [];
  let E = 0;
  for (const I of N.slice(1, -1))
    I.t === void 0 || !(I.t > E) || (E = I.t, T.push(_(I.t, I.u, I.d + B, y ? I.id : void 0)));
  return {
    edge: [a.id, f.id],
    variants: y && T.length > 1 ? [v, T] : [v]
  };
}
function uc(n, t, e, { lambda: s = ts, mu: r = Jr, maxIterations: o = Qr } = {}) {
  let i = n.map((a, f) => ({ ray: { ...a }, index: f }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const f = e(i.map(({ ray: u }) => [u.paper, es(u)]));
    if (!f) return;
    let c = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [u, { ray: h }] of i.entries()) {
      const d = `e${t + u}`;
      let g = -1 / 0, m = 1 / 0, x = 0;
      for (const p of f.triangles) {
        const w = p.ids.indexOf(d);
        if (w < 0) continue;
        p.sign !== f.majority && x++;
        const b = p.geo[(w + 1) % 3], S = p.geo[(w + 2) % 3], _ = Math.sign(
          ct(
            p.paper[w][0],
            p.paper[w][1],
            p.paper[(w + 1) % 3][0],
            p.paper[(w + 1) % 3][1],
            p.paper[(w + 2) % 3][0],
            p.paper[(w + 2) % 3][1]
          )
        ), v = ct(h.foot[0], h.foot[1], b[0], b[1], S[0], S[1]), A = ct(h.foot[0] + h.normal[0], h.foot[1] + h.normal[1], b[0], b[1], S[0], S[1]) - v, N = _ * f.majority;
        if (A === 0) {
          v * N <= 0 && (g = 1 / 0);
          continue;
        }
        const O = -v / A;
        A * N > 0 ? g = Math.max(g, O) : m = Math.min(m, O);
      }
      if (!(g < m)) {
        l.add(u);
        continue;
      }
      const k = Math.min(Math.max(s * Math.max(g, h.protrusion), r * h.chord), (m - g) / 2), y = Math.max(g, 0) + k, M = Math.abs(y - h.height) > 1e-9 * h.chord;
      (x > 0 || M) && (M && (c = !0), h.height = y);
    }
    if (l.size > 0 && (i = i.filter((u, h) => !l.has(h)), c = !0), !c) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function hc(n, t) {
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
function dc(n, t) {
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
  const a = /* @__PURE__ */ new Set(), f = ac * n.baseCost;
  e.budget = f;
  const c = n.buildCost();
  let l = 0;
  const u = () => l * fc + n.buildCost() - c, h = () => u() >= f;
  let d = !1;
  const g = () => {
    const p = Math.ceil(f - u()), w = d && p < Math.ceil(f);
    return d = !1, !w || e.extraBuilds >= cc ? h() ? 0 : Math.max(1, p) : (e.extraBuilds++, Math.max(1, Math.ceil(f)));
  }, m = (p) => {
    if (!h())
      return e.builds++, l++, n.measure(p);
  }, x = (p) => [p.paper, es(p)], k = (p, w, b) => {
    const S = uc(
      p.map(({ ray: _ }) => _),
      w,
      (_) => m([...s, ..._]),
      { maxIterations: b }
    );
    return S?.rays.map((_, v) => ({ ray: _, edge: p[S.kept[v]].edge }));
  }, y = (p, w) => p.length === w.length && p.every(({ ray: b }, S) => Math.abs(b.height - w[S].ray.height) <= 1e-9 * b.chord), M = (p) => {
    if (p.length === 0 || s.length + p.length > qn) return !1;
    const w = n.edgeBase + s.length;
    let b = k(p, w, 1), S = !1;
    for (; b && b.length > 0; ) {
      const _ = g();
      if (_ === 0) break;
      const v = [...s, ...b.map(({ ray: E }) => x(E))];
      e.builds++;
      const A = n.build(v, _), N = A && "result" in A ? A : void 0, O = N ? hc(N.analysis, w) : void 0;
      if (N && O.size === 0)
        return r = r.concat(
          b.map(({ ray: E, edge: I }, R) => ({
            node: w + R,
            kind: "hullEdge",
            edge: I,
            ...E.anchor === void 0 ? {} : { anchor: E.anchor }
          }))
        ), s = v, o = N, i = n.snapshot(), !0;
      if (n.restore(i), N && O.size < b.length) {
        b = b.filter((E, I) => !O.has(w + I)), d = !0;
        continue;
      }
      const B = A && !("result" in A) ? A : void 0;
      if (B) {
        const E = new Set(B.culprits.filter((I) => I >= w && I < w + b.length));
        if (E.size > 0 && E.size < b.length) {
          b = b.filter((I, R) => !E.has(w + R)), e.culpritRetries++, d = !0;
          continue;
        }
      }
      if (S) return !1;
      S = !0;
      const T = k(b, w, Qr);
      if (!T || y(T, b)) return !1;
      b = T;
    }
    return !1;
  };
  for (let p = 1; p <= ic && !h(); p++) {
    const { analysis: w } = o, b = [];
    for (const _ of w.dropped) {
      const v = _.map((N) => w.points[N].paper.join(",")).join("|");
      if (a.has(v) || (a.add(v), s.length + b.length + 1 > qn)) continue;
      const A = Zr(w, _);
      A && b.push(A);
    }
    if (b.length === 0) break;
    e.rounds = p;
    const S = (_, v) => v.map((A) => ({ ray: A, edge: _.edge }));
    if (M(b.flatMap((_) => S(_, _.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const _ of b)
      for (const [v, A] of _.variants.entries()) {
        if (h()) break;
        if (M(S(_, A))) {
          e.perEdge++, v > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(i), e.cost = u(), { pairs: s, records: r, result: o.result, diagnostics: e };
}
const gc = 32, pc = 64, mc = 1e-3, wc = 1e9, bc = Math.sign(ke(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1));
function vc(n, t, e, s) {
  const r = t.length, o = t.map((B) => ({
    id: B.properties.target.index,
    paper: B.geometry.coordinates,
    geo: B.properties.target.geom
  }));
  let i;
  const a = (B) => typeof B == "number" && o[B]?.id === B ? B : (i || (i = /* @__PURE__ */ new Map(), o.forEach((T, E) => i.set(T.id, E))), i.get(B)), f = n.features.length, c = new Int32Array(f * 3), l = new Int8Array(f), u = new Int8Array(f);
  let h = 0, d = 0;
  for (let B = 0; B < f; B++) {
    const { a: T, b: E, c: I } = n.features[B].properties, R = a(T.index), C = a(E.index), V = a(I.index);
    if (R === void 0 || C === void 0 || V === void 0) return { pairs: [], records: [], flips: 0 };
    c[B * 3] = R, c[B * 3 + 1] = C, c[B * 3 + 2] = V;
    const F = o[R], D = o[C], L = o[V];
    l[B] = Math.sign(ct(F.paper[0], F.paper[1], D.paper[0], D.paper[1], L.paper[0], L.paper[1])), u[B] = l[B] * Math.sign(ct(F.geo[0], F.geo[1], D.geo[0], D.geo[1], L.geo[0], L.geo[1])), u[B] > 0 ? h++ : u[B] < 0 && d++;
  }
  const g = h >= d ? 1 : -1, m = f - (g > 0 ? h : d), x = { pairs: [], records: [], flips: m };
  if (m === 0) return x;
  const k = new Int32Array(r + 1);
  for (let B = 0; B < c.length; B++) k[c[B] + 1]++;
  for (let B = 0; B < r; B++) k[B + 1] += k[B];
  const y = new Int32Array(c.length), M = k.slice(0, r);
  for (let B = 0; B < c.length; B++) y[M[c[B]]++] = Math.floor(B / 3);
  const p = (B, T, E) => {
    const [I, R] = k[T + 1] - k[T] <= k[E + 1] - k[E] ? [T, E] : [E, T];
    for (let C = k[I]; C < k[I + 1]; C++) {
      const V = y[C];
      if (V !== B && (c[V * 3] === R || c[V * 3 + 1] === R || c[V * 3 + 2] === R)) return V;
    }
    return -1;
  };
  let w;
  const b = (B, T) => {
    if (e.length === 0) return !1;
    if (!w) {
      w = /* @__PURE__ */ new Set();
      for (const [E, I] of e) w.add(E < I ? E * r + I : I * r + E);
    }
    return w.has(B < T ? B * r + T : T * r + B);
  }, S = [];
  for (let B = 0; B < c.length; B++) {
    const T = Math.floor(B / 3);
    p(T, c[B], c[T * 3 + (B + 1) % 3]) < 0 && S.push(B);
  }
  const _ = yc(o, c, l, u, g, S), v = new Uint8Array(f), A = new Int32Array(f);
  let N = 0, O = 0;
  for (let B = 0; B < S.length; B++) {
    if (!_[B]) continue;
    if (x.pairs.length >= qn || O >= gc) break;
    const T = S[B], E = Math.floor(T / 3), I = T % 3, R = c[T], C = c[E * 3 + (I + 1) % 3];
    if (b(R, C)) continue;
    O++;
    const V = Zr({ points: o, majority: g }, [R, C]), F = V?.variants[0][0];
    if (F?.anchor === void 0) continue;
    const [D, L] = F.paper, $ = (Q) => {
      const Z = o[c[Q * 3]].paper, H = o[c[Q * 3 + 1]].paper, J = o[c[Q * 3 + 2]].paper;
      return Math.sign(ke(Z[0], Z[1], H[0], H[1], J[0], J[1], D, L)) * l[Q] === bc;
    };
    if (!$(E)) continue;
    const q = [E];
    A[E] = ++N;
    let U = -1 / 0, Y = 1 / 0, X = !1, G = !0;
    for (let Q = 0; Q < q.length && G; Q++) {
      const Z = q[Q];
      v[Z] && (G = !1), u[Z] !== g && (X = !0);
      for (let H = 0; H < 3 && G; H++) {
        const J = c[Z * 3 + H], it = c[Z * 3 + (H + 1) % 3], P = p(Z, J, it);
        if (P < 0 && Z === E && H === I) continue;
        if (P >= 0 && !b(J, it)) {
          if (A[P] === N) continue;
          if ($(P)) {
            A[P] = N, q.push(P);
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
      Math.max(ts * Math.max(U, F.protrusion), Jr * F.chord),
      (Y - U) / 2
    );
    for (const Q of q) v[Q] = 1;
    x.records.push({
      node: s + x.pairs.length,
      kind: "hullEdge",
      edge: V.edge,
      anchor: F.anchor
    }), x.pairs.push([F.paper, es({ ...F, height: Math.max(U, 0) + K })]);
  }
  return x;
}
function yc(n, t, e, s, r, o) {
  const i = new Uint8Array(o.length), a = new Float64Array(o.length * 5);
  for (let c = 0; c < o.length; c++) {
    const l = Math.floor(o[c] / 3), u = n[t[o[c]]].paper, h = n[t[l * 3 + (o[c] + 1) % 3]].paper;
    a.set([u[0], u[1], h[0] - u[0], h[1] - u[1], Math.hypot(h[0] - u[0], h[1] - u[1])], c * 5);
  }
  let f = pc * n.length;
  for (let c = 0; c < e.length && f > 0; c++) {
    if (s[c] === r || e[c] === 0) continue;
    f -= o.length;
    const l = n[t[c * 3]].paper, u = n[t[c * 3 + 1]].paper, h = n[t[c * 3 + 2]].paper, d = u[0] - l[0], g = u[1] - l[1], m = h[0] - l[0], x = h[1] - l[1], k = 2 * (d * x - g * m), y = l[0] + (x * (d * d + g * g) - g * (m * m + x * x)) / k, M = l[1] + (d * (m * m + x * x) - m * (d * d + g * g)) / k, p = Math.hypot(y - l[0], M - l[1]);
    for (let w = 0; w < o.length; w++) {
      if (i[w]) continue;
      const b = a[w * 5 + 4];
      if (!(p < wc * b)) {
        i[w] = 1;
        continue;
      }
      const S = a[w * 5 + 2], _ = a[w * 5 + 3], v = y - a[w * 5], A = M - a[w * 5 + 1], N = Math.min(1, Math.max(0, (v * S + A * _) / (b * b)));
      Math.hypot(v - N * S, A - N * _) <= p + mc * b && (i[w] = 1);
    }
  }
  return i;
}
function Pn(n) {
  let t = 0, e = 0;
  for (const s of n.features) {
    const { a: r, b: o, c: i } = s.properties, [a, f, c] = s.geometry.coordinates[0], l = Math.sign(ct(a[0], a[1], f[0], f[1], c[0], c[1])) * Math.sign(ct(r.geom[0], r.geom[1], o.geom[0], o.geom[1], i.geom[0], i.geom[1]));
    l > 0 ? t++ : l < 0 && e++;
  }
  return n.features.length - Math.max(t, e);
}
const Yn = new Float64Array(1), xc = new BigUint64Array(Yn.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Yn[0] = n, xc[0] += n > 0 ? 1n : -1n, Yn[0]);
}
function Ot(n) {
  return -ht(-n);
}
const lr = (() => {
  const n = 11102230246251565e-32;
  return ht(3 * n / (1 - 3 * n));
})(), xt = {
  add: (n, t) => [Ot(n[0] + t[0]), ht(n[1] + t[1])],
  sub: (n, t) => [Ot(n[0] - t[1]), ht(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [Ot(Math.min(...e)), ht(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (n) => n[0] <= 0 && n[1] >= 0 ? 0 : Math.min(Math.abs(n[0]), Math.abs(n[1])),
  absHi: (n) => Math.max(Math.abs(n[0]), Math.abs(n[1])),
  has0: (n) => n[0] <= 0 && n[1] >= 0
};
function Dn(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ht(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function fn(n, t, e, s) {
  const r = ht(e + s);
  return [Ot(Ot(n - t) - r), ht(ht(n - t) + r)];
}
function kc(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const f of [n[0], n[e]])
    for (const c of [0, 1]) {
      const l = Dn(f[c]);
      r = ht(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const o = Ot(1 - ht(4 * t * lr)), i = ht(ht(s + r) / o), a = ht(ht(t * lr) * i);
  return {
    e: n.map((f) => [
      ht(Dn(f[0]) + a),
      ht(Dn(f[1]) + a)
    ]),
    Cplus: i
  };
}
function Mc(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function ur(n, t = 2) {
  const { e } = kc(n, t), s = n.length - 1, r = [0], o = [0];
  let i = !0;
  for (let g = 1; g <= s; g++) {
    const m = fn(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), x = fn(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), k = xt.absLo(m), y = xt.absHi(m), M = xt.absLo(x), p = xt.absHi(x), w = Math.max(0, Ot(Math.sqrt(Ot(Ot(k * k) + Ot(M * M))))), b = ht(Math.sqrt(ht(ht(y * y) + ht(p * p))));
    (!(w > 0) || !Number.isFinite(b)) && (i = !1), r.push(w), o.push(b);
  }
  const a = [0], f = [0];
  for (let g = 1; g <= s; g++)
    a.push(Ot(a[g - 1] + r[g])), f.push(ht(f[g - 1] + o[g]));
  const c = new Array(s + 1).fill(0), l = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    c[g] = Ot(c[g + 1] + r[g + 1]), l[g] = ht(l[g + 1] + o[g + 1]);
  const u = Mc(n), h = [], d = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      h.push([0, 0]), d.push(0);
      continue;
    }
    if (g === s) {
      h.push([1, 1]), d.push(0);
      continue;
    }
    const m = Math.max(0, Ot(a[g] / ht(a[g] + l[g]))), x = Math.min(1, ht(f[g] / Ot(f[g] + c[g])));
    h.push([m, x]), d.push(ht(Math.max(Math.abs(u[g] - m), Math.abs(u[g] - x))));
  }
  for (let g = 1; g <= s; g++) u[g] > u[g - 1] || (i = !1);
  return { I: h, E: d, r: u, e, ok: i };
}
const Je = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], hr = (n) => [n[0], [-n[1][1], -n[1][0]]];
function Sc(n, t, e, s) {
  const r = n.length - 1, o = (h, d, g, m) => [
    fn(h[g][0], h[m][0], d[g][0], d[m][0]),
    fn(h[g][1], h[m][1], d[g][1], d[m][1])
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
    const d = o(t, s, h, 0), g = o(n, e, h, 0), m = Je(d, f), x = Je(g, c);
    xt.has0(xt.sub(m[0], x[0])) && xt.has0(xt.sub(m[1], x[1])) || (l = !1);
    const k = Je(d, hr(f)), y = Je(hr(g), c);
    if (xt.has0(xt.sub(k[0], y[0])) && xt.has0(xt.sub(k[1], y[1])) || (u = !1), !l && !u) return !1;
  }
  return l || u;
}
function Ec(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const o = ur(n), i = ur(t);
  if (!o.ok || !i.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, f = 0, c = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(o.r[g] - i.r[g]) <= e || (a = !1), f = Math.max(f, o.E[g]), c = Math.max(c, i.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let g = 1; g <= r; g++) {
    if (o.I[g][1] < i.I[g][0] || i.I[g][1] < o.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const m = Math.min(ht(o.E[g] + i.E[g]), s);
    l.push(m);
    const x = ht(Math.abs(o.r[g] - i.r[g]));
    if (!(x <= e || x <= m))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!Sc(n, t, o.e, i.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const u = ht(f + c);
  let h = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const m = Math.max(o.I[g][1], i.I[g][1]), x = Math.min(o.I[g + 1][0], i.I[g + 1][0]);
    h = Math.min(h, Ot(x - m));
  }
  const d = Math.max(e, Math.min(u, s));
  if (!(h > ht(d + u))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let m = 1; m <= r; m++)
      if (g !== m && Math.abs(o.r[g] - i.r[m]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const _c = 256 * Number.EPSILON, to = 4, Ac = 1e-9;
function Ic(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function Tc(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function Fc(n, t, e = to) {
  const s = (o) => {
    let i = 0;
    for (let f = 1; f < o.length; f++)
      i += Math.sqrt(
        Math.pow(o[f][0] - o[f - 1][0], 2) + Math.pow(o[f][1] - o[f - 1][1], 2)
      );
    const a = Ic(Tc(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, r = _c + e * (s(n) + s(t));
  return Math.min(r, Ac);
}
function Nc(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), o = new Int32Array(t.length).fill(-1), i = n.length - 2, a = t.length - 2;
  if (i < 1 || a < 1) return { illstToMerc: r, mercToIllst: o };
  const f = (b, S) => Math.abs(t[S + 1][3] - n[b + 1][3]) <= e || s !== void 0 && b === S && s[b] === !0;
  let c = i, l = -1, u = a, h = -1;
  for (let b = 0; b < i; b++)
    for (let S = 0; S < a; S++)
      f(b, S) && (c = Math.min(c, b), l = Math.max(l, b), u = Math.min(u, S), h = Math.max(h, S));
  if (l < 0) return { illstToMerc: r, mercToIllst: o };
  const d = l - c + 1, g = h - u + 1, m = g + 1, x = new Int32Array((d + 1) * m), k = new Float64Array((d + 1) * m), y = new Uint8Array((d + 1) * m), M = (b, S, _, v) => b > _ || b === _ && S < v;
  for (let b = 1; b <= d; b++)
    for (let S = 1; S <= g; S++) {
      const _ = b * m + S, v = _ - m, A = _ - 1;
      let N = x[v], O = k[v], B = 0;
      M(x[A], k[A], N, O) && (N = x[A], O = k[A], B = 1);
      const T = c + b - 1, E = u + S - 1;
      if (f(T, E)) {
        const I = v - 1, R = x[I] + 1, C = k[I] + Math.abs(t[E + 1][3] - n[T + 1][3]);
        M(R, C, N, O) && (N = R, O = C, B = 2);
      }
      x[_] = N, k[_] = O, y[_] = B;
    }
  let p = d, w = g;
  for (; p > 0 && w > 0; ) {
    const b = y[p * m + w];
    if (b === 2) {
      const S = c + p - 1 + 1, _ = u + w - 1 + 1;
      r[S] = _, o[_] = S, p--, w--;
    } else b === 0 ? p-- : w--;
  }
  return { illstToMerc: r, mercToIllst: o };
}
function eo(n, t, e, s = to) {
  const r = Hn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const o = Fc(n, t, s);
  let i;
  e === "perPoint" && Ec(n, t, o).ok && (i = n.map(() => !0));
  const a = [n, t].map((d) => {
    const g = d.map((x, k, y) => {
      if (k === 0) return 0;
      const M = y[k - 1];
      return Math.sqrt(
        Math.pow(x[0] - M[0], 2) + Math.pow(x[1] - M[1], 2)
      );
    }), m = g.reduce((x, k, y) => y === 0 ? [0] : (x.push(x[y - 1] + k), x), []);
    return m.map((x, k, y) => {
      const M = x / y[y.length - 1];
      return [d[k], g[k], m[k], M];
    });
  }), { illstToMerc: f, mercToIllst: c } = Nc(a[0], a[1], o, i), l = [f, c], u = (d, g) => {
    for (let m = 1; m < g.length - 1; m++)
      if (Math.abs(g[m][3] - d) <= o) return !0;
    return !1;
  }, h = [];
  return a.forEach((d, g) => {
    const m = a[g ? 0 : 1];
    d.forEach((x, k) => {
      if (k === 0 || k === d.length - 1) return;
      const y = x[0], M = x[3], p = l[g][k];
      if (p >= 0) {
        g === 0 && h.push([y, m[p][0], M]);
        return;
      }
      if (!u(M, m))
        for (let w = 0; w < m.length - 1; w++) {
          const b = m[w], S = m[w + 1], _ = b[3], v = S[3];
          if (_ < M && v > M) {
            const A = (M - _) / (v - _), N = [
              (S[0][0] - b[0][0]) * A + b[0][0],
              (S[0][1] - b[0][1]) * A + b[0][1]
            ];
            h.push(
              g === 0 ? [y, N, M] : [N, y, M]
            );
            return;
          }
        }
    });
  }), h.sort((d, g) => d[2] - g[2]);
}
const no = /* @__PURE__ */ new WeakSet();
function Oc(n) {
  no.add(n);
}
function so(n) {
  return n !== void 0 && no.has(n);
}
const Rc = 5e-3, Bc = 0.999, dr = 1e-9, Cc = (n, t) => {
  const e = Et(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function gr(n, t) {
  const e = an(n, t), s = Cc(n, t) - e * 10;
  return s < dr ? [e, (e + 35) % 36] : s > 10 - dr ? [e, (e + 1) % 36] : [e];
}
function pr(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], o = n[(s + 1) % n.length], i = Math.sign(ct(r[0], r[1], o[0], o[1], t[0], t[1]));
    if (i === 0) return !1;
    if (e === 0) e = i;
    else if (i !== e) return !1;
  }
  return e !== 0;
}
class ns {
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
        for (const d of gr(u, this.centroid.forw))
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
    return e.every((r) => s.has(r)) ? new ns(t) : null;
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
        if (this.hullVertices.has(c) || this.binHolders.has(c) || !(this.ringRatio(u) < Bc) || f.gcp && (l[0] === s.minx || l[0] === s.maxx || l[1] === s.miny || l[1] === s.maxy))
          return;
        f.counted && (r -= l[0], o -= l[1], i--);
      }
      if (f.to) {
        const { forw: c, bakw: l } = f.to;
        if (!pr(this.hull.forw, c) || !pr(this.hull.bakw, l) || f.gcp && !(c[0] > s.minx && c[0] < s.maxx && c[1] > s.miny && c[1] < s.maxy))
          return;
        const u = this.forwDistance(c);
        if (u > 0) {
          for (const h of gr(c, this.centroid.forw))
            if (!(u < this.binMax[h])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        f.counted && (r += c[0], o += c[1], i++);
      }
    }
    if (!(i === 0 || !(Math.hypot(
      r / i - this.mean0[0],
      o / i - this.mean0[1]
    ) <= Rc * this.diagonal)))
      return { sum: [r, o], count: i };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Pc = 1e-6;
function mr(n, t) {
  const e = (r, o) => Math.hypot(r[0] - o[0], r[1] - o[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [o, i, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (c) => e(o[c], i[c]) <= Pc * Math.max(e(o[c], a[c]), e(i[c], a[c]))
    ) && s.push(Dc(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const Dc = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, wr = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Lc = 1024 * 2 ** -51, $c = 1024 * Number.EPSILON;
function Vc(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= Lc + $c * Math.max(Math.abs(n), Math.abs(t));
}
class zc {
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
    return this.bandStats === void 0 && (this.bandStats = ns.of(this)), this.bandStats;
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
      const [o, i] = Tr(e, r);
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
      for (const o of mr(s, r)) e.add(o);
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
        if (!(o && mr(e, s).some((i) => o.has(i))))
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
        Vc(a, i[f]) || s++;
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
function br(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, o = n.points, i = n.edgeNodes ?? [], a = n.vertices_points ?? [], f = o.length, c = (w) => {
    if (typeof w == "number") return o[w];
    const b = Number(w.slice(1));
    return w.startsWith("e") ? i[b] : w.startsWith("b") ? a[b] : void 0;
  };
  let l = 0, u = 0;
  for (const w of n.tins_points[0]) {
    const [b, S, _] = w.map(c);
    if (!b || !S || !_) return { reason: "inconsistent" };
    const v = wr(b[0], S[0], _[0]);
    u += v, l += v * wr(b[1], S[1], _[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const h = new gn(r, u < 0 ? -1 : 1), d = new zc(h, {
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
  o.forEach(([w, b], S) => {
    const _ = e.points?.[S] ?? S, v = h.addVertex({ kind: "gcp", id: _ }, w, b);
    d.gcps.push(v), d.pointVertex.set(_, v), g.set(S, v);
  });
  const m = n.edges ?? [];
  if (d.edges = m.map(
    ([w, b, [S, _]], v) => ({
      id: e.edges?.[v] ?? v,
      start: g.get(S),
      end: g.get(_),
      forwNodes: w.map(pt),
      bakwNodes: b.map(pt),
      nodes: []
    })
  ), d.edges.some(({ start: w, end: b }) => w === void 0 || b === void 0))
    return { reason: "inconsistent" };
  const x = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, b] of t)
      b >= f ? x.has(b - f) || x.set(b - f, w) : w++;
    if (w !== d.edges.length) return { reason: "inconsistent" };
  }
  i.forEach(([w, b], S) => {
    const _ = x.get(S);
    let v;
    if (_ !== void 0) {
      const A = d.edges[_];
      v = h.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        w,
        b,
        [cn(A.id)]
      ), A.nodes.push(v);
    } else
      v = h.addVertex(
        { kind: "supplement", key: `s${d.nextSupplement++}` },
        w,
        b
      );
    g.set(`e${S}`, v);
  });
  for (const w of d.edges) {
    const b = cn(w.id);
    h.vertices.get(w.start).groups.push(b), h.vertices.get(w.end).groups.push(b);
  }
  a.forEach(([w, b], S) => {
    const _ = h.addVertex({ kind: "boundary", order: S }, w, b, [
      re
    ]);
    d.ring.push(_), g.set(`b${S}`, _);
  });
  const k = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < i.length; w++) {
    if (x.has(w)) continue;
    const b = k.get(w), S = b?.edge.map((_) => g.get(_));
    if (!b || !S || S.some((_) => _ === void 0))
      return { reason: "inconsistent" };
    if (b.anchor !== void 0 && g.get(b.anchor) === void 0)
      return { reason: "inconsistent" };
    d.supplements.push({
      vertex: g.get(`e${w}`),
      kind: b.kind,
      edge: S,
      ...b.anchor === void 0 ? {} : { anchor: g.get(b.anchor) }
    });
  }
  if (n.centroid_point)
    d.centroid = {
      forw: pt(n.centroid_point[0]),
      bakw: pt(n.centroid_point[1])
    };
  else if (s !== "worldFile") return { reason: "inconsistent" };
  for (const w of n.tins_points[0]) {
    const [b, S, _] = w.map((v) => g.get(v));
    h.addTriangle(b, S, _);
  }
  const y = (w) => w < f ? g.get(w) : g.get(`e${w - f}`);
  for (const [w, b] of t) {
    const S = y(w), _ = y(b);
    if (S === void 0 || _ === void 0) return { reason: "inconsistent" };
    h.setFlag(S, _, Vt);
  }
  const M = [...d.gcps, ...d.nodeOrder()], p = ue(
    M.map((w) => h.vertices.get(w).forw)
  );
  for (const [w, b] of p)
    h.hasEdge(M[w], M[b]) && h.setFlag(M[w], M[b], Lt);
  return h.boundarySimple = h.computeBoundarySimple(), { model: d };
}
const Uc = 3, mt = (n) => ({ ok: !1, reason: n }), ro = { overlap: 0, forbidden: 0, polish: 0 }, vr = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), ln = (n, t) => n[0] === t[0] && n[1] === t[1];
function pn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const f = n.positive(a);
    return f !== void 0 && f.every((c, l) => vr(s(c), s(f[(l + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const f = n.positive(i);
    if (!f) break;
    let c, l = !1;
    for (let u = 0; u < 3 && c === void 0; u++) {
      const h = f[u], d = f[(u + 1) % 3];
      vr(s(h), s(d), t) >= 0 || (l = !0, c = n.byEdge.get(at(h, d)).find((g) => g !== i));
    }
    if (!l) return { triangle: i, path: o };
    if (c === void 0) break;
    i = c, o.push(i);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function oo(n, t, e) {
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
          ) * Wr > 0 && (r.add(l), o.push(l));
        }
    }
  }
  return r;
}
function yr(n, t, e, s) {
  const r = pn(n, t, s);
  if (!r) return;
  const o = (c) => n.vertices.get(c).forw, i = (c) => {
    const l = n.triangles.get(c);
    for (let u = 0; u < 3; u++) {
      const h = o(l[u]), d = o(l[(u + 1) % 3]);
      if (nn(t[0], t[1], e[0], e[1], h[0], h[1], d[0], d[1]))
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
function mn(n, t, e) {
  if (e?.force) return () => n.resetBand();
  const s = n.band(), r = s?.keeps(n, t);
  if (!(!s || !r))
    return () => s.commit(r);
}
function wn(n, t, e, s) {
  let r = t, o;
  for (let i = 0; i <= Uc; i++) {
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
function bn(n, t, e, s) {
  const { mesh: r } = n, o = (p) => e && p === e.vertex ? e : r.vertices.get(p), i = /* @__PURE__ */ new Set(), a = [], f = [], c = [], l = r.triangles.keys().next().value;
  if (l === void 0) return mt("unsupported");
  if (e) {
    const p = r.star(e.vertex);
    if (p.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const b of p) i.add(b);
    const w = r.vertices.get(e.vertex);
    if (!ln(e.forw, w.forw)) {
      const b = pn(r, e.forw, p.values().next().value);
      if (!b) return mt("pointOutside");
      if (r.triangles.get(b.triangle).some((S) => S !== e.vertex && ln(r.vertices.get(S).forw, e.forw)))
        return mt("duplicate");
      if (!p.has(b.triangle)) {
        for (const S of b.path) i.add(S);
        for (const S of oo(r, e.forw, b.triangle)) i.add(S);
      }
    }
  }
  if (e) {
    const p = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (p.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const b = w.start === e.vertex ? w.end : w.start, S = yr(r, r.vertices.get(b).forw, e.forw, l);
      if (!S) return mt("pointOutside");
      for (const _ of S) i.add(_);
    }
  }
  const u = [];
  for (const p of t) {
    const { edge: w } = p;
    if (!p.fresh) {
      const N = [w.start, ...w.nodes, w.end];
      for (let O = 0; O + 1 < N.length; O++) c.push([N[O], N[O + 1]]);
      if (w.nodes.length === 0)
        for (const O of r.byEdge.get(at(w.start, w.end)) ?? []) i.add(O);
      for (const O of w.nodes) {
        if (n.supplements.some((B) => B.edge.includes(O) || B.anchor === O))
          return mt("unsupported");
        for (const B of r.byVertex.get(O)) i.add(B);
        f.push(O), a.push({ vertex: O, gcp: !1, counted: !0 });
      }
    }
    if (p.drop) continue;
    const b = o(w.start), S = o(w.end), _ = p.forwNodes.length > 0 || p.bakwNodes.length > 0, v = _ ? eo(
      [b.forw, ...p.forwNodes, S.forw],
      [b.bakw, ...p.bakwNodes, S.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      so(n) ? "legacy" : "perPoint"
    ).map(([N, O]) => [N, O]) : [];
    if (_ && v.length === 0) return mt("unsupported");
    p.forwNodes = p.forwNodes.map(pt), p.bakwNodes = p.bakwNodes.map(pt), u.push({ spec: p, nodes: v });
    for (const [N, O] of v)
      a.push({ to: { forw: N, bakw: O }, gcp: !1, counted: !0 });
    const A = [b.forw, ...v.map(([N]) => N), S.forw];
    for (let N = 0; N + 1 < A.length; N++) {
      const O = yr(r, A[N], A[N + 1], l);
      if (!O) return mt("pointOutside");
      for (const B of O) i.add(B);
    }
  }
  if (c.length > 0) {
    const p = new Set(t.map((b) => b.edge)), w = /* @__PURE__ */ new Set();
    for (const b of n.edges) {
      if (p.has(b)) continue;
      const S = [b.start, ...b.nodes, b.end];
      for (let _ = 0; _ + 1 < S.length; _++) w.add(at(S[_], S[_ + 1]));
    }
    for (let b = c.length - 1; b >= 0; b--)
      w.has(at(c[b][0], c[b][1])) && c.splice(b, 1);
  }
  const h = mn(n, a, s);
  if (!h) return mt("unsupported");
  const d = f.map((p) => r.vertices.get(p).ref), g = [], m = [], x = [], k = /* @__PURE__ */ new Map();
  for (const { spec: p, nodes: w } of u) {
    const { edge: b } = p, S = cn(b.id);
    if (p.fresh)
      for (const A of [b.start, b.end]) {
        const { groups: N } = r.vertices.get(A);
        N.includes(S) || (N.push(S), x.push({ vertex: A, group: S }));
      }
    const _ = w.map(
      ([A, N], O) => r.addVertex({ kind: "edgeNode", edge: b.id, order: O }, A, N, [S])
    );
    g.push(..._), k.set(p, _);
    const v = [b.start, ..._, b.end];
    for (let A = 0; A + 1 < v.length; A++)
      m.push([v[A], v[A + 1], Vt]);
  }
  const y = {
    added: g,
    removed: d,
    moved: e ? [e.vertex] : []
  };
  let M;
  if (i.size === 0)
    if (!m.every(([p, w]) => r.hasEdge(p, w)))
      M = mt("constraint");
    else {
      for (const [p, w] of c) r.clearFlag(p, w, Vt);
      for (const [p, w, b] of m) r.setFlag(p, w, b);
      r.revision++, M = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: ro, vertices: y };
    }
  else
    M = wn(
      r,
      i,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: g,
        remove: f,
        release: c,
        constrain: m
      },
      y
    );
  if (!M.ok) {
    for (const p of g) r.dropVertex(p);
    for (const { vertex: p, group: w } of x) {
      const { groups: b } = r.vertices.get(p);
      b.splice(b.indexOf(w), 1);
    }
    return M;
  }
  h();
  for (const p of t) {
    const { edge: w } = p;
    if (p.drop) {
      const b = cn(w.id);
      for (const S of [w.start, w.end]) {
        const { groups: _ } = r.vertices.get(S), v = _.indexOf(b);
        v !== -1 && _.splice(v, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = k.get(p), w.forwNodes = p.forwNodes, w.bakwNodes = p.bakwNodes;
  }
  return M;
}
function Xc(n, t, e, s) {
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
  if (l.length === 0 && ln(a, i.forw)) {
    const u = mn(
      n,
      [{ vertex: o, to: { forw: a, bakw: f }, gcp: !0, counted: !0 }],
      s
    );
    if (!u) return mt("unsupported");
    const h = r.star(o);
    if (h.size === 0) return mt("unsupported");
    const d = (m) => m === o ? { ...i, bakw: f } : r.vertices.get(m);
    if ([...h].every((m) => {
      const [x, k, y] = r.triangles.get(m);
      return r.okNew(x, k, y, d);
    }))
      return r.relocate(o, a, f), u(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: h.size,
        flips: ro,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return bn(n, l, { vertex: o, forw: a, bakw: f }, s);
}
function qc(n, t, e, s, r, o) {
  const { mesh: i } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = i.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const f = mn(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    o
  );
  if (!f) return mt("unsupported");
  const c = pn(i, e, a);
  if (!c) return mt("pointOutside");
  if (i.triangles.get(c.triangle).some((d) => ln(i.vertices.get(d).forw, e)))
    return mt("duplicate");
  const u = i.addVertex({ kind: "gcp", id: t }, e, s), h = wn(
    i,
    oo(i, e, c.triangle),
    { add: [u] },
    { added: [u], removed: [], moved: [] }
  );
  return h.ok ? (f(), n.gcps.splice(r ?? n.gcps.length, 0, u), n.pointVertex.set(t, u), h) : (i.dropVertex(u), h);
}
function Yc(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((c) => c.start === r || c.end === r) || n.supplements.some(
    (c) => c.edge.includes(r) || c.anchor === r
  ))
    return mt("unsupported");
  const o = mn(
    n,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!o) return mt("unsupported");
  const i = s.star(r);
  if (i.size === 0) return mt("unsupported");
  const a = s.vertices.get(r).ref, f = wn(
    s,
    i,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return f.ok && (o(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), f;
}
function jc(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  const o = new Set(
    n.supplements.filter((a) => a.edge.includes(s) || a.anchor === s).map((a) => a.vertex)
  ), i = (a) => a.edge.some((f) => o.has(f)) || a.anchor !== void 0 && o.has(a.anchor);
  if (n.supplements.some((a) => !o.has(a.vertex) && i(a)))
    return [mt("unsupported")];
  for (const a of [...n.supplements]) {
    if (!a.edge.includes(s) && a.anchor !== s) continue;
    const f = e.star(a.vertex), c = e.vertices.get(a.vertex).ref, l = wn(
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
function Wc(n, t, e, s, r = [], o = [], i, a) {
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
  }, u = bn(
    n,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: r, bakwNodes: o }],
    void 0,
    a
  );
  return u.ok && n.edges.splice(i ?? n.edges.length, 0, l), u;
}
function Gc(n, t, e) {
  const s = n.edges.find((o) => o.id === t);
  if (!s) return mt("unknownEdge");
  const r = bn(
    n,
    [{ edge: s, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && n.edges.splice(n.edges.indexOf(s), 1), r;
}
function Hc(n, t, e, s, r) {
  const o = n.edges.find((i) => i.id === t);
  return o ? bn(
    n,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function Kc(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = ($) => e.vertices.get($), o = new Set(n.supplements.map(({ vertex: $ }) => $)), i = [...n.gcps, ...n.nodeOrder()], a = i.filter(($) => !o.has($));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let f = 0, c = 0;
  for (const $ of a)
    f += r($).forw[0], c += r($).forw[1];
  const l = [f / a.length, c / a.length], u = e.triangles.keys().next().value, h = u === void 0 ? void 0 : pn(e, l, u);
  if (!h) return { ok: !1, reason: "bandFailed" };
  const [d, g, m] = e.triangles.get(h.triangle).map(r), x = (g.forw[0] - d.forw[0]) * (m.forw[1] - d.forw[1]) - (m.forw[0] - d.forw[0]) * (g.forw[1] - d.forw[1]);
  if (x === 0) return { ok: !1, reason: "bandFailed" };
  const k = ((l[0] - d.forw[0]) * (m.forw[1] - d.forw[1]) - (m.forw[0] - d.forw[0]) * (l[1] - d.forw[1])) / x, y = ((g.forw[0] - d.forw[0]) * (l[1] - d.forw[1]) - (l[0] - d.forw[0]) * (g.forw[1] - d.forw[1])) / x, M = {
    forw: l,
    bakw: [
      d.bakw[0] + k * (g.bakw[0] - d.bakw[0]) + y * (m.bakw[0] - d.bakw[0]),
      d.bakw[1] + k * (g.bakw[1] - d.bakw[1]) + y * (m.bakw[1] - d.bakw[1])
    ]
  }, p = n.centroid?.forw ?? l, w = {};
  for (const $ of ["forw", "bakw"])
    for (const [q] of ue(a.map((U) => r(U)[$]))) {
      const U = r(a[q]);
      w[`${U.forw[0]}:${U.forw[1]}`] = { forw: U.forw, bakw: U.bakw };
    }
  const b = n.gcps.map(($) => r($).forw[0]), S = n.gcps.map(($) => r($).forw[1]), _ = Math.min(...b), v = Math.max(...b), A = Math.min(...S), N = Math.max(...S), O = {
    convexBuf: w,
    centroid: M,
    allGcps: i.map(($) => ({ forw: r($).forw, bakw: r($).bakw })),
    minx: _,
    maxx: v,
    miny: A,
    maxy: N
  }, B = s ? ($) => Lr($, s) : t === "birdeye" ? Dr : Pr, T = new Set(n.ring.map(($) => an(r($).forw, p))), E = /* @__PURE__ */ new Set();
  for (let $ = 0; $ < 36; $++) T.has($) || E.add($);
  const I = n.ring.length <= 4 ? { cornersOnly: !0 } : E.size > 0 && n.ring.length < 36 ? { skipBins: E } : void 0, R = I ? [I, void 0] : [void 0], C = ue(i.map(($) => r($).forw)), V = n.ring.map(($) => r($).ref), F = v - _, D = N - A;
  let L = "bandFailed";
  for (const $ of R) for (const q of Kn) {
    const U = B(
      {
        ...O,
        ...$ ? { ring: $ } : {},
        minx: _ - q * F,
        maxx: v + q * F,
        miny: A - q * D,
        maxy: N + q * D
      },
      !0
    );
    if (U.length < 4 || !U.every(({ bakw: G }) => G.every(Number.isFinite)) || !s && (!ye(U.map((G) => G.forw), M.forw, -1) || !ye(U.map((G) => G.bakw), M.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: n.ring }, X = Hr(Y, { vertices: U, hull: C });
    if (!X.ok) {
      if (X.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      L = "bandFailed";
      continue;
    }
    return n.ring = Y.ring, s || (n.centroid = M), n.resetBand(), {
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
const un = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Qc(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), o = n.edges.map(
    ([d, g, [m, x]]) => ({ forwNodes: d, bakwNodes: g, start: n.pointIds[m], end: n.pointIds[x] })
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
    const m = Hn(d.length, g.length);
    if (m) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${m}）`);
  };
  for (const d of t)
    switch (d.type) {
      case "addPoint": {
        if (!Number.isInteger(d.id) || r.includes(d.id))
          throw new Error(`applyEdits: 対応点の id ${d.id} は使えません`);
        l(d.forw, d.bakw);
        const g = c(d.position, s.length);
        s.splice(g, 0, [d.forw, un(d.bakw, e)]), r.splice(g, 0, d.id);
        break;
      }
      case "removePoint": {
        const g = a(d.id);
        if (o.some((m) => m.start === d.id || m.end === d.id))
          throw new Error(`applyEdits: 対応点 ${d.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(d.id);
        d.forw && l(d.forw), d.bakw && l(d.bakw), s[g] = [
          d.forw ?? s[g][0],
          d.bakw ? un(d.bakw, e) : s[g][1]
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
const xr = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function kr(n, t, e, s, r = !1) {
  const { mesh: o } = n, i = [...o.bad].sort((v, A) => v - A), a = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), c = (v) => JSON.stringify(v), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), d = (v, A) => {
    switch (v.type) {
      case "addPoint":
        return qc(n, v.id, v.forw, un(v.bakw, e), v.position, A);
      case "removePoint":
        return Yc(n, v.id, A);
      case "movePoint":
        return Xc(
          n,
          v.id,
          { forw: v.forw, bakw: v.bakw ? un(v.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return Wc(n, v.id, v.start, v.end, v.forwNodes, v.bakwNodes, v.position, A);
      case "removeEdge":
        return Gc(n, v.id, A);
      case "replaceEdgeNodes":
        return Hc(n, v.id, v.forwNodes, v.bakwNodes, A);
    }
  };
  let g = r && s !== void 0, m = !1;
  const x = (v) => {
    for (const A of v.removed)
      f.delete(A) || a.add(A);
    for (const A of v.added) f.add(A);
    for (const A of v.vertices.removed) l.set(c(A), A);
    for (const A of v.vertices.added) u.add(A);
    for (const A of v.vertices.moved) h.add(A);
  };
  for (const v of t) {
    let A = d(v);
    if (!A.ok && A.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (v.type === "removePoint")
        for (const N of jc(n, v.id)) {
          if (!N.ok) return { ok: !1, reason: xr(N.reason) };
          x(N), m = !0, g = !0;
        }
      A = d(v, { force: !0 }), A.ok && (g = !0);
    }
    if (!A.ok) return { ok: !1, reason: xr(A.reason) };
    x(A);
  }
  if (g) {
    const v = Kc(n, s.vertexMode);
    if (!v.ok) return { ok: !1, reason: v.reason };
    for (const A of v.removed)
      f.delete(A) || a.add(A);
    for (const A of v.added) f.add(A);
    for (const A of v.removedVertices) l.set(c(A), A);
    for (const A of v.addedVertices) u.add(A);
  }
  const k = /* @__PURE__ */ new Map(), y = [];
  for (const v of h) {
    const A = o.vertices.get(v);
    A && !u.has(v) && k.set(c(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const v of u) {
    const A = o.vertices.get(v);
    if (!A) continue;
    const N = c(A.ref), O = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    l.delete(N) ? k.set(N, O) : y.push(O);
  }
  const M = /* @__PURE__ */ new Set();
  for (const v of l.keys())
    k.has(v) && M.add(v);
  for (const v of M) l.delete(v);
  let p;
  const w = (v) => {
    p = p ? [Math.min(p[0], v[0]), Math.min(p[1], v[1]), Math.max(p[2], v[0]), Math.max(p[3], v[1])] : [v[0], v[1], v[0], v[1]];
  }, b = [];
  for (const v of f) {
    const A = o.triangles.get(v);
    if (!A) continue;
    const N = A.map((O) => {
      const B = o.vertices.get(O);
      return w(B.forw), B.ref;
    });
    b.push({ id: v, vertices: N });
  }
  for (const { forw: v } of k.values()) w(v);
  const S = [...o.bad].sort((v, A) => v - A), _ = S.length !== i.length || S.some((v, A) => v !== i[A]);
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
      ...m ? { supplementPairs: n.supplementPairs() } : {},
      ...k.size > 0 ? { movedVertices: [...k.values()] } : {},
      ...l.size > 0 ? { removedVertices: [...l.values()] } : {},
      ...y.length > 0 ? { addedVertices: y } : {},
      removedTriangles: [...a],
      addedTriangles: b,
      ..._ ? { badTriangles: S } : {},
      ...p ? { dirtyBounds: p } : {}
    }
  };
}
const Mr = 2.00704, Sr = 3.00001, Jc = 12, Zc = 4, Er = 1, _r = 4, tf = 8, ef = 24;
function nf(n) {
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
const Ar = /* @__PURE__ */ Symbol("supplement pairs out of budget"), sf = 32, Ir = 1e-6, rf = 24;
class rt extends rs {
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
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Qc(this.currentInputs(), t, s);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((f) => Ze(f[0], a)))
        o = "unsupported";
      else {
        const f = kr(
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
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === rt.STATUS_LOOSE ? [] : er(this.tins.forw.features);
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
      io(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Mr : Sr;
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
    this.syncFromMesh(), this.edges = os(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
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
    i.push(t[0]), this.boundsPolygon = ve([i]), this.xy = [e, r], this.wh = [s - e, o - r], this.vertexMode = rt.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Mr : Sr, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, m], x) => {
      const [k, y] = this.points[x];
      return g[0] === k[0] && g[1] === k[1] && m[0] === y[0] && (r ? -1 * m[1] : m[1]) === y[1];
    })) || e?.edges && JSON.stringify(os(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const o = this.edgeNodes ?? [], i = (d) => {
      const g = d.edgeNodes;
      return g.length + this.supplementRecords.length === o.length && g.every((x, k) => x.every((y, M) => y[0] === o[k][M][0] && y[1] === o[k][M][1])) ? d.edges : void 0;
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
    const c = br(t, a);
    if (!("model" in c)) return s(c.reason);
    const { model: l } = c, u = l.mesh.audit();
    if (u.nonManifoldEdges > 0 || u.orphanVertices > 0 || !u.indexMatches) return s("inconsistent");
    if (u.bad.length > 0 || u.forwFolds > 0) return s("notStrict");
    if (!u.boundarySimple) return s("boundary");
    if (u.missingRequired > 0) return s("requiredEdge");
    if (u.forbiddenBoundary > 0) return s("forbidden");
    const h = t.vertices_params;
    return l.verticesParamsMismatch(h) > 0 ? s("verticesParams") : l.worldFileMismatches() > 0 ? s("inconsistent") : (l.markLegacyNeedles(), this.mesh = l, this.meshFailure = void 0, f && Oc(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = kr(this.mesh, [], this.yaxisMode === rt.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    const i = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new rs();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(i)));
      let f = 0, c = 0;
      const l = i.yaxisMode === rt.YAXIS_FOLLOW;
      for (const [u, h] of i.points) {
        const d = l ? [h[0], -1 * h[1]] : h, g = a.transform(u, !1), m = a.transform(d, !0);
        f = Math.max(f, g ? Math.hypot(g[0] - d[0], g[1] - d[1]) : 1 / 0), c = Math.max(c, m ? Math.hypot(m[0] - u[0], m[1] - u[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: f, backward: c };
    } catch {
    }
    for (const f of ["forw", "bakw"]) {
      const c = [...r.triangles.values()].map((l) => {
        const u = l.map((h) => r.vertices.get(h)[f]);
        return [...u, u[0]];
      });
      e.sweepKinks += en(c, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Ir && e.gcpRoundTrip.backward <= Ir || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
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
  calculateStrictTin(t = Ys) {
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
    this.tins.bakw = vt(t);
    const e = {};
    this.tins.forw.features.forEach((r, o) => {
      const i = this.tins.bakw.features[o];
      Yr(e, { forw: r, bakw: i });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    Oa(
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
      return en(r, t);
    });
    e[0].length === 0 && e[1].length === 0 ? (this.strict_status = rt.STATUS_STRICT, delete this.kinks) : (this.strict_status = rt.STATUS_ERROR, this.kinks = {
      forw: vt(e[0]),
      bakw: vt(e[1])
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
    const e = er(this.tins?.forw?.features ?? []);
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
    const t = ["a", "b", "c"], e = (p) => p.map(String).sort().join("|"), s = this.tins.forw.features, r = s.map((p) => {
      const w = p.geometry.coordinates[0];
      return {
        ids: t.map((b) => p.properties[b].index),
        paper: [w[0], w[1], w[2]],
        geo: t.map((b) => p.properties[b].geom)
      };
    }), o = this.pointsSet.forw.features, i = (p) => o[p].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([p, w]) => $a(i(p), i(w)))
    ), f = (this.edgeNodes ?? []).length, c = Va(r, a, f);
    if (!c) return;
    const l = new Set(c.triangles.map(({ ids: p }) => e(p))), u = (p) => l.has(e(t.map((w) => p.properties[w].index))), h = new Set(r), d = c.triangles.filter((p) => !h.has(p)).map(
      (p) => ve([[...p.paper, p.paper[0]]], {
        a: { geom: p.geo[0], index: p.ids[0] },
        b: { geom: p.geo[1], index: p.ids[1] },
        c: { geom: p.geo[2], index: p.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((p) => ge(p));
    this.tins = {
      forw: vt([...s.filter(u), ...d]),
      bakw: vt([...g.filter(u), ...d.map((p) => ge(p))])
    };
    const m = [], x = [], k = [];
    this.edgeNodes ??= [];
    for (const { id: p, paper: w, geo: b, edge: S, anchor: _ } of c.added) {
      const v = Yt(w, b, p);
      m.push(v), x.push(ne(v)), k.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: S, anchor: _ }), this.edgeNodes.push([w, b]);
    }
    const y = (p) => String(p.properties.target.index).startsWith("b"), M = (p, w) => {
      const b = p.findIndex(y), S = b < 0 ? p.length : b;
      return vt([...p.slice(0, S), ...w, ...p.slice(S)]);
    };
    this.pointsSet = {
      forw: M(this.pointsSet.forw.features, m),
      bakw: M(this.pointsSet.bakw.features, x),
      edges: this.pointsSet.edges
    }, this.supplementRecords = [...this.supplementRecords, ...k], this.addIndexedTin();
  }
  /**
   * 点群セットを生成します。
   * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   *
   * 中継点の突き合わせは、この網が旧方式でしか再現できない（`restoreMesh` で旧方式だけが一致した）と
   * 覚えている間は旧方式、それ以外は新方式（既定）を使う。
   */
  generatePointsSet() {
    const t = this.buildPointsSet(so(this.mesh) ? "legacy" : "perPoint");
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
      of(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const f = this.points[a][0], c = this.points[a][1], l = Yt(f, c, a);
      e.forw.push(l), e.bakw.push(ne(l));
    }
    const s = [], r = [];
    let o = 0;
    const i = this.edges ?? [];
    for (let a = 0; a < i.length; a++)
      cf(i[a][2], this.points.length, a), af(i[a], a);
    for (let a = 0; a < i.length; a++) {
      const f = i[a][2], c = Object.assign([], i[a][0]), l = Object.assign([], i[a][1]);
      if (c.length === 0 && l.length === 0) {
        s.push(f);
        continue;
      }
      c.unshift(this.points[f[0]][0]), c.push(this.points[f[1]][0]), l.unshift(this.points[f[0]][1]), l.push(this.points[f[1]][1]), eo(c, l, t).forEach((u, h, d) => {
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
    if (!this.points.reduce((f, c) => f && (o ? Ze(c[0], o) : c[0][0] >= t && c[0][0] <= e && c[0][1] >= s && c[0][1] <= r), !0))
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
    const t = Bn(
      this.pointsSet.forw.features,
      this.tins.forw,
      this.pointsSet.edges,
      this.points.length,
      -1
    );
    if (!t) return !1;
    const e = oc(t.mesh, xe);
    if (!e) return !1;
    const s = this.captureBuild(), r = De(Gr(t, e.triangles));
    return this.tins = { forw: r, bakw: vt(r.features.map((o) => ge(o))) }, this.detectStrictKinks(1), !this.isStrict() || this.hasCollapsedTriangles() ? (this.restoreBuild(s), !1) : (this.addIndexedTin(), this.lastFlipSearch = { flips: e.flips, round: e.round, smoothed: e.smoothed }, !0);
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
      const t = br(this.getCompiled(), this.pointsSet.edges, {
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
          (q) => Ze(q[0], L)
        )) throw "SOME POINTS OUTSIDE";
      }
      o = this.generatePointsSet(), { minx: i, maxx: a, miny: f, maxy: c } = this.computeGcpBbox();
    } else {
      const L = this.validateAndPrepareInputs();
      o = L.pointsSet, i = L.minx, a = L.maxx, f = L.miny, c = L.maxy;
    }
    const l = {
      forw: vt([...o.forw]),
      bakw: vt([...o.bakw])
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
    const d = { forw: u, bakw: h }, g = Do(l.forw), m = Ss(l.forw);
    if (!m) throw "TOO LINEAR2";
    const x = {}, k = m.geometry.coordinates[0];
    let y;
    try {
      y = k.map((L) => ({
        forw: L,
        bakw: Ln(le(L), u)
      })), y.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const M = Ss(l.bakw);
    if (!M) throw "TOO LINEAR2";
    const p = M.geometry.coordinates[0];
    try {
      y = p.map((L) => ({
        bakw: L,
        forw: Ln(le(L), h)
      })), y.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const w = {
      forw: g.geometry.coordinates,
      bakw: Ln(g, u)
    }, b = Yt(w.forw, w.bakw, "c");
    this.centroid = {
      forw: b,
      bakw: ne(b)
    };
    const S = [
      ...this.points.map((L) => ({ forw: L[0], bakw: L[1] })),
      ...(this.edgeNodes ?? []).map((L) => ({ forw: L[0], bakw: L[1] }))
    ], _ = {
      convexBuf: x,
      centroid: w,
      allGcps: S,
      minx: i,
      maxx: a,
      miny: f,
      maxy: c,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, v = e === rt.MODE_STRICT || e === rt.MODE_AUTO, A = (L, $, q) => {
      if (!v || this.isStrict() || !L.boundary) return { result: L };
      const U = () => ({
        build: this.captureBuild(),
        raw: [o.forw.slice(), o.bakw.slice()],
        gcps: S.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), Y = (P) => {
        o.forw.splice(0, o.forw.length, ...P.raw[0]), o.bakw.splice(0, o.bakw.length, ...P.raw[1]), S.splice(0, S.length, ...P.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...P.edgeNodes), this.restoreBuild(P.build), this.supplementRecords = P.supplementRecords, this.lastSupplementDiagnostics = P.supplementDiagnostics;
      }, X = U(), G = this.attemptTotal, K = () => this.attemptTotal - G, Q = (P, z) => {
        const j = z.map(([et]) => et), st = z.map(([, et]) => et);
        return (P[0] === Math.min(...j) || P[0] === Math.max(...j)) && (P[1] === Math.min(...st) || P[1] === Math.max(...st));
      }, Z = (P) => {
        o.forw.splice(0, o.forw.length, ...X.raw[0]), o.bakw.splice(0, o.bakw.length, ...X.raw[1]), S.splice(0, S.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const z = q(P);
        return { built: z, strict: z.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), J = L.boundary.vertices.map(({ forw: P }) => P), it = new Set(
        J.filter((P) => !Q(P, J)).map((P) => an(P, w.forw))
      );
      try {
        let P = L;
        for (let z = 0; z < Zc && !(K() + $ >= _r * $); z++) {
          const j = P.boundary.vertices.map(({ forw: ft }) => ft), st = H.size;
          for (const ft of Ji(this.tins.forw)) {
            if (Q(ft, j)) continue;
            const Mt = an(ft, w.forw);
            for (let St = -Er; St <= Er; St++) H.add((Mt + St + 36) % 36);
          }
          if (H.size === st || H.size >= ef) break;
          const et = Z({ skipBins: new Set(H) });
          if (!et.built.boundary)
            return Y(X), { result: L };
          if (et.strict) {
            let ft = { result: et.built, state: U() };
            for (const Mt of nf(H)) {
              if (!Mt.some((Kt) => it.has(Kt))) continue;
              if (K() >= tf * $) break;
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
        if (K() < _r * $) {
          const z = Z({ cornersOnly: !0 });
          if (z.strict) return { result: z.built, kind: "corners" };
        }
      } catch {
      }
      return Y(X), { result: L };
    }, N = this.incrementalRebuild && !this.localRebuildDisabled && v, O = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? O : void 0;
    let B;
    const T = o.forw.length, E = (L, $, q, U, Y) => {
      const X = L ? { ..._, ring: L } : _, G = a - i, K = c - f, Q = ue(o.forw.map(({ geometry: j }) => j.coordinates)), Z = Q.filter((j) => !$.has(_e(j))), H = o.forw.slice(T).map((j) => ({
        index: j.properties.target.index,
        forw: j.geometry.coordinates,
        bakw: j.properties.target.geom
      }));
      let J;
      for (const j of Kn) {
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
        const ft = Ha(B), Mt = Hr(ft, { vertices: et, addPoints: H, hull: Z, forwOnly: !0 });
        if (!Mt.ok) continue;
        ft.mesh.repairBad(), ft.mesh.bad.size > 0 && ft.mesh.bad.size <= sf && ft.mesh.healBad();
        const St = Qa(ft);
        if (!(Y && St > 0) && ((!J || St < J.flips) && (J = { build: ft, vertices: et, margin: j, flips: St, applied: Mt.applied }), St === 0))
          break;
      }
      if (!J) return;
      const it = {
        forw: J.vertices.map(({ forw: j, bakw: st }, et) => Yt(j, st, `b${et}`)),
        bakw: []
      };
      it.bakw = it.forw.map(ne), this.pointsSet = {
        forw: vt([...o.forw, ...it.forw]),
        bakw: vt([...o.bakw, ...it.bakw]),
        edges: o.edges
      };
      const P = De(Ka(J.build));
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
    }, I = (L) => {
      if (!this.localTins.has(this.tins) || (O.adoptedLocal = !0, this.tins.bakw = vt(this.tins.forw.features.map((U) => ge(U))), this.tins.forw.features.every((U) => {
        const { a: Y, b: X, c: G } = U.properties, [K, Q, Z] = U.geometry.coordinates[0];
        return Math.sign(ct(K[0], K[1], Q[0], Q[1], Z[0], Z[1])) * Math.sign(ct(Y.geom[0], Y.geom[1], X.geom[0], X.geom[1], G.geom[0], G.geom[1])) === L;
      }) && ["forw", "bakw"].every(
        (U) => en(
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
    }, R = (L, $) => {
      if (this.isStrict()) return L;
      const q = this.captureBuild(), U = performance.now(), Y = $();
      return O.localMs += performance.now() - U, Y && O.localAttempts++, Y && this.isStrict() ? Y : (this.restoreBuild(q), L);
    };
    if (r) {
      this.stateTriangle = void 0;
      const L = this.yaxisMode === rt.YAXIS_FOLLOW, $ = L ? 1 : -1, q = (H) => {
        const [J, it] = Tr(r, H);
        return [J, L ? -it : it];
      }, U = (H) => Lr(H, q), Y = (H) => this.buildWithSupplements(e, o, S, d, (J, it, P) => (z) => {
        if (B) {
          const et = performance.now(), ft = E(H, z, J, U, !0);
          if (O.localMs += performance.now() - et, ft)
            return O.localAttempts++, { boundary: ft.boundary };
          O.localFailures++;
        }
        O.fullAttempts++;
        const j = B !== void 0, st = { boundary: Vs(
          H ? { ..._, ring: H } : _,
          U,
          o,
          this.points.length,
          {
            orientation: $,
            accept: (et) => et.hasMapBoundary ? (N && !B && !H && !P && z.size === 0 && o.forw.length === T && et.hasBoundary && (B = Bn(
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
        return j || !B || !st.boundary ? st : R(st, () => {
          const et = E(H, z, J, U, !0);
          return et && { boundary: et.boundary };
        });
      }), X = this.attemptTotal, G = Y(), K = this.attemptTotal - X, { result: { boundary: Q }, kind: Z } = A(G, K, Y);
      if (B = void 0, Q) {
        if (!I($)) return;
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
    const C = this.vertexMode === rt.VERTEX_BIRDEYE ? Dr : Pr;
    let V, F, D;
    if (s) {
      const L = (Y) => this.buildWithSupplements(e, o, S, d, (X, G, K) => (Q) => {
        if (B) {
          const P = performance.now(), z = E(Y, Q, X, C, !1);
          if (O.localMs += performance.now() - P, z)
            return O.localAttempts++, z;
          O.localFailures++;
        }
        O.fullAttempts++;
        const Z = Y ? { ..._, ring: Y } : _, H = Vs(
          Z,
          C,
          o,
          this.points.length,
          void 0,
          Q,
          X,
          this.looseSupplementFilter
        ), J = B !== void 0;
        N && !B && !Y && !K && Q.size === 0 && o.forw.length === T && H?.hasBoundary && (B = Bn(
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
        return J || !B ? it : R(it, () => E(Y, Q, X, C, !1));
      }), $ = this.attemptTotal, q = L(), U = A(q, this.attemptTotal - $, L);
      if ({ boundary: V, verticesList: F } = U.result, D = U.kind, !I(-1)) return;
    } else
      F = this.buildTin(
        o,
        C(_, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: Ls(F.forw, this.centroid.forw),
      bakw: Ls(F.bakw, this.centroid.bakw)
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
    const a = (S, _, v) => {
      const A = o(S, _, v);
      return (N) => (i++, this.attemptTotal++, A(N));
    }, f = (S) => this.buildWithHull(S, a(/* @__PURE__ */ new Map(), S, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm) return f(t);
    if (t === rt.MODE_LOOSE)
      return this.buildLooseWithSupplements(e, s, r, () => f(t));
    const c = t, l = f(c), u = i;
    let h = 0;
    if (!l.boundary || this.strict_status !== rt.STATUS_STRICT) return l;
    const d = Cn(this.tins.forw, this.pointsSet.forw.features, l.boundary.forwHull.all);
    if (d.dropped.length === 0) return l;
    const g = this.edgeNodes.length, m = e.forw.length, x = s.length;
    let k = [], y;
    const M = (S, _) => S.length === _.length && S.every((v, A) => v.every((N, O) => N[0] === _[A][O][0] && N[1] === _[A][O][1])), p = (S) => {
      this.placeSupplements(e, s, { raw: m, gcps: x, edgeNodes: g }, S), k = S;
    }, b = dc({
      edgeBase: g,
      baseCost: u,
      buildCost: () => h,
      snapshot: () => ({ pairs: k, state: this.captureBuild() }),
      restore: ({ pairs: S, state: _ }) => {
        p(S), this.restoreBuild(_);
      },
      measure: (S) => {
        p(S);
        const _ = this.captureBuild();
        try {
          const v = /* @__PURE__ */ new Map();
          y = { pairs: S, cache: v };
          const { boundary: A } = o(v, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return A ? Cn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(_);
        }
      },
      build: (S, _) => {
        p(S);
        const v = y && M(y.pairs, S) ? y.cache : /* @__PURE__ */ new Map(), A = i;
        let N;
        const O = /* @__PURE__ */ new Set();
        try {
          N = this.buildWithHull(
            c,
            (B) => {
              if (i - A >= _) throw Ar;
              return a(v, c, !1)(B);
            },
            (B, T) => {
              for (const E of B)
                for (const I of E) {
                  const R = T[I];
                  if (typeof R != "string" || !R.startsWith("e")) continue;
                  const C = Number(R.slice(1));
                  C >= g && O.add(C);
                }
            }
          );
        } catch (B) {
          if (B !== Ar) throw B;
          return h += i - A, { culprits: [...O] };
        }
        return h += i - A, !N.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...O] } : {
          result: N,
          analysis: Cn(this.tins.forw, this.pointsSet.forw.features, N.boundary.forwHull.all)
        };
      }
    }, { result: l, analysis: d });
    return this.supplementRecords = b.records, this.lastSupplementDiagnostics = b.diagnostics, b.result;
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
      i = vc(s.forw, t.forw, t.edges, o.edgeNodes);
    } catch {
      return r();
    }
    if (i.pairs.length === 0) return r();
    this.placeSupplements(t, e, o, i.pairs), this.looseSupplementFilter = (a) => typeof a == "string" && a.startsWith("e") && Number(a.slice(1)) >= o.edgeNodes;
    try {
      const a = r();
      if (a.boundary) {
        const f = Pn(this.tins.forw);
        if (f <= i.flips && f + Pn(this.tins.bakw) <= i.flips + Pn(s.bakw))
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
    const i = (x) => [...x].sort().join(","), a = (x, k = !1) => {
      const y = i(x), M = r.get(y);
      if (M) return M;
      const p = e(x), w = {
        value: p,
        strict: p.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || k) && (w.state = this.captureBuild()), r.set(y, w), o = w, w;
    }, f = (x) => (o !== x && this.restoreBuild(x.state), o = x, x.value), c = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const u = new Set(c.value.boundary.forwHull.all.map(_e)), h = () => this.pointsSet.forw.features.map(
      (x) => x.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let g = c, m;
    for (let x = 0; x < Jc; x++) {
      const k = Xa(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        h()
      ).filter((y) => !d.has(_e(y)));
      if (x === 0 && s?.(k, h()), k.length === 0) break;
      for (const y of k) d.add(_e(y));
      if (g = a(d), !g.value.boundary) break;
      if (g.strict) {
        m = g;
        break;
      }
    }
    if (m) {
      let x = m;
      for (const k of [...d].slice(0, rf)) {
        const y = new Set(d);
        y.delete(k);
        const M = a(y);
        M.strict && (d.delete(k), x = M);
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
      forw: vt([...t.forw, ...a.forw]),
      bakw: vt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: De(
        r?.forw ?? je(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || o ? 1 : Ys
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
function Ln(n, t) {
  const [e, s] = n.geometry.coordinates, r = t.features;
  for (let o = 0; o < r.length; o++) {
    const [i, a, f] = r[o].geometry.coordinates[0];
    if (!(e < i[0] && e < a[0] && e < f[0]) && !(e > i[0] && e > a[0] && e > f[0]) && !(s < i[1] && s < a[1] && s < f[1]) && !(s > i[1] && s > a[1] && s > f[1]) && Ze(n, r[o]))
      return is(n, vt([r[o]]));
  }
  return is(n, t);
}
function of(n, t) {
  if (!Array.isArray(n) || !Re(n[0]) || !Re(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Gn}`
    );
}
function af(n, t) {
  const [e, s] = n;
  for (const o of [e, s])
    if (!Array.isArray(o) || !o.every(Re))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Gn}`
      );
  const r = Hn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function cf(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  re as BOUNDARY_GROUP,
  Lt as EDGE_HULL,
  nr as EDGE_PROTECT,
  Vt as EDGE_REQUIRED,
  gn as IncrementalMesh,
  As as MAX_ABS_COORDINATE,
  Is as MAX_EDGE_BENDS,
  zc as MeshModel,
  rt as Tin,
  je as constrainedTin,
  ne as counterPoint,
  Yt as createPoint,
  rt as default,
  lf as findIntersections,
  Mr as format_version,
  Wc as insertEdge,
  qc as insertPoint,
  Yr as insertSearchIndex,
  br as meshFromCompiled,
  Xc as movePoint,
  Gc as removeEdge,
  Yc as removePoint,
  Hc as replaceEdgeNodes,
  Ls as vertexCalc
};

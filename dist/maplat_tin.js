import { counterTri as le, worldFileToCrs as ir, Transform as qn, validateWorldFile as Rr, normalizeEdges as Yn, rotateVerticesTriangle as Ne, transformArr as jn } from "@maplat/transform";
function _e(n, t, e = {}) {
  const s = { type: "Feature" };
  return (e.id === 0 || e.id) && (s.id = e.id), e.bbox && (s.bbox = e.bbox), s.properties = t || {}, s.geometry = n, s;
}
function oe(n, t, e = {}) {
  if (!n)
    throw new Error("coordinates is required");
  if (!Array.isArray(n))
    throw new Error("coordinates must be an Array");
  if (n.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Gn(n[0]) || !Gn(n[1]))
    throw new Error("coordinates must contain numbers");
  return _e({
    type: "Point",
    coordinates: n
  }, t, e);
}
function pe(n, t, e = {}) {
  for (const r of n) {
    if (r.length < 4)
      throw new Error(
        "Each LinearRing of a Polygon must have 4 or more Positions."
      );
    if (r[r.length - 1].length !== r[0].length)
      throw new Error("First and last Position are not equivalent.");
    for (let i = 0; i < r[r.length - 1].length; i++)
      if (r[r.length - 1][i] !== r[0][i])
        throw new Error("First and last Position are not equivalent.");
  }
  return _e({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function Wn(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return _e({
    type: "LineString",
    coordinates: n
  }, t, e);
}
function bt(n, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = n, e;
}
function Gn(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function Br(n) {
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
function Cr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function On(n, t, e) {
  if (n !== null)
    for (var s, r, i, o, a, f, c, l = 0, u = 0, g, h = n.type, d = h === "FeatureCollection", m = h === "Feature", x = d ? n.features.length : 1, E = 0; E < x; E++) {
      c = d ? (
        // @ts-expect-error: Known type conflict
        n.features[E].geometry
      ) : m ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, g = c ? c.type === "GeometryCollection" : !1, a = g ? c.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var M = 0, p = 0;
        if (o = g ? c.geometries[b] : c, o !== null) {
          f = o.coordinates;
          var w = o.type;
          switch (l = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  f,
                  u,
                  E,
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
                    E,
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
                      E,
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
                  for (i = 0; i < f[s][r].length - l; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        f[s][r][i],
                        u,
                        E,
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
              for (s = 0; s < o.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  On(o.geometries[s], t, e) === !1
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
const Et = 11102230246251565e-32, tt = 134217729, or = (3 + 8 * Et) * Et;
function yt(n, t, e, s, r) {
  let i, o, a, f, c = t[0], l = s[0], u = 0, g = 0;
  l > c == l > -c ? (i = c, c = t[++u]) : (i = l, l = s[++g]);
  let h = 0;
  if (u < n && g < e)
    for (l > c == l > -c ? (o = c + i, a = i - (o - c), c = t[++u]) : (o = l + i, a = i - (o - l), l = s[++g]), i = o, a !== 0 && (r[h++] = a); u < n && g < e; )
      l > c == l > -c ? (o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u]) : (o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++g]), i = o, a !== 0 && (r[h++] = a);
  for (; u < n; )
    o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u], i = o, a !== 0 && (r[h++] = a);
  for (; g < e; )
    o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++g], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Bt(n, t, e, s, r, i, o, a) {
  return yt(yt(n, t, e, s, o), o, r, i, a);
}
function W(n, t, e, s) {
  let r, i, o, a, f, c, l, u, g, h, d;
  l = tt * e, h = l - (l - e), d = e - h;
  let m = t[0];
  r = m * e, l = tt * m, u = l - (l - m), g = m - u, o = g * d - (r - u * h - g * h - u * d);
  let x = 0;
  o !== 0 && (s[x++] = o);
  for (let E = 1; E < n; E++)
    m = t[E], a = m * e, l = tt * m, u = l - (l - m), g = m - u, f = g * d - (a - u * h - g * h - u * d), i = r + f, c = i - r, o = r - (i - c) + (f - c), o !== 0 && (s[x++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[x++] = o);
  return (r !== 0 || x === 0) && (s[x++] = r), x;
}
function ar(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function lt(n) {
  return new Float64Array(n);
}
const Pr = (3 + 16 * Et) * Et, Dr = (2 + 12 * Et) * Et, Lr = (9 + 64 * Et) * Et * Et, ce = lt(4), Kn = lt(8), Hn = lt(12), Qn = lt(16), _t = lt(4);
function $r(n, t, e, s, r, i, o) {
  let a, f, c, l, u, g, h, d, m, x, E, b, M, p, w, v, S, k;
  const y = n - r, I = e - r, N = t - i, R = s - i;
  p = y * R, g = tt * y, h = g - (g - y), d = y - h, g = tt * R, m = g - (g - R), x = R - m, w = d * x - (p - h * m - d * m - h * x), v = N * I, g = tt * N, h = g - (g - N), d = N - h, g = tt * I, m = g - (g - I), x = I - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, ce[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, ce[1] = M - (E + u) + (u - v), k = b + E, u = k - b, ce[2] = b - (k - u) + (E - u), ce[3] = k;
  let B = ar(4, ce), T = Dr * o;
  if (B >= T || -B >= T || (u = n - y, a = n - (y + u) + (u - r), u = e - I, c = e - (I + u) + (u - r), u = t - N, f = t - (N + u) + (u - i), u = s - R, l = s - (R + u) + (u - i), a === 0 && f === 0 && c === 0 && l === 0) || (T = Lr * o + or * Math.abs(B), B += y * l + R * a - (N * c + I * f), B >= T || -B >= T)) return B;
  p = a * R, g = tt * a, h = g - (g - a), d = a - h, g = tt * R, m = g - (g - R), x = R - m, w = d * x - (p - h * m - d * m - h * x), v = f * I, g = tt * f, h = g - (g - f), d = f - h, g = tt * I, m = g - (g - I), x = I - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, _t[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, _t[1] = M - (E + u) + (u - v), k = b + E, u = k - b, _t[2] = b - (k - u) + (E - u), _t[3] = k;
  const _ = yt(4, ce, 4, _t, Kn);
  p = y * l, g = tt * y, h = g - (g - y), d = y - h, g = tt * l, m = g - (g - l), x = l - m, w = d * x - (p - h * m - d * m - h * x), v = N * c, g = tt * N, h = g - (g - N), d = N - h, g = tt * c, m = g - (g - c), x = c - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, _t[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, _t[1] = M - (E + u) + (u - v), k = b + E, u = k - b, _t[2] = b - (k - u) + (E - u), _t[3] = k;
  const A = yt(_, Kn, 4, _t, Hn);
  p = a * l, g = tt * a, h = g - (g - a), d = a - h, g = tt * l, m = g - (g - l), x = l - m, w = d * x - (p - h * m - d * m - h * x), v = f * c, g = tt * f, h = g - (g - f), d = f - h, g = tt * c, m = g - (g - c), x = c - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, _t[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, _t[1] = M - (E + u) + (u - v), k = b + E, u = k - b, _t[2] = b - (k - u) + (E - u), _t[3] = k;
  const O = yt(A, Hn, 4, _t, Qn);
  return Qn[O - 1];
}
function at(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), f = o - a, c = Math.abs(o + a);
  return Math.abs(f) >= Pr * c ? f : -$r(n, t, e, s, r, i, c);
}
const Vr = (10 + 96 * Et) * Et, zr = (4 + 48 * Et) * Et, Ur = (44 + 576 * Et) * Et * Et, Wt = lt(4), Gt = lt(4), Kt = lt(4), Lt = lt(4), $t = lt(4), Vt = lt(4), At = lt(4), It = lt(4), cn = lt(8), fn = lt(8), ln = lt(8), un = lt(8), hn = lt(8), dn = lt(8), Oe = lt(8), Re = lt(8), Be = lt(8), ee = lt(4), ne = lt(4), se = lt(4), nt = lt(8), it = lt(16), dt = lt(16), gt = lt(16), ut = lt(32), Ht = lt(32), wt = lt(48), Nt = lt(64);
let ge = lt(1152), gn = lt(1152);
function vt(n, t, e) {
  n = yt(n, ge, t, e, gn);
  const s = ge;
  return ge = gn, gn = s, n;
}
function Xr(n, t, e, s, r, i, o, a, f) {
  let c, l, u, g, h, d, m, x, E, b, M, p, w, v, S, k, y, I, N, R, B, T, _, A, O, C, V, F, P, L, $, q, U, Y, X;
  const G = n - o, H = e - o, Q = r - o, Z = t - a, K = s - a, J = i - a;
  $ = H * J, _ = tt * H, A = _ - (_ - H), O = H - A, _ = tt * J, C = _ - (_ - J), V = J - C, q = O * V - ($ - A * C - O * C - A * V), U = Q * K, _ = tt * Q, A = _ - (_ - Q), O = Q - A, _ = tt * K, C = _ - (_ - K), V = K - C, Y = O * V - (U - A * C - O * C - A * V), F = q - Y, T = q - F, Wt[0] = q - (F + T) + (T - Y), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L - U, T = L - F, Wt[1] = L - (F + T) + (T - U), X = P + F, T = X - P, Wt[2] = P - (X - T) + (F - T), Wt[3] = X, $ = Q * Z, _ = tt * Q, A = _ - (_ - Q), O = Q - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, q = O * V - ($ - A * C - O * C - A * V), U = G * J, _ = tt * G, A = _ - (_ - G), O = G - A, _ = tt * J, C = _ - (_ - J), V = J - C, Y = O * V - (U - A * C - O * C - A * V), F = q - Y, T = q - F, Gt[0] = q - (F + T) + (T - Y), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L - U, T = L - F, Gt[1] = L - (F + T) + (T - U), X = P + F, T = X - P, Gt[2] = P - (X - T) + (F - T), Gt[3] = X, $ = G * K, _ = tt * G, A = _ - (_ - G), O = G - A, _ = tt * K, C = _ - (_ - K), V = K - C, q = O * V - ($ - A * C - O * C - A * V), U = H * Z, _ = tt * H, A = _ - (_ - H), O = H - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, Y = O * V - (U - A * C - O * C - A * V), F = q - Y, T = q - F, Kt[0] = q - (F + T) + (T - Y), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L - U, T = L - F, Kt[1] = L - (F + T) + (T - U), X = P + F, T = X - P, Kt[2] = P - (X - T) + (F - T), Kt[3] = X, c = yt(
    yt(
      yt(
        W(W(4, Wt, G, nt), nt, G, it),
        it,
        W(W(4, Wt, Z, nt), nt, Z, dt),
        dt,
        ut
      ),
      ut,
      yt(
        W(W(4, Gt, H, nt), nt, H, it),
        it,
        W(W(4, Gt, K, nt), nt, K, dt),
        dt,
        Ht
      ),
      Ht,
      Nt
    ),
    Nt,
    yt(
      W(W(4, Kt, Q, nt), nt, Q, it),
      it,
      W(W(4, Kt, J, nt), nt, J, dt),
      dt,
      ut
    ),
    ut,
    ge
  );
  let ot = ar(c, ge), D = zr * f;
  if (ot >= D || -ot >= D || (T = n - G, l = n - (G + T) + (T - o), T = t - Z, h = t - (Z + T) + (T - a), T = e - H, u = e - (H + T) + (T - o), T = s - K, d = s - (K + T) + (T - a), T = r - Q, g = r - (Q + T) + (T - o), T = i - J, m = i - (J + T) + (T - a), l === 0 && u === 0 && g === 0 && h === 0 && d === 0 && m === 0) || (D = Ur * f + or * Math.abs(ot), ot += (G * G + Z * Z) * (H * m + J * u - (K * g + Q * d)) + 2 * (G * l + Z * h) * (H * J - K * Q) + ((H * H + K * K) * (Q * h + Z * g - (J * l + G * m)) + 2 * (H * u + K * d) * (Q * Z - J * G)) + ((Q * Q + J * J) * (G * d + K * l - (Z * u + H * h)) + 2 * (Q * g + J * m) * (G * K - Z * H)), ot >= D || -ot >= D))
    return ot;
  if ((u !== 0 || d !== 0 || g !== 0 || m !== 0) && ($ = G * G, _ = tt * G, A = _ - (_ - G), O = G - A, q = O * O - ($ - A * A - (A + A) * O), U = Z * Z, _ = tt * Z, A = _ - (_ - Z), O = Z - A, Y = O * O - (U - A * A - (A + A) * O), F = q + Y, T = F - q, Lt[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, Lt[1] = L - (F - T) + (U - T), X = P + F, T = X - P, Lt[2] = P - (X - T) + (F - T), Lt[3] = X), (g !== 0 || m !== 0 || l !== 0 || h !== 0) && ($ = H * H, _ = tt * H, A = _ - (_ - H), O = H - A, q = O * O - ($ - A * A - (A + A) * O), U = K * K, _ = tt * K, A = _ - (_ - K), O = K - A, Y = O * O - (U - A * A - (A + A) * O), F = q + Y, T = F - q, $t[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, $t[1] = L - (F - T) + (U - T), X = P + F, T = X - P, $t[2] = P - (X - T) + (F - T), $t[3] = X), (l !== 0 || h !== 0 || u !== 0 || d !== 0) && ($ = Q * Q, _ = tt * Q, A = _ - (_ - Q), O = Q - A, q = O * O - ($ - A * A - (A + A) * O), U = J * J, _ = tt * J, A = _ - (_ - J), O = J - A, Y = O * O - (U - A * A - (A + A) * O), F = q + Y, T = F - q, Vt[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, Vt[1] = L - (F - T) + (U - T), X = P + F, T = X - P, Vt[2] = P - (X - T) + (F - T), Vt[3] = X), l !== 0 && (x = W(4, Wt, l, cn), c = vt(c, Bt(
    W(x, cn, 2 * G, it),
    it,
    W(W(4, Vt, l, nt), nt, K, dt),
    dt,
    W(W(4, $t, l, nt), nt, -J, gt),
    gt,
    ut,
    wt
  ), wt)), h !== 0 && (E = W(4, Wt, h, fn), c = vt(c, Bt(
    W(E, fn, 2 * Z, it),
    it,
    W(W(4, $t, h, nt), nt, Q, dt),
    dt,
    W(W(4, Vt, h, nt), nt, -H, gt),
    gt,
    ut,
    wt
  ), wt)), u !== 0 && (b = W(4, Gt, u, ln), c = vt(c, Bt(
    W(b, ln, 2 * H, it),
    it,
    W(W(4, Lt, u, nt), nt, J, dt),
    dt,
    W(W(4, Vt, u, nt), nt, -Z, gt),
    gt,
    ut,
    wt
  ), wt)), d !== 0 && (M = W(4, Gt, d, un), c = vt(c, Bt(
    W(M, un, 2 * K, it),
    it,
    W(W(4, Vt, d, nt), nt, G, dt),
    dt,
    W(W(4, Lt, d, nt), nt, -Q, gt),
    gt,
    ut,
    wt
  ), wt)), g !== 0 && (p = W(4, Kt, g, hn), c = vt(c, Bt(
    W(p, hn, 2 * Q, it),
    it,
    W(W(4, $t, g, nt), nt, Z, dt),
    dt,
    W(W(4, Lt, g, nt), nt, -K, gt),
    gt,
    ut,
    wt
  ), wt)), m !== 0 && (w = W(4, Kt, m, dn), c = vt(c, Bt(
    W(w, dn, 2 * J, it),
    it,
    W(W(4, Lt, m, nt), nt, H, dt),
    dt,
    W(W(4, $t, m, nt), nt, -G, gt),
    gt,
    ut,
    wt
  ), wt)), l !== 0 || h !== 0) {
    if (u !== 0 || d !== 0 || g !== 0 || m !== 0 ? ($ = u * J, _ = tt * u, A = _ - (_ - u), O = u - A, _ = tt * J, C = _ - (_ - J), V = J - C, q = O * V - ($ - A * C - O * C - A * V), U = H * m, _ = tt * H, A = _ - (_ - H), O = H - A, _ = tt * m, C = _ - (_ - m), V = m - C, Y = O * V - (U - A * C - O * C - A * V), F = q + Y, T = F - q, At[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, At[1] = L - (F - T) + (U - T), X = P + F, T = X - P, At[2] = P - (X - T) + (F - T), At[3] = X, $ = g * -K, _ = tt * g, A = _ - (_ - g), O = g - A, _ = tt * -K, C = _ - (_ - -K), V = -K - C, q = O * V - ($ - A * C - O * C - A * V), U = Q * -d, _ = tt * Q, A = _ - (_ - Q), O = Q - A, _ = tt * -d, C = _ - (_ - -d), V = -d - C, Y = O * V - (U - A * C - O * C - A * V), F = q + Y, T = F - q, It[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, It[1] = L - (F - T) + (U - T), X = P + F, T = X - P, It[2] = P - (X - T) + (F - T), It[3] = X, S = yt(4, At, 4, It, Re), $ = u * m, _ = tt * u, A = _ - (_ - u), O = u - A, _ = tt * m, C = _ - (_ - m), V = m - C, q = O * V - ($ - A * C - O * C - A * V), U = g * d, _ = tt * g, A = _ - (_ - g), O = g - A, _ = tt * d, C = _ - (_ - d), V = d - C, Y = O * V - (U - A * C - O * C - A * V), F = q - Y, T = q - F, ne[0] = q - (F + T) + (T - Y), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L - U, T = L - F, ne[1] = L - (F + T) + (T - U), X = P + F, T = X - P, ne[2] = P - (X - T) + (F - T), ne[3] = X, I = 4) : (Re[0] = 0, S = 1, ne[0] = 0, I = 1), l !== 0) {
      const z = W(S, Re, l, gt);
      c = vt(c, yt(
        W(x, cn, l, it),
        it,
        W(z, gt, 2 * G, ut),
        ut,
        wt
      ), wt);
      const j = W(I, ne, l, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * G, it),
        it,
        W(j, nt, l, dt),
        dt,
        W(z, gt, l, ut),
        ut,
        Ht,
        Nt
      ), Nt), d !== 0 && (c = vt(c, W(W(4, Vt, l, nt), nt, d, it), it)), m !== 0 && (c = vt(c, W(W(4, $t, -l, nt), nt, m, it), it));
    }
    if (h !== 0) {
      const z = W(S, Re, h, gt);
      c = vt(c, yt(
        W(E, fn, h, it),
        it,
        W(z, gt, 2 * Z, ut),
        ut,
        wt
      ), wt);
      const j = W(I, ne, h, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * Z, it),
        it,
        W(j, nt, h, dt),
        dt,
        W(z, gt, h, ut),
        ut,
        Ht,
        Nt
      ), Nt);
    }
  }
  if (u !== 0 || d !== 0) {
    if (g !== 0 || m !== 0 || l !== 0 || h !== 0 ? ($ = g * Z, _ = tt * g, A = _ - (_ - g), O = g - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, q = O * V - ($ - A * C - O * C - A * V), U = Q * h, _ = tt * Q, A = _ - (_ - Q), O = Q - A, _ = tt * h, C = _ - (_ - h), V = h - C, Y = O * V - (U - A * C - O * C - A * V), F = q + Y, T = F - q, At[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, At[1] = L - (F - T) + (U - T), X = P + F, T = X - P, At[2] = P - (X - T) + (F - T), At[3] = X, R = -J, B = -m, $ = l * R, _ = tt * l, A = _ - (_ - l), O = l - A, _ = tt * R, C = _ - (_ - R), V = R - C, q = O * V - ($ - A * C - O * C - A * V), U = G * B, _ = tt * G, A = _ - (_ - G), O = G - A, _ = tt * B, C = _ - (_ - B), V = B - C, Y = O * V - (U - A * C - O * C - A * V), F = q + Y, T = F - q, It[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, It[1] = L - (F - T) + (U - T), X = P + F, T = X - P, It[2] = P - (X - T) + (F - T), It[3] = X, k = yt(4, At, 4, It, Be), $ = g * h, _ = tt * g, A = _ - (_ - g), O = g - A, _ = tt * h, C = _ - (_ - h), V = h - C, q = O * V - ($ - A * C - O * C - A * V), U = l * m, _ = tt * l, A = _ - (_ - l), O = l - A, _ = tt * m, C = _ - (_ - m), V = m - C, Y = O * V - (U - A * C - O * C - A * V), F = q - Y, T = q - F, se[0] = q - (F + T) + (T - Y), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L - U, T = L - F, se[1] = L - (F + T) + (T - U), X = P + F, T = X - P, se[2] = P - (X - T) + (F - T), se[3] = X, N = 4) : (Be[0] = 0, k = 1, se[0] = 0, N = 1), u !== 0) {
      const z = W(k, Be, u, gt);
      c = vt(c, yt(
        W(b, ln, u, it),
        it,
        W(z, gt, 2 * H, ut),
        ut,
        wt
      ), wt);
      const j = W(N, se, u, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * H, it),
        it,
        W(j, nt, u, dt),
        dt,
        W(z, gt, u, ut),
        ut,
        Ht,
        Nt
      ), Nt), m !== 0 && (c = vt(c, W(W(4, Lt, u, nt), nt, m, it), it)), h !== 0 && (c = vt(c, W(W(4, Vt, -u, nt), nt, h, it), it));
    }
    if (d !== 0) {
      const z = W(k, Be, d, gt);
      c = vt(c, yt(
        W(M, un, d, it),
        it,
        W(z, gt, 2 * K, ut),
        ut,
        wt
      ), wt);
      const j = W(N, se, d, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * K, it),
        it,
        W(j, nt, d, dt),
        dt,
        W(z, gt, d, ut),
        ut,
        Ht,
        Nt
      ), Nt);
    }
  }
  if (g !== 0 || m !== 0) {
    if (l !== 0 || h !== 0 || u !== 0 || d !== 0 ? ($ = l * K, _ = tt * l, A = _ - (_ - l), O = l - A, _ = tt * K, C = _ - (_ - K), V = K - C, q = O * V - ($ - A * C - O * C - A * V), U = G * d, _ = tt * G, A = _ - (_ - G), O = G - A, _ = tt * d, C = _ - (_ - d), V = d - C, Y = O * V - (U - A * C - O * C - A * V), F = q + Y, T = F - q, At[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, At[1] = L - (F - T) + (U - T), X = P + F, T = X - P, At[2] = P - (X - T) + (F - T), At[3] = X, R = -Z, B = -h, $ = u * R, _ = tt * u, A = _ - (_ - u), O = u - A, _ = tt * R, C = _ - (_ - R), V = R - C, q = O * V - ($ - A * C - O * C - A * V), U = H * B, _ = tt * H, A = _ - (_ - H), O = H - A, _ = tt * B, C = _ - (_ - B), V = B - C, Y = O * V - (U - A * C - O * C - A * V), F = q + Y, T = F - q, It[0] = q - (F - T) + (Y - T), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L + U, T = F - L, It[1] = L - (F - T) + (U - T), X = P + F, T = X - P, It[2] = P - (X - T) + (F - T), It[3] = X, v = yt(4, At, 4, It, Oe), $ = l * d, _ = tt * l, A = _ - (_ - l), O = l - A, _ = tt * d, C = _ - (_ - d), V = d - C, q = O * V - ($ - A * C - O * C - A * V), U = u * h, _ = tt * u, A = _ - (_ - u), O = u - A, _ = tt * h, C = _ - (_ - h), V = h - C, Y = O * V - (U - A * C - O * C - A * V), F = q - Y, T = q - F, ee[0] = q - (F + T) + (T - Y), P = $ + F, T = P - $, L = $ - (P - T) + (F - T), F = L - U, T = L - F, ee[1] = L - (F + T) + (T - U), X = P + F, T = X - P, ee[2] = P - (X - T) + (F - T), ee[3] = X, y = 4) : (Oe[0] = 0, v = 1, ee[0] = 0, y = 1), g !== 0) {
      const z = W(v, Oe, g, gt);
      c = vt(c, yt(
        W(p, hn, g, it),
        it,
        W(z, gt, 2 * Q, ut),
        ut,
        wt
      ), wt);
      const j = W(y, ee, g, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * Q, it),
        it,
        W(j, nt, g, dt),
        dt,
        W(z, gt, g, ut),
        ut,
        Ht,
        Nt
      ), Nt), h !== 0 && (c = vt(c, W(W(4, $t, g, nt), nt, h, it), it)), d !== 0 && (c = vt(c, W(W(4, Lt, -g, nt), nt, d, it), it));
    }
    if (m !== 0) {
      const z = W(v, Oe, m, gt);
      c = vt(c, yt(
        W(w, dn, m, it),
        it,
        W(z, gt, 2 * J, ut),
        ut,
        wt
      ), wt);
      const j = W(y, ee, m, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * J, it),
        it,
        W(j, nt, m, dt),
        dt,
        W(z, gt, m, ut),
        ut,
        Ht,
        Nt
      ), Nt);
    }
  }
  return ge[c - 1];
}
function ve(n, t, e, s, r, i, o, a) {
  const f = n - o, c = e - o, l = r - o, u = t - a, g = s - a, h = i - a, d = c * h, m = l * g, x = f * f + u * u, E = l * u, b = f * h, M = c * c + g * g, p = f * g, w = c * u, v = l * l + h * h, S = x * (d - m) + M * (E - b) + v * (p - w), k = (Math.abs(d) + Math.abs(m)) * x + (Math.abs(E) + Math.abs(b)) * M + (Math.abs(p) + Math.abs(w)) * v, y = Vr * k;
  return S > y || -S > y ? S : Xr(n, t, e, s, r, i, o, a, k);
}
function qr(n, t) {
  var e, s, r = 0, i, o, a, f, c, l, u, g = n[0], h = n[1], d = t.length;
  for (e = 0; e < d; e++) {
    s = 0;
    var m = t[e], x = m.length - 1;
    if (l = m[0], l[0] !== m[x][0] && l[1] !== m[x][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = l[0] - g, a = l[1] - h, s; s < x; s++) {
      if (u = m[s + 1], f = u[0] - g, c = u[1] - h, a === 0 && c === 0) {
        if (f <= 0 && o >= 0 || o <= 0 && f >= 0)
          return 0;
      } else if (c >= 0 && a <= 0 || c <= 0 && a >= 0) {
        if (i = at(o, f, a, c, 0, 0), i === 0)
          return 0;
        (i > 0 && c > 0 && a <= 0 || i < 0 && c <= 0 && a > 0) && r++;
      }
      l = u, a = c, o = f;
    }
  }
  return r % 2 !== 0;
}
function Ye(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = Br(n), r = Cr(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && Yr(s, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var f = 0; f < a.length; ++f) {
    const c = qr(s, a[f]);
    if (c === 0 && !e.ignoreBoundary) return !0;
    if (c) return !0;
  }
  return !1;
}
function Yr(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Rn {
  constructor(t = [], e = jr) {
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
      const i = t - 1 >> 1, o = e[i];
      if (s(r, o) >= 0) break;
      e[t] = o, t = i;
    }
    e[t] = r;
  }
  _down(t) {
    const { data: e, compare: s } = this, r = this.length >> 1, i = e[t];
    for (; t < r; ) {
      let o = (t << 1) + 1, a = e[o];
      const f = o + 1;
      if (f < this.length && s(e[f], a) < 0 && (o = f, a = e[f]), s(a, i) >= 0) break;
      e[t] = a, t = o;
    }
    e[t] = i;
  }
}
function jr(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const Wr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rn
}, Symbol.toStringTag, { value: "Module" })), Yt = 11102230246251565e-32, St = 134217729, Gr = (3 + 8 * Yt) * Yt;
function pn(n, t, e, s, r) {
  let i, o, a, f, c = t[0], l = s[0], u = 0, g = 0;
  l > c == l > -c ? (i = c, c = t[++u]) : (i = l, l = s[++g]);
  let h = 0;
  if (u < n && g < e)
    for (l > c == l > -c ? (o = c + i, a = i - (o - c), c = t[++u]) : (o = l + i, a = i - (o - l), l = s[++g]), i = o, a !== 0 && (r[h++] = a); u < n && g < e; )
      l > c == l > -c ? (o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u]) : (o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++g]), i = o, a !== 0 && (r[h++] = a);
  for (; u < n; )
    o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u], i = o, a !== 0 && (r[h++] = a);
  for (; g < e; )
    o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++g], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Kr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Fe(n) {
  return new Float64Array(n);
}
const Hr = (3 + 16 * Yt) * Yt, Qr = (2 + 12 * Yt) * Yt, Jr = (9 + 64 * Yt) * Yt * Yt, fe = Fe(4), Jn = Fe(8), Zn = Fe(12), ts = Fe(16), Tt = Fe(4);
function Zr(n, t, e, s, r, i, o) {
  let a, f, c, l, u, g, h, d, m, x, E, b, M, p, w, v, S, k;
  const y = n - r, I = e - r, N = t - i, R = s - i;
  p = y * R, g = St * y, h = g - (g - y), d = y - h, g = St * R, m = g - (g - R), x = R - m, w = d * x - (p - h * m - d * m - h * x), v = N * I, g = St * N, h = g - (g - N), d = N - h, g = St * I, m = g - (g - I), x = I - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, fe[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, fe[1] = M - (E + u) + (u - v), k = b + E, u = k - b, fe[2] = b - (k - u) + (E - u), fe[3] = k;
  let B = Kr(4, fe), T = Qr * o;
  if (B >= T || -B >= T || (u = n - y, a = n - (y + u) + (u - r), u = e - I, c = e - (I + u) + (u - r), u = t - N, f = t - (N + u) + (u - i), u = s - R, l = s - (R + u) + (u - i), a === 0 && f === 0 && c === 0 && l === 0) || (T = Jr * o + Gr * Math.abs(B), B += y * l + R * a - (N * c + I * f), B >= T || -B >= T)) return B;
  p = a * R, g = St * a, h = g - (g - a), d = a - h, g = St * R, m = g - (g - R), x = R - m, w = d * x - (p - h * m - d * m - h * x), v = f * I, g = St * f, h = g - (g - f), d = f - h, g = St * I, m = g - (g - I), x = I - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, Tt[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, Tt[1] = M - (E + u) + (u - v), k = b + E, u = k - b, Tt[2] = b - (k - u) + (E - u), Tt[3] = k;
  const _ = pn(4, fe, 4, Tt, Jn);
  p = y * l, g = St * y, h = g - (g - y), d = y - h, g = St * l, m = g - (g - l), x = l - m, w = d * x - (p - h * m - d * m - h * x), v = N * c, g = St * N, h = g - (g - N), d = N - h, g = St * c, m = g - (g - c), x = c - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, Tt[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, Tt[1] = M - (E + u) + (u - v), k = b + E, u = k - b, Tt[2] = b - (k - u) + (E - u), Tt[3] = k;
  const A = pn(_, Jn, 4, Tt, Zn);
  p = a * l, g = St * a, h = g - (g - a), d = a - h, g = St * l, m = g - (g - l), x = l - m, w = d * x - (p - h * m - d * m - h * x), v = f * c, g = St * f, h = g - (g - f), d = f - h, g = St * c, m = g - (g - c), x = c - m, S = d * x - (v - h * m - d * m - h * x), E = w - S, u = w - E, Tt[0] = w - (E + u) + (u - S), b = p + E, u = b - p, M = p - (b - u) + (E - u), E = M - v, u = M - E, Tt[1] = M - (E + u) + (u - v), k = b + E, u = k - b, Tt[2] = b - (k - u) + (E - u), Tt[3] = k;
  const O = pn(A, Zn, 4, Tt, ts);
  return ts[O - 1];
}
function es(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), f = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return f;
  const c = Math.abs(o + a);
  return Math.abs(f) >= Hr * c ? f : -Zr(n, t, e, s, r, i, c);
}
function ti(n, t) {
  const e = new Rn([], cr);
  return ni(n, e), si(e, t);
}
function cr(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function ei(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function ni(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      ns(e[s], t);
  } else
    ns(n, t);
}
var Ce = 0, Pe = 0, De = 0;
function ns(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let i = 0; i < s[r].length; i++) {
      let o = s[r][i][0], a = null;
      Pe = Pe + 1;
      for (let f = 0; f < s[r][i].length - 1; f++) {
        a = s[r][i][f + 1];
        const c = new ss(o, Ce, Pe, De), l = new ss(a, Ce, Pe, De + 1);
        c.otherEvent = l, l.otherEvent = c, cr(c, l) > 0 ? (l.isLeftEndpoint = !0, c.isLeftEndpoint = !1) : (c.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(c), t.push(l), o = a, De = De + 1;
      }
    }
  Ce = Ce + 1;
}
var ss = class {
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
function si(n, t = !1) {
  const e = [], s = new Rn([], ei);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const i = new ri(r);
      for (let o = 0; o < s.data.length; o++) {
        const a = s.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const f = ii(i, a);
        f !== !1 && e.push(f);
      }
      s.push(i);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var ri = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function ii(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, i = n.rightSweepEvent.p.y, o = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, f = t.rightSweepEvent.p.x, c = t.rightSweepEvent.p.y, l = es(e, s, r, i, o, a), u = es(e, s, r, i, f, c);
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
  const g = (c - a) * (r - e) - (f - o) * (i - s), h = (f - o) * (s - a) - (c - a) * (e - o), d = (r - e) * (s - a) - (i - s) * (e - o);
  if (g === 0)
    return !1;
  const m = h / g, x = d / g;
  if (m >= 0 && m <= 1 && x >= 0 && x <= 1) {
    const E = e + m * (r - e), b = s + m * (i - s);
    return [E, b];
  }
  return !1;
}
function oi(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(_e(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(_e(t));
  const o = ti(
    bt(i),
    r
  );
  let a = [];
  if (s) {
    const f = {};
    o.forEach((c) => {
      const l = c.join(",");
      f[l] || (f[l] = !0, a.push(c));
    });
  } else
    a = o;
  return bt(a.map((f) => oe(f)));
}
function ai(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function ci(n) {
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
function fi(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return On(
    n,
    function(i) {
      e += i[0], s += i[1], r++;
    },
    !0
  ), oe([e / r, s / r], t.properties);
}
var Le = { exports: {} }, je = { exports: {} }, li = je.exports, rs;
function ui() {
  return rs || (rs = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(li, function() {
      function e(b, M, p, w, v) {
        (function S(k, y, I, N, R) {
          for (; N > I; ) {
            if (N - I > 600) {
              var B = N - I + 1, T = y - I + 1, _ = Math.log(B), A = 0.5 * Math.exp(2 * _ / 3), O = 0.5 * Math.sqrt(_ * A * (B - A) / B) * (T - B / 2 < 0 ? -1 : 1), C = Math.max(I, Math.floor(y - T * A / B + O)), V = Math.min(N, Math.floor(y + (B - T) * A / B + O));
              S(k, y, C, V, R);
            }
            var F = k[y], P = I, L = N;
            for (s(k, I, y), R(k[N], F) > 0 && s(k, I, N); P < L; ) {
              for (s(k, P, L), P++, L--; R(k[P], F) < 0; ) P++;
              for (; R(k[L], F) > 0; ) L--;
            }
            R(k[I], F) === 0 ? s(k, I, L) : s(k, ++L, N), L <= y && (I = L + 1), y <= L && (N = L - 1);
          }
        })(b, M, p || 0, w || b.length - 1, v || r);
      }
      function s(b, M, p) {
        var w = b[M];
        b[M] = b[p], b[p] = w;
      }
      function r(b, M) {
        return b < M ? -1 : b > M ? 1 : 0;
      }
      var i = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function o(b, M, p) {
        if (!p) return M.indexOf(b);
        for (var w = 0; w < M.length; w++) if (p(b, M[w])) return w;
        return -1;
      }
      function a(b, M) {
        f(b, 0, b.children.length, M, b);
      }
      function f(b, M, p, w, v) {
        v || (v = x(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var S = M; S < p; S++) {
          var k = b.children[S];
          c(v, b.leaf ? w(k) : k);
        }
        return v;
      }
      function c(b, M) {
        return b.minX = Math.min(b.minX, M.minX), b.minY = Math.min(b.minY, M.minY), b.maxX = Math.max(b.maxX, M.maxX), b.maxY = Math.max(b.maxY, M.maxY), b;
      }
      function l(b, M) {
        return b.minX - M.minX;
      }
      function u(b, M) {
        return b.minY - M.minY;
      }
      function g(b) {
        return (b.maxX - b.minX) * (b.maxY - b.minY);
      }
      function h(b) {
        return b.maxX - b.minX + (b.maxY - b.minY);
      }
      function d(b, M) {
        return b.minX <= M.minX && b.minY <= M.minY && M.maxX <= b.maxX && M.maxY <= b.maxY;
      }
      function m(b, M) {
        return M.minX <= b.maxX && M.minY <= b.maxY && M.maxX >= b.minX && M.maxY >= b.minY;
      }
      function x(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function E(b, M, p, w, v) {
        for (var S = [M, p]; S.length; ) if (!((p = S.pop()) - (M = S.pop()) <= w)) {
          var k = M + Math.ceil((p - M) / w / 2) * w;
          e(b, k, M, p, v), S.push(M, k, k, p);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(b) {
        var M = this.data, p = [];
        if (!m(b, M)) return p;
        for (var w = this.toBBox, v = []; M; ) {
          for (var S = 0; S < M.children.length; S++) {
            var k = M.children[S], y = M.leaf ? w(k) : k;
            m(b, y) && (M.leaf ? p.push(k) : d(b, y) ? this._all(k, p) : v.push(k));
          }
          M = v.pop();
        }
        return p;
      }, i.prototype.collides = function(b) {
        var M = this.data;
        if (!m(b, M)) return !1;
        for (var p = []; M; ) {
          for (var w = 0; w < M.children.length; w++) {
            var v = M.children[w], S = M.leaf ? this.toBBox(v) : v;
            if (m(b, S)) {
              if (M.leaf || d(b, S)) return !0;
              p.push(v);
            }
          }
          M = p.pop();
        }
        return !1;
      }, i.prototype.load = function(b) {
        if (!b || !b.length) return this;
        if (b.length < this._minEntries) {
          for (var M = 0; M < b.length; M++) this.insert(b[M]);
          return this;
        }
        var p = this._build(b.slice(), 0, b.length - 1, 0);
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
      }, i.prototype.insert = function(b) {
        return b && this._insert(b, this.data.height - 1), this;
      }, i.prototype.clear = function() {
        return this.data = x([]), this;
      }, i.prototype.remove = function(b, M) {
        if (!b) return this;
        for (var p, w, v, S = this.data, k = this.toBBox(b), y = [], I = []; S || y.length; ) {
          if (S || (S = y.pop(), w = y[y.length - 1], p = I.pop(), v = !0), S.leaf) {
            var N = o(b, S.children, M);
            if (N !== -1) return S.children.splice(N, 1), y.push(S), this._condense(y), this;
          }
          v || S.leaf || !d(S, k) ? w ? (p++, S = w.children[p], v = !1) : S = null : (y.push(S), I.push(p), p = 0, w = S, S = S.children[0]);
        }
        return this;
      }, i.prototype.toBBox = function(b) {
        return b;
      }, i.prototype.compareMinX = function(b, M) {
        return b.minX - M.minX;
      }, i.prototype.compareMinY = function(b, M) {
        return b.minY - M.minY;
      }, i.prototype.toJSON = function() {
        return this.data;
      }, i.prototype.fromJSON = function(b) {
        return this.data = b, this;
      }, i.prototype._all = function(b, M) {
        for (var p = []; b; ) b.leaf ? M.push.apply(M, b.children) : p.push.apply(p, b.children), b = p.pop();
        return M;
      }, i.prototype._build = function(b, M, p, w) {
        var v, S = p - M + 1, k = this._maxEntries;
        if (S <= k) return a(v = x(b.slice(M, p + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(S) / Math.log(k)), k = Math.ceil(S / Math.pow(k, w - 1))), (v = x([])).leaf = !1, v.height = w;
        var y = Math.ceil(S / k), I = y * Math.ceil(Math.sqrt(k));
        E(b, M, p, I, this.compareMinX);
        for (var N = M; N <= p; N += I) {
          var R = Math.min(N + I - 1, p);
          E(b, N, R, y, this.compareMinY);
          for (var B = N; B <= R; B += y) {
            var T = Math.min(B + y - 1, R);
            v.children.push(this._build(b, B, T, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(b, M, p, w) {
        for (; w.push(M), !M.leaf && w.length - 1 !== p; ) {
          for (var v = 1 / 0, S = 1 / 0, k = void 0, y = 0; y < M.children.length; y++) {
            var I = M.children[y], N = g(I), R = (B = b, T = I, (Math.max(T.maxX, B.maxX) - Math.min(T.minX, B.minX)) * (Math.max(T.maxY, B.maxY) - Math.min(T.minY, B.minY)) - N);
            R < S ? (S = R, v = N < v ? N : v, k = I) : R === S && N < v && (v = N, k = I);
          }
          M = k || M.children[0];
        }
        var B, T;
        return M;
      }, i.prototype._insert = function(b, M, p) {
        var w = p ? b : this.toBBox(b), v = [], S = this._chooseSubtree(w, this.data, M, v);
        for (S.children.push(b), c(S, w); M >= 0 && v[M].children.length > this._maxEntries; ) this._split(v, M), M--;
        this._adjustParentBBoxes(w, v, M);
      }, i.prototype._split = function(b, M) {
        var p = b[M], w = p.children.length, v = this._minEntries;
        this._chooseSplitAxis(p, v, w);
        var S = this._chooseSplitIndex(p, v, w), k = x(p.children.splice(S, p.children.length - S));
        k.height = p.height, k.leaf = p.leaf, a(p, this.toBBox), a(k, this.toBBox), M ? b[M - 1].children.push(k) : this._splitRoot(p, k);
      }, i.prototype._splitRoot = function(b, M) {
        this.data = x([b, M]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(b, M, p) {
        for (var w, v, S, k, y, I, N, R = 1 / 0, B = 1 / 0, T = M; T <= p - M; T++) {
          var _ = f(b, 0, T, this.toBBox), A = f(b, T, p, this.toBBox), O = (v = _, S = A, k = void 0, y = void 0, I = void 0, N = void 0, k = Math.max(v.minX, S.minX), y = Math.max(v.minY, S.minY), I = Math.min(v.maxX, S.maxX), N = Math.min(v.maxY, S.maxY), Math.max(0, I - k) * Math.max(0, N - y)), C = g(_) + g(A);
          O < R ? (R = O, w = T, B = C < B ? C : B) : O === R && C < B && (B = C, w = T);
        }
        return w || p - M;
      }, i.prototype._chooseSplitAxis = function(b, M, p) {
        var w = b.leaf ? this.compareMinX : l, v = b.leaf ? this.compareMinY : u;
        this._allDistMargin(b, M, p, w) < this._allDistMargin(b, M, p, v) && b.children.sort(w);
      }, i.prototype._allDistMargin = function(b, M, p, w) {
        b.children.sort(w);
        for (var v = this.toBBox, S = f(b, 0, M, v), k = f(b, p - M, p, v), y = h(S) + h(k), I = M; I < p - M; I++) {
          var N = b.children[I];
          c(S, b.leaf ? v(N) : N), y += h(S);
        }
        for (var R = p - M - 1; R >= M; R--) {
          var B = b.children[R];
          c(k, b.leaf ? v(B) : B), y += h(k);
        }
        return y;
      }, i.prototype._adjustParentBBoxes = function(b, M, p) {
        for (var w = p; w >= 0; w--) c(M[w], b);
      }, i.prototype._condense = function(b) {
        for (var M = b.length - 1, p = void 0; M >= 0; M--) b[M].children.length === 0 ? M > 0 ? (p = b[M - 1].children).splice(p.indexOf(b[M]), 1) : this.clear() : a(b[M], this.toBBox);
      }, i;
    });
  })(je)), je.exports;
}
const hi = /* @__PURE__ */ ci(Wr);
var be = { exports: {} }, mn, is;
function di() {
  return is || (is = 1, mn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = (r - s) / 2, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[s + c * 2 + 0], g = e[s + c * 2 + 1], h = e[s + l * 2 + 0], d = e[s + l * 2 + 1], m = g > o != d > o && i < (h - u) * (o - g) / (d - g) + u;
      m && (a = !a);
    }
    return a;
  }), mn;
}
var wn, os;
function gi() {
  return os || (os = 1, wn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = r - s, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[c + s][0], g = e[c + s][1], h = e[l + s][0], d = e[l + s][1], m = g > o != d > o && i < (h - u) * (o - g) / (d - g) + u;
      m && (a = !a);
    }
    return a;
  }), wn;
}
var as;
function pi() {
  if (as) return be.exports;
  as = 1;
  var n = di(), t = gi();
  return be.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, be.exports.nested = t, be.exports.flat = n, be.exports;
}
var xe = { exports: {} }, mi = xe.exports, cs;
function wi() {
  return cs || (cs = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(mi, function(e) {
      const r = 33306690738754706e-32;
      function i(m, x, E, b, M) {
        let p, w, v, S, k = x[0], y = b[0], I = 0, N = 0;
        y > k == y > -k ? (p = k, k = x[++I]) : (p = y, y = b[++N]);
        let R = 0;
        if (I < m && N < E) for (y > k == y > -k ? (v = p - ((w = k + p) - k), k = x[++I]) : (v = p - ((w = y + p) - y), y = b[++N]), p = w, v !== 0 && (M[R++] = v); I < m && N < E; ) y > k == y > -k ? (v = p - ((w = p + k) - (S = w - p)) + (k - S), k = x[++I]) : (v = p - ((w = p + y) - (S = w - p)) + (y - S), y = b[++N]), p = w, v !== 0 && (M[R++] = v);
        for (; I < m; ) v = p - ((w = p + k) - (S = w - p)) + (k - S), k = x[++I], p = w, v !== 0 && (M[R++] = v);
        for (; N < E; ) v = p - ((w = p + y) - (S = w - p)) + (y - S), y = b[++N], p = w, v !== 0 && (M[R++] = v);
        return p === 0 && R !== 0 || (M[R++] = p), R;
      }
      function o(m) {
        return new Float64Array(m);
      }
      const a = 33306690738754716e-32, f = 22204460492503146e-32, c = 11093356479670487e-47, l = o(4), u = o(8), g = o(12), h = o(16), d = o(4);
      e.orient2d = function(m, x, E, b, M, p) {
        const w = (x - p) * (E - M), v = (m - M) * (b - p), S = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return S;
        const k = Math.abs(w + v);
        return Math.abs(S) >= a * k ? S : -(function(y, I, N, R, B, T, _) {
          let A, O, C, V, F, P, L, $, q, U, Y, X, G, H, Q, Z, K, J;
          const ot = y - B, D = N - B, z = I - T, j = R - T;
          F = (Q = ($ = ot - (L = (P = 134217729 * ot) - (P - ot))) * (U = j - (q = (P = 134217729 * j) - (P - j))) - ((H = ot * j) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = z - (L = (P = 134217729 * z) - (P - z))) * (U = D - (q = (P = 134217729 * D) - (P - D))) - ((Z = z * D) - L * q - $ * q - L * U))), l[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), l[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, l[2] = X - (J - F) + (Y - F), l[3] = J;
          let st = (function(Dt, jt) {
            let Xn = jt[0];
            for (let an = 1; an < Dt; an++) Xn += jt[an];
            return Xn;
          })(4, l), et = f * _;
          if (st >= et || -st >= et || (A = y - (ot + (F = y - ot)) + (F - B), C = N - (D + (F = N - D)) + (F - B), O = I - (z + (F = I - z)) + (F - T), V = R - (j + (F = R - j)) + (F - T), A === 0 && O === 0 && C === 0 && V === 0) || (et = c * _ + r * Math.abs(st), (st += ot * V + j * A - (z * C + D * O)) >= et || -st >= et)) return st;
          F = (Q = ($ = A - (L = (P = 134217729 * A) - (P - A))) * (U = j - (q = (P = 134217729 * j) - (P - j))) - ((H = A * j) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = O - (L = (P = 134217729 * O) - (P - O))) * (U = D - (q = (P = 134217729 * D) - (P - D))) - ((Z = O * D) - L * q - $ * q - L * U))), d[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), d[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, d[2] = X - (J - F) + (Y - F), d[3] = J;
          const ct = i(4, l, 4, d, u);
          F = (Q = ($ = ot - (L = (P = 134217729 * ot) - (P - ot))) * (U = V - (q = (P = 134217729 * V) - (P - V))) - ((H = ot * V) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = z - (L = (P = 134217729 * z) - (P - z))) * (U = C - (q = (P = 134217729 * C) - (P - C))) - ((Z = z * C) - L * q - $ * q - L * U))), d[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), d[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, d[2] = X - (J - F) + (Y - F), d[3] = J;
          const Mt = i(ct, u, 4, d, g);
          F = (Q = ($ = A - (L = (P = 134217729 * A) - (P - A))) * (U = V - (q = (P = 134217729 * V) - (P - V))) - ((H = A * V) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = O - (L = (P = 134217729 * O) - (P - O))) * (U = C - (q = (P = 134217729 * C) - (P - C))) - ((Z = O * C) - L * q - $ * q - L * U))), d[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), d[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, d[2] = X - (J - F) + (Y - F), d[3] = J;
          const kt = i(Mt, g, 4, d, h);
          return h[kt - 1];
        })(m, x, E, b, M, p, k);
      }, e.orient2dfast = function(m, x, E, b, M, p) {
        return (x - p) * (E - M) - (m - M) * (b - p);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(xe, xe.exports)), xe.exports;
}
var fs;
function vi() {
  if (fs) return Le.exports;
  fs = 1;
  var n = ui(), t = hi, e = pi(), s = wi().orient2d;
  t.default && (t = t.default), Le.exports = r, Le.exports.default = r;
  function r(p, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var S = h(p), k = new n(16);
    k.toBBox = function(L) {
      return {
        minX: L[0],
        minY: L[1],
        maxX: L[0],
        maxY: L[1]
      };
    }, k.compareMinX = function(L, $) {
      return L[0] - $[0];
    }, k.compareMinY = function(L, $) {
      return L[1] - $[1];
    }, k.load(p);
    for (var y = [], I = 0, N; I < S.length; I++) {
      var R = S[I];
      k.remove(R), N = d(R, N), y.push(N);
    }
    var B = new n(16);
    for (I = 0; I < y.length; I++) B.insert(g(y[I]));
    for (var T = w * w, _ = v * v; y.length; ) {
      var A = y.shift(), O = A.p, C = A.next.p, V = m(O, C);
      if (!(V < _)) {
        var F = V / T;
        R = i(k, A.prev.p, O, C, A.next.next.p, F, B), R && Math.min(m(R, O), m(R, C)) <= F && (y.push(A), y.push(d(R, A)), k.remove(R), B.remove(A), B.insert(g(A)), B.insert(g(A.next)));
      }
    }
    A = N;
    var P = [];
    do
      P.push(A.p), A = A.next;
    while (A !== N);
    return P.push(A.p), P;
  }
  function i(p, w, v, S, k, y, I) {
    for (var N = new t([], o), R = p.data; R; ) {
      for (var B = 0; B < R.children.length; B++) {
        var T = R.children[B], _ = R.leaf ? x(T, v, S) : a(v, S, T);
        _ > y || N.push({
          node: T,
          dist: _
        });
      }
      for (; N.length && !N.peek().node.children; ) {
        var A = N.pop(), O = A.node, C = x(O, w, v), V = x(O, S, k);
        if (A.dist < C && A.dist < V && c(v, O, I) && c(S, O, I)) return O;
      }
      R = N.pop(), R && (R = R.node);
    }
    return null;
  }
  function o(p, w) {
    return p.dist - w.dist;
  }
  function a(p, w, v) {
    if (f(p, v) || f(w, v)) return 0;
    var S = E(p[0], p[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (S === 0) return 0;
    var k = E(p[0], p[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (k === 0) return 0;
    var y = E(p[0], p[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (y === 0) return 0;
    var I = E(p[0], p[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return I === 0 ? 0 : Math.min(S, k, y, I);
  }
  function f(p, w) {
    return p[0] >= w.minX && p[0] <= w.maxX && p[1] >= w.minY && p[1] <= w.maxY;
  }
  function c(p, w, v) {
    for (var S = Math.min(p[0], w[0]), k = Math.min(p[1], w[1]), y = Math.max(p[0], w[0]), I = Math.max(p[1], w[1]), N = v.search({ minX: S, minY: k, maxX: y, maxY: I }), R = 0; R < N.length; R++)
      if (u(N[R].p, N[R].next.p, p, w)) return !1;
    return !0;
  }
  function l(p, w, v) {
    return s(p[0], p[1], w[0], w[1], v[0], v[1]);
  }
  function u(p, w, v, S) {
    return p !== S && w !== v && l(p, w, v) > 0 != l(p, w, S) > 0 && l(v, S, p) > 0 != l(v, S, w) > 0;
  }
  function g(p) {
    var w = p.p, v = p.next.p;
    return p.minX = Math.min(w[0], v[0]), p.minY = Math.min(w[1], v[1]), p.maxX = Math.max(w[0], v[0]), p.maxY = Math.max(w[1], v[1]), p;
  }
  function h(p) {
    for (var w = p[0], v = p[0], S = p[0], k = p[0], y = 0; y < p.length; y++) {
      var I = p[y];
      I[0] < w[0] && (w = I), I[0] > S[0] && (S = I), I[1] < v[1] && (v = I), I[1] > k[1] && (k = I);
    }
    var N = [w, v, S, k], R = N.slice();
    for (y = 0; y < p.length; y++)
      e(p[y], N) || R.push(p[y]);
    return M(R);
  }
  function d(p, w) {
    var v = {
      p,
      prev: null,
      next: null,
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0
    };
    return w ? (v.next = w.next, v.prev = w, w.next.prev = v, w.next = v) : (v.prev = v, v.next = v), v;
  }
  function m(p, w) {
    var v = p[0] - w[0], S = p[1] - w[1];
    return v * v + S * S;
  }
  function x(p, w, v) {
    var S = w[0], k = w[1], y = v[0] - S, I = v[1] - k;
    if (y !== 0 || I !== 0) {
      var N = ((p[0] - S) * y + (p[1] - k) * I) / (y * y + I * I);
      N > 1 ? (S = v[0], k = v[1]) : N > 0 && (S += y * N, k += I * N);
    }
    return y = p[0] - S, I = p[1] - k, y * y + I * I;
  }
  function E(p, w, v, S, k, y, I, N) {
    var R = v - p, B = S - w, T = I - k, _ = N - y, A = p - k, O = w - y, C = R * R + B * B, V = R * T + B * _, F = T * T + _ * _, P = R * A + B * O, L = T * A + _ * O, $ = C * F - V * V, q, U, Y, X, G = $, H = $;
    $ === 0 ? (U = 0, G = 1, X = L, H = F) : (U = V * L - F * P, X = C * L - V * P, U < 0 ? (U = 0, X = L, H = F) : U > G && (U = G, X = L + V, H = F)), X < 0 ? (X = 0, -P < 0 ? U = 0 : -P > C ? U = G : (U = -P, G = C)) : X > H && (X = H, -P + V < 0 ? U = 0 : -P + V > C ? U = G : (U = -P + V, G = C)), q = U === 0 ? 0 : U / G, Y = X === 0 ? 0 : X / H;
    var Q = (1 - q) * p + q * v, Z = (1 - q) * w + q * S, K = (1 - Y) * k + Y * I, J = (1 - Y) * y + Y * N, ot = K - Q, D = J - Z;
    return ot * ot + D * D;
  }
  function b(p, w) {
    return p[0] === w[0] ? p[1] - w[1] : p[0] - w[0];
  }
  function M(p) {
    p.sort(b);
    for (var w = [], v = 0; v < p.length; v++) {
      for (; w.length >= 2 && l(w[w.length - 2], w[w.length - 1], p[v]) <= 0; )
        w.pop();
      w.push(p[v]);
    }
    for (var S = [], k = p.length - 1; k >= 0; k--) {
      for (; S.length >= 2 && l(S[S.length - 2], S[S.length - 1], p[k]) <= 0; )
        S.pop();
      S.push(p[k]);
    }
    return S.pop(), w.pop(), w.concat(S);
  }
  return Le.exports;
}
var bi = vi();
const yi = /* @__PURE__ */ ai(bi);
function ls(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (On(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = yi(e, t.concavity);
  return s.length > 3 ? pe([s], t.properties) : null;
}
const us = Math.pow(2, -52), $e = new Uint32Array(512);
class tn {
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
  static from(t, e = Ei, s = _i) {
    const r = t.length, i = new Float64Array(r * 2);
    for (let o = 0; o < r; o++) {
      const a = t[o];
      i[2 * o] = e(a), i[2 * o + 1] = s(a);
    }
    return new tn(i);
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
    const { coords: t, _hullPrev: e, _hullNext: s, _hullTri: r, _hullHash: i } = this, o = t.length >> 1;
    let a = 1 / 0, f = 1 / 0, c = -1 / 0, l = -1 / 0;
    for (let y = 0; y < o; y++) {
      const I = t[2 * y], N = t[2 * y + 1];
      I < a && (a = I), N < f && (f = N), I > c && (c = I), N > l && (l = N), this._ids[y] = y;
    }
    const u = (a + c) / 2, g = (f + l) / 2;
    let h = 0, d = 0, m = 0;
    for (let y = 0, I = 1 / 0; y < o; y++) {
      const N = vn(u, g, t[2 * y], t[2 * y + 1]);
      N < I && (h = y, I = N);
    }
    const x = t[2 * h], E = t[2 * h + 1];
    for (let y = 0, I = 1 / 0; y < o; y++) {
      if (y === h) continue;
      const N = vn(x, E, t[2 * y], t[2 * y + 1]);
      N < I && N > 0 && (d = y, I = N);
    }
    let b = t[2 * d], M = t[2 * d + 1], p = 1 / 0;
    for (let y = 0; y < o; y++) {
      if (y === h || y === d) continue;
      const I = ki(x, E, b, M, t[2 * y], t[2 * y + 1]);
      I < p && (m = y, p = I);
    }
    let w = t[2 * m], v = t[2 * m + 1];
    if (p === 1 / 0) {
      for (let N = 0; N < o; N++)
        this._dists[N] = t[2 * N] - t[0] || t[2 * N + 1] - t[1];
      ue(this._ids, this._dists, 0, o - 1);
      const y = new Uint32Array(o);
      let I = 0;
      for (let N = 0, R = -1 / 0; N < o; N++) {
        const B = this._ids[N], T = this._dists[B];
        T > R && (y[I++] = B, R = T);
      }
      this.hull = y.subarray(0, I), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (at(x, E, b, M, w, v) < 0) {
      const y = d, I = b, N = M;
      d = m, b = w, M = v, m = y, w = I, v = N;
    }
    const S = Si(x, E, b, M, w, v);
    this._cx = S.x, this._cy = S.y;
    for (let y = 0; y < o; y++)
      this._dists[y] = vn(t[2 * y], t[2 * y + 1], S.x, S.y);
    ue(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let k = 3;
    s[h] = e[m] = d, s[d] = e[h] = m, s[m] = e[d] = h, r[h] = 0, r[d] = 1, r[m] = 2, i.fill(-1), i[this._hashKey(x, E)] = h, i[this._hashKey(b, M)] = d, i[this._hashKey(w, v)] = m, this.trianglesLen = 0, this._addTriangle(h, d, m, -1, -1, -1);
    for (let y = 0, I = 0, N = 0; y < this._ids.length; y++) {
      const R = this._ids[y], B = t[2 * R], T = t[2 * R + 1];
      if (y > 0 && Math.abs(B - I) <= us && Math.abs(T - N) <= us || (I = B, N = T, R === h || R === d || R === m)) continue;
      let _ = 0;
      for (let F = 0, P = this._hashKey(B, T); F < this._hashSize && (_ = i[(P + F) % this._hashSize], !(_ !== -1 && _ !== s[_])); F++)
        ;
      _ = e[_];
      let A = _, O;
      for (; O = s[A], at(B, T, t[2 * A], t[2 * A + 1], t[2 * O], t[2 * O + 1]) >= 0; )
        if (A = O, A === _) {
          A = -1;
          break;
        }
      if (A === -1) continue;
      let C = this._addTriangle(A, R, s[A], -1, -1, r[A]);
      r[R] = this._legalize(C + 2), r[A] = C, k++;
      let V = s[A];
      for (; O = s[V], at(B, T, t[2 * V], t[2 * V + 1], t[2 * O], t[2 * O + 1]) < 0; )
        C = this._addTriangle(V, R, O, r[R], -1, r[V]), r[R] = this._legalize(C + 2), s[V] = V, k--, V = O;
      if (A === _)
        for (; O = e[A], at(B, T, t[2 * O], t[2 * O + 1], t[2 * A], t[2 * A + 1]) < 0; )
          C = this._addTriangle(O, R, A, -1, r[A], r[O]), this._legalize(C + 2), r[O] = C, s[A] = A, k--, A = O;
      this._hullStart = e[R] = A, s[A] = e[V] = R, s[R] = V, i[this._hashKey(B, T)] = R, i[this._hashKey(t[2 * A], t[2 * A + 1])] = A;
    }
    this.hull = new Uint32Array(k);
    for (let y = 0, I = this._hullStart; y < k; y++)
      this.hull[y] = I, I = s[I];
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
    return Math.floor(xi(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(t) {
    const { _triangles: e, _halfedges: s, coords: r } = this;
    let i = 0, o = 0;
    for (; ; ) {
      const a = s[t], f = t - t % 3;
      if (o = f + (t + 2) % 3, a === -1) {
        if (i === 0) break;
        t = $e[--i];
        continue;
      }
      const c = a - a % 3, l = f + (t + 1) % 3, u = c + (a + 2) % 3, g = e[o], h = e[t], d = e[l], m = e[u];
      if (Mi(
        r[2 * g],
        r[2 * g + 1],
        r[2 * h],
        r[2 * h + 1],
        r[2 * d],
        r[2 * d + 1],
        r[2 * m],
        r[2 * m + 1]
      )) {
        e[t] = m, e[a] = g;
        const E = s[u];
        if (E === -1) {
          let M = this._hullStart;
          do {
            if (this._hullTri[M] === u) {
              this._hullTri[M] = t;
              break;
            }
            M = this._hullPrev[M];
          } while (M !== this._hullStart);
        }
        this._link(t, E), this._link(a, s[o]), this._link(o, u);
        const b = c + (a + 1) % 3;
        i < $e.length && ($e[i++] = b);
      } else {
        if (i === 0) break;
        t = $e[--i];
      }
    }
    return o;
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
  _addTriangle(t, e, s, r, i, o) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = e, this._triangles[a + 2] = s, this._link(a, r), this._link(a + 1, i), this._link(a + 2, o), this.trianglesLen += 3, a;
  }
}
function xi(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function vn(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function Mi(n, t, e, s, r, i, o, a) {
  const f = n - o, c = t - a, l = e - o, u = s - a, g = r - o, h = i - a, d = f * f + c * c, m = l * l + u * u, x = g * g + h * h;
  return f * (u * x - m * h) - c * (l * x - m * g) + d * (l * h - u * g) < 0;
}
function ki(n, t, e, s, r, i) {
  const o = e - n, a = s - t, f = r - n, c = i - t, l = o * o + a * a, u = f * f + c * c, g = 0.5 / (o * c - a * f), h = (c * l - a * u) * g, d = (o * u - f * l) * g;
  return h * h + d * d;
}
function Si(n, t, e, s, r, i) {
  const o = e - n, a = s - t, f = r - n, c = i - t, l = o * o + a * a, u = f * f + c * c, g = 0.5 / (o * c - a * f), h = n + (c * l - a * u) * g, d = t + (o * u - f * l) * g;
  return { x: h, y: d };
}
function ue(n, t, e, s) {
  if (s - e <= 20)
    for (let r = e + 1; r <= s; r++) {
      const i = n[r], o = t[i];
      let a = r - 1;
      for (; a >= e && t[n[a]] > o; ) n[a + 1] = n[a--];
      n[a + 1] = i;
    }
  else {
    const r = e + s >> 1;
    let i = e + 1, o = s;
    ye(n, r, i), t[n[e]] > t[n[s]] && ye(n, e, s), t[n[i]] > t[n[s]] && ye(n, i, s), t[n[e]] > t[n[i]] && ye(n, e, i);
    const a = n[i], f = t[a];
    for (; ; ) {
      do
        i++;
      while (t[n[i]] < f);
      do
        o--;
      while (t[n[o]] > f);
      if (o < i) break;
      ye(n, i, o);
    }
    n[e + 1] = n[o], n[o] = a, s - i + 1 >= o - e ? (ue(n, t, i, s), ue(n, t, e, o - 1)) : (ue(n, t, e, o - 1), ue(n, t, i, s));
  }
}
function ye(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function Ei(n) {
  return n[0];
}
function _i(n) {
  return n[1];
}
class Ai {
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
    const s = Math.floor(t / this.width), i = 1 << t % this.width;
    return this.bs[s] ^= (-Number(e) ^ this.bs[s]) & i, e;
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
    let i = Math.floor(t / e);
    if (i >= r) return -1;
    const o = t % e;
    let a = s[i] >>> o << o;
    for (; ; ) {
      if (a !== 0) return i * e + (31 - Math.clz32(a & -a));
      if (i++, i >= r) return -1;
      a = s[i];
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
class hs extends Ai {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Ct(n) {
  return n % 3 === 2 ? n - 2 : n + 1;
}
function Rt(n) {
  return n % 3 === 0 ? n + 2 : n - 1;
}
function Ge(n, t, e, s, r, i, o, a) {
  const f = at(n, t, r, i, o, a), c = at(e, s, r, i, o, a);
  if (f > 0 && c > 0 || f < 0 && c < 0)
    return !1;
  const l = at(r, i, n, t, e, s), u = at(o, a, n, t, e, s);
  return l > 0 && u > 0 || l < 0 && u < 0 ? !1 : f === 0 && c === 0 && l === 0 && u === 0 ? !(Math.max(r, o) < Math.min(n, e) || Math.max(n, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, s) || Math.max(t, s) < Math.min(i, a)) : !0;
}
class Ii {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class re extends Ii {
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
    const s = 2 ** 32 - 1, r = t.coords.length >> 1, i = t.triangles.length;
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new hs(i), this.consd = new hs(i);
    for (let o = 0; o < i; o++) {
      const a = t.triangles[o];
      this.vertMap[a] === s && this.updateVert(o);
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
    const e = new re({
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
    const i = this.vertMap[t], o = this.maxConstrainSteps();
    let a = 0, f = i;
    do {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = s[f], g = Ct(f);
      if (u === e)
        return this.protect(f);
      const h = Rt(f), d = s[h];
      if (d === e)
        return this.protect(g), g;
      if (this.intersectSegments(t, e, d, u)) {
        f = h;
        break;
      }
      f = r[g];
    } while (f !== -1 && f !== i);
    let c = f, l = -1;
    for (; f !== -1; ) {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = r[f], g = Rt(f), h = Rt(u), d = Ct(u);
      if (u === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(f))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, e, s[f]) || this.isCollinear(t, e, s[u]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        s[f],
        s[u],
        s[g],
        s[h]
      )) {
        if (l === -1 && (l = f), s[h] === e) {
          if (f === l)
            throw new Error("Infinite loop: non-convex quadrilateral");
          f = l, l = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          s[h],
          s[u]
        ))
          f = h;
        else if (this.intersectSegments(
          t,
          e,
          s[d],
          s[h]
        ))
          f = d;
        else if (l === f)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(f), this.intersectSegments(
        t,
        e,
        s[g],
        s[h]
      ) && (l === -1 && (l = g), l === g))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      s[h] === e ? (c = h, f = l, l = -1) : this.intersectSegments(
        t,
        e,
        s[d],
        s[h]
      ) && (f = d);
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
    const { halfedges: e } = this.del, s = this.flips, r = this.consd, i = e.length;
    let o = 0;
    const a = (c) => {
      if (r.has(c))
        return;
      s.delete(c);
      const l = e[c];
      l !== -1 && (s.delete(l), this.isDelaunay(c) || (this.flipDiagonal(c), o++));
    };
    let f = !(t && this.cleaned);
    do {
      if (o = 0, f)
        for (let c = 0; c < i; c++)
          a(c);
      else
        for (let c = s.next(0); c !== -1 && c < i; c = s.next(c + 1))
          a(c);
      f = !1;
    } while (t && o > 0);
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
    const { triangles: s, halfedges: r } = this.del, i = s.length / 3, o = (d, m, x) => {
      const E = t(m), b = t(x);
      return t(d).some((M) => E.includes(M) && b.includes(M));
    }, a = (d) => o(s[d * 3], s[d * 3 + 1], s[d * 3 + 2]), f = (d, m, x, E) => Math.sign(at(d[m * 2], d[m * 2 + 1], d[x * 2], d[x * 2 + 1], d[E * 2], d[E * 2 + 1])), c = e.map((d) => {
      let m = 0;
      for (let x = 0; x < i; x++) m += f(d, s[x * 3], s[x * 3 + 1], s[x * 3 + 2]);
      return m < 0 ? -1 : 1;
    }), l = (d) => {
      if (this.consd.has(d)) return !1;
      const m = r[d];
      if (m === -1) return !1;
      const x = s[d], E = s[Ct(d)], b = s[Rt(d)], M = s[Rt(m)];
      return e.every((p, w) => f(p, b, x, M) === c[w] && f(p, M, E, b) === c[w]);
    };
    let u = 0, g = !0;
    for (; g; ) {
      g = !1;
      for (let d = 0; d < i; d++)
        if (a(d))
          for (let m = 0; m < 3; m++) {
            const x = d * 3 + m;
            if (!l(x)) continue;
            const E = r[x], b = s[x], M = s[Ct(x)], p = s[Rt(x)], w = s[Rt(E)];
            if (!(o(p, b, w) && o(w, M, p))) {
              this.protect(this.flipDiagonal(x)), u++, g = !0;
              break;
            }
          }
    }
    let h = 0;
    for (let d = 0; d < i; d++) a(d) && h++;
    return { flips: u, remaining: h };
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
    const s = this.vertMap[e], { triangles: r, halfedges: i } = this.del;
    if (!(s < r.length))
      return 1 / 0;
    let o = s, a, f = 0;
    do {
      if (++f > r.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (r[o] === t)
        return o;
      a = Ct(o), o = i[a];
    } while (o !== -1 && o !== s);
    return r[Ct(a)] === t ? -a : 1 / 0;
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
    const i = e[t];
    return i !== -1 && (s.add(t), s.add(i)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.flips, i = this.consd, o = s[t], a = Rt(t), f = Ct(t), c = Rt(o), l = Ct(o), u = s[a], g = s[c];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[c], s[t] = g, r.set(t, r.has(c)) || i.set(t, i.has(c)), g !== -1 && (s[g] = t), s[a] = c, e[o] = e[a], s[o] = u, r.set(o, r.has(a)) || i.set(o, i.has(a)), u !== -1 && (s[u] = o), s[c] = a, this.markFlip(t), this.markFlip(f), this.markFlip(o), this.markFlip(l), r.add(a), i.delete(a), r.add(c), i.delete(c), this.updateVert(t), this.updateVert(f), this.updateVert(o), this.updateVert(l), a;
  }
  /**
   * Whether point p1, p2, and p are collinear.
   */
  isCollinear(t, e, s) {
    const r = this.del.coords;
    return at(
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
    const i = this.del.coords;
    return ve(
      i[t * 2],
      i[t * 2 + 1],
      i[e * 2],
      i[e * 2 + 1],
      i[s * 2],
      i[s * 2 + 1],
      i[r * 2],
      i[r * 2 + 1]
    ) < 0;
  }
  /**
   * Whether the triangles sharing edg conform to the Delaunay condition.
   */
  isDelaunay(t) {
    const { triangles: e, halfedges: s } = this.del, r = s[t];
    if (r === -1)
      return !0;
    const i = e[Rt(t)], o = e[t], a = e[Ct(t)], f = e[Rt(r)];
    return !this.inCircle(i, o, a, f);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.vertMap, i = e[t];
    let o = Rt(t), a = s[o];
    for (; a !== -1 && a !== t; )
      o = Rt(a), a = s[o];
    return r[i] = o, o;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, s, r) {
    const i = this.del.coords;
    return t === s || t === r || e === s || e === r ? !1 : Ge(
      i[t * 2],
      i[t * 2 + 1],
      i[e * 2],
      i[e * 2 + 1],
      i[s * 2],
      i[s * 2 + 1],
      i[r * 2],
      i[r * 2 + 1]
    );
  }
  static intersectSegments = Ge;
}
const ds = 1e12, gs = 500;
function Ae(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= ds && Math.abs(e) <= ds;
}
const Bn = "pairs of finite numbers with absolute values at most 1e12";
function Cn(n, t) {
  const e = Math.max(n, t);
  return e > gs ? `too many bends (${e} on one side; at most ${gs})` : void 0;
}
function Ve(n, t, e) {
  return _n(n, t, e).tin;
}
function _n(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const i = n.features.map(
    (m) => m.geometry.coordinates
  );
  for (let m = 0; m < i.length; m++)
    if (!Ae(i[m]))
      throw new Error(
        `Invalid point at points.features[${m}]: coordinates must be ${Bn}`
      );
  let o = r?.snapshot ? re.restore(r.snapshot) : void 0;
  const a = o ? void 0 : tn.from(i);
  let f = o ? o.del : a, c = 0, l;
  const u = [];
  if (f.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!o) {
      o = new re(f);
      try {
        o.constrainAll(t);
      } catch (E) {
        if (!s?.allowUnusableBoundary) throw E;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const m = s ? r?.snapshot ?? o.snapshot() : void 0, x = (E) => {
      const b = re.restore(m);
      return b.constrainAll(E), b;
    };
    for (const E of s?.hull ?? [])
      try {
        o.constrainOne(E[0], E[1]), u.push(E);
      } catch {
        o = x(u);
      }
    s?.boundary && (l = Ti(o, s.boundary), l || (o = x(u))), s && ({ remaining: c } = o.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), c -= l?.size ?? 0), f = o.del;
  }
  const g = [];
  for (let m = 0; m < f.triangles.length; m += 3)
    l?.has(m / 3) || g.push([f.triangles[m], f.triangles[m + 1], f.triangles[m + 2]]);
  const h = ["a", "b", "c"];
  return { tin: bt(
    g.map((m) => {
      const x = {}, E = m.map((b, M) => {
        const p = n.features[b], w = p.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : x[h[M]] = p.properties[e], v;
      });
      return E[3] = E[0], pe([E], x);
    })
  ), remaining: c, hasBoundary: l !== void 0, hull: u };
}
function Ti(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, i = (c) => {
    const l = s[c], u = s[Ct(c)];
    return e.get(l) === u || e.get(u) === l;
  }, o = /* @__PURE__ */ new Set(), a = [], f = (c) => {
    const l = Math.floor(c / 3);
    o.has(l) || (o.add(l), a.push(l));
  };
  for (let c = 0; c < r.length; c++)
    r[c] === -1 && !i(c) && f(c);
  for (let c = 0; c < a.length; c++)
    for (let l = a[c] * 3; l < a[c] * 3 + 3; l++) {
      if (!e.has(s[l])) return;
      r[l] !== -1 && !i(l) && f(r[l]);
    }
  return o;
}
function ae(n) {
  const t = /* @__PURE__ */ new Map(), e = [];
  if (n.forEach(([f, c], l) => {
    let u = t.get(f);
    u || t.set(f, u = /* @__PURE__ */ new Set()), !u.has(c) && (u.add(c), e.push({ i: l, x: f, y: c }));
  }), e.length < 3) return [];
  const s = (f, c, l) => at(f.x, f.y, c.x, c.y, l.x, l.y), r = [...e].sort((f, c) => f.x - c.x || f.y - c.y), i = (f) => {
    const c = [];
    for (const l of f) {
      for (; c.length >= 2 && s(c[c.length - 2], c[c.length - 1], l) <= 0; ) c.pop();
      c.push(l);
    }
    return c.pop(), c;
  }, o = [...i(r), ...i([...r].reverse())];
  if (o.length < 3) return [];
  const a = [];
  for (let f = 0; f < o.length; f++) {
    const c = o[f], l = o[(f + 1) % o.length], u = l.x - c.x, g = l.y - c.y, h = u * u + g * g, d = Math.min(c.x, l.x), m = Math.max(c.x, l.x), x = Math.min(c.y, l.y), E = Math.max(c.y, l.y), b = e.filter(
      (p) => p.x >= d && p.x <= m && p.y >= x && p.y <= E && p !== c && p !== l && s(c, l, p) === 0
    ).map((p) => ({ r: p, t: ((p.x - c.x) * u + (p.y - c.y) * g) / h })).filter(({ t: p }) => p > 0 && p < 1).sort((p, w) => p.t - w.t).map(({ r: p }) => p), M = [c, ...b, l];
    for (let p = 0; p + 1 < M.length; p++) a.push([M[p].i, M[p + 1].i]);
  }
  return a;
}
function Me([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function zt(n, t, e) {
  return oe(n, { target: { geom: t, index: e } });
}
function Jt(n) {
  return oe(n.properties.target.geom, {
    target: {
      geom: n.geometry.coordinates,
      index: n.properties.target.index
    }
  });
}
function ps(n, t) {
  const e = n.length, s = t.geometry.coordinates;
  return Array.from({ length: e }, (r, i) => i).map((r) => {
    const i = (r + 1) % e, o = n[r], a = n[i], f = o.geometry.coordinates, c = Math.atan2(
      f[0] - s[0],
      f[1] - s[1]
    ), l = [t, o, a, t].map(
      (h) => h.geometry.coordinates
    ), u = {
      a: {
        geom: t.properties.target.geom,
        index: t.properties.target.index
      },
      b: {
        geom: o.properties.target.geom,
        index: o.properties.target.index
      },
      c: {
        geom: a.properties.target.geom,
        index: a.properties.target.index
      }
    }, g = bt([
      pe([l], u)
    ]);
    return [c, g];
  }).reduce(
    (r, i) => (r[0].push(i[0]), r[1].push(i[1]), r),
    [[], []]
  );
}
const Pn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Fi(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function ms(n, t, e) {
  return Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1]));
}
function he(n, t = -1, e) {
  let s = 0;
  for (const r of n.features) {
    const { a: i, b: o, c: a } = r.properties;
    if (![i, o, a].some(
      ({ index: g }) => typeof g == "string" && g.startsWith("b")
    ) || e && [i, o, a].some(({ index: g }) => e(g))) continue;
    const [f, c, l] = r.geometry.coordinates[0];
    ms(f, c, l) * ms(i.geom, o.geom, a.geom) * t <= 0 && s++;
  }
  return s;
}
function me(n, t, e) {
  if (n.some(([o, a]) => o === t[0] && a === t[1])) return !1;
  const s = n.map(
    ([o, a]) => Math.atan2(a - t[1], o - t[0])
  ), r = 2 * Math.PI;
  let i = 0;
  for (let o = 0; o < s.length; o++) {
    const f = (e * (s[(o + 1) % s.length] - s[o]) + r) % r;
    if (!(f > 0 && f < Math.PI)) return !1;
    i += f;
  }
  return Math.abs(i - r) < 1e-6;
}
function Ni(n, t) {
  const e = new Set(
    t.forw.map(({ geometry: r }) => String(r.coordinates))
  ), s = new Set(
    t.bakw.map(({ geometry: r }) => String(r.coordinates))
  );
  return n.filter(({ forw: r, bakw: i }) => {
    const o = String(r), a = String(i);
    return e.has(o) || s.has(a) ? !1 : (e.add(o), s.add(a), !0);
  });
}
function ws(n, t, e, s, r, i = /* @__PURE__ */ new Set(), o, a) {
  const { minx: f, maxx: c, miny: l, maxy: u, centroid: g } = n, h = c - f, d = u - l, m = e.forw.length, x = Array.from({ length: m }, () => []);
  let E = 1;
  for (const [k, y] of e.edges)
    k < s && x[k].push(E), x[y].push(E), y < s && E++;
  const b = (k) => k.slice(0, m).map(({ geometry: y }) => y.coordinates), M = ae(b(e.forw)), p = {
    forw: M.filter((k) => !i.has(Me(k))),
    bakw: ae(b(e.bakw))
  }, w = [0], v = (k) => k >= m ? w : x[k];
  let S;
  for (const k of Pn) {
    const y = o?.get(k) ?? { forwReuse: {} };
    o?.set(k, y);
    const I = y.vertices ?? (y.vertices = Ni(
      t(
        {
          ...n,
          minx: f - k * h,
          maxx: c + k * h,
          miny: l - k * d,
          maxy: u + k * d
        },
        !0
      ),
      e
    ));
    if (r && (I.length < 4 || !I.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const N = I.map(
      ({ forw: X, bakw: G }, H) => zt(X, G, `b${H}`)
    ), R = bt([...e.forw, ...N]), B = bt([
      ...e.bakw,
      ...N.map(Jt)
    ]), T = [R, B].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [G, H]
            }
          }) => [G, H]
        )
      )
    ), A = r !== void 0 || me(
      I.map((X) => X.forw),
      g.forw,
      -1
    ) && me(
      I.map((X) => X.bakw),
      g.bakw,
      1
    ) ? I.map((X, G) => [
      m + G,
      m + (G + 1) % I.length
    ]) : void 0, O = { groupsOf: v, planes: T, boundary: A, allowUnusableBoundary: r !== void 0 }, C = r?.orientation ?? -1, V = _n(
      R,
      e.edges,
      "target",
      { ...O, hull: p.forw },
      y.forwReuse
    ), F = y.geographic ?? (y.geographic = (() => {
      const X = _n(B, e.edges, "target", {
        ...O,
        hull: p.bakw
      });
      return { built: X, flips: he(X.tin, C) };
    })()), P = F.built, L = V.tin, $ = {
      ...P.tin,
      features: [...P.tin.features]
    }, q = he(L, C) + F.flips, U = {
      vertices: I,
      forw: L,
      bakw: $,
      diagnostics: {
        margin: k,
        boundaryTriangleFlips: q,
        remainingForbiddenTriangles: V.remaining + P.remaining
      },
      hasMapBoundary: V.hasBoundary,
      hasBoundary: V.hasBoundary && P.hasBoundary,
      forwHull: { all: M, applied: V.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if ((a ? he(L, C, a) + he(P.tin, C, a) : q) === 0 && U.hasBoundary)
      return U;
    Fi(U, S) && (S = U);
  }
  return S;
}
const Oi = 1 / 256, vs = 1e-9;
function Ri(n, t) {
  const e = [[], [], [], []], s = [];
  return Object.keys(n).forEach((r) => {
    const i = n[r], o = i.forw, a = i.bakw, f = [
      o[0] - t.forw[0],
      o[1] - t.forw[1]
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
function fr(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), f = Math.hypot(o[0], o[1]);
    if (f === 0) return;
    const c = a / f, l = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, c), e += Math.cos(l), s += Math.sin(l);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const Bi = 0.6, Ci = 3, Pi = 0.5;
function Di(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Pi)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Li(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Bi * e);
  return Di(s.length >= Ci ? s : n) ?? fr(n);
}
function $i(n, t, e, s) {
  const { perQuad: r, aggregate: i } = Ri(n, t), o = r.every((l) => l.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], f = s === "farLsq" ? Li : fr, c = a.map((l) => f(l));
  return c.length === 1 ? [c[0], c[0], c[0], c[0]] : c;
}
function Vi(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function zi(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], i = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], o = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function Ui(n, t, e, s) {
  const r = t[0] - n[0], i = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = s[0] - e[0], a = s[1] - e[1], f = e[0] - n[0], c = e[1] - n[1], l = r * a - i * o;
  if (Math.abs(l) < 1e-12) return null;
  const u = (f * a - c * o) / l, g = (f * i - c * r) / l;
  return u <= 1e-10 || g < -1e-10 || g > 1 + 1e-10 ? null : { t: u, point: [n[0] + u * r, n[1] + u * i] };
}
function Xi(n, t, e) {
  const s = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < s; o++) {
    const a = (o + 1) % s, f = Ui(
      n,
      t,
      e[o].bakw,
      e[a].bakw
    );
    f && f.t > r && (r = f.t, i = f.point);
  }
  return i;
}
function Ke(n, t) {
  return Math.floor(An(n, t) / 10) % 36;
}
function An(n, t) {
  const s = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function bs(n, t, e, s, r, i) {
  const o = t[0] - n[0], a = t[1] - n[1];
  if (o === 0 && a === 0) return null;
  const f = [];
  if (o !== 0)
    for (const l of [e, s]) {
      const u = (l - n[0]) / o;
      if (u > 0) {
        const g = n[1] + u * a;
        g >= r && g <= i && f.push({ t: u, x: l, y: g });
      }
    }
  if (a !== 0)
    for (const l of [r, i]) {
      const u = (l - n[1]) / a;
      if (u > 0) {
        const g = n[0] + u * o;
        g >= e && g <= s && f.push({ t: u, x: g, y: l });
      }
    }
  if (f.length === 0) return null;
  f.sort((l, u) => l.t - u.t);
  const c = f[0];
  return [c.x, c.y];
}
function qi(n, t, e, s) {
  const r = n[0], i = n[1], o = t[0], a = t[1], f = e[0], c = e[1], l = s[0], u = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(f) && Number.isFinite(c) && Number.isFinite(l) && Number.isFinite(u)) || r === f || r === l || o === f || o === l || r === o && i === a || f === l && c === u) {
    const P = oi(Wn([n, t]), Wn([e, s]));
    return P.features.length > 0 && P.features[0].geometry ? P.features[0].geometry.coordinates : null;
  }
  const g = r > o || r === o && i > a, h = g ? o : r, d = g ? a : i, m = g ? r : o, x = g ? i : a, E = f > l || f === l && c > u, b = E ? l : f, M = E ? u : c, p = E ? f : l, w = E ? c : u;
  let v, S, k, y, I, N, R, B;
  if (h < b) {
    if (m < b) return null;
    v = b, S = M, k = p, y = w, I = h, N = d, R = m, B = x;
  } else {
    if (p < h) return null;
    v = h, S = d, k = m, y = x, I = b, N = M, R = p, B = w;
  }
  const T = at(v, S, k, y, I, N), _ = at(v, S, k, y, R, B);
  if (T > 0 && _ > 0 || T < 0 && _ < 0) return null;
  const A = (B - N) * (k - v) - (R - I) * (y - S), O = (R - I) * (S - N) - (B - N) * (v - I), C = (k - v) * (S - N) - (y - S) * (v - I);
  if (A === 0) return null;
  const V = O / A, F = C / A;
  return V >= 0 && V <= 1 && F >= 0 && F <= 1 ? [v + V * (k - v), S + V * (y - S)] : null;
}
function ys(n, t, e, s = 0) {
  const r = n.length, i = new Array(r).fill(1), o = new Array(r).fill(!1);
  for (const a of t)
    for (let f = 0; f < r; f++) {
      const c = (f + 1) % r, l = qi(
        n[f].bakw,
        n[c].bakw,
        e.bakw,
        a.bakw
      );
      if (l) {
        const u = Math.sqrt(
          Math.pow(a.bakw[0] - e.bakw[0], 2) + Math.pow(a.bakw[1] - e.bakw[1], 2)
        ), g = Math.sqrt(
          Math.pow(l[0] - e.bakw[0], 2) + Math.pow(l[1] - e.bakw[1], 2)
        ), h = u / g;
        h > i[f] && (i[f] = h), h > i[c] && (i[c] = h), o[f] = !0, o[c] = !0;
      }
    }
  n.forEach((a, f) => {
    const c = s > 0 && o[f] ? i[f] * (1 + s) : i[f];
    a.bakw = [
      (a.bakw[0] - e.bakw[0]) * c + e.bakw[0],
      (a.bakw[1] - e.bakw[1]) * c + e.bakw[1]
    ];
  });
}
function Dn(n, t, e, s, r) {
  const { convexBuf: i, centroid: o, allGcps: a, minx: f, maxx: c, miny: l, maxy: u } = n, g = r ? void 0 : $i(i, o, t, s), d = [
    [f, l],
    [c, l],
    [c, u],
    [f, u]
  ].map((k) => ({
    forw: k,
    bakw: r ? r(k) : zi(
      k,
      o,
      g[Vi(k, o.forw)]
    )
  }));
  if (d.sort(
    (k, y) => Math.atan2(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ys(d, a, o, n.clearance ? Oi : 0), !e || n.ring?.cornersOnly) return d;
  const m = 4, x = d.map(
    (k) => Math.atan2(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1])
  ), E = d.map(
    (k) => Math.atan2(
      k.bakw[0] - o.bakw[0],
      -(k.bakw[1] - o.bakw[1])
    )
  );
  function b(k) {
    for (let y = 0; y < m; y++) {
      const I = (y + 1) % m, N = x[y], R = y < m - 1 ? x[I] : x[I] + 2 * Math.PI;
      let B = k;
      for (; B < N; ) B += 2 * Math.PI;
      for (; B >= N + 2 * Math.PI; ) B -= 2 * Math.PI;
      if (B >= N && B < R)
        return { i: y, j: I, frac: (B - N) / (R - N) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function M(k) {
    const { i: y, j: I, frac: N } = b(k), R = E[y];
    let T = E[I] - R;
    for (; T > Math.PI; ) T -= 2 * Math.PI;
    for (; T < -Math.PI; ) T += 2 * Math.PI;
    return R + N * T;
  }
  const p = new Set(
    d.map(
      (k) => Math.floor(An(k.forw, o.forw) / 10) % 36
    )
  ), w = a.map((k) => ({
    forw: k.forw,
    bakw: k.bakw,
    angleDeg: An(k.forw, o.forw),
    forwDist: Math.hypot(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1])
  })), v = [];
  for (let k = 0; k < 36; k++) {
    if (p.has(k) || n.ring?.skipBins?.has(k)) continue;
    const y = k * 10, I = w.filter((F) => {
      if (F.forwDist === 0) return !1;
      const P = ((F.angleDeg - y) % 360 + 360) % 360;
      return P < 10 + vs || P > 360 - vs;
    });
    let N = null;
    if (I.length > 0) {
      const F = I.reduce((P, L) => L.forwDist > P.forwDist ? L : P);
      N = bs(o.forw, F.forw, f, c, l, u);
    }
    if (!N) {
      const F = (y + 5) % 360 * (Math.PI / 180), P = [
        o.forw[0] + Math.sin(F),
        o.forw[1] + Math.cos(F)
      ];
      N = bs(o.forw, P, f, c, l, u);
    }
    if (!N) continue;
    const [R, B] = N, T = 1e-9 * Math.max(c - f, u - l);
    if ([...d, ...v].some(
      (F) => Math.abs(F.forw[0] - R) <= T && Math.abs(F.forw[1] - B) <= T
    )) continue;
    if (r) {
      v.push({ forw: N, bakw: r(N) });
      continue;
    }
    const _ = [N[0] - o.forw[0], N[1] - o.forw[1]], A = Math.atan2(_[0], _[1]), O = M(A), C = [
      o.bakw[0] + Math.sin(O),
      o.bakw[1] - Math.cos(O)
    ], V = Xi(o.bakw, C, d);
    V && v.push({ forw: N, bakw: V });
  }
  const S = [...d, ...v];
  return S.sort(
    (k, y) => Math.atan2(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ys(S, a, o), S;
}
function lr(n, t = !1) {
  return Dn(n, "plain", t, t ? "farLsq" : "min");
}
function ur(n, t = !1) {
  return Dn(n, "birdeye", t, "min");
}
function hr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Dn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const i = `${s}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
function dr(n, t, e) {
  const s = n.map((a, f) => f).sort((a, f) => n[a].minx - n[f].minx), r = s.length, i = s.map((a) => t(a)), o = new Int32Array(r + 1);
  o[r] = r;
  for (let a = r - 1; a >= 0; a--) o[a] = i[a] ? a : o[a + 1];
  for (let a = 0; a < r; a++) {
    const f = n[s[a]];
    if (f.sign === 0) continue;
    const c = i[a];
    for (let l = c ? a + 1 : o[a + 1]; l < r; l = c ? l + 1 : o[l + 1]) {
      const u = n[s[l]];
      if (u.minx >= f.maxx) break;
      u.sign === 0 || u.miny >= f.maxy || f.miny >= u.maxy || e(s[a], s[l]);
    }
  }
}
const xs = (n) => typeof n == "string" && n.startsWith("b");
function Yi(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((f) => s.sign * at(o[0], o[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function ji(n) {
  const t = n.features.map((o) => {
    const { a, b: f, c } = o.properties, l = [a.geom, f.geom, c.geom], u = o.geometry.coordinates[0].slice(0, 3), g = l.map(([x]) => x), h = l.map(([, x]) => x), d = Math.sign(at(u[0][0], u[0][1], u[1][0], u[1][1], u[2][0], u[2][1])), m = Math.sign(at(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [a.index, f.index, c.index],
      f: u,
      g: l,
      sign: m,
      ratio: d * m,
      aux: [a.index, f.index, c.index].some(xs),
      minx: Math.min(...g),
      maxx: Math.max(...g),
      miny: Math.min(...h),
      maxy: Math.max(...h)
    };
  }), e = t.map((o) => o.ratio), s = e.reduce((o, a) => o + a, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((o, a) => {
    o.aux && (e[a] === 0 || e[a] !== s) && r.add(a);
  }), dr(t, (o) => t[o].aux, (o, a) => {
    Yi(t[o], t[a]) && (r.add(o), r.add(a));
  });
  const i = /* @__PURE__ */ new Map();
  for (const o of r)
    t[o].ids.forEach((a, f) => {
      xs(a) && i.set(String(a), t[o].f[f]);
    });
  return [...i.values()];
}
function tc(n) {
  return We(n, 1 / 0);
}
const Ms = 1e5, Wi = 16;
function We(n, t) {
  return Qi(n), Hi(n) ? [] : Gi(n, t);
}
function Gi(n, t) {
  return new Ji(n).findSegmentIntersections(t).map(
    (r) => oe([r.x, r.y])
  );
}
const Ki = 1 << 24;
function Hi(n) {
  const t = /* @__PURE__ */ new Map(), e = [], s = [], r = (_, A) => {
    let O = t.get(_);
    O || t.set(_, O = /* @__PURE__ */ new Map());
    let C = O.get(A);
    return C === void 0 && (C = e.length, O.set(A, C), e.push(_), s.push(A)), C;
  };
  let i = 0;
  for (const _ of n) i += _ ? _.length : 0;
  const o = i + 1, a = /* @__PURE__ */ new Set(), f = [], c = [];
  for (const _ of n) {
    const A = _ ? _.length : 0;
    if (A < 2) continue;
    let O = r(_[0][0], _[0][1]);
    for (let C = 1; C < A; C++) {
      const V = r(_[C][0], _[C][1]), F = O < V ? O * o + V : V * o + O;
      a.has(F) || (a.add(F), e[O] > e[V] ? (f.push(V), c.push(O)) : (f.push(O), c.push(V))), O = V;
    }
  }
  const l = f.length;
  if (l < 2) return !0;
  const u = new Float64Array(l), g = new Float64Array(l), h = new Float64Array(l), d = new Float64Array(l), m = new Float64Array(l), x = new Float64Array(l);
  let E = 1 / 0, b = -1 / 0, M = 0;
  for (let _ = 0; _ < l; _++)
    u[_] = e[f[_]], g[_] = s[f[_]], h[_] = e[c[_]], d[_] = s[c[_]], m[_] = Math.min(g[_], d[_]), x[_] = Math.max(g[_], d[_]), m[_] < E && (E = m[_]), x[_] > b && (b = x[_]), M += x[_] - m[_];
  const p = b - E, w = gr(p, M / l);
  if (!(w <= Ki)) return !1;
  const v = Math.min(w, l), S = pr(v, E, p), k = new Int32Array(l), y = new Int32Array(l), I = new Uint32Array(v);
  for (let _ = 0; _ < l; _++) {
    k[_] = S(m[_]), y[_] = S(x[_]);
    for (let A = k[_]; A <= y[_]; A++) I[A]++;
  }
  const N = new Uint32Array(v + 1);
  for (let _ = 0; _ < v; _++) N[_ + 1] = N[_] + I[_];
  const R = new Uint32Array(l);
  for (let _ = 0; _ < l; _++) R[_] = _;
  R.sort((_, A) => u[_] - u[A]);
  const B = new Uint32Array(N[v]), T = N.slice(0, v);
  for (let _ = 0; _ < l; _++) {
    const A = R[_];
    for (let O = k[A]; O <= y[A]; O++) B[T[O]++] = A;
  }
  for (let _ = 0; _ < v; _++) {
    const A = N[_ + 1];
    for (let O = N[_]; O < A; O++) {
      const C = B[O], V = h[C], F = m[C], P = x[C];
      for (let L = O + 1; L < A; L++) {
        const $ = B[L];
        if (V < u[$]) break;
        if (!(P < m[$] || x[$] < F) && mr(
          u[C],
          g[C],
          h[C],
          d[C],
          u[$],
          g[$],
          h[$],
          d[$]
        ))
          return !1;
      }
    }
  }
  return !0;
}
function Qi(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    Ie(s) || ie(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, i = s.length; r < i; r++) {
      const o = s[r];
      (!Ie(o) || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) && ie(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(o)}`
      );
    }
  }
}
class Ji {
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
    const e = [], s = [], r = t.map((i) => {
      const o = i ? i.length : 0;
      for (let a = 0; a < o; a++)
        e.push(i[a][0]), s.push(i[a][1]);
      return o;
    });
    this.initXYData(r, e, s);
  }
  initXYData(t, e, s) {
    const r = t.length;
    this._xx = new Float64Array(e), this._yy = new Float64Array(s), this._nn = new Uint32Array(t), this._zz = null, this._zlimit = 0, this._filteredArcIter = null, this._ii = new Uint32Array(r);
    let i = 0;
    for (let o = 0; o < r; o++)
      this._ii[o] = i, i += t[o];
    (i != this._xx.length || this._xx.length != this._yy.length) && ie("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new wo(this._xx, this._yy);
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
    const r = s.length, i = new Float64Array(r * 4), o = new Te();
    let a = 0, f, c, l;
    for (let u = 0; u < r; u++)
      f = s[u], f > 0 && (c = u * 4, l = vo(t, e, a, f), i[c++] = l[0], i[c++] = l[1], i[c++] = l[2], i[c] = l[3], a += f, o.mergeBounds(l));
    return {
      bb: i,
      bounds: o
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new Te();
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
    const s = t >= 0, r = s ? t : ~t, i = this.getRetainedInterval(), o = this._nn[r], a = s ? 1 : -1;
    let f = s ? this._ii[r] : this._ii[r] + o - 1, c = f, l = 0;
    for (let u = 1; u < o; u++)
      c += a, (i === 0 || this._zz[c] >= i) && (e(f, c, this._xx, this._yy), f = c, l++);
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
      (r, i, o, a) => {
        t += Math.abs(o[r] - o[i]), e += Math.abs(a[r] - a[i]);
      }
    );
    return [t / s || 0, e / s || 0];
  }
  /**
   * 交差判定のためのストライプ数を計算
   * 線分の平均長さに基づいて最適な分割数を決定
   */
  calcSegmentIntersectionStripeCount() {
    return gr(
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
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, i = this.calcSegmentIntersectionStripeCount(), o = new Uint32Array(i), a = pr(i, s, r), f = i + 1;
    let c;
    this.forEachSegment(
      (M, p, w, v) => {
        let S = a(v[M]);
        const k = a(v[p]);
        let y = 0;
        for (; o[S] = o[S] + 2, S != k; )
          y++, y > f && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${S}`,
            `s2=${k}`
          ), S += k > S ? 1 : -1;
      }
    );
    const l = this.getUint32Array(eo(o));
    let u = 0;
    const g = [];
    no(o, (M) => {
      const p = u;
      u += M, g.push(l.subarray(p, u));
    }), so(o, 0), this.forEachSegment(
      (M, p, w, v) => {
        let S = a(v[M]);
        const k = a(v[p]);
        let y, I, N = 0;
        for (; y = o[S], o[S] = y + 2, I = g[S], I[y] = M, I[y + 1] = p, S != k; )
          N++, N > f && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${S}`,
            `s2=${k}`
          ), S += k > S ? 1 : -1;
      }
    );
    const h = this.getVertexData(), d = t * Wi;
    let m = 0;
    const x = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Map(), b = (M) => {
      m++;
      const p = mo(M);
      return x.has(p) || (x.add(p), E.set(`${M.x}:${M.y}`, M)), E.size >= t || m >= d;
    };
    if (h.xx && h.yy)
      for (c = 0; c < i && !ro(g[c], h.xx, h.yy, b); c++)
        ;
    return Array.from(E.values());
  }
}
function gr(n, t) {
  let e = 1;
  return t > 0 && n > 0 && (e = Math.ceil(n / t / 20)), e || 1;
}
function pr(n, t, e) {
  return n > 1 ? (s) => Math.floor((n - 1) * (s - t) / e) : () => 0;
}
function ie(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Ie(n) {
  return n ? to(n) ? !0 : Zi(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function Zi(n) {
  return n != null && n.toString === String.prototype.toString;
}
function to(n) {
  return Array.isArray(n);
}
function eo(n, t) {
  Ie(n) || ie("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function no(n, t, e) {
  if (!Ie(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function so(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function ro(n, t, e, s) {
  const r = n.length - 2;
  let i, o, a, f, c, l, u, g, h, d, m, x, E, b, M, p, w;
  for (ho(t, n), p = 0; p < r; ) {
    for (i = n[p], o = n[p + 1], c = t[i], l = t[o], h = e[i], d = e[o], w = p; w < r && (w += 2, a = n[w], u = t[a], !(l < u)); ) {
      if (m = e[a], f = n[w + 1], g = t[f], x = e[f], h >= m) {
        if (h > x && d > m && d > x) continue;
      } else if (h < x && d < m && d < x) continue;
      if (!(i == a || i == f || o == a || o == f) && (E = mr(
        c,
        h,
        l,
        d,
        u,
        m,
        g,
        x
      ), E && (b = [i, o], M = [a, f], s(Es(E, b, M, t, e)) || E.length == 4 && s(Es(E.slice(2), b, M, t, e)))))
        return !0;
    }
    p += 2;
  }
  return !1;
}
function mr(n, t, e, s, r, i, o, a) {
  if (ks(n, t, e, s, r, i, o, a) && Ln(e - n, s - t, o - r, a - i) !== 0)
    return null;
  const f = io(n, t, e, s, r, i, o, a);
  let c = null;
  return f && (c = oo(n, t, e, s, r, i, o, a), c ? ks(n, t, e, s, r, i, o, a) && (c = null) : c = uo(n, t, e, s, r, i, o, a)), c;
}
function io(n, t, e, s, r, i, o, a) {
  return ke(n, t, e, s, r, i) * ke(n, t, e, s, o, a) <= 0 && ke(r, i, o, a, n, t) * ke(r, i, o, a, e, s) <= 0;
}
function ke(n, t, e, s, r, i) {
  return Ln(n - r, t - i, e - r, s - i);
}
function Ln(n, t, e, s) {
  return n * s - t * e;
}
function oo(n, t, e, s, r, i, o, a) {
  let f = ze(n, t, e, s, r, i, o, a), c;
  return f && (c = co(f[0], f[1], n, t, e, s, r, i, o, a), c == 1 ? f = ze(e, s, n, t, r, i, o, a) : c == 2 ? f = ze(r, i, o, a, n, t, e, s) : c == 3 && (f = ze(o, a, r, i, n, t, e, s))), f && lo(f, n, t, e, s, r, i, o, a), f;
}
function ze(n, t, e, s, r, i, o, a) {
  const f = Ln(e - n, s - t, o - r, a - i), c = 1e-18;
  let l;
  if (f === 0) return null;
  const u = ke(r, i, o, a, n, t) / f;
  return f <= c && f >= -c ? l = ao(n, t, e, s, r, i, o, a) : l = [n + u * (e - n), t + u * (s - t)], l;
}
function ao(n, t, e, s, r, i, o, a) {
  let f = null;
  return !Xt(n, r, o) && !Xt(t, i, a) ? f = [n, t] : !Xt(e, r, o) && !Xt(s, i, a) ? f = [e, s] : !Xt(r, n, e) && !Xt(i, t, s) ? f = [r, i] : !Xt(o, n, e) && !Xt(a, t, s) && (f = [o, a]), f;
}
function Xt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function co(n, t, ...e) {
  let s = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, f = e.length; a < f; o++, a += 2)
    i = fo(n, t, e[a], e[a + 1]), i < r && (r = i, s = o);
  return s;
}
function fo(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function lo(n, t, e, s, r, i, o, a, f) {
  let c = n[0], l = n[1];
  c = Ue(c, t, s), c = Ue(c, i, a), l = Ue(l, e, r), l = Ue(l, o, f), n[0] = c, n[1] = l;
}
function Ue(n, t, e) {
  let s;
  return Xt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function uo(n, t, e, s, r, i, o, a) {
  const f = Math.min(n, e, r, o), c = Math.max(n, e, r, o), l = Math.min(t, s, i, a), u = Math.max(t, s, i, a), g = u - l > c - f;
  let h = [];
  return (g ? Qt(t, l, u) : Qt(n, f, c)) && h.push(n, t), (g ? Qt(s, l, u) : Qt(e, f, c)) && h.push(e, s), (g ? Qt(i, l, u) : Qt(r, f, c)) && h.push(r, i), (g ? Qt(a, l, u) : Qt(o, f, c)) && h.push(o, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function ks(n, t, e, s, r, i, o, a) {
  return n == r && t == i || n == o && t == a || e == r && s == i || e == o && s == a;
}
function Qt(n, t, e) {
  return n > t && n < e;
}
function ho(n, t) {
  go(n, t), wr(n, t, 0, t.length - 2);
}
function go(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && po(t, e, e + 1);
}
function po(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function wr(n, t, e, s) {
  let r = e, i = s, o, a;
  for (; r < s; ) {
    for (o = n[t[e + s >> 2 << 1]]; r <= i; ) {
      for (; n[t[r]] < o; ) r += 2;
      for (; n[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? Ss(n, t, e, i) : wr(n, t, e, i), s - r < 40) {
      Ss(n, t, r, s);
      return;
    }
    e = r, i = s;
  }
}
function Ss(n, t, e, s) {
  let r, i;
  for (let o = e + 2; o <= s; o += 2) {
    r = t[o], i = t[o + 1];
    let a;
    for (a = o - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = i;
  }
}
function Es(n, t, e, s, r) {
  const i = n[0], o = n[1];
  t = _s(i, o, t[0], t[1], s, r), e = _s(i, o, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, f = a == t ? e : t;
  return { x: i, y: o, a, b: f };
}
function _s(n, t, e, s, r, i) {
  let o = e < s ? e : s, a = o === e ? s : e;
  return r[o] == n && i[o] == t ? a = o : r[a] == n && i[a] == t && (o = a), [o, a];
}
function mo(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class wo {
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
function vo(n, t, e, s) {
  let r = e | 0;
  const i = isNaN(s) ? n.length - r : s + r;
  let o, a, f, c, l, u;
  if (i > 0)
    f = l = n[r], c = u = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < i; r++)
    o = n[r], a = t[r], o < f && (f = o), o > l && (l = o), a < c && (c = a), a > u && (u = a);
  return [f, c, l, u];
}
class Te {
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
    return new Te(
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
    let i, o, a, f;
    if (arguments.length == 1)
      if (Ie(t)) {
        const c = t;
        i = c[0], o = c[1], a = c[2], f = c[3];
      } else {
        const c = t;
        i = c.xmin, o = c.ymin, a = c.xmax, f = c.ymax;
      }
    else
      i = t, o = e, a = s, f = r;
    return this.xmin = i, this.ymin = o, this.xmax = a, this.ymax = f, (i > a || o > f) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...e) {
    let s, r, i, o;
    return t instanceof Te ? (s = t.xmin, r = t.ymin, i = t.xmax, o = t.ymax) : e.length == 3 ? (s = t, r = e[0], i = e[1], o = e[2]) : t.length == 4 ? (s = t[0], r = t[1], i = t[2], o = t[3]) : ie("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, i, o) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), i > this.xmax && (this.xmax = i), o > this.ymax && (this.ymax = o)), this;
  }
}
function As(n) {
  const { a: t, b: e, c: s } = n.properties;
  let r = `${t.index}`, i = `${e.index}`, o = `${s.index}`, a;
  return i < r && (a = r, r = i, i = a), o < i && (a = i, i = o, o = a, i < r && (a = r, r = i, i = a)), [`${r}-${i}`, `${r}-${o}`, `${i}-${o}`, `${r}-${i}-${o}`].sort();
}
function vr(n) {
  const t = As(n.forw), e = n.forw.properties, s = n.bakw.properties;
  if (e.a.index === s.a.index && e.b.index === s.b.index && e.c.index === s.c.index)
    return t;
  const r = As(n.bakw);
  if (JSON.stringify(t) != JSON.stringify(r))
    throw `${JSON.stringify(n, null, 2)}
${JSON.stringify(t)}
${JSON.stringify(r)}`;
  return t;
}
function br(n, t, e) {
  const s = vr(t);
  for (let r = 0; r < s.length; r++) {
    const i = s[r];
    n[i] || (n[i] = []), n[i].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function bo(n, t) {
  vr(t).forEach((s) => {
    const r = n[s];
    if (!r) return;
    const i = r.filter((o) => o !== t);
    i.length === 0 ? delete n[s] : n[s] = i;
  });
}
function bn(n, t = 1e-6) {
  const [e, s] = n[0], [r, i] = n[1], [o, a] = n[2];
  return Math.abs((r - e) * (a - s) - (o - e) * (i - s)) < t;
}
function yo(n, t) {
  const e = /* @__PURE__ */ new Set();
  return n.forEach((s) => {
    if (s.length !== 2) return;
    const r = s.map((i) => `${t?.[i] ?? i}`);
    e.add(r.sort().join("-"));
  }), e;
}
function Se(n) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: n.properties[t],
    geom: n.geometry.coordinates[0][e]
  }));
}
const xo = 10, Mo = 64;
function yr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return Mo * Number.EPSILON * t * e;
}
function Ee(n, t, e) {
  return at(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function ko(n, t) {
  const e = yr([n[0], n[1], t[0], t[1]]), s = Ee(t[0], t[1], n[0]), r = Ee(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = Ee(n[0], n[1], t[0]), a = Ee(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function we(n) {
  return Math.abs(Ee(n[0], n[1], n[2])) <= yr(n);
}
function So(n) {
  return we(n);
}
function Eo(n, t, e, s, r, i) {
  if (!n && !t) return !1;
  const o = n ? 0 : 1, a = 1 - o, f = e[o], c = e[a];
  if (!f || !c) return !1;
  const l = Ot(c.geom);
  let u = !1, g = !1;
  for (let h = 0; h <= 1; h++) {
    const d = s[h];
    if (!d) continue;
    const m = [String(d.prop.index), String(f.prop.index)].sort().join("-"), x = r[m];
    if (!x || x.length < 2) continue;
    const E = x.find(
      (N) => N.bakw !== i[o].bakw
    );
    if (!E) continue;
    const M = Se(E.bakw).find(
      (N) => String(N.prop.index) !== String(d.prop.index) && String(N.prop.index) !== String(f.prop.index)
    );
    if (!M) continue;
    u = !0;
    const p = Ot(M.geom), w = Ot(d.geom), v = Ot(f.geom), S = v[0] - w[0], k = v[1] - w[1], y = S * (l[1] - w[1]) - k * (l[0] - w[0]), I = S * (p[1] - w[1]) - k * (p[0] - w[0]);
    if (y * I > 0) {
      g = !0;
      break;
    }
  }
  return u && !g;
}
function _o(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((l) => Ot(l.geom)), i = e.map((l) => Ot(l.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], f = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), c = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return f * c < 0;
  }
  return !1;
}
function Ao(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Set();
  try {
    return Io(
      n,
      t,
      e,
      i,
      s,
      r
    );
  } finally {
    if (i.size > 0)
      for (const o of [n.forw, n.bakw])
        o && (o.features = o.features.filter((a) => !i.has(a)));
  }
}
function Io(n, t, e, s, r, i) {
  const o = yo(e, r), a = /* @__PURE__ */ new Set();
  let f = !1;
  for (let c = 0; c < xo; c++) {
    let l = !1;
    for (const u of Object.keys(t)) {
      if (a.has(u)) continue;
      a.add(u);
      const g = t[u];
      if (!g || g.length < 2) continue;
      const h = u.split("-");
      if (h.length !== 2 || o.has(u)) continue;
      const d = Se(g[0].bakw), m = Se(g[1].bakw), x = Se(g[0].forw), E = Se(g[1].forw), b = h.map(
        (F) => d.find((P) => `${P.prop.index}` === F) || m.find((P) => `${P.prop.index}` === F)
      ), M = h.map(
        (F) => x.find((P) => `${P.prop.index}` === F) || E.find((P) => `${P.prop.index}` === F)
      );
      if (b.some((F) => !F) || M.some((F) => !F))
        continue;
      const p = [d, m].map(
        (F) => F.find((P) => !h.includes(`${P.prop.index}`))
      ), w = [x, E].map(
        (F) => F.find((P) => !h.includes(`${P.prop.index}`))
      );
      if (p.some((F) => !F) || w.some((F) => !F))
        continue;
      const v = g[0].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Ot(F)), S = g[1].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Ot(F)), k = g[0].forw.geometry.coordinates[0].slice(0, 3).map((F) => Ot(F)), y = g[1].forw.geometry.coordinates[0].slice(0, 3).map((F) => Ot(F)), I = bn(v), N = bn(S), R = i ? bn : So, B = R(k), T = R(y), _ = Eo(
        I,
        N,
        p,
        b,
        t,
        g
      ), A = _o(
        B,
        T,
        p,
        b
      );
      if (!(_ || A || Is(
        Ot(p[0].geom),
        S
      ) || Is(
        Ot(p[1].geom),
        v
      )))
        continue;
      const C = M.map(
        (F) => Ot(F.geom)
      ), V = w.map(
        (F) => Ot(F.geom)
      );
      if (i) {
        const F = To([
          ...C,
          ...V
        ]), P = Fo(F), L = Ts(
          C[0],
          C[1],
          V[0]
        ) + Ts(
          C[0],
          C[1],
          V[1]
        );
        if (!In(P, L))
          continue;
      } else if (!ko(
        C,
        V
      ))
        continue;
      for (const F of [g[0], g[1]])
        bo(t, F), s.add(F.forw), s.add(F.bakw);
      b.forEach((F) => {
        if (!F) return;
        const P = [
          F.geom,
          p[0].geom,
          p[1].geom,
          F.geom
        ], L = {
          a: F.prop,
          b: p[0].prop,
          c: p[1].prop
        }, $ = pe([P], L), q = le($);
        br(t, {
          forw: q,
          bakw: $
        }, n);
      }), l = !0, f = !0;
    }
    if (!l) break;
  }
  return f;
}
function Ot(n) {
  return [n[0], n[1]];
}
function Is(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], f = o - e, c = a - s, l = r - e, u = i - s, g = n[0] - e, h = n[1] - s, d = f * f + c * c, m = f * l + c * u, x = f * g + c * h, E = l * l + u * u, b = l * g + u * h, M = d * E - m * m;
  if (M === 0) return !1;
  const p = 1 / M, w = (E * x - m * b) * p, v = (d * b - m * x) * p, S = 1e-9;
  return w >= -S && v >= -S && w + v <= 1 + S;
}
function To(n) {
  const t = n.map((o) => o.slice()).filter(
    (o, a, f) => f.findIndex(
      (c) => In(c[0], o[0]) && In(c[1], o[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (o, a) => o[0] === a[0] ? o[1] - a[1] : o[0] - a[0]
  ), s = (o, a, f) => (a[0] - o[0]) * (f[1] - o[1]) - (a[1] - o[1]) * (f[0] - o[0]), r = [];
  for (const o of e) {
    for (; r.length >= 2 && s(
      r[r.length - 2],
      r[r.length - 1],
      o
    ) <= 0; )
      r.pop();
    r.push(o);
  }
  const i = [];
  for (let o = e.length - 1; o >= 0; o--) {
    const a = e[o];
    for (; i.length >= 2 && s(
      i[i.length - 2],
      i[i.length - 1],
      a
    ) <= 0; )
      i.pop();
    i.push(a);
  }
  return i.pop(), r.pop(), r.concat(i);
}
function Fo(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [i, o] = n[(e + 1) % n.length];
    t += s * o - i * r;
  }
  return Math.abs(t) / 2;
}
function Ts(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function In(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const Fs = ["a", "b", "c"], Ns = (n) => [n[0], n[1]];
function Os(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], i = Fs.map((a) => e.properties[a].geom), o = [];
    we(r.map(Ns)) && o.push("forw"), we(i.map(Ns)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: Fs.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const No = 32, Oo = (n) => [n[0], n[1]], yn = (n, t, e) => at(n[0], n[1], t[0], t[1], e[0], e[1]), de = (n) => we(n.map(Oo)), $n = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, Ro = (n) => String(n).startsWith("b");
function Bo(n, t) {
  return $n(n, t);
}
function Co(n, t, e) {
  let s = n.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < No; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((c, l) => {
      for (let u = 0; u < 3; u++) {
        const g = $n(c.ids[u], c.ids[(u + 1) % 3]), h = a.get(g);
        h ? h.push(l) : a.set(g, [l]);
      }
    });
    let f = !1;
    for (let c = 0; c < s.length; c++) {
      const l = s[c], u = de(l.paper), g = de(l.geo);
      if (!u && !g || i.has(o(l))) continue;
      const h = u !== g ? Po(s, c, u ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!h) {
        i.add(o(l));
        continue;
      }
      s = s.filter((d, m) => m !== c && m !== h.neighbor).concat(h.triangles), r.push(h.point), f = !0;
      break;
    }
    if (!f) break;
  }
  return r.length > 0 ? { triangles: s, added: r } : void 0;
}
function Po(n, t, e, s, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(Ro)) return;
  let f = 0, c = -1;
  for (let _ = 0; _ < 3; _++) {
    const A = a[e][(_ + 1) % 3], O = a[e][(_ + 2) % 3], C = Math.hypot(O[0] - A[0], O[1] - A[1]);
    C > c && (c = C, f = _);
  }
  const l = (f + 2) % 3, u = (f + 1) % 3, g = { id: a.ids[l], flat: a[e][l], full: a[o][l] }, h = { id: a.ids[f], flat: a[e][f], full: a[o][f] }, d = { id: a.ids[u], flat: a[e][u], full: a[o][u] };
  if (!(c > 0)) return;
  const m = ((h.flat[0] - g.flat[0]) * (d.flat[0] - g.flat[0]) + (h.flat[1] - g.flat[1]) * (d.flat[1] - g.flat[1])) / (c * c);
  if (!(m > 0 && m < 1)) return;
  const x = $n(g.id, d.id);
  if (r.has(x)) return;
  const E = s.get(x) ?? [];
  if (E.length !== 2) return;
  const b = E[0] === t ? E[1] : E[0], M = n[b], p = M.ids.findIndex((_) => _ !== g.id && _ !== d.id);
  if (p < 0 || de(M.paper) || de(M.geo)) return;
  const w = { id: M.ids[p], flat: M[e][p], full: M[o][p] }, v = yn(g.full, d.full, h.full), S = yn(g.full, d.full, w.full);
  if (!(v * S < 0)) return;
  const k = Math.abs(v) / (Math.abs(v) + Math.abs(S));
  if (!(k > 0 && k < 1)) return;
  const y = {
    id: i,
    full: [g.full[0] + m * (d.full[0] - g.full[0]), g.full[1] + m * (d.full[1] - g.full[1])],
    flat: [h.flat[0] + k * (w.flat[0] - h.flat[0]), h.flat[1] + k * (w.flat[1] - h.flat[1])]
  }, I = (_, A, O) => {
    const C = { [e]: [_.flat, A.flat, O.flat], [o]: [_.full, A.full, O.full] };
    return { ids: [_.id, A.id, O.id], paper: C.paper, geo: C.geo };
  }, N = [I(y, g, h), I(y, h, d), I(y, d, w), I(y, w, g)], R = (_, A) => Math.sign(yn(_[A][0], _[A][1], _[A][2])), B = I(g, d, w);
  for (const _ of N)
    if (de(_.paper) || de(_.geo) || R(_, "paper") !== R(B, "paper") || R(_, "geo") !== R(B, "geo")) return;
  const T = { [e]: y.flat, [o]: y.full };
  return {
    neighbor: b,
    triangles: N,
    point: { id: i, paper: T.paper, geo: T.geo, edge: [g.id, d.id], anchor: h.id }
  };
}
const Do = (n) => typeof n == "string" && n.startsWith("b");
function Lo(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((f) => s.sign * at(o[0], o[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function $o(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((d) => {
    const { a: m, b: x, c: E } = d.properties, b = [m.geom, x.geom, E.geom], [M, p, w] = d.geometry.coordinates[0], v = b.map(([I]) => I), S = b.map(([, I]) => I), k = Math.sign(at(M[0], M[1], p[0], p[1], w[0], w[1])), y = Math.sign(at(b[0][0], b[0][1], b[1][0], b[1][1], b[2][0], b[2][1]));
    return {
      ids: [m.index, x.index, E.index].map(String),
      g: b,
      sign: y,
      ratio: k * y,
      aux: [m.index, x.index, E.index].some(Do),
      minx: Math.min(...v),
      maxx: Math.max(...v),
      miny: Math.min(...S),
      maxy: Math.max(...S)
    };
  }), r = s.map((d) => d.ratio), i = r.reduce((d, m) => d + m, 0) < 0 ? -1 : 1, o = (d, m) => d < m ? `${d}|${m}` : `${m}|${d}`, a = /* @__PURE__ */ new Map();
  s.forEach((d, m) => {
    for (let x = 0; x < 3; x++) {
      const E = o(d.ids[x], d.ids[(x + 1) % 3]), b = a.get(E);
      b ? b.push(m) : a.set(E, [m]);
    }
  });
  const f = ([d, m]) => o(String(e[d]), String(e[m])), c = /* @__PURE__ */ new Set();
  for (const d of t) for (const m of a.get(f(d)) ?? []) c.add(m);
  const l = (d) => s[d].aux || c.has(d), u = /* @__PURE__ */ new Set();
  if (s.forEach((d, m) => {
    l(m) && (r[m] === 0 || r[m] !== i) && u.add(m);
  }), dr(s, l, (d, m) => {
    Lo(s[d], s[m]) && (u.add(d), u.add(m));
  }), u.size === 0) return [];
  const g = t.filter((d) => (a.get(f(d)) ?? []).some((m) => u.has(m)));
  if (g.length > 0) return g;
  const h = /* @__PURE__ */ new Set();
  for (const d of u) for (const m of s[d].ids) m.startsWith("b") || h.add(m);
  return t.filter(
    ([d, m]) => h.has(String(e[d])) || h.has(String(e[m]))
  );
}
const te = 0, He = (n) => n + 1, Ut = 1, Pt = 2, Rs = 4, Bs = 1e-6, Vo = 0.2, zo = 4, xr = Math.sign(
  ve(0, 0, 1, 0, 0, 1, 0.25, 0.25) * at(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function Cs(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], i = n[(e + 2) % t];
    if (qt(s, r, i) === 0 && (s[0] - r[0]) * (i[0] - r[0]) + (s[1] - r[1]) * (i[1] - r[1]) > 0)
      return !1;
    for (let o = e + 2; o < t; o++) {
      if (e === 0 && o === t - 1) continue;
      const a = n[o], f = n[(o + 1) % t];
      if (Ge(s[0], s[1], r[0], r[1], a[0], a[1], f[0], f[1]))
        return !1;
    }
  }
  return !0;
}
const Ps = 2 ** 26;
function ft(n, t) {
  return n < t ? n * Ps + t : t * Ps + n;
}
const qt = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1])), Xe = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class Uo {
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
    let i = 0;
    const o = this.triangles.length * 4 + 8;
    for (let a = 0; a < o && !r() && this.repairOne(t, e, s); a++)
      i++;
    return i;
  }
  repairOne(t, e, s) {
    const r = /* @__PURE__ */ new Map();
    this.triangles.forEach((i, o) => {
      for (let a = 0; a < 3; a++) {
        const f = ft(i[a], i[(a + 1) % 3]), c = r.get(f);
        c ? c.push(o) : r.set(f, [o]);
      }
    });
    for (let i = 0; i < this.triangles.length; i++) {
      const o = this.triangles[i];
      if (t(o))
        for (let a = 0; a < 3; a++) {
          const f = o[a], c = o[(a + 1) % 3], l = o[(a + 2) % 3], u = ft(f, c);
          if (s.has(u)) continue;
          const g = r.get(u);
          if (g.length !== 2) continue;
          const h = g[0] === i ? g[1] : g[0], d = this.triangles[h].find((E) => E !== f && E !== c), m = [
            [f, d, l],
            [d, c, l]
          ], x = e([o, this.triangles[h]], m, ft(l, d));
          if (x) {
            for (const E of x) s.add(E);
            return this.triangles[i] = m[0], this.triangles[h] = m[1], !0;
          }
        }
    }
    return !1;
  }
}
class en {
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
    const i = this.nextVertex++;
    return this.vertices.set(i, {
      ref: t,
      forw: pt(e),
      bakw: pt(s),
      groups: r
    }), this.byVertex.set(i, /* @__PURE__ */ new Set()), i;
  }
  /** 三角形を 1 つも持たない頂点を消す。 */
  dropVertex(t) {
    if (this.byVertex.get(t)?.size)
      throw new Error(`頂点 ${t} は三角形の頂点です`);
    this.vertices.delete(t), this.byVertex.delete(t), t === this.nextVertex - 1 && this.nextVertex--;
  }
  addTriangle(t, e, s) {
    const r = this.nextTriangle++, i = [t, e, s];
    this.triangles.set(r, i);
    for (let a = 0; a < 3; a++) {
      this.byVertex.get(i[a]).add(r);
      const f = ft(i[a], i[(a + 1) % 3]), c = this.byEdge.get(f);
      c ? c.push(r) : this.byEdge.set(f, [r]);
    }
    this.ok(t, e, s) || this.bad.add(r);
    const o = this.forbiddenGroup(t, e, s);
    return o === te ? this.forbiddenBoundary++ : o !== void 0 && this.forbiddenEdge++, r;
  }
  removeTriangle(t) {
    const e = this.triangles.get(t);
    this.triangles.delete(t);
    for (let r = 0; r < 3; r++) {
      this.byVertex.get(e[r])?.delete(t);
      const i = ft(e[r], e[(r + 1) % 3]), o = this.byEdge.get(i);
      o.length === 1 ? this.byEdge.delete(i) : o.splice(o.indexOf(t), 1);
    }
    this.bad.delete(t);
    const s = this.forbiddenGroup(e[0], e[1], e[2]);
    s === te ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
  }
  hasEdge(t, e) {
    return this.byEdge.has(ft(t, e));
  }
  flagsOf(t, e) {
    return this.edgeFlags.get(ft(t, e)) ?? 0;
  }
  setFlag(t, e, s) {
    const r = ft(t, e);
    this.edgeFlags.set(r, (this.edgeFlags.get(r) ?? 0) | s);
  }
  clearFlag(t, e, s) {
    const r = ft(t, e), i = (this.edgeFlags.get(r) ?? 0) & ~s;
    i ? this.edgeFlags.set(r, i) : this.edgeFlags.delete(r);
  }
  // ── 判定 ──
  /** 三角形の合格（S1）: 両面の向きの積が σ に等しい。面積 0 は不合格。向きは厳密な述語で取る。 */
  ok(t, e, s, r = this.vertexAt) {
    const i = r(t), o = r(e), a = r(s);
    return qt(i.forw, o.forw, a.forw) * qt(i.bakw, o.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, s, r = this.vertexAt) {
    if (!this.ok(t, e, s, r)) return !1;
    const i = r(t), o = r(e), a = r(s);
    return Xe(i.forw, o.forw, a.forw) >= Bs && Xe(i.bakw, o.bakw, a.bakw) >= Bs;
  }
  /** 3 頂点が同じ群に属するなら、その群の番号（禁止制約の違反）。属さなければ undefined。 */
  forbiddenGroup(t, e, s) {
    const r = this.vertices.get(e).groups, i = this.vertices.get(s).groups;
    return this.vertices.get(t).groups.find((o) => r.includes(o) && i.includes(o));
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
        for (const i of this.byVertex.get(r)) e.add(i);
    return e;
  }
  /** 三角形の頂点を、紙の面で正の向き（orient2d > 0）に並べ直す。面積 0 なら undefined。 */
  positive(t) {
    const [e, s, r] = this.triangles.get(t), i = qt(
      this.vertices.get(e).forw,
      this.vertices.get(s).forw,
      this.vertices.get(r).forw
    );
    if (i !== 0)
      return i > 0 ? [e, s, r] : [e, r, s];
  }
  /**
   * 範囲の外周の輪を、有向の辺の列（範囲の内側が、紙の面で正の向きの側）で取る。
   * 範囲が円板でなければ（同じ頂点を 2 回通る・穴がある・離れている）undefined。
   */
  ringOf(t) {
    const e = /* @__PURE__ */ new Map();
    for (const i of t) {
      const o = this.positive(i);
      if (!o) return;
      for (let a = 0; a < 3; a++) {
        const f = o[a], c = o[(a + 1) % 3], l = this.byEdge.get(ft(f, c));
        if (l.length > 2) return;
        if (!(l.length === 2 && t.has(l[0]) && t.has(l[1]))) {
          if (e.has(f)) return;
          e.set(f, c);
        }
      }
    }
    if (e.size < 3) return;
    const s = e.keys().next().value, r = [s];
    for (let i = e.get(s); i !== s; i = e.get(i)) {
      if (i === void 0 || r.length > e.size) return;
      r.push(i);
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
    const s = (D) => ({
      ok: !1,
      reason: D
    });
    if (!e.unlimited && t.size > this.triangles.size * Vo)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const D of t) {
      const z = this.positive(D);
      if (!z) return s("notDisk");
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ct = this.byEdge.get(ft(st, et));
        if (ct.length > 2) return s("notDisk");
        ct.length === 2 && t.has(ct[0]) && t.has(ct[1]) || ct.length === 1 && (r.has(st) || r.has(et)) || (ct.length === 1 && a++, i.push([st, et]), o.add(st).add(et));
      }
    }
    if (i.length < 3) return s("notDisk");
    const f = new Set(e.add ?? []);
    for (const D of t)
      for (const z of this.triangles.get(D))
        !o.has(z) && !r.has(z) && f.add(z);
    for (const D of r) {
      if (o.has(D)) return s("notDisk");
      for (const z of this.byVertex.get(D))
        if (!t.has(z)) return s("notDisk");
    }
    for (const D of e.move?.keys() ?? [])
      if (!f.has(D)) return s("notDisk");
    const c = (D) => {
      const z = e.move?.get(D), j = this.vertices.get(D);
      return z ? { ...j, ...z } : j;
    }, l = e.outerRing;
    if (l) {
      if (l.some((D) => !f.has(D))) return s("boundary");
      for (const D of ["forw", "bakw"])
        if (!Cs(l.map((z) => c(z)[D])))
          return s("boundary");
    }
    const u = [...o, ...f], g = new Map(u.map((D, z) => [D, z])), h = /* @__PURE__ */ new Set(), d = [];
    for (const [D, z] of i)
      h.add(ft(D, z)), d.push([g.get(D), g.get(z)]);
    const m = /* @__PURE__ */ new Set();
    if (l)
      for (let D = 0; D < l.length; D++) {
        const z = l[D], j = l[(D + 1) % l.length];
        m.add(ft(z, j)), d.push([g.get(z), g.get(j)]);
      }
    const x = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([D, z]) => ft(D, z))
    );
    for (const D of t) {
      const z = this.triangles.get(D);
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ct = ft(st, et);
        h.has(ct) || (E.add(ct), (this.edgeFlags.get(ct) ?? 0) & (Ut | Pt) && (r.has(st) || r.has(et) || b.has(ct) || x.set(ct, [st, et])));
      }
    }
    for (const [D, z] of e.constrain ?? []) {
      if (!g.has(D) || !g.has(z)) return s("constraint");
      const j = ft(D, z);
      !h.has(j) && !m.has(j) && x.set(j, [D, z]);
    }
    for (const [D, z] of x.values())
      d.push([g.get(D), g.get(z)]);
    let M;
    const p = [];
    try {
      const D = tn.from(u.map((st) => c(st).forw));
      if (D.triangles.length === 0) return s("constraint");
      let z = new re(D, d);
      const j = (e.soft ?? []).filter(
        ([st, et]) => g.has(st) && g.has(et) && !h.has(ft(st, et)) && !m.has(ft(st, et)) && !x.has(ft(st, et))
      );
      if (j.length > 0) {
        const st = z.snapshot();
        for (const et of j)
          try {
            z.constrainOne(g.get(et[0]), g.get(et[1])), p.push([et[0], et[1], et[2]]);
          } catch {
            z = re.restore(st), z.constrainAll(
              p.map(([ct, Mt]) => [
                g.get(ct),
                g.get(Mt)
              ])
            );
          }
      }
      M = z.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = M, S = w.length / 3, k = (D) => c(u[D]).forw;
    let y = 0, I = 0;
    for (let D = 0; D < S; D++) {
      const z = k(w[D * 3]), j = k(w[D * 3 + 1]), st = k(w[D * 3 + 2]), et = Xe(z, j, st);
      if (et > I) {
        const ct = qt(z, j, st);
        ct !== 0 && (I = et, y = ct);
      }
    }
    if (y === 0) return s("count");
    const N = /* @__PURE__ */ new Map();
    for (let D = 0; D < w.length; D++)
      N.set(w[D] * u.length + w[Ct(D)], D);
    const R = /* @__PURE__ */ new Set();
    for (const [D, z] of i) {
      const j = g.get(D), st = g.get(z), et = N.get(
        y > 0 ? j * u.length + st : st * u.length + j
      );
      if (et === void 0) return s("pointOutside");
      R.add(et);
    }
    const B = (D) => m.size > 0 && m.has(ft(u[w[D]], u[w[Ct(D)]])), T = /* @__PURE__ */ new Set(), _ = [];
    for (const D of R) {
      const z = Math.floor(D / 3);
      T.has(z) || (T.add(z), _.push(z));
    }
    for (let D = 0; D < _.length; D++)
      for (let z = _[D] * 3; z < _[D] * 3 + 3; z++) {
        if (R.has(z) || B(z)) continue;
        const j = v[z];
        if (j === -1 || R.has(j)) return s("pointOutside");
        const st = Math.floor(j / 3);
        T.has(st) || (T.add(st), _.push(st));
      }
    for (const D of R) {
      const z = v[D];
      if (z !== -1 && !R.has(z) && T.has(Math.floor(z / 3)))
        return s("pointOutside");
    }
    for (let D = 0; D < w.length; D++) {
      if (!B(D) || !T.has(Math.floor(D / 3))) continue;
      const z = v[D];
      if (z !== -1 && T.has(Math.floor(z / 3))) return s("boundary");
    }
    const A = [], O = /* @__PURE__ */ new Set();
    for (const D of T) {
      const z = u[w[D * 3]], j = u[w[D * 3 + 1]], st = u[w[D * 3 + 2]];
      O.add(z).add(j).add(st), A.push(y === this.forwSign ? [z, j, st] : [z, st, j]);
    }
    for (const D of f) if (!O.has(D)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [D, z, j] of A)
      C.add(ft(D, z)).add(ft(z, j)).add(ft(j, D));
    for (const D of x.keys())
      if (!C.has(D)) return s("constraint");
    for (const D of m)
      if (!C.has(D)) return s("boundary");
    const V = p.map(([D, z]) => ft(D, z)).filter((D) => C.has(D)), F = /* @__PURE__ */ new Set([
      ...h,
      ...m,
      ...x.keys(),
      ...V
    ]), P = new Uo(A), L = (D) => qt(c(D[0]).forw, c(D[1]).forw, c(D[2]).forw) === this.forwSign && this.okNew(D[0], D[1], D[2], c), $ = (D) => this.forbiddenGroup(D[0], D[1], D[2]) !== void 0, q = e.allowBad || e.forwOnly, U = e.forwOnly ? 0 : P.repair(
      (D) => !this.okNew(D[0], D[1], D[2], c),
      (D, z) => z.every(L) ? [] : void 0,
      F
    );
    if (!q) {
      for (const D of P.triangles) if (!L(D)) return s("notStrict");
    }
    let Y = 0;
    for (const D of t) {
      const [z, j, st] = this.triangles.get(D);
      this.forbiddenGroup(z, j, st) !== void 0 && Y++;
    }
    const X = () => P.triangles.filter($).length, G = [];
    let H = 0;
    if (X() > Y && (H = P.repair(
      $,
      (D, z, j) => {
        if (z.every(L) && !(z.filter($).length >= D.filter($).length))
          return G.push(j), [j];
      },
      F,
      () => X() <= Y
    ), X() > Y && !q))
      return s("forbidden");
    A.splice(0, A.length, ...P.triangles);
    for (const [D, z] of e.move ?? []) {
      const j = this.vertices.get(D);
      j.forw = pt(z.forw), j.bakw = pt(z.bakw);
    }
    const Q = [...t];
    for (const D of Q) this.removeTriangle(D);
    const Z = A.map(([D, z, j]) => this.addTriangle(D, z, j));
    for (const D of E) {
      const z = (this.edgeFlags.get(D) ?? 0) & ~Rs;
      z && this.byEdge.has(D) ? this.edgeFlags.set(D, z) : this.edgeFlags.delete(D);
    }
    for (const [D, z] of e.release ?? [])
      !r.has(D) && !r.has(z) && this.clearFlag(D, z, Ut);
    for (const [D, z, j] of e.constrain ?? [])
      j && this.setFlag(D, z, j);
    for (const [D, z, j] of p)
      j && this.hasEdge(D, z) && this.setFlag(D, z, j);
    for (const D of G)
      this.byEdge.has(D) && this.edgeFlags.set(D, (this.edgeFlags.get(D) ?? 0) | Rs);
    for (const D of r) this.dropVertex(D);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const K = new Set(Q), J = new Set(Z);
    let ot = 0;
    return e.noPolish || (ot = this.polish(
      i,
      zo * i.length,
      K,
      J,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...K],
      added: [...J],
      soft: p.map(([D, z]) => [D, z]),
      flips: {
        overlap: U,
        forbidden: H,
        polish: ot
      }
    };
  }
  /**
   * 辺を共有する 2 つの三角形の対角線を入れ替える。新しい 2 つの三角形が、紙の面で正しい向き（凸な四辺形）で、
   * 両方 okNew で、禁止制約の違反を増やさないときだけ行う。行ったら、四辺形の外周の 4 辺を返す。
   */
  flipEdge(t, e, s, r, i = !1) {
    const o = this.byEdge.get(ft(t, e));
    if (!o || o.length !== 2) return;
    const a = this.positive(o[0]);
    if (!a) return;
    const f = a.findIndex(
      (E, b) => (E === t || E === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), c = a[f], l = a[(f + 1) % 3], u = a[(f + 2) % 3], g = this.triangles.get(o[1]).find((E) => E !== t && E !== e), h = [
      [c, g, u],
      [g, l, u]
    ], d = this.vertexAt;
    for (const [E, b, M] of h)
      if (qt(d(E).forw, d(b).forw, d(M).forw) <= 0 || !i && !this.okNew(E, b, M)) return;
    const m = (E) => E.filter(([b, M, p]) => this.forbiddenGroup(b, M, p) !== void 0).length, x = o.map((E) => this.triangles.get(E));
    if (!(m(h) > m(x))) {
      for (const E of [...o])
        this.removeTriangle(E), r?.has(E) ? r.delete(E) : s?.add(E);
      for (const [E, b, M] of h) {
        const p = this.forwSign > 0 ? this.addTriangle(E, b, M) : this.addTriangle(E, M, b);
        r?.add(p);
      }
      return [
        [c, g],
        [g, l],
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
  polish(t, e, s, r, i = !1) {
    const o = [...t];
    let a = 0;
    for (let f = 0; f < o.length && f < e; f++) {
      const [c, l] = o[f], u = ft(c, l);
      if ((this.edgeFlags.get(u) ?? 0) !== 0) continue;
      const g = this.byEdge.get(u);
      if (!g || g.length !== 2) continue;
      const h = this.positive(g[0]);
      if (!h) continue;
      const d = this.triangles.get(g[1]).find((p) => p !== c && p !== l), [m, x, E, b] = [...h, d].map((p) => this.vertices.get(p).forw);
      if (ve(m[0], m[1], x[0], x[1], E[0], E[1], b[0], b[1]) * xr <= 0)
        continue;
      const M = this.flipEdge(c, l, s, r, i);
      M && (a++, o.push(...M));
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
    for (const i of this.byVertex.get(t)) {
      const [o, a, f] = this.triangles.get(i);
      this.ok(o, a, f) ? this.bad.delete(i) : this.bad.add(i);
    }
    this.revision++;
  }
  // ── 外周 ──
  /** 網の外周 ∂M（対の無い辺）を、輪の頂点の列で取る。1 本の輪でなければ undefined。 */
  boundaryRing() {
    const t = /* @__PURE__ */ new Map();
    for (const [r, i] of this.byEdge) {
      if (i.length !== 1) continue;
      const o = this.positive(i[0]) ?? this.triangles.get(i[0]);
      for (let a = 0; a < 3; a++) {
        const f = o[a], c = o[(a + 1) % 3];
        if (ft(f, c) === r) {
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
      (e) => Cs(t.map((s) => this.vertices.get(s)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new en(this.sigma, this.forwSign);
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
      const r = /* @__PURE__ */ new Set([s]), i = [s];
      for (let a = 0; a < i.length; a++)
        for (const f of this.triangles.get(i[a]))
          for (const c of this.byVertex.get(f))
            this.bad.has(c) && !r.has(c) && (r.add(c), i.push(c));
      for (const a of r) e.add(a);
      let o = r;
      for (let a = 0; a < t; a++) {
        o = this.grow(o);
        const f = this.replace(o);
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
        const i = this.bad.has(r) ? this.triangles.get(r) : void 0;
        if (i)
          for (let o = 0; o < 3; o++) {
            const a = i[o], f = i[(o + 1) % 3];
            if (!((this.edgeFlags.get(ft(a, f)) ?? 0) & Ut) && this.flipEdge(a, f)) {
              this.edgeFlags.delete(ft(a, f)), s = !0, t++;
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
    let e = 0, s = 0, r = 0, i = !0;
    const o = /* @__PURE__ */ new Map();
    for (const [g, [h, d, m]] of this.triangles) {
      this.ok(h, d, m) || t.push(g);
      const x = this.forbiddenGroup(h, d, m);
      x === te ? e++ : x !== void 0 && s++, r += Xe(
        this.vertices.get(h).forw,
        this.vertices.get(d).forw,
        this.vertices.get(m).forw
      ) / 2;
      for (const [E, b] of [
        [h, d],
        [d, m],
        [m, h]
      ]) {
        const M = ft(E, b);
        o.set(M, (o.get(M) ?? 0) + 1), this.byEdge.get(M)?.includes(g) || (i = !1), this.byVertex.get(E)?.has(g) || (i = !1);
      }
    }
    let a = 0;
    for (const [g, h] of o)
      h > 2 && a++, this.byEdge.get(g)?.length !== h && (i = !1);
    o.size !== this.byEdge.size && (i = !1);
    let f = 0, c = 0;
    for (const [g, h] of this.byVertex)
      this.vertices.has(g) || (i = !1), h.size === 0 && c++, f += h.size;
    let l = 0;
    for (const [, g] of this.byEdge) {
      if (g.length !== 2) continue;
      const h = this.triangles.get(g[0]), d = this.triangles.get(g[1]), m = h.filter((w) => d.includes(w)), x = h.find((w) => !d.includes(w)), E = d.find((w) => !h.includes(w));
      if (m.length !== 2 || x === void 0 || E === void 0) {
        l++;
        continue;
      }
      const [b, M] = m.map((w) => this.vertices.get(w).forw);
      qt(b, M, this.vertices.get(x).forw) * qt(b, M, this.vertices.get(E).forw) !== -1 && l++;
    }
    f !== this.triangles.size * 3 && (i = !1);
    let u = 0;
    for (const [g, h] of this.edgeFlags)
      h & Ut && !this.byEdge.has(g) && u++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((g) => this.bad.has(g)),
      indexMatches: i,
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
const Ds = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1]));
function xn(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Map();
  for (const h of n) {
    const { index: d, geom: m } = h.properties.target;
    i.set(d, { forw: h.geometry.coordinates, bakw: m });
  }
  let o = 0, a = 0;
  for (const h of t.features) {
    const { a: d, b: m, c: x } = h.properties, [E, b, M] = [d, m, x].map(({ index: w }) => i.get(w));
    if (!E || !b || !M) return;
    const p = Ds(E.forw, b.forw, M.forw);
    a += p, o += p * Ds(E.bakw, b.bakw, M.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const f = new en(r, a < 0 ? -1 : 1), c = { mesh: f, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), u = n.map(() => []);
  let g = 1;
  for (const [h, d] of e)
    h < s && u[h].push(g), u[d].push(g), d < s && g++;
  n.forEach((h, d) => {
    const { index: m, geom: x } = h.properties.target, E = typeof m == "string" && m.startsWith("b"), b = f.addVertex(
      E ? { kind: "boundary", order: c.ring.length } : typeof m == "number" ? { kind: "gcp", id: m } : { kind: "edgeNode", edge: -1, order: d },
      h.geometry.coordinates,
      x,
      E ? [te] : u[d]
    );
    l.set(m, b), c.indexOf.set(b, m), (E ? c.ring : c.interior).push(b);
  });
  for (const h of t.features) {
    const { a: d, b: m, c: x } = h.properties;
    f.addTriangle(l.get(d.index), l.get(m.index), l.get(x.index));
  }
  for (const [h, d] of e)
    f.setFlag(c.interior[h], c.interior[d], Ut);
  return f.boundarySimple = f.computeBoundarySimple(), c;
}
function Xo(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function qo(n) {
  return Mr(n, n.mesh.triangles.values());
}
function Mr(n, t) {
  const { mesh: e, indexOf: s } = n, r = [];
  for (const i of t) {
    const [o, a, f] = i.map((c) => e.vertices.get(c));
    r.push({
      type: "Feature",
      properties: {
        a: { geom: o.bakw, index: s.get(i[0]) },
        b: { geom: a.bakw, index: s.get(i[1]) },
        c: { geom: f.bakw, index: s.get(i[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[o.forw, a.forw, f.forw, o.forw]] }
    });
  }
  return { type: "FeatureCollection", features: r };
}
function kr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let m = 0; m < s; m++)
    if (e.byEdge.get(ft(n.ring[m], n.ring[(m + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const m of n.ring) {
    let x = 0;
    for (const E of e.byVertex.get(m)) {
      const b = e.triangles.get(E);
      for (let M = 0; M < 3; M++) {
        const p = b[M], w = b[(M + 1) % 3];
        (p === m || w === m) && e.byEdge.get(ft(p, w)).length === 1 && x++;
      }
    }
    if (x !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const m of n.ring)
    for (const x of e.byVertex.get(m)) r.add(x);
  const i = (t.addPoints ?? []).map(({ index: m, forw: x, bakw: E }) => ({
    index: m,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, x, E)
  })), o = t.vertices.map(
    ({ forw: m, bakw: x }, E) => e.addVertex({ kind: "boundary", order: E }, m, x, [te])
  ), a = [...n.interior, ...i.map(({ vertex: m }) => m)], f = new Set(t.edit?.remove ?? []), c = [];
  for (const [m, x] of e.edgeFlags)
    x & Pt && c.push([m, x]);
  for (const [m, x] of c)
    x & ~Pt ? e.edgeFlags.set(m, x & ~Pt) : e.edgeFlags.delete(m);
  const l = [], u = [];
  for (const [m, x] of t.hull) {
    const E = a[m], b = a[x];
    if (E === void 0 || b === void 0 || f.has(E) || f.has(b)) continue;
    l.push([E, b]);
    const M = e.byEdge.get(ft(E, b));
    M && !M.every((p) => r.has(p)) ? e.setFlag(E, b, Pt) : u.push([E, b, Pt]);
  }
  const g = e.replace(r, {
    ...t.edit,
    remove: [...n.ring, ...t.edit?.remove ?? []],
    add: [...o, ...i.map(({ vertex: m }) => m), ...t.edit?.add ?? []],
    outerRing: o,
    replacesWholeBoundary: !0,
    soft: u,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!g.ok) {
    for (const m of [...o].reverse()) e.dropVertex(m);
    for (const { vertex: m } of [...i].reverse()) e.dropVertex(m);
    for (const [m, x] of e.edgeFlags)
      x & Pt && (x & ~Pt ? e.edgeFlags.set(m, x & ~Pt) : e.edgeFlags.delete(m));
    for (const [m, x] of c) e.edgeFlags.set(m, (e.edgeFlags.get(m) ?? 0) | x);
    return g;
  }
  for (const m of n.ring) n.indexOf.delete(m);
  o.forEach((m, x) => n.indexOf.set(m, `b${x}`));
  for (const { index: m, vertex: x } of i) n.indexOf.set(x, m);
  n.ring = o, n.interior = a;
  const h = new Map(a.map((m, x) => [m, x])), d = [];
  for (const [m, x] of l)
    e.hasEdge(m, x) && (e.setFlag(m, x, Pt), d.push([h.get(m), h.get(x)]));
  return { ok: !0, applied: d, removed: g.removed, added: g.added };
}
function Yo(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const jo = 1e3, Ls = [5, 5, 12], Wo = 32, $s = 15e4, Tn = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1]));
function Go(n, t, e, s) {
  const r = n < t ? n : t, i = n < t ? t : n;
  let o = Math.imul(r + 1, 2654435761) ^ Math.imul(i + 1, 2246822507) ^ Math.imul(e + 1, 3266489909) ^ Math.imul(s + 1, 668265263);
  return o ^= o >>> 15, o = Math.imul(o, 739982445), o ^= o >>> 12, o = Math.imul(o, 695872825), o ^= o >>> 15, o >>> 0;
}
function Ko(n) {
  const t = [...n.triangles.keys()];
  if (t.length === 0) return;
  const e = /* @__PURE__ */ new Map(), s = t[0];
  e.set(s, [...n.triangles.get(s)]);
  const r = [s];
  for (let a = 0; a < r.length; a++) {
    const f = e.get(r[a]);
    for (let c = 0; c < 3; c++) {
      const l = f[c], u = f[(c + 1) % 3], g = n.byEdge.get(ft(l, u));
      if (g.length > 2) return;
      for (const h of g) {
        if (h === r[a]) continue;
        const d = n.triangles.get(h), m = d.indexOf(u), E = d[(m + 1) % 3] === l ? [...d] : [d[0], d[2], d[1]], b = e.get(h);
        if (b) {
          const M = b.indexOf(u);
          if (b[(M + 1) % 3] !== l) return;
          continue;
        }
        e.set(h, E), r.push(h);
      }
    }
  }
  if (e.size !== t.length) return;
  let i = 0;
  for (const [a, f, c] of e.values())
    i += Tn(n.vertices.get(a).forw, n.vertices.get(f).forw, n.vertices.get(c).forw);
  const o = (i < 0 ? -1 : 1) !== n.forwSign;
  return t.map((a) => {
    const [f, c, l] = e.get(a);
    return o ? [f, l, c] : [f, c, l];
  });
}
function Ho(n, t) {
  if (!n.boundarySimple) return;
  const e = Ko(n);
  if (!e) return;
  const s = (u) => n.vertices.get(u), r = /* @__PURE__ */ new Map();
  for (const [u, g] of n.vertices) r.set(u, g.groups.includes(te));
  const i = (u) => [u[0], u[1]], o = /* @__PURE__ */ new Map(), a = (u) => {
    const g = Math.min(u[0], u[1], u[2]), h = u.indexOf(g), d = `${u[h]},${u[(h + 1) % 3]},${u[(h + 2) % 3]}`, m = o.get(d);
    if (m !== void 0) return m;
    const x = s(u[0]), E = s(u[1]), b = s(u[2]), M = Tn(x.forw, E.forw, b.forw), p = M === n.forwSign && M * Tn(x.bakw, E.bakw, b.bakw) === n.sigma && !(r.get(u[0]) && r.get(u[1]) && r.get(u[2])) && !t([i(x.forw), i(E.forw), i(b.forw)]) && !t([i(x.bakw), i(E.bakw), i(b.bakw)]);
    return o.set(d, p), p;
  }, f = (u) => {
    const g = n.forbiddenGroup(u[0], u[1], u[2]);
    return g !== void 0 && g !== te;
  }, c = e.reduce((u, g) => u + (a(g) ? 0 : 1), 0);
  if (c === 0 || c > Wo) return;
  let l = 0;
  for (let u = 0; u < Ls.length && l < $s; u++) {
    const g = Ls[u], h = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Set();
    let E = 0;
    const b = (S) => {
      const k = E++;
      h.set(k, S);
      for (let y = 0; y < 3; y++) {
        const I = ft(S[y], S[(y + 1) % 3]), N = d.get(I);
        N ? N.push(k) : d.set(I, [k]);
        let R = m.get(S[y]);
        R || m.set(S[y], R = /* @__PURE__ */ new Set()), R.add(k);
      }
      a(S) || x.add(k);
    }, M = (S) => {
      const k = h.get(S);
      h.delete(S);
      for (let y = 0; y < 3; y++) {
        const I = ft(k[y], k[(y + 1) % 3]), N = d.get(I);
        N.length === 1 ? d.delete(I) : N.splice(N.indexOf(S), 1), m.get(k[y]).delete(S);
      }
      x.delete(S);
    };
    for (const S of e) b([...S]);
    const p = /* @__PURE__ */ new Map();
    let w = x.size, v = 0;
    for (let S = 0; S < jo && x.size > 0 && l < $s; S++) {
      const k = /* @__PURE__ */ new Set();
      for (const N of x)
        for (const R of h.get(N))
          for (const B of m.get(R)) k.add(B);
      const y = /* @__PURE__ */ new Set();
      let I;
      for (const N of k) {
        const R = h.get(N);
        for (let B = 0; B < 3; B++) {
          const T = R[B], _ = R[(B + 1) % 3], A = R[(B + 2) % 3], O = ft(T, _);
          if (y.has(O)) continue;
          y.add(O), l++;
          const C = d.get(O);
          if (C.length !== 2 || (n.edgeFlags.get(O) ?? 0) & Ut) continue;
          const V = C[0] === N ? C[1] : C[0], F = h.get(V), P = F.find((X) => X !== T && X !== _), L = ft(A, P);
          if (d.has(L)) continue;
          const $ = [
            [T, P, A],
            [P, _, A]
          ];
          if ((f($[0]) ? 1 : 0) + (f($[1]) ? 1 : 0) - (f(R) ? 1 : 0) - (f(F) ? 1 : 0) > 0) continue;
          const U = (a($[0]) ? 0 : 1) + (a($[1]) ? 0 : 1) - (x.has(N) ? 1 : 0) - (x.has(V) ? 1 : 0);
          if ((p.get(L) ?? 0) > S && x.size + U >= w) continue;
          const Y = Go(T, _, S, u);
          (!I || U < I.delta || U === I.delta && Y < I.order) && (I = { delta: U, order: Y, first: N, second: V, after: $, key: O });
        }
      }
      if (!I) break;
      M(I.first), M(I.second), b(I.after[0]), b(I.after[1]), v++, p.set(I.key, S + g), x.size < w && (w = x.size);
    }
    if (x.size === 0) return { triangles: [...h.values()], flips: v, round: u };
  }
}
const Qo = 4, Fn = 32, Jo = 1, Zo = 1, ta = 0.4, Sr = 4, ea = 1e-4, Vn = 0.25, Er = 0.01, Zt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function Mn(n, t, e) {
  const s = t.filter((c) => !String(c.properties.target.index).startsWith("b")).map((c) => ({
    id: c.properties.target.index,
    paper: c.geometry.coordinates,
    geo: c.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = n.features.map((c) => {
    const { a: l, b: u, c: g } = c.properties, [h, d, m] = c.geometry.coordinates[0];
    r.add(Zt(l.index, u.index)), r.add(Zt(l.index, g.index)), r.add(Zt(u.index, g.index));
    const x = Math.sign(at(h[0], h[1], d[0], d[1], m[0], m[1])) * Math.sign(at(l.geom[0], l.geom[1], u.geom[0], u.geom[1], g.geom[0], g.geom[1]));
    return x > 0 ? i++ : x < 0 && o++, {
      ids: [String(l.index), String(u.index), String(g.index)],
      paper: [h, d, m],
      geo: [l.geom, u.geom, g.geom],
      sign: x
    };
  }), f = e.filter(([c, l]) => !r.has(Zt(s[c].id, s[l].id)));
  return { points: s, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: f };
}
function zn(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function _r(n, [t, e], { lambda: s = Vn, epsilon: r = ea } = {}) {
  const { points: i, majority: o } = n, a = i[t], f = i[e], c = i.reduce((A, O) => A + O.paper[0], 0) / i.length, l = i.reduce((A, O) => A + O.paper[1], 0) / i.length, u = Math.sign(at(a.paper[0], a.paper[1], f.paper[0], f.paper[1], c, l));
  if (u === 0) return;
  const g = u * o, h = [f.paper[0] - a.paper[0], f.paper[1] - a.paper[1]], d = [f.geo[0] - a.geo[0], f.geo[1] - a.geo[1]], m = Math.hypot(h[0], h[1]), x = Math.hypot(d[0], d[1]);
  if (!(m > 0 && x > 0)) return;
  const E = [];
  for (const A of i) {
    if (A === a || A === f) continue;
    const O = at(a.geo[0], a.geo[1], f.geo[0], f.geo[1], A.geo[0], A.geo[1]);
    if (O * g >= 0) continue;
    const C = ((A.geo[0] - a.geo[0]) * d[0] + (A.geo[1] - a.geo[1]) * d[1]) / (x * x), V = ((A.paper[0] - a.paper[0]) * h[0] + (A.paper[1] - a.paper[1]) * h[1]) / (m * m);
    C > 0 && C < 1 && V > 0 && V < 1 && E.push({ id: A.id, u: C, t: V, d: Math.abs(O) / x });
  }
  const b = E.length > 0;
  b || E.push({ u: 0.5, t: 0.5, d: 0 });
  const M = E.reduce((A, O) => O.d > A.d ? O : A);
  let p = 0;
  for (const A of E)
    p = Math.max(p, A.u <= M.u ? A.d * M.u / A.u : A.d * (1 - M.u) / (1 - A.u));
  p *= 1 + s;
  const w = [-h[1] / m * u, h[0] / m * u], v = [-d[1] / x * g, d[0] / x * g], S = (A) => [
    a.paper[0] + A * h[0] + r * m * w[0],
    a.paper[1] + A * h[1] + r * m * w[1]
  ], k = (A, O, C, V) => ({
    paper: S(A),
    foot: [a.geo[0] + O * d[0], a.geo[1] + O * d[1]],
    normal: v,
    height: C,
    chord: x,
    protrusion: M.d,
    ...V === void 0 ? {} : { anchor: V }
  }), y = [k(M.t, M.u, p, b ? M.id : void 0)], I = [...E].sort((A, O) => A.u - O.u), N = [{ u: 0, d: 0 }], R = (A, O, C) => (O.u - A.u) * (C.d - A.d) - (O.d - A.d) * (C.u - A.u);
  for (const A of [...I, { u: 1, d: 0 }]) {
    for (; N.length >= 2 && R(N[N.length - 2], N[N.length - 1], A) >= 0; ) N.pop();
    N.push(A);
  }
  const B = s * M.d, T = [];
  let _ = 0;
  for (const A of N.slice(1, -1))
    A.t === void 0 || !(A.t > _) || (_ = A.t, T.push(k(A.t, A.u, A.d + B, b ? A.id : void 0)));
  return {
    edge: [a.id, f.id],
    variants: b && T.length > 1 ? [y, T] : [y]
  };
}
function na(n, t, e, { lambda: s = Vn, mu: r = Er, maxIterations: i = Sr } = {}) {
  let o = n.map((a, f) => ({ ray: { ...a }, index: f }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const f = e(o.map(({ ray: u }) => [u.paper, zn(u)]));
    if (!f) return;
    let c = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [u, { ray: g }] of o.entries()) {
      const h = `e${t + u}`;
      let d = -1 / 0, m = 1 / 0, x = 0;
      for (const p of f.triangles) {
        const w = p.ids.indexOf(h);
        if (w < 0) continue;
        p.sign !== f.majority && x++;
        const v = p.geo[(w + 1) % 3], S = p.geo[(w + 2) % 3], k = Math.sign(
          at(
            p.paper[w][0],
            p.paper[w][1],
            p.paper[(w + 1) % 3][0],
            p.paper[(w + 1) % 3][1],
            p.paper[(w + 2) % 3][0],
            p.paper[(w + 2) % 3][1]
          )
        ), y = at(g.foot[0], g.foot[1], v[0], v[1], S[0], S[1]), I = at(g.foot[0] + g.normal[0], g.foot[1] + g.normal[1], v[0], v[1], S[0], S[1]) - y, N = k * f.majority;
        if (I === 0) {
          y * N <= 0 && (d = 1 / 0);
          continue;
        }
        const R = -y / I;
        I * N > 0 ? d = Math.max(d, R) : m = Math.min(m, R);
      }
      if (!(d < m)) {
        l.add(u);
        continue;
      }
      const E = Math.min(Math.max(s * Math.max(d, g.protrusion), r * g.chord), (m - d) / 2), b = Math.max(d, 0) + E, M = Math.abs(b - g.height) > 1e-9 * g.chord;
      (x > 0 || M) && (M && (c = !0), g.height = b);
    }
    if (l.size > 0 && (o = o.filter((u, g) => !l.has(g)), c = !0), !c) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function sa(n, t) {
  const e = (o) => typeof o == "string" && o.startsWith("e") && Number(o.slice(1)) >= t ? Number(o.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: o } of n.triangles)
    s.add(Zt(o[0], o[1])), s.add(Zt(o[0], o[2])), s.add(Zt(o[1], o[2]));
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const [o, a] of n.hullEdges) {
    const f = s.has(Zt(n.points[o].id, n.points[a].id));
    for (const c of [o, a]) {
      const l = e(n.points[c].id);
      l !== void 0 && (i.add(l), f || r.add(l));
    }
  }
  for (const o of n.points) {
    const a = e(o.id);
    a !== void 0 && !i.has(a) && r.add(a);
  }
  return r;
}
function ra(n, t) {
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
  let s = [], r = [], i = t, o = n.snapshot();
  const a = /* @__PURE__ */ new Set(), f = Jo * n.baseCost;
  e.budget = f;
  const c = n.buildCost();
  let l = 0;
  const u = () => l * ta + n.buildCost() - c, g = () => u() >= f;
  let h = !1;
  const d = () => {
    const p = Math.ceil(f - u()), w = h && p < Math.ceil(f);
    return h = !1, !w || e.extraBuilds >= Zo ? g() ? 0 : Math.max(1, p) : (e.extraBuilds++, Math.max(1, Math.ceil(f)));
  }, m = (p) => {
    if (!g())
      return e.builds++, l++, n.measure(p);
  }, x = (p) => [p.paper, zn(p)], E = (p, w, v) => {
    const S = na(
      p.map(({ ray: k }) => k),
      w,
      (k) => m([...s, ...k]),
      { maxIterations: v }
    );
    return S?.rays.map((k, y) => ({ ray: k, edge: p[S.kept[y]].edge }));
  }, b = (p, w) => p.length === w.length && p.every(({ ray: v }, S) => Math.abs(v.height - w[S].ray.height) <= 1e-9 * v.chord), M = (p) => {
    if (p.length === 0 || s.length + p.length > Fn) return !1;
    const w = n.edgeBase + s.length;
    let v = E(p, w, 1), S = !1;
    for (; v && v.length > 0; ) {
      const k = d();
      if (k === 0) break;
      const y = [...s, ...v.map(({ ray: _ }) => x(_))];
      e.builds++;
      const I = n.build(y, k), N = I && "result" in I ? I : void 0, R = N ? sa(N.analysis, w) : void 0;
      if (N && R.size === 0)
        return r = r.concat(
          v.map(({ ray: _, edge: A }, O) => ({
            node: w + O,
            kind: "hullEdge",
            edge: A,
            ..._.anchor === void 0 ? {} : { anchor: _.anchor }
          }))
        ), s = y, i = N, o = n.snapshot(), !0;
      if (n.restore(o), N && R.size < v.length) {
        v = v.filter((_, A) => !R.has(w + A)), h = !0;
        continue;
      }
      const B = I && !("result" in I) ? I : void 0;
      if (B) {
        const _ = new Set(B.culprits.filter((A) => A >= w && A < w + v.length));
        if (_.size > 0 && _.size < v.length) {
          v = v.filter((A, O) => !_.has(w + O)), e.culpritRetries++, h = !0;
          continue;
        }
      }
      if (S) return !1;
      S = !0;
      const T = E(v, w, Sr);
      if (!T || b(T, v)) return !1;
      v = T;
    }
    return !1;
  };
  for (let p = 1; p <= Qo && !g(); p++) {
    const { analysis: w } = i, v = [];
    for (const k of w.dropped) {
      const y = k.map((N) => w.points[N].paper.join(",")).join("|");
      if (a.has(y) || (a.add(y), s.length + v.length + 1 > Fn)) continue;
      const I = _r(w, k);
      I && v.push(I);
    }
    if (v.length === 0) break;
    e.rounds = p;
    const S = (k, y) => y.map((I) => ({ ray: I, edge: k.edge }));
    if (M(v.flatMap((k) => S(k, k.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const k of v)
      for (const [y, I] of k.variants.entries()) {
        if (g()) break;
        if (M(S(k, I))) {
          e.perEdge++, y > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(o), e.cost = u(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const ia = 32, oa = 64, aa = 1e-3, ca = 1e9, fa = Math.sign(ve(0, 0, 1, 0, 0, 1, 0.25, 0.25) * at(0, 0, 1, 0, 0, 1));
function la(n, t, e, s) {
  const r = t.length, i = t.map((B) => ({
    id: B.properties.target.index,
    paper: B.geometry.coordinates,
    geo: B.properties.target.geom
  }));
  let o;
  const a = (B) => typeof B == "number" && i[B]?.id === B ? B : (o || (o = /* @__PURE__ */ new Map(), i.forEach((T, _) => o.set(T.id, _))), o.get(B)), f = n.features.length, c = new Int32Array(f * 3), l = new Int8Array(f), u = new Int8Array(f);
  let g = 0, h = 0;
  for (let B = 0; B < f; B++) {
    const { a: T, b: _, c: A } = n.features[B].properties, O = a(T.index), C = a(_.index), V = a(A.index);
    if (O === void 0 || C === void 0 || V === void 0) return { pairs: [], records: [], flips: 0 };
    c[B * 3] = O, c[B * 3 + 1] = C, c[B * 3 + 2] = V;
    const F = i[O], P = i[C], L = i[V];
    l[B] = Math.sign(at(F.paper[0], F.paper[1], P.paper[0], P.paper[1], L.paper[0], L.paper[1])), u[B] = l[B] * Math.sign(at(F.geo[0], F.geo[1], P.geo[0], P.geo[1], L.geo[0], L.geo[1])), u[B] > 0 ? g++ : u[B] < 0 && h++;
  }
  const d = g >= h ? 1 : -1, m = f - (d > 0 ? g : h), x = { pairs: [], records: [], flips: m };
  if (m === 0) return x;
  const E = new Int32Array(r + 1);
  for (let B = 0; B < c.length; B++) E[c[B] + 1]++;
  for (let B = 0; B < r; B++) E[B + 1] += E[B];
  const b = new Int32Array(c.length), M = E.slice(0, r);
  for (let B = 0; B < c.length; B++) b[M[c[B]]++] = Math.floor(B / 3);
  const p = (B, T, _) => {
    const [A, O] = E[T + 1] - E[T] <= E[_ + 1] - E[_] ? [T, _] : [_, T];
    for (let C = E[A]; C < E[A + 1]; C++) {
      const V = b[C];
      if (V !== B && (c[V * 3] === O || c[V * 3 + 1] === O || c[V * 3 + 2] === O)) return V;
    }
    return -1;
  };
  let w;
  const v = (B, T) => {
    if (e.length === 0) return !1;
    if (!w) {
      w = /* @__PURE__ */ new Set();
      for (const [_, A] of e) w.add(_ < A ? _ * r + A : A * r + _);
    }
    return w.has(B < T ? B * r + T : T * r + B);
  }, S = [];
  for (let B = 0; B < c.length; B++) {
    const T = Math.floor(B / 3);
    p(T, c[B], c[T * 3 + (B + 1) % 3]) < 0 && S.push(B);
  }
  const k = ua(i, c, l, u, d, S), y = new Uint8Array(f), I = new Int32Array(f);
  let N = 0, R = 0;
  for (let B = 0; B < S.length; B++) {
    if (!k[B]) continue;
    if (x.pairs.length >= Fn || R >= ia) break;
    const T = S[B], _ = Math.floor(T / 3), A = T % 3, O = c[T], C = c[_ * 3 + (A + 1) % 3];
    if (v(O, C)) continue;
    R++;
    const V = _r({ points: i, majority: d }, [O, C]), F = V?.variants[0][0];
    if (F?.anchor === void 0) continue;
    const [P, L] = F.paper, $ = (Q) => {
      const Z = i[c[Q * 3]].paper, K = i[c[Q * 3 + 1]].paper, J = i[c[Q * 3 + 2]].paper;
      return Math.sign(ve(Z[0], Z[1], K[0], K[1], J[0], J[1], P, L)) * l[Q] === fa;
    };
    if (!$(_)) continue;
    const q = [_];
    I[_] = ++N;
    let U = -1 / 0, Y = 1 / 0, X = !1, G = !0;
    for (let Q = 0; Q < q.length && G; Q++) {
      const Z = q[Q];
      y[Z] && (G = !1), u[Z] !== d && (X = !0);
      for (let K = 0; K < 3 && G; K++) {
        const J = c[Z * 3 + K], ot = c[Z * 3 + (K + 1) % 3], D = p(Z, J, ot);
        if (D < 0 && Z === _ && K === A) continue;
        if (D >= 0 && !v(J, ot)) {
          if (I[D] === N) continue;
          if ($(D)) {
            I[D] = N, q.push(D);
            continue;
          }
        }
        const z = i[J], j = i[ot], st = Math.sign(at(z.paper[0], z.paper[1], j.paper[0], j.paper[1], P, L));
        if (st !== l[Z]) {
          G = !1;
          break;
        }
        const et = at(z.geo[0], z.geo[1], j.geo[0], j.geo[1], F.foot[0], F.foot[1]), ct = at(
          z.geo[0],
          z.geo[1],
          j.geo[0],
          j.geo[1],
          F.foot[0] + F.normal[0],
          F.foot[1] + F.normal[1]
        ) - et, Mt = st * d;
        if (ct === 0) {
          et * Mt <= 0 && (U = 1 / 0);
          continue;
        }
        const kt = -et / ct;
        ct * Mt > 0 ? U = Math.max(U, kt) : Y = Math.min(Y, kt);
      }
    }
    if (!G || !X || !(U < Y)) continue;
    const H = Math.min(
      Math.max(Vn * Math.max(U, F.protrusion), Er * F.chord),
      (Y - U) / 2
    );
    for (const Q of q) y[Q] = 1;
    x.records.push({
      node: s + x.pairs.length,
      kind: "hullEdge",
      edge: V.edge,
      anchor: F.anchor
    }), x.pairs.push([F.paper, zn({ ...F, height: Math.max(U, 0) + H })]);
  }
  return x;
}
function ua(n, t, e, s, r, i) {
  const o = new Uint8Array(i.length), a = new Float64Array(i.length * 5);
  for (let c = 0; c < i.length; c++) {
    const l = Math.floor(i[c] / 3), u = n[t[i[c]]].paper, g = n[t[l * 3 + (i[c] + 1) % 3]].paper;
    a.set([u[0], u[1], g[0] - u[0], g[1] - u[1], Math.hypot(g[0] - u[0], g[1] - u[1])], c * 5);
  }
  let f = oa * n.length;
  for (let c = 0; c < e.length && f > 0; c++) {
    if (s[c] === r || e[c] === 0) continue;
    f -= i.length;
    const l = n[t[c * 3]].paper, u = n[t[c * 3 + 1]].paper, g = n[t[c * 3 + 2]].paper, h = u[0] - l[0], d = u[1] - l[1], m = g[0] - l[0], x = g[1] - l[1], E = 2 * (h * x - d * m), b = l[0] + (x * (h * h + d * d) - d * (m * m + x * x)) / E, M = l[1] + (h * (m * m + x * x) - m * (h * h + d * d)) / E, p = Math.hypot(b - l[0], M - l[1]);
    for (let w = 0; w < i.length; w++) {
      if (o[w]) continue;
      const v = a[w * 5 + 4];
      if (!(p < ca * v)) {
        o[w] = 1;
        continue;
      }
      const S = a[w * 5 + 2], k = a[w * 5 + 3], y = b - a[w * 5], I = M - a[w * 5 + 1], N = Math.min(1, Math.max(0, (y * S + I * k) / (v * v)));
      Math.hypot(y - N * S, I - N * k) <= p + aa * v && (o[w] = 1);
    }
  }
  return o;
}
function kn(n) {
  let t = 0, e = 0;
  for (const s of n.features) {
    const { a: r, b: i, c: o } = s.properties, [a, f, c] = s.geometry.coordinates[0], l = Math.sign(at(a[0], a[1], f[0], f[1], c[0], c[1])) * Math.sign(at(r.geom[0], r.geom[1], i.geom[0], i.geom[1], o.geom[0], o.geom[1]));
    l > 0 ? t++ : l < 0 && e++;
  }
  return n.features.length - Math.max(t, e);
}
const Nn = new Float64Array(1), ha = new BigUint64Array(Nn.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Nn[0] = n, ha[0] += n > 0 ? 1n : -1n, Nn[0]);
}
function Ft(n) {
  return -ht(-n);
}
const Vs = (() => {
  const n = 11102230246251565e-32;
  return ht(3 * n / (1 - 3 * n));
})(), xt = {
  add: (n, t) => [Ft(n[0] + t[0]), ht(n[1] + t[1])],
  sub: (n, t) => [Ft(n[0] - t[1]), ht(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [Ft(Math.min(...e)), ht(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (n) => n[0] <= 0 && n[1] >= 0 ? 0 : Math.min(Math.abs(n[0]), Math.abs(n[1])),
  absHi: (n) => Math.max(Math.abs(n[0]), Math.abs(n[1])),
  has0: (n) => n[0] <= 0 && n[1] >= 0
};
function Sn(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ht(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function Qe(n, t, e, s) {
  const r = ht(e + s);
  return [Ft(Ft(n - t) - r), ht(ht(n - t) + r)];
}
function da(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const f of [n[0], n[e]])
    for (const c of [0, 1]) {
      const l = Sn(f[c]);
      r = ht(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const i = Ft(1 - ht(4 * t * Vs)), o = ht(ht(s + r) / i), a = ht(ht(t * Vs) * o);
  return {
    e: n.map((f) => [
      ht(Sn(f[0]) + a),
      ht(Sn(f[1]) + a)
    ]),
    Cplus: o
  };
}
function ga(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function zs(n, t = 2) {
  const { e } = da(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let d = 1; d <= s; d++) {
    const m = Qe(n[d][0], n[d - 1][0], e[d][0], e[d - 1][0]), x = Qe(n[d][1], n[d - 1][1], e[d][1], e[d - 1][1]), E = xt.absLo(m), b = xt.absHi(m), M = xt.absLo(x), p = xt.absHi(x), w = Math.max(0, Ft(Math.sqrt(Ft(Ft(E * E) + Ft(M * M))))), v = ht(Math.sqrt(ht(ht(b * b) + ht(p * p))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], f = [0];
  for (let d = 1; d <= s; d++)
    a.push(Ft(a[d - 1] + r[d])), f.push(ht(f[d - 1] + i[d]));
  const c = new Array(s + 1).fill(0), l = new Array(s + 1).fill(0);
  for (let d = s - 1; d >= 0; d--)
    c[d] = Ft(c[d + 1] + r[d + 1]), l[d] = ht(l[d + 1] + i[d + 1]);
  const u = ga(n), g = [], h = [];
  for (let d = 0; d <= s; d++) {
    if (d === 0) {
      g.push([0, 0]), h.push(0);
      continue;
    }
    if (d === s) {
      g.push([1, 1]), h.push(0);
      continue;
    }
    const m = Math.max(0, Ft(a[d] / ht(a[d] + l[d]))), x = Math.min(1, ht(f[d] / Ft(f[d] + c[d])));
    g.push([m, x]), h.push(ht(Math.max(Math.abs(u[d] - m), Math.abs(u[d] - x))));
  }
  for (let d = 1; d <= s; d++) u[d] > u[d - 1] || (o = !1);
  return { I: g, E: h, r: u, e, ok: o };
}
const qe = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Us = (n) => [n[0], [-n[1][1], -n[1][0]]];
function pa(n, t, e, s) {
  const r = n.length - 1, i = (g, h, d, m) => [
    Qe(g[d][0], g[m][0], h[d][0], h[m][0]),
    Qe(g[d][1], g[m][1], h[d][1], h[m][1])
  ];
  let o = 0, a = -1;
  for (let g = 1; g <= r; g++) {
    const h = Math.hypot(n[g][0] - n[0][0], n[g][1] - n[0][1]);
    h > a && (a = h, o = g);
  }
  if (!(a > 0)) return !1;
  const f = i(n, e, o, 0), c = i(t, s, o, 0);
  if (xt.has0(f[0]) && xt.has0(f[1])) return !1;
  let l = !0, u = !0;
  for (let g = 1; g <= r; g++) {
    const h = i(t, s, g, 0), d = i(n, e, g, 0), m = qe(h, f), x = qe(d, c);
    xt.has0(xt.sub(m[0], x[0])) && xt.has0(xt.sub(m[1], x[1])) || (l = !1);
    const E = qe(h, Us(f)), b = qe(Us(d), c);
    if (xt.has0(xt.sub(E[0], b[0])) && xt.has0(xt.sub(E[1], b[1])) || (u = !1), !l && !u) return !1;
  }
  return l || u;
}
function ma(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = zs(n), o = zs(t);
  if (!i.ok || !o.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, f = 0, c = 0;
  for (let d = 1; d <= r; d++)
    Math.abs(i.r[d] - o.r[d]) <= e || (a = !1), f = Math.max(f, i.E[d]), c = Math.max(c, o.E[d]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let d = 1; d <= r; d++) {
    if (i.I[d][1] < o.I[d][0] || o.I[d][1] < i.I[d][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const m = Math.min(ht(i.E[d] + o.E[d]), s);
    l.push(m);
    const x = ht(Math.abs(i.r[d] - o.r[d]));
    if (!(x <= e || x <= m))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!pa(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const u = ht(f + c);
  let g = 1 / 0;
  for (let d = 0; d <= r; d++) {
    const m = Math.max(i.I[d][1], o.I[d][1]), x = Math.min(i.I[d + 1][0], o.I[d + 1][0]);
    g = Math.min(g, Ft(x - m));
  }
  const h = Math.max(e, Math.min(u, s));
  if (!(g > ht(h + u))) return { ok: !1, reason: "separation", T0: e };
  for (let d = 1; d <= r; d++)
    for (let m = 1; m <= r; m++)
      if (d !== m && Math.abs(i.r[d] - o.r[m]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const wa = 256 * Number.EPSILON, Ar = 4, va = 1e-9;
function ba(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function ya(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function xa(n, t, e = Ar) {
  const s = (i) => {
    let o = 0;
    for (let f = 1; f < i.length; f++)
      o += Math.sqrt(
        Math.pow(i[f][0] - i[f - 1][0], 2) + Math.pow(i[f][1] - i[f - 1][1], 2)
      );
    const a = ba(ya(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = wa + e * (s(n) + s(t));
  return Math.min(r, va);
}
function Ma(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const f = (v, S) => Math.abs(t[S + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === S && s[v] === !0;
  let c = o, l = -1, u = a, g = -1;
  for (let v = 0; v < o; v++)
    for (let S = 0; S < a; S++)
      f(v, S) && (c = Math.min(c, v), l = Math.max(l, v), u = Math.min(u, S), g = Math.max(g, S));
  if (l < 0) return { illstToMerc: r, mercToIllst: i };
  const h = l - c + 1, d = g - u + 1, m = d + 1, x = new Int32Array((h + 1) * m), E = new Float64Array((h + 1) * m), b = new Uint8Array((h + 1) * m), M = (v, S, k, y) => v > k || v === k && S < y;
  for (let v = 1; v <= h; v++)
    for (let S = 1; S <= d; S++) {
      const k = v * m + S, y = k - m, I = k - 1;
      let N = x[y], R = E[y], B = 0;
      M(x[I], E[I], N, R) && (N = x[I], R = E[I], B = 1);
      const T = c + v - 1, _ = u + S - 1;
      if (f(T, _)) {
        const A = y - 1, O = x[A] + 1, C = E[A] + Math.abs(t[_ + 1][3] - n[T + 1][3]);
        M(O, C, N, R) && (N = O, R = C, B = 2);
      }
      x[k] = N, E[k] = R, b[k] = B;
    }
  let p = h, w = d;
  for (; p > 0 && w > 0; ) {
    const v = b[p * m + w];
    if (v === 2) {
      const S = c + p - 1 + 1, k = u + w - 1 + 1;
      r[S] = k, i[k] = S, p--, w--;
    } else v === 0 ? p-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function Ir(n, t, e, s = Ar) {
  const r = Cn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = xa(n, t, s);
  let o;
  e === "perPoint" && ma(n, t, i).ok && (o = n.map(() => !0));
  const a = [n, t].map((h) => {
    const d = h.map((x, E, b) => {
      if (E === 0) return 0;
      const M = b[E - 1];
      return Math.sqrt(
        Math.pow(x[0] - M[0], 2) + Math.pow(x[1] - M[1], 2)
      );
    }), m = d.reduce((x, E, b) => b === 0 ? [0] : (x.push(x[b - 1] + E), x), []);
    return m.map((x, E, b) => {
      const M = x / b[b.length - 1];
      return [h[E], d[E], m[E], M];
    });
  }), { illstToMerc: f, mercToIllst: c } = Ma(a[0], a[1], i, o), l = [f, c], u = (h, d) => {
    for (let m = 1; m < d.length - 1; m++)
      if (Math.abs(d[m][3] - h) <= i) return !0;
    return !1;
  }, g = [];
  return a.forEach((h, d) => {
    const m = a[d ? 0 : 1];
    h.forEach((x, E) => {
      if (E === 0 || E === h.length - 1) return;
      const b = x[0], M = x[3], p = l[d][E];
      if (p >= 0) {
        d === 0 && g.push([b, m[p][0], M]);
        return;
      }
      if (!u(M, m))
        for (let w = 0; w < m.length - 1; w++) {
          const v = m[w], S = m[w + 1], k = v[3], y = S[3];
          if (k < M && y > M) {
            const I = (M - k) / (y - k), N = [
              (S[0][0] - v[0][0]) * I + v[0][0],
              (S[0][1] - v[0][1]) * I + v[0][1]
            ];
            g.push(
              d === 0 ? [b, N, M] : [N, b, M]
            );
            return;
          }
        }
    });
  }), g.sort((h, d) => h[2] - d[2]);
}
const Tr = /* @__PURE__ */ new WeakSet();
function ka(n) {
  Tr.add(n);
}
function Fr(n) {
  return n !== void 0 && Tr.has(n);
}
const Sa = 5e-3, Ea = 0.999, Xs = 1e-9, _a = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function qs(n, t) {
  const e = Ke(n, t), s = _a(n, t) - e * 10;
  return s < Xs ? [e, (e + 35) % 36] : s > 10 - Xs ? [e, (e + 1) % 36] : [e];
}
function Ys(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], i = n[(s + 1) % n.length], o = Math.sign(at(r[0], r[1], i[0], i[1], t[0], t[1]));
    if (o === 0) return !1;
    if (e === 0) e = o;
    else if (o !== e) return !1;
  }
  return e !== 0;
}
class Un {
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
    const r = [...t.gcps, ...t.nodeOrder()], i = new Set(t.supplements.map(({ vertex: l }) => l));
    for (const l of r)
      i.has(l) || (this.sum[0] += s(l).forw[0], this.sum[1] += s(l).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const o = (l) => {
      const u = ae(r.map((g) => s(g)[l]));
      for (const [g, h] of u)
        this.hullVertices.add(r[g]), this.hullVertices.add(r[h]);
      return u.map(([g]) => s(r[g])[l]);
    };
    this.hull = { forw: o("forw"), bakw: o("bakw") };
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
      const { forw: u } = s(l), g = this.forwDistance(u);
      if (g !== 0)
        for (const h of qs(u, this.centroid.forw))
          g > this.binMax[h] && (this.binMax[h] = g, c[h] = l);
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
    return e.every((r) => s.has(r)) ? new Un(t) : null;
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
    let i = 1 / 0;
    for (let o = 0; o < this.ring.length; o++) {
      const a = this.ring[o], f = this.ring[(o + 1) % this.ring.length], c = f[0] - a[0], l = f[1] - a[1], u = c * r - l * s;
      if (u === 0) continue;
      const g = (c * (a[1] - e[1]) - l * (a[0] - e[0])) / u, h = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / u;
      g > 0 && h >= 0 && h <= 1 && (i = Math.min(i, 1 / g));
    }
    return i;
  }
  /**
   * 編集が、帯を更新しなくてよい条件（C1〜C7）を全部満たすか。満たすなら、編集の後の座標の和と数を返す
   * （編集を当てた後に {@link commit} へ渡す）。満たさなければ undefined。網を動かす前に呼ぶ。
   */
  keeps(t, e) {
    const { box: s } = this;
    let r = this.sum[0], i = this.sum[1], o = this.count;
    for (const f of e) {
      if (f.vertex !== void 0) {
        const c = f.vertex, { forw: l, bakw: u } = t.mesh.vertices.get(c);
        if (this.hullVertices.has(c) || this.binHolders.has(c) || !(this.ringRatio(u) < Ea) || f.gcp && (l[0] === s.minx || l[0] === s.maxx || l[1] === s.miny || l[1] === s.maxy))
          return;
        f.counted && (r -= l[0], i -= l[1], o--);
      }
      if (f.to) {
        const { forw: c, bakw: l } = f.to;
        if (!Ys(this.hull.forw, c) || !Ys(this.hull.bakw, l) || f.gcp && !(c[0] > s.minx && c[0] < s.maxx && c[1] > s.miny && c[1] < s.maxy))
          return;
        const u = this.forwDistance(c);
        if (u > 0) {
          for (const g of qs(c, this.centroid.forw))
            if (!(u < this.binMax[g])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        f.counted && (r += c[0], i += c[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= Sa * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Aa = 1e-6;
function js(n, t) {
  const e = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [i, o, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (c) => e(i[c], o[c]) <= Aa * Math.max(e(i[c], a[c]), e(o[c], a[c]))
    ) && s.push(Ia(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const Ia = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, Ws = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1])), Ta = 1024 * 2 ** -51, Fa = 1024 * Number.EPSILON;
function Na(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= Ta + Fa * Math.max(Math.abs(n), Math.abs(t));
}
class Oa {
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
    return this.bandStats === void 0 && (this.bandStats = Un.of(this)), this.bandStats;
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
      const [i, o] = ir(e, r);
      return [i, s ? -o : o];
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
      const { forw: r, bakw: i } = this.mesh.vertices.get(s), o = t(r);
      (o[0] !== i[0] || o[1] !== i[1]) && e++;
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
        edge: e.edge.map((i) => t.get(i)),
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
      const r = s.map((i) => t.vertices.get(i));
      for (const i of js(s, r)) e.add(i);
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
        if (!we(s.map((o) => [o[r][0], o[r][1]]))) continue;
        const i = this.legacyNeedles;
        if (!(i && js(e, s).some((o) => i.has(o))))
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
          return Math.atan2(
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
      return e.reduce((r, i) => r + Math.max(i.length, 1), 0);
    let s = 0;
    for (let r = e.length; r < t.length; r++) {
      const i = t[r];
      s += Array.isArray(i) ? Math.max(i.length, 1) : 1;
    }
    return e.forEach((r, i) => {
      const o = t[i];
      if (!Array.isArray(o) || o.length !== r.length) {
        s += Math.max(r.length, 1);
        return;
      }
      r.forEach((a, f) => {
        Na(a, o[f]) || s++;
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
    ], i = this.indexTable(), o = {};
    o.version = e.version, o.points = this.gcps.map(r), o.weight_buffer = {};
    const a = this.ring.map(r);
    if (e.outer?.outerTransform === "worldFile")
      o.outerTransform = "worldFile", o.worldFile = e.outer.worldFile, o.vertices_points = a;
    else {
      const l = this.centroid;
      o.centroid_point = [
        pt(l.forw),
        pt(l.bakw)
      ], o.vertices_params = this.verticesParams(), o.vertices_points = a;
    }
    const f = t.revision > 0, c = f ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return o.strict_status = c, o.tins_points = [
      [...t.triangles.values()].map(
        (l) => l.map((u) => i.get(u))
      )
    ], !f && c === "strict_error" && e.kinks_points && (o.kinks_points = e.kinks_points), o.yaxisMode = e.yaxisMode, o.vertexMode = e.vertexMode, o.strictMode = e.strictMode, e.bounds ? (o.bounds = e.bounds, o.boundsPolygon = e.boundsPolygon, e.hasXy && (o.xy = e.xy), e.hasWh && (o.wh = e.wh)) : o.wh = e.wh, o.edges = this.edges.map(
      (l) => [
        l.forwNodes.map(pt),
        l.bakwNodes.map(pt),
        [i.get(l.start), i.get(l.end)]
      ]
    ), o.edgeNodes = this.nodeOrder().map(r), this.supplements.length > 0 && (o.supplementPairs = this.supplements.map((l) => ({
      node: Number(i.get(l.vertex).slice(1)),
      kind: l.kind,
      edge: l.edge.map((u) => i.get(u)),
      ...l.anchor === void 0 ? {} : { anchor: i.get(l.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (o.outerTransform = "extrapolate"), o;
  }
}
function Gs(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, i = n.points, o = n.edgeNodes ?? [], a = n.vertices_points ?? [], f = i.length, c = (w) => {
    if (typeof w == "number") return i[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? o[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let l = 0, u = 0;
  for (const w of n.tins_points[0]) {
    const [v, S, k] = w.map(c);
    if (!v || !S || !k) return { reason: "inconsistent" };
    const y = Ws(v[0], S[0], k[0]);
    u += y, l += y * Ws(v[1], S[1], k[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const g = new en(r, u < 0 ? -1 : 1), h = new Oa(g, {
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
  }), d = /* @__PURE__ */ new Map();
  i.forEach(([w, v], S) => {
    const k = e.points?.[S] ?? S, y = g.addVertex({ kind: "gcp", id: k }, w, v);
    h.gcps.push(y), h.pointVertex.set(k, y), d.set(S, y);
  });
  const m = n.edges ?? [];
  if (h.edges = m.map(
    ([w, v, [S, k]], y) => ({
      id: e.edges?.[y] ?? y,
      start: d.get(S),
      end: d.get(k),
      forwNodes: w.map(pt),
      bakwNodes: v.map(pt),
      nodes: []
    })
  ), h.edges.some(({ start: w, end: v }) => w === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const x = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= f ? x.has(v - f) || x.set(v - f, w) : w++;
    if (w !== h.edges.length) return { reason: "inconsistent" };
  }
  o.forEach(([w, v], S) => {
    const k = x.get(S);
    let y;
    if (k !== void 0) {
      const I = h.edges[k];
      y = g.addVertex(
        { kind: "edgeNode", edge: I.id, order: I.nodes.length },
        w,
        v,
        [He(I.id)]
      ), I.nodes.push(y);
    } else
      y = g.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    d.set(`e${S}`, y);
  });
  for (const w of h.edges) {
    const v = He(w.id);
    g.vertices.get(w.start).groups.push(v), g.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], S) => {
    const k = g.addVertex({ kind: "boundary", order: S }, w, v, [
      te
    ]);
    h.ring.push(k), d.set(`b${S}`, k);
  });
  const E = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < o.length; w++) {
    if (x.has(w)) continue;
    const v = E.get(w), S = v?.edge.map((k) => d.get(k));
    if (!v || !S || S.some((k) => k === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && d.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    h.supplements.push({
      vertex: d.get(`e${w}`),
      kind: v.kind,
      edge: S,
      ...v.anchor === void 0 ? {} : { anchor: d.get(v.anchor) }
    });
  }
  if (n.centroid_point)
    h.centroid = {
      forw: pt(n.centroid_point[0]),
      bakw: pt(n.centroid_point[1])
    };
  else if (s !== "worldFile") return { reason: "inconsistent" };
  for (const w of n.tins_points[0]) {
    const [v, S, k] = w.map((y) => d.get(y));
    g.addTriangle(v, S, k);
  }
  const b = (w) => w < f ? d.get(w) : d.get(`e${w - f}`);
  for (const [w, v] of t) {
    const S = b(w), k = b(v);
    if (S === void 0 || k === void 0) return { reason: "inconsistent" };
    g.setFlag(S, k, Ut);
  }
  const M = [...h.gcps, ...h.nodeOrder()], p = ae(
    M.map((w) => g.vertices.get(w).forw)
  );
  for (const [w, v] of p)
    g.hasEdge(M[w], M[v]) && g.setFlag(M[w], M[v], Pt);
  return g.boundarySimple = g.computeBoundarySimple(), { model: h };
}
const Ra = 3, mt = (n) => ({ ok: !1, reason: n }), Nr = { overlap: 0, forbidden: 0, polish: 0 }, Ks = (n, t, e) => at(n[0], n[1], t[0], t[1], e[0], e[1]), Je = (n, t) => n[0] === t[0] && n[1] === t[1];
function nn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const f = n.positive(a);
    return f !== void 0 && f.every((c, l) => Ks(s(c), s(f[(l + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const f = n.positive(o);
    if (!f) break;
    let c, l = !1;
    for (let u = 0; u < 3 && c === void 0; u++) {
      const g = f[u], h = f[(u + 1) % 3];
      Ks(s(g), s(h), t) >= 0 || (l = !0, c = n.byEdge.get(ft(g, h)).find((d) => d !== o));
    }
    if (!l) return { triangle: o, path: i };
    if (c === void 0) break;
    o = c, i.push(o);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function Or(n, t, e) {
  const s = (o) => n.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = n.triangles.get(i[o]);
    for (let f = 0; f < 3; f++) {
      const c = ft(a[f], a[(f + 1) % 3]);
      if (!((n.edgeFlags.get(c) ?? 0) & (Ut | Pt)))
        for (const l of n.byEdge.get(c)) {
          if (r.has(l)) continue;
          const u = n.positive(l);
          if (!u) continue;
          const [g, h, d] = u.map(s);
          ve(
            g[0],
            g[1],
            h[0],
            h[1],
            d[0],
            d[1],
            t[0],
            t[1]
          ) * xr > 0 && (r.add(l), i.push(l));
        }
    }
  }
  return r;
}
function Hs(n, t, e, s) {
  const r = nn(n, t, s);
  if (!r) return;
  const i = (c) => n.vertices.get(c).forw, o = (c) => {
    const l = n.triangles.get(c);
    for (let u = 0; u < 3; u++) {
      const g = i(l[u]), h = i(l[(u + 1) % 3]);
      if (Ge(t[0], t[1], e[0], e[1], g[0], g[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), f = [r.triangle];
  for (let c = 0; c < f.length; c++) {
    const l = n.triangles.get(f[c]);
    for (let u = 0; u < 3; u++)
      for (const g of n.byEdge.get(ft(l[u], l[(u + 1) % 3])))
        a.has(g) || !o(g) || (a.add(g), f.push(g));
  }
  return a;
}
function sn(n, t, e) {
  if (e?.force) return () => n.resetBand();
  const s = n.band(), r = s?.keeps(n, t);
  if (!(!s || !r))
    return () => s.commit(r);
}
function rn(n, t, e, s) {
  let r = t, i;
  for (let o = 0; o <= Ra; o++) {
    const a = n.replace(r, e);
    if (a.ok)
      return {
        ok: !0,
        mode: "replaced",
        removed: a.removed,
        added: a.added,
        grown: o,
        size: r.size,
        flips: a.flips,
        vertices: s
      };
    if (i ??= a.reason, a.reason === "tooLarge") break;
    r = n.grow(r);
  }
  return mt(i ?? "notDisk");
}
function on(n, t, e, s) {
  const { mesh: r } = n, i = (p) => e && p === e.vertex ? e : r.vertices.get(p), o = /* @__PURE__ */ new Set(), a = [], f = [], c = [], l = r.triangles.keys().next().value;
  if (l === void 0) return mt("unsupported");
  if (e) {
    const p = r.star(e.vertex);
    if (p.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of p) o.add(v);
    const w = r.vertices.get(e.vertex);
    if (!Je(e.forw, w.forw)) {
      const v = nn(r, e.forw, p.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((S) => S !== e.vertex && Je(r.vertices.get(S).forw, e.forw)))
        return mt("duplicate");
      if (!p.has(v.triangle)) {
        for (const S of v.path) o.add(S);
        for (const S of Or(r, e.forw, v.triangle)) o.add(S);
      }
    }
  }
  if (e) {
    const p = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (p.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, S = Hs(r, r.vertices.get(v).forw, e.forw, l);
      if (!S) return mt("pointOutside");
      for (const k of S) o.add(k);
    }
  }
  const u = [];
  for (const p of t) {
    const { edge: w } = p;
    if (!p.fresh) {
      const N = [w.start, ...w.nodes, w.end];
      for (let R = 0; R + 1 < N.length; R++) c.push([N[R], N[R + 1]]);
      if (w.nodes.length === 0)
        for (const R of r.byEdge.get(ft(w.start, w.end)) ?? []) o.add(R);
      for (const R of w.nodes) {
        if (n.supplements.some((B) => B.edge.includes(R) || B.anchor === R))
          return mt("unsupported");
        for (const B of r.byVertex.get(R)) o.add(B);
        f.push(R), a.push({ vertex: R, gcp: !1, counted: !0 });
      }
    }
    if (p.drop) continue;
    const v = i(w.start), S = i(w.end), k = p.forwNodes.length > 0 || p.bakwNodes.length > 0, y = k ? Ir(
      [v.forw, ...p.forwNodes, S.forw],
      [v.bakw, ...p.bakwNodes, S.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      Fr(n) ? "legacy" : "perPoint"
    ).map(([N, R]) => [N, R]) : [];
    if (k && y.length === 0) return mt("unsupported");
    p.forwNodes = p.forwNodes.map(pt), p.bakwNodes = p.bakwNodes.map(pt), u.push({ spec: p, nodes: y });
    for (const [N, R] of y)
      a.push({ to: { forw: N, bakw: R }, gcp: !1, counted: !0 });
    const I = [v.forw, ...y.map(([N]) => N), S.forw];
    for (let N = 0; N + 1 < I.length; N++) {
      const R = Hs(r, I[N], I[N + 1], l);
      if (!R) return mt("pointOutside");
      for (const B of R) o.add(B);
    }
  }
  if (c.length > 0) {
    const p = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (p.has(v)) continue;
      const S = [v.start, ...v.nodes, v.end];
      for (let k = 0; k + 1 < S.length; k++) w.add(ft(S[k], S[k + 1]));
    }
    for (let v = c.length - 1; v >= 0; v--)
      w.has(ft(c[v][0], c[v][1])) && c.splice(v, 1);
  }
  const g = sn(n, a, s);
  if (!g) return mt("unsupported");
  const h = f.map((p) => r.vertices.get(p).ref), d = [], m = [], x = [], E = /* @__PURE__ */ new Map();
  for (const { spec: p, nodes: w } of u) {
    const { edge: v } = p, S = He(v.id);
    if (p.fresh)
      for (const I of [v.start, v.end]) {
        const { groups: N } = r.vertices.get(I);
        N.includes(S) || (N.push(S), x.push({ vertex: I, group: S }));
      }
    const k = w.map(
      ([I, N], R) => r.addVertex({ kind: "edgeNode", edge: v.id, order: R }, I, N, [S])
    );
    d.push(...k), E.set(p, k);
    const y = [v.start, ...k, v.end];
    for (let I = 0; I + 1 < y.length; I++)
      m.push([y[I], y[I + 1], Ut]);
  }
  const b = {
    added: d,
    removed: h,
    moved: e ? [e.vertex] : []
  };
  let M;
  if (o.size === 0)
    if (!m.every(([p, w]) => r.hasEdge(p, w)))
      M = mt("constraint");
    else {
      for (const [p, w] of c) r.clearFlag(p, w, Ut);
      for (const [p, w, v] of m) r.setFlag(p, w, v);
      r.revision++, M = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: Nr, vertices: b };
    }
  else
    M = rn(
      r,
      o,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: d,
        remove: f,
        release: c,
        constrain: m
      },
      b
    );
  if (!M.ok) {
    for (const p of d) r.dropVertex(p);
    for (const { vertex: p, group: w } of x) {
      const { groups: v } = r.vertices.get(p);
      v.splice(v.indexOf(w), 1);
    }
    return M;
  }
  g();
  for (const p of t) {
    const { edge: w } = p;
    if (p.drop) {
      const v = He(w.id);
      for (const S of [w.start, w.end]) {
        const { groups: k } = r.vertices.get(S), y = k.indexOf(v);
        y !== -1 && k.splice(y, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = E.get(p), w.forwNodes = p.forwNodes, w.bakwNodes = p.bakwNodes;
  }
  return M;
}
function Ba(n, t, e, s) {
  const { mesh: r } = n, i = n.pointVertex.get(t);
  if (i === void 0) return mt("unknownPoint");
  const o = r.vertices.get(i), a = pt(e.forw ?? o.forw), f = pt(e.bakw ?? o.bakw), l = n.edges.filter(
    (u) => u.start === i || u.end === i
  ).filter((u) => u.nodes.length > 0).map(
    (u) => ({
      edge: u,
      fresh: !1,
      drop: !1,
      forwNodes: u.forwNodes,
      bakwNodes: u.bakwNodes
    })
  );
  if (l.length === 0 && Je(a, o.forw)) {
    const u = sn(
      n,
      [{ vertex: i, to: { forw: a, bakw: f }, gcp: !0, counted: !0 }],
      s
    );
    if (!u) return mt("unsupported");
    const g = r.star(i);
    if (g.size === 0) return mt("unsupported");
    const h = (m) => m === i ? { ...o, bakw: f } : r.vertices.get(m);
    if ([...g].every((m) => {
      const [x, E, b] = r.triangles.get(m);
      return r.okNew(x, E, b, h);
    }))
      return r.relocate(i, a, f), u(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: g.size,
        flips: Nr,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return on(n, l, { vertex: i, forw: a, bakw: f }, s);
}
function Ca(n, t, e, s, r, i) {
  const { mesh: o } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = o.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const f = sn(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    i
  );
  if (!f) return mt("unsupported");
  const c = nn(o, e, a);
  if (!c) return mt("pointOutside");
  if (o.triangles.get(c.triangle).some((h) => Je(o.vertices.get(h).forw, e)))
    return mt("duplicate");
  const u = o.addVertex({ kind: "gcp", id: t }, e, s), g = rn(
    o,
    Or(o, e, c.triangle),
    { add: [u] },
    { added: [u], removed: [], moved: [] }
  );
  return g.ok ? (f(), n.gcps.splice(r ?? n.gcps.length, 0, u), n.pointVertex.set(t, u), g) : (o.dropVertex(u), g);
}
function Pa(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((c) => c.start === r || c.end === r) || n.supplements.some(
    (c) => c.edge.includes(r) || c.anchor === r
  ))
    return mt("unsupported");
  const i = sn(
    n,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!i) return mt("unsupported");
  const o = s.star(r);
  if (o.size === 0) return mt("unsupported");
  const a = s.vertices.get(r).ref, f = rn(
    s,
    o,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return f.ok && (i(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), f;
}
function Da(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  const i = new Set(
    n.supplements.filter((a) => a.edge.includes(s) || a.anchor === s).map((a) => a.vertex)
  ), o = (a) => a.edge.some((f) => i.has(f)) || a.anchor !== void 0 && i.has(a.anchor);
  if (n.supplements.some((a) => !i.has(a.vertex) && o(a)))
    return [mt("unsupported")];
  for (const a of [...n.supplements]) {
    if (!a.edge.includes(s) && a.anchor !== s) continue;
    const f = e.star(a.vertex), c = e.vertices.get(a.vertex).ref, l = rn(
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
function La(n, t, e, s, r = [], i = [], o, a) {
  if (n.edges.some((g) => g.id === t)) return mt("idInUse");
  const f = n.pointVertex.get(e), c = n.pointVertex.get(s);
  if (f === void 0 || c === void 0 || f === c)
    return mt("unknownPoint");
  const l = {
    id: t,
    start: f,
    end: c,
    forwNodes: r.map(pt),
    bakwNodes: i.map(pt),
    nodes: []
  }, u = on(
    n,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: r, bakwNodes: i }],
    void 0,
    a
  );
  return u.ok && n.edges.splice(o ?? n.edges.length, 0, l), u;
}
function $a(n, t, e) {
  const s = n.edges.find((i) => i.id === t);
  if (!s) return mt("unknownEdge");
  const r = on(
    n,
    [{ edge: s, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && n.edges.splice(n.edges.indexOf(s), 1), r;
}
function Va(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? on(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function za(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = ($) => e.vertices.get($), i = new Set(n.supplements.map(({ vertex: $ }) => $)), o = [...n.gcps, ...n.nodeOrder()], a = o.filter(($) => !i.has($));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let f = 0, c = 0;
  for (const $ of a)
    f += r($).forw[0], c += r($).forw[1];
  const l = [f / a.length, c / a.length], u = e.triangles.keys().next().value, g = u === void 0 ? void 0 : nn(e, l, u);
  if (!g) return { ok: !1, reason: "bandFailed" };
  const [h, d, m] = e.triangles.get(g.triangle).map(r), x = (d.forw[0] - h.forw[0]) * (m.forw[1] - h.forw[1]) - (m.forw[0] - h.forw[0]) * (d.forw[1] - h.forw[1]);
  if (x === 0) return { ok: !1, reason: "bandFailed" };
  const E = ((l[0] - h.forw[0]) * (m.forw[1] - h.forw[1]) - (m.forw[0] - h.forw[0]) * (l[1] - h.forw[1])) / x, b = ((d.forw[0] - h.forw[0]) * (l[1] - h.forw[1]) - (l[0] - h.forw[0]) * (d.forw[1] - h.forw[1])) / x, M = {
    forw: l,
    bakw: [
      h.bakw[0] + E * (d.bakw[0] - h.bakw[0]) + b * (m.bakw[0] - h.bakw[0]),
      h.bakw[1] + E * (d.bakw[1] - h.bakw[1]) + b * (m.bakw[1] - h.bakw[1])
    ]
  }, p = n.centroid?.forw ?? l, w = {};
  for (const $ of ["forw", "bakw"])
    for (const [q] of ae(a.map((U) => r(U)[$]))) {
      const U = r(a[q]);
      w[`${U.forw[0]}:${U.forw[1]}`] = { forw: U.forw, bakw: U.bakw };
    }
  const v = n.gcps.map(($) => r($).forw[0]), S = n.gcps.map(($) => r($).forw[1]), k = Math.min(...v), y = Math.max(...v), I = Math.min(...S), N = Math.max(...S), R = {
    convexBuf: w,
    centroid: M,
    allGcps: o.map(($) => ({ forw: r($).forw, bakw: r($).bakw })),
    minx: k,
    maxx: y,
    miny: I,
    maxy: N
  }, B = s ? ($) => hr($, s) : t === "birdeye" ? ur : lr, T = new Set(n.ring.map(($) => Ke(r($).forw, p))), _ = /* @__PURE__ */ new Set();
  for (let $ = 0; $ < 36; $++) T.has($) || _.add($);
  const A = n.ring.length <= 4 ? { cornersOnly: !0 } : _.size > 0 && n.ring.length < 36 ? { skipBins: _ } : void 0, O = A ? [A, void 0] : [void 0], C = ae(o.map(($) => r($).forw)), V = n.ring.map(($) => r($).ref), F = y - k, P = N - I;
  let L = "bandFailed";
  for (const $ of O) for (const q of Pn) {
    const U = B(
      {
        ...R,
        ...$ ? { ring: $ } : {},
        minx: k - q * F,
        maxx: y + q * F,
        miny: I - q * P,
        maxy: N + q * P
      },
      !0
    );
    if (U.length < 4 || !U.every(({ bakw: G }) => G.every(Number.isFinite)) || !s && (!me(U.map((G) => G.forw), M.forw, -1) || !me(U.map((G) => G.bakw), M.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, X = kr(Y, { vertices: U, hull: C });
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
const Ze = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Ua(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), i = n.edges.map(
    ([h, d, [m, x]]) => ({ forwNodes: h, bakwNodes: d, start: n.pointIds[m], end: n.pointIds[x] })
  ), o = n.edgeIds.slice(), a = (h) => {
    const d = r.indexOf(h);
    if (d === -1) throw new Error(`applyEdits: 対応点 ${h} がありません`);
    return d;
  }, f = (h) => {
    const d = o.indexOf(h);
    if (d === -1) throw new Error(`applyEdits: 必須エッジ ${h} がありません`);
    return d;
  }, c = (h, d) => {
    if (h === void 0) return d;
    if (!Number.isInteger(h) || h < 0 || h > d)
      throw new Error(`applyEdits: position ${h} が範囲の外です`);
    return h;
  }, l = (...h) => {
    for (const d of h)
      if (!Ae(d))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, u = (h, d) => {
    const m = Cn(h.length, d.length);
    if (m) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${m}）`);
  };
  for (const h of t)
    switch (h.type) {
      case "addPoint": {
        if (!Number.isInteger(h.id) || r.includes(h.id))
          throw new Error(`applyEdits: 対応点の id ${h.id} は使えません`);
        l(h.forw, h.bakw);
        const d = c(h.position, s.length);
        s.splice(d, 0, [h.forw, Ze(h.bakw, e)]), r.splice(d, 0, h.id);
        break;
      }
      case "removePoint": {
        const d = a(h.id);
        if (i.some((m) => m.start === h.id || m.end === h.id))
          throw new Error(`applyEdits: 対応点 ${h.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(d, 1), r.splice(d, 1);
        break;
      }
      case "movePoint": {
        const d = a(h.id);
        h.forw && l(h.forw), h.bakw && l(h.bakw), s[d] = [
          h.forw ?? s[d][0],
          h.bakw ? Ze(h.bakw, e) : s[d][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(h.id) || o.includes(h.id))
          throw new Error(`applyEdits: 必須エッジの id ${h.id} は使えません`);
        if (a(h.start), a(h.end), h.start === h.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        u(h.forwNodes, h.bakwNodes), l(...h.forwNodes, ...h.bakwNodes);
        const d = c(h.position, i.length);
        i.splice(d, 0, { forwNodes: h.forwNodes, bakwNodes: h.bakwNodes, start: h.start, end: h.end }), o.splice(d, 0, h.id);
        break;
      }
      case "removeEdge": {
        const d = f(h.id);
        i.splice(d, 1), o.splice(d, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const d = f(h.id);
        u(h.forwNodes, h.bakwNodes), l(...h.forwNodes, ...h.bakwNodes), i[d] = { ...i[d], forwNodes: h.forwNodes, bakwNodes: h.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${h.type} は扱えません`);
    }
  const g = new Map(r.map((h, d) => [h, d]));
  return {
    points: s,
    pointIds: r,
    edges: i.map((h) => [
      h.forwNodes,
      h.bakwNodes,
      [g.get(h.start), g.get(h.end)]
    ]),
    edgeIds: o
  };
}
const Qs = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Js(n, t, e, s, r = !1) {
  const { mesh: i } = n, o = [...i.bad].sort((y, I) => y - I), a = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), c = (y) => JSON.stringify(y), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = (y, I) => {
    switch (y.type) {
      case "addPoint":
        return Ca(n, y.id, y.forw, Ze(y.bakw, e), y.position, I);
      case "removePoint":
        return Pa(n, y.id, I);
      case "movePoint":
        return Ba(
          n,
          y.id,
          { forw: y.forw, bakw: y.bakw ? Ze(y.bakw, e) : void 0 },
          I
        );
      case "addEdge":
        return La(n, y.id, y.start, y.end, y.forwNodes, y.bakwNodes, y.position, I);
      case "removeEdge":
        return $a(n, y.id, I);
      case "replaceEdgeNodes":
        return Va(n, y.id, y.forwNodes, y.bakwNodes, I);
    }
  };
  let d = r && s !== void 0, m = !1;
  const x = (y) => {
    for (const I of y.removed)
      f.delete(I) || a.add(I);
    for (const I of y.added) f.add(I);
    for (const I of y.vertices.removed) l.set(c(I), I);
    for (const I of y.vertices.added) u.add(I);
    for (const I of y.vertices.moved) g.add(I);
  };
  for (const y of t) {
    let I = h(y);
    if (!I.ok && I.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (y.type === "removePoint")
        for (const N of Da(n, y.id)) {
          if (!N.ok) return { ok: !1, reason: Qs(N.reason) };
          x(N), m = !0, d = !0;
        }
      I = h(y, { force: !0 }), I.ok && (d = !0);
    }
    if (!I.ok) return { ok: !1, reason: Qs(I.reason) };
    x(I);
  }
  if (d) {
    const y = za(n, s.vertexMode);
    if (!y.ok) return { ok: !1, reason: y.reason };
    for (const I of y.removed)
      f.delete(I) || a.add(I);
    for (const I of y.added) f.add(I);
    for (const I of y.removedVertices) l.set(c(I), I);
    for (const I of y.addedVertices) u.add(I);
  }
  const E = /* @__PURE__ */ new Map(), b = [];
  for (const y of g) {
    const I = i.vertices.get(y);
    I && !u.has(y) && E.set(c(I.ref), { ref: I.ref, forw: I.forw, bakw: I.bakw });
  }
  for (const y of u) {
    const I = i.vertices.get(y);
    if (!I) continue;
    const N = c(I.ref), R = { ref: I.ref, forw: I.forw, bakw: I.bakw };
    l.delete(N) ? E.set(N, R) : b.push(R);
  }
  const M = /* @__PURE__ */ new Set();
  for (const y of l.keys())
    E.has(y) && M.add(y);
  for (const y of M) l.delete(y);
  let p;
  const w = (y) => {
    p = p ? [Math.min(p[0], y[0]), Math.min(p[1], y[1]), Math.max(p[2], y[0]), Math.max(p[3], y[1])] : [y[0], y[1], y[0], y[1]];
  }, v = [];
  for (const y of f) {
    const I = i.triangles.get(y);
    if (!I) continue;
    const N = I.map((R) => {
      const B = i.vertices.get(R);
      return w(B.forw), B.ref;
    });
    v.push({ id: y, vertices: N });
  }
  for (const { forw: y } of E.values()) w(y);
  const S = [...i.bad].sort((y, I) => y - I), k = S.length !== o.length || S.some((y, I) => y !== o[I]);
  return {
    ok: !0,
    refreshed: d,
    patch: {
      strict_status: i.isStrict() ? "strict" : "strict_error",
      // 帯を差し替えたときだけ、重心と補助頂点の扇形の値を入れる
      ...d && n.centroid ? {
        centroid: { forw: [...n.centroid.forw], bakw: [...n.centroid.bakw] },
        verticesParams: n.verticesParams()
      } : {},
      // 補完点の一覧が変わったときだけ入れる
      ...m ? { supplementPairs: n.supplementPairs() } : {},
      ...E.size > 0 ? { movedVertices: [...E.values()] } : {},
      ...l.size > 0 ? { removedVertices: [...l.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...k ? { badTriangles: S } : {},
      ...p ? { dirtyBounds: p } : {}
    }
  };
}
const Zs = 2.00704, tr = 3.00001, Xa = 12, qa = 4, er = 1, nr = 4, Ya = 8, ja = 24;
function Wa(n) {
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
const sr = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Ga = 32, rr = 1e-6, Ka = 24;
class rt extends qn {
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
    const t = this.mesh, e = t.toCompiled(), s = t.inputs(), { xy: r, wh: i } = this;
    super.setCompiled(e), Object.assign(this, { xy: r, wh: i }), delete this.kinks, this.pointsSet = void 0, this.pointIds = s.pointIds, this.edgeIds = s.edgeIds, this.supplementRecords = (e.supplementPairs ?? []).map((o) => ({
      ...o,
      edge: [...o.edge]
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
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Ua(this.currentInputs(), t, s);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((f) => Ye(f[0], a)))
        i = "unsupported";
      else {
        const f = Js(
          this.mesh,
          t,
          s,
          this.incrementalBand ? { vertexMode: this.vertexMode } : void 0
        );
        if (!f.ok)
          i = f.reason;
        else if (this.mesh.hasDanglingSupplements())
          i = "unsupported";
        else if (this.mesh.hasCollapsedTriangles())
          i = "notStrict";
        else
          return this.afterLocalEdit(
            f.patch.strict_status,
            !(f.refreshed || this.mesh.isWorldFile)
          ), { revision: this.editRevision, mode: "local", boundaryStale: this.bandStale, ...f.patch };
      }
    }
    const o = this.editRevision + 1;
    return this.mesh = void 0, this.meshAhead = !1, this.points = r.points, this.edges = r.edges, this.edgeNodes = void 0, this.pointIds = r.pointIds, this.edgeIds = r.edgeIds, this.tins = void 0, this.indexedTins = void 0, this.editRevision = o, this.updateTin(), {
      revision: o,
      mode: "full",
      fallbackReason: i,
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
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === rt.STATUS_LOOSE ? [] : Os(this.tins.forw.features);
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
      Rr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Zs : tr;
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
    this.syncFromMesh(), this.edges = Yn(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.retireMesh(), this.bounds = t;
    let e = t[0][0], s = e, r = t[0][1], i = r;
    const o = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const f = t[a];
      f[0] < e && (e = f[0]), f[0] > s && (s = f[0]), f[1] < r && (r = f[1]), f[1] > i && (i = f[1]), o.push(f);
    }
    o.push(t[0]), this.boundsPolygon = pe([o]), this.xy = [e, r], this.wh = [s - e, i - r], this.vertexMode = rt.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Zs : tr, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
          const r = e[s].features[0], i = r.geometry.coordinates[0][1], o = r.properties.b.geom;
          t.vertices_points[s] = [i, o];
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
    const s = (h) => (h !== "disabled" && (this.originIncremental = !1, this.strict_status === rt.STATUS_STRICT && (this.strict_status = h === "notStrict" || h === "boundary" ? rt.STATUS_ERROR : void 0)), { ok: !1, reason: h });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, s("inconsistent");
    }
    if (!this.incremental) return s("disabled");
    const r = this.yaxisMode === rt.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([d, m], x) => {
      const [E, b] = this.points[x];
      return d[0] === E[0] && d[1] === E[1] && m[0] === b[0] && (r ? -1 * m[1] : m[1]) === b[1];
    })) || e?.edges && JSON.stringify(Yn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const i = this.edgeNodes ?? [], o = (h) => {
      const d = h.edgeNodes;
      return d.length + this.supplementRecords.length === i.length && d.every((x, E) => x.every((b, M) => b[0] === i[E][M][0] && b[1] === i[E][M][1])) ? h.edges : void 0;
    };
    let a, f = !1;
    try {
      if (a = o(this.buildPointsSet("perPoint")), !a) {
        const h = this.buildPointsSet("legacy");
        a = o(h), f = a !== void 0;
      }
    } catch {
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const c = Gs(t, a);
    if (!("model" in c)) return s(c.reason);
    const { model: l } = c, u = l.mesh.audit();
    if (u.nonManifoldEdges > 0 || u.orphanVertices > 0 || !u.indexMatches) return s("inconsistent");
    if (u.bad.length > 0 || u.forwFolds > 0) return s("notStrict");
    if (!u.boundarySimple) return s("boundary");
    if (u.missingRequired > 0) return s("requiredEdge");
    if (u.forbiddenBoundary > 0) return s("forbidden");
    const g = t.vertices_params;
    return l.verticesParamsMismatch(g) > 0 ? s("verticesParams") : l.worldFileMismatches() > 0 ? s("inconsistent") : (l.markLegacyNeedles(), this.mesh = l, this.meshFailure = void 0, f && ka(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Js(this.mesh, [], this.yaxisMode === rt.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    const { mesh: r } = s, i = r.audit();
    e.badTriangles = i.bad.length + (i.bad.length === 0 && s.hasCollapsedTriangles() ? 1 : 0), e.forwFolds = i.forwFolds, e.nonManifoldEdges = i.nonManifoldEdges, e.indexMatches = i.indexMatches && i.badMatches && i.orphanVertices === 0, e.boundarySimple = i.boundarySimple && s.worldFileMismatches() === 0, e.missingRequiredEdges = i.missingRequired, e.boundaryOnlyTriangles = i.forbiddenBoundary, e.remainingForbiddenTriangles = i.forbiddenEdge;
    const o = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new qn();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(o)));
      let f = 0, c = 0;
      const l = o.yaxisMode === rt.YAXIS_FOLLOW;
      for (const [u, g] of o.points) {
        const h = l ? [g[0], -1 * g[1]] : g, d = a.transform(u, !1), m = a.transform(h, !0);
        f = Math.max(f, d ? Math.hypot(d[0] - h[0], d[1] - h[1]) : 1 / 0), c = Math.max(c, m ? Math.hypot(m[0] - u[0], m[1] - u[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: f, backward: c };
    } catch {
    }
    for (const f of ["forw", "bakw"]) {
      const c = [...r.triangles.values()].map((l) => {
        const u = l.map((g) => r.vertices.get(g)[f]);
        return [...u, u[0]];
      });
      e.sweepKinks += We(c, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= rr && e.gcpRoundTrip.backward <= rr || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
  calculateStrictTin(t = Ms) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (r) => le(r)
    );
    this.tins.bakw = bt(t);
    const e = {};
    this.tins.forw.features.forEach((r, i) => {
      const o = this.tins.bakw.features[i];
      br(e, { forw: r, bakw: o });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    Ao(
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
        (i) => i.geometry.coordinates[0]
      );
      return We(r, t);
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
    const e = Os(this.tins?.forw?.features ?? []);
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
        ids: t.map((v) => p.properties[v].index),
        paper: [w[0], w[1], w[2]],
        geo: t.map((v) => p.properties[v].geom)
      };
    }), i = this.pointsSet.forw.features, o = (p) => i[p].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([p, w]) => Bo(o(p), o(w)))
    ), f = (this.edgeNodes ?? []).length, c = Co(r, a, f);
    if (!c) return;
    const l = new Set(c.triangles.map(({ ids: p }) => e(p))), u = (p) => l.has(e(t.map((w) => p.properties[w].index))), g = new Set(r), h = c.triangles.filter((p) => !g.has(p)).map(
      (p) => pe([[...p.paper, p.paper[0]]], {
        a: { geom: p.geo[0], index: p.ids[0] },
        b: { geom: p.geo[1], index: p.ids[1] },
        c: { geom: p.geo[2], index: p.ids[2] }
      })
    ), d = this.tins.bakw?.features ?? s.map((p) => le(p));
    this.tins = {
      forw: bt([...s.filter(u), ...h]),
      bakw: bt([...d.filter(u), ...h.map((p) => le(p))])
    };
    const m = [], x = [], E = [];
    this.edgeNodes ??= [];
    for (const { id: p, paper: w, geo: v, edge: S, anchor: k } of c.added) {
      const y = zt(w, v, p);
      m.push(y), x.push(Jt(y)), E.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: S, anchor: k }), this.edgeNodes.push([w, v]);
    }
    const b = (p) => String(p.properties.target.index).startsWith("b"), M = (p, w) => {
      const v = p.findIndex(b), S = v < 0 ? p.length : v;
      return bt([...p.slice(0, S), ...w, ...p.slice(S)]);
    };
    this.pointsSet = {
      forw: M(this.pointsSet.forw.features, m),
      bakw: M(this.pointsSet.bakw.features, x),
      edges: this.pointsSet.edges
    }, this.supplementRecords = [...this.supplementRecords, ...E], this.addIndexedTin();
  }
  /**
   * 点群セットを生成します。
   * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   *
   * 中継点の突き合わせは、この網が旧方式でしか再現できない（`restoreMesh` で旧方式だけが一致した）と
   * 覚えている間は旧方式、それ以外は新方式（既定）を使う。
   */
  generatePointsSet() {
    const t = this.buildPointsSet(Fr(this.mesh) ? "legacy" : "perPoint");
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
      Ha(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const f = this.points[a][0], c = this.points[a][1], l = zt(f, c, a);
      e.forw.push(l), e.bakw.push(Jt(l));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      Ja(o[a][2], this.points.length, a), Qa(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const f = o[a][2], c = Object.assign([], o[a][0]), l = Object.assign([], o[a][1]);
      if (c.length === 0 && l.length === 0) {
        s.push(f);
        continue;
      }
      c.unshift(this.points[f[0]][0]), c.push(this.points[f[1]][0]), l.unshift(this.points[f[0]][1]), l.push(this.points[f[1]][1]), Ir(c, l, t).forEach((u, g, h) => {
        r[i] = [
          u[0],
          u[1]
        ];
        const d = zt(
          u[0],
          u[1],
          `e${i}`
        );
        i++, e.forw.push(d), e.bakw.push(Jt(d)), g === 0 ? s.push([f[0], e.forw.length - 1]) : s.push([
          e.forw.length - 2,
          e.forw.length - 1
        ]), g === h.length - 1 && s.push([e.forw.length - 1, f[1]]);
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
    const i = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((f, c) => f && (i ? Ye(c[0], i) : c[0][0] >= t && c[0][0] <= e && c[0][1] >= s && c[0][1] <= r), !0))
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
    for (const i of this.points) {
      const o = i[0][0], a = i[0][1];
      o < t && (t = o), o > e && (e = o), a < s && (s = a), a > r && (r = a);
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
    const t = xn(
      this.pointsSet.forw.features,
      this.tins.forw,
      this.pointsSet.edges,
      this.points.length,
      -1
    );
    if (!t) return !1;
    const e = Ho(t.mesh, we);
    if (!e) return !1;
    const s = this.captureBuild(), r = Ne(Mr(t, e.triangles));
    return this.tins = { forw: r, bakw: bt(r.features.map((i) => le(i))) }, this.detectStrictKinks(1), !this.isStrict() || this.hasCollapsedTriangles() ? (this.restoreBuild(s), !1) : (this.addIndexedTin(), this.lastFlipSearch = { flips: e.flips, round: e.round }, !0);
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
      const t = Gs(this.getCompiled(), this.pointsSet.edges, {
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
    let i, o, a, f, c;
    if (s) {
      if (this.bounds) {
        const L = this.boundsPolygon;
        if (!L) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (q) => Ye(q[0], L)
        )) throw "SOME POINTS OUTSIDE";
      }
      i = this.generatePointsSet(), { minx: o, maxx: a, miny: f, maxy: c } = this.computeGcpBbox();
    } else {
      const L = this.validateAndPrepareInputs();
      i = L.pointsSet, o = L.minx, a = L.maxx, f = L.miny, c = L.maxy;
    }
    const l = {
      forw: bt([...i.forw]),
      bakw: bt([...i.bakw])
    }, u = Ve(
      l.forw,
      i.edges,
      "target"
    ), g = Ve(
      l.bakw,
      i.edges,
      "target"
    );
    if (u.features.length === 0 || g.features.length === 0)
      throw "TOO LINEAR1";
    const h = { forw: u, bakw: g }, d = fi(l.forw), m = ls(l.forw);
    if (!m) throw "TOO LINEAR2";
    const x = {}, E = m.geometry.coordinates[0];
    let b;
    try {
      b = E.map((L) => ({
        forw: L,
        bakw: En(oe(L), u)
      })), b.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const M = ls(l.bakw);
    if (!M) throw "TOO LINEAR2";
    const p = M.geometry.coordinates[0];
    try {
      b = p.map((L) => ({
        bakw: L,
        forw: En(oe(L), g)
      })), b.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const w = {
      forw: d.geometry.coordinates,
      bakw: En(d, u)
    }, v = zt(w.forw, w.bakw, "c");
    this.centroid = {
      forw: v,
      bakw: Jt(v)
    };
    const S = [
      ...this.points.map((L) => ({ forw: L[0], bakw: L[1] })),
      ...(this.edgeNodes ?? []).map((L) => ({ forw: L[0], bakw: L[1] }))
    ], k = {
      convexBuf: x,
      centroid: w,
      allGcps: S,
      minx: o,
      maxx: a,
      miny: f,
      maxy: c,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, y = e === rt.MODE_STRICT || e === rt.MODE_AUTO, I = (L, $, q) => {
      if (!y || this.isStrict() || !L.boundary) return { result: L };
      const U = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: S.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), Y = (D) => {
        i.forw.splice(0, i.forw.length, ...D.raw[0]), i.bakw.splice(0, i.bakw.length, ...D.raw[1]), S.splice(0, S.length, ...D.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...D.edgeNodes), this.restoreBuild(D.build), this.supplementRecords = D.supplementRecords, this.lastSupplementDiagnostics = D.supplementDiagnostics;
      }, X = U(), G = this.attemptTotal, H = () => this.attemptTotal - G, Q = (D, z) => {
        const j = z.map(([et]) => et), st = z.map(([, et]) => et);
        return (D[0] === Math.min(...j) || D[0] === Math.max(...j)) && (D[1] === Math.min(...st) || D[1] === Math.max(...st));
      }, Z = (D) => {
        i.forw.splice(0, i.forw.length, ...X.raw[0]), i.bakw.splice(0, i.bakw.length, ...X.raw[1]), S.splice(0, S.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const z = q(D);
        return { built: z, strict: z.boundary !== void 0 && this.isStrict() };
      }, K = /* @__PURE__ */ new Set(), J = L.boundary.vertices.map(({ forw: D }) => D), ot = new Set(
        J.filter((D) => !Q(D, J)).map((D) => Ke(D, w.forw))
      );
      try {
        let D = L;
        for (let z = 0; z < qa && !(H() + $ >= nr * $); z++) {
          const j = D.boundary.vertices.map(({ forw: ct }) => ct), st = K.size;
          for (const ct of ji(this.tins.forw)) {
            if (Q(ct, j)) continue;
            const Mt = Ke(ct, w.forw);
            for (let kt = -er; kt <= er; kt++) K.add((Mt + kt + 36) % 36);
          }
          if (K.size === st || K.size >= ja) break;
          const et = Z({ skipBins: new Set(K) });
          if (!et.built.boundary)
            return Y(X), { result: L };
          if (et.strict) {
            let ct = { result: et.built, state: U() };
            for (const Mt of Wa(K)) {
              if (!Mt.some((jt) => ot.has(jt))) continue;
              if (H() >= Ya * $) break;
              const kt = new Set([...K].filter((jt) => !Mt.includes(jt))), Dt = Z({ skipBins: kt });
              if (Dt.strict) {
                for (const jt of Mt) K.delete(jt);
                ct = { result: Dt.built, state: U() };
              }
            }
            return Y(ct.state), { result: ct.result, kind: "thinned" };
          }
          D = et.built;
        }
        if (H() < nr * $) {
          const z = Z({ cornersOnly: !0 });
          if (z.strict) return { result: z.built, kind: "corners" };
        }
      } catch {
      }
      return Y(X), { result: L };
    }, N = this.incrementalRebuild && !this.localRebuildDisabled && y, R = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? R : void 0;
    let B;
    const T = i.forw.length, _ = (L, $, q, U, Y) => {
      const X = L ? { ...k, ring: L } : k, G = a - o, H = c - f, Q = ae(i.forw.map(({ geometry: j }) => j.coordinates)), Z = Q.filter((j) => !$.has(Me(j))), K = i.forw.slice(T).map((j) => ({
        index: j.properties.target.index,
        forw: j.geometry.coordinates,
        bakw: j.properties.target.geom
      }));
      let J;
      for (const j of Pn) {
        const st = q.get(j) ?? { forwReuse: {} };
        q.set(j, st);
        const et = st.vertices ?? (st.vertices = U({
          ...X,
          minx: o - j * G,
          maxx: a + j * G,
          miny: f - j * H,
          maxy: c + j * H
        }, !0));
        if (Y) {
          if (et.length < 4 || !et.every(({ bakw: Dt }) => Dt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !me(et.map((Dt) => Dt.forw), w.forw, -1) || !me(et.map((Dt) => Dt.bakw), w.bakw, 1)
        ) continue;
        const ct = Xo(B), Mt = kr(ct, { vertices: et, addPoints: K, hull: Z, forwOnly: !0 });
        if (!Mt.ok) continue;
        ct.mesh.repairBad(), ct.mesh.bad.size > 0 && ct.mesh.bad.size <= Ga && ct.mesh.healBad();
        const kt = Yo(ct);
        if (!(Y && kt > 0) && ((!J || kt < J.flips) && (J = { build: ct, vertices: et, margin: j, flips: kt, applied: Mt.applied }), kt === 0))
          break;
      }
      if (!J) return;
      const ot = {
        forw: J.vertices.map(({ forw: j, bakw: st }, et) => zt(j, st, `b${et}`)),
        bakw: []
      };
      ot.bakw = ot.forw.map(Jt), this.pointsSet = {
        forw: bt([...i.forw, ...ot.forw]),
        bakw: bt([...i.bakw, ...ot.bakw]),
        edges: i.edges
      };
      const D = Ne(qo(J.build));
      this.tins = { forw: D }, this.localTins.add(this.tins), this.strict_status = J.build.mesh.isStrict() ? rt.STATUS_STRICT : rt.STATUS_ERROR, delete this.kinks;
      const { mesh: z } = J.build;
      return {
        boundary: {
          vertices: J.vertices,
          forw: D,
          bakw: D,
          diagnostics: {
            margin: J.margin,
            boundaryTriangleFlips: J.flips,
            remainingForbiddenTriangles: z.forbiddenBoundary + z.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: Q, applied: J.applied }
        },
        verticesList: ot
      };
    }, A = (L) => {
      if (!this.localTins.has(this.tins) || (R.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((U) => le(U))), this.tins.forw.features.every((U) => {
        const { a: Y, b: X, c: G } = U.properties, [H, Q, Z] = U.geometry.coordinates[0];
        return Math.sign(at(H[0], H[1], Q[0], Q[1], Z[0], Z[1])) * Math.sign(at(Y.geom[0], Y.geom[1], X.geom[0], X.geom[1], G.geom[0], G.geom[1])) === L;
      }) && ["forw", "bakw"].every(
        (U) => We(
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
    }, O = (L, $) => {
      if (this.isStrict()) return L;
      const q = this.captureBuild(), U = performance.now(), Y = $();
      return R.localMs += performance.now() - U, Y && R.localAttempts++, Y && this.isStrict() ? Y : (this.restoreBuild(q), L);
    };
    if (r) {
      this.stateTriangle = void 0;
      const L = this.yaxisMode === rt.YAXIS_FOLLOW, $ = L ? 1 : -1, q = (K) => {
        const [J, ot] = ir(r, K);
        return [J, L ? -ot : ot];
      }, U = (K) => hr(K, q), Y = (K) => this.buildWithSupplements(e, i, S, h, (J, ot, D) => (z) => {
        if (B) {
          const et = performance.now(), ct = _(K, z, J, U, !0);
          if (R.localMs += performance.now() - et, ct)
            return R.localAttempts++, { boundary: ct.boundary };
          R.localFailures++;
        }
        R.fullAttempts++;
        const j = B !== void 0, st = { boundary: ws(
          K ? { ...k, ring: K } : k,
          U,
          i,
          this.points.length,
          {
            orientation: $,
            accept: (et) => et.hasMapBoundary ? (N && !B && !K && !D && z.size === 0 && i.forw.length === T && et.hasBoundary && (B = xn(
              [...i.forw, ...et.vertices.map(({ forw: ct, bakw: Mt }, kt) => zt(ct, Mt, `b${kt}`))],
              et.forw,
              i.edges,
              this.points.length,
              $
            )), this.buildTin(i, et.vertices, ot, et, z.size > 0, D), (this.strict_status !== rt.STATUS_LOOSE || et.hasBoundary) && he(this.tins.forw, $) === 0 && he(this.tins.bakw, $) === 0) : !1
          },
          z,
          J
        ) };
        return j || !B || !st.boundary ? st : O(st, () => {
          const et = _(K, z, J, U, !0);
          return et && { boundary: et.boundary };
        });
      }), X = this.attemptTotal, G = Y(), H = this.attemptTotal - X, { result: { boundary: Q }, kind: Z } = I(G, H, Y);
      if (B = void 0, Q) {
        if (!A($)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: Q.vertices.map(({ forw: z, bakw: j }) => [z, j])
        };
        const { centroid: K, xy: J, wh: ot, kinks: D } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: K, xy: J, wh: ot, kinks: D }), this.lastBoundaryDiagnostics = {
          ...Q.diagnostics,
          ...Z ? { ringRescue: Z } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const C = this.vertexMode === rt.VERTEX_BIRDEYE ? ur : lr;
    let V, F, P;
    if (s) {
      const L = (Y) => this.buildWithSupplements(e, i, S, h, (X, G, H) => (Q) => {
        if (B) {
          const D = performance.now(), z = _(Y, Q, X, C, !1);
          if (R.localMs += performance.now() - D, z)
            return R.localAttempts++, z;
          R.localFailures++;
        }
        R.fullAttempts++;
        const Z = Y ? { ...k, ring: Y } : k, K = ws(
          Z,
          C,
          i,
          this.points.length,
          void 0,
          Q,
          X,
          this.looseSupplementFilter
        ), J = B !== void 0;
        N && !B && !Y && !H && Q.size === 0 && i.forw.length === T && K?.hasBoundary && (B = xn(
          [...i.forw, ...K.vertices.map(({ forw: D, bakw: z }, j) => zt(D, z, `b${j}`))],
          K.forw,
          i.edges,
          this.points.length,
          -1
        ));
        const ot = {
          boundary: K,
          verticesList: this.buildTin(
            i,
            K?.vertices ?? C(Z, !1),
            G,
            K,
            Q.size > 0,
            H
          )
        };
        return J || !B ? ot : O(ot, () => _(Y, Q, X, C, !1));
      }), $ = this.attemptTotal, q = L(), U = I(q, this.attemptTotal - $, L);
      if ({ boundary: V, verticesList: F } = U.result, P = U.kind, !A(-1)) return;
    } else
      F = this.buildTin(
        i,
        C(k, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: ps(F.forw, this.centroid.forw),
      bakw: ps(F.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = V && P ? { ...V.diagnostics, ringRescue: P } : V?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
  buildWithSupplements(t, e, s, r, i) {
    let o = 0;
    const a = (S, k, y) => {
      const I = i(S, k, y);
      return (N) => (o++, this.attemptTotal++, I(N));
    }, f = (S) => this.buildWithHull(S, a(/* @__PURE__ */ new Map(), S, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm) return f(t);
    if (t === rt.MODE_LOOSE)
      return this.buildLooseWithSupplements(e, s, r, () => f(t));
    const c = t, l = f(c), u = o;
    let g = 0;
    if (!l.boundary || this.strict_status !== rt.STATUS_STRICT) return l;
    const h = Mn(this.tins.forw, this.pointsSet.forw.features, l.boundary.forwHull.all);
    if (h.dropped.length === 0) return l;
    const d = this.edgeNodes.length, m = e.forw.length, x = s.length;
    let E = [], b;
    const M = (S, k) => S.length === k.length && S.every((y, I) => y.every((N, R) => N[0] === k[I][R][0] && N[1] === k[I][R][1])), p = (S) => {
      this.placeSupplements(e, s, { raw: m, gcps: x, edgeNodes: d }, S), E = S;
    }, v = ra({
      edgeBase: d,
      baseCost: u,
      buildCost: () => g,
      snapshot: () => ({ pairs: E, state: this.captureBuild() }),
      restore: ({ pairs: S, state: k }) => {
        p(S), this.restoreBuild(k);
      },
      measure: (S) => {
        p(S);
        const k = this.captureBuild();
        try {
          const y = /* @__PURE__ */ new Map();
          b = { pairs: S, cache: y };
          const { boundary: I } = i(y, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return I ? Mn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(k);
        }
      },
      build: (S, k) => {
        p(S);
        const y = b && M(b.pairs, S) ? b.cache : /* @__PURE__ */ new Map(), I = o;
        let N;
        const R = /* @__PURE__ */ new Set();
        try {
          N = this.buildWithHull(
            c,
            (B) => {
              if (o - I >= k) throw sr;
              return a(y, c, !1)(B);
            },
            (B, T) => {
              for (const _ of B)
                for (const A of _) {
                  const O = T[A];
                  if (typeof O != "string" || !O.startsWith("e")) continue;
                  const C = Number(O.slice(1));
                  C >= d && R.add(C);
                }
            }
          );
        } catch (B) {
          if (B !== sr) throw B;
          return g += o - I, { culprits: [...R] };
        }
        return g += o - I, !N.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...R] } : {
          result: N,
          analysis: Mn(this.tins.forw, this.pointsSet.forw.features, N.boundary.forwHull.all)
        };
      }
    }, { result: l, analysis: h });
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
    for (const [i, o] of r) {
      const a = zt(i, o, `e${this.edgeNodes.length}`);
      this.edgeNodes.push([i, o]), t.forw.push(a), t.bakw.push(Jt(a)), e.push({ forw: i, bakw: o });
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
    const i = { raw: t.forw.length, gcps: e.length, edgeNodes: this.edgeNodes.length };
    let o;
    try {
      o = la(s.forw, t.forw, t.edges, i.edgeNodes);
    } catch {
      return r();
    }
    if (o.pairs.length === 0) return r();
    this.placeSupplements(t, e, i, o.pairs), this.looseSupplementFilter = (a) => typeof a == "string" && a.startsWith("e") && Number(a.slice(1)) >= i.edgeNodes;
    try {
      const a = r();
      if (a.boundary) {
        const f = kn(this.tins.forw);
        if (f <= o.flips && f + kn(this.tins.bakw) <= o.flips + kn(s.bakw))
          return this.supplementRecords = o.records, a;
      }
    } catch {
    } finally {
      this.looseSupplementFilter = void 0;
    }
    return this.placeSupplements(t, e, i, []), r();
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
    let i;
    const o = (x) => [...x].sort().join(","), a = (x, E = !1) => {
      const b = o(x), M = r.get(b);
      if (M) return M;
      const p = e(x), w = {
        value: p,
        strict: p.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || E) && (w.state = this.captureBuild()), r.set(b, w), i = w, w;
    }, f = (x) => (i !== x && this.restoreBuild(x.state), i = x, x.value), c = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const u = new Set(c.value.boundary.forwHull.all.map(Me)), g = () => this.pointsSet.forw.features.map(
      (x) => x.properties.target.index
    ), h = /* @__PURE__ */ new Set();
    let d = c, m;
    for (let x = 0; x < Xa; x++) {
      const E = $o(
        this.tins.forw,
        d.value.boundary.forwHull.applied,
        g()
      ).filter((b) => !h.has(Me(b)));
      if (x === 0 && s?.(E, g()), E.length === 0) break;
      for (const b of E) h.add(Me(b));
      if (d = a(h), !d.value.boundary) break;
      if (d.strict) {
        m = d;
        break;
      }
    }
    if (m) {
      let x = m;
      for (const E of [...h].slice(0, Ka)) {
        const b = new Set(h);
        b.delete(E);
        const M = a(b);
        M.strict && (h.delete(E), x = M);
      }
      return f(x);
    }
    if (h.size < u.size) {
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
  buildTin(t, e, s, r, i = !1, o = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let f = 0; f < e.length; f++) {
      const c = e[f].forw, l = e[f].bakw, u = zt(c, l, `b${f}`), g = Jt(u);
      a.forw.push(u), a.bakw.push(g);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: Ne(
        r?.forw ?? Ve(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || i ? 1 : Ms
    )), (s === rt.MODE_LOOSE || s === rt.MODE_AUTO && this.strict_status === rt.STATUS_ERROR) && (this.tins.bakw = Ne(
      r?.bakw ?? Ve(this.pointsSet.bakw, t.edges, "target")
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
function En(n, t) {
  const [e, s] = n.geometry.coordinates, r = t.features;
  for (let i = 0; i < r.length; i++) {
    const [o, a, f] = r[i].geometry.coordinates[0];
    if (!(e < o[0] && e < a[0] && e < f[0]) && !(e > o[0] && e > a[0] && e > f[0]) && !(s < o[1] && s < a[1] && s < f[1]) && !(s > o[1] && s > a[1] && s > f[1]) && Ye(n, r[i]))
      return jn(n, bt([r[i]]));
  }
  return jn(n, t);
}
function Ha(n, t) {
  if (!Array.isArray(n) || !Ae(n[0]) || !Ae(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Bn}`
    );
}
function Qa(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(Ae))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Bn}`
      );
  const r = Cn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function Ja(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  te as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  Rs as EDGE_PROTECT,
  Ut as EDGE_REQUIRED,
  en as IncrementalMesh,
  ds as MAX_ABS_COORDINATE,
  gs as MAX_EDGE_BENDS,
  Oa as MeshModel,
  rt as Tin,
  Ve as constrainedTin,
  Jt as counterPoint,
  zt as createPoint,
  rt as default,
  tc as findIntersections,
  Zs as format_version,
  La as insertEdge,
  Ca as insertPoint,
  br as insertSearchIndex,
  Gs as meshFromCompiled,
  Ba as movePoint,
  $a as removeEdge,
  Pa as removePoint,
  Va as replaceEdgeNodes,
  ps as vertexCalc
};

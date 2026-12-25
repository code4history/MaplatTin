import { counterTri as le, worldFileToCrs as or, Transform as qn, validateWorldFile as Cr, normalizeEdges as Yn, rotateVerticesTriangle as Oe, transformArr as jn } from "@maplat/transform";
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
function Pr(n) {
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
function Dr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function Nn(n, t, e) {
  if (n !== null)
    for (var s, r, i, o, a, f, c, l = 0, u = 0, h, d = n.type, g = d === "FeatureCollection", p = d === "Feature", x = g ? n.features.length : 1, S = 0; S < x; S++) {
      c = g ? (
        // @ts-expect-error: Known type conflict
        n.features[S].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, h = c ? c.type === "GeometryCollection" : !1, a = h ? c.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var M = 0, m = 0;
        if (o = h ? c.geometries[b] : c, o !== null) {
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
                  S,
                  M,
                  m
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
                    S,
                    M,
                    m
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
                      S,
                      M,
                      m
                    ) === !1
                  )
                    return !1;
                  u++;
                }
                w === "MultiLineString" && M++, w === "Polygon" && m++;
              }
              w === "Polygon" && M++;
              break;
            case "MultiPolygon":
              for (s = 0; s < f.length; s++) {
                for (m = 0, r = 0; r < f[s].length; r++) {
                  for (i = 0; i < f[s][r].length - l; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        f[s][r][i],
                        u,
                        S,
                        M,
                        m
                      ) === !1
                    )
                      return !1;
                    u++;
                  }
                  m++;
                }
                M++;
              }
              break;
            case "GeometryCollection":
              for (s = 0; s < o.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  Nn(o.geometries[s], t, e) === !1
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
const Et = 11102230246251565e-32, tt = 134217729, ar = (3 + 8 * Et) * Et;
function yt(n, t, e, s, r) {
  let i, o, a, f, c = t[0], l = s[0], u = 0, h = 0;
  l > c == l > -c ? (i = c, c = t[++u]) : (i = l, l = s[++h]);
  let d = 0;
  if (u < n && h < e)
    for (l > c == l > -c ? (o = c + i, a = i - (o - c), c = t[++u]) : (o = l + i, a = i - (o - l), l = s[++h]), i = o, a !== 0 && (r[d++] = a); u < n && h < e; )
      l > c == l > -c ? (o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u]) : (o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++h]), i = o, a !== 0 && (r[d++] = a);
  for (; u < n; )
    o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u], i = o, a !== 0 && (r[d++] = a);
  for (; h < e; )
    o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++h], i = o, a !== 0 && (r[d++] = a);
  return (i !== 0 || d === 0) && (r[d++] = i), d;
}
function Bt(n, t, e, s, r, i, o, a) {
  return yt(yt(n, t, e, s, o), o, r, i, a);
}
function W(n, t, e, s) {
  let r, i, o, a, f, c, l, u, h, d, g;
  l = tt * e, d = l - (l - e), g = e - d;
  let p = t[0];
  r = p * e, l = tt * p, u = l - (l - p), h = p - u, o = h * g - (r - u * d - h * d - u * g);
  let x = 0;
  o !== 0 && (s[x++] = o);
  for (let S = 1; S < n; S++)
    p = t[S], a = p * e, l = tt * p, u = l - (l - p), h = p - u, f = h * g - (a - u * d - h * d - u * g), i = r + f, c = i - r, o = r - (i - c) + (f - c), o !== 0 && (s[x++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[x++] = o);
  return (r !== 0 || x === 0) && (s[x++] = r), x;
}
function cr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function lt(n) {
  return new Float64Array(n);
}
const Lr = (3 + 16 * Et) * Et, $r = (2 + 12 * Et) * Et, Vr = (9 + 64 * Et) * Et * Et, ce = lt(4), Kn = lt(8), Hn = lt(12), Qn = lt(16), _t = lt(4);
function zr(n, t, e, s, r, i, o) {
  let a, f, c, l, u, h, d, g, p, x, S, b, M, m, w, v, E, k;
  const y = n - r, T = e - r, O = t - i, R = s - i;
  m = y * R, h = tt * y, d = h - (h - y), g = y - d, h = tt * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = O * T, h = tt * O, d = h - (h - O), g = O - d, h = tt * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, ce[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, ce[1] = M - (S + u) + (u - v), k = b + S, u = k - b, ce[2] = b - (k - u) + (S - u), ce[3] = k;
  let B = cr(4, ce), I = $r * o;
  if (B >= I || -B >= I || (u = n - y, a = n - (y + u) + (u - r), u = e - T, c = e - (T + u) + (u - r), u = t - O, f = t - (O + u) + (u - i), u = s - R, l = s - (R + u) + (u - i), a === 0 && f === 0 && c === 0 && l === 0) || (I = Vr * o + ar * Math.abs(B), B += y * l + R * a - (O * c + T * f), B >= I || -B >= I)) return B;
  m = a * R, h = tt * a, d = h - (h - a), g = a - d, h = tt * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = f * T, h = tt * f, d = h - (h - f), g = f - d, h = tt * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, _t[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, _t[1] = M - (S + u) + (u - v), k = b + S, u = k - b, _t[2] = b - (k - u) + (S - u), _t[3] = k;
  const _ = yt(4, ce, 4, _t, Kn);
  m = y * l, h = tt * y, d = h - (h - y), g = y - d, h = tt * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = O * c, h = tt * O, d = h - (h - O), g = O - d, h = tt * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, _t[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, _t[1] = M - (S + u) + (u - v), k = b + S, u = k - b, _t[2] = b - (k - u) + (S - u), _t[3] = k;
  const A = yt(_, Kn, 4, _t, Hn);
  m = a * l, h = tt * a, d = h - (h - a), g = a - d, h = tt * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = f * c, h = tt * f, d = h - (h - f), g = f - d, h = tt * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, _t[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, _t[1] = M - (S + u) + (u - v), k = b + S, u = k - b, _t[2] = b - (k - u) + (S - u), _t[3] = k;
  const N = yt(A, Hn, 4, _t, Qn);
  return Qn[N - 1];
}
function ct(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), f = o - a, c = Math.abs(o + a);
  return Math.abs(f) >= Lr * c ? f : -zr(n, t, e, s, r, i, c);
}
const Ur = (10 + 96 * Et) * Et, Xr = (4 + 48 * Et) * Et, qr = (44 + 576 * Et) * Et * Et, Wt = lt(4), Gt = lt(4), Kt = lt(4), $t = lt(4), Vt = lt(4), zt = lt(4), At = lt(4), It = lt(4), cn = lt(8), fn = lt(8), ln = lt(8), un = lt(8), hn = lt(8), dn = lt(8), Ne = lt(8), Re = lt(8), Be = lt(8), ee = lt(4), ne = lt(4), se = lt(4), nt = lt(8), it = lt(16), dt = lt(16), gt = lt(16), ut = lt(32), Ht = lt(32), wt = lt(48), Ot = lt(64);
let ge = lt(1152), gn = lt(1152);
function vt(n, t, e) {
  n = yt(n, ge, t, e, gn);
  const s = ge;
  return ge = gn, gn = s, n;
}
function Yr(n, t, e, s, r, i, o, a, f) {
  let c, l, u, h, d, g, p, x, S, b, M, m, w, v, E, k, y, T, O, R, B, I, _, A, N, C, V, F, D, L, $, q, U, Y, X;
  const G = n - o, H = e - o, Q = r - o, Z = t - a, K = s - a, J = i - a;
  $ = H * J, _ = tt * H, A = _ - (_ - H), N = H - A, _ = tt * J, C = _ - (_ - J), V = J - C, q = N * V - ($ - A * C - N * C - A * V), U = Q * K, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * K, C = _ - (_ - K), V = K - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, Wt[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, Wt[1] = L - (F + I) + (I - U), X = D + F, I = X - D, Wt[2] = D - (X - I) + (F - I), Wt[3] = X, $ = Q * Z, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, q = N * V - ($ - A * C - N * C - A * V), U = G * J, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * J, C = _ - (_ - J), V = J - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, Gt[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, Gt[1] = L - (F + I) + (I - U), X = D + F, I = X - D, Gt[2] = D - (X - I) + (F - I), Gt[3] = X, $ = G * K, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * K, C = _ - (_ - K), V = K - C, q = N * V - ($ - A * C - N * C - A * V), U = H * Z, _ = tt * H, A = _ - (_ - H), N = H - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, Kt[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, Kt[1] = L - (F + I) + (I - U), X = D + F, I = X - D, Kt[2] = D - (X - I) + (F - I), Kt[3] = X, c = yt(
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
      Ot
    ),
    Ot,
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
  let ot = cr(c, ge), P = Xr * f;
  if (ot >= P || -ot >= P || (I = n - G, l = n - (G + I) + (I - o), I = t - Z, d = t - (Z + I) + (I - a), I = e - H, u = e - (H + I) + (I - o), I = s - K, g = s - (K + I) + (I - a), I = r - Q, h = r - (Q + I) + (I - o), I = i - J, p = i - (J + I) + (I - a), l === 0 && u === 0 && h === 0 && d === 0 && g === 0 && p === 0) || (P = qr * f + ar * Math.abs(ot), ot += (G * G + Z * Z) * (H * p + J * u - (K * h + Q * g)) + 2 * (G * l + Z * d) * (H * J - K * Q) + ((H * H + K * K) * (Q * d + Z * h - (J * l + G * p)) + 2 * (H * u + K * g) * (Q * Z - J * G)) + ((Q * Q + J * J) * (G * g + K * l - (Z * u + H * d)) + 2 * (Q * h + J * p) * (G * K - Z * H)), ot >= P || -ot >= P))
    return ot;
  if ((u !== 0 || g !== 0 || h !== 0 || p !== 0) && ($ = G * G, _ = tt * G, A = _ - (_ - G), N = G - A, q = N * N - ($ - A * A - (A + A) * N), U = Z * Z, _ = tt * Z, A = _ - (_ - Z), N = Z - A, Y = N * N - (U - A * A - (A + A) * N), F = q + Y, I = F - q, $t[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, $t[1] = L - (F - I) + (U - I), X = D + F, I = X - D, $t[2] = D - (X - I) + (F - I), $t[3] = X), (h !== 0 || p !== 0 || l !== 0 || d !== 0) && ($ = H * H, _ = tt * H, A = _ - (_ - H), N = H - A, q = N * N - ($ - A * A - (A + A) * N), U = K * K, _ = tt * K, A = _ - (_ - K), N = K - A, Y = N * N - (U - A * A - (A + A) * N), F = q + Y, I = F - q, Vt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, Vt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, Vt[2] = D - (X - I) + (F - I), Vt[3] = X), (l !== 0 || d !== 0 || u !== 0 || g !== 0) && ($ = Q * Q, _ = tt * Q, A = _ - (_ - Q), N = Q - A, q = N * N - ($ - A * A - (A + A) * N), U = J * J, _ = tt * J, A = _ - (_ - J), N = J - A, Y = N * N - (U - A * A - (A + A) * N), F = q + Y, I = F - q, zt[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, zt[1] = L - (F - I) + (U - I), X = D + F, I = X - D, zt[2] = D - (X - I) + (F - I), zt[3] = X), l !== 0 && (x = W(4, Wt, l, cn), c = vt(c, Bt(
    W(x, cn, 2 * G, it),
    it,
    W(W(4, zt, l, nt), nt, K, dt),
    dt,
    W(W(4, Vt, l, nt), nt, -J, gt),
    gt,
    ut,
    wt
  ), wt)), d !== 0 && (S = W(4, Wt, d, fn), c = vt(c, Bt(
    W(S, fn, 2 * Z, it),
    it,
    W(W(4, Vt, d, nt), nt, Q, dt),
    dt,
    W(W(4, zt, d, nt), nt, -H, gt),
    gt,
    ut,
    wt
  ), wt)), u !== 0 && (b = W(4, Gt, u, ln), c = vt(c, Bt(
    W(b, ln, 2 * H, it),
    it,
    W(W(4, $t, u, nt), nt, J, dt),
    dt,
    W(W(4, zt, u, nt), nt, -Z, gt),
    gt,
    ut,
    wt
  ), wt)), g !== 0 && (M = W(4, Gt, g, un), c = vt(c, Bt(
    W(M, un, 2 * K, it),
    it,
    W(W(4, zt, g, nt), nt, G, dt),
    dt,
    W(W(4, $t, g, nt), nt, -Q, gt),
    gt,
    ut,
    wt
  ), wt)), h !== 0 && (m = W(4, Kt, h, hn), c = vt(c, Bt(
    W(m, hn, 2 * Q, it),
    it,
    W(W(4, Vt, h, nt), nt, Z, dt),
    dt,
    W(W(4, $t, h, nt), nt, -K, gt),
    gt,
    ut,
    wt
  ), wt)), p !== 0 && (w = W(4, Kt, p, dn), c = vt(c, Bt(
    W(w, dn, 2 * J, it),
    it,
    W(W(4, $t, p, nt), nt, H, dt),
    dt,
    W(W(4, Vt, p, nt), nt, -G, gt),
    gt,
    ut,
    wt
  ), wt)), l !== 0 || d !== 0) {
    if (u !== 0 || g !== 0 || h !== 0 || p !== 0 ? ($ = u * J, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * J, C = _ - (_ - J), V = J - C, q = N * V - ($ - A * C - N * C - A * V), U = H * p, _ = tt * H, A = _ - (_ - H), N = H - A, _ = tt * p, C = _ - (_ - p), V = p - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, At[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, At[1] = L - (F - I) + (U - I), X = D + F, I = X - D, At[2] = D - (X - I) + (F - I), At[3] = X, $ = h * -K, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * -K, C = _ - (_ - -K), V = -K - C, q = N * V - ($ - A * C - N * C - A * V), U = Q * -g, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * -g, C = _ - (_ - -g), V = -g - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, It[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, It[1] = L - (F - I) + (U - I), X = D + F, I = X - D, It[2] = D - (X - I) + (F - I), It[3] = X, E = yt(4, At, 4, It, Re), $ = u * p, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * p, C = _ - (_ - p), V = p - C, q = N * V - ($ - A * C - N * C - A * V), U = h * g, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * g, C = _ - (_ - g), V = g - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, ne[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, ne[1] = L - (F + I) + (I - U), X = D + F, I = X - D, ne[2] = D - (X - I) + (F - I), ne[3] = X, T = 4) : (Re[0] = 0, E = 1, ne[0] = 0, T = 1), l !== 0) {
      const z = W(E, Re, l, gt);
      c = vt(c, yt(
        W(x, cn, l, it),
        it,
        W(z, gt, 2 * G, ut),
        ut,
        wt
      ), wt);
      const j = W(T, ne, l, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * G, it),
        it,
        W(j, nt, l, dt),
        dt,
        W(z, gt, l, ut),
        ut,
        Ht,
        Ot
      ), Ot), g !== 0 && (c = vt(c, W(W(4, zt, l, nt), nt, g, it), it)), p !== 0 && (c = vt(c, W(W(4, Vt, -l, nt), nt, p, it), it));
    }
    if (d !== 0) {
      const z = W(E, Re, d, gt);
      c = vt(c, yt(
        W(S, fn, d, it),
        it,
        W(z, gt, 2 * Z, ut),
        ut,
        wt
      ), wt);
      const j = W(T, ne, d, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * Z, it),
        it,
        W(j, nt, d, dt),
        dt,
        W(z, gt, d, ut),
        ut,
        Ht,
        Ot
      ), Ot);
    }
  }
  if (u !== 0 || g !== 0) {
    if (h !== 0 || p !== 0 || l !== 0 || d !== 0 ? ($ = h * Z, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * Z, C = _ - (_ - Z), V = Z - C, q = N * V - ($ - A * C - N * C - A * V), U = Q * d, _ = tt * Q, A = _ - (_ - Q), N = Q - A, _ = tt * d, C = _ - (_ - d), V = d - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, At[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, At[1] = L - (F - I) + (U - I), X = D + F, I = X - D, At[2] = D - (X - I) + (F - I), At[3] = X, R = -J, B = -p, $ = l * R, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * R, C = _ - (_ - R), V = R - C, q = N * V - ($ - A * C - N * C - A * V), U = G * B, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * B, C = _ - (_ - B), V = B - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, It[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, It[1] = L - (F - I) + (U - I), X = D + F, I = X - D, It[2] = D - (X - I) + (F - I), It[3] = X, k = yt(4, At, 4, It, Be), $ = h * d, _ = tt * h, A = _ - (_ - h), N = h - A, _ = tt * d, C = _ - (_ - d), V = d - C, q = N * V - ($ - A * C - N * C - A * V), U = l * p, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * p, C = _ - (_ - p), V = p - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, se[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, se[1] = L - (F + I) + (I - U), X = D + F, I = X - D, se[2] = D - (X - I) + (F - I), se[3] = X, O = 4) : (Be[0] = 0, k = 1, se[0] = 0, O = 1), u !== 0) {
      const z = W(k, Be, u, gt);
      c = vt(c, yt(
        W(b, ln, u, it),
        it,
        W(z, gt, 2 * H, ut),
        ut,
        wt
      ), wt);
      const j = W(O, se, u, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * H, it),
        it,
        W(j, nt, u, dt),
        dt,
        W(z, gt, u, ut),
        ut,
        Ht,
        Ot
      ), Ot), p !== 0 && (c = vt(c, W(W(4, $t, u, nt), nt, p, it), it)), d !== 0 && (c = vt(c, W(W(4, zt, -u, nt), nt, d, it), it));
    }
    if (g !== 0) {
      const z = W(k, Be, g, gt);
      c = vt(c, yt(
        W(M, un, g, it),
        it,
        W(z, gt, 2 * K, ut),
        ut,
        wt
      ), wt);
      const j = W(O, se, g, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * K, it),
        it,
        W(j, nt, g, dt),
        dt,
        W(z, gt, g, ut),
        ut,
        Ht,
        Ot
      ), Ot);
    }
  }
  if (h !== 0 || p !== 0) {
    if (l !== 0 || d !== 0 || u !== 0 || g !== 0 ? ($ = l * K, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * K, C = _ - (_ - K), V = K - C, q = N * V - ($ - A * C - N * C - A * V), U = G * g, _ = tt * G, A = _ - (_ - G), N = G - A, _ = tt * g, C = _ - (_ - g), V = g - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, At[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, At[1] = L - (F - I) + (U - I), X = D + F, I = X - D, At[2] = D - (X - I) + (F - I), At[3] = X, R = -Z, B = -d, $ = u * R, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * R, C = _ - (_ - R), V = R - C, q = N * V - ($ - A * C - N * C - A * V), U = H * B, _ = tt * H, A = _ - (_ - H), N = H - A, _ = tt * B, C = _ - (_ - B), V = B - C, Y = N * V - (U - A * C - N * C - A * V), F = q + Y, I = F - q, It[0] = q - (F - I) + (Y - I), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L + U, I = F - L, It[1] = L - (F - I) + (U - I), X = D + F, I = X - D, It[2] = D - (X - I) + (F - I), It[3] = X, v = yt(4, At, 4, It, Ne), $ = l * g, _ = tt * l, A = _ - (_ - l), N = l - A, _ = tt * g, C = _ - (_ - g), V = g - C, q = N * V - ($ - A * C - N * C - A * V), U = u * d, _ = tt * u, A = _ - (_ - u), N = u - A, _ = tt * d, C = _ - (_ - d), V = d - C, Y = N * V - (U - A * C - N * C - A * V), F = q - Y, I = q - F, ee[0] = q - (F + I) + (I - Y), D = $ + F, I = D - $, L = $ - (D - I) + (F - I), F = L - U, I = L - F, ee[1] = L - (F + I) + (I - U), X = D + F, I = X - D, ee[2] = D - (X - I) + (F - I), ee[3] = X, y = 4) : (Ne[0] = 0, v = 1, ee[0] = 0, y = 1), h !== 0) {
      const z = W(v, Ne, h, gt);
      c = vt(c, yt(
        W(m, hn, h, it),
        it,
        W(z, gt, 2 * Q, ut),
        ut,
        wt
      ), wt);
      const j = W(y, ee, h, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * Q, it),
        it,
        W(j, nt, h, dt),
        dt,
        W(z, gt, h, ut),
        ut,
        Ht,
        Ot
      ), Ot), d !== 0 && (c = vt(c, W(W(4, Vt, h, nt), nt, d, it), it)), g !== 0 && (c = vt(c, W(W(4, $t, -h, nt), nt, g, it), it));
    }
    if (p !== 0) {
      const z = W(v, Ne, p, gt);
      c = vt(c, yt(
        W(w, dn, p, it),
        it,
        W(z, gt, 2 * J, ut),
        ut,
        wt
      ), wt);
      const j = W(y, ee, p, nt);
      c = vt(c, Bt(
        W(j, nt, 2 * J, it),
        it,
        W(j, nt, p, dt),
        dt,
        W(z, gt, p, ut),
        ut,
        Ht,
        Ot
      ), Ot);
    }
  }
  return ge[c - 1];
}
function ve(n, t, e, s, r, i, o, a) {
  const f = n - o, c = e - o, l = r - o, u = t - a, h = s - a, d = i - a, g = c * d, p = l * h, x = f * f + u * u, S = l * u, b = f * d, M = c * c + h * h, m = f * h, w = c * u, v = l * l + d * d, E = x * (g - p) + M * (S - b) + v * (m - w), k = (Math.abs(g) + Math.abs(p)) * x + (Math.abs(S) + Math.abs(b)) * M + (Math.abs(m) + Math.abs(w)) * v, y = Ur * k;
  return E > y || -E > y ? E : Yr(n, t, e, s, r, i, o, a, k);
}
function jr(n, t) {
  var e, s, r = 0, i, o, a, f, c, l, u, h = n[0], d = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], x = p.length - 1;
    if (l = p[0], l[0] !== p[x][0] && l[1] !== p[x][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = l[0] - h, a = l[1] - d, s; s < x; s++) {
      if (u = p[s + 1], f = u[0] - h, c = u[1] - d, a === 0 && c === 0) {
        if (f <= 0 && o >= 0 || o <= 0 && f >= 0)
          return 0;
      } else if (c >= 0 && a <= 0 || c <= 0 && a >= 0) {
        if (i = ct(o, f, a, c, 0, 0), i === 0)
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
  const s = Pr(n), r = Dr(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && Wr(s, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var f = 0; f < a.length; ++f) {
    const c = jr(s, a[f]);
    if (c === 0 && !e.ignoreBoundary) return !0;
    if (c) return !0;
  }
  return !1;
}
function Wr(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Rn {
  constructor(t = [], e = Gr) {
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
function Gr(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const Kr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rn
}, Symbol.toStringTag, { value: "Module" })), Yt = 11102230246251565e-32, St = 134217729, Hr = (3 + 8 * Yt) * Yt;
function pn(n, t, e, s, r) {
  let i, o, a, f, c = t[0], l = s[0], u = 0, h = 0;
  l > c == l > -c ? (i = c, c = t[++u]) : (i = l, l = s[++h]);
  let d = 0;
  if (u < n && h < e)
    for (l > c == l > -c ? (o = c + i, a = i - (o - c), c = t[++u]) : (o = l + i, a = i - (o - l), l = s[++h]), i = o, a !== 0 && (r[d++] = a); u < n && h < e; )
      l > c == l > -c ? (o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u]) : (o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++h]), i = o, a !== 0 && (r[d++] = a);
  for (; u < n; )
    o = i + c, f = o - i, a = i - (o - f) + (c - f), c = t[++u], i = o, a !== 0 && (r[d++] = a);
  for (; h < e; )
    o = i + l, f = o - i, a = i - (o - f) + (l - f), l = s[++h], i = o, a !== 0 && (r[d++] = a);
  return (i !== 0 || d === 0) && (r[d++] = i), d;
}
function Qr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Fe(n) {
  return new Float64Array(n);
}
const Jr = (3 + 16 * Yt) * Yt, Zr = (2 + 12 * Yt) * Yt, ti = (9 + 64 * Yt) * Yt * Yt, fe = Fe(4), Jn = Fe(8), Zn = Fe(12), ts = Fe(16), Tt = Fe(4);
function ei(n, t, e, s, r, i, o) {
  let a, f, c, l, u, h, d, g, p, x, S, b, M, m, w, v, E, k;
  const y = n - r, T = e - r, O = t - i, R = s - i;
  m = y * R, h = St * y, d = h - (h - y), g = y - d, h = St * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = O * T, h = St * O, d = h - (h - O), g = O - d, h = St * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, fe[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, fe[1] = M - (S + u) + (u - v), k = b + S, u = k - b, fe[2] = b - (k - u) + (S - u), fe[3] = k;
  let B = Qr(4, fe), I = Zr * o;
  if (B >= I || -B >= I || (u = n - y, a = n - (y + u) + (u - r), u = e - T, c = e - (T + u) + (u - r), u = t - O, f = t - (O + u) + (u - i), u = s - R, l = s - (R + u) + (u - i), a === 0 && f === 0 && c === 0 && l === 0) || (I = ti * o + Hr * Math.abs(B), B += y * l + R * a - (O * c + T * f), B >= I || -B >= I)) return B;
  m = a * R, h = St * a, d = h - (h - a), g = a - d, h = St * R, p = h - (h - R), x = R - p, w = g * x - (m - d * p - g * p - d * x), v = f * T, h = St * f, d = h - (h - f), g = f - d, h = St * T, p = h - (h - T), x = T - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, Tt[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, Tt[1] = M - (S + u) + (u - v), k = b + S, u = k - b, Tt[2] = b - (k - u) + (S - u), Tt[3] = k;
  const _ = pn(4, fe, 4, Tt, Jn);
  m = y * l, h = St * y, d = h - (h - y), g = y - d, h = St * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = O * c, h = St * O, d = h - (h - O), g = O - d, h = St * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, Tt[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, Tt[1] = M - (S + u) + (u - v), k = b + S, u = k - b, Tt[2] = b - (k - u) + (S - u), Tt[3] = k;
  const A = pn(_, Jn, 4, Tt, Zn);
  m = a * l, h = St * a, d = h - (h - a), g = a - d, h = St * l, p = h - (h - l), x = l - p, w = g * x - (m - d * p - g * p - d * x), v = f * c, h = St * f, d = h - (h - f), g = f - d, h = St * c, p = h - (h - c), x = c - p, E = g * x - (v - d * p - g * p - d * x), S = w - E, u = w - S, Tt[0] = w - (S + u) + (u - E), b = m + S, u = b - m, M = m - (b - u) + (S - u), S = M - v, u = M - S, Tt[1] = M - (S + u) + (u - v), k = b + S, u = k - b, Tt[2] = b - (k - u) + (S - u), Tt[3] = k;
  const N = pn(A, Zn, 4, Tt, ts);
  return ts[N - 1];
}
function es(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), f = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return f;
  const c = Math.abs(o + a);
  return Math.abs(f) >= Jr * c ? f : -ei(n, t, e, s, r, i, c);
}
function ni(n, t) {
  const e = new Rn([], fr);
  return ri(n, e), ii(e, t);
}
function fr(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function si(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function ri(n, t) {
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
        c.otherEvent = l, l.otherEvent = c, fr(c, l) > 0 ? (l.isLeftEndpoint = !0, c.isLeftEndpoint = !1) : (c.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(c), t.push(l), o = a, De = De + 1;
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
function ii(n, t = !1) {
  const e = [], s = new Rn([], si);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const i = new oi(r);
      for (let o = 0; o < s.data.length; o++) {
        const a = s.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const f = ai(i, a);
        f !== !1 && e.push(f);
      }
      s.push(i);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var oi = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function ai(n, t) {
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
  const h = (c - a) * (r - e) - (f - o) * (i - s), d = (f - o) * (s - a) - (c - a) * (e - o), g = (r - e) * (s - a) - (i - s) * (e - o);
  if (h === 0)
    return !1;
  const p = d / h, x = g / h;
  if (p >= 0 && p <= 1 && x >= 0 && x <= 1) {
    const S = e + p * (r - e), b = s + p * (i - s);
    return [S, b];
  }
  return !1;
}
function ci(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(_e(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(_e(t));
  const o = ni(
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
function fi(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function li(n) {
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
function ui(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return Nn(
    n,
    function(i) {
      e += i[0], s += i[1], r++;
    },
    !0
  ), oe([e / r, s / r], t.properties);
}
var Le = { exports: {} }, je = { exports: {} }, hi = je.exports, rs;
function di() {
  return rs || (rs = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(hi, function() {
      function e(b, M, m, w, v) {
        (function E(k, y, T, O, R) {
          for (; O > T; ) {
            if (O - T > 600) {
              var B = O - T + 1, I = y - T + 1, _ = Math.log(B), A = 0.5 * Math.exp(2 * _ / 3), N = 0.5 * Math.sqrt(_ * A * (B - A) / B) * (I - B / 2 < 0 ? -1 : 1), C = Math.max(T, Math.floor(y - I * A / B + N)), V = Math.min(O, Math.floor(y + (B - I) * A / B + N));
              E(k, y, C, V, R);
            }
            var F = k[y], D = T, L = O;
            for (s(k, T, y), R(k[O], F) > 0 && s(k, T, O); D < L; ) {
              for (s(k, D, L), D++, L--; R(k[D], F) < 0; ) D++;
              for (; R(k[L], F) > 0; ) L--;
            }
            R(k[T], F) === 0 ? s(k, T, L) : s(k, ++L, O), L <= y && (T = L + 1), y <= L && (O = L - 1);
          }
        })(b, M, m || 0, w || b.length - 1, v || r);
      }
      function s(b, M, m) {
        var w = b[M];
        b[M] = b[m], b[m] = w;
      }
      function r(b, M) {
        return b < M ? -1 : b > M ? 1 : 0;
      }
      var i = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function o(b, M, m) {
        if (!m) return M.indexOf(b);
        for (var w = 0; w < M.length; w++) if (m(b, M[w])) return w;
        return -1;
      }
      function a(b, M) {
        f(b, 0, b.children.length, M, b);
      }
      function f(b, M, m, w, v) {
        v || (v = x(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var E = M; E < m; E++) {
          var k = b.children[E];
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
      function h(b) {
        return (b.maxX - b.minX) * (b.maxY - b.minY);
      }
      function d(b) {
        return b.maxX - b.minX + (b.maxY - b.minY);
      }
      function g(b, M) {
        return b.minX <= M.minX && b.minY <= M.minY && M.maxX <= b.maxX && M.maxY <= b.maxY;
      }
      function p(b, M) {
        return M.minX <= b.maxX && M.minY <= b.maxY && M.maxX >= b.minX && M.maxY >= b.minY;
      }
      function x(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function S(b, M, m, w, v) {
        for (var E = [M, m]; E.length; ) if (!((m = E.pop()) - (M = E.pop()) <= w)) {
          var k = M + Math.ceil((m - M) / w / 2) * w;
          e(b, k, M, m, v), E.push(M, k, k, m);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(b) {
        var M = this.data, m = [];
        if (!p(b, M)) return m;
        for (var w = this.toBBox, v = []; M; ) {
          for (var E = 0; E < M.children.length; E++) {
            var k = M.children[E], y = M.leaf ? w(k) : k;
            p(b, y) && (M.leaf ? m.push(k) : g(b, y) ? this._all(k, m) : v.push(k));
          }
          M = v.pop();
        }
        return m;
      }, i.prototype.collides = function(b) {
        var M = this.data;
        if (!p(b, M)) return !1;
        for (var m = []; M; ) {
          for (var w = 0; w < M.children.length; w++) {
            var v = M.children[w], E = M.leaf ? this.toBBox(v) : v;
            if (p(b, E)) {
              if (M.leaf || g(b, E)) return !0;
              m.push(v);
            }
          }
          M = m.pop();
        }
        return !1;
      }, i.prototype.load = function(b) {
        if (!b || !b.length) return this;
        if (b.length < this._minEntries) {
          for (var M = 0; M < b.length; M++) this.insert(b[M]);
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
      }, i.prototype.insert = function(b) {
        return b && this._insert(b, this.data.height - 1), this;
      }, i.prototype.clear = function() {
        return this.data = x([]), this;
      }, i.prototype.remove = function(b, M) {
        if (!b) return this;
        for (var m, w, v, E = this.data, k = this.toBBox(b), y = [], T = []; E || y.length; ) {
          if (E || (E = y.pop(), w = y[y.length - 1], m = T.pop(), v = !0), E.leaf) {
            var O = o(b, E.children, M);
            if (O !== -1) return E.children.splice(O, 1), y.push(E), this._condense(y), this;
          }
          v || E.leaf || !g(E, k) ? w ? (m++, E = w.children[m], v = !1) : E = null : (y.push(E), T.push(m), m = 0, w = E, E = E.children[0]);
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
        for (var m = []; b; ) b.leaf ? M.push.apply(M, b.children) : m.push.apply(m, b.children), b = m.pop();
        return M;
      }, i.prototype._build = function(b, M, m, w) {
        var v, E = m - M + 1, k = this._maxEntries;
        if (E <= k) return a(v = x(b.slice(M, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(E) / Math.log(k)), k = Math.ceil(E / Math.pow(k, w - 1))), (v = x([])).leaf = !1, v.height = w;
        var y = Math.ceil(E / k), T = y * Math.ceil(Math.sqrt(k));
        S(b, M, m, T, this.compareMinX);
        for (var O = M; O <= m; O += T) {
          var R = Math.min(O + T - 1, m);
          S(b, O, R, y, this.compareMinY);
          for (var B = O; B <= R; B += y) {
            var I = Math.min(B + y - 1, R);
            v.children.push(this._build(b, B, I, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(b, M, m, w) {
        for (; w.push(M), !M.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, E = 1 / 0, k = void 0, y = 0; y < M.children.length; y++) {
            var T = M.children[y], O = h(T), R = (B = b, I = T, (Math.max(I.maxX, B.maxX) - Math.min(I.minX, B.minX)) * (Math.max(I.maxY, B.maxY) - Math.min(I.minY, B.minY)) - O);
            R < E ? (E = R, v = O < v ? O : v, k = T) : R === E && O < v && (v = O, k = T);
          }
          M = k || M.children[0];
        }
        var B, I;
        return M;
      }, i.prototype._insert = function(b, M, m) {
        var w = m ? b : this.toBBox(b), v = [], E = this._chooseSubtree(w, this.data, M, v);
        for (E.children.push(b), c(E, w); M >= 0 && v[M].children.length > this._maxEntries; ) this._split(v, M), M--;
        this._adjustParentBBoxes(w, v, M);
      }, i.prototype._split = function(b, M) {
        var m = b[M], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var E = this._chooseSplitIndex(m, v, w), k = x(m.children.splice(E, m.children.length - E));
        k.height = m.height, k.leaf = m.leaf, a(m, this.toBBox), a(k, this.toBBox), M ? b[M - 1].children.push(k) : this._splitRoot(m, k);
      }, i.prototype._splitRoot = function(b, M) {
        this.data = x([b, M]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(b, M, m) {
        for (var w, v, E, k, y, T, O, R = 1 / 0, B = 1 / 0, I = M; I <= m - M; I++) {
          var _ = f(b, 0, I, this.toBBox), A = f(b, I, m, this.toBBox), N = (v = _, E = A, k = void 0, y = void 0, T = void 0, O = void 0, k = Math.max(v.minX, E.minX), y = Math.max(v.minY, E.minY), T = Math.min(v.maxX, E.maxX), O = Math.min(v.maxY, E.maxY), Math.max(0, T - k) * Math.max(0, O - y)), C = h(_) + h(A);
          N < R ? (R = N, w = I, B = C < B ? C : B) : N === R && C < B && (B = C, w = I);
        }
        return w || m - M;
      }, i.prototype._chooseSplitAxis = function(b, M, m) {
        var w = b.leaf ? this.compareMinX : l, v = b.leaf ? this.compareMinY : u;
        this._allDistMargin(b, M, m, w) < this._allDistMargin(b, M, m, v) && b.children.sort(w);
      }, i.prototype._allDistMargin = function(b, M, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, E = f(b, 0, M, v), k = f(b, m - M, m, v), y = d(E) + d(k), T = M; T < m - M; T++) {
          var O = b.children[T];
          c(E, b.leaf ? v(O) : O), y += d(E);
        }
        for (var R = m - M - 1; R >= M; R--) {
          var B = b.children[R];
          c(k, b.leaf ? v(B) : B), y += d(k);
        }
        return y;
      }, i.prototype._adjustParentBBoxes = function(b, M, m) {
        for (var w = m; w >= 0; w--) c(M[w], b);
      }, i.prototype._condense = function(b) {
        for (var M = b.length - 1, m = void 0; M >= 0; M--) b[M].children.length === 0 ? M > 0 ? (m = b[M - 1].children).splice(m.indexOf(b[M]), 1) : this.clear() : a(b[M], this.toBBox);
      }, i;
    });
  })(je)), je.exports;
}
const gi = /* @__PURE__ */ li(Kr);
var be = { exports: {} }, mn, is;
function pi() {
  return is || (is = 1, mn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = (r - s) / 2, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[s + c * 2 + 0], h = e[s + c * 2 + 1], d = e[s + l * 2 + 0], g = e[s + l * 2 + 1], p = h > o != g > o && i < (d - u) * (o - h) / (g - h) + u;
      p && (a = !a);
    }
    return a;
  }), mn;
}
var wn, os;
function mi() {
  return os || (os = 1, wn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var f = r - s, c = 0, l = f - 1; c < f; l = c++) {
      var u = e[c + s][0], h = e[c + s][1], d = e[l + s][0], g = e[l + s][1], p = h > o != g > o && i < (d - u) * (o - h) / (g - h) + u;
      p && (a = !a);
    }
    return a;
  }), wn;
}
var as;
function wi() {
  if (as) return be.exports;
  as = 1;
  var n = pi(), t = mi();
  return be.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, be.exports.nested = t, be.exports.flat = n, be.exports;
}
var xe = { exports: {} }, vi = xe.exports, cs;
function bi() {
  return cs || (cs = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(vi, function(e) {
      const r = 33306690738754706e-32;
      function i(p, x, S, b, M) {
        let m, w, v, E, k = x[0], y = b[0], T = 0, O = 0;
        y > k == y > -k ? (m = k, k = x[++T]) : (m = y, y = b[++O]);
        let R = 0;
        if (T < p && O < S) for (y > k == y > -k ? (v = m - ((w = k + m) - k), k = x[++T]) : (v = m - ((w = y + m) - y), y = b[++O]), m = w, v !== 0 && (M[R++] = v); T < p && O < S; ) y > k == y > -k ? (v = m - ((w = m + k) - (E = w - m)) + (k - E), k = x[++T]) : (v = m - ((w = m + y) - (E = w - m)) + (y - E), y = b[++O]), m = w, v !== 0 && (M[R++] = v);
        for (; T < p; ) v = m - ((w = m + k) - (E = w - m)) + (k - E), k = x[++T], m = w, v !== 0 && (M[R++] = v);
        for (; O < S; ) v = m - ((w = m + y) - (E = w - m)) + (y - E), y = b[++O], m = w, v !== 0 && (M[R++] = v);
        return m === 0 && R !== 0 || (M[R++] = m), R;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, f = 22204460492503146e-32, c = 11093356479670487e-47, l = o(4), u = o(8), h = o(12), d = o(16), g = o(4);
      e.orient2d = function(p, x, S, b, M, m) {
        const w = (x - m) * (S - M), v = (p - M) * (b - m), E = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return E;
        const k = Math.abs(w + v);
        return Math.abs(E) >= a * k ? E : -(function(y, T, O, R, B, I, _) {
          let A, N, C, V, F, D, L, $, q, U, Y, X, G, H, Q, Z, K, J;
          const ot = y - B, P = O - B, z = T - I, j = R - I;
          F = (Q = ($ = ot - (L = (D = 134217729 * ot) - (D - ot))) * (U = j - (q = (D = 134217729 * j) - (D - j))) - ((H = ot * j) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = z - (L = (D = 134217729 * z) - (D - z))) * (U = P - (q = (D = 134217729 * P) - (D - P))) - ((Z = z * P) - L * q - $ * q - L * U))), l[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), l[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, l[2] = X - (J - F) + (Y - F), l[3] = J;
          let st = (function(Lt, jt) {
            let Xn = jt[0];
            for (let an = 1; an < Lt; an++) Xn += jt[an];
            return Xn;
          })(4, l), et = f * _;
          if (st >= et || -st >= et || (A = y - (ot + (F = y - ot)) + (F - B), C = O - (P + (F = O - P)) + (F - B), N = T - (z + (F = T - z)) + (F - I), V = R - (j + (F = R - j)) + (F - I), A === 0 && N === 0 && C === 0 && V === 0) || (et = c * _ + r * Math.abs(st), (st += ot * V + j * A - (z * C + P * N)) >= et || -st >= et)) return st;
          F = (Q = ($ = A - (L = (D = 134217729 * A) - (D - A))) * (U = j - (q = (D = 134217729 * j) - (D - j))) - ((H = A * j) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = N - (L = (D = 134217729 * N) - (D - N))) * (U = P - (q = (D = 134217729 * P) - (D - P))) - ((Z = N * P) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const ft = i(4, l, 4, g, u);
          F = (Q = ($ = ot - (L = (D = 134217729 * ot) - (D - ot))) * (U = V - (q = (D = 134217729 * V) - (D - V))) - ((H = ot * V) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = z - (L = (D = 134217729 * z) - (D - z))) * (U = C - (q = (D = 134217729 * C) - (D - C))) - ((Z = z * C) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const Mt = i(ft, u, 4, g, h);
          F = (Q = ($ = A - (L = (D = 134217729 * A) - (D - A))) * (U = V - (q = (D = 134217729 * V) - (D - V))) - ((H = A * V) - L * q - $ * q - L * U)) - (Y = Q - (K = ($ = N - (L = (D = 134217729 * N) - (D - N))) * (U = C - (q = (D = 134217729 * C) - (D - C))) - ((Z = N * C) - L * q - $ * q - L * U))), g[0] = Q - (Y + F) + (F - K), F = (G = H - ((X = H + Y) - (F = X - H)) + (Y - F)) - (Y = G - Z), g[1] = G - (Y + F) + (F - Z), F = (J = X + Y) - X, g[2] = X - (J - F) + (Y - F), g[3] = J;
          const kt = i(Mt, h, 4, g, d);
          return d[kt - 1];
        })(p, x, S, b, M, m, k);
      }, e.orient2dfast = function(p, x, S, b, M, m) {
        return (x - m) * (S - M) - (p - M) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(xe, xe.exports)), xe.exports;
}
var fs;
function yi() {
  if (fs) return Le.exports;
  fs = 1;
  var n = di(), t = gi, e = wi(), s = bi().orient2d;
  t.default && (t = t.default), Le.exports = r, Le.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var E = d(m), k = new n(16);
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
    }, k.load(m);
    for (var y = [], T = 0, O; T < E.length; T++) {
      var R = E[T];
      k.remove(R), O = g(R, O), y.push(O);
    }
    var B = new n(16);
    for (T = 0; T < y.length; T++) B.insert(h(y[T]));
    for (var I = w * w, _ = v * v; y.length; ) {
      var A = y.shift(), N = A.p, C = A.next.p, V = p(N, C);
      if (!(V < _)) {
        var F = V / I;
        R = i(k, A.prev.p, N, C, A.next.next.p, F, B), R && Math.min(p(R, N), p(R, C)) <= F && (y.push(A), y.push(g(R, A)), k.remove(R), B.remove(A), B.insert(h(A)), B.insert(h(A.next)));
      }
    }
    A = O;
    var D = [];
    do
      D.push(A.p), A = A.next;
    while (A !== O);
    return D.push(A.p), D;
  }
  function i(m, w, v, E, k, y, T) {
    for (var O = new t([], o), R = m.data; R; ) {
      for (var B = 0; B < R.children.length; B++) {
        var I = R.children[B], _ = R.leaf ? x(I, v, E) : a(v, E, I);
        _ > y || O.push({
          node: I,
          dist: _
        });
      }
      for (; O.length && !O.peek().node.children; ) {
        var A = O.pop(), N = A.node, C = x(N, w, v), V = x(N, E, k);
        if (A.dist < C && A.dist < V && c(v, N, T) && c(E, N, T)) return N;
      }
      R = O.pop(), R && (R = R.node);
    }
    return null;
  }
  function o(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (f(m, v) || f(w, v)) return 0;
    var E = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (E === 0) return 0;
    var k = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (k === 0) return 0;
    var y = S(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (y === 0) return 0;
    var T = S(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return T === 0 ? 0 : Math.min(E, k, y, T);
  }
  function f(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function c(m, w, v) {
    for (var E = Math.min(m[0], w[0]), k = Math.min(m[1], w[1]), y = Math.max(m[0], w[0]), T = Math.max(m[1], w[1]), O = v.search({ minX: E, minY: k, maxX: y, maxY: T }), R = 0; R < O.length; R++)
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
    for (var w = m[0], v = m[0], E = m[0], k = m[0], y = 0; y < m.length; y++) {
      var T = m[y];
      T[0] < w[0] && (w = T), T[0] > E[0] && (E = T), T[1] < v[1] && (v = T), T[1] > k[1] && (k = T);
    }
    var O = [w, v, E, k], R = O.slice();
    for (y = 0; y < m.length; y++)
      e(m[y], O) || R.push(m[y]);
    return M(R);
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
    var E = w[0], k = w[1], y = v[0] - E, T = v[1] - k;
    if (y !== 0 || T !== 0) {
      var O = ((m[0] - E) * y + (m[1] - k) * T) / (y * y + T * T);
      O > 1 ? (E = v[0], k = v[1]) : O > 0 && (E += y * O, k += T * O);
    }
    return y = m[0] - E, T = m[1] - k, y * y + T * T;
  }
  function S(m, w, v, E, k, y, T, O) {
    var R = v - m, B = E - w, I = T - k, _ = O - y, A = m - k, N = w - y, C = R * R + B * B, V = R * I + B * _, F = I * I + _ * _, D = R * A + B * N, L = I * A + _ * N, $ = C * F - V * V, q, U, Y, X, G = $, H = $;
    $ === 0 ? (U = 0, G = 1, X = L, H = F) : (U = V * L - F * D, X = C * L - V * D, U < 0 ? (U = 0, X = L, H = F) : U > G && (U = G, X = L + V, H = F)), X < 0 ? (X = 0, -D < 0 ? U = 0 : -D > C ? U = G : (U = -D, G = C)) : X > H && (X = H, -D + V < 0 ? U = 0 : -D + V > C ? U = G : (U = -D + V, G = C)), q = U === 0 ? 0 : U / G, Y = X === 0 ? 0 : X / H;
    var Q = (1 - q) * m + q * v, Z = (1 - q) * w + q * E, K = (1 - Y) * k + Y * T, J = (1 - Y) * y + Y * O, ot = K - Q, P = J - Z;
    return ot * ot + P * P;
  }
  function b(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function M(m) {
    m.sort(b);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && l(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var E = [], k = m.length - 1; k >= 0; k--) {
      for (; E.length >= 2 && l(E[E.length - 2], E[E.length - 1], m[k]) <= 0; )
        E.pop();
      E.push(m[k]);
    }
    return E.pop(), w.pop(), w.concat(E);
  }
  return Le.exports;
}
var xi = yi();
const Mi = /* @__PURE__ */ fi(xi);
function ls(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (Nn(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = Mi(e, t.concavity);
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
  static from(t, e = Ai, s = Ii) {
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
      const T = t[2 * y], O = t[2 * y + 1];
      T < a && (a = T), O < f && (f = O), T > c && (c = T), O > l && (l = O), this._ids[y] = y;
    }
    const u = (a + c) / 2, h = (f + l) / 2;
    let d = 0, g = 0, p = 0;
    for (let y = 0, T = 1 / 0; y < o; y++) {
      const O = vn(u, h, t[2 * y], t[2 * y + 1]);
      O < T && (d = y, T = O);
    }
    const x = t[2 * d], S = t[2 * d + 1];
    for (let y = 0, T = 1 / 0; y < o; y++) {
      if (y === d) continue;
      const O = vn(x, S, t[2 * y], t[2 * y + 1]);
      O < T && O > 0 && (g = y, T = O);
    }
    let b = t[2 * g], M = t[2 * g + 1], m = 1 / 0;
    for (let y = 0; y < o; y++) {
      if (y === d || y === g) continue;
      const T = Ei(x, S, b, M, t[2 * y], t[2 * y + 1]);
      T < m && (p = y, m = T);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let O = 0; O < o; O++)
        this._dists[O] = t[2 * O] - t[0] || t[2 * O + 1] - t[1];
      ue(this._ids, this._dists, 0, o - 1);
      const y = new Uint32Array(o);
      let T = 0;
      for (let O = 0, R = -1 / 0; O < o; O++) {
        const B = this._ids[O], I = this._dists[B];
        I > R && (y[T++] = B, R = I);
      }
      this.hull = y.subarray(0, T), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(x, S, b, M, w, v) < 0) {
      const y = g, T = b, O = M;
      g = p, b = w, M = v, p = y, w = T, v = O;
    }
    const E = _i(x, S, b, M, w, v);
    this._cx = E.x, this._cy = E.y;
    for (let y = 0; y < o; y++)
      this._dists[y] = vn(t[2 * y], t[2 * y + 1], E.x, E.y);
    ue(this._ids, this._dists, 0, o - 1), this._hullStart = d;
    let k = 3;
    s[d] = e[p] = g, s[g] = e[d] = p, s[p] = e[g] = d, r[d] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(x, S)] = d, i[this._hashKey(b, M)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(d, g, p, -1, -1, -1);
    for (let y = 0, T = 0, O = 0; y < this._ids.length; y++) {
      const R = this._ids[y], B = t[2 * R], I = t[2 * R + 1];
      if (y > 0 && Math.abs(B - T) <= us && Math.abs(I - O) <= us || (T = B, O = I, R === d || R === g || R === p)) continue;
      let _ = 0;
      for (let F = 0, D = this._hashKey(B, I); F < this._hashSize && (_ = i[(D + F) % this._hashSize], !(_ !== -1 && _ !== s[_])); F++)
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
      r[R] = this._legalize(C + 2), r[A] = C, k++;
      let V = s[A];
      for (; N = s[V], ct(B, I, t[2 * V], t[2 * V + 1], t[2 * N], t[2 * N + 1]) < 0; )
        C = this._addTriangle(V, R, N, r[R], -1, r[V]), r[R] = this._legalize(C + 2), s[V] = V, k--, V = N;
      if (A === _)
        for (; N = e[A], ct(B, I, t[2 * N], t[2 * N + 1], t[2 * A], t[2 * A + 1]) < 0; )
          C = this._addTriangle(N, R, A, -1, r[A], r[N]), this._legalize(C + 2), r[N] = C, s[A] = A, k--, A = N;
      this._hullStart = e[R] = A, s[A] = e[V] = R, s[R] = V, i[this._hashKey(B, I)] = R, i[this._hashKey(t[2 * A], t[2 * A + 1])] = A;
    }
    this.hull = new Uint32Array(k);
    for (let y = 0, T = this._hullStart; y < k; y++)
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
    return Math.floor(ki(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const c = a - a % 3, l = f + (t + 1) % 3, u = c + (a + 2) % 3, h = e[o], d = e[t], g = e[l], p = e[u];
      if (Si(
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
          let M = this._hullStart;
          do {
            if (this._hullTri[M] === u) {
              this._hullTri[M] = t;
              break;
            }
            M = this._hullPrev[M];
          } while (M !== this._hullStart);
        }
        this._link(t, S), this._link(a, s[o]), this._link(o, u);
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
function ki(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function vn(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function Si(n, t, e, s, r, i, o, a) {
  const f = n - o, c = t - a, l = e - o, u = s - a, h = r - o, d = i - a, g = f * f + c * c, p = l * l + u * u, x = h * h + d * d;
  return f * (u * x - p * d) - c * (l * x - p * h) + g * (l * d - u * h) < 0;
}
function Ei(n, t, e, s, r, i) {
  const o = e - n, a = s - t, f = r - n, c = i - t, l = o * o + a * a, u = f * f + c * c, h = 0.5 / (o * c - a * f), d = (c * l - a * u) * h, g = (o * u - f * l) * h;
  return d * d + g * g;
}
function _i(n, t, e, s, r, i) {
  const o = e - n, a = s - t, f = r - n, c = i - t, l = o * o + a * a, u = f * f + c * c, h = 0.5 / (o * c - a * f), d = n + (c * l - a * u) * h, g = t + (o * u - f * l) * h;
  return { x: d, y: g };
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
function Ai(n) {
  return n[0];
}
function Ii(n) {
  return n[1];
}
class Ti {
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
class hs extends Ti {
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
  const f = ct(n, t, r, i, o, a), c = ct(e, s, r, i, o, a);
  if (f > 0 && c > 0 || f < 0 && c < 0)
    return !1;
  const l = ct(r, i, n, t, e, s), u = ct(o, a, n, t, e, s);
  return l > 0 && u > 0 || l < 0 && u < 0 ? !1 : f === 0 && c === 0 && l === 0 && u === 0 ? !(Math.max(r, o) < Math.min(n, e) || Math.max(n, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, s) || Math.max(t, s) < Math.min(i, a)) : !0;
}
class Fi {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class re extends Fi {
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
      const u = s[f], h = Ct(f);
      if (u === e)
        return this.protect(f);
      const d = Rt(f), g = s[d];
      if (g === e)
        return this.protect(h), h;
      if (this.intersectSegments(t, e, g, u)) {
        f = d;
        break;
      }
      f = r[h];
    } while (f !== -1 && f !== i);
    let c = f, l = -1;
    for (; f !== -1; ) {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = r[f], h = Rt(f), d = Rt(u), g = Ct(u);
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
    const { triangles: s, halfedges: r } = this.del, i = s.length / 3, o = (g, p, x) => {
      const S = t(p), b = t(x);
      return t(g).some((M) => S.includes(M) && b.includes(M));
    }, a = (g) => o(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), f = (g, p, x, S) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[x * 2], g[x * 2 + 1], g[S * 2], g[S * 2 + 1])), c = e.map((g) => {
      let p = 0;
      for (let x = 0; x < i; x++) p += f(g, s[x * 3], s[x * 3 + 1], s[x * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), l = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const x = s[g], S = s[Ct(g)], b = s[Rt(g)], M = s[Rt(p)];
      return e.every((m, w) => f(m, b, x, M) === c[w] && f(m, M, S, b) === c[w]);
    };
    let u = 0, h = !0;
    for (; h; ) {
      h = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const x = g * 3 + p;
            if (!l(x)) continue;
            const S = r[x], b = s[x], M = s[Ct(x)], m = s[Rt(x)], w = s[Rt(S)];
            if (!(o(m, b, w) && o(w, M, m))) {
              this.protect(this.flipDiagonal(x)), u++, h = !0;
              break;
            }
          }
    }
    let d = 0;
    for (let g = 0; g < i; g++) a(g) && d++;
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
    const { triangles: e, halfedges: s } = this.del, r = this.flips, i = this.consd, o = s[t], a = Rt(t), f = Ct(t), c = Rt(o), l = Ct(o), u = s[a], h = s[c];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[c], s[t] = h, r.set(t, r.has(c)) || i.set(t, i.has(c)), h !== -1 && (s[h] = t), s[a] = c, e[o] = e[a], s[o] = u, r.set(o, r.has(a)) || i.set(o, i.has(a)), u !== -1 && (s[u] = o), s[c] = a, this.markFlip(t), this.markFlip(f), this.markFlip(o), this.markFlip(l), r.add(a), i.delete(a), r.add(c), i.delete(c), this.updateVert(t), this.updateVert(f), this.updateVert(o), this.updateVert(l), a;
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
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < i.length; p++)
    if (!Ae(i[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${Bn}`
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
      } catch (S) {
        if (!s?.allowUnusableBoundary) throw S;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = s ? r?.snapshot ?? o.snapshot() : void 0, x = (S) => {
      const b = re.restore(p);
      return b.constrainAll(S), b;
    };
    for (const S of s?.hull ?? [])
      try {
        o.constrainOne(S[0], S[1]), u.push(S);
      } catch {
        o = x(u);
      }
    s?.boundary && (l = Oi(o, s.boundary), l || (o = x(u))), s && ({ remaining: c } = o.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), c -= l?.size ?? 0), f = o.del;
  }
  const h = [];
  for (let p = 0; p < f.triangles.length; p += 3)
    l?.has(p / 3) || h.push([f.triangles[p], f.triangles[p + 1], f.triangles[p + 2]]);
  const d = ["a", "b", "c"];
  return { tin: bt(
    h.map((p) => {
      const x = {}, S = p.map((b, M) => {
        const m = n.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : x[d[M]] = m.properties[e], v;
      });
      return S[3] = S[0], pe([S], x);
    })
  ), remaining: c, hasBoundary: l !== void 0, hull: u };
}
function Oi(n, t) {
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
  const s = (f, c, l) => ct(f.x, f.y, c.x, c.y, l.x, l.y), r = [...e].sort((f, c) => f.x - c.x || f.y - c.y), i = (f) => {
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
    const c = o[f], l = o[(f + 1) % o.length], u = l.x - c.x, h = l.y - c.y, d = u * u + h * h, g = Math.min(c.x, l.x), p = Math.max(c.x, l.x), x = Math.min(c.y, l.y), S = Math.max(c.y, l.y), b = e.filter(
      (m) => m.x >= g && m.x <= p && m.y >= x && m.y <= S && m !== c && m !== l && s(c, l, m) === 0
    ).map((m) => ({ r: m, t: ((m.x - c.x) * u + (m.y - c.y) * h) / d })).filter(({ t: m }) => m > 0 && m < 1).sort((m, w) => m.t - w.t).map(({ r: m }) => m), M = [c, ...b, l];
    for (let m = 0; m + 1 < M.length; m++) a.push([M[m].i, M[m + 1].i]);
  }
  return a;
}
function Me([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function Ut(n, t, e) {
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
      (d) => d.geometry.coordinates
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
    }, h = bt([
      pe([l], u)
    ]);
    return [c, h];
  }).reduce(
    (r, i) => (r[0].push(i[0]), r[1].push(i[1]), r),
    [[], []]
  );
}
const Pn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Ni(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function ms(n, t, e) {
  return Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
}
function he(n, t = -1, e) {
  let s = 0;
  for (const r of n.features) {
    const { a: i, b: o, c: a } = r.properties;
    if (![i, o, a].some(
      ({ index: h }) => typeof h == "string" && h.startsWith("b")
    ) || e && [i, o, a].some(({ index: h }) => e(h))) continue;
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
function Ri(n, t) {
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
  const { minx: f, maxx: c, miny: l, maxy: u, centroid: h } = n, d = c - f, g = u - l, p = e.forw.length, x = Array.from({ length: p }, () => []);
  let S = 1;
  for (const [k, y] of e.edges)
    k < s && x[k].push(S), x[y].push(S), y < s && S++;
  const b = (k) => k.slice(0, p).map(({ geometry: y }) => y.coordinates), M = ae(b(e.forw)), m = {
    forw: M.filter((k) => !i.has(Me(k))),
    bakw: ae(b(e.bakw))
  }, w = [0], v = (k) => k >= p ? w : x[k];
  let E;
  for (const k of Pn) {
    const y = o?.get(k) ?? { forwReuse: {} };
    o?.set(k, y);
    const T = y.vertices ?? (y.vertices = Ri(
      t(
        {
          ...n,
          minx: f - k * d,
          maxx: c + k * d,
          miny: l - k * g,
          maxy: u + k * g
        },
        !0
      ),
      e
    ));
    if (r && (T.length < 4 || !T.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const O = T.map(
      ({ forw: X, bakw: G }, H) => Ut(X, G, `b${H}`)
    ), R = bt([...e.forw, ...O]), B = bt([
      ...e.bakw,
      ...O.map(Jt)
    ]), I = [R, B].map(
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
      T.map((X) => X.forw),
      h.forw,
      -1
    ) && me(
      T.map((X) => X.bakw),
      h.bakw,
      1
    ) ? T.map((X, G) => [
      p + G,
      p + (G + 1) % T.length
    ]) : void 0, N = { groupsOf: v, planes: I, boundary: A, allowUnusableBoundary: r !== void 0 }, C = r?.orientation ?? -1, V = _n(
      R,
      e.edges,
      "target",
      { ...N, hull: m.forw },
      y.forwReuse
    ), F = y.geographic ?? (y.geographic = (() => {
      const X = _n(B, e.edges, "target", {
        ...N,
        hull: m.bakw
      });
      return { built: X, flips: he(X.tin, C) };
    })()), D = F.built, L = V.tin, $ = {
      ...D.tin,
      features: [...D.tin.features]
    }, q = he(L, C) + F.flips, U = {
      vertices: T,
      forw: L,
      bakw: $,
      diagnostics: {
        margin: k,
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
    if ((a ? he(L, C, a) + he(D.tin, C, a) : q) === 0 && U.hasBoundary)
      return U;
    Ni(U, E) && (E = U);
  }
  return E;
}
const Bi = 1 / 256, vs = 1e-9;
function Ci(n, t) {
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
function lr(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), f = Math.hypot(o[0], o[1]);
    if (f === 0) return;
    const c = a / f, l = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, c), e += Math.cos(l), s += Math.sin(l);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const Pi = 0.6, Di = 3, Li = 0.5;
function $i(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Li)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Vi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Pi * e);
  return $i(s.length >= Di ? s : n) ?? lr(n);
}
function zi(n, t, e, s) {
  const { perQuad: r, aggregate: i } = Ci(n, t), o = r.every((l) => l.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], f = s === "farLsq" ? Vi : lr, c = a.map((l) => f(l));
  return c.length === 1 ? [c[0], c[0], c[0], c[0]] : c;
}
function Ui(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function Xi(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], i = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], o = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function qi(n, t, e, s) {
  const r = t[0] - n[0], i = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = s[0] - e[0], a = s[1] - e[1], f = e[0] - n[0], c = e[1] - n[1], l = r * a - i * o;
  if (Math.abs(l) < 1e-12) return null;
  const u = (f * a - c * o) / l, h = (f * i - c * r) / l;
  return u <= 1e-10 || h < -1e-10 || h > 1 + 1e-10 ? null : { t: u, point: [n[0] + u * r, n[1] + u * i] };
}
function Yi(n, t, e) {
  const s = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < s; o++) {
    const a = (o + 1) % s, f = qi(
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
        const h = n[1] + u * a;
        h >= r && h <= i && f.push({ t: u, x: l, y: h });
      }
    }
  if (a !== 0)
    for (const l of [r, i]) {
      const u = (l - n[1]) / a;
      if (u > 0) {
        const h = n[0] + u * o;
        h >= e && h <= s && f.push({ t: u, x: h, y: l });
      }
    }
  if (f.length === 0) return null;
  f.sort((l, u) => l.t - u.t);
  const c = f[0];
  return [c.x, c.y];
}
function ji(n, t, e, s) {
  const r = n[0], i = n[1], o = t[0], a = t[1], f = e[0], c = e[1], l = s[0], u = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(f) && Number.isFinite(c) && Number.isFinite(l) && Number.isFinite(u)) || r === f || r === l || o === f || o === l || r === o && i === a || f === l && c === u) {
    const D = ci(Wn([n, t]), Wn([e, s]));
    return D.features.length > 0 && D.features[0].geometry ? D.features[0].geometry.coordinates : null;
  }
  const h = r > o || r === o && i > a, d = h ? o : r, g = h ? a : i, p = h ? r : o, x = h ? i : a, S = f > l || f === l && c > u, b = S ? l : f, M = S ? u : c, m = S ? f : l, w = S ? c : u;
  let v, E, k, y, T, O, R, B;
  if (d < b) {
    if (p < b) return null;
    v = b, E = M, k = m, y = w, T = d, O = g, R = p, B = x;
  } else {
    if (m < d) return null;
    v = d, E = g, k = p, y = x, T = b, O = M, R = m, B = w;
  }
  const I = ct(v, E, k, y, T, O), _ = ct(v, E, k, y, R, B);
  if (I > 0 && _ > 0 || I < 0 && _ < 0) return null;
  const A = (B - O) * (k - v) - (R - T) * (y - E), N = (R - T) * (E - O) - (B - O) * (v - T), C = (k - v) * (E - O) - (y - E) * (v - T);
  if (A === 0) return null;
  const V = N / A, F = C / A;
  return V >= 0 && V <= 1 && F >= 0 && F <= 1 ? [v + V * (k - v), E + V * (y - E)] : null;
}
function ys(n, t, e, s = 0) {
  const r = n.length, i = new Array(r).fill(1), o = new Array(r).fill(!1);
  for (const a of t)
    for (let f = 0; f < r; f++) {
      const c = (f + 1) % r, l = ji(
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
        d > i[f] && (i[f] = d), d > i[c] && (i[c] = d), o[f] = !0, o[c] = !0;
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
  const { convexBuf: i, centroid: o, allGcps: a, minx: f, maxx: c, miny: l, maxy: u } = n, h = r ? void 0 : zi(i, o, t, s), g = [
    [f, l],
    [c, l],
    [c, u],
    [f, u]
  ].map((k) => ({
    forw: k,
    bakw: r ? r(k) : Xi(
      k,
      o,
      h[Ui(k, o.forw)]
    )
  }));
  if (g.sort(
    (k, y) => Math.atan2(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ys(g, a, o, n.clearance ? Bi : 0), !e || n.ring?.cornersOnly) return g;
  const p = 4, x = g.map(
    (k) => Math.atan2(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1])
  ), S = g.map(
    (k) => Math.atan2(
      k.bakw[0] - o.bakw[0],
      -(k.bakw[1] - o.bakw[1])
    )
  );
  function b(k) {
    for (let y = 0; y < p; y++) {
      const T = (y + 1) % p, O = x[y], R = y < p - 1 ? x[T] : x[T] + 2 * Math.PI;
      let B = k;
      for (; B < O; ) B += 2 * Math.PI;
      for (; B >= O + 2 * Math.PI; ) B -= 2 * Math.PI;
      if (B >= O && B < R)
        return { i: y, j: T, frac: (B - O) / (R - O) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function M(k) {
    const { i: y, j: T, frac: O } = b(k), R = S[y];
    let I = S[T] - R;
    for (; I > Math.PI; ) I -= 2 * Math.PI;
    for (; I < -Math.PI; ) I += 2 * Math.PI;
    return R + O * I;
  }
  const m = new Set(
    g.map(
      (k) => Math.floor(An(k.forw, o.forw) / 10) % 36
    )
  ), w = a.map((k) => ({
    forw: k.forw,
    bakw: k.bakw,
    angleDeg: An(k.forw, o.forw),
    forwDist: Math.hypot(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1])
  })), v = [];
  for (let k = 0; k < 36; k++) {
    if (m.has(k) || n.ring?.skipBins?.has(k)) continue;
    const y = k * 10, T = w.filter((F) => {
      if (F.forwDist === 0) return !1;
      const D = ((F.angleDeg - y) % 360 + 360) % 360;
      return D < 10 + vs || D > 360 - vs;
    });
    let O = null;
    if (T.length > 0) {
      const F = T.reduce((D, L) => L.forwDist > D.forwDist ? L : D);
      O = bs(o.forw, F.forw, f, c, l, u);
    }
    if (!O) {
      const F = (y + 5) % 360 * (Math.PI / 180), D = [
        o.forw[0] + Math.sin(F),
        o.forw[1] + Math.cos(F)
      ];
      O = bs(o.forw, D, f, c, l, u);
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
    const _ = [O[0] - o.forw[0], O[1] - o.forw[1]], A = Math.atan2(_[0], _[1]), N = M(A), C = [
      o.bakw[0] + Math.sin(N),
      o.bakw[1] - Math.cos(N)
    ], V = Yi(o.bakw, C, g);
    V && v.push({ forw: O, bakw: V });
  }
  const E = [...g, ...v];
  return E.sort(
    (k, y) => Math.atan2(k.forw[0] - o.forw[0], k.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ys(E, a, o), E;
}
function ur(n, t = !1) {
  return Dn(n, "plain", t, t ? "farLsq" : "min");
}
function hr(n, t = !1) {
  return Dn(n, "birdeye", t, "min");
}
function dr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Dn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const i = `${s}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
function gr(n, t, e) {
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
function Wi(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((f) => s.sign * ct(o[0], o[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Gi(n) {
  const t = n.features.map((o) => {
    const { a, b: f, c } = o.properties, l = [a.geom, f.geom, c.geom], u = o.geometry.coordinates[0].slice(0, 3), h = l.map(([x]) => x), d = l.map(([, x]) => x), g = Math.sign(ct(u[0][0], u[0][1], u[1][0], u[1][1], u[2][0], u[2][1])), p = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [a.index, f.index, c.index],
      f: u,
      g: l,
      sign: p,
      ratio: g * p,
      aux: [a.index, f.index, c.index].some(xs),
      minx: Math.min(...h),
      maxx: Math.max(...h),
      miny: Math.min(...d),
      maxy: Math.max(...d)
    };
  }), e = t.map((o) => o.ratio), s = e.reduce((o, a) => o + a, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((o, a) => {
    o.aux && (e[a] === 0 || e[a] !== s) && r.add(a);
  }), gr(t, (o) => t[o].aux, (o, a) => {
    Wi(t[o], t[a]) && (r.add(o), r.add(a));
  });
  const i = /* @__PURE__ */ new Map();
  for (const o of r)
    t[o].ids.forEach((a, f) => {
      xs(a) && i.set(String(a), t[o].f[f]);
    });
  return [...i.values()];
}
function ic(n) {
  return We(n, 1 / 0);
}
const Ms = 1e5, Ki = 16;
function We(n, t) {
  return Zi(n), Ji(n) ? [] : Hi(n, t);
}
function Hi(n, t) {
  return new to(n).findSegmentIntersections(t).map(
    (r) => oe([r.x, r.y])
  );
}
const Qi = 1 << 24;
function Ji(n) {
  const t = /* @__PURE__ */ new Map(), e = [], s = [], r = (_, A) => {
    let N = t.get(_);
    N || t.set(_, N = /* @__PURE__ */ new Map());
    let C = N.get(A);
    return C === void 0 && (C = e.length, N.set(A, C), e.push(_), s.push(A)), C;
  };
  let i = 0;
  for (const _ of n) i += _ ? _.length : 0;
  const o = i + 1, a = /* @__PURE__ */ new Set(), f = [], c = [];
  for (const _ of n) {
    const A = _ ? _.length : 0;
    if (A < 2) continue;
    let N = r(_[0][0], _[0][1]);
    for (let C = 1; C < A; C++) {
      const V = r(_[C][0], _[C][1]), F = N < V ? N * o + V : V * o + N;
      a.has(F) || (a.add(F), e[N] > e[V] ? (f.push(V), c.push(N)) : (f.push(N), c.push(V))), N = V;
    }
  }
  const l = f.length;
  if (l < 2) return !0;
  const u = new Float64Array(l), h = new Float64Array(l), d = new Float64Array(l), g = new Float64Array(l), p = new Float64Array(l), x = new Float64Array(l);
  let S = 1 / 0, b = -1 / 0, M = 0;
  for (let _ = 0; _ < l; _++)
    u[_] = e[f[_]], h[_] = s[f[_]], d[_] = e[c[_]], g[_] = s[c[_]], p[_] = Math.min(h[_], g[_]), x[_] = Math.max(h[_], g[_]), p[_] < S && (S = p[_]), x[_] > b && (b = x[_]), M += x[_] - p[_];
  const m = b - S, w = pr(m, M / l);
  if (!(w <= Qi)) return !1;
  const v = Math.min(w, l), E = mr(v, S, m), k = new Int32Array(l), y = new Int32Array(l), T = new Uint32Array(v);
  for (let _ = 0; _ < l; _++) {
    k[_] = E(p[_]), y[_] = E(x[_]);
    for (let A = k[_]; A <= y[_]; A++) T[A]++;
  }
  const O = new Uint32Array(v + 1);
  for (let _ = 0; _ < v; _++) O[_ + 1] = O[_] + T[_];
  const R = new Uint32Array(l);
  for (let _ = 0; _ < l; _++) R[_] = _;
  R.sort((_, A) => u[_] - u[A]);
  const B = new Uint32Array(O[v]), I = O.slice(0, v);
  for (let _ = 0; _ < l; _++) {
    const A = R[_];
    for (let N = k[A]; N <= y[A]; N++) B[I[N]++] = A;
  }
  for (let _ = 0; _ < v; _++) {
    const A = O[_ + 1];
    for (let N = O[_]; N < A; N++) {
      const C = B[N], V = d[C], F = p[C], D = x[C];
      for (let L = N + 1; L < A; L++) {
        const $ = B[L];
        if (V < u[$]) break;
        if (!(D < p[$] || x[$] < F) && wr(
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
function Zi(n) {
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
class to {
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
    (i != this._xx.length || this._xx.length != this._yy.length) && ie("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new bo(this._xx, this._yy);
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
      f = s[u], f > 0 && (c = u * 4, l = yo(t, e, a, f), i[c++] = l[0], i[c++] = l[1], i[c++] = l[2], i[c] = l[3], a += f, o.mergeBounds(l));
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
    return pr(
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
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, i = this.calcSegmentIntersectionStripeCount(), o = new Uint32Array(i), a = mr(i, s, r), f = i + 1;
    let c;
    this.forEachSegment(
      (M, m, w, v) => {
        let E = a(v[M]);
        const k = a(v[m]);
        let y = 0;
        for (; o[E] = o[E] + 2, E != k; )
          y++, y > f && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${E}`,
            `s2=${k}`
          ), E += k > E ? 1 : -1;
      }
    );
    const l = this.getUint32Array(so(o));
    let u = 0;
    const h = [];
    ro(o, (M) => {
      const m = u;
      u += M, h.push(l.subarray(m, u));
    }), io(o, 0), this.forEachSegment(
      (M, m, w, v) => {
        let E = a(v[M]);
        const k = a(v[m]);
        let y, T, O = 0;
        for (; y = o[E], o[E] = y + 2, T = h[E], T[y] = M, T[y + 1] = m, E != k; )
          O++, O > f && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${E}`,
            `s2=${k}`
          ), E += k > E ? 1 : -1;
      }
    );
    const d = this.getVertexData(), g = t * Ki;
    let p = 0;
    const x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), b = (M) => {
      p++;
      const m = vo(M);
      return x.has(m) || (x.add(m), S.set(`${M.x}:${M.y}`, M)), S.size >= t || p >= g;
    };
    if (d.xx && d.yy)
      for (c = 0; c < i && !oo(h[c], d.xx, d.yy, b); c++)
        ;
    return Array.from(S.values());
  }
}
function pr(n, t) {
  let e = 1;
  return t > 0 && n > 0 && (e = Math.ceil(n / t / 20)), e || 1;
}
function mr(n, t, e) {
  return n > 1 ? (s) => Math.floor((n - 1) * (s - t) / e) : () => 0;
}
function ie(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Ie(n) {
  return n ? no(n) ? !0 : eo(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function eo(n) {
  return n != null && n.toString === String.prototype.toString;
}
function no(n) {
  return Array.isArray(n);
}
function so(n, t) {
  Ie(n) || ie("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function ro(n, t, e) {
  if (!Ie(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function io(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function oo(n, t, e, s) {
  const r = n.length - 2;
  let i, o, a, f, c, l, u, h, d, g, p, x, S, b, M, m, w;
  for (po(t, n), m = 0; m < r; ) {
    for (i = n[m], o = n[m + 1], c = t[i], l = t[o], d = e[i], g = e[o], w = m; w < r && (w += 2, a = n[w], u = t[a], !(l < u)); ) {
      if (p = e[a], f = n[w + 1], h = t[f], x = e[f], d >= p) {
        if (d > x && g > p && g > x) continue;
      } else if (d < x && g < p && g < x) continue;
      if (!(i == a || i == f || o == a || o == f) && (S = wr(
        c,
        d,
        l,
        g,
        u,
        p,
        h,
        x
      ), S && (b = [i, o], M = [a, f], s(Es(S, b, M, t, e)) || S.length == 4 && s(Es(S.slice(2), b, M, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function wr(n, t, e, s, r, i, o, a) {
  if (ks(n, t, e, s, r, i, o, a) && Ln(e - n, s - t, o - r, a - i) !== 0)
    return null;
  const f = ao(n, t, e, s, r, i, o, a);
  let c = null;
  return f && (c = co(n, t, e, s, r, i, o, a), c ? ks(n, t, e, s, r, i, o, a) && (c = null) : c = go(n, t, e, s, r, i, o, a)), c;
}
function ao(n, t, e, s, r, i, o, a) {
  return ke(n, t, e, s, r, i) * ke(n, t, e, s, o, a) <= 0 && ke(r, i, o, a, n, t) * ke(r, i, o, a, e, s) <= 0;
}
function ke(n, t, e, s, r, i) {
  return Ln(n - r, t - i, e - r, s - i);
}
function Ln(n, t, e, s) {
  return n * s - t * e;
}
function co(n, t, e, s, r, i, o, a) {
  let f = ze(n, t, e, s, r, i, o, a), c;
  return f && (c = lo(f[0], f[1], n, t, e, s, r, i, o, a), c == 1 ? f = ze(e, s, n, t, r, i, o, a) : c == 2 ? f = ze(r, i, o, a, n, t, e, s) : c == 3 && (f = ze(o, a, r, i, n, t, e, s))), f && ho(f, n, t, e, s, r, i, o, a), f;
}
function ze(n, t, e, s, r, i, o, a) {
  const f = Ln(e - n, s - t, o - r, a - i), c = 1e-18;
  let l;
  if (f === 0) return null;
  const u = ke(r, i, o, a, n, t) / f;
  return f <= c && f >= -c ? l = fo(n, t, e, s, r, i, o, a) : l = [n + u * (e - n), t + u * (s - t)], l;
}
function fo(n, t, e, s, r, i, o, a) {
  let f = null;
  return !Xt(n, r, o) && !Xt(t, i, a) ? f = [n, t] : !Xt(e, r, o) && !Xt(s, i, a) ? f = [e, s] : !Xt(r, n, e) && !Xt(i, t, s) ? f = [r, i] : !Xt(o, n, e) && !Xt(a, t, s) && (f = [o, a]), f;
}
function Xt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function lo(n, t, ...e) {
  let s = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, f = e.length; a < f; o++, a += 2)
    i = uo(n, t, e[a], e[a + 1]), i < r && (r = i, s = o);
  return s;
}
function uo(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function ho(n, t, e, s, r, i, o, a, f) {
  let c = n[0], l = n[1];
  c = Ue(c, t, s), c = Ue(c, i, a), l = Ue(l, e, r), l = Ue(l, o, f), n[0] = c, n[1] = l;
}
function Ue(n, t, e) {
  let s;
  return Xt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function go(n, t, e, s, r, i, o, a) {
  const f = Math.min(n, e, r, o), c = Math.max(n, e, r, o), l = Math.min(t, s, i, a), u = Math.max(t, s, i, a), h = u - l > c - f;
  let d = [];
  return (h ? Qt(t, l, u) : Qt(n, f, c)) && d.push(n, t), (h ? Qt(s, l, u) : Qt(e, f, c)) && d.push(e, s), (h ? Qt(i, l, u) : Qt(r, f, c)) && d.push(r, i), (h ? Qt(a, l, u) : Qt(o, f, c)) && d.push(o, a), (d.length != 2 && d.length != 4 || d.length == 4 && d[0] == d[2] && d[1] == d[3]) && (d = null), d;
}
function ks(n, t, e, s, r, i, o, a) {
  return n == r && t == i || n == o && t == a || e == r && s == i || e == o && s == a;
}
function Qt(n, t, e) {
  return n > t && n < e;
}
function po(n, t) {
  mo(n, t), vr(n, t, 0, t.length - 2);
}
function mo(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && wo(t, e, e + 1);
}
function wo(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function vr(n, t, e, s) {
  let r = e, i = s, o, a;
  for (; r < s; ) {
    for (o = n[t[e + s >> 2 << 1]]; r <= i; ) {
      for (; n[t[r]] < o; ) r += 2;
      for (; n[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? Ss(n, t, e, i) : vr(n, t, e, i), s - r < 40) {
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
function vo(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class bo {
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
function yo(n, t, e, s) {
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
function br(n) {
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
function yr(n, t, e) {
  const s = br(t);
  for (let r = 0; r < s.length; r++) {
    const i = s[r];
    n[i] || (n[i] = []), n[i].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function xo(n, t) {
  br(t).forEach((s) => {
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
function Mo(n, t) {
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
const ko = 10, So = 64;
function xr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return So * Number.EPSILON * t * e;
}
function Ee(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function Eo(n, t) {
  const e = xr([n[0], n[1], t[0], t[1]]), s = Ee(t[0], t[1], n[0]), r = Ee(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = Ee(n[0], n[1], t[0]), a = Ee(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function we(n) {
  return Math.abs(Ee(n[0], n[1], n[2])) <= xr(n);
}
function _o(n) {
  return we(n);
}
function Ao(n, t, e, s, r, i) {
  if (!n && !t) return !1;
  const o = n ? 0 : 1, a = 1 - o, f = e[o], c = e[a];
  if (!f || !c) return !1;
  const l = Nt(c.geom);
  let u = !1, h = !1;
  for (let d = 0; d <= 1; d++) {
    const g = s[d];
    if (!g) continue;
    const p = [String(g.prop.index), String(f.prop.index)].sort().join("-"), x = r[p];
    if (!x || x.length < 2) continue;
    const S = x.find(
      (O) => O.bakw !== i[o].bakw
    );
    if (!S) continue;
    const M = Se(S.bakw).find(
      (O) => String(O.prop.index) !== String(g.prop.index) && String(O.prop.index) !== String(f.prop.index)
    );
    if (!M) continue;
    u = !0;
    const m = Nt(M.geom), w = Nt(g.geom), v = Nt(f.geom), E = v[0] - w[0], k = v[1] - w[1], y = E * (l[1] - w[1]) - k * (l[0] - w[0]), T = E * (m[1] - w[1]) - k * (m[0] - w[0]);
    if (y * T > 0) {
      h = !0;
      break;
    }
  }
  return u && !h;
}
function Io(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((l) => Nt(l.geom)), i = e.map((l) => Nt(l.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], f = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), c = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return f * c < 0;
  }
  return !1;
}
function To(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Set();
  try {
    return Fo(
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
function Fo(n, t, e, s, r, i) {
  const o = Mo(e, r), a = /* @__PURE__ */ new Set();
  let f = !1;
  for (let c = 0; c < ko; c++) {
    let l = !1;
    for (const u of Object.keys(t)) {
      if (a.has(u)) continue;
      a.add(u);
      const h = t[u];
      if (!h || h.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || o.has(u)) continue;
      const g = Se(h[0].bakw), p = Se(h[1].bakw), x = Se(h[0].forw), S = Se(h[1].forw), b = d.map(
        (F) => g.find((D) => `${D.prop.index}` === F) || p.find((D) => `${D.prop.index}` === F)
      ), M = d.map(
        (F) => x.find((D) => `${D.prop.index}` === F) || S.find((D) => `${D.prop.index}` === F)
      );
      if (b.some((F) => !F) || M.some((F) => !F))
        continue;
      const m = [g, p].map(
        (F) => F.find((D) => !d.includes(`${D.prop.index}`))
      ), w = [x, S].map(
        (F) => F.find((D) => !d.includes(`${D.prop.index}`))
      );
      if (m.some((F) => !F) || w.some((F) => !F))
        continue;
      const v = h[0].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Nt(F)), E = h[1].bakw.geometry.coordinates[0].slice(0, 3).map((F) => Nt(F)), k = h[0].forw.geometry.coordinates[0].slice(0, 3).map((F) => Nt(F)), y = h[1].forw.geometry.coordinates[0].slice(0, 3).map((F) => Nt(F)), T = bn(v), O = bn(E), R = i ? bn : _o, B = R(k), I = R(y), _ = Ao(
        T,
        O,
        m,
        b,
        t,
        h
      ), A = Io(
        B,
        I,
        m,
        b
      );
      if (!(_ || A || Is(
        Nt(m[0].geom),
        E
      ) || Is(
        Nt(m[1].geom),
        v
      )))
        continue;
      const C = M.map(
        (F) => Nt(F.geom)
      ), V = w.map(
        (F) => Nt(F.geom)
      );
      if (i) {
        const F = Oo([
          ...C,
          ...V
        ]), D = No(F), L = Ts(
          C[0],
          C[1],
          V[0]
        ) + Ts(
          C[0],
          C[1],
          V[1]
        );
        if (!In(D, L))
          continue;
      } else if (!Eo(
        C,
        V
      ))
        continue;
      for (const F of [h[0], h[1]])
        xo(t, F), s.add(F.forw), s.add(F.bakw);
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
        }, $ = pe([D], L), q = le($);
        yr(t, {
          forw: q,
          bakw: $
        }, n);
      }), l = !0, f = !0;
    }
    if (!l) break;
  }
  return f;
}
function Nt(n) {
  return [n[0], n[1]];
}
function Is(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], f = o - e, c = a - s, l = r - e, u = i - s, h = n[0] - e, d = n[1] - s, g = f * f + c * c, p = f * l + c * u, x = f * h + c * d, S = l * l + u * u, b = l * h + u * d, M = g * S - p * p;
  if (M === 0) return !1;
  const m = 1 / M, w = (S * x - p * b) * m, v = (g * b - p * x) * m, E = 1e-9;
  return w >= -E && v >= -E && w + v <= 1 + E;
}
function Oo(n) {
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
function No(n) {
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
const Fs = ["a", "b", "c"], Os = (n) => [n[0], n[1]];
function Ns(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], i = Fs.map((a) => e.properties[a].geom), o = [];
    we(r.map(Os)) && o.push("forw"), we(i.map(Os)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: Fs.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const Ro = 32, Bo = (n) => [n[0], n[1]], yn = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), de = (n) => we(n.map(Bo)), $n = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, Co = (n) => String(n).startsWith("b");
function Po(n, t) {
  return $n(n, t);
}
function Do(n, t, e) {
  let s = n.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < Ro; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((c, l) => {
      for (let u = 0; u < 3; u++) {
        const h = $n(c.ids[u], c.ids[(u + 1) % 3]), d = a.get(h);
        d ? d.push(l) : a.set(h, [l]);
      }
    });
    let f = !1;
    for (let c = 0; c < s.length; c++) {
      const l = s[c], u = de(l.paper), h = de(l.geo);
      if (!u && !h || i.has(o(l))) continue;
      const d = u !== h ? Lo(s, c, u ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!d) {
        i.add(o(l));
        continue;
      }
      s = s.filter((g, p) => p !== c && p !== d.neighbor).concat(d.triangles), r.push(d.point), f = !0;
      break;
    }
    if (!f) break;
  }
  return r.length > 0 ? { triangles: s, added: r } : void 0;
}
function Lo(n, t, e, s, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(Co)) return;
  let f = 0, c = -1;
  for (let _ = 0; _ < 3; _++) {
    const A = a[e][(_ + 1) % 3], N = a[e][(_ + 2) % 3], C = Math.hypot(N[0] - A[0], N[1] - A[1]);
    C > c && (c = C, f = _);
  }
  const l = (f + 2) % 3, u = (f + 1) % 3, h = { id: a.ids[l], flat: a[e][l], full: a[o][l] }, d = { id: a.ids[f], flat: a[e][f], full: a[o][f] }, g = { id: a.ids[u], flat: a[e][u], full: a[o][u] };
  if (!(c > 0)) return;
  const p = ((d.flat[0] - h.flat[0]) * (g.flat[0] - h.flat[0]) + (d.flat[1] - h.flat[1]) * (g.flat[1] - h.flat[1])) / (c * c);
  if (!(p > 0 && p < 1)) return;
  const x = $n(h.id, g.id);
  if (r.has(x)) return;
  const S = s.get(x) ?? [];
  if (S.length !== 2) return;
  const b = S[0] === t ? S[1] : S[0], M = n[b], m = M.ids.findIndex((_) => _ !== h.id && _ !== g.id);
  if (m < 0 || de(M.paper) || de(M.geo)) return;
  const w = { id: M.ids[m], flat: M[e][m], full: M[o][m] }, v = yn(h.full, g.full, d.full), E = yn(h.full, g.full, w.full);
  if (!(v * E < 0)) return;
  const k = Math.abs(v) / (Math.abs(v) + Math.abs(E));
  if (!(k > 0 && k < 1)) return;
  const y = {
    id: i,
    full: [h.full[0] + p * (g.full[0] - h.full[0]), h.full[1] + p * (g.full[1] - h.full[1])],
    flat: [d.flat[0] + k * (w.flat[0] - d.flat[0]), d.flat[1] + k * (w.flat[1] - d.flat[1])]
  }, T = (_, A, N) => {
    const C = { [e]: [_.flat, A.flat, N.flat], [o]: [_.full, A.full, N.full] };
    return { ids: [_.id, A.id, N.id], paper: C.paper, geo: C.geo };
  }, O = [T(y, h, d), T(y, d, g), T(y, g, w), T(y, w, h)], R = (_, A) => Math.sign(yn(_[A][0], _[A][1], _[A][2])), B = T(h, g, w);
  for (const _ of O)
    if (de(_.paper) || de(_.geo) || R(_, "paper") !== R(B, "paper") || R(_, "geo") !== R(B, "geo")) return;
  const I = { [e]: y.flat, [o]: y.full };
  return {
    neighbor: b,
    triangles: O,
    point: { id: i, paper: I.paper, geo: I.geo, edge: [h.id, g.id], anchor: d.id }
  };
}
const $o = (n) => typeof n == "string" && n.startsWith("b");
function Vo(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((f) => s.sign * ct(o[0], o[1], a[0], a[1], f[0], f[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function zo(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((g) => {
    const { a: p, b: x, c: S } = g.properties, b = [p.geom, x.geom, S.geom], [M, m, w] = g.geometry.coordinates[0], v = b.map(([T]) => T), E = b.map(([, T]) => T), k = Math.sign(ct(M[0], M[1], m[0], m[1], w[0], w[1])), y = Math.sign(ct(b[0][0], b[0][1], b[1][0], b[1][1], b[2][0], b[2][1]));
    return {
      ids: [p.index, x.index, S.index].map(String),
      g: b,
      sign: y,
      ratio: k * y,
      aux: [p.index, x.index, S.index].some($o),
      minx: Math.min(...v),
      maxx: Math.max(...v),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = s.map((g) => g.ratio), i = r.reduce((g, p) => g + p, 0) < 0 ? -1 : 1, o = (g, p) => g < p ? `${g}|${p}` : `${p}|${g}`, a = /* @__PURE__ */ new Map();
  s.forEach((g, p) => {
    for (let x = 0; x < 3; x++) {
      const S = o(g.ids[x], g.ids[(x + 1) % 3]), b = a.get(S);
      b ? b.push(p) : a.set(S, [p]);
    }
  });
  const f = ([g, p]) => o(String(e[g]), String(e[p])), c = /* @__PURE__ */ new Set();
  for (const g of t) for (const p of a.get(f(g)) ?? []) c.add(p);
  const l = (g) => s[g].aux || c.has(g), u = /* @__PURE__ */ new Set();
  if (s.forEach((g, p) => {
    l(p) && (r[p] === 0 || r[p] !== i) && u.add(p);
  }), gr(s, l, (g, p) => {
    Vo(s[g], s[p]) && (u.add(g), u.add(p));
  }), u.size === 0) return [];
  const h = t.filter((g) => (a.get(f(g)) ?? []).some((p) => u.has(p)));
  if (h.length > 0) return h;
  const d = /* @__PURE__ */ new Set();
  for (const g of u) for (const p of s[g].ids) p.startsWith("b") || d.add(p);
  return t.filter(
    ([g, p]) => d.has(String(e[g])) || d.has(String(e[p]))
  );
}
const te = 0, He = (n) => n + 1, Dt = 1, Pt = 2, Rs = 4, Bs = 1e-6, Uo = 0.2, Xo = 4, Mr = Math.sign(
  ve(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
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
function at(n, t) {
  return n < t ? n * Ps + t : t * Ps + n;
}
const qt = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Xe = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class qo {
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
        const f = at(i[a], i[(a + 1) % 3]), c = r.get(f);
        c ? c.push(o) : r.set(f, [o]);
      }
    });
    for (let i = 0; i < this.triangles.length; i++) {
      const o = this.triangles[i];
      if (t(o))
        for (let a = 0; a < 3; a++) {
          const f = o[a], c = o[(a + 1) % 3], l = o[(a + 2) % 3], u = at(f, c);
          if (s.has(u)) continue;
          const h = r.get(u);
          if (h.length !== 2) continue;
          const d = h[0] === i ? h[1] : h[0], g = this.triangles[d].find((S) => S !== f && S !== c), p = [
            [f, g, l],
            [g, c, l]
          ], x = e([o, this.triangles[d]], p, at(l, g));
          if (x) {
            for (const S of x) s.add(S);
            return this.triangles[i] = p[0], this.triangles[d] = p[1], !0;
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
      const f = at(i[a], i[(a + 1) % 3]), c = this.byEdge.get(f);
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
      const i = at(e[r], e[(r + 1) % 3]), o = this.byEdge.get(i);
      o.length === 1 ? this.byEdge.delete(i) : o.splice(o.indexOf(t), 1);
    }
    this.bad.delete(t);
    const s = this.forbiddenGroup(e[0], e[1], e[2]);
    s === te ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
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
    const r = at(t, e), i = (this.edgeFlags.get(r) ?? 0) & ~s;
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
        const f = o[a], c = o[(a + 1) % 3], l = this.byEdge.get(at(f, c));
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
    const s = (P) => ({
      ok: !1,
      reason: P
    });
    if (!e.unlimited && t.size > this.triangles.size * Uo)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const P of t) {
      const z = this.positive(P);
      if (!z) return s("notDisk");
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ft = this.byEdge.get(at(st, et));
        if (ft.length > 2) return s("notDisk");
        ft.length === 2 && t.has(ft[0]) && t.has(ft[1]) || ft.length === 1 && (r.has(st) || r.has(et)) || (ft.length === 1 && a++, i.push([st, et]), o.add(st).add(et));
      }
    }
    if (i.length < 3) return s("notDisk");
    const f = new Set(e.add ?? []);
    for (const P of t)
      for (const z of this.triangles.get(P))
        !o.has(z) && !r.has(z) && f.add(z);
    for (const P of r) {
      if (o.has(P)) return s("notDisk");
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
        if (!Cs(l.map((z) => c(z)[P])))
          return s("boundary");
    }
    const u = [...o, ...f], h = new Map(u.map((P, z) => [P, z])), d = /* @__PURE__ */ new Set(), g = [];
    for (const [P, z] of i)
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
        d.has(ft) || (S.add(ft), (this.edgeFlags.get(ft) ?? 0) & (Dt | Pt) && (r.has(st) || r.has(et) || b.has(ft) || x.set(ft, [st, et])));
      }
    }
    for (const [P, z] of e.constrain ?? []) {
      if (!h.has(P) || !h.has(z)) return s("constraint");
      const j = at(P, z);
      !d.has(j) && !p.has(j) && x.set(j, [P, z]);
    }
    for (const [P, z] of x.values())
      g.push([h.get(P), h.get(z)]);
    let M;
    const m = [];
    try {
      const P = tn.from(u.map((st) => c(st).forw));
      if (P.triangles.length === 0) return s("constraint");
      let z = new re(P, g);
      const j = (e.soft ?? []).filter(
        ([st, et]) => h.has(st) && h.has(et) && !d.has(at(st, et)) && !p.has(at(st, et)) && !x.has(at(st, et))
      );
      if (j.length > 0) {
        const st = z.snapshot();
        for (const et of j)
          try {
            z.constrainOne(h.get(et[0]), h.get(et[1])), m.push([et[0], et[1], et[2]]);
          } catch {
            z = re.restore(st), z.constrainAll(
              m.map(([ft, Mt]) => [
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
    const { triangles: w, halfedges: v } = M, E = w.length / 3, k = (P) => c(u[P]).forw;
    let y = 0, T = 0;
    for (let P = 0; P < E; P++) {
      const z = k(w[P * 3]), j = k(w[P * 3 + 1]), st = k(w[P * 3 + 2]), et = Xe(z, j, st);
      if (et > T) {
        const ft = qt(z, j, st);
        ft !== 0 && (T = et, y = ft);
      }
    }
    if (y === 0) return s("count");
    const O = /* @__PURE__ */ new Map();
    for (let P = 0; P < w.length; P++)
      O.set(w[P] * u.length + w[Ct(P)], P);
    const R = /* @__PURE__ */ new Set();
    for (const [P, z] of i) {
      const j = h.get(P), st = h.get(z), et = O.get(
        y > 0 ? j * u.length + st : st * u.length + j
      );
      if (et === void 0) return s("pointOutside");
      R.add(et);
    }
    const B = (P) => p.size > 0 && p.has(at(u[w[P]], u[w[Ct(P)]])), I = /* @__PURE__ */ new Set(), _ = [];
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
    ]), D = new qo(A), L = (P) => qt(c(P[0]).forw, c(P[1]).forw, c(P[2]).forw) === this.forwSign && this.okNew(P[0], P[1], P[2], c), $ = (P) => this.forbiddenGroup(P[0], P[1], P[2]) !== void 0, q = e.allowBad || e.forwOnly, U = e.forwOnly ? 0 : D.repair(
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
    let H = 0;
    if (X() > Y && (H = D.repair(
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
      const z = (this.edgeFlags.get(P) ?? 0) & ~Rs;
      z && this.byEdge.has(P) ? this.edgeFlags.set(P, z) : this.edgeFlags.delete(P);
    }
    for (const [P, z] of e.release ?? [])
      !r.has(P) && !r.has(z) && this.clearFlag(P, z, Dt);
    for (const [P, z, j] of e.constrain ?? [])
      j && this.setFlag(P, z, j);
    for (const [P, z, j] of m)
      j && this.hasEdge(P, z) && this.setFlag(P, z, j);
    for (const P of G)
      this.byEdge.has(P) && this.edgeFlags.set(P, (this.edgeFlags.get(P) ?? 0) | Rs);
    for (const P of r) this.dropVertex(P);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const K = new Set(Q), J = new Set(Z);
    let ot = 0;
    return e.noPolish || (ot = this.polish(
      i,
      Xo * i.length,
      K,
      J,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...K],
      added: [...J],
      soft: m.map(([P, z]) => [P, z]),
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
    const o = this.byEdge.get(at(t, e));
    if (!o || o.length !== 2) return;
    const a = this.positive(o[0]);
    if (!a) return;
    const f = a.findIndex(
      (S, b) => (S === t || S === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), c = a[f], l = a[(f + 1) % 3], u = a[(f + 2) % 3], h = this.triangles.get(o[1]).find((S) => S !== t && S !== e), d = [
      [c, h, u],
      [h, l, u]
    ], g = this.vertexAt;
    for (const [S, b, M] of d)
      if (qt(g(S).forw, g(b).forw, g(M).forw) <= 0 || !i && !this.okNew(S, b, M)) return;
    const p = (S) => S.filter(([b, M, m]) => this.forbiddenGroup(b, M, m) !== void 0).length, x = o.map((S) => this.triangles.get(S));
    if (!(p(d) > p(x))) {
      for (const S of [...o])
        this.removeTriangle(S), r?.has(S) ? r.delete(S) : s?.add(S);
      for (const [S, b, M] of d) {
        const m = this.forwSign > 0 ? this.addTriangle(S, b, M) : this.addTriangle(S, M, b);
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
  polish(t, e, s, r, i = !1) {
    const o = [...t];
    let a = 0;
    for (let f = 0; f < o.length && f < e; f++) {
      const [c, l] = o[f], u = at(c, l);
      if ((this.edgeFlags.get(u) ?? 0) !== 0) continue;
      const h = this.byEdge.get(u);
      if (!h || h.length !== 2) continue;
      const d = this.positive(h[0]);
      if (!d) continue;
      const g = this.triangles.get(h[1]).find((m) => m !== c && m !== l), [p, x, S, b] = [...d, g].map((m) => this.vertices.get(m).forw);
      if (ve(p[0], p[1], x[0], x[1], S[0], S[1], b[0], b[1]) * Mr <= 0)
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
            if (!((this.edgeFlags.get(at(a, f)) ?? 0) & Dt) && this.flipEdge(a, f)) {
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
    let e = 0, s = 0, r = 0, i = !0;
    const o = /* @__PURE__ */ new Map();
    for (const [h, [d, g, p]] of this.triangles) {
      this.ok(d, g, p) || t.push(h);
      const x = this.forbiddenGroup(d, g, p);
      x === te ? e++ : x !== void 0 && s++, r += Xe(
        this.vertices.get(d).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [S, b] of [
        [d, g],
        [g, p],
        [p, d]
      ]) {
        const M = at(S, b);
        o.set(M, (o.get(M) ?? 0) + 1), this.byEdge.get(M)?.includes(h) || (i = !1), this.byVertex.get(S)?.has(h) || (i = !1);
      }
    }
    let a = 0;
    for (const [h, d] of o)
      d > 2 && a++, this.byEdge.get(h)?.length !== d && (i = !1);
    o.size !== this.byEdge.size && (i = !1);
    let f = 0, c = 0;
    for (const [h, d] of this.byVertex)
      this.vertices.has(h) || (i = !1), d.size === 0 && c++, f += d.size;
    let l = 0;
    for (const [, h] of this.byEdge) {
      if (h.length !== 2) continue;
      const d = this.triangles.get(h[0]), g = this.triangles.get(h[1]), p = d.filter((w) => g.includes(w)), x = d.find((w) => !g.includes(w)), S = g.find((w) => !d.includes(w));
      if (p.length !== 2 || x === void 0 || S === void 0) {
        l++;
        continue;
      }
      const [b, M] = p.map((w) => this.vertices.get(w).forw);
      qt(b, M, this.vertices.get(x).forw) * qt(b, M, this.vertices.get(S).forw) !== -1 && l++;
    }
    f !== this.triangles.size * 3 && (i = !1);
    let u = 0;
    for (const [h, d] of this.edgeFlags)
      d & Dt && !this.byEdge.has(h) && u++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((h) => this.bad.has(h)),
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
const Ds = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function xn(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Map();
  for (const d of n) {
    const { index: g, geom: p } = d.properties.target;
    i.set(g, { forw: d.geometry.coordinates, bakw: p });
  }
  let o = 0, a = 0;
  for (const d of t.features) {
    const { a: g, b: p, c: x } = d.properties, [S, b, M] = [g, p, x].map(({ index: w }) => i.get(w));
    if (!S || !b || !M) return;
    const m = Ds(S.forw, b.forw, M.forw);
    a += m, o += m * Ds(S.bakw, b.bakw, M.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const f = new en(r, a < 0 ? -1 : 1), c = { mesh: f, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), u = n.map(() => []);
  let h = 1;
  for (const [d, g] of e)
    d < s && u[d].push(h), u[g].push(h), g < s && h++;
  n.forEach((d, g) => {
    const { index: p, geom: x } = d.properties.target, S = typeof p == "string" && p.startsWith("b"), b = f.addVertex(
      S ? { kind: "boundary", order: c.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      d.geometry.coordinates,
      x,
      S ? [te] : u[g]
    );
    l.set(p, b), c.indexOf.set(b, p), (S ? c.ring : c.interior).push(b);
  });
  for (const d of t.features) {
    const { a: g, b: p, c: x } = d.properties;
    f.addTriangle(l.get(g.index), l.get(p.index), l.get(x.index));
  }
  for (const [d, g] of e)
    f.setFlag(c.interior[d], c.interior[g], Dt);
  return f.boundarySimple = f.computeBoundarySimple(), c;
}
function Yo(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function jo(n) {
  return kr(n, n.mesh.triangles.values());
}
function kr(n, t) {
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
function Sr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let p = 0; p < s; p++)
    if (e.byEdge.get(at(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
    let x = 0;
    for (const S of e.byVertex.get(p)) {
      const b = e.triangles.get(S);
      for (let M = 0; M < 3; M++) {
        const m = b[M], w = b[(M + 1) % 3];
        (m === p || w === p) && e.byEdge.get(at(m, w)).length === 1 && x++;
      }
    }
    if (x !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of n.ring)
    for (const x of e.byVertex.get(p)) r.add(x);
  const i = (t.addPoints ?? []).map(({ index: p, forw: x, bakw: S }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, x, S)
  })), o = t.vertices.map(
    ({ forw: p, bakw: x }, S) => e.addVertex({ kind: "boundary", order: S }, p, x, [te])
  ), a = [...n.interior, ...i.map(({ vertex: p }) => p)], f = new Set(t.edit?.remove ?? []), c = [];
  for (const [p, x] of e.edgeFlags)
    x & Pt && c.push([p, x]);
  for (const [p, x] of c)
    x & ~Pt ? e.edgeFlags.set(p, x & ~Pt) : e.edgeFlags.delete(p);
  const l = [], u = [];
  for (const [p, x] of t.hull) {
    const S = a[p], b = a[x];
    if (S === void 0 || b === void 0 || f.has(S) || f.has(b)) continue;
    l.push([S, b]);
    const M = e.byEdge.get(at(S, b));
    M && !M.every((m) => r.has(m)) ? e.setFlag(S, b, Pt) : u.push([S, b, Pt]);
  }
  const h = e.replace(r, {
    ...t.edit,
    remove: [...n.ring, ...t.edit?.remove ?? []],
    add: [...o, ...i.map(({ vertex: p }) => p), ...t.edit?.add ?? []],
    outerRing: o,
    replacesWholeBoundary: !0,
    soft: u,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!h.ok) {
    for (const p of [...o].reverse()) e.dropVertex(p);
    for (const { vertex: p } of [...i].reverse()) e.dropVertex(p);
    for (const [p, x] of e.edgeFlags)
      x & Pt && (x & ~Pt ? e.edgeFlags.set(p, x & ~Pt) : e.edgeFlags.delete(p));
    for (const [p, x] of c) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | x);
    return h;
  }
  for (const p of n.ring) n.indexOf.delete(p);
  o.forEach((p, x) => n.indexOf.set(p, `b${x}`));
  for (const { index: p, vertex: x } of i) n.indexOf.set(x, p);
  n.ring = o, n.interior = a;
  const d = new Map(a.map((p, x) => [p, x])), g = [];
  for (const [p, x] of l)
    e.hasEdge(p, x) && (e.setFlag(p, x, Pt), g.push([d.get(p), d.get(x)]));
  return { ok: !0, applied: g, removed: h.removed, added: h.added };
}
function Wo(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const Go = 1e3, Ls = [5, 5, 12], Ko = 32, $s = 15e4, Ho = 1e3, Qo = 1e-7, Tn = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Jo(n, t, e, s) {
  const r = n < t ? n : t, i = n < t ? t : n;
  let o = Math.imul(r + 1, 2654435761) ^ Math.imul(i + 1, 2246822507) ^ Math.imul(e + 1, 3266489909) ^ Math.imul(s + 1, 668265263);
  return o ^= o >>> 15, o = Math.imul(o, 739982445), o ^= o >>> 12, o = Math.imul(o, 695872825), o ^= o >>> 15, o >>> 0;
}
function Er(n) {
  const [t, e, s] = [...n].sort((r, i) => r - i);
  return `${t},${e},${s}`;
}
function Vs(n, t, e) {
  const s = (r, i, o) => {
    const a = i[0] - r[0], f = i[1] - r[1], c = o[0] - r[0], l = o[1] - r[1], u = (a * a + f * f) * (c * c + l * l);
    return u > 0 ? Math.abs(a * l - f * c) / Math.sqrt(u) : 0;
  };
  return Math.min(s(n, t, e), s(t, e, n), s(e, n, t));
}
function Zo(n) {
  const { triangles: t, byEdge: e, byVertex: s, vertexAt: r } = n, i = (l) => {
    const [u, h, d] = l.map(r);
    return Math.min(Vs(u.forw, h.forw, d.forw), Vs(u.bakw, h.bakw, d.bakw));
  }, o = /* @__PURE__ */ new Set();
  for (const [l, u] of t) n.original.has(Er(u)) || o.add(l);
  const a = /* @__PURE__ */ new Map(), f = (l, u) => {
    const h = t.get(l), d = h[u], g = h[(u + 1) % 3], p = h[(u + 2) % 3], x = at(d, g);
    a.delete(x);
    const S = e.get(x);
    if (S.length !== 2 || n.required(x)) return;
    const b = S[0] === l ? S[1] : S[0];
    if (!o.has(l) && !o.has(b)) return;
    const M = t.get(b), m = M.find((E) => E !== d && E !== g);
    if (e.has(at(p, m))) return;
    const w = [
      [d, m, p],
      [m, g, p]
    ];
    if (n.forbidden(w[0]) || n.forbidden(w[1]) || !n.good(w[0]) || !n.good(w[1])) return;
    const v = Math.min(i(h), i(M));
    Math.min(i(w[0]), i(w[1])) > v * (1 + Qo) && a.set(x, { key: x, first: l, second: b, now: v, after: w });
  };
  for (const l of o) for (let u = 0; u < 3; u++) f(l, u);
  let c = 0;
  for (; c < Ho; c++) {
    let l;
    for (const p of a.values())
      (!l || p.now < l.now || p.now === l.now && p.key < l.key) && (l = p);
    if (!l) break;
    const [u, h] = t.get(l.first).filter((p) => t.get(l.second).includes(p)), d = /* @__PURE__ */ new Set([...t.get(l.first), ...t.get(l.second)]);
    n.remove(l.first), n.remove(l.second), o.delete(l.first), o.delete(l.second), a.delete(at(u, h));
    for (const p of l.after) o.add(n.add(p));
    const g = /* @__PURE__ */ new Set();
    for (const p of d) for (const x of s.get(p)) g.add(x);
    for (const p of g) for (let x = 0; x < 3; x++) f(p, x);
  }
  return c;
}
function ta(n) {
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
          const M = b.indexOf(u);
          if (b[(M + 1) % 3] !== l) return;
          continue;
        }
        e.set(d, S), r.push(d);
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
function ea(n, t, e = !0) {
  if (!n.boundarySimple) return;
  const s = ta(n);
  if (!s) return;
  const r = (h) => n.vertices.get(h), i = /* @__PURE__ */ new Map();
  for (const [h, d] of n.vertices) i.set(h, d.groups.includes(te));
  const o = (h) => [h[0], h[1]], a = /* @__PURE__ */ new Map(), f = (h) => {
    const d = Math.min(h[0], h[1], h[2]), g = h.indexOf(d), p = `${h[g]},${h[(g + 1) % 3]},${h[(g + 2) % 3]}`, x = a.get(p);
    if (x !== void 0) return x;
    const S = r(h[0]), b = r(h[1]), M = r(h[2]), m = Tn(S.forw, b.forw, M.forw), w = m === n.forwSign && m * Tn(S.bakw, b.bakw, M.bakw) === n.sigma && !(i.get(h[0]) && i.get(h[1]) && i.get(h[2])) && !t([o(S.forw), o(b.forw), o(M.forw)]) && !t([o(S.bakw), o(b.bakw), o(M.bakw)]);
    return a.set(p, w), w;
  }, c = (h) => {
    const d = n.forbiddenGroup(h[0], h[1], h[2]);
    return d !== void 0 && d !== te;
  }, l = s.reduce((h, d) => h + (f(d) ? 0 : 1), 0);
  if (l === 0 || l > Ko) return;
  let u = 0;
  for (let h = 0; h < Ls.length && u < $s; h++) {
    const d = Ls[h], g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set();
    let b = 0;
    const M = (k) => {
      const y = b++;
      g.set(y, k);
      for (let T = 0; T < 3; T++) {
        const O = at(k[T], k[(T + 1) % 3]), R = p.get(O);
        R ? R.push(y) : p.set(O, [y]);
        let B = x.get(k[T]);
        B || x.set(k[T], B = /* @__PURE__ */ new Set()), B.add(y);
      }
      return f(k) || S.add(y), y;
    }, m = (k) => {
      const y = g.get(k);
      g.delete(k);
      for (let T = 0; T < 3; T++) {
        const O = at(y[T], y[(T + 1) % 3]), R = p.get(O);
        R.length === 1 ? p.delete(O) : R.splice(R.indexOf(k), 1), x.get(y[T]).delete(k);
      }
      S.delete(k);
    };
    for (const k of s) M([...k]);
    const w = /* @__PURE__ */ new Map();
    let v = S.size, E = 0;
    for (let k = 0; k < Go && S.size > 0 && u < $s; k++) {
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
          if (V.length !== 2 || (n.edgeFlags.get(C) ?? 0) & Dt) continue;
          const F = V[0] === R ? V[1] : V[0], D = g.get(F), L = D.find((G) => G !== _ && G !== A), $ = at(N, L);
          if (p.has($)) continue;
          const q = [
            [_, L, N],
            [L, A, N]
          ];
          if ((c(q[0]) ? 1 : 0) + (c(q[1]) ? 1 : 0) - (c(B) ? 1 : 0) - (c(D) ? 1 : 0) > 0) continue;
          const Y = (f(q[0]) ? 0 : 1) + (f(q[1]) ? 0 : 1) - (S.has(R) ? 1 : 0) - (S.has(F) ? 1 : 0);
          if ((w.get($) ?? 0) > k && S.size + Y >= v) continue;
          const X = Jo(_, A, k, h);
          (!O || Y < O.delta || Y === O.delta && X < O.order) && (O = { delta: Y, order: X, first: R, second: F, after: q, key: C });
        }
      }
      if (!O) break;
      m(O.first), m(O.second), M(O.after[0]), M(O.after[1]), E++, w.set(O.key, k + d), S.size < v && (v = S.size);
    }
    if (S.size === 0) {
      const k = e ? Zo({
        triangles: g,
        byEdge: p,
        byVertex: x,
        add: M,
        remove: m,
        good: f,
        forbidden: c,
        vertexAt: r,
        required: (y) => ((n.edgeFlags.get(y) ?? 0) & Dt) !== 0,
        original: new Set(s.map(Er))
      }) : 0;
      return { triangles: [...g.values()], flips: E, round: h, smoothed: k };
    }
  }
}
const na = 4, Fn = 32, sa = 1, ra = 1, ia = 0.4, _r = 4, oa = 1e-4, Vn = 0.25, Ar = 0.01, Zt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function Mn(n, t, e) {
  const s = t.filter((c) => !String(c.properties.target.index).startsWith("b")).map((c) => ({
    id: c.properties.target.index,
    paper: c.geometry.coordinates,
    geo: c.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = n.features.map((c) => {
    const { a: l, b: u, c: h } = c.properties, [d, g, p] = c.geometry.coordinates[0];
    r.add(Zt(l.index, u.index)), r.add(Zt(l.index, h.index)), r.add(Zt(u.index, h.index));
    const x = Math.sign(ct(d[0], d[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(l.geom[0], l.geom[1], u.geom[0], u.geom[1], h.geom[0], h.geom[1]));
    return x > 0 ? i++ : x < 0 && o++, {
      ids: [String(l.index), String(u.index), String(h.index)],
      paper: [d, g, p],
      geo: [l.geom, u.geom, h.geom],
      sign: x
    };
  }), f = e.filter(([c, l]) => !r.has(Zt(s[c].id, s[l].id)));
  return { points: s, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: f };
}
function zn(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function Ir(n, [t, e], { lambda: s = Vn, epsilon: r = oa } = {}) {
  const { points: i, majority: o } = n, a = i[t], f = i[e], c = i.reduce((A, N) => A + N.paper[0], 0) / i.length, l = i.reduce((A, N) => A + N.paper[1], 0) / i.length, u = Math.sign(ct(a.paper[0], a.paper[1], f.paper[0], f.paper[1], c, l));
  if (u === 0) return;
  const h = u * o, d = [f.paper[0] - a.paper[0], f.paper[1] - a.paper[1]], g = [f.geo[0] - a.geo[0], f.geo[1] - a.geo[1]], p = Math.hypot(d[0], d[1]), x = Math.hypot(g[0], g[1]);
  if (!(p > 0 && x > 0)) return;
  const S = [];
  for (const A of i) {
    if (A === a || A === f) continue;
    const N = ct(a.geo[0], a.geo[1], f.geo[0], f.geo[1], A.geo[0], A.geo[1]);
    if (N * h >= 0) continue;
    const C = ((A.geo[0] - a.geo[0]) * g[0] + (A.geo[1] - a.geo[1]) * g[1]) / (x * x), V = ((A.paper[0] - a.paper[0]) * d[0] + (A.paper[1] - a.paper[1]) * d[1]) / (p * p);
    C > 0 && C < 1 && V > 0 && V < 1 && S.push({ id: A.id, u: C, t: V, d: Math.abs(N) / x });
  }
  const b = S.length > 0;
  b || S.push({ u: 0.5, t: 0.5, d: 0 });
  const M = S.reduce((A, N) => N.d > A.d ? N : A);
  let m = 0;
  for (const A of S)
    m = Math.max(m, A.u <= M.u ? A.d * M.u / A.u : A.d * (1 - M.u) / (1 - A.u));
  m *= 1 + s;
  const w = [-d[1] / p * u, d[0] / p * u], v = [-g[1] / x * h, g[0] / x * h], E = (A) => [
    a.paper[0] + A * d[0] + r * p * w[0],
    a.paper[1] + A * d[1] + r * p * w[1]
  ], k = (A, N, C, V) => ({
    paper: E(A),
    foot: [a.geo[0] + N * g[0], a.geo[1] + N * g[1]],
    normal: v,
    height: C,
    chord: x,
    protrusion: M.d,
    ...V === void 0 ? {} : { anchor: V }
  }), y = [k(M.t, M.u, m, b ? M.id : void 0)], T = [...S].sort((A, N) => A.u - N.u), O = [{ u: 0, d: 0 }], R = (A, N, C) => (N.u - A.u) * (C.d - A.d) - (N.d - A.d) * (C.u - A.u);
  for (const A of [...T, { u: 1, d: 0 }]) {
    for (; O.length >= 2 && R(O[O.length - 2], O[O.length - 1], A) >= 0; ) O.pop();
    O.push(A);
  }
  const B = s * M.d, I = [];
  let _ = 0;
  for (const A of O.slice(1, -1))
    A.t === void 0 || !(A.t > _) || (_ = A.t, I.push(k(A.t, A.u, A.d + B, b ? A.id : void 0)));
  return {
    edge: [a.id, f.id],
    variants: b && I.length > 1 ? [y, I] : [y]
  };
}
function aa(n, t, e, { lambda: s = Vn, mu: r = Ar, maxIterations: i = _r } = {}) {
  let o = n.map((a, f) => ({ ray: { ...a }, index: f }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const f = e(o.map(({ ray: u }) => [u.paper, zn(u)]));
    if (!f) return;
    let c = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [u, { ray: h }] of o.entries()) {
      const d = `e${t + u}`;
      let g = -1 / 0, p = 1 / 0, x = 0;
      for (const m of f.triangles) {
        const w = m.ids.indexOf(d);
        if (w < 0) continue;
        m.sign !== f.majority && x++;
        const v = m.geo[(w + 1) % 3], E = m.geo[(w + 2) % 3], k = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), y = ct(h.foot[0], h.foot[1], v[0], v[1], E[0], E[1]), T = ct(h.foot[0] + h.normal[0], h.foot[1] + h.normal[1], v[0], v[1], E[0], E[1]) - y, O = k * f.majority;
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
      const S = Math.min(Math.max(s * Math.max(g, h.protrusion), r * h.chord), (p - g) / 2), b = Math.max(g, 0) + S, M = Math.abs(b - h.height) > 1e-9 * h.chord;
      (x > 0 || M) && (M && (c = !0), h.height = b);
    }
    if (l.size > 0 && (o = o.filter((u, h) => !l.has(h)), c = !0), !c) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function ca(n, t) {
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
function fa(n, t) {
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
  const a = /* @__PURE__ */ new Set(), f = sa * n.baseCost;
  e.budget = f;
  const c = n.buildCost();
  let l = 0;
  const u = () => l * ia + n.buildCost() - c, h = () => u() >= f;
  let d = !1;
  const g = () => {
    const m = Math.ceil(f - u()), w = d && m < Math.ceil(f);
    return d = !1, !w || e.extraBuilds >= ra ? h() ? 0 : Math.max(1, m) : (e.extraBuilds++, Math.max(1, Math.ceil(f)));
  }, p = (m) => {
    if (!h())
      return e.builds++, l++, n.measure(m);
  }, x = (m) => [m.paper, zn(m)], S = (m, w, v) => {
    const E = aa(
      m.map(({ ray: k }) => k),
      w,
      (k) => p([...s, ...k]),
      { maxIterations: v }
    );
    return E?.rays.map((k, y) => ({ ray: k, edge: m[E.kept[y]].edge }));
  }, b = (m, w) => m.length === w.length && m.every(({ ray: v }, E) => Math.abs(v.height - w[E].ray.height) <= 1e-9 * v.chord), M = (m) => {
    if (m.length === 0 || s.length + m.length > Fn) return !1;
    const w = n.edgeBase + s.length;
    let v = S(m, w, 1), E = !1;
    for (; v && v.length > 0; ) {
      const k = g();
      if (k === 0) break;
      const y = [...s, ...v.map(({ ray: _ }) => x(_))];
      e.builds++;
      const T = n.build(y, k), O = T && "result" in T ? T : void 0, R = O ? ca(O.analysis, w) : void 0;
      if (O && R.size === 0)
        return r = r.concat(
          v.map(({ ray: _, edge: A }, N) => ({
            node: w + N,
            kind: "hullEdge",
            edge: A,
            ..._.anchor === void 0 ? {} : { anchor: _.anchor }
          }))
        ), s = y, i = O, o = n.snapshot(), !0;
      if (n.restore(o), O && R.size < v.length) {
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
      const I = S(v, w, _r);
      if (!I || b(I, v)) return !1;
      v = I;
    }
    return !1;
  };
  for (let m = 1; m <= na && !h(); m++) {
    const { analysis: w } = i, v = [];
    for (const k of w.dropped) {
      const y = k.map((O) => w.points[O].paper.join(",")).join("|");
      if (a.has(y) || (a.add(y), s.length + v.length + 1 > Fn)) continue;
      const T = Ir(w, k);
      T && v.push(T);
    }
    if (v.length === 0) break;
    e.rounds = m;
    const E = (k, y) => y.map((T) => ({ ray: T, edge: k.edge }));
    if (M(v.flatMap((k) => E(k, k.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const k of v)
      for (const [y, T] of k.variants.entries()) {
        if (h()) break;
        if (M(E(k, T))) {
          e.perEdge++, y > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(o), e.cost = u(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const la = 32, ua = 64, ha = 1e-3, da = 1e9, ga = Math.sign(ve(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1));
function pa(n, t, e, s) {
  const r = t.length, i = t.map((B) => ({
    id: B.properties.target.index,
    paper: B.geometry.coordinates,
    geo: B.properties.target.geom
  }));
  let o;
  const a = (B) => typeof B == "number" && i[B]?.id === B ? B : (o || (o = /* @__PURE__ */ new Map(), i.forEach((I, _) => o.set(I.id, _))), o.get(B)), f = n.features.length, c = new Int32Array(f * 3), l = new Int8Array(f), u = new Int8Array(f);
  let h = 0, d = 0;
  for (let B = 0; B < f; B++) {
    const { a: I, b: _, c: A } = n.features[B].properties, N = a(I.index), C = a(_.index), V = a(A.index);
    if (N === void 0 || C === void 0 || V === void 0) return { pairs: [], records: [], flips: 0 };
    c[B * 3] = N, c[B * 3 + 1] = C, c[B * 3 + 2] = V;
    const F = i[N], D = i[C], L = i[V];
    l[B] = Math.sign(ct(F.paper[0], F.paper[1], D.paper[0], D.paper[1], L.paper[0], L.paper[1])), u[B] = l[B] * Math.sign(ct(F.geo[0], F.geo[1], D.geo[0], D.geo[1], L.geo[0], L.geo[1])), u[B] > 0 ? h++ : u[B] < 0 && d++;
  }
  const g = h >= d ? 1 : -1, p = f - (g > 0 ? h : d), x = { pairs: [], records: [], flips: p };
  if (p === 0) return x;
  const S = new Int32Array(r + 1);
  for (let B = 0; B < c.length; B++) S[c[B] + 1]++;
  for (let B = 0; B < r; B++) S[B + 1] += S[B];
  const b = new Int32Array(c.length), M = S.slice(0, r);
  for (let B = 0; B < c.length; B++) b[M[c[B]]++] = Math.floor(B / 3);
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
  const k = ma(i, c, l, u, g, E), y = new Uint8Array(f), T = new Int32Array(f);
  let O = 0, R = 0;
  for (let B = 0; B < E.length; B++) {
    if (!k[B]) continue;
    if (x.pairs.length >= Fn || R >= la) break;
    const I = E[B], _ = Math.floor(I / 3), A = I % 3, N = c[I], C = c[_ * 3 + (A + 1) % 3];
    if (v(N, C)) continue;
    R++;
    const V = Ir({ points: i, majority: g }, [N, C]), F = V?.variants[0][0];
    if (F?.anchor === void 0) continue;
    const [D, L] = F.paper, $ = (Q) => {
      const Z = i[c[Q * 3]].paper, K = i[c[Q * 3 + 1]].paper, J = i[c[Q * 3 + 2]].paper;
      return Math.sign(ve(Z[0], Z[1], K[0], K[1], J[0], J[1], D, L)) * l[Q] === ga;
    };
    if (!$(_)) continue;
    const q = [_];
    T[_] = ++O;
    let U = -1 / 0, Y = 1 / 0, X = !1, G = !0;
    for (let Q = 0; Q < q.length && G; Q++) {
      const Z = q[Q];
      y[Z] && (G = !1), u[Z] !== g && (X = !0);
      for (let K = 0; K < 3 && G; K++) {
        const J = c[Z * 3 + K], ot = c[Z * 3 + (K + 1) % 3], P = m(Z, J, ot);
        if (P < 0 && Z === _ && K === A) continue;
        if (P >= 0 && !v(J, ot)) {
          if (T[P] === O) continue;
          if ($(P)) {
            T[P] = O, q.push(P);
            continue;
          }
        }
        const z = i[J], j = i[ot], st = Math.sign(ct(z.paper[0], z.paper[1], j.paper[0], j.paper[1], D, L));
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
        const kt = -et / ft;
        ft * Mt > 0 ? U = Math.max(U, kt) : Y = Math.min(Y, kt);
      }
    }
    if (!G || !X || !(U < Y)) continue;
    const H = Math.min(
      Math.max(Vn * Math.max(U, F.protrusion), Ar * F.chord),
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
function ma(n, t, e, s, r, i) {
  const o = new Uint8Array(i.length), a = new Float64Array(i.length * 5);
  for (let c = 0; c < i.length; c++) {
    const l = Math.floor(i[c] / 3), u = n[t[i[c]]].paper, h = n[t[l * 3 + (i[c] + 1) % 3]].paper;
    a.set([u[0], u[1], h[0] - u[0], h[1] - u[1], Math.hypot(h[0] - u[0], h[1] - u[1])], c * 5);
  }
  let f = ua * n.length;
  for (let c = 0; c < e.length && f > 0; c++) {
    if (s[c] === r || e[c] === 0) continue;
    f -= i.length;
    const l = n[t[c * 3]].paper, u = n[t[c * 3 + 1]].paper, h = n[t[c * 3 + 2]].paper, d = u[0] - l[0], g = u[1] - l[1], p = h[0] - l[0], x = h[1] - l[1], S = 2 * (d * x - g * p), b = l[0] + (x * (d * d + g * g) - g * (p * p + x * x)) / S, M = l[1] + (d * (p * p + x * x) - p * (d * d + g * g)) / S, m = Math.hypot(b - l[0], M - l[1]);
    for (let w = 0; w < i.length; w++) {
      if (o[w]) continue;
      const v = a[w * 5 + 4];
      if (!(m < da * v)) {
        o[w] = 1;
        continue;
      }
      const E = a[w * 5 + 2], k = a[w * 5 + 3], y = b - a[w * 5], T = M - a[w * 5 + 1], O = Math.min(1, Math.max(0, (y * E + T * k) / (v * v)));
      Math.hypot(y - O * E, T - O * k) <= m + ha * v && (o[w] = 1);
    }
  }
  return o;
}
function kn(n) {
  let t = 0, e = 0;
  for (const s of n.features) {
    const { a: r, b: i, c: o } = s.properties, [a, f, c] = s.geometry.coordinates[0], l = Math.sign(ct(a[0], a[1], f[0], f[1], c[0], c[1])) * Math.sign(ct(r.geom[0], r.geom[1], i.geom[0], i.geom[1], o.geom[0], o.geom[1]));
    l > 0 ? t++ : l < 0 && e++;
  }
  return n.features.length - Math.max(t, e);
}
const On = new Float64Array(1), wa = new BigUint64Array(On.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (On[0] = n, wa[0] += n > 0 ? 1n : -1n, On[0]);
}
function Ft(n) {
  return -ht(-n);
}
const zs = (() => {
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
function va(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const f of [n[0], n[e]])
    for (const c of [0, 1]) {
      const l = Sn(f[c]);
      r = ht(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const i = Ft(1 - ht(4 * t * zs)), o = ht(ht(s + r) / i), a = ht(ht(t * zs) * o);
  return {
    e: n.map((f) => [
      ht(Sn(f[0]) + a),
      ht(Sn(f[1]) + a)
    ]),
    Cplus: o
  };
}
function ba(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function Us(n, t = 2) {
  const { e } = va(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= s; g++) {
    const p = Qe(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), x = Qe(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), S = xt.absLo(p), b = xt.absHi(p), M = xt.absLo(x), m = xt.absHi(x), w = Math.max(0, Ft(Math.sqrt(Ft(Ft(S * S) + Ft(M * M))))), v = ht(Math.sqrt(ht(ht(b * b) + ht(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], f = [0];
  for (let g = 1; g <= s; g++)
    a.push(Ft(a[g - 1] + r[g])), f.push(ht(f[g - 1] + i[g]));
  const c = new Array(s + 1).fill(0), l = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    c[g] = Ft(c[g + 1] + r[g + 1]), l[g] = ht(l[g + 1] + i[g + 1]);
  const u = ba(n), h = [], d = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      h.push([0, 0]), d.push(0);
      continue;
    }
    if (g === s) {
      h.push([1, 1]), d.push(0);
      continue;
    }
    const p = Math.max(0, Ft(a[g] / ht(a[g] + l[g]))), x = Math.min(1, ht(f[g] / Ft(f[g] + c[g])));
    h.push([p, x]), d.push(ht(Math.max(Math.abs(u[g] - p), Math.abs(u[g] - x))));
  }
  for (let g = 1; g <= s; g++) u[g] > u[g - 1] || (o = !1);
  return { I: h, E: d, r: u, e, ok: o };
}
const qe = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Xs = (n) => [n[0], [-n[1][1], -n[1][0]]];
function ya(n, t, e, s) {
  const r = n.length - 1, i = (h, d, g, p) => [
    Qe(h[g][0], h[p][0], d[g][0], d[p][0]),
    Qe(h[g][1], h[p][1], d[g][1], d[p][1])
  ];
  let o = 0, a = -1;
  for (let h = 1; h <= r; h++) {
    const d = Math.hypot(n[h][0] - n[0][0], n[h][1] - n[0][1]);
    d > a && (a = d, o = h);
  }
  if (!(a > 0)) return !1;
  const f = i(n, e, o, 0), c = i(t, s, o, 0);
  if (xt.has0(f[0]) && xt.has0(f[1])) return !1;
  let l = !0, u = !0;
  for (let h = 1; h <= r; h++) {
    const d = i(t, s, h, 0), g = i(n, e, h, 0), p = qe(d, f), x = qe(g, c);
    xt.has0(xt.sub(p[0], x[0])) && xt.has0(xt.sub(p[1], x[1])) || (l = !1);
    const S = qe(d, Xs(f)), b = qe(Xs(g), c);
    if (xt.has0(xt.sub(S[0], b[0])) && xt.has0(xt.sub(S[1], b[1])) || (u = !1), !l && !u) return !1;
  }
  return l || u;
}
function xa(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = Us(n), o = Us(t);
  if (!i.ok || !o.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, f = 0, c = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(i.r[g] - o.r[g]) <= e || (a = !1), f = Math.max(f, i.E[g]), c = Math.max(c, o.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let g = 1; g <= r; g++) {
    if (i.I[g][1] < o.I[g][0] || o.I[g][1] < i.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ht(i.E[g] + o.E[g]), s);
    l.push(p);
    const x = ht(Math.abs(i.r[g] - o.r[g]));
    if (!(x <= e || x <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!ya(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const u = ht(f + c);
  let h = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), x = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    h = Math.min(h, Ft(x - p));
  }
  const d = Math.max(e, Math.min(u, s));
  if (!(h > ht(d + u))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const Ma = 256 * Number.EPSILON, Tr = 4, ka = 1e-9;
function Sa(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function Ea(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function _a(n, t, e = Tr) {
  const s = (i) => {
    let o = 0;
    for (let f = 1; f < i.length; f++)
      o += Math.sqrt(
        Math.pow(i[f][0] - i[f - 1][0], 2) + Math.pow(i[f][1] - i[f - 1][1], 2)
      );
    const a = Sa(Ea(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = Ma + e * (s(n) + s(t));
  return Math.min(r, ka);
}
function Aa(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const f = (v, E) => Math.abs(t[E + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === E && s[v] === !0;
  let c = o, l = -1, u = a, h = -1;
  for (let v = 0; v < o; v++)
    for (let E = 0; E < a; E++)
      f(v, E) && (c = Math.min(c, v), l = Math.max(l, v), u = Math.min(u, E), h = Math.max(h, E));
  if (l < 0) return { illstToMerc: r, mercToIllst: i };
  const d = l - c + 1, g = h - u + 1, p = g + 1, x = new Int32Array((d + 1) * p), S = new Float64Array((d + 1) * p), b = new Uint8Array((d + 1) * p), M = (v, E, k, y) => v > k || v === k && E < y;
  for (let v = 1; v <= d; v++)
    for (let E = 1; E <= g; E++) {
      const k = v * p + E, y = k - p, T = k - 1;
      let O = x[y], R = S[y], B = 0;
      M(x[T], S[T], O, R) && (O = x[T], R = S[T], B = 1);
      const I = c + v - 1, _ = u + E - 1;
      if (f(I, _)) {
        const A = y - 1, N = x[A] + 1, C = S[A] + Math.abs(t[_ + 1][3] - n[I + 1][3]);
        M(N, C, O, R) && (O = N, R = C, B = 2);
      }
      x[k] = O, S[k] = R, b[k] = B;
    }
  let m = d, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const E = c + m - 1 + 1, k = u + w - 1 + 1;
      r[E] = k, i[k] = E, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function Fr(n, t, e, s = Tr) {
  const r = Cn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = _a(n, t, s);
  let o;
  e === "perPoint" && xa(n, t, i).ok && (o = n.map(() => !0));
  const a = [n, t].map((d) => {
    const g = d.map((x, S, b) => {
      if (S === 0) return 0;
      const M = b[S - 1];
      return Math.sqrt(
        Math.pow(x[0] - M[0], 2) + Math.pow(x[1] - M[1], 2)
      );
    }), p = g.reduce((x, S, b) => b === 0 ? [0] : (x.push(x[b - 1] + S), x), []);
    return p.map((x, S, b) => {
      const M = x / b[b.length - 1];
      return [d[S], g[S], p[S], M];
    });
  }), { illstToMerc: f, mercToIllst: c } = Aa(a[0], a[1], i, o), l = [f, c], u = (d, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - d) <= i) return !0;
    return !1;
  }, h = [];
  return a.forEach((d, g) => {
    const p = a[g ? 0 : 1];
    d.forEach((x, S) => {
      if (S === 0 || S === d.length - 1) return;
      const b = x[0], M = x[3], m = l[g][S];
      if (m >= 0) {
        g === 0 && h.push([b, p[m][0], M]);
        return;
      }
      if (!u(M, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], E = p[w + 1], k = v[3], y = E[3];
          if (k < M && y > M) {
            const T = (M - k) / (y - k), O = [
              (E[0][0] - v[0][0]) * T + v[0][0],
              (E[0][1] - v[0][1]) * T + v[0][1]
            ];
            h.push(
              g === 0 ? [b, O, M] : [O, b, M]
            );
            return;
          }
        }
    });
  }), h.sort((d, g) => d[2] - g[2]);
}
const Or = /* @__PURE__ */ new WeakSet();
function Ia(n) {
  Or.add(n);
}
function Nr(n) {
  return n !== void 0 && Or.has(n);
}
const Ta = 5e-3, Fa = 0.999, qs = 1e-9, Oa = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Ys(n, t) {
  const e = Ke(n, t), s = Oa(n, t) - e * 10;
  return s < qs ? [e, (e + 35) % 36] : s > 10 - qs ? [e, (e + 1) % 36] : [e];
}
function js(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], i = n[(s + 1) % n.length], o = Math.sign(ct(r[0], r[1], i[0], i[1], t[0], t[1]));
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
      const u = ae(r.map((h) => s(h)[l]));
      for (const [h, d] of u)
        this.hullVertices.add(r[h]), this.hullVertices.add(r[d]);
      return u.map(([h]) => s(r[h])[l]);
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
      const { forw: u } = s(l), h = this.forwDistance(u);
      if (h !== 0)
        for (const d of Ys(u, this.centroid.forw))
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
      const h = (c * (a[1] - e[1]) - l * (a[0] - e[0])) / u, d = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / u;
      h > 0 && d >= 0 && d <= 1 && (i = Math.min(i, 1 / h));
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
        if (this.hullVertices.has(c) || this.binHolders.has(c) || !(this.ringRatio(u) < Fa) || f.gcp && (l[0] === s.minx || l[0] === s.maxx || l[1] === s.miny || l[1] === s.maxy))
          return;
        f.counted && (r -= l[0], i -= l[1], o--);
      }
      if (f.to) {
        const { forw: c, bakw: l } = f.to;
        if (!js(this.hull.forw, c) || !js(this.hull.bakw, l) || f.gcp && !(c[0] > s.minx && c[0] < s.maxx && c[1] > s.miny && c[1] < s.maxy))
          return;
        const u = this.forwDistance(c);
        if (u > 0) {
          for (const h of Ys(c, this.centroid.forw))
            if (!(u < this.binMax[h])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        f.counted && (r += c[0], i += c[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= Ta * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Na = 1e-6;
function Ws(n, t) {
  const e = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [i, o, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (c) => e(i[c], o[c]) <= Na * Math.max(e(i[c], a[c]), e(o[c], a[c]))
    ) && s.push(Ra(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const Ra = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, Gs = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Ba = 1024 * 2 ** -51, Ca = 1024 * Number.EPSILON;
function Pa(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= Ba + Ca * Math.max(Math.abs(n), Math.abs(t));
}
class Da {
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
      const [i, o] = or(e, r);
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
      for (const i of Ws(s, r)) e.add(i);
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
        if (!(i && Ws(e, s).some((o) => i.has(o))))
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
        Pa(a, o[f]) || s++;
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
function Ks(n, t, e = {}) {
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
    const [v, E, k] = w.map(c);
    if (!v || !E || !k) return { reason: "inconsistent" };
    const y = Gs(v[0], E[0], k[0]);
    u += y, l += y * Gs(v[1], E[1], k[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const h = new en(r, u < 0 ? -1 : 1), d = new Da(h, {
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
  i.forEach(([w, v], E) => {
    const k = e.points?.[E] ?? E, y = h.addVertex({ kind: "gcp", id: k }, w, v);
    d.gcps.push(y), d.pointVertex.set(k, y), g.set(E, y);
  });
  const p = n.edges ?? [];
  if (d.edges = p.map(
    ([w, v, [E, k]], y) => ({
      id: e.edges?.[y] ?? y,
      start: g.get(E),
      end: g.get(k),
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
  o.forEach(([w, v], E) => {
    const k = x.get(E);
    let y;
    if (k !== void 0) {
      const T = d.edges[k];
      y = h.addVertex(
        { kind: "edgeNode", edge: T.id, order: T.nodes.length },
        w,
        v,
        [He(T.id)]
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
    const v = He(w.id);
    h.vertices.get(w.start).groups.push(v), h.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], E) => {
    const k = h.addVertex({ kind: "boundary", order: E }, w, v, [
      te
    ]);
    d.ring.push(k), g.set(`b${E}`, k);
  });
  const S = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < o.length; w++) {
    if (x.has(w)) continue;
    const v = S.get(w), E = v?.edge.map((k) => g.get(k));
    if (!v || !E || E.some((k) => k === void 0))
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
    const [v, E, k] = w.map((y) => g.get(y));
    h.addTriangle(v, E, k);
  }
  const b = (w) => w < f ? g.get(w) : g.get(`e${w - f}`);
  for (const [w, v] of t) {
    const E = b(w), k = b(v);
    if (E === void 0 || k === void 0) return { reason: "inconsistent" };
    h.setFlag(E, k, Dt);
  }
  const M = [...d.gcps, ...d.nodeOrder()], m = ae(
    M.map((w) => h.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    h.hasEdge(M[w], M[v]) && h.setFlag(M[w], M[v], Pt);
  return h.boundarySimple = h.computeBoundarySimple(), { model: d };
}
const La = 3, mt = (n) => ({ ok: !1, reason: n }), Rr = { overlap: 0, forbidden: 0, polish: 0 }, Hs = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), Je = (n, t) => n[0] === t[0] && n[1] === t[1];
function nn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const f = n.positive(a);
    return f !== void 0 && f.every((c, l) => Hs(s(c), s(f[(l + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const f = n.positive(o);
    if (!f) break;
    let c, l = !1;
    for (let u = 0; u < 3 && c === void 0; u++) {
      const h = f[u], d = f[(u + 1) % 3];
      Hs(s(h), s(d), t) >= 0 || (l = !0, c = n.byEdge.get(at(h, d)).find((g) => g !== o));
    }
    if (!l) return { triangle: o, path: i };
    if (c === void 0) break;
    o = c, i.push(o);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function Br(n, t, e) {
  const s = (o) => n.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = n.triangles.get(i[o]);
    for (let f = 0; f < 3; f++) {
      const c = at(a[f], a[(f + 1) % 3]);
      if (!((n.edgeFlags.get(c) ?? 0) & (Dt | Pt)))
        for (const l of n.byEdge.get(c)) {
          if (r.has(l)) continue;
          const u = n.positive(l);
          if (!u) continue;
          const [h, d, g] = u.map(s);
          ve(
            h[0],
            h[1],
            d[0],
            d[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * Mr > 0 && (r.add(l), i.push(l));
        }
    }
  }
  return r;
}
function Qs(n, t, e, s) {
  const r = nn(n, t, s);
  if (!r) return;
  const i = (c) => n.vertices.get(c).forw, o = (c) => {
    const l = n.triangles.get(c);
    for (let u = 0; u < 3; u++) {
      const h = i(l[u]), d = i(l[(u + 1) % 3]);
      if (Ge(t[0], t[1], e[0], e[1], h[0], h[1], d[0], d[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), f = [r.triangle];
  for (let c = 0; c < f.length; c++) {
    const l = n.triangles.get(f[c]);
    for (let u = 0; u < 3; u++)
      for (const h of n.byEdge.get(at(l[u], l[(u + 1) % 3])))
        a.has(h) || !o(h) || (a.add(h), f.push(h));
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
  for (let o = 0; o <= La; o++) {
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
  const { mesh: r } = n, i = (m) => e && m === e.vertex ? e : r.vertices.get(m), o = /* @__PURE__ */ new Set(), a = [], f = [], c = [], l = r.triangles.keys().next().value;
  if (l === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) o.add(v);
    const w = r.vertices.get(e.vertex);
    if (!Je(e.forw, w.forw)) {
      const v = nn(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((E) => E !== e.vertex && Je(r.vertices.get(E).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const E of v.path) o.add(E);
        for (const E of Br(r, e.forw, v.triangle)) o.add(E);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, E = Qs(r, r.vertices.get(v).forw, e.forw, l);
      if (!E) return mt("pointOutside");
      for (const k of E) o.add(k);
    }
  }
  const u = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const O = [w.start, ...w.nodes, w.end];
      for (let R = 0; R + 1 < O.length; R++) c.push([O[R], O[R + 1]]);
      if (w.nodes.length === 0)
        for (const R of r.byEdge.get(at(w.start, w.end)) ?? []) o.add(R);
      for (const R of w.nodes) {
        if (n.supplements.some((B) => B.edge.includes(R) || B.anchor === R))
          return mt("unsupported");
        for (const B of r.byVertex.get(R)) o.add(B);
        f.push(R), a.push({ vertex: R, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), E = i(w.end), k = m.forwNodes.length > 0 || m.bakwNodes.length > 0, y = k ? Fr(
      [v.forw, ...m.forwNodes, E.forw],
      [v.bakw, ...m.bakwNodes, E.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      Nr(n) ? "legacy" : "perPoint"
    ).map(([O, R]) => [O, R]) : [];
    if (k && y.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), u.push({ spec: m, nodes: y });
    for (const [O, R] of y)
      a.push({ to: { forw: O, bakw: R }, gcp: !1, counted: !0 });
    const T = [v.forw, ...y.map(([O]) => O), E.forw];
    for (let O = 0; O + 1 < T.length; O++) {
      const R = Qs(r, T[O], T[O + 1], l);
      if (!R) return mt("pointOutside");
      for (const B of R) o.add(B);
    }
  }
  if (c.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (m.has(v)) continue;
      const E = [v.start, ...v.nodes, v.end];
      for (let k = 0; k + 1 < E.length; k++) w.add(at(E[k], E[k + 1]));
    }
    for (let v = c.length - 1; v >= 0; v--)
      w.has(at(c[v][0], c[v][1])) && c.splice(v, 1);
  }
  const h = sn(n, a, s);
  if (!h) return mt("unsupported");
  const d = f.map((m) => r.vertices.get(m).ref), g = [], p = [], x = [], S = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of u) {
    const { edge: v } = m, E = He(v.id);
    if (m.fresh)
      for (const T of [v.start, v.end]) {
        const { groups: O } = r.vertices.get(T);
        O.includes(E) || (O.push(E), x.push({ vertex: T, group: E }));
      }
    const k = w.map(
      ([T, O], R) => r.addVertex({ kind: "edgeNode", edge: v.id, order: R }, T, O, [E])
    );
    g.push(...k), S.set(m, k);
    const y = [v.start, ...k, v.end];
    for (let T = 0; T + 1 < y.length; T++)
      p.push([y[T], y[T + 1], Dt]);
  }
  const b = {
    added: g,
    removed: d,
    moved: e ? [e.vertex] : []
  };
  let M;
  if (o.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      M = mt("constraint");
    else {
      for (const [m, w] of c) r.clearFlag(m, w, Dt);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, M = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: Rr, vertices: b };
    }
  else
    M = rn(
      r,
      o,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: g,
        remove: f,
        release: c,
        constrain: p
      },
      b
    );
  if (!M.ok) {
    for (const m of g) r.dropVertex(m);
    for (const { vertex: m, group: w } of x) {
      const { groups: v } = r.vertices.get(m);
      v.splice(v.indexOf(w), 1);
    }
    return M;
  }
  h();
  for (const m of t) {
    const { edge: w } = m;
    if (m.drop) {
      const v = He(w.id);
      for (const E of [w.start, w.end]) {
        const { groups: k } = r.vertices.get(E), y = k.indexOf(v);
        y !== -1 && k.splice(y, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = S.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return M;
}
function $a(n, t, e, s) {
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
    const h = r.star(i);
    if (h.size === 0) return mt("unsupported");
    const d = (p) => p === i ? { ...o, bakw: f } : r.vertices.get(p);
    if ([...h].every((p) => {
      const [x, S, b] = r.triangles.get(p);
      return r.okNew(x, S, b, d);
    }))
      return r.relocate(i, a, f), u(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: h.size,
        flips: Rr,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return on(n, l, { vertex: i, forw: a, bakw: f }, s);
}
function Va(n, t, e, s, r, i) {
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
  if (o.triangles.get(c.triangle).some((d) => Je(o.vertices.get(d).forw, e)))
    return mt("duplicate");
  const u = o.addVertex({ kind: "gcp", id: t }, e, s), h = rn(
    o,
    Br(o, e, c.triangle),
    { add: [u] },
    { added: [u], removed: [], moved: [] }
  );
  return h.ok ? (f(), n.gcps.splice(r ?? n.gcps.length, 0, u), n.pointVertex.set(t, u), h) : (o.dropVertex(u), h);
}
function za(n, t, e) {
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
function Ua(n, t) {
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
function Xa(n, t, e, s, r = [], i = [], o, a) {
  if (n.edges.some((h) => h.id === t)) return mt("idInUse");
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
function qa(n, t, e) {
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
function Ya(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? on(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function ja(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = ($) => e.vertices.get($), i = new Set(n.supplements.map(({ vertex: $ }) => $)), o = [...n.gcps, ...n.nodeOrder()], a = o.filter(($) => !i.has($));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let f = 0, c = 0;
  for (const $ of a)
    f += r($).forw[0], c += r($).forw[1];
  const l = [f / a.length, c / a.length], u = e.triangles.keys().next().value, h = u === void 0 ? void 0 : nn(e, l, u);
  if (!h) return { ok: !1, reason: "bandFailed" };
  const [d, g, p] = e.triangles.get(h.triangle).map(r), x = (g.forw[0] - d.forw[0]) * (p.forw[1] - d.forw[1]) - (p.forw[0] - d.forw[0]) * (g.forw[1] - d.forw[1]);
  if (x === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((l[0] - d.forw[0]) * (p.forw[1] - d.forw[1]) - (p.forw[0] - d.forw[0]) * (l[1] - d.forw[1])) / x, b = ((g.forw[0] - d.forw[0]) * (l[1] - d.forw[1]) - (l[0] - d.forw[0]) * (g.forw[1] - d.forw[1])) / x, M = {
    forw: l,
    bakw: [
      d.bakw[0] + S * (g.bakw[0] - d.bakw[0]) + b * (p.bakw[0] - d.bakw[0]),
      d.bakw[1] + S * (g.bakw[1] - d.bakw[1]) + b * (p.bakw[1] - d.bakw[1])
    ]
  }, m = n.centroid?.forw ?? l, w = {};
  for (const $ of ["forw", "bakw"])
    for (const [q] of ae(a.map((U) => r(U)[$]))) {
      const U = r(a[q]);
      w[`${U.forw[0]}:${U.forw[1]}`] = { forw: U.forw, bakw: U.bakw };
    }
  const v = n.gcps.map(($) => r($).forw[0]), E = n.gcps.map(($) => r($).forw[1]), k = Math.min(...v), y = Math.max(...v), T = Math.min(...E), O = Math.max(...E), R = {
    convexBuf: w,
    centroid: M,
    allGcps: o.map(($) => ({ forw: r($).forw, bakw: r($).bakw })),
    minx: k,
    maxx: y,
    miny: T,
    maxy: O
  }, B = s ? ($) => dr($, s) : t === "birdeye" ? hr : ur, I = new Set(n.ring.map(($) => Ke(r($).forw, m))), _ = /* @__PURE__ */ new Set();
  for (let $ = 0; $ < 36; $++) I.has($) || _.add($);
  const A = n.ring.length <= 4 ? { cornersOnly: !0 } : _.size > 0 && n.ring.length < 36 ? { skipBins: _ } : void 0, N = A ? [A, void 0] : [void 0], C = ae(o.map(($) => r($).forw)), V = n.ring.map(($) => r($).ref), F = y - k, D = O - T;
  let L = "bandFailed";
  for (const $ of N) for (const q of Pn) {
    const U = B(
      {
        ...R,
        ...$ ? { ring: $ } : {},
        minx: k - q * F,
        maxx: y + q * F,
        miny: T - q * D,
        maxy: O + q * D
      },
      !0
    );
    if (U.length < 4 || !U.every(({ bakw: G }) => G.every(Number.isFinite)) || !s && (!me(U.map((G) => G.forw), M.forw, -1) || !me(U.map((G) => G.bakw), M.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, X = Sr(Y, { vertices: U, hull: C });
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
function Wa(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), i = n.edges.map(
    ([d, g, [p, x]]) => ({ forwNodes: d, bakwNodes: g, start: n.pointIds[p], end: n.pointIds[x] })
  ), o = n.edgeIds.slice(), a = (d) => {
    const g = r.indexOf(d);
    if (g === -1) throw new Error(`applyEdits: 対応点 ${d} がありません`);
    return g;
  }, f = (d) => {
    const g = o.indexOf(d);
    if (g === -1) throw new Error(`applyEdits: 必須エッジ ${d} がありません`);
    return g;
  }, c = (d, g) => {
    if (d === void 0) return g;
    if (!Number.isInteger(d) || d < 0 || d > g)
      throw new Error(`applyEdits: position ${d} が範囲の外です`);
    return d;
  }, l = (...d) => {
    for (const g of d)
      if (!Ae(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, u = (d, g) => {
    const p = Cn(d.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const d of t)
    switch (d.type) {
      case "addPoint": {
        if (!Number.isInteger(d.id) || r.includes(d.id))
          throw new Error(`applyEdits: 対応点の id ${d.id} は使えません`);
        l(d.forw, d.bakw);
        const g = c(d.position, s.length);
        s.splice(g, 0, [d.forw, Ze(d.bakw, e)]), r.splice(g, 0, d.id);
        break;
      }
      case "removePoint": {
        const g = a(d.id);
        if (i.some((p) => p.start === d.id || p.end === d.id))
          throw new Error(`applyEdits: 対応点 ${d.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(d.id);
        d.forw && l(d.forw), d.bakw && l(d.bakw), s[g] = [
          d.forw ?? s[g][0],
          d.bakw ? Ze(d.bakw, e) : s[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(d.id) || o.includes(d.id))
          throw new Error(`applyEdits: 必須エッジの id ${d.id} は使えません`);
        if (a(d.start), a(d.end), d.start === d.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        u(d.forwNodes, d.bakwNodes), l(...d.forwNodes, ...d.bakwNodes);
        const g = c(d.position, i.length);
        i.splice(g, 0, { forwNodes: d.forwNodes, bakwNodes: d.bakwNodes, start: d.start, end: d.end }), o.splice(g, 0, d.id);
        break;
      }
      case "removeEdge": {
        const g = f(d.id);
        i.splice(g, 1), o.splice(g, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const g = f(d.id);
        u(d.forwNodes, d.bakwNodes), l(...d.forwNodes, ...d.bakwNodes), i[g] = { ...i[g], forwNodes: d.forwNodes, bakwNodes: d.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${d.type} は扱えません`);
    }
  const h = new Map(r.map((d, g) => [d, g]));
  return {
    points: s,
    pointIds: r,
    edges: i.map((d) => [
      d.forwNodes,
      d.bakwNodes,
      [h.get(d.start), h.get(d.end)]
    ]),
    edgeIds: o
  };
}
const Js = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Zs(n, t, e, s, r = !1) {
  const { mesh: i } = n, o = [...i.bad].sort((y, T) => y - T), a = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), c = (y) => JSON.stringify(y), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), d = (y, T) => {
    switch (y.type) {
      case "addPoint":
        return Va(n, y.id, y.forw, Ze(y.bakw, e), y.position, T);
      case "removePoint":
        return za(n, y.id, T);
      case "movePoint":
        return $a(
          n,
          y.id,
          { forw: y.forw, bakw: y.bakw ? Ze(y.bakw, e) : void 0 },
          T
        );
      case "addEdge":
        return Xa(n, y.id, y.start, y.end, y.forwNodes, y.bakwNodes, y.position, T);
      case "removeEdge":
        return qa(n, y.id, T);
      case "replaceEdgeNodes":
        return Ya(n, y.id, y.forwNodes, y.bakwNodes, T);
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
        for (const O of Ua(n, y.id)) {
          if (!O.ok) return { ok: !1, reason: Js(O.reason) };
          x(O), p = !0, g = !0;
        }
      T = d(y, { force: !0 }), T.ok && (g = !0);
    }
    if (!T.ok) return { ok: !1, reason: Js(T.reason) };
    x(T);
  }
  if (g) {
    const y = ja(n, s.vertexMode);
    if (!y.ok) return { ok: !1, reason: y.reason };
    for (const T of y.removed)
      f.delete(T) || a.add(T);
    for (const T of y.added) f.add(T);
    for (const T of y.removedVertices) l.set(c(T), T);
    for (const T of y.addedVertices) u.add(T);
  }
  const S = /* @__PURE__ */ new Map(), b = [];
  for (const y of h) {
    const T = i.vertices.get(y);
    T && !u.has(y) && S.set(c(T.ref), { ref: T.ref, forw: T.forw, bakw: T.bakw });
  }
  for (const y of u) {
    const T = i.vertices.get(y);
    if (!T) continue;
    const O = c(T.ref), R = { ref: T.ref, forw: T.forw, bakw: T.bakw };
    l.delete(O) ? S.set(O, R) : b.push(R);
  }
  const M = /* @__PURE__ */ new Set();
  for (const y of l.keys())
    S.has(y) && M.add(y);
  for (const y of M) l.delete(y);
  let m;
  const w = (y) => {
    m = m ? [Math.min(m[0], y[0]), Math.min(m[1], y[1]), Math.max(m[2], y[0]), Math.max(m[3], y[1])] : [y[0], y[1], y[0], y[1]];
  }, v = [];
  for (const y of f) {
    const T = i.triangles.get(y);
    if (!T) continue;
    const O = T.map((R) => {
      const B = i.vertices.get(R);
      return w(B.forw), B.ref;
    });
    v.push({ id: y, vertices: O });
  }
  for (const { forw: y } of S.values()) w(y);
  const E = [...i.bad].sort((y, T) => y - T), k = E.length !== o.length || E.some((y, T) => y !== o[T]);
  return {
    ok: !0,
    refreshed: g,
    patch: {
      strict_status: i.isStrict() ? "strict" : "strict_error",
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
      ...k ? { badTriangles: E } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const tr = 2.00704, er = 3.00001, Ga = 12, Ka = 4, nr = 1, sr = 4, Ha = 8, Qa = 24;
function Ja(n) {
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
const rr = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Za = 32, ir = 1e-6, tc = 24;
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
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Wa(this.currentInputs(), t, s);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((f) => Ye(f[0], a)))
        i = "unsupported";
      else {
        const f = Zs(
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
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === rt.STATUS_LOOSE ? [] : Ns(this.tins.forw.features);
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
      Cr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? tr : er;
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
    if (t.version = this.useV2Algorithm ? tr : er, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    })) || e?.edges && JSON.stringify(Yn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const i = this.edgeNodes ?? [], o = (d) => {
      const g = d.edgeNodes;
      return g.length + this.supplementRecords.length === i.length && g.every((x, S) => x.every((b, M) => b[0] === i[S][M][0] && b[1] === i[S][M][1])) ? d.edges : void 0;
    };
    let a, f = !1;
    try {
      if (a = o(this.buildPointsSet("perPoint")), !a) {
        const d = this.buildPointsSet("legacy");
        a = o(d), f = a !== void 0;
      }
    } catch {
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const c = Ks(t, a);
    if (!("model" in c)) return s(c.reason);
    const { model: l } = c, u = l.mesh.audit();
    if (u.nonManifoldEdges > 0 || u.orphanVertices > 0 || !u.indexMatches) return s("inconsistent");
    if (u.bad.length > 0 || u.forwFolds > 0) return s("notStrict");
    if (!u.boundarySimple) return s("boundary");
    if (u.missingRequired > 0) return s("requiredEdge");
    if (u.forbiddenBoundary > 0) return s("forbidden");
    const h = t.vertices_params;
    return l.verticesParamsMismatch(h) > 0 ? s("verticesParams") : l.worldFileMismatches() > 0 ? s("inconsistent") : (l.markLegacyNeedles(), this.mesh = l, this.meshFailure = void 0, f && Ia(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Zs(this.mesh, [], this.yaxisMode === rt.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
      for (const [u, h] of o.points) {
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
      e.sweepKinks += We(c, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= ir && e.gcpRoundTrip.backward <= ir || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
      yr(e, { forw: r, bakw: o });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    To(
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
    const e = Ns(this.tins?.forw?.features ?? []);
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
    }), i = this.pointsSet.forw.features, o = (m) => i[m].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([m, w]) => Po(o(m), o(w)))
    ), f = (this.edgeNodes ?? []).length, c = Do(r, a, f);
    if (!c) return;
    const l = new Set(c.triangles.map(({ ids: m }) => e(m))), u = (m) => l.has(e(t.map((w) => m.properties[w].index))), h = new Set(r), d = c.triangles.filter((m) => !h.has(m)).map(
      (m) => pe([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => le(m));
    this.tins = {
      forw: bt([...s.filter(u), ...d]),
      bakw: bt([...g.filter(u), ...d.map((m) => le(m))])
    };
    const p = [], x = [], S = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: E, anchor: k } of c.added) {
      const y = Ut(w, v, m);
      p.push(y), x.push(Jt(y)), S.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: E, anchor: k }), this.edgeNodes.push([w, v]);
    }
    const b = (m) => String(m.properties.target.index).startsWith("b"), M = (m, w) => {
      const v = m.findIndex(b), E = v < 0 ? m.length : v;
      return bt([...m.slice(0, E), ...w, ...m.slice(E)]);
    };
    this.pointsSet = {
      forw: M(this.pointsSet.forw.features, p),
      bakw: M(this.pointsSet.bakw.features, x),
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
    const t = this.buildPointsSet(Nr(this.mesh) ? "legacy" : "perPoint");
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
      ec(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const f = this.points[a][0], c = this.points[a][1], l = Ut(f, c, a);
      e.forw.push(l), e.bakw.push(Jt(l));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      sc(o[a][2], this.points.length, a), nc(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const f = o[a][2], c = Object.assign([], o[a][0]), l = Object.assign([], o[a][1]);
      if (c.length === 0 && l.length === 0) {
        s.push(f);
        continue;
      }
      c.unshift(this.points[f[0]][0]), c.push(this.points[f[1]][0]), l.unshift(this.points[f[0]][1]), l.push(this.points[f[1]][1]), Fr(c, l, t).forEach((u, h, d) => {
        r[i] = [
          u[0],
          u[1]
        ];
        const g = Ut(
          u[0],
          u[1],
          `e${i}`
        );
        i++, e.forw.push(g), e.bakw.push(Jt(g)), h === 0 ? s.push([f[0], e.forw.length - 1]) : s.push([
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
    const t = xn(
      this.pointsSet.forw.features,
      this.tins.forw,
      this.pointsSet.edges,
      this.points.length,
      -1
    );
    if (!t) return !1;
    const e = ea(t.mesh, we);
    if (!e) return !1;
    const s = this.captureBuild(), r = Oe(kr(t, e.triangles));
    return this.tins = { forw: r, bakw: bt(r.features.map((i) => le(i))) }, this.detectStrictKinks(1), !this.isStrict() || this.hasCollapsedTriangles() ? (this.restoreBuild(s), !1) : (this.addIndexedTin(), this.lastFlipSearch = { flips: e.flips, round: e.round, smoothed: e.smoothed }, !0);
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
      const t = Ks(this.getCompiled(), this.pointsSet.edges, {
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
    ), h = Ve(
      l.bakw,
      i.edges,
      "target"
    );
    if (u.features.length === 0 || h.features.length === 0)
      throw "TOO LINEAR1";
    const d = { forw: u, bakw: h }, g = ui(l.forw), p = ls(l.forw);
    if (!p) throw "TOO LINEAR2";
    const x = {}, S = p.geometry.coordinates[0];
    let b;
    try {
      b = S.map((L) => ({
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
    const m = M.geometry.coordinates[0];
    try {
      b = m.map((L) => ({
        bakw: L,
        forw: En(oe(L), h)
      })), b.forEach((L) => {
        x[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const w = {
      forw: g.geometry.coordinates,
      bakw: En(g, u)
    }, v = Ut(w.forw, w.bakw, "c");
    this.centroid = {
      forw: v,
      bakw: Jt(v)
    };
    const E = [
      ...this.points.map((L) => ({ forw: L[0], bakw: L[1] })),
      ...(this.edgeNodes ?? []).map((L) => ({ forw: L[0], bakw: L[1] }))
    ], k = {
      convexBuf: x,
      centroid: w,
      allGcps: E,
      minx: o,
      maxx: a,
      miny: f,
      maxy: c,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, y = e === rt.MODE_STRICT || e === rt.MODE_AUTO, T = (L, $, q) => {
      if (!y || this.isStrict() || !L.boundary) return { result: L };
      const U = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: E.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), Y = (P) => {
        i.forw.splice(0, i.forw.length, ...P.raw[0]), i.bakw.splice(0, i.bakw.length, ...P.raw[1]), E.splice(0, E.length, ...P.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...P.edgeNodes), this.restoreBuild(P.build), this.supplementRecords = P.supplementRecords, this.lastSupplementDiagnostics = P.supplementDiagnostics;
      }, X = U(), G = this.attemptTotal, H = () => this.attemptTotal - G, Q = (P, z) => {
        const j = z.map(([et]) => et), st = z.map(([, et]) => et);
        return (P[0] === Math.min(...j) || P[0] === Math.max(...j)) && (P[1] === Math.min(...st) || P[1] === Math.max(...st));
      }, Z = (P) => {
        i.forw.splice(0, i.forw.length, ...X.raw[0]), i.bakw.splice(0, i.bakw.length, ...X.raw[1]), E.splice(0, E.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const z = q(P);
        return { built: z, strict: z.boundary !== void 0 && this.isStrict() };
      }, K = /* @__PURE__ */ new Set(), J = L.boundary.vertices.map(({ forw: P }) => P), ot = new Set(
        J.filter((P) => !Q(P, J)).map((P) => Ke(P, w.forw))
      );
      try {
        let P = L;
        for (let z = 0; z < Ka && !(H() + $ >= sr * $); z++) {
          const j = P.boundary.vertices.map(({ forw: ft }) => ft), st = K.size;
          for (const ft of Gi(this.tins.forw)) {
            if (Q(ft, j)) continue;
            const Mt = Ke(ft, w.forw);
            for (let kt = -nr; kt <= nr; kt++) K.add((Mt + kt + 36) % 36);
          }
          if (K.size === st || K.size >= Qa) break;
          const et = Z({ skipBins: new Set(K) });
          if (!et.built.boundary)
            return Y(X), { result: L };
          if (et.strict) {
            let ft = { result: et.built, state: U() };
            for (const Mt of Ja(K)) {
              if (!Mt.some((jt) => ot.has(jt))) continue;
              if (H() >= Ha * $) break;
              const kt = new Set([...K].filter((jt) => !Mt.includes(jt))), Lt = Z({ skipBins: kt });
              if (Lt.strict) {
                for (const jt of Mt) K.delete(jt);
                ft = { result: Lt.built, state: U() };
              }
            }
            return Y(ft.state), { result: ft.result, kind: "thinned" };
          }
          P = et.built;
        }
        if (H() < sr * $) {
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
    const I = i.forw.length, _ = (L, $, q, U, Y) => {
      const X = L ? { ...k, ring: L } : k, G = a - o, H = c - f, Q = ae(i.forw.map(({ geometry: j }) => j.coordinates)), Z = Q.filter((j) => !$.has(Me(j))), K = i.forw.slice(I).map((j) => ({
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
          if (et.length < 4 || !et.every(({ bakw: Lt }) => Lt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !me(et.map((Lt) => Lt.forw), w.forw, -1) || !me(et.map((Lt) => Lt.bakw), w.bakw, 1)
        ) continue;
        const ft = Yo(B), Mt = Sr(ft, { vertices: et, addPoints: K, hull: Z, forwOnly: !0 });
        if (!Mt.ok) continue;
        ft.mesh.repairBad(), ft.mesh.bad.size > 0 && ft.mesh.bad.size <= Za && ft.mesh.healBad();
        const kt = Wo(ft);
        if (!(Y && kt > 0) && ((!J || kt < J.flips) && (J = { build: ft, vertices: et, margin: j, flips: kt, applied: Mt.applied }), kt === 0))
          break;
      }
      if (!J) return;
      const ot = {
        forw: J.vertices.map(({ forw: j, bakw: st }, et) => Ut(j, st, `b${et}`)),
        bakw: []
      };
      ot.bakw = ot.forw.map(Jt), this.pointsSet = {
        forw: bt([...i.forw, ...ot.forw]),
        bakw: bt([...i.bakw, ...ot.bakw]),
        edges: i.edges
      };
      const P = Oe(jo(J.build));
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
        verticesList: ot
      };
    }, A = (L) => {
      if (!this.localTins.has(this.tins) || (R.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((U) => le(U))), this.tins.forw.features.every((U) => {
        const { a: Y, b: X, c: G } = U.properties, [H, Q, Z] = U.geometry.coordinates[0];
        return Math.sign(ct(H[0], H[1], Q[0], Q[1], Z[0], Z[1])) * Math.sign(ct(Y.geom[0], Y.geom[1], X.geom[0], X.geom[1], G.geom[0], G.geom[1])) === L;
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
    }, N = (L, $) => {
      if (this.isStrict()) return L;
      const q = this.captureBuild(), U = performance.now(), Y = $();
      return R.localMs += performance.now() - U, Y && R.localAttempts++, Y && this.isStrict() ? Y : (this.restoreBuild(q), L);
    };
    if (r) {
      this.stateTriangle = void 0;
      const L = this.yaxisMode === rt.YAXIS_FOLLOW, $ = L ? 1 : -1, q = (K) => {
        const [J, ot] = or(r, K);
        return [J, L ? -ot : ot];
      }, U = (K) => dr(K, q), Y = (K) => this.buildWithSupplements(e, i, E, d, (J, ot, P) => (z) => {
        if (B) {
          const et = performance.now(), ft = _(K, z, J, U, !0);
          if (R.localMs += performance.now() - et, ft)
            return R.localAttempts++, { boundary: ft.boundary };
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
            accept: (et) => et.hasMapBoundary ? (O && !B && !K && !P && z.size === 0 && i.forw.length === I && et.hasBoundary && (B = xn(
              [...i.forw, ...et.vertices.map(({ forw: ft, bakw: Mt }, kt) => Ut(ft, Mt, `b${kt}`))],
              et.forw,
              i.edges,
              this.points.length,
              $
            )), this.buildTin(i, et.vertices, ot, et, z.size > 0, P), (this.strict_status !== rt.STATUS_LOOSE || et.hasBoundary) && he(this.tins.forw, $) === 0 && he(this.tins.bakw, $) === 0) : !1
          },
          z,
          J
        ) };
        return j || !B || !st.boundary ? st : N(st, () => {
          const et = _(K, z, J, U, !0);
          return et && { boundary: et.boundary };
        });
      }), X = this.attemptTotal, G = Y(), H = this.attemptTotal - X, { result: { boundary: Q }, kind: Z } = T(G, H, Y);
      if (B = void 0, Q) {
        if (!A($)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: Q.vertices.map(({ forw: z, bakw: j }) => [z, j])
        };
        const { centroid: K, xy: J, wh: ot, kinks: P } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: K, xy: J, wh: ot, kinks: P }), this.lastBoundaryDiagnostics = {
          ...Q.diagnostics,
          ...Z ? { ringRescue: Z } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const C = this.vertexMode === rt.VERTEX_BIRDEYE ? hr : ur;
    let V, F, D;
    if (s) {
      const L = (Y) => this.buildWithSupplements(e, i, E, d, (X, G, H) => (Q) => {
        if (B) {
          const P = performance.now(), z = _(Y, Q, X, C, !1);
          if (R.localMs += performance.now() - P, z)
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
        O && !B && !Y && !H && Q.size === 0 && i.forw.length === I && K?.hasBoundary && (B = xn(
          [...i.forw, ...K.vertices.map(({ forw: P, bakw: z }, j) => Ut(P, z, `b${j}`))],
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
        return J || !B ? ot : N(ot, () => _(Y, Q, X, C, !1));
      }), $ = this.attemptTotal, q = L(), U = T(q, this.attemptTotal - $, L);
      if ({ boundary: V, verticesList: F } = U.result, D = U.kind, !A(-1)) return;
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
  buildWithSupplements(t, e, s, r, i) {
    let o = 0;
    const a = (E, k, y) => {
      const T = i(E, k, y);
      return (O) => (o++, this.attemptTotal++, T(O));
    }, f = (E) => this.buildWithHull(E, a(/* @__PURE__ */ new Map(), E, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm) return f(t);
    if (t === rt.MODE_LOOSE)
      return this.buildLooseWithSupplements(e, s, r, () => f(t));
    const c = t, l = f(c), u = o;
    let h = 0;
    if (!l.boundary || this.strict_status !== rt.STATUS_STRICT) return l;
    const d = Mn(this.tins.forw, this.pointsSet.forw.features, l.boundary.forwHull.all);
    if (d.dropped.length === 0) return l;
    const g = this.edgeNodes.length, p = e.forw.length, x = s.length;
    let S = [], b;
    const M = (E, k) => E.length === k.length && E.every((y, T) => y.every((O, R) => O[0] === k[T][R][0] && O[1] === k[T][R][1])), m = (E) => {
      this.placeSupplements(e, s, { raw: p, gcps: x, edgeNodes: g }, E), S = E;
    }, v = fa({
      edgeBase: g,
      baseCost: u,
      buildCost: () => h,
      snapshot: () => ({ pairs: S, state: this.captureBuild() }),
      restore: ({ pairs: E, state: k }) => {
        m(E), this.restoreBuild(k);
      },
      measure: (E) => {
        m(E);
        const k = this.captureBuild();
        try {
          const y = /* @__PURE__ */ new Map();
          b = { pairs: E, cache: y };
          const { boundary: T } = i(y, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return T ? Mn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(k);
        }
      },
      build: (E, k) => {
        m(E);
        const y = b && M(b.pairs, E) ? b.cache : /* @__PURE__ */ new Map(), T = o;
        let O;
        const R = /* @__PURE__ */ new Set();
        try {
          O = this.buildWithHull(
            c,
            (B) => {
              if (o - T >= k) throw rr;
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
          if (B !== rr) throw B;
          return h += o - T, { culprits: [...R] };
        }
        return h += o - T, !O.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...R] } : {
          result: O,
          analysis: Mn(this.tins.forw, this.pointsSet.forw.features, O.boundary.forwHull.all)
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
    for (const [i, o] of r) {
      const a = Ut(i, o, `e${this.edgeNodes.length}`);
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
      o = pa(s.forw, t.forw, t.edges, i.edgeNodes);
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
    const o = (x) => [...x].sort().join(","), a = (x, S = !1) => {
      const b = o(x), M = r.get(b);
      if (M) return M;
      const m = e(x), w = {
        value: m,
        strict: m.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || S) && (w.state = this.captureBuild()), r.set(b, w), i = w, w;
    }, f = (x) => (i !== x && this.restoreBuild(x.state), i = x, x.value), c = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const u = new Set(c.value.boundary.forwHull.all.map(Me)), h = () => this.pointsSet.forw.features.map(
      (x) => x.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let g = c, p;
    for (let x = 0; x < Ga; x++) {
      const S = zo(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        h()
      ).filter((b) => !d.has(Me(b)));
      if (x === 0 && s?.(S, h()), S.length === 0) break;
      for (const b of S) d.add(Me(b));
      if (g = a(d), !g.value.boundary) break;
      if (g.strict) {
        p = g;
        break;
      }
    }
    if (p) {
      let x = p;
      for (const S of [...d].slice(0, tc)) {
        const b = new Set(d);
        b.delete(S);
        const M = a(b);
        M.strict && (d.delete(S), x = M);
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
  buildTin(t, e, s, r, i = !1, o = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let f = 0; f < e.length; f++) {
      const c = e[f].forw, l = e[f].bakw, u = Ut(c, l, `b${f}`), h = Jt(u);
      a.forw.push(u), a.bakw.push(h);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: Oe(
        r?.forw ?? Ve(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || i ? 1 : Ms
    )), (s === rt.MODE_LOOSE || s === rt.MODE_AUTO && this.strict_status === rt.STATUS_ERROR) && (this.tins.bakw = Oe(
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
function ec(n, t) {
  if (!Array.isArray(n) || !Ae(n[0]) || !Ae(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Bn}`
    );
}
function nc(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(Ae))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Bn}`
      );
  const r = Cn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function sc(n, t, e) {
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
  Dt as EDGE_REQUIRED,
  en as IncrementalMesh,
  ds as MAX_ABS_COORDINATE,
  gs as MAX_EDGE_BENDS,
  Da as MeshModel,
  rt as Tin,
  Ve as constrainedTin,
  Jt as counterPoint,
  Ut as createPoint,
  rt as default,
  ic as findIntersections,
  tr as format_version,
  Xa as insertEdge,
  Va as insertPoint,
  yr as insertSearchIndex,
  Ks as meshFromCompiled,
  $a as movePoint,
  qa as removeEdge,
  za as removePoint,
  Ya as replaceEdgeNodes,
  ps as vertexCalc
};

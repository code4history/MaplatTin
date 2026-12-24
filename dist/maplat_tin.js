import { counterTri as le, worldFileToCrs as sr, Transform as qn, validateWorldFile as Ar, normalizeEdges as Yn, rotateVerticesTriangle as Fe, transformArr as cn } from "@maplat/transform";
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
  if (!Wn(n[0]) || !Wn(n[1]))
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
function jn(n, t, e = {}) {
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
function Wn(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function Ir(n) {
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
function Tr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function Bn(n, t, e) {
  if (n !== null)
    for (var s, r, i, o, a, c, f, u = 0, l = 0, d, h = n.type, g = h === "FeatureCollection", p = h === "Feature", b = g ? n.features.length : 1, S = 0; S < b; S++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        n.features[S].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var y = 0; y < a; y++) {
        var k = 0, m = 0;
        if (o = d ? f.geometries[y] : f, o !== null) {
          c = o.coordinates;
          var w = o.type;
          switch (u = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  c,
                  l,
                  S,
                  k,
                  m
                ) === !1
              )
                return !1;
              l++, k++;
              break;
            case "LineString":
            case "MultiPoint":
              for (s = 0; s < c.length; s++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[s],
                    l,
                    S,
                    k,
                    m
                  ) === !1
                )
                  return !1;
                l++, w === "MultiPoint" && k++;
              }
              w === "LineString" && k++;
              break;
            case "Polygon":
            case "MultiLineString":
              for (s = 0; s < c.length; s++) {
                for (r = 0; r < c[s].length - u; r++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      c[s][r],
                      l,
                      S,
                      k,
                      m
                    ) === !1
                  )
                    return !1;
                  l++;
                }
                w === "MultiLineString" && k++, w === "Polygon" && m++;
              }
              w === "Polygon" && k++;
              break;
            case "MultiPolygon":
              for (s = 0; s < c.length; s++) {
                for (m = 0, r = 0; r < c[s].length; r++) {
                  for (i = 0; i < c[s][r].length - u; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[s][r][i],
                        l,
                        S,
                        k,
                        m
                      ) === !1
                    )
                      return !1;
                    l++;
                  }
                  m++;
                }
                k++;
              }
              break;
            case "GeometryCollection":
              for (s = 0; s < o.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  Bn(o.geometries[s], t, e) === !1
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
const Et = 11102230246251565e-32, tt = 134217729, rr = (3 + 8 * Et) * Et;
function yt(n, t, e, s, r) {
  let i, o, a, c, f = t[0], u = s[0], l = 0, d = 0;
  u > f == u > -f ? (i = f, f = t[++l]) : (i = u, u = s[++d]);
  let h = 0;
  if (l < n && d < e)
    for (u > f == u > -f ? (o = f + i, a = i - (o - f), f = t[++l]) : (o = u + i, a = i - (o - u), u = s[++d]), i = o, a !== 0 && (r[h++] = a); l < n && d < e; )
      u > f == u > -f ? (o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++l]) : (o = i + u, c = o - i, a = i - (o - c) + (u - c), u = s[++d]), i = o, a !== 0 && (r[h++] = a);
  for (; l < n; )
    o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++l], i = o, a !== 0 && (r[h++] = a);
  for (; d < e; )
    o = i + u, c = o - i, a = i - (o - c) + (u - c), u = s[++d], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Rt(n, t, e, s, r, i, o, a) {
  return yt(yt(n, t, e, s, o), o, r, i, a);
}
function W(n, t, e, s) {
  let r, i, o, a, c, f, u, l, d, h, g;
  u = tt * e, h = u - (u - e), g = e - h;
  let p = t[0];
  r = p * e, u = tt * p, l = u - (u - p), d = p - l, o = d * g - (r - l * h - d * h - l * g);
  let b = 0;
  o !== 0 && (s[b++] = o);
  for (let S = 1; S < n; S++)
    p = t[S], a = p * e, u = tt * p, l = u - (u - p), d = p - l, c = d * g - (a - l * h - d * h - l * g), i = r + c, f = i - r, o = r - (i - f) + (c - f), o !== 0 && (s[b++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[b++] = o);
  return (r !== 0 || b === 0) && (s[b++] = r), b;
}
function ir(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function lt(n) {
  return new Float64Array(n);
}
const Nr = (3 + 16 * Et) * Et, Fr = (2 + 12 * Et) * Et, Or = (9 + 64 * Et) * Et * Et, ce = lt(4), Gn = lt(8), Kn = lt(12), Hn = lt(16), _t = lt(4);
function Br(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, b, S, y, k, m, w, v, E, M;
  const x = n - r, _ = e - r, F = t - i, O = s - i;
  m = x * O, d = tt * x, h = d - (d - x), g = x - h, d = tt * O, p = d - (d - O), b = O - p, w = g * b - (m - h * p - g * p - h * b), v = F * _, d = tt * F, h = d - (d - F), g = F - h, d = tt * _, p = d - (d - _), b = _ - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, ce[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, ce[1] = k - (S + l) + (l - v), M = y + S, l = M - y, ce[2] = y - (M - l) + (S - l), ce[3] = M;
  let R = ir(4, ce), A = Fr * o;
  if (R >= A || -R >= A || (l = n - x, a = n - (x + l) + (l - r), l = e - _, f = e - (_ + l) + (l - r), l = t - F, c = t - (F + l) + (l - i), l = s - O, u = s - (O + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (A = Or * o + rr * Math.abs(R), R += x * u + O * a - (F * f + _ * c), R >= A || -R >= A)) return R;
  m = a * O, d = tt * a, h = d - (d - a), g = a - h, d = tt * O, p = d - (d - O), b = O - p, w = g * b - (m - h * p - g * p - h * b), v = c * _, d = tt * c, h = d - (d - c), g = c - h, d = tt * _, p = d - (d - _), b = _ - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, _t[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, _t[1] = k - (S + l) + (l - v), M = y + S, l = M - y, _t[2] = y - (M - l) + (S - l), _t[3] = M;
  const N = yt(4, ce, 4, _t, Gn);
  m = x * u, d = tt * x, h = d - (d - x), g = x - h, d = tt * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = F * f, d = tt * F, h = d - (d - F), g = F - h, d = tt * f, p = d - (d - f), b = f - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, _t[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, _t[1] = k - (S + l) + (l - v), M = y + S, l = M - y, _t[2] = y - (M - l) + (S - l), _t[3] = M;
  const I = yt(N, Gn, 4, _t, Kn);
  m = a * u, d = tt * a, h = d - (d - a), g = a - h, d = tt * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = tt * c, h = d - (d - c), g = c - h, d = tt * f, p = d - (d - f), b = f - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, _t[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, _t[1] = k - (S + l) + (l - v), M = y + S, l = M - y, _t[2] = y - (M - l) + (S - l), _t[3] = M;
  const B = yt(I, Kn, 4, _t, Hn);
  return Hn[B - 1];
}
function at(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a, f = Math.abs(o + a);
  return Math.abs(c) >= Nr * f ? c : -Br(n, t, e, s, r, i, f);
}
const Rr = (10 + 96 * Et) * Et, Cr = (4 + 48 * Et) * Et, Pr = (44 + 576 * Et) * Et * Et, Wt = lt(4), Gt = lt(4), Kt = lt(4), Lt = lt(4), $t = lt(4), Vt = lt(4), At = lt(4), It = lt(4), fn = lt(8), ln = lt(8), un = lt(8), hn = lt(8), dn = lt(8), gn = lt(8), Oe = lt(8), Be = lt(8), Re = lt(8), ee = lt(4), ne = lt(4), se = lt(4), nt = lt(8), it = lt(16), dt = lt(16), gt = lt(16), ut = lt(32), Ht = lt(32), wt = lt(48), Ft = lt(64);
let ge = lt(1152), pn = lt(1152);
function vt(n, t, e) {
  n = yt(n, ge, t, e, pn);
  const s = ge;
  return ge = pn, pn = s, n;
}
function Dr(n, t, e, s, r, i, o, a, c) {
  let f, u, l, d, h, g, p, b, S, y, k, m, w, v, E, M, x, _, F, O, R, A, N, I, B, P, D, T, L, $, V, Y, U, q, X;
  const G = n - o, H = e - o, J = r - o, Z = t - a, K = s - a, Q = i - a;
  V = H * Q, N = tt * H, I = N - (N - H), B = H - I, N = tt * Q, P = N - (N - Q), D = Q - P, Y = B * D - (V - I * P - B * P - I * D), U = J * K, N = tt * J, I = N - (N - J), B = J - I, N = tt * K, P = N - (N - K), D = K - P, q = B * D - (U - I * P - B * P - I * D), T = Y - q, A = Y - T, Wt[0] = Y - (T + A) + (A - q), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ - U, A = $ - T, Wt[1] = $ - (T + A) + (A - U), X = L + T, A = X - L, Wt[2] = L - (X - A) + (T - A), Wt[3] = X, V = J * Z, N = tt * J, I = N - (N - J), B = J - I, N = tt * Z, P = N - (N - Z), D = Z - P, Y = B * D - (V - I * P - B * P - I * D), U = G * Q, N = tt * G, I = N - (N - G), B = G - I, N = tt * Q, P = N - (N - Q), D = Q - P, q = B * D - (U - I * P - B * P - I * D), T = Y - q, A = Y - T, Gt[0] = Y - (T + A) + (A - q), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ - U, A = $ - T, Gt[1] = $ - (T + A) + (A - U), X = L + T, A = X - L, Gt[2] = L - (X - A) + (T - A), Gt[3] = X, V = G * K, N = tt * G, I = N - (N - G), B = G - I, N = tt * K, P = N - (N - K), D = K - P, Y = B * D - (V - I * P - B * P - I * D), U = H * Z, N = tt * H, I = N - (N - H), B = H - I, N = tt * Z, P = N - (N - Z), D = Z - P, q = B * D - (U - I * P - B * P - I * D), T = Y - q, A = Y - T, Kt[0] = Y - (T + A) + (A - q), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ - U, A = $ - T, Kt[1] = $ - (T + A) + (A - U), X = L + T, A = X - L, Kt[2] = L - (X - A) + (T - A), Kt[3] = X, f = yt(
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
      Ft
    ),
    Ft,
    yt(
      W(W(4, Kt, J, nt), nt, J, it),
      it,
      W(W(4, Kt, Q, nt), nt, Q, dt),
      dt,
      ut
    ),
    ut,
    ge
  );
  let ot = ir(f, ge), C = Cr * c;
  if (ot >= C || -ot >= C || (A = n - G, u = n - (G + A) + (A - o), A = t - Z, h = t - (Z + A) + (A - a), A = e - H, l = e - (H + A) + (A - o), A = s - K, g = s - (K + A) + (A - a), A = r - J, d = r - (J + A) + (A - o), A = i - Q, p = i - (Q + A) + (A - a), u === 0 && l === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (C = Pr * c + rr * Math.abs(ot), ot += (G * G + Z * Z) * (H * p + Q * l - (K * d + J * g)) + 2 * (G * u + Z * h) * (H * Q - K * J) + ((H * H + K * K) * (J * h + Z * d - (Q * u + G * p)) + 2 * (H * l + K * g) * (J * Z - Q * G)) + ((J * J + Q * Q) * (G * g + K * u - (Z * l + H * h)) + 2 * (J * d + Q * p) * (G * K - Z * H)), ot >= C || -ot >= C))
    return ot;
  if ((l !== 0 || g !== 0 || d !== 0 || p !== 0) && (V = G * G, N = tt * G, I = N - (N - G), B = G - I, Y = B * B - (V - I * I - (I + I) * B), U = Z * Z, N = tt * Z, I = N - (N - Z), B = Z - I, q = B * B - (U - I * I - (I + I) * B), T = Y + q, A = T - Y, Lt[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, Lt[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, Lt[2] = L - (X - A) + (T - A), Lt[3] = X), (d !== 0 || p !== 0 || u !== 0 || h !== 0) && (V = H * H, N = tt * H, I = N - (N - H), B = H - I, Y = B * B - (V - I * I - (I + I) * B), U = K * K, N = tt * K, I = N - (N - K), B = K - I, q = B * B - (U - I * I - (I + I) * B), T = Y + q, A = T - Y, $t[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, $t[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, $t[2] = L - (X - A) + (T - A), $t[3] = X), (u !== 0 || h !== 0 || l !== 0 || g !== 0) && (V = J * J, N = tt * J, I = N - (N - J), B = J - I, Y = B * B - (V - I * I - (I + I) * B), U = Q * Q, N = tt * Q, I = N - (N - Q), B = Q - I, q = B * B - (U - I * I - (I + I) * B), T = Y + q, A = T - Y, Vt[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, Vt[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, Vt[2] = L - (X - A) + (T - A), Vt[3] = X), u !== 0 && (b = W(4, Wt, u, fn), f = vt(f, Rt(
    W(b, fn, 2 * G, it),
    it,
    W(W(4, Vt, u, nt), nt, K, dt),
    dt,
    W(W(4, $t, u, nt), nt, -Q, gt),
    gt,
    ut,
    wt
  ), wt)), h !== 0 && (S = W(4, Wt, h, ln), f = vt(f, Rt(
    W(S, ln, 2 * Z, it),
    it,
    W(W(4, $t, h, nt), nt, J, dt),
    dt,
    W(W(4, Vt, h, nt), nt, -H, gt),
    gt,
    ut,
    wt
  ), wt)), l !== 0 && (y = W(4, Gt, l, un), f = vt(f, Rt(
    W(y, un, 2 * H, it),
    it,
    W(W(4, Lt, l, nt), nt, Q, dt),
    dt,
    W(W(4, Vt, l, nt), nt, -Z, gt),
    gt,
    ut,
    wt
  ), wt)), g !== 0 && (k = W(4, Gt, g, hn), f = vt(f, Rt(
    W(k, hn, 2 * K, it),
    it,
    W(W(4, Vt, g, nt), nt, G, dt),
    dt,
    W(W(4, Lt, g, nt), nt, -J, gt),
    gt,
    ut,
    wt
  ), wt)), d !== 0 && (m = W(4, Kt, d, dn), f = vt(f, Rt(
    W(m, dn, 2 * J, it),
    it,
    W(W(4, $t, d, nt), nt, Z, dt),
    dt,
    W(W(4, Lt, d, nt), nt, -K, gt),
    gt,
    ut,
    wt
  ), wt)), p !== 0 && (w = W(4, Kt, p, gn), f = vt(f, Rt(
    W(w, gn, 2 * Q, it),
    it,
    W(W(4, Lt, p, nt), nt, H, dt),
    dt,
    W(W(4, $t, p, nt), nt, -G, gt),
    gt,
    ut,
    wt
  ), wt)), u !== 0 || h !== 0) {
    if (l !== 0 || g !== 0 || d !== 0 || p !== 0 ? (V = l * Q, N = tt * l, I = N - (N - l), B = l - I, N = tt * Q, P = N - (N - Q), D = Q - P, Y = B * D - (V - I * P - B * P - I * D), U = H * p, N = tt * H, I = N - (N - H), B = H - I, N = tt * p, P = N - (N - p), D = p - P, q = B * D - (U - I * P - B * P - I * D), T = Y + q, A = T - Y, At[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, At[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, At[2] = L - (X - A) + (T - A), At[3] = X, V = d * -K, N = tt * d, I = N - (N - d), B = d - I, N = tt * -K, P = N - (N - -K), D = -K - P, Y = B * D - (V - I * P - B * P - I * D), U = J * -g, N = tt * J, I = N - (N - J), B = J - I, N = tt * -g, P = N - (N - -g), D = -g - P, q = B * D - (U - I * P - B * P - I * D), T = Y + q, A = T - Y, It[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, It[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, It[2] = L - (X - A) + (T - A), It[3] = X, E = yt(4, At, 4, It, Be), V = l * p, N = tt * l, I = N - (N - l), B = l - I, N = tt * p, P = N - (N - p), D = p - P, Y = B * D - (V - I * P - B * P - I * D), U = d * g, N = tt * d, I = N - (N - d), B = d - I, N = tt * g, P = N - (N - g), D = g - P, q = B * D - (U - I * P - B * P - I * D), T = Y - q, A = Y - T, ne[0] = Y - (T + A) + (A - q), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ - U, A = $ - T, ne[1] = $ - (T + A) + (A - U), X = L + T, A = X - L, ne[2] = L - (X - A) + (T - A), ne[3] = X, _ = 4) : (Be[0] = 0, E = 1, ne[0] = 0, _ = 1), u !== 0) {
      const z = W(E, Be, u, gt);
      f = vt(f, yt(
        W(b, fn, u, it),
        it,
        W(z, gt, 2 * G, ut),
        ut,
        wt
      ), wt);
      const j = W(_, ne, u, nt);
      f = vt(f, Rt(
        W(j, nt, 2 * G, it),
        it,
        W(j, nt, u, dt),
        dt,
        W(z, gt, u, ut),
        ut,
        Ht,
        Ft
      ), Ft), g !== 0 && (f = vt(f, W(W(4, Vt, u, nt), nt, g, it), it)), p !== 0 && (f = vt(f, W(W(4, $t, -u, nt), nt, p, it), it));
    }
    if (h !== 0) {
      const z = W(E, Be, h, gt);
      f = vt(f, yt(
        W(S, ln, h, it),
        it,
        W(z, gt, 2 * Z, ut),
        ut,
        wt
      ), wt);
      const j = W(_, ne, h, nt);
      f = vt(f, Rt(
        W(j, nt, 2 * Z, it),
        it,
        W(j, nt, h, dt),
        dt,
        W(z, gt, h, ut),
        ut,
        Ht,
        Ft
      ), Ft);
    }
  }
  if (l !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || u !== 0 || h !== 0 ? (V = d * Z, N = tt * d, I = N - (N - d), B = d - I, N = tt * Z, P = N - (N - Z), D = Z - P, Y = B * D - (V - I * P - B * P - I * D), U = J * h, N = tt * J, I = N - (N - J), B = J - I, N = tt * h, P = N - (N - h), D = h - P, q = B * D - (U - I * P - B * P - I * D), T = Y + q, A = T - Y, At[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, At[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, At[2] = L - (X - A) + (T - A), At[3] = X, O = -Q, R = -p, V = u * O, N = tt * u, I = N - (N - u), B = u - I, N = tt * O, P = N - (N - O), D = O - P, Y = B * D - (V - I * P - B * P - I * D), U = G * R, N = tt * G, I = N - (N - G), B = G - I, N = tt * R, P = N - (N - R), D = R - P, q = B * D - (U - I * P - B * P - I * D), T = Y + q, A = T - Y, It[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, It[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, It[2] = L - (X - A) + (T - A), It[3] = X, M = yt(4, At, 4, It, Re), V = d * h, N = tt * d, I = N - (N - d), B = d - I, N = tt * h, P = N - (N - h), D = h - P, Y = B * D - (V - I * P - B * P - I * D), U = u * p, N = tt * u, I = N - (N - u), B = u - I, N = tt * p, P = N - (N - p), D = p - P, q = B * D - (U - I * P - B * P - I * D), T = Y - q, A = Y - T, se[0] = Y - (T + A) + (A - q), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ - U, A = $ - T, se[1] = $ - (T + A) + (A - U), X = L + T, A = X - L, se[2] = L - (X - A) + (T - A), se[3] = X, F = 4) : (Re[0] = 0, M = 1, se[0] = 0, F = 1), l !== 0) {
      const z = W(M, Re, l, gt);
      f = vt(f, yt(
        W(y, un, l, it),
        it,
        W(z, gt, 2 * H, ut),
        ut,
        wt
      ), wt);
      const j = W(F, se, l, nt);
      f = vt(f, Rt(
        W(j, nt, 2 * H, it),
        it,
        W(j, nt, l, dt),
        dt,
        W(z, gt, l, ut),
        ut,
        Ht,
        Ft
      ), Ft), p !== 0 && (f = vt(f, W(W(4, Lt, l, nt), nt, p, it), it)), h !== 0 && (f = vt(f, W(W(4, Vt, -l, nt), nt, h, it), it));
    }
    if (g !== 0) {
      const z = W(M, Re, g, gt);
      f = vt(f, yt(
        W(k, hn, g, it),
        it,
        W(z, gt, 2 * K, ut),
        ut,
        wt
      ), wt);
      const j = W(F, se, g, nt);
      f = vt(f, Rt(
        W(j, nt, 2 * K, it),
        it,
        W(j, nt, g, dt),
        dt,
        W(z, gt, g, ut),
        ut,
        Ht,
        Ft
      ), Ft);
    }
  }
  if (d !== 0 || p !== 0) {
    if (u !== 0 || h !== 0 || l !== 0 || g !== 0 ? (V = u * K, N = tt * u, I = N - (N - u), B = u - I, N = tt * K, P = N - (N - K), D = K - P, Y = B * D - (V - I * P - B * P - I * D), U = G * g, N = tt * G, I = N - (N - G), B = G - I, N = tt * g, P = N - (N - g), D = g - P, q = B * D - (U - I * P - B * P - I * D), T = Y + q, A = T - Y, At[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, At[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, At[2] = L - (X - A) + (T - A), At[3] = X, O = -Z, R = -h, V = l * O, N = tt * l, I = N - (N - l), B = l - I, N = tt * O, P = N - (N - O), D = O - P, Y = B * D - (V - I * P - B * P - I * D), U = H * R, N = tt * H, I = N - (N - H), B = H - I, N = tt * R, P = N - (N - R), D = R - P, q = B * D - (U - I * P - B * P - I * D), T = Y + q, A = T - Y, It[0] = Y - (T - A) + (q - A), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ + U, A = T - $, It[1] = $ - (T - A) + (U - A), X = L + T, A = X - L, It[2] = L - (X - A) + (T - A), It[3] = X, v = yt(4, At, 4, It, Oe), V = u * g, N = tt * u, I = N - (N - u), B = u - I, N = tt * g, P = N - (N - g), D = g - P, Y = B * D - (V - I * P - B * P - I * D), U = l * h, N = tt * l, I = N - (N - l), B = l - I, N = tt * h, P = N - (N - h), D = h - P, q = B * D - (U - I * P - B * P - I * D), T = Y - q, A = Y - T, ee[0] = Y - (T + A) + (A - q), L = V + T, A = L - V, $ = V - (L - A) + (T - A), T = $ - U, A = $ - T, ee[1] = $ - (T + A) + (A - U), X = L + T, A = X - L, ee[2] = L - (X - A) + (T - A), ee[3] = X, x = 4) : (Oe[0] = 0, v = 1, ee[0] = 0, x = 1), d !== 0) {
      const z = W(v, Oe, d, gt);
      f = vt(f, yt(
        W(m, dn, d, it),
        it,
        W(z, gt, 2 * J, ut),
        ut,
        wt
      ), wt);
      const j = W(x, ee, d, nt);
      f = vt(f, Rt(
        W(j, nt, 2 * J, it),
        it,
        W(j, nt, d, dt),
        dt,
        W(z, gt, d, ut),
        ut,
        Ht,
        Ft
      ), Ft), h !== 0 && (f = vt(f, W(W(4, $t, d, nt), nt, h, it), it)), g !== 0 && (f = vt(f, W(W(4, Lt, -d, nt), nt, g, it), it));
    }
    if (p !== 0) {
      const z = W(v, Oe, p, gt);
      f = vt(f, yt(
        W(w, gn, p, it),
        it,
        W(z, gt, 2 * Q, ut),
        ut,
        wt
      ), wt);
      const j = W(x, ee, p, nt);
      f = vt(f, Rt(
        W(j, nt, 2 * Q, it),
        it,
        W(j, nt, p, dt),
        dt,
        W(z, gt, p, ut),
        ut,
        Ht,
        Ft
      ), Ft);
    }
  }
  return ge[f - 1];
}
function ve(n, t, e, s, r, i, o, a) {
  const c = n - o, f = e - o, u = r - o, l = t - a, d = s - a, h = i - a, g = f * h, p = u * d, b = c * c + l * l, S = u * l, y = c * h, k = f * f + d * d, m = c * d, w = f * l, v = u * u + h * h, E = b * (g - p) + k * (S - y) + v * (m - w), M = (Math.abs(g) + Math.abs(p)) * b + (Math.abs(S) + Math.abs(y)) * k + (Math.abs(m) + Math.abs(w)) * v, x = Rr * M;
  return E > x || -E > x ? E : Dr(n, t, e, s, r, i, o, a, M);
}
function Lr(n, t) {
  var e, s, r = 0, i, o, a, c, f, u, l, d = n[0], h = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], b = p.length - 1;
    if (u = p[0], u[0] !== p[b][0] && u[1] !== p[b][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = u[0] - d, a = u[1] - h, s; s < b; s++) {
      if (l = p[s + 1], c = l[0] - d, f = l[1] - h, a === 0 && f === 0) {
        if (c <= 0 && o >= 0 || o <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (i = at(o, c, a, f, 0, 0), i === 0)
          return 0;
        (i > 0 && f > 0 && a <= 0 || i < 0 && f <= 0 && a > 0) && r++;
      }
      u = l, a = f, o = c;
    }
  }
  return r % 2 !== 0;
}
function mn(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = Ir(n), r = Tr(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && $r(s, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Lr(s, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function $r(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Rn {
  constructor(t = [], e = Vr) {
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
      const c = o + 1;
      if (c < this.length && s(e[c], a) < 0 && (o = c, a = e[c]), s(a, i) >= 0) break;
      e[t] = a, t = o;
    }
    e[t] = i;
  }
}
function Vr(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const zr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rn
}, Symbol.toStringTag, { value: "Module" })), Yt = 11102230246251565e-32, St = 134217729, Ur = (3 + 8 * Yt) * Yt;
function wn(n, t, e, s, r) {
  let i, o, a, c, f = t[0], u = s[0], l = 0, d = 0;
  u > f == u > -f ? (i = f, f = t[++l]) : (i = u, u = s[++d]);
  let h = 0;
  if (l < n && d < e)
    for (u > f == u > -f ? (o = f + i, a = i - (o - f), f = t[++l]) : (o = u + i, a = i - (o - u), u = s[++d]), i = o, a !== 0 && (r[h++] = a); l < n && d < e; )
      u > f == u > -f ? (o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++l]) : (o = i + u, c = o - i, a = i - (o - c) + (u - c), u = s[++d]), i = o, a !== 0 && (r[h++] = a);
  for (; l < n; )
    o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++l], i = o, a !== 0 && (r[h++] = a);
  for (; d < e; )
    o = i + u, c = o - i, a = i - (o - c) + (u - c), u = s[++d], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Xr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Ne(n) {
  return new Float64Array(n);
}
const qr = (3 + 16 * Yt) * Yt, Yr = (2 + 12 * Yt) * Yt, jr = (9 + 64 * Yt) * Yt * Yt, fe = Ne(4), Jn = Ne(8), Qn = Ne(12), Zn = Ne(16), Tt = Ne(4);
function Wr(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, b, S, y, k, m, w, v, E, M;
  const x = n - r, _ = e - r, F = t - i, O = s - i;
  m = x * O, d = St * x, h = d - (d - x), g = x - h, d = St * O, p = d - (d - O), b = O - p, w = g * b - (m - h * p - g * p - h * b), v = F * _, d = St * F, h = d - (d - F), g = F - h, d = St * _, p = d - (d - _), b = _ - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, fe[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, fe[1] = k - (S + l) + (l - v), M = y + S, l = M - y, fe[2] = y - (M - l) + (S - l), fe[3] = M;
  let R = Xr(4, fe), A = Yr * o;
  if (R >= A || -R >= A || (l = n - x, a = n - (x + l) + (l - r), l = e - _, f = e - (_ + l) + (l - r), l = t - F, c = t - (F + l) + (l - i), l = s - O, u = s - (O + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (A = jr * o + Ur * Math.abs(R), R += x * u + O * a - (F * f + _ * c), R >= A || -R >= A)) return R;
  m = a * O, d = St * a, h = d - (d - a), g = a - h, d = St * O, p = d - (d - O), b = O - p, w = g * b - (m - h * p - g * p - h * b), v = c * _, d = St * c, h = d - (d - c), g = c - h, d = St * _, p = d - (d - _), b = _ - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, Tt[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, Tt[1] = k - (S + l) + (l - v), M = y + S, l = M - y, Tt[2] = y - (M - l) + (S - l), Tt[3] = M;
  const N = wn(4, fe, 4, Tt, Jn);
  m = x * u, d = St * x, h = d - (d - x), g = x - h, d = St * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = F * f, d = St * F, h = d - (d - F), g = F - h, d = St * f, p = d - (d - f), b = f - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, Tt[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, Tt[1] = k - (S + l) + (l - v), M = y + S, l = M - y, Tt[2] = y - (M - l) + (S - l), Tt[3] = M;
  const I = wn(N, Jn, 4, Tt, Qn);
  m = a * u, d = St * a, h = d - (d - a), g = a - h, d = St * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = St * c, h = d - (d - c), g = c - h, d = St * f, p = d - (d - f), b = f - p, E = g * b - (v - h * p - g * p - h * b), S = w - E, l = w - S, Tt[0] = w - (S + l) + (l - E), y = m + S, l = y - m, k = m - (y - l) + (S - l), S = k - v, l = k - S, Tt[1] = k - (S + l) + (l - v), M = y + S, l = M - y, Tt[2] = y - (M - l) + (S - l), Tt[3] = M;
  const B = wn(I, Qn, 4, Tt, Zn);
  return Zn[B - 1];
}
function ts(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return c;
  const f = Math.abs(o + a);
  return Math.abs(c) >= qr * f ? c : -Wr(n, t, e, s, r, i, f);
}
function Gr(n, t) {
  const e = new Rn([], or);
  return Hr(n, e), Jr(e, t);
}
function or(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function Kr(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Hr(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      es(e[s], t);
  } else
    es(n, t);
}
var Ce = 0, Pe = 0, De = 0;
function es(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let i = 0; i < s[r].length; i++) {
      let o = s[r][i][0], a = null;
      Pe = Pe + 1;
      for (let c = 0; c < s[r][i].length - 1; c++) {
        a = s[r][i][c + 1];
        const f = new ns(o, Ce, Pe, De), u = new ns(a, Ce, Pe, De + 1);
        f.otherEvent = u, u.otherEvent = f, or(f, u) > 0 ? (u.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, u.isLeftEndpoint = !1), t.push(f), t.push(u), o = a, De = De + 1;
      }
    }
  Ce = Ce + 1;
}
var ns = class {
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
function Jr(n, t = !1) {
  const e = [], s = new Rn([], Kr);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const i = new Qr(r);
      for (let o = 0; o < s.data.length; o++) {
        const a = s.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = Zr(i, a);
        c !== !1 && e.push(c);
      }
      s.push(i);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Qr = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function Zr(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, i = n.rightSweepEvent.p.y, o = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, u = ts(e, s, r, i, o, a), l = ts(e, s, r, i, c, f);
  if (u > 0 && l > 0) return !1;
  if (u < 0 && l < 0) return !1;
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
  const d = (f - a) * (r - e) - (c - o) * (i - s), h = (c - o) * (s - a) - (f - a) * (e - o), g = (r - e) * (s - a) - (i - s) * (e - o);
  if (d === 0)
    return !1;
  const p = h / d, b = g / d;
  if (p >= 0 && p <= 1 && b >= 0 && b <= 1) {
    const S = e + p * (r - e), y = s + p * (i - s);
    return [S, y];
  }
  return !1;
}
function ti(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(_e(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(_e(t));
  const o = Gr(
    bt(i),
    r
  );
  let a = [];
  if (s) {
    const c = {};
    o.forEach((f) => {
      const u = f.join(",");
      c[u] || (c[u] = !0, a.push(f));
    });
  } else
    a = o;
  return bt(a.map((c) => oe(c)));
}
function ei(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function ni(n) {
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
function si(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return Bn(
    n,
    function(i) {
      e += i[0], s += i[1], r++;
    },
    !0
  ), oe([e / r, s / r], t.properties);
}
var Le = { exports: {} }, Ye = { exports: {} }, ri = Ye.exports, ss;
function ii() {
  return ss || (ss = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(ri, function() {
      function e(y, k, m, w, v) {
        (function E(M, x, _, F, O) {
          for (; F > _; ) {
            if (F - _ > 600) {
              var R = F - _ + 1, A = x - _ + 1, N = Math.log(R), I = 0.5 * Math.exp(2 * N / 3), B = 0.5 * Math.sqrt(N * I * (R - I) / R) * (A - R / 2 < 0 ? -1 : 1), P = Math.max(_, Math.floor(x - A * I / R + B)), D = Math.min(F, Math.floor(x + (R - A) * I / R + B));
              E(M, x, P, D, O);
            }
            var T = M[x], L = _, $ = F;
            for (s(M, _, x), O(M[F], T) > 0 && s(M, _, F); L < $; ) {
              for (s(M, L, $), L++, $--; O(M[L], T) < 0; ) L++;
              for (; O(M[$], T) > 0; ) $--;
            }
            O(M[_], T) === 0 ? s(M, _, $) : s(M, ++$, F), $ <= x && (_ = $ + 1), x <= $ && (F = $ - 1);
          }
        })(y, k, m || 0, w || y.length - 1, v || r);
      }
      function s(y, k, m) {
        var w = y[k];
        y[k] = y[m], y[m] = w;
      }
      function r(y, k) {
        return y < k ? -1 : y > k ? 1 : 0;
      }
      var i = function(y) {
        y === void 0 && (y = 9), this._maxEntries = Math.max(4, y), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function o(y, k, m) {
        if (!m) return k.indexOf(y);
        for (var w = 0; w < k.length; w++) if (m(y, k[w])) return w;
        return -1;
      }
      function a(y, k) {
        c(y, 0, y.children.length, k, y);
      }
      function c(y, k, m, w, v) {
        v || (v = b(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var E = k; E < m; E++) {
          var M = y.children[E];
          f(v, y.leaf ? w(M) : M);
        }
        return v;
      }
      function f(y, k) {
        return y.minX = Math.min(y.minX, k.minX), y.minY = Math.min(y.minY, k.minY), y.maxX = Math.max(y.maxX, k.maxX), y.maxY = Math.max(y.maxY, k.maxY), y;
      }
      function u(y, k) {
        return y.minX - k.minX;
      }
      function l(y, k) {
        return y.minY - k.minY;
      }
      function d(y) {
        return (y.maxX - y.minX) * (y.maxY - y.minY);
      }
      function h(y) {
        return y.maxX - y.minX + (y.maxY - y.minY);
      }
      function g(y, k) {
        return y.minX <= k.minX && y.minY <= k.minY && k.maxX <= y.maxX && k.maxY <= y.maxY;
      }
      function p(y, k) {
        return k.minX <= y.maxX && k.minY <= y.maxY && k.maxX >= y.minX && k.maxY >= y.minY;
      }
      function b(y) {
        return { children: y, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function S(y, k, m, w, v) {
        for (var E = [k, m]; E.length; ) if (!((m = E.pop()) - (k = E.pop()) <= w)) {
          var M = k + Math.ceil((m - k) / w / 2) * w;
          e(y, M, k, m, v), E.push(k, M, M, m);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(y) {
        var k = this.data, m = [];
        if (!p(y, k)) return m;
        for (var w = this.toBBox, v = []; k; ) {
          for (var E = 0; E < k.children.length; E++) {
            var M = k.children[E], x = k.leaf ? w(M) : M;
            p(y, x) && (k.leaf ? m.push(M) : g(y, x) ? this._all(M, m) : v.push(M));
          }
          k = v.pop();
        }
        return m;
      }, i.prototype.collides = function(y) {
        var k = this.data;
        if (!p(y, k)) return !1;
        for (var m = []; k; ) {
          for (var w = 0; w < k.children.length; w++) {
            var v = k.children[w], E = k.leaf ? this.toBBox(v) : v;
            if (p(y, E)) {
              if (k.leaf || g(y, E)) return !0;
              m.push(v);
            }
          }
          k = m.pop();
        }
        return !1;
      }, i.prototype.load = function(y) {
        if (!y || !y.length) return this;
        if (y.length < this._minEntries) {
          for (var k = 0; k < y.length; k++) this.insert(y[k]);
          return this;
        }
        var m = this._build(y.slice(), 0, y.length - 1, 0);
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
      }, i.prototype.insert = function(y) {
        return y && this._insert(y, this.data.height - 1), this;
      }, i.prototype.clear = function() {
        return this.data = b([]), this;
      }, i.prototype.remove = function(y, k) {
        if (!y) return this;
        for (var m, w, v, E = this.data, M = this.toBBox(y), x = [], _ = []; E || x.length; ) {
          if (E || (E = x.pop(), w = x[x.length - 1], m = _.pop(), v = !0), E.leaf) {
            var F = o(y, E.children, k);
            if (F !== -1) return E.children.splice(F, 1), x.push(E), this._condense(x), this;
          }
          v || E.leaf || !g(E, M) ? w ? (m++, E = w.children[m], v = !1) : E = null : (x.push(E), _.push(m), m = 0, w = E, E = E.children[0]);
        }
        return this;
      }, i.prototype.toBBox = function(y) {
        return y;
      }, i.prototype.compareMinX = function(y, k) {
        return y.minX - k.minX;
      }, i.prototype.compareMinY = function(y, k) {
        return y.minY - k.minY;
      }, i.prototype.toJSON = function() {
        return this.data;
      }, i.prototype.fromJSON = function(y) {
        return this.data = y, this;
      }, i.prototype._all = function(y, k) {
        for (var m = []; y; ) y.leaf ? k.push.apply(k, y.children) : m.push.apply(m, y.children), y = m.pop();
        return k;
      }, i.prototype._build = function(y, k, m, w) {
        var v, E = m - k + 1, M = this._maxEntries;
        if (E <= M) return a(v = b(y.slice(k, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(E) / Math.log(M)), M = Math.ceil(E / Math.pow(M, w - 1))), (v = b([])).leaf = !1, v.height = w;
        var x = Math.ceil(E / M), _ = x * Math.ceil(Math.sqrt(M));
        S(y, k, m, _, this.compareMinX);
        for (var F = k; F <= m; F += _) {
          var O = Math.min(F + _ - 1, m);
          S(y, F, O, x, this.compareMinY);
          for (var R = F; R <= O; R += x) {
            var A = Math.min(R + x - 1, O);
            v.children.push(this._build(y, R, A, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(y, k, m, w) {
        for (; w.push(k), !k.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, E = 1 / 0, M = void 0, x = 0; x < k.children.length; x++) {
            var _ = k.children[x], F = d(_), O = (R = y, A = _, (Math.max(A.maxX, R.maxX) - Math.min(A.minX, R.minX)) * (Math.max(A.maxY, R.maxY) - Math.min(A.minY, R.minY)) - F);
            O < E ? (E = O, v = F < v ? F : v, M = _) : O === E && F < v && (v = F, M = _);
          }
          k = M || k.children[0];
        }
        var R, A;
        return k;
      }, i.prototype._insert = function(y, k, m) {
        var w = m ? y : this.toBBox(y), v = [], E = this._chooseSubtree(w, this.data, k, v);
        for (E.children.push(y), f(E, w); k >= 0 && v[k].children.length > this._maxEntries; ) this._split(v, k), k--;
        this._adjustParentBBoxes(w, v, k);
      }, i.prototype._split = function(y, k) {
        var m = y[k], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var E = this._chooseSplitIndex(m, v, w), M = b(m.children.splice(E, m.children.length - E));
        M.height = m.height, M.leaf = m.leaf, a(m, this.toBBox), a(M, this.toBBox), k ? y[k - 1].children.push(M) : this._splitRoot(m, M);
      }, i.prototype._splitRoot = function(y, k) {
        this.data = b([y, k]), this.data.height = y.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(y, k, m) {
        for (var w, v, E, M, x, _, F, O = 1 / 0, R = 1 / 0, A = k; A <= m - k; A++) {
          var N = c(y, 0, A, this.toBBox), I = c(y, A, m, this.toBBox), B = (v = N, E = I, M = void 0, x = void 0, _ = void 0, F = void 0, M = Math.max(v.minX, E.minX), x = Math.max(v.minY, E.minY), _ = Math.min(v.maxX, E.maxX), F = Math.min(v.maxY, E.maxY), Math.max(0, _ - M) * Math.max(0, F - x)), P = d(N) + d(I);
          B < O ? (O = B, w = A, R = P < R ? P : R) : B === O && P < R && (R = P, w = A);
        }
        return w || m - k;
      }, i.prototype._chooseSplitAxis = function(y, k, m) {
        var w = y.leaf ? this.compareMinX : u, v = y.leaf ? this.compareMinY : l;
        this._allDistMargin(y, k, m, w) < this._allDistMargin(y, k, m, v) && y.children.sort(w);
      }, i.prototype._allDistMargin = function(y, k, m, w) {
        y.children.sort(w);
        for (var v = this.toBBox, E = c(y, 0, k, v), M = c(y, m - k, m, v), x = h(E) + h(M), _ = k; _ < m - k; _++) {
          var F = y.children[_];
          f(E, y.leaf ? v(F) : F), x += h(E);
        }
        for (var O = m - k - 1; O >= k; O--) {
          var R = y.children[O];
          f(M, y.leaf ? v(R) : R), x += h(M);
        }
        return x;
      }, i.prototype._adjustParentBBoxes = function(y, k, m) {
        for (var w = m; w >= 0; w--) f(k[w], y);
      }, i.prototype._condense = function(y) {
        for (var k = y.length - 1, m = void 0; k >= 0; k--) y[k].children.length === 0 ? k > 0 ? (m = y[k - 1].children).splice(m.indexOf(y[k]), 1) : this.clear() : a(y[k], this.toBBox);
      }, i;
    });
  })(Ye)), Ye.exports;
}
const oi = /* @__PURE__ */ ni(zr);
var be = { exports: {} }, vn, rs;
function ai() {
  return rs || (rs = 1, vn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = (r - s) / 2, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[s + f * 2 + 0], d = e[s + f * 2 + 1], h = e[s + u * 2 + 0], g = e[s + u * 2 + 1], p = d > o != g > o && i < (h - l) * (o - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), vn;
}
var bn, is;
function ci() {
  return is || (is = 1, bn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = r - s, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[f + s][0], d = e[f + s][1], h = e[u + s][0], g = e[u + s][1], p = d > o != g > o && i < (h - l) * (o - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), bn;
}
var os;
function fi() {
  if (os) return be.exports;
  os = 1;
  var n = ai(), t = ci();
  return be.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, be.exports.nested = t, be.exports.flat = n, be.exports;
}
var xe = { exports: {} }, li = xe.exports, as;
function ui() {
  return as || (as = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(li, function(e) {
      const r = 33306690738754706e-32;
      function i(p, b, S, y, k) {
        let m, w, v, E, M = b[0], x = y[0], _ = 0, F = 0;
        x > M == x > -M ? (m = M, M = b[++_]) : (m = x, x = y[++F]);
        let O = 0;
        if (_ < p && F < S) for (x > M == x > -M ? (v = m - ((w = M + m) - M), M = b[++_]) : (v = m - ((w = x + m) - x), x = y[++F]), m = w, v !== 0 && (k[O++] = v); _ < p && F < S; ) x > M == x > -M ? (v = m - ((w = m + M) - (E = w - m)) + (M - E), M = b[++_]) : (v = m - ((w = m + x) - (E = w - m)) + (x - E), x = y[++F]), m = w, v !== 0 && (k[O++] = v);
        for (; _ < p; ) v = m - ((w = m + M) - (E = w - m)) + (M - E), M = b[++_], m = w, v !== 0 && (k[O++] = v);
        for (; F < S; ) v = m - ((w = m + x) - (E = w - m)) + (x - E), x = y[++F], m = w, v !== 0 && (k[O++] = v);
        return m === 0 && O !== 0 || (k[O++] = m), O;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, u = o(4), l = o(8), d = o(12), h = o(16), g = o(4);
      e.orient2d = function(p, b, S, y, k, m) {
        const w = (b - m) * (S - k), v = (p - k) * (y - m), E = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return E;
        const M = Math.abs(w + v);
        return Math.abs(E) >= a * M ? E : -(function(x, _, F, O, R, A, N) {
          let I, B, P, D, T, L, $, V, Y, U, q, X, G, H, J, Z, K, Q;
          const ot = x - R, C = F - R, z = _ - A, j = O - A;
          T = (J = (V = ot - ($ = (L = 134217729 * ot) - (L - ot))) * (U = j - (Y = (L = 134217729 * j) - (L - j))) - ((H = ot * j) - $ * Y - V * Y - $ * U)) - (q = J - (K = (V = z - ($ = (L = 134217729 * z) - (L - z))) * (U = C - (Y = (L = 134217729 * C) - (L - C))) - ((Z = z * C) - $ * Y - V * Y - $ * U))), u[0] = J - (q + T) + (T - K), T = (G = H - ((X = H + q) - (T = X - H)) + (q - T)) - (q = G - Z), u[1] = G - (q + T) + (T - Z), T = (Q = X + q) - X, u[2] = X - (Q - T) + (q - T), u[3] = Q;
          let st = (function(Dt, jt) {
            let Xn = jt[0];
            for (let an = 1; an < Dt; an++) Xn += jt[an];
            return Xn;
          })(4, u), et = c * N;
          if (st >= et || -st >= et || (I = x - (ot + (T = x - ot)) + (T - R), P = F - (C + (T = F - C)) + (T - R), B = _ - (z + (T = _ - z)) + (T - A), D = O - (j + (T = O - j)) + (T - A), I === 0 && B === 0 && P === 0 && D === 0) || (et = f * N + r * Math.abs(st), (st += ot * D + j * I - (z * P + C * B)) >= et || -st >= et)) return st;
          T = (J = (V = I - ($ = (L = 134217729 * I) - (L - I))) * (U = j - (Y = (L = 134217729 * j) - (L - j))) - ((H = I * j) - $ * Y - V * Y - $ * U)) - (q = J - (K = (V = B - ($ = (L = 134217729 * B) - (L - B))) * (U = C - (Y = (L = 134217729 * C) - (L - C))) - ((Z = B * C) - $ * Y - V * Y - $ * U))), g[0] = J - (q + T) + (T - K), T = (G = H - ((X = H + q) - (T = X - H)) + (q - T)) - (q = G - Z), g[1] = G - (q + T) + (T - Z), T = (Q = X + q) - X, g[2] = X - (Q - T) + (q - T), g[3] = Q;
          const ct = i(4, u, 4, g, l);
          T = (J = (V = ot - ($ = (L = 134217729 * ot) - (L - ot))) * (U = D - (Y = (L = 134217729 * D) - (L - D))) - ((H = ot * D) - $ * Y - V * Y - $ * U)) - (q = J - (K = (V = z - ($ = (L = 134217729 * z) - (L - z))) * (U = P - (Y = (L = 134217729 * P) - (L - P))) - ((Z = z * P) - $ * Y - V * Y - $ * U))), g[0] = J - (q + T) + (T - K), T = (G = H - ((X = H + q) - (T = X - H)) + (q - T)) - (q = G - Z), g[1] = G - (q + T) + (T - Z), T = (Q = X + q) - X, g[2] = X - (Q - T) + (q - T), g[3] = Q;
          const kt = i(ct, l, 4, g, d);
          T = (J = (V = I - ($ = (L = 134217729 * I) - (L - I))) * (U = D - (Y = (L = 134217729 * D) - (L - D))) - ((H = I * D) - $ * Y - V * Y - $ * U)) - (q = J - (K = (V = B - ($ = (L = 134217729 * B) - (L - B))) * (U = P - (Y = (L = 134217729 * P) - (L - P))) - ((Z = B * P) - $ * Y - V * Y - $ * U))), g[0] = J - (q + T) + (T - K), T = (G = H - ((X = H + q) - (T = X - H)) + (q - T)) - (q = G - Z), g[1] = G - (q + T) + (T - Z), T = (Q = X + q) - X, g[2] = X - (Q - T) + (q - T), g[3] = Q;
          const Mt = i(kt, d, 4, g, h);
          return h[Mt - 1];
        })(p, b, S, y, k, m, M);
      }, e.orient2dfast = function(p, b, S, y, k, m) {
        return (b - m) * (S - k) - (p - k) * (y - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(xe, xe.exports)), xe.exports;
}
var cs;
function hi() {
  if (cs) return Le.exports;
  cs = 1;
  var n = ii(), t = oi, e = fi(), s = ui().orient2d;
  t.default && (t = t.default), Le.exports = r, Le.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var E = h(m), M = new n(16);
    M.toBBox = function($) {
      return {
        minX: $[0],
        minY: $[1],
        maxX: $[0],
        maxY: $[1]
      };
    }, M.compareMinX = function($, V) {
      return $[0] - V[0];
    }, M.compareMinY = function($, V) {
      return $[1] - V[1];
    }, M.load(m);
    for (var x = [], _ = 0, F; _ < E.length; _++) {
      var O = E[_];
      M.remove(O), F = g(O, F), x.push(F);
    }
    var R = new n(16);
    for (_ = 0; _ < x.length; _++) R.insert(d(x[_]));
    for (var A = w * w, N = v * v; x.length; ) {
      var I = x.shift(), B = I.p, P = I.next.p, D = p(B, P);
      if (!(D < N)) {
        var T = D / A;
        O = i(M, I.prev.p, B, P, I.next.next.p, T, R), O && Math.min(p(O, B), p(O, P)) <= T && (x.push(I), x.push(g(O, I)), M.remove(O), R.remove(I), R.insert(d(I)), R.insert(d(I.next)));
      }
    }
    I = F;
    var L = [];
    do
      L.push(I.p), I = I.next;
    while (I !== F);
    return L.push(I.p), L;
  }
  function i(m, w, v, E, M, x, _) {
    for (var F = new t([], o), O = m.data; O; ) {
      for (var R = 0; R < O.children.length; R++) {
        var A = O.children[R], N = O.leaf ? b(A, v, E) : a(v, E, A);
        N > x || F.push({
          node: A,
          dist: N
        });
      }
      for (; F.length && !F.peek().node.children; ) {
        var I = F.pop(), B = I.node, P = b(B, w, v), D = b(B, E, M);
        if (I.dist < P && I.dist < D && f(v, B, _) && f(E, B, _)) return B;
      }
      O = F.pop(), O && (O = O.node);
    }
    return null;
  }
  function o(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (c(m, v) || c(w, v)) return 0;
    var E = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (E === 0) return 0;
    var M = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (M === 0) return 0;
    var x = S(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (x === 0) return 0;
    var _ = S(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return _ === 0 ? 0 : Math.min(E, M, x, _);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var E = Math.min(m[0], w[0]), M = Math.min(m[1], w[1]), x = Math.max(m[0], w[0]), _ = Math.max(m[1], w[1]), F = v.search({ minX: E, minY: M, maxX: x, maxY: _ }), O = 0; O < F.length; O++)
      if (l(F[O].p, F[O].next.p, m, w)) return !1;
    return !0;
  }
  function u(m, w, v) {
    return s(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function l(m, w, v, E) {
    return m !== E && w !== v && u(m, w, v) > 0 != u(m, w, E) > 0 && u(v, E, m) > 0 != u(v, E, w) > 0;
  }
  function d(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function h(m) {
    for (var w = m[0], v = m[0], E = m[0], M = m[0], x = 0; x < m.length; x++) {
      var _ = m[x];
      _[0] < w[0] && (w = _), _[0] > E[0] && (E = _), _[1] < v[1] && (v = _), _[1] > M[1] && (M = _);
    }
    var F = [w, v, E, M], O = F.slice();
    for (x = 0; x < m.length; x++)
      e(m[x], F) || O.push(m[x]);
    return k(O);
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
  function b(m, w, v) {
    var E = w[0], M = w[1], x = v[0] - E, _ = v[1] - M;
    if (x !== 0 || _ !== 0) {
      var F = ((m[0] - E) * x + (m[1] - M) * _) / (x * x + _ * _);
      F > 1 ? (E = v[0], M = v[1]) : F > 0 && (E += x * F, M += _ * F);
    }
    return x = m[0] - E, _ = m[1] - M, x * x + _ * _;
  }
  function S(m, w, v, E, M, x, _, F) {
    var O = v - m, R = E - w, A = _ - M, N = F - x, I = m - M, B = w - x, P = O * O + R * R, D = O * A + R * N, T = A * A + N * N, L = O * I + R * B, $ = A * I + N * B, V = P * T - D * D, Y, U, q, X, G = V, H = V;
    V === 0 ? (U = 0, G = 1, X = $, H = T) : (U = D * $ - T * L, X = P * $ - D * L, U < 0 ? (U = 0, X = $, H = T) : U > G && (U = G, X = $ + D, H = T)), X < 0 ? (X = 0, -L < 0 ? U = 0 : -L > P ? U = G : (U = -L, G = P)) : X > H && (X = H, -L + D < 0 ? U = 0 : -L + D > P ? U = G : (U = -L + D, G = P)), Y = U === 0 ? 0 : U / G, q = X === 0 ? 0 : X / H;
    var J = (1 - Y) * m + Y * v, Z = (1 - Y) * w + Y * E, K = (1 - q) * M + q * _, Q = (1 - q) * x + q * F, ot = K - J, C = Q - Z;
    return ot * ot + C * C;
  }
  function y(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function k(m) {
    m.sort(y);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && u(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var E = [], M = m.length - 1; M >= 0; M--) {
      for (; E.length >= 2 && u(E[E.length - 2], E[E.length - 1], m[M]) <= 0; )
        E.pop();
      E.push(m[M]);
    }
    return E.pop(), w.pop(), w.concat(E);
  }
  return Le.exports;
}
var di = hi();
const gi = /* @__PURE__ */ ei(di);
function fs(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (Bn(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = gi(e, t.concavity);
  return s.length > 3 ? pe([s], t.properties) : null;
}
const ls = Math.pow(2, -52), $e = new Uint32Array(512);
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
  static from(t, e = bi, s = yi) {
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
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, u = -1 / 0;
    for (let x = 0; x < o; x++) {
      const _ = t[2 * x], F = t[2 * x + 1];
      _ < a && (a = _), F < c && (c = F), _ > f && (f = _), F > u && (u = F), this._ids[x] = x;
    }
    const l = (a + f) / 2, d = (c + u) / 2;
    let h = 0, g = 0, p = 0;
    for (let x = 0, _ = 1 / 0; x < o; x++) {
      const F = yn(l, d, t[2 * x], t[2 * x + 1]);
      F < _ && (h = x, _ = F);
    }
    const b = t[2 * h], S = t[2 * h + 1];
    for (let x = 0, _ = 1 / 0; x < o; x++) {
      if (x === h) continue;
      const F = yn(b, S, t[2 * x], t[2 * x + 1]);
      F < _ && F > 0 && (g = x, _ = F);
    }
    let y = t[2 * g], k = t[2 * g + 1], m = 1 / 0;
    for (let x = 0; x < o; x++) {
      if (x === h || x === g) continue;
      const _ = wi(b, S, y, k, t[2 * x], t[2 * x + 1]);
      _ < m && (p = x, m = _);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let F = 0; F < o; F++)
        this._dists[F] = t[2 * F] - t[0] || t[2 * F + 1] - t[1];
      ue(this._ids, this._dists, 0, o - 1);
      const x = new Uint32Array(o);
      let _ = 0;
      for (let F = 0, O = -1 / 0; F < o; F++) {
        const R = this._ids[F], A = this._dists[R];
        A > O && (x[_++] = R, O = A);
      }
      this.hull = x.subarray(0, _), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (at(b, S, y, k, w, v) < 0) {
      const x = g, _ = y, F = k;
      g = p, y = w, k = v, p = x, w = _, v = F;
    }
    const E = vi(b, S, y, k, w, v);
    this._cx = E.x, this._cy = E.y;
    for (let x = 0; x < o; x++)
      this._dists[x] = yn(t[2 * x], t[2 * x + 1], E.x, E.y);
    ue(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let M = 3;
    s[h] = e[p] = g, s[g] = e[h] = p, s[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(b, S)] = h, i[this._hashKey(y, k)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let x = 0, _ = 0, F = 0; x < this._ids.length; x++) {
      const O = this._ids[x], R = t[2 * O], A = t[2 * O + 1];
      if (x > 0 && Math.abs(R - _) <= ls && Math.abs(A - F) <= ls || (_ = R, F = A, O === h || O === g || O === p)) continue;
      let N = 0;
      for (let T = 0, L = this._hashKey(R, A); T < this._hashSize && (N = i[(L + T) % this._hashSize], !(N !== -1 && N !== s[N])); T++)
        ;
      N = e[N];
      let I = N, B;
      for (; B = s[I], at(R, A, t[2 * I], t[2 * I + 1], t[2 * B], t[2 * B + 1]) >= 0; )
        if (I = B, I === N) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let P = this._addTriangle(I, O, s[I], -1, -1, r[I]);
      r[O] = this._legalize(P + 2), r[I] = P, M++;
      let D = s[I];
      for (; B = s[D], at(R, A, t[2 * D], t[2 * D + 1], t[2 * B], t[2 * B + 1]) < 0; )
        P = this._addTriangle(D, O, B, r[O], -1, r[D]), r[O] = this._legalize(P + 2), s[D] = D, M--, D = B;
      if (I === N)
        for (; B = e[I], at(R, A, t[2 * B], t[2 * B + 1], t[2 * I], t[2 * I + 1]) < 0; )
          P = this._addTriangle(B, O, I, -1, r[I], r[B]), this._legalize(P + 2), r[B] = P, s[I] = I, M--, I = B;
      this._hullStart = e[O] = I, s[I] = e[D] = O, s[O] = D, i[this._hashKey(R, A)] = O, i[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
    }
    this.hull = new Uint32Array(M);
    for (let x = 0, _ = this._hullStart; x < M; x++)
      this.hull[x] = _, _ = s[_];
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
    return Math.floor(pi(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const a = s[t], c = t - t % 3;
      if (o = c + (t + 2) % 3, a === -1) {
        if (i === 0) break;
        t = $e[--i];
        continue;
      }
      const f = a - a % 3, u = c + (t + 1) % 3, l = f + (a + 2) % 3, d = e[o], h = e[t], g = e[u], p = e[l];
      if (mi(
        r[2 * d],
        r[2 * d + 1],
        r[2 * h],
        r[2 * h + 1],
        r[2 * g],
        r[2 * g + 1],
        r[2 * p],
        r[2 * p + 1]
      )) {
        e[t] = p, e[a] = d;
        const S = s[l];
        if (S === -1) {
          let k = this._hullStart;
          do {
            if (this._hullTri[k] === l) {
              this._hullTri[k] = t;
              break;
            }
            k = this._hullPrev[k];
          } while (k !== this._hullStart);
        }
        this._link(t, S), this._link(a, s[o]), this._link(o, l);
        const y = f + (a + 1) % 3;
        i < $e.length && ($e[i++] = y);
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
function pi(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function yn(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function mi(n, t, e, s, r, i, o, a) {
  const c = n - o, f = t - a, u = e - o, l = s - a, d = r - o, h = i - a, g = c * c + f * f, p = u * u + l * l, b = d * d + h * h;
  return c * (l * b - p * h) - f * (u * b - p * d) + g * (u * h - l * d) < 0;
}
function wi(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, u = o * o + a * a, l = c * c + f * f, d = 0.5 / (o * f - a * c), h = (f * u - a * l) * d, g = (o * l - c * u) * d;
  return h * h + g * g;
}
function vi(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, u = o * o + a * a, l = c * c + f * f, d = 0.5 / (o * f - a * c), h = n + (f * u - a * l) * d, g = t + (o * l - c * u) * d;
  return { x: h, y: g };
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
    const a = n[i], c = t[a];
    for (; ; ) {
      do
        i++;
      while (t[n[i]] < c);
      do
        o--;
      while (t[n[o]] > c);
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
function bi(n) {
  return n[0];
}
function yi(n) {
  return n[1];
}
class xi {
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
class us extends xi {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Ct(n) {
  return n % 3 === 2 ? n - 2 : n + 1;
}
function Bt(n) {
  return n % 3 === 0 ? n + 2 : n - 1;
}
function We(n, t, e, s, r, i, o, a) {
  const c = at(n, t, r, i, o, a), f = at(e, s, r, i, o, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const u = at(r, i, n, t, e, s), l = at(o, a, n, t, e, s);
  return u > 0 && l > 0 || u < 0 && l < 0 ? !1 : c === 0 && f === 0 && u === 0 && l === 0 ? !(Math.max(r, o) < Math.min(n, e) || Math.max(n, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, s) || Math.max(t, s) < Math.min(i, a)) : !0;
}
class ki {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class re extends ki {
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
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new us(i), this.consd = new us(i);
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
    let a = 0, c = i;
    do {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const l = s[c], d = Ct(c);
      if (l === e)
        return this.protect(c);
      const h = Bt(c), g = s[h];
      if (g === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, g, l)) {
        c = h;
        break;
      }
      c = r[d];
    } while (c !== -1 && c !== i);
    let f = c, u = -1;
    for (; c !== -1; ) {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const l = r[c], d = Bt(c), h = Bt(l), g = Ct(l);
      if (l === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(c))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, e, s[c]) || this.isCollinear(t, e, s[l]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        s[c],
        s[l],
        s[d],
        s[h]
      )) {
        if (u === -1 && (u = c), s[h] === e) {
          if (c === u)
            throw new Error("Infinite loop: non-convex quadrilateral");
          c = u, u = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          s[h],
          s[l]
        ))
          c = h;
        else if (this.intersectSegments(
          t,
          e,
          s[g],
          s[h]
        ))
          c = g;
        else if (u === c)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(c), this.intersectSegments(
        t,
        e,
        s[d],
        s[h]
      ) && (u === -1 && (u = d), u === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      s[h] === e ? (f = h, c = u, u = -1) : this.intersectSegments(
        t,
        e,
        s[g],
        s[h]
      ) && (c = g);
    }
    return this.protect(f), this.delaunify(!0), this.findEdge(t, e);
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
    let o, a = !(t && this.cleaned);
    do {
      o = 0;
      for (let c = 0; c < i; c++) {
        if (r.has(c) || !a && !s.has(c))
          continue;
        s.delete(c);
        const f = e[c];
        f !== -1 && (s.delete(f), this.isDelaunay(c) || (this.flipDiagonal(c), o++));
      }
      a = !1;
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
    const { triangles: s, halfedges: r } = this.del, i = s.length / 3, o = (g, p, b) => {
      const S = t(p), y = t(b);
      return t(g).some((k) => S.includes(k) && y.includes(k));
    }, a = (g) => o(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), c = (g, p, b, S) => Math.sign(at(g[p * 2], g[p * 2 + 1], g[b * 2], g[b * 2 + 1], g[S * 2], g[S * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let b = 0; b < i; b++) p += c(g, s[b * 3], s[b * 3 + 1], s[b * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), u = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const b = s[g], S = s[Ct(g)], y = s[Bt(g)], k = s[Bt(p)];
      return e.every((m, w) => c(m, y, b, k) === f[w] && c(m, k, S, y) === f[w]);
    };
    let l = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const b = g * 3 + p;
            if (!u(b)) continue;
            const S = r[b], y = s[b], k = s[Ct(b)], m = s[Bt(b)], w = s[Bt(S)];
            if (!(o(m, y, w) && o(w, k, m))) {
              this.protect(this.flipDiagonal(b)), l++, d = !0;
              break;
            }
          }
    }
    let h = 0;
    for (let g = 0; g < i; g++) a(g) && h++;
    return { flips: l, remaining: h };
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
    let o = s, a, c = 0;
    do {
      if (++c > r.length)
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
    const { triangles: e, halfedges: s } = this.del, r = this.flips, i = this.consd, o = s[t], a = Bt(t), c = Ct(t), f = Bt(o), u = Ct(o), l = s[a], d = s[f];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], s[t] = d, r.set(t, r.has(f)) || i.set(t, i.has(f)), d !== -1 && (s[d] = t), s[a] = f, e[o] = e[a], s[o] = l, r.set(o, r.has(a)) || i.set(o, i.has(a)), l !== -1 && (s[l] = o), s[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(o), this.markFlip(u), r.add(a), i.delete(a), r.add(f), i.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(o), this.updateVert(u), a;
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
    const i = e[Bt(t)], o = e[t], a = e[Ct(t)], c = e[Bt(r)];
    return !this.inCircle(i, o, a, c);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.vertMap, i = e[t];
    let o = Bt(t), a = s[o];
    for (; a !== -1 && a !== t; )
      o = Bt(a), a = s[o];
    return r[i] = o, o;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, s, r) {
    const i = this.del.coords;
    return t === s || t === r || e === s || e === r ? !1 : We(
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
  static intersectSegments = We;
}
const hs = 1e12, ds = 500;
function Ae(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= hs && Math.abs(e) <= hs;
}
const Cn = "pairs of finite numbers with absolute values at most 1e12";
function Pn(n, t) {
  const e = Math.max(n, t);
  return e > ds ? `too many bends (${e} on one side; at most ${ds})` : void 0;
}
function Ve(n, t, e) {
  return An(n, t, e).tin;
}
function An(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const i = n.features.map(
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < i.length; p++)
    if (!Ae(i[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${Cn}`
      );
  let o = r?.snapshot ? re.restore(r.snapshot) : void 0;
  const a = o ? void 0 : tn.from(i);
  let c = o ? o.del : a, f = 0, u;
  const l = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!o) {
      o = new re(c);
      try {
        o.constrainAll(t);
      } catch (S) {
        if (!s?.allowUnusableBoundary) throw S;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = s ? r?.snapshot ?? o.snapshot() : void 0, b = (S) => {
      const y = re.restore(p);
      return y.constrainAll(S), y;
    };
    for (const S of s?.hull ?? [])
      try {
        o.constrainOne(S[0], S[1]), l.push(S);
      } catch {
        o = b(l);
      }
    s?.boundary && (u = Mi(o, s.boundary), u || (o = b(l))), s && ({ remaining: f } = o.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), f -= u?.size ?? 0), c = o.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    u?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const h = ["a", "b", "c"];
  return { tin: bt(
    d.map((p) => {
      const b = {}, S = p.map((y, k) => {
        const m = n.features[y], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : b[h[k]] = m.properties[e], v;
      });
      return S[3] = S[0], pe([S], b);
    })
  ), remaining: f, hasBoundary: u !== void 0, hull: l };
}
function Mi(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, i = (f) => {
    const u = s[f], l = s[Ct(f)];
    return e.get(u) === l || e.get(l) === u;
  }, o = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const u = Math.floor(f / 3);
    o.has(u) || (o.add(u), a.push(u));
  };
  for (let f = 0; f < r.length; f++)
    r[f] === -1 && !i(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let u = a[f] * 3; u < a[f] * 3 + 3; u++) {
      if (!e.has(s[u])) return;
      r[u] !== -1 && !i(u) && c(r[u]);
    }
  return o;
}
function ae(n) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (n.forEach(([c, f], u) => {
    const l = `${c}:${f}`;
    t.has(l) || (t.add(l), e.push({ i: u, x: c, y: f }));
  }), e.length < 3) return [];
  const s = (c, f, u) => at(c.x, c.y, f.x, f.y, u.x, u.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), i = (c) => {
    const f = [];
    for (const u of c) {
      for (; f.length >= 2 && s(f[f.length - 2], f[f.length - 1], u) <= 0; ) f.pop();
      f.push(u);
    }
    return f.pop(), f;
  }, o = [...i(r), ...i([...r].reverse())];
  if (o.length < 3) return [];
  const a = [];
  for (let c = 0; c < o.length; c++) {
    const f = o[c], u = o[(c + 1) % o.length], l = u.x - f.x, d = u.y - f.y, h = l * l + d * d, g = e.filter((b) => b !== f && b !== u && s(f, u, b) === 0).map((b) => ({ r: b, t: ((b.x - f.x) * l + (b.y - f.y) * d) / h })).filter(({ t: b }) => b > 0 && b < 1).sort((b, S) => b.t - S.t).map(({ r: b }) => b), p = [f, ...g, u];
    for (let b = 0; b + 1 < p.length; b++) a.push([p[b].i, p[b + 1].i]);
  }
  return a;
}
function ke([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function zt(n, t, e) {
  return oe(n, { target: { geom: t, index: e } });
}
function Qt(n) {
  return oe(n.properties.target.geom, {
    target: {
      geom: n.geometry.coordinates,
      index: n.properties.target.index
    }
  });
}
function gs(n, t) {
  const e = n.length, s = t.geometry.coordinates;
  return Array.from({ length: e }, (r, i) => i).map((r) => {
    const i = (r + 1) % e, o = n[r], a = n[i], c = o.geometry.coordinates, f = Math.atan2(
      c[0] - s[0],
      c[1] - s[1]
    ), u = [t, o, a, t].map(
      (h) => h.geometry.coordinates
    ), l = {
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
    }, d = bt([
      pe([u], l)
    ]);
    return [f, d];
  }).reduce(
    (r, i) => (r[0].push(i[0]), r[1].push(i[1]), r),
    [[], []]
  );
}
const Dn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Si(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function ps(n, t, e) {
  return Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1]));
}
function he(n, t = -1, e) {
  let s = 0;
  for (const r of n.features) {
    const { a: i, b: o, c: a } = r.properties;
    if (![i, o, a].some(
      ({ index: d }) => typeof d == "string" && d.startsWith("b")
    ) || e && [i, o, a].some(({ index: d }) => e(d))) continue;
    const [c, f, u] = r.geometry.coordinates[0];
    ps(c, f, u) * ps(i.geom, o.geom, a.geom) * t <= 0 && s++;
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
    const c = (e * (s[(o + 1) % s.length] - s[o]) + r) % r;
    if (!(c > 0 && c < Math.PI)) return !1;
    i += c;
  }
  return Math.abs(i - r) < 1e-6;
}
function Ei(n, t) {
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
function ms(n, t, e, s, r, i = /* @__PURE__ */ new Set(), o, a) {
  const { minx: c, maxx: f, miny: u, maxy: l, centroid: d } = n, h = f - c, g = l - u, p = e.forw.length, b = Array.from({ length: p }, () => []);
  let S = 1;
  for (const [M, x] of e.edges)
    M < s && b[M].push(S), b[x].push(S), x < s && S++;
  const y = (M) => M.slice(0, p).map(({ geometry: x }) => x.coordinates), k = ae(y(e.forw)), m = {
    forw: k.filter((M) => !i.has(ke(M))),
    bakw: ae(y(e.bakw))
  }, w = [0], v = (M) => M >= p ? w : b[M];
  let E;
  for (const M of Dn) {
    const x = o?.get(M) ?? { forwReuse: {} };
    o?.set(M, x);
    const _ = x.vertices ?? (x.vertices = Ei(
      t(
        {
          ...n,
          minx: c - M * h,
          maxx: f + M * h,
          miny: u - M * g,
          maxy: l + M * g
        },
        !0
      ),
      e
    ));
    if (r && (_.length < 4 || !_.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const F = _.map(
      ({ forw: X, bakw: G }, H) => zt(X, G, `b${H}`)
    ), O = bt([...e.forw, ...F]), R = bt([
      ...e.bakw,
      ...F.map(Qt)
    ]), A = [O, R].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [G, H]
            }
          }) => [G, H]
        )
      )
    ), I = r !== void 0 || me(
      _.map((X) => X.forw),
      d.forw,
      -1
    ) && me(
      _.map((X) => X.bakw),
      d.bakw,
      1
    ) ? _.map((X, G) => [
      p + G,
      p + (G + 1) % _.length
    ]) : void 0, B = { groupsOf: v, planes: A, boundary: I, allowUnusableBoundary: r !== void 0 }, P = r?.orientation ?? -1, D = An(
      O,
      e.edges,
      "target",
      { ...B, hull: m.forw },
      x.forwReuse
    ), T = x.geographic ?? (x.geographic = (() => {
      const X = An(R, e.edges, "target", {
        ...B,
        hull: m.bakw
      });
      return { built: X, flips: he(X.tin, P) };
    })()), L = T.built, $ = D.tin, V = {
      ...L.tin,
      features: [...L.tin.features]
    }, Y = he($, P) + T.flips, U = {
      vertices: _,
      forw: $,
      bakw: V,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: Y,
        remainingForbiddenTriangles: D.remaining + L.remaining
      },
      hasMapBoundary: D.hasBoundary,
      hasBoundary: D.hasBoundary && L.hasBoundary,
      forwHull: { all: k, applied: D.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if ((a ? he($, P, a) + he(L.tin, P, a) : Y) === 0 && U.hasBoundary)
      return U;
    Si(U, E) && (E = U);
  }
  return E;
}
const _i = 1 / 256, ws = 1e-9;
function Ai(n, t) {
  const e = [[], [], [], []], s = [];
  return Object.keys(n).forEach((r) => {
    const i = n[r], o = i.forw, a = i.bakw, c = [
      o[0] - t.forw[0],
      o[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], u = { forw: c, bakw: f };
    if (s.push(u), c[0] === 0 || c[1] === 0)
      return;
    let l = 0;
    c[0] > 0 && (l += 1), c[1] > 0 && (l += 2), e[l].push(u);
  }), { perQuad: e, aggregate: s };
}
function ar(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), c = Math.hypot(o[0], o[1]);
    if (c === 0) return;
    const f = a / c, u = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, f), e += Math.cos(u), s += Math.sin(u);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const Ii = 0.6, Ti = 3, Ni = 0.5;
function Fi(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Ni)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Oi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Ii * e);
  return Fi(s.length >= Ti ? s : n) ?? ar(n);
}
function Bi(n, t, e, s) {
  const { perQuad: r, aggregate: i } = Ai(n, t), o = r.every((u) => u.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], c = s === "farLsq" ? Oi : ar, f = a.map((u) => c(u));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function Ri(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function Ci(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], i = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], o = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function Pi(n, t, e, s) {
  const r = t[0] - n[0], i = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = s[0] - e[0], a = s[1] - e[1], c = e[0] - n[0], f = e[1] - n[1], u = r * a - i * o;
  if (Math.abs(u) < 1e-12) return null;
  const l = (c * a - f * o) / u, d = (c * i - f * r) / u;
  return l <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: l, point: [n[0] + l * r, n[1] + l * i] };
}
function Di(n, t, e) {
  const s = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < s; o++) {
    const a = (o + 1) % s, c = Pi(
      n,
      t,
      e[o].bakw,
      e[a].bakw
    );
    c && c.t > r && (r = c.t, i = c.point);
  }
  return i;
}
function Ge(n, t) {
  return Math.floor(In(n, t) / 10) % 36;
}
function In(n, t) {
  const s = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function vs(n, t, e, s, r, i) {
  const o = t[0] - n[0], a = t[1] - n[1];
  if (o === 0 && a === 0) return null;
  const c = [];
  if (o !== 0)
    for (const u of [e, s]) {
      const l = (u - n[0]) / o;
      if (l > 0) {
        const d = n[1] + l * a;
        d >= r && d <= i && c.push({ t: l, x: u, y: d });
      }
    }
  if (a !== 0)
    for (const u of [r, i]) {
      const l = (u - n[1]) / a;
      if (l > 0) {
        const d = n[0] + l * o;
        d >= e && d <= s && c.push({ t: l, x: d, y: u });
      }
    }
  if (c.length === 0) return null;
  c.sort((u, l) => u.t - l.t);
  const f = c[0];
  return [f.x, f.y];
}
function Li(n, t, e, s) {
  const r = n[0], i = n[1], o = t[0], a = t[1], c = e[0], f = e[1], u = s[0], l = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(u) && Number.isFinite(l)) || r === c || r === u || o === c || o === u || r === o && i === a || c === u && f === l) {
    const L = ti(jn([n, t]), jn([e, s]));
    return L.features.length > 0 && L.features[0].geometry ? L.features[0].geometry.coordinates : null;
  }
  const d = r > o || r === o && i > a, h = d ? o : r, g = d ? a : i, p = d ? r : o, b = d ? i : a, S = c > u || c === u && f > l, y = S ? u : c, k = S ? l : f, m = S ? c : u, w = S ? f : l;
  let v, E, M, x, _, F, O, R;
  if (h < y) {
    if (p < y) return null;
    v = y, E = k, M = m, x = w, _ = h, F = g, O = p, R = b;
  } else {
    if (m < h) return null;
    v = h, E = g, M = p, x = b, _ = y, F = k, O = m, R = w;
  }
  const A = at(v, E, M, x, _, F), N = at(v, E, M, x, O, R);
  if (A > 0 && N > 0 || A < 0 && N < 0) return null;
  const I = (R - F) * (M - v) - (O - _) * (x - E), B = (O - _) * (E - F) - (R - F) * (v - _), P = (M - v) * (E - F) - (x - E) * (v - _);
  if (I === 0) return null;
  const D = B / I, T = P / I;
  return D >= 0 && D <= 1 && T >= 0 && T <= 1 ? [v + D * (M - v), E + D * (x - E)] : null;
}
function bs(n, t, e, s = 0) {
  const r = n.length, i = new Array(r).fill(1), o = new Array(r).fill(!1);
  for (const a of t)
    for (let c = 0; c < r; c++) {
      const f = (c + 1) % r, u = Li(
        n[c].bakw,
        n[f].bakw,
        e.bakw,
        a.bakw
      );
      if (u) {
        const l = Math.sqrt(
          Math.pow(a.bakw[0] - e.bakw[0], 2) + Math.pow(a.bakw[1] - e.bakw[1], 2)
        ), d = Math.sqrt(
          Math.pow(u[0] - e.bakw[0], 2) + Math.pow(u[1] - e.bakw[1], 2)
        ), h = l / d;
        h > i[c] && (i[c] = h), h > i[f] && (i[f] = h), o[c] = !0, o[f] = !0;
      }
    }
  n.forEach((a, c) => {
    const f = s > 0 && o[c] ? i[c] * (1 + s) : i[c];
    a.bakw = [
      (a.bakw[0] - e.bakw[0]) * f + e.bakw[0],
      (a.bakw[1] - e.bakw[1]) * f + e.bakw[1]
    ];
  });
}
function Ln(n, t, e, s, r) {
  const { convexBuf: i, centroid: o, allGcps: a, minx: c, maxx: f, miny: u, maxy: l } = n, d = r ? void 0 : Bi(i, o, t, s), g = [
    [c, u],
    [f, u],
    [f, l],
    [c, l]
  ].map((M) => ({
    forw: M,
    bakw: r ? r(M) : Ci(
      M,
      o,
      d[Ri(M, o.forw)]
    )
  }));
  if (g.sort(
    (M, x) => Math.atan2(M.forw[0] - o.forw[0], M.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || bs(g, a, o, n.clearance ? _i : 0), !e || n.ring?.cornersOnly) return g;
  const p = 4, b = g.map(
    (M) => Math.atan2(M.forw[0] - o.forw[0], M.forw[1] - o.forw[1])
  ), S = g.map(
    (M) => Math.atan2(
      M.bakw[0] - o.bakw[0],
      -(M.bakw[1] - o.bakw[1])
    )
  );
  function y(M) {
    for (let x = 0; x < p; x++) {
      const _ = (x + 1) % p, F = b[x], O = x < p - 1 ? b[_] : b[_] + 2 * Math.PI;
      let R = M;
      for (; R < F; ) R += 2 * Math.PI;
      for (; R >= F + 2 * Math.PI; ) R -= 2 * Math.PI;
      if (R >= F && R < O)
        return { i: x, j: _, frac: (R - F) / (O - F) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function k(M) {
    const { i: x, j: _, frac: F } = y(M), O = S[x];
    let A = S[_] - O;
    for (; A > Math.PI; ) A -= 2 * Math.PI;
    for (; A < -Math.PI; ) A += 2 * Math.PI;
    return O + F * A;
  }
  const m = new Set(
    g.map(
      (M) => Math.floor(In(M.forw, o.forw) / 10) % 36
    )
  ), w = a.map((M) => ({
    forw: M.forw,
    bakw: M.bakw,
    angleDeg: In(M.forw, o.forw),
    forwDist: Math.hypot(M.forw[0] - o.forw[0], M.forw[1] - o.forw[1])
  })), v = [];
  for (let M = 0; M < 36; M++) {
    if (m.has(M) || n.ring?.skipBins?.has(M)) continue;
    const x = M * 10, _ = w.filter((T) => {
      if (T.forwDist === 0) return !1;
      const L = ((T.angleDeg - x) % 360 + 360) % 360;
      return L < 10 + ws || L > 360 - ws;
    });
    let F = null;
    if (_.length > 0) {
      const T = _.reduce((L, $) => $.forwDist > L.forwDist ? $ : L);
      F = vs(o.forw, T.forw, c, f, u, l);
    }
    if (!F) {
      const T = (x + 5) % 360 * (Math.PI / 180), L = [
        o.forw[0] + Math.sin(T),
        o.forw[1] + Math.cos(T)
      ];
      F = vs(o.forw, L, c, f, u, l);
    }
    if (!F) continue;
    const [O, R] = F, A = 1e-9 * Math.max(f - c, l - u);
    if ([...g, ...v].some(
      (T) => Math.abs(T.forw[0] - O) <= A && Math.abs(T.forw[1] - R) <= A
    )) continue;
    if (r) {
      v.push({ forw: F, bakw: r(F) });
      continue;
    }
    const N = [F[0] - o.forw[0], F[1] - o.forw[1]], I = Math.atan2(N[0], N[1]), B = k(I), P = [
      o.bakw[0] + Math.sin(B),
      o.bakw[1] - Math.cos(B)
    ], D = Di(o.bakw, P, g);
    D && v.push({ forw: F, bakw: D });
  }
  const E = [...g, ...v];
  return E.sort(
    (M, x) => Math.atan2(M.forw[0] - o.forw[0], M.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || bs(E, a, o), E;
}
function cr(n, t = !1) {
  return Ln(n, "plain", t, t ? "farLsq" : "min");
}
function fr(n, t = !1) {
  return Ln(n, "birdeye", t, "min");
}
function lr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Ln(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const i = `${s}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
const ys = (n) => typeof n == "string" && n.startsWith("b");
function $i(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * at(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Vi(n) {
  const t = n.features.map((a) => {
    const { a: c, b: f, c: u } = a.properties, l = [c.geom, f.geom, u.geom], d = a.geometry.coordinates[0].slice(0, 3), h = l.map(([S]) => S), g = l.map(([, S]) => S), p = Math.sign(at(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), b = Math.sign(at(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [c.index, f.index, u.index],
      f: d,
      g: l,
      sign: b,
      ratio: p * b,
      aux: [c.index, f.index, u.index].some(ys),
      minx: Math.min(...h),
      maxx: Math.max(...h),
      miny: Math.min(...g),
      maxy: Math.max(...g)
    };
  }), e = t.map((a) => a.ratio), s = e.reduce((a, c) => a + c, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((a, c) => {
    a.aux && (e[c] === 0 || e[c] !== s) && r.add(c);
  });
  const i = t.map((a, c) => c).sort((a, c) => t[a].minx - t[c].minx);
  for (let a = 0; a < i.length; a++) {
    const c = t[i[a]];
    if (c.sign !== 0)
      for (let f = a + 1; f < i.length; f++) {
        const u = t[i[f]];
        if (u.minx >= c.maxx) break;
        u.sign === 0 || u.miny >= c.maxy || c.miny >= u.maxy || !c.aux && !u.aux || $i(c, u) && (r.add(i[a]), r.add(i[f]));
      }
  }
  const o = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      ys(c) && o.set(String(c), t[a].f[f]);
    });
  return [...o.values()];
}
function Ya(n) {
  return je(n, 1 / 0);
}
const xs = 1e5, zi = 16;
function je(n, t) {
  return Ui(n), new Xi(n).findSegmentIntersections(t).map(
    (r) => oe([r.x, r.y])
  );
}
function Ui(n) {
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
class Xi {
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
    (i != this._xx.length || this._xx.length != this._yy.length) && ie("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new fo(this._xx, this._yy);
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
    let a = 0, c, f, u;
    for (let l = 0; l < r; l++)
      c = s[l], c > 0 && (f = l * 4, u = lo(t, e, a, c), i[f++] = u[0], i[f++] = u[1], i[f++] = u[2], i[f] = u[3], a += c, o.mergeBounds(u));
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
    let c = s ? this._ii[r] : this._ii[r] + o - 1, f = c, u = 0;
    for (let l = 1; l < o; l++)
      f += a, (i === 0 || this._zz[f] >= i) && (e(c, f, this._xx, this._yy), c = f, u++);
    return u;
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
    const t = this.getBounds().height(), e = this.getAvgSegment2()[1];
    let s = 1;
    return e > 0 && t > 0 && (s = Math.ceil(t / e / 20)), s || 1;
  }
  /**
   * 線分の交差を検出
   * ストライプ分割による効率的な判定を実装
   *
   * @param limit - 返す交差点の件数の上限（同じ位置の交差は 1 件に数える）
   * @returns 検出された交差点の配列（同じ位置の重複なし）
   */
  findSegmentIntersections(t = 1 / 0) {
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, i = this.calcSegmentIntersectionStripeCount(), o = new Uint32Array(i), a = i > 1 ? (k) => Math.floor((i - 1) * (k - s) / r) : () => 0, c = i + 1;
    let f;
    this.forEachSegment(
      (k, m, w, v) => {
        let E = a(v[k]);
        const M = a(v[m]);
        let x = 0;
        for (; o[E] = o[E] + 2, E != M; )
          x++, x > c && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${E}`,
            `s2=${M}`
          ), E += M > E ? 1 : -1;
      }
    );
    const u = this.getUint32Array(ji(o));
    let l = 0;
    const d = [];
    Wi(o, (k) => {
      const m = l;
      l += k, d.push(u.subarray(m, l));
    }), Gi(o, 0), this.forEachSegment(
      (k, m, w, v) => {
        let E = a(v[k]);
        const M = a(v[m]);
        let x, _, F = 0;
        for (; x = o[E], o[E] = x + 2, _ = d[E], _[x] = k, _[x + 1] = m, E != M; )
          F++, F > c && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${E}`,
            `s2=${M}`
          ), E += M > E ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * zi;
    let p = 0;
    const b = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), y = (k) => {
      p++;
      const m = co(k);
      return b.has(m) || (b.add(m), S.set(`${k.x}:${k.y}`, k)), S.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < i && !Ki(d[f], h.xx, h.yy, y); f++)
        ;
    return Array.from(S.values());
  }
}
function ie(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Ie(n) {
  return n ? Yi(n) ? !0 : qi(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function qi(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Yi(n) {
  return Array.isArray(n);
}
function ji(n, t) {
  Ie(n) || ie("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function Wi(n, t, e) {
  if (!Ie(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function Gi(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function Ki(n, t, e, s) {
  const r = n.length - 2;
  let i, o, a, c, f, u, l, d, h, g, p, b, S, y, k, m, w;
  for (io(t, n), m = 0; m < r; ) {
    for (i = n[m], o = n[m + 1], f = t[i], u = t[o], h = e[i], g = e[o], w = m; w < r && (w += 2, a = n[w], l = t[a], !(u < l)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], b = e[c], h >= p) {
        if (h > b && g > p && g > b) continue;
      } else if (h < b && g < p && g < b) continue;
      if (!(i == a || i == c || o == a || o == c) && (S = Hi(
        f,
        h,
        u,
        g,
        l,
        p,
        d,
        b
      ), S && (y = [i, o], k = [a, c], s(Ms(S, y, k, t, e)) || S.length == 4 && s(Ms(S.slice(2), y, k, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Hi(n, t, e, s, r, i, o, a) {
  const c = Ji(n, t, e, s, r, i, o, a);
  let f = null;
  return c && (f = Qi(n, t, e, s, r, i, o, a), f ? ro(n, t, e, s, r, i, o, a) && (f = null) : f = so(n, t, e, s, r, i, o, a)), f;
}
function Ji(n, t, e, s, r, i, o, a) {
  return Me(n, t, e, s, r, i) * Me(n, t, e, s, o, a) <= 0 && Me(r, i, o, a, n, t) * Me(r, i, o, a, e, s) <= 0;
}
function Me(n, t, e, s, r, i) {
  return ur(n - r, t - i, e - r, s - i);
}
function ur(n, t, e, s) {
  return n * s - t * e;
}
function Qi(n, t, e, s, r, i, o, a) {
  let c = ze(n, t, e, s, r, i, o, a), f;
  return c && (f = to(c[0], c[1], n, t, e, s, r, i, o, a), f == 1 ? c = ze(e, s, n, t, r, i, o, a) : f == 2 ? c = ze(r, i, o, a, n, t, e, s) : f == 3 && (c = ze(o, a, r, i, n, t, e, s))), c && no(c, n, t, e, s, r, i, o, a), c;
}
function ze(n, t, e, s, r, i, o, a) {
  const c = ur(e - n, s - t, o - r, a - i), f = 1e-18;
  let u;
  if (c === 0) return null;
  const l = Me(r, i, o, a, n, t) / c;
  return c <= f && c >= -f ? u = Zi(n, t, e, s, r, i, o, a) : u = [n + l * (e - n), t + l * (s - t)], u;
}
function Zi(n, t, e, s, r, i, o, a) {
  let c = null;
  return !Xt(n, r, o) && !Xt(t, i, a) ? c = [n, t] : !Xt(e, r, o) && !Xt(s, i, a) ? c = [e, s] : !Xt(r, n, e) && !Xt(i, t, s) ? c = [r, i] : !Xt(o, n, e) && !Xt(a, t, s) && (c = [o, a]), c;
}
function Xt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function to(n, t, ...e) {
  let s = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, c = e.length; a < c; o++, a += 2)
    i = eo(n, t, e[a], e[a + 1]), i < r && (r = i, s = o);
  return s;
}
function eo(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function no(n, t, e, s, r, i, o, a, c) {
  let f = n[0], u = n[1];
  f = Ue(f, t, s), f = Ue(f, i, a), u = Ue(u, e, r), u = Ue(u, o, c), n[0] = f, n[1] = u;
}
function Ue(n, t, e) {
  let s;
  return Xt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function so(n, t, e, s, r, i, o, a) {
  const c = Math.min(n, e, r, o), f = Math.max(n, e, r, o), u = Math.min(t, s, i, a), l = Math.max(t, s, i, a), d = l - u > f - c;
  let h = [];
  return (d ? Jt(t, u, l) : Jt(n, c, f)) && h.push(n, t), (d ? Jt(s, u, l) : Jt(e, c, f)) && h.push(e, s), (d ? Jt(i, u, l) : Jt(r, c, f)) && h.push(r, i), (d ? Jt(a, u, l) : Jt(o, c, f)) && h.push(o, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function ro(n, t, e, s, r, i, o, a) {
  return n == r && t == i || n == o && t == a || e == r && s == i || e == o && s == a;
}
function Jt(n, t, e) {
  return n > t && n < e;
}
function io(n, t) {
  oo(n, t), hr(n, t, 0, t.length - 2);
}
function oo(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && ao(t, e, e + 1);
}
function ao(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function hr(n, t, e, s) {
  let r = e, i = s, o, a;
  for (; r < s; ) {
    for (o = n[t[e + s >> 2 << 1]]; r <= i; ) {
      for (; n[t[r]] < o; ) r += 2;
      for (; n[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? ks(n, t, e, i) : hr(n, t, e, i), s - r < 40) {
      ks(n, t, r, s);
      return;
    }
    e = r, i = s;
  }
}
function ks(n, t, e, s) {
  let r, i;
  for (let o = e + 2; o <= s; o += 2) {
    r = t[o], i = t[o + 1];
    let a;
    for (a = o - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = i;
  }
}
function Ms(n, t, e, s, r) {
  const i = n[0], o = n[1];
  t = Ss(i, o, t[0], t[1], s, r), e = Ss(i, o, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: i, y: o, a, b: c };
}
function Ss(n, t, e, s, r, i) {
  let o = e < s ? e : s, a = o === e ? s : e;
  return r[o] == n && i[o] == t ? a = o : r[a] == n && i[a] == t && (o = a), [o, a];
}
function co(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class fo {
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
function lo(n, t, e, s) {
  let r = e | 0;
  const i = isNaN(s) ? n.length - r : s + r;
  let o, a, c, f, u, l;
  if (i > 0)
    c = u = n[r], f = l = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < i; r++)
    o = n[r], a = t[r], o < c && (c = o), o > u && (u = o), a < f && (f = a), a > l && (l = a);
  return [c, f, u, l];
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
    let i, o, a, c;
    if (arguments.length == 1)
      if (Ie(t)) {
        const f = t;
        i = f[0], o = f[1], a = f[2], c = f[3];
      } else {
        const f = t;
        i = f.xmin, o = f.ymin, a = f.xmax, c = f.ymax;
      }
    else
      i = t, o = e, a = s, c = r;
    return this.xmin = i, this.ymin = o, this.xmax = a, this.ymax = c, (i > a || o > c) && this.update(), this;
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
function Ke(n) {
  const t = ["a", "b", "c"].map(
    (e) => n.properties[e].index
  );
  return [
    [0, 1],
    [0, 2],
    [1, 2],
    [0, 1, 2]
  ].map(
    (e) => e.map((s) => t[s]).sort().join("-")
  ).sort();
}
function dr(n, t, e) {
  const s = Ke(t.forw), r = Ke(t.bakw);
  if (JSON.stringify(s) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(
      s
    )}
${JSON.stringify(r)}`;
  for (let i = 0; i < s.length; i++) {
    const o = s[i];
    n[o] || (n[o] = []), n[o].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function Es(n, t, e) {
  const s = Ke(t.forw), r = Ke(t.bakw);
  if (JSON.stringify(s) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(s)}
${JSON.stringify(r)}`;
  if (s.forEach((i) => {
    const o = n[i];
    if (!o) return;
    const a = o.filter((c) => c !== t);
    a.length === 0 ? delete n[i] : n[i] = a;
  }), e) {
    const i = (o, a) => {
      !o || !a || (o.features = o.features.filter((c) => c !== a));
    };
    i(e.forw, t.forw), i(e.bakw, t.bakw);
  }
}
function xn(n, t = 1e-6) {
  const [e, s] = n[0], [r, i] = n[1], [o, a] = n[2];
  return Math.abs((r - e) * (a - s) - (o - e) * (i - s)) < t;
}
function uo(n, t) {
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
const ho = 10, go = 64;
function gr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return go * Number.EPSILON * t * e;
}
function Ee(n, t, e) {
  return at(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function po(n, t) {
  const e = gr([n[0], n[1], t[0], t[1]]), s = Ee(t[0], t[1], n[0]), r = Ee(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = Ee(n[0], n[1], t[0]), a = Ee(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function we(n) {
  return Math.abs(Ee(n[0], n[1], n[2])) <= gr(n);
}
function mo(n) {
  return we(n);
}
function wo(n, t, e, s, r, i) {
  if (!n && !t) return !1;
  const o = n ? 0 : 1, a = 1 - o, c = e[o], f = e[a];
  if (!c || !f) return !1;
  const u = Ot(f.geom);
  let l = !1, d = !1;
  for (let h = 0; h <= 1; h++) {
    const g = s[h];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), b = r[p];
    if (!b || b.length < 2) continue;
    const S = b.find(
      (F) => F.bakw !== i[o].bakw
    );
    if (!S) continue;
    const k = Se(S.bakw).find(
      (F) => String(F.prop.index) !== String(g.prop.index) && String(F.prop.index) !== String(c.prop.index)
    );
    if (!k) continue;
    l = !0;
    const m = Ot(k.geom), w = Ot(g.geom), v = Ot(c.geom), E = v[0] - w[0], M = v[1] - w[1], x = E * (u[1] - w[1]) - M * (u[0] - w[0]), _ = E * (m[1] - w[1]) - M * (m[0] - w[0]);
    if (x * _ > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function vo(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((u) => Ot(u.geom)), i = e.map((u) => Ot(u.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), f = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function bo(n, t, e, s, r) {
  const i = uo(e, s), o = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < ho; c++) {
    let f = !1;
    for (const u of Object.keys(t)) {
      if (o.has(u)) continue;
      o.add(u);
      const l = t[u];
      if (!l || l.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || i.has(u)) continue;
      const h = Se(l[0].bakw), g = Se(l[1].bakw), p = Se(l[0].forw), b = Se(l[1].forw), S = d.map(
        (D) => h.find((T) => `${T.prop.index}` === D) || g.find((T) => `${T.prop.index}` === D)
      ), y = d.map(
        (D) => p.find((T) => `${T.prop.index}` === D) || b.find((T) => `${T.prop.index}` === D)
      );
      if (S.some((D) => !D) || y.some((D) => !D))
        continue;
      const k = [h, g].map(
        (D) => D.find((T) => !d.includes(`${T.prop.index}`))
      ), m = [p, b].map(
        (D) => D.find((T) => !d.includes(`${T.prop.index}`))
      );
      if (k.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), E = l[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), M = l[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), x = xn(w), _ = xn(v), F = r ? xn : mo, O = F(E), R = F(M), A = wo(
        x,
        _,
        k,
        S,
        t,
        l
      ), N = vo(
        O,
        R,
        k,
        S
      );
      if (!(A || N || _s(
        Ot(k[0].geom),
        v
      ) || _s(
        Ot(k[1].geom),
        w
      )))
        continue;
      const B = y.map(
        (D) => Ot(D.geom)
      ), P = m.map(
        (D) => Ot(D.geom)
      );
      if (r) {
        const D = yo([
          ...B,
          ...P
        ]), T = xo(D), L = As(
          B[0],
          B[1],
          P[0]
        ) + As(
          B[0],
          B[1],
          P[1]
        );
        if (!Tn(T, L))
          continue;
      } else if (!po(
        B,
        P
      ))
        continue;
      Es(t, l[0], n), Es(t, l[1], n), S.forEach((D) => {
        if (!D) return;
        const T = [
          D.geom,
          k[0].geom,
          k[1].geom,
          D.geom
        ], L = {
          a: D.prop,
          b: k[0].prop,
          c: k[1].prop
        }, $ = pe([T], L), V = le($);
        dr(t, {
          forw: V,
          bakw: $
        }, n);
      }), f = !0, a = !0;
    }
    if (!f) break;
  }
  return a;
}
function Ot(n) {
  return [n[0], n[1]];
}
function _s(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], c = o - e, f = a - s, u = r - e, l = i - s, d = n[0] - e, h = n[1] - s, g = c * c + f * f, p = c * u + f * l, b = c * d + f * h, S = u * u + l * l, y = u * d + l * h, k = g * S - p * p;
  if (k === 0) return !1;
  const m = 1 / k, w = (S * b - p * y) * m, v = (g * y - p * b) * m, E = 1e-9;
  return w >= -E && v >= -E && w + v <= 1 + E;
}
function yo(n) {
  const t = n.map((o) => o.slice()).filter(
    (o, a, c) => c.findIndex(
      (f) => Tn(f[0], o[0]) && Tn(f[1], o[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (o, a) => o[0] === a[0] ? o[1] - a[1] : o[0] - a[0]
  ), s = (o, a, c) => (a[0] - o[0]) * (c[1] - o[1]) - (a[1] - o[1]) * (c[0] - o[0]), r = [];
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
function xo(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [i, o] = n[(e + 1) % n.length];
    t += s * o - i * r;
  }
  return Math.abs(t) / 2;
}
function As(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function Tn(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const Is = ["a", "b", "c"], Ts = (n) => [n[0], n[1]];
function Ns(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], i = Is.map((a) => e.properties[a].geom), o = [];
    we(r.map(Ts)) && o.push("forw"), we(i.map(Ts)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: Is.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const ko = 32, Mo = (n) => [n[0], n[1]], kn = (n, t, e) => at(n[0], n[1], t[0], t[1], e[0], e[1]), de = (n) => we(n.map(Mo)), $n = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, So = (n) => String(n).startsWith("b");
function Eo(n, t) {
  return $n(n, t);
}
function _o(n, t, e) {
  let s = n.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < ko; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((f, u) => {
      for (let l = 0; l < 3; l++) {
        const d = $n(f.ids[l], f.ids[(l + 1) % 3]), h = a.get(d);
        h ? h.push(u) : a.set(d, [u]);
      }
    });
    let c = !1;
    for (let f = 0; f < s.length; f++) {
      const u = s[f], l = de(u.paper), d = de(u.geo);
      if (!l && !d || i.has(o(u))) continue;
      const h = l !== d ? Ao(s, f, l ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!h) {
        i.add(o(u));
        continue;
      }
      s = s.filter((g, p) => p !== f && p !== h.neighbor).concat(h.triangles), r.push(h.point), c = !0;
      break;
    }
    if (!c) break;
  }
  return r.length > 0 ? { triangles: s, added: r } : void 0;
}
function Ao(n, t, e, s, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(So)) return;
  let c = 0, f = -1;
  for (let N = 0; N < 3; N++) {
    const I = a[e][(N + 1) % 3], B = a[e][(N + 2) % 3], P = Math.hypot(B[0] - I[0], B[1] - I[1]);
    P > f && (f = P, c = N);
  }
  const u = (c + 2) % 3, l = (c + 1) % 3, d = { id: a.ids[u], flat: a[e][u], full: a[o][u] }, h = { id: a.ids[c], flat: a[e][c], full: a[o][c] }, g = { id: a.ids[l], flat: a[e][l], full: a[o][l] };
  if (!(f > 0)) return;
  const p = ((h.flat[0] - d.flat[0]) * (g.flat[0] - d.flat[0]) + (h.flat[1] - d.flat[1]) * (g.flat[1] - d.flat[1])) / (f * f);
  if (!(p > 0 && p < 1)) return;
  const b = $n(d.id, g.id);
  if (r.has(b)) return;
  const S = s.get(b) ?? [];
  if (S.length !== 2) return;
  const y = S[0] === t ? S[1] : S[0], k = n[y], m = k.ids.findIndex((N) => N !== d.id && N !== g.id);
  if (m < 0 || de(k.paper) || de(k.geo)) return;
  const w = { id: k.ids[m], flat: k[e][m], full: k[o][m] }, v = kn(d.full, g.full, h.full), E = kn(d.full, g.full, w.full);
  if (!(v * E < 0)) return;
  const M = Math.abs(v) / (Math.abs(v) + Math.abs(E));
  if (!(M > 0 && M < 1)) return;
  const x = {
    id: i,
    full: [d.full[0] + p * (g.full[0] - d.full[0]), d.full[1] + p * (g.full[1] - d.full[1])],
    flat: [h.flat[0] + M * (w.flat[0] - h.flat[0]), h.flat[1] + M * (w.flat[1] - h.flat[1])]
  }, _ = (N, I, B) => {
    const P = { [e]: [N.flat, I.flat, B.flat], [o]: [N.full, I.full, B.full] };
    return { ids: [N.id, I.id, B.id], paper: P.paper, geo: P.geo };
  }, F = [_(x, d, h), _(x, h, g), _(x, g, w), _(x, w, d)], O = (N, I) => Math.sign(kn(N[I][0], N[I][1], N[I][2])), R = _(d, g, w);
  for (const N of F)
    if (de(N.paper) || de(N.geo) || O(N, "paper") !== O(R, "paper") || O(N, "geo") !== O(R, "geo")) return;
  const A = { [e]: x.flat, [o]: x.full };
  return {
    neighbor: y,
    triangles: F,
    point: { id: i, paper: A.paper, geo: A.geo, edge: [d.id, g.id], anchor: h.id }
  };
}
const Io = (n) => typeof n == "string" && n.startsWith("b");
function To(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * at(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function No(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((p) => {
    const { a: b, b: S, c: y } = p.properties, k = [b.geom, S.geom, y.geom], [m, w, v] = p.geometry.coordinates[0], E = k.map(([F]) => F), M = k.map(([, F]) => F), x = Math.sign(at(m[0], m[1], w[0], w[1], v[0], v[1])), _ = Math.sign(at(k[0][0], k[0][1], k[1][0], k[1][1], k[2][0], k[2][1]));
    return {
      ids: [b.index, S.index, y.index].map(String),
      g: k,
      sign: _,
      ratio: x * _,
      aux: [b.index, S.index, y.index].some(Io),
      minx: Math.min(...E),
      maxx: Math.max(...E),
      miny: Math.min(...M),
      maxy: Math.max(...M)
    };
  }), r = s.map((p) => p.ratio), i = r.reduce((p, b) => p + b, 0) < 0 ? -1 : 1, o = (p, b) => p < b ? `${p}|${b}` : `${b}|${p}`, a = /* @__PURE__ */ new Map();
  s.forEach((p, b) => {
    for (let S = 0; S < 3; S++) {
      const y = o(p.ids[S], p.ids[(S + 1) % 3]), k = a.get(y);
      k ? k.push(b) : a.set(y, [b]);
    }
  });
  const c = ([p, b]) => o(String(e[p]), String(e[b])), f = /* @__PURE__ */ new Set();
  for (const p of t) for (const b of a.get(c(p)) ?? []) f.add(b);
  const u = (p) => s[p].aux || f.has(p), l = /* @__PURE__ */ new Set();
  s.forEach((p, b) => {
    u(b) && (r[b] === 0 || r[b] !== i) && l.add(b);
  });
  const d = s.map((p, b) => b).sort((p, b) => s[p].minx - s[b].minx);
  for (let p = 0; p < d.length; p++) {
    const b = s[d[p]];
    if (b.sign !== 0)
      for (let S = p + 1; S < d.length; S++) {
        const y = s[d[S]];
        if (y.minx >= b.maxx) break;
        y.sign === 0 || y.miny >= b.maxy || b.miny >= y.maxy || !u(d[p]) && !u(d[S]) || To(b, y) && (l.add(d[p]), l.add(d[S]));
      }
  }
  if (l.size === 0) return [];
  const h = t.filter((p) => (a.get(c(p)) ?? []).some((b) => l.has(b)));
  if (h.length > 0) return h;
  const g = /* @__PURE__ */ new Set();
  for (const p of l) for (const b of s[p].ids) b.startsWith("b") || g.add(b);
  return t.filter(
    ([p, b]) => g.has(String(e[p])) || g.has(String(e[b]))
  );
}
const te = 0, He = (n) => n + 1, Ut = 1, Pt = 2, Fs = 4, Os = 1e-6, Fo = 0.2, Oo = 4, pr = Math.sign(
  ve(0, 0, 1, 0, 0, 1, 0.25, 0.25) * at(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function Bs(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], i = n[(e + 2) % t];
    if (qt(s, r, i) === 0 && (s[0] - r[0]) * (i[0] - r[0]) + (s[1] - r[1]) * (i[1] - r[1]) > 0)
      return !1;
    for (let o = e + 2; o < t; o++) {
      if (e === 0 && o === t - 1) continue;
      const a = n[o], c = n[(o + 1) % t];
      if (We(s[0], s[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const Rs = 2 ** 26;
function ft(n, t) {
  return n < t ? n * Rs + t : t * Rs + n;
}
const qt = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1])), Xe = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class Bo {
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
        const c = ft(i[a], i[(a + 1) % 3]), f = r.get(c);
        f ? f.push(o) : r.set(c, [o]);
      }
    });
    for (let i = 0; i < this.triangles.length; i++) {
      const o = this.triangles[i];
      if (t(o))
        for (let a = 0; a < 3; a++) {
          const c = o[a], f = o[(a + 1) % 3], u = o[(a + 2) % 3], l = ft(c, f);
          if (s.has(l)) continue;
          const d = r.get(l);
          if (d.length !== 2) continue;
          const h = d[0] === i ? d[1] : d[0], g = this.triangles[h].find((S) => S !== c && S !== f), p = [
            [c, g, u],
            [g, f, u]
          ], b = e([o, this.triangles[h]], p, ft(u, g));
          if (b) {
            for (const S of b) s.add(S);
            return this.triangles[i] = p[0], this.triangles[h] = p[1], !0;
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
      const c = ft(i[a], i[(a + 1) % 3]), f = this.byEdge.get(c);
      f ? f.push(r) : this.byEdge.set(c, [r]);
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
    return Xe(i.forw, o.forw, a.forw) >= Os && Xe(i.bakw, o.bakw, a.bakw) >= Os;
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
        const c = o[a], f = o[(a + 1) % 3], u = this.byEdge.get(ft(c, f));
        if (u.length > 2) return;
        if (!(u.length === 2 && t.has(u[0]) && t.has(u[1]))) {
          if (e.has(c)) return;
          e.set(c, f);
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
    const s = (C) => ({
      ok: !1,
      reason: C
    });
    if (!e.unlimited && t.size > this.triangles.size * Fo)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const C of t) {
      const z = this.positive(C);
      if (!z) return s("notDisk");
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ct = this.byEdge.get(ft(st, et));
        if (ct.length > 2) return s("notDisk");
        ct.length === 2 && t.has(ct[0]) && t.has(ct[1]) || ct.length === 1 && (r.has(st) || r.has(et)) || (ct.length === 1 && a++, i.push([st, et]), o.add(st).add(et));
      }
    }
    if (i.length < 3) return s("notDisk");
    const c = new Set(e.add ?? []);
    for (const C of t)
      for (const z of this.triangles.get(C))
        !o.has(z) && !r.has(z) && c.add(z);
    for (const C of r) {
      if (o.has(C)) return s("notDisk");
      for (const z of this.byVertex.get(C))
        if (!t.has(z)) return s("notDisk");
    }
    for (const C of e.move?.keys() ?? [])
      if (!c.has(C)) return s("notDisk");
    const f = (C) => {
      const z = e.move?.get(C), j = this.vertices.get(C);
      return z ? { ...j, ...z } : j;
    }, u = e.outerRing;
    if (u) {
      if (u.some((C) => !c.has(C))) return s("boundary");
      for (const C of ["forw", "bakw"])
        if (!Bs(u.map((z) => f(z)[C])))
          return s("boundary");
    }
    const l = [...o, ...c], d = new Map(l.map((C, z) => [C, z])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [C, z] of i)
      h.add(ft(C, z)), g.push([d.get(C), d.get(z)]);
    const p = /* @__PURE__ */ new Set();
    if (u)
      for (let C = 0; C < u.length; C++) {
        const z = u[C], j = u[(C + 1) % u.length];
        p.add(ft(z, j)), g.push([d.get(z), d.get(j)]);
      }
    const b = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), y = new Set(
      (e.release ?? []).map(([C, z]) => ft(C, z))
    );
    for (const C of t) {
      const z = this.triangles.get(C);
      for (let j = 0; j < 3; j++) {
        const st = z[j], et = z[(j + 1) % 3], ct = ft(st, et);
        h.has(ct) || (S.add(ct), (this.edgeFlags.get(ct) ?? 0) & (Ut | Pt) && (r.has(st) || r.has(et) || y.has(ct) || b.set(ct, [st, et])));
      }
    }
    for (const [C, z] of e.constrain ?? []) {
      if (!d.has(C) || !d.has(z)) return s("constraint");
      const j = ft(C, z);
      !h.has(j) && !p.has(j) && b.set(j, [C, z]);
    }
    for (const [C, z] of b.values())
      g.push([d.get(C), d.get(z)]);
    let k;
    const m = [];
    try {
      const C = tn.from(l.map((st) => f(st).forw));
      if (C.triangles.length === 0) return s("constraint");
      let z = new re(C, g);
      const j = (e.soft ?? []).filter(
        ([st, et]) => d.has(st) && d.has(et) && !h.has(ft(st, et)) && !p.has(ft(st, et)) && !b.has(ft(st, et))
      );
      if (j.length > 0) {
        const st = z.snapshot();
        for (const et of j)
          try {
            z.constrainOne(d.get(et[0]), d.get(et[1])), m.push([et[0], et[1], et[2]]);
          } catch {
            z = re.restore(st), z.constrainAll(
              m.map(([ct, kt]) => [
                d.get(ct),
                d.get(kt)
              ])
            );
          }
      }
      k = z.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = k, E = w.length / 3, M = (C) => f(l[C]).forw;
    let x = 0, _ = 0;
    for (let C = 0; C < E; C++) {
      const z = M(w[C * 3]), j = M(w[C * 3 + 1]), st = M(w[C * 3 + 2]), et = Xe(z, j, st);
      if (et > _) {
        const ct = qt(z, j, st);
        ct !== 0 && (_ = et, x = ct);
      }
    }
    if (x === 0) return s("count");
    const F = /* @__PURE__ */ new Map();
    for (let C = 0; C < w.length; C++)
      F.set(w[C] * l.length + w[Ct(C)], C);
    const O = /* @__PURE__ */ new Set();
    for (const [C, z] of i) {
      const j = d.get(C), st = d.get(z), et = F.get(
        x > 0 ? j * l.length + st : st * l.length + j
      );
      if (et === void 0) return s("pointOutside");
      O.add(et);
    }
    const R = (C) => p.size > 0 && p.has(ft(l[w[C]], l[w[Ct(C)]])), A = /* @__PURE__ */ new Set(), N = [];
    for (const C of O) {
      const z = Math.floor(C / 3);
      A.has(z) || (A.add(z), N.push(z));
    }
    for (let C = 0; C < N.length; C++)
      for (let z = N[C] * 3; z < N[C] * 3 + 3; z++) {
        if (O.has(z) || R(z)) continue;
        const j = v[z];
        if (j === -1 || O.has(j)) return s("pointOutside");
        const st = Math.floor(j / 3);
        A.has(st) || (A.add(st), N.push(st));
      }
    for (const C of O) {
      const z = v[C];
      if (z !== -1 && !O.has(z) && A.has(Math.floor(z / 3)))
        return s("pointOutside");
    }
    for (let C = 0; C < w.length; C++) {
      if (!R(C) || !A.has(Math.floor(C / 3))) continue;
      const z = v[C];
      if (z !== -1 && A.has(Math.floor(z / 3))) return s("boundary");
    }
    const I = [], B = /* @__PURE__ */ new Set();
    for (const C of A) {
      const z = l[w[C * 3]], j = l[w[C * 3 + 1]], st = l[w[C * 3 + 2]];
      B.add(z).add(j).add(st), I.push(x === this.forwSign ? [z, j, st] : [z, st, j]);
    }
    for (const C of c) if (!B.has(C)) return s("pointOutside");
    const P = /* @__PURE__ */ new Set();
    for (const [C, z, j] of I)
      P.add(ft(C, z)).add(ft(z, j)).add(ft(j, C));
    for (const C of b.keys())
      if (!P.has(C)) return s("constraint");
    for (const C of p)
      if (!P.has(C)) return s("boundary");
    const D = m.map(([C, z]) => ft(C, z)).filter((C) => P.has(C)), T = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...b.keys(),
      ...D
    ]), L = new Bo(I), $ = (C) => qt(f(C[0]).forw, f(C[1]).forw, f(C[2]).forw) === this.forwSign && this.okNew(C[0], C[1], C[2], f), V = (C) => this.forbiddenGroup(C[0], C[1], C[2]) !== void 0, Y = e.allowBad || e.forwOnly, U = e.forwOnly ? 0 : L.repair(
      (C) => !this.okNew(C[0], C[1], C[2], f),
      (C, z) => z.every($) ? [] : void 0,
      T
    );
    if (!Y) {
      for (const C of L.triangles) if (!$(C)) return s("notStrict");
    }
    let q = 0;
    for (const C of t) {
      const [z, j, st] = this.triangles.get(C);
      this.forbiddenGroup(z, j, st) !== void 0 && q++;
    }
    const X = () => L.triangles.filter(V).length, G = [];
    let H = 0;
    if (X() > q && (H = L.repair(
      V,
      (C, z, j) => {
        if (z.every($) && !(z.filter(V).length >= C.filter(V).length))
          return G.push(j), [j];
      },
      T,
      () => X() <= q
    ), X() > q && !Y))
      return s("forbidden");
    I.splice(0, I.length, ...L.triangles);
    for (const [C, z] of e.move ?? []) {
      const j = this.vertices.get(C);
      j.forw = pt(z.forw), j.bakw = pt(z.bakw);
    }
    const J = [...t];
    for (const C of J) this.removeTriangle(C);
    const Z = I.map(([C, z, j]) => this.addTriangle(C, z, j));
    for (const C of S) {
      const z = (this.edgeFlags.get(C) ?? 0) & ~Fs;
      z && this.byEdge.has(C) ? this.edgeFlags.set(C, z) : this.edgeFlags.delete(C);
    }
    for (const [C, z] of e.release ?? [])
      !r.has(C) && !r.has(z) && this.clearFlag(C, z, Ut);
    for (const [C, z, j] of e.constrain ?? [])
      j && this.setFlag(C, z, j);
    for (const [C, z, j] of m)
      j && this.hasEdge(C, z) && this.setFlag(C, z, j);
    for (const C of G)
      this.byEdge.has(C) && this.edgeFlags.set(C, (this.edgeFlags.get(C) ?? 0) | Fs);
    for (const C of r) this.dropVertex(C);
    u && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const K = new Set(J), Q = new Set(Z);
    let ot = 0;
    return e.noPolish || (ot = this.polish(
      i,
      Oo * i.length,
      K,
      Q,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...K],
      added: [...Q],
      soft: m.map(([C, z]) => [C, z]),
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
    const c = a.findIndex(
      (S, y) => (S === t || S === e) && (a[(y + 1) % 3] === t || a[(y + 1) % 3] === e)
    ), f = a[c], u = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(o[1]).find((S) => S !== t && S !== e), h = [
      [f, d, l],
      [d, u, l]
    ], g = this.vertexAt;
    for (const [S, y, k] of h)
      if (qt(g(S).forw, g(y).forw, g(k).forw) <= 0 || !i && !this.okNew(S, y, k)) return;
    const p = (S) => S.filter(([y, k, m]) => this.forbiddenGroup(y, k, m) !== void 0).length, b = o.map((S) => this.triangles.get(S));
    if (!(p(h) > p(b))) {
      for (const S of [...o])
        this.removeTriangle(S), r?.has(S) ? r.delete(S) : s?.add(S);
      for (const [S, y, k] of h) {
        const m = this.forwSign > 0 ? this.addTriangle(S, y, k) : this.addTriangle(S, k, y);
        r?.add(m);
      }
      return [
        [f, d],
        [d, u],
        [u, l],
        [l, f]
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
    for (let c = 0; c < o.length && c < e; c++) {
      const [f, u] = o[c], l = ft(f, u);
      if ((this.edgeFlags.get(l) ?? 0) !== 0) continue;
      const d = this.byEdge.get(l);
      if (!d || d.length !== 2) continue;
      const h = this.positive(d[0]);
      if (!h) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== u), [p, b, S, y] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (ve(p[0], p[1], b[0], b[1], S[0], S[1], y[0], y[1]) * pr <= 0)
        continue;
      const k = this.flipEdge(f, u, s, r, i);
      k && (a++, o.push(...k));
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
      const [o, a, c] = this.triangles.get(i);
      this.ok(o, a, c) ? this.bad.delete(i) : this.bad.add(i);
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
        const c = o[a], f = o[(a + 1) % 3];
        if (ft(c, f) === r) {
          if (t.has(c)) return;
          t.set(c, f);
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
      (e) => Bs(t.map((s) => this.vertices.get(s)[e]))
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
        for (const c of this.triangles.get(i[a]))
          for (const f of this.byVertex.get(c))
            this.bad.has(f) && !r.has(f) && (r.add(f), i.push(f));
      for (const a of r) e.add(a);
      let o = r;
      for (let a = 0; a < t; a++) {
        o = this.grow(o);
        const c = this.replace(o);
        if (c.ok || c.reason === "tooLarge") break;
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
            const a = i[o], c = i[(o + 1) % 3];
            if (!((this.edgeFlags.get(ft(a, c)) ?? 0) & Ut) && this.flipEdge(a, c)) {
              this.edgeFlags.delete(ft(a, c)), s = !0, t++;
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
    for (const [d, [h, g, p]] of this.triangles) {
      this.ok(h, g, p) || t.push(d);
      const b = this.forbiddenGroup(h, g, p);
      b === te ? e++ : b !== void 0 && s++, r += Xe(
        this.vertices.get(h).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [S, y] of [
        [h, g],
        [g, p],
        [p, h]
      ]) {
        const k = ft(S, y);
        o.set(k, (o.get(k) ?? 0) + 1), this.byEdge.get(k)?.includes(d) || (i = !1), this.byVertex.get(S)?.has(d) || (i = !1);
      }
    }
    let a = 0;
    for (const [d, h] of o)
      h > 2 && a++, this.byEdge.get(d)?.length !== h && (i = !1);
    o.size !== this.byEdge.size && (i = !1);
    let c = 0, f = 0;
    for (const [d, h] of this.byVertex)
      this.vertices.has(d) || (i = !1), h.size === 0 && f++, c += h.size;
    let u = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), b = h.find((w) => !g.includes(w)), S = g.find((w) => !h.includes(w));
      if (p.length !== 2 || b === void 0 || S === void 0) {
        u++;
        continue;
      }
      const [y, k] = p.map((w) => this.vertices.get(w).forw);
      qt(y, k, this.vertices.get(b).forw) * qt(y, k, this.vertices.get(S).forw) !== -1 && u++;
    }
    c !== this.triangles.size * 3 && (i = !1);
    let l = 0;
    for (const [d, h] of this.edgeFlags)
      h & Ut && !this.byEdge.has(d) && l++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((d) => this.bad.has(d)),
      indexMatches: i,
      nonManifoldEdges: a,
      boundarySimple: this.computeBoundarySimple(),
      missingRequired: l,
      forbiddenBoundary: e,
      forbiddenEdge: s,
      forbiddenMatches: e === this.forbiddenBoundary && s === this.forbiddenEdge,
      forwArea: r,
      forwFolds: u,
      orphanVertices: f
    };
  }
}
const Cs = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1]));
function Mn(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Map();
  for (const h of n) {
    const { index: g, geom: p } = h.properties.target;
    i.set(g, { forw: h.geometry.coordinates, bakw: p });
  }
  let o = 0, a = 0;
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties, [S, y, k] = [g, p, b].map(({ index: w }) => i.get(w));
    if (!S || !y || !k) return;
    const m = Cs(S.forw, y.forw, k.forw);
    a += m, o += m * Cs(S.bakw, y.bakw, k.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const c = new en(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, u = /* @__PURE__ */ new Map(), l = n.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < s && l[h].push(d), l[g].push(d), g < s && d++;
  n.forEach((h, g) => {
    const { index: p, geom: b } = h.properties.target, S = typeof p == "string" && p.startsWith("b"), y = c.addVertex(
      S ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      b,
      S ? [te] : l[g]
    );
    u.set(p, y), f.indexOf.set(y, p), (S ? f.ring : f.interior).push(y);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties;
    c.addTriangle(u.get(g.index), u.get(p.index), u.get(b.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], Ut);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Ro(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function Co(n) {
  return mr(n, n.mesh.triangles.values());
}
function mr(n, t) {
  const { mesh: e, indexOf: s } = n, r = [];
  for (const i of t) {
    const [o, a, c] = i.map((f) => e.vertices.get(f));
    r.push({
      type: "Feature",
      properties: {
        a: { geom: o.bakw, index: s.get(i[0]) },
        b: { geom: a.bakw, index: s.get(i[1]) },
        c: { geom: c.bakw, index: s.get(i[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[o.forw, a.forw, c.forw, o.forw]] }
    });
  }
  return { type: "FeatureCollection", features: r };
}
function wr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let p = 0; p < s; p++)
    if (e.byEdge.get(ft(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
    let b = 0;
    for (const S of e.byVertex.get(p)) {
      const y = e.triangles.get(S);
      for (let k = 0; k < 3; k++) {
        const m = y[k], w = y[(k + 1) % 3];
        (m === p || w === p) && e.byEdge.get(ft(m, w)).length === 1 && b++;
      }
    }
    if (b !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of n.ring)
    for (const b of e.byVertex.get(p)) r.add(b);
  const i = (t.addPoints ?? []).map(({ index: p, forw: b, bakw: S }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, b, S)
  })), o = t.vertices.map(
    ({ forw: p, bakw: b }, S) => e.addVertex({ kind: "boundary", order: S }, p, b, [te])
  ), a = [...n.interior, ...i.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, b] of e.edgeFlags)
    b & Pt && f.push([p, b]);
  for (const [p, b] of f)
    b & ~Pt ? e.edgeFlags.set(p, b & ~Pt) : e.edgeFlags.delete(p);
  const u = [], l = [];
  for (const [p, b] of t.hull) {
    const S = a[p], y = a[b];
    if (S === void 0 || y === void 0 || c.has(S) || c.has(y)) continue;
    u.push([S, y]);
    const k = e.byEdge.get(ft(S, y));
    k && !k.every((m) => r.has(m)) ? e.setFlag(S, y, Pt) : l.push([S, y, Pt]);
  }
  const d = e.replace(r, {
    ...t.edit,
    remove: [...n.ring, ...t.edit?.remove ?? []],
    add: [...o, ...i.map(({ vertex: p }) => p), ...t.edit?.add ?? []],
    outerRing: o,
    replacesWholeBoundary: !0,
    soft: l,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!d.ok) {
    for (const p of [...o].reverse()) e.dropVertex(p);
    for (const { vertex: p } of [...i].reverse()) e.dropVertex(p);
    for (const [p, b] of e.edgeFlags)
      b & Pt && (b & ~Pt ? e.edgeFlags.set(p, b & ~Pt) : e.edgeFlags.delete(p));
    for (const [p, b] of f) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | b);
    return d;
  }
  for (const p of n.ring) n.indexOf.delete(p);
  o.forEach((p, b) => n.indexOf.set(p, `b${b}`));
  for (const { index: p, vertex: b } of i) n.indexOf.set(b, p);
  n.ring = o, n.interior = a;
  const h = new Map(a.map((p, b) => [p, b])), g = [];
  for (const [p, b] of u)
    e.hasEdge(p, b) && (e.setFlag(p, b, Pt), g.push([h.get(p), h.get(b)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function Po(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const Do = 1e3, Ps = [5, 5, 12], Lo = 32, Ds = 15e4, Nn = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1]));
function $o(n, t, e, s) {
  const r = n < t ? n : t, i = n < t ? t : n;
  let o = Math.imul(r + 1, 2654435761) ^ Math.imul(i + 1, 2246822507) ^ Math.imul(e + 1, 3266489909) ^ Math.imul(s + 1, 668265263);
  return o ^= o >>> 15, o = Math.imul(o, 739982445), o ^= o >>> 12, o = Math.imul(o, 695872825), o ^= o >>> 15, o >>> 0;
}
function Vo(n) {
  const t = [...n.triangles.keys()];
  if (t.length === 0) return;
  const e = /* @__PURE__ */ new Map(), s = t[0];
  e.set(s, [...n.triangles.get(s)]);
  const r = [s];
  for (let a = 0; a < r.length; a++) {
    const c = e.get(r[a]);
    for (let f = 0; f < 3; f++) {
      const u = c[f], l = c[(f + 1) % 3], d = n.byEdge.get(ft(u, l));
      if (d.length > 2) return;
      for (const h of d) {
        if (h === r[a]) continue;
        const g = n.triangles.get(h), p = g.indexOf(l), S = g[(p + 1) % 3] === u ? [...g] : [g[0], g[2], g[1]], y = e.get(h);
        if (y) {
          const k = y.indexOf(l);
          if (y[(k + 1) % 3] !== u) return;
          continue;
        }
        e.set(h, S), r.push(h);
      }
    }
  }
  if (e.size !== t.length) return;
  let i = 0;
  for (const [a, c, f] of e.values())
    i += Nn(n.vertices.get(a).forw, n.vertices.get(c).forw, n.vertices.get(f).forw);
  const o = (i < 0 ? -1 : 1) !== n.forwSign;
  return t.map((a) => {
    const [c, f, u] = e.get(a);
    return o ? [c, u, f] : [c, f, u];
  });
}
function zo(n, t) {
  if (!n.boundarySimple) return;
  const e = Vo(n);
  if (!e) return;
  const s = (l) => n.vertices.get(l), r = /* @__PURE__ */ new Map();
  for (const [l, d] of n.vertices) r.set(l, d.groups.includes(te));
  const i = (l) => [l[0], l[1]], o = /* @__PURE__ */ new Map(), a = (l) => {
    const d = Math.min(l[0], l[1], l[2]), h = l.indexOf(d), g = `${l[h]},${l[(h + 1) % 3]},${l[(h + 2) % 3]}`, p = o.get(g);
    if (p !== void 0) return p;
    const b = s(l[0]), S = s(l[1]), y = s(l[2]), k = Nn(b.forw, S.forw, y.forw), m = k === n.forwSign && k * Nn(b.bakw, S.bakw, y.bakw) === n.sigma && !(r.get(l[0]) && r.get(l[1]) && r.get(l[2])) && !t([i(b.forw), i(S.forw), i(y.forw)]) && !t([i(b.bakw), i(S.bakw), i(y.bakw)]);
    return o.set(g, m), m;
  }, c = (l) => {
    const d = n.forbiddenGroup(l[0], l[1], l[2]);
    return d !== void 0 && d !== te;
  }, f = e.reduce((l, d) => l + (a(d) ? 0 : 1), 0);
  if (f === 0 || f > Lo) return;
  let u = 0;
  for (let l = 0; l < Ps.length && u < Ds; l++) {
    const d = Ps[l], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set();
    let S = 0;
    const y = (E) => {
      const M = S++;
      h.set(M, E);
      for (let x = 0; x < 3; x++) {
        const _ = ft(E[x], E[(x + 1) % 3]), F = g.get(_);
        F ? F.push(M) : g.set(_, [M]);
        let O = p.get(E[x]);
        O || p.set(E[x], O = /* @__PURE__ */ new Set()), O.add(M);
      }
      a(E) || b.add(M);
    }, k = (E) => {
      const M = h.get(E);
      h.delete(E);
      for (let x = 0; x < 3; x++) {
        const _ = ft(M[x], M[(x + 1) % 3]), F = g.get(_);
        F.length === 1 ? g.delete(_) : F.splice(F.indexOf(E), 1), p.get(M[x]).delete(E);
      }
      b.delete(E);
    };
    for (const E of e) y([...E]);
    const m = /* @__PURE__ */ new Map();
    let w = b.size, v = 0;
    for (let E = 0; E < Do && b.size > 0 && u < Ds; E++) {
      const M = /* @__PURE__ */ new Set();
      for (const F of b)
        for (const O of h.get(F))
          for (const R of p.get(O)) M.add(R);
      const x = /* @__PURE__ */ new Set();
      let _;
      for (const F of M) {
        const O = h.get(F);
        for (let R = 0; R < 3; R++) {
          const A = O[R], N = O[(R + 1) % 3], I = O[(R + 2) % 3], B = ft(A, N);
          if (x.has(B)) continue;
          x.add(B), u++;
          const P = g.get(B);
          if (P.length !== 2 || (n.edgeFlags.get(B) ?? 0) & Ut) continue;
          const D = P[0] === F ? P[1] : P[0], T = h.get(D), L = T.find((X) => X !== A && X !== N), $ = ft(I, L);
          if (g.has($)) continue;
          const V = [
            [A, L, I],
            [L, N, I]
          ];
          if ((c(V[0]) ? 1 : 0) + (c(V[1]) ? 1 : 0) - (c(O) ? 1 : 0) - (c(T) ? 1 : 0) > 0) continue;
          const U = (a(V[0]) ? 0 : 1) + (a(V[1]) ? 0 : 1) - (b.has(F) ? 1 : 0) - (b.has(D) ? 1 : 0);
          if ((m.get($) ?? 0) > E && b.size + U >= w) continue;
          const q = $o(A, N, E, l);
          (!_ || U < _.delta || U === _.delta && q < _.order) && (_ = { delta: U, order: q, first: F, second: D, after: V, key: B });
        }
      }
      if (!_) break;
      k(_.first), k(_.second), y(_.after[0]), y(_.after[1]), v++, m.set(_.key, E + d), b.size < w && (w = b.size);
    }
    if (b.size === 0) return { triangles: [...h.values()], flips: v, round: l };
  }
}
const Uo = 4, Fn = 32, Xo = 1, qo = 1, Yo = 0.4, vr = 4, jo = 1e-4, Vn = 0.25, br = 0.01, Zt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function Sn(n, t, e) {
  const s = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = n.features.map((f) => {
    const { a: u, b: l, c: d } = f.properties, [h, g, p] = f.geometry.coordinates[0];
    r.add(Zt(u.index, l.index)), r.add(Zt(u.index, d.index)), r.add(Zt(l.index, d.index));
    const b = Math.sign(at(h[0], h[1], g[0], g[1], p[0], p[1])) * Math.sign(at(u.geom[0], u.geom[1], l.geom[0], l.geom[1], d.geom[0], d.geom[1]));
    return b > 0 ? i++ : b < 0 && o++, {
      ids: [String(u.index), String(l.index), String(d.index)],
      paper: [h, g, p],
      geo: [u.geom, l.geom, d.geom],
      sign: b
    };
  }), c = e.filter(([f, u]) => !r.has(Zt(s[f].id, s[u].id)));
  return { points: s, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: c };
}
function zn(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function yr(n, [t, e], { lambda: s = Vn, epsilon: r = jo } = {}) {
  const { points: i, majority: o } = n, a = i[t], c = i[e], f = i.reduce((I, B) => I + B.paper[0], 0) / i.length, u = i.reduce((I, B) => I + B.paper[1], 0) / i.length, l = Math.sign(at(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, u));
  if (l === 0) return;
  const d = l * o, h = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(h[0], h[1]), b = Math.hypot(g[0], g[1]);
  if (!(p > 0 && b > 0)) return;
  const S = [];
  for (const I of i) {
    if (I === a || I === c) continue;
    const B = at(a.geo[0], a.geo[1], c.geo[0], c.geo[1], I.geo[0], I.geo[1]);
    if (B * d >= 0) continue;
    const P = ((I.geo[0] - a.geo[0]) * g[0] + (I.geo[1] - a.geo[1]) * g[1]) / (b * b), D = ((I.paper[0] - a.paper[0]) * h[0] + (I.paper[1] - a.paper[1]) * h[1]) / (p * p);
    P > 0 && P < 1 && D > 0 && D < 1 && S.push({ id: I.id, u: P, t: D, d: Math.abs(B) / b });
  }
  const y = S.length > 0;
  y || S.push({ u: 0.5, t: 0.5, d: 0 });
  const k = S.reduce((I, B) => B.d > I.d ? B : I);
  let m = 0;
  for (const I of S)
    m = Math.max(m, I.u <= k.u ? I.d * k.u / I.u : I.d * (1 - k.u) / (1 - I.u));
  m *= 1 + s;
  const w = [-h[1] / p * l, h[0] / p * l], v = [-g[1] / b * d, g[0] / b * d], E = (I) => [
    a.paper[0] + I * h[0] + r * p * w[0],
    a.paper[1] + I * h[1] + r * p * w[1]
  ], M = (I, B, P, D) => ({
    paper: E(I),
    foot: [a.geo[0] + B * g[0], a.geo[1] + B * g[1]],
    normal: v,
    height: P,
    chord: b,
    protrusion: k.d,
    ...D === void 0 ? {} : { anchor: D }
  }), x = [M(k.t, k.u, m, y ? k.id : void 0)], _ = [...S].sort((I, B) => I.u - B.u), F = [{ u: 0, d: 0 }], O = (I, B, P) => (B.u - I.u) * (P.d - I.d) - (B.d - I.d) * (P.u - I.u);
  for (const I of [..._, { u: 1, d: 0 }]) {
    for (; F.length >= 2 && O(F[F.length - 2], F[F.length - 1], I) >= 0; ) F.pop();
    F.push(I);
  }
  const R = s * k.d, A = [];
  let N = 0;
  for (const I of F.slice(1, -1))
    I.t === void 0 || !(I.t > N) || (N = I.t, A.push(M(I.t, I.u, I.d + R, y ? I.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: y && A.length > 1 ? [x, A] : [x]
  };
}
function Wo(n, t, e, { lambda: s = Vn, mu: r = br, maxIterations: i = vr } = {}) {
  let o = n.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const c = e(o.map(({ ray: l }) => [l.paper, zn(l)]));
    if (!c) return;
    let f = !1;
    const u = /* @__PURE__ */ new Set();
    for (const [l, { ray: d }] of o.entries()) {
      const h = `e${t + l}`;
      let g = -1 / 0, p = 1 / 0, b = 0;
      for (const m of c.triangles) {
        const w = m.ids.indexOf(h);
        if (w < 0) continue;
        m.sign !== c.majority && b++;
        const v = m.geo[(w + 1) % 3], E = m.geo[(w + 2) % 3], M = Math.sign(
          at(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), x = at(d.foot[0], d.foot[1], v[0], v[1], E[0], E[1]), _ = at(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], E[0], E[1]) - x, F = M * c.majority;
        if (_ === 0) {
          x * F <= 0 && (g = 1 / 0);
          continue;
        }
        const O = -x / _;
        _ * F > 0 ? g = Math.max(g, O) : p = Math.min(p, O);
      }
      if (!(g < p)) {
        u.add(l);
        continue;
      }
      const S = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), y = Math.max(g, 0) + S, k = Math.abs(y - d.height) > 1e-9 * d.chord;
      (b > 0 || k) && (k && (f = !0), d.height = y);
    }
    if (u.size > 0 && (o = o.filter((l, d) => !u.has(d)), f = !0), !f) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function Go(n, t) {
  const e = (o) => typeof o == "string" && o.startsWith("e") && Number(o.slice(1)) >= t ? Number(o.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: o } of n.triangles)
    s.add(Zt(o[0], o[1])), s.add(Zt(o[0], o[2])), s.add(Zt(o[1], o[2]));
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const [o, a] of n.hullEdges) {
    const c = s.has(Zt(n.points[o].id, n.points[a].id));
    for (const f of [o, a]) {
      const u = e(n.points[f].id);
      u !== void 0 && (i.add(u), c || r.add(u));
    }
  }
  for (const o of n.points) {
    const a = e(o.id);
    a !== void 0 && !i.has(a) && r.add(a);
  }
  return r;
}
function Ko(n, t) {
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
  const a = /* @__PURE__ */ new Set(), c = Xo * n.baseCost;
  e.budget = c;
  const f = n.buildCost();
  let u = 0;
  const l = () => u * Yo + n.buildCost() - f, d = () => l() >= c;
  let h = !1;
  const g = () => {
    const m = Math.ceil(c - l()), w = h && m < Math.ceil(c);
    return h = !1, !w || e.extraBuilds >= qo ? d() ? 0 : Math.max(1, m) : (e.extraBuilds++, Math.max(1, Math.ceil(c)));
  }, p = (m) => {
    if (!d())
      return e.builds++, u++, n.measure(m);
  }, b = (m) => [m.paper, zn(m)], S = (m, w, v) => {
    const E = Wo(
      m.map(({ ray: M }) => M),
      w,
      (M) => p([...s, ...M]),
      { maxIterations: v }
    );
    return E?.rays.map((M, x) => ({ ray: M, edge: m[E.kept[x]].edge }));
  }, y = (m, w) => m.length === w.length && m.every(({ ray: v }, E) => Math.abs(v.height - w[E].ray.height) <= 1e-9 * v.chord), k = (m) => {
    if (m.length === 0 || s.length + m.length > Fn) return !1;
    const w = n.edgeBase + s.length;
    let v = S(m, w, 1), E = !1;
    for (; v && v.length > 0; ) {
      const M = g();
      if (M === 0) break;
      const x = [...s, ...v.map(({ ray: N }) => b(N))];
      e.builds++;
      const _ = n.build(x, M), F = _ && "result" in _ ? _ : void 0, O = F ? Go(F.analysis, w) : void 0;
      if (F && O.size === 0)
        return r = r.concat(
          v.map(({ ray: N, edge: I }, B) => ({
            node: w + B,
            kind: "hullEdge",
            edge: I,
            ...N.anchor === void 0 ? {} : { anchor: N.anchor }
          }))
        ), s = x, i = F, o = n.snapshot(), !0;
      if (n.restore(o), F && O.size < v.length) {
        v = v.filter((N, I) => !O.has(w + I)), h = !0;
        continue;
      }
      const R = _ && !("result" in _) ? _ : void 0;
      if (R) {
        const N = new Set(R.culprits.filter((I) => I >= w && I < w + v.length));
        if (N.size > 0 && N.size < v.length) {
          v = v.filter((I, B) => !N.has(w + B)), e.culpritRetries++, h = !0;
          continue;
        }
      }
      if (E) return !1;
      E = !0;
      const A = S(v, w, vr);
      if (!A || y(A, v)) return !1;
      v = A;
    }
    return !1;
  };
  for (let m = 1; m <= Uo && !d(); m++) {
    const { analysis: w } = i, v = [];
    for (const M of w.dropped) {
      const x = M.map((F) => w.points[F].paper.join(",")).join("|");
      if (a.has(x) || (a.add(x), s.length + v.length + 1 > Fn)) continue;
      const _ = yr(w, M);
      _ && v.push(_);
    }
    if (v.length === 0) break;
    e.rounds = m;
    const E = (M, x) => x.map((_) => ({ ray: _, edge: M.edge }));
    if (k(v.flatMap((M) => E(M, M.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const M of v)
      for (const [x, _] of M.variants.entries()) {
        if (d()) break;
        if (k(E(M, _))) {
          e.perEdge++, x > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(o), e.cost = l(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const Ho = 32, Jo = 64, Qo = 1e-3, Zo = 1e9, ta = Math.sign(ve(0, 0, 1, 0, 0, 1, 0.25, 0.25) * at(0, 0, 1, 0, 0, 1));
function ea(n, t, e, s) {
  const r = t.length, i = t.map((R) => ({
    id: R.properties.target.index,
    paper: R.geometry.coordinates,
    geo: R.properties.target.geom
  }));
  let o;
  const a = (R) => typeof R == "number" && i[R]?.id === R ? R : (o || (o = /* @__PURE__ */ new Map(), i.forEach((A, N) => o.set(A.id, N))), o.get(R)), c = n.features.length, f = new Int32Array(c * 3), u = new Int8Array(c), l = new Int8Array(c);
  let d = 0, h = 0;
  for (let R = 0; R < c; R++) {
    const { a: A, b: N, c: I } = n.features[R].properties, B = a(A.index), P = a(N.index), D = a(I.index);
    if (B === void 0 || P === void 0 || D === void 0) return { pairs: [], records: [], flips: 0 };
    f[R * 3] = B, f[R * 3 + 1] = P, f[R * 3 + 2] = D;
    const T = i[B], L = i[P], $ = i[D];
    u[R] = Math.sign(at(T.paper[0], T.paper[1], L.paper[0], L.paper[1], $.paper[0], $.paper[1])), l[R] = u[R] * Math.sign(at(T.geo[0], T.geo[1], L.geo[0], L.geo[1], $.geo[0], $.geo[1])), l[R] > 0 ? d++ : l[R] < 0 && h++;
  }
  const g = d >= h ? 1 : -1, p = c - (g > 0 ? d : h), b = { pairs: [], records: [], flips: p };
  if (p === 0) return b;
  const S = new Int32Array(r + 1);
  for (let R = 0; R < f.length; R++) S[f[R] + 1]++;
  for (let R = 0; R < r; R++) S[R + 1] += S[R];
  const y = new Int32Array(f.length), k = S.slice(0, r);
  for (let R = 0; R < f.length; R++) y[k[f[R]]++] = Math.floor(R / 3);
  const m = (R, A, N) => {
    const [I, B] = S[A + 1] - S[A] <= S[N + 1] - S[N] ? [A, N] : [N, A];
    for (let P = S[I]; P < S[I + 1]; P++) {
      const D = y[P];
      if (D !== R && (f[D * 3] === B || f[D * 3 + 1] === B || f[D * 3 + 2] === B)) return D;
    }
    return -1;
  };
  let w;
  const v = (R, A) => {
    if (e.length === 0) return !1;
    if (!w) {
      w = /* @__PURE__ */ new Set();
      for (const [N, I] of e) w.add(N < I ? N * r + I : I * r + N);
    }
    return w.has(R < A ? R * r + A : A * r + R);
  }, E = [];
  for (let R = 0; R < f.length; R++) {
    const A = Math.floor(R / 3);
    m(A, f[R], f[A * 3 + (R + 1) % 3]) < 0 && E.push(R);
  }
  const M = na(i, f, u, l, g, E), x = new Uint8Array(c), _ = new Int32Array(c);
  let F = 0, O = 0;
  for (let R = 0; R < E.length; R++) {
    if (!M[R]) continue;
    if (b.pairs.length >= Fn || O >= Ho) break;
    const A = E[R], N = Math.floor(A / 3), I = A % 3, B = f[A], P = f[N * 3 + (I + 1) % 3];
    if (v(B, P)) continue;
    O++;
    const D = yr({ points: i, majority: g }, [B, P]), T = D?.variants[0][0];
    if (T?.anchor === void 0) continue;
    const [L, $] = T.paper, V = (J) => {
      const Z = i[f[J * 3]].paper, K = i[f[J * 3 + 1]].paper, Q = i[f[J * 3 + 2]].paper;
      return Math.sign(ve(Z[0], Z[1], K[0], K[1], Q[0], Q[1], L, $)) * u[J] === ta;
    };
    if (!V(N)) continue;
    const Y = [N];
    _[N] = ++F;
    let U = -1 / 0, q = 1 / 0, X = !1, G = !0;
    for (let J = 0; J < Y.length && G; J++) {
      const Z = Y[J];
      x[Z] && (G = !1), l[Z] !== g && (X = !0);
      for (let K = 0; K < 3 && G; K++) {
        const Q = f[Z * 3 + K], ot = f[Z * 3 + (K + 1) % 3], C = m(Z, Q, ot);
        if (C < 0 && Z === N && K === I) continue;
        if (C >= 0 && !v(Q, ot)) {
          if (_[C] === F) continue;
          if (V(C)) {
            _[C] = F, Y.push(C);
            continue;
          }
        }
        const z = i[Q], j = i[ot], st = Math.sign(at(z.paper[0], z.paper[1], j.paper[0], j.paper[1], L, $));
        if (st !== u[Z]) {
          G = !1;
          break;
        }
        const et = at(z.geo[0], z.geo[1], j.geo[0], j.geo[1], T.foot[0], T.foot[1]), ct = at(
          z.geo[0],
          z.geo[1],
          j.geo[0],
          j.geo[1],
          T.foot[0] + T.normal[0],
          T.foot[1] + T.normal[1]
        ) - et, kt = st * g;
        if (ct === 0) {
          et * kt <= 0 && (U = 1 / 0);
          continue;
        }
        const Mt = -et / ct;
        ct * kt > 0 ? U = Math.max(U, Mt) : q = Math.min(q, Mt);
      }
    }
    if (!G || !X || !(U < q)) continue;
    const H = Math.min(
      Math.max(Vn * Math.max(U, T.protrusion), br * T.chord),
      (q - U) / 2
    );
    for (const J of Y) x[J] = 1;
    b.records.push({
      node: s + b.pairs.length,
      kind: "hullEdge",
      edge: D.edge,
      anchor: T.anchor
    }), b.pairs.push([T.paper, zn({ ...T, height: Math.max(U, 0) + H })]);
  }
  return b;
}
function na(n, t, e, s, r, i) {
  const o = new Uint8Array(i.length), a = new Float64Array(i.length * 5);
  for (let f = 0; f < i.length; f++) {
    const u = Math.floor(i[f] / 3), l = n[t[i[f]]].paper, d = n[t[u * 3 + (i[f] + 1) % 3]].paper;
    a.set([l[0], l[1], d[0] - l[0], d[1] - l[1], Math.hypot(d[0] - l[0], d[1] - l[1])], f * 5);
  }
  let c = Jo * n.length;
  for (let f = 0; f < e.length && c > 0; f++) {
    if (s[f] === r || e[f] === 0) continue;
    c -= i.length;
    const u = n[t[f * 3]].paper, l = n[t[f * 3 + 1]].paper, d = n[t[f * 3 + 2]].paper, h = l[0] - u[0], g = l[1] - u[1], p = d[0] - u[0], b = d[1] - u[1], S = 2 * (h * b - g * p), y = u[0] + (b * (h * h + g * g) - g * (p * p + b * b)) / S, k = u[1] + (h * (p * p + b * b) - p * (h * h + g * g)) / S, m = Math.hypot(y - u[0], k - u[1]);
    for (let w = 0; w < i.length; w++) {
      if (o[w]) continue;
      const v = a[w * 5 + 4];
      if (!(m < Zo * v)) {
        o[w] = 1;
        continue;
      }
      const E = a[w * 5 + 2], M = a[w * 5 + 3], x = y - a[w * 5], _ = k - a[w * 5 + 1], F = Math.min(1, Math.max(0, (x * E + _ * M) / (v * v)));
      Math.hypot(x - F * E, _ - F * M) <= m + Qo * v && (o[w] = 1);
    }
  }
  return o;
}
function En(n) {
  let t = 0, e = 0;
  for (const s of n.features) {
    const { a: r, b: i, c: o } = s.properties, [a, c, f] = s.geometry.coordinates[0], u = Math.sign(at(a[0], a[1], c[0], c[1], f[0], f[1])) * Math.sign(at(r.geom[0], r.geom[1], i.geom[0], i.geom[1], o.geom[0], o.geom[1]));
    u > 0 ? t++ : u < 0 && e++;
  }
  return n.features.length - Math.max(t, e);
}
const On = new Float64Array(1), sa = new BigUint64Array(On.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (On[0] = n, sa[0] += n > 0 ? 1n : -1n, On[0]);
}
function Nt(n) {
  return -ht(-n);
}
const Ls = (() => {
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
function _n(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ht(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function Je(n, t, e, s) {
  const r = ht(e + s);
  return [Nt(Nt(n - t) - r), ht(ht(n - t) + r)];
}
function ra(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const u = _n(c[f]);
      r = ht(r + (Number.isFinite(u) ? u : 1 / 0));
    }
  const i = Nt(1 - ht(4 * t * Ls)), o = ht(ht(s + r) / i), a = ht(ht(t * Ls) * o);
  return {
    e: n.map((c) => [
      ht(_n(c[0]) + a),
      ht(_n(c[1]) + a)
    ]),
    Cplus: o
  };
}
function ia(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function $s(n, t = 2) {
  const { e } = ra(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= s; g++) {
    const p = Je(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), b = Je(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), S = xt.absLo(p), y = xt.absHi(p), k = xt.absLo(b), m = xt.absHi(b), w = Math.max(0, Nt(Math.sqrt(Nt(Nt(S * S) + Nt(k * k))))), v = ht(Math.sqrt(ht(ht(y * y) + ht(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(Nt(a[g - 1] + r[g])), c.push(ht(c[g - 1] + i[g]));
  const f = new Array(s + 1).fill(0), u = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = Nt(f[g + 1] + r[g + 1]), u[g] = ht(u[g + 1] + i[g + 1]);
  const l = ia(n), d = [], h = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, Nt(a[g] / ht(a[g] + u[g]))), b = Math.min(1, ht(c[g] / Nt(c[g] + f[g])));
    d.push([p, b]), h.push(ht(Math.max(Math.abs(l[g] - p), Math.abs(l[g] - b))));
  }
  for (let g = 1; g <= s; g++) l[g] > l[g - 1] || (o = !1);
  return { I: d, E: h, r: l, e, ok: o };
}
const qe = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Vs = (n) => [n[0], [-n[1][1], -n[1][0]]];
function oa(n, t, e, s) {
  const r = n.length - 1, i = (d, h, g, p) => [
    Je(d[g][0], d[p][0], h[g][0], h[p][0]),
    Je(d[g][1], d[p][1], h[g][1], h[p][1])
  ];
  let o = 0, a = -1;
  for (let d = 1; d <= r; d++) {
    const h = Math.hypot(n[d][0] - n[0][0], n[d][1] - n[0][1]);
    h > a && (a = h, o = d);
  }
  if (!(a > 0)) return !1;
  const c = i(n, e, o, 0), f = i(t, s, o, 0);
  if (xt.has0(c[0]) && xt.has0(c[1])) return !1;
  let u = !0, l = !0;
  for (let d = 1; d <= r; d++) {
    const h = i(t, s, d, 0), g = i(n, e, d, 0), p = qe(h, c), b = qe(g, f);
    xt.has0(xt.sub(p[0], b[0])) && xt.has0(xt.sub(p[1], b[1])) || (u = !1);
    const S = qe(h, Vs(c)), y = qe(Vs(g), f);
    if (xt.has0(xt.sub(S[0], y[0])) && xt.has0(xt.sub(S[1], y[1])) || (l = !1), !u && !l) return !1;
  }
  return u || l;
}
function aa(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = $s(n), o = $s(t);
  if (!i.ok || !o.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(i.r[g] - o.r[g]) <= e || (a = !1), c = Math.max(c, i.E[g]), f = Math.max(f, o.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const u = [0];
  for (let g = 1; g <= r; g++) {
    if (i.I[g][1] < o.I[g][0] || o.I[g][1] < i.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ht(i.E[g] + o.E[g]), s);
    u.push(p);
    const b = ht(Math.abs(i.r[g] - o.r[g]));
    if (!(b <= e || b <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!oa(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const l = ht(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), b = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    d = Math.min(d, Nt(b - p));
  }
  const h = Math.max(e, Math.min(l, s));
  if (!(d > ht(h + l))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: u };
}
const ca = 256 * Number.EPSILON, xr = 4, fa = 1e-9;
function la(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function ua(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function ha(n, t, e = xr) {
  const s = (i) => {
    let o = 0;
    for (let c = 1; c < i.length; c++)
      o += Math.sqrt(
        Math.pow(i[c][0] - i[c - 1][0], 2) + Math.pow(i[c][1] - i[c - 1][1], 2)
      );
    const a = la(ua(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = ca + e * (s(n) + s(t));
  return Math.min(r, fa);
}
function da(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const c = (v, E) => Math.abs(t[E + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === E && s[v] === !0;
  let f = o, u = -1, l = a, d = -1;
  for (let v = 0; v < o; v++)
    for (let E = 0; E < a; E++)
      c(v, E) && (f = Math.min(f, v), u = Math.max(u, v), l = Math.min(l, E), d = Math.max(d, E));
  if (u < 0) return { illstToMerc: r, mercToIllst: i };
  const h = u - f + 1, g = d - l + 1, p = g + 1, b = new Int32Array((h + 1) * p), S = new Float64Array((h + 1) * p), y = new Uint8Array((h + 1) * p), k = (v, E, M, x) => v > M || v === M && E < x;
  for (let v = 1; v <= h; v++)
    for (let E = 1; E <= g; E++) {
      const M = v * p + E, x = M - p, _ = M - 1;
      let F = b[x], O = S[x], R = 0;
      k(b[_], S[_], F, O) && (F = b[_], O = S[_], R = 1);
      const A = f + v - 1, N = l + E - 1;
      if (c(A, N)) {
        const I = x - 1, B = b[I] + 1, P = S[I] + Math.abs(t[N + 1][3] - n[A + 1][3]);
        k(B, P, F, O) && (F = B, O = P, R = 2);
      }
      b[M] = F, S[M] = O, y[M] = R;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = y[m * p + w];
    if (v === 2) {
      const E = f + m - 1 + 1, M = l + w - 1 + 1;
      r[E] = M, i[M] = E, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function kr(n, t, e, s = xr) {
  const r = Pn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = ha(n, t, s);
  let o;
  e === "perPoint" && aa(n, t, i).ok && (o = n.map(() => !0));
  const a = [n, t].map((h) => {
    const g = h.map((b, S, y) => {
      if (S === 0) return 0;
      const k = y[S - 1];
      return Math.sqrt(
        Math.pow(b[0] - k[0], 2) + Math.pow(b[1] - k[1], 2)
      );
    }), p = g.reduce((b, S, y) => y === 0 ? [0] : (b.push(b[y - 1] + S), b), []);
    return p.map((b, S, y) => {
      const k = b / y[y.length - 1];
      return [h[S], g[S], p[S], k];
    });
  }), { illstToMerc: c, mercToIllst: f } = da(a[0], a[1], i, o), u = [c, f], l = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= i) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((b, S) => {
      if (S === 0 || S === h.length - 1) return;
      const y = b[0], k = b[3], m = u[g][S];
      if (m >= 0) {
        g === 0 && d.push([y, p[m][0], k]);
        return;
      }
      if (!l(k, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], E = p[w + 1], M = v[3], x = E[3];
          if (M < k && x > k) {
            const _ = (k - M) / (x - M), F = [
              (E[0][0] - v[0][0]) * _ + v[0][0],
              (E[0][1] - v[0][1]) * _ + v[0][1]
            ];
            d.push(
              g === 0 ? [y, F, k] : [F, y, k]
            );
            return;
          }
        }
    });
  }), d.sort((h, g) => h[2] - g[2]);
}
const Mr = /* @__PURE__ */ new WeakSet();
function ga(n) {
  Mr.add(n);
}
function Sr(n) {
  return n !== void 0 && Mr.has(n);
}
const pa = 5e-3, ma = 0.999, zs = 1e-9, wa = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Us(n, t) {
  const e = Ge(n, t), s = wa(n, t) - e * 10;
  return s < zs ? [e, (e + 35) % 36] : s > 10 - zs ? [e, (e + 1) % 36] : [e];
}
function Xs(n, t) {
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
    const { mesh: e } = t, s = (u) => e.vertices.get(u);
    this.ring = t.ring.map((u) => s(u).bakw);
    const r = [...t.gcps, ...t.nodeOrder()], i = new Set(t.supplements.map(({ vertex: u }) => u));
    for (const u of r)
      i.has(u) || (this.sum[0] += s(u).forw[0], this.sum[1] += s(u).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const o = (u) => {
      const l = ae(r.map((d) => s(d)[u]));
      for (const [d, h] of l)
        this.hullVertices.add(r[d]), this.hullVertices.add(r[h]);
      return l.map(([d]) => s(r[d])[u]);
    };
    this.hull = { forw: o("forw"), bakw: o("bakw") };
    const a = t.gcps.map((u) => s(u).forw[0]), c = t.gcps.map((u) => s(u).forw[1]);
    this.box = {
      minx: Math.min(...a),
      maxx: Math.max(...a),
      miny: Math.min(...c),
      maxy: Math.max(...c)
    }, this.diagonal = Math.hypot(
      this.box.maxx - this.box.minx,
      this.box.maxy - this.box.miny
    );
    const f = new Array(36).fill(void 0);
    for (const u of r) {
      const { forw: l } = s(u), d = this.forwDistance(l);
      if (d !== 0)
        for (const h of Us(l, this.centroid.forw))
          d > this.binMax[h] && (this.binMax[h] = d, f[h] = u);
    }
    for (const u of f)
      u !== void 0 && this.binHolders.add(u);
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
      const a = this.ring[o], c = this.ring[(o + 1) % this.ring.length], f = c[0] - a[0], u = c[1] - a[1], l = f * r - u * s;
      if (l === 0) continue;
      const d = (f * (a[1] - e[1]) - u * (a[0] - e[0])) / l, h = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / l;
      d > 0 && h >= 0 && h <= 1 && (i = Math.min(i, 1 / d));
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
    for (const c of e) {
      if (c.vertex !== void 0) {
        const f = c.vertex, { forw: u, bakw: l } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < ma) || c.gcp && (u[0] === s.minx || u[0] === s.maxx || u[1] === s.miny || u[1] === s.maxy))
          return;
        c.counted && (r -= u[0], i -= u[1], o--);
      }
      if (c.to) {
        const { forw: f, bakw: u } = c.to;
        if (!Xs(this.hull.forw, f) || !Xs(this.hull.bakw, u) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of Us(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(u) < 1)) return;
        c.counted && (r += f[0], i += f[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= pa * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const va = 1e-6;
function qs(n, t) {
  const e = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [i, o, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (f) => e(i[f], o[f]) <= va * Math.max(e(i[f], a[f]), e(o[f], a[f]))
    ) && s.push(ba(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const ba = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, Ys = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1])), ya = 1024 * 2 ** -51, xa = 1024 * Number.EPSILON;
function ka(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= ya + xa * Math.max(Math.abs(n), Math.abs(t));
}
class Ma {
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
      const [i, o] = sr(e, r);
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
      for (const i of qs(s, r)) e.add(i);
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
        if (!(i && qs(e, s).some((o) => i.has(o))))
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
      r.forEach((a, c) => {
        ka(a, o[c]) || s++;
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
    const { mesh: t, context: e } = this, s = (u) => t.vertices.get(u), r = (u) => [
      pt(s(u).forw),
      pt(s(u).bakw)
    ], i = this.indexTable(), o = {};
    o.version = e.version, o.points = this.gcps.map(r), o.weight_buffer = {};
    const a = this.ring.map(r);
    if (e.outer?.outerTransform === "worldFile")
      o.outerTransform = "worldFile", o.worldFile = e.outer.worldFile, o.vertices_points = a;
    else {
      const u = this.centroid;
      o.centroid_point = [
        pt(u.forw),
        pt(u.bakw)
      ], o.vertices_params = this.verticesParams(), o.vertices_points = a;
    }
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return o.strict_status = f, o.tins_points = [
      [...t.triangles.values()].map(
        (u) => u.map((l) => i.get(l))
      )
    ], !c && f === "strict_error" && e.kinks_points && (o.kinks_points = e.kinks_points), o.yaxisMode = e.yaxisMode, o.vertexMode = e.vertexMode, o.strictMode = e.strictMode, e.bounds ? (o.bounds = e.bounds, o.boundsPolygon = e.boundsPolygon, e.hasXy && (o.xy = e.xy), e.hasWh && (o.wh = e.wh)) : o.wh = e.wh, o.edges = this.edges.map(
      (u) => [
        u.forwNodes.map(pt),
        u.bakwNodes.map(pt),
        [i.get(u.start), i.get(u.end)]
      ]
    ), o.edgeNodes = this.nodeOrder().map(r), this.supplements.length > 0 && (o.supplementPairs = this.supplements.map((u) => ({
      node: Number(i.get(u.vertex).slice(1)),
      kind: u.kind,
      edge: u.edge.map((l) => i.get(l)),
      ...u.anchor === void 0 ? {} : { anchor: i.get(u.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (o.outerTransform = "extrapolate"), o;
  }
}
function js(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, i = n.points, o = n.edgeNodes ?? [], a = n.vertices_points ?? [], c = i.length, f = (w) => {
    if (typeof w == "number") return i[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? o[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let u = 0, l = 0;
  for (const w of n.tins_points[0]) {
    const [v, E, M] = w.map(f);
    if (!v || !E || !M) return { reason: "inconsistent" };
    const x = Ys(v[0], E[0], M[0]);
    l += x, u += x * Ys(v[1], E[1], M[1]);
  }
  if ((u < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new en(r, l < 0 ? -1 : 1), h = new Ma(d, {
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
    const M = e.points?.[E] ?? E, x = d.addVertex({ kind: "gcp", id: M }, w, v);
    h.gcps.push(x), h.pointVertex.set(M, x), g.set(E, x);
  });
  const p = n.edges ?? [];
  if (h.edges = p.map(
    ([w, v, [E, M]], x) => ({
      id: e.edges?.[x] ?? x,
      start: g.get(E),
      end: g.get(M),
      forwNodes: w.map(pt),
      bakwNodes: v.map(pt),
      nodes: []
    })
  ), h.edges.some(({ start: w, end: v }) => w === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const b = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= c ? b.has(v - c) || b.set(v - c, w) : w++;
    if (w !== h.edges.length) return { reason: "inconsistent" };
  }
  o.forEach(([w, v], E) => {
    const M = b.get(E);
    let x;
    if (M !== void 0) {
      const _ = h.edges[M];
      x = d.addVertex(
        { kind: "edgeNode", edge: _.id, order: _.nodes.length },
        w,
        v,
        [He(_.id)]
      ), _.nodes.push(x);
    } else
      x = d.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${E}`, x);
  });
  for (const w of h.edges) {
    const v = He(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], E) => {
    const M = d.addVertex({ kind: "boundary", order: E }, w, v, [
      te
    ]);
    h.ring.push(M), g.set(`b${E}`, M);
  });
  const S = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < o.length; w++) {
    if (b.has(w)) continue;
    const v = S.get(w), E = v?.edge.map((M) => g.get(M));
    if (!v || !E || E.some((M) => M === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && g.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    h.supplements.push({
      vertex: g.get(`e${w}`),
      kind: v.kind,
      edge: E,
      ...v.anchor === void 0 ? {} : { anchor: g.get(v.anchor) }
    });
  }
  if (n.centroid_point)
    h.centroid = {
      forw: pt(n.centroid_point[0]),
      bakw: pt(n.centroid_point[1])
    };
  else if (s !== "worldFile") return { reason: "inconsistent" };
  for (const w of n.tins_points[0]) {
    const [v, E, M] = w.map((x) => g.get(x));
    d.addTriangle(v, E, M);
  }
  const y = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const E = y(w), M = y(v);
    if (E === void 0 || M === void 0) return { reason: "inconsistent" };
    d.setFlag(E, M, Ut);
  }
  const k = [...h.gcps, ...h.nodeOrder()], m = ae(
    k.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(k[w], k[v]) && d.setFlag(k[w], k[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const Sa = 3, mt = (n) => ({ ok: !1, reason: n }), Er = { overlap: 0, forbidden: 0, polish: 0 }, Ws = (n, t, e) => at(n[0], n[1], t[0], t[1], e[0], e[1]), Qe = (n, t) => n[0] === t[0] && n[1] === t[1];
function nn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const c = n.positive(a);
    return c !== void 0 && c.every((f, u) => Ws(s(f), s(c[(u + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const c = n.positive(o);
    if (!c) break;
    let f, u = !1;
    for (let l = 0; l < 3 && f === void 0; l++) {
      const d = c[l], h = c[(l + 1) % 3];
      Ws(s(d), s(h), t) >= 0 || (u = !0, f = n.byEdge.get(ft(d, h)).find((g) => g !== o));
    }
    if (!u) return { triangle: o, path: i };
    if (f === void 0) break;
    o = f, i.push(o);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function _r(n, t, e) {
  const s = (o) => n.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = n.triangles.get(i[o]);
    for (let c = 0; c < 3; c++) {
      const f = ft(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (Ut | Pt)))
        for (const u of n.byEdge.get(f)) {
          if (r.has(u)) continue;
          const l = n.positive(u);
          if (!l) continue;
          const [d, h, g] = l.map(s);
          ve(
            d[0],
            d[1],
            h[0],
            h[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * pr > 0 && (r.add(u), i.push(u));
        }
    }
  }
  return r;
}
function Gs(n, t, e, s) {
  const r = nn(n, t, s);
  if (!r) return;
  const i = (f) => n.vertices.get(f).forw, o = (f) => {
    const u = n.triangles.get(f);
    for (let l = 0; l < 3; l++) {
      const d = i(u[l]), h = i(u[(l + 1) % 3]);
      if (We(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const u = n.triangles.get(c[f]);
    for (let l = 0; l < 3; l++)
      for (const d of n.byEdge.get(ft(u[l], u[(l + 1) % 3])))
        a.has(d) || !o(d) || (a.add(d), c.push(d));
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
  for (let o = 0; o <= Sa; o++) {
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
  const { mesh: r } = n, i = (m) => e && m === e.vertex ? e : r.vertices.get(m), o = /* @__PURE__ */ new Set(), a = [], c = [], f = [], u = r.triangles.keys().next().value;
  if (u === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) o.add(v);
    const w = r.vertices.get(e.vertex);
    if (!Qe(e.forw, w.forw)) {
      const v = nn(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((E) => E !== e.vertex && Qe(r.vertices.get(E).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const E of v.path) o.add(E);
        for (const E of _r(r, e.forw, v.triangle)) o.add(E);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, E = Gs(r, r.vertices.get(v).forw, e.forw, u);
      if (!E) return mt("pointOutside");
      for (const M of E) o.add(M);
    }
  }
  const l = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const F = [w.start, ...w.nodes, w.end];
      for (let O = 0; O + 1 < F.length; O++) f.push([F[O], F[O + 1]]);
      if (w.nodes.length === 0)
        for (const O of r.byEdge.get(ft(w.start, w.end)) ?? []) o.add(O);
      for (const O of w.nodes) {
        if (n.supplements.some((R) => R.edge.includes(O) || R.anchor === O))
          return mt("unsupported");
        for (const R of r.byVertex.get(O)) o.add(R);
        c.push(O), a.push({ vertex: O, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), E = i(w.end), M = m.forwNodes.length > 0 || m.bakwNodes.length > 0, x = M ? kr(
      [v.forw, ...m.forwNodes, E.forw],
      [v.bakw, ...m.bakwNodes, E.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      Sr(n) ? "legacy" : "perPoint"
    ).map(([F, O]) => [F, O]) : [];
    if (M && x.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), l.push({ spec: m, nodes: x });
    for (const [F, O] of x)
      a.push({ to: { forw: F, bakw: O }, gcp: !1, counted: !0 });
    const _ = [v.forw, ...x.map(([F]) => F), E.forw];
    for (let F = 0; F + 1 < _.length; F++) {
      const O = Gs(r, _[F], _[F + 1], u);
      if (!O) return mt("pointOutside");
      for (const R of O) o.add(R);
    }
  }
  if (f.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (m.has(v)) continue;
      const E = [v.start, ...v.nodes, v.end];
      for (let M = 0; M + 1 < E.length; M++) w.add(ft(E[M], E[M + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      w.has(ft(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = sn(n, a, s);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], b = [], S = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of l) {
    const { edge: v } = m, E = He(v.id);
    if (m.fresh)
      for (const _ of [v.start, v.end]) {
        const { groups: F } = r.vertices.get(_);
        F.includes(E) || (F.push(E), b.push({ vertex: _, group: E }));
      }
    const M = w.map(
      ([_, F], O) => r.addVertex({ kind: "edgeNode", edge: v.id, order: O }, _, F, [E])
    );
    g.push(...M), S.set(m, M);
    const x = [v.start, ...M, v.end];
    for (let _ = 0; _ + 1 < x.length; _++)
      p.push([x[_], x[_ + 1], Ut]);
  }
  const y = {
    added: g,
    removed: h,
    moved: e ? [e.vertex] : []
  };
  let k;
  if (o.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      k = mt("constraint");
    else {
      for (const [m, w] of f) r.clearFlag(m, w, Ut);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, k = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: Er, vertices: y };
    }
  else
    k = rn(
      r,
      o,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: g,
        remove: c,
        release: f,
        constrain: p
      },
      y
    );
  if (!k.ok) {
    for (const m of g) r.dropVertex(m);
    for (const { vertex: m, group: w } of b) {
      const { groups: v } = r.vertices.get(m);
      v.splice(v.indexOf(w), 1);
    }
    return k;
  }
  d();
  for (const m of t) {
    const { edge: w } = m;
    if (m.drop) {
      const v = He(w.id);
      for (const E of [w.start, w.end]) {
        const { groups: M } = r.vertices.get(E), x = M.indexOf(v);
        x !== -1 && M.splice(x, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = S.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return k;
}
function Ea(n, t, e, s) {
  const { mesh: r } = n, i = n.pointVertex.get(t);
  if (i === void 0) return mt("unknownPoint");
  const o = r.vertices.get(i), a = pt(e.forw ?? o.forw), c = pt(e.bakw ?? o.bakw), u = n.edges.filter(
    (l) => l.start === i || l.end === i
  ).filter((l) => l.nodes.length > 0).map(
    (l) => ({
      edge: l,
      fresh: !1,
      drop: !1,
      forwNodes: l.forwNodes,
      bakwNodes: l.bakwNodes
    })
  );
  if (u.length === 0 && Qe(a, o.forw)) {
    const l = sn(
      n,
      [{ vertex: i, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      s
    );
    if (!l) return mt("unsupported");
    const d = r.star(i);
    if (d.size === 0) return mt("unsupported");
    const h = (p) => p === i ? { ...o, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [b, S, y] = r.triangles.get(p);
      return r.okNew(b, S, y, h);
    }))
      return r.relocate(i, a, c), l(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: Er,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return on(n, u, { vertex: i, forw: a, bakw: c }, s);
}
function _a(n, t, e, s, r, i) {
  const { mesh: o } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = o.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const c = sn(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    i
  );
  if (!c) return mt("unsupported");
  const f = nn(o, e, a);
  if (!f) return mt("pointOutside");
  if (o.triangles.get(f.triangle).some((h) => Qe(o.vertices.get(h).forw, e)))
    return mt("duplicate");
  const l = o.addVertex({ kind: "gcp", id: t }, e, s), d = rn(
    o,
    _r(o, e, f.triangle),
    { add: [l] },
    { added: [l], removed: [], moved: [] }
  );
  return d.ok ? (c(), n.gcps.splice(r ?? n.gcps.length, 0, l), n.pointVertex.set(t, l), d) : (o.dropVertex(l), d);
}
function Aa(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((f) => f.start === r || f.end === r) || n.supplements.some(
    (f) => f.edge.includes(r) || f.anchor === r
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
  const a = s.vertices.get(r).ref, c = rn(
    s,
    o,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (i(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), c;
}
function Ia(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  const i = new Set(
    n.supplements.filter((a) => a.edge.includes(s) || a.anchor === s).map((a) => a.vertex)
  ), o = (a) => a.edge.some((c) => i.has(c)) || a.anchor !== void 0 && i.has(a.anchor);
  if (n.supplements.some((a) => !i.has(a.vertex) && o(a)))
    return [mt("unsupported")];
  for (const a of [...n.supplements]) {
    if (!a.edge.includes(s) && a.anchor !== s) continue;
    const c = e.star(a.vertex), f = e.vertices.get(a.vertex).ref, u = rn(
      e,
      c,
      { remove: [a.vertex] },
      { added: [], removed: [f], moved: [] }
    );
    if (r.push(u), !u.ok) break;
    n.supplements.splice(n.supplements.indexOf(a), 1), n.resetBand();
  }
  return r;
}
function Ta(n, t, e, s, r = [], i = [], o, a) {
  if (n.edges.some((d) => d.id === t)) return mt("idInUse");
  const c = n.pointVertex.get(e), f = n.pointVertex.get(s);
  if (c === void 0 || f === void 0 || c === f)
    return mt("unknownPoint");
  const u = {
    id: t,
    start: c,
    end: f,
    forwNodes: r.map(pt),
    bakwNodes: i.map(pt),
    nodes: []
  }, l = on(
    n,
    [{ edge: u, fresh: !0, drop: !1, forwNodes: r, bakwNodes: i }],
    void 0,
    a
  );
  return l.ok && n.edges.splice(o ?? n.edges.length, 0, u), l;
}
function Na(n, t, e) {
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
function Fa(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? on(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function Oa(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (V) => e.vertices.get(V), i = new Set(n.supplements.map(({ vertex: V }) => V)), o = [...n.gcps, ...n.nodeOrder()], a = o.filter((V) => !i.has(V));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const V of a)
    c += r(V).forw[0], f += r(V).forw[1];
  const u = [c / a.length, f / a.length], l = e.triangles.keys().next().value, d = l === void 0 ? void 0 : nn(e, u, l);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [h, g, p] = e.triangles.get(d.triangle).map(r), b = (g.forw[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (g.forw[1] - h.forw[1]);
  if (b === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((u[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (u[1] - h.forw[1])) / b, y = ((g.forw[0] - h.forw[0]) * (u[1] - h.forw[1]) - (u[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / b, k = {
    forw: u,
    bakw: [
      h.bakw[0] + S * (g.bakw[0] - h.bakw[0]) + y * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + S * (g.bakw[1] - h.bakw[1]) + y * (p.bakw[1] - h.bakw[1])
    ]
  }, m = n.centroid?.forw ?? u, w = {};
  for (const V of ["forw", "bakw"])
    for (const [Y] of ae(a.map((U) => r(U)[V]))) {
      const U = r(a[Y]);
      w[`${U.forw[0]}:${U.forw[1]}`] = { forw: U.forw, bakw: U.bakw };
    }
  const v = n.gcps.map((V) => r(V).forw[0]), E = n.gcps.map((V) => r(V).forw[1]), M = Math.min(...v), x = Math.max(...v), _ = Math.min(...E), F = Math.max(...E), O = {
    convexBuf: w,
    centroid: k,
    allGcps: o.map((V) => ({ forw: r(V).forw, bakw: r(V).bakw })),
    minx: M,
    maxx: x,
    miny: _,
    maxy: F
  }, R = s ? (V) => lr(V, s) : t === "birdeye" ? fr : cr, A = new Set(n.ring.map((V) => Ge(r(V).forw, m))), N = /* @__PURE__ */ new Set();
  for (let V = 0; V < 36; V++) A.has(V) || N.add(V);
  const I = n.ring.length <= 4 ? { cornersOnly: !0 } : N.size > 0 && n.ring.length < 36 ? { skipBins: N } : void 0, B = I ? [I, void 0] : [void 0], P = ae(o.map((V) => r(V).forw)), D = n.ring.map((V) => r(V).ref), T = x - M, L = F - _;
  let $ = "bandFailed";
  for (const V of B) for (const Y of Dn) {
    const U = R(
      {
        ...O,
        ...V ? { ring: V } : {},
        minx: M - Y * T,
        maxx: x + Y * T,
        miny: _ - Y * L,
        maxy: F + Y * L
      },
      !0
    );
    if (U.length < 4 || !U.every(({ bakw: G }) => G.every(Number.isFinite)) || !s && (!me(U.map((G) => G.forw), k.forw, -1) || !me(U.map((G) => G.bakw), k.bakw, 1)))
      continue;
    const q = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, X = wr(q, { vertices: U, hull: P });
    if (!X.ok) {
      if (X.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      $ = "bandFailed";
      continue;
    }
    return n.ring = q.ring, s || (n.centroid = k), n.resetBand(), {
      ok: !0,
      removed: X.removed,
      added: X.added,
      removedVertices: D,
      addedVertices: q.ring,
      margin: Y
    };
  }
  return { ok: !1, reason: $ };
}
const Ze = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Ba(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), i = n.edges.map(
    ([h, g, [p, b]]) => ({ forwNodes: h, bakwNodes: g, start: n.pointIds[p], end: n.pointIds[b] })
  ), o = n.edgeIds.slice(), a = (h) => {
    const g = r.indexOf(h);
    if (g === -1) throw new Error(`applyEdits: 対応点 ${h} がありません`);
    return g;
  }, c = (h) => {
    const g = o.indexOf(h);
    if (g === -1) throw new Error(`applyEdits: 必須エッジ ${h} がありません`);
    return g;
  }, f = (h, g) => {
    if (h === void 0) return g;
    if (!Number.isInteger(h) || h < 0 || h > g)
      throw new Error(`applyEdits: position ${h} が範囲の外です`);
    return h;
  }, u = (...h) => {
    for (const g of h)
      if (!Ae(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, l = (h, g) => {
    const p = Pn(h.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const h of t)
    switch (h.type) {
      case "addPoint": {
        if (!Number.isInteger(h.id) || r.includes(h.id))
          throw new Error(`applyEdits: 対応点の id ${h.id} は使えません`);
        u(h.forw, h.bakw);
        const g = f(h.position, s.length);
        s.splice(g, 0, [h.forw, Ze(h.bakw, e)]), r.splice(g, 0, h.id);
        break;
      }
      case "removePoint": {
        const g = a(h.id);
        if (i.some((p) => p.start === h.id || p.end === h.id))
          throw new Error(`applyEdits: 対応点 ${h.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(h.id);
        h.forw && u(h.forw), h.bakw && u(h.bakw), s[g] = [
          h.forw ?? s[g][0],
          h.bakw ? Ze(h.bakw, e) : s[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(h.id) || o.includes(h.id))
          throw new Error(`applyEdits: 必須エッジの id ${h.id} は使えません`);
        if (a(h.start), a(h.end), h.start === h.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        l(h.forwNodes, h.bakwNodes), u(...h.forwNodes, ...h.bakwNodes);
        const g = f(h.position, i.length);
        i.splice(g, 0, { forwNodes: h.forwNodes, bakwNodes: h.bakwNodes, start: h.start, end: h.end }), o.splice(g, 0, h.id);
        break;
      }
      case "removeEdge": {
        const g = c(h.id);
        i.splice(g, 1), o.splice(g, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const g = c(h.id);
        l(h.forwNodes, h.bakwNodes), u(...h.forwNodes, ...h.bakwNodes), i[g] = { ...i[g], forwNodes: h.forwNodes, bakwNodes: h.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${h.type} は扱えません`);
    }
  const d = new Map(r.map((h, g) => [h, g]));
  return {
    points: s,
    pointIds: r,
    edges: i.map((h) => [
      h.forwNodes,
      h.bakwNodes,
      [d.get(h.start), d.get(h.end)]
    ]),
    edgeIds: o
  };
}
const Ks = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Hs(n, t, e, s, r = !1) {
  const { mesh: i } = n, o = [...i.bad].sort((x, _) => x - _), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), u = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (x, _) => {
    switch (x.type) {
      case "addPoint":
        return _a(n, x.id, x.forw, Ze(x.bakw, e), x.position, _);
      case "removePoint":
        return Aa(n, x.id, _);
      case "movePoint":
        return Ea(
          n,
          x.id,
          { forw: x.forw, bakw: x.bakw ? Ze(x.bakw, e) : void 0 },
          _
        );
      case "addEdge":
        return Ta(n, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, _);
      case "removeEdge":
        return Na(n, x.id, _);
      case "replaceEdgeNodes":
        return Fa(n, x.id, x.forwNodes, x.bakwNodes, _);
    }
  };
  let g = r && s !== void 0, p = !1;
  const b = (x) => {
    for (const _ of x.removed)
      c.delete(_) || a.add(_);
    for (const _ of x.added) c.add(_);
    for (const _ of x.vertices.removed) u.set(f(_), _);
    for (const _ of x.vertices.added) l.add(_);
    for (const _ of x.vertices.moved) d.add(_);
  };
  for (const x of t) {
    let _ = h(x);
    if (!_.ok && _.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (x.type === "removePoint")
        for (const F of Ia(n, x.id)) {
          if (!F.ok) return { ok: !1, reason: Ks(F.reason) };
          b(F), p = !0, g = !0;
        }
      _ = h(x, { force: !0 }), _.ok && (g = !0);
    }
    if (!_.ok) return { ok: !1, reason: Ks(_.reason) };
    b(_);
  }
  if (g) {
    const x = Oa(n, s.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const _ of x.removed)
      c.delete(_) || a.add(_);
    for (const _ of x.added) c.add(_);
    for (const _ of x.removedVertices) u.set(f(_), _);
    for (const _ of x.addedVertices) l.add(_);
  }
  const S = /* @__PURE__ */ new Map(), y = [];
  for (const x of d) {
    const _ = i.vertices.get(x);
    _ && !l.has(x) && S.set(f(_.ref), { ref: _.ref, forw: _.forw, bakw: _.bakw });
  }
  for (const x of l) {
    const _ = i.vertices.get(x);
    if (!_) continue;
    const F = f(_.ref), O = { ref: _.ref, forw: _.forw, bakw: _.bakw };
    u.delete(F) ? S.set(F, O) : y.push(O);
  }
  const k = /* @__PURE__ */ new Set();
  for (const x of u.keys())
    S.has(x) && k.add(x);
  for (const x of k) u.delete(x);
  let m;
  const w = (x) => {
    m = m ? [Math.min(m[0], x[0]), Math.min(m[1], x[1]), Math.max(m[2], x[0]), Math.max(m[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const _ = i.triangles.get(x);
    if (!_) continue;
    const F = _.map((O) => {
      const R = i.vertices.get(O);
      return w(R.forw), R.ref;
    });
    v.push({ id: x, vertices: F });
  }
  for (const { forw: x } of S.values()) w(x);
  const E = [...i.bad].sort((x, _) => x - _), M = E.length !== o.length || E.some((x, _) => x !== o[_]);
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
      ...u.size > 0 ? { removedVertices: [...u.values()] } : {},
      ...y.length > 0 ? { addedVertices: y } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...M ? { badTriangles: E } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Js = 2.00704, Qs = 3.00001, Ra = 12, Ca = 4, Zs = 1, tr = 4, Pa = 8, Da = 24;
function La(n) {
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
const er = /* @__PURE__ */ Symbol("supplement pairs out of budget"), $a = 32, nr = 1e-6, Va = 24;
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
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Ba(this.currentInputs(), t, s);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => mn(c[0], a)))
        i = "unsupported";
      else {
        const c = Hs(
          this.mesh,
          t,
          s,
          this.incrementalBand ? { vertexMode: this.vertexMode } : void 0
        );
        if (!c.ok)
          i = c.reason;
        else if (this.mesh.hasDanglingSupplements())
          i = "unsupported";
        else if (this.mesh.hasCollapsedTriangles())
          i = "notStrict";
        else
          return this.afterLocalEdit(
            c.patch.strict_status,
            !(c.refreshed || this.mesh.isWorldFile)
          ), { revision: this.editRevision, mode: "local", boundaryStale: this.bandStale, ...c.patch };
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
      Ar(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Js : Qs;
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
      const c = t[a];
      c[0] < e && (e = c[0]), c[0] > s && (s = c[0]), c[1] < r && (r = c[1]), c[1] > i && (i = c[1]), o.push(c);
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
    if (t.version = this.useV2Algorithm ? Js : Qs, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], b) => {
      const [S, y] = this.points[b];
      return g[0] === S[0] && g[1] === S[1] && p[0] === y[0] && (r ? -1 * p[1] : p[1]) === y[1];
    })) || e?.edges && JSON.stringify(Yn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const i = this.edgeNodes ?? [], o = (h) => {
      const g = h.edgeNodes;
      return g.length + this.supplementRecords.length === i.length && g.every((b, S) => b.every((y, k) => y[0] === i[S][k][0] && y[1] === i[S][k][1])) ? h.edges : void 0;
    };
    let a, c = !1;
    try {
      if (a = o(this.buildPointsSet("perPoint")), !a) {
        const h = this.buildPointsSet("legacy");
        a = o(h), c = a !== void 0;
      }
    } catch {
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const f = js(t, a);
    if (!("model" in f)) return s(f.reason);
    const { model: u } = f, l = u.mesh.audit();
    if (l.nonManifoldEdges > 0 || l.orphanVertices > 0 || !l.indexMatches) return s("inconsistent");
    if (l.bad.length > 0 || l.forwFolds > 0) return s("notStrict");
    if (!l.boundarySimple) return s("boundary");
    if (l.missingRequired > 0) return s("requiredEdge");
    if (l.forbiddenBoundary > 0) return s("forbidden");
    const d = t.vertices_params;
    return u.verticesParamsMismatch(d) > 0 ? s("verticesParams") : u.worldFileMismatches() > 0 ? s("inconsistent") : (u.markLegacyNeedles(), this.mesh = u, this.meshFailure = void 0, c && ga(u), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Hs(this.mesh, [], this.yaxisMode === rt.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
      let c = 0, f = 0;
      const u = o.yaxisMode === rt.YAXIS_FOLLOW;
      for (const [l, d] of o.points) {
        const h = u ? [d[0], -1 * d[1]] : d, g = a.transform(l, !1), p = a.transform(h, !0);
        c = Math.max(c, g ? Math.hypot(g[0] - h[0], g[1] - h[1]) : 1 / 0), f = Math.max(f, p ? Math.hypot(p[0] - l[0], p[1] - l[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: c, backward: f };
    } catch {
    }
    for (const c of ["forw", "bakw"]) {
      const f = [...r.triangles.values()].map((u) => {
        const l = u.map((d) => r.vertices.get(d)[c]);
        return [...l, l[0]];
      });
      e.sweepKinks += je(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= nr && e.gcpRoundTrip.backward <= nr || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
  calculateStrictTin(t = xs) {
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
      dr(e, { forw: r, bakw: o });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    bo(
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
      return je(r, t);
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
      this.pointsSet.edges.map(([m, w]) => Eo(o(m), o(w)))
    ), c = (this.edgeNodes ?? []).length, f = _o(r, a, c);
    if (!f) return;
    const u = new Set(f.triangles.map(({ ids: m }) => e(m))), l = (m) => u.has(e(t.map((w) => m.properties[w].index))), d = new Set(r), h = f.triangles.filter((m) => !d.has(m)).map(
      (m) => pe([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => le(m));
    this.tins = {
      forw: bt([...s.filter(l), ...h]),
      bakw: bt([...g.filter(l), ...h.map((m) => le(m))])
    };
    const p = [], b = [], S = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: E, anchor: M } of f.added) {
      const x = zt(w, v, m);
      p.push(x), b.push(Qt(x)), S.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: E, anchor: M }), this.edgeNodes.push([w, v]);
    }
    const y = (m) => String(m.properties.target.index).startsWith("b"), k = (m, w) => {
      const v = m.findIndex(y), E = v < 0 ? m.length : v;
      return bt([...m.slice(0, E), ...w, ...m.slice(E)]);
    };
    this.pointsSet = {
      forw: k(this.pointsSet.forw.features, p),
      bakw: k(this.pointsSet.bakw.features, b),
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
    const t = this.buildPointsSet(Sr(this.mesh) ? "legacy" : "perPoint");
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
      za(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], u = zt(c, f, a);
      e.forw.push(u), e.bakw.push(Qt(u));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      Xa(o[a][2], this.points.length, a), Ua(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const c = o[a][2], f = Object.assign([], o[a][0]), u = Object.assign([], o[a][1]);
      if (f.length === 0 && u.length === 0) {
        s.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), u.unshift(this.points[c[0]][1]), u.push(this.points[c[1]][1]), kr(f, u, t).forEach((l, d, h) => {
        r[i] = [
          l[0],
          l[1]
        ];
        const g = zt(
          l[0],
          l[1],
          `e${i}`
        );
        i++, e.forw.push(g), e.bakw.push(Qt(g)), d === 0 ? s.push([c[0], e.forw.length - 1]) : s.push([
          e.forw.length - 2,
          e.forw.length - 1
        ]), d === h.length - 1 && s.push([e.forw.length - 1, c[1]]);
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
    if (!this.points.reduce((c, f) => c && (i ? mn(f[0], i) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= s && f[0][1] <= r), !0))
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
   * `strictFlipSearch: false`・`incrementalRebuild: false`・V2・loose 指定・world file 外周の指定では、試さない。
   */
  reachStrictByFlipSearch() {
    if (!this.strictFlipSearch || this.useV2Algorithm || !this.incrementalRebuild || this.requestedWorldFile || this.strictMode === rt.MODE_LOOSE) return;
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
    const t = Mn(
      this.pointsSet.forw.features,
      this.tins.forw,
      this.pointsSet.edges,
      this.points.length,
      -1
    );
    if (!t) return !1;
    const e = zo(t.mesh, we);
    if (!e) return !1;
    const s = this.captureBuild(), r = Fe(mr(t, e.triangles));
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
      const t = js(this.getCompiled(), this.pointsSet.edges, {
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
    let i, o, a, c, f;
    if (s) {
      if (this.bounds) {
        const $ = this.boundsPolygon;
        if (!$) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (Y) => mn(Y[0], $)
        )) throw "SOME POINTS OUTSIDE";
      }
      i = this.generatePointsSet(), { minx: o, maxx: a, miny: c, maxy: f } = this.computeGcpBbox();
    } else {
      const $ = this.validateAndPrepareInputs();
      i = $.pointsSet, o = $.minx, a = $.maxx, c = $.miny, f = $.maxy;
    }
    const u = {
      forw: bt([...i.forw]),
      bakw: bt([...i.bakw])
    }, l = Ve(
      u.forw,
      i.edges,
      "target"
    ), d = Ve(
      u.bakw,
      i.edges,
      "target"
    );
    if (l.features.length === 0 || d.features.length === 0)
      throw "TOO LINEAR1";
    const h = { forw: l, bakw: d }, g = si(u.forw), p = fs(u.forw);
    if (!p) throw "TOO LINEAR2";
    const b = {}, S = p.geometry.coordinates[0];
    let y;
    try {
      y = S.map(($) => ({
        forw: $,
        bakw: cn(oe($), l)
      })), y.forEach(($) => {
        b[`${$.forw[0]}:${$.forw[1]}`] = $;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const k = fs(u.bakw);
    if (!k) throw "TOO LINEAR2";
    const m = k.geometry.coordinates[0];
    try {
      y = m.map(($) => ({
        bakw: $,
        forw: cn(oe($), d)
      })), y.forEach(($) => {
        b[`${$.forw[0]}:${$.forw[1]}`] = $;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const w = {
      forw: g.geometry.coordinates,
      bakw: cn(g, l)
    }, v = zt(w.forw, w.bakw, "c");
    this.centroid = {
      forw: v,
      bakw: Qt(v)
    };
    const E = [
      ...this.points.map(($) => ({ forw: $[0], bakw: $[1] })),
      ...(this.edgeNodes ?? []).map(($) => ({ forw: $[0], bakw: $[1] }))
    ], M = {
      convexBuf: b,
      centroid: w,
      allGcps: E,
      minx: o,
      maxx: a,
      miny: c,
      maxy: f,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, x = e === rt.MODE_STRICT || e === rt.MODE_AUTO, _ = ($, V, Y) => {
      if (!x || this.isStrict() || !$.boundary) return { result: $ };
      const U = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: E.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), q = (C) => {
        i.forw.splice(0, i.forw.length, ...C.raw[0]), i.bakw.splice(0, i.bakw.length, ...C.raw[1]), E.splice(0, E.length, ...C.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...C.edgeNodes), this.restoreBuild(C.build), this.supplementRecords = C.supplementRecords, this.lastSupplementDiagnostics = C.supplementDiagnostics;
      }, X = U(), G = this.attemptTotal, H = () => this.attemptTotal - G, J = (C, z) => {
        const j = z.map(([et]) => et), st = z.map(([, et]) => et);
        return (C[0] === Math.min(...j) || C[0] === Math.max(...j)) && (C[1] === Math.min(...st) || C[1] === Math.max(...st));
      }, Z = (C) => {
        i.forw.splice(0, i.forw.length, ...X.raw[0]), i.bakw.splice(0, i.bakw.length, ...X.raw[1]), E.splice(0, E.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const z = Y(C);
        return { built: z, strict: z.boundary !== void 0 && this.isStrict() };
      }, K = /* @__PURE__ */ new Set(), Q = $.boundary.vertices.map(({ forw: C }) => C), ot = new Set(
        Q.filter((C) => !J(C, Q)).map((C) => Ge(C, w.forw))
      );
      try {
        let C = $;
        for (let z = 0; z < Ca && !(H() + V >= tr * V); z++) {
          const j = C.boundary.vertices.map(({ forw: ct }) => ct), st = K.size;
          for (const ct of Vi(this.tins.forw)) {
            if (J(ct, j)) continue;
            const kt = Ge(ct, w.forw);
            for (let Mt = -Zs; Mt <= Zs; Mt++) K.add((kt + Mt + 36) % 36);
          }
          if (K.size === st || K.size >= Da) break;
          const et = Z({ skipBins: new Set(K) });
          if (!et.built.boundary)
            return q(X), { result: $ };
          if (et.strict) {
            let ct = { result: et.built, state: U() };
            for (const kt of La(K)) {
              if (!kt.some((jt) => ot.has(jt))) continue;
              if (H() >= Pa * V) break;
              const Mt = new Set([...K].filter((jt) => !kt.includes(jt))), Dt = Z({ skipBins: Mt });
              if (Dt.strict) {
                for (const jt of kt) K.delete(jt);
                ct = { result: Dt.built, state: U() };
              }
            }
            return q(ct.state), { result: ct.result, kind: "thinned" };
          }
          C = et.built;
        }
        if (H() < tr * V) {
          const z = Z({ cornersOnly: !0 });
          if (z.strict) return { result: z.built, kind: "corners" };
        }
      } catch {
      }
      return q(X), { result: $ };
    }, F = this.incrementalRebuild && !this.localRebuildDisabled && x, O = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? O : void 0;
    let R;
    const A = i.forw.length, N = ($, V, Y, U, q) => {
      const X = $ ? { ...M, ring: $ } : M, G = a - o, H = f - c, J = ae(i.forw.map(({ geometry: j }) => j.coordinates)), Z = J.filter((j) => !V.has(ke(j))), K = i.forw.slice(A).map((j) => ({
        index: j.properties.target.index,
        forw: j.geometry.coordinates,
        bakw: j.properties.target.geom
      }));
      let Q;
      for (const j of Dn) {
        const st = Y.get(j) ?? { forwReuse: {} };
        Y.set(j, st);
        const et = st.vertices ?? (st.vertices = U({
          ...X,
          minx: o - j * G,
          maxx: a + j * G,
          miny: c - j * H,
          maxy: f + j * H
        }, !0));
        if (q) {
          if (et.length < 4 || !et.every(({ bakw: Dt }) => Dt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !me(et.map((Dt) => Dt.forw), w.forw, -1) || !me(et.map((Dt) => Dt.bakw), w.bakw, 1)
        ) continue;
        const ct = Ro(R), kt = wr(ct, { vertices: et, addPoints: K, hull: Z, forwOnly: !0 });
        if (!kt.ok) continue;
        ct.mesh.repairBad(), ct.mesh.bad.size > 0 && ct.mesh.bad.size <= $a && ct.mesh.healBad();
        const Mt = Po(ct);
        if (!(q && Mt > 0) && ((!Q || Mt < Q.flips) && (Q = { build: ct, vertices: et, margin: j, flips: Mt, applied: kt.applied }), Mt === 0))
          break;
      }
      if (!Q) return;
      const ot = {
        forw: Q.vertices.map(({ forw: j, bakw: st }, et) => zt(j, st, `b${et}`)),
        bakw: []
      };
      ot.bakw = ot.forw.map(Qt), this.pointsSet = {
        forw: bt([...i.forw, ...ot.forw]),
        bakw: bt([...i.bakw, ...ot.bakw]),
        edges: i.edges
      };
      const C = Fe(Co(Q.build));
      this.tins = { forw: C }, this.localTins.add(this.tins), this.strict_status = Q.build.mesh.isStrict() ? rt.STATUS_STRICT : rt.STATUS_ERROR, delete this.kinks;
      const { mesh: z } = Q.build;
      return {
        boundary: {
          vertices: Q.vertices,
          forw: C,
          bakw: C,
          diagnostics: {
            margin: Q.margin,
            boundaryTriangleFlips: Q.flips,
            remainingForbiddenTriangles: z.forbiddenBoundary + z.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: J, applied: Q.applied }
        },
        verticesList: ot
      };
    }, I = ($) => {
      if (!this.localTins.has(this.tins) || (O.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((U) => le(U))), this.tins.forw.features.every((U) => {
        const { a: q, b: X, c: G } = U.properties, [H, J, Z] = U.geometry.coordinates[0];
        return Math.sign(at(H[0], H[1], J[0], J[1], Z[0], Z[1])) * Math.sign(at(q.geom[0], q.geom[1], X.geom[0], X.geom[1], G.geom[0], G.geom[1])) === $;
      }) && ["forw", "bakw"].every(
        (U) => je(
          this.tins[U].features.map((q) => q.geometry.coordinates[0]),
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
    }, B = ($, V) => {
      if (this.isStrict()) return $;
      const Y = this.captureBuild(), U = performance.now(), q = V();
      return O.localMs += performance.now() - U, q && O.localAttempts++, q && this.isStrict() ? q : (this.restoreBuild(Y), $);
    };
    if (r) {
      this.stateTriangle = void 0;
      const $ = this.yaxisMode === rt.YAXIS_FOLLOW, V = $ ? 1 : -1, Y = (K) => {
        const [Q, ot] = sr(r, K);
        return [Q, $ ? -ot : ot];
      }, U = (K) => lr(K, Y), q = (K) => this.buildWithSupplements(e, i, E, h, (Q, ot, C) => (z) => {
        if (R) {
          const et = performance.now(), ct = N(K, z, Q, U, !0);
          if (O.localMs += performance.now() - et, ct)
            return O.localAttempts++, { boundary: ct.boundary };
          O.localFailures++;
        }
        O.fullAttempts++;
        const j = R !== void 0, st = { boundary: ms(
          K ? { ...M, ring: K } : M,
          U,
          i,
          this.points.length,
          {
            orientation: V,
            accept: (et) => et.hasMapBoundary ? (F && !R && !K && !C && z.size === 0 && i.forw.length === A && et.hasBoundary && (R = Mn(
              [...i.forw, ...et.vertices.map(({ forw: ct, bakw: kt }, Mt) => zt(ct, kt, `b${Mt}`))],
              et.forw,
              i.edges,
              this.points.length,
              V
            )), this.buildTin(i, et.vertices, ot, et, z.size > 0, C), (this.strict_status !== rt.STATUS_LOOSE || et.hasBoundary) && he(this.tins.forw, V) === 0 && he(this.tins.bakw, V) === 0) : !1
          },
          z,
          Q
        ) };
        return j || !R || !st.boundary ? st : B(st, () => {
          const et = N(K, z, Q, U, !0);
          return et && { boundary: et.boundary };
        });
      }), X = this.attemptTotal, G = q(), H = this.attemptTotal - X, { result: { boundary: J }, kind: Z } = _(G, H, q);
      if (R = void 0, J) {
        if (!I(V)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: J.vertices.map(({ forw: z, bakw: j }) => [z, j])
        };
        const { centroid: K, xy: Q, wh: ot, kinks: C } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: K, xy: Q, wh: ot, kinks: C }), this.lastBoundaryDiagnostics = {
          ...J.diagnostics,
          ...Z ? { ringRescue: Z } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const P = this.vertexMode === rt.VERTEX_BIRDEYE ? fr : cr;
    let D, T, L;
    if (s) {
      const $ = (q) => this.buildWithSupplements(e, i, E, h, (X, G, H) => (J) => {
        if (R) {
          const C = performance.now(), z = N(q, J, X, P, !1);
          if (O.localMs += performance.now() - C, z)
            return O.localAttempts++, z;
          O.localFailures++;
        }
        O.fullAttempts++;
        const Z = q ? { ...M, ring: q } : M, K = ms(
          Z,
          P,
          i,
          this.points.length,
          void 0,
          J,
          X,
          this.looseSupplementFilter
        ), Q = R !== void 0;
        F && !R && !q && !H && J.size === 0 && i.forw.length === A && K?.hasBoundary && (R = Mn(
          [...i.forw, ...K.vertices.map(({ forw: C, bakw: z }, j) => zt(C, z, `b${j}`))],
          K.forw,
          i.edges,
          this.points.length,
          -1
        ));
        const ot = {
          boundary: K,
          verticesList: this.buildTin(
            i,
            K?.vertices ?? P(Z, !1),
            G,
            K,
            J.size > 0,
            H
          )
        };
        return Q || !R ? ot : B(ot, () => N(q, J, X, P, !1));
      }), V = this.attemptTotal, Y = $(), U = _(Y, this.attemptTotal - V, $);
      if ({ boundary: D, verticesList: T } = U.result, L = U.kind, !I(-1)) return;
    } else
      T = this.buildTin(
        i,
        P(M, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: gs(T.forw, this.centroid.forw),
      bakw: gs(T.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = D && L ? { ...D.diagnostics, ringRescue: L } : D?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    const a = (E, M, x) => {
      const _ = i(E, M, x);
      return (F) => (o++, this.attemptTotal++, _(F));
    }, c = (E) => this.buildWithHull(E, a(/* @__PURE__ */ new Map(), E, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm) return c(t);
    if (t === rt.MODE_LOOSE)
      return this.buildLooseWithSupplements(e, s, r, () => c(t));
    const f = t, u = c(f), l = o;
    let d = 0;
    if (!u.boundary || this.strict_status !== rt.STATUS_STRICT) return u;
    const h = Sn(this.tins.forw, this.pointsSet.forw.features, u.boundary.forwHull.all);
    if (h.dropped.length === 0) return u;
    const g = this.edgeNodes.length, p = e.forw.length, b = s.length;
    let S = [], y;
    const k = (E, M) => E.length === M.length && E.every((x, _) => x.every((F, O) => F[0] === M[_][O][0] && F[1] === M[_][O][1])), m = (E) => {
      this.placeSupplements(e, s, { raw: p, gcps: b, edgeNodes: g }, E), S = E;
    }, v = Ko({
      edgeBase: g,
      baseCost: l,
      buildCost: () => d,
      snapshot: () => ({ pairs: S, state: this.captureBuild() }),
      restore: ({ pairs: E, state: M }) => {
        m(E), this.restoreBuild(M);
      },
      measure: (E) => {
        m(E);
        const M = this.captureBuild();
        try {
          const x = /* @__PURE__ */ new Map();
          y = { pairs: E, cache: x };
          const { boundary: _ } = i(x, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return _ ? Sn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(M);
        }
      },
      build: (E, M) => {
        m(E);
        const x = y && k(y.pairs, E) ? y.cache : /* @__PURE__ */ new Map(), _ = o;
        let F;
        const O = /* @__PURE__ */ new Set();
        try {
          F = this.buildWithHull(
            f,
            (R) => {
              if (o - _ >= M) throw er;
              return a(x, f, !1)(R);
            },
            (R, A) => {
              for (const N of R)
                for (const I of N) {
                  const B = A[I];
                  if (typeof B != "string" || !B.startsWith("e")) continue;
                  const P = Number(B.slice(1));
                  P >= g && O.add(P);
                }
            }
          );
        } catch (R) {
          if (R !== er) throw R;
          return d += o - _, { culprits: [...O] };
        }
        return d += o - _, !F.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...O] } : {
          result: F,
          analysis: Sn(this.tins.forw, this.pointsSet.forw.features, F.boundary.forwHull.all)
        };
      }
    }, { result: u, analysis: h });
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
      this.edgeNodes.push([i, o]), t.forw.push(a), t.bakw.push(Qt(a)), e.push({ forw: i, bakw: o });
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
      o = ea(s.forw, t.forw, t.edges, i.edgeNodes);
    } catch {
      return r();
    }
    if (o.pairs.length === 0) return r();
    this.placeSupplements(t, e, i, o.pairs), this.looseSupplementFilter = (a) => typeof a == "string" && a.startsWith("e") && Number(a.slice(1)) >= i.edgeNodes;
    try {
      const a = r();
      if (a.boundary) {
        const c = En(this.tins.forw);
        if (c <= o.flips && c + En(this.tins.bakw) <= o.flips + En(s.bakw))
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
    const o = (b) => [...b].sort().join(","), a = (b, S = !1) => {
      const y = o(b), k = r.get(y);
      if (k) return k;
      const m = e(b), w = {
        value: m,
        strict: m.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || S) && (w.state = this.captureBuild()), r.set(y, w), i = w, w;
    }, c = (b) => (i !== b && this.restoreBuild(b.state), i = b, b.value), f = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !f.value.boundary || f.strict) return f.value;
    const l = new Set(f.value.boundary.forwHull.all.map(ke)), d = () => this.pointsSet.forw.features.map(
      (b) => b.properties.target.index
    ), h = /* @__PURE__ */ new Set();
    let g = f, p;
    for (let b = 0; b < Ra; b++) {
      const S = No(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        d()
      ).filter((y) => !h.has(ke(y)));
      if (b === 0 && s?.(S, d()), S.length === 0) break;
      for (const y of S) h.add(ke(y));
      if (g = a(h), !g.value.boundary) break;
      if (g.strict) {
        p = g;
        break;
      }
    }
    if (p) {
      let b = p;
      for (const S of [...h].slice(0, Va)) {
        const y = new Set(h);
        y.delete(S);
        const k = a(y);
        k.strict && (h.delete(S), b = k);
      }
      return c(b);
    }
    if (h.size < l.size) {
      const b = a(l);
      if (b.strict) return c(b);
    }
    return c(f);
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
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, u = e[c].bakw, l = zt(f, u, `b${c}`), d = Qt(l);
      a.forw.push(l), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: Fe(
        r?.forw ?? Ve(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || i ? 1 : xs
    )), (s === rt.MODE_LOOSE || s === rt.MODE_AUTO && this.strict_status === rt.STATUS_ERROR) && (this.tins.bakw = Fe(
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
function za(n, t) {
  if (!Array.isArray(n) || !Ae(n[0]) || !Ae(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Cn}`
    );
}
function Ua(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(Ae))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Cn}`
      );
  const r = Pn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function Xa(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  te as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  Fs as EDGE_PROTECT,
  Ut as EDGE_REQUIRED,
  en as IncrementalMesh,
  hs as MAX_ABS_COORDINATE,
  ds as MAX_EDGE_BENDS,
  Ma as MeshModel,
  rt as Tin,
  Ve as constrainedTin,
  Qt as counterPoint,
  zt as createPoint,
  rt as default,
  Ya as findIntersections,
  Js as format_version,
  Ta as insertEdge,
  _a as insertPoint,
  dr as insertSearchIndex,
  js as meshFromCompiled,
  Ea as movePoint,
  Na as removeEdge,
  Aa as removePoint,
  Fa as replaceEdgeNodes,
  gs as vertexCalc
};

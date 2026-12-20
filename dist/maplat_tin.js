import { counterTri as un, worldFileToCrs as Os, Transform as En, validateWorldFile as Qs, normalizeEdges as _n, transformArr as He, rotateVerticesTriangle as Je } from "@maplat/transform";
function ge(r, t, e = {}) {
  const n = { type: "Feature" };
  return (e.id === 0 || e.id) && (n.id = e.id), e.bbox && (n.bbox = e.bbox), n.properties = t || {}, n.geometry = r, n;
}
function te(r, t, e = {}) {
  if (!r)
    throw new Error("coordinates is required");
  if (!Array.isArray(r))
    throw new Error("coordinates must be an Array");
  if (r.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!In(r[0]) || !In(r[1]))
    throw new Error("coordinates must contain numbers");
  return ge({
    type: "Point",
    coordinates: r
  }, t, e);
}
function ve(r, t, e = {}) {
  for (const s of r) {
    if (s.length < 4)
      throw new Error(
        "Each LinearRing of a Polygon must have 4 or more Positions."
      );
    if (s[s.length - 1].length !== s[0].length)
      throw new Error("First and last Position are not equivalent.");
    for (let o = 0; o < s[s.length - 1].length; o++)
      if (s[s.length - 1][o] !== s[0][o])
        throw new Error("First and last Position are not equivalent.");
  }
  return ge({
    type: "Polygon",
    coordinates: r
  }, t, e);
}
function An(r, t, e = {}) {
  if (r.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return ge({
    type: "LineString",
    coordinates: r
  }, t, e);
}
function bt(r, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = r, e;
}
function In(r) {
  return !isNaN(r) && r !== null && !Array.isArray(r);
}
function Zs(r) {
  if (!r)
    throw new Error("coord is required");
  if (!Array.isArray(r)) {
    if (r.type === "Feature" && r.geometry !== null && r.geometry.type === "Point")
      return [...r.geometry.coordinates];
    if (r.type === "Point")
      return [...r.coordinates];
  }
  if (Array.isArray(r) && r.length >= 2 && !Array.isArray(r[0]) && !Array.isArray(r[1]))
    return [...r];
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function tr(r) {
  return r.type === "Feature" ? r.geometry : r;
}
function mn(r, t, e) {
  if (r !== null)
    for (var n, s, o, i, a, c, f, l = 0, h = 0, d, u = r.type, w = u === "FeatureCollection", g = u === "Feature", k = w ? r.features.length : 1, E = 0; E < k; E++) {
      f = w ? (
        // @ts-expect-error: Known type conflict
        r.features[E].geometry
      ) : g ? (
        // @ts-expect-error: Known type conflict
        r.geometry
      ) : r, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var x = 0, p = 0;
        if (i = d ? f.geometries[b] : f, i !== null) {
          c = i.coordinates;
          var m = i.type;
          switch (l = e && (m === "Polygon" || m === "MultiPolygon") ? 1 : 0, m) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  c,
                  h,
                  E,
                  x,
                  p
                ) === !1
              )
                return !1;
              h++, x++;
              break;
            case "LineString":
            case "MultiPoint":
              for (n = 0; n < c.length; n++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[n],
                    h,
                    E,
                    x,
                    p
                  ) === !1
                )
                  return !1;
                h++, m === "MultiPoint" && x++;
              }
              m === "LineString" && x++;
              break;
            case "Polygon":
            case "MultiLineString":
              for (n = 0; n < c.length; n++) {
                for (s = 0; s < c[n].length - l; s++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      c[n][s],
                      h,
                      E,
                      x,
                      p
                    ) === !1
                  )
                    return !1;
                  h++;
                }
                m === "MultiLineString" && x++, m === "Polygon" && p++;
              }
              m === "Polygon" && x++;
              break;
            case "MultiPolygon":
              for (n = 0; n < c.length; n++) {
                for (p = 0, s = 0; s < c[n].length; s++) {
                  for (o = 0; o < c[n][s].length - l; o++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[n][s][o],
                        h,
                        E,
                        x,
                        p
                      ) === !1
                    )
                      return !1;
                    h++;
                  }
                  p++;
                }
                x++;
              }
              break;
            case "GeometryCollection":
              for (n = 0; n < i.geometries.length; n++)
                if (
                  // @ts-expect-error: Known type conflict
                  mn(i.geometries[n], t, e) === !1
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
const xt = 11102230246251565e-32, Z = 134217729, Ts = (3 + 8 * xt) * xt;
function vt(r, t, e, n, s) {
  let o, i, a, c, f = t[0], l = n[0], h = 0, d = 0;
  l > f == l > -f ? (o = f, f = t[++h]) : (o = l, l = n[++d]);
  let u = 0;
  if (h < r && d < e)
    for (l > f == l > -f ? (i = f + o, a = o - (i - f), f = t[++h]) : (i = l + o, a = o - (i - l), l = n[++d]), o = i, a !== 0 && (s[u++] = a); h < r && d < e; )
      l > f == l > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h]) : (i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d]), o = i, a !== 0 && (s[u++] = a);
  for (; h < r; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h], o = i, a !== 0 && (s[u++] = a);
  for (; d < e; )
    i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d], o = i, a !== 0 && (s[u++] = a);
  return (o !== 0 || u === 0) && (s[u++] = o), u;
}
function Ft(r, t, e, n, s, o, i, a) {
  return vt(vt(r, t, e, n, i), i, s, o, a);
}
function G(r, t, e, n) {
  let s, o, i, a, c, f, l, h, d, u, w;
  l = Z * e, u = l - (l - e), w = e - u;
  let g = t[0];
  s = g * e, l = Z * g, h = l - (l - g), d = g - h, i = d * w - (s - h * u - d * u - h * w);
  let k = 0;
  i !== 0 && (n[k++] = i);
  for (let E = 1; E < r; E++)
    g = t[E], a = g * e, l = Z * g, h = l - (l - g), d = g - h, c = d * w - (a - h * u - d * u - h * w), o = s + c, f = o - s, i = s - (o - f) + (c - f), i !== 0 && (n[k++] = i), s = a + o, i = o - (s - a), i !== 0 && (n[k++] = i);
  return (s !== 0 || k === 0) && (n[k++] = s), k;
}
function Bs(r, t) {
  let e = t[0];
  for (let n = 1; n < r; n++) e += t[n];
  return e;
}
function ft(r) {
  return new Float64Array(r);
}
const er = (3 + 16 * xt) * xt, nr = (2 + 12 * xt) * xt, sr = (9 + 64 * xt) * xt * xt, ne = ft(4), Nn = ft(8), Fn = ft(12), On = ft(16), kt = ft(4);
function rr(r, t, e, n, s, o, i) {
  let a, c, f, l, h, d, u, w, g, k, E, b, x, p, m, v, S, _;
  const y = r - s, A = e - s, F = t - o, P = n - o;
  p = y * P, d = Z * y, u = d - (d - y), w = y - u, d = Z * P, g = d - (d - P), k = P - g, m = w * k - (p - u * g - w * g - u * k), v = F * A, d = Z * F, u = d - (d - F), w = F - u, d = Z * A, g = d - (d - A), k = A - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, ne[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, ne[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, ne[2] = b - (_ - h) + (E - h), ne[3] = _;
  let Y = Bs(4, ne), I = nr * i;
  if (Y >= I || -Y >= I || (h = r - y, a = r - (y + h) + (h - s), h = e - A, f = e - (A + h) + (h - s), h = t - F, c = t - (F + h) + (h - o), h = n - P, l = n - (P + h) + (h - o), a === 0 && c === 0 && f === 0 && l === 0) || (I = sr * i + Ts * Math.abs(Y), Y += y * l + P * a - (F * f + A * c), Y >= I || -Y >= I)) return Y;
  p = a * P, d = Z * a, u = d - (d - a), w = a - u, d = Z * P, g = d - (d - P), k = P - g, m = w * k - (p - u * g - w * g - u * k), v = c * A, d = Z * c, u = d - (d - c), w = c - u, d = Z * A, g = d - (d - A), k = A - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, kt[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, kt[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, kt[2] = b - (_ - h) + (E - h), kt[3] = _;
  const O = vt(4, ne, 4, kt, Nn);
  p = y * l, d = Z * y, u = d - (d - y), w = y - u, d = Z * l, g = d - (d - l), k = l - g, m = w * k - (p - u * g - w * g - u * k), v = F * f, d = Z * F, u = d - (d - F), w = F - u, d = Z * f, g = d - (d - f), k = f - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, kt[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, kt[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, kt[2] = b - (_ - h) + (E - h), kt[3] = _;
  const N = vt(O, Nn, 4, kt, Fn);
  p = a * l, d = Z * a, u = d - (d - a), w = a - u, d = Z * l, g = d - (d - l), k = l - g, m = w * k - (p - u * g - w * g - u * k), v = c * f, d = Z * c, u = d - (d - c), w = c - u, d = Z * f, g = d - (d - f), k = f - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, kt[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, kt[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, kt[2] = b - (_ - h) + (E - h), kt[3] = _;
  const B = vt(N, Fn, 4, kt, On);
  return On[B - 1];
}
function ct(r, t, e, n, s, o) {
  const i = (t - o) * (e - s), a = (r - s) * (n - o), c = i - a, f = Math.abs(i + a);
  return Math.abs(c) >= er * f ? c : -rr(r, t, e, n, s, o, f);
}
const ir = (10 + 96 * xt) * xt, or = (4 + 48 * xt) * xt, ar = (44 + 576 * xt) * xt * xt, Xt = ft(4), zt = ft(4), Yt = ft(4), Bt = ft(4), Rt = ft(4), Pt = ft(4), Mt = ft(4), St = ft(4), Qe = ft(8), Ze = ft(8), tn = ft(8), en = ft(8), nn = ft(8), sn = ft(8), ye = ft(8), xe = ft(8), ke = ft(8), Wt = ft(4), Kt = ft(4), Ht = ft(4), et = ft(8), rt = ft(16), ut = ft(16), dt = ft(16), lt = ft(32), qt = ft(32), mt = ft(48), _t = ft(64);
let ie = ft(1152), rn = ft(1152);
function wt(r, t, e) {
  r = vt(r, ie, t, e, rn);
  const n = ie;
  return ie = rn, rn = n, r;
}
function cr(r, t, e, n, s, o, i, a, c) {
  let f, l, h, d, u, w, g, k, E, b, x, p, m, v, S, _, y, A, F, P, Y, I, O, N, B, D, L, M, T, $, C, z, X, j, q;
  const K = r - i, J = e - i, H = s - i, Q = t - a, tt = n - a, W = o - a;
  C = J * W, O = Z * J, N = O - (O - J), B = J - N, O = Z * W, D = O - (O - W), L = W - D, z = B * L - (C - N * D - B * D - N * L), X = H * tt, O = Z * H, N = O - (O - H), B = H - N, O = Z * tt, D = O - (O - tt), L = tt - D, j = B * L - (X - N * D - B * D - N * L), M = z - j, I = z - M, Xt[0] = z - (M + I) + (I - j), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ - X, I = $ - M, Xt[1] = $ - (M + I) + (I - X), q = T + M, I = q - T, Xt[2] = T - (q - I) + (M - I), Xt[3] = q, C = H * Q, O = Z * H, N = O - (O - H), B = H - N, O = Z * Q, D = O - (O - Q), L = Q - D, z = B * L - (C - N * D - B * D - N * L), X = K * W, O = Z * K, N = O - (O - K), B = K - N, O = Z * W, D = O - (O - W), L = W - D, j = B * L - (X - N * D - B * D - N * L), M = z - j, I = z - M, zt[0] = z - (M + I) + (I - j), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ - X, I = $ - M, zt[1] = $ - (M + I) + (I - X), q = T + M, I = q - T, zt[2] = T - (q - I) + (M - I), zt[3] = q, C = K * tt, O = Z * K, N = O - (O - K), B = K - N, O = Z * tt, D = O - (O - tt), L = tt - D, z = B * L - (C - N * D - B * D - N * L), X = J * Q, O = Z * J, N = O - (O - J), B = J - N, O = Z * Q, D = O - (O - Q), L = Q - D, j = B * L - (X - N * D - B * D - N * L), M = z - j, I = z - M, Yt[0] = z - (M + I) + (I - j), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ - X, I = $ - M, Yt[1] = $ - (M + I) + (I - X), q = T + M, I = q - T, Yt[2] = T - (q - I) + (M - I), Yt[3] = q, f = vt(
    vt(
      vt(
        G(G(4, Xt, K, et), et, K, rt),
        rt,
        G(G(4, Xt, Q, et), et, Q, ut),
        ut,
        lt
      ),
      lt,
      vt(
        G(G(4, zt, J, et), et, J, rt),
        rt,
        G(G(4, zt, tt, et), et, tt, ut),
        ut,
        qt
      ),
      qt,
      _t
    ),
    _t,
    vt(
      G(G(4, Yt, H, et), et, H, rt),
      rt,
      G(G(4, Yt, W, et), et, W, ut),
      ut,
      lt
    ),
    lt,
    ie
  );
  let st = Bs(f, ie), R = or * c;
  if (st >= R || -st >= R || (I = r - K, l = r - (K + I) + (I - i), I = t - Q, u = t - (Q + I) + (I - a), I = e - J, h = e - (J + I) + (I - i), I = n - tt, w = n - (tt + I) + (I - a), I = s - H, d = s - (H + I) + (I - i), I = o - W, g = o - (W + I) + (I - a), l === 0 && h === 0 && d === 0 && u === 0 && w === 0 && g === 0) || (R = ar * c + Ts * Math.abs(st), st += (K * K + Q * Q) * (J * g + W * h - (tt * d + H * w)) + 2 * (K * l + Q * u) * (J * W - tt * H) + ((J * J + tt * tt) * (H * u + Q * d - (W * l + K * g)) + 2 * (J * h + tt * w) * (H * Q - W * K)) + ((H * H + W * W) * (K * w + tt * l - (Q * h + J * u)) + 2 * (H * d + W * g) * (K * tt - Q * J)), st >= R || -st >= R))
    return st;
  if ((h !== 0 || w !== 0 || d !== 0 || g !== 0) && (C = K * K, O = Z * K, N = O - (O - K), B = K - N, z = B * B - (C - N * N - (N + N) * B), X = Q * Q, O = Z * Q, N = O - (O - Q), B = Q - N, j = B * B - (X - N * N - (N + N) * B), M = z + j, I = M - z, Bt[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, Bt[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, Bt[2] = T - (q - I) + (M - I), Bt[3] = q), (d !== 0 || g !== 0 || l !== 0 || u !== 0) && (C = J * J, O = Z * J, N = O - (O - J), B = J - N, z = B * B - (C - N * N - (N + N) * B), X = tt * tt, O = Z * tt, N = O - (O - tt), B = tt - N, j = B * B - (X - N * N - (N + N) * B), M = z + j, I = M - z, Rt[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, Rt[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, Rt[2] = T - (q - I) + (M - I), Rt[3] = q), (l !== 0 || u !== 0 || h !== 0 || w !== 0) && (C = H * H, O = Z * H, N = O - (O - H), B = H - N, z = B * B - (C - N * N - (N + N) * B), X = W * W, O = Z * W, N = O - (O - W), B = W - N, j = B * B - (X - N * N - (N + N) * B), M = z + j, I = M - z, Pt[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, Pt[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, Pt[2] = T - (q - I) + (M - I), Pt[3] = q), l !== 0 && (k = G(4, Xt, l, Qe), f = wt(f, Ft(
    G(k, Qe, 2 * K, rt),
    rt,
    G(G(4, Pt, l, et), et, tt, ut),
    ut,
    G(G(4, Rt, l, et), et, -W, dt),
    dt,
    lt,
    mt
  ), mt)), u !== 0 && (E = G(4, Xt, u, Ze), f = wt(f, Ft(
    G(E, Ze, 2 * Q, rt),
    rt,
    G(G(4, Rt, u, et), et, H, ut),
    ut,
    G(G(4, Pt, u, et), et, -J, dt),
    dt,
    lt,
    mt
  ), mt)), h !== 0 && (b = G(4, zt, h, tn), f = wt(f, Ft(
    G(b, tn, 2 * J, rt),
    rt,
    G(G(4, Bt, h, et), et, W, ut),
    ut,
    G(G(4, Pt, h, et), et, -Q, dt),
    dt,
    lt,
    mt
  ), mt)), w !== 0 && (x = G(4, zt, w, en), f = wt(f, Ft(
    G(x, en, 2 * tt, rt),
    rt,
    G(G(4, Pt, w, et), et, K, ut),
    ut,
    G(G(4, Bt, w, et), et, -H, dt),
    dt,
    lt,
    mt
  ), mt)), d !== 0 && (p = G(4, Yt, d, nn), f = wt(f, Ft(
    G(p, nn, 2 * H, rt),
    rt,
    G(G(4, Rt, d, et), et, Q, ut),
    ut,
    G(G(4, Bt, d, et), et, -tt, dt),
    dt,
    lt,
    mt
  ), mt)), g !== 0 && (m = G(4, Yt, g, sn), f = wt(f, Ft(
    G(m, sn, 2 * W, rt),
    rt,
    G(G(4, Bt, g, et), et, J, ut),
    ut,
    G(G(4, Rt, g, et), et, -K, dt),
    dt,
    lt,
    mt
  ), mt)), l !== 0 || u !== 0) {
    if (h !== 0 || w !== 0 || d !== 0 || g !== 0 ? (C = h * W, O = Z * h, N = O - (O - h), B = h - N, O = Z * W, D = O - (O - W), L = W - D, z = B * L - (C - N * D - B * D - N * L), X = J * g, O = Z * J, N = O - (O - J), B = J - N, O = Z * g, D = O - (O - g), L = g - D, j = B * L - (X - N * D - B * D - N * L), M = z + j, I = M - z, Mt[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, Mt[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, Mt[2] = T - (q - I) + (M - I), Mt[3] = q, C = d * -tt, O = Z * d, N = O - (O - d), B = d - N, O = Z * -tt, D = O - (O - -tt), L = -tt - D, z = B * L - (C - N * D - B * D - N * L), X = H * -w, O = Z * H, N = O - (O - H), B = H - N, O = Z * -w, D = O - (O - -w), L = -w - D, j = B * L - (X - N * D - B * D - N * L), M = z + j, I = M - z, St[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, St[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, St[2] = T - (q - I) + (M - I), St[3] = q, S = vt(4, Mt, 4, St, xe), C = h * g, O = Z * h, N = O - (O - h), B = h - N, O = Z * g, D = O - (O - g), L = g - D, z = B * L - (C - N * D - B * D - N * L), X = d * w, O = Z * d, N = O - (O - d), B = d - N, O = Z * w, D = O - (O - w), L = w - D, j = B * L - (X - N * D - B * D - N * L), M = z - j, I = z - M, Kt[0] = z - (M + I) + (I - j), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ - X, I = $ - M, Kt[1] = $ - (M + I) + (I - X), q = T + M, I = q - T, Kt[2] = T - (q - I) + (M - I), Kt[3] = q, A = 4) : (xe[0] = 0, S = 1, Kt[0] = 0, A = 1), l !== 0) {
      const V = G(S, xe, l, dt);
      f = wt(f, vt(
        G(k, Qe, l, rt),
        rt,
        G(V, dt, 2 * K, lt),
        lt,
        mt
      ), mt);
      const U = G(A, Kt, l, et);
      f = wt(f, Ft(
        G(U, et, 2 * K, rt),
        rt,
        G(U, et, l, ut),
        ut,
        G(V, dt, l, lt),
        lt,
        qt,
        _t
      ), _t), w !== 0 && (f = wt(f, G(G(4, Pt, l, et), et, w, rt), rt)), g !== 0 && (f = wt(f, G(G(4, Rt, -l, et), et, g, rt), rt));
    }
    if (u !== 0) {
      const V = G(S, xe, u, dt);
      f = wt(f, vt(
        G(E, Ze, u, rt),
        rt,
        G(V, dt, 2 * Q, lt),
        lt,
        mt
      ), mt);
      const U = G(A, Kt, u, et);
      f = wt(f, Ft(
        G(U, et, 2 * Q, rt),
        rt,
        G(U, et, u, ut),
        ut,
        G(V, dt, u, lt),
        lt,
        qt,
        _t
      ), _t);
    }
  }
  if (h !== 0 || w !== 0) {
    if (d !== 0 || g !== 0 || l !== 0 || u !== 0 ? (C = d * Q, O = Z * d, N = O - (O - d), B = d - N, O = Z * Q, D = O - (O - Q), L = Q - D, z = B * L - (C - N * D - B * D - N * L), X = H * u, O = Z * H, N = O - (O - H), B = H - N, O = Z * u, D = O - (O - u), L = u - D, j = B * L - (X - N * D - B * D - N * L), M = z + j, I = M - z, Mt[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, Mt[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, Mt[2] = T - (q - I) + (M - I), Mt[3] = q, P = -W, Y = -g, C = l * P, O = Z * l, N = O - (O - l), B = l - N, O = Z * P, D = O - (O - P), L = P - D, z = B * L - (C - N * D - B * D - N * L), X = K * Y, O = Z * K, N = O - (O - K), B = K - N, O = Z * Y, D = O - (O - Y), L = Y - D, j = B * L - (X - N * D - B * D - N * L), M = z + j, I = M - z, St[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, St[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, St[2] = T - (q - I) + (M - I), St[3] = q, _ = vt(4, Mt, 4, St, ke), C = d * u, O = Z * d, N = O - (O - d), B = d - N, O = Z * u, D = O - (O - u), L = u - D, z = B * L - (C - N * D - B * D - N * L), X = l * g, O = Z * l, N = O - (O - l), B = l - N, O = Z * g, D = O - (O - g), L = g - D, j = B * L - (X - N * D - B * D - N * L), M = z - j, I = z - M, Ht[0] = z - (M + I) + (I - j), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ - X, I = $ - M, Ht[1] = $ - (M + I) + (I - X), q = T + M, I = q - T, Ht[2] = T - (q - I) + (M - I), Ht[3] = q, F = 4) : (ke[0] = 0, _ = 1, Ht[0] = 0, F = 1), h !== 0) {
      const V = G(_, ke, h, dt);
      f = wt(f, vt(
        G(b, tn, h, rt),
        rt,
        G(V, dt, 2 * J, lt),
        lt,
        mt
      ), mt);
      const U = G(F, Ht, h, et);
      f = wt(f, Ft(
        G(U, et, 2 * J, rt),
        rt,
        G(U, et, h, ut),
        ut,
        G(V, dt, h, lt),
        lt,
        qt,
        _t
      ), _t), g !== 0 && (f = wt(f, G(G(4, Bt, h, et), et, g, rt), rt)), u !== 0 && (f = wt(f, G(G(4, Pt, -h, et), et, u, rt), rt));
    }
    if (w !== 0) {
      const V = G(_, ke, w, dt);
      f = wt(f, vt(
        G(x, en, w, rt),
        rt,
        G(V, dt, 2 * tt, lt),
        lt,
        mt
      ), mt);
      const U = G(F, Ht, w, et);
      f = wt(f, Ft(
        G(U, et, 2 * tt, rt),
        rt,
        G(U, et, w, ut),
        ut,
        G(V, dt, w, lt),
        lt,
        qt,
        _t
      ), _t);
    }
  }
  if (d !== 0 || g !== 0) {
    if (l !== 0 || u !== 0 || h !== 0 || w !== 0 ? (C = l * tt, O = Z * l, N = O - (O - l), B = l - N, O = Z * tt, D = O - (O - tt), L = tt - D, z = B * L - (C - N * D - B * D - N * L), X = K * w, O = Z * K, N = O - (O - K), B = K - N, O = Z * w, D = O - (O - w), L = w - D, j = B * L - (X - N * D - B * D - N * L), M = z + j, I = M - z, Mt[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, Mt[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, Mt[2] = T - (q - I) + (M - I), Mt[3] = q, P = -Q, Y = -u, C = h * P, O = Z * h, N = O - (O - h), B = h - N, O = Z * P, D = O - (O - P), L = P - D, z = B * L - (C - N * D - B * D - N * L), X = J * Y, O = Z * J, N = O - (O - J), B = J - N, O = Z * Y, D = O - (O - Y), L = Y - D, j = B * L - (X - N * D - B * D - N * L), M = z + j, I = M - z, St[0] = z - (M - I) + (j - I), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ + X, I = M - $, St[1] = $ - (M - I) + (X - I), q = T + M, I = q - T, St[2] = T - (q - I) + (M - I), St[3] = q, v = vt(4, Mt, 4, St, ye), C = l * w, O = Z * l, N = O - (O - l), B = l - N, O = Z * w, D = O - (O - w), L = w - D, z = B * L - (C - N * D - B * D - N * L), X = h * u, O = Z * h, N = O - (O - h), B = h - N, O = Z * u, D = O - (O - u), L = u - D, j = B * L - (X - N * D - B * D - N * L), M = z - j, I = z - M, Wt[0] = z - (M + I) + (I - j), T = C + M, I = T - C, $ = C - (T - I) + (M - I), M = $ - X, I = $ - M, Wt[1] = $ - (M + I) + (I - X), q = T + M, I = q - T, Wt[2] = T - (q - I) + (M - I), Wt[3] = q, y = 4) : (ye[0] = 0, v = 1, Wt[0] = 0, y = 1), d !== 0) {
      const V = G(v, ye, d, dt);
      f = wt(f, vt(
        G(p, nn, d, rt),
        rt,
        G(V, dt, 2 * H, lt),
        lt,
        mt
      ), mt);
      const U = G(y, Wt, d, et);
      f = wt(f, Ft(
        G(U, et, 2 * H, rt),
        rt,
        G(U, et, d, ut),
        ut,
        G(V, dt, d, lt),
        lt,
        qt,
        _t
      ), _t), u !== 0 && (f = wt(f, G(G(4, Rt, d, et), et, u, rt), rt)), w !== 0 && (f = wt(f, G(G(4, Bt, -d, et), et, w, rt), rt));
    }
    if (g !== 0) {
      const V = G(v, ye, g, dt);
      f = wt(f, vt(
        G(m, sn, g, rt),
        rt,
        G(V, dt, 2 * W, lt),
        lt,
        mt
      ), mt);
      const U = G(y, Wt, g, et);
      f = wt(f, Ft(
        G(U, et, 2 * W, rt),
        rt,
        G(U, et, g, ut),
        ut,
        G(V, dt, g, lt),
        lt,
        qt,
        _t
      ), _t);
    }
  }
  return ie[f - 1];
}
function ze(r, t, e, n, s, o, i, a) {
  const c = r - i, f = e - i, l = s - i, h = t - a, d = n - a, u = o - a, w = f * u, g = l * d, k = c * c + h * h, E = l * h, b = c * u, x = f * f + d * d, p = c * d, m = f * h, v = l * l + u * u, S = k * (w - g) + x * (E - b) + v * (p - m), _ = (Math.abs(w) + Math.abs(g)) * k + (Math.abs(E) + Math.abs(b)) * x + (Math.abs(p) + Math.abs(m)) * v, y = ir * _;
  return S > y || -S > y ? S : cr(r, t, e, n, s, o, i, a, _);
}
function fr(r, t) {
  var e, n, s = 0, o, i, a, c, f, l, h, d = r[0], u = r[1], w = t.length;
  for (e = 0; e < w; e++) {
    n = 0;
    var g = t[e], k = g.length - 1;
    if (l = g[0], l[0] !== g[k][0] && l[1] !== g[k][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = l[0] - d, a = l[1] - u, n; n < k; n++) {
      if (h = g[n + 1], c = h[0] - d, f = h[1] - u, a === 0 && f === 0) {
        if (c <= 0 && i >= 0 || i <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (o = ct(i, c, a, f, 0, 0), o === 0)
          return 0;
        (o > 0 && f > 0 && a <= 0 || o < 0 && f <= 0 && a > 0) && s++;
      }
      l = h, a = f, i = c;
    }
  }
  return s % 2 !== 0;
}
function on(r, t, e = {}) {
  if (!r)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const n = Zs(r), s = tr(t), o = s.type, i = t.bbox;
  let a = s.coordinates;
  if (i && lr(n, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = fr(n, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function lr(r, t) {
  return t[0] <= r[0] && t[1] <= r[1] && t[2] >= r[0] && t[3] >= r[1];
}
class wn {
  constructor(t = [], e = hr) {
    if (this.data = t, this.length = this.data.length, this.compare = e, this.length > 0)
      for (let n = (this.length >> 1) - 1; n >= 0; n--) this._down(n);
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
    const { data: e, compare: n } = this, s = e[t];
    for (; t > 0; ) {
      const o = t - 1 >> 1, i = e[o];
      if (n(s, i) >= 0) break;
      e[t] = i, t = o;
    }
    e[t] = s;
  }
  _down(t) {
    const { data: e, compare: n } = this, s = this.length >> 1, o = e[t];
    for (; t < s; ) {
      let i = (t << 1) + 1, a = e[i];
      const c = i + 1;
      if (c < this.length && n(e[c], a) < 0 && (i = c, a = e[c]), n(a, o) >= 0) break;
      e[t] = a, t = i;
    }
    e[t] = o;
  }
}
function hr(r, t) {
  return r < t ? -1 : r > t ? 1 : 0;
}
const ur = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wn
}, Symbol.toStringTag, { value: "Module" })), Lt = 11102230246251565e-32, yt = 134217729, dr = (3 + 8 * Lt) * Lt;
function an(r, t, e, n, s) {
  let o, i, a, c, f = t[0], l = n[0], h = 0, d = 0;
  l > f == l > -f ? (o = f, f = t[++h]) : (o = l, l = n[++d]);
  let u = 0;
  if (h < r && d < e)
    for (l > f == l > -f ? (i = f + o, a = o - (i - f), f = t[++h]) : (i = l + o, a = o - (i - l), l = n[++d]), o = i, a !== 0 && (s[u++] = a); h < r && d < e; )
      l > f == l > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h]) : (i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d]), o = i, a !== 0 && (s[u++] = a);
  for (; h < r; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h], o = i, a !== 0 && (s[u++] = a);
  for (; d < e; )
    i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d], o = i, a !== 0 && (s[u++] = a);
  return (o !== 0 || u === 0) && (s[u++] = o), u;
}
function gr(r, t) {
  let e = t[0];
  for (let n = 1; n < r; n++) e += t[n];
  return e;
}
function be(r) {
  return new Float64Array(r);
}
const pr = (3 + 16 * Lt) * Lt, mr = (2 + 12 * Lt) * Lt, wr = (9 + 64 * Lt) * Lt * Lt, se = be(4), Tn = be(8), Bn = be(12), Rn = be(16), Et = be(4);
function vr(r, t, e, n, s, o, i) {
  let a, c, f, l, h, d, u, w, g, k, E, b, x, p, m, v, S, _;
  const y = r - s, A = e - s, F = t - o, P = n - o;
  p = y * P, d = yt * y, u = d - (d - y), w = y - u, d = yt * P, g = d - (d - P), k = P - g, m = w * k - (p - u * g - w * g - u * k), v = F * A, d = yt * F, u = d - (d - F), w = F - u, d = yt * A, g = d - (d - A), k = A - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, se[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, se[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, se[2] = b - (_ - h) + (E - h), se[3] = _;
  let Y = gr(4, se), I = mr * i;
  if (Y >= I || -Y >= I || (h = r - y, a = r - (y + h) + (h - s), h = e - A, f = e - (A + h) + (h - s), h = t - F, c = t - (F + h) + (h - o), h = n - P, l = n - (P + h) + (h - o), a === 0 && c === 0 && f === 0 && l === 0) || (I = wr * i + dr * Math.abs(Y), Y += y * l + P * a - (F * f + A * c), Y >= I || -Y >= I)) return Y;
  p = a * P, d = yt * a, u = d - (d - a), w = a - u, d = yt * P, g = d - (d - P), k = P - g, m = w * k - (p - u * g - w * g - u * k), v = c * A, d = yt * c, u = d - (d - c), w = c - u, d = yt * A, g = d - (d - A), k = A - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, Et[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, Et[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, Et[2] = b - (_ - h) + (E - h), Et[3] = _;
  const O = an(4, se, 4, Et, Tn);
  p = y * l, d = yt * y, u = d - (d - y), w = y - u, d = yt * l, g = d - (d - l), k = l - g, m = w * k - (p - u * g - w * g - u * k), v = F * f, d = yt * F, u = d - (d - F), w = F - u, d = yt * f, g = d - (d - f), k = f - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, Et[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, Et[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, Et[2] = b - (_ - h) + (E - h), Et[3] = _;
  const N = an(O, Tn, 4, Et, Bn);
  p = a * l, d = yt * a, u = d - (d - a), w = a - u, d = yt * l, g = d - (d - l), k = l - g, m = w * k - (p - u * g - w * g - u * k), v = c * f, d = yt * c, u = d - (d - c), w = c - u, d = yt * f, g = d - (d - f), k = f - g, S = w * k - (v - u * g - w * g - u * k), E = m - S, h = m - E, Et[0] = m - (E + h) + (h - S), b = p + E, h = b - p, x = p - (b - h) + (E - h), E = x - v, h = x - E, Et[1] = x - (E + h) + (h - v), _ = b + E, h = _ - b, Et[2] = b - (_ - h) + (E - h), Et[3] = _;
  const B = an(N, Bn, 4, Et, Rn);
  return Rn[B - 1];
}
function Pn(r, t, e, n, s, o) {
  const i = (t - o) * (e - s), a = (r - s) * (n - o), c = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return c;
  const f = Math.abs(i + a);
  return Math.abs(c) >= pr * f ? c : -vr(r, t, e, n, s, o, f);
}
function br(r, t) {
  const e = new wn([], Rs);
  return xr(r, e), kr(e, t);
}
function Rs(r, t) {
  return r.p.x > t.p.x ? 1 : r.p.x < t.p.x || r.p.x === t.p.x && (r.featureId !== t.featureId || r.ringId !== t.ringId) && r.isLeftEndpoint && !t.isLeftEndpoint ? -1 : r.p.y !== t.p.y ? r.p.y > t.p.y ? 1 : -1 : 1;
}
function yr(r, t) {
  return r.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : r.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : r.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? r.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function xr(r, t) {
  if (r.type === "FeatureCollection") {
    const e = r.features;
    for (let n = 0; n < e.length; n++)
      Dn(e[n], t);
  } else
    Dn(r, t);
}
var Me = 0, Se = 0, Ee = 0;
function Dn(r, t) {
  const e = r.type === "Feature" ? r.geometry : r;
  let n = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (n = [n]), e.type === "LineString" && (n = [[n]]);
  for (let s = 0; s < n.length; s++)
    for (let o = 0; o < n[s].length; o++) {
      let i = n[s][o][0], a = null;
      Se = Se + 1;
      for (let c = 0; c < n[s][o].length - 1; c++) {
        a = n[s][o][c + 1];
        const f = new Cn(i, Me, Se, Ee), l = new Cn(a, Me, Se, Ee + 1);
        f.otherEvent = l, l.otherEvent = f, Rs(f, l) > 0 ? (l.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(f), t.push(l), i = a, Ee = Ee + 1;
      }
    }
  Me = Me + 1;
}
var Cn = class {
  constructor(r, t, e, n) {
    this.p = {
      x: r[0],
      y: r[1]
    }, this.featureId = t, this.ringId = e, this.eventId = n, this.otherEvent = null, this.isLeftEndpoint = null;
  }
  isSamePoint(r) {
    return this.p.x === r.p.x && this.p.y === r.p.y;
  }
  asNewXY() {
    return [this.p.x, this.p.y];
  }
};
function kr(r, t = !1) {
  const e = [], n = new wn([], yr);
  for (; r.length; ) {
    const s = r.pop();
    if (s.isLeftEndpoint) {
      const o = new Mr(s);
      for (let i = 0; i < n.data.length; i++) {
        const a = n.data[i];
        if (t && a.leftSweepEvent.featureId === s.featureId)
          continue;
        const c = Sr(o, a);
        c !== !1 && e.push(c);
      }
      n.push(o);
    } else s.isLeftEndpoint === !1 && n.pop();
  }
  return e;
}
var Mr = class {
  /** @param event must have otherEvent non-null */
  constructor(r) {
    this.leftSweepEvent = r, this.rightSweepEvent = r.otherEvent;
  }
};
function Sr(r, t) {
  if (r === null || t === null) return !1;
  const e = r.leftSweepEvent.p.x, n = r.leftSweepEvent.p.y, s = r.rightSweepEvent.p.x, o = r.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, l = Pn(e, n, s, o, i, a), h = Pn(e, n, s, o, c, f);
  if (l > 0 && h > 0) return !1;
  if (l < 0 && h < 0) return !1;
  if (r.leftSweepEvent.ringId === t.leftSweepEvent.ringId) {
    if (r.rightSweepEvent.isSamePoint(t.leftSweepEvent) || r.rightSweepEvent.isSamePoint(t.rightSweepEvent) || r.leftSweepEvent.isSamePoint(t.leftSweepEvent) || r.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return !1;
  } else {
    if (r.rightSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (r.rightSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
    if (r.leftSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (r.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
  }
  const d = (f - a) * (s - e) - (c - i) * (o - n), u = (c - i) * (n - a) - (f - a) * (e - i), w = (s - e) * (n - a) - (o - n) * (e - i);
  if (d === 0)
    return !1;
  const g = u / d, k = w / d;
  if (g >= 0 && g <= 1 && k >= 0 && k <= 1) {
    const E = e + g * (s - e), b = n + g * (o - n);
    return [E, b];
  }
  return !1;
}
function Er(r, t, e = {}) {
  const { removeDuplicates: n = !0, ignoreSelfIntersections: s = !0 } = e;
  let o = [];
  r.type === "FeatureCollection" ? o = o.concat(r.features) : r.type === "Feature" ? o.push(r) : (r.type === "LineString" || r.type === "Polygon" || r.type === "MultiLineString" || r.type === "MultiPolygon") && o.push(ge(r)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(ge(t));
  const i = br(
    bt(o),
    s
  );
  let a = [];
  if (n) {
    const c = {};
    i.forEach((f) => {
      const l = f.join(",");
      c[l] || (c[l] = !0, a.push(f));
    });
  } else
    a = i;
  return bt(a.map((c) => te(c)));
}
function _r(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
function Ar(r) {
  if (Object.prototype.hasOwnProperty.call(r, "__esModule")) return r;
  var t = r.default;
  if (typeof t == "function") {
    var e = function n() {
      var s = !1;
      try {
        s = this instanceof n;
      } catch {
      }
      return s ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    e.prototype = t.prototype;
  } else e = {};
  return Object.defineProperty(e, "__esModule", { value: !0 }), Object.keys(r).forEach(function(n) {
    var s = Object.getOwnPropertyDescriptor(r, n);
    Object.defineProperty(e, n, s.get ? s : {
      enumerable: !0,
      get: function() {
        return r[n];
      }
    });
  }), e;
}
function Ir(r, t = {}) {
  let e = 0, n = 0, s = 0;
  return mn(
    r,
    function(o) {
      e += o[0], n += o[1], s++;
    },
    !0
  ), te([e / s, n / s], t.properties);
}
var _e = { exports: {} }, Be = { exports: {} }, Nr = Be.exports, $n;
function Fr() {
  return $n || ($n = 1, (function(r, t) {
    (function(e, n) {
      r.exports = n();
    })(Nr, function() {
      function e(b, x, p, m, v) {
        (function S(_, y, A, F, P) {
          for (; F > A; ) {
            if (F - A > 600) {
              var Y = F - A + 1, I = y - A + 1, O = Math.log(Y), N = 0.5 * Math.exp(2 * O / 3), B = 0.5 * Math.sqrt(O * N * (Y - N) / Y) * (I - Y / 2 < 0 ? -1 : 1), D = Math.max(A, Math.floor(y - I * N / Y + B)), L = Math.min(F, Math.floor(y + (Y - I) * N / Y + B));
              S(_, y, D, L, P);
            }
            var M = _[y], T = A, $ = F;
            for (n(_, A, y), P(_[F], M) > 0 && n(_, A, F); T < $; ) {
              for (n(_, T, $), T++, $--; P(_[T], M) < 0; ) T++;
              for (; P(_[$], M) > 0; ) $--;
            }
            P(_[A], M) === 0 ? n(_, A, $) : n(_, ++$, F), $ <= y && (A = $ + 1), y <= $ && (F = $ - 1);
          }
        })(b, x, p || 0, m || b.length - 1, v || s);
      }
      function n(b, x, p) {
        var m = b[x];
        b[x] = b[p], b[p] = m;
      }
      function s(b, x) {
        return b < x ? -1 : b > x ? 1 : 0;
      }
      var o = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function i(b, x, p) {
        if (!p) return x.indexOf(b);
        for (var m = 0; m < x.length; m++) if (p(b, x[m])) return m;
        return -1;
      }
      function a(b, x) {
        c(b, 0, b.children.length, x, b);
      }
      function c(b, x, p, m, v) {
        v || (v = k(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var S = x; S < p; S++) {
          var _ = b.children[S];
          f(v, b.leaf ? m(_) : _);
        }
        return v;
      }
      function f(b, x) {
        return b.minX = Math.min(b.minX, x.minX), b.minY = Math.min(b.minY, x.minY), b.maxX = Math.max(b.maxX, x.maxX), b.maxY = Math.max(b.maxY, x.maxY), b;
      }
      function l(b, x) {
        return b.minX - x.minX;
      }
      function h(b, x) {
        return b.minY - x.minY;
      }
      function d(b) {
        return (b.maxX - b.minX) * (b.maxY - b.minY);
      }
      function u(b) {
        return b.maxX - b.minX + (b.maxY - b.minY);
      }
      function w(b, x) {
        return b.minX <= x.minX && b.minY <= x.minY && x.maxX <= b.maxX && x.maxY <= b.maxY;
      }
      function g(b, x) {
        return x.minX <= b.maxX && x.minY <= b.maxY && x.maxX >= b.minX && x.maxY >= b.minY;
      }
      function k(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function E(b, x, p, m, v) {
        for (var S = [x, p]; S.length; ) if (!((p = S.pop()) - (x = S.pop()) <= m)) {
          var _ = x + Math.ceil((p - x) / m / 2) * m;
          e(b, _, x, p, v), S.push(x, _, _, p);
        }
      }
      return o.prototype.all = function() {
        return this._all(this.data, []);
      }, o.prototype.search = function(b) {
        var x = this.data, p = [];
        if (!g(b, x)) return p;
        for (var m = this.toBBox, v = []; x; ) {
          for (var S = 0; S < x.children.length; S++) {
            var _ = x.children[S], y = x.leaf ? m(_) : _;
            g(b, y) && (x.leaf ? p.push(_) : w(b, y) ? this._all(_, p) : v.push(_));
          }
          x = v.pop();
        }
        return p;
      }, o.prototype.collides = function(b) {
        var x = this.data;
        if (!g(b, x)) return !1;
        for (var p = []; x; ) {
          for (var m = 0; m < x.children.length; m++) {
            var v = x.children[m], S = x.leaf ? this.toBBox(v) : v;
            if (g(b, S)) {
              if (x.leaf || w(b, S)) return !0;
              p.push(v);
            }
          }
          x = p.pop();
        }
        return !1;
      }, o.prototype.load = function(b) {
        if (!b || !b.length) return this;
        if (b.length < this._minEntries) {
          for (var x = 0; x < b.length; x++) this.insert(b[x]);
          return this;
        }
        var p = this._build(b.slice(), 0, b.length - 1, 0);
        if (this.data.children.length) if (this.data.height === p.height) this._splitRoot(this.data, p);
        else {
          if (this.data.height < p.height) {
            var m = this.data;
            this.data = p, p = m;
          }
          this._insert(p, this.data.height - p.height - 1, !0);
        }
        else this.data = p;
        return this;
      }, o.prototype.insert = function(b) {
        return b && this._insert(b, this.data.height - 1), this;
      }, o.prototype.clear = function() {
        return this.data = k([]), this;
      }, o.prototype.remove = function(b, x) {
        if (!b) return this;
        for (var p, m, v, S = this.data, _ = this.toBBox(b), y = [], A = []; S || y.length; ) {
          if (S || (S = y.pop(), m = y[y.length - 1], p = A.pop(), v = !0), S.leaf) {
            var F = i(b, S.children, x);
            if (F !== -1) return S.children.splice(F, 1), y.push(S), this._condense(y), this;
          }
          v || S.leaf || !w(S, _) ? m ? (p++, S = m.children[p], v = !1) : S = null : (y.push(S), A.push(p), p = 0, m = S, S = S.children[0]);
        }
        return this;
      }, o.prototype.toBBox = function(b) {
        return b;
      }, o.prototype.compareMinX = function(b, x) {
        return b.minX - x.minX;
      }, o.prototype.compareMinY = function(b, x) {
        return b.minY - x.minY;
      }, o.prototype.toJSON = function() {
        return this.data;
      }, o.prototype.fromJSON = function(b) {
        return this.data = b, this;
      }, o.prototype._all = function(b, x) {
        for (var p = []; b; ) b.leaf ? x.push.apply(x, b.children) : p.push.apply(p, b.children), b = p.pop();
        return x;
      }, o.prototype._build = function(b, x, p, m) {
        var v, S = p - x + 1, _ = this._maxEntries;
        if (S <= _) return a(v = k(b.slice(x, p + 1)), this.toBBox), v;
        m || (m = Math.ceil(Math.log(S) / Math.log(_)), _ = Math.ceil(S / Math.pow(_, m - 1))), (v = k([])).leaf = !1, v.height = m;
        var y = Math.ceil(S / _), A = y * Math.ceil(Math.sqrt(_));
        E(b, x, p, A, this.compareMinX);
        for (var F = x; F <= p; F += A) {
          var P = Math.min(F + A - 1, p);
          E(b, F, P, y, this.compareMinY);
          for (var Y = F; Y <= P; Y += y) {
            var I = Math.min(Y + y - 1, P);
            v.children.push(this._build(b, Y, I, m - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, o.prototype._chooseSubtree = function(b, x, p, m) {
        for (; m.push(x), !x.leaf && m.length - 1 !== p; ) {
          for (var v = 1 / 0, S = 1 / 0, _ = void 0, y = 0; y < x.children.length; y++) {
            var A = x.children[y], F = d(A), P = (Y = b, I = A, (Math.max(I.maxX, Y.maxX) - Math.min(I.minX, Y.minX)) * (Math.max(I.maxY, Y.maxY) - Math.min(I.minY, Y.minY)) - F);
            P < S ? (S = P, v = F < v ? F : v, _ = A) : P === S && F < v && (v = F, _ = A);
          }
          x = _ || x.children[0];
        }
        var Y, I;
        return x;
      }, o.prototype._insert = function(b, x, p) {
        var m = p ? b : this.toBBox(b), v = [], S = this._chooseSubtree(m, this.data, x, v);
        for (S.children.push(b), f(S, m); x >= 0 && v[x].children.length > this._maxEntries; ) this._split(v, x), x--;
        this._adjustParentBBoxes(m, v, x);
      }, o.prototype._split = function(b, x) {
        var p = b[x], m = p.children.length, v = this._minEntries;
        this._chooseSplitAxis(p, v, m);
        var S = this._chooseSplitIndex(p, v, m), _ = k(p.children.splice(S, p.children.length - S));
        _.height = p.height, _.leaf = p.leaf, a(p, this.toBBox), a(_, this.toBBox), x ? b[x - 1].children.push(_) : this._splitRoot(p, _);
      }, o.prototype._splitRoot = function(b, x) {
        this.data = k([b, x]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, o.prototype._chooseSplitIndex = function(b, x, p) {
        for (var m, v, S, _, y, A, F, P = 1 / 0, Y = 1 / 0, I = x; I <= p - x; I++) {
          var O = c(b, 0, I, this.toBBox), N = c(b, I, p, this.toBBox), B = (v = O, S = N, _ = void 0, y = void 0, A = void 0, F = void 0, _ = Math.max(v.minX, S.minX), y = Math.max(v.minY, S.minY), A = Math.min(v.maxX, S.maxX), F = Math.min(v.maxY, S.maxY), Math.max(0, A - _) * Math.max(0, F - y)), D = d(O) + d(N);
          B < P ? (P = B, m = I, Y = D < Y ? D : Y) : B === P && D < Y && (Y = D, m = I);
        }
        return m || p - x;
      }, o.prototype._chooseSplitAxis = function(b, x, p) {
        var m = b.leaf ? this.compareMinX : l, v = b.leaf ? this.compareMinY : h;
        this._allDistMargin(b, x, p, m) < this._allDistMargin(b, x, p, v) && b.children.sort(m);
      }, o.prototype._allDistMargin = function(b, x, p, m) {
        b.children.sort(m);
        for (var v = this.toBBox, S = c(b, 0, x, v), _ = c(b, p - x, p, v), y = u(S) + u(_), A = x; A < p - x; A++) {
          var F = b.children[A];
          f(S, b.leaf ? v(F) : F), y += u(S);
        }
        for (var P = p - x - 1; P >= x; P--) {
          var Y = b.children[P];
          f(_, b.leaf ? v(Y) : Y), y += u(_);
        }
        return y;
      }, o.prototype._adjustParentBBoxes = function(b, x, p) {
        for (var m = p; m >= 0; m--) f(x[m], b);
      }, o.prototype._condense = function(b) {
        for (var x = b.length - 1, p = void 0; x >= 0; x--) b[x].children.length === 0 ? x > 0 ? (p = b[x - 1].children).splice(p.indexOf(b[x]), 1) : this.clear() : a(b[x], this.toBBox);
      }, o;
    });
  })(Be)), Be.exports;
}
const Or = /* @__PURE__ */ Ar(ur);
var ce = { exports: {} }, cn, Vn;
function Tr() {
  return Vn || (Vn = 1, cn = function(t, e, n, s) {
    var o = t[0], i = t[1], a = !1;
    n === void 0 && (n = 0), s === void 0 && (s = e.length);
    for (var c = (s - n) / 2, f = 0, l = c - 1; f < c; l = f++) {
      var h = e[n + f * 2 + 0], d = e[n + f * 2 + 1], u = e[n + l * 2 + 0], w = e[n + l * 2 + 1], g = d > i != w > i && o < (u - h) * (i - d) / (w - d) + h;
      g && (a = !a);
    }
    return a;
  }), cn;
}
var fn, Ln;
function Br() {
  return Ln || (Ln = 1, fn = function(t, e, n, s) {
    var o = t[0], i = t[1], a = !1;
    n === void 0 && (n = 0), s === void 0 && (s = e.length);
    for (var c = s - n, f = 0, l = c - 1; f < c; l = f++) {
      var h = e[f + n][0], d = e[f + n][1], u = e[l + n][0], w = e[l + n][1], g = d > i != w > i && o < (u - h) * (i - d) / (w - d) + h;
      g && (a = !a);
    }
    return a;
  }), fn;
}
var Xn;
function Rr() {
  if (Xn) return ce.exports;
  Xn = 1;
  var r = Tr(), t = Br();
  return ce.exports = function(n, s, o, i) {
    return s.length > 0 && Array.isArray(s[0]) ? t(n, s, o, i) : r(n, s, o, i);
  }, ce.exports.nested = t, ce.exports.flat = r, ce.exports;
}
var le = { exports: {} }, Pr = le.exports, zn;
function Dr() {
  return zn || (zn = 1, (function(r, t) {
    (function(e, n) {
      n(t);
    })(Pr, function(e) {
      const s = 33306690738754706e-32;
      function o(g, k, E, b, x) {
        let p, m, v, S, _ = k[0], y = b[0], A = 0, F = 0;
        y > _ == y > -_ ? (p = _, _ = k[++A]) : (p = y, y = b[++F]);
        let P = 0;
        if (A < g && F < E) for (y > _ == y > -_ ? (v = p - ((m = _ + p) - _), _ = k[++A]) : (v = p - ((m = y + p) - y), y = b[++F]), p = m, v !== 0 && (x[P++] = v); A < g && F < E; ) y > _ == y > -_ ? (v = p - ((m = p + _) - (S = m - p)) + (_ - S), _ = k[++A]) : (v = p - ((m = p + y) - (S = m - p)) + (y - S), y = b[++F]), p = m, v !== 0 && (x[P++] = v);
        for (; A < g; ) v = p - ((m = p + _) - (S = m - p)) + (_ - S), _ = k[++A], p = m, v !== 0 && (x[P++] = v);
        for (; F < E; ) v = p - ((m = p + y) - (S = m - p)) + (y - S), y = b[++F], p = m, v !== 0 && (x[P++] = v);
        return p === 0 && P !== 0 || (x[P++] = p), P;
      }
      function i(g) {
        return new Float64Array(g);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, l = i(4), h = i(8), d = i(12), u = i(16), w = i(4);
      e.orient2d = function(g, k, E, b, x, p) {
        const m = (k - p) * (E - x), v = (g - x) * (b - p), S = m - v;
        if (m === 0 || v === 0 || m > 0 != v > 0) return S;
        const _ = Math.abs(m + v);
        return Math.abs(S) >= a * _ ? S : -(function(y, A, F, P, Y, I, O) {
          let N, B, D, L, M, T, $, C, z, X, j, q, K, J, H, Q, tt, W;
          const st = y - Y, R = F - Y, V = A - I, U = P - I;
          M = (H = (C = st - ($ = (T = 134217729 * st) - (T - st))) * (X = U - (z = (T = 134217729 * U) - (T - U))) - ((J = st * U) - $ * z - C * z - $ * X)) - (j = H - (tt = (C = V - ($ = (T = 134217729 * V) - (T - V))) * (X = R - (z = (T = 134217729 * R) - (T - R))) - ((Q = V * R) - $ * z - C * z - $ * X))), l[0] = H - (j + M) + (M - tt), M = (K = J - ((q = J + j) - (M = q - J)) + (j - M)) - (j = K - Q), l[1] = K - (j + M) + (M - Q), M = (W = q + j) - q, l[2] = q - (W - M) + (j - M), l[3] = W;
          let nt = (function(Js, Mn) {
            let Sn = Mn[0];
            for (let Ke = 1; Ke < Js; Ke++) Sn += Mn[Ke];
            return Sn;
          })(4, l), it = c * O;
          if (nt >= it || -nt >= it || (N = y - (st + (M = y - st)) + (M - Y), D = F - (R + (M = F - R)) + (M - Y), B = A - (V + (M = A - V)) + (M - I), L = P - (U + (M = P - U)) + (M - I), N === 0 && B === 0 && D === 0 && L === 0) || (it = f * O + s * Math.abs(nt), (nt += st * L + U * N - (V * D + R * B)) >= it || -nt >= it)) return nt;
          M = (H = (C = N - ($ = (T = 134217729 * N) - (T - N))) * (X = U - (z = (T = 134217729 * U) - (T - U))) - ((J = N * U) - $ * z - C * z - $ * X)) - (j = H - (tt = (C = B - ($ = (T = 134217729 * B) - (T - B))) * (X = R - (z = (T = 134217729 * R) - (T - R))) - ((Q = B * R) - $ * z - C * z - $ * X))), w[0] = H - (j + M) + (M - tt), M = (K = J - ((q = J + j) - (M = q - J)) + (j - M)) - (j = K - Q), w[1] = K - (j + M) + (M - Q), M = (W = q + j) - q, w[2] = q - (W - M) + (j - M), w[3] = W;
          const ht = o(4, l, 4, w, h);
          M = (H = (C = st - ($ = (T = 134217729 * st) - (T - st))) * (X = L - (z = (T = 134217729 * L) - (T - L))) - ((J = st * L) - $ * z - C * z - $ * X)) - (j = H - (tt = (C = V - ($ = (T = 134217729 * V) - (T - V))) * (X = D - (z = (T = 134217729 * D) - (T - D))) - ((Q = V * D) - $ * z - C * z - $ * X))), w[0] = H - (j + M) + (M - tt), M = (K = J - ((q = J + j) - (M = q - J)) + (j - M)) - (j = K - Q), w[1] = K - (j + M) + (M - Q), M = (W = q + j) - q, w[2] = q - (W - M) + (j - M), w[3] = W;
          const Nt = o(ht, h, 4, w, d);
          M = (H = (C = N - ($ = (T = 134217729 * N) - (T - N))) * (X = L - (z = (T = 134217729 * L) - (T - L))) - ((J = N * L) - $ * z - C * z - $ * X)) - (j = H - (tt = (C = B - ($ = (T = 134217729 * B) - (T - B))) * (X = D - (z = (T = 134217729 * D) - (T - D))) - ((Q = B * D) - $ * z - C * z - $ * X))), w[0] = H - (j + M) + (M - tt), M = (K = J - ((q = J + j) - (M = q - J)) + (j - M)) - (j = K - Q), w[1] = K - (j + M) + (M - Q), M = (W = q + j) - q, w[2] = q - (W - M) + (j - M), w[3] = W;
          const Gt = o(Nt, d, 4, w, u);
          return u[Gt - 1];
        })(g, k, E, b, x, p, _);
      }, e.orient2dfast = function(g, k, E, b, x, p) {
        return (k - p) * (E - x) - (g - x) * (b - p);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(le, le.exports)), le.exports;
}
var Yn;
function Cr() {
  if (Yn) return _e.exports;
  Yn = 1;
  var r = Fr(), t = Or, e = Rr(), n = Dr().orient2d;
  t.default && (t = t.default), _e.exports = s, _e.exports.default = s;
  function s(p, m, v) {
    m = Math.max(0, m === void 0 ? 2 : m), v = v || 0;
    var S = u(p), _ = new r(16);
    _.toBBox = function($) {
      return {
        minX: $[0],
        minY: $[1],
        maxX: $[0],
        maxY: $[1]
      };
    }, _.compareMinX = function($, C) {
      return $[0] - C[0];
    }, _.compareMinY = function($, C) {
      return $[1] - C[1];
    }, _.load(p);
    for (var y = [], A = 0, F; A < S.length; A++) {
      var P = S[A];
      _.remove(P), F = w(P, F), y.push(F);
    }
    var Y = new r(16);
    for (A = 0; A < y.length; A++) Y.insert(d(y[A]));
    for (var I = m * m, O = v * v; y.length; ) {
      var N = y.shift(), B = N.p, D = N.next.p, L = g(B, D);
      if (!(L < O)) {
        var M = L / I;
        P = o(_, N.prev.p, B, D, N.next.next.p, M, Y), P && Math.min(g(P, B), g(P, D)) <= M && (y.push(N), y.push(w(P, N)), _.remove(P), Y.remove(N), Y.insert(d(N)), Y.insert(d(N.next)));
      }
    }
    N = F;
    var T = [];
    do
      T.push(N.p), N = N.next;
    while (N !== F);
    return T.push(N.p), T;
  }
  function o(p, m, v, S, _, y, A) {
    for (var F = new t([], i), P = p.data; P; ) {
      for (var Y = 0; Y < P.children.length; Y++) {
        var I = P.children[Y], O = P.leaf ? k(I, v, S) : a(v, S, I);
        O > y || F.push({
          node: I,
          dist: O
        });
      }
      for (; F.length && !F.peek().node.children; ) {
        var N = F.pop(), B = N.node, D = k(B, m, v), L = k(B, S, _);
        if (N.dist < D && N.dist < L && f(v, B, A) && f(S, B, A)) return B;
      }
      P = F.pop(), P && (P = P.node);
    }
    return null;
  }
  function i(p, m) {
    return p.dist - m.dist;
  }
  function a(p, m, v) {
    if (c(p, v) || c(m, v)) return 0;
    var S = E(p[0], p[1], m[0], m[1], v.minX, v.minY, v.maxX, v.minY);
    if (S === 0) return 0;
    var _ = E(p[0], p[1], m[0], m[1], v.minX, v.minY, v.minX, v.maxY);
    if (_ === 0) return 0;
    var y = E(p[0], p[1], m[0], m[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (y === 0) return 0;
    var A = E(p[0], p[1], m[0], m[1], v.minX, v.maxY, v.maxX, v.maxY);
    return A === 0 ? 0 : Math.min(S, _, y, A);
  }
  function c(p, m) {
    return p[0] >= m.minX && p[0] <= m.maxX && p[1] >= m.minY && p[1] <= m.maxY;
  }
  function f(p, m, v) {
    for (var S = Math.min(p[0], m[0]), _ = Math.min(p[1], m[1]), y = Math.max(p[0], m[0]), A = Math.max(p[1], m[1]), F = v.search({ minX: S, minY: _, maxX: y, maxY: A }), P = 0; P < F.length; P++)
      if (h(F[P].p, F[P].next.p, p, m)) return !1;
    return !0;
  }
  function l(p, m, v) {
    return n(p[0], p[1], m[0], m[1], v[0], v[1]);
  }
  function h(p, m, v, S) {
    return p !== S && m !== v && l(p, m, v) > 0 != l(p, m, S) > 0 && l(v, S, p) > 0 != l(v, S, m) > 0;
  }
  function d(p) {
    var m = p.p, v = p.next.p;
    return p.minX = Math.min(m[0], v[0]), p.minY = Math.min(m[1], v[1]), p.maxX = Math.max(m[0], v[0]), p.maxY = Math.max(m[1], v[1]), p;
  }
  function u(p) {
    for (var m = p[0], v = p[0], S = p[0], _ = p[0], y = 0; y < p.length; y++) {
      var A = p[y];
      A[0] < m[0] && (m = A), A[0] > S[0] && (S = A), A[1] < v[1] && (v = A), A[1] > _[1] && (_ = A);
    }
    var F = [m, v, S, _], P = F.slice();
    for (y = 0; y < p.length; y++)
      e(p[y], F) || P.push(p[y]);
    return x(P);
  }
  function w(p, m) {
    var v = {
      p,
      prev: null,
      next: null,
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0
    };
    return m ? (v.next = m.next, v.prev = m, m.next.prev = v, m.next = v) : (v.prev = v, v.next = v), v;
  }
  function g(p, m) {
    var v = p[0] - m[0], S = p[1] - m[1];
    return v * v + S * S;
  }
  function k(p, m, v) {
    var S = m[0], _ = m[1], y = v[0] - S, A = v[1] - _;
    if (y !== 0 || A !== 0) {
      var F = ((p[0] - S) * y + (p[1] - _) * A) / (y * y + A * A);
      F > 1 ? (S = v[0], _ = v[1]) : F > 0 && (S += y * F, _ += A * F);
    }
    return y = p[0] - S, A = p[1] - _, y * y + A * A;
  }
  function E(p, m, v, S, _, y, A, F) {
    var P = v - p, Y = S - m, I = A - _, O = F - y, N = p - _, B = m - y, D = P * P + Y * Y, L = P * I + Y * O, M = I * I + O * O, T = P * N + Y * B, $ = I * N + O * B, C = D * M - L * L, z, X, j, q, K = C, J = C;
    C === 0 ? (X = 0, K = 1, q = $, J = M) : (X = L * $ - M * T, q = D * $ - L * T, X < 0 ? (X = 0, q = $, J = M) : X > K && (X = K, q = $ + L, J = M)), q < 0 ? (q = 0, -T < 0 ? X = 0 : -T > D ? X = K : (X = -T, K = D)) : q > J && (q = J, -T + L < 0 ? X = 0 : -T + L > D ? X = K : (X = -T + L, K = D)), z = X === 0 ? 0 : X / K, j = q === 0 ? 0 : q / J;
    var H = (1 - z) * p + z * v, Q = (1 - z) * m + z * S, tt = (1 - j) * _ + j * A, W = (1 - j) * y + j * F, st = tt - H, R = W - Q;
    return st * st + R * R;
  }
  function b(p, m) {
    return p[0] === m[0] ? p[1] - m[1] : p[0] - m[0];
  }
  function x(p) {
    p.sort(b);
    for (var m = [], v = 0; v < p.length; v++) {
      for (; m.length >= 2 && l(m[m.length - 2], m[m.length - 1], p[v]) <= 0; )
        m.pop();
      m.push(p[v]);
    }
    for (var S = [], _ = p.length - 1; _ >= 0; _--) {
      for (; S.length >= 2 && l(S[S.length - 2], S[S.length - 1], p[_]) <= 0; )
        S.pop();
      S.push(p[_]);
    }
    return S.pop(), m.pop(), m.concat(S);
  }
  return _e.exports;
}
var $r = Cr();
const Vr = /* @__PURE__ */ _r($r);
function qn(r, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (mn(r, (s) => {
    e.push([s[0], s[1]]);
  }), !e.length)
    return null;
  const n = Vr(e, t.concavity);
  return n.length > 3 ? ve([n], t.properties) : null;
}
const Un = Math.pow(2, -52), Ae = new Uint32Array(512);
class Ye {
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
  static from(t, e = qr, n = Ur) {
    const s = t.length, o = new Float64Array(s * 2);
    for (let i = 0; i < s; i++) {
      const a = t[i];
      o[2 * i] = e(a), o[2 * i + 1] = n(a);
    }
    return new Ye(o);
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
    const n = Math.max(2 * e - 5, 0);
    this._triangles = new Uint32Array(n * 3), this._halfedges = new Int32Array(n * 3), this._hashSize = Math.ceil(Math.sqrt(e)), this._hullPrev = new Uint32Array(e), this._hullNext = new Uint32Array(e), this._hullTri = new Uint32Array(e), this._hullHash = new Int32Array(this._hashSize), this._ids = new Uint32Array(e), this._dists = new Float64Array(e), this.trianglesLen = 0, this._cx = 0, this._cy = 0, this._hullStart = 0, this.hull = this._triangles, this.triangles = this._triangles, this.halfedges = this._halfedges, this.update();
  }
  /**
   * Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
   * Useful for iterative relaxation algorithms such as Lloyd's.
   */
  update() {
    const { coords: t, _hullPrev: e, _hullNext: n, _hullTri: s, _hullHash: o } = this, i = t.length >> 1;
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, l = -1 / 0;
    for (let y = 0; y < i; y++) {
      const A = t[2 * y], F = t[2 * y + 1];
      A < a && (a = A), F < c && (c = F), A > f && (f = A), F > l && (l = F), this._ids[y] = y;
    }
    const h = (a + f) / 2, d = (c + l) / 2;
    let u = 0, w = 0, g = 0;
    for (let y = 0, A = 1 / 0; y < i; y++) {
      const F = ln(h, d, t[2 * y], t[2 * y + 1]);
      F < A && (u = y, A = F);
    }
    const k = t[2 * u], E = t[2 * u + 1];
    for (let y = 0, A = 1 / 0; y < i; y++) {
      if (y === u) continue;
      const F = ln(k, E, t[2 * y], t[2 * y + 1]);
      F < A && F > 0 && (w = y, A = F);
    }
    let b = t[2 * w], x = t[2 * w + 1], p = 1 / 0;
    for (let y = 0; y < i; y++) {
      if (y === u || y === w) continue;
      const A = zr(k, E, b, x, t[2 * y], t[2 * y + 1]);
      A < p && (g = y, p = A);
    }
    let m = t[2 * g], v = t[2 * g + 1];
    if (p === 1 / 0) {
      for (let F = 0; F < i; F++)
        this._dists[F] = t[2 * F] - t[0] || t[2 * F + 1] - t[1];
      re(this._ids, this._dists, 0, i - 1);
      const y = new Uint32Array(i);
      let A = 0;
      for (let F = 0, P = -1 / 0; F < i; F++) {
        const Y = this._ids[F], I = this._dists[Y];
        I > P && (y[A++] = Y, P = I);
      }
      this.hull = y.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(k, E, b, x, m, v) < 0) {
      const y = w, A = b, F = x;
      w = g, b = m, x = v, g = y, m = A, v = F;
    }
    const S = Yr(k, E, b, x, m, v);
    this._cx = S.x, this._cy = S.y;
    for (let y = 0; y < i; y++)
      this._dists[y] = ln(t[2 * y], t[2 * y + 1], S.x, S.y);
    re(this._ids, this._dists, 0, i - 1), this._hullStart = u;
    let _ = 3;
    n[u] = e[g] = w, n[w] = e[u] = g, n[g] = e[w] = u, s[u] = 0, s[w] = 1, s[g] = 2, o.fill(-1), o[this._hashKey(k, E)] = u, o[this._hashKey(b, x)] = w, o[this._hashKey(m, v)] = g, this.trianglesLen = 0, this._addTriangle(u, w, g, -1, -1, -1);
    for (let y = 0, A = 0, F = 0; y < this._ids.length; y++) {
      const P = this._ids[y], Y = t[2 * P], I = t[2 * P + 1];
      if (y > 0 && Math.abs(Y - A) <= Un && Math.abs(I - F) <= Un || (A = Y, F = I, P === u || P === w || P === g)) continue;
      let O = 0;
      for (let M = 0, T = this._hashKey(Y, I); M < this._hashSize && (O = o[(T + M) % this._hashSize], !(O !== -1 && O !== n[O])); M++)
        ;
      O = e[O];
      let N = O, B;
      for (; B = n[N], ct(Y, I, t[2 * N], t[2 * N + 1], t[2 * B], t[2 * B + 1]) >= 0; )
        if (N = B, N === O) {
          N = -1;
          break;
        }
      if (N === -1) continue;
      let D = this._addTriangle(N, P, n[N], -1, -1, s[N]);
      s[P] = this._legalize(D + 2), s[N] = D, _++;
      let L = n[N];
      for (; B = n[L], ct(Y, I, t[2 * L], t[2 * L + 1], t[2 * B], t[2 * B + 1]) < 0; )
        D = this._addTriangle(L, P, B, s[P], -1, s[L]), s[P] = this._legalize(D + 2), n[L] = L, _--, L = B;
      if (N === O)
        for (; B = e[N], ct(Y, I, t[2 * B], t[2 * B + 1], t[2 * N], t[2 * N + 1]) < 0; )
          D = this._addTriangle(B, P, N, -1, s[N], s[B]), this._legalize(D + 2), s[B] = D, n[N] = N, _--, N = B;
      this._hullStart = e[P] = N, n[N] = e[L] = P, n[P] = L, o[this._hashKey(Y, I)] = P, o[this._hashKey(t[2 * N], t[2 * N + 1])] = N;
    }
    this.hull = new Uint32Array(_);
    for (let y = 0, A = this._hullStart; y < _; y++)
      this.hull[y] = A, A = n[A];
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
    return Math.floor(Lr(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(t) {
    const { _triangles: e, _halfedges: n, coords: s } = this;
    let o = 0, i = 0;
    for (; ; ) {
      const a = n[t], c = t - t % 3;
      if (i = c + (t + 2) % 3, a === -1) {
        if (o === 0) break;
        t = Ae[--o];
        continue;
      }
      const f = a - a % 3, l = c + (t + 1) % 3, h = f + (a + 2) % 3, d = e[i], u = e[t], w = e[l], g = e[h];
      if (Xr(
        s[2 * d],
        s[2 * d + 1],
        s[2 * u],
        s[2 * u + 1],
        s[2 * w],
        s[2 * w + 1],
        s[2 * g],
        s[2 * g + 1]
      )) {
        e[t] = g, e[a] = d;
        const E = n[h];
        if (E === -1) {
          let x = this._hullStart;
          do {
            if (this._hullTri[x] === h) {
              this._hullTri[x] = t;
              break;
            }
            x = this._hullPrev[x];
          } while (x !== this._hullStart);
        }
        this._link(t, E), this._link(a, n[i]), this._link(i, h);
        const b = f + (a + 1) % 3;
        o < Ae.length && (Ae[o++] = b);
      } else {
        if (o === 0) break;
        t = Ae[--o];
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
  _addTriangle(t, e, n, s, o, i) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = e, this._triangles[a + 2] = n, this._link(a, s), this._link(a + 1, o), this._link(a + 2, i), this.trianglesLen += 3, a;
  }
}
function Lr(r, t) {
  const e = r / (Math.abs(r) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function ln(r, t, e, n) {
  const s = r - e, o = t - n;
  return s * s + o * o;
}
function Xr(r, t, e, n, s, o, i, a) {
  const c = r - i, f = t - a, l = e - i, h = n - a, d = s - i, u = o - a, w = c * c + f * f, g = l * l + h * h, k = d * d + u * u;
  return c * (h * k - g * u) - f * (l * k - g * d) + w * (l * u - h * d) < 0;
}
function zr(r, t, e, n, s, o) {
  const i = e - r, a = n - t, c = s - r, f = o - t, l = i * i + a * a, h = c * c + f * f, d = 0.5 / (i * f - a * c), u = (f * l - a * h) * d, w = (i * h - c * l) * d;
  return u * u + w * w;
}
function Yr(r, t, e, n, s, o) {
  const i = e - r, a = n - t, c = s - r, f = o - t, l = i * i + a * a, h = c * c + f * f, d = 0.5 / (i * f - a * c), u = r + (f * l - a * h) * d, w = t + (i * h - c * l) * d;
  return { x: u, y: w };
}
function re(r, t, e, n) {
  if (n - e <= 20)
    for (let s = e + 1; s <= n; s++) {
      const o = r[s], i = t[o];
      let a = s - 1;
      for (; a >= e && t[r[a]] > i; ) r[a + 1] = r[a--];
      r[a + 1] = o;
    }
  else {
    const s = e + n >> 1;
    let o = e + 1, i = n;
    fe(r, s, o), t[r[e]] > t[r[n]] && fe(r, e, n), t[r[o]] > t[r[n]] && fe(r, o, n), t[r[e]] > t[r[o]] && fe(r, e, o);
    const a = r[o], c = t[a];
    for (; ; ) {
      do
        o++;
      while (t[r[o]] < c);
      do
        i--;
      while (t[r[i]] > c);
      if (i < o) break;
      fe(r, o, i);
    }
    r[e + 1] = r[i], r[i] = a, n - o + 1 >= i - e ? (re(r, t, o, n), re(r, t, e, i - 1)) : (re(r, t, e, i - 1), re(r, t, o, n));
  }
}
function fe(r, t, e) {
  const n = r[t];
  r[t] = r[e], r[e] = n;
}
function qr(r) {
  return r[0];
}
function Ur(r) {
  return r[1];
}
class jr {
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
    const e = Math.floor(t / this.width), n = t % this.width;
    return this.bs[e] |= 1 << n, this;
  }
  /**
   * Delete a number from the set.
   *
   * @param idx The number to delete. Must be 0 <= idx < len.
   */
  delete(t) {
    const e = Math.floor(t / this.width), n = t % this.width;
    return this.bs[e] &= ~(1 << n), this;
  }
  /**
   * Add or delete a number in the set, depending on the second argument.
   *
   * @param idx The number to add or delete. Must be 0 <= idx < len.
   * @param val If true, add the number, otherwise delete.
   */
  set(t, e) {
    const n = Math.floor(t / this.width), o = 1 << t % this.width;
    return this.bs[n] ^= (-Number(e) ^ this.bs[n]) & o, e;
  }
  /**
   * Whether the number is in the set.
   *
   * @param idx The number to test. Must be 0 <= idx < len.
   */
  has(t) {
    const e = Math.floor(t / this.width), n = t % this.width;
    return (this.bs[e] & 1 << n) !== 0;
  }
  /**
   * Iterate over the numbers that are in the set.
   */
  forEach(t) {
    const e = this.bs.length;
    for (let n = 0; n < e; n++) {
      let s = 0;
      for (; this.bs[n] && s < this.width; )
        this.bs[n] & 1 << s && t(n * this.width + s), s++;
    }
    return this;
  }
}
class jn extends jr {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Ot(r) {
  return r % 3 === 2 ? r - 2 : r + 1;
}
function It(r) {
  return r % 3 === 0 ? r + 2 : r - 1;
}
function Pe(r, t, e, n, s, o, i, a) {
  const c = ct(r, t, s, o, i, a), f = ct(e, n, s, o, i, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const l = ct(s, o, r, t, e, n), h = ct(i, a, r, t, e, n);
  return l > 0 && h > 0 || l < 0 && h < 0 ? !1 : c === 0 && f === 0 && l === 0 && h === 0 ? !(Math.max(s, i) < Math.min(r, e) || Math.max(r, e) < Math.min(s, i) || Math.max(o, a) < Math.min(t, n) || Math.max(t, n) < Math.min(o, a)) : !0;
}
class Gr {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class Qt extends Gr {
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
    const n = 2 ** 32 - 1, s = t.coords.length >> 1, o = t.triangles.length;
    this.vertMap = new Uint32Array(s).fill(n), this.flips = new jn(o), this.consd = new jn(o);
    for (let i = 0; i < o; i++) {
      const a = t.triangles[i];
      this.vertMap[a] === n && this.updateVert(i);
    }
    e && this.constrainAll(e);
  }
  /** 現在の三角網と制約の状態を控える（三角網の配列は複製する）。 */
  snapshot() {
    const { coords: t, hull: e, triangles: n, halfedges: s } = this.del;
    return {
      coords: t,
      hull: e,
      triangles: Uint32Array.from(n),
      halfedges: Int32Array.from(s),
      vertMap: this.vertMap.slice(),
      flips: this.flips.copyBits(),
      consd: this.consd.copyBits(),
      cleaned: this.cleaned
    };
  }
  /** {@link snapshot} で控えた状態を、新しい配列に複製して復元する（控えは何度でも使える）。 */
  static restore(t) {
    const e = new Qt({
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
    const { triangles: n, halfedges: s } = this.del;
    this.assertVertex(t, t, e), this.assertVertex(e, t, e), this.assertInTriangulation(t, t, e), this.assertInTriangulation(e, t, e);
    const o = this.vertMap[t], i = this.maxConstrainSteps();
    let a = 0, c = o;
    do {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const h = n[c], d = Ot(c);
      if (h === e)
        return this.protect(c);
      const u = It(c), w = n[u];
      if (w === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, w, h)) {
        c = u;
        break;
      }
      c = s[d];
    } while (c !== -1 && c !== o);
    let f = c, l = -1;
    for (; c !== -1; ) {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const h = s[c], d = It(c), u = It(h), w = Ot(h);
      if (h === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(c))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, e, n[c]) || this.isCollinear(t, e, n[h]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        n[c],
        n[h],
        n[d],
        n[u]
      )) {
        if (l === -1 && (l = c), n[u] === e) {
          if (c === l)
            throw new Error("Infinite loop: non-convex quadrilateral");
          c = l, l = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          n[u],
          n[h]
        ))
          c = u;
        else if (this.intersectSegments(
          t,
          e,
          n[w],
          n[u]
        ))
          c = w;
        else if (l === c)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(c), this.intersectSegments(
        t,
        e,
        n[d],
        n[u]
      ) && (l === -1 && (l = d), l === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      n[u] === e ? (f = u, c = l, l = -1) : this.intersectSegments(
        t,
        e,
        n[w],
        n[u]
      ) && (c = w);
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
  assertInTriangulation(t, e, n) {
    if (this.vertMap[t] >= this.del.triangles.length)
      throw new Error(
        `Invalid edge [${e}, ${n}]: vertex ${t} is not part of the triangulation`
      );
  }
  /**
   * Throw unless `vertex` is an id of a point given to Delaunator.
   */
  assertVertex(t, e, n) {
    const s = this.vertMap.length;
    if (!Number.isInteger(t) || t < 0 || t >= s)
      throw new Error(
        `Invalid edge [${String(e)}, ${String(n)}]: vertex ids must be integers from 0 to ${s - 1}`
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
    const { halfedges: e } = this.del, n = this.flips, s = this.consd, o = e.length;
    let i, a = !(t && this.cleaned);
    do {
      i = 0;
      for (let c = 0; c < o; c++) {
        if (s.has(c) || !a && !n.has(c))
          continue;
        n.delete(c);
        const f = e[c];
        f !== -1 && (n.delete(f), this.isDelaunay(c) || (this.flipDiagonal(c), i++));
      }
      a = !1;
    } while (t && i > 0);
    return t && (this.cleaned = !0), this;
  }
  /**
   * Call constrainOne on each edge.
   */
  constrainAll(t) {
    const e = t.length;
    for (let n = 0; n < e; n++) {
      const s = t[n];
      this.constrainOne(s[0], s[1]);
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
    const { triangles: n, halfedges: s } = this.del, o = n.length / 3, i = (w, g, k) => {
      const E = t(g), b = t(k);
      return t(w).some((x) => E.includes(x) && b.includes(x));
    }, a = (w) => i(n[w * 3], n[w * 3 + 1], n[w * 3 + 2]), c = (w, g, k, E) => Math.sign(ct(w[g * 2], w[g * 2 + 1], w[k * 2], w[k * 2 + 1], w[E * 2], w[E * 2 + 1])), f = e.map((w) => {
      let g = 0;
      for (let k = 0; k < o; k++) g += c(w, n[k * 3], n[k * 3 + 1], n[k * 3 + 2]);
      return g < 0 ? -1 : 1;
    }), l = (w) => {
      if (this.consd.has(w)) return !1;
      const g = s[w];
      if (g === -1) return !1;
      const k = n[w], E = n[Ot(w)], b = n[It(w)], x = n[It(g)];
      return e.every((p, m) => c(p, b, k, x) === f[m] && c(p, x, E, b) === f[m]);
    };
    let h = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let w = 0; w < o; w++)
        if (a(w))
          for (let g = 0; g < 3; g++) {
            const k = w * 3 + g;
            if (!l(k)) continue;
            const E = s[k], b = n[k], x = n[Ot(k)], p = n[It(k)], m = n[It(E)];
            if (!(i(p, b, m) && i(m, x, p))) {
              this.protect(this.flipDiagonal(k)), h++, d = !0;
              break;
            }
          }
    }
    let u = 0;
    for (let w = 0; w < o; w++) a(w) && u++;
    return { flips: h, remaining: u };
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
    const n = this.vertMap[e], { triangles: s, halfedges: o } = this.del;
    if (!(n < s.length))
      return 1 / 0;
    let i = n, a, c = 0;
    do {
      if (++c > s.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (s[i] === t)
        return i;
      a = Ot(i), i = o[a];
    } while (i !== -1 && i !== n);
    return s[Ot(a)] === t ? -a : 1 / 0;
  }
  /**
   * Mark an edge as constrained, i.e. should not be touched by `delaunify`.
   */
  protect(t) {
    const e = this.del.halfedges[t], n = this.flips, s = this.consd;
    return n.delete(t), s.add(t), e !== -1 ? (n.delete(e), s.add(e), e) : -t;
  }
  /**
   * Mark an edge as flipped unless constrained.
   */
  markFlip(t) {
    const e = this.del.halfedges, n = this.flips;
    if (this.consd.has(t))
      return !1;
    const o = e[t];
    return o !== -1 && (n.add(t), n.add(o)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: e, halfedges: n } = this.del, s = this.flips, o = this.consd, i = n[t], a = It(t), c = Ot(t), f = It(i), l = Ot(i), h = n[a], d = n[f];
    if (o.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], n[t] = d, s.set(t, s.has(f)) || o.set(t, o.has(f)), d !== -1 && (n[d] = t), n[a] = f, e[i] = e[a], n[i] = h, s.set(i, s.has(a)) || o.set(i, o.has(a)), h !== -1 && (n[h] = i), n[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(i), this.markFlip(l), s.add(a), o.delete(a), s.add(f), o.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(i), this.updateVert(l), a;
  }
  /**
   * Whether point p1, p2, and p are collinear.
   */
  isCollinear(t, e, n) {
    const s = this.del.coords;
    return ct(
      s[t * 2],
      s[t * 2 + 1],
      s[e * 2],
      s[e * 2 + 1],
      s[n * 2],
      s[n * 2 + 1]
    ) === 0;
  }
  /**
   * Whether the triangle formed by p1, p2, p3 keeps px outside the circumcircle.
   */
  inCircle(t, e, n, s) {
    const o = this.del.coords;
    return ze(
      o[t * 2],
      o[t * 2 + 1],
      o[e * 2],
      o[e * 2 + 1],
      o[n * 2],
      o[n * 2 + 1],
      o[s * 2],
      o[s * 2 + 1]
    ) < 0;
  }
  /**
   * Whether the triangles sharing edg conform to the Delaunay condition.
   */
  isDelaunay(t) {
    const { triangles: e, halfedges: n } = this.del, s = n[t];
    if (s === -1)
      return !0;
    const o = e[It(t)], i = e[t], a = e[Ot(t)], c = e[It(s)];
    return !this.inCircle(o, i, a, c);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: n } = this.del, s = this.vertMap, o = e[t];
    let i = It(t), a = n[i];
    for (; a !== -1 && a !== t; )
      i = It(a), a = n[i];
    return s[o] = i, i;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, n, s) {
    const o = this.del.coords;
    return t === n || t === s || e === n || e === s ? !1 : Pe(
      o[t * 2],
      o[t * 2 + 1],
      o[e * 2],
      o[e * 2 + 1],
      o[n * 2],
      o[n * 2 + 1],
      o[s * 2],
      o[s * 2 + 1]
    );
  }
  static intersectSegments = Pe;
}
const Gn = 1e12, Wn = 500;
function pe(r) {
  if (!Array.isArray(r)) return !1;
  const [t, e] = r;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= Gn && Math.abs(e) <= Gn;
}
const vn = "pairs of finite numbers with absolute values at most 1e12";
function bn(r, t) {
  const e = Math.max(r, t);
  return e > Wn ? `too many bends (${e} on one side; at most ${Wn})` : void 0;
}
function Ie(r, t, e) {
  return dn(r, t, e).tin;
}
function dn(r, t, e, n, s) {
  if (t || (t = []), typeof r != "object" || r.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const o = r.features.map(
    (g) => g.geometry.coordinates
  );
  for (let g = 0; g < o.length; g++)
    if (!pe(o[g]))
      throw new Error(
        `Invalid point at points.features[${g}]: coordinates must be ${vn}`
      );
  let i = s?.snapshot ? Qt.restore(s.snapshot) : void 0;
  const a = i ? void 0 : Ye.from(o);
  let c = i ? i.del : a, f = 0, l;
  const h = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || n)) {
    if (!i) {
      i = new Qt(c);
      try {
        i.constrainAll(t);
      } catch (E) {
        if (!n?.allowUnusableBoundary) throw E;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      s && (s.snapshot = i.snapshot());
    }
    const g = n ? s?.snapshot ?? i.snapshot() : void 0, k = (E) => {
      const b = Qt.restore(g);
      return b.constrainAll(E), b;
    };
    for (const E of n?.hull ?? [])
      try {
        i.constrainOne(E[0], E[1]), h.push(E);
      } catch {
        i = k(h);
      }
    n?.boundary && (l = Wr(i, n.boundary), l || (i = k(h))), n && ({ remaining: f } = i.forbidGroupTriangles(
      n.groupsOf,
      n.planes
    ), f -= l?.size ?? 0), c = i.del;
  }
  const d = [];
  for (let g = 0; g < c.triangles.length; g += 3)
    l?.has(g / 3) || d.push([c.triangles[g], c.triangles[g + 1], c.triangles[g + 2]]);
  const u = ["a", "b", "c"];
  return { tin: bt(
    d.map((g) => {
      const k = {}, E = g.map((b, x) => {
        const p = r.features[b], m = p.geometry.coordinates, v = [m[0], m[1]];
        return m.length === 3 ? v[2] = m[2] : k[u[x]] = p.properties[e], v;
      });
      return E[3] = E[0], ve([E], k);
    })
  ), remaining: f, hasBoundary: l !== void 0, hull: h };
}
function Wr(r, t) {
  try {
    r.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: n, halfedges: s } = r.del, o = (f) => {
    const l = n[f], h = n[Ot(f)];
    return e.get(l) === h || e.get(h) === l;
  }, i = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const l = Math.floor(f / 3);
    i.has(l) || (i.add(l), a.push(l));
  };
  for (let f = 0; f < s.length; f++)
    s[f] === -1 && !o(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let l = a[f] * 3; l < a[f] * 3 + 3; l++) {
      if (!e.has(n[l])) return;
      s[l] !== -1 && !o(l) && c(s[l]);
    }
  return i;
}
function ee(r) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (r.forEach(([c, f], l) => {
    const h = `${c}:${f}`;
    t.has(h) || (t.add(h), e.push({ i: l, x: c, y: f }));
  }), e.length < 3) return [];
  const n = (c, f, l) => ct(c.x, c.y, f.x, f.y, l.x, l.y), s = [...e].sort((c, f) => c.x - f.x || c.y - f.y), o = (c) => {
    const f = [];
    for (const l of c) {
      for (; f.length >= 2 && n(f[f.length - 2], f[f.length - 1], l) <= 0; ) f.pop();
      f.push(l);
    }
    return f.pop(), f;
  }, i = [...o(s), ...o([...s].reverse())];
  if (i.length < 3) return [];
  const a = [];
  for (let c = 0; c < i.length; c++) {
    const f = i[c], l = i[(c + 1) % i.length], h = l.x - f.x, d = l.y - f.y, u = h * h + d * d, w = e.filter((k) => k !== f && k !== l && n(f, l, k) === 0).map((k) => ({ r: k, t: ((k.x - f.x) * h + (k.y - f.y) * d) / u })).filter(({ t: k }) => k > 0 && k < 1).sort((k, E) => k.t - E.t).map(({ r: k }) => k), g = [f, ...w, l];
    for (let k = 0; k + 1 < g.length; k++) a.push([g[k].i, g[k + 1].i]);
  }
  return a;
}
function he([r, t]) {
  return r < t ? `${r}-${t}` : `${t}-${r}`;
}
function Dt(r, t, e) {
  return te(r, { target: { geom: t, index: e } });
}
function Jt(r) {
  return te(r.properties.target.geom, {
    target: {
      geom: r.geometry.coordinates,
      index: r.properties.target.index
    }
  });
}
function Kn(r, t) {
  const e = r.length, n = t.geometry.coordinates;
  return Array.from({ length: e }, (s, o) => o).map((s) => {
    const o = (s + 1) % e, i = r[s], a = r[o], c = i.geometry.coordinates, f = Math.atan2(
      c[0] - n[0],
      c[1] - n[1]
    ), l = [t, i, a, t].map(
      (u) => u.geometry.coordinates
    ), h = {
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
    }, d = bt([
      ve([l], h)
    ]);
    return [f, d];
  }).reduce(
    (s, o) => (s[0].push(o[0]), s[1].push(o[1]), s),
    [[], []]
  );
}
const yn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Kr(r, t) {
  return t ? r.hasBoundary !== t.hasBoundary ? r.hasBoundary : r.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function Hn(r, t, e) {
  return Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1]));
}
function De(r, t = -1) {
  let e = 0;
  for (const n of r.features) {
    const { a: s, b: o, c: i } = n.properties;
    if (![s, o, i].some(
      ({ index: h }) => typeof h == "string" && h.startsWith("b")
    ))
      continue;
    const [a, c, f] = n.geometry.coordinates[0];
    Hn(a, c, f) * Hn(s.geom, o.geom, i.geom) * t <= 0 && e++;
  }
  return e;
}
function ae(r, t, e) {
  if (r.some(([i, a]) => i === t[0] && a === t[1])) return !1;
  const n = r.map(
    ([i, a]) => Math.atan2(a - t[1], i - t[0])
  ), s = 2 * Math.PI;
  let o = 0;
  for (let i = 0; i < n.length; i++) {
    const c = (e * (n[(i + 1) % n.length] - n[i]) + s) % s;
    if (!(c > 0 && c < Math.PI)) return !1;
    o += c;
  }
  return Math.abs(o - s) < 1e-6;
}
function Hr(r, t) {
  const e = new Set(
    t.forw.map(({ geometry: s }) => String(s.coordinates))
  ), n = new Set(
    t.bakw.map(({ geometry: s }) => String(s.coordinates))
  );
  return r.filter(({ forw: s, bakw: o }) => {
    const i = String(s), a = String(o);
    return e.has(i) || n.has(a) ? !1 : (e.add(i), n.add(a), !0);
  });
}
function Jn(r, t, e, n, s, o = /* @__PURE__ */ new Set(), i) {
  const { minx: a, maxx: c, miny: f, maxy: l, centroid: h } = r, d = c - a, u = l - f, w = e.forw.length, g = Array.from({ length: w }, () => []);
  let k = 1;
  for (const [S, _] of e.edges)
    S < n && g[S].push(k), g[_].push(k), _ < n && k++;
  const E = (S) => S.slice(0, w).map(({ geometry: _ }) => _.coordinates), b = ee(E(e.forw)), x = {
    forw: b.filter((S) => !o.has(he(S))),
    bakw: ee(E(e.bakw))
  }, p = [0], m = (S) => S >= w ? p : g[S];
  let v;
  for (const S of yn) {
    const _ = i?.get(S) ?? { forwReuse: {} };
    i?.set(S, _);
    const y = _.vertices ?? (_.vertices = Hr(
      t(
        {
          ...r,
          minx: a - S * d,
          maxx: c + S * d,
          miny: f - S * u,
          maxy: l + S * u
        },
        !0
      ),
      e
    ));
    if (s && (y.length < 4 || !y.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = y.map(
      ({ forw: X, bakw: j }, q) => Dt(X, j, `b${q}`)
    ), F = bt([...e.forw, ...A]), P = bt([
      ...e.bakw,
      ...A.map(Jt)
    ]), Y = [F, P].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [j, q]
            }
          }) => [j, q]
        )
      )
    ), O = s !== void 0 || ae(
      y.map((X) => X.forw),
      h.forw,
      -1
    ) && ae(
      y.map((X) => X.bakw),
      h.bakw,
      1
    ) ? y.map((X, j) => [
      w + j,
      w + (j + 1) % y.length
    ]) : void 0, N = { groupsOf: m, planes: Y, boundary: O, allowUnusableBoundary: s !== void 0 }, B = s?.orientation ?? -1, D = dn(
      F,
      e.edges,
      "target",
      { ...N, hull: x.forw },
      _.forwReuse
    ), L = _.geographic ?? (_.geographic = (() => {
      const X = dn(P, e.edges, "target", {
        ...N,
        hull: x.bakw
      });
      return { built: X, flips: De(X.tin, B) };
    })()), M = L.built, T = D.tin, $ = {
      ...M.tin,
      features: [...M.tin.features]
    }, C = De(T, B) + L.flips, z = {
      vertices: y,
      forw: T,
      bakw: $,
      diagnostics: {
        margin: S,
        boundaryTriangleFlips: C,
        remainingForbiddenTriangles: D.remaining + M.remaining
      },
      hasMapBoundary: D.hasBoundary,
      hasBoundary: D.hasBoundary && M.hasBoundary,
      forwHull: { all: b, applied: D.hull }
    };
    if (s) {
      if (s.accept(z)) return z;
      continue;
    }
    if (C === 0 && z.hasBoundary)
      return z;
    Kr(z, v) && (v = z);
  }
  return v;
}
const Qn = 1e-9;
function Jr(r, t) {
  const e = [[], [], [], []], n = [];
  return Object.keys(r).forEach((s) => {
    const o = r[s], i = o.forw, a = o.bakw, c = [
      i[0] - t.forw[0],
      i[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], l = { forw: c, bakw: f };
    if (n.push(l), c[0] === 0 || c[1] === 0)
      return;
    let h = 0;
    c[0] > 0 && (h += 1), c[1] > 0 && (h += 2), e[h].push(l);
  }), { perQuad: e, aggregate: n };
}
function Ps(r) {
  let t = 1 / 0, e = 0, n = 0;
  return r.forEach((s) => {
    const { forw: o, bakw: i } = s, a = Math.hypot(o[0], o[1]), c = Math.hypot(i[0], i[1]);
    if (c === 0) return;
    const f = a / c, l = Math.atan2(o[0], o[1]) - Math.atan2(i[0], i[1]);
    t = Math.min(t, f), e += Math.cos(l), n += Math.sin(l);
  }), isFinite(t) ? [t, Math.atan2(n, e)] : [1, 0];
}
const Qr = 0.6, Zr = 3, ti = 0.5;
function ei(r) {
  let t = 0, e = 0, n = 0, s = 0;
  if (r.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], n += a[0] * a[0] + a[1] * a[1], s += i[0] * i[0] + i[1] * i[1];
  }), !(!(n > 0 && s > 0) || !(Math.hypot(t, e) / Math.sqrt(s * n) >= ti)))
    return [Math.hypot(t, e) / n, Math.atan2(e, t)];
}
function ni(r) {
  const t = (s) => Math.hypot(s.forw[0], s.forw[1]), e = Math.max(...r.map(t)), n = r.filter((s) => t(s) >= Qr * e);
  return ei(n.length >= Zr ? n : r) ?? Ps(r);
}
function si(r, t, e, n) {
  const { perQuad: s, aggregate: o } = Jr(r, t), i = s.every((l) => l.length > 0), a = e === "birdeye" ? i ? s : [o] : [o], c = n === "farLsq" ? ni : Ps, f = a.map((l) => c(l));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function ri(r, t) {
  let e = 0;
  return r[0] > t[0] && (e += 1), r[1] > t[1] && (e += 2), e;
}
function ii(r, t, e) {
  const n = [
    r[0] - t.forw[0],
    r[1] - t.forw[1]
  ], o = Math.sqrt(n[0] ** 2 + n[1] ** 2) / e[0], i = Math.atan2(n[0], n[1]) - e[1];
  return [
    t.bakw[0] + o * Math.sin(i),
    t.bakw[1] - o * Math.cos(i)
  ];
}
function oi(r, t, e, n) {
  const s = t[0] - r[0], o = t[1] - r[1];
  if (Math.abs(s) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = n[0] - e[0], a = n[1] - e[1], c = e[0] - r[0], f = e[1] - r[1], l = s * a - o * i;
  if (Math.abs(l) < 1e-12) return null;
  const h = (c * a - f * i) / l, d = (c * o - f * s) / l;
  return h <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: h, point: [r[0] + h * s, r[1] + h * o] };
}
function ai(r, t, e) {
  const n = e.length;
  let s = -1 / 0, o = null;
  for (let i = 0; i < n; i++) {
    const a = (i + 1) % n, c = oi(
      r,
      t,
      e[i].bakw,
      e[a].bakw
    );
    c && c.t > s && (s = c.t, o = c.point);
  }
  return o;
}
function Ce(r, t) {
  return Math.floor(gn(r, t) / 10) % 36;
}
function gn(r, t) {
  const n = Math.atan2(r[0] - t[0], r[1] - t[1]) * (180 / Math.PI);
  return n < 0 ? n + 360 : n;
}
function Zn(r, t, e, n, s, o) {
  const i = t[0] - r[0], a = t[1] - r[1];
  if (i === 0 && a === 0) return null;
  const c = [];
  if (i !== 0)
    for (const l of [e, n]) {
      const h = (l - r[0]) / i;
      if (h > 0) {
        const d = r[1] + h * a;
        d >= s && d <= o && c.push({ t: h, x: l, y: d });
      }
    }
  if (a !== 0)
    for (const l of [s, o]) {
      const h = (l - r[1]) / a;
      if (h > 0) {
        const d = r[0] + h * i;
        d >= e && d <= n && c.push({ t: h, x: d, y: l });
      }
    }
  if (c.length === 0) return null;
  c.sort((l, h) => l.t - h.t);
  const f = c[0];
  return [f.x, f.y];
}
function ci(r, t, e, n) {
  const s = r[0], o = r[1], i = t[0], a = t[1], c = e[0], f = e[1], l = n[0], h = n[1];
  if (!(Number.isFinite(s) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(l) && Number.isFinite(h)) || s === c || s === l || i === c || i === l || s === i && o === a || c === l && f === h) {
    const T = Er(An([r, t]), An([e, n]));
    return T.features.length > 0 && T.features[0].geometry ? T.features[0].geometry.coordinates : null;
  }
  const d = s > i || s === i && o > a, u = d ? i : s, w = d ? a : o, g = d ? s : i, k = d ? o : a, E = c > l || c === l && f > h, b = E ? l : c, x = E ? h : f, p = E ? c : l, m = E ? f : h;
  let v, S, _, y, A, F, P, Y;
  if (u < b) {
    if (g < b) return null;
    v = b, S = x, _ = p, y = m, A = u, F = w, P = g, Y = k;
  } else {
    if (p < u) return null;
    v = u, S = w, _ = g, y = k, A = b, F = x, P = p, Y = m;
  }
  const I = ct(v, S, _, y, A, F), O = ct(v, S, _, y, P, Y);
  if (I > 0 && O > 0 || I < 0 && O < 0) return null;
  const N = (Y - F) * (_ - v) - (P - A) * (y - S), B = (P - A) * (S - F) - (Y - F) * (v - A), D = (_ - v) * (S - F) - (y - S) * (v - A);
  if (N === 0) return null;
  const L = B / N, M = D / N;
  return L >= 0 && L <= 1 && M >= 0 && M <= 1 ? [v + L * (_ - v), S + L * (y - S)] : null;
}
function ts(r, t, e) {
  const n = r.length, s = new Array(n).fill(1);
  for (const o of t)
    for (let i = 0; i < n; i++) {
      const a = (i + 1) % n, c = ci(
        r[i].bakw,
        r[a].bakw,
        e.bakw,
        o.bakw
      );
      if (c) {
        const f = Math.sqrt(
          Math.pow(o.bakw[0] - e.bakw[0], 2) + Math.pow(o.bakw[1] - e.bakw[1], 2)
        ), l = Math.sqrt(
          Math.pow(c[0] - e.bakw[0], 2) + Math.pow(c[1] - e.bakw[1], 2)
        ), h = f / l;
        h > s[i] && (s[i] = h), h > s[a] && (s[a] = h);
      }
    }
  r.forEach((o, i) => {
    const a = s[i];
    o.bakw = [
      (o.bakw[0] - e.bakw[0]) * a + e.bakw[0],
      (o.bakw[1] - e.bakw[1]) * a + e.bakw[1]
    ];
  });
}
function xn(r, t, e, n, s) {
  const { convexBuf: o, centroid: i, allGcps: a, minx: c, maxx: f, miny: l, maxy: h } = r, d = s ? void 0 : si(o, i, t, n), w = [
    [c, l],
    [f, l],
    [f, h],
    [c, h]
  ].map((_) => ({
    forw: _,
    bakw: s ? s(_) : ii(
      _,
      i,
      d[ri(_, i.forw)]
    )
  }));
  if (w.sort(
    (_, y) => Math.atan2(_.forw[0] - i.forw[0], _.forw[1] - i.forw[1]) - Math.atan2(y.forw[0] - i.forw[0], y.forw[1] - i.forw[1])
  ), s || ts(w, a, i), !e || r.ring?.cornersOnly) return w;
  const g = 4, k = w.map(
    (_) => Math.atan2(_.forw[0] - i.forw[0], _.forw[1] - i.forw[1])
  ), E = w.map(
    (_) => Math.atan2(
      _.bakw[0] - i.bakw[0],
      -(_.bakw[1] - i.bakw[1])
    )
  );
  function b(_) {
    for (let y = 0; y < g; y++) {
      const A = (y + 1) % g, F = k[y], P = y < g - 1 ? k[A] : k[A] + 2 * Math.PI;
      let Y = _;
      for (; Y < F; ) Y += 2 * Math.PI;
      for (; Y >= F + 2 * Math.PI; ) Y -= 2 * Math.PI;
      if (Y >= F && Y < P)
        return { i: y, j: A, frac: (Y - F) / (P - F) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function x(_) {
    const { i: y, j: A, frac: F } = b(_), P = E[y];
    let I = E[A] - P;
    for (; I > Math.PI; ) I -= 2 * Math.PI;
    for (; I < -Math.PI; ) I += 2 * Math.PI;
    return P + F * I;
  }
  const p = new Set(
    w.map(
      (_) => Math.floor(gn(_.forw, i.forw) / 10) % 36
    )
  ), m = a.map((_) => ({
    forw: _.forw,
    bakw: _.bakw,
    angleDeg: gn(_.forw, i.forw),
    forwDist: Math.hypot(_.forw[0] - i.forw[0], _.forw[1] - i.forw[1])
  })), v = [];
  for (let _ = 0; _ < 36; _++) {
    if (p.has(_) || r.ring?.skipBins?.has(_)) continue;
    const y = _ * 10, A = m.filter((M) => {
      if (M.forwDist === 0) return !1;
      const T = ((M.angleDeg - y) % 360 + 360) % 360;
      return T < 10 + Qn || T > 360 - Qn;
    });
    let F = null;
    if (A.length > 0) {
      const M = A.reduce((T, $) => $.forwDist > T.forwDist ? $ : T);
      F = Zn(i.forw, M.forw, c, f, l, h);
    }
    if (!F) {
      const M = (y + 5) % 360 * (Math.PI / 180), T = [
        i.forw[0] + Math.sin(M),
        i.forw[1] + Math.cos(M)
      ];
      F = Zn(i.forw, T, c, f, l, h);
    }
    if (!F) continue;
    const [P, Y] = F, I = 1e-9 * Math.max(f - c, h - l);
    if ([...w, ...v].some(
      (M) => Math.abs(M.forw[0] - P) <= I && Math.abs(M.forw[1] - Y) <= I
    )) continue;
    if (s) {
      v.push({ forw: F, bakw: s(F) });
      continue;
    }
    const O = [F[0] - i.forw[0], F[1] - i.forw[1]], N = Math.atan2(O[0], O[1]), B = x(N), D = [
      i.bakw[0] + Math.sin(B),
      i.bakw[1] - Math.cos(B)
    ], L = ai(i.bakw, D, w);
    L && v.push({ forw: F, bakw: L });
  }
  const S = [...w, ...v];
  return S.sort(
    (_, y) => Math.atan2(_.forw[0] - i.forw[0], _.forw[1] - i.forw[1]) - Math.atan2(y.forw[0] - i.forw[0], y.forw[1] - i.forw[1])
  ), s || ts(S, a, i), S;
}
function Ds(r, t = !1) {
  return xn(r, "plain", t, t ? "farLsq" : "min");
}
function Cs(r, t = !1) {
  return xn(r, "birdeye", t, "min");
}
function $s(r, t) {
  const e = /* @__PURE__ */ new Set();
  return xn(r, "plain", !0, "min", t).filter(({ forw: [n, s] }) => {
    const o = `${n}:${s}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
const es = (r) => typeof r == "string" && r.startsWith("b");
function fi(r, t) {
  const e = (n, s) => {
    for (let o = 0; o < 3; o++) {
      const i = n.g[o], a = n.g[(o + 1) % 3];
      if (s.g.every((c) => n.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(r, t) && !e(t, r);
}
function li(r) {
  const t = r.features.map((a) => {
    const { a: c, b: f, c: l } = a.properties, h = [c.geom, f.geom, l.geom], d = a.geometry.coordinates[0].slice(0, 3), u = h.map(([E]) => E), w = h.map(([, E]) => E), g = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), k = Math.sign(ct(h[0][0], h[0][1], h[1][0], h[1][1], h[2][0], h[2][1]));
    return {
      ids: [c.index, f.index, l.index],
      f: d,
      g: h,
      sign: k,
      ratio: g * k,
      aux: [c.index, f.index, l.index].some(es),
      minx: Math.min(...u),
      maxx: Math.max(...u),
      miny: Math.min(...w),
      maxy: Math.max(...w)
    };
  }), e = t.map((a) => a.ratio), n = e.reduce((a, c) => a + c, 0) < 0 ? -1 : 1, s = /* @__PURE__ */ new Set();
  t.forEach((a, c) => {
    a.aux && (e[c] === 0 || e[c] !== n) && s.add(c);
  });
  const o = t.map((a, c) => c).sort((a, c) => t[a].minx - t[c].minx);
  for (let a = 0; a < o.length; a++) {
    const c = t[o[a]];
    if (c.sign !== 0)
      for (let f = a + 1; f < o.length; f++) {
        const l = t[o[f]];
        if (l.minx >= c.maxx) break;
        l.sign === 0 || l.miny >= c.maxy || c.miny >= l.maxy || !c.aux && !l.aux || fi(c, l) && (s.add(o[a]), s.add(o[f]));
      }
  }
  const i = /* @__PURE__ */ new Map();
  for (const a of s)
    t[a].ids.forEach((c, f) => {
      es(c) && i.set(String(c), t[a].f[f]);
    });
  return [...i.values()];
}
function Xo(r) {
  return Re(r, 1 / 0);
}
const ns = 1e5, hi = 16;
function Re(r, t) {
  return ui(r), new di(r).findSegmentIntersections(t).map(
    (s) => te([s.x, s.y])
  );
}
function ui(r) {
  for (let t = 0, e = r.length; t < e; t++) {
    const n = r[t];
    me(n) || Zt(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${n}`
    );
    for (let s = 0, o = n.length; s < o; s++) {
      const i = n[s];
      (!me(i) || !Number.isFinite(i[0]) || !Number.isFinite(i[1])) && Zt(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${s}`,
        `coordinates=${JSON.stringify(i)}`
      );
    }
  }
}
class di {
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
    const e = [], n = [], s = t.map((o) => {
      const i = o ? o.length : 0;
      for (let a = 0; a < i; a++)
        e.push(o[a][0]), n.push(o[a][1]);
      return i;
    });
    this.initXYData(s, e, n);
  }
  initXYData(t, e, n) {
    const s = t.length;
    this._xx = new Float64Array(e), this._yy = new Float64Array(n), this._nn = new Uint32Array(t), this._zz = null, this._zlimit = 0, this._filteredArcIter = null, this._ii = new Uint32Array(s);
    let o = 0;
    for (let i = 0; i < s; i++)
      this._ii[i] = o, o += t[i];
    (o != this._xx.length || this._xx.length != this._yy.length) && Zt("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new Bi(this._xx, this._yy);
  }
  initBounds() {
    const t = this.calcArcBounds_(this._xx, this._yy, this._nn);
    this._bb = t.bb, this._allBounds = t.bounds;
  }
  /**
   * データの境界を計算
   * @returns バウンディングボックス情報
   */
  calcArcBounds_(t, e, n) {
    const s = n.length, o = new Float64Array(s * 4), i = new we();
    let a = 0, c, f, l;
    for (let h = 0; h < s; h++)
      c = n[h], c > 0 && (f = h * 4, l = Ri(t, e, a, c), o[f++] = l[0], o[f++] = l[1], o[f++] = l[2], o[f] = l[3], a += c, i.mergeBounds(l));
    return {
      bb: o,
      bounds: i
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new we();
  }
  // @cb function(i, j, xx, yy)
  forEachSegment(t) {
    let e = 0;
    for (let n = 0, s = this.size(); n < s; n++)
      e += this.forEachArcSegment(n, t);
    return e;
  }
  size() {
    return this._ii && this._ii.length || 0;
  }
  // @cb function(i, j, xx, yy)
  forEachArcSegment(t, e) {
    const n = t >= 0, s = n ? t : ~t, o = this.getRetainedInterval(), i = this._nn[s], a = n ? 1 : -1;
    let c = n ? this._ii[s] : this._ii[s] + i - 1, f = c, l = 0;
    for (let h = 1; h < i; h++)
      f += a, (o === 0 || this._zz[f] >= o) && (e(c, f, this._xx, this._yy), c = f, l++);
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
    const n = this.forEachSegment(
      (s, o, i, a) => {
        t += Math.abs(i[s] - i[o]), e += Math.abs(a[s] - a[o]);
      }
    );
    return [t / n || 0, e / n || 0];
  }
  /**
   * 交差判定のためのストライプ数を計算
   * 線分の平均長さに基づいて最適な分割数を決定
   */
  calcSegmentIntersectionStripeCount() {
    const t = this.getBounds().height(), e = this.getAvgSegment2()[1];
    let n = 1;
    return e > 0 && t > 0 && (n = Math.ceil(t / e / 20)), n || 1;
  }
  /**
   * 線分の交差を検出
   * ストライプ分割による効率的な判定を実装
   *
   * @param limit - 返す交差点の件数の上限（同じ位置の交差は 1 件に数える）
   * @returns 検出された交差点の配列（同じ位置の重複なし）
   */
  findSegmentIntersections(t = 1 / 0) {
    const e = this.getBounds(), n = e.ymin || 0, s = (e.ymax || 0) - n, o = this.calcSegmentIntersectionStripeCount(), i = new Uint32Array(o), a = o > 1 ? (x) => Math.floor((o - 1) * (x - n) / s) : () => 0, c = o + 1;
    let f;
    this.forEachSegment(
      (x, p, m, v) => {
        let S = a(v[x]);
        const _ = a(v[p]);
        let y = 0;
        for (; i[S] = i[S] + 2, S != _; )
          y++, y > c && Zt(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${_}`
          ), S += _ > S ? 1 : -1;
      }
    );
    const l = this.getUint32Array(mi(i));
    let h = 0;
    const d = [];
    wi(i, (x) => {
      const p = h;
      h += x, d.push(l.subarray(p, h));
    }), vi(i, 0), this.forEachSegment(
      (x, p, m, v) => {
        let S = a(v[x]);
        const _ = a(v[p]);
        let y, A, F = 0;
        for (; y = i[S], i[S] = y + 2, A = d[S], A[y] = x, A[y + 1] = p, S != _; )
          F++, F > c && Zt(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${_}`
          ), S += _ > S ? 1 : -1;
      }
    );
    const u = this.getVertexData(), w = t * hi;
    let g = 0;
    const k = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Map(), b = (x) => {
      g++;
      const p = Ti(x);
      return k.has(p) || (k.add(p), E.set(`${x.x}:${x.y}`, x)), E.size >= t || g >= w;
    };
    if (u.xx && u.yy)
      for (f = 0; f < o && !bi(d[f], u.xx, u.yy, b); f++)
        ;
    return Array.from(E.values());
  }
}
function Zt(...r) {
  const t = r.join(" ");
  throw new Error(t);
}
function me(r) {
  return r ? pi(r) ? !0 : gi(r) ? !1 : r.length === 0 ? !0 : r.length > 0 : !1;
}
function gi(r) {
  return r != null && r.toString === String.prototype.toString;
}
function pi(r) {
  return Array.isArray(r);
}
function mi(r, t) {
  me(r) || Zt("utils.sum() expects an array, received:", r);
  let e = 0, n;
  for (let s = 0, o = r.length; s < o; s++)
    n = r[s], n && (e += n);
  return e;
}
function wi(r, t, e) {
  if (!me(r))
    throw new Error(`#forEach() takes an array-like argument. ${r}`);
  for (let n = 0, s = r.length; n < s; n++)
    t.call(e, r[n], n);
}
function vi(r, t) {
  for (let e = 0, n = r.length; e < n; e++)
    r[e] = t;
  return r;
}
function bi(r, t, e, n) {
  const s = r.length - 2;
  let o, i, a, c, f, l, h, d, u, w, g, k, E, b, x, p, m;
  for (Ni(t, r), p = 0; p < s; ) {
    for (o = r[p], i = r[p + 1], f = t[o], l = t[i], u = e[o], w = e[i], m = p; m < s && (m += 2, a = r[m], h = t[a], !(l < h)); ) {
      if (g = e[a], c = r[m + 1], d = t[c], k = e[c], u >= g) {
        if (u > k && w > g && w > k) continue;
      } else if (u < k && w < g && w < k) continue;
      if (!(o == a || o == c || i == a || i == c) && (E = yi(
        f,
        u,
        l,
        w,
        h,
        g,
        d,
        k
      ), E && (b = [o, i], x = [a, c], n(rs(E, b, x, t, e)) || E.length == 4 && n(rs(E.slice(2), b, x, t, e)))))
        return !0;
    }
    p += 2;
  }
  return !1;
}
function yi(r, t, e, n, s, o, i, a) {
  const c = xi(r, t, e, n, s, o, i, a);
  let f = null;
  return c && (f = ki(r, t, e, n, s, o, i, a), f ? Ii(r, t, e, n, s, o, i, a) && (f = null) : f = Ai(r, t, e, n, s, o, i, a)), f;
}
function xi(r, t, e, n, s, o, i, a) {
  return ue(r, t, e, n, s, o) * ue(r, t, e, n, i, a) <= 0 && ue(s, o, i, a, r, t) * ue(s, o, i, a, e, n) <= 0;
}
function ue(r, t, e, n, s, o) {
  return Vs(r - s, t - o, e - s, n - o);
}
function Vs(r, t, e, n) {
  return r * n - t * e;
}
function ki(r, t, e, n, s, o, i, a) {
  let c = Ne(r, t, e, n, s, o, i, a), f;
  return c && (f = Si(c[0], c[1], r, t, e, n, s, o, i, a), f == 1 ? c = Ne(e, n, r, t, s, o, i, a) : f == 2 ? c = Ne(s, o, i, a, r, t, e, n) : f == 3 && (c = Ne(i, a, s, o, r, t, e, n))), c && _i(c, r, t, e, n, s, o, i, a), c;
}
function Ne(r, t, e, n, s, o, i, a) {
  const c = Vs(e - r, n - t, i - s, a - o), f = 1e-18;
  let l;
  if (c === 0) return null;
  const h = ue(s, o, i, a, r, t) / c;
  return c <= f && c >= -f ? l = Mi(r, t, e, n, s, o, i, a) : l = [r + h * (e - r), t + h * (n - t)], l;
}
function Mi(r, t, e, n, s, o, i, a) {
  let c = null;
  return !Ct(r, s, i) && !Ct(t, o, a) ? c = [r, t] : !Ct(e, s, i) && !Ct(n, o, a) ? c = [e, n] : !Ct(s, r, e) && !Ct(o, t, n) ? c = [s, o] : !Ct(i, r, e) && !Ct(a, t, n) && (c = [i, a]), c;
}
function Ct(r, t, e) {
  let n;
  return t < e ? n = r < t || r > e : t > e ? n = r > t || r < e : n = r != t, n;
}
function Si(r, t, ...e) {
  let n = -1, s = 1 / 0, o;
  for (let i = 0, a = 0, c = e.length; a < c; i++, a += 2)
    o = Ei(r, t, e[a], e[a + 1]), o < s && (s = o, n = i);
  return n;
}
function Ei(r, t, e, n) {
  const s = r - e, o = t - n;
  return s * s + o * o;
}
function _i(r, t, e, n, s, o, i, a, c) {
  let f = r[0], l = r[1];
  f = Fe(f, t, n), f = Fe(f, o, a), l = Fe(l, e, s), l = Fe(l, i, c), r[0] = f, r[1] = l;
}
function Fe(r, t, e) {
  let n;
  return Ct(r, t, e) && (n = Math.abs(r - t) < Math.abs(r - e) ? t : e, r = n), r;
}
function Ai(r, t, e, n, s, o, i, a) {
  const c = Math.min(r, e, s, i), f = Math.max(r, e, s, i), l = Math.min(t, n, o, a), h = Math.max(t, n, o, a), d = h - l > f - c;
  let u = [];
  return (d ? Ut(t, l, h) : Ut(r, c, f)) && u.push(r, t), (d ? Ut(n, l, h) : Ut(e, c, f)) && u.push(e, n), (d ? Ut(o, l, h) : Ut(s, c, f)) && u.push(s, o), (d ? Ut(a, l, h) : Ut(i, c, f)) && u.push(i, a), (u.length != 2 && u.length != 4 || u.length == 4 && u[0] == u[2] && u[1] == u[3]) && (u = null), u;
}
function Ii(r, t, e, n, s, o, i, a) {
  return r == s && t == o || r == i && t == a || e == s && n == o || e == i && n == a;
}
function Ut(r, t, e) {
  return r > t && r < e;
}
function Ni(r, t) {
  Fi(r, t), Ls(r, t, 0, t.length - 2);
}
function Fi(r, t) {
  for (let e = 0, n = t.length; e < n; e += 2)
    r[t[e]] > r[t[e + 1]] && Oi(t, e, e + 1);
}
function Oi(r, t, e) {
  const n = r[t];
  r[t] = r[e], r[e] = n;
}
function Ls(r, t, e, n) {
  let s = e, o = n, i, a;
  for (; s < n; ) {
    for (i = r[t[e + n >> 2 << 1]]; s <= o; ) {
      for (; r[t[s]] < i; ) s += 2;
      for (; r[t[o]] > i; ) o -= 2;
      s <= o && (a = t[s], t[s] = t[o], t[o] = a, a = t[s + 1], t[s + 1] = t[o + 1], t[o + 1] = a, s += 2, o -= 2);
    }
    if (o - e < 40 ? ss(r, t, e, o) : Ls(r, t, e, o), n - s < 40) {
      ss(r, t, s, n);
      return;
    }
    e = s, o = n;
  }
}
function ss(r, t, e, n) {
  let s, o;
  for (let i = e + 2; i <= n; i += 2) {
    s = t[i], o = t[i + 1];
    let a;
    for (a = i - 2; a >= e && r[s] < r[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = s, t[a + 3] = o;
  }
}
function rs(r, t, e, n, s) {
  const o = r[0], i = r[1];
  t = is(o, i, t[0], t[1], n, s), e = is(o, i, e[0], e[1], n, s);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: o, y: i, a, b: c };
}
function is(r, t, e, n, s, o) {
  let i = e < n ? e : n, a = i === e ? n : e;
  return s[i] == r && o[i] == t ? a = i : s[a] == r && o[a] == t && (i = a), [i, a];
}
function Ti(r) {
  return `${r.a.join(",")};${r.b.join(",")}`;
}
class Bi {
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
function Ri(r, t, e, n) {
  let s = e | 0;
  const o = isNaN(n) ? r.length - s : n + s;
  let i, a, c, f, l, h;
  if (o > 0)
    c = l = r[s], f = h = t[s];
  else return [void 0, void 0, void 0, void 0];
  for (s++; s < o; s++)
    i = r[s], a = t[s], i < c && (c = i), i > l && (l = i), a < f && (f = a), a > h && (h = a);
  return [c, f, l, h];
}
class we {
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
    return new we(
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
  setBounds(t, e, n, s) {
    let o, i, a, c;
    if (arguments.length == 1)
      if (me(t)) {
        const f = t;
        o = f[0], i = f[1], a = f[2], c = f[3];
      } else {
        const f = t;
        o = f.xmin, i = f.ymin, a = f.xmax, c = f.ymax;
      }
    else
      o = t, i = e, a = n, c = s;
    return this.xmin = o, this.ymin = i, this.xmax = a, this.ymax = c, (o > a || i > c) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...e) {
    let n, s, o, i;
    return t instanceof we ? (n = t.xmin, s = t.ymin, o = t.xmax, i = t.ymax) : e.length == 3 ? (n = t, s = e[0], o = e[1], i = e[2]) : t.length == 4 ? (n = t[0], s = t[1], o = t[2], i = t[3]) : Zt("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(n, s, o, i) : (n < this.xmin && (this.xmin = n), s < this.ymin && (this.ymin = s), o > this.xmax && (this.xmax = o), i > this.ymax && (this.ymax = i)), this;
  }
}
function $e(r) {
  const t = ["a", "b", "c"].map(
    (e) => r.properties[e].index
  );
  return [
    [0, 1],
    [0, 2],
    [1, 2],
    [0, 1, 2]
  ].map(
    (e) => e.map((n) => t[n]).sort().join("-")
  ).sort();
}
function Xs(r, t, e) {
  const n = $e(t.forw), s = $e(t.bakw);
  if (JSON.stringify(n) != JSON.stringify(s))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(
      n
    )}
${JSON.stringify(s)}`;
  for (let o = 0; o < n.length; o++) {
    const i = n[o];
    r[i] || (r[i] = []), r[i].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function os(r, t, e) {
  const n = $e(t.forw), s = $e(t.bakw);
  if (JSON.stringify(n) != JSON.stringify(s))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(n)}
${JSON.stringify(s)}`;
  if (n.forEach((o) => {
    const i = r[o];
    if (!i) return;
    const a = i.filter((c) => c !== t);
    a.length === 0 ? delete r[o] : r[o] = a;
  }), e) {
    const o = (i, a) => {
      !i || !a || (i.features = i.features.filter((c) => c !== a));
    };
    o(e.forw, t.forw), o(e.bakw, t.bakw);
  }
}
function Oe(r, t = 1e-6) {
  const [e, n] = r[0], [s, o] = r[1], [i, a] = r[2];
  return Math.abs((s - e) * (a - n) - (i - e) * (o - n)) < t;
}
function Pi(r, t) {
  const e = /* @__PURE__ */ new Set();
  return r.forEach((n) => {
    if (n.length !== 2) return;
    const s = n.map((o) => `${t?.[o] ?? o}`);
    e.add(s.sort().join("-"));
  }), e;
}
function de(r) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: r.properties[t],
    geom: r.geometry.coordinates[0][e]
  }));
}
const Di = 10;
function Ci(r, t, e, n, s, o) {
  if (!r && !t) return !1;
  const i = r ? 0 : 1, a = 1 - i, c = e[i], f = e[a];
  if (!c || !f) return !1;
  const l = At(f.geom);
  let h = !1, d = !1;
  for (let u = 0; u <= 1; u++) {
    const w = n[u];
    if (!w) continue;
    const g = [String(w.prop.index), String(c.prop.index)].sort().join("-"), k = s[g];
    if (!k || k.length < 2) continue;
    const E = k.find(
      (F) => F.bakw !== o[i].bakw
    );
    if (!E) continue;
    const x = de(E.bakw).find(
      (F) => String(F.prop.index) !== String(w.prop.index) && String(F.prop.index) !== String(c.prop.index)
    );
    if (!x) continue;
    h = !0;
    const p = At(x.geom), m = At(w.geom), v = At(c.geom), S = v[0] - m[0], _ = v[1] - m[1], y = S * (l[1] - m[1]) - _ * (l[0] - m[0]), A = S * (p[1] - m[1]) - _ * (p[0] - m[0]);
    if (y * A > 0) {
      d = !0;
      break;
    }
  }
  return h && !d;
}
function $i(r, t, e, n) {
  if (!r && !t) return !1;
  if (e[0] && e[1] && n[0] && n[1]) {
    const s = n.map((l) => At(l.geom)), o = e.map((l) => At(l.geom)), i = s[1][0] - s[0][0], a = s[1][1] - s[0][1], c = i * (o[0][1] - s[0][1]) - a * (o[0][0] - s[0][0]), f = i * (o[1][1] - s[0][1]) - a * (o[1][0] - s[0][0]);
    return c * f < 0;
  }
  return !1;
}
function Vi(r, t, e, n) {
  const s = Pi(e, n), o = /* @__PURE__ */ new Set();
  let i = !1;
  for (let a = 0; a < Di; a++) {
    let c = !1;
    for (const f of Object.keys(t)) {
      if (o.has(f)) continue;
      o.add(f);
      const l = t[f];
      if (!l || l.length < 2) continue;
      const h = f.split("-");
      if (h.length !== 2 || s.has(f)) continue;
      const d = de(l[0].bakw), u = de(l[1].bakw), w = de(l[0].forw), g = de(l[1].forw), k = h.map(
        (M) => d.find((T) => `${T.prop.index}` === M) || u.find((T) => `${T.prop.index}` === M)
      ), E = h.map(
        (M) => w.find((T) => `${T.prop.index}` === M) || g.find((T) => `${T.prop.index}` === M)
      );
      if (k.some((M) => !M) || E.some((M) => !M))
        continue;
      const b = [d, u].map(
        (M) => M.find((T) => !h.includes(`${T.prop.index}`))
      ), x = [w, g].map(
        (M) => M.find((T) => !h.includes(`${T.prop.index}`))
      );
      if (b.some((M) => !M) || x.some((M) => !M))
        continue;
      const p = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((M) => At(M)), m = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((M) => At(M)), v = l[0].forw.geometry.coordinates[0].slice(0, 3).map((M) => At(M)), S = l[1].forw.geometry.coordinates[0].slice(0, 3).map((M) => At(M)), _ = Oe(p), y = Oe(m), A = Oe(v), F = Oe(S), P = Ci(
        _,
        y,
        b,
        k,
        t,
        l
      ), Y = $i(
        A,
        F,
        b,
        k
      );
      if (!(P || Y || as(
        At(b[0].geom),
        m
      ) || as(
        At(b[1].geom),
        p
      )))
        continue;
      const O = E.map(
        (M) => At(M.geom)
      ), N = x.map(
        (M) => At(M.geom)
      ), B = Li([
        ...O,
        ...N
      ]), D = Xi(B), L = cs(
        O[0],
        O[1],
        N[0]
      ) + cs(
        O[0],
        O[1],
        N[1]
      );
      pn(D, L) && (os(t, l[0], r), os(t, l[1], r), k.forEach((M) => {
        if (!M) return;
        const T = [
          M.geom,
          b[0].geom,
          b[1].geom,
          M.geom
        ], $ = {
          a: M.prop,
          b: b[0].prop,
          c: b[1].prop
        }, C = ve([T], $), z = un(C);
        Xs(t, {
          forw: z,
          bakw: C
        }, r);
      }), c = !0, i = !0);
    }
    if (!c) break;
  }
  return i;
}
function At(r) {
  return [r[0], r[1]];
}
function as(r, t) {
  const [e, n] = t[0], [s, o] = t[1], [i, a] = t[2], c = i - e, f = a - n, l = s - e, h = o - n, d = r[0] - e, u = r[1] - n, w = c * c + f * f, g = c * l + f * h, k = c * d + f * u, E = l * l + h * h, b = l * d + h * u, x = w * E - g * g;
  if (x === 0) return !1;
  const p = 1 / x, m = (E * k - g * b) * p, v = (w * b - g * k) * p, S = 1e-9;
  return m >= -S && v >= -S && m + v <= 1 + S;
}
function Li(r) {
  const t = r.map((i) => i.slice()).filter(
    (i, a, c) => c.findIndex(
      (f) => pn(f[0], i[0]) && pn(f[1], i[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (i, a) => i[0] === a[0] ? i[1] - a[1] : i[0] - a[0]
  ), n = (i, a, c) => (a[0] - i[0]) * (c[1] - i[1]) - (a[1] - i[1]) * (c[0] - i[0]), s = [];
  for (const i of e) {
    for (; s.length >= 2 && n(
      s[s.length - 2],
      s[s.length - 1],
      i
    ) <= 0; )
      s.pop();
    s.push(i);
  }
  const o = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const a = e[i];
    for (; o.length >= 2 && n(
      o[o.length - 2],
      o[o.length - 1],
      a
    ) <= 0; )
      o.pop();
    o.push(a);
  }
  return o.pop(), s.pop(), s.concat(o);
}
function Xi(r) {
  if (r.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < r.length; e++) {
    const [n, s] = r[e], [o, i] = r[(e + 1) % r.length];
    t += n * i - o * s;
  }
  return Math.abs(t) / 2;
}
function cs(r, t, e) {
  return Math.abs(
    (r[0] * (t[1] - e[1]) + t[0] * (e[1] - r[1]) + e[0] * (r[1] - t[1])) / 2
  );
}
function pn(r, t, e = 1e-9) {
  return Math.abs(r - t) <= e;
}
const zi = (r) => typeof r == "string" && r.startsWith("b");
function Yi(r, t) {
  const e = (n, s) => {
    for (let o = 0; o < 3; o++) {
      const i = n.g[o], a = n.g[(o + 1) % 3];
      if (s.g.every((c) => n.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(r, t) && !e(t, r);
}
function qi(r, t, e) {
  if (t.length === 0) return [];
  const n = r.features.map((g) => {
    const { a: k, b: E, c: b } = g.properties, x = [k.geom, E.geom, b.geom], [p, m, v] = g.geometry.coordinates[0], S = x.map(([F]) => F), _ = x.map(([, F]) => F), y = Math.sign(ct(p[0], p[1], m[0], m[1], v[0], v[1])), A = Math.sign(ct(x[0][0], x[0][1], x[1][0], x[1][1], x[2][0], x[2][1]));
    return {
      ids: [k.index, E.index, b.index].map(String),
      g: x,
      sign: A,
      ratio: y * A,
      aux: [k.index, E.index, b.index].some(zi),
      minx: Math.min(...S),
      maxx: Math.max(...S),
      miny: Math.min(..._),
      maxy: Math.max(..._)
    };
  }), s = n.map((g) => g.ratio), o = s.reduce((g, k) => g + k, 0) < 0 ? -1 : 1, i = (g, k) => g < k ? `${g}|${k}` : `${k}|${g}`, a = /* @__PURE__ */ new Map();
  n.forEach((g, k) => {
    for (let E = 0; E < 3; E++) {
      const b = i(g.ids[E], g.ids[(E + 1) % 3]), x = a.get(b);
      x ? x.push(k) : a.set(b, [k]);
    }
  });
  const c = ([g, k]) => i(String(e[g]), String(e[k])), f = /* @__PURE__ */ new Set();
  for (const g of t) for (const k of a.get(c(g)) ?? []) f.add(k);
  const l = (g) => n[g].aux || f.has(g), h = /* @__PURE__ */ new Set();
  n.forEach((g, k) => {
    l(k) && (s[k] === 0 || s[k] !== o) && h.add(k);
  });
  const d = n.map((g, k) => k).sort((g, k) => n[g].minx - n[k].minx);
  for (let g = 0; g < d.length; g++) {
    const k = n[d[g]];
    if (k.sign !== 0)
      for (let E = g + 1; E < d.length; E++) {
        const b = n[d[E]];
        if (b.minx >= k.maxx) break;
        b.sign === 0 || b.miny >= k.maxy || k.miny >= b.maxy || !l(d[g]) && !l(d[E]) || Yi(k, b) && (h.add(d[g]), h.add(d[E]));
      }
  }
  if (h.size === 0) return [];
  const u = t.filter((g) => (a.get(c(g)) ?? []).some((k) => h.has(k)));
  if (u.length > 0) return u;
  const w = /* @__PURE__ */ new Set();
  for (const g of h) for (const k of n[g].ids) k.startsWith("b") || w.add(k);
  return t.filter(
    ([g, k]) => w.has(String(e[g])) || w.has(String(e[k]))
  );
}
const oe = 0, Ve = (r) => r + 1, Vt = 1, Tt = 2, fs = 4, ls = 1e-6, Ui = 0.2, ji = 4, zs = Math.sign(
  ze(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), gt = (r) => [
  r[0],
  r[1]
];
function hs(r) {
  const t = r.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const n = r[e], s = r[(e + 1) % t], o = r[(e + 2) % t];
    if ($t(n, s, o) === 0 && (n[0] - s[0]) * (o[0] - s[0]) + (n[1] - s[1]) * (o[1] - s[1]) > 0)
      return !1;
    for (let i = e + 2; i < t; i++) {
      if (e === 0 && i === t - 1) continue;
      const a = r[i], c = r[(i + 1) % t];
      if (Pe(n[0], n[1], s[0], s[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const us = 2 ** 26;
function at(r, t) {
  return r < t ? r * us + t : t * us + r;
}
const $t = (r, t, e) => Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1])), Te = (r, t, e) => Math.abs((t[0] - r[0]) * (e[1] - r[1]) - (e[0] - r[0]) * (t[1] - r[1]));
class Gi {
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
  repair(t, e, n, s = () => !1) {
    let o = 0;
    const i = this.triangles.length * 4 + 8;
    for (let a = 0; a < i && !s() && this.repairOne(t, e, n); a++)
      o++;
    return o;
  }
  repairOne(t, e, n) {
    const s = /* @__PURE__ */ new Map();
    this.triangles.forEach((o, i) => {
      for (let a = 0; a < 3; a++) {
        const c = at(o[a], o[(a + 1) % 3]), f = s.get(c);
        f ? f.push(i) : s.set(c, [i]);
      }
    });
    for (let o = 0; o < this.triangles.length; o++) {
      const i = this.triangles[o];
      if (t(i))
        for (let a = 0; a < 3; a++) {
          const c = i[a], f = i[(a + 1) % 3], l = i[(a + 2) % 3], h = at(c, f);
          if (n.has(h)) continue;
          const d = s.get(h);
          if (d.length !== 2) continue;
          const u = d[0] === o ? d[1] : d[0], w = this.triangles[u].find((E) => E !== c && E !== f), g = [
            [c, w, l],
            [w, f, l]
          ], k = e([i, this.triangles[u]], g, at(l, w));
          if (k) {
            for (const E of k) n.add(E);
            return this.triangles[o] = g[0], this.triangles[u] = g[1], !0;
          }
        }
    }
    return !1;
  }
}
class qe {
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
  addVertex(t, e, n, s = []) {
    const o = this.nextVertex++;
    return this.vertices.set(o, {
      ref: t,
      forw: gt(e),
      bakw: gt(n),
      groups: s
    }), this.byVertex.set(o, /* @__PURE__ */ new Set()), o;
  }
  /** 三角形を 1 つも持たない頂点を消す。 */
  dropVertex(t) {
    if (this.byVertex.get(t)?.size)
      throw new Error(`頂点 ${t} は三角形の頂点です`);
    this.vertices.delete(t), this.byVertex.delete(t), t === this.nextVertex - 1 && this.nextVertex--;
  }
  addTriangle(t, e, n) {
    const s = this.nextTriangle++, o = [t, e, n];
    this.triangles.set(s, o);
    for (let a = 0; a < 3; a++) {
      this.byVertex.get(o[a]).add(s);
      const c = at(o[a], o[(a + 1) % 3]), f = this.byEdge.get(c);
      f ? f.push(s) : this.byEdge.set(c, [s]);
    }
    this.ok(t, e, n) || this.bad.add(s);
    const i = this.forbiddenGroup(t, e, n);
    return i === oe ? this.forbiddenBoundary++ : i !== void 0 && this.forbiddenEdge++, s;
  }
  removeTriangle(t) {
    const e = this.triangles.get(t);
    this.triangles.delete(t);
    for (let s = 0; s < 3; s++) {
      this.byVertex.get(e[s])?.delete(t);
      const o = at(e[s], e[(s + 1) % 3]), i = this.byEdge.get(o);
      i.length === 1 ? this.byEdge.delete(o) : i.splice(i.indexOf(t), 1);
    }
    this.bad.delete(t);
    const n = this.forbiddenGroup(e[0], e[1], e[2]);
    n === oe ? this.forbiddenBoundary-- : n !== void 0 && this.forbiddenEdge--;
  }
  hasEdge(t, e) {
    return this.byEdge.has(at(t, e));
  }
  flagsOf(t, e) {
    return this.edgeFlags.get(at(t, e)) ?? 0;
  }
  setFlag(t, e, n) {
    const s = at(t, e);
    this.edgeFlags.set(s, (this.edgeFlags.get(s) ?? 0) | n);
  }
  clearFlag(t, e, n) {
    const s = at(t, e), o = (this.edgeFlags.get(s) ?? 0) & ~n;
    o ? this.edgeFlags.set(s, o) : this.edgeFlags.delete(s);
  }
  // ── 判定 ──
  /** 三角形の合格（S1）: 両面の向きの積が σ に等しい。面積 0 は不合格。向きは厳密な述語で取る。 */
  ok(t, e, n, s = this.vertexAt) {
    const o = s(t), i = s(e), a = s(n);
    return $t(o.forw, i.forw, a.forw) * $t(o.bakw, i.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, n, s = this.vertexAt) {
    if (!this.ok(t, e, n, s)) return !1;
    const o = s(t), i = s(e), a = s(n);
    return Te(o.forw, i.forw, a.forw) >= ls && Te(o.bakw, i.bakw, a.bakw) >= ls;
  }
  /** 3 頂点が同じ群に属するなら、その群の番号（禁止制約の違反）。属さなければ undefined。 */
  forbiddenGroup(t, e, n) {
    const s = this.vertices.get(e).groups, o = this.vertices.get(n).groups;
    return this.vertices.get(t).groups.find((i) => s.includes(i) && o.includes(i));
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
    for (const n of t)
      for (const s of this.triangles.get(n))
        for (const o of this.byVertex.get(s)) e.add(o);
    return e;
  }
  /** 三角形の頂点を、紙の面で正の向き（orient2d > 0）に並べ直す。面積 0 なら undefined。 */
  positive(t) {
    const [e, n, s] = this.triangles.get(t), o = $t(
      this.vertices.get(e).forw,
      this.vertices.get(n).forw,
      this.vertices.get(s).forw
    );
    if (o !== 0)
      return o > 0 ? [e, n, s] : [e, s, n];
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
        const c = i[a], f = i[(a + 1) % 3], l = this.byEdge.get(at(c, f));
        if (l.length > 2) return;
        if (!(l.length === 2 && t.has(l[0]) && t.has(l[1]))) {
          if (e.has(c)) return;
          e.set(c, f);
        }
      }
    }
    if (e.size < 3) return;
    const n = e.keys().next().value, s = [n];
    for (let o = e.get(n); o !== n; o = e.get(o)) {
      if (o === void 0 || s.length > e.size) return;
      s.push(o);
    }
    return s.length === e.size ? s : void 0;
  }
  // ── 差し替え ──
  /**
   * 範囲 R の外周の輪を固定して、内側だけを三角形分割し直す（設計書 §5.1）。
   * 失敗したときは、網を変えない。
   *
   * 新しい三角形に okNew でないものがあれば、R' の中の辺の反転で直す（重なりの解消。§5.2）。禁止制約の
   * 三角形が増えたら、違反の三角形の所だけ反転で直し、反転した辺に protect を付ける。それでも残れば
   * "notStrict"・"forbidden" で失敗する。差し替えの後に、輪の辺を上限つきで磨く（§5.3）。
   */
  replace(t, e = {}) {
    const n = (R) => ({
      ok: !1,
      reason: R
    });
    if (!e.unlimited && t.size > this.triangles.size * Ui)
      return n("tooLarge");
    const s = new Set(e.remove ?? []), o = [], i = /* @__PURE__ */ new Set();
    let a = 0;
    for (const R of t) {
      const V = this.positive(R);
      if (!V) return n("notDisk");
      for (let U = 0; U < 3; U++) {
        const nt = V[U], it = V[(U + 1) % 3], ht = this.byEdge.get(at(nt, it));
        if (ht.length > 2) return n("notDisk");
        ht.length === 2 && t.has(ht[0]) && t.has(ht[1]) || ht.length === 1 && (s.has(nt) || s.has(it)) || (ht.length === 1 && a++, o.push([nt, it]), i.add(nt).add(it));
      }
    }
    if (o.length < 3) return n("notDisk");
    const c = new Set(e.add ?? []);
    for (const R of t)
      for (const V of this.triangles.get(R))
        !i.has(V) && !s.has(V) && c.add(V);
    for (const R of s) {
      if (i.has(R)) return n("notDisk");
      for (const V of this.byVertex.get(R))
        if (!t.has(V)) return n("notDisk");
    }
    for (const R of e.move?.keys() ?? [])
      if (!c.has(R)) return n("notDisk");
    const f = (R) => {
      const V = e.move?.get(R), U = this.vertices.get(R);
      return V ? { ...U, ...V } : U;
    }, l = e.outerRing;
    if (l) {
      if (l.some((R) => !c.has(R))) return n("boundary");
      for (const R of ["forw", "bakw"])
        if (!hs(l.map((V) => f(V)[R])))
          return n("boundary");
    }
    const h = [...i, ...c], d = new Map(h.map((R, V) => [R, V])), u = /* @__PURE__ */ new Set(), w = [];
    for (const [R, V] of o)
      u.add(at(R, V)), w.push([d.get(R), d.get(V)]);
    const g = /* @__PURE__ */ new Set();
    if (l)
      for (let R = 0; R < l.length; R++) {
        const V = l[R], U = l[(R + 1) % l.length];
        g.add(at(V, U)), w.push([d.get(V), d.get(U)]);
      }
    const k = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([R, V]) => at(R, V))
    );
    for (const R of t) {
      const V = this.triangles.get(R);
      for (let U = 0; U < 3; U++) {
        const nt = V[U], it = V[(U + 1) % 3], ht = at(nt, it);
        u.has(ht) || (E.add(ht), (this.edgeFlags.get(ht) ?? 0) & (Vt | Tt) && (s.has(nt) || s.has(it) || b.has(ht) || k.set(ht, [nt, it])));
      }
    }
    for (const [R, V] of e.constrain ?? []) {
      if (!d.has(R) || !d.has(V)) return n("constraint");
      const U = at(R, V);
      !u.has(U) && !g.has(U) && k.set(U, [R, V]);
    }
    for (const [R, V] of k.values())
      w.push([d.get(R), d.get(V)]);
    let x;
    const p = [];
    try {
      const R = Ye.from(h.map((nt) => f(nt).forw));
      if (R.triangles.length === 0) return n("constraint");
      let V = new Qt(R, w);
      const U = (e.soft ?? []).filter(
        ([nt, it]) => d.has(nt) && d.has(it) && !u.has(at(nt, it)) && !g.has(at(nt, it)) && !k.has(at(nt, it))
      );
      if (U.length > 0) {
        const nt = V.snapshot();
        for (const it of U)
          try {
            V.constrainOne(d.get(it[0]), d.get(it[1])), p.push([it[0], it[1], it[2]]);
          } catch {
            V = Qt.restore(nt), V.constrainAll(
              p.map(([ht, Nt]) => [
                d.get(ht),
                d.get(Nt)
              ])
            );
          }
      }
      x = V.del;
    } catch {
      return n("constraint");
    }
    const { triangles: m, halfedges: v } = x, S = m.length / 3, _ = (R) => f(h[R]).forw;
    let y = 0, A = 0;
    for (let R = 0; R < S; R++) {
      const V = _(m[R * 3]), U = _(m[R * 3 + 1]), nt = _(m[R * 3 + 2]), it = Te(V, U, nt);
      if (it > A) {
        const ht = $t(V, U, nt);
        ht !== 0 && (A = it, y = ht);
      }
    }
    if (y === 0) return n("count");
    const F = /* @__PURE__ */ new Map();
    for (let R = 0; R < m.length; R++)
      F.set(m[R] * h.length + m[Ot(R)], R);
    const P = /* @__PURE__ */ new Set();
    for (const [R, V] of o) {
      const U = d.get(R), nt = d.get(V), it = F.get(
        y > 0 ? U * h.length + nt : nt * h.length + U
      );
      if (it === void 0) return n("pointOutside");
      P.add(it);
    }
    const Y = (R) => g.size > 0 && g.has(at(h[m[R]], h[m[Ot(R)]])), I = /* @__PURE__ */ new Set(), O = [];
    for (const R of P) {
      const V = Math.floor(R / 3);
      I.has(V) || (I.add(V), O.push(V));
    }
    for (let R = 0; R < O.length; R++)
      for (let V = O[R] * 3; V < O[R] * 3 + 3; V++) {
        if (P.has(V) || Y(V)) continue;
        const U = v[V];
        if (U === -1 || P.has(U)) return n("pointOutside");
        const nt = Math.floor(U / 3);
        I.has(nt) || (I.add(nt), O.push(nt));
      }
    for (const R of P) {
      const V = v[R];
      if (V !== -1 && !P.has(V) && I.has(Math.floor(V / 3)))
        return n("pointOutside");
    }
    for (let R = 0; R < m.length; R++) {
      if (!Y(R) || !I.has(Math.floor(R / 3))) continue;
      const V = v[R];
      if (V !== -1 && I.has(Math.floor(V / 3))) return n("boundary");
    }
    const N = [], B = /* @__PURE__ */ new Set();
    for (const R of I) {
      const V = h[m[R * 3]], U = h[m[R * 3 + 1]], nt = h[m[R * 3 + 2]];
      B.add(V).add(U).add(nt), N.push(y === this.forwSign ? [V, U, nt] : [V, nt, U]);
    }
    for (const R of c) if (!B.has(R)) return n("pointOutside");
    const D = /* @__PURE__ */ new Set();
    for (const [R, V, U] of N)
      D.add(at(R, V)).add(at(V, U)).add(at(U, R));
    for (const R of k.keys())
      if (!D.has(R)) return n("constraint");
    for (const R of g)
      if (!D.has(R)) return n("boundary");
    const L = p.map(([R, V]) => at(R, V)).filter((R) => D.has(R)), M = /* @__PURE__ */ new Set([
      ...u,
      ...g,
      ...k.keys(),
      ...L
    ]), T = new Gi(N), $ = (R) => $t(f(R[0]).forw, f(R[1]).forw, f(R[2]).forw) === this.forwSign && this.okNew(R[0], R[1], R[2], f), C = (R) => this.forbiddenGroup(R[0], R[1], R[2]) !== void 0, z = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : T.repair(
      (R) => !this.okNew(R[0], R[1], R[2], f),
      (R, V) => V.every($) ? [] : void 0,
      M
    );
    if (!z) {
      for (const R of T.triangles) if (!$(R)) return n("notStrict");
    }
    let j = 0;
    for (const R of t) {
      const [V, U, nt] = this.triangles.get(R);
      this.forbiddenGroup(V, U, nt) !== void 0 && j++;
    }
    const q = () => T.triangles.filter(C).length, K = [];
    let J = 0;
    if (q() > j && (J = T.repair(
      C,
      (R, V, U) => {
        if (V.every($) && !(V.filter(C).length >= R.filter(C).length))
          return K.push(U), [U];
      },
      M,
      () => q() <= j
    ), q() > j && !z))
      return n("forbidden");
    N.splice(0, N.length, ...T.triangles);
    for (const [R, V] of e.move ?? []) {
      const U = this.vertices.get(R);
      U.forw = gt(V.forw), U.bakw = gt(V.bakw);
    }
    const H = [...t];
    for (const R of H) this.removeTriangle(R);
    const Q = N.map(([R, V, U]) => this.addTriangle(R, V, U));
    for (const R of E) {
      const V = (this.edgeFlags.get(R) ?? 0) & ~fs;
      V && this.byEdge.has(R) ? this.edgeFlags.set(R, V) : this.edgeFlags.delete(R);
    }
    for (const [R, V] of e.release ?? [])
      !s.has(R) && !s.has(V) && this.clearFlag(R, V, Vt);
    for (const [R, V, U] of e.constrain ?? [])
      U && this.setFlag(R, V, U);
    for (const [R, V, U] of p)
      U && this.hasEdge(R, V) && this.setFlag(R, V, U);
    for (const R of K)
      this.byEdge.has(R) && this.edgeFlags.set(R, (this.edgeFlags.get(R) ?? 0) | fs);
    for (const R of s) this.dropVertex(R);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const tt = new Set(H), W = new Set(Q);
    let st = 0;
    return e.noPolish || (st = this.polish(
      o,
      ji * o.length,
      tt,
      W,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...tt],
      added: [...W],
      soft: p.map(([R, V]) => [R, V]),
      flips: {
        overlap: X,
        forbidden: J,
        polish: st
      }
    };
  }
  /**
   * 辺を共有する 2 つの三角形の対角線を入れ替える。新しい 2 つの三角形が、紙の面で正しい向き（凸な四辺形）で、
   * 両方 okNew で、禁止制約の違反を増やさないときだけ行う。行ったら、四辺形の外周の 4 辺を返す。
   */
  flipEdge(t, e, n, s, o = !1) {
    const i = this.byEdge.get(at(t, e));
    if (!i || i.length !== 2) return;
    const a = this.positive(i[0]);
    if (!a) return;
    const c = a.findIndex(
      (E, b) => (E === t || E === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), f = a[c], l = a[(c + 1) % 3], h = a[(c + 2) % 3], d = this.triangles.get(i[1]).find((E) => E !== t && E !== e), u = [
      [f, d, h],
      [d, l, h]
    ], w = this.vertexAt;
    for (const [E, b, x] of u)
      if ($t(w(E).forw, w(b).forw, w(x).forw) <= 0 || !o && !this.okNew(E, b, x)) return;
    const g = (E) => E.filter(([b, x, p]) => this.forbiddenGroup(b, x, p) !== void 0).length, k = i.map((E) => this.triangles.get(E));
    if (!(g(u) > g(k))) {
      for (const E of [...i])
        this.removeTriangle(E), s?.has(E) ? s.delete(E) : n?.add(E);
      for (const [E, b, x] of u) {
        const p = this.forwSign > 0 ? this.addTriangle(E, b, x) : this.addTriangle(E, x, b);
        s?.add(p);
      }
      return [
        [f, d],
        [d, l],
        [l, h],
        [h, f]
      ];
    }
  }
  /**
   * 磨き（§5.3）: 与えた辺から始めて、制約（required・hull・protect）でなく、外接円の条件を満たさない辺を
   * 反転する。反転したら、四辺形の外周の 4 辺を調べ直す。調べる辺の数の上限で止める（全体を回らない）。
   * 外接円の判定は厳密な不等号（同じ円の上の 4 点では反転しない。往復して止まらなくなるのを防ぐ）。
   *
   * @returns 反転した辺の数
   */
  polish(t, e, n, s, o = !1) {
    const i = [...t];
    let a = 0;
    for (let c = 0; c < i.length && c < e; c++) {
      const [f, l] = i[c], h = at(f, l);
      if ((this.edgeFlags.get(h) ?? 0) !== 0) continue;
      const d = this.byEdge.get(h);
      if (!d || d.length !== 2) continue;
      const u = this.positive(d[0]);
      if (!u) continue;
      const w = this.triangles.get(d[1]).find((p) => p !== f && p !== l), [g, k, E, b] = [...u, w].map((p) => this.vertices.get(p).forw);
      if (ze(g[0], g[1], k[0], k[1], E[0], E[1], b[0], b[1]) * zs <= 0)
        continue;
      const x = this.flipEdge(f, l, n, s, o);
      x && (a++, i.push(...x));
    }
    return a > 0 && this.revision++, a;
  }
  /**
   * 接続を変えずに、頂点の座標だけを変える（地理面だけの移動。設計書 §4.3）。星の三角形の `bad` を
   * 判定し直す。採ってよいかどうか（星の三角形が全部 okNew か）は、呼び出し側が先に確かめる。
   */
  relocate(t, e, n) {
    const s = this.vertices.get(t);
    s.forw = gt(e), s.bakw = gt(n);
    for (const o of this.byVertex.get(t)) {
      const [i, a, c] = this.triangles.get(o);
      this.ok(i, a, c) ? this.bad.delete(o) : this.bad.add(o);
    }
    this.revision++;
  }
  // ── 外周 ──
  /** 網の外周 ∂M（対の無い辺）を、輪の頂点の列で取る。1 本の輪でなければ undefined。 */
  boundaryRing() {
    const t = /* @__PURE__ */ new Map();
    for (const [s, o] of this.byEdge) {
      if (o.length !== 1) continue;
      const i = this.positive(o[0]) ?? this.triangles.get(o[0]);
      for (let a = 0; a < 3; a++) {
        const c = i[a], f = i[(a + 1) % 3];
        if (at(c, f) === s) {
          if (t.has(c)) return;
          t.set(c, f);
        }
      }
    }
    if (t.size < 3) return;
    const e = t.keys().next().value, n = [e];
    for (let s = t.get(e); s !== e; s = t.get(s)) {
      if (s === void 0 || n.length > t.size) return;
      n.push(s);
    }
    return n.length === t.size ? n : void 0;
  }
  /** 外周 ∂M が 1 本の輪で、両面とも単純な多角形か（S2）を計算し直す。 */
  computeBoundarySimple() {
    const t = this.boundaryRing();
    return t ? ["forw", "bakw"].every(
      (e) => hs(t.map((n) => this.vertices.get(n)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new qe(this.sigma, this.forwSign);
    for (const [n, s] of this.vertices)
      e.vertices.set(
        n,
        t ? s : {
          ref: s.ref,
          forw: gt(s.forw),
          bakw: gt(s.bakw),
          groups: [...s.groups]
        }
      );
    for (const [n, s] of this.triangles)
      e.triangles.set(n, s);
    for (const [n, s] of this.byVertex)
      e.byVertex.set(n, new Set(s));
    for (const [n, s] of this.byEdge) e.byEdge.set(n, [...s]);
    for (const [n, s] of this.edgeFlags) e.edgeFlags.set(n, s);
    for (const n of this.bad) e.bad.add(n);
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
    for (const n of [...this.bad]) {
      if (e.has(n) || !this.bad.has(n)) continue;
      const s = /* @__PURE__ */ new Set([n]), o = [n];
      for (let a = 0; a < o.length; a++)
        for (const c of this.triangles.get(o[a]))
          for (const f of this.byVertex.get(c))
            this.bad.has(f) && !s.has(f) && (s.add(f), o.push(f));
      for (const a of s) e.add(a);
      let i = s;
      for (let a = 0; a < t; a++) {
        i = this.grow(i);
        const c = this.replace(i);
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
      let n = !1;
      for (const s of [...this.bad]) {
        const o = this.bad.has(s) ? this.triangles.get(s) : void 0;
        if (o)
          for (let i = 0; i < 3; i++) {
            const a = o[i], c = o[(i + 1) % 3];
            if (!((this.edgeFlags.get(at(a, c)) ?? 0) & Vt) && this.flipEdge(a, c)) {
              this.edgeFlags.delete(at(a, c)), n = !0, t++;
              break;
            }
          }
      }
      if (!n) break;
    }
    return t > 0 && this.revision++, t;
  }
  // ── 全部の数え直し（試験用。製品のコードは呼ばない） ──
  audit() {
    const t = [];
    let e = 0, n = 0, s = 0, o = !0;
    const i = /* @__PURE__ */ new Map();
    for (const [d, [u, w, g]] of this.triangles) {
      this.ok(u, w, g) || t.push(d);
      const k = this.forbiddenGroup(u, w, g);
      k === oe ? e++ : k !== void 0 && n++, s += Te(
        this.vertices.get(u).forw,
        this.vertices.get(w).forw,
        this.vertices.get(g).forw
      ) / 2;
      for (const [E, b] of [
        [u, w],
        [w, g],
        [g, u]
      ]) {
        const x = at(E, b);
        i.set(x, (i.get(x) ?? 0) + 1), this.byEdge.get(x)?.includes(d) || (o = !1), this.byVertex.get(E)?.has(d) || (o = !1);
      }
    }
    let a = 0;
    for (const [d, u] of i)
      u > 2 && a++, this.byEdge.get(d)?.length !== u && (o = !1);
    i.size !== this.byEdge.size && (o = !1);
    let c = 0, f = 0;
    for (const [d, u] of this.byVertex)
      this.vertices.has(d) || (o = !1), u.size === 0 && f++, c += u.size;
    let l = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const u = this.triangles.get(d[0]), w = this.triangles.get(d[1]), g = u.filter((m) => w.includes(m)), k = u.find((m) => !w.includes(m)), E = w.find((m) => !u.includes(m));
      if (g.length !== 2 || k === void 0 || E === void 0) {
        l++;
        continue;
      }
      const [b, x] = g.map((m) => this.vertices.get(m).forw);
      $t(b, x, this.vertices.get(k).forw) * $t(b, x, this.vertices.get(E).forw) !== -1 && l++;
    }
    c !== this.triangles.size * 3 && (o = !1);
    let h = 0;
    for (const [d, u] of this.edgeFlags)
      u & Vt && !this.byEdge.has(d) && h++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((d) => this.bad.has(d)),
      indexMatches: o,
      nonManifoldEdges: a,
      boundarySimple: this.computeBoundarySimple(),
      missingRequired: h,
      forbiddenBoundary: e,
      forbiddenEdge: n,
      forbiddenMatches: e === this.forbiddenBoundary && n === this.forbiddenEdge,
      forwArea: s,
      forwFolds: l,
      orphanVertices: f
    };
  }
}
const ds = (r, t, e) => Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1]));
function gs(r, t, e, n, s) {
  const o = /* @__PURE__ */ new Map();
  for (const u of r) {
    const { index: w, geom: g } = u.properties.target;
    o.set(w, { forw: u.geometry.coordinates, bakw: g });
  }
  let i = 0, a = 0;
  for (const u of t.features) {
    const { a: w, b: g, c: k } = u.properties, [E, b, x] = [w, g, k].map(({ index: m }) => o.get(m));
    if (!E || !b || !x) return;
    const p = ds(E.forw, b.forw, x.forw);
    a += p, i += p * ds(E.bakw, b.bakw, x.bakw);
  }
  if ((i < 0 ? -1 : 1) !== s) return;
  const c = new qe(s, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), h = r.map(() => []);
  let d = 1;
  for (const [u, w] of e)
    u < n && h[u].push(d), h[w].push(d), w < n && d++;
  r.forEach((u, w) => {
    const { index: g, geom: k } = u.properties.target, E = typeof g == "string" && g.startsWith("b"), b = c.addVertex(
      E ? { kind: "boundary", order: f.ring.length } : typeof g == "number" ? { kind: "gcp", id: g } : { kind: "edgeNode", edge: -1, order: w },
      u.geometry.coordinates,
      k,
      E ? [oe] : h[w]
    );
    l.set(g, b), f.indexOf.set(b, g), (E ? f.ring : f.interior).push(b);
  });
  for (const u of t.features) {
    const { a: w, b: g, c: k } = u.properties;
    c.addTriangle(l.get(w.index), l.get(g.index), l.get(k.index));
  }
  for (const [u, w] of e)
    c.setFlag(f.interior[u], f.interior[w], Vt);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Wi(r) {
  return {
    mesh: r.mesh.clone(!0),
    indexOf: new Map(r.indexOf),
    interior: [...r.interior],
    ring: [...r.ring]
  };
}
function Ki(r) {
  const { mesh: t, indexOf: e } = r, n = [];
  for (const s of t.triangles.values()) {
    const [o, i, a] = s.map((c) => t.vertices.get(c));
    n.push({
      type: "Feature",
      properties: {
        a: { geom: o.bakw, index: e.get(s[0]) },
        b: { geom: i.bakw, index: e.get(s[1]) },
        c: { geom: a.bakw, index: e.get(s[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[o.forw, i.forw, a.forw, o.forw]] }
    });
  }
  return { type: "FeatureCollection", features: n };
}
function Ys(r, t) {
  const { mesh: e } = r, n = r.ring.length;
  for (let g = 0; g < n; g++)
    if (e.byEdge.get(at(r.ring[g], r.ring[(g + 1) % n]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const g of r.ring) {
    let k = 0;
    for (const E of e.byVertex.get(g)) {
      const b = e.triangles.get(E);
      for (let x = 0; x < 3; x++) {
        const p = b[x], m = b[(x + 1) % 3];
        (p === g || m === g) && e.byEdge.get(at(p, m)).length === 1 && k++;
      }
    }
    if (k !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const s = new Set(t.extra ?? []);
  for (const g of r.ring)
    for (const k of e.byVertex.get(g)) s.add(k);
  const o = (t.addPoints ?? []).map(({ index: g, forw: k, bakw: E }) => ({
    index: g,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, k, E)
  })), i = t.vertices.map(
    ({ forw: g, bakw: k }, E) => e.addVertex({ kind: "boundary", order: E }, g, k, [oe])
  ), a = [...r.interior, ...o.map(({ vertex: g }) => g)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [g, k] of e.edgeFlags)
    k & Tt && f.push([g, k]);
  for (const [g, k] of f)
    k & ~Tt ? e.edgeFlags.set(g, k & ~Tt) : e.edgeFlags.delete(g);
  const l = [], h = [];
  for (const [g, k] of t.hull) {
    const E = a[g], b = a[k];
    if (E === void 0 || b === void 0 || c.has(E) || c.has(b)) continue;
    l.push([E, b]);
    const x = e.byEdge.get(at(E, b));
    x && !x.every((p) => s.has(p)) ? e.setFlag(E, b, Tt) : h.push([E, b, Tt]);
  }
  const d = e.replace(s, {
    ...t.edit,
    remove: [...r.ring, ...t.edit?.remove ?? []],
    add: [...i, ...o.map(({ vertex: g }) => g), ...t.edit?.add ?? []],
    outerRing: i,
    replacesWholeBoundary: !0,
    soft: h,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!d.ok) {
    for (const g of [...i].reverse()) e.dropVertex(g);
    for (const { vertex: g } of [...o].reverse()) e.dropVertex(g);
    for (const [g, k] of e.edgeFlags)
      k & Tt && (k & ~Tt ? e.edgeFlags.set(g, k & ~Tt) : e.edgeFlags.delete(g));
    for (const [g, k] of f) e.edgeFlags.set(g, (e.edgeFlags.get(g) ?? 0) | k);
    return d;
  }
  for (const g of r.ring) r.indexOf.delete(g);
  i.forEach((g, k) => r.indexOf.set(g, `b${k}`));
  for (const { index: g, vertex: k } of o) r.indexOf.set(k, g);
  r.ring = i, r.interior = a;
  const u = new Map(a.map((g, k) => [g, k])), w = [];
  for (const [g, k] of l)
    e.hasEdge(g, k) && (e.setFlag(g, k, Tt), w.push([u.get(g), u.get(k)]));
  return { ok: !0, applied: w, removed: d.removed, added: d.added };
}
function Hi(r) {
  const { mesh: t } = r;
  let e = 0;
  for (const n of t.bad)
    t.triangles.get(n).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const Ji = 4, ps = 32, Qi = 1, Zi = 0.4, qs = 4, to = 1e-4, Us = 0.25, eo = 0.01, jt = (r, t) => String(r) < String(t) ? `${r}|${t}` : `${t}|${r}`;
function hn(r, t, e) {
  const n = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), s = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = r.features.map((f) => {
    const { a: l, b: h, c: d } = f.properties, [u, w, g] = f.geometry.coordinates[0];
    s.add(jt(l.index, h.index)), s.add(jt(l.index, d.index)), s.add(jt(h.index, d.index));
    const k = Math.sign(ct(u[0], u[1], w[0], w[1], g[0], g[1])) * Math.sign(ct(l.geom[0], l.geom[1], h.geom[0], h.geom[1], d.geom[0], d.geom[1]));
    return k > 0 ? o++ : k < 0 && i++, {
      ids: [String(l.index), String(h.index), String(d.index)],
      paper: [u, w, g],
      geo: [l.geom, h.geom, d.geom],
      sign: k
    };
  }), c = e.filter(([f, l]) => !s.has(jt(n[f].id, n[l].id)));
  return { points: n, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: c };
}
function js(r) {
  return [r.foot[0] + r.height * r.normal[0], r.foot[1] + r.height * r.normal[1]];
}
function no(r, [t, e], { lambda: n = Us, epsilon: s = to } = {}) {
  const { points: o, majority: i } = r, a = o[t], c = o[e], f = o.reduce((N, B) => N + B.paper[0], 0) / o.length, l = o.reduce((N, B) => N + B.paper[1], 0) / o.length, h = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, l));
  if (h === 0) return;
  const d = h * i, u = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], w = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], g = Math.hypot(u[0], u[1]), k = Math.hypot(w[0], w[1]);
  if (!(g > 0 && k > 0)) return;
  const E = [];
  for (const N of o) {
    if (N === a || N === c) continue;
    const B = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], N.geo[0], N.geo[1]);
    if (B * d >= 0) continue;
    const D = ((N.geo[0] - a.geo[0]) * w[0] + (N.geo[1] - a.geo[1]) * w[1]) / (k * k), L = ((N.paper[0] - a.paper[0]) * u[0] + (N.paper[1] - a.paper[1]) * u[1]) / (g * g);
    D > 0 && D < 1 && L > 0 && L < 1 && E.push({ id: N.id, u: D, t: L, d: Math.abs(B) / k });
  }
  const b = E.length > 0;
  b || E.push({ u: 0.5, t: 0.5, d: 0 });
  const x = E.reduce((N, B) => B.d > N.d ? B : N);
  let p = 0;
  for (const N of E)
    p = Math.max(p, N.u <= x.u ? N.d * x.u / N.u : N.d * (1 - x.u) / (1 - N.u));
  p *= 1 + n;
  const m = [-u[1] / g * h, u[0] / g * h], v = [-w[1] / k * d, w[0] / k * d], S = (N) => [
    a.paper[0] + N * u[0] + s * g * m[0],
    a.paper[1] + N * u[1] + s * g * m[1]
  ], _ = (N, B, D, L) => ({
    paper: S(N),
    foot: [a.geo[0] + B * w[0], a.geo[1] + B * w[1]],
    normal: v,
    height: D,
    chord: k,
    protrusion: x.d,
    ...L === void 0 ? {} : { anchor: L }
  }), y = [_(x.t, x.u, p, b ? x.id : void 0)], A = [...E].sort((N, B) => N.u - B.u), F = [{ u: 0, d: 0 }], P = (N, B, D) => (B.u - N.u) * (D.d - N.d) - (B.d - N.d) * (D.u - N.u);
  for (const N of [...A, { u: 1, d: 0 }]) {
    for (; F.length >= 2 && P(F[F.length - 2], F[F.length - 1], N) >= 0; ) F.pop();
    F.push(N);
  }
  const Y = n * x.d, I = [];
  let O = 0;
  for (const N of F.slice(1, -1))
    N.t === void 0 || !(N.t > O) || (O = N.t, I.push(_(N.t, N.u, N.d + Y, b ? N.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && I.length > 1 ? [y, I] : [y]
  };
}
function so(r, t, e, { lambda: n = Us, mu: s = eo, maxIterations: o = qs } = {}) {
  let i = r.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const c = e(i.map(({ ray: h }) => [h.paper, js(h)]));
    if (!c) return;
    let f = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [h, { ray: d }] of i.entries()) {
      const u = `e${t + h}`;
      let w = -1 / 0, g = 1 / 0, k = 0;
      for (const p of c.triangles) {
        const m = p.ids.indexOf(u);
        if (m < 0) continue;
        p.sign !== c.majority && k++;
        const v = p.geo[(m + 1) % 3], S = p.geo[(m + 2) % 3], _ = Math.sign(
          ct(
            p.paper[m][0],
            p.paper[m][1],
            p.paper[(m + 1) % 3][0],
            p.paper[(m + 1) % 3][1],
            p.paper[(m + 2) % 3][0],
            p.paper[(m + 2) % 3][1]
          )
        ), y = ct(d.foot[0], d.foot[1], v[0], v[1], S[0], S[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], S[0], S[1]) - y, F = _ * c.majority;
        if (A === 0) {
          y * F <= 0 && (w = 1 / 0);
          continue;
        }
        const P = -y / A;
        A * F > 0 ? w = Math.max(w, P) : g = Math.min(g, P);
      }
      if (!(w < g)) {
        l.add(h);
        continue;
      }
      const E = Math.min(Math.max(n * Math.max(w, d.protrusion), s * d.chord), (g - w) / 2), b = Math.max(w, 0) + E, x = Math.abs(b - d.height) > 1e-9 * d.chord;
      (k > 0 || x) && (x && (f = !0), d.height = b);
    }
    if (l.size > 0 && (i = i.filter((h, d) => !l.has(d)), f = !0), !f) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function ro(r, t) {
  const e = (i) => typeof i == "string" && i.startsWith("e") && Number(i.slice(1)) >= t ? Number(i.slice(1)) : void 0, n = /* @__PURE__ */ new Set();
  for (const { ids: i } of r.triangles)
    n.add(jt(i[0], i[1])), n.add(jt(i[0], i[2])), n.add(jt(i[1], i[2]));
  const s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [i, a] of r.hullEdges) {
    const c = n.has(jt(r.points[i].id, r.points[a].id));
    for (const f of [i, a]) {
      const l = e(r.points[f].id);
      l !== void 0 && (o.add(l), c || s.add(l));
    }
  }
  for (const i of r.points) {
    const a = e(i.id);
    a !== void 0 && !o.has(a) && s.add(a);
  }
  return s;
}
function io(r, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let n = [], s = [], o = t, i = r.snapshot();
  const a = /* @__PURE__ */ new Set(), c = Qi * r.baseCost;
  e.budget = c;
  const f = r.buildCost();
  let l = 0;
  const h = () => l * Zi + r.buildCost() - f, d = () => h() >= c, u = (b) => {
    if (!d())
      return e.builds++, l++, r.measure(b);
  }, w = (b) => [b.paper, js(b)], g = (b, x, p) => {
    const m = so(
      b.map(({ ray: v }) => v),
      x,
      (v) => u([...n, ...v]),
      { maxIterations: p }
    );
    return m?.rays.map((v, S) => ({ ray: v, edge: b[m.kept[S]].edge }));
  }, k = (b, x) => b.length === x.length && b.every(({ ray: p }, m) => Math.abs(p.height - x[m].ray.height) <= 1e-9 * p.chord), E = (b) => {
    if (b.length === 0 || n.length + b.length > ps) return !1;
    const x = r.edgeBase + n.length;
    let p = g(b, x, 1), m = !1;
    for (; p && p.length > 0 && !d(); ) {
      const v = [...n, ...p.map(({ ray: A }) => w(A))];
      e.builds++;
      const S = r.build(v, Math.max(1, Math.ceil(c - h()))), _ = S ? ro(S.analysis, x) : void 0;
      if (S && _.size === 0)
        return s = s.concat(
          p.map(({ ray: A, edge: F }, P) => ({
            node: x + P,
            kind: "hullEdge",
            edge: F,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), n = v, o = S, i = r.snapshot(), !0;
      if (r.restore(i), S && _.size < p.length) {
        p = p.filter((A, F) => !_.has(x + F));
        continue;
      }
      if (m) return !1;
      m = !0;
      const y = g(p, x, qs);
      if (!y || k(y, p)) return !1;
      p = y;
    }
    return !1;
  };
  for (let b = 1; b <= Ji && !d(); b++) {
    const { analysis: x } = o, p = [];
    for (const v of x.dropped) {
      const S = v.map((y) => x.points[y].paper.join(",")).join("|");
      if (a.has(S) || (a.add(S), n.length + p.length + 1 > ps)) continue;
      const _ = no(x, v);
      _ && p.push(_);
    }
    if (p.length === 0) break;
    e.rounds = b;
    const m = (v, S) => S.map((_) => ({ ray: _, edge: v.edge }));
    if (E(p.flatMap((v) => m(v, v.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const v of p)
      for (const [S, _] of v.variants.entries()) {
        if (d()) break;
        if (E(m(v, _))) {
          e.perEdge++, S > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return r.restore(i), e.cost = h(), { pairs: n, records: s, result: o.result, diagnostics: e };
}
const oo = 256 * Number.EPSILON, Gs = 4, ao = 1e-9;
function co(r) {
  const t = Math.abs(r);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const n = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(n, 1) - 1023 - 52);
}
function fo(r) {
  let t = 0;
  for (const e of r)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function lo(r, t, e = Gs) {
  const n = (o) => {
    let i = 0;
    for (let c = 1; c < o.length; c++)
      i += Math.sqrt(
        Math.pow(o[c][0] - o[c - 1][0], 2) + Math.pow(o[c][1] - o[c - 1][1], 2)
      );
    const a = co(fo(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, s = oo + e * (n(r) + n(t));
  return Math.min(s, ao);
}
function ho(r, t, e) {
  const n = new Int32Array(r.length).fill(-1), s = new Int32Array(t.length).fill(-1), o = r.length - 2, i = t.length - 2;
  if (o < 1 || i < 1) return { illstToMerc: n, mercToIllst: s };
  const a = (m, v) => Math.abs(t[v + 1][3] - r[m + 1][3]) <= e;
  let c = o, f = -1, l = i, h = -1;
  for (let m = 0; m < o; m++)
    for (let v = 0; v < i; v++)
      a(m, v) && (c = Math.min(c, m), f = Math.max(f, m), l = Math.min(l, v), h = Math.max(h, v));
  if (f < 0) return { illstToMerc: n, mercToIllst: s };
  const d = f - c + 1, u = h - l + 1, w = u + 1, g = new Int32Array((d + 1) * w), k = new Float64Array((d + 1) * w), E = new Uint8Array((d + 1) * w), b = (m, v, S, _) => m > S || m === S && v < _;
  for (let m = 1; m <= d; m++)
    for (let v = 1; v <= u; v++) {
      const S = m * w + v, _ = S - w, y = S - 1;
      let A = g[_], F = k[_], P = 0;
      b(g[y], k[y], A, F) && (A = g[y], F = k[y], P = 1);
      const Y = c + m - 1, I = l + v - 1;
      if (a(Y, I)) {
        const O = _ - 1, N = g[O] + 1, B = k[O] + Math.abs(t[I + 1][3] - r[Y + 1][3]);
        b(N, B, A, F) && (A = N, F = B, P = 2);
      }
      g[S] = A, k[S] = F, E[S] = P;
    }
  let x = d, p = u;
  for (; x > 0 && p > 0; ) {
    const m = E[x * w + p];
    if (m === 2) {
      const v = c + x - 1 + 1, S = l + p - 1 + 1;
      n[v] = S, s[S] = v, x--, p--;
    } else m === 0 ? x-- : p--;
  }
  return { illstToMerc: n, mercToIllst: s };
}
function Ws(r, t, e = Gs) {
  const n = bn(r.length - 2, t.length - 2);
  if (n) throw new Error(`interpolateEdgeNodes: ${n}`);
  const s = lo(r, t, e), o = [r, t].map((h) => {
    const d = h.map((w, g, k) => {
      if (g === 0) return 0;
      const E = k[g - 1];
      return Math.sqrt(
        Math.pow(w[0] - E[0], 2) + Math.pow(w[1] - E[1], 2)
      );
    }), u = d.reduce((w, g, k) => k === 0 ? [0] : (w.push(w[k - 1] + g), w), []);
    return u.map((w, g, k) => {
      const E = w / k[k.length - 1];
      return [h[g], d[g], u[g], E];
    });
  }), { illstToMerc: i, mercToIllst: a } = ho(o[0], o[1], s), c = [i, a], f = (h, d) => {
    for (let u = 1; u < d.length - 1; u++)
      if (Math.abs(d[u][3] - h) <= s) return !0;
    return !1;
  }, l = [];
  return o.forEach((h, d) => {
    const u = o[d ? 0 : 1];
    h.forEach((w, g) => {
      if (g === 0 || g === h.length - 1) return;
      const k = w[0], E = w[3], b = c[d][g];
      if (b >= 0) {
        d === 0 && l.push([k, u[b][0], E]);
        return;
      }
      if (!f(E, u))
        for (let x = 0; x < u.length - 1; x++) {
          const p = u[x], m = u[x + 1], v = p[3], S = m[3];
          if (v < E && S > E) {
            const _ = (E - v) / (S - v), y = [
              (m[0][0] - p[0][0]) * _ + p[0][0],
              (m[0][1] - p[0][1]) * _ + p[0][1]
            ];
            l.push(
              d === 0 ? [k, y, E] : [y, k, E]
            );
            return;
          }
        }
    });
  }), l.sort((h, d) => h[2] - d[2]);
}
const uo = 5e-3, go = 0.999, ms = 1e-9, po = (r, t) => {
  const e = Math.atan2(r[0] - t[0], r[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function ws(r, t) {
  const e = Ce(r, t), n = po(r, t) - e * 10;
  return n < ms ? [e, (e + 35) % 36] : n > 10 - ms ? [e, (e + 1) % 36] : [e];
}
function vs(r, t) {
  let e = 0;
  for (let n = 0; n < r.length; n++) {
    const s = r[n], o = r[(n + 1) % r.length], i = Math.sign(ct(s[0], s[1], o[0], o[1], t[0], t[1]));
    if (i === 0) return !1;
    if (e === 0) e = i;
    else if (i !== e) return !1;
  }
  return e !== 0;
}
class kn {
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
    const { mesh: e } = t, n = (l) => e.vertices.get(l);
    this.ring = t.ring.map((l) => n(l).bakw);
    const s = [...t.gcps, ...t.nodeOrder()], o = new Set(t.supplements.map(({ vertex: l }) => l));
    for (const l of s)
      o.has(l) || (this.sum[0] += n(l).forw[0], this.sum[1] += n(l).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const i = (l) => {
      const h = ee(s.map((d) => n(d)[l]));
      for (const [d, u] of h)
        this.hullVertices.add(s[d]), this.hullVertices.add(s[u]);
      return h.map(([d]) => n(s[d])[l]);
    };
    this.hull = { forw: i("forw"), bakw: i("bakw") };
    const a = t.gcps.map((l) => n(l).forw[0]), c = t.gcps.map((l) => n(l).forw[1]);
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
    for (const l of s) {
      const { forw: h } = n(l), d = this.forwDistance(h);
      if (d !== 0)
        for (const u of ws(h, this.centroid.forw))
          d > this.binMax[u] && (this.binMax[u] = d, f[u] = l);
    }
    for (const l of f)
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
    const n = new Set(t.ring);
    return e.every((s) => n.has(s)) ? new kn(t) : null;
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
    const n = t[0] - e[0], s = t[1] - e[1];
    let o = 1 / 0;
    for (let i = 0; i < this.ring.length; i++) {
      const a = this.ring[i], c = this.ring[(i + 1) % this.ring.length], f = c[0] - a[0], l = c[1] - a[1], h = f * s - l * n;
      if (h === 0) continue;
      const d = (f * (a[1] - e[1]) - l * (a[0] - e[0])) / h, u = (n * (a[1] - e[1]) - s * (a[0] - e[0])) / h;
      d > 0 && u >= 0 && u <= 1 && (o = Math.min(o, 1 / d));
    }
    return o;
  }
  /**
   * 編集が、帯を更新しなくてよい条件（C1〜C7）を全部満たすか。満たすなら、編集の後の座標の和と数を返す
   * （編集を当てた後に {@link commit} へ渡す）。満たさなければ undefined。網を動かす前に呼ぶ。
   */
  keeps(t, e) {
    const { box: n } = this;
    let s = this.sum[0], o = this.sum[1], i = this.count;
    for (const c of e) {
      if (c.vertex !== void 0) {
        const f = c.vertex, { forw: l, bakw: h } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(h) < go) || c.gcp && (l[0] === n.minx || l[0] === n.maxx || l[1] === n.miny || l[1] === n.maxy))
          return;
        c.counted && (s -= l[0], o -= l[1], i--);
      }
      if (c.to) {
        const { forw: f, bakw: l } = c.to;
        if (!vs(this.hull.forw, f) || !vs(this.hull.bakw, l) || c.gcp && !(f[0] > n.minx && f[0] < n.maxx && f[1] > n.miny && f[1] < n.maxy))
          return;
        const h = this.forwDistance(f);
        if (h > 0) {
          for (const d of ws(f, this.centroid.forw))
            if (!(h < this.binMax[d])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        c.counted && (s += f[0], o += f[1], i++);
      }
    }
    if (!(i === 0 || !(Math.hypot(
      s / i - this.mean0[0],
      o / i - this.mean0[1]
    ) <= uo * this.diagonal)))
      return { sum: [s, o], count: i };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const bs = (r, t, e) => Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1])), mo = 1024 * 2 ** -51, wo = 1024 * Number.EPSILON;
function vo(r, t) {
  return typeof t != "number" || !Number.isFinite(r) || !Number.isFinite(t) ? !1 : Math.abs(r - t) <= mo + wo * Math.max(Math.abs(r), Math.abs(t));
}
class bo {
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
  bandStats;
  /**
   * 帯（補助頂点・重心）を更新しなくてよいかを判定するための量（設計書 §6.3）。最初に要るときに 1 回だけ作る。
   * 判定できない網（world file 外周・補助頂点の輪が閉じなかった網）では null。
   */
  band() {
    return this.bandStats === void 0 && (this.bandStats = kn.of(this)), this.bandStats;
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
    const e = t.worldFile, n = this.context.yaxisMode === "follow";
    return (s) => {
      const [o, i] = Os(e, s);
      return [o, n ? -i : i];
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
    for (const n of this.ring) {
      const { forw: s, bakw: o } = this.mesh.vertices.get(n), i = t(s);
      (i[0] !== o[0] || i[1] !== o[1]) && e++;
    }
    return e;
  }
  /** 補完点の一覧（compiled の `supplementPairs` に、座標を付けたもの。`Tin#supplementPairs` と同じ形）。 */
  supplementPairs() {
    const t = this.indexTable();
    return this.supplements.map((e) => {
      const { forw: n, bakw: s } = this.mesh.vertices.get(e.vertex);
      return {
        node: Number(t.get(e.vertex).slice(1)),
        kind: e.kind,
        edge: e.edge.map((o) => t.get(o)),
        ...e.anchor === void 0 ? {} : { anchor: t.get(e.anchor) },
        forw: gt(n),
        bakw: gt(s)
      };
    });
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
        (e) => this.ring.map((n) => {
          const s = this.mesh.vertices.get(n)[e];
          return Math.atan2(
            s[0] - t[e][0],
            s[1] - t[e][1]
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
      return e.reduce((s, o) => s + Math.max(o.length, 1), 0);
    let n = 0;
    for (let s = e.length; s < t.length; s++) {
      const o = t[s];
      n += Array.isArray(o) ? Math.max(o.length, 1) : 1;
    }
    return e.forEach((s, o) => {
      const i = t[o];
      if (!Array.isArray(i) || i.length !== s.length) {
        n += Math.max(s.length, 1);
        return;
      }
      s.forEach((a, c) => {
        vo(a, i[c]) || n++;
      });
    }), n;
  }
  /** 対応点と必須エッジ（`setPoints`・`setEdges` に入れる形。座標は内部の座標系）と、その id の並び。 */
  inputs() {
    const t = (n) => this.mesh.vertices.get(n), e = new Map(this.gcps.map((n, s) => [n, s]));
    return {
      points: this.gcps.map((n) => [
        gt(t(n).forw),
        gt(t(n).bakw)
      ]),
      edges: this.edges.map((n) => [
        n.forwNodes.map(gt),
        n.bakwNodes.map(gt),
        [e.get(n.start), e.get(n.end)]
      ]),
      pointIds: this.gcps.map(
        (n) => t(n).ref.id
      ),
      edgeIds: this.edges.map((n) => n.id)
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
    return this.gcps.forEach((e, n) => t.set(e, n)), this.nodeOrder().forEach((e, n) => t.set(e, `e${n}`)), this.ring.forEach((e, n) => t.set(e, `b${n}`)), t;
  }
  /** 網から compiled を書き出す（項目の並びは `Tin#getCompiled` と同じ）。 */
  toCompiled() {
    const { mesh: t, context: e } = this, n = (l) => t.vertices.get(l), s = (l) => [
      gt(n(l).forw),
      gt(n(l).bakw)
    ], o = this.indexTable(), i = {};
    i.version = e.version, i.points = this.gcps.map(s), i.weight_buffer = {};
    const a = this.ring.map(s);
    if (e.outer?.outerTransform === "worldFile")
      i.outerTransform = "worldFile", i.worldFile = e.outer.worldFile, i.vertices_points = a;
    else {
      const l = this.centroid;
      i.centroid_point = [
        gt(l.forw),
        gt(l.bakw)
      ], i.vertices_params = this.verticesParams(), i.vertices_points = a;
    }
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return i.strict_status = f, i.tins_points = [
      [...t.triangles.values()].map(
        (l) => l.map((h) => o.get(h))
      )
    ], !c && f === "strict_error" && e.kinks_points && (i.kinks_points = e.kinks_points), i.yaxisMode = e.yaxisMode, i.vertexMode = e.vertexMode, i.strictMode = e.strictMode, e.bounds ? (i.bounds = e.bounds, i.boundsPolygon = e.boundsPolygon, e.hasXy && (i.xy = e.xy), e.hasWh && (i.wh = e.wh)) : i.wh = e.wh, i.edges = this.edges.map(
      (l) => [
        l.forwNodes.map(gt),
        l.bakwNodes.map(gt),
        [o.get(l.start), o.get(l.end)]
      ]
    ), i.edgeNodes = this.nodeOrder().map(s), this.supplements.length > 0 && (i.supplementPairs = this.supplements.map((l) => ({
      node: Number(o.get(l.vertex).slice(1)),
      kind: l.kind,
      edge: l.edge.map((h) => o.get(h)),
      ...l.anchor === void 0 ? {} : { anchor: o.get(l.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (i.outerTransform = "extrapolate"), i;
  }
}
function ys(r, t, e = {}) {
  if (r.version !== void 0 && r.version < 3)
    return { reason: "v2" };
  if (r.strict_status === "loose" || r.tins_points.length !== 1)
    return { reason: "loose" };
  const n = r.outerTransform, s = n === "worldFile" && r.yaxisMode === "follow" ? 1 : -1, o = r.points, i = r.edgeNodes ?? [], a = r.vertices_points ?? [], c = o.length, f = (m) => {
    if (typeof m == "number") return o[m];
    const v = Number(m.slice(1));
    return m.startsWith("e") ? i[v] : m.startsWith("b") ? a[v] : void 0;
  };
  let l = 0, h = 0;
  for (const m of r.tins_points[0]) {
    const [v, S, _] = m.map(f);
    if (!v || !S || !_) return { reason: "inconsistent" };
    const y = bs(v[0], S[0], _[0]);
    h += y, l += y * bs(v[1], S[1], _[1]);
  }
  if ((l < 0 ? -1 : 1) !== s) return { reason: "orientation" };
  const d = new qe(s, h < 0 ? -1 : 1), u = new bo(d, {
    version: r.version,
    yaxisMode: r.yaxisMode,
    vertexMode: r.vertexMode,
    strictMode: r.strictMode,
    bounds: r.bounds,
    boundsPolygon: r.boundsPolygon,
    xy: r.xy,
    wh: r.wh,
    hasXy: "xy" in r,
    hasWh: "wh" in r,
    outer: n === "worldFile" ? {
      outerTransform: "worldFile",
      worldFile: r.worldFile
    } : n === "extrapolate" ? { outerTransform: "extrapolate" } : void 0,
    strict_status: r.strict_status,
    kinks_points: r.kinks_points
  }), w = /* @__PURE__ */ new Map();
  o.forEach(([m, v], S) => {
    const _ = e.points?.[S] ?? S, y = d.addVertex({ kind: "gcp", id: _ }, m, v);
    u.gcps.push(y), u.pointVertex.set(_, y), w.set(S, y);
  });
  const g = r.edges ?? [];
  if (u.edges = g.map(
    ([m, v, [S, _]], y) => ({
      id: e.edges?.[y] ?? y,
      start: w.get(S),
      end: w.get(_),
      forwNodes: m.map(gt),
      bakwNodes: v.map(gt),
      nodes: []
    })
  ), u.edges.some(({ start: m, end: v }) => m === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const k = /* @__PURE__ */ new Map();
  {
    let m = 0;
    for (const [, v] of t)
      v >= c ? k.has(v - c) || k.set(v - c, m) : m++;
    if (m !== u.edges.length) return { reason: "inconsistent" };
  }
  i.forEach(([m, v], S) => {
    const _ = k.get(S);
    let y;
    if (_ !== void 0) {
      const A = u.edges[_];
      y = d.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        m,
        v,
        [Ve(A.id)]
      ), A.nodes.push(y);
    } else
      y = d.addVertex(
        { kind: "supplement", key: `s${u.nextSupplement++}` },
        m,
        v
      );
    w.set(`e${S}`, y);
  });
  for (const m of u.edges) {
    const v = Ve(m.id);
    d.vertices.get(m.start).groups.push(v), d.vertices.get(m.end).groups.push(v);
  }
  a.forEach(([m, v], S) => {
    const _ = d.addVertex({ kind: "boundary", order: S }, m, v, [
      oe
    ]);
    u.ring.push(_), w.set(`b${S}`, _);
  });
  const E = new Map(
    (r.supplementPairs ?? []).map((m) => [m.node, m])
  );
  for (let m = 0; m < i.length; m++) {
    if (k.has(m)) continue;
    const v = E.get(m), S = v?.edge.map((_) => w.get(_));
    if (!v || !S || S.some((_) => _ === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && w.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    u.supplements.push({
      vertex: w.get(`e${m}`),
      kind: v.kind,
      edge: S,
      ...v.anchor === void 0 ? {} : { anchor: w.get(v.anchor) }
    });
  }
  if (r.centroid_point)
    u.centroid = {
      forw: gt(r.centroid_point[0]),
      bakw: gt(r.centroid_point[1])
    };
  else if (n !== "worldFile") return { reason: "inconsistent" };
  for (const m of r.tins_points[0]) {
    const [v, S, _] = m.map((y) => w.get(y));
    d.addTriangle(v, S, _);
  }
  const b = (m) => m < c ? w.get(m) : w.get(`e${m - c}`);
  for (const [m, v] of t) {
    const S = b(m), _ = b(v);
    if (S === void 0 || _ === void 0) return { reason: "inconsistent" };
    d.setFlag(S, _, Vt);
  }
  const x = [...u.gcps, ...u.nodeOrder()], p = ee(
    x.map((m) => d.vertices.get(m).forw)
  );
  for (const [m, v] of p)
    d.hasEdge(x[m], x[v]) && d.setFlag(x[m], x[v], Tt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: u };
}
const yo = 3, pt = (r) => ({ ok: !1, reason: r }), Ks = { overlap: 0, forbidden: 0, polish: 0 }, xs = (r, t, e) => ct(r[0], r[1], t[0], t[1], e[0], e[1]), Le = (r, t) => r[0] === t[0] && r[1] === t[1];
function Ue(r, t, e) {
  const n = (a) => r.vertices.get(a).forw, s = (a) => {
    const c = r.positive(a);
    return c !== void 0 && c.every((f, l) => xs(n(f), n(c[(l + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= r.triangles.size; a++) {
    const c = r.positive(i);
    if (!c) break;
    let f, l = !1;
    for (let h = 0; h < 3 && f === void 0; h++) {
      const d = c[h], u = c[(h + 1) % 3];
      xs(n(d), n(u), t) >= 0 || (l = !0, f = r.byEdge.get(at(d, u)).find((w) => w !== i));
    }
    if (!l) return { triangle: i, path: o };
    if (f === void 0) break;
    i = f, o.push(i);
  }
  for (const a of r.triangles.keys())
    if (s(a)) return { triangle: a, path: [a] };
}
function Hs(r, t, e) {
  const n = (i) => r.vertices.get(i).forw, s = /* @__PURE__ */ new Set([e]), o = [e];
  for (let i = 0; i < o.length; i++) {
    const a = r.triangles.get(o[i]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((r.edgeFlags.get(f) ?? 0) & (Vt | Tt)))
        for (const l of r.byEdge.get(f)) {
          if (s.has(l)) continue;
          const h = r.positive(l);
          if (!h) continue;
          const [d, u, w] = h.map(n);
          ze(
            d[0],
            d[1],
            u[0],
            u[1],
            w[0],
            w[1],
            t[0],
            t[1]
          ) * zs > 0 && (s.add(l), o.push(l));
        }
    }
  }
  return s;
}
function ks(r, t, e, n) {
  const s = Ue(r, t, n);
  if (!s) return;
  const o = (f) => r.vertices.get(f).forw, i = (f) => {
    const l = r.triangles.get(f);
    for (let h = 0; h < 3; h++) {
      const d = o(l[h]), u = o(l[(h + 1) % 3]);
      if (Pe(t[0], t[1], e[0], e[1], d[0], d[1], u[0], u[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([s.triangle]), c = [s.triangle];
  for (let f = 0; f < c.length; f++) {
    const l = r.triangles.get(c[f]);
    for (let h = 0; h < 3; h++)
      for (const d of r.byEdge.get(at(l[h], l[(h + 1) % 3])))
        a.has(d) || !i(d) || (a.add(d), c.push(d));
  }
  return a;
}
function je(r, t, e) {
  if (e?.force) return () => r.resetBand();
  const n = r.band(), s = n?.keeps(r, t);
  if (!(!n || !s))
    return () => n.commit(s);
}
function Ge(r, t, e, n) {
  let s = t, o;
  for (let i = 0; i <= yo; i++) {
    const a = r.replace(s, e);
    if (a.ok)
      return {
        ok: !0,
        mode: "replaced",
        removed: a.removed,
        added: a.added,
        grown: i,
        size: s.size,
        flips: a.flips,
        vertices: n
      };
    if (o ??= a.reason, a.reason === "tooLarge") break;
    s = r.grow(s);
  }
  return pt(o ?? "notDisk");
}
function We(r, t, e, n) {
  const { mesh: s } = r, o = (p) => e && p === e.vertex ? e : s.vertices.get(p), i = /* @__PURE__ */ new Set(), a = [], c = [], f = [], l = s.triangles.keys().next().value;
  if (l === void 0) return pt("unsupported");
  if (e) {
    const p = s.star(e.vertex);
    if (p.size === 0) return pt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of p) i.add(v);
    const m = s.vertices.get(e.vertex);
    if (!Le(e.forw, m.forw)) {
      const v = Ue(s, e.forw, p.values().next().value);
      if (!v) return pt("pointOutside");
      if (s.triangles.get(v.triangle).some((S) => S !== e.vertex && Le(s.vertices.get(S).forw, e.forw)))
        return pt("duplicate");
      if (!p.has(v.triangle)) {
        for (const S of v.path) i.add(S);
        for (const S of Hs(s, e.forw, v.triangle)) i.add(S);
      }
    }
  }
  if (e) {
    const p = new Set(t.map((m) => m.edge));
    for (const m of r.edges) {
      if (p.has(m) || m.nodes.length > 0 || m.start !== e.vertex && m.end !== e.vertex) continue;
      const v = m.start === e.vertex ? m.end : m.start, S = ks(s, s.vertices.get(v).forw, e.forw, l);
      if (!S) return pt("pointOutside");
      for (const _ of S) i.add(_);
    }
  }
  const h = [];
  for (const p of t) {
    const { edge: m } = p;
    if (!p.fresh) {
      const F = [m.start, ...m.nodes, m.end];
      for (let P = 0; P + 1 < F.length; P++) f.push([F[P], F[P + 1]]);
      if (m.nodes.length === 0)
        for (const P of s.byEdge.get(at(m.start, m.end)) ?? []) i.add(P);
      for (const P of m.nodes) {
        for (const Y of s.byVertex.get(P)) i.add(Y);
        c.push(P), a.push({ vertex: P, gcp: !1, counted: !0 });
      }
    }
    if (p.drop) continue;
    const v = o(m.start), S = o(m.end), _ = p.forwNodes.length > 0 || p.bakwNodes.length > 0, y = _ ? Ws(
      [v.forw, ...p.forwNodes, S.forw],
      [v.bakw, ...p.bakwNodes, S.bakw]
    ).map(([F, P]) => [F, P]) : [];
    if (_ && y.length === 0) return pt("unsupported");
    p.forwNodes = p.forwNodes.map(gt), p.bakwNodes = p.bakwNodes.map(gt), h.push({ spec: p, nodes: y });
    for (const [F, P] of y)
      a.push({ to: { forw: F, bakw: P }, gcp: !1, counted: !0 });
    const A = [v.forw, ...y.map(([F]) => F), S.forw];
    for (let F = 0; F + 1 < A.length; F++) {
      const P = ks(s, A[F], A[F + 1], l);
      if (!P) return pt("pointOutside");
      for (const Y of P) i.add(Y);
    }
  }
  if (f.length > 0) {
    const p = new Set(t.map((v) => v.edge)), m = /* @__PURE__ */ new Set();
    for (const v of r.edges) {
      if (p.has(v)) continue;
      const S = [v.start, ...v.nodes, v.end];
      for (let _ = 0; _ + 1 < S.length; _++) m.add(at(S[_], S[_ + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      m.has(at(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = je(r, a, n);
  if (!d) return pt("unsupported");
  const u = c.map((p) => s.vertices.get(p).ref), w = [], g = [], k = [], E = /* @__PURE__ */ new Map();
  for (const { spec: p, nodes: m } of h) {
    const { edge: v } = p, S = Ve(v.id);
    if (p.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: F } = s.vertices.get(A);
        F.includes(S) || (F.push(S), k.push({ vertex: A, group: S }));
      }
    const _ = m.map(
      ([A, F], P) => s.addVertex({ kind: "edgeNode", edge: v.id, order: P }, A, F, [S])
    );
    w.push(..._), E.set(p, _);
    const y = [v.start, ..._, v.end];
    for (let A = 0; A + 1 < y.length; A++)
      g.push([y[A], y[A + 1], Vt]);
  }
  const b = {
    added: w,
    removed: u,
    moved: e ? [e.vertex] : []
  };
  let x;
  if (i.size === 0)
    if (!g.every(([p, m]) => s.hasEdge(p, m)))
      x = pt("constraint");
    else {
      for (const [p, m] of f) s.clearFlag(p, m, Vt);
      for (const [p, m, v] of g) s.setFlag(p, m, v);
      s.revision++, x = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: Ks, vertices: b };
    }
  else
    x = Ge(
      s,
      i,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: w,
        remove: c,
        release: f,
        constrain: g
      },
      b
    );
  if (!x.ok) {
    for (const p of w) s.dropVertex(p);
    for (const { vertex: p, group: m } of k) {
      const { groups: v } = s.vertices.get(p);
      v.splice(v.indexOf(m), 1);
    }
    return x;
  }
  d();
  for (const p of t) {
    const { edge: m } = p;
    if (p.drop) {
      const v = Ve(m.id);
      for (const S of [m.start, m.end]) {
        const { groups: _ } = s.vertices.get(S), y = _.indexOf(v);
        y !== -1 && _.splice(y, 1);
      }
      m.nodes = [];
      continue;
    }
    m.nodes = E.get(p), m.forwNodes = p.forwNodes, m.bakwNodes = p.bakwNodes;
  }
  return x;
}
function xo(r, t, e, n) {
  const { mesh: s } = r, o = r.pointVertex.get(t);
  if (o === void 0) return pt("unknownPoint");
  const i = s.vertices.get(o), a = gt(e.forw ?? i.forw), c = gt(e.bakw ?? i.bakw), l = r.edges.filter(
    (h) => h.start === o || h.end === o
  ).filter((h) => h.nodes.length > 0).map(
    (h) => ({
      edge: h,
      fresh: !1,
      drop: !1,
      forwNodes: h.forwNodes,
      bakwNodes: h.bakwNodes
    })
  );
  if (l.length === 0 && Le(a, i.forw)) {
    const h = je(
      r,
      [{ vertex: o, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      n
    );
    if (!h) return pt("unsupported");
    const d = s.star(o);
    if (d.size === 0) return pt("unsupported");
    const u = (g) => g === o ? { ...i, bakw: c } : s.vertices.get(g);
    if ([...d].every((g) => {
      const [k, E, b] = s.triangles.get(g);
      return s.okNew(k, E, b, u);
    }))
      return s.relocate(o, a, c), h(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: Ks,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return We(r, l, { vertex: o, forw: a, bakw: c }, n);
}
function ko(r, t, e, n, s, o) {
  const { mesh: i } = r;
  if (r.pointVertex.has(t)) return pt("idInUse");
  const a = i.triangles.keys().next().value;
  if (a === void 0) return pt("unsupported");
  const c = je(
    r,
    [{ to: { forw: e, bakw: n }, gcp: !0, counted: !0 }],
    o
  );
  if (!c) return pt("unsupported");
  const f = Ue(i, e, a);
  if (!f) return pt("pointOutside");
  if (i.triangles.get(f.triangle).some((u) => Le(i.vertices.get(u).forw, e)))
    return pt("duplicate");
  const h = i.addVertex({ kind: "gcp", id: t }, e, n), d = Ge(
    i,
    Hs(i, e, f.triangle),
    { add: [h] },
    { added: [h], removed: [], moved: [] }
  );
  return d.ok ? (c(), r.gcps.splice(s ?? r.gcps.length, 0, h), r.pointVertex.set(t, h), d) : (i.dropVertex(h), d);
}
function Mo(r, t, e) {
  const { mesh: n } = r, s = r.pointVertex.get(t);
  if (s === void 0) return pt("unknownPoint");
  if (r.edges.some((f) => f.start === s || f.end === s) || r.supplements.some(
    (f) => f.edge.includes(s) || f.anchor === s
  ))
    return pt("unsupported");
  const o = je(
    r,
    [{ vertex: s, gcp: !0, counted: !0 }],
    e
  );
  if (!o) return pt("unsupported");
  const i = n.star(s);
  if (i.size === 0) return pt("unsupported");
  const a = n.vertices.get(s).ref, c = Ge(
    n,
    i,
    { remove: [s] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (o(), r.gcps.splice(r.gcps.indexOf(s), 1), r.pointVertex.delete(t)), c;
}
function So(r, t) {
  const { mesh: e } = r, n = r.pointVertex.get(t), s = [];
  if (n === void 0) return s;
  for (const o of [...r.supplements]) {
    if (!o.edge.includes(n) && o.anchor !== n) continue;
    const i = e.star(o.vertex), a = e.vertices.get(o.vertex).ref, c = Ge(
      e,
      i,
      { remove: [o.vertex] },
      { added: [], removed: [a], moved: [] }
    );
    if (s.push(c), !c.ok) break;
    r.supplements.splice(r.supplements.indexOf(o), 1), r.resetBand();
  }
  return s;
}
function Eo(r, t, e, n, s = [], o = [], i, a) {
  if (r.edges.some((d) => d.id === t)) return pt("idInUse");
  const c = r.pointVertex.get(e), f = r.pointVertex.get(n);
  if (c === void 0 || f === void 0 || c === f)
    return pt("unknownPoint");
  const l = {
    id: t,
    start: c,
    end: f,
    forwNodes: s.map(gt),
    bakwNodes: o.map(gt),
    nodes: []
  }, h = We(
    r,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: s, bakwNodes: o }],
    void 0,
    a
  );
  return h.ok && r.edges.splice(i ?? r.edges.length, 0, l), h;
}
function _o(r, t, e) {
  const n = r.edges.find((o) => o.id === t);
  if (!n) return pt("unknownEdge");
  const s = We(
    r,
    [{ edge: n, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return s.ok && r.edges.splice(r.edges.indexOf(n), 1), s;
}
function Ao(r, t, e, n, s) {
  const o = r.edges.find((i) => i.id === t);
  return o ? We(
    r,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: n }],
    void 0,
    s
  ) : pt("unknownEdge");
}
function Io(r, t) {
  const { mesh: e } = r, n = r.worldFileProjection();
  if (!r.centroid && !n) return { ok: !1, reason: "bandNotAnnulus" };
  const s = (C) => e.vertices.get(C), o = new Set(r.supplements.map(({ vertex: C }) => C)), i = [...r.gcps, ...r.nodeOrder()], a = i.filter((C) => !o.has(C));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const C of a)
    c += s(C).forw[0], f += s(C).forw[1];
  const l = [c / a.length, f / a.length], h = e.triangles.keys().next().value, d = h === void 0 ? void 0 : Ue(e, l, h);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [u, w, g] = e.triangles.get(d.triangle).map(s), k = (w.forw[0] - u.forw[0]) * (g.forw[1] - u.forw[1]) - (g.forw[0] - u.forw[0]) * (w.forw[1] - u.forw[1]);
  if (k === 0) return { ok: !1, reason: "bandFailed" };
  const E = ((l[0] - u.forw[0]) * (g.forw[1] - u.forw[1]) - (g.forw[0] - u.forw[0]) * (l[1] - u.forw[1])) / k, b = ((w.forw[0] - u.forw[0]) * (l[1] - u.forw[1]) - (l[0] - u.forw[0]) * (w.forw[1] - u.forw[1])) / k, x = {
    forw: l,
    bakw: [
      u.bakw[0] + E * (w.bakw[0] - u.bakw[0]) + b * (g.bakw[0] - u.bakw[0]),
      u.bakw[1] + E * (w.bakw[1] - u.bakw[1]) + b * (g.bakw[1] - u.bakw[1])
    ]
  }, p = r.centroid?.forw ?? l, m = {};
  for (const C of ["forw", "bakw"])
    for (const [z] of ee(a.map((X) => s(X)[C]))) {
      const X = s(a[z]);
      m[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = r.gcps.map((C) => s(C).forw[0]), S = r.gcps.map((C) => s(C).forw[1]), _ = Math.min(...v), y = Math.max(...v), A = Math.min(...S), F = Math.max(...S), P = {
    convexBuf: m,
    centroid: x,
    allGcps: i.map((C) => ({ forw: s(C).forw, bakw: s(C).bakw })),
    minx: _,
    maxx: y,
    miny: A,
    maxy: F
  }, Y = n ? (C) => $s(C, n) : t === "birdeye" ? Cs : Ds, I = new Set(r.ring.map((C) => Ce(s(C).forw, p))), O = /* @__PURE__ */ new Set();
  for (let C = 0; C < 36; C++) I.has(C) || O.add(C);
  const N = r.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && r.ring.length < 36 ? { skipBins: O } : void 0, B = N ? [N, void 0] : [void 0], D = ee(i.map((C) => s(C).forw)), L = r.ring.map((C) => s(C).ref), M = y - _, T = F - A;
  let $ = "bandFailed";
  for (const C of B) for (const z of yn) {
    const X = Y(
      {
        ...P,
        ...C ? { ring: C } : {},
        minx: _ - z * M,
        maxx: y + z * M,
        miny: A - z * T,
        maxy: F + z * T
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: K }) => K.every(Number.isFinite)) || !n && (!ae(X.map((K) => K.forw), x.forw, -1) || !ae(X.map((K) => K.bakw), x.bakw, 1)))
      continue;
    const j = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: r.ring }, q = Ys(j, { vertices: X, hull: D });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      $ = "bandFailed";
      continue;
    }
    return r.ring = j.ring, n || (r.centroid = x), r.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: L,
      addedVertices: j.ring,
      margin: z
    };
  }
  return { ok: !1, reason: $ };
}
const Xe = (r, t) => t ? [r[0], -1 * r[1]] : r;
function No(r, t, e) {
  const n = r.points.slice(), s = r.pointIds.slice(), o = r.edges.map(
    ([u, w, [g, k]]) => ({ forwNodes: u, bakwNodes: w, start: r.pointIds[g], end: r.pointIds[k] })
  ), i = r.edgeIds.slice(), a = (u) => {
    const w = s.indexOf(u);
    if (w === -1) throw new Error(`applyEdits: 対応点 ${u} がありません`);
    return w;
  }, c = (u) => {
    const w = i.indexOf(u);
    if (w === -1) throw new Error(`applyEdits: 必須エッジ ${u} がありません`);
    return w;
  }, f = (u, w) => {
    if (u === void 0) return w;
    if (!Number.isInteger(u) || u < 0 || u > w)
      throw new Error(`applyEdits: position ${u} が範囲の外です`);
    return u;
  }, l = (...u) => {
    for (const w of u)
      if (!pe(w))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, h = (u, w) => {
    const g = bn(u.length, w.length);
    if (g) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${g}）`);
  };
  for (const u of t)
    switch (u.type) {
      case "addPoint": {
        if (!Number.isInteger(u.id) || s.includes(u.id))
          throw new Error(`applyEdits: 対応点の id ${u.id} は使えません`);
        l(u.forw, u.bakw);
        const w = f(u.position, n.length);
        n.splice(w, 0, [u.forw, Xe(u.bakw, e)]), s.splice(w, 0, u.id);
        break;
      }
      case "removePoint": {
        const w = a(u.id);
        if (o.some((g) => g.start === u.id || g.end === u.id))
          throw new Error(`applyEdits: 対応点 ${u.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        n.splice(w, 1), s.splice(w, 1);
        break;
      }
      case "movePoint": {
        const w = a(u.id);
        u.forw && l(u.forw), u.bakw && l(u.bakw), n[w] = [
          u.forw ?? n[w][0],
          u.bakw ? Xe(u.bakw, e) : n[w][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(u.id) || i.includes(u.id))
          throw new Error(`applyEdits: 必須エッジの id ${u.id} は使えません`);
        if (a(u.start), a(u.end), u.start === u.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        h(u.forwNodes, u.bakwNodes), l(...u.forwNodes, ...u.bakwNodes);
        const w = f(u.position, o.length);
        o.splice(w, 0, { forwNodes: u.forwNodes, bakwNodes: u.bakwNodes, start: u.start, end: u.end }), i.splice(w, 0, u.id);
        break;
      }
      case "removeEdge": {
        const w = c(u.id);
        o.splice(w, 1), i.splice(w, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const w = c(u.id);
        h(u.forwNodes, u.bakwNodes), l(...u.forwNodes, ...u.bakwNodes), o[w] = { ...o[w], forwNodes: u.forwNodes, bakwNodes: u.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${u.type} は扱えません`);
    }
  const d = new Map(s.map((u, w) => [u, w]));
  return {
    points: n,
    pointIds: s,
    edges: o.map((u) => [
      u.forwNodes,
      u.bakwNodes,
      [d.get(u.start), d.get(u.end)]
    ]),
    edgeIds: i
  };
}
const Ms = (r) => r === "duplicate" || r === "unknownPoint" || r === "unknownEdge" || r === "idInUse" ? "unsupported" : r;
function Ss(r, t, e, n, s = !1) {
  const { mesh: o } = r, i = [...o.bad].sort((y, A) => y - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (y) => JSON.stringify(y), l = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = (y, A) => {
    switch (y.type) {
      case "addPoint":
        return ko(r, y.id, y.forw, Xe(y.bakw, e), y.position, A);
      case "removePoint":
        return Mo(r, y.id, A);
      case "movePoint":
        return xo(
          r,
          y.id,
          { forw: y.forw, bakw: y.bakw ? Xe(y.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return Eo(r, y.id, y.start, y.end, y.forwNodes, y.bakwNodes, y.position, A);
      case "removeEdge":
        return _o(r, y.id, A);
      case "replaceEdgeNodes":
        return Ao(r, y.id, y.forwNodes, y.bakwNodes, A);
    }
  };
  let w = s && n !== void 0, g = !1;
  const k = (y) => {
    for (const A of y.removed)
      c.delete(A) || a.add(A);
    for (const A of y.added) c.add(A);
    for (const A of y.vertices.removed) l.set(f(A), A);
    for (const A of y.vertices.added) h.add(A);
    for (const A of y.vertices.moved) d.add(A);
  };
  for (const y of t) {
    let A = u(y);
    if (!A.ok && A.reason === "unsupported" && n && (r.centroid || r.isWorldFile)) {
      if (y.type === "removePoint")
        for (const F of So(r, y.id)) {
          if (!F.ok) return { ok: !1, reason: Ms(F.reason) };
          k(F), g = !0, w = !0;
        }
      A = u(y, { force: !0 }), A.ok && (w = !0);
    }
    if (!A.ok) return { ok: !1, reason: Ms(A.reason) };
    k(A);
  }
  if (w) {
    const y = Io(r, n.vertexMode);
    if (!y.ok) return { ok: !1, reason: y.reason };
    for (const A of y.removed)
      c.delete(A) || a.add(A);
    for (const A of y.added) c.add(A);
    for (const A of y.removedVertices) l.set(f(A), A);
    for (const A of y.addedVertices) h.add(A);
  }
  const E = /* @__PURE__ */ new Map(), b = [];
  for (const y of d) {
    const A = o.vertices.get(y);
    A && !h.has(y) && E.set(f(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const y of h) {
    const A = o.vertices.get(y);
    if (!A) continue;
    const F = f(A.ref), P = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    l.delete(F) ? E.set(F, P) : b.push(P);
  }
  const x = /* @__PURE__ */ new Set();
  for (const y of l.keys())
    E.has(y) && x.add(y);
  for (const y of x) l.delete(y);
  let p;
  const m = (y) => {
    p = p ? [Math.min(p[0], y[0]), Math.min(p[1], y[1]), Math.max(p[2], y[0]), Math.max(p[3], y[1])] : [y[0], y[1], y[0], y[1]];
  }, v = [];
  for (const y of c) {
    const A = o.triangles.get(y);
    if (!A) continue;
    const F = A.map((P) => {
      const Y = o.vertices.get(P);
      return m(Y.forw), Y.ref;
    });
    v.push({ id: y, vertices: F });
  }
  for (const { forw: y } of E.values()) m(y);
  const S = [...o.bad].sort((y, A) => y - A), _ = S.length !== i.length || S.some((y, A) => y !== i[A]);
  return {
    ok: !0,
    refreshed: w,
    patch: {
      strict_status: o.isStrict() ? "strict" : "strict_error",
      // 帯を差し替えたときだけ、重心と補助頂点の扇形の値を入れる
      ...w && r.centroid ? {
        centroid: { forw: [...r.centroid.forw], bakw: [...r.centroid.bakw] },
        verticesParams: r.verticesParams()
      } : {},
      // 補完点の一覧が変わったときだけ入れる
      ...g ? { supplementPairs: r.supplementPairs() } : {},
      ...E.size > 0 ? { movedVertices: [...E.values()] } : {},
      ...l.size > 0 ? { removedVertices: [...l.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ..._ ? { badTriangles: S } : {},
      ...p ? { dirtyBounds: p } : {}
    }
  };
}
const Es = 2.00704, _s = 3.00001, Fo = 12, Oo = 4, As = 1, Is = 4, To = 8, Bo = 24;
function Ro(r) {
  if (r.size === 0) return [];
  if (r.size >= 36) return [[...r].sort((e, n) => e - n)];
  const t = [];
  for (let e = 0; e < 36; e++) {
    if (!r.has(e) || r.has((e + 35) % 36)) continue;
    const n = [e];
    for (let s = (e + 1) % 36; r.has(s); s = (s + 1) % 36) n.push(s);
    t.push(n);
  }
  return t;
}
const Ns = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Po = 32, Fs = 1e-6, Do = 24;
class ot extends En {
  importance;
  priority;
  pointsSet;
  useV2Algorithm;
  /** V3 で補完点を足すか（`Options#supplementPairs`）。 */
  useSupplementPairs;
  supplementRecords = [];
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
  /** 局所の試行で作った三角網（採用したら、地理面の三角網を足して、交差の数え上げで確かめる）。 */
  localTins = /* @__PURE__ */ new WeakSet();
  /** 局所の試行の結果が、今の交差の数え上げと食い違ったので、今の手順だけで組み直している。 */
  localRebuildDisabled = !1;
  lastRebuildDiagnostics;
  /** 直近の `updateTin()` の、試行の内訳（`incrementalRebuild` を入れたときだけ）。 */
  get rebuildDiagnostics() {
    return this.tins ? this.lastRebuildDiagnostics : void 0;
  }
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
    const t = this.mesh, e = t.toCompiled(), n = t.inputs(), { xy: s, wh: o } = this;
    super.setCompiled(e), Object.assign(this, { xy: s, wh: o }), delete this.kinks, this.pointsSet = void 0, this.pointIds = n.pointIds, this.edgeIds = n.edgeIds, this.supplementRecords = (e.supplementPairs ?? []).map((i) => ({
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
    const n = this.yaxisMode === ot.YAXIS_FOLLOW, s = No(this.currentInputs(), t, n);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !s.points.every((c) => on(c[0], a)))
        o = "unsupported";
      else {
        const c = Ss(
          this.mesh,
          t,
          n,
          this.incrementalBand ? { vertexMode: this.vertexMode } : void 0
        );
        if (c.ok)
          return this.afterLocalEdit(
            c.patch.strict_status,
            !(c.refreshed || this.mesh.isWorldFile)
          ), { revision: this.editRevision, mode: "local", boundaryStale: this.bandStale, ...c.patch };
        o = c.reason;
      }
    }
    const i = this.editRevision + 1;
    return this.mesh = void 0, this.meshAhead = !1, this.points = s.points, this.edges = s.edges, this.edgeNodes = void 0, this.pointIds = s.pointIds, this.edgeIds = s.edgeIds, this.tins = void 0, this.indexedTins = void 0, this.editRevision = i, this.updateTin(), {
      revision: i,
      mode: "full",
      fallbackReason: o,
      strict_status: this.strict_status,
      boundaryStale: !1
    };
  }
  /** 紙の面と地理面の間で座標を変換する。局所更新を当てた後は、網から三角網を作り直してから変換する。 */
  transform(t, e, n) {
    return this.syncFromMesh(), super.transform(t, e, n);
  }
  /** 現在の三角網を V3 で生成したときの外周の診断。 */
  get boundaryDiagnostics() {
    return this.tins && !this.useV2Algorithm ? this.lastBoundaryDiagnostics : void 0;
  }
  /**
   * システムが足した補完点の一覧（今の三角網のもの）。座標は内部の座標（`edgeNodes` と同じ）。
   * 人間の対応点（`points`）には入らない。`updateTin()` のたびに、対応点だけから作り直される。
   */
  get supplementPairs() {
    if (!this.tins) return [];
    const t = this.edgeNodes ?? [];
    return this.supplementRecords.flatMap((e) => {
      const n = t[e.node];
      return n ? [{ ...e, forw: n[0], bakw: n[1] }] : [];
    });
  }
  /** 直近の `updateTin()` の補完の手順の診断（足す手順に入らなかったときは undefined）。 */
  get supplementDiagnostics() {
    return this.tins && !this.useV2Algorithm ? this.lastSupplementDiagnostics : void 0;
  }
  /**
   * Tinクラスのインスタンスを生成します
   * @param options - 初期化オプション
   */
  constructor(t = {}) {
    if (super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || ot.VERTEX_PLAIN), this.strictMode = t.strictMode || ot.MODE_AUTO, this.yaxisMode = t.yaxisMode || ot.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, this.useSupplementPairs = t.supplementPairs ?? !0, this.incremental = t.incremental ?? !1, this.incrementalRebuild = t.incrementalRebuild ?? !0, this.incrementalBand = t.incrementalBand ?? !1, t.outerTransform === "worldFile") {
      if (this.useV2Algorithm) throw new Error("V2 では world file 外周を使えません");
      if (!t.worldFile) throw new Error("worldFile が必要です");
      Qs(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Es : _s;
  }
  /**
   * 制御点（GCP: Ground Control Points）を設定します。
   * 指定した点群に合わせて内部のTINキャッシュをリセットします。
   */
  setPoints(t) {
    this.syncFromMesh(), this.yaxisMode === ot.YAXIS_FOLLOW && (t = t.map((e) => [
      e[0],
      [e[1][0], -1 * e[1][1]]
    ])), this.points = t, this.pointIds = void 0, this.originIncremental = !1, this.dropMesh(), this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * エッジ（制約線）を設定します。
   * 制約線を正規化した上で、依存するキャッシュをリセットします。
   */
  setEdges(t = []) {
    this.syncFromMesh(), this.edges = _n(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.retireMesh(), this.bounds = t;
    let e = t[0][0], n = e, s = t[0][1], o = s;
    const i = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const c = t[a];
      c[0] < e && (e = c[0]), c[0] > n && (n = c[0]), c[1] < s && (s = c[1]), c[1] > o && (o = c[1]), i.push(c);
    }
    i.push(t[0]), this.boundsPolygon = ve([i]), this.xy = [e, s], this.wh = [n - e, o - s], this.vertexMode = ot.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Es : _s, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
        for (let n = 0; n < e.length; n++) {
          const s = e[n].features[0], o = s.geometry.coordinates[0][1], i = s.properties.b.geom;
          t.vertices_points[n] = [o, i];
        }
    }
    return t.strict_status = this.strict_status, t.tins_points = [[]], this.tins.forw.features.map((e) => {
      t.tins_points[0].push(
        ["a", "b", "c"].map(
          (n) => e.properties[n].index
        )
      );
    }), this.strict_status === ot.STATUS_LOOSE ? (t.tins_points[1] = [], this.tins.bakw.features.map((e) => {
      t.tins_points[1].push(
        ["a", "b", "c"].map(
          (n) => e.properties[n].index
        )
      );
    })) : this.strict_status === ot.STATUS_ERROR && this.kinks?.bakw && (t.kinks_points = this.kinks.bakw.features.map(
      (e) => e.geometry.coordinates
    )), t.yaxisMode = this.yaxisMode, t.vertexMode = this.vertexMode, t.strictMode = this.strictMode, this.bounds ? (t.bounds = this.bounds, t.boundsPolygon = this.boundsPolygon, this.useV2Algorithm && (t.xy = this.xy, t.wh = this.wh)) : t.wh = this.wh, t.edges = this.edges ?? [], t.edgeNodes = this.edgeNodes ?? [], this.supplementRecords.length > 0 && (t.supplementPairs = this.supplementRecords.map((e) => ({
      ...e,
      edge: [...e.edge]
    }))), this.compiledOuter?.outerTransform === "extrapolate" && Object.assign(t, this.compiledOuter), this.originIncremental && (t.meshOrigin = "incremental"), t;
  }
  /** コンパイルされた設定を基底クラスで復元し、外周方式を次の生成にも引き継ぐ。 */
  setCompiled(t) {
    const e = "outerTransform" in t ? t : void 0;
    if (e?.outerTransform === "worldFile" && this.useV2Algorithm)
      throw new Error("V2 では world file 外周を使えません");
    const n = this.outerTransform === "worldFile" || e?.outerTransform === "worldFile";
    this.dropMesh(), this.pointIds = void 0, this.edgeIds = void 0, super.setCompiled(t), this.supplementRecords = (t.supplementPairs ?? []).map((s) => ({
      ...s,
      edge: [...s.edge]
    })), this.lastSupplementDiagnostics = void 0, n && (this.stateTriangle = void 0), this.requestedWorldFile = void 0, this.compiledOuter = void 0, e?.outerTransform === "worldFile" ? (this.requestedWorldFile = { ...e.worldFile }, this.compiledOuter = {
      outerTransform: "worldFile",
      worldFile: e.worldFile,
      vertices_points: e.vertices_points
    }) : e?.outerTransform === "extrapolate" && (this.compiledOuter = { outerTransform: "extrapolate" }), this.lastBoundaryDiagnostics = void 0, this.originIncremental = t.meshOrigin === "incremental";
  }
  /**
   * 保存した compiled から、三角網と局所更新の網を戻す（MaplatTin#100。設計書 §9.5 (c)）。三角形分割はしない。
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
    const n = (u) => (u !== "disabled" && (this.originIncremental = !1, this.strict_status === ot.STATUS_STRICT && (this.strict_status = u === "notStrict" || u === "boundary" ? ot.STATUS_ERROR : void 0)), { ok: !1, reason: u });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, n("inconsistent");
    }
    if (!this.incremental) return n("disabled");
    const s = this.yaxisMode === ot.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([w, g], k) => {
      const [E, b] = this.points[k];
      return w[0] === E[0] && w[1] === E[1] && g[0] === b[0] && (s ? -1 * g[1] : g[1]) === b[1];
    })) || e?.edges && JSON.stringify(_n(e.edges)) !== JSON.stringify(this.edges ?? []))
      return n("inputMismatch");
    const o = this.edgeNodes ?? [];
    let i;
    try {
      i = this.generatePointsSet().edges;
    } catch {
      return this.edgeNodes = o, n("inconsistent");
    }
    const a = this.edgeNodes ?? [];
    if (this.edgeNodes = o, !(a.length + this.supplementRecords.length === o.length && a.every((u, w) => u.every((g, k) => g[0] === o[w][k][0] && g[1] === o[w][k][1])))) return n("edgeNodes");
    const f = ys(t, i);
    if (!("model" in f)) return n(f.reason);
    const { model: l } = f, h = l.mesh.audit();
    if (h.nonManifoldEdges > 0 || h.orphanVertices > 0 || !h.indexMatches) return n("inconsistent");
    if (h.bad.length > 0 || h.forwFolds > 0) return n("notStrict");
    if (!h.boundarySimple) return n("boundary");
    if (h.missingRequired > 0) return n("requiredEdge");
    if (h.forbiddenBoundary > 0) return n("forbidden");
    const d = t.vertices_params;
    return l.verticesParamsMismatch(d) > 0 ? n("verticesParams") : l.worldFileMismatches() > 0 ? n("inconsistent") : (this.mesh = l, this.meshFailure = void 0, { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Ss(this.mesh, [], this.yaxisMode === ot.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
    if (t.ok)
      return this.afterLocalEdit(t.patch.strict_status, !1), { revision: this.editRevision, mode: "local", boundaryStale: !1, ...t.patch };
  }
  /** 局所更新を当てた後の、Tin の状態の更新。 */
  afterLocalEdit(t, e) {
    this.meshAhead = !0, this.bandStale = e, this.tins = void 0, this.indexedTins = void 0, this.pointsSet = void 0, delete this.kinks, this.strict_status = t, this.editRevision++, this.localEdits++;
  }
  /**
   * 局所更新の網を、そのまま保存してよいかの証拠を集める（設計書 §9.5 の条件 (a)(b) と診断 (d)）。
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
    }, n = this.mesh;
    if (!n)
      return e.failed.push("noMesh"), e;
    const { mesh: s } = n, o = s.audit();
    e.badTriangles = o.bad.length, e.forwFolds = o.forwFolds, e.nonManifoldEdges = o.nonManifoldEdges, e.indexMatches = o.indexMatches && o.badMatches && o.orphanVertices === 0, e.boundarySimple = o.boundarySimple && n.worldFileMismatches() === 0, e.missingRequiredEdges = o.missingRequired, e.boundaryOnlyTriangles = o.forbiddenBoundary, e.remainingForbiddenTriangles = o.forbiddenEdge;
    const i = { ...n.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new En();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(i)));
      let c = 0, f = 0;
      const l = i.yaxisMode === ot.YAXIS_FOLLOW;
      for (const [h, d] of i.points) {
        const u = l ? [d[0], -1 * d[1]] : d, w = a.transform(h, !1), g = a.transform(u, !0);
        c = Math.max(c, w ? Math.hypot(w[0] - u[0], w[1] - u[1]) : 1 / 0), f = Math.max(f, g ? Math.hypot(g[0] - h[0], g[1] - h[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: c, backward: f };
    } catch {
    }
    for (const c of ["forw", "bakw"]) {
      const f = [...s.triangles.values()].map((l) => {
        const h = l.map((d) => s.vertices.get(d)[c]);
        return [...h, h[0]];
      });
      e.sweepKinks += Re(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Fs && e.gcpRoundTrip.backward <= Fs || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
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
  calculateStrictTin(t = ns) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (s) => un(s)
    );
    this.tins.bakw = bt(t);
    const e = {};
    this.tins.forw.features.forEach((s, o) => {
      const i = this.tins.bakw.features[o];
      Xs(e, { forw: s, bakw: i });
    });
    const n = (this.pointsSet?.forw.features ?? []).map(
      (s) => s.properties.target.index
    );
    Vi(
      this.tins,
      e,
      this.pointsSet?.edges || [],
      n
    );
  }
  /** `calculateStrictTin` の後半: 両面の交差を数え、`strict_status` と `kinks` を決める。 */
  detectStrictKinks(t) {
    const e = ["forw", "bakw"].map((n) => {
      const s = this.tins[n].features.map(
        (o) => o.geometry.coordinates[0]
      );
      return Re(s, t);
    });
    e[0].length === 0 && e[1].length === 0 ? (this.strict_status = ot.STATUS_STRICT, delete this.kinks) : (this.strict_status = ot.STATUS_ERROR, this.kinks = {
      forw: bt(e[0]),
      bakw: bt(e[1])
    });
  }
  /**
   * 点群セットを生成します。
  * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   */
  generatePointsSet() {
    const t = {
      forw: [],
      bakw: []
    };
    for (let s = 0; s < this.points.length; s++)
      Co(this.points[s], s);
    for (let s = 0; s < this.points.length; s++) {
      const o = this.points[s][0], i = this.points[s][1], a = Dt(o, i, s);
      t.forw.push(a), t.bakw.push(Jt(a));
    }
    const e = [];
    let n = 0;
    this.edgeNodes = [], this.edges || (this.edges = []);
    for (let s = 0; s < this.edges.length; s++)
      Vo(this.edges[s][2], this.points.length, s), $o(this.edges[s], s);
    for (let s = 0; s < this.edges.length; s++) {
      const o = this.edges[s][2], i = Object.assign([], this.edges[s][0]), a = Object.assign([], this.edges[s][1]);
      if (i.length === 0 && a.length === 0) {
        e.push(o);
        continue;
      }
      i.unshift(this.points[o[0]][0]), i.push(this.points[o[1]][0]), a.unshift(this.points[o[0]][1]), a.push(this.points[o[1]][1]), Ws(i, a).forEach((c, f, l) => {
        this.edgeNodes[n] = [
          c[0],
          c[1]
        ];
        const h = Dt(
          c[0],
          c[1],
          `e${n}`
        );
        n++, t.forw.push(h), t.bakw.push(Jt(h)), f === 0 ? e.push([o[0], t.forw.length - 1]) : e.push([
          t.forw.length - 2,
          t.forw.length - 1
        ]), f === l.length - 1 && e.push([t.forw.length - 1, o[1]]);
      });
    }
    return {
      forw: t.forw,
      bakw: t.bakw,
      edges: e
    };
  }
  /**
   * 入力データの検証と初期データの準備
   */
  validateAndPrepareInputs() {
    const t = this.xy[0] - 0.05 * this.wh[0], e = this.xy[0] + 1.05 * this.wh[0], n = this.xy[1] - 0.05 * this.wh[1], s = this.xy[1] + 1.05 * this.wh[1];
    if (this.bounds && !this.boundsPolygon) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
    const o = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((c, f) => c && (o ? on(f[0], o) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= n && f[0][1] <= s), !0))
      throw "SOME POINTS OUTSIDE";
    let a = [];
    return this.wh && (a = [[t, n], [e, n], [t, s], [e, s]]), {
      pointsSet: this.generatePointsSet(),
      bbox: a,
      minx: t,
      maxx: e,
      miny: n,
      maxy: s
    };
  }
  /** 余白を加える前の GCP の外接矩形を求める。 */
  computeGcpBbox() {
    let t = 1 / 0, e = -1 / 0, n = 1 / 0, s = -1 / 0;
    for (const o of this.points) {
      const i = o[0][0], a = o[0][1];
      i < t && (t = i), i > e && (e = i), a < n && (n = a), a > s && (s = a);
    }
    return { minx: t, maxx: e, miny: n, maxy: s };
  }
  /**
   * TINネットワークを同期的に更新し、座標変換の準備を行います。
   * 重めの計算を伴うため、呼び出し側が非同期制御を行いたい場合は
   * {@link updateTinAsync} を利用してください。
   */
  updateTin() {
    if (this.meshAhead && this.mesh) {
      const t = this.mesh.inputs();
      this.points = t.points, this.edges = t.edges, this.pointIds = t.pointIds, this.edgeIds = t.edgeIds, this.edgeNodes = void 0;
    }
    if (this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.rebuildAll(), this.incremental) {
      const t = ys(this.getCompiled(), this.pointsSet.edges, {
        points: this.pointIds,
        edges: this.edgeIds
      });
      "model" in t ? this.mesh = t.model : this.meshFailure = t.reason;
    }
  }
  /** 三角網を最初から全部組む（`updateTin()` の本体）。 */
  rebuildAll() {
    this.originIncremental = !1, this.localEdits = 0, this.lastBoundaryDiagnostics = void 0, this.supplementRecords = [], this.attemptTotal = 0, this.lastSupplementDiagnostics = void 0;
    let t = this.strictMode;
    t !== ot.MODE_STRICT && t !== ot.MODE_LOOSE && (t = ot.MODE_AUTO);
    const e = !this.useV2Algorithm, n = this.requestedWorldFile;
    if (n && !e) throw new Error("V2 では world file 外周を使えません");
    let s, o, i, a, c;
    if (e) {
      if (this.bounds) {
        const M = this.boundsPolygon;
        if (!M) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          ($) => on($[0], M)
        )) throw "SOME POINTS OUTSIDE";
      }
      s = this.generatePointsSet(), { minx: o, maxx: i, miny: a, maxy: c } = this.computeGcpBbox();
    } else {
      const M = this.validateAndPrepareInputs();
      s = M.pointsSet, o = M.minx, i = M.maxx, a = M.miny, c = M.maxy;
    }
    const f = {
      forw: bt([...s.forw]),
      bakw: bt([...s.bakw])
    }, l = Ie(
      f.forw,
      s.edges,
      "target"
    ), h = Ie(
      f.bakw,
      s.edges,
      "target"
    );
    if (l.features.length === 0 || h.features.length === 0)
      throw "TOO LINEAR1";
    const d = Ir(f.forw), u = qn(f.forw);
    if (!u) throw "TOO LINEAR2";
    const w = {}, g = u.geometry.coordinates[0];
    let k;
    try {
      k = g.map((M) => ({
        forw: M,
        bakw: He(te(M), l)
      })), k.forEach((M) => {
        w[`${M.forw[0]}:${M.forw[1]}`] = M;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const E = qn(f.bakw);
    if (!E) throw "TOO LINEAR2";
    const b = E.geometry.coordinates[0];
    try {
      k = b.map((M) => ({
        bakw: M,
        forw: He(te(M), h)
      })), k.forEach((M) => {
        w[`${M.forw[0]}:${M.forw[1]}`] = M;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const x = {
      forw: d.geometry.coordinates,
      bakw: He(d, l)
    }, p = Dt(x.forw, x.bakw, "c");
    this.centroid = {
      forw: p,
      bakw: Jt(p)
    };
    const m = [
      ...this.points.map((M) => ({ forw: M[0], bakw: M[1] })),
      ...(this.edgeNodes ?? []).map((M) => ({ forw: M[0], bakw: M[1] }))
    ], v = {
      convexBuf: w,
      centroid: x,
      allGcps: m,
      minx: o,
      maxx: i,
      miny: a,
      maxy: c
    }, S = t === ot.MODE_STRICT || t === ot.MODE_AUTO, _ = (M, T, $) => {
      if (!S || this.isStrict() || !M.boundary) return { result: M };
      const C = () => ({
        build: this.captureBuild(),
        raw: [s.forw.slice(), s.bakw.slice()],
        gcps: m.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), z = (W) => {
        s.forw.splice(0, s.forw.length, ...W.raw[0]), s.bakw.splice(0, s.bakw.length, ...W.raw[1]), m.splice(0, m.length, ...W.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...W.edgeNodes), this.restoreBuild(W.build), this.supplementRecords = W.supplementRecords, this.lastSupplementDiagnostics = W.supplementDiagnostics;
      }, X = C(), j = this.attemptTotal, q = () => this.attemptTotal - j, K = (W, st) => {
        const R = st.map(([U]) => U), V = st.map(([, U]) => U);
        return (W[0] === Math.min(...R) || W[0] === Math.max(...R)) && (W[1] === Math.min(...V) || W[1] === Math.max(...V));
      }, J = (W) => {
        s.forw.splice(0, s.forw.length, ...X.raw[0]), s.bakw.splice(0, s.bakw.length, ...X.raw[1]), m.splice(0, m.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const st = $(W);
        return { built: st, strict: st.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), Q = M.boundary.vertices.map(({ forw: W }) => W), tt = new Set(
        Q.filter((W) => !K(W, Q)).map((W) => Ce(W, x.forw))
      );
      try {
        let W = M;
        for (let st = 0; st < Oo && !(q() + T >= Is * T); st++) {
          const R = W.boundary.vertices.map(({ forw: nt }) => nt), V = H.size;
          for (const nt of li(this.tins.forw)) {
            if (K(nt, R)) continue;
            const it = Ce(nt, x.forw);
            for (let ht = -As; ht <= As; ht++) H.add((it + ht + 36) % 36);
          }
          if (H.size === V || H.size >= Bo) break;
          const U = J({ skipBins: new Set(H) });
          if (!U.built.boundary)
            return z(X), { result: M };
          if (U.strict) {
            let nt = { result: U.built, state: C() };
            for (const it of Ro(H)) {
              if (!it.some((Gt) => tt.has(Gt))) continue;
              if (q() >= To * T) break;
              const ht = new Set([...H].filter((Gt) => !it.includes(Gt))), Nt = J({ skipBins: ht });
              if (Nt.strict) {
                for (const Gt of it) H.delete(Gt);
                nt = { result: Nt.built, state: C() };
              }
            }
            return z(nt.state), { result: nt.result, kind: "thinned" };
          }
          W = U.built;
        }
        if (q() < Is * T) {
          const st = J({ cornersOnly: !0 });
          if (st.strict) return { result: st.built, kind: "corners" };
        }
      } catch {
      }
      return z(X), { result: M };
    }, y = this.incrementalRebuild && !this.localRebuildDisabled && S, A = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? A : void 0;
    let F;
    const P = s.forw.length, Y = (M, T, $, C, z) => {
      const X = M ? { ...v, ring: M } : v, j = i - o, q = c - a, K = ee(s.forw.map(({ geometry: R }) => R.coordinates)), J = K.filter((R) => !T.has(he(R))), H = s.forw.slice(P).map((R) => ({
        index: R.properties.target.index,
        forw: R.geometry.coordinates,
        bakw: R.properties.target.geom
      }));
      let Q;
      for (const R of yn) {
        const V = $.get(R) ?? { forwReuse: {} };
        $.set(R, V);
        const U = V.vertices ?? (V.vertices = C({
          ...X,
          minx: o - R * j,
          maxx: i + R * j,
          miny: a - R * q,
          maxy: c + R * q
        }, !0));
        if (z) {
          if (U.length < 4 || !U.every(({ bakw: Nt }) => Nt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !ae(U.map((Nt) => Nt.forw), x.forw, -1) || !ae(U.map((Nt) => Nt.bakw), x.bakw, 1)
        ) continue;
        const nt = Wi(F), it = Ys(nt, { vertices: U, addPoints: H, hull: J, forwOnly: !0 });
        if (!it.ok) continue;
        nt.mesh.repairBad(), nt.mesh.bad.size > 0 && nt.mesh.bad.size <= Po && nt.mesh.healBad();
        const ht = Hi(nt);
        if (!(z && ht > 0) && ((!Q || ht < Q.flips) && (Q = { build: nt, vertices: U, margin: R, flips: ht, applied: it.applied }), ht === 0))
          break;
      }
      if (!Q) return;
      const tt = {
        forw: Q.vertices.map(({ forw: R, bakw: V }, U) => Dt(R, V, `b${U}`)),
        bakw: []
      };
      tt.bakw = tt.forw.map(Jt), this.pointsSet = {
        forw: bt([...s.forw, ...tt.forw]),
        bakw: bt([...s.bakw, ...tt.bakw]),
        edges: s.edges
      };
      const W = Je(Ki(Q.build));
      this.tins = { forw: W }, this.localTins.add(this.tins), this.strict_status = Q.build.mesh.isStrict() ? ot.STATUS_STRICT : ot.STATUS_ERROR, delete this.kinks;
      const { mesh: st } = Q.build;
      return {
        boundary: {
          vertices: Q.vertices,
          forw: W,
          bakw: W,
          diagnostics: {
            margin: Q.margin,
            boundaryTriangleFlips: Q.flips,
            remainingForbiddenTriangles: st.forbiddenBoundary + st.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: K, applied: Q.applied }
        },
        verticesList: tt
      };
    }, I = (M) => {
      if (!this.localTins.has(this.tins) || (A.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((C) => un(C))), this.tins.forw.features.every((C) => {
        const { a: z, b: X, c: j } = C.properties, [q, K, J] = C.geometry.coordinates[0];
        return Math.sign(ct(q[0], q[1], K[0], K[1], J[0], J[1])) * Math.sign(ct(z.geom[0], z.geom[1], X.geom[0], X.geom[1], j.geom[0], j.geom[1])) === M;
      }) && ["forw", "bakw"].every(
        (C) => Re(
          this.tins[C].features.map((z) => z.geometry.coordinates[0]),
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
    }, O = (M, T) => {
      if (this.isStrict()) return M;
      const $ = this.captureBuild(), C = performance.now(), z = T();
      return A.localMs += performance.now() - C, z && A.localAttempts++, z && this.isStrict() ? z : (this.restoreBuild($), M);
    };
    if (n) {
      this.stateTriangle = void 0;
      const M = this.yaxisMode === ot.YAXIS_FOLLOW, T = M ? 1 : -1, $ = (H) => {
        const [Q, tt] = Os(n, H);
        return [Q, M ? -tt : tt];
      }, C = (H) => $s(H, $), z = (H) => this.buildWithSupplements(t, s, m, (Q, tt, W) => (st) => {
        if (F) {
          const U = performance.now(), nt = Y(H, st, Q, C, !0);
          if (A.localMs += performance.now() - U, nt)
            return A.localAttempts++, { boundary: nt.boundary };
          A.localFailures++;
        }
        A.fullAttempts++;
        const R = F !== void 0, V = { boundary: Jn(
          H ? { ...v, ring: H } : v,
          C,
          s,
          this.points.length,
          {
            orientation: T,
            accept: (U) => U.hasMapBoundary ? (y && !F && !H && !W && st.size === 0 && s.forw.length === P && U.hasBoundary && (F = gs(
              [...s.forw, ...U.vertices.map(({ forw: nt, bakw: it }, ht) => Dt(nt, it, `b${ht}`))],
              U.forw,
              s.edges,
              this.points.length,
              T
            )), this.buildTin(s, U.vertices, tt, U, st.size > 0, W), (this.strict_status !== ot.STATUS_LOOSE || U.hasBoundary) && De(this.tins.forw, T) === 0 && De(this.tins.bakw, T) === 0) : !1
          },
          st,
          Q
        ) };
        return R || !F || !V.boundary ? V : O(V, () => {
          const U = Y(H, st, Q, C, !0);
          return U && { boundary: U.boundary };
        });
      }), X = this.attemptTotal, j = z(), q = this.attemptTotal - X, { result: { boundary: K }, kind: J } = _(j, q, z);
      if (F = void 0, K) {
        if (!I(T)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: n,
          vertices_points: K.vertices.map(({ forw: st, bakw: R }) => [st, R])
        };
        const { centroid: H, xy: Q, wh: tt, kinks: W } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: H, xy: Q, wh: tt, kinks: W }), this.lastBoundaryDiagnostics = {
          ...K.diagnostics,
          ...J ? { ringRescue: J } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const N = this.vertexMode === ot.VERTEX_BIRDEYE ? Cs : Ds;
    let B, D, L;
    if (e) {
      const M = (z) => this.buildWithSupplements(t, s, m, (X, j, q) => (K) => {
        if (F) {
          const W = performance.now(), st = Y(z, K, X, N, !1);
          if (A.localMs += performance.now() - W, st)
            return A.localAttempts++, st;
          A.localFailures++;
        }
        A.fullAttempts++;
        const J = z ? { ...v, ring: z } : v, H = Jn(
          J,
          N,
          s,
          this.points.length,
          void 0,
          K,
          X
        ), Q = F !== void 0;
        y && !F && !z && !q && K.size === 0 && s.forw.length === P && H?.hasBoundary && (F = gs(
          [...s.forw, ...H.vertices.map(({ forw: W, bakw: st }, R) => Dt(W, st, `b${R}`))],
          H.forw,
          s.edges,
          this.points.length,
          -1
        ));
        const tt = {
          boundary: H,
          verticesList: this.buildTin(
            s,
            H?.vertices ?? N(J, !1),
            j,
            H,
            K.size > 0,
            q
          )
        };
        return Q || !F ? tt : O(tt, () => Y(z, K, X, N, !1));
      }), T = this.attemptTotal, $ = M(), C = _($, this.attemptTotal - T, M);
      if ({ boundary: B, verticesList: D } = C.result, L = C.kind, !I(-1)) return;
    } else
      D = this.buildTin(
        s,
        N(v, !1),
        t,
        void 0
      );
    this.vertices_params = {
      forw: Kn(D.forw, this.centroid.forw),
      bakw: Kn(D.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = B && L ? { ...B.diagnostics, ringRescue: L } : B?.diagnostics, n && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
   * 続き番号）。重心・扇形外挿の推定（pointsSetFC・convexBuf）には入れない。loose 指定には足さない
   * （MaplatTin#95）。
   *
   * @param makeAttempt 点群ごとの探索の入れ物と strict の方式・「三角網の向きを読むだけ」（交差を調べない）を
   *   受け取り、`buildWithHull` に渡す試行を返す
   */
  buildWithSupplements(t, e, n, s) {
    let o = 0;
    const i = (v, S, _) => {
      const y = s(v, S, _);
      return (A) => (o++, this.attemptTotal++, y(A));
    }, a = (v) => this.buildWithHull(v, i(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), l = o;
    let h = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = hn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const u = this.edgeNodes.length, w = e.forw.length, g = n.length;
    let k = [], E;
    const b = (v, S) => v.length === S.length && v.every((_, y) => _.every((A, F) => A[0] === S[y][F][0] && A[1] === S[y][F][1])), x = (v) => {
      e.forw.length = w, e.bakw.length = w, n.length = g, this.edgeNodes.length = u;
      for (const [S, _] of v) {
        const y = Dt(S, _, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([S, _]), e.forw.push(y), e.bakw.push(Jt(y)), n.push({ forw: S, bakw: _ });
      }
      k = v;
    }, m = io({
      edgeBase: u,
      baseCost: l,
      buildCost: () => h,
      snapshot: () => ({ pairs: k, state: this.captureBuild() }),
      restore: ({ pairs: v, state: S }) => {
        x(v), this.restoreBuild(S);
      },
      measure: (v) => {
        x(v);
        const S = this.captureBuild();
        try {
          const _ = /* @__PURE__ */ new Map();
          E = { pairs: v, cache: _ };
          const { boundary: y } = s(_, ot.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return y ? hn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(S);
        }
      },
      build: (v, S) => {
        x(v);
        const _ = E && b(E.pairs, v) ? E.cache : /* @__PURE__ */ new Map(), y = o;
        let A;
        try {
          A = this.buildWithHull(c, (F) => {
            if (o - y >= S) throw Ns;
            return i(_, c, !1)(F);
          });
        } catch (F) {
          if (F !== Ns) throw F;
          h += o - y;
          return;
        }
        if (h += o - y, !(!A.boundary || this.strict_status !== ot.STATUS_STRICT))
          return {
            result: A,
            analysis: hn(this.tins.forw, this.pointsSet.forw.features, A.boundary.forwHull.all)
          };
      }
    }, { result: f, analysis: d });
    return this.supplementRecords = m.records, this.lastSupplementDiagnostics = m.diagnostics, m.result;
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
  buildWithHull(t, e) {
    const n = /* @__PURE__ */ new Map();
    let s;
    const o = (g) => [...g].sort().join(","), i = (g, k = !1) => {
      const E = o(g), b = n.get(E);
      if (b) return b;
      const x = e(g), p = {
        value: x,
        strict: x.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (p.strict || k) && (p.state = this.captureBuild()), n.set(E, p), s = p, p;
    }, a = (g) => (s !== g && this.restoreBuild(g.state), s = g, g.value), c = i(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const l = new Set(c.value.boundary.forwHull.all.map(he)), h = () => this.pointsSet.forw.features.map(
      (g) => g.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let u = c, w;
    for (let g = 0; g < Fo; g++) {
      const k = qi(
        this.tins.forw,
        u.value.boundary.forwHull.applied,
        h()
      ).filter((E) => !d.has(he(E)));
      if (k.length === 0) break;
      for (const E of k) d.add(he(E));
      if (u = i(d), !u.value.boundary) break;
      if (u.strict) {
        w = u;
        break;
      }
    }
    if (w) {
      let g = w;
      for (const k of [...d].slice(0, Do)) {
        const E = new Set(d);
        E.delete(k);
        const b = i(E);
        b.strict && (d.delete(k), g = b);
      }
      return a(g);
    }
    if (d.size < l.size) {
      const g = i(l);
      if (g.strict) return a(g);
    }
    return a(c);
  }
  /** 今の三角網が strict か（組み立ての途中で `strict_status` が変わるので、型の絞り込みを避けて読む）。 */
  isStrict() {
    return this.strict_status === ot.STATUS_STRICT;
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
  buildTin(t, e, n, s, o = !1, i = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, l = e[c].bakw, h = Dt(f, l, `b${c}`), d = Jt(h);
      a.forw.push(h), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: Je(
        s?.forw ?? Ie(this.pointsSet.forw, t.edges, "target")
      )
    }, (n === ot.MODE_STRICT || n === ot.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      n === ot.MODE_AUTO || o ? 1 : ns
    )), (n === ot.MODE_LOOSE || n === ot.MODE_AUTO && this.strict_status === ot.STATUS_ERROR) && (this.tins.bakw = Je(
      s?.bakw ?? Ie(this.pointsSet.bakw, t.edges, "target")
    ), delete this.kinks, this.strict_status = ot.STATUS_LOOSE), a;
  }
  /**
   * 非同期ラッパーを提供します。
   * 互換性のために Promise ベースの API を維持しますが、内部処理は同期的です。
   */
  async updateTinAsync() {
    this.updateTin();
  }
}
function Co(r, t) {
  if (!Array.isArray(r) || !pe(r[0]) || !pe(r[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${vn}`
    );
}
function $o(r, t) {
  const [e, n] = r;
  for (const o of [e, n])
    if (!Array.isArray(o) || !o.every(pe))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${vn}`
      );
  const s = bn(e.length, n.length);
  if (s) throw new Error(`Invalid edge at edges[${t}]: ${s}`);
}
function Vo(r, t, e) {
  const n = (s) => Number.isInteger(s) && s >= 0 && s < t;
  if (!Array.isArray(r) || !n(r[0]) || !n(r[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(r)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  oe as BOUNDARY_GROUP,
  Tt as EDGE_HULL,
  fs as EDGE_PROTECT,
  Vt as EDGE_REQUIRED,
  qe as IncrementalMesh,
  Gn as MAX_ABS_COORDINATE,
  Wn as MAX_EDGE_BENDS,
  bo as MeshModel,
  ot as Tin,
  Ie as constrainedTin,
  Jt as counterPoint,
  Dt as createPoint,
  ot as default,
  Xo as findIntersections,
  Es as format_version,
  Eo as insertEdge,
  ko as insertPoint,
  Xs as insertSearchIndex,
  ys as meshFromCompiled,
  xo as movePoint,
  _o as removeEdge,
  Mo as removePoint,
  Ao as replaceEdgeNodes,
  Kn as vertexCalc
};

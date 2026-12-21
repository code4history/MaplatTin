import { counterTri as bn, worldFileToCrs as Us, Transform as Rn, validateWorldFile as dr, normalizeEdges as Pn, transformArr as en, rotateVerticesTriangle as nn } from "@maplat/transform";
function ve(n, t, e = {}) {
  const s = { type: "Feature" };
  return (e.id === 0 || e.id) && (s.id = e.id), e.bbox && (s.bbox = e.bbox), s.properties = t || {}, s.geometry = n, s;
}
function se(n, t, e = {}) {
  if (!n)
    throw new Error("coordinates is required");
  if (!Array.isArray(n))
    throw new Error("coordinates must be an Array");
  if (n.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Dn(n[0]) || !Dn(n[1]))
    throw new Error("coordinates must contain numbers");
  return ve({
    type: "Point",
    coordinates: n
  }, t, e);
}
function ke(n, t, e = {}) {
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
  return ve({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function Cn(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return ve({
    type: "LineString",
    coordinates: n
  }, t, e);
}
function xt(n, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = n, e;
}
function Dn(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function gr(n) {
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
function pr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function En(n, t, e) {
  if (n !== null)
    for (var s, r, o, i, a, c, f, u = 0, l = 0, d, h = n.type, g = h === "FeatureCollection", p = h === "Feature", k = g ? n.features.length : 1, M = 0; M < k; M++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        n.features[M].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var y = 0, m = 0;
        if (i = d ? f.geometries[b] : f, i !== null) {
          c = i.coordinates;
          var w = i.type;
          switch (u = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  c,
                  l,
                  M,
                  y,
                  m
                ) === !1
              )
                return !1;
              l++, y++;
              break;
            case "LineString":
            case "MultiPoint":
              for (s = 0; s < c.length; s++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[s],
                    l,
                    M,
                    y,
                    m
                  ) === !1
                )
                  return !1;
                l++, w === "MultiPoint" && y++;
              }
              w === "LineString" && y++;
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
                      M,
                      y,
                      m
                    ) === !1
                  )
                    return !1;
                  l++;
                }
                w === "MultiLineString" && y++, w === "Polygon" && m++;
              }
              w === "Polygon" && y++;
              break;
            case "MultiPolygon":
              for (s = 0; s < c.length; s++) {
                for (m = 0, r = 0; r < c[s].length; r++) {
                  for (o = 0; o < c[s][r].length - u; o++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[s][r][o],
                        l,
                        M,
                        y,
                        m
                      ) === !1
                    )
                      return !1;
                    l++;
                  }
                  m++;
                }
                y++;
              }
              break;
            case "GeometryCollection":
              for (s = 0; s < i.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  En(i.geometries[s], t, e) === !1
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
const Mt = 11102230246251565e-32, Z = 134217729, qs = (3 + 8 * Mt) * Mt;
function bt(n, t, e, s, r) {
  let o, i, a, c, f = t[0], u = s[0], l = 0, d = 0;
  u > f == u > -f ? (o = f, f = t[++l]) : (o = u, u = s[++d]);
  let h = 0;
  if (l < n && d < e)
    for (u > f == u > -f ? (i = f + o, a = o - (i - f), f = t[++l]) : (i = u + o, a = o - (i - u), u = s[++d]), o = i, a !== 0 && (r[h++] = a); l < n && d < e; )
      u > f == u > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l]) : (i = o + u, c = i - o, a = o - (i - c) + (u - c), u = s[++d]), o = i, a !== 0 && (r[h++] = a);
  for (; l < n; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l], o = i, a !== 0 && (r[h++] = a);
  for (; d < e; )
    i = o + u, c = i - o, a = o - (i - c) + (u - c), u = s[++d], o = i, a !== 0 && (r[h++] = a);
  return (o !== 0 || h === 0) && (r[h++] = o), h;
}
function Bt(n, t, e, s, r, o, i, a) {
  return bt(bt(n, t, e, s, i), i, r, o, a);
}
function G(n, t, e, s) {
  let r, o, i, a, c, f, u, l, d, h, g;
  u = Z * e, h = u - (u - e), g = e - h;
  let p = t[0];
  r = p * e, u = Z * p, l = u - (u - p), d = p - l, i = d * g - (r - l * h - d * h - l * g);
  let k = 0;
  i !== 0 && (s[k++] = i);
  for (let M = 1; M < n; M++)
    p = t[M], a = p * e, u = Z * p, l = u - (u - p), d = p - l, c = d * g - (a - l * h - d * h - l * g), o = r + c, f = o - r, i = r - (o - f) + (c - f), i !== 0 && (s[k++] = i), r = a + o, i = o - (r - a), i !== 0 && (s[k++] = i);
  return (r !== 0 || k === 0) && (s[k++] = r), k;
}
function Ys(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function ft(n) {
  return new Float64Array(n);
}
const mr = (3 + 16 * Mt) * Mt, wr = (2 + 12 * Mt) * Mt, vr = (9 + 64 * Mt) * Mt * Mt, ie = ft(4), Ln = ft(8), Vn = ft(12), $n = ft(16), St = ft(4);
function br(n, t, e, s, r, o, i) {
  let a, c, f, u, l, d, h, g, p, k, M, b, y, m, w, v, S, E;
  const x = n - r, A = e - r, T = t - o, P = s - o;
  m = x * P, d = Z * x, h = d - (d - x), g = x - h, d = Z * P, p = d - (d - P), k = P - p, w = g * k - (m - h * p - g * p - h * k), v = T * A, d = Z * T, h = d - (d - T), g = T - h, d = Z * A, p = d - (d - A), k = A - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, ie[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, ie[1] = y - (M + l) + (l - v), E = b + M, l = E - b, ie[2] = b - (E - l) + (M - l), ie[3] = E;
  let U = Ys(4, ie), I = wr * i;
  if (U >= I || -U >= I || (l = n - x, a = n - (x + l) + (l - r), l = e - A, f = e - (A + l) + (l - r), l = t - T, c = t - (T + l) + (l - o), l = s - P, u = s - (P + l) + (l - o), a === 0 && c === 0 && f === 0 && u === 0) || (I = vr * i + qs * Math.abs(U), U += x * u + P * a - (T * f + A * c), U >= I || -U >= I)) return U;
  m = a * P, d = Z * a, h = d - (d - a), g = a - h, d = Z * P, p = d - (d - P), k = P - p, w = g * k - (m - h * p - g * p - h * k), v = c * A, d = Z * c, h = d - (d - c), g = c - h, d = Z * A, p = d - (d - A), k = A - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, St[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, St[1] = y - (M + l) + (l - v), E = b + M, l = E - b, St[2] = b - (E - l) + (M - l), St[3] = E;
  const O = bt(4, ie, 4, St, Ln);
  m = x * u, d = Z * x, h = d - (d - x), g = x - h, d = Z * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = T * f, d = Z * T, h = d - (d - T), g = T - h, d = Z * f, p = d - (d - f), k = f - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, St[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, St[1] = y - (M + l) + (l - v), E = b + M, l = E - b, St[2] = b - (E - l) + (M - l), St[3] = E;
  const N = bt(O, Ln, 4, St, Vn);
  m = a * u, d = Z * a, h = d - (d - a), g = a - h, d = Z * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = c * f, d = Z * c, h = d - (d - c), g = c - h, d = Z * f, p = d - (d - f), k = f - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, St[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, St[1] = y - (M + l) + (l - v), E = b + M, l = E - b, St[2] = b - (E - l) + (M - l), St[3] = E;
  const F = bt(N, Vn, 4, St, $n);
  return $n[F - 1];
}
function ct(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), c = i - a, f = Math.abs(i + a);
  return Math.abs(c) >= mr * f ? c : -br(n, t, e, s, r, o, f);
}
const yr = (10 + 96 * Mt) * Mt, xr = (4 + 48 * Mt) * Mt, kr = (44 + 576 * Mt) * Mt * Mt, qt = ft(4), Yt = ft(4), jt = ft(4), Ct = ft(4), Dt = ft(4), Lt = ft(4), Et = ft(4), _t = ft(4), sn = ft(8), rn = ft(8), on = ft(8), an = ft(8), cn = ft(8), fn = ft(8), Se = ft(8), Ee = ft(8), _e = ft(8), Jt = ft(4), Qt = ft(4), Zt = ft(4), et = ft(8), rt = ft(16), dt = ft(16), gt = ft(16), lt = ft(32), Gt = ft(32), wt = ft(48), Nt = ft(64);
let ce = ft(1152), ln = ft(1152);
function vt(n, t, e) {
  n = bt(n, ce, t, e, ln);
  const s = ce;
  return ce = ln, ln = s, n;
}
function Mr(n, t, e, s, r, o, i, a, c) {
  let f, u, l, d, h, g, p, k, M, b, y, m, w, v, S, E, x, A, T, P, U, I, O, N, F, C, D, _, B, V, L, z, X, j, q;
  const K = n - i, J = e - i, H = r - i, Q = t - a, tt = s - a, W = o - a;
  L = J * W, O = Z * J, N = O - (O - J), F = J - N, O = Z * W, C = O - (O - W), D = W - C, z = F * D - (L - N * C - F * C - N * D), X = H * tt, O = Z * H, N = O - (O - H), F = H - N, O = Z * tt, C = O - (O - tt), D = tt - C, j = F * D - (X - N * C - F * C - N * D), _ = z - j, I = z - _, qt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, qt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, qt[2] = B - (q - I) + (_ - I), qt[3] = q, L = H * Q, O = Z * H, N = O - (O - H), F = H - N, O = Z * Q, C = O - (O - Q), D = Q - C, z = F * D - (L - N * C - F * C - N * D), X = K * W, O = Z * K, N = O - (O - K), F = K - N, O = Z * W, C = O - (O - W), D = W - C, j = F * D - (X - N * C - F * C - N * D), _ = z - j, I = z - _, Yt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Yt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Yt[2] = B - (q - I) + (_ - I), Yt[3] = q, L = K * tt, O = Z * K, N = O - (O - K), F = K - N, O = Z * tt, C = O - (O - tt), D = tt - C, z = F * D - (L - N * C - F * C - N * D), X = J * Q, O = Z * J, N = O - (O - J), F = J - N, O = Z * Q, C = O - (O - Q), D = Q - C, j = F * D - (X - N * C - F * C - N * D), _ = z - j, I = z - _, jt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, jt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, jt[2] = B - (q - I) + (_ - I), jt[3] = q, f = bt(
    bt(
      bt(
        G(G(4, qt, K, et), et, K, rt),
        rt,
        G(G(4, qt, Q, et), et, Q, dt),
        dt,
        lt
      ),
      lt,
      bt(
        G(G(4, Yt, J, et), et, J, rt),
        rt,
        G(G(4, Yt, tt, et), et, tt, dt),
        dt,
        Gt
      ),
      Gt,
      Nt
    ),
    Nt,
    bt(
      G(G(4, jt, H, et), et, H, rt),
      rt,
      G(G(4, jt, W, et), et, W, dt),
      dt,
      lt
    ),
    lt,
    ce
  );
  let st = Ys(f, ce), R = xr * c;
  if (st >= R || -st >= R || (I = n - K, u = n - (K + I) + (I - i), I = t - Q, h = t - (Q + I) + (I - a), I = e - J, l = e - (J + I) + (I - i), I = s - tt, g = s - (tt + I) + (I - a), I = r - H, d = r - (H + I) + (I - i), I = o - W, p = o - (W + I) + (I - a), u === 0 && l === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (R = kr * c + qs * Math.abs(st), st += (K * K + Q * Q) * (J * p + W * l - (tt * d + H * g)) + 2 * (K * u + Q * h) * (J * W - tt * H) + ((J * J + tt * tt) * (H * h + Q * d - (W * u + K * p)) + 2 * (J * l + tt * g) * (H * Q - W * K)) + ((H * H + W * W) * (K * g + tt * u - (Q * l + J * h)) + 2 * (H * d + W * p) * (K * tt - Q * J)), st >= R || -st >= R))
    return st;
  if ((l !== 0 || g !== 0 || d !== 0 || p !== 0) && (L = K * K, O = Z * K, N = O - (O - K), F = K - N, z = F * F - (L - N * N - (N + N) * F), X = Q * Q, O = Z * Q, N = O - (O - Q), F = Q - N, j = F * F - (X - N * N - (N + N) * F), _ = z + j, I = _ - z, Ct[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Ct[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Ct[2] = B - (q - I) + (_ - I), Ct[3] = q), (d !== 0 || p !== 0 || u !== 0 || h !== 0) && (L = J * J, O = Z * J, N = O - (O - J), F = J - N, z = F * F - (L - N * N - (N + N) * F), X = tt * tt, O = Z * tt, N = O - (O - tt), F = tt - N, j = F * F - (X - N * N - (N + N) * F), _ = z + j, I = _ - z, Dt[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Dt[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Dt[2] = B - (q - I) + (_ - I), Dt[3] = q), (u !== 0 || h !== 0 || l !== 0 || g !== 0) && (L = H * H, O = Z * H, N = O - (O - H), F = H - N, z = F * F - (L - N * N - (N + N) * F), X = W * W, O = Z * W, N = O - (O - W), F = W - N, j = F * F - (X - N * N - (N + N) * F), _ = z + j, I = _ - z, Lt[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Lt[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Lt[2] = B - (q - I) + (_ - I), Lt[3] = q), u !== 0 && (k = G(4, qt, u, sn), f = vt(f, Bt(
    G(k, sn, 2 * K, rt),
    rt,
    G(G(4, Lt, u, et), et, tt, dt),
    dt,
    G(G(4, Dt, u, et), et, -W, gt),
    gt,
    lt,
    wt
  ), wt)), h !== 0 && (M = G(4, qt, h, rn), f = vt(f, Bt(
    G(M, rn, 2 * Q, rt),
    rt,
    G(G(4, Dt, h, et), et, H, dt),
    dt,
    G(G(4, Lt, h, et), et, -J, gt),
    gt,
    lt,
    wt
  ), wt)), l !== 0 && (b = G(4, Yt, l, on), f = vt(f, Bt(
    G(b, on, 2 * J, rt),
    rt,
    G(G(4, Ct, l, et), et, W, dt),
    dt,
    G(G(4, Lt, l, et), et, -Q, gt),
    gt,
    lt,
    wt
  ), wt)), g !== 0 && (y = G(4, Yt, g, an), f = vt(f, Bt(
    G(y, an, 2 * tt, rt),
    rt,
    G(G(4, Lt, g, et), et, K, dt),
    dt,
    G(G(4, Ct, g, et), et, -H, gt),
    gt,
    lt,
    wt
  ), wt)), d !== 0 && (m = G(4, jt, d, cn), f = vt(f, Bt(
    G(m, cn, 2 * H, rt),
    rt,
    G(G(4, Dt, d, et), et, Q, dt),
    dt,
    G(G(4, Ct, d, et), et, -tt, gt),
    gt,
    lt,
    wt
  ), wt)), p !== 0 && (w = G(4, jt, p, fn), f = vt(f, Bt(
    G(w, fn, 2 * W, rt),
    rt,
    G(G(4, Ct, p, et), et, J, dt),
    dt,
    G(G(4, Dt, p, et), et, -K, gt),
    gt,
    lt,
    wt
  ), wt)), u !== 0 || h !== 0) {
    if (l !== 0 || g !== 0 || d !== 0 || p !== 0 ? (L = l * W, O = Z * l, N = O - (O - l), F = l - N, O = Z * W, C = O - (O - W), D = W - C, z = F * D - (L - N * C - F * C - N * D), X = J * p, O = Z * J, N = O - (O - J), F = J - N, O = Z * p, C = O - (O - p), D = p - C, j = F * D - (X - N * C - F * C - N * D), _ = z + j, I = _ - z, Et[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Et[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Et[2] = B - (q - I) + (_ - I), Et[3] = q, L = d * -tt, O = Z * d, N = O - (O - d), F = d - N, O = Z * -tt, C = O - (O - -tt), D = -tt - C, z = F * D - (L - N * C - F * C - N * D), X = H * -g, O = Z * H, N = O - (O - H), F = H - N, O = Z * -g, C = O - (O - -g), D = -g - C, j = F * D - (X - N * C - F * C - N * D), _ = z + j, I = _ - z, _t[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, _t[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, _t[2] = B - (q - I) + (_ - I), _t[3] = q, S = bt(4, Et, 4, _t, Ee), L = l * p, O = Z * l, N = O - (O - l), F = l - N, O = Z * p, C = O - (O - p), D = p - C, z = F * D - (L - N * C - F * C - N * D), X = d * g, O = Z * d, N = O - (O - d), F = d - N, O = Z * g, C = O - (O - g), D = g - C, j = F * D - (X - N * C - F * C - N * D), _ = z - j, I = z - _, Qt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Qt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Qt[2] = B - (q - I) + (_ - I), Qt[3] = q, A = 4) : (Ee[0] = 0, S = 1, Qt[0] = 0, A = 1), u !== 0) {
      const $ = G(S, Ee, u, gt);
      f = vt(f, bt(
        G(k, sn, u, rt),
        rt,
        G($, gt, 2 * K, lt),
        lt,
        wt
      ), wt);
      const Y = G(A, Qt, u, et);
      f = vt(f, Bt(
        G(Y, et, 2 * K, rt),
        rt,
        G(Y, et, u, dt),
        dt,
        G($, gt, u, lt),
        lt,
        Gt,
        Nt
      ), Nt), g !== 0 && (f = vt(f, G(G(4, Lt, u, et), et, g, rt), rt)), p !== 0 && (f = vt(f, G(G(4, Dt, -u, et), et, p, rt), rt));
    }
    if (h !== 0) {
      const $ = G(S, Ee, h, gt);
      f = vt(f, bt(
        G(M, rn, h, rt),
        rt,
        G($, gt, 2 * Q, lt),
        lt,
        wt
      ), wt);
      const Y = G(A, Qt, h, et);
      f = vt(f, Bt(
        G(Y, et, 2 * Q, rt),
        rt,
        G(Y, et, h, dt),
        dt,
        G($, gt, h, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  if (l !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || u !== 0 || h !== 0 ? (L = d * Q, O = Z * d, N = O - (O - d), F = d - N, O = Z * Q, C = O - (O - Q), D = Q - C, z = F * D - (L - N * C - F * C - N * D), X = H * h, O = Z * H, N = O - (O - H), F = H - N, O = Z * h, C = O - (O - h), D = h - C, j = F * D - (X - N * C - F * C - N * D), _ = z + j, I = _ - z, Et[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Et[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Et[2] = B - (q - I) + (_ - I), Et[3] = q, P = -W, U = -p, L = u * P, O = Z * u, N = O - (O - u), F = u - N, O = Z * P, C = O - (O - P), D = P - C, z = F * D - (L - N * C - F * C - N * D), X = K * U, O = Z * K, N = O - (O - K), F = K - N, O = Z * U, C = O - (O - U), D = U - C, j = F * D - (X - N * C - F * C - N * D), _ = z + j, I = _ - z, _t[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, _t[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, _t[2] = B - (q - I) + (_ - I), _t[3] = q, E = bt(4, Et, 4, _t, _e), L = d * h, O = Z * d, N = O - (O - d), F = d - N, O = Z * h, C = O - (O - h), D = h - C, z = F * D - (L - N * C - F * C - N * D), X = u * p, O = Z * u, N = O - (O - u), F = u - N, O = Z * p, C = O - (O - p), D = p - C, j = F * D - (X - N * C - F * C - N * D), _ = z - j, I = z - _, Zt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Zt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Zt[2] = B - (q - I) + (_ - I), Zt[3] = q, T = 4) : (_e[0] = 0, E = 1, Zt[0] = 0, T = 1), l !== 0) {
      const $ = G(E, _e, l, gt);
      f = vt(f, bt(
        G(b, on, l, rt),
        rt,
        G($, gt, 2 * J, lt),
        lt,
        wt
      ), wt);
      const Y = G(T, Zt, l, et);
      f = vt(f, Bt(
        G(Y, et, 2 * J, rt),
        rt,
        G(Y, et, l, dt),
        dt,
        G($, gt, l, lt),
        lt,
        Gt,
        Nt
      ), Nt), p !== 0 && (f = vt(f, G(G(4, Ct, l, et), et, p, rt), rt)), h !== 0 && (f = vt(f, G(G(4, Lt, -l, et), et, h, rt), rt));
    }
    if (g !== 0) {
      const $ = G(E, _e, g, gt);
      f = vt(f, bt(
        G(y, an, g, rt),
        rt,
        G($, gt, 2 * tt, lt),
        lt,
        wt
      ), wt);
      const Y = G(T, Zt, g, et);
      f = vt(f, Bt(
        G(Y, et, 2 * tt, rt),
        rt,
        G(Y, et, g, dt),
        dt,
        G($, gt, g, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  if (d !== 0 || p !== 0) {
    if (u !== 0 || h !== 0 || l !== 0 || g !== 0 ? (L = u * tt, O = Z * u, N = O - (O - u), F = u - N, O = Z * tt, C = O - (O - tt), D = tt - C, z = F * D - (L - N * C - F * C - N * D), X = K * g, O = Z * K, N = O - (O - K), F = K - N, O = Z * g, C = O - (O - g), D = g - C, j = F * D - (X - N * C - F * C - N * D), _ = z + j, I = _ - z, Et[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Et[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Et[2] = B - (q - I) + (_ - I), Et[3] = q, P = -Q, U = -h, L = l * P, O = Z * l, N = O - (O - l), F = l - N, O = Z * P, C = O - (O - P), D = P - C, z = F * D - (L - N * C - F * C - N * D), X = J * U, O = Z * J, N = O - (O - J), F = J - N, O = Z * U, C = O - (O - U), D = U - C, j = F * D - (X - N * C - F * C - N * D), _ = z + j, I = _ - z, _t[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, _t[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, _t[2] = B - (q - I) + (_ - I), _t[3] = q, v = bt(4, Et, 4, _t, Se), L = u * g, O = Z * u, N = O - (O - u), F = u - N, O = Z * g, C = O - (O - g), D = g - C, z = F * D - (L - N * C - F * C - N * D), X = l * h, O = Z * l, N = O - (O - l), F = l - N, O = Z * h, C = O - (O - h), D = h - C, j = F * D - (X - N * C - F * C - N * D), _ = z - j, I = z - _, Jt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Jt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Jt[2] = B - (q - I) + (_ - I), Jt[3] = q, x = 4) : (Se[0] = 0, v = 1, Jt[0] = 0, x = 1), d !== 0) {
      const $ = G(v, Se, d, gt);
      f = vt(f, bt(
        G(m, cn, d, rt),
        rt,
        G($, gt, 2 * H, lt),
        lt,
        wt
      ), wt);
      const Y = G(x, Jt, d, et);
      f = vt(f, Bt(
        G(Y, et, 2 * H, rt),
        rt,
        G(Y, et, d, dt),
        dt,
        G($, gt, d, lt),
        lt,
        Gt,
        Nt
      ), Nt), h !== 0 && (f = vt(f, G(G(4, Dt, d, et), et, h, rt), rt)), g !== 0 && (f = vt(f, G(G(4, Ct, -d, et), et, g, rt), rt));
    }
    if (p !== 0) {
      const $ = G(v, Se, p, gt);
      f = vt(f, bt(
        G(w, fn, p, rt),
        rt,
        G($, gt, 2 * W, lt),
        lt,
        wt
      ), wt);
      const Y = G(x, Jt, p, et);
      f = vt(f, Bt(
        G(Y, et, 2 * W, rt),
        rt,
        G(Y, et, p, dt),
        dt,
        G($, gt, p, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  return ce[f - 1];
}
function Ge(n, t, e, s, r, o, i, a) {
  const c = n - i, f = e - i, u = r - i, l = t - a, d = s - a, h = o - a, g = f * h, p = u * d, k = c * c + l * l, M = u * l, b = c * h, y = f * f + d * d, m = c * d, w = f * l, v = u * u + h * h, S = k * (g - p) + y * (M - b) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * k + (Math.abs(M) + Math.abs(b)) * y + (Math.abs(m) + Math.abs(w)) * v, x = yr * E;
  return S > x || -S > x ? S : Mr(n, t, e, s, r, o, i, a, E);
}
function Sr(n, t) {
  var e, s, r = 0, o, i, a, c, f, u, l, d = n[0], h = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], k = p.length - 1;
    if (u = p[0], u[0] !== p[k][0] && u[1] !== p[k][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = u[0] - d, a = u[1] - h, s; s < k; s++) {
      if (l = p[s + 1], c = l[0] - d, f = l[1] - h, a === 0 && f === 0) {
        if (c <= 0 && i >= 0 || i <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (o = ct(i, c, a, f, 0, 0), o === 0)
          return 0;
        (o > 0 && f > 0 && a <= 0 || o < 0 && f <= 0 && a > 0) && r++;
      }
      u = l, a = f, i = c;
    }
  }
  return r % 2 !== 0;
}
function un(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = gr(n), r = pr(t), o = r.type, i = t.bbox;
  let a = r.coordinates;
  if (i && Er(s, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Sr(s, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Er(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class _n {
  constructor(t = [], e = _r) {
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
      const c = i + 1;
      if (c < this.length && s(e[c], a) < 0 && (i = c, a = e[c]), s(a, o) >= 0) break;
      e[t] = a, t = i;
    }
    e[t] = o;
  }
}
function _r(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const Ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _n
}, Symbol.toStringTag, { value: "Module" })), Ut = 11102230246251565e-32, kt = 134217729, Ir = (3 + 8 * Ut) * Ut;
function hn(n, t, e, s, r) {
  let o, i, a, c, f = t[0], u = s[0], l = 0, d = 0;
  u > f == u > -f ? (o = f, f = t[++l]) : (o = u, u = s[++d]);
  let h = 0;
  if (l < n && d < e)
    for (u > f == u > -f ? (i = f + o, a = o - (i - f), f = t[++l]) : (i = u + o, a = o - (i - u), u = s[++d]), o = i, a !== 0 && (r[h++] = a); l < n && d < e; )
      u > f == u > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l]) : (i = o + u, c = i - o, a = o - (i - c) + (u - c), u = s[++d]), o = i, a !== 0 && (r[h++] = a);
  for (; l < n; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l], o = i, a !== 0 && (r[h++] = a);
  for (; d < e; )
    i = o + u, c = i - o, a = o - (i - c) + (u - c), u = s[++d], o = i, a !== 0 && (r[h++] = a);
  return (o !== 0 || h === 0) && (r[h++] = o), h;
}
function Nr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Me(n) {
  return new Float64Array(n);
}
const Tr = (3 + 16 * Ut) * Ut, Or = (2 + 12 * Ut) * Ut, Fr = (9 + 64 * Ut) * Ut * Ut, oe = Me(4), Xn = Me(8), zn = Me(12), Un = Me(16), At = Me(4);
function Br(n, t, e, s, r, o, i) {
  let a, c, f, u, l, d, h, g, p, k, M, b, y, m, w, v, S, E;
  const x = n - r, A = e - r, T = t - o, P = s - o;
  m = x * P, d = kt * x, h = d - (d - x), g = x - h, d = kt * P, p = d - (d - P), k = P - p, w = g * k - (m - h * p - g * p - h * k), v = T * A, d = kt * T, h = d - (d - T), g = T - h, d = kt * A, p = d - (d - A), k = A - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, oe[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, oe[1] = y - (M + l) + (l - v), E = b + M, l = E - b, oe[2] = b - (E - l) + (M - l), oe[3] = E;
  let U = Nr(4, oe), I = Or * i;
  if (U >= I || -U >= I || (l = n - x, a = n - (x + l) + (l - r), l = e - A, f = e - (A + l) + (l - r), l = t - T, c = t - (T + l) + (l - o), l = s - P, u = s - (P + l) + (l - o), a === 0 && c === 0 && f === 0 && u === 0) || (I = Fr * i + Ir * Math.abs(U), U += x * u + P * a - (T * f + A * c), U >= I || -U >= I)) return U;
  m = a * P, d = kt * a, h = d - (d - a), g = a - h, d = kt * P, p = d - (d - P), k = P - p, w = g * k - (m - h * p - g * p - h * k), v = c * A, d = kt * c, h = d - (d - c), g = c - h, d = kt * A, p = d - (d - A), k = A - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, At[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, At[1] = y - (M + l) + (l - v), E = b + M, l = E - b, At[2] = b - (E - l) + (M - l), At[3] = E;
  const O = hn(4, oe, 4, At, Xn);
  m = x * u, d = kt * x, h = d - (d - x), g = x - h, d = kt * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = T * f, d = kt * T, h = d - (d - T), g = T - h, d = kt * f, p = d - (d - f), k = f - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, At[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, At[1] = y - (M + l) + (l - v), E = b + M, l = E - b, At[2] = b - (E - l) + (M - l), At[3] = E;
  const N = hn(O, Xn, 4, At, zn);
  m = a * u, d = kt * a, h = d - (d - a), g = a - h, d = kt * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = c * f, d = kt * c, h = d - (d - c), g = c - h, d = kt * f, p = d - (d - f), k = f - p, S = g * k - (v - h * p - g * p - h * k), M = w - S, l = w - M, At[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, At[1] = y - (M + l) + (l - v), E = b + M, l = E - b, At[2] = b - (E - l) + (M - l), At[3] = E;
  const F = hn(N, zn, 4, At, Un);
  return Un[F - 1];
}
function qn(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), c = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return c;
  const f = Math.abs(i + a);
  return Math.abs(c) >= Tr * f ? c : -Br(n, t, e, s, r, o, f);
}
function Rr(n, t) {
  const e = new _n([], js);
  return Cr(n, e), Dr(e, t);
}
function js(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function Pr(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Cr(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      Yn(e[s], t);
  } else
    Yn(n, t);
}
var Ae = 0, Ie = 0, Ne = 0;
function Yn(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let o = 0; o < s[r].length; o++) {
      let i = s[r][o][0], a = null;
      Ie = Ie + 1;
      for (let c = 0; c < s[r][o].length - 1; c++) {
        a = s[r][o][c + 1];
        const f = new jn(i, Ae, Ie, Ne), u = new jn(a, Ae, Ie, Ne + 1);
        f.otherEvent = u, u.otherEvent = f, js(f, u) > 0 ? (u.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, u.isLeftEndpoint = !1), t.push(f), t.push(u), i = a, Ne = Ne + 1;
      }
    }
  Ae = Ae + 1;
}
var jn = class {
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
function Dr(n, t = !1) {
  const e = [], s = new _n([], Pr);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const o = new Lr(r);
      for (let i = 0; i < s.data.length; i++) {
        const a = s.data[i];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = Vr(o, a);
        c !== !1 && e.push(c);
      }
      s.push(o);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Lr = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function Vr(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, o = n.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, u = qn(e, s, r, o, i, a), l = qn(e, s, r, o, c, f);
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
  const d = (f - a) * (r - e) - (c - i) * (o - s), h = (c - i) * (s - a) - (f - a) * (e - i), g = (r - e) * (s - a) - (o - s) * (e - i);
  if (d === 0)
    return !1;
  const p = h / d, k = g / d;
  if (p >= 0 && p <= 1 && k >= 0 && k <= 1) {
    const M = e + p * (r - e), b = s + p * (o - s);
    return [M, b];
  }
  return !1;
}
function $r(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let o = [];
  n.type === "FeatureCollection" ? o = o.concat(n.features) : n.type === "Feature" ? o.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && o.push(ve(n)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(ve(t));
  const i = Rr(
    xt(o),
    r
  );
  let a = [];
  if (s) {
    const c = {};
    i.forEach((f) => {
      const u = f.join(",");
      c[u] || (c[u] = !0, a.push(f));
    });
  } else
    a = i;
  return xt(a.map((c) => se(c)));
}
function Xr(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function zr(n) {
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
function Ur(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return En(
    n,
    function(o) {
      e += o[0], s += o[1], r++;
    },
    !0
  ), se([e / r, s / r], t.properties);
}
var Te = { exports: {} }, De = { exports: {} }, qr = De.exports, Gn;
function Yr() {
  return Gn || (Gn = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(qr, function() {
      function e(b, y, m, w, v) {
        (function S(E, x, A, T, P) {
          for (; T > A; ) {
            if (T - A > 600) {
              var U = T - A + 1, I = x - A + 1, O = Math.log(U), N = 0.5 * Math.exp(2 * O / 3), F = 0.5 * Math.sqrt(O * N * (U - N) / U) * (I - U / 2 < 0 ? -1 : 1), C = Math.max(A, Math.floor(x - I * N / U + F)), D = Math.min(T, Math.floor(x + (U - I) * N / U + F));
              S(E, x, C, D, P);
            }
            var _ = E[x], B = A, V = T;
            for (s(E, A, x), P(E[T], _) > 0 && s(E, A, T); B < V; ) {
              for (s(E, B, V), B++, V--; P(E[B], _) < 0; ) B++;
              for (; P(E[V], _) > 0; ) V--;
            }
            P(E[A], _) === 0 ? s(E, A, V) : s(E, ++V, T), V <= x && (A = V + 1), x <= V && (T = V - 1);
          }
        })(b, y, m || 0, w || b.length - 1, v || r);
      }
      function s(b, y, m) {
        var w = b[y];
        b[y] = b[m], b[m] = w;
      }
      function r(b, y) {
        return b < y ? -1 : b > y ? 1 : 0;
      }
      var o = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function i(b, y, m) {
        if (!m) return y.indexOf(b);
        for (var w = 0; w < y.length; w++) if (m(b, y[w])) return w;
        return -1;
      }
      function a(b, y) {
        c(b, 0, b.children.length, y, b);
      }
      function c(b, y, m, w, v) {
        v || (v = k(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var S = y; S < m; S++) {
          var E = b.children[S];
          f(v, b.leaf ? w(E) : E);
        }
        return v;
      }
      function f(b, y) {
        return b.minX = Math.min(b.minX, y.minX), b.minY = Math.min(b.minY, y.minY), b.maxX = Math.max(b.maxX, y.maxX), b.maxY = Math.max(b.maxY, y.maxY), b;
      }
      function u(b, y) {
        return b.minX - y.minX;
      }
      function l(b, y) {
        return b.minY - y.minY;
      }
      function d(b) {
        return (b.maxX - b.minX) * (b.maxY - b.minY);
      }
      function h(b) {
        return b.maxX - b.minX + (b.maxY - b.minY);
      }
      function g(b, y) {
        return b.minX <= y.minX && b.minY <= y.minY && y.maxX <= b.maxX && y.maxY <= b.maxY;
      }
      function p(b, y) {
        return y.minX <= b.maxX && y.minY <= b.maxY && y.maxX >= b.minX && y.maxY >= b.minY;
      }
      function k(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function M(b, y, m, w, v) {
        for (var S = [y, m]; S.length; ) if (!((m = S.pop()) - (y = S.pop()) <= w)) {
          var E = y + Math.ceil((m - y) / w / 2) * w;
          e(b, E, y, m, v), S.push(y, E, E, m);
        }
      }
      return o.prototype.all = function() {
        return this._all(this.data, []);
      }, o.prototype.search = function(b) {
        var y = this.data, m = [];
        if (!p(b, y)) return m;
        for (var w = this.toBBox, v = []; y; ) {
          for (var S = 0; S < y.children.length; S++) {
            var E = y.children[S], x = y.leaf ? w(E) : E;
            p(b, x) && (y.leaf ? m.push(E) : g(b, x) ? this._all(E, m) : v.push(E));
          }
          y = v.pop();
        }
        return m;
      }, o.prototype.collides = function(b) {
        var y = this.data;
        if (!p(b, y)) return !1;
        for (var m = []; y; ) {
          for (var w = 0; w < y.children.length; w++) {
            var v = y.children[w], S = y.leaf ? this.toBBox(v) : v;
            if (p(b, S)) {
              if (y.leaf || g(b, S)) return !0;
              m.push(v);
            }
          }
          y = m.pop();
        }
        return !1;
      }, o.prototype.load = function(b) {
        if (!b || !b.length) return this;
        if (b.length < this._minEntries) {
          for (var y = 0; y < b.length; y++) this.insert(b[y]);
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
        return this.data = k([]), this;
      }, o.prototype.remove = function(b, y) {
        if (!b) return this;
        for (var m, w, v, S = this.data, E = this.toBBox(b), x = [], A = []; S || x.length; ) {
          if (S || (S = x.pop(), w = x[x.length - 1], m = A.pop(), v = !0), S.leaf) {
            var T = i(b, S.children, y);
            if (T !== -1) return S.children.splice(T, 1), x.push(S), this._condense(x), this;
          }
          v || S.leaf || !g(S, E) ? w ? (m++, S = w.children[m], v = !1) : S = null : (x.push(S), A.push(m), m = 0, w = S, S = S.children[0]);
        }
        return this;
      }, o.prototype.toBBox = function(b) {
        return b;
      }, o.prototype.compareMinX = function(b, y) {
        return b.minX - y.minX;
      }, o.prototype.compareMinY = function(b, y) {
        return b.minY - y.minY;
      }, o.prototype.toJSON = function() {
        return this.data;
      }, o.prototype.fromJSON = function(b) {
        return this.data = b, this;
      }, o.prototype._all = function(b, y) {
        for (var m = []; b; ) b.leaf ? y.push.apply(y, b.children) : m.push.apply(m, b.children), b = m.pop();
        return y;
      }, o.prototype._build = function(b, y, m, w) {
        var v, S = m - y + 1, E = this._maxEntries;
        if (S <= E) return a(v = k(b.slice(y, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(S) / Math.log(E)), E = Math.ceil(S / Math.pow(E, w - 1))), (v = k([])).leaf = !1, v.height = w;
        var x = Math.ceil(S / E), A = x * Math.ceil(Math.sqrt(E));
        M(b, y, m, A, this.compareMinX);
        for (var T = y; T <= m; T += A) {
          var P = Math.min(T + A - 1, m);
          M(b, T, P, x, this.compareMinY);
          for (var U = T; U <= P; U += x) {
            var I = Math.min(U + x - 1, P);
            v.children.push(this._build(b, U, I, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, o.prototype._chooseSubtree = function(b, y, m, w) {
        for (; w.push(y), !y.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, S = 1 / 0, E = void 0, x = 0; x < y.children.length; x++) {
            var A = y.children[x], T = d(A), P = (U = b, I = A, (Math.max(I.maxX, U.maxX) - Math.min(I.minX, U.minX)) * (Math.max(I.maxY, U.maxY) - Math.min(I.minY, U.minY)) - T);
            P < S ? (S = P, v = T < v ? T : v, E = A) : P === S && T < v && (v = T, E = A);
          }
          y = E || y.children[0];
        }
        var U, I;
        return y;
      }, o.prototype._insert = function(b, y, m) {
        var w = m ? b : this.toBBox(b), v = [], S = this._chooseSubtree(w, this.data, y, v);
        for (S.children.push(b), f(S, w); y >= 0 && v[y].children.length > this._maxEntries; ) this._split(v, y), y--;
        this._adjustParentBBoxes(w, v, y);
      }, o.prototype._split = function(b, y) {
        var m = b[y], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var S = this._chooseSplitIndex(m, v, w), E = k(m.children.splice(S, m.children.length - S));
        E.height = m.height, E.leaf = m.leaf, a(m, this.toBBox), a(E, this.toBBox), y ? b[y - 1].children.push(E) : this._splitRoot(m, E);
      }, o.prototype._splitRoot = function(b, y) {
        this.data = k([b, y]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, o.prototype._chooseSplitIndex = function(b, y, m) {
        for (var w, v, S, E, x, A, T, P = 1 / 0, U = 1 / 0, I = y; I <= m - y; I++) {
          var O = c(b, 0, I, this.toBBox), N = c(b, I, m, this.toBBox), F = (v = O, S = N, E = void 0, x = void 0, A = void 0, T = void 0, E = Math.max(v.minX, S.minX), x = Math.max(v.minY, S.minY), A = Math.min(v.maxX, S.maxX), T = Math.min(v.maxY, S.maxY), Math.max(0, A - E) * Math.max(0, T - x)), C = d(O) + d(N);
          F < P ? (P = F, w = I, U = C < U ? C : U) : F === P && C < U && (U = C, w = I);
        }
        return w || m - y;
      }, o.prototype._chooseSplitAxis = function(b, y, m) {
        var w = b.leaf ? this.compareMinX : u, v = b.leaf ? this.compareMinY : l;
        this._allDistMargin(b, y, m, w) < this._allDistMargin(b, y, m, v) && b.children.sort(w);
      }, o.prototype._allDistMargin = function(b, y, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, S = c(b, 0, y, v), E = c(b, m - y, m, v), x = h(S) + h(E), A = y; A < m - y; A++) {
          var T = b.children[A];
          f(S, b.leaf ? v(T) : T), x += h(S);
        }
        for (var P = m - y - 1; P >= y; P--) {
          var U = b.children[P];
          f(E, b.leaf ? v(U) : U), x += h(E);
        }
        return x;
      }, o.prototype._adjustParentBBoxes = function(b, y, m) {
        for (var w = m; w >= 0; w--) f(y[w], b);
      }, o.prototype._condense = function(b) {
        for (var y = b.length - 1, m = void 0; y >= 0; y--) b[y].children.length === 0 ? y > 0 ? (m = b[y - 1].children).splice(m.indexOf(b[y]), 1) : this.clear() : a(b[y], this.toBBox);
      }, o;
    });
  })(De)), De.exports;
}
const jr = /* @__PURE__ */ zr(Ar);
var ue = { exports: {} }, dn, Wn;
function Gr() {
  return Wn || (Wn = 1, dn = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = (r - s) / 2, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[s + f * 2 + 0], d = e[s + f * 2 + 1], h = e[s + u * 2 + 0], g = e[s + u * 2 + 1], p = d > i != g > i && o < (h - l) * (i - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), dn;
}
var gn, Kn;
function Wr() {
  return Kn || (Kn = 1, gn = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = r - s, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[f + s][0], d = e[f + s][1], h = e[u + s][0], g = e[u + s][1], p = d > i != g > i && o < (h - l) * (i - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), gn;
}
var Hn;
function Kr() {
  if (Hn) return ue.exports;
  Hn = 1;
  var n = Gr(), t = Wr();
  return ue.exports = function(s, r, o, i) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, o, i) : n(s, r, o, i);
  }, ue.exports.nested = t, ue.exports.flat = n, ue.exports;
}
var de = { exports: {} }, Hr = de.exports, Jn;
function Jr() {
  return Jn || (Jn = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(Hr, function(e) {
      const r = 33306690738754706e-32;
      function o(p, k, M, b, y) {
        let m, w, v, S, E = k[0], x = b[0], A = 0, T = 0;
        x > E == x > -E ? (m = E, E = k[++A]) : (m = x, x = b[++T]);
        let P = 0;
        if (A < p && T < M) for (x > E == x > -E ? (v = m - ((w = E + m) - E), E = k[++A]) : (v = m - ((w = x + m) - x), x = b[++T]), m = w, v !== 0 && (y[P++] = v); A < p && T < M; ) x > E == x > -E ? (v = m - ((w = m + E) - (S = w - m)) + (E - S), E = k[++A]) : (v = m - ((w = m + x) - (S = w - m)) + (x - S), x = b[++T]), m = w, v !== 0 && (y[P++] = v);
        for (; A < p; ) v = m - ((w = m + E) - (S = w - m)) + (E - S), E = k[++A], m = w, v !== 0 && (y[P++] = v);
        for (; T < M; ) v = m - ((w = m + x) - (S = w - m)) + (x - S), x = b[++T], m = w, v !== 0 && (y[P++] = v);
        return m === 0 && P !== 0 || (y[P++] = m), P;
      }
      function i(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, u = i(4), l = i(8), d = i(12), h = i(16), g = i(4);
      e.orient2d = function(p, k, M, b, y, m) {
        const w = (k - m) * (M - y), v = (p - y) * (b - m), S = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return S;
        const E = Math.abs(w + v);
        return Math.abs(S) >= a * E ? S : -(function(x, A, T, P, U, I, O) {
          let N, F, C, D, _, B, V, L, z, X, j, q, K, J, H, Q, tt, W;
          const st = x - U, R = T - U, $ = A - I, Y = P - I;
          _ = (H = (L = st - (V = (B = 134217729 * st) - (B - st))) * (X = Y - (z = (B = 134217729 * Y) - (B - Y))) - ((J = st * Y) - V * z - L * z - V * X)) - (j = H - (tt = (L = $ - (V = (B = 134217729 * $) - (B - $))) * (X = R - (z = (B = 134217729 * R) - (B - R))) - ((Q = $ * R) - V * z - L * z - V * X))), u[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), u[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, u[2] = q - (W - _) + (j - _), u[3] = W;
          let nt = (function(hr, Fn) {
            let Bn = Fn[0];
            for (let tn = 1; tn < hr; tn++) Bn += Fn[tn];
            return Bn;
          })(4, u), ot = c * O;
          if (nt >= ot || -nt >= ot || (N = x - (st + (_ = x - st)) + (_ - U), C = T - (R + (_ = T - R)) + (_ - U), F = A - ($ + (_ = A - $)) + (_ - I), D = P - (Y + (_ = P - Y)) + (_ - I), N === 0 && F === 0 && C === 0 && D === 0) || (ot = f * O + r * Math.abs(nt), (nt += st * D + Y * N - ($ * C + R * F)) >= ot || -nt >= ot)) return nt;
          _ = (H = (L = N - (V = (B = 134217729 * N) - (B - N))) * (X = Y - (z = (B = 134217729 * Y) - (B - Y))) - ((J = N * Y) - V * z - L * z - V * X)) - (j = H - (tt = (L = F - (V = (B = 134217729 * F) - (B - F))) * (X = R - (z = (B = 134217729 * R) - (B - R))) - ((Q = F * R) - V * z - L * z - V * X))), g[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), g[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, g[2] = q - (W - _) + (j - _), g[3] = W;
          const ht = o(4, u, 4, g, l);
          _ = (H = (L = st - (V = (B = 134217729 * st) - (B - st))) * (X = D - (z = (B = 134217729 * D) - (B - D))) - ((J = st * D) - V * z - L * z - V * X)) - (j = H - (tt = (L = $ - (V = (B = 134217729 * $) - (B - $))) * (X = C - (z = (B = 134217729 * C) - (B - C))) - ((Q = $ * C) - V * z - L * z - V * X))), g[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), g[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, g[2] = q - (W - _) + (j - _), g[3] = W;
          const Ft = o(ht, l, 4, g, d);
          _ = (H = (L = N - (V = (B = 134217729 * N) - (B - N))) * (X = D - (z = (B = 134217729 * D) - (B - D))) - ((J = N * D) - V * z - L * z - V * X)) - (j = H - (tt = (L = F - (V = (B = 134217729 * F) - (B - F))) * (X = C - (z = (B = 134217729 * C) - (B - C))) - ((Q = F * C) - V * z - L * z - V * X))), g[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), g[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, g[2] = q - (W - _) + (j - _), g[3] = W;
          const Ht = o(Ft, d, 4, g, h);
          return h[Ht - 1];
        })(p, k, M, b, y, m, E);
      }, e.orient2dfast = function(p, k, M, b, y, m) {
        return (k - m) * (M - y) - (p - y) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(de, de.exports)), de.exports;
}
var Qn;
function Qr() {
  if (Qn) return Te.exports;
  Qn = 1;
  var n = Yr(), t = jr, e = Kr(), s = Jr().orient2d;
  t.default && (t = t.default), Te.exports = r, Te.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var S = h(m), E = new n(16);
    E.toBBox = function(V) {
      return {
        minX: V[0],
        minY: V[1],
        maxX: V[0],
        maxY: V[1]
      };
    }, E.compareMinX = function(V, L) {
      return V[0] - L[0];
    }, E.compareMinY = function(V, L) {
      return V[1] - L[1];
    }, E.load(m);
    for (var x = [], A = 0, T; A < S.length; A++) {
      var P = S[A];
      E.remove(P), T = g(P, T), x.push(T);
    }
    var U = new n(16);
    for (A = 0; A < x.length; A++) U.insert(d(x[A]));
    for (var I = w * w, O = v * v; x.length; ) {
      var N = x.shift(), F = N.p, C = N.next.p, D = p(F, C);
      if (!(D < O)) {
        var _ = D / I;
        P = o(E, N.prev.p, F, C, N.next.next.p, _, U), P && Math.min(p(P, F), p(P, C)) <= _ && (x.push(N), x.push(g(P, N)), E.remove(P), U.remove(N), U.insert(d(N)), U.insert(d(N.next)));
      }
    }
    N = T;
    var B = [];
    do
      B.push(N.p), N = N.next;
    while (N !== T);
    return B.push(N.p), B;
  }
  function o(m, w, v, S, E, x, A) {
    for (var T = new t([], i), P = m.data; P; ) {
      for (var U = 0; U < P.children.length; U++) {
        var I = P.children[U], O = P.leaf ? k(I, v, S) : a(v, S, I);
        O > x || T.push({
          node: I,
          dist: O
        });
      }
      for (; T.length && !T.peek().node.children; ) {
        var N = T.pop(), F = N.node, C = k(F, w, v), D = k(F, S, E);
        if (N.dist < C && N.dist < D && f(v, F, A) && f(S, F, A)) return F;
      }
      P = T.pop(), P && (P = P.node);
    }
    return null;
  }
  function i(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (c(m, v) || c(w, v)) return 0;
    var S = M(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (S === 0) return 0;
    var E = M(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var x = M(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (x === 0) return 0;
    var A = M(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return A === 0 ? 0 : Math.min(S, E, x, A);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var S = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), x = Math.max(m[0], w[0]), A = Math.max(m[1], w[1]), T = v.search({ minX: S, minY: E, maxX: x, maxY: A }), P = 0; P < T.length; P++)
      if (l(T[P].p, T[P].next.p, m, w)) return !1;
    return !0;
  }
  function u(m, w, v) {
    return s(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function l(m, w, v, S) {
    return m !== S && w !== v && u(m, w, v) > 0 != u(m, w, S) > 0 && u(v, S, m) > 0 != u(v, S, w) > 0;
  }
  function d(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function h(m) {
    for (var w = m[0], v = m[0], S = m[0], E = m[0], x = 0; x < m.length; x++) {
      var A = m[x];
      A[0] < w[0] && (w = A), A[0] > S[0] && (S = A), A[1] < v[1] && (v = A), A[1] > E[1] && (E = A);
    }
    var T = [w, v, S, E], P = T.slice();
    for (x = 0; x < m.length; x++)
      e(m[x], T) || P.push(m[x]);
    return y(P);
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
    var v = m[0] - w[0], S = m[1] - w[1];
    return v * v + S * S;
  }
  function k(m, w, v) {
    var S = w[0], E = w[1], x = v[0] - S, A = v[1] - E;
    if (x !== 0 || A !== 0) {
      var T = ((m[0] - S) * x + (m[1] - E) * A) / (x * x + A * A);
      T > 1 ? (S = v[0], E = v[1]) : T > 0 && (S += x * T, E += A * T);
    }
    return x = m[0] - S, A = m[1] - E, x * x + A * A;
  }
  function M(m, w, v, S, E, x, A, T) {
    var P = v - m, U = S - w, I = A - E, O = T - x, N = m - E, F = w - x, C = P * P + U * U, D = P * I + U * O, _ = I * I + O * O, B = P * N + U * F, V = I * N + O * F, L = C * _ - D * D, z, X, j, q, K = L, J = L;
    L === 0 ? (X = 0, K = 1, q = V, J = _) : (X = D * V - _ * B, q = C * V - D * B, X < 0 ? (X = 0, q = V, J = _) : X > K && (X = K, q = V + D, J = _)), q < 0 ? (q = 0, -B < 0 ? X = 0 : -B > C ? X = K : (X = -B, K = C)) : q > J && (q = J, -B + D < 0 ? X = 0 : -B + D > C ? X = K : (X = -B + D, K = C)), z = X === 0 ? 0 : X / K, j = q === 0 ? 0 : q / J;
    var H = (1 - z) * m + z * v, Q = (1 - z) * w + z * S, tt = (1 - j) * E + j * A, W = (1 - j) * x + j * T, st = tt - H, R = W - Q;
    return st * st + R * R;
  }
  function b(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function y(m) {
    m.sort(b);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && u(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var S = [], E = m.length - 1; E >= 0; E--) {
      for (; S.length >= 2 && u(S[S.length - 2], S[S.length - 1], m[E]) <= 0; )
        S.pop();
      S.push(m[E]);
    }
    return S.pop(), w.pop(), w.concat(S);
  }
  return Te.exports;
}
var Zr = Qr();
const ti = /* @__PURE__ */ Xr(Zr);
function Zn(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (En(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = ti(e, t.concavity);
  return s.length > 3 ? ke([s], t.properties) : null;
}
const ts = Math.pow(2, -52), Oe = new Uint32Array(512);
class We {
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
  static from(t, e = ii, s = oi) {
    const r = t.length, o = new Float64Array(r * 2);
    for (let i = 0; i < r; i++) {
      const a = t[i];
      o[2 * i] = e(a), o[2 * i + 1] = s(a);
    }
    return new We(o);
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
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, u = -1 / 0;
    for (let x = 0; x < i; x++) {
      const A = t[2 * x], T = t[2 * x + 1];
      A < a && (a = A), T < c && (c = T), A > f && (f = A), T > u && (u = T), this._ids[x] = x;
    }
    const l = (a + f) / 2, d = (c + u) / 2;
    let h = 0, g = 0, p = 0;
    for (let x = 0, A = 1 / 0; x < i; x++) {
      const T = pn(l, d, t[2 * x], t[2 * x + 1]);
      T < A && (h = x, A = T);
    }
    const k = t[2 * h], M = t[2 * h + 1];
    for (let x = 0, A = 1 / 0; x < i; x++) {
      if (x === h) continue;
      const T = pn(k, M, t[2 * x], t[2 * x + 1]);
      T < A && T > 0 && (g = x, A = T);
    }
    let b = t[2 * g], y = t[2 * g + 1], m = 1 / 0;
    for (let x = 0; x < i; x++) {
      if (x === h || x === g) continue;
      const A = si(k, M, b, y, t[2 * x], t[2 * x + 1]);
      A < m && (p = x, m = A);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let T = 0; T < i; T++)
        this._dists[T] = t[2 * T] - t[0] || t[2 * T + 1] - t[1];
      ae(this._ids, this._dists, 0, i - 1);
      const x = new Uint32Array(i);
      let A = 0;
      for (let T = 0, P = -1 / 0; T < i; T++) {
        const U = this._ids[T], I = this._dists[U];
        I > P && (x[A++] = U, P = I);
      }
      this.hull = x.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(k, M, b, y, w, v) < 0) {
      const x = g, A = b, T = y;
      g = p, b = w, y = v, p = x, w = A, v = T;
    }
    const S = ri(k, M, b, y, w, v);
    this._cx = S.x, this._cy = S.y;
    for (let x = 0; x < i; x++)
      this._dists[x] = pn(t[2 * x], t[2 * x + 1], S.x, S.y);
    ae(this._ids, this._dists, 0, i - 1), this._hullStart = h;
    let E = 3;
    s[h] = e[p] = g, s[g] = e[h] = p, s[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, o.fill(-1), o[this._hashKey(k, M)] = h, o[this._hashKey(b, y)] = g, o[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let x = 0, A = 0, T = 0; x < this._ids.length; x++) {
      const P = this._ids[x], U = t[2 * P], I = t[2 * P + 1];
      if (x > 0 && Math.abs(U - A) <= ts && Math.abs(I - T) <= ts || (A = U, T = I, P === h || P === g || P === p)) continue;
      let O = 0;
      for (let _ = 0, B = this._hashKey(U, I); _ < this._hashSize && (O = o[(B + _) % this._hashSize], !(O !== -1 && O !== s[O])); _++)
        ;
      O = e[O];
      let N = O, F;
      for (; F = s[N], ct(U, I, t[2 * N], t[2 * N + 1], t[2 * F], t[2 * F + 1]) >= 0; )
        if (N = F, N === O) {
          N = -1;
          break;
        }
      if (N === -1) continue;
      let C = this._addTriangle(N, P, s[N], -1, -1, r[N]);
      r[P] = this._legalize(C + 2), r[N] = C, E++;
      let D = s[N];
      for (; F = s[D], ct(U, I, t[2 * D], t[2 * D + 1], t[2 * F], t[2 * F + 1]) < 0; )
        C = this._addTriangle(D, P, F, r[P], -1, r[D]), r[P] = this._legalize(C + 2), s[D] = D, E--, D = F;
      if (N === O)
        for (; F = e[N], ct(U, I, t[2 * F], t[2 * F + 1], t[2 * N], t[2 * N + 1]) < 0; )
          C = this._addTriangle(F, P, N, -1, r[N], r[F]), this._legalize(C + 2), r[F] = C, s[N] = N, E--, N = F;
      this._hullStart = e[P] = N, s[N] = e[D] = P, s[P] = D, o[this._hashKey(U, I)] = P, o[this._hashKey(t[2 * N], t[2 * N + 1])] = N;
    }
    this.hull = new Uint32Array(E);
    for (let x = 0, A = this._hullStart; x < E; x++)
      this.hull[x] = A, A = s[A];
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
    return Math.floor(ei(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const a = s[t], c = t - t % 3;
      if (i = c + (t + 2) % 3, a === -1) {
        if (o === 0) break;
        t = Oe[--o];
        continue;
      }
      const f = a - a % 3, u = c + (t + 1) % 3, l = f + (a + 2) % 3, d = e[i], h = e[t], g = e[u], p = e[l];
      if (ni(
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
        const M = s[l];
        if (M === -1) {
          let y = this._hullStart;
          do {
            if (this._hullTri[y] === l) {
              this._hullTri[y] = t;
              break;
            }
            y = this._hullPrev[y];
          } while (y !== this._hullStart);
        }
        this._link(t, M), this._link(a, s[i]), this._link(i, l);
        const b = f + (a + 1) % 3;
        o < Oe.length && (Oe[o++] = b);
      } else {
        if (o === 0) break;
        t = Oe[--o];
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
function ei(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function pn(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function ni(n, t, e, s, r, o, i, a) {
  const c = n - i, f = t - a, u = e - i, l = s - a, d = r - i, h = o - a, g = c * c + f * f, p = u * u + l * l, k = d * d + h * h;
  return c * (l * k - p * h) - f * (u * k - p * d) + g * (u * h - l * d) < 0;
}
function si(n, t, e, s, r, o) {
  const i = e - n, a = s - t, c = r - n, f = o - t, u = i * i + a * a, l = c * c + f * f, d = 0.5 / (i * f - a * c), h = (f * u - a * l) * d, g = (i * l - c * u) * d;
  return h * h + g * g;
}
function ri(n, t, e, s, r, o) {
  const i = e - n, a = s - t, c = r - n, f = o - t, u = i * i + a * a, l = c * c + f * f, d = 0.5 / (i * f - a * c), h = n + (f * u - a * l) * d, g = t + (i * l - c * u) * d;
  return { x: h, y: g };
}
function ae(n, t, e, s) {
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
    he(n, r, o), t[n[e]] > t[n[s]] && he(n, e, s), t[n[o]] > t[n[s]] && he(n, o, s), t[n[e]] > t[n[o]] && he(n, e, o);
    const a = n[o], c = t[a];
    for (; ; ) {
      do
        o++;
      while (t[n[o]] < c);
      do
        i--;
      while (t[n[i]] > c);
      if (i < o) break;
      he(n, o, i);
    }
    n[e + 1] = n[i], n[i] = a, s - o + 1 >= i - e ? (ae(n, t, o, s), ae(n, t, e, i - 1)) : (ae(n, t, e, i - 1), ae(n, t, o, s));
  }
}
function he(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function ii(n) {
  return n[0];
}
function oi(n) {
  return n[1];
}
class ai {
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
class es extends ai {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Rt(n) {
  return n % 3 === 2 ? n - 2 : n + 1;
}
function Ot(n) {
  return n % 3 === 0 ? n + 2 : n - 1;
}
function Ve(n, t, e, s, r, o, i, a) {
  const c = ct(n, t, r, o, i, a), f = ct(e, s, r, o, i, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const u = ct(r, o, n, t, e, s), l = ct(i, a, n, t, e, s);
  return u > 0 && l > 0 || u < 0 && l < 0 ? !1 : c === 0 && f === 0 && u === 0 && l === 0 ? !(Math.max(r, i) < Math.min(n, e) || Math.max(n, e) < Math.min(r, i) || Math.max(o, a) < Math.min(t, s) || Math.max(t, s) < Math.min(o, a)) : !0;
}
class ci {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ee extends ci {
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
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new es(o), this.consd = new es(o);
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
    const e = new ee({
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
    let a = 0, c = o;
    do {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const l = s[c], d = Rt(c);
      if (l === e)
        return this.protect(c);
      const h = Ot(c), g = s[h];
      if (g === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, g, l)) {
        c = h;
        break;
      }
      c = r[d];
    } while (c !== -1 && c !== o);
    let f = c, u = -1;
    for (; c !== -1; ) {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const l = r[c], d = Ot(c), h = Ot(l), g = Rt(l);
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
    const { halfedges: e } = this.del, s = this.flips, r = this.consd, o = e.length;
    let i, a = !(t && this.cleaned);
    do {
      i = 0;
      for (let c = 0; c < o; c++) {
        if (r.has(c) || !a && !s.has(c))
          continue;
        s.delete(c);
        const f = e[c];
        f !== -1 && (s.delete(f), this.isDelaunay(c) || (this.flipDiagonal(c), i++));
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
    const { triangles: s, halfedges: r } = this.del, o = s.length / 3, i = (g, p, k) => {
      const M = t(p), b = t(k);
      return t(g).some((y) => M.includes(y) && b.includes(y));
    }, a = (g) => i(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), c = (g, p, k, M) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[k * 2], g[k * 2 + 1], g[M * 2], g[M * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let k = 0; k < o; k++) p += c(g, s[k * 3], s[k * 3 + 1], s[k * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), u = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const k = s[g], M = s[Rt(g)], b = s[Ot(g)], y = s[Ot(p)];
      return e.every((m, w) => c(m, b, k, y) === f[w] && c(m, y, M, b) === f[w]);
    };
    let l = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < o; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const k = g * 3 + p;
            if (!u(k)) continue;
            const M = r[k], b = s[k], y = s[Rt(k)], m = s[Ot(k)], w = s[Ot(M)];
            if (!(i(m, b, w) && i(w, y, m))) {
              this.protect(this.flipDiagonal(k)), l++, d = !0;
              break;
            }
          }
    }
    let h = 0;
    for (let g = 0; g < o; g++) a(g) && h++;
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
    const s = this.vertMap[e], { triangles: r, halfedges: o } = this.del;
    if (!(s < r.length))
      return 1 / 0;
    let i = s, a, c = 0;
    do {
      if (++c > r.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (r[i] === t)
        return i;
      a = Rt(i), i = o[a];
    } while (i !== -1 && i !== s);
    return r[Rt(a)] === t ? -a : 1 / 0;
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
    const { triangles: e, halfedges: s } = this.del, r = this.flips, o = this.consd, i = s[t], a = Ot(t), c = Rt(t), f = Ot(i), u = Rt(i), l = s[a], d = s[f];
    if (o.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], s[t] = d, r.set(t, r.has(f)) || o.set(t, o.has(f)), d !== -1 && (s[d] = t), s[a] = f, e[i] = e[a], s[i] = l, r.set(i, r.has(a)) || o.set(i, o.has(a)), l !== -1 && (s[l] = i), s[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(i), this.markFlip(u), r.add(a), o.delete(a), r.add(f), o.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(i), this.updateVert(u), a;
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
    return Ge(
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
    const o = e[Ot(t)], i = e[t], a = e[Rt(t)], c = e[Ot(r)];
    return !this.inCircle(o, i, a, c);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.vertMap, o = e[t];
    let i = Ot(t), a = s[i];
    for (; a !== -1 && a !== t; )
      i = Ot(a), a = s[i];
    return r[o] = i, i;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, s, r) {
    const o = this.del.coords;
    return t === s || t === r || e === s || e === r ? !1 : Ve(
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
  static intersectSegments = Ve;
}
const ns = 1e12, ss = 500;
function be(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= ns && Math.abs(e) <= ns;
}
const An = "pairs of finite numbers with absolute values at most 1e12";
function In(n, t) {
  const e = Math.max(n, t);
  return e > ss ? `too many bends (${e} on one side; at most ${ss})` : void 0;
}
function Fe(n, t, e) {
  return yn(n, t, e).tin;
}
function yn(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const o = n.features.map(
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < o.length; p++)
    if (!be(o[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${An}`
      );
  let i = r?.snapshot ? ee.restore(r.snapshot) : void 0;
  const a = i ? void 0 : We.from(o);
  let c = i ? i.del : a, f = 0, u;
  const l = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!i) {
      i = new ee(c);
      try {
        i.constrainAll(t);
      } catch (M) {
        if (!s?.allowUnusableBoundary) throw M;
        return { tin: xt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = i.snapshot());
    }
    const p = s ? r?.snapshot ?? i.snapshot() : void 0, k = (M) => {
      const b = ee.restore(p);
      return b.constrainAll(M), b;
    };
    for (const M of s?.hull ?? [])
      try {
        i.constrainOne(M[0], M[1]), l.push(M);
      } catch {
        i = k(l);
      }
    s?.boundary && (u = fi(i, s.boundary), u || (i = k(l))), s && ({ remaining: f } = i.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), f -= u?.size ?? 0), c = i.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    u?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const h = ["a", "b", "c"];
  return { tin: xt(
    d.map((p) => {
      const k = {}, M = p.map((b, y) => {
        const m = n.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : k[h[y]] = m.properties[e], v;
      });
      return M[3] = M[0], ke([M], k);
    })
  ), remaining: f, hasBoundary: u !== void 0, hull: l };
}
function fi(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, o = (f) => {
    const u = s[f], l = s[Rt(f)];
    return e.get(u) === l || e.get(l) === u;
  }, i = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const u = Math.floor(f / 3);
    i.has(u) || (i.add(u), a.push(u));
  };
  for (let f = 0; f < r.length; f++)
    r[f] === -1 && !o(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let u = a[f] * 3; u < a[f] * 3 + 3; u++) {
      if (!e.has(s[u])) return;
      r[u] !== -1 && !o(u) && c(r[u]);
    }
  return i;
}
function re(n) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (n.forEach(([c, f], u) => {
    const l = `${c}:${f}`;
    t.has(l) || (t.add(l), e.push({ i: u, x: c, y: f }));
  }), e.length < 3) return [];
  const s = (c, f, u) => ct(c.x, c.y, f.x, f.y, u.x, u.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), o = (c) => {
    const f = [];
    for (const u of c) {
      for (; f.length >= 2 && s(f[f.length - 2], f[f.length - 1], u) <= 0; ) f.pop();
      f.push(u);
    }
    return f.pop(), f;
  }, i = [...o(r), ...o([...r].reverse())];
  if (i.length < 3) return [];
  const a = [];
  for (let c = 0; c < i.length; c++) {
    const f = i[c], u = i[(c + 1) % i.length], l = u.x - f.x, d = u.y - f.y, h = l * l + d * d, g = e.filter((k) => k !== f && k !== u && s(f, u, k) === 0).map((k) => ({ r: k, t: ((k.x - f.x) * l + (k.y - f.y) * d) / h })).filter(({ t: k }) => k > 0 && k < 1).sort((k, M) => k.t - M.t).map(({ r: k }) => k), p = [f, ...g, u];
    for (let k = 0; k + 1 < p.length; k++) a.push([p[k].i, p[k + 1].i]);
  }
  return a;
}
function ge([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function Vt(n, t, e) {
  return se(n, { target: { geom: t, index: e } });
}
function te(n) {
  return se(n.properties.target.geom, {
    target: {
      geom: n.geometry.coordinates,
      index: n.properties.target.index
    }
  });
}
function rs(n, t) {
  const e = n.length, s = t.geometry.coordinates;
  return Array.from({ length: e }, (r, o) => o).map((r) => {
    const o = (r + 1) % e, i = n[r], a = n[o], c = i.geometry.coordinates, f = Math.atan2(
      c[0] - s[0],
      c[1] - s[1]
    ), u = [t, i, a, t].map(
      (h) => h.geometry.coordinates
    ), l = {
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
    }, d = xt([
      ke([u], l)
    ]);
    return [f, d];
  }).reduce(
    (r, o) => (r[0].push(o[0]), r[1].push(o[1]), r),
    [[], []]
  );
}
const Nn = [0.1, 0.15, 0.225, 0.34, 0.5];
function li(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function is(n, t, e) {
  return Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
}
function $e(n, t = -1) {
  let e = 0;
  for (const s of n.features) {
    const { a: r, b: o, c: i } = s.properties;
    if (![r, o, i].some(
      ({ index: l }) => typeof l == "string" && l.startsWith("b")
    ))
      continue;
    const [a, c, f] = s.geometry.coordinates[0];
    is(a, c, f) * is(r.geom, o.geom, i.geom) * t <= 0 && e++;
  }
  return e;
}
function le(n, t, e) {
  if (n.some(([i, a]) => i === t[0] && a === t[1])) return !1;
  const s = n.map(
    ([i, a]) => Math.atan2(a - t[1], i - t[0])
  ), r = 2 * Math.PI;
  let o = 0;
  for (let i = 0; i < s.length; i++) {
    const c = (e * (s[(i + 1) % s.length] - s[i]) + r) % r;
    if (!(c > 0 && c < Math.PI)) return !1;
    o += c;
  }
  return Math.abs(o - r) < 1e-6;
}
function ui(n, t) {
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
function os(n, t, e, s, r, o = /* @__PURE__ */ new Set(), i) {
  const { minx: a, maxx: c, miny: f, maxy: u, centroid: l } = n, d = c - a, h = u - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let k = 1;
  for (const [S, E] of e.edges)
    S < s && p[S].push(k), p[E].push(k), E < s && k++;
  const M = (S) => S.slice(0, g).map(({ geometry: E }) => E.coordinates), b = re(M(e.forw)), y = {
    forw: b.filter((S) => !o.has(ge(S))),
    bakw: re(M(e.bakw))
  }, m = [0], w = (S) => S >= g ? m : p[S];
  let v;
  for (const S of Nn) {
    const E = i?.get(S) ?? { forwReuse: {} };
    i?.set(S, E);
    const x = E.vertices ?? (E.vertices = ui(
      t(
        {
          ...n,
          minx: a - S * d,
          maxx: c + S * d,
          miny: f - S * h,
          maxy: u + S * h
        },
        !0
      ),
      e
    ));
    if (r && (x.length < 4 || !x.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = x.map(
      ({ forw: X, bakw: j }, q) => Vt(X, j, `b${q}`)
    ), T = xt([...e.forw, ...A]), P = xt([
      ...e.bakw,
      ...A.map(te)
    ]), U = [T, P].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [j, q]
            }
          }) => [j, q]
        )
      )
    ), O = r !== void 0 || le(
      x.map((X) => X.forw),
      l.forw,
      -1
    ) && le(
      x.map((X) => X.bakw),
      l.bakw,
      1
    ) ? x.map((X, j) => [
      g + j,
      g + (j + 1) % x.length
    ]) : void 0, N = { groupsOf: w, planes: U, boundary: O, allowUnusableBoundary: r !== void 0 }, F = r?.orientation ?? -1, C = yn(
      T,
      e.edges,
      "target",
      { ...N, hull: y.forw },
      E.forwReuse
    ), D = E.geographic ?? (E.geographic = (() => {
      const X = yn(P, e.edges, "target", {
        ...N,
        hull: y.bakw
      });
      return { built: X, flips: $e(X.tin, F) };
    })()), _ = D.built, B = C.tin, V = {
      ..._.tin,
      features: [..._.tin.features]
    }, L = $e(B, F) + D.flips, z = {
      vertices: x,
      forw: B,
      bakw: V,
      diagnostics: {
        margin: S,
        boundaryTriangleFlips: L,
        remainingForbiddenTriangles: C.remaining + _.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && _.hasBoundary,
      forwHull: { all: b, applied: C.hull }
    };
    if (r) {
      if (r.accept(z)) return z;
      continue;
    }
    if (L === 0 && z.hasBoundary)
      return z;
    li(z, v) && (v = z);
  }
  return v;
}
const as = 1e-9;
function hi(n, t) {
  const e = [[], [], [], []], s = [];
  return Object.keys(n).forEach((r) => {
    const o = n[r], i = o.forw, a = o.bakw, c = [
      i[0] - t.forw[0],
      i[1] - t.forw[1]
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
function Gs(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: o, bakw: i } = r, a = Math.hypot(o[0], o[1]), c = Math.hypot(i[0], i[1]);
    if (c === 0) return;
    const f = a / c, u = Math.atan2(o[0], o[1]) - Math.atan2(i[0], i[1]);
    t = Math.min(t, f), e += Math.cos(u), s += Math.sin(u);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const di = 0.6, gi = 3, pi = 0.5;
function mi(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += i[0] * i[0] + i[1] * i[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= pi)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function wi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= di * e);
  return mi(s.length >= gi ? s : n) ?? Gs(n);
}
function vi(n, t, e, s) {
  const { perQuad: r, aggregate: o } = hi(n, t), i = r.every((u) => u.length > 0), a = e === "birdeye" ? i ? r : [o] : [o], c = s === "farLsq" ? wi : Gs, f = a.map((u) => c(u));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function bi(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function yi(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], o = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], i = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + o * Math.sin(i),
    t.bakw[1] - o * Math.cos(i)
  ];
}
function xi(n, t, e, s) {
  const r = t[0] - n[0], o = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = s[0] - e[0], a = s[1] - e[1], c = e[0] - n[0], f = e[1] - n[1], u = r * a - o * i;
  if (Math.abs(u) < 1e-12) return null;
  const l = (c * a - f * i) / u, d = (c * o - f * r) / u;
  return l <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: l, point: [n[0] + l * r, n[1] + l * o] };
}
function ki(n, t, e) {
  const s = e.length;
  let r = -1 / 0, o = null;
  for (let i = 0; i < s; i++) {
    const a = (i + 1) % s, c = xi(
      n,
      t,
      e[i].bakw,
      e[a].bakw
    );
    c && c.t > r && (r = c.t, o = c.point);
  }
  return o;
}
function Xe(n, t) {
  return Math.floor(xn(n, t) / 10) % 36;
}
function xn(n, t) {
  const s = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function cs(n, t, e, s, r, o) {
  const i = t[0] - n[0], a = t[1] - n[1];
  if (i === 0 && a === 0) return null;
  const c = [];
  if (i !== 0)
    for (const u of [e, s]) {
      const l = (u - n[0]) / i;
      if (l > 0) {
        const d = n[1] + l * a;
        d >= r && d <= o && c.push({ t: l, x: u, y: d });
      }
    }
  if (a !== 0)
    for (const u of [r, o]) {
      const l = (u - n[1]) / a;
      if (l > 0) {
        const d = n[0] + l * i;
        d >= e && d <= s && c.push({ t: l, x: d, y: u });
      }
    }
  if (c.length === 0) return null;
  c.sort((u, l) => u.t - l.t);
  const f = c[0];
  return [f.x, f.y];
}
function Mi(n, t, e, s) {
  const r = n[0], o = n[1], i = t[0], a = t[1], c = e[0], f = e[1], u = s[0], l = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(u) && Number.isFinite(l)) || r === c || r === u || i === c || i === u || r === i && o === a || c === u && f === l) {
    const B = $r(Cn([n, t]), Cn([e, s]));
    return B.features.length > 0 && B.features[0].geometry ? B.features[0].geometry.coordinates : null;
  }
  const d = r > i || r === i && o > a, h = d ? i : r, g = d ? a : o, p = d ? r : i, k = d ? o : a, M = c > u || c === u && f > l, b = M ? u : c, y = M ? l : f, m = M ? c : u, w = M ? f : l;
  let v, S, E, x, A, T, P, U;
  if (h < b) {
    if (p < b) return null;
    v = b, S = y, E = m, x = w, A = h, T = g, P = p, U = k;
  } else {
    if (m < h) return null;
    v = h, S = g, E = p, x = k, A = b, T = y, P = m, U = w;
  }
  const I = ct(v, S, E, x, A, T), O = ct(v, S, E, x, P, U);
  if (I > 0 && O > 0 || I < 0 && O < 0) return null;
  const N = (U - T) * (E - v) - (P - A) * (x - S), F = (P - A) * (S - T) - (U - T) * (v - A), C = (E - v) * (S - T) - (x - S) * (v - A);
  if (N === 0) return null;
  const D = F / N, _ = C / N;
  return D >= 0 && D <= 1 && _ >= 0 && _ <= 1 ? [v + D * (E - v), S + D * (x - S)] : null;
}
function fs(n, t, e) {
  const s = n.length, r = new Array(s).fill(1);
  for (const o of t)
    for (let i = 0; i < s; i++) {
      const a = (i + 1) % s, c = Mi(
        n[i].bakw,
        n[a].bakw,
        e.bakw,
        o.bakw
      );
      if (c) {
        const f = Math.sqrt(
          Math.pow(o.bakw[0] - e.bakw[0], 2) + Math.pow(o.bakw[1] - e.bakw[1], 2)
        ), u = Math.sqrt(
          Math.pow(c[0] - e.bakw[0], 2) + Math.pow(c[1] - e.bakw[1], 2)
        ), l = f / u;
        l > r[i] && (r[i] = l), l > r[a] && (r[a] = l);
      }
    }
  n.forEach((o, i) => {
    const a = r[i];
    o.bakw = [
      (o.bakw[0] - e.bakw[0]) * a + e.bakw[0],
      (o.bakw[1] - e.bakw[1]) * a + e.bakw[1]
    ];
  });
}
function Tn(n, t, e, s, r) {
  const { convexBuf: o, centroid: i, allGcps: a, minx: c, maxx: f, miny: u, maxy: l } = n, d = r ? void 0 : vi(o, i, t, s), g = [
    [c, u],
    [f, u],
    [f, l],
    [c, l]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : yi(
      E,
      i,
      d[bi(E, i.forw)]
    )
  }));
  if (g.sort(
    (E, x) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(x.forw[0] - i.forw[0], x.forw[1] - i.forw[1])
  ), r || fs(g, a, i), !e || n.ring?.cornersOnly) return g;
  const p = 4, k = g.map(
    (E) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1])
  ), M = g.map(
    (E) => Math.atan2(
      E.bakw[0] - i.bakw[0],
      -(E.bakw[1] - i.bakw[1])
    )
  );
  function b(E) {
    for (let x = 0; x < p; x++) {
      const A = (x + 1) % p, T = k[x], P = x < p - 1 ? k[A] : k[A] + 2 * Math.PI;
      let U = E;
      for (; U < T; ) U += 2 * Math.PI;
      for (; U >= T + 2 * Math.PI; ) U -= 2 * Math.PI;
      if (U >= T && U < P)
        return { i: x, j: A, frac: (U - T) / (P - T) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function y(E) {
    const { i: x, j: A, frac: T } = b(E), P = M[x];
    let I = M[A] - P;
    for (; I > Math.PI; ) I -= 2 * Math.PI;
    for (; I < -Math.PI; ) I += 2 * Math.PI;
    return P + T * I;
  }
  const m = new Set(
    g.map(
      (E) => Math.floor(xn(E.forw, i.forw) / 10) % 36
    )
  ), w = a.map((E) => ({
    forw: E.forw,
    bakw: E.bakw,
    angleDeg: xn(E.forw, i.forw),
    forwDist: Math.hypot(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1])
  })), v = [];
  for (let E = 0; E < 36; E++) {
    if (m.has(E) || n.ring?.skipBins?.has(E)) continue;
    const x = E * 10, A = w.filter((_) => {
      if (_.forwDist === 0) return !1;
      const B = ((_.angleDeg - x) % 360 + 360) % 360;
      return B < 10 + as || B > 360 - as;
    });
    let T = null;
    if (A.length > 0) {
      const _ = A.reduce((B, V) => V.forwDist > B.forwDist ? V : B);
      T = cs(i.forw, _.forw, c, f, u, l);
    }
    if (!T) {
      const _ = (x + 5) % 360 * (Math.PI / 180), B = [
        i.forw[0] + Math.sin(_),
        i.forw[1] + Math.cos(_)
      ];
      T = cs(i.forw, B, c, f, u, l);
    }
    if (!T) continue;
    const [P, U] = T, I = 1e-9 * Math.max(f - c, l - u);
    if ([...g, ...v].some(
      (_) => Math.abs(_.forw[0] - P) <= I && Math.abs(_.forw[1] - U) <= I
    )) continue;
    if (r) {
      v.push({ forw: T, bakw: r(T) });
      continue;
    }
    const O = [T[0] - i.forw[0], T[1] - i.forw[1]], N = Math.atan2(O[0], O[1]), F = y(N), C = [
      i.bakw[0] + Math.sin(F),
      i.bakw[1] - Math.cos(F)
    ], D = ki(i.bakw, C, g);
    D && v.push({ forw: T, bakw: D });
  }
  const S = [...g, ...v];
  return S.sort(
    (E, x) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(x.forw[0] - i.forw[0], x.forw[1] - i.forw[1])
  ), r || fs(S, a, i), S;
}
function Ws(n, t = !1) {
  return Tn(n, "plain", t, t ? "farLsq" : "min");
}
function Ks(n, t = !1) {
  return Tn(n, "birdeye", t, "min");
}
function Hs(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Tn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const o = `${s}:${r}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
const ls = (n) => typeof n == "string" && n.startsWith("b");
function Si(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((c) => s.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Ei(n) {
  const t = n.features.map((a) => {
    const { a: c, b: f, c: u } = a.properties, l = [c.geom, f.geom, u.geom], d = a.geometry.coordinates[0].slice(0, 3), h = l.map(([M]) => M), g = l.map(([, M]) => M), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), k = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [c.index, f.index, u.index],
      f: d,
      g: l,
      sign: k,
      ratio: p * k,
      aux: [c.index, f.index, u.index].some(ls),
      minx: Math.min(...h),
      maxx: Math.max(...h),
      miny: Math.min(...g),
      maxy: Math.max(...g)
    };
  }), e = t.map((a) => a.ratio), s = e.reduce((a, c) => a + c, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((a, c) => {
    a.aux && (e[c] === 0 || e[c] !== s) && r.add(c);
  });
  const o = t.map((a, c) => c).sort((a, c) => t[a].minx - t[c].minx);
  for (let a = 0; a < o.length; a++) {
    const c = t[o[a]];
    if (c.sign !== 0)
      for (let f = a + 1; f < o.length; f++) {
        const u = t[o[f]];
        if (u.minx >= c.maxx) break;
        u.sign === 0 || u.miny >= c.maxy || c.miny >= u.maxy || !c.aux && !u.aux || Si(c, u) && (r.add(o[a]), r.add(o[f]));
      }
  }
  const i = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      ls(c) && i.set(String(c), t[a].f[f]);
    });
  return [...i.values()];
}
function ua(n) {
  return Le(n, 1 / 0);
}
const us = 1e5, _i = 16;
function Le(n, t) {
  return Ai(n), new Ii(n).findSegmentIntersections(t).map(
    (r) => se([r.x, r.y])
  );
}
function Ai(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    ye(s) || ne(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, o = s.length; r < o; r++) {
      const i = s[r];
      (!ye(i) || !Number.isFinite(i[0]) || !Number.isFinite(i[1])) && ne(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(i)}`
      );
    }
  }
}
class Ii {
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
    (o != this._xx.length || this._xx.length != this._yy.length) && ne("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new Wi(this._xx, this._yy);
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
    const r = s.length, o = new Float64Array(r * 4), i = new xe();
    let a = 0, c, f, u;
    for (let l = 0; l < r; l++)
      c = s[l], c > 0 && (f = l * 4, u = Ki(t, e, a, c), o[f++] = u[0], o[f++] = u[1], o[f++] = u[2], o[f] = u[3], a += c, i.mergeBounds(u));
    return {
      bb: o,
      bounds: i
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new xe();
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
    let c = s ? this._ii[r] : this._ii[r] + i - 1, f = c, u = 0;
    for (let l = 1; l < i; l++)
      f += a, (o === 0 || this._zz[f] >= o) && (e(c, f, this._xx, this._yy), c = f, u++);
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
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, o = this.calcSegmentIntersectionStripeCount(), i = new Uint32Array(o), a = o > 1 ? (y) => Math.floor((o - 1) * (y - s) / r) : () => 0, c = o + 1;
    let f;
    this.forEachSegment(
      (y, m, w, v) => {
        let S = a(v[y]);
        const E = a(v[m]);
        let x = 0;
        for (; i[S] = i[S] + 2, S != E; )
          x++, x > c && ne(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const u = this.getUint32Array(Oi(i));
    let l = 0;
    const d = [];
    Fi(i, (y) => {
      const m = l;
      l += y, d.push(u.subarray(m, l));
    }), Bi(i, 0), this.forEachSegment(
      (y, m, w, v) => {
        let S = a(v[y]);
        const E = a(v[m]);
        let x, A, T = 0;
        for (; x = i[S], i[S] = x + 2, A = d[S], A[x] = y, A[x + 1] = m, S != E; )
          T++, T > c && ne(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * _i;
    let p = 0;
    const k = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map(), b = (y) => {
      p++;
      const m = Gi(y);
      return k.has(m) || (k.add(m), M.set(`${y.x}:${y.y}`, y)), M.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < o && !Ri(d[f], h.xx, h.yy, b); f++)
        ;
    return Array.from(M.values());
  }
}
function ne(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function ye(n) {
  return n ? Ti(n) ? !0 : Ni(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function Ni(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Ti(n) {
  return Array.isArray(n);
}
function Oi(n, t) {
  ye(n) || ne("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, o = n.length; r < o; r++)
    s = n[r], s && (e += s);
  return e;
}
function Fi(n, t, e) {
  if (!ye(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function Bi(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function Ri(n, t, e, s) {
  const r = n.length - 2;
  let o, i, a, c, f, u, l, d, h, g, p, k, M, b, y, m, w;
  for (qi(t, n), m = 0; m < r; ) {
    for (o = n[m], i = n[m + 1], f = t[o], u = t[i], h = e[o], g = e[i], w = m; w < r && (w += 2, a = n[w], l = t[a], !(u < l)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], k = e[c], h >= p) {
        if (h > k && g > p && g > k) continue;
      } else if (h < k && g < p && g < k) continue;
      if (!(o == a || o == c || i == a || i == c) && (M = Pi(
        f,
        h,
        u,
        g,
        l,
        p,
        d,
        k
      ), M && (b = [o, i], y = [a, c], s(ds(M, b, y, t, e)) || M.length == 4 && s(ds(M.slice(2), b, y, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Pi(n, t, e, s, r, o, i, a) {
  const c = Ci(n, t, e, s, r, o, i, a);
  let f = null;
  return c && (f = Di(n, t, e, s, r, o, i, a), f ? Ui(n, t, e, s, r, o, i, a) && (f = null) : f = zi(n, t, e, s, r, o, i, a)), f;
}
function Ci(n, t, e, s, r, o, i, a) {
  return pe(n, t, e, s, r, o) * pe(n, t, e, s, i, a) <= 0 && pe(r, o, i, a, n, t) * pe(r, o, i, a, e, s) <= 0;
}
function pe(n, t, e, s, r, o) {
  return Js(n - r, t - o, e - r, s - o);
}
function Js(n, t, e, s) {
  return n * s - t * e;
}
function Di(n, t, e, s, r, o, i, a) {
  let c = Be(n, t, e, s, r, o, i, a), f;
  return c && (f = Vi(c[0], c[1], n, t, e, s, r, o, i, a), f == 1 ? c = Be(e, s, n, t, r, o, i, a) : f == 2 ? c = Be(r, o, i, a, n, t, e, s) : f == 3 && (c = Be(i, a, r, o, n, t, e, s))), c && Xi(c, n, t, e, s, r, o, i, a), c;
}
function Be(n, t, e, s, r, o, i, a) {
  const c = Js(e - n, s - t, i - r, a - o), f = 1e-18;
  let u;
  if (c === 0) return null;
  const l = pe(r, o, i, a, n, t) / c;
  return c <= f && c >= -f ? u = Li(n, t, e, s, r, o, i, a) : u = [n + l * (e - n), t + l * (s - t)], u;
}
function Li(n, t, e, s, r, o, i, a) {
  let c = null;
  return !$t(n, r, i) && !$t(t, o, a) ? c = [n, t] : !$t(e, r, i) && !$t(s, o, a) ? c = [e, s] : !$t(r, n, e) && !$t(o, t, s) ? c = [r, o] : !$t(i, n, e) && !$t(a, t, s) && (c = [i, a]), c;
}
function $t(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function Vi(n, t, ...e) {
  let s = -1, r = 1 / 0, o;
  for (let i = 0, a = 0, c = e.length; a < c; i++, a += 2)
    o = $i(n, t, e[a], e[a + 1]), o < r && (r = o, s = i);
  return s;
}
function $i(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function Xi(n, t, e, s, r, o, i, a, c) {
  let f = n[0], u = n[1];
  f = Re(f, t, s), f = Re(f, o, a), u = Re(u, e, r), u = Re(u, i, c), n[0] = f, n[1] = u;
}
function Re(n, t, e) {
  let s;
  return $t(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function zi(n, t, e, s, r, o, i, a) {
  const c = Math.min(n, e, r, i), f = Math.max(n, e, r, i), u = Math.min(t, s, o, a), l = Math.max(t, s, o, a), d = l - u > f - c;
  let h = [];
  return (d ? Wt(t, u, l) : Wt(n, c, f)) && h.push(n, t), (d ? Wt(s, u, l) : Wt(e, c, f)) && h.push(e, s), (d ? Wt(o, u, l) : Wt(r, c, f)) && h.push(r, o), (d ? Wt(a, u, l) : Wt(i, c, f)) && h.push(i, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function Ui(n, t, e, s, r, o, i, a) {
  return n == r && t == o || n == i && t == a || e == r && s == o || e == i && s == a;
}
function Wt(n, t, e) {
  return n > t && n < e;
}
function qi(n, t) {
  Yi(n, t), Qs(n, t, 0, t.length - 2);
}
function Yi(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && ji(t, e, e + 1);
}
function ji(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function Qs(n, t, e, s) {
  let r = e, o = s, i, a;
  for (; r < s; ) {
    for (i = n[t[e + s >> 2 << 1]]; r <= o; ) {
      for (; n[t[r]] < i; ) r += 2;
      for (; n[t[o]] > i; ) o -= 2;
      r <= o && (a = t[r], t[r] = t[o], t[o] = a, a = t[r + 1], t[r + 1] = t[o + 1], t[o + 1] = a, r += 2, o -= 2);
    }
    if (o - e < 40 ? hs(n, t, e, o) : Qs(n, t, e, o), s - r < 40) {
      hs(n, t, r, s);
      return;
    }
    e = r, o = s;
  }
}
function hs(n, t, e, s) {
  let r, o;
  for (let i = e + 2; i <= s; i += 2) {
    r = t[i], o = t[i + 1];
    let a;
    for (a = i - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = o;
  }
}
function ds(n, t, e, s, r) {
  const o = n[0], i = n[1];
  t = gs(o, i, t[0], t[1], s, r), e = gs(o, i, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: o, y: i, a, b: c };
}
function gs(n, t, e, s, r, o) {
  let i = e < s ? e : s, a = i === e ? s : e;
  return r[i] == n && o[i] == t ? a = i : r[a] == n && o[a] == t && (i = a), [i, a];
}
function Gi(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class Wi {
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
function Ki(n, t, e, s) {
  let r = e | 0;
  const o = isNaN(s) ? n.length - r : s + r;
  let i, a, c, f, u, l;
  if (o > 0)
    c = u = n[r], f = l = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < o; r++)
    i = n[r], a = t[r], i < c && (c = i), i > u && (u = i), a < f && (f = a), a > l && (l = a);
  return [c, f, u, l];
}
class xe {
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
    return new xe(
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
    let o, i, a, c;
    if (arguments.length == 1)
      if (ye(t)) {
        const f = t;
        o = f[0], i = f[1], a = f[2], c = f[3];
      } else {
        const f = t;
        o = f.xmin, i = f.ymin, a = f.xmax, c = f.ymax;
      }
    else
      o = t, i = e, a = s, c = r;
    return this.xmin = o, this.ymin = i, this.xmax = a, this.ymax = c, (o > a || i > c) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...e) {
    let s, r, o, i;
    return t instanceof xe ? (s = t.xmin, r = t.ymin, o = t.xmax, i = t.ymax) : e.length == 3 ? (s = t, r = e[0], o = e[1], i = e[2]) : t.length == 4 ? (s = t[0], r = t[1], o = t[2], i = t[3]) : ne("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, o, i) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), o > this.xmax && (this.xmax = o), i > this.ymax && (this.ymax = i)), this;
  }
}
function ze(n) {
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
function Zs(n, t, e) {
  const s = ze(t.forw), r = ze(t.bakw);
  if (JSON.stringify(s) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(
      s
    )}
${JSON.stringify(r)}`;
  for (let o = 0; o < s.length; o++) {
    const i = s[o];
    n[i] || (n[i] = []), n[i].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function ps(n, t, e) {
  const s = ze(t.forw), r = ze(t.bakw);
  if (JSON.stringify(s) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(s)}
${JSON.stringify(r)}`;
  if (s.forEach((o) => {
    const i = n[o];
    if (!i) return;
    const a = i.filter((c) => c !== t);
    a.length === 0 ? delete n[o] : n[o] = a;
  }), e) {
    const o = (i, a) => {
      !i || !a || (i.features = i.features.filter((c) => c !== a));
    };
    o(e.forw, t.forw), o(e.bakw, t.bakw);
  }
}
function mn(n, t = 1e-6) {
  const [e, s] = n[0], [r, o] = n[1], [i, a] = n[2];
  return Math.abs((r - e) * (a - s) - (i - e) * (o - s)) < t;
}
function Hi(n, t) {
  const e = /* @__PURE__ */ new Set();
  return n.forEach((s) => {
    if (s.length !== 2) return;
    const r = s.map((o) => `${t?.[o] ?? o}`);
    e.add(r.sort().join("-"));
  }), e;
}
function me(n) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: n.properties[t],
    geom: n.geometry.coordinates[0][e]
  }));
}
const Ji = 10, Qi = 64;
function tr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return Qi * Number.EPSILON * t * e;
}
function we(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function Zi(n, t) {
  const e = tr([n[0], n[1], t[0], t[1]]), s = we(t[0], t[1], n[0]), r = we(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const i = we(n[0], n[1], t[0]), a = we(n[0], n[1], t[1]);
  return !(i > e && a > e || i < -e && a < -e);
}
function kn(n) {
  return Math.abs(we(n[0], n[1], n[2])) <= tr(n);
}
function to(n) {
  return kn(n);
}
function eo(n, t, e, s, r, o) {
  if (!n && !t) return !1;
  const i = n ? 0 : 1, a = 1 - i, c = e[i], f = e[a];
  if (!c || !f) return !1;
  const u = Tt(f.geom);
  let l = !1, d = !1;
  for (let h = 0; h <= 1; h++) {
    const g = s[h];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), k = r[p];
    if (!k || k.length < 2) continue;
    const M = k.find(
      (T) => T.bakw !== o[i].bakw
    );
    if (!M) continue;
    const y = me(M.bakw).find(
      (T) => String(T.prop.index) !== String(g.prop.index) && String(T.prop.index) !== String(c.prop.index)
    );
    if (!y) continue;
    l = !0;
    const m = Tt(y.geom), w = Tt(g.geom), v = Tt(c.geom), S = v[0] - w[0], E = v[1] - w[1], x = S * (u[1] - w[1]) - E * (u[0] - w[0]), A = S * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (x * A > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function no(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((u) => Tt(u.geom)), o = e.map((u) => Tt(u.geom)), i = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = i * (o[0][1] - r[0][1]) - a * (o[0][0] - r[0][0]), f = i * (o[1][1] - r[0][1]) - a * (o[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function so(n, t, e, s, r) {
  const o = Hi(e, s), i = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < Ji; c++) {
    let f = !1;
    for (const u of Object.keys(t)) {
      if (i.has(u)) continue;
      i.add(u);
      const l = t[u];
      if (!l || l.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || o.has(u)) continue;
      const h = me(l[0].bakw), g = me(l[1].bakw), p = me(l[0].forw), k = me(l[1].forw), M = d.map(
        (D) => h.find((_) => `${_.prop.index}` === D) || g.find((_) => `${_.prop.index}` === D)
      ), b = d.map(
        (D) => p.find((_) => `${_.prop.index}` === D) || k.find((_) => `${_.prop.index}` === D)
      );
      if (M.some((D) => !D) || b.some((D) => !D))
        continue;
      const y = [h, g].map(
        (D) => D.find((_) => !d.includes(`${_.prop.index}`))
      ), m = [p, k].map(
        (D) => D.find((_) => !d.includes(`${_.prop.index}`))
      );
      if (y.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Tt(D)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Tt(D)), S = l[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Tt(D)), E = l[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Tt(D)), x = mn(w), A = mn(v), T = r ? mn : to, P = T(S), U = T(E), I = eo(
        x,
        A,
        y,
        M,
        t,
        l
      ), O = no(
        P,
        U,
        y,
        M
      );
      if (!(I || O || ms(
        Tt(y[0].geom),
        v
      ) || ms(
        Tt(y[1].geom),
        w
      )))
        continue;
      const F = b.map(
        (D) => Tt(D.geom)
      ), C = m.map(
        (D) => Tt(D.geom)
      );
      if (r) {
        const D = ro([
          ...F,
          ...C
        ]), _ = io(D), B = ws(
          F[0],
          F[1],
          C[0]
        ) + ws(
          F[0],
          F[1],
          C[1]
        );
        if (!Mn(_, B))
          continue;
      } else if (!Zi(
        F,
        C
      ))
        continue;
      ps(t, l[0], n), ps(t, l[1], n), M.forEach((D) => {
        if (!D) return;
        const _ = [
          D.geom,
          y[0].geom,
          y[1].geom,
          D.geom
        ], B = {
          a: D.prop,
          b: y[0].prop,
          c: y[1].prop
        }, V = ke([_], B), L = bn(V);
        Zs(t, {
          forw: L,
          bakw: V
        }, n);
      }), f = !0, a = !0;
    }
    if (!f) break;
  }
  return a;
}
function Tt(n) {
  return [n[0], n[1]];
}
function ms(n, t) {
  const [e, s] = t[0], [r, o] = t[1], [i, a] = t[2], c = i - e, f = a - s, u = r - e, l = o - s, d = n[0] - e, h = n[1] - s, g = c * c + f * f, p = c * u + f * l, k = c * d + f * h, M = u * u + l * l, b = u * d + l * h, y = g * M - p * p;
  if (y === 0) return !1;
  const m = 1 / y, w = (M * k - p * b) * m, v = (g * b - p * k) * m, S = 1e-9;
  return w >= -S && v >= -S && w + v <= 1 + S;
}
function ro(n) {
  const t = n.map((i) => i.slice()).filter(
    (i, a, c) => c.findIndex(
      (f) => Mn(f[0], i[0]) && Mn(f[1], i[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (i, a) => i[0] === a[0] ? i[1] - a[1] : i[0] - a[0]
  ), s = (i, a, c) => (a[0] - i[0]) * (c[1] - i[1]) - (a[1] - i[1]) * (c[0] - i[0]), r = [];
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
function io(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [o, i] = n[(e + 1) % n.length];
    t += s * i - o * r;
  }
  return Math.abs(t) / 2;
}
function ws(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function Mn(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const oo = (n) => typeof n == "string" && n.startsWith("b");
function ao(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((c) => s.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function co(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((p) => {
    const { a: k, b: M, c: b } = p.properties, y = [k.geom, M.geom, b.geom], [m, w, v] = p.geometry.coordinates[0], S = y.map(([T]) => T), E = y.map(([, T]) => T), x = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), A = Math.sign(ct(y[0][0], y[0][1], y[1][0], y[1][1], y[2][0], y[2][1]));
    return {
      ids: [k.index, M.index, b.index].map(String),
      g: y,
      sign: A,
      ratio: x * A,
      aux: [k.index, M.index, b.index].some(oo),
      minx: Math.min(...S),
      maxx: Math.max(...S),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = s.map((p) => p.ratio), o = r.reduce((p, k) => p + k, 0) < 0 ? -1 : 1, i = (p, k) => p < k ? `${p}|${k}` : `${k}|${p}`, a = /* @__PURE__ */ new Map();
  s.forEach((p, k) => {
    for (let M = 0; M < 3; M++) {
      const b = i(p.ids[M], p.ids[(M + 1) % 3]), y = a.get(b);
      y ? y.push(k) : a.set(b, [k]);
    }
  });
  const c = ([p, k]) => i(String(e[p]), String(e[k])), f = /* @__PURE__ */ new Set();
  for (const p of t) for (const k of a.get(c(p)) ?? []) f.add(k);
  const u = (p) => s[p].aux || f.has(p), l = /* @__PURE__ */ new Set();
  s.forEach((p, k) => {
    u(k) && (r[k] === 0 || r[k] !== o) && l.add(k);
  });
  const d = s.map((p, k) => k).sort((p, k) => s[p].minx - s[k].minx);
  for (let p = 0; p < d.length; p++) {
    const k = s[d[p]];
    if (k.sign !== 0)
      for (let M = p + 1; M < d.length; M++) {
        const b = s[d[M]];
        if (b.minx >= k.maxx) break;
        b.sign === 0 || b.miny >= k.maxy || k.miny >= b.maxy || !u(d[p]) && !u(d[M]) || ao(k, b) && (l.add(d[p]), l.add(d[M]));
      }
  }
  if (l.size === 0) return [];
  const h = t.filter((p) => (a.get(c(p)) ?? []).some((k) => l.has(k)));
  if (h.length > 0) return h;
  const g = /* @__PURE__ */ new Set();
  for (const p of l) for (const k of s[p].ids) k.startsWith("b") || g.add(k);
  return t.filter(
    ([p, k]) => g.has(String(e[p])) || g.has(String(e[k]))
  );
}
const fe = 0, Ue = (n) => n + 1, zt = 1, Pt = 2, vs = 4, bs = 1e-6, fo = 0.2, lo = 4, er = Math.sign(
  Ge(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function ys(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], o = n[(e + 2) % t];
    if (Xt(s, r, o) === 0 && (s[0] - r[0]) * (o[0] - r[0]) + (s[1] - r[1]) * (o[1] - r[1]) > 0)
      return !1;
    for (let i = e + 2; i < t; i++) {
      if (e === 0 && i === t - 1) continue;
      const a = n[i], c = n[(i + 1) % t];
      if (Ve(s[0], s[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const xs = 2 ** 26;
function at(n, t) {
  return n < t ? n * xs + t : t * xs + n;
}
const Xt = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Pe = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class uo {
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
        const c = at(o[a], o[(a + 1) % 3]), f = r.get(c);
        f ? f.push(i) : r.set(c, [i]);
      }
    });
    for (let o = 0; o < this.triangles.length; o++) {
      const i = this.triangles[o];
      if (t(i))
        for (let a = 0; a < 3; a++) {
          const c = i[a], f = i[(a + 1) % 3], u = i[(a + 2) % 3], l = at(c, f);
          if (s.has(l)) continue;
          const d = r.get(l);
          if (d.length !== 2) continue;
          const h = d[0] === o ? d[1] : d[0], g = this.triangles[h].find((M) => M !== c && M !== f), p = [
            [c, g, u],
            [g, f, u]
          ], k = e([i, this.triangles[h]], p, at(u, g));
          if (k) {
            for (const M of k) s.add(M);
            return this.triangles[o] = p[0], this.triangles[h] = p[1], !0;
          }
        }
    }
    return !1;
  }
}
class Ke {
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
      const c = at(o[a], o[(a + 1) % 3]), f = this.byEdge.get(c);
      f ? f.push(r) : this.byEdge.set(c, [r]);
    }
    this.ok(t, e, s) || this.bad.add(r);
    const i = this.forbiddenGroup(t, e, s);
    return i === fe ? this.forbiddenBoundary++ : i !== void 0 && this.forbiddenEdge++, r;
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
    s === fe ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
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
    return Xt(o.forw, i.forw, a.forw) * Xt(o.bakw, i.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, s, r = this.vertexAt) {
    if (!this.ok(t, e, s, r)) return !1;
    const o = r(t), i = r(e), a = r(s);
    return Pe(o.forw, i.forw, a.forw) >= bs && Pe(o.bakw, i.bakw, a.bakw) >= bs;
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
    const [e, s, r] = this.triangles.get(t), o = Xt(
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
        const c = i[a], f = i[(a + 1) % 3], u = this.byEdge.get(at(c, f));
        if (u.length > 2) return;
        if (!(u.length === 2 && t.has(u[0]) && t.has(u[1]))) {
          if (e.has(c)) return;
          e.set(c, f);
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
   * 範囲 R の外周の輪を固定して、内側だけを三角形分割し直す（設計書 §5.1）。
   * 失敗したときは、網を変えない。
   *
   * 新しい三角形に okNew でないものがあれば、R' の中の辺の反転で直す（重なりの解消。§5.2）。禁止制約の
   * 三角形が増えたら、違反の三角形の所だけ反転で直し、反転した辺に protect を付ける。それでも残れば
   * "notStrict"・"forbidden" で失敗する。差し替えの後に、輪の辺を上限つきで磨く（§5.3）。
   */
  replace(t, e = {}) {
    const s = (R) => ({
      ok: !1,
      reason: R
    });
    if (!e.unlimited && t.size > this.triangles.size * fo)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), o = [], i = /* @__PURE__ */ new Set();
    let a = 0;
    for (const R of t) {
      const $ = this.positive(R);
      if (!$) return s("notDisk");
      for (let Y = 0; Y < 3; Y++) {
        const nt = $[Y], ot = $[(Y + 1) % 3], ht = this.byEdge.get(at(nt, ot));
        if (ht.length > 2) return s("notDisk");
        ht.length === 2 && t.has(ht[0]) && t.has(ht[1]) || ht.length === 1 && (r.has(nt) || r.has(ot)) || (ht.length === 1 && a++, o.push([nt, ot]), i.add(nt).add(ot));
      }
    }
    if (o.length < 3) return s("notDisk");
    const c = new Set(e.add ?? []);
    for (const R of t)
      for (const $ of this.triangles.get(R))
        !i.has($) && !r.has($) && c.add($);
    for (const R of r) {
      if (i.has(R)) return s("notDisk");
      for (const $ of this.byVertex.get(R))
        if (!t.has($)) return s("notDisk");
    }
    for (const R of e.move?.keys() ?? [])
      if (!c.has(R)) return s("notDisk");
    const f = (R) => {
      const $ = e.move?.get(R), Y = this.vertices.get(R);
      return $ ? { ...Y, ...$ } : Y;
    }, u = e.outerRing;
    if (u) {
      if (u.some((R) => !c.has(R))) return s("boundary");
      for (const R of ["forw", "bakw"])
        if (!ys(u.map(($) => f($)[R])))
          return s("boundary");
    }
    const l = [...i, ...c], d = new Map(l.map((R, $) => [R, $])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [R, $] of o)
      h.add(at(R, $)), g.push([d.get(R), d.get($)]);
    const p = /* @__PURE__ */ new Set();
    if (u)
      for (let R = 0; R < u.length; R++) {
        const $ = u[R], Y = u[(R + 1) % u.length];
        p.add(at($, Y)), g.push([d.get($), d.get(Y)]);
      }
    const k = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([R, $]) => at(R, $))
    );
    for (const R of t) {
      const $ = this.triangles.get(R);
      for (let Y = 0; Y < 3; Y++) {
        const nt = $[Y], ot = $[(Y + 1) % 3], ht = at(nt, ot);
        h.has(ht) || (M.add(ht), (this.edgeFlags.get(ht) ?? 0) & (zt | Pt) && (r.has(nt) || r.has(ot) || b.has(ht) || k.set(ht, [nt, ot])));
      }
    }
    for (const [R, $] of e.constrain ?? []) {
      if (!d.has(R) || !d.has($)) return s("constraint");
      const Y = at(R, $);
      !h.has(Y) && !p.has(Y) && k.set(Y, [R, $]);
    }
    for (const [R, $] of k.values())
      g.push([d.get(R), d.get($)]);
    let y;
    const m = [];
    try {
      const R = We.from(l.map((nt) => f(nt).forw));
      if (R.triangles.length === 0) return s("constraint");
      let $ = new ee(R, g);
      const Y = (e.soft ?? []).filter(
        ([nt, ot]) => d.has(nt) && d.has(ot) && !h.has(at(nt, ot)) && !p.has(at(nt, ot)) && !k.has(at(nt, ot))
      );
      if (Y.length > 0) {
        const nt = $.snapshot();
        for (const ot of Y)
          try {
            $.constrainOne(d.get(ot[0]), d.get(ot[1])), m.push([ot[0], ot[1], ot[2]]);
          } catch {
            $ = ee.restore(nt), $.constrainAll(
              m.map(([ht, Ft]) => [
                d.get(ht),
                d.get(Ft)
              ])
            );
          }
      }
      y = $.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = y, S = w.length / 3, E = (R) => f(l[R]).forw;
    let x = 0, A = 0;
    for (let R = 0; R < S; R++) {
      const $ = E(w[R * 3]), Y = E(w[R * 3 + 1]), nt = E(w[R * 3 + 2]), ot = Pe($, Y, nt);
      if (ot > A) {
        const ht = Xt($, Y, nt);
        ht !== 0 && (A = ot, x = ht);
      }
    }
    if (x === 0) return s("count");
    const T = /* @__PURE__ */ new Map();
    for (let R = 0; R < w.length; R++)
      T.set(w[R] * l.length + w[Rt(R)], R);
    const P = /* @__PURE__ */ new Set();
    for (const [R, $] of o) {
      const Y = d.get(R), nt = d.get($), ot = T.get(
        x > 0 ? Y * l.length + nt : nt * l.length + Y
      );
      if (ot === void 0) return s("pointOutside");
      P.add(ot);
    }
    const U = (R) => p.size > 0 && p.has(at(l[w[R]], l[w[Rt(R)]])), I = /* @__PURE__ */ new Set(), O = [];
    for (const R of P) {
      const $ = Math.floor(R / 3);
      I.has($) || (I.add($), O.push($));
    }
    for (let R = 0; R < O.length; R++)
      for (let $ = O[R] * 3; $ < O[R] * 3 + 3; $++) {
        if (P.has($) || U($)) continue;
        const Y = v[$];
        if (Y === -1 || P.has(Y)) return s("pointOutside");
        const nt = Math.floor(Y / 3);
        I.has(nt) || (I.add(nt), O.push(nt));
      }
    for (const R of P) {
      const $ = v[R];
      if ($ !== -1 && !P.has($) && I.has(Math.floor($ / 3)))
        return s("pointOutside");
    }
    for (let R = 0; R < w.length; R++) {
      if (!U(R) || !I.has(Math.floor(R / 3))) continue;
      const $ = v[R];
      if ($ !== -1 && I.has(Math.floor($ / 3))) return s("boundary");
    }
    const N = [], F = /* @__PURE__ */ new Set();
    for (const R of I) {
      const $ = l[w[R * 3]], Y = l[w[R * 3 + 1]], nt = l[w[R * 3 + 2]];
      F.add($).add(Y).add(nt), N.push(x === this.forwSign ? [$, Y, nt] : [$, nt, Y]);
    }
    for (const R of c) if (!F.has(R)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [R, $, Y] of N)
      C.add(at(R, $)).add(at($, Y)).add(at(Y, R));
    for (const R of k.keys())
      if (!C.has(R)) return s("constraint");
    for (const R of p)
      if (!C.has(R)) return s("boundary");
    const D = m.map(([R, $]) => at(R, $)).filter((R) => C.has(R)), _ = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...k.keys(),
      ...D
    ]), B = new uo(N), V = (R) => Xt(f(R[0]).forw, f(R[1]).forw, f(R[2]).forw) === this.forwSign && this.okNew(R[0], R[1], R[2], f), L = (R) => this.forbiddenGroup(R[0], R[1], R[2]) !== void 0, z = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : B.repair(
      (R) => !this.okNew(R[0], R[1], R[2], f),
      (R, $) => $.every(V) ? [] : void 0,
      _
    );
    if (!z) {
      for (const R of B.triangles) if (!V(R)) return s("notStrict");
    }
    let j = 0;
    for (const R of t) {
      const [$, Y, nt] = this.triangles.get(R);
      this.forbiddenGroup($, Y, nt) !== void 0 && j++;
    }
    const q = () => B.triangles.filter(L).length, K = [];
    let J = 0;
    if (q() > j && (J = B.repair(
      L,
      (R, $, Y) => {
        if ($.every(V) && !($.filter(L).length >= R.filter(L).length))
          return K.push(Y), [Y];
      },
      _,
      () => q() <= j
    ), q() > j && !z))
      return s("forbidden");
    N.splice(0, N.length, ...B.triangles);
    for (const [R, $] of e.move ?? []) {
      const Y = this.vertices.get(R);
      Y.forw = pt($.forw), Y.bakw = pt($.bakw);
    }
    const H = [...t];
    for (const R of H) this.removeTriangle(R);
    const Q = N.map(([R, $, Y]) => this.addTriangle(R, $, Y));
    for (const R of M) {
      const $ = (this.edgeFlags.get(R) ?? 0) & ~vs;
      $ && this.byEdge.has(R) ? this.edgeFlags.set(R, $) : this.edgeFlags.delete(R);
    }
    for (const [R, $] of e.release ?? [])
      !r.has(R) && !r.has($) && this.clearFlag(R, $, zt);
    for (const [R, $, Y] of e.constrain ?? [])
      Y && this.setFlag(R, $, Y);
    for (const [R, $, Y] of m)
      Y && this.hasEdge(R, $) && this.setFlag(R, $, Y);
    for (const R of K)
      this.byEdge.has(R) && this.edgeFlags.set(R, (this.edgeFlags.get(R) ?? 0) | vs);
    for (const R of r) this.dropVertex(R);
    u && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const tt = new Set(H), W = new Set(Q);
    let st = 0;
    return e.noPolish || (st = this.polish(
      o,
      lo * o.length,
      tt,
      W,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...tt],
      added: [...W],
      soft: m.map(([R, $]) => [R, $]),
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
  flipEdge(t, e, s, r, o = !1) {
    const i = this.byEdge.get(at(t, e));
    if (!i || i.length !== 2) return;
    const a = this.positive(i[0]);
    if (!a) return;
    const c = a.findIndex(
      (M, b) => (M === t || M === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), f = a[c], u = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(i[1]).find((M) => M !== t && M !== e), h = [
      [f, d, l],
      [d, u, l]
    ], g = this.vertexAt;
    for (const [M, b, y] of h)
      if (Xt(g(M).forw, g(b).forw, g(y).forw) <= 0 || !o && !this.okNew(M, b, y)) return;
    const p = (M) => M.filter(([b, y, m]) => this.forbiddenGroup(b, y, m) !== void 0).length, k = i.map((M) => this.triangles.get(M));
    if (!(p(h) > p(k))) {
      for (const M of [...i])
        this.removeTriangle(M), r?.has(M) ? r.delete(M) : s?.add(M);
      for (const [M, b, y] of h) {
        const m = this.forwSign > 0 ? this.addTriangle(M, b, y) : this.addTriangle(M, y, b);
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
   * 磨き（§5.3）: 与えた辺から始めて、制約（required・hull・protect）でなく、外接円の条件を満たさない辺を
   * 反転する。反転したら、四辺形の外周の 4 辺を調べ直す。調べる辺の数の上限で止める（全体を回らない）。
   * 外接円の判定は厳密な不等号（同じ円の上の 4 点では反転しない。往復して止まらなくなるのを防ぐ）。
   *
   * @returns 反転した辺の数
   */
  polish(t, e, s, r, o = !1) {
    const i = [...t];
    let a = 0;
    for (let c = 0; c < i.length && c < e; c++) {
      const [f, u] = i[c], l = at(f, u);
      if ((this.edgeFlags.get(l) ?? 0) !== 0) continue;
      const d = this.byEdge.get(l);
      if (!d || d.length !== 2) continue;
      const h = this.positive(d[0]);
      if (!h) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== u), [p, k, M, b] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (Ge(p[0], p[1], k[0], k[1], M[0], M[1], b[0], b[1]) * er <= 0)
        continue;
      const y = this.flipEdge(f, u, s, r, o);
      y && (a++, i.push(...y));
    }
    return a > 0 && this.revision++, a;
  }
  /**
   * 接続を変えずに、頂点の座標だけを変える（地理面だけの移動。設計書 §4.3）。星の三角形の `bad` を
   * 判定し直す。採ってよいかどうか（星の三角形が全部 okNew か）は、呼び出し側が先に確かめる。
   */
  relocate(t, e, s) {
    const r = this.vertices.get(t);
    r.forw = pt(e), r.bakw = pt(s);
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
    for (const [r, o] of this.byEdge) {
      if (o.length !== 1) continue;
      const i = this.positive(o[0]) ?? this.triangles.get(o[0]);
      for (let a = 0; a < 3; a++) {
        const c = i[a], f = i[(a + 1) % 3];
        if (at(c, f) === r) {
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
      (e) => ys(t.map((s) => this.vertices.get(s)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new Ke(this.sigma, this.forwSign);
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
        for (const c of this.triangles.get(o[a]))
          for (const f of this.byVertex.get(c))
            this.bad.has(f) && !r.has(f) && (r.add(f), o.push(f));
      for (const a of r) e.add(a);
      let i = r;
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
      let s = !1;
      for (const r of [...this.bad]) {
        const o = this.bad.has(r) ? this.triangles.get(r) : void 0;
        if (o)
          for (let i = 0; i < 3; i++) {
            const a = o[i], c = o[(i + 1) % 3];
            if (!((this.edgeFlags.get(at(a, c)) ?? 0) & zt) && this.flipEdge(a, c)) {
              this.edgeFlags.delete(at(a, c)), s = !0, t++;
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
    for (const [d, [h, g, p]] of this.triangles) {
      this.ok(h, g, p) || t.push(d);
      const k = this.forbiddenGroup(h, g, p);
      k === fe ? e++ : k !== void 0 && s++, r += Pe(
        this.vertices.get(h).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [M, b] of [
        [h, g],
        [g, p],
        [p, h]
      ]) {
        const y = at(M, b);
        i.set(y, (i.get(y) ?? 0) + 1), this.byEdge.get(y)?.includes(d) || (o = !1), this.byVertex.get(M)?.has(d) || (o = !1);
      }
    }
    let a = 0;
    for (const [d, h] of i)
      h > 2 && a++, this.byEdge.get(d)?.length !== h && (o = !1);
    i.size !== this.byEdge.size && (o = !1);
    let c = 0, f = 0;
    for (const [d, h] of this.byVertex)
      this.vertices.has(d) || (o = !1), h.size === 0 && f++, c += h.size;
    let u = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), k = h.find((w) => !g.includes(w)), M = g.find((w) => !h.includes(w));
      if (p.length !== 2 || k === void 0 || M === void 0) {
        u++;
        continue;
      }
      const [b, y] = p.map((w) => this.vertices.get(w).forw);
      Xt(b, y, this.vertices.get(k).forw) * Xt(b, y, this.vertices.get(M).forw) !== -1 && u++;
    }
    c !== this.triangles.size * 3 && (o = !1);
    let l = 0;
    for (const [d, h] of this.edgeFlags)
      h & zt && !this.byEdge.has(d) && l++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((d) => this.bad.has(d)),
      indexMatches: o,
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
const ks = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Ms(n, t, e, s, r) {
  const o = /* @__PURE__ */ new Map();
  for (const h of n) {
    const { index: g, geom: p } = h.properties.target;
    o.set(g, { forw: h.geometry.coordinates, bakw: p });
  }
  let i = 0, a = 0;
  for (const h of t.features) {
    const { a: g, b: p, c: k } = h.properties, [M, b, y] = [g, p, k].map(({ index: w }) => o.get(w));
    if (!M || !b || !y) return;
    const m = ks(M.forw, b.forw, y.forw);
    a += m, i += m * ks(M.bakw, b.bakw, y.bakw);
  }
  if ((i < 0 ? -1 : 1) !== r) return;
  const c = new Ke(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, u = /* @__PURE__ */ new Map(), l = n.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < s && l[h].push(d), l[g].push(d), g < s && d++;
  n.forEach((h, g) => {
    const { index: p, geom: k } = h.properties.target, M = typeof p == "string" && p.startsWith("b"), b = c.addVertex(
      M ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      k,
      M ? [fe] : l[g]
    );
    u.set(p, b), f.indexOf.set(b, p), (M ? f.ring : f.interior).push(b);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: k } = h.properties;
    c.addTriangle(u.get(g.index), u.get(p.index), u.get(k.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], zt);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function ho(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function go(n) {
  const { mesh: t, indexOf: e } = n, s = [];
  for (const r of t.triangles.values()) {
    const [o, i, a] = r.map((c) => t.vertices.get(c));
    s.push({
      type: "Feature",
      properties: {
        a: { geom: o.bakw, index: e.get(r[0]) },
        b: { geom: i.bakw, index: e.get(r[1]) },
        c: { geom: a.bakw, index: e.get(r[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[o.forw, i.forw, a.forw, o.forw]] }
    });
  }
  return { type: "FeatureCollection", features: s };
}
function nr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let p = 0; p < s; p++)
    if (e.byEdge.get(at(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
    let k = 0;
    for (const M of e.byVertex.get(p)) {
      const b = e.triangles.get(M);
      for (let y = 0; y < 3; y++) {
        const m = b[y], w = b[(y + 1) % 3];
        (m === p || w === p) && e.byEdge.get(at(m, w)).length === 1 && k++;
      }
    }
    if (k !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of n.ring)
    for (const k of e.byVertex.get(p)) r.add(k);
  const o = (t.addPoints ?? []).map(({ index: p, forw: k, bakw: M }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, k, M)
  })), i = t.vertices.map(
    ({ forw: p, bakw: k }, M) => e.addVertex({ kind: "boundary", order: M }, p, k, [fe])
  ), a = [...n.interior, ...o.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, k] of e.edgeFlags)
    k & Pt && f.push([p, k]);
  for (const [p, k] of f)
    k & ~Pt ? e.edgeFlags.set(p, k & ~Pt) : e.edgeFlags.delete(p);
  const u = [], l = [];
  for (const [p, k] of t.hull) {
    const M = a[p], b = a[k];
    if (M === void 0 || b === void 0 || c.has(M) || c.has(b)) continue;
    u.push([M, b]);
    const y = e.byEdge.get(at(M, b));
    y && !y.every((m) => r.has(m)) ? e.setFlag(M, b, Pt) : l.push([M, b, Pt]);
  }
  const d = e.replace(r, {
    ...t.edit,
    remove: [...n.ring, ...t.edit?.remove ?? []],
    add: [...i, ...o.map(({ vertex: p }) => p), ...t.edit?.add ?? []],
    outerRing: i,
    replacesWholeBoundary: !0,
    soft: l,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!d.ok) {
    for (const p of [...i].reverse()) e.dropVertex(p);
    for (const { vertex: p } of [...o].reverse()) e.dropVertex(p);
    for (const [p, k] of e.edgeFlags)
      k & Pt && (k & ~Pt ? e.edgeFlags.set(p, k & ~Pt) : e.edgeFlags.delete(p));
    for (const [p, k] of f) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | k);
    return d;
  }
  for (const p of n.ring) n.indexOf.delete(p);
  i.forEach((p, k) => n.indexOf.set(p, `b${k}`));
  for (const { index: p, vertex: k } of o) n.indexOf.set(k, p);
  n.ring = i, n.interior = a;
  const h = new Map(a.map((p, k) => [p, k])), g = [];
  for (const [p, k] of u)
    e.hasEdge(p, k) && (e.setFlag(p, k, Pt), g.push([h.get(p), h.get(k)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function po(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const mo = 4, Ss = 32, wo = 1, vo = 0.4, sr = 4, bo = 1e-4, rr = 0.25, yo = 0.01, Kt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function wn(n, t, e) {
  const s = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = n.features.map((f) => {
    const { a: u, b: l, c: d } = f.properties, [h, g, p] = f.geometry.coordinates[0];
    r.add(Kt(u.index, l.index)), r.add(Kt(u.index, d.index)), r.add(Kt(l.index, d.index));
    const k = Math.sign(ct(h[0], h[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(u.geom[0], u.geom[1], l.geom[0], l.geom[1], d.geom[0], d.geom[1]));
    return k > 0 ? o++ : k < 0 && i++, {
      ids: [String(u.index), String(l.index), String(d.index)],
      paper: [h, g, p],
      geo: [u.geom, l.geom, d.geom],
      sign: k
    };
  }), c = e.filter(([f, u]) => !r.has(Kt(s[f].id, s[u].id)));
  return { points: s, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: c };
}
function ir(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function xo(n, [t, e], { lambda: s = rr, epsilon: r = bo } = {}) {
  const { points: o, majority: i } = n, a = o[t], c = o[e], f = o.reduce((N, F) => N + F.paper[0], 0) / o.length, u = o.reduce((N, F) => N + F.paper[1], 0) / o.length, l = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, u));
  if (l === 0) return;
  const d = l * i, h = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(h[0], h[1]), k = Math.hypot(g[0], g[1]);
  if (!(p > 0 && k > 0)) return;
  const M = [];
  for (const N of o) {
    if (N === a || N === c) continue;
    const F = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], N.geo[0], N.geo[1]);
    if (F * d >= 0) continue;
    const C = ((N.geo[0] - a.geo[0]) * g[0] + (N.geo[1] - a.geo[1]) * g[1]) / (k * k), D = ((N.paper[0] - a.paper[0]) * h[0] + (N.paper[1] - a.paper[1]) * h[1]) / (p * p);
    C > 0 && C < 1 && D > 0 && D < 1 && M.push({ id: N.id, u: C, t: D, d: Math.abs(F) / k });
  }
  const b = M.length > 0;
  b || M.push({ u: 0.5, t: 0.5, d: 0 });
  const y = M.reduce((N, F) => F.d > N.d ? F : N);
  let m = 0;
  for (const N of M)
    m = Math.max(m, N.u <= y.u ? N.d * y.u / N.u : N.d * (1 - y.u) / (1 - N.u));
  m *= 1 + s;
  const w = [-h[1] / p * l, h[0] / p * l], v = [-g[1] / k * d, g[0] / k * d], S = (N) => [
    a.paper[0] + N * h[0] + r * p * w[0],
    a.paper[1] + N * h[1] + r * p * w[1]
  ], E = (N, F, C, D) => ({
    paper: S(N),
    foot: [a.geo[0] + F * g[0], a.geo[1] + F * g[1]],
    normal: v,
    height: C,
    chord: k,
    protrusion: y.d,
    ...D === void 0 ? {} : { anchor: D }
  }), x = [E(y.t, y.u, m, b ? y.id : void 0)], A = [...M].sort((N, F) => N.u - F.u), T = [{ u: 0, d: 0 }], P = (N, F, C) => (F.u - N.u) * (C.d - N.d) - (F.d - N.d) * (C.u - N.u);
  for (const N of [...A, { u: 1, d: 0 }]) {
    for (; T.length >= 2 && P(T[T.length - 2], T[T.length - 1], N) >= 0; ) T.pop();
    T.push(N);
  }
  const U = s * y.d, I = [];
  let O = 0;
  for (const N of T.slice(1, -1))
    N.t === void 0 || !(N.t > O) || (O = N.t, I.push(E(N.t, N.u, N.d + U, b ? N.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && I.length > 1 ? [x, I] : [x]
  };
}
function ko(n, t, e, { lambda: s = rr, mu: r = yo, maxIterations: o = sr } = {}) {
  let i = n.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const c = e(i.map(({ ray: l }) => [l.paper, ir(l)]));
    if (!c) return;
    let f = !1;
    const u = /* @__PURE__ */ new Set();
    for (const [l, { ray: d }] of i.entries()) {
      const h = `e${t + l}`;
      let g = -1 / 0, p = 1 / 0, k = 0;
      for (const m of c.triangles) {
        const w = m.ids.indexOf(h);
        if (w < 0) continue;
        m.sign !== c.majority && k++;
        const v = m.geo[(w + 1) % 3], S = m.geo[(w + 2) % 3], E = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), x = ct(d.foot[0], d.foot[1], v[0], v[1], S[0], S[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], S[0], S[1]) - x, T = E * c.majority;
        if (A === 0) {
          x * T <= 0 && (g = 1 / 0);
          continue;
        }
        const P = -x / A;
        A * T > 0 ? g = Math.max(g, P) : p = Math.min(p, P);
      }
      if (!(g < p)) {
        u.add(l);
        continue;
      }
      const M = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), b = Math.max(g, 0) + M, y = Math.abs(b - d.height) > 1e-9 * d.chord;
      (k > 0 || y) && (y && (f = !0), d.height = b);
    }
    if (u.size > 0 && (i = i.filter((l, d) => !u.has(d)), f = !0), !f) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function Mo(n, t) {
  const e = (i) => typeof i == "string" && i.startsWith("e") && Number(i.slice(1)) >= t ? Number(i.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: i } of n.triangles)
    s.add(Kt(i[0], i[1])), s.add(Kt(i[0], i[2])), s.add(Kt(i[1], i[2]));
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [i, a] of n.hullEdges) {
    const c = s.has(Kt(n.points[i].id, n.points[a].id));
    for (const f of [i, a]) {
      const u = e(n.points[f].id);
      u !== void 0 && (o.add(u), c || r.add(u));
    }
  }
  for (const i of n.points) {
    const a = e(i.id);
    a !== void 0 && !o.has(a) && r.add(a);
  }
  return r;
}
function So(n, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let s = [], r = [], o = t, i = n.snapshot();
  const a = /* @__PURE__ */ new Set(), c = wo * n.baseCost;
  e.budget = c;
  const f = n.buildCost();
  let u = 0;
  const l = () => u * vo + n.buildCost() - f, d = () => l() >= c, h = (b) => {
    if (!d())
      return e.builds++, u++, n.measure(b);
  }, g = (b) => [b.paper, ir(b)], p = (b, y, m) => {
    const w = ko(
      b.map(({ ray: v }) => v),
      y,
      (v) => h([...s, ...v]),
      { maxIterations: m }
    );
    return w?.rays.map((v, S) => ({ ray: v, edge: b[w.kept[S]].edge }));
  }, k = (b, y) => b.length === y.length && b.every(({ ray: m }, w) => Math.abs(m.height - y[w].ray.height) <= 1e-9 * m.chord), M = (b) => {
    if (b.length === 0 || s.length + b.length > Ss) return !1;
    const y = n.edgeBase + s.length;
    let m = p(b, y, 1), w = !1;
    for (; m && m.length > 0 && !d(); ) {
      const v = [...s, ...m.map(({ ray: A }) => g(A))];
      e.builds++;
      const S = n.build(v, Math.max(1, Math.ceil(c - l()))), E = S ? Mo(S.analysis, y) : void 0;
      if (S && E.size === 0)
        return r = r.concat(
          m.map(({ ray: A, edge: T }, P) => ({
            node: y + P,
            kind: "hullEdge",
            edge: T,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), s = v, o = S, i = n.snapshot(), !0;
      if (n.restore(i), S && E.size < m.length) {
        m = m.filter((A, T) => !E.has(y + T));
        continue;
      }
      if (w) return !1;
      w = !0;
      const x = p(m, y, sr);
      if (!x || k(x, m)) return !1;
      m = x;
    }
    return !1;
  };
  for (let b = 1; b <= mo && !d(); b++) {
    const { analysis: y } = o, m = [];
    for (const v of y.dropped) {
      const S = v.map((x) => y.points[x].paper.join(",")).join("|");
      if (a.has(S) || (a.add(S), s.length + m.length + 1 > Ss)) continue;
      const E = xo(y, v);
      E && m.push(E);
    }
    if (m.length === 0) break;
    e.rounds = b;
    const w = (v, S) => S.map((E) => ({ ray: E, edge: v.edge }));
    if (M(m.flatMap((v) => w(v, v.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const v of m)
      for (const [S, E] of v.variants.entries()) {
        if (d()) break;
        if (M(w(v, E))) {
          e.perEdge++, S > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(i), e.cost = l(), { pairs: s, records: r, result: o.result, diagnostics: e };
}
const Sn = new Float64Array(1), Eo = new BigUint64Array(Sn.buffer);
function ut(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Sn[0] = n, Eo[0] += n > 0 ? 1n : -1n, Sn[0]);
}
function It(n) {
  return -ut(-n);
}
const Es = (() => {
  const n = 11102230246251565e-32;
  return ut(3 * n / (1 - 3 * n));
})(), yt = {
  add: (n, t) => [It(n[0] + t[0]), ut(n[1] + t[1])],
  sub: (n, t) => [It(n[0] - t[1]), ut(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [It(Math.min(...e)), ut(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (n) => n[0] <= 0 && n[1] >= 0 ? 0 : Math.min(Math.abs(n[0]), Math.abs(n[1])),
  absHi: (n) => Math.max(Math.abs(n[0]), Math.abs(n[1])),
  has0: (n) => n[0] <= 0 && n[1] >= 0
};
function vn(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ut(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function qe(n, t, e, s) {
  const r = ut(e + s);
  return [It(It(n - t) - r), ut(ut(n - t) + r)];
}
function _o(n, t = 2) {
  const e = n.length - 1, s = ut(
    ut(Math.abs(n[e][0] - n[0][0])) + ut(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const u = vn(c[f]);
      r = ut(r + (Number.isFinite(u) ? u : 1 / 0));
    }
  const o = It(1 - ut(4 * t * Es)), i = ut(ut(s + r) / o), a = ut(ut(t * Es) * i);
  return {
    e: n.map((c) => [
      ut(vn(c[0]) + a),
      ut(vn(c[1]) + a)
    ]),
    Cplus: i
  };
}
function Ao(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function _s(n, t = 2) {
  const { e } = _o(n, t), s = n.length - 1, r = [0], o = [0];
  let i = !0;
  for (let g = 1; g <= s; g++) {
    const p = qe(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), k = qe(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), M = yt.absLo(p), b = yt.absHi(p), y = yt.absLo(k), m = yt.absHi(k), w = Math.max(0, It(Math.sqrt(It(It(M * M) + It(y * y))))), v = ut(Math.sqrt(ut(ut(b * b) + ut(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (i = !1), r.push(w), o.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(It(a[g - 1] + r[g])), c.push(ut(c[g - 1] + o[g]));
  const f = new Array(s + 1).fill(0), u = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = It(f[g + 1] + r[g + 1]), u[g] = ut(u[g + 1] + o[g + 1]);
  const l = Ao(n), d = [], h = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, It(a[g] / ut(a[g] + u[g]))), k = Math.min(1, ut(c[g] / It(c[g] + f[g])));
    d.push([p, k]), h.push(ut(Math.max(Math.abs(l[g] - p), Math.abs(l[g] - k))));
  }
  for (let g = 1; g <= s; g++) l[g] > l[g - 1] || (i = !1);
  return { I: d, E: h, r: l, e, ok: i };
}
const Ce = (n, t) => [
  yt.sub(yt.mul(n[0], t[0]), yt.mul(n[1], t[1])),
  yt.add(yt.mul(n[0], t[1]), yt.mul(n[1], t[0]))
], As = (n) => [n[0], [-n[1][1], -n[1][0]]];
function Io(n, t, e, s) {
  const r = n.length - 1, o = (d, h, g, p) => [
    qe(d[g][0], d[p][0], h[g][0], h[p][0]),
    qe(d[g][1], d[p][1], h[g][1], h[p][1])
  ];
  let i = 0, a = -1;
  for (let d = 1; d <= r; d++) {
    const h = Math.hypot(n[d][0] - n[0][0], n[d][1] - n[0][1]);
    h > a && (a = h, i = d);
  }
  if (!(a > 0)) return !1;
  const c = o(n, e, i, 0), f = o(t, s, i, 0);
  if (yt.has0(c[0]) && yt.has0(c[1])) return !1;
  let u = !0, l = !0;
  for (let d = 1; d <= r; d++) {
    const h = o(t, s, d, 0), g = o(n, e, d, 0), p = Ce(h, c), k = Ce(g, f);
    yt.has0(yt.sub(p[0], k[0])) && yt.has0(yt.sub(p[1], k[1])) || (u = !1);
    const M = Ce(h, As(c)), b = Ce(As(g), f);
    if (yt.has0(yt.sub(M[0], b[0])) && yt.has0(yt.sub(M[1], b[1])) || (l = !1), !u && !l) return !1;
  }
  return u || l;
}
function No(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const o = _s(n), i = _s(t);
  if (!o.ok || !i.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(o.r[g] - i.r[g]) <= e || (a = !1), c = Math.max(c, o.E[g]), f = Math.max(f, i.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const u = [0];
  for (let g = 1; g <= r; g++) {
    if (o.I[g][1] < i.I[g][0] || i.I[g][1] < o.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ut(o.E[g] + i.E[g]), s);
    u.push(p);
    const k = ut(Math.abs(o.r[g] - i.r[g]));
    if (!(k <= e || k <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!Io(n, t, o.e, i.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const l = ut(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(o.I[g][1], i.I[g][1]), k = Math.min(o.I[g + 1][0], i.I[g + 1][0]);
    d = Math.min(d, It(k - p));
  }
  const h = Math.max(e, Math.min(l, s));
  if (!(d > ut(h + l))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(o.r[g] - i.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: u };
}
const To = 256 * Number.EPSILON, or = 4, Oo = 1e-9;
function Fo(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function Bo(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function Ro(n, t, e = or) {
  const s = (o) => {
    let i = 0;
    for (let c = 1; c < o.length; c++)
      i += Math.sqrt(
        Math.pow(o[c][0] - o[c - 1][0], 2) + Math.pow(o[c][1] - o[c - 1][1], 2)
      );
    const a = Fo(Bo(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, r = To + e * (s(n) + s(t));
  return Math.min(r, Oo);
}
function Po(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), o = new Int32Array(t.length).fill(-1), i = n.length - 2, a = t.length - 2;
  if (i < 1 || a < 1) return { illstToMerc: r, mercToIllst: o };
  const c = (v, S) => Math.abs(t[S + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === S && s[v] === !0;
  let f = i, u = -1, l = a, d = -1;
  for (let v = 0; v < i; v++)
    for (let S = 0; S < a; S++)
      c(v, S) && (f = Math.min(f, v), u = Math.max(u, v), l = Math.min(l, S), d = Math.max(d, S));
  if (u < 0) return { illstToMerc: r, mercToIllst: o };
  const h = u - f + 1, g = d - l + 1, p = g + 1, k = new Int32Array((h + 1) * p), M = new Float64Array((h + 1) * p), b = new Uint8Array((h + 1) * p), y = (v, S, E, x) => v > E || v === E && S < x;
  for (let v = 1; v <= h; v++)
    for (let S = 1; S <= g; S++) {
      const E = v * p + S, x = E - p, A = E - 1;
      let T = k[x], P = M[x], U = 0;
      y(k[A], M[A], T, P) && (T = k[A], P = M[A], U = 1);
      const I = f + v - 1, O = l + S - 1;
      if (c(I, O)) {
        const N = x - 1, F = k[N] + 1, C = M[N] + Math.abs(t[O + 1][3] - n[I + 1][3]);
        y(F, C, T, P) && (T = F, P = C, U = 2);
      }
      k[E] = T, M[E] = P, b[E] = U;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const S = f + m - 1 + 1, E = l + w - 1 + 1;
      r[S] = E, o[E] = S, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: o };
}
function ar(n, t, e, s = or) {
  const r = In(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const o = Ro(n, t, s);
  let i;
  e === "perPoint" && No(n, t, o).ok && (i = n.map(() => !0));
  const a = [n, t].map((h) => {
    const g = h.map((k, M, b) => {
      if (M === 0) return 0;
      const y = b[M - 1];
      return Math.sqrt(
        Math.pow(k[0] - y[0], 2) + Math.pow(k[1] - y[1], 2)
      );
    }), p = g.reduce((k, M, b) => b === 0 ? [0] : (k.push(k[b - 1] + M), k), []);
    return p.map((k, M, b) => {
      const y = k / b[b.length - 1];
      return [h[M], g[M], p[M], y];
    });
  }), { illstToMerc: c, mercToIllst: f } = Po(a[0], a[1], o, i), u = [c, f], l = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= o) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((k, M) => {
      if (M === 0 || M === h.length - 1) return;
      const b = k[0], y = k[3], m = u[g][M];
      if (m >= 0) {
        g === 0 && d.push([b, p[m][0], y]);
        return;
      }
      if (!l(y, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], S = p[w + 1], E = v[3], x = S[3];
          if (E < y && x > y) {
            const A = (y - E) / (x - E), T = [
              (S[0][0] - v[0][0]) * A + v[0][0],
              (S[0][1] - v[0][1]) * A + v[0][1]
            ];
            d.push(
              g === 0 ? [b, T, y] : [T, b, y]
            );
            return;
          }
        }
    });
  }), d.sort((h, g) => h[2] - g[2]);
}
const cr = /* @__PURE__ */ new WeakSet();
function Co(n) {
  cr.add(n);
}
function fr(n) {
  return n !== void 0 && cr.has(n);
}
const Do = 5e-3, Lo = 0.999, Is = 1e-9, Vo = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Ns(n, t) {
  const e = Xe(n, t), s = Vo(n, t) - e * 10;
  return s < Is ? [e, (e + 35) % 36] : s > 10 - Is ? [e, (e + 1) % 36] : [e];
}
function Ts(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], o = n[(s + 1) % n.length], i = Math.sign(ct(r[0], r[1], o[0], o[1], t[0], t[1]));
    if (i === 0) return !1;
    if (e === 0) e = i;
    else if (i !== e) return !1;
  }
  return e !== 0;
}
class On {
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
    const r = [...t.gcps, ...t.nodeOrder()], o = new Set(t.supplements.map(({ vertex: u }) => u));
    for (const u of r)
      o.has(u) || (this.sum[0] += s(u).forw[0], this.sum[1] += s(u).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const i = (u) => {
      const l = re(r.map((d) => s(d)[u]));
      for (const [d, h] of l)
        this.hullVertices.add(r[d]), this.hullVertices.add(r[h]);
      return l.map(([d]) => s(r[d])[u]);
    };
    this.hull = { forw: i("forw"), bakw: i("bakw") };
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
        for (const h of Ns(l, this.centroid.forw))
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
    return e.every((r) => s.has(r)) ? new On(t) : null;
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
      const a = this.ring[i], c = this.ring[(i + 1) % this.ring.length], f = c[0] - a[0], u = c[1] - a[1], l = f * r - u * s;
      if (l === 0) continue;
      const d = (f * (a[1] - e[1]) - u * (a[0] - e[0])) / l, h = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / l;
      d > 0 && h >= 0 && h <= 1 && (o = Math.min(o, 1 / d));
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
    for (const c of e) {
      if (c.vertex !== void 0) {
        const f = c.vertex, { forw: u, bakw: l } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < Lo) || c.gcp && (u[0] === s.minx || u[0] === s.maxx || u[1] === s.miny || u[1] === s.maxy))
          return;
        c.counted && (r -= u[0], o -= u[1], i--);
      }
      if (c.to) {
        const { forw: f, bakw: u } = c.to;
        if (!Ts(this.hull.forw, f) || !Ts(this.hull.bakw, u) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of Ns(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(u) < 1)) return;
        c.counted && (r += f[0], o += f[1], i++);
      }
    }
    if (!(i === 0 || !(Math.hypot(
      r / i - this.mean0[0],
      o / i - this.mean0[1]
    ) <= Do * this.diagonal)))
      return { sum: [r, o], count: i };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Os = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), $o = 1024 * 2 ** -51, Xo = 1024 * Number.EPSILON;
function zo(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= $o + Xo * Math.max(Math.abs(n), Math.abs(t));
}
class Uo {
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
    return this.bandStats === void 0 && (this.bandStats = On.of(this)), this.bandStats;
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
      const [o, i] = Us(e, r);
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
      r.forEach((a, c) => {
        zo(a, i[c]) || s++;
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
    ], o = this.indexTable(), i = {};
    i.version = e.version, i.points = this.gcps.map(r), i.weight_buffer = {};
    const a = this.ring.map(r);
    if (e.outer?.outerTransform === "worldFile")
      i.outerTransform = "worldFile", i.worldFile = e.outer.worldFile, i.vertices_points = a;
    else {
      const u = this.centroid;
      i.centroid_point = [
        pt(u.forw),
        pt(u.bakw)
      ], i.vertices_params = this.verticesParams(), i.vertices_points = a;
    }
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return i.strict_status = f, i.tins_points = [
      [...t.triangles.values()].map(
        (u) => u.map((l) => o.get(l))
      )
    ], !c && f === "strict_error" && e.kinks_points && (i.kinks_points = e.kinks_points), i.yaxisMode = e.yaxisMode, i.vertexMode = e.vertexMode, i.strictMode = e.strictMode, e.bounds ? (i.bounds = e.bounds, i.boundsPolygon = e.boundsPolygon, e.hasXy && (i.xy = e.xy), e.hasWh && (i.wh = e.wh)) : i.wh = e.wh, i.edges = this.edges.map(
      (u) => [
        u.forwNodes.map(pt),
        u.bakwNodes.map(pt),
        [o.get(u.start), o.get(u.end)]
      ]
    ), i.edgeNodes = this.nodeOrder().map(r), this.supplements.length > 0 && (i.supplementPairs = this.supplements.map((u) => ({
      node: Number(o.get(u.vertex).slice(1)),
      kind: u.kind,
      edge: u.edge.map((l) => o.get(l)),
      ...u.anchor === void 0 ? {} : { anchor: o.get(u.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (i.outerTransform = "extrapolate"), i;
  }
}
function Fs(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, o = n.points, i = n.edgeNodes ?? [], a = n.vertices_points ?? [], c = o.length, f = (w) => {
    if (typeof w == "number") return o[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? i[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let u = 0, l = 0;
  for (const w of n.tins_points[0]) {
    const [v, S, E] = w.map(f);
    if (!v || !S || !E) return { reason: "inconsistent" };
    const x = Os(v[0], S[0], E[0]);
    l += x, u += x * Os(v[1], S[1], E[1]);
  }
  if ((u < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new Ke(r, l < 0 ? -1 : 1), h = new Uo(d, {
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
  o.forEach(([w, v], S) => {
    const E = e.points?.[S] ?? S, x = d.addVertex({ kind: "gcp", id: E }, w, v);
    h.gcps.push(x), h.pointVertex.set(E, x), g.set(S, x);
  });
  const p = n.edges ?? [];
  if (h.edges = p.map(
    ([w, v, [S, E]], x) => ({
      id: e.edges?.[x] ?? x,
      start: g.get(S),
      end: g.get(E),
      forwNodes: w.map(pt),
      bakwNodes: v.map(pt),
      nodes: []
    })
  ), h.edges.some(({ start: w, end: v }) => w === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const k = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= c ? k.has(v - c) || k.set(v - c, w) : w++;
    if (w !== h.edges.length) return { reason: "inconsistent" };
  }
  i.forEach(([w, v], S) => {
    const E = k.get(S);
    let x;
    if (E !== void 0) {
      const A = h.edges[E];
      x = d.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        w,
        v,
        [Ue(A.id)]
      ), A.nodes.push(x);
    } else
      x = d.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${S}`, x);
  });
  for (const w of h.edges) {
    const v = Ue(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], S) => {
    const E = d.addVertex({ kind: "boundary", order: S }, w, v, [
      fe
    ]);
    h.ring.push(E), g.set(`b${S}`, E);
  });
  const M = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < i.length; w++) {
    if (k.has(w)) continue;
    const v = M.get(w), S = v?.edge.map((E) => g.get(E));
    if (!v || !S || S.some((E) => E === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && g.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    h.supplements.push({
      vertex: g.get(`e${w}`),
      kind: v.kind,
      edge: S,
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
    const [v, S, E] = w.map((x) => g.get(x));
    d.addTriangle(v, S, E);
  }
  const b = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const S = b(w), E = b(v);
    if (S === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(S, E, zt);
  }
  const y = [...h.gcps, ...h.nodeOrder()], m = re(
    y.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(y[w], y[v]) && d.setFlag(y[w], y[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const qo = 3, mt = (n) => ({ ok: !1, reason: n }), lr = { overlap: 0, forbidden: 0, polish: 0 }, Bs = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), Ye = (n, t) => n[0] === t[0] && n[1] === t[1];
function He(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const c = n.positive(a);
    return c !== void 0 && c.every((f, u) => Bs(s(f), s(c[(u + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const c = n.positive(i);
    if (!c) break;
    let f, u = !1;
    for (let l = 0; l < 3 && f === void 0; l++) {
      const d = c[l], h = c[(l + 1) % 3];
      Bs(s(d), s(h), t) >= 0 || (u = !0, f = n.byEdge.get(at(d, h)).find((g) => g !== i));
    }
    if (!u) return { triangle: i, path: o };
    if (f === void 0) break;
    i = f, o.push(i);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function ur(n, t, e) {
  const s = (i) => n.vertices.get(i).forw, r = /* @__PURE__ */ new Set([e]), o = [e];
  for (let i = 0; i < o.length; i++) {
    const a = n.triangles.get(o[i]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (zt | Pt)))
        for (const u of n.byEdge.get(f)) {
          if (r.has(u)) continue;
          const l = n.positive(u);
          if (!l) continue;
          const [d, h, g] = l.map(s);
          Ge(
            d[0],
            d[1],
            h[0],
            h[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * er > 0 && (r.add(u), o.push(u));
        }
    }
  }
  return r;
}
function Rs(n, t, e, s) {
  const r = He(n, t, s);
  if (!r) return;
  const o = (f) => n.vertices.get(f).forw, i = (f) => {
    const u = n.triangles.get(f);
    for (let l = 0; l < 3; l++) {
      const d = o(u[l]), h = o(u[(l + 1) % 3]);
      if (Ve(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const u = n.triangles.get(c[f]);
    for (let l = 0; l < 3; l++)
      for (const d of n.byEdge.get(at(u[l], u[(l + 1) % 3])))
        a.has(d) || !i(d) || (a.add(d), c.push(d));
  }
  return a;
}
function Je(n, t, e) {
  if (e?.force) return () => n.resetBand();
  const s = n.band(), r = s?.keeps(n, t);
  if (!(!s || !r))
    return () => s.commit(r);
}
function Qe(n, t, e, s) {
  let r = t, o;
  for (let i = 0; i <= qo; i++) {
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
function Ze(n, t, e, s) {
  const { mesh: r } = n, o = (m) => e && m === e.vertex ? e : r.vertices.get(m), i = /* @__PURE__ */ new Set(), a = [], c = [], f = [], u = r.triangles.keys().next().value;
  if (u === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) i.add(v);
    const w = r.vertices.get(e.vertex);
    if (!Ye(e.forw, w.forw)) {
      const v = He(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((S) => S !== e.vertex && Ye(r.vertices.get(S).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const S of v.path) i.add(S);
        for (const S of ur(r, e.forw, v.triangle)) i.add(S);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, S = Rs(r, r.vertices.get(v).forw, e.forw, u);
      if (!S) return mt("pointOutside");
      for (const E of S) i.add(E);
    }
  }
  const l = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const T = [w.start, ...w.nodes, w.end];
      for (let P = 0; P + 1 < T.length; P++) f.push([T[P], T[P + 1]]);
      if (w.nodes.length === 0)
        for (const P of r.byEdge.get(at(w.start, w.end)) ?? []) i.add(P);
      for (const P of w.nodes) {
        for (const U of r.byVertex.get(P)) i.add(U);
        c.push(P), a.push({ vertex: P, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = o(w.start), S = o(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, x = E ? ar(
      [v.forw, ...m.forwNodes, S.forw],
      [v.bakw, ...m.bakwNodes, S.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      fr(n) ? "legacy" : "perPoint"
    ).map(([T, P]) => [T, P]) : [];
    if (E && x.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), l.push({ spec: m, nodes: x });
    for (const [T, P] of x)
      a.push({ to: { forw: T, bakw: P }, gcp: !1, counted: !0 });
    const A = [v.forw, ...x.map(([T]) => T), S.forw];
    for (let T = 0; T + 1 < A.length; T++) {
      const P = Rs(r, A[T], A[T + 1], u);
      if (!P) return mt("pointOutside");
      for (const U of P) i.add(U);
    }
  }
  if (f.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (m.has(v)) continue;
      const S = [v.start, ...v.nodes, v.end];
      for (let E = 0; E + 1 < S.length; E++) w.add(at(S[E], S[E + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      w.has(at(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = Je(n, a, s);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], k = [], M = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of l) {
    const { edge: v } = m, S = Ue(v.id);
    if (m.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: T } = r.vertices.get(A);
        T.includes(S) || (T.push(S), k.push({ vertex: A, group: S }));
      }
    const E = w.map(
      ([A, T], P) => r.addVertex({ kind: "edgeNode", edge: v.id, order: P }, A, T, [S])
    );
    g.push(...E), M.set(m, E);
    const x = [v.start, ...E, v.end];
    for (let A = 0; A + 1 < x.length; A++)
      p.push([x[A], x[A + 1], zt]);
  }
  const b = {
    added: g,
    removed: h,
    moved: e ? [e.vertex] : []
  };
  let y;
  if (i.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      y = mt("constraint");
    else {
      for (const [m, w] of f) r.clearFlag(m, w, zt);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, y = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: lr, vertices: b };
    }
  else
    y = Qe(
      r,
      i,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: g,
        remove: c,
        release: f,
        constrain: p
      },
      b
    );
  if (!y.ok) {
    for (const m of g) r.dropVertex(m);
    for (const { vertex: m, group: w } of k) {
      const { groups: v } = r.vertices.get(m);
      v.splice(v.indexOf(w), 1);
    }
    return y;
  }
  d();
  for (const m of t) {
    const { edge: w } = m;
    if (m.drop) {
      const v = Ue(w.id);
      for (const S of [w.start, w.end]) {
        const { groups: E } = r.vertices.get(S), x = E.indexOf(v);
        x !== -1 && E.splice(x, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = M.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return y;
}
function Yo(n, t, e, s) {
  const { mesh: r } = n, o = n.pointVertex.get(t);
  if (o === void 0) return mt("unknownPoint");
  const i = r.vertices.get(o), a = pt(e.forw ?? i.forw), c = pt(e.bakw ?? i.bakw), u = n.edges.filter(
    (l) => l.start === o || l.end === o
  ).filter((l) => l.nodes.length > 0).map(
    (l) => ({
      edge: l,
      fresh: !1,
      drop: !1,
      forwNodes: l.forwNodes,
      bakwNodes: l.bakwNodes
    })
  );
  if (u.length === 0 && Ye(a, i.forw)) {
    const l = Je(
      n,
      [{ vertex: o, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      s
    );
    if (!l) return mt("unsupported");
    const d = r.star(o);
    if (d.size === 0) return mt("unsupported");
    const h = (p) => p === o ? { ...i, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [k, M, b] = r.triangles.get(p);
      return r.okNew(k, M, b, h);
    }))
      return r.relocate(o, a, c), l(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: lr,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return Ze(n, u, { vertex: o, forw: a, bakw: c }, s);
}
function jo(n, t, e, s, r, o) {
  const { mesh: i } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = i.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const c = Je(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    o
  );
  if (!c) return mt("unsupported");
  const f = He(i, e, a);
  if (!f) return mt("pointOutside");
  if (i.triangles.get(f.triangle).some((h) => Ye(i.vertices.get(h).forw, e)))
    return mt("duplicate");
  const l = i.addVertex({ kind: "gcp", id: t }, e, s), d = Qe(
    i,
    ur(i, e, f.triangle),
    { add: [l] },
    { added: [l], removed: [], moved: [] }
  );
  return d.ok ? (c(), n.gcps.splice(r ?? n.gcps.length, 0, l), n.pointVertex.set(t, l), d) : (i.dropVertex(l), d);
}
function Go(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((f) => f.start === r || f.end === r) || n.supplements.some(
    (f) => f.edge.includes(r) || f.anchor === r
  ))
    return mt("unsupported");
  const o = Je(
    n,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!o) return mt("unsupported");
  const i = s.star(r);
  if (i.size === 0) return mt("unsupported");
  const a = s.vertices.get(r).ref, c = Qe(
    s,
    i,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (o(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), c;
}
function Wo(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  for (const o of [...n.supplements]) {
    if (!o.edge.includes(s) && o.anchor !== s) continue;
    const i = e.star(o.vertex), a = e.vertices.get(o.vertex).ref, c = Qe(
      e,
      i,
      { remove: [o.vertex] },
      { added: [], removed: [a], moved: [] }
    );
    if (r.push(c), !c.ok) break;
    n.supplements.splice(n.supplements.indexOf(o), 1), n.resetBand();
  }
  return r;
}
function Ko(n, t, e, s, r = [], o = [], i, a) {
  if (n.edges.some((d) => d.id === t)) return mt("idInUse");
  const c = n.pointVertex.get(e), f = n.pointVertex.get(s);
  if (c === void 0 || f === void 0 || c === f)
    return mt("unknownPoint");
  const u = {
    id: t,
    start: c,
    end: f,
    forwNodes: r.map(pt),
    bakwNodes: o.map(pt),
    nodes: []
  }, l = Ze(
    n,
    [{ edge: u, fresh: !0, drop: !1, forwNodes: r, bakwNodes: o }],
    void 0,
    a
  );
  return l.ok && n.edges.splice(i ?? n.edges.length, 0, u), l;
}
function Ho(n, t, e) {
  const s = n.edges.find((o) => o.id === t);
  if (!s) return mt("unknownEdge");
  const r = Ze(
    n,
    [{ edge: s, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && n.edges.splice(n.edges.indexOf(s), 1), r;
}
function Jo(n, t, e, s, r) {
  const o = n.edges.find((i) => i.id === t);
  return o ? Ze(
    n,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function Qo(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (L) => e.vertices.get(L), o = new Set(n.supplements.map(({ vertex: L }) => L)), i = [...n.gcps, ...n.nodeOrder()], a = i.filter((L) => !o.has(L));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const L of a)
    c += r(L).forw[0], f += r(L).forw[1];
  const u = [c / a.length, f / a.length], l = e.triangles.keys().next().value, d = l === void 0 ? void 0 : He(e, u, l);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [h, g, p] = e.triangles.get(d.triangle).map(r), k = (g.forw[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (g.forw[1] - h.forw[1]);
  if (k === 0) return { ok: !1, reason: "bandFailed" };
  const M = ((u[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (u[1] - h.forw[1])) / k, b = ((g.forw[0] - h.forw[0]) * (u[1] - h.forw[1]) - (u[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / k, y = {
    forw: u,
    bakw: [
      h.bakw[0] + M * (g.bakw[0] - h.bakw[0]) + b * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + M * (g.bakw[1] - h.bakw[1]) + b * (p.bakw[1] - h.bakw[1])
    ]
  }, m = n.centroid?.forw ?? u, w = {};
  for (const L of ["forw", "bakw"])
    for (const [z] of re(a.map((X) => r(X)[L]))) {
      const X = r(a[z]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = n.gcps.map((L) => r(L).forw[0]), S = n.gcps.map((L) => r(L).forw[1]), E = Math.min(...v), x = Math.max(...v), A = Math.min(...S), T = Math.max(...S), P = {
    convexBuf: w,
    centroid: y,
    allGcps: i.map((L) => ({ forw: r(L).forw, bakw: r(L).bakw })),
    minx: E,
    maxx: x,
    miny: A,
    maxy: T
  }, U = s ? (L) => Hs(L, s) : t === "birdeye" ? Ks : Ws, I = new Set(n.ring.map((L) => Xe(r(L).forw, m))), O = /* @__PURE__ */ new Set();
  for (let L = 0; L < 36; L++) I.has(L) || O.add(L);
  const N = n.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && n.ring.length < 36 ? { skipBins: O } : void 0, F = N ? [N, void 0] : [void 0], C = re(i.map((L) => r(L).forw)), D = n.ring.map((L) => r(L).ref), _ = x - E, B = T - A;
  let V = "bandFailed";
  for (const L of F) for (const z of Nn) {
    const X = U(
      {
        ...P,
        ...L ? { ring: L } : {},
        minx: E - z * _,
        maxx: x + z * _,
        miny: A - z * B,
        maxy: T + z * B
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: K }) => K.every(Number.isFinite)) || !s && (!le(X.map((K) => K.forw), y.forw, -1) || !le(X.map((K) => K.bakw), y.bakw, 1)))
      continue;
    const j = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: n.ring }, q = nr(j, { vertices: X, hull: C });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      V = "bandFailed";
      continue;
    }
    return n.ring = j.ring, s || (n.centroid = y), n.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: D,
      addedVertices: j.ring,
      margin: z
    };
  }
  return { ok: !1, reason: V };
}
const je = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Zo(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), o = n.edges.map(
    ([h, g, [p, k]]) => ({ forwNodes: h, bakwNodes: g, start: n.pointIds[p], end: n.pointIds[k] })
  ), i = n.edgeIds.slice(), a = (h) => {
    const g = r.indexOf(h);
    if (g === -1) throw new Error(`applyEdits: 対応点 ${h} がありません`);
    return g;
  }, c = (h) => {
    const g = i.indexOf(h);
    if (g === -1) throw new Error(`applyEdits: 必須エッジ ${h} がありません`);
    return g;
  }, f = (h, g) => {
    if (h === void 0) return g;
    if (!Number.isInteger(h) || h < 0 || h > g)
      throw new Error(`applyEdits: position ${h} が範囲の外です`);
    return h;
  }, u = (...h) => {
    for (const g of h)
      if (!be(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, l = (h, g) => {
    const p = In(h.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const h of t)
    switch (h.type) {
      case "addPoint": {
        if (!Number.isInteger(h.id) || r.includes(h.id))
          throw new Error(`applyEdits: 対応点の id ${h.id} は使えません`);
        u(h.forw, h.bakw);
        const g = f(h.position, s.length);
        s.splice(g, 0, [h.forw, je(h.bakw, e)]), r.splice(g, 0, h.id);
        break;
      }
      case "removePoint": {
        const g = a(h.id);
        if (o.some((p) => p.start === h.id || p.end === h.id))
          throw new Error(`applyEdits: 対応点 ${h.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(h.id);
        h.forw && u(h.forw), h.bakw && u(h.bakw), s[g] = [
          h.forw ?? s[g][0],
          h.bakw ? je(h.bakw, e) : s[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(h.id) || i.includes(h.id))
          throw new Error(`applyEdits: 必須エッジの id ${h.id} は使えません`);
        if (a(h.start), a(h.end), h.start === h.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        l(h.forwNodes, h.bakwNodes), u(...h.forwNodes, ...h.bakwNodes);
        const g = f(h.position, o.length);
        o.splice(g, 0, { forwNodes: h.forwNodes, bakwNodes: h.bakwNodes, start: h.start, end: h.end }), i.splice(g, 0, h.id);
        break;
      }
      case "removeEdge": {
        const g = c(h.id);
        o.splice(g, 1), i.splice(g, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const g = c(h.id);
        l(h.forwNodes, h.bakwNodes), u(...h.forwNodes, ...h.bakwNodes), o[g] = { ...o[g], forwNodes: h.forwNodes, bakwNodes: h.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${h.type} は扱えません`);
    }
  const d = new Map(r.map((h, g) => [h, g]));
  return {
    points: s,
    pointIds: r,
    edges: o.map((h) => [
      h.forwNodes,
      h.bakwNodes,
      [d.get(h.start), d.get(h.end)]
    ]),
    edgeIds: i
  };
}
const Ps = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Cs(n, t, e, s, r = !1) {
  const { mesh: o } = n, i = [...o.bad].sort((x, A) => x - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), u = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (x, A) => {
    switch (x.type) {
      case "addPoint":
        return jo(n, x.id, x.forw, je(x.bakw, e), x.position, A);
      case "removePoint":
        return Go(n, x.id, A);
      case "movePoint":
        return Yo(
          n,
          x.id,
          { forw: x.forw, bakw: x.bakw ? je(x.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return Ko(n, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, A);
      case "removeEdge":
        return Ho(n, x.id, A);
      case "replaceEdgeNodes":
        return Jo(n, x.id, x.forwNodes, x.bakwNodes, A);
    }
  };
  let g = r && s !== void 0, p = !1;
  const k = (x) => {
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.vertices.removed) u.set(f(A), A);
    for (const A of x.vertices.added) l.add(A);
    for (const A of x.vertices.moved) d.add(A);
  };
  for (const x of t) {
    let A = h(x);
    if (!A.ok && A.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (x.type === "removePoint")
        for (const T of Wo(n, x.id)) {
          if (!T.ok) return { ok: !1, reason: Ps(T.reason) };
          k(T), p = !0, g = !0;
        }
      A = h(x, { force: !0 }), A.ok && (g = !0);
    }
    if (!A.ok) return { ok: !1, reason: Ps(A.reason) };
    k(A);
  }
  if (g) {
    const x = Qo(n, s.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.removedVertices) u.set(f(A), A);
    for (const A of x.addedVertices) l.add(A);
  }
  const M = /* @__PURE__ */ new Map(), b = [];
  for (const x of d) {
    const A = o.vertices.get(x);
    A && !l.has(x) && M.set(f(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const x of l) {
    const A = o.vertices.get(x);
    if (!A) continue;
    const T = f(A.ref), P = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    u.delete(T) ? M.set(T, P) : b.push(P);
  }
  const y = /* @__PURE__ */ new Set();
  for (const x of u.keys())
    M.has(x) && y.add(x);
  for (const x of y) u.delete(x);
  let m;
  const w = (x) => {
    m = m ? [Math.min(m[0], x[0]), Math.min(m[1], x[1]), Math.max(m[2], x[0]), Math.max(m[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const A = o.triangles.get(x);
    if (!A) continue;
    const T = A.map((P) => {
      const U = o.vertices.get(P);
      return w(U.forw), U.ref;
    });
    v.push({ id: x, vertices: T });
  }
  for (const { forw: x } of M.values()) w(x);
  const S = [...o.bad].sort((x, A) => x - A), E = S.length !== i.length || S.some((x, A) => x !== i[A]);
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
      ...M.size > 0 ? { movedVertices: [...M.values()] } : {},
      ...u.size > 0 ? { removedVertices: [...u.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: S } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Ds = 2.00704, Ls = 3.00001, ta = 12, ea = 4, Vs = 1, $s = 4, na = 8, sa = 24;
function ra(n) {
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
const Xs = /* @__PURE__ */ Symbol("supplement pairs out of budget"), ia = 32, zs = 1e-6, oa = 24;
class it extends Rn {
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
    const s = this.yaxisMode === it.YAXIS_FOLLOW, r = Zo(this.currentInputs(), t, s);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => un(c[0], a)))
        o = "unsupported";
      else {
        const c = Cs(
          this.mesh,
          t,
          s,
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
  /** 直近の `updateTin()` の補完の手順の診断（足す手順に入らなかったときは undefined）。 */
  get supplementDiagnostics() {
    return this.tins && !this.useV2Algorithm ? this.lastSupplementDiagnostics : void 0;
  }
  /**
   * Tinクラスのインスタンスを生成します
   * @param options - 初期化オプション
   */
  constructor(t = {}) {
    if (super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || it.VERTEX_PLAIN), this.strictMode = t.strictMode || it.MODE_AUTO, this.yaxisMode = t.yaxisMode || it.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, this.useSupplementPairs = t.supplementPairs ?? !0, this.incremental = t.incremental ?? !1, this.incrementalRebuild = t.incrementalRebuild ?? !0, this.incrementalBand = t.incrementalBand ?? !1, t.outerTransform === "worldFile") {
      if (this.useV2Algorithm) throw new Error("V2 では world file 外周を使えません");
      if (!t.worldFile) throw new Error("worldFile が必要です");
      dr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Ds : Ls;
  }
  /**
   * 制御点（GCP: Ground Control Points）を設定します。
   * 指定した点群に合わせて内部のTINキャッシュをリセットします。
   */
  setPoints(t) {
    this.syncFromMesh(), this.yaxisMode === it.YAXIS_FOLLOW && (t = t.map((e) => [
      e[0],
      [e[1][0], -1 * e[1][1]]
    ])), this.points = t, this.pointIds = void 0, this.originIncremental = !1, this.dropMesh(), this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * エッジ（制約線）を設定します。
   * 制約線を正規化した上で、依存するキャッシュをリセットします。
   */
  setEdges(t = []) {
    this.syncFromMesh(), this.edges = Pn(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.retireMesh(), this.bounds = t;
    let e = t[0][0], s = e, r = t[0][1], o = r;
    const i = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const c = t[a];
      c[0] < e && (e = c[0]), c[0] > s && (s = c[0]), c[1] < r && (r = c[1]), c[1] > o && (o = c[1]), i.push(c);
    }
    i.push(t[0]), this.boundsPolygon = ke([i]), this.xy = [e, r], this.wh = [s - e, o - r], this.vertexMode = it.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Ds : Ls, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    return t.strict_status = this.strict_status, t.tins_points = [[]], this.tins.forw.features.map((e) => {
      t.tins_points[0].push(
        ["a", "b", "c"].map(
          (s) => e.properties[s].index
        )
      );
    }), this.strict_status === it.STATUS_LOOSE ? (t.tins_points[1] = [], this.tins.bakw.features.map((e) => {
      t.tins_points[1].push(
        ["a", "b", "c"].map(
          (s) => e.properties[s].index
        )
      );
    })) : this.strict_status === it.STATUS_ERROR && this.kinks?.bakw && (t.kinks_points = this.kinks.bakw.features.map(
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
    const s = (h) => (h !== "disabled" && (this.originIncremental = !1, this.strict_status === it.STATUS_STRICT && (this.strict_status = h === "notStrict" || h === "boundary" ? it.STATUS_ERROR : void 0)), { ok: !1, reason: h });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, s("inconsistent");
    }
    if (!this.incremental) return s("disabled");
    const r = this.yaxisMode === it.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], k) => {
      const [M, b] = this.points[k];
      return g[0] === M[0] && g[1] === M[1] && p[0] === b[0] && (r ? -1 * p[1] : p[1]) === b[1];
    })) || e?.edges && JSON.stringify(Pn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const o = this.edgeNodes ?? [], i = (h) => {
      const g = h.edgeNodes;
      return g.length + this.supplementRecords.length === o.length && g.every((k, M) => k.every((b, y) => b[0] === o[M][y][0] && b[1] === o[M][y][1])) ? h.edges : void 0;
    };
    let a, c = !1;
    try {
      if (a = i(this.buildPointsSet("perPoint")), !a) {
        const h = this.buildPointsSet("legacy");
        a = i(h), c = a !== void 0;
      }
    } catch {
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const f = Fs(t, a);
    if (!("model" in f)) return s(f.reason);
    const { model: u } = f, l = u.mesh.audit();
    if (l.nonManifoldEdges > 0 || l.orphanVertices > 0 || !l.indexMatches) return s("inconsistent");
    if (l.bad.length > 0 || l.forwFolds > 0) return s("notStrict");
    if (!l.boundarySimple) return s("boundary");
    if (l.missingRequired > 0) return s("requiredEdge");
    if (l.forbiddenBoundary > 0) return s("forbidden");
    const d = t.vertices_params;
    return u.verticesParamsMismatch(d) > 0 ? s("verticesParams") : u.worldFileMismatches() > 0 ? s("inconsistent") : (this.mesh = u, this.meshFailure = void 0, c && Co(u), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Cs(this.mesh, [], this.yaxisMode === it.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    }, s = this.mesh;
    if (!s)
      return e.failed.push("noMesh"), e;
    const { mesh: r } = s, o = r.audit();
    e.badTriangles = o.bad.length, e.forwFolds = o.forwFolds, e.nonManifoldEdges = o.nonManifoldEdges, e.indexMatches = o.indexMatches && o.badMatches && o.orphanVertices === 0, e.boundarySimple = o.boundarySimple && s.worldFileMismatches() === 0, e.missingRequiredEdges = o.missingRequired, e.boundaryOnlyTriangles = o.forbiddenBoundary, e.remainingForbiddenTriangles = o.forbiddenEdge;
    const i = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Rn();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(i)));
      let c = 0, f = 0;
      const u = i.yaxisMode === it.YAXIS_FOLLOW;
      for (const [l, d] of i.points) {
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
      e.sweepKinks += Le(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= zs && e.gcpRoundTrip.backward <= zs || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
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
  calculateStrictTin(t = us) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (r) => bn(r)
    );
    this.tins.bakw = xt(t);
    const e = {};
    this.tins.forw.features.forEach((r, o) => {
      const i = this.tins.bakw.features[o];
      Zs(e, { forw: r, bakw: i });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    so(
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
      return Le(r, t);
    });
    e[0].length === 0 && e[1].length === 0 ? (this.strict_status = it.STATUS_STRICT, delete this.kinks) : (this.strict_status = it.STATUS_ERROR, this.kinks = {
      forw: xt(e[0]),
      bakw: xt(e[1])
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
   */
  finalizeStrictStatus() {
    this.useV2Algorithm || this.strict_status === it.STATUS_STRICT && this.hasCollapsedTriangles() && (this.strict_status = it.STATUS_ERROR);
  }
  /** 地理面・紙面のどちらかでつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が残るか。 */
  hasCollapsedTriangles() {
    for (const t of this.tins?.forw?.features ?? []) {
      const e = t.geometry.coordinates[0];
      if (kn([e[0], e[1], e[2]])) return !0;
      const s = ["a", "b", "c"].map(
        (r) => t.properties[r].geom
      );
      if (kn(s)) return !0;
    }
    return !1;
  }
  /**
   * 点群セットを生成します。
   * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   *
   * 中継点の突き合わせは、この網が旧方式でしか再現できない（`restoreMesh` で旧方式だけが一致した）と
   * 覚えている間は旧方式、それ以外は新方式（既定）を使う。
   */
  generatePointsSet() {
    const t = this.buildPointsSet(fr(this.mesh) ? "legacy" : "perPoint");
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
      aa(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], u = Vt(c, f, a);
      e.forw.push(u), e.bakw.push(te(u));
    }
    const s = [], r = [];
    let o = 0;
    const i = this.edges ?? [];
    for (let a = 0; a < i.length; a++)
      fa(i[a][2], this.points.length, a), ca(i[a], a);
    for (let a = 0; a < i.length; a++) {
      const c = i[a][2], f = Object.assign([], i[a][0]), u = Object.assign([], i[a][1]);
      if (f.length === 0 && u.length === 0) {
        s.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), u.unshift(this.points[c[0]][1]), u.push(this.points[c[1]][1]), ar(f, u, t).forEach((l, d, h) => {
        r[o] = [
          l[0],
          l[1]
        ];
        const g = Vt(
          l[0],
          l[1],
          `e${o}`
        );
        o++, e.forw.push(g), e.bakw.push(te(g)), d === 0 ? s.push([c[0], e.forw.length - 1]) : s.push([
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
    const o = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((c, f) => c && (o ? un(f[0], o) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= s && f[0][1] <= r), !0))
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
      const t = this.mesh.inputs();
      this.points = t.points, this.edges = t.edges, this.pointIds = t.pointIds, this.edgeIds = t.edgeIds, this.edgeNodes = void 0;
    }
    if (this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.rebuildAll(), this.finalizeStrictStatus(), this.incremental) {
      const t = Fs(this.getCompiled(), this.pointsSet.edges, {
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
    t !== it.MODE_STRICT && t !== it.MODE_LOOSE && (t = it.MODE_AUTO);
    const e = !this.useV2Algorithm, s = this.requestedWorldFile;
    if (s && !e) throw new Error("V2 では world file 外周を使えません");
    let r, o, i, a, c;
    if (e) {
      if (this.bounds) {
        const _ = this.boundsPolygon;
        if (!_) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (V) => un(V[0], _)
        )) throw "SOME POINTS OUTSIDE";
      }
      r = this.generatePointsSet(), { minx: o, maxx: i, miny: a, maxy: c } = this.computeGcpBbox();
    } else {
      const _ = this.validateAndPrepareInputs();
      r = _.pointsSet, o = _.minx, i = _.maxx, a = _.miny, c = _.maxy;
    }
    const f = {
      forw: xt([...r.forw]),
      bakw: xt([...r.bakw])
    }, u = Fe(
      f.forw,
      r.edges,
      "target"
    ), l = Fe(
      f.bakw,
      r.edges,
      "target"
    );
    if (u.features.length === 0 || l.features.length === 0)
      throw "TOO LINEAR1";
    const d = Ur(f.forw), h = Zn(f.forw);
    if (!h) throw "TOO LINEAR2";
    const g = {}, p = h.geometry.coordinates[0];
    let k;
    try {
      k = p.map((_) => ({
        forw: _,
        bakw: en(se(_), u)
      })), k.forEach((_) => {
        g[`${_.forw[0]}:${_.forw[1]}`] = _;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const M = Zn(f.bakw);
    if (!M) throw "TOO LINEAR2";
    const b = M.geometry.coordinates[0];
    try {
      k = b.map((_) => ({
        bakw: _,
        forw: en(se(_), l)
      })), k.forEach((_) => {
        g[`${_.forw[0]}:${_.forw[1]}`] = _;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const y = {
      forw: d.geometry.coordinates,
      bakw: en(d, u)
    }, m = Vt(y.forw, y.bakw, "c");
    this.centroid = {
      forw: m,
      bakw: te(m)
    };
    const w = [
      ...this.points.map((_) => ({ forw: _[0], bakw: _[1] })),
      ...(this.edgeNodes ?? []).map((_) => ({ forw: _[0], bakw: _[1] }))
    ], v = {
      convexBuf: g,
      centroid: y,
      allGcps: w,
      minx: o,
      maxx: i,
      miny: a,
      maxy: c
    }, S = t === it.MODE_STRICT || t === it.MODE_AUTO, E = (_, B, V) => {
      if (!S || this.isStrict() || !_.boundary) return { result: _ };
      const L = () => ({
        build: this.captureBuild(),
        raw: [r.forw.slice(), r.bakw.slice()],
        gcps: w.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), z = (W) => {
        r.forw.splice(0, r.forw.length, ...W.raw[0]), r.bakw.splice(0, r.bakw.length, ...W.raw[1]), w.splice(0, w.length, ...W.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...W.edgeNodes), this.restoreBuild(W.build), this.supplementRecords = W.supplementRecords, this.lastSupplementDiagnostics = W.supplementDiagnostics;
      }, X = L(), j = this.attemptTotal, q = () => this.attemptTotal - j, K = (W, st) => {
        const R = st.map(([Y]) => Y), $ = st.map(([, Y]) => Y);
        return (W[0] === Math.min(...R) || W[0] === Math.max(...R)) && (W[1] === Math.min(...$) || W[1] === Math.max(...$));
      }, J = (W) => {
        r.forw.splice(0, r.forw.length, ...X.raw[0]), r.bakw.splice(0, r.bakw.length, ...X.raw[1]), w.splice(0, w.length, ...X.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...X.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const st = V(W);
        return { built: st, strict: st.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), Q = _.boundary.vertices.map(({ forw: W }) => W), tt = new Set(
        Q.filter((W) => !K(W, Q)).map((W) => Xe(W, y.forw))
      );
      try {
        let W = _;
        for (let st = 0; st < ea && !(q() + B >= $s * B); st++) {
          const R = W.boundary.vertices.map(({ forw: nt }) => nt), $ = H.size;
          for (const nt of Ei(this.tins.forw)) {
            if (K(nt, R)) continue;
            const ot = Xe(nt, y.forw);
            for (let ht = -Vs; ht <= Vs; ht++) H.add((ot + ht + 36) % 36);
          }
          if (H.size === $ || H.size >= sa) break;
          const Y = J({ skipBins: new Set(H) });
          if (!Y.built.boundary)
            return z(X), { result: _ };
          if (Y.strict) {
            let nt = { result: Y.built, state: L() };
            for (const ot of ra(H)) {
              if (!ot.some((Ht) => tt.has(Ht))) continue;
              if (q() >= na * B) break;
              const ht = new Set([...H].filter((Ht) => !ot.includes(Ht))), Ft = J({ skipBins: ht });
              if (Ft.strict) {
                for (const Ht of ot) H.delete(Ht);
                nt = { result: Ft.built, state: L() };
              }
            }
            return z(nt.state), { result: nt.result, kind: "thinned" };
          }
          W = Y.built;
        }
        if (q() < $s * B) {
          const st = J({ cornersOnly: !0 });
          if (st.strict) return { result: st.built, kind: "corners" };
        }
      } catch {
      }
      return z(X), { result: _ };
    }, x = this.incrementalRebuild && !this.localRebuildDisabled && S, A = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? A : void 0;
    let T;
    const P = r.forw.length, U = (_, B, V, L, z) => {
      const X = _ ? { ...v, ring: _ } : v, j = i - o, q = c - a, K = re(r.forw.map(({ geometry: R }) => R.coordinates)), J = K.filter((R) => !B.has(ge(R))), H = r.forw.slice(P).map((R) => ({
        index: R.properties.target.index,
        forw: R.geometry.coordinates,
        bakw: R.properties.target.geom
      }));
      let Q;
      for (const R of Nn) {
        const $ = V.get(R) ?? { forwReuse: {} };
        V.set(R, $);
        const Y = $.vertices ?? ($.vertices = L({
          ...X,
          minx: o - R * j,
          maxx: i + R * j,
          miny: a - R * q,
          maxy: c + R * q
        }, !0));
        if (z) {
          if (Y.length < 4 || !Y.every(({ bakw: Ft }) => Ft.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !le(Y.map((Ft) => Ft.forw), y.forw, -1) || !le(Y.map((Ft) => Ft.bakw), y.bakw, 1)
        ) continue;
        const nt = ho(T), ot = nr(nt, { vertices: Y, addPoints: H, hull: J, forwOnly: !0 });
        if (!ot.ok) continue;
        nt.mesh.repairBad(), nt.mesh.bad.size > 0 && nt.mesh.bad.size <= ia && nt.mesh.healBad();
        const ht = po(nt);
        if (!(z && ht > 0) && ((!Q || ht < Q.flips) && (Q = { build: nt, vertices: Y, margin: R, flips: ht, applied: ot.applied }), ht === 0))
          break;
      }
      if (!Q) return;
      const tt = {
        forw: Q.vertices.map(({ forw: R, bakw: $ }, Y) => Vt(R, $, `b${Y}`)),
        bakw: []
      };
      tt.bakw = tt.forw.map(te), this.pointsSet = {
        forw: xt([...r.forw, ...tt.forw]),
        bakw: xt([...r.bakw, ...tt.bakw]),
        edges: r.edges
      };
      const W = nn(go(Q.build));
      this.tins = { forw: W }, this.localTins.add(this.tins), this.strict_status = Q.build.mesh.isStrict() ? it.STATUS_STRICT : it.STATUS_ERROR, delete this.kinks;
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
    }, I = (_) => {
      if (!this.localTins.has(this.tins) || (A.adoptedLocal = !0, this.tins.bakw = xt(this.tins.forw.features.map((L) => bn(L))), this.tins.forw.features.every((L) => {
        const { a: z, b: X, c: j } = L.properties, [q, K, J] = L.geometry.coordinates[0];
        return Math.sign(ct(q[0], q[1], K[0], K[1], J[0], J[1])) * Math.sign(ct(z.geom[0], z.geom[1], X.geom[0], X.geom[1], j.geom[0], j.geom[1])) === _;
      }) && ["forw", "bakw"].every(
        (L) => Le(
          this.tins[L].features.map((z) => z.geometry.coordinates[0]),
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
    }, O = (_, B) => {
      if (this.isStrict()) return _;
      const V = this.captureBuild(), L = performance.now(), z = B();
      return A.localMs += performance.now() - L, z && A.localAttempts++, z && this.isStrict() ? z : (this.restoreBuild(V), _);
    };
    if (s) {
      this.stateTriangle = void 0;
      const _ = this.yaxisMode === it.YAXIS_FOLLOW, B = _ ? 1 : -1, V = (H) => {
        const [Q, tt] = Us(s, H);
        return [Q, _ ? -tt : tt];
      }, L = (H) => Hs(H, V), z = (H) => this.buildWithSupplements(t, r, w, (Q, tt, W) => (st) => {
        if (T) {
          const Y = performance.now(), nt = U(H, st, Q, L, !0);
          if (A.localMs += performance.now() - Y, nt)
            return A.localAttempts++, { boundary: nt.boundary };
          A.localFailures++;
        }
        A.fullAttempts++;
        const R = T !== void 0, $ = { boundary: os(
          H ? { ...v, ring: H } : v,
          L,
          r,
          this.points.length,
          {
            orientation: B,
            accept: (Y) => Y.hasMapBoundary ? (x && !T && !H && !W && st.size === 0 && r.forw.length === P && Y.hasBoundary && (T = Ms(
              [...r.forw, ...Y.vertices.map(({ forw: nt, bakw: ot }, ht) => Vt(nt, ot, `b${ht}`))],
              Y.forw,
              r.edges,
              this.points.length,
              B
            )), this.buildTin(r, Y.vertices, tt, Y, st.size > 0, W), (this.strict_status !== it.STATUS_LOOSE || Y.hasBoundary) && $e(this.tins.forw, B) === 0 && $e(this.tins.bakw, B) === 0) : !1
          },
          st,
          Q
        ) };
        return R || !T || !$.boundary ? $ : O($, () => {
          const Y = U(H, st, Q, L, !0);
          return Y && { boundary: Y.boundary };
        });
      }), X = this.attemptTotal, j = z(), q = this.attemptTotal - X, { result: { boundary: K }, kind: J } = E(j, q, z);
      if (T = void 0, K) {
        if (!I(B)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: s,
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
    const N = this.vertexMode === it.VERTEX_BIRDEYE ? Ks : Ws;
    let F, C, D;
    if (e) {
      const _ = (z) => this.buildWithSupplements(t, r, w, (X, j, q) => (K) => {
        if (T) {
          const W = performance.now(), st = U(z, K, X, N, !1);
          if (A.localMs += performance.now() - W, st)
            return A.localAttempts++, st;
          A.localFailures++;
        }
        A.fullAttempts++;
        const J = z ? { ...v, ring: z } : v, H = os(
          J,
          N,
          r,
          this.points.length,
          void 0,
          K,
          X
        ), Q = T !== void 0;
        x && !T && !z && !q && K.size === 0 && r.forw.length === P && H?.hasBoundary && (T = Ms(
          [...r.forw, ...H.vertices.map(({ forw: W, bakw: st }, R) => Vt(W, st, `b${R}`))],
          H.forw,
          r.edges,
          this.points.length,
          -1
        ));
        const tt = {
          boundary: H,
          verticesList: this.buildTin(
            r,
            H?.vertices ?? N(J, !1),
            j,
            H,
            K.size > 0,
            q
          )
        };
        return Q || !T ? tt : O(tt, () => U(z, K, X, N, !1));
      }), B = this.attemptTotal, V = _(), L = E(V, this.attemptTotal - B, _);
      if ({ boundary: F, verticesList: C } = L.result, D = L.kind, !I(-1)) return;
    } else
      C = this.buildTin(
        r,
        N(v, !1),
        t,
        void 0
      );
    this.vertices_params = {
      forw: rs(C.forw, this.centroid.forw),
      bakw: rs(C.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = F && D ? { ...F.diagnostics, ringRescue: D } : F?.diagnostics, s && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
  buildWithSupplements(t, e, s, r) {
    let o = 0;
    const i = (v, S, E) => {
      const x = r(v, S, E);
      return (A) => (o++, this.attemptTotal++, x(A));
    }, a = (v) => this.buildWithHull(v, i(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === it.MODE_LOOSE) return a(t);
    const c = t, f = a(c), u = o;
    let l = 0;
    if (!f.boundary || this.strict_status !== it.STATUS_STRICT) return f;
    const d = wn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const h = this.edgeNodes.length, g = e.forw.length, p = s.length;
    let k = [], M;
    const b = (v, S) => v.length === S.length && v.every((E, x) => E.every((A, T) => A[0] === S[x][T][0] && A[1] === S[x][T][1])), y = (v) => {
      e.forw.length = g, e.bakw.length = g, s.length = p, this.edgeNodes.length = h;
      for (const [S, E] of v) {
        const x = Vt(S, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([S, E]), e.forw.push(x), e.bakw.push(te(x)), s.push({ forw: S, bakw: E });
      }
      k = v;
    }, w = So({
      edgeBase: h,
      baseCost: u,
      buildCost: () => l,
      snapshot: () => ({ pairs: k, state: this.captureBuild() }),
      restore: ({ pairs: v, state: S }) => {
        y(v), this.restoreBuild(S);
      },
      measure: (v) => {
        y(v);
        const S = this.captureBuild();
        try {
          const E = /* @__PURE__ */ new Map();
          M = { pairs: v, cache: E };
          const { boundary: x } = r(E, it.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return x ? wn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(S);
        }
      },
      build: (v, S) => {
        y(v);
        const E = M && b(M.pairs, v) ? M.cache : /* @__PURE__ */ new Map(), x = o;
        let A;
        try {
          A = this.buildWithHull(c, (T) => {
            if (o - x >= S) throw Xs;
            return i(E, c, !1)(T);
          });
        } catch (T) {
          if (T !== Xs) throw T;
          l += o - x;
          return;
        }
        if (l += o - x, !(!A.boundary || this.strict_status !== it.STATUS_STRICT))
          return {
            result: A,
            analysis: wn(this.tins.forw, this.pointsSet.forw.features, A.boundary.forwHull.all)
          };
      }
    }, { result: f, analysis: d });
    return this.supplementRecords = w.records, this.lastSupplementDiagnostics = w.diagnostics, w.result;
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
    const s = /* @__PURE__ */ new Map();
    let r;
    const o = (p) => [...p].sort().join(","), i = (p, k = !1) => {
      const M = o(p), b = s.get(M);
      if (b) return b;
      const y = e(p), m = {
        value: y,
        strict: y.boundary !== void 0 && this.strict_status === it.STATUS_STRICT
      };
      return (m.strict || k) && (m.state = this.captureBuild()), s.set(M, m), r = m, m;
    }, a = (p) => (r !== p && this.restoreBuild(p.state), r = p, p.value), c = i(/* @__PURE__ */ new Set(), !0);
    if (!(t === it.MODE_STRICT || t === it.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const u = new Set(c.value.boundary.forwHull.all.map(ge)), l = () => this.pointsSet.forw.features.map(
      (p) => p.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let h = c, g;
    for (let p = 0; p < ta; p++) {
      const k = co(
        this.tins.forw,
        h.value.boundary.forwHull.applied,
        l()
      ).filter((M) => !d.has(ge(M)));
      if (k.length === 0) break;
      for (const M of k) d.add(ge(M));
      if (h = i(d), !h.value.boundary) break;
      if (h.strict) {
        g = h;
        break;
      }
    }
    if (g) {
      let p = g;
      for (const k of [...d].slice(0, oa)) {
        const M = new Set(d);
        M.delete(k);
        const b = i(M);
        b.strict && (d.delete(k), p = b);
      }
      return a(p);
    }
    if (d.size < u.size) {
      const p = i(u);
      if (p.strict) return a(p);
    }
    return a(c);
  }
  /** 今の三角網が strict か（組み立ての途中で `strict_status` が変わるので、型の絞り込みを避けて読む）。 */
  isStrict() {
    return this.strict_status === it.STATUS_STRICT;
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
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, u = e[c].bakw, l = Vt(f, u, `b${c}`), d = te(l);
      a.forw.push(l), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: xt([...t.forw, ...a.forw]),
      bakw: xt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: nn(
        r?.forw ?? Fe(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === it.MODE_STRICT || s === it.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === it.MODE_AUTO || o ? 1 : us
    )), (s === it.MODE_LOOSE || s === it.MODE_AUTO && this.strict_status === it.STATUS_ERROR) && (this.tins.bakw = nn(
      r?.bakw ?? Fe(this.pointsSet.bakw, t.edges, "target")
    ), delete this.kinks, this.strict_status = it.STATUS_LOOSE), a;
  }
  /**
   * 非同期ラッパーを提供します。
   * 互換性のために Promise ベースの API を維持しますが、内部処理は同期的です。
   */
  async updateTinAsync() {
    this.updateTin();
  }
}
function aa(n, t) {
  if (!Array.isArray(n) || !be(n[0]) || !be(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${An}`
    );
}
function ca(n, t) {
  const [e, s] = n;
  for (const o of [e, s])
    if (!Array.isArray(o) || !o.every(be))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${An}`
      );
  const r = In(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function fa(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  fe as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  vs as EDGE_PROTECT,
  zt as EDGE_REQUIRED,
  Ke as IncrementalMesh,
  ns as MAX_ABS_COORDINATE,
  ss as MAX_EDGE_BENDS,
  Uo as MeshModel,
  it as Tin,
  Fe as constrainedTin,
  te as counterPoint,
  Vt as createPoint,
  it as default,
  ua as findIntersections,
  Ds as format_version,
  Ko as insertEdge,
  jo as insertPoint,
  Zs as insertSearchIndex,
  Fs as meshFromCompiled,
  Yo as movePoint,
  Ho as removeEdge,
  Go as removePoint,
  Jo as replaceEdgeNodes,
  rs as vertexCalc
};

import { counterTri as bn, worldFileToCrs as zs, Transform as Bn, validateWorldFile as ur, normalizeEdges as Rn, transformArr as en, rotateVerticesTriangle as nn } from "@maplat/transform";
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
function Pn(n, t, e = {}) {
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
function dr(n) {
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
function gr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function Sn(n, t, e) {
  if (n !== null)
    for (var s, r, o, i, a, c, f, h = 0, l = 0, d, u = n.type, g = u === "FeatureCollection", p = u === "Feature", k = g ? n.features.length : 1, M = 0; M < k; M++) {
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
          switch (h = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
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
                for (r = 0; r < c[s].length - h; r++) {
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
                  for (o = 0; o < c[s][r].length - h; o++) {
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
                  Sn(i.geometries[s], t, e) === !1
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
const Mt = 11102230246251565e-32, Z = 134217729, Us = (3 + 8 * Mt) * Mt;
function bt(n, t, e, s, r) {
  let o, i, a, c, f = t[0], h = s[0], l = 0, d = 0;
  h > f == h > -f ? (o = f, f = t[++l]) : (o = h, h = s[++d]);
  let u = 0;
  if (l < n && d < e)
    for (h > f == h > -f ? (i = f + o, a = o - (i - f), f = t[++l]) : (i = h + o, a = o - (i - h), h = s[++d]), o = i, a !== 0 && (r[u++] = a); l < n && d < e; )
      h > f == h > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l]) : (i = o + h, c = i - o, a = o - (i - c) + (h - c), h = s[++d]), o = i, a !== 0 && (r[u++] = a);
  for (; l < n; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l], o = i, a !== 0 && (r[u++] = a);
  for (; d < e; )
    i = o + h, c = i - o, a = o - (i - c) + (h - c), h = s[++d], o = i, a !== 0 && (r[u++] = a);
  return (o !== 0 || u === 0) && (r[u++] = o), u;
}
function Bt(n, t, e, s, r, o, i, a) {
  return bt(bt(n, t, e, s, i), i, r, o, a);
}
function G(n, t, e, s) {
  let r, o, i, a, c, f, h, l, d, u, g;
  h = Z * e, u = h - (h - e), g = e - u;
  let p = t[0];
  r = p * e, h = Z * p, l = h - (h - p), d = p - l, i = d * g - (r - l * u - d * u - l * g);
  let k = 0;
  i !== 0 && (s[k++] = i);
  for (let M = 1; M < n; M++)
    p = t[M], a = p * e, h = Z * p, l = h - (h - p), d = p - l, c = d * g - (a - l * u - d * u - l * g), o = r + c, f = o - r, i = r - (o - f) + (c - f), i !== 0 && (s[k++] = i), r = a + o, i = o - (r - a), i !== 0 && (s[k++] = i);
  return (r !== 0 || k === 0) && (s[k++] = r), k;
}
function qs(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function ft(n) {
  return new Float64Array(n);
}
const pr = (3 + 16 * Mt) * Mt, mr = (2 + 12 * Mt) * Mt, wr = (9 + 64 * Mt) * Mt * Mt, ie = ft(4), Cn = ft(8), Ln = ft(12), Vn = ft(16), St = ft(4);
function vr(n, t, e, s, r, o, i) {
  let a, c, f, h, l, d, u, g, p, k, M, b, y, m, w, v, S, E;
  const x = n - r, A = e - r, F = t - o, P = s - o;
  m = x * P, d = Z * x, u = d - (d - x), g = x - u, d = Z * P, p = d - (d - P), k = P - p, w = g * k - (m - u * p - g * p - u * k), v = F * A, d = Z * F, u = d - (d - F), g = F - u, d = Z * A, p = d - (d - A), k = A - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, ie[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, ie[1] = y - (M + l) + (l - v), E = b + M, l = E - b, ie[2] = b - (E - l) + (M - l), ie[3] = E;
  let U = qs(4, ie), I = mr * i;
  if (U >= I || -U >= I || (l = n - x, a = n - (x + l) + (l - r), l = e - A, f = e - (A + l) + (l - r), l = t - F, c = t - (F + l) + (l - o), l = s - P, h = s - (P + l) + (l - o), a === 0 && c === 0 && f === 0 && h === 0) || (I = wr * i + Us * Math.abs(U), U += x * h + P * a - (F * f + A * c), U >= I || -U >= I)) return U;
  m = a * P, d = Z * a, u = d - (d - a), g = a - u, d = Z * P, p = d - (d - P), k = P - p, w = g * k - (m - u * p - g * p - u * k), v = c * A, d = Z * c, u = d - (d - c), g = c - u, d = Z * A, p = d - (d - A), k = A - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, St[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, St[1] = y - (M + l) + (l - v), E = b + M, l = E - b, St[2] = b - (E - l) + (M - l), St[3] = E;
  const O = bt(4, ie, 4, St, Cn);
  m = x * h, d = Z * x, u = d - (d - x), g = x - u, d = Z * h, p = d - (d - h), k = h - p, w = g * k - (m - u * p - g * p - u * k), v = F * f, d = Z * F, u = d - (d - F), g = F - u, d = Z * f, p = d - (d - f), k = f - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, St[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, St[1] = y - (M + l) + (l - v), E = b + M, l = E - b, St[2] = b - (E - l) + (M - l), St[3] = E;
  const N = bt(O, Cn, 4, St, Ln);
  m = a * h, d = Z * a, u = d - (d - a), g = a - u, d = Z * h, p = d - (d - h), k = h - p, w = g * k - (m - u * p - g * p - u * k), v = c * f, d = Z * c, u = d - (d - c), g = c - u, d = Z * f, p = d - (d - f), k = f - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, St[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, St[1] = y - (M + l) + (l - v), E = b + M, l = E - b, St[2] = b - (E - l) + (M - l), St[3] = E;
  const T = bt(N, Ln, 4, St, Vn);
  return Vn[T - 1];
}
function ct(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), c = i - a, f = Math.abs(i + a);
  return Math.abs(c) >= pr * f ? c : -vr(n, t, e, s, r, o, f);
}
const br = (10 + 96 * Mt) * Mt, yr = (4 + 48 * Mt) * Mt, xr = (44 + 576 * Mt) * Mt * Mt, qt = ft(4), Yt = ft(4), jt = ft(4), Dt = ft(4), Ct = ft(4), Lt = ft(4), Et = ft(4), _t = ft(4), sn = ft(8), rn = ft(8), on = ft(8), an = ft(8), cn = ft(8), fn = ft(8), Se = ft(8), Ee = ft(8), _e = ft(8), Jt = ft(4), Qt = ft(4), Zt = ft(4), et = ft(8), rt = ft(16), dt = ft(16), gt = ft(16), lt = ft(32), Gt = ft(32), wt = ft(48), Nt = ft(64);
let ce = ft(1152), ln = ft(1152);
function vt(n, t, e) {
  n = bt(n, ce, t, e, ln);
  const s = ce;
  return ce = ln, ln = s, n;
}
function kr(n, t, e, s, r, o, i, a, c) {
  let f, h, l, d, u, g, p, k, M, b, y, m, w, v, S, E, x, A, F, P, U, I, O, N, T, D, C, _, B, V, L, z, X, j, q;
  const K = n - i, J = e - i, H = r - i, Q = t - a, tt = s - a, W = o - a;
  L = J * W, O = Z * J, N = O - (O - J), T = J - N, O = Z * W, D = O - (O - W), C = W - D, z = T * C - (L - N * D - T * D - N * C), X = H * tt, O = Z * H, N = O - (O - H), T = H - N, O = Z * tt, D = O - (O - tt), C = tt - D, j = T * C - (X - N * D - T * D - N * C), _ = z - j, I = z - _, qt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, qt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, qt[2] = B - (q - I) + (_ - I), qt[3] = q, L = H * Q, O = Z * H, N = O - (O - H), T = H - N, O = Z * Q, D = O - (O - Q), C = Q - D, z = T * C - (L - N * D - T * D - N * C), X = K * W, O = Z * K, N = O - (O - K), T = K - N, O = Z * W, D = O - (O - W), C = W - D, j = T * C - (X - N * D - T * D - N * C), _ = z - j, I = z - _, Yt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Yt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Yt[2] = B - (q - I) + (_ - I), Yt[3] = q, L = K * tt, O = Z * K, N = O - (O - K), T = K - N, O = Z * tt, D = O - (O - tt), C = tt - D, z = T * C - (L - N * D - T * D - N * C), X = J * Q, O = Z * J, N = O - (O - J), T = J - N, O = Z * Q, D = O - (O - Q), C = Q - D, j = T * C - (X - N * D - T * D - N * C), _ = z - j, I = z - _, jt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, jt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, jt[2] = B - (q - I) + (_ - I), jt[3] = q, f = bt(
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
  let st = qs(f, ce), R = yr * c;
  if (st >= R || -st >= R || (I = n - K, h = n - (K + I) + (I - i), I = t - Q, u = t - (Q + I) + (I - a), I = e - J, l = e - (J + I) + (I - i), I = s - tt, g = s - (tt + I) + (I - a), I = r - H, d = r - (H + I) + (I - i), I = o - W, p = o - (W + I) + (I - a), h === 0 && l === 0 && d === 0 && u === 0 && g === 0 && p === 0) || (R = xr * c + Us * Math.abs(st), st += (K * K + Q * Q) * (J * p + W * l - (tt * d + H * g)) + 2 * (K * h + Q * u) * (J * W - tt * H) + ((J * J + tt * tt) * (H * u + Q * d - (W * h + K * p)) + 2 * (J * l + tt * g) * (H * Q - W * K)) + ((H * H + W * W) * (K * g + tt * h - (Q * l + J * u)) + 2 * (H * d + W * p) * (K * tt - Q * J)), st >= R || -st >= R))
    return st;
  if ((l !== 0 || g !== 0 || d !== 0 || p !== 0) && (L = K * K, O = Z * K, N = O - (O - K), T = K - N, z = T * T - (L - N * N - (N + N) * T), X = Q * Q, O = Z * Q, N = O - (O - Q), T = Q - N, j = T * T - (X - N * N - (N + N) * T), _ = z + j, I = _ - z, Dt[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Dt[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Dt[2] = B - (q - I) + (_ - I), Dt[3] = q), (d !== 0 || p !== 0 || h !== 0 || u !== 0) && (L = J * J, O = Z * J, N = O - (O - J), T = J - N, z = T * T - (L - N * N - (N + N) * T), X = tt * tt, O = Z * tt, N = O - (O - tt), T = tt - N, j = T * T - (X - N * N - (N + N) * T), _ = z + j, I = _ - z, Ct[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Ct[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Ct[2] = B - (q - I) + (_ - I), Ct[3] = q), (h !== 0 || u !== 0 || l !== 0 || g !== 0) && (L = H * H, O = Z * H, N = O - (O - H), T = H - N, z = T * T - (L - N * N - (N + N) * T), X = W * W, O = Z * W, N = O - (O - W), T = W - N, j = T * T - (X - N * N - (N + N) * T), _ = z + j, I = _ - z, Lt[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Lt[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Lt[2] = B - (q - I) + (_ - I), Lt[3] = q), h !== 0 && (k = G(4, qt, h, sn), f = vt(f, Bt(
    G(k, sn, 2 * K, rt),
    rt,
    G(G(4, Lt, h, et), et, tt, dt),
    dt,
    G(G(4, Ct, h, et), et, -W, gt),
    gt,
    lt,
    wt
  ), wt)), u !== 0 && (M = G(4, qt, u, rn), f = vt(f, Bt(
    G(M, rn, 2 * Q, rt),
    rt,
    G(G(4, Ct, u, et), et, H, dt),
    dt,
    G(G(4, Lt, u, et), et, -J, gt),
    gt,
    lt,
    wt
  ), wt)), l !== 0 && (b = G(4, Yt, l, on), f = vt(f, Bt(
    G(b, on, 2 * J, rt),
    rt,
    G(G(4, Dt, l, et), et, W, dt),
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
    G(G(4, Dt, g, et), et, -H, gt),
    gt,
    lt,
    wt
  ), wt)), d !== 0 && (m = G(4, jt, d, cn), f = vt(f, Bt(
    G(m, cn, 2 * H, rt),
    rt,
    G(G(4, Ct, d, et), et, Q, dt),
    dt,
    G(G(4, Dt, d, et), et, -tt, gt),
    gt,
    lt,
    wt
  ), wt)), p !== 0 && (w = G(4, jt, p, fn), f = vt(f, Bt(
    G(w, fn, 2 * W, rt),
    rt,
    G(G(4, Dt, p, et), et, J, dt),
    dt,
    G(G(4, Ct, p, et), et, -K, gt),
    gt,
    lt,
    wt
  ), wt)), h !== 0 || u !== 0) {
    if (l !== 0 || g !== 0 || d !== 0 || p !== 0 ? (L = l * W, O = Z * l, N = O - (O - l), T = l - N, O = Z * W, D = O - (O - W), C = W - D, z = T * C - (L - N * D - T * D - N * C), X = J * p, O = Z * J, N = O - (O - J), T = J - N, O = Z * p, D = O - (O - p), C = p - D, j = T * C - (X - N * D - T * D - N * C), _ = z + j, I = _ - z, Et[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Et[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Et[2] = B - (q - I) + (_ - I), Et[3] = q, L = d * -tt, O = Z * d, N = O - (O - d), T = d - N, O = Z * -tt, D = O - (O - -tt), C = -tt - D, z = T * C - (L - N * D - T * D - N * C), X = H * -g, O = Z * H, N = O - (O - H), T = H - N, O = Z * -g, D = O - (O - -g), C = -g - D, j = T * C - (X - N * D - T * D - N * C), _ = z + j, I = _ - z, _t[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, _t[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, _t[2] = B - (q - I) + (_ - I), _t[3] = q, S = bt(4, Et, 4, _t, Ee), L = l * p, O = Z * l, N = O - (O - l), T = l - N, O = Z * p, D = O - (O - p), C = p - D, z = T * C - (L - N * D - T * D - N * C), X = d * g, O = Z * d, N = O - (O - d), T = d - N, O = Z * g, D = O - (O - g), C = g - D, j = T * C - (X - N * D - T * D - N * C), _ = z - j, I = z - _, Qt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Qt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Qt[2] = B - (q - I) + (_ - I), Qt[3] = q, A = 4) : (Ee[0] = 0, S = 1, Qt[0] = 0, A = 1), h !== 0) {
      const $ = G(S, Ee, h, gt);
      f = vt(f, bt(
        G(k, sn, h, rt),
        rt,
        G($, gt, 2 * K, lt),
        lt,
        wt
      ), wt);
      const Y = G(A, Qt, h, et);
      f = vt(f, Bt(
        G(Y, et, 2 * K, rt),
        rt,
        G(Y, et, h, dt),
        dt,
        G($, gt, h, lt),
        lt,
        Gt,
        Nt
      ), Nt), g !== 0 && (f = vt(f, G(G(4, Lt, h, et), et, g, rt), rt)), p !== 0 && (f = vt(f, G(G(4, Ct, -h, et), et, p, rt), rt));
    }
    if (u !== 0) {
      const $ = G(S, Ee, u, gt);
      f = vt(f, bt(
        G(M, rn, u, rt),
        rt,
        G($, gt, 2 * Q, lt),
        lt,
        wt
      ), wt);
      const Y = G(A, Qt, u, et);
      f = vt(f, Bt(
        G(Y, et, 2 * Q, rt),
        rt,
        G(Y, et, u, dt),
        dt,
        G($, gt, u, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  if (l !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || h !== 0 || u !== 0 ? (L = d * Q, O = Z * d, N = O - (O - d), T = d - N, O = Z * Q, D = O - (O - Q), C = Q - D, z = T * C - (L - N * D - T * D - N * C), X = H * u, O = Z * H, N = O - (O - H), T = H - N, O = Z * u, D = O - (O - u), C = u - D, j = T * C - (X - N * D - T * D - N * C), _ = z + j, I = _ - z, Et[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Et[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Et[2] = B - (q - I) + (_ - I), Et[3] = q, P = -W, U = -p, L = h * P, O = Z * h, N = O - (O - h), T = h - N, O = Z * P, D = O - (O - P), C = P - D, z = T * C - (L - N * D - T * D - N * C), X = K * U, O = Z * K, N = O - (O - K), T = K - N, O = Z * U, D = O - (O - U), C = U - D, j = T * C - (X - N * D - T * D - N * C), _ = z + j, I = _ - z, _t[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, _t[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, _t[2] = B - (q - I) + (_ - I), _t[3] = q, E = bt(4, Et, 4, _t, _e), L = d * u, O = Z * d, N = O - (O - d), T = d - N, O = Z * u, D = O - (O - u), C = u - D, z = T * C - (L - N * D - T * D - N * C), X = h * p, O = Z * h, N = O - (O - h), T = h - N, O = Z * p, D = O - (O - p), C = p - D, j = T * C - (X - N * D - T * D - N * C), _ = z - j, I = z - _, Zt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Zt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Zt[2] = B - (q - I) + (_ - I), Zt[3] = q, F = 4) : (_e[0] = 0, E = 1, Zt[0] = 0, F = 1), l !== 0) {
      const $ = G(E, _e, l, gt);
      f = vt(f, bt(
        G(b, on, l, rt),
        rt,
        G($, gt, 2 * J, lt),
        lt,
        wt
      ), wt);
      const Y = G(F, Zt, l, et);
      f = vt(f, Bt(
        G(Y, et, 2 * J, rt),
        rt,
        G(Y, et, l, dt),
        dt,
        G($, gt, l, lt),
        lt,
        Gt,
        Nt
      ), Nt), p !== 0 && (f = vt(f, G(G(4, Dt, l, et), et, p, rt), rt)), u !== 0 && (f = vt(f, G(G(4, Lt, -l, et), et, u, rt), rt));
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
      const Y = G(F, Zt, g, et);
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
    if (h !== 0 || u !== 0 || l !== 0 || g !== 0 ? (L = h * tt, O = Z * h, N = O - (O - h), T = h - N, O = Z * tt, D = O - (O - tt), C = tt - D, z = T * C - (L - N * D - T * D - N * C), X = K * g, O = Z * K, N = O - (O - K), T = K - N, O = Z * g, D = O - (O - g), C = g - D, j = T * C - (X - N * D - T * D - N * C), _ = z + j, I = _ - z, Et[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, Et[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, Et[2] = B - (q - I) + (_ - I), Et[3] = q, P = -Q, U = -u, L = l * P, O = Z * l, N = O - (O - l), T = l - N, O = Z * P, D = O - (O - P), C = P - D, z = T * C - (L - N * D - T * D - N * C), X = J * U, O = Z * J, N = O - (O - J), T = J - N, O = Z * U, D = O - (O - U), C = U - D, j = T * C - (X - N * D - T * D - N * C), _ = z + j, I = _ - z, _t[0] = z - (_ - I) + (j - I), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V + X, I = _ - V, _t[1] = V - (_ - I) + (X - I), q = B + _, I = q - B, _t[2] = B - (q - I) + (_ - I), _t[3] = q, v = bt(4, Et, 4, _t, Se), L = h * g, O = Z * h, N = O - (O - h), T = h - N, O = Z * g, D = O - (O - g), C = g - D, z = T * C - (L - N * D - T * D - N * C), X = l * u, O = Z * l, N = O - (O - l), T = l - N, O = Z * u, D = O - (O - u), C = u - D, j = T * C - (X - N * D - T * D - N * C), _ = z - j, I = z - _, Jt[0] = z - (_ + I) + (I - j), B = L + _, I = B - L, V = L - (B - I) + (_ - I), _ = V - X, I = V - _, Jt[1] = V - (_ + I) + (I - X), q = B + _, I = q - B, Jt[2] = B - (q - I) + (_ - I), Jt[3] = q, x = 4) : (Se[0] = 0, v = 1, Jt[0] = 0, x = 1), d !== 0) {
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
      ), Nt), u !== 0 && (f = vt(f, G(G(4, Ct, d, et), et, u, rt), rt)), g !== 0 && (f = vt(f, G(G(4, Dt, -d, et), et, g, rt), rt));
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
  const c = n - i, f = e - i, h = r - i, l = t - a, d = s - a, u = o - a, g = f * u, p = h * d, k = c * c + l * l, M = h * l, b = c * u, y = f * f + d * d, m = c * d, w = f * l, v = h * h + u * u, S = k * (g - p) + y * (M - b) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * k + (Math.abs(M) + Math.abs(b)) * y + (Math.abs(m) + Math.abs(w)) * v, x = br * E;
  return S > x || -S > x ? S : kr(n, t, e, s, r, o, i, a, E);
}
function Mr(n, t) {
  var e, s, r = 0, o, i, a, c, f, h, l, d = n[0], u = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], k = p.length - 1;
    if (h = p[0], h[0] !== p[k][0] && h[1] !== p[k][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = h[0] - d, a = h[1] - u, s; s < k; s++) {
      if (l = p[s + 1], c = l[0] - d, f = l[1] - u, a === 0 && f === 0) {
        if (c <= 0 && i >= 0 || i <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (o = ct(i, c, a, f, 0, 0), o === 0)
          return 0;
        (o > 0 && f > 0 && a <= 0 || o < 0 && f <= 0 && a > 0) && r++;
      }
      h = l, a = f, i = c;
    }
  }
  return r % 2 !== 0;
}
function hn(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = dr(n), r = gr(t), o = r.type, i = t.bbox;
  let a = r.coordinates;
  if (i && Sr(s, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Mr(s, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Sr(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class En {
  constructor(t = [], e = Er) {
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
function Er(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const _r = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: En
}, Symbol.toStringTag, { value: "Module" })), Ut = 11102230246251565e-32, kt = 134217729, Ar = (3 + 8 * Ut) * Ut;
function un(n, t, e, s, r) {
  let o, i, a, c, f = t[0], h = s[0], l = 0, d = 0;
  h > f == h > -f ? (o = f, f = t[++l]) : (o = h, h = s[++d]);
  let u = 0;
  if (l < n && d < e)
    for (h > f == h > -f ? (i = f + o, a = o - (i - f), f = t[++l]) : (i = h + o, a = o - (i - h), h = s[++d]), o = i, a !== 0 && (r[u++] = a); l < n && d < e; )
      h > f == h > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l]) : (i = o + h, c = i - o, a = o - (i - c) + (h - c), h = s[++d]), o = i, a !== 0 && (r[u++] = a);
  for (; l < n; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l], o = i, a !== 0 && (r[u++] = a);
  for (; d < e; )
    i = o + h, c = i - o, a = o - (i - c) + (h - c), h = s[++d], o = i, a !== 0 && (r[u++] = a);
  return (o !== 0 || u === 0) && (r[u++] = o), u;
}
function Ir(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Me(n) {
  return new Float64Array(n);
}
const Nr = (3 + 16 * Ut) * Ut, Fr = (2 + 12 * Ut) * Ut, Or = (9 + 64 * Ut) * Ut * Ut, oe = Me(4), $n = Me(8), Xn = Me(12), zn = Me(16), At = Me(4);
function Tr(n, t, e, s, r, o, i) {
  let a, c, f, h, l, d, u, g, p, k, M, b, y, m, w, v, S, E;
  const x = n - r, A = e - r, F = t - o, P = s - o;
  m = x * P, d = kt * x, u = d - (d - x), g = x - u, d = kt * P, p = d - (d - P), k = P - p, w = g * k - (m - u * p - g * p - u * k), v = F * A, d = kt * F, u = d - (d - F), g = F - u, d = kt * A, p = d - (d - A), k = A - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, oe[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, oe[1] = y - (M + l) + (l - v), E = b + M, l = E - b, oe[2] = b - (E - l) + (M - l), oe[3] = E;
  let U = Ir(4, oe), I = Fr * i;
  if (U >= I || -U >= I || (l = n - x, a = n - (x + l) + (l - r), l = e - A, f = e - (A + l) + (l - r), l = t - F, c = t - (F + l) + (l - o), l = s - P, h = s - (P + l) + (l - o), a === 0 && c === 0 && f === 0 && h === 0) || (I = Or * i + Ar * Math.abs(U), U += x * h + P * a - (F * f + A * c), U >= I || -U >= I)) return U;
  m = a * P, d = kt * a, u = d - (d - a), g = a - u, d = kt * P, p = d - (d - P), k = P - p, w = g * k - (m - u * p - g * p - u * k), v = c * A, d = kt * c, u = d - (d - c), g = c - u, d = kt * A, p = d - (d - A), k = A - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, At[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, At[1] = y - (M + l) + (l - v), E = b + M, l = E - b, At[2] = b - (E - l) + (M - l), At[3] = E;
  const O = un(4, oe, 4, At, $n);
  m = x * h, d = kt * x, u = d - (d - x), g = x - u, d = kt * h, p = d - (d - h), k = h - p, w = g * k - (m - u * p - g * p - u * k), v = F * f, d = kt * F, u = d - (d - F), g = F - u, d = kt * f, p = d - (d - f), k = f - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, At[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, At[1] = y - (M + l) + (l - v), E = b + M, l = E - b, At[2] = b - (E - l) + (M - l), At[3] = E;
  const N = un(O, $n, 4, At, Xn);
  m = a * h, d = kt * a, u = d - (d - a), g = a - u, d = kt * h, p = d - (d - h), k = h - p, w = g * k - (m - u * p - g * p - u * k), v = c * f, d = kt * c, u = d - (d - c), g = c - u, d = kt * f, p = d - (d - f), k = f - p, S = g * k - (v - u * p - g * p - u * k), M = w - S, l = w - M, At[0] = w - (M + l) + (l - S), b = m + M, l = b - m, y = m - (b - l) + (M - l), M = y - v, l = y - M, At[1] = y - (M + l) + (l - v), E = b + M, l = E - b, At[2] = b - (E - l) + (M - l), At[3] = E;
  const T = un(N, Xn, 4, At, zn);
  return zn[T - 1];
}
function Un(n, t, e, s, r, o) {
  const i = (t - o) * (e - r), a = (n - r) * (s - o), c = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return c;
  const f = Math.abs(i + a);
  return Math.abs(c) >= Nr * f ? c : -Tr(n, t, e, s, r, o, f);
}
function Br(n, t) {
  const e = new En([], Ys);
  return Pr(n, e), Dr(e, t);
}
function Ys(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function Rr(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Pr(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      qn(e[s], t);
  } else
    qn(n, t);
}
var Ae = 0, Ie = 0, Ne = 0;
function qn(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let o = 0; o < s[r].length; o++) {
      let i = s[r][o][0], a = null;
      Ie = Ie + 1;
      for (let c = 0; c < s[r][o].length - 1; c++) {
        a = s[r][o][c + 1];
        const f = new Yn(i, Ae, Ie, Ne), h = new Yn(a, Ae, Ie, Ne + 1);
        f.otherEvent = h, h.otherEvent = f, Ys(f, h) > 0 ? (h.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, h.isLeftEndpoint = !1), t.push(f), t.push(h), i = a, Ne = Ne + 1;
      }
    }
  Ae = Ae + 1;
}
var Yn = class {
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
  const e = [], s = new En([], Rr);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const o = new Cr(r);
      for (let i = 0; i < s.data.length; i++) {
        const a = s.data[i];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = Lr(o, a);
        c !== !1 && e.push(c);
      }
      s.push(o);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Cr = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function Lr(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, o = n.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, h = Un(e, s, r, o, i, a), l = Un(e, s, r, o, c, f);
  if (h > 0 && l > 0) return !1;
  if (h < 0 && l < 0) return !1;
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
  const d = (f - a) * (r - e) - (c - i) * (o - s), u = (c - i) * (s - a) - (f - a) * (e - i), g = (r - e) * (s - a) - (o - s) * (e - i);
  if (d === 0)
    return !1;
  const p = u / d, k = g / d;
  if (p >= 0 && p <= 1 && k >= 0 && k <= 1) {
    const M = e + p * (r - e), b = s + p * (o - s);
    return [M, b];
  }
  return !1;
}
function Vr(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let o = [];
  n.type === "FeatureCollection" ? o = o.concat(n.features) : n.type === "Feature" ? o.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && o.push(ve(n)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(ve(t));
  const i = Br(
    xt(o),
    r
  );
  let a = [];
  if (s) {
    const c = {};
    i.forEach((f) => {
      const h = f.join(",");
      c[h] || (c[h] = !0, a.push(f));
    });
  } else
    a = i;
  return xt(a.map((c) => se(c)));
}
function $r(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Xr(n) {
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
function zr(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return Sn(
    n,
    function(o) {
      e += o[0], s += o[1], r++;
    },
    !0
  ), se([e / r, s / r], t.properties);
}
var Fe = { exports: {} }, Ce = { exports: {} }, Ur = Ce.exports, jn;
function qr() {
  return jn || (jn = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(Ur, function() {
      function e(b, y, m, w, v) {
        (function S(E, x, A, F, P) {
          for (; F > A; ) {
            if (F - A > 600) {
              var U = F - A + 1, I = x - A + 1, O = Math.log(U), N = 0.5 * Math.exp(2 * O / 3), T = 0.5 * Math.sqrt(O * N * (U - N) / U) * (I - U / 2 < 0 ? -1 : 1), D = Math.max(A, Math.floor(x - I * N / U + T)), C = Math.min(F, Math.floor(x + (U - I) * N / U + T));
              S(E, x, D, C, P);
            }
            var _ = E[x], B = A, V = F;
            for (s(E, A, x), P(E[F], _) > 0 && s(E, A, F); B < V; ) {
              for (s(E, B, V), B++, V--; P(E[B], _) < 0; ) B++;
              for (; P(E[V], _) > 0; ) V--;
            }
            P(E[A], _) === 0 ? s(E, A, V) : s(E, ++V, F), V <= x && (A = V + 1), x <= V && (F = V - 1);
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
      function h(b, y) {
        return b.minX - y.minX;
      }
      function l(b, y) {
        return b.minY - y.minY;
      }
      function d(b) {
        return (b.maxX - b.minX) * (b.maxY - b.minY);
      }
      function u(b) {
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
            var F = i(b, S.children, y);
            if (F !== -1) return S.children.splice(F, 1), x.push(S), this._condense(x), this;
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
        for (var F = y; F <= m; F += A) {
          var P = Math.min(F + A - 1, m);
          M(b, F, P, x, this.compareMinY);
          for (var U = F; U <= P; U += x) {
            var I = Math.min(U + x - 1, P);
            v.children.push(this._build(b, U, I, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, o.prototype._chooseSubtree = function(b, y, m, w) {
        for (; w.push(y), !y.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, S = 1 / 0, E = void 0, x = 0; x < y.children.length; x++) {
            var A = y.children[x], F = d(A), P = (U = b, I = A, (Math.max(I.maxX, U.maxX) - Math.min(I.minX, U.minX)) * (Math.max(I.maxY, U.maxY) - Math.min(I.minY, U.minY)) - F);
            P < S ? (S = P, v = F < v ? F : v, E = A) : P === S && F < v && (v = F, E = A);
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
        for (var w, v, S, E, x, A, F, P = 1 / 0, U = 1 / 0, I = y; I <= m - y; I++) {
          var O = c(b, 0, I, this.toBBox), N = c(b, I, m, this.toBBox), T = (v = O, S = N, E = void 0, x = void 0, A = void 0, F = void 0, E = Math.max(v.minX, S.minX), x = Math.max(v.minY, S.minY), A = Math.min(v.maxX, S.maxX), F = Math.min(v.maxY, S.maxY), Math.max(0, A - E) * Math.max(0, F - x)), D = d(O) + d(N);
          T < P ? (P = T, w = I, U = D < U ? D : U) : T === P && D < U && (U = D, w = I);
        }
        return w || m - y;
      }, o.prototype._chooseSplitAxis = function(b, y, m) {
        var w = b.leaf ? this.compareMinX : h, v = b.leaf ? this.compareMinY : l;
        this._allDistMargin(b, y, m, w) < this._allDistMargin(b, y, m, v) && b.children.sort(w);
      }, o.prototype._allDistMargin = function(b, y, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, S = c(b, 0, y, v), E = c(b, m - y, m, v), x = u(S) + u(E), A = y; A < m - y; A++) {
          var F = b.children[A];
          f(S, b.leaf ? v(F) : F), x += u(S);
        }
        for (var P = m - y - 1; P >= y; P--) {
          var U = b.children[P];
          f(E, b.leaf ? v(U) : U), x += u(E);
        }
        return x;
      }, o.prototype._adjustParentBBoxes = function(b, y, m) {
        for (var w = m; w >= 0; w--) f(y[w], b);
      }, o.prototype._condense = function(b) {
        for (var y = b.length - 1, m = void 0; y >= 0; y--) b[y].children.length === 0 ? y > 0 ? (m = b[y - 1].children).splice(m.indexOf(b[y]), 1) : this.clear() : a(b[y], this.toBBox);
      }, o;
    });
  })(Ce)), Ce.exports;
}
const Yr = /* @__PURE__ */ Xr(_r);
var he = { exports: {} }, dn, Gn;
function jr() {
  return Gn || (Gn = 1, dn = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = (r - s) / 2, f = 0, h = c - 1; f < c; h = f++) {
      var l = e[s + f * 2 + 0], d = e[s + f * 2 + 1], u = e[s + h * 2 + 0], g = e[s + h * 2 + 1], p = d > i != g > i && o < (u - l) * (i - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), dn;
}
var gn, Wn;
function Gr() {
  return Wn || (Wn = 1, gn = function(t, e, s, r) {
    var o = t[0], i = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = r - s, f = 0, h = c - 1; f < c; h = f++) {
      var l = e[f + s][0], d = e[f + s][1], u = e[h + s][0], g = e[h + s][1], p = d > i != g > i && o < (u - l) * (i - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), gn;
}
var Kn;
function Wr() {
  if (Kn) return he.exports;
  Kn = 1;
  var n = jr(), t = Gr();
  return he.exports = function(s, r, o, i) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, o, i) : n(s, r, o, i);
  }, he.exports.nested = t, he.exports.flat = n, he.exports;
}
var de = { exports: {} }, Kr = de.exports, Hn;
function Hr() {
  return Hn || (Hn = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(Kr, function(e) {
      const r = 33306690738754706e-32;
      function o(p, k, M, b, y) {
        let m, w, v, S, E = k[0], x = b[0], A = 0, F = 0;
        x > E == x > -E ? (m = E, E = k[++A]) : (m = x, x = b[++F]);
        let P = 0;
        if (A < p && F < M) for (x > E == x > -E ? (v = m - ((w = E + m) - E), E = k[++A]) : (v = m - ((w = x + m) - x), x = b[++F]), m = w, v !== 0 && (y[P++] = v); A < p && F < M; ) x > E == x > -E ? (v = m - ((w = m + E) - (S = w - m)) + (E - S), E = k[++A]) : (v = m - ((w = m + x) - (S = w - m)) + (x - S), x = b[++F]), m = w, v !== 0 && (y[P++] = v);
        for (; A < p; ) v = m - ((w = m + E) - (S = w - m)) + (E - S), E = k[++A], m = w, v !== 0 && (y[P++] = v);
        for (; F < M; ) v = m - ((w = m + x) - (S = w - m)) + (x - S), x = b[++F], m = w, v !== 0 && (y[P++] = v);
        return m === 0 && P !== 0 || (y[P++] = m), P;
      }
      function i(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, h = i(4), l = i(8), d = i(12), u = i(16), g = i(4);
      e.orient2d = function(p, k, M, b, y, m) {
        const w = (k - m) * (M - y), v = (p - y) * (b - m), S = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return S;
        const E = Math.abs(w + v);
        return Math.abs(S) >= a * E ? S : -(function(x, A, F, P, U, I, O) {
          let N, T, D, C, _, B, V, L, z, X, j, q, K, J, H, Q, tt, W;
          const st = x - U, R = F - U, $ = A - I, Y = P - I;
          _ = (H = (L = st - (V = (B = 134217729 * st) - (B - st))) * (X = Y - (z = (B = 134217729 * Y) - (B - Y))) - ((J = st * Y) - V * z - L * z - V * X)) - (j = H - (tt = (L = $ - (V = (B = 134217729 * $) - (B - $))) * (X = R - (z = (B = 134217729 * R) - (B - R))) - ((Q = $ * R) - V * z - L * z - V * X))), h[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), h[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, h[2] = q - (W - _) + (j - _), h[3] = W;
          let nt = (function(hr, On) {
            let Tn = On[0];
            for (let tn = 1; tn < hr; tn++) Tn += On[tn];
            return Tn;
          })(4, h), it = c * O;
          if (nt >= it || -nt >= it || (N = x - (st + (_ = x - st)) + (_ - U), D = F - (R + (_ = F - R)) + (_ - U), T = A - ($ + (_ = A - $)) + (_ - I), C = P - (Y + (_ = P - Y)) + (_ - I), N === 0 && T === 0 && D === 0 && C === 0) || (it = f * O + r * Math.abs(nt), (nt += st * C + Y * N - ($ * D + R * T)) >= it || -nt >= it)) return nt;
          _ = (H = (L = N - (V = (B = 134217729 * N) - (B - N))) * (X = Y - (z = (B = 134217729 * Y) - (B - Y))) - ((J = N * Y) - V * z - L * z - V * X)) - (j = H - (tt = (L = T - (V = (B = 134217729 * T) - (B - T))) * (X = R - (z = (B = 134217729 * R) - (B - R))) - ((Q = T * R) - V * z - L * z - V * X))), g[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), g[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, g[2] = q - (W - _) + (j - _), g[3] = W;
          const ut = o(4, h, 4, g, l);
          _ = (H = (L = st - (V = (B = 134217729 * st) - (B - st))) * (X = C - (z = (B = 134217729 * C) - (B - C))) - ((J = st * C) - V * z - L * z - V * X)) - (j = H - (tt = (L = $ - (V = (B = 134217729 * $) - (B - $))) * (X = D - (z = (B = 134217729 * D) - (B - D))) - ((Q = $ * D) - V * z - L * z - V * X))), g[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), g[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, g[2] = q - (W - _) + (j - _), g[3] = W;
          const Tt = o(ut, l, 4, g, d);
          _ = (H = (L = N - (V = (B = 134217729 * N) - (B - N))) * (X = C - (z = (B = 134217729 * C) - (B - C))) - ((J = N * C) - V * z - L * z - V * X)) - (j = H - (tt = (L = T - (V = (B = 134217729 * T) - (B - T))) * (X = D - (z = (B = 134217729 * D) - (B - D))) - ((Q = T * D) - V * z - L * z - V * X))), g[0] = H - (j + _) + (_ - tt), _ = (K = J - ((q = J + j) - (_ = q - J)) + (j - _)) - (j = K - Q), g[1] = K - (j + _) + (_ - Q), _ = (W = q + j) - q, g[2] = q - (W - _) + (j - _), g[3] = W;
          const Ht = o(Tt, d, 4, g, u);
          return u[Ht - 1];
        })(p, k, M, b, y, m, E);
      }, e.orient2dfast = function(p, k, M, b, y, m) {
        return (k - m) * (M - y) - (p - y) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(de, de.exports)), de.exports;
}
var Jn;
function Jr() {
  if (Jn) return Fe.exports;
  Jn = 1;
  var n = qr(), t = Yr, e = Wr(), s = Hr().orient2d;
  t.default && (t = t.default), Fe.exports = r, Fe.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var S = u(m), E = new n(16);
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
    for (var x = [], A = 0, F; A < S.length; A++) {
      var P = S[A];
      E.remove(P), F = g(P, F), x.push(F);
    }
    var U = new n(16);
    for (A = 0; A < x.length; A++) U.insert(d(x[A]));
    for (var I = w * w, O = v * v; x.length; ) {
      var N = x.shift(), T = N.p, D = N.next.p, C = p(T, D);
      if (!(C < O)) {
        var _ = C / I;
        P = o(E, N.prev.p, T, D, N.next.next.p, _, U), P && Math.min(p(P, T), p(P, D)) <= _ && (x.push(N), x.push(g(P, N)), E.remove(P), U.remove(N), U.insert(d(N)), U.insert(d(N.next)));
      }
    }
    N = F;
    var B = [];
    do
      B.push(N.p), N = N.next;
    while (N !== F);
    return B.push(N.p), B;
  }
  function o(m, w, v, S, E, x, A) {
    for (var F = new t([], i), P = m.data; P; ) {
      for (var U = 0; U < P.children.length; U++) {
        var I = P.children[U], O = P.leaf ? k(I, v, S) : a(v, S, I);
        O > x || F.push({
          node: I,
          dist: O
        });
      }
      for (; F.length && !F.peek().node.children; ) {
        var N = F.pop(), T = N.node, D = k(T, w, v), C = k(T, S, E);
        if (N.dist < D && N.dist < C && f(v, T, A) && f(S, T, A)) return T;
      }
      P = F.pop(), P && (P = P.node);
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
    for (var S = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), x = Math.max(m[0], w[0]), A = Math.max(m[1], w[1]), F = v.search({ minX: S, minY: E, maxX: x, maxY: A }), P = 0; P < F.length; P++)
      if (l(F[P].p, F[P].next.p, m, w)) return !1;
    return !0;
  }
  function h(m, w, v) {
    return s(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function l(m, w, v, S) {
    return m !== S && w !== v && h(m, w, v) > 0 != h(m, w, S) > 0 && h(v, S, m) > 0 != h(v, S, w) > 0;
  }
  function d(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function u(m) {
    for (var w = m[0], v = m[0], S = m[0], E = m[0], x = 0; x < m.length; x++) {
      var A = m[x];
      A[0] < w[0] && (w = A), A[0] > S[0] && (S = A), A[1] < v[1] && (v = A), A[1] > E[1] && (E = A);
    }
    var F = [w, v, S, E], P = F.slice();
    for (x = 0; x < m.length; x++)
      e(m[x], F) || P.push(m[x]);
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
      var F = ((m[0] - S) * x + (m[1] - E) * A) / (x * x + A * A);
      F > 1 ? (S = v[0], E = v[1]) : F > 0 && (S += x * F, E += A * F);
    }
    return x = m[0] - S, A = m[1] - E, x * x + A * A;
  }
  function M(m, w, v, S, E, x, A, F) {
    var P = v - m, U = S - w, I = A - E, O = F - x, N = m - E, T = w - x, D = P * P + U * U, C = P * I + U * O, _ = I * I + O * O, B = P * N + U * T, V = I * N + O * T, L = D * _ - C * C, z, X, j, q, K = L, J = L;
    L === 0 ? (X = 0, K = 1, q = V, J = _) : (X = C * V - _ * B, q = D * V - C * B, X < 0 ? (X = 0, q = V, J = _) : X > K && (X = K, q = V + C, J = _)), q < 0 ? (q = 0, -B < 0 ? X = 0 : -B > D ? X = K : (X = -B, K = D)) : q > J && (q = J, -B + C < 0 ? X = 0 : -B + C > D ? X = K : (X = -B + C, K = D)), z = X === 0 ? 0 : X / K, j = q === 0 ? 0 : q / J;
    var H = (1 - z) * m + z * v, Q = (1 - z) * w + z * S, tt = (1 - j) * E + j * A, W = (1 - j) * x + j * F, st = tt - H, R = W - Q;
    return st * st + R * R;
  }
  function b(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function y(m) {
    m.sort(b);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && h(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var S = [], E = m.length - 1; E >= 0; E--) {
      for (; S.length >= 2 && h(S[S.length - 2], S[S.length - 1], m[E]) <= 0; )
        S.pop();
      S.push(m[E]);
    }
    return S.pop(), w.pop(), w.concat(S);
  }
  return Fe.exports;
}
var Qr = Jr();
const Zr = /* @__PURE__ */ $r(Qr);
function Qn(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (Sn(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = Zr(e, t.concavity);
  return s.length > 3 ? ke([s], t.properties) : null;
}
const Zn = Math.pow(2, -52), Oe = new Uint32Array(512);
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
  static from(t, e = ri, s = ii) {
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
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, h = -1 / 0;
    for (let x = 0; x < i; x++) {
      const A = t[2 * x], F = t[2 * x + 1];
      A < a && (a = A), F < c && (c = F), A > f && (f = A), F > h && (h = F), this._ids[x] = x;
    }
    const l = (a + f) / 2, d = (c + h) / 2;
    let u = 0, g = 0, p = 0;
    for (let x = 0, A = 1 / 0; x < i; x++) {
      const F = pn(l, d, t[2 * x], t[2 * x + 1]);
      F < A && (u = x, A = F);
    }
    const k = t[2 * u], M = t[2 * u + 1];
    for (let x = 0, A = 1 / 0; x < i; x++) {
      if (x === u) continue;
      const F = pn(k, M, t[2 * x], t[2 * x + 1]);
      F < A && F > 0 && (g = x, A = F);
    }
    let b = t[2 * g], y = t[2 * g + 1], m = 1 / 0;
    for (let x = 0; x < i; x++) {
      if (x === u || x === g) continue;
      const A = ni(k, M, b, y, t[2 * x], t[2 * x + 1]);
      A < m && (p = x, m = A);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let F = 0; F < i; F++)
        this._dists[F] = t[2 * F] - t[0] || t[2 * F + 1] - t[1];
      ae(this._ids, this._dists, 0, i - 1);
      const x = new Uint32Array(i);
      let A = 0;
      for (let F = 0, P = -1 / 0; F < i; F++) {
        const U = this._ids[F], I = this._dists[U];
        I > P && (x[A++] = U, P = I);
      }
      this.hull = x.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(k, M, b, y, w, v) < 0) {
      const x = g, A = b, F = y;
      g = p, b = w, y = v, p = x, w = A, v = F;
    }
    const S = si(k, M, b, y, w, v);
    this._cx = S.x, this._cy = S.y;
    for (let x = 0; x < i; x++)
      this._dists[x] = pn(t[2 * x], t[2 * x + 1], S.x, S.y);
    ae(this._ids, this._dists, 0, i - 1), this._hullStart = u;
    let E = 3;
    s[u] = e[p] = g, s[g] = e[u] = p, s[p] = e[g] = u, r[u] = 0, r[g] = 1, r[p] = 2, o.fill(-1), o[this._hashKey(k, M)] = u, o[this._hashKey(b, y)] = g, o[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(u, g, p, -1, -1, -1);
    for (let x = 0, A = 0, F = 0; x < this._ids.length; x++) {
      const P = this._ids[x], U = t[2 * P], I = t[2 * P + 1];
      if (x > 0 && Math.abs(U - A) <= Zn && Math.abs(I - F) <= Zn || (A = U, F = I, P === u || P === g || P === p)) continue;
      let O = 0;
      for (let _ = 0, B = this._hashKey(U, I); _ < this._hashSize && (O = o[(B + _) % this._hashSize], !(O !== -1 && O !== s[O])); _++)
        ;
      O = e[O];
      let N = O, T;
      for (; T = s[N], ct(U, I, t[2 * N], t[2 * N + 1], t[2 * T], t[2 * T + 1]) >= 0; )
        if (N = T, N === O) {
          N = -1;
          break;
        }
      if (N === -1) continue;
      let D = this._addTriangle(N, P, s[N], -1, -1, r[N]);
      r[P] = this._legalize(D + 2), r[N] = D, E++;
      let C = s[N];
      for (; T = s[C], ct(U, I, t[2 * C], t[2 * C + 1], t[2 * T], t[2 * T + 1]) < 0; )
        D = this._addTriangle(C, P, T, r[P], -1, r[C]), r[P] = this._legalize(D + 2), s[C] = C, E--, C = T;
      if (N === O)
        for (; T = e[N], ct(U, I, t[2 * T], t[2 * T + 1], t[2 * N], t[2 * N + 1]) < 0; )
          D = this._addTriangle(T, P, N, -1, r[N], r[T]), this._legalize(D + 2), r[T] = D, s[N] = N, E--, N = T;
      this._hullStart = e[P] = N, s[N] = e[C] = P, s[P] = C, o[this._hashKey(U, I)] = P, o[this._hashKey(t[2 * N], t[2 * N + 1])] = N;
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
    return Math.floor(ti(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const f = a - a % 3, h = c + (t + 1) % 3, l = f + (a + 2) % 3, d = e[i], u = e[t], g = e[h], p = e[l];
      if (ei(
        r[2 * d],
        r[2 * d + 1],
        r[2 * u],
        r[2 * u + 1],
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
function ti(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function pn(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function ei(n, t, e, s, r, o, i, a) {
  const c = n - i, f = t - a, h = e - i, l = s - a, d = r - i, u = o - a, g = c * c + f * f, p = h * h + l * l, k = d * d + u * u;
  return c * (l * k - p * u) - f * (h * k - p * d) + g * (h * u - l * d) < 0;
}
function ni(n, t, e, s, r, o) {
  const i = e - n, a = s - t, c = r - n, f = o - t, h = i * i + a * a, l = c * c + f * f, d = 0.5 / (i * f - a * c), u = (f * h - a * l) * d, g = (i * l - c * h) * d;
  return u * u + g * g;
}
function si(n, t, e, s, r, o) {
  const i = e - n, a = s - t, c = r - n, f = o - t, h = i * i + a * a, l = c * c + f * f, d = 0.5 / (i * f - a * c), u = n + (f * h - a * l) * d, g = t + (i * l - c * h) * d;
  return { x: u, y: g };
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
    ue(n, r, o), t[n[e]] > t[n[s]] && ue(n, e, s), t[n[o]] > t[n[s]] && ue(n, o, s), t[n[e]] > t[n[o]] && ue(n, e, o);
    const a = n[o], c = t[a];
    for (; ; ) {
      do
        o++;
      while (t[n[o]] < c);
      do
        i--;
      while (t[n[i]] > c);
      if (i < o) break;
      ue(n, o, i);
    }
    n[e + 1] = n[i], n[i] = a, s - o + 1 >= i - e ? (ae(n, t, o, s), ae(n, t, e, i - 1)) : (ae(n, t, e, i - 1), ae(n, t, o, s));
  }
}
function ue(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function ri(n) {
  return n[0];
}
function ii(n) {
  return n[1];
}
class oi {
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
class ts extends oi {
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
  const h = ct(r, o, n, t, e, s), l = ct(i, a, n, t, e, s);
  return h > 0 && l > 0 || h < 0 && l < 0 ? !1 : c === 0 && f === 0 && h === 0 && l === 0 ? !(Math.max(r, i) < Math.min(n, e) || Math.max(n, e) < Math.min(r, i) || Math.max(o, a) < Math.min(t, s) || Math.max(t, s) < Math.min(o, a)) : !0;
}
class ai {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ee extends ai {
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
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new ts(o), this.consd = new ts(o);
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
      const u = Ot(c), g = s[u];
      if (g === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, g, l)) {
        c = u;
        break;
      }
      c = r[d];
    } while (c !== -1 && c !== o);
    let f = c, h = -1;
    for (; c !== -1; ) {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const l = r[c], d = Ot(c), u = Ot(l), g = Rt(l);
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
        s[u]
      )) {
        if (h === -1 && (h = c), s[u] === e) {
          if (c === h)
            throw new Error("Infinite loop: non-convex quadrilateral");
          c = h, h = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          s[u],
          s[l]
        ))
          c = u;
        else if (this.intersectSegments(
          t,
          e,
          s[g],
          s[u]
        ))
          c = g;
        else if (h === c)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(c), this.intersectSegments(
        t,
        e,
        s[d],
        s[u]
      ) && (h === -1 && (h = d), h === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      s[u] === e ? (f = u, c = h, h = -1) : this.intersectSegments(
        t,
        e,
        s[g],
        s[u]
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
    }), h = (g) => {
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
            if (!h(k)) continue;
            const M = r[k], b = s[k], y = s[Rt(k)], m = s[Ot(k)], w = s[Ot(M)];
            if (!(i(m, b, w) && i(w, y, m))) {
              this.protect(this.flipDiagonal(k)), l++, d = !0;
              break;
            }
          }
    }
    let u = 0;
    for (let g = 0; g < o; g++) a(g) && u++;
    return { flips: l, remaining: u };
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
    const { triangles: e, halfedges: s } = this.del, r = this.flips, o = this.consd, i = s[t], a = Ot(t), c = Rt(t), f = Ot(i), h = Rt(i), l = s[a], d = s[f];
    if (o.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], s[t] = d, r.set(t, r.has(f)) || o.set(t, o.has(f)), d !== -1 && (s[d] = t), s[a] = f, e[i] = e[a], s[i] = l, r.set(i, r.has(a)) || o.set(i, o.has(a)), l !== -1 && (s[l] = i), s[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(i), this.markFlip(h), r.add(a), o.delete(a), r.add(f), o.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(i), this.updateVert(h), a;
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
const es = 1e12, ns = 500;
function be(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= es && Math.abs(e) <= es;
}
const _n = "pairs of finite numbers with absolute values at most 1e12";
function An(n, t) {
  const e = Math.max(n, t);
  return e > ns ? `too many bends (${e} on one side; at most ${ns})` : void 0;
}
function Te(n, t, e) {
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
        `Invalid point at points.features[${p}]: coordinates must be ${_n}`
      );
  let i = r?.snapshot ? ee.restore(r.snapshot) : void 0;
  const a = i ? void 0 : We.from(o);
  let c = i ? i.del : a, f = 0, h;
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
    s?.boundary && (h = ci(i, s.boundary), h || (i = k(l))), s && ({ remaining: f } = i.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), f -= h?.size ?? 0), c = i.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    h?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const u = ["a", "b", "c"];
  return { tin: xt(
    d.map((p) => {
      const k = {}, M = p.map((b, y) => {
        const m = n.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : k[u[y]] = m.properties[e], v;
      });
      return M[3] = M[0], ke([M], k);
    })
  ), remaining: f, hasBoundary: h !== void 0, hull: l };
}
function ci(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, o = (f) => {
    const h = s[f], l = s[Rt(f)];
    return e.get(h) === l || e.get(l) === h;
  }, i = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const h = Math.floor(f / 3);
    i.has(h) || (i.add(h), a.push(h));
  };
  for (let f = 0; f < r.length; f++)
    r[f] === -1 && !o(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let h = a[f] * 3; h < a[f] * 3 + 3; h++) {
      if (!e.has(s[h])) return;
      r[h] !== -1 && !o(h) && c(r[h]);
    }
  return i;
}
function re(n) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (n.forEach(([c, f], h) => {
    const l = `${c}:${f}`;
    t.has(l) || (t.add(l), e.push({ i: h, x: c, y: f }));
  }), e.length < 3) return [];
  const s = (c, f, h) => ct(c.x, c.y, f.x, f.y, h.x, h.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), o = (c) => {
    const f = [];
    for (const h of c) {
      for (; f.length >= 2 && s(f[f.length - 2], f[f.length - 1], h) <= 0; ) f.pop();
      f.push(h);
    }
    return f.pop(), f;
  }, i = [...o(r), ...o([...r].reverse())];
  if (i.length < 3) return [];
  const a = [];
  for (let c = 0; c < i.length; c++) {
    const f = i[c], h = i[(c + 1) % i.length], l = h.x - f.x, d = h.y - f.y, u = l * l + d * d, g = e.filter((k) => k !== f && k !== h && s(f, h, k) === 0).map((k) => ({ r: k, t: ((k.x - f.x) * l + (k.y - f.y) * d) / u })).filter(({ t: k }) => k > 0 && k < 1).sort((k, M) => k.t - M.t).map(({ r: k }) => k), p = [f, ...g, h];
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
function ss(n, t) {
  const e = n.length, s = t.geometry.coordinates;
  return Array.from({ length: e }, (r, o) => o).map((r) => {
    const o = (r + 1) % e, i = n[r], a = n[o], c = i.geometry.coordinates, f = Math.atan2(
      c[0] - s[0],
      c[1] - s[1]
    ), h = [t, i, a, t].map(
      (u) => u.geometry.coordinates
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
      ke([h], l)
    ]);
    return [f, d];
  }).reduce(
    (r, o) => (r[0].push(o[0]), r[1].push(o[1]), r),
    [[], []]
  );
}
const In = [0.1, 0.15, 0.225, 0.34, 0.5];
function fi(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function rs(n, t, e) {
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
    rs(a, c, f) * rs(r.geom, o.geom, i.geom) * t <= 0 && e++;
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
function li(n, t) {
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
function is(n, t, e, s, r, o = /* @__PURE__ */ new Set(), i) {
  const { minx: a, maxx: c, miny: f, maxy: h, centroid: l } = n, d = c - a, u = h - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let k = 1;
  for (const [S, E] of e.edges)
    S < s && p[S].push(k), p[E].push(k), E < s && k++;
  const M = (S) => S.slice(0, g).map(({ geometry: E }) => E.coordinates), b = re(M(e.forw)), y = {
    forw: b.filter((S) => !o.has(ge(S))),
    bakw: re(M(e.bakw))
  }, m = [0], w = (S) => S >= g ? m : p[S];
  let v;
  for (const S of In) {
    const E = i?.get(S) ?? { forwReuse: {} };
    i?.set(S, E);
    const x = E.vertices ?? (E.vertices = li(
      t(
        {
          ...n,
          minx: a - S * d,
          maxx: c + S * d,
          miny: f - S * u,
          maxy: h + S * u
        },
        !0
      ),
      e
    ));
    if (r && (x.length < 4 || !x.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = x.map(
      ({ forw: X, bakw: j }, q) => Vt(X, j, `b${q}`)
    ), F = xt([...e.forw, ...A]), P = xt([
      ...e.bakw,
      ...A.map(te)
    ]), U = [F, P].map(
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
    ]) : void 0, N = { groupsOf: w, planes: U, boundary: O, allowUnusableBoundary: r !== void 0 }, T = r?.orientation ?? -1, D = yn(
      F,
      e.edges,
      "target",
      { ...N, hull: y.forw },
      E.forwReuse
    ), C = E.geographic ?? (E.geographic = (() => {
      const X = yn(P, e.edges, "target", {
        ...N,
        hull: y.bakw
      });
      return { built: X, flips: $e(X.tin, T) };
    })()), _ = C.built, B = D.tin, V = {
      ..._.tin,
      features: [..._.tin.features]
    }, L = $e(B, T) + C.flips, z = {
      vertices: x,
      forw: B,
      bakw: V,
      diagnostics: {
        margin: S,
        boundaryTriangleFlips: L,
        remainingForbiddenTriangles: D.remaining + _.remaining
      },
      hasMapBoundary: D.hasBoundary,
      hasBoundary: D.hasBoundary && _.hasBoundary,
      forwHull: { all: b, applied: D.hull }
    };
    if (r) {
      if (r.accept(z)) return z;
      continue;
    }
    if (L === 0 && z.hasBoundary)
      return z;
    fi(z, v) && (v = z);
  }
  return v;
}
const os = 1e-9;
function hi(n, t) {
  const e = [[], [], [], []], s = [];
  return Object.keys(n).forEach((r) => {
    const o = n[r], i = o.forw, a = o.bakw, c = [
      i[0] - t.forw[0],
      i[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], h = { forw: c, bakw: f };
    if (s.push(h), c[0] === 0 || c[1] === 0)
      return;
    let l = 0;
    c[0] > 0 && (l += 1), c[1] > 0 && (l += 2), e[l].push(h);
  }), { perQuad: e, aggregate: s };
}
function js(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: o, bakw: i } = r, a = Math.hypot(o[0], o[1]), c = Math.hypot(i[0], i[1]);
    if (c === 0) return;
    const f = a / c, h = Math.atan2(o[0], o[1]) - Math.atan2(i[0], i[1]);
    t = Math.min(t, f), e += Math.cos(h), s += Math.sin(h);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const ui = 0.6, di = 3, gi = 0.5;
function pi(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += i[0] * i[0] + i[1] * i[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= gi)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function mi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= ui * e);
  return pi(s.length >= di ? s : n) ?? js(n);
}
function wi(n, t, e, s) {
  const { perQuad: r, aggregate: o } = hi(n, t), i = r.every((h) => h.length > 0), a = e === "birdeye" ? i ? r : [o] : [o], c = s === "farLsq" ? mi : js, f = a.map((h) => c(h));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function vi(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function bi(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], o = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], i = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + o * Math.sin(i),
    t.bakw[1] - o * Math.cos(i)
  ];
}
function yi(n, t, e, s) {
  const r = t[0] - n[0], o = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = s[0] - e[0], a = s[1] - e[1], c = e[0] - n[0], f = e[1] - n[1], h = r * a - o * i;
  if (Math.abs(h) < 1e-12) return null;
  const l = (c * a - f * i) / h, d = (c * o - f * r) / h;
  return l <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: l, point: [n[0] + l * r, n[1] + l * o] };
}
function xi(n, t, e) {
  const s = e.length;
  let r = -1 / 0, o = null;
  for (let i = 0; i < s; i++) {
    const a = (i + 1) % s, c = yi(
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
function as(n, t, e, s, r, o) {
  const i = t[0] - n[0], a = t[1] - n[1];
  if (i === 0 && a === 0) return null;
  const c = [];
  if (i !== 0)
    for (const h of [e, s]) {
      const l = (h - n[0]) / i;
      if (l > 0) {
        const d = n[1] + l * a;
        d >= r && d <= o && c.push({ t: l, x: h, y: d });
      }
    }
  if (a !== 0)
    for (const h of [r, o]) {
      const l = (h - n[1]) / a;
      if (l > 0) {
        const d = n[0] + l * i;
        d >= e && d <= s && c.push({ t: l, x: d, y: h });
      }
    }
  if (c.length === 0) return null;
  c.sort((h, l) => h.t - l.t);
  const f = c[0];
  return [f.x, f.y];
}
function ki(n, t, e, s) {
  const r = n[0], o = n[1], i = t[0], a = t[1], c = e[0], f = e[1], h = s[0], l = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(h) && Number.isFinite(l)) || r === c || r === h || i === c || i === h || r === i && o === a || c === h && f === l) {
    const B = Vr(Pn([n, t]), Pn([e, s]));
    return B.features.length > 0 && B.features[0].geometry ? B.features[0].geometry.coordinates : null;
  }
  const d = r > i || r === i && o > a, u = d ? i : r, g = d ? a : o, p = d ? r : i, k = d ? o : a, M = c > h || c === h && f > l, b = M ? h : c, y = M ? l : f, m = M ? c : h, w = M ? f : l;
  let v, S, E, x, A, F, P, U;
  if (u < b) {
    if (p < b) return null;
    v = b, S = y, E = m, x = w, A = u, F = g, P = p, U = k;
  } else {
    if (m < u) return null;
    v = u, S = g, E = p, x = k, A = b, F = y, P = m, U = w;
  }
  const I = ct(v, S, E, x, A, F), O = ct(v, S, E, x, P, U);
  if (I > 0 && O > 0 || I < 0 && O < 0) return null;
  const N = (U - F) * (E - v) - (P - A) * (x - S), T = (P - A) * (S - F) - (U - F) * (v - A), D = (E - v) * (S - F) - (x - S) * (v - A);
  if (N === 0) return null;
  const C = T / N, _ = D / N;
  return C >= 0 && C <= 1 && _ >= 0 && _ <= 1 ? [v + C * (E - v), S + C * (x - S)] : null;
}
function cs(n, t, e) {
  const s = n.length, r = new Array(s).fill(1);
  for (const o of t)
    for (let i = 0; i < s; i++) {
      const a = (i + 1) % s, c = ki(
        n[i].bakw,
        n[a].bakw,
        e.bakw,
        o.bakw
      );
      if (c) {
        const f = Math.sqrt(
          Math.pow(o.bakw[0] - e.bakw[0], 2) + Math.pow(o.bakw[1] - e.bakw[1], 2)
        ), h = Math.sqrt(
          Math.pow(c[0] - e.bakw[0], 2) + Math.pow(c[1] - e.bakw[1], 2)
        ), l = f / h;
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
function Nn(n, t, e, s, r) {
  const { convexBuf: o, centroid: i, allGcps: a, minx: c, maxx: f, miny: h, maxy: l } = n, d = r ? void 0 : wi(o, i, t, s), g = [
    [c, h],
    [f, h],
    [f, l],
    [c, l]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : bi(
      E,
      i,
      d[vi(E, i.forw)]
    )
  }));
  if (g.sort(
    (E, x) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(x.forw[0] - i.forw[0], x.forw[1] - i.forw[1])
  ), r || cs(g, a, i), !e || n.ring?.cornersOnly) return g;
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
      const A = (x + 1) % p, F = k[x], P = x < p - 1 ? k[A] : k[A] + 2 * Math.PI;
      let U = E;
      for (; U < F; ) U += 2 * Math.PI;
      for (; U >= F + 2 * Math.PI; ) U -= 2 * Math.PI;
      if (U >= F && U < P)
        return { i: x, j: A, frac: (U - F) / (P - F) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function y(E) {
    const { i: x, j: A, frac: F } = b(E), P = M[x];
    let I = M[A] - P;
    for (; I > Math.PI; ) I -= 2 * Math.PI;
    for (; I < -Math.PI; ) I += 2 * Math.PI;
    return P + F * I;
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
      return B < 10 + os || B > 360 - os;
    });
    let F = null;
    if (A.length > 0) {
      const _ = A.reduce((B, V) => V.forwDist > B.forwDist ? V : B);
      F = as(i.forw, _.forw, c, f, h, l);
    }
    if (!F) {
      const _ = (x + 5) % 360 * (Math.PI / 180), B = [
        i.forw[0] + Math.sin(_),
        i.forw[1] + Math.cos(_)
      ];
      F = as(i.forw, B, c, f, h, l);
    }
    if (!F) continue;
    const [P, U] = F, I = 1e-9 * Math.max(f - c, l - h);
    if ([...g, ...v].some(
      (_) => Math.abs(_.forw[0] - P) <= I && Math.abs(_.forw[1] - U) <= I
    )) continue;
    if (r) {
      v.push({ forw: F, bakw: r(F) });
      continue;
    }
    const O = [F[0] - i.forw[0], F[1] - i.forw[1]], N = Math.atan2(O[0], O[1]), T = y(N), D = [
      i.bakw[0] + Math.sin(T),
      i.bakw[1] - Math.cos(T)
    ], C = xi(i.bakw, D, g);
    C && v.push({ forw: F, bakw: C });
  }
  const S = [...g, ...v];
  return S.sort(
    (E, x) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(x.forw[0] - i.forw[0], x.forw[1] - i.forw[1])
  ), r || cs(S, a, i), S;
}
function Gs(n, t = !1) {
  return Nn(n, "plain", t, t ? "farLsq" : "min");
}
function Ws(n, t = !1) {
  return Nn(n, "birdeye", t, "min");
}
function Ks(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Nn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const o = `${s}:${r}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
const fs = (n) => typeof n == "string" && n.startsWith("b");
function Mi(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((c) => s.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Si(n) {
  const t = n.features.map((a) => {
    const { a: c, b: f, c: h } = a.properties, l = [c.geom, f.geom, h.geom], d = a.geometry.coordinates[0].slice(0, 3), u = l.map(([M]) => M), g = l.map(([, M]) => M), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), k = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [c.index, f.index, h.index],
      f: d,
      g: l,
      sign: k,
      ratio: p * k,
      aux: [c.index, f.index, h.index].some(fs),
      minx: Math.min(...u),
      maxx: Math.max(...u),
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
        const h = t[o[f]];
        if (h.minx >= c.maxx) break;
        h.sign === 0 || h.miny >= c.maxy || c.miny >= h.maxy || !c.aux && !h.aux || Mi(c, h) && (r.add(o[a]), r.add(o[f]));
      }
  }
  const i = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      fs(c) && i.set(String(c), t[a].f[f]);
    });
  return [...i.values()];
}
function la(n) {
  return Le(n, 1 / 0);
}
const ls = 1e5, Ei = 16;
function Le(n, t) {
  return _i(n), new Ai(n).findSegmentIntersections(t).map(
    (r) => se([r.x, r.y])
  );
}
function _i(n) {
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
class Ai {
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
    (o != this._xx.length || this._xx.length != this._yy.length) && ne("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new Gi(this._xx, this._yy);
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
    let a = 0, c, f, h;
    for (let l = 0; l < r; l++)
      c = s[l], c > 0 && (f = l * 4, h = Wi(t, e, a, c), o[f++] = h[0], o[f++] = h[1], o[f++] = h[2], o[f] = h[3], a += c, i.mergeBounds(h));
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
    let c = s ? this._ii[r] : this._ii[r] + i - 1, f = c, h = 0;
    for (let l = 1; l < i; l++)
      f += a, (o === 0 || this._zz[f] >= o) && (e(c, f, this._xx, this._yy), c = f, h++);
    return h;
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
    const h = this.getUint32Array(Fi(i));
    let l = 0;
    const d = [];
    Oi(i, (y) => {
      const m = l;
      l += y, d.push(h.subarray(m, l));
    }), Ti(i, 0), this.forEachSegment(
      (y, m, w, v) => {
        let S = a(v[y]);
        const E = a(v[m]);
        let x, A, F = 0;
        for (; x = i[S], i[S] = x + 2, A = d[S], A[x] = y, A[x + 1] = m, S != E; )
          F++, F > c && ne(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const u = this.getVertexData(), g = t * Ei;
    let p = 0;
    const k = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map(), b = (y) => {
      p++;
      const m = ji(y);
      return k.has(m) || (k.add(m), M.set(`${y.x}:${y.y}`, y)), M.size >= t || p >= g;
    };
    if (u.xx && u.yy)
      for (f = 0; f < o && !Bi(d[f], u.xx, u.yy, b); f++)
        ;
    return Array.from(M.values());
  }
}
function ne(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function ye(n) {
  return n ? Ni(n) ? !0 : Ii(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function Ii(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Ni(n) {
  return Array.isArray(n);
}
function Fi(n, t) {
  ye(n) || ne("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, o = n.length; r < o; r++)
    s = n[r], s && (e += s);
  return e;
}
function Oi(n, t, e) {
  if (!ye(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function Ti(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function Bi(n, t, e, s) {
  const r = n.length - 2;
  let o, i, a, c, f, h, l, d, u, g, p, k, M, b, y, m, w;
  for (Ui(t, n), m = 0; m < r; ) {
    for (o = n[m], i = n[m + 1], f = t[o], h = t[i], u = e[o], g = e[i], w = m; w < r && (w += 2, a = n[w], l = t[a], !(h < l)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], k = e[c], u >= p) {
        if (u > k && g > p && g > k) continue;
      } else if (u < k && g < p && g < k) continue;
      if (!(o == a || o == c || i == a || i == c) && (M = Ri(
        f,
        u,
        h,
        g,
        l,
        p,
        d,
        k
      ), M && (b = [o, i], y = [a, c], s(us(M, b, y, t, e)) || M.length == 4 && s(us(M.slice(2), b, y, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Ri(n, t, e, s, r, o, i, a) {
  const c = Pi(n, t, e, s, r, o, i, a);
  let f = null;
  return c && (f = Di(n, t, e, s, r, o, i, a), f ? zi(n, t, e, s, r, o, i, a) && (f = null) : f = Xi(n, t, e, s, r, o, i, a)), f;
}
function Pi(n, t, e, s, r, o, i, a) {
  return pe(n, t, e, s, r, o) * pe(n, t, e, s, i, a) <= 0 && pe(r, o, i, a, n, t) * pe(r, o, i, a, e, s) <= 0;
}
function pe(n, t, e, s, r, o) {
  return Hs(n - r, t - o, e - r, s - o);
}
function Hs(n, t, e, s) {
  return n * s - t * e;
}
function Di(n, t, e, s, r, o, i, a) {
  let c = Be(n, t, e, s, r, o, i, a), f;
  return c && (f = Li(c[0], c[1], n, t, e, s, r, o, i, a), f == 1 ? c = Be(e, s, n, t, r, o, i, a) : f == 2 ? c = Be(r, o, i, a, n, t, e, s) : f == 3 && (c = Be(i, a, r, o, n, t, e, s))), c && $i(c, n, t, e, s, r, o, i, a), c;
}
function Be(n, t, e, s, r, o, i, a) {
  const c = Hs(e - n, s - t, i - r, a - o), f = 1e-18;
  let h;
  if (c === 0) return null;
  const l = pe(r, o, i, a, n, t) / c;
  return c <= f && c >= -f ? h = Ci(n, t, e, s, r, o, i, a) : h = [n + l * (e - n), t + l * (s - t)], h;
}
function Ci(n, t, e, s, r, o, i, a) {
  let c = null;
  return !$t(n, r, i) && !$t(t, o, a) ? c = [n, t] : !$t(e, r, i) && !$t(s, o, a) ? c = [e, s] : !$t(r, n, e) && !$t(o, t, s) ? c = [r, o] : !$t(i, n, e) && !$t(a, t, s) && (c = [i, a]), c;
}
function $t(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function Li(n, t, ...e) {
  let s = -1, r = 1 / 0, o;
  for (let i = 0, a = 0, c = e.length; a < c; i++, a += 2)
    o = Vi(n, t, e[a], e[a + 1]), o < r && (r = o, s = i);
  return s;
}
function Vi(n, t, e, s) {
  const r = n - e, o = t - s;
  return r * r + o * o;
}
function $i(n, t, e, s, r, o, i, a, c) {
  let f = n[0], h = n[1];
  f = Re(f, t, s), f = Re(f, o, a), h = Re(h, e, r), h = Re(h, i, c), n[0] = f, n[1] = h;
}
function Re(n, t, e) {
  let s;
  return $t(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function Xi(n, t, e, s, r, o, i, a) {
  const c = Math.min(n, e, r, i), f = Math.max(n, e, r, i), h = Math.min(t, s, o, a), l = Math.max(t, s, o, a), d = l - h > f - c;
  let u = [];
  return (d ? Wt(t, h, l) : Wt(n, c, f)) && u.push(n, t), (d ? Wt(s, h, l) : Wt(e, c, f)) && u.push(e, s), (d ? Wt(o, h, l) : Wt(r, c, f)) && u.push(r, o), (d ? Wt(a, h, l) : Wt(i, c, f)) && u.push(i, a), (u.length != 2 && u.length != 4 || u.length == 4 && u[0] == u[2] && u[1] == u[3]) && (u = null), u;
}
function zi(n, t, e, s, r, o, i, a) {
  return n == r && t == o || n == i && t == a || e == r && s == o || e == i && s == a;
}
function Wt(n, t, e) {
  return n > t && n < e;
}
function Ui(n, t) {
  qi(n, t), Js(n, t, 0, t.length - 2);
}
function qi(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && Yi(t, e, e + 1);
}
function Yi(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function Js(n, t, e, s) {
  let r = e, o = s, i, a;
  for (; r < s; ) {
    for (i = n[t[e + s >> 2 << 1]]; r <= o; ) {
      for (; n[t[r]] < i; ) r += 2;
      for (; n[t[o]] > i; ) o -= 2;
      r <= o && (a = t[r], t[r] = t[o], t[o] = a, a = t[r + 1], t[r + 1] = t[o + 1], t[o + 1] = a, r += 2, o -= 2);
    }
    if (o - e < 40 ? hs(n, t, e, o) : Js(n, t, e, o), s - r < 40) {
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
function us(n, t, e, s, r) {
  const o = n[0], i = n[1];
  t = ds(o, i, t[0], t[1], s, r), e = ds(o, i, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: o, y: i, a, b: c };
}
function ds(n, t, e, s, r, o) {
  let i = e < s ? e : s, a = i === e ? s : e;
  return r[i] == n && o[i] == t ? a = i : r[a] == n && o[a] == t && (i = a), [i, a];
}
function ji(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class Gi {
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
function Wi(n, t, e, s) {
  let r = e | 0;
  const o = isNaN(s) ? n.length - r : s + r;
  let i, a, c, f, h, l;
  if (o > 0)
    c = h = n[r], f = l = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < o; r++)
    i = n[r], a = t[r], i < c && (c = i), i > h && (h = i), a < f && (f = a), a > l && (l = a);
  return [c, f, h, l];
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
function Qs(n, t, e) {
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
function gs(n, t, e) {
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
function Ki(n, t) {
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
const Hi = 10, Ji = 64;
function Zs(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return Ji * Number.EPSILON * t * e;
}
function we(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function Qi(n, t) {
  const e = Zs([n[0], n[1], t[0], t[1]]), s = we(t[0], t[1], n[0]), r = we(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const i = we(n[0], n[1], t[0]), a = we(n[0], n[1], t[1]);
  return !(i > e && a > e || i < -e && a < -e);
}
function Zi(n) {
  return Math.abs(we(n[0], n[1], n[2])) <= Zs(n);
}
function to(n, t, e, s, r, o) {
  if (!n && !t) return !1;
  const i = n ? 0 : 1, a = 1 - i, c = e[i], f = e[a];
  if (!c || !f) return !1;
  const h = Ft(f.geom);
  let l = !1, d = !1;
  for (let u = 0; u <= 1; u++) {
    const g = s[u];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), k = r[p];
    if (!k || k.length < 2) continue;
    const M = k.find(
      (F) => F.bakw !== o[i].bakw
    );
    if (!M) continue;
    const y = me(M.bakw).find(
      (F) => String(F.prop.index) !== String(g.prop.index) && String(F.prop.index) !== String(c.prop.index)
    );
    if (!y) continue;
    l = !0;
    const m = Ft(y.geom), w = Ft(g.geom), v = Ft(c.geom), S = v[0] - w[0], E = v[1] - w[1], x = S * (h[1] - w[1]) - E * (h[0] - w[0]), A = S * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (x * A > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function eo(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((h) => Ft(h.geom)), o = e.map((h) => Ft(h.geom)), i = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = i * (o[0][1] - r[0][1]) - a * (o[0][0] - r[0][0]), f = i * (o[1][1] - r[0][1]) - a * (o[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function no(n, t, e, s, r) {
  const o = Ki(e, s), i = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < Hi; c++) {
    let f = !1;
    for (const h of Object.keys(t)) {
      if (i.has(h)) continue;
      i.add(h);
      const l = t[h];
      if (!l || l.length < 2) continue;
      const d = h.split("-");
      if (d.length !== 2 || o.has(h)) continue;
      const u = me(l[0].bakw), g = me(l[1].bakw), p = me(l[0].forw), k = me(l[1].forw), M = d.map(
        (C) => u.find((_) => `${_.prop.index}` === C) || g.find((_) => `${_.prop.index}` === C)
      ), b = d.map(
        (C) => p.find((_) => `${_.prop.index}` === C) || k.find((_) => `${_.prop.index}` === C)
      );
      if (M.some((C) => !C) || b.some((C) => !C))
        continue;
      const y = [u, g].map(
        (C) => C.find((_) => !d.includes(`${_.prop.index}`))
      ), m = [p, k].map(
        (C) => C.find((_) => !d.includes(`${_.prop.index}`))
      );
      if (y.some((C) => !C) || m.some((C) => !C))
        continue;
      const w = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((C) => Ft(C)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((C) => Ft(C)), S = l[0].forw.geometry.coordinates[0].slice(0, 3).map((C) => Ft(C)), E = l[1].forw.geometry.coordinates[0].slice(0, 3).map((C) => Ft(C)), x = mn(w), A = mn(v), F = r ? mn : Zi, P = F(S), U = F(E), I = to(
        x,
        A,
        y,
        M,
        t,
        l
      ), O = eo(
        P,
        U,
        y,
        M
      );
      if (!(I || O || ps(
        Ft(y[0].geom),
        v
      ) || ps(
        Ft(y[1].geom),
        w
      )))
        continue;
      const T = b.map(
        (C) => Ft(C.geom)
      ), D = m.map(
        (C) => Ft(C.geom)
      );
      if (r) {
        const C = so([
          ...T,
          ...D
        ]), _ = ro(C), B = ms(
          T[0],
          T[1],
          D[0]
        ) + ms(
          T[0],
          T[1],
          D[1]
        );
        if (!kn(_, B))
          continue;
      } else if (!Qi(
        T,
        D
      ))
        continue;
      gs(t, l[0], n), gs(t, l[1], n), M.forEach((C) => {
        if (!C) return;
        const _ = [
          C.geom,
          y[0].geom,
          y[1].geom,
          C.geom
        ], B = {
          a: C.prop,
          b: y[0].prop,
          c: y[1].prop
        }, V = ke([_], B), L = bn(V);
        Qs(t, {
          forw: L,
          bakw: V
        }, n);
      }), f = !0, a = !0;
    }
    if (!f) break;
  }
  return a;
}
function Ft(n) {
  return [n[0], n[1]];
}
function ps(n, t) {
  const [e, s] = t[0], [r, o] = t[1], [i, a] = t[2], c = i - e, f = a - s, h = r - e, l = o - s, d = n[0] - e, u = n[1] - s, g = c * c + f * f, p = c * h + f * l, k = c * d + f * u, M = h * h + l * l, b = h * d + l * u, y = g * M - p * p;
  if (y === 0) return !1;
  const m = 1 / y, w = (M * k - p * b) * m, v = (g * b - p * k) * m, S = 1e-9;
  return w >= -S && v >= -S && w + v <= 1 + S;
}
function so(n) {
  const t = n.map((i) => i.slice()).filter(
    (i, a, c) => c.findIndex(
      (f) => kn(f[0], i[0]) && kn(f[1], i[1])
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
function ro(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [o, i] = n[(e + 1) % n.length];
    t += s * i - o * r;
  }
  return Math.abs(t) / 2;
}
function ms(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function kn(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const io = (n) => typeof n == "string" && n.startsWith("b");
function oo(n, t) {
  const e = (s, r) => {
    for (let o = 0; o < 3; o++) {
      const i = s.g[o], a = s.g[(o + 1) % 3];
      if (r.g.every((c) => s.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function ao(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((p) => {
    const { a: k, b: M, c: b } = p.properties, y = [k.geom, M.geom, b.geom], [m, w, v] = p.geometry.coordinates[0], S = y.map(([F]) => F), E = y.map(([, F]) => F), x = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), A = Math.sign(ct(y[0][0], y[0][1], y[1][0], y[1][1], y[2][0], y[2][1]));
    return {
      ids: [k.index, M.index, b.index].map(String),
      g: y,
      sign: A,
      ratio: x * A,
      aux: [k.index, M.index, b.index].some(io),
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
  const h = (p) => s[p].aux || f.has(p), l = /* @__PURE__ */ new Set();
  s.forEach((p, k) => {
    h(k) && (r[k] === 0 || r[k] !== o) && l.add(k);
  });
  const d = s.map((p, k) => k).sort((p, k) => s[p].minx - s[k].minx);
  for (let p = 0; p < d.length; p++) {
    const k = s[d[p]];
    if (k.sign !== 0)
      for (let M = p + 1; M < d.length; M++) {
        const b = s[d[M]];
        if (b.minx >= k.maxx) break;
        b.sign === 0 || b.miny >= k.maxy || k.miny >= b.maxy || !h(d[p]) && !h(d[M]) || oo(k, b) && (l.add(d[p]), l.add(d[M]));
      }
  }
  if (l.size === 0) return [];
  const u = t.filter((p) => (a.get(c(p)) ?? []).some((k) => l.has(k)));
  if (u.length > 0) return u;
  const g = /* @__PURE__ */ new Set();
  for (const p of l) for (const k of s[p].ids) k.startsWith("b") || g.add(k);
  return t.filter(
    ([p, k]) => g.has(String(e[p])) || g.has(String(e[k]))
  );
}
const fe = 0, Ue = (n) => n + 1, zt = 1, Pt = 2, ws = 4, vs = 1e-6, co = 0.2, fo = 4, tr = Math.sign(
  Ge(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function bs(n) {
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
const ys = 2 ** 26;
function at(n, t) {
  return n < t ? n * ys + t : t * ys + n;
}
const Xt = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Pe = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class lo {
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
          const c = i[a], f = i[(a + 1) % 3], h = i[(a + 2) % 3], l = at(c, f);
          if (s.has(l)) continue;
          const d = r.get(l);
          if (d.length !== 2) continue;
          const u = d[0] === o ? d[1] : d[0], g = this.triangles[u].find((M) => M !== c && M !== f), p = [
            [c, g, h],
            [g, f, h]
          ], k = e([i, this.triangles[u]], p, at(h, g));
          if (k) {
            for (const M of k) s.add(M);
            return this.triangles[o] = p[0], this.triangles[u] = p[1], !0;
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
    return Pe(o.forw, i.forw, a.forw) >= vs && Pe(o.bakw, i.bakw, a.bakw) >= vs;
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
        const c = i[a], f = i[(a + 1) % 3], h = this.byEdge.get(at(c, f));
        if (h.length > 2) return;
        if (!(h.length === 2 && t.has(h[0]) && t.has(h[1]))) {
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
    if (!e.unlimited && t.size > this.triangles.size * co)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), o = [], i = /* @__PURE__ */ new Set();
    let a = 0;
    for (const R of t) {
      const $ = this.positive(R);
      if (!$) return s("notDisk");
      for (let Y = 0; Y < 3; Y++) {
        const nt = $[Y], it = $[(Y + 1) % 3], ut = this.byEdge.get(at(nt, it));
        if (ut.length > 2) return s("notDisk");
        ut.length === 2 && t.has(ut[0]) && t.has(ut[1]) || ut.length === 1 && (r.has(nt) || r.has(it)) || (ut.length === 1 && a++, o.push([nt, it]), i.add(nt).add(it));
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
    }, h = e.outerRing;
    if (h) {
      if (h.some((R) => !c.has(R))) return s("boundary");
      for (const R of ["forw", "bakw"])
        if (!bs(h.map(($) => f($)[R])))
          return s("boundary");
    }
    const l = [...i, ...c], d = new Map(l.map((R, $) => [R, $])), u = /* @__PURE__ */ new Set(), g = [];
    for (const [R, $] of o)
      u.add(at(R, $)), g.push([d.get(R), d.get($)]);
    const p = /* @__PURE__ */ new Set();
    if (h)
      for (let R = 0; R < h.length; R++) {
        const $ = h[R], Y = h[(R + 1) % h.length];
        p.add(at($, Y)), g.push([d.get($), d.get(Y)]);
      }
    const k = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([R, $]) => at(R, $))
    );
    for (const R of t) {
      const $ = this.triangles.get(R);
      for (let Y = 0; Y < 3; Y++) {
        const nt = $[Y], it = $[(Y + 1) % 3], ut = at(nt, it);
        u.has(ut) || (M.add(ut), (this.edgeFlags.get(ut) ?? 0) & (zt | Pt) && (r.has(nt) || r.has(it) || b.has(ut) || k.set(ut, [nt, it])));
      }
    }
    for (const [R, $] of e.constrain ?? []) {
      if (!d.has(R) || !d.has($)) return s("constraint");
      const Y = at(R, $);
      !u.has(Y) && !p.has(Y) && k.set(Y, [R, $]);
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
        ([nt, it]) => d.has(nt) && d.has(it) && !u.has(at(nt, it)) && !p.has(at(nt, it)) && !k.has(at(nt, it))
      );
      if (Y.length > 0) {
        const nt = $.snapshot();
        for (const it of Y)
          try {
            $.constrainOne(d.get(it[0]), d.get(it[1])), m.push([it[0], it[1], it[2]]);
          } catch {
            $ = ee.restore(nt), $.constrainAll(
              m.map(([ut, Tt]) => [
                d.get(ut),
                d.get(Tt)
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
      const $ = E(w[R * 3]), Y = E(w[R * 3 + 1]), nt = E(w[R * 3 + 2]), it = Pe($, Y, nt);
      if (it > A) {
        const ut = Xt($, Y, nt);
        ut !== 0 && (A = it, x = ut);
      }
    }
    if (x === 0) return s("count");
    const F = /* @__PURE__ */ new Map();
    for (let R = 0; R < w.length; R++)
      F.set(w[R] * l.length + w[Rt(R)], R);
    const P = /* @__PURE__ */ new Set();
    for (const [R, $] of o) {
      const Y = d.get(R), nt = d.get($), it = F.get(
        x > 0 ? Y * l.length + nt : nt * l.length + Y
      );
      if (it === void 0) return s("pointOutside");
      P.add(it);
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
    const N = [], T = /* @__PURE__ */ new Set();
    for (const R of I) {
      const $ = l[w[R * 3]], Y = l[w[R * 3 + 1]], nt = l[w[R * 3 + 2]];
      T.add($).add(Y).add(nt), N.push(x === this.forwSign ? [$, Y, nt] : [$, nt, Y]);
    }
    for (const R of c) if (!T.has(R)) return s("pointOutside");
    const D = /* @__PURE__ */ new Set();
    for (const [R, $, Y] of N)
      D.add(at(R, $)).add(at($, Y)).add(at(Y, R));
    for (const R of k.keys())
      if (!D.has(R)) return s("constraint");
    for (const R of p)
      if (!D.has(R)) return s("boundary");
    const C = m.map(([R, $]) => at(R, $)).filter((R) => D.has(R)), _ = /* @__PURE__ */ new Set([
      ...u,
      ...p,
      ...k.keys(),
      ...C
    ]), B = new lo(N), V = (R) => Xt(f(R[0]).forw, f(R[1]).forw, f(R[2]).forw) === this.forwSign && this.okNew(R[0], R[1], R[2], f), L = (R) => this.forbiddenGroup(R[0], R[1], R[2]) !== void 0, z = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : B.repair(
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
      const $ = (this.edgeFlags.get(R) ?? 0) & ~ws;
      $ && this.byEdge.has(R) ? this.edgeFlags.set(R, $) : this.edgeFlags.delete(R);
    }
    for (const [R, $] of e.release ?? [])
      !r.has(R) && !r.has($) && this.clearFlag(R, $, zt);
    for (const [R, $, Y] of e.constrain ?? [])
      Y && this.setFlag(R, $, Y);
    for (const [R, $, Y] of m)
      Y && this.hasEdge(R, $) && this.setFlag(R, $, Y);
    for (const R of K)
      this.byEdge.has(R) && this.edgeFlags.set(R, (this.edgeFlags.get(R) ?? 0) | ws);
    for (const R of r) this.dropVertex(R);
    h && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const tt = new Set(H), W = new Set(Q);
    let st = 0;
    return e.noPolish || (st = this.polish(
      o,
      fo * o.length,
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
    ), f = a[c], h = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(i[1]).find((M) => M !== t && M !== e), u = [
      [f, d, l],
      [d, h, l]
    ], g = this.vertexAt;
    for (const [M, b, y] of u)
      if (Xt(g(M).forw, g(b).forw, g(y).forw) <= 0 || !o && !this.okNew(M, b, y)) return;
    const p = (M) => M.filter(([b, y, m]) => this.forbiddenGroup(b, y, m) !== void 0).length, k = i.map((M) => this.triangles.get(M));
    if (!(p(u) > p(k))) {
      for (const M of [...i])
        this.removeTriangle(M), r?.has(M) ? r.delete(M) : s?.add(M);
      for (const [M, b, y] of u) {
        const m = this.forwSign > 0 ? this.addTriangle(M, b, y) : this.addTriangle(M, y, b);
        r?.add(m);
      }
      return [
        [f, d],
        [d, h],
        [h, l],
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
      const [f, h] = i[c], l = at(f, h);
      if ((this.edgeFlags.get(l) ?? 0) !== 0) continue;
      const d = this.byEdge.get(l);
      if (!d || d.length !== 2) continue;
      const u = this.positive(d[0]);
      if (!u) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== h), [p, k, M, b] = [...u, g].map((m) => this.vertices.get(m).forw);
      if (Ge(p[0], p[1], k[0], k[1], M[0], M[1], b[0], b[1]) * tr <= 0)
        continue;
      const y = this.flipEdge(f, h, s, r, o);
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
      (e) => bs(t.map((s) => this.vertices.get(s)[e]))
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
    for (const [d, [u, g, p]] of this.triangles) {
      this.ok(u, g, p) || t.push(d);
      const k = this.forbiddenGroup(u, g, p);
      k === fe ? e++ : k !== void 0 && s++, r += Pe(
        this.vertices.get(u).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [M, b] of [
        [u, g],
        [g, p],
        [p, u]
      ]) {
        const y = at(M, b);
        i.set(y, (i.get(y) ?? 0) + 1), this.byEdge.get(y)?.includes(d) || (o = !1), this.byVertex.get(M)?.has(d) || (o = !1);
      }
    }
    let a = 0;
    for (const [d, u] of i)
      u > 2 && a++, this.byEdge.get(d)?.length !== u && (o = !1);
    i.size !== this.byEdge.size && (o = !1);
    let c = 0, f = 0;
    for (const [d, u] of this.byVertex)
      this.vertices.has(d) || (o = !1), u.size === 0 && f++, c += u.size;
    let h = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const u = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = u.filter((w) => g.includes(w)), k = u.find((w) => !g.includes(w)), M = g.find((w) => !u.includes(w));
      if (p.length !== 2 || k === void 0 || M === void 0) {
        h++;
        continue;
      }
      const [b, y] = p.map((w) => this.vertices.get(w).forw);
      Xt(b, y, this.vertices.get(k).forw) * Xt(b, y, this.vertices.get(M).forw) !== -1 && h++;
    }
    c !== this.triangles.size * 3 && (o = !1);
    let l = 0;
    for (const [d, u] of this.edgeFlags)
      u & zt && !this.byEdge.has(d) && l++;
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
      forwFolds: h,
      orphanVertices: f
    };
  }
}
const xs = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function ks(n, t, e, s, r) {
  const o = /* @__PURE__ */ new Map();
  for (const u of n) {
    const { index: g, geom: p } = u.properties.target;
    o.set(g, { forw: u.geometry.coordinates, bakw: p });
  }
  let i = 0, a = 0;
  for (const u of t.features) {
    const { a: g, b: p, c: k } = u.properties, [M, b, y] = [g, p, k].map(({ index: w }) => o.get(w));
    if (!M || !b || !y) return;
    const m = xs(M.forw, b.forw, y.forw);
    a += m, i += m * xs(M.bakw, b.bakw, y.bakw);
  }
  if ((i < 0 ? -1 : 1) !== r) return;
  const c = new Ke(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, h = /* @__PURE__ */ new Map(), l = n.map(() => []);
  let d = 1;
  for (const [u, g] of e)
    u < s && l[u].push(d), l[g].push(d), g < s && d++;
  n.forEach((u, g) => {
    const { index: p, geom: k } = u.properties.target, M = typeof p == "string" && p.startsWith("b"), b = c.addVertex(
      M ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      u.geometry.coordinates,
      k,
      M ? [fe] : l[g]
    );
    h.set(p, b), f.indexOf.set(b, p), (M ? f.ring : f.interior).push(b);
  });
  for (const u of t.features) {
    const { a: g, b: p, c: k } = u.properties;
    c.addTriangle(h.get(g.index), h.get(p.index), h.get(k.index));
  }
  for (const [u, g] of e)
    c.setFlag(f.interior[u], f.interior[g], zt);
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
function uo(n) {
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
function er(n, t) {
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
  const h = [], l = [];
  for (const [p, k] of t.hull) {
    const M = a[p], b = a[k];
    if (M === void 0 || b === void 0 || c.has(M) || c.has(b)) continue;
    h.push([M, b]);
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
  const u = new Map(a.map((p, k) => [p, k])), g = [];
  for (const [p, k] of h)
    e.hasEdge(p, k) && (e.setFlag(p, k, Pt), g.push([u.get(p), u.get(k)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function go(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const po = 4, Ms = 32, mo = 1, wo = 0.4, nr = 4, vo = 1e-4, sr = 0.25, bo = 0.01, Kt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function wn(n, t, e) {
  const s = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = n.features.map((f) => {
    const { a: h, b: l, c: d } = f.properties, [u, g, p] = f.geometry.coordinates[0];
    r.add(Kt(h.index, l.index)), r.add(Kt(h.index, d.index)), r.add(Kt(l.index, d.index));
    const k = Math.sign(ct(u[0], u[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(h.geom[0], h.geom[1], l.geom[0], l.geom[1], d.geom[0], d.geom[1]));
    return k > 0 ? o++ : k < 0 && i++, {
      ids: [String(h.index), String(l.index), String(d.index)],
      paper: [u, g, p],
      geo: [h.geom, l.geom, d.geom],
      sign: k
    };
  }), c = e.filter(([f, h]) => !r.has(Kt(s[f].id, s[h].id)));
  return { points: s, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: c };
}
function rr(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function yo(n, [t, e], { lambda: s = sr, epsilon: r = vo } = {}) {
  const { points: o, majority: i } = n, a = o[t], c = o[e], f = o.reduce((N, T) => N + T.paper[0], 0) / o.length, h = o.reduce((N, T) => N + T.paper[1], 0) / o.length, l = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, h));
  if (l === 0) return;
  const d = l * i, u = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(u[0], u[1]), k = Math.hypot(g[0], g[1]);
  if (!(p > 0 && k > 0)) return;
  const M = [];
  for (const N of o) {
    if (N === a || N === c) continue;
    const T = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], N.geo[0], N.geo[1]);
    if (T * d >= 0) continue;
    const D = ((N.geo[0] - a.geo[0]) * g[0] + (N.geo[1] - a.geo[1]) * g[1]) / (k * k), C = ((N.paper[0] - a.paper[0]) * u[0] + (N.paper[1] - a.paper[1]) * u[1]) / (p * p);
    D > 0 && D < 1 && C > 0 && C < 1 && M.push({ id: N.id, u: D, t: C, d: Math.abs(T) / k });
  }
  const b = M.length > 0;
  b || M.push({ u: 0.5, t: 0.5, d: 0 });
  const y = M.reduce((N, T) => T.d > N.d ? T : N);
  let m = 0;
  for (const N of M)
    m = Math.max(m, N.u <= y.u ? N.d * y.u / N.u : N.d * (1 - y.u) / (1 - N.u));
  m *= 1 + s;
  const w = [-u[1] / p * l, u[0] / p * l], v = [-g[1] / k * d, g[0] / k * d], S = (N) => [
    a.paper[0] + N * u[0] + r * p * w[0],
    a.paper[1] + N * u[1] + r * p * w[1]
  ], E = (N, T, D, C) => ({
    paper: S(N),
    foot: [a.geo[0] + T * g[0], a.geo[1] + T * g[1]],
    normal: v,
    height: D,
    chord: k,
    protrusion: y.d,
    ...C === void 0 ? {} : { anchor: C }
  }), x = [E(y.t, y.u, m, b ? y.id : void 0)], A = [...M].sort((N, T) => N.u - T.u), F = [{ u: 0, d: 0 }], P = (N, T, D) => (T.u - N.u) * (D.d - N.d) - (T.d - N.d) * (D.u - N.u);
  for (const N of [...A, { u: 1, d: 0 }]) {
    for (; F.length >= 2 && P(F[F.length - 2], F[F.length - 1], N) >= 0; ) F.pop();
    F.push(N);
  }
  const U = s * y.d, I = [];
  let O = 0;
  for (const N of F.slice(1, -1))
    N.t === void 0 || !(N.t > O) || (O = N.t, I.push(E(N.t, N.u, N.d + U, b ? N.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && I.length > 1 ? [x, I] : [x]
  };
}
function xo(n, t, e, { lambda: s = sr, mu: r = bo, maxIterations: o = nr } = {}) {
  let i = n.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const c = e(i.map(({ ray: l }) => [l.paper, rr(l)]));
    if (!c) return;
    let f = !1;
    const h = /* @__PURE__ */ new Set();
    for (const [l, { ray: d }] of i.entries()) {
      const u = `e${t + l}`;
      let g = -1 / 0, p = 1 / 0, k = 0;
      for (const m of c.triangles) {
        const w = m.ids.indexOf(u);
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
        ), x = ct(d.foot[0], d.foot[1], v[0], v[1], S[0], S[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], S[0], S[1]) - x, F = E * c.majority;
        if (A === 0) {
          x * F <= 0 && (g = 1 / 0);
          continue;
        }
        const P = -x / A;
        A * F > 0 ? g = Math.max(g, P) : p = Math.min(p, P);
      }
      if (!(g < p)) {
        h.add(l);
        continue;
      }
      const M = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), b = Math.max(g, 0) + M, y = Math.abs(b - d.height) > 1e-9 * d.chord;
      (k > 0 || y) && (y && (f = !0), d.height = b);
    }
    if (h.size > 0 && (i = i.filter((l, d) => !h.has(d)), f = !0), !f) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function ko(n, t) {
  const e = (i) => typeof i == "string" && i.startsWith("e") && Number(i.slice(1)) >= t ? Number(i.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: i } of n.triangles)
    s.add(Kt(i[0], i[1])), s.add(Kt(i[0], i[2])), s.add(Kt(i[1], i[2]));
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [i, a] of n.hullEdges) {
    const c = s.has(Kt(n.points[i].id, n.points[a].id));
    for (const f of [i, a]) {
      const h = e(n.points[f].id);
      h !== void 0 && (o.add(h), c || r.add(h));
    }
  }
  for (const i of n.points) {
    const a = e(i.id);
    a !== void 0 && !o.has(a) && r.add(a);
  }
  return r;
}
function Mo(n, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let s = [], r = [], o = t, i = n.snapshot();
  const a = /* @__PURE__ */ new Set(), c = mo * n.baseCost;
  e.budget = c;
  const f = n.buildCost();
  let h = 0;
  const l = () => h * wo + n.buildCost() - f, d = () => l() >= c, u = (b) => {
    if (!d())
      return e.builds++, h++, n.measure(b);
  }, g = (b) => [b.paper, rr(b)], p = (b, y, m) => {
    const w = xo(
      b.map(({ ray: v }) => v),
      y,
      (v) => u([...s, ...v]),
      { maxIterations: m }
    );
    return w?.rays.map((v, S) => ({ ray: v, edge: b[w.kept[S]].edge }));
  }, k = (b, y) => b.length === y.length && b.every(({ ray: m }, w) => Math.abs(m.height - y[w].ray.height) <= 1e-9 * m.chord), M = (b) => {
    if (b.length === 0 || s.length + b.length > Ms) return !1;
    const y = n.edgeBase + s.length;
    let m = p(b, y, 1), w = !1;
    for (; m && m.length > 0 && !d(); ) {
      const v = [...s, ...m.map(({ ray: A }) => g(A))];
      e.builds++;
      const S = n.build(v, Math.max(1, Math.ceil(c - l()))), E = S ? ko(S.analysis, y) : void 0;
      if (S && E.size === 0)
        return r = r.concat(
          m.map(({ ray: A, edge: F }, P) => ({
            node: y + P,
            kind: "hullEdge",
            edge: F,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), s = v, o = S, i = n.snapshot(), !0;
      if (n.restore(i), S && E.size < m.length) {
        m = m.filter((A, F) => !E.has(y + F));
        continue;
      }
      if (w) return !1;
      w = !0;
      const x = p(m, y, nr);
      if (!x || k(x, m)) return !1;
      m = x;
    }
    return !1;
  };
  for (let b = 1; b <= po && !d(); b++) {
    const { analysis: y } = o, m = [];
    for (const v of y.dropped) {
      const S = v.map((x) => y.points[x].paper.join(",")).join("|");
      if (a.has(S) || (a.add(S), s.length + m.length + 1 > Ms)) continue;
      const E = yo(y, v);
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
const Mn = new Float64Array(1), So = new BigUint64Array(Mn.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Mn[0] = n, So[0] += n > 0 ? 1n : -1n, Mn[0]);
}
function It(n) {
  return -ht(-n);
}
const Ss = (() => {
  const n = 11102230246251565e-32;
  return ht(3 * n / (1 - 3 * n));
})(), yt = {
  add: (n, t) => [It(n[0] + t[0]), ht(n[1] + t[1])],
  sub: (n, t) => [It(n[0] - t[1]), ht(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [It(Math.min(...e)), ht(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (n) => n[0] <= 0 && n[1] >= 0 ? 0 : Math.min(Math.abs(n[0]), Math.abs(n[1])),
  absHi: (n) => Math.max(Math.abs(n[0]), Math.abs(n[1])),
  has0: (n) => n[0] <= 0 && n[1] >= 0
};
function vn(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ht(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function qe(n, t, e, s) {
  const r = ht(e + s);
  return [It(It(n - t) - r), ht(ht(n - t) + r)];
}
function Eo(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const h = vn(c[f]);
      r = ht(r + (Number.isFinite(h) ? h : 1 / 0));
    }
  const o = It(1 - ht(4 * t * Ss)), i = ht(ht(s + r) / o), a = ht(ht(t * Ss) * i);
  return {
    e: n.map((c) => [
      ht(vn(c[0]) + a),
      ht(vn(c[1]) + a)
    ]),
    Cplus: i
  };
}
function _o(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function Es(n, t = 2) {
  const { e } = Eo(n, t), s = n.length - 1, r = [0], o = [0];
  let i = !0;
  for (let g = 1; g <= s; g++) {
    const p = qe(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), k = qe(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), M = yt.absLo(p), b = yt.absHi(p), y = yt.absLo(k), m = yt.absHi(k), w = Math.max(0, It(Math.sqrt(It(It(M * M) + It(y * y))))), v = ht(Math.sqrt(ht(ht(b * b) + ht(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (i = !1), r.push(w), o.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(It(a[g - 1] + r[g])), c.push(ht(c[g - 1] + o[g]));
  const f = new Array(s + 1).fill(0), h = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = It(f[g + 1] + r[g + 1]), h[g] = ht(h[g + 1] + o[g + 1]);
  const l = _o(n), d = [], u = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), u.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), u.push(0);
      continue;
    }
    const p = Math.max(0, It(a[g] / ht(a[g] + h[g]))), k = Math.min(1, ht(c[g] / It(c[g] + f[g])));
    d.push([p, k]), u.push(ht(Math.max(Math.abs(l[g] - p), Math.abs(l[g] - k))));
  }
  for (let g = 1; g <= s; g++) l[g] > l[g - 1] || (i = !1);
  return { I: d, E: u, r: l, e, ok: i };
}
const De = (n, t) => [
  yt.sub(yt.mul(n[0], t[0]), yt.mul(n[1], t[1])),
  yt.add(yt.mul(n[0], t[1]), yt.mul(n[1], t[0]))
], _s = (n) => [n[0], [-n[1][1], -n[1][0]]];
function Ao(n, t, e, s) {
  const r = n.length - 1, o = (d, u, g, p) => [
    qe(d[g][0], d[p][0], u[g][0], u[p][0]),
    qe(d[g][1], d[p][1], u[g][1], u[p][1])
  ];
  let i = 0, a = -1;
  for (let d = 1; d <= r; d++) {
    const u = Math.hypot(n[d][0] - n[0][0], n[d][1] - n[0][1]);
    u > a && (a = u, i = d);
  }
  if (!(a > 0)) return !1;
  const c = o(n, e, i, 0), f = o(t, s, i, 0);
  if (yt.has0(c[0]) && yt.has0(c[1])) return !1;
  let h = !0, l = !0;
  for (let d = 1; d <= r; d++) {
    const u = o(t, s, d, 0), g = o(n, e, d, 0), p = De(u, c), k = De(g, f);
    yt.has0(yt.sub(p[0], k[0])) && yt.has0(yt.sub(p[1], k[1])) || (h = !1);
    const M = De(u, _s(c)), b = De(_s(g), f);
    if (yt.has0(yt.sub(M[0], b[0])) && yt.has0(yt.sub(M[1], b[1])) || (l = !1), !h && !l) return !1;
  }
  return h || l;
}
function Io(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const o = Es(n), i = Es(t);
  if (!o.ok || !i.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(o.r[g] - i.r[g]) <= e || (a = !1), c = Math.max(c, o.E[g]), f = Math.max(f, i.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const h = [0];
  for (let g = 1; g <= r; g++) {
    if (o.I[g][1] < i.I[g][0] || i.I[g][1] < o.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ht(o.E[g] + i.E[g]), s);
    h.push(p);
    const k = ht(Math.abs(o.r[g] - i.r[g]));
    if (!(k <= e || k <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!Ao(n, t, o.e, i.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const l = ht(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(o.I[g][1], i.I[g][1]), k = Math.min(o.I[g + 1][0], i.I[g + 1][0]);
    d = Math.min(d, It(k - p));
  }
  const u = Math.max(e, Math.min(l, s));
  if (!(d > ht(u + l))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(o.r[g] - i.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: h };
}
const No = 256 * Number.EPSILON, ir = 4, Fo = 1e-9;
function Oo(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function To(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function Bo(n, t, e = ir) {
  const s = (o) => {
    let i = 0;
    for (let c = 1; c < o.length; c++)
      i += Math.sqrt(
        Math.pow(o[c][0] - o[c - 1][0], 2) + Math.pow(o[c][1] - o[c - 1][1], 2)
      );
    const a = Oo(To(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, r = No + e * (s(n) + s(t));
  return Math.min(r, Fo);
}
function Ro(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), o = new Int32Array(t.length).fill(-1), i = n.length - 2, a = t.length - 2;
  if (i < 1 || a < 1) return { illstToMerc: r, mercToIllst: o };
  const c = (v, S) => Math.abs(t[S + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === S && s[v] === !0;
  let f = i, h = -1, l = a, d = -1;
  for (let v = 0; v < i; v++)
    for (let S = 0; S < a; S++)
      c(v, S) && (f = Math.min(f, v), h = Math.max(h, v), l = Math.min(l, S), d = Math.max(d, S));
  if (h < 0) return { illstToMerc: r, mercToIllst: o };
  const u = h - f + 1, g = d - l + 1, p = g + 1, k = new Int32Array((u + 1) * p), M = new Float64Array((u + 1) * p), b = new Uint8Array((u + 1) * p), y = (v, S, E, x) => v > E || v === E && S < x;
  for (let v = 1; v <= u; v++)
    for (let S = 1; S <= g; S++) {
      const E = v * p + S, x = E - p, A = E - 1;
      let F = k[x], P = M[x], U = 0;
      y(k[A], M[A], F, P) && (F = k[A], P = M[A], U = 1);
      const I = f + v - 1, O = l + S - 1;
      if (c(I, O)) {
        const N = x - 1, T = k[N] + 1, D = M[N] + Math.abs(t[O + 1][3] - n[I + 1][3]);
        y(T, D, F, P) && (F = T, P = D, U = 2);
      }
      k[E] = F, M[E] = P, b[E] = U;
    }
  let m = u, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const S = f + m - 1 + 1, E = l + w - 1 + 1;
      r[S] = E, o[E] = S, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: o };
}
function or(n, t, e, s = ir) {
  const r = An(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const o = Bo(n, t, s);
  let i;
  e === "perPoint" && Io(n, t, o).ok && (i = n.map(() => !0));
  const a = [n, t].map((u) => {
    const g = u.map((k, M, b) => {
      if (M === 0) return 0;
      const y = b[M - 1];
      return Math.sqrt(
        Math.pow(k[0] - y[0], 2) + Math.pow(k[1] - y[1], 2)
      );
    }), p = g.reduce((k, M, b) => b === 0 ? [0] : (k.push(k[b - 1] + M), k), []);
    return p.map((k, M, b) => {
      const y = k / b[b.length - 1];
      return [u[M], g[M], p[M], y];
    });
  }), { illstToMerc: c, mercToIllst: f } = Ro(a[0], a[1], o, i), h = [c, f], l = (u, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - u) <= o) return !0;
    return !1;
  }, d = [];
  return a.forEach((u, g) => {
    const p = a[g ? 0 : 1];
    u.forEach((k, M) => {
      if (M === 0 || M === u.length - 1) return;
      const b = k[0], y = k[3], m = h[g][M];
      if (m >= 0) {
        g === 0 && d.push([b, p[m][0], y]);
        return;
      }
      if (!l(y, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], S = p[w + 1], E = v[3], x = S[3];
          if (E < y && x > y) {
            const A = (y - E) / (x - E), F = [
              (S[0][0] - v[0][0]) * A + v[0][0],
              (S[0][1] - v[0][1]) * A + v[0][1]
            ];
            d.push(
              g === 0 ? [b, F, y] : [F, b, y]
            );
            return;
          }
        }
    });
  }), d.sort((u, g) => u[2] - g[2]);
}
const ar = /* @__PURE__ */ new WeakSet();
function Po(n) {
  ar.add(n);
}
function cr(n) {
  return n !== void 0 && ar.has(n);
}
const Do = 5e-3, Co = 0.999, As = 1e-9, Lo = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Is(n, t) {
  const e = Xe(n, t), s = Lo(n, t) - e * 10;
  return s < As ? [e, (e + 35) % 36] : s > 10 - As ? [e, (e + 1) % 36] : [e];
}
function Ns(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], o = n[(s + 1) % n.length], i = Math.sign(ct(r[0], r[1], o[0], o[1], t[0], t[1]));
    if (i === 0) return !1;
    if (e === 0) e = i;
    else if (i !== e) return !1;
  }
  return e !== 0;
}
class Fn {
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
    const { mesh: e } = t, s = (h) => e.vertices.get(h);
    this.ring = t.ring.map((h) => s(h).bakw);
    const r = [...t.gcps, ...t.nodeOrder()], o = new Set(t.supplements.map(({ vertex: h }) => h));
    for (const h of r)
      o.has(h) || (this.sum[0] += s(h).forw[0], this.sum[1] += s(h).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const i = (h) => {
      const l = re(r.map((d) => s(d)[h]));
      for (const [d, u] of l)
        this.hullVertices.add(r[d]), this.hullVertices.add(r[u]);
      return l.map(([d]) => s(r[d])[h]);
    };
    this.hull = { forw: i("forw"), bakw: i("bakw") };
    const a = t.gcps.map((h) => s(h).forw[0]), c = t.gcps.map((h) => s(h).forw[1]);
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
    for (const h of r) {
      const { forw: l } = s(h), d = this.forwDistance(l);
      if (d !== 0)
        for (const u of Is(l, this.centroid.forw))
          d > this.binMax[u] && (this.binMax[u] = d, f[u] = h);
    }
    for (const h of f)
      h !== void 0 && this.binHolders.add(h);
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
    return e.every((r) => s.has(r)) ? new Fn(t) : null;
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
      const a = this.ring[i], c = this.ring[(i + 1) % this.ring.length], f = c[0] - a[0], h = c[1] - a[1], l = f * r - h * s;
      if (l === 0) continue;
      const d = (f * (a[1] - e[1]) - h * (a[0] - e[0])) / l, u = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / l;
      d > 0 && u >= 0 && u <= 1 && (o = Math.min(o, 1 / d));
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
        const f = c.vertex, { forw: h, bakw: l } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < Co) || c.gcp && (h[0] === s.minx || h[0] === s.maxx || h[1] === s.miny || h[1] === s.maxy))
          return;
        c.counted && (r -= h[0], o -= h[1], i--);
      }
      if (c.to) {
        const { forw: f, bakw: h } = c.to;
        if (!Ns(this.hull.forw, f) || !Ns(this.hull.bakw, h) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of Is(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(h) < 1)) return;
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
const Fs = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Vo = 1024 * 2 ** -51, $o = 1024 * Number.EPSILON;
function Xo(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= Vo + $o * Math.max(Math.abs(n), Math.abs(t));
}
class zo {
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
    return this.bandStats === void 0 && (this.bandStats = Fn.of(this)), this.bandStats;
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
      const [o, i] = zs(e, r);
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
        Xo(a, i[c]) || s++;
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
    const { mesh: t, context: e } = this, s = (h) => t.vertices.get(h), r = (h) => [
      pt(s(h).forw),
      pt(s(h).bakw)
    ], o = this.indexTable(), i = {};
    i.version = e.version, i.points = this.gcps.map(r), i.weight_buffer = {};
    const a = this.ring.map(r);
    if (e.outer?.outerTransform === "worldFile")
      i.outerTransform = "worldFile", i.worldFile = e.outer.worldFile, i.vertices_points = a;
    else {
      const h = this.centroid;
      i.centroid_point = [
        pt(h.forw),
        pt(h.bakw)
      ], i.vertices_params = this.verticesParams(), i.vertices_points = a;
    }
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return i.strict_status = f, i.tins_points = [
      [...t.triangles.values()].map(
        (h) => h.map((l) => o.get(l))
      )
    ], !c && f === "strict_error" && e.kinks_points && (i.kinks_points = e.kinks_points), i.yaxisMode = e.yaxisMode, i.vertexMode = e.vertexMode, i.strictMode = e.strictMode, e.bounds ? (i.bounds = e.bounds, i.boundsPolygon = e.boundsPolygon, e.hasXy && (i.xy = e.xy), e.hasWh && (i.wh = e.wh)) : i.wh = e.wh, i.edges = this.edges.map(
      (h) => [
        h.forwNodes.map(pt),
        h.bakwNodes.map(pt),
        [o.get(h.start), o.get(h.end)]
      ]
    ), i.edgeNodes = this.nodeOrder().map(r), this.supplements.length > 0 && (i.supplementPairs = this.supplements.map((h) => ({
      node: Number(o.get(h.vertex).slice(1)),
      kind: h.kind,
      edge: h.edge.map((l) => o.get(l)),
      ...h.anchor === void 0 ? {} : { anchor: o.get(h.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (i.outerTransform = "extrapolate"), i;
  }
}
function Os(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, o = n.points, i = n.edgeNodes ?? [], a = n.vertices_points ?? [], c = o.length, f = (w) => {
    if (typeof w == "number") return o[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? i[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let h = 0, l = 0;
  for (const w of n.tins_points[0]) {
    const [v, S, E] = w.map(f);
    if (!v || !S || !E) return { reason: "inconsistent" };
    const x = Fs(v[0], S[0], E[0]);
    l += x, h += x * Fs(v[1], S[1], E[1]);
  }
  if ((h < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new Ke(r, l < 0 ? -1 : 1), u = new zo(d, {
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
    u.gcps.push(x), u.pointVertex.set(E, x), g.set(S, x);
  });
  const p = n.edges ?? [];
  if (u.edges = p.map(
    ([w, v, [S, E]], x) => ({
      id: e.edges?.[x] ?? x,
      start: g.get(S),
      end: g.get(E),
      forwNodes: w.map(pt),
      bakwNodes: v.map(pt),
      nodes: []
    })
  ), u.edges.some(({ start: w, end: v }) => w === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const k = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= c ? k.has(v - c) || k.set(v - c, w) : w++;
    if (w !== u.edges.length) return { reason: "inconsistent" };
  }
  i.forEach(([w, v], S) => {
    const E = k.get(S);
    let x;
    if (E !== void 0) {
      const A = u.edges[E];
      x = d.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        w,
        v,
        [Ue(A.id)]
      ), A.nodes.push(x);
    } else
      x = d.addVertex(
        { kind: "supplement", key: `s${u.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${S}`, x);
  });
  for (const w of u.edges) {
    const v = Ue(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], S) => {
    const E = d.addVertex({ kind: "boundary", order: S }, w, v, [
      fe
    ]);
    u.ring.push(E), g.set(`b${S}`, E);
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
    u.supplements.push({
      vertex: g.get(`e${w}`),
      kind: v.kind,
      edge: S,
      ...v.anchor === void 0 ? {} : { anchor: g.get(v.anchor) }
    });
  }
  if (n.centroid_point)
    u.centroid = {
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
  const y = [...u.gcps, ...u.nodeOrder()], m = re(
    y.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(y[w], y[v]) && d.setFlag(y[w], y[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: u };
}
const Uo = 3, mt = (n) => ({ ok: !1, reason: n }), fr = { overlap: 0, forbidden: 0, polish: 0 }, Ts = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), Ye = (n, t) => n[0] === t[0] && n[1] === t[1];
function He(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const c = n.positive(a);
    return c !== void 0 && c.every((f, h) => Ts(s(f), s(c[(h + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const c = n.positive(i);
    if (!c) break;
    let f, h = !1;
    for (let l = 0; l < 3 && f === void 0; l++) {
      const d = c[l], u = c[(l + 1) % 3];
      Ts(s(d), s(u), t) >= 0 || (h = !0, f = n.byEdge.get(at(d, u)).find((g) => g !== i));
    }
    if (!h) return { triangle: i, path: o };
    if (f === void 0) break;
    i = f, o.push(i);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function lr(n, t, e) {
  const s = (i) => n.vertices.get(i).forw, r = /* @__PURE__ */ new Set([e]), o = [e];
  for (let i = 0; i < o.length; i++) {
    const a = n.triangles.get(o[i]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (zt | Pt)))
        for (const h of n.byEdge.get(f)) {
          if (r.has(h)) continue;
          const l = n.positive(h);
          if (!l) continue;
          const [d, u, g] = l.map(s);
          Ge(
            d[0],
            d[1],
            u[0],
            u[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * tr > 0 && (r.add(h), o.push(h));
        }
    }
  }
  return r;
}
function Bs(n, t, e, s) {
  const r = He(n, t, s);
  if (!r) return;
  const o = (f) => n.vertices.get(f).forw, i = (f) => {
    const h = n.triangles.get(f);
    for (let l = 0; l < 3; l++) {
      const d = o(h[l]), u = o(h[(l + 1) % 3]);
      if (Ve(t[0], t[1], e[0], e[1], d[0], d[1], u[0], u[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const h = n.triangles.get(c[f]);
    for (let l = 0; l < 3; l++)
      for (const d of n.byEdge.get(at(h[l], h[(l + 1) % 3])))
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
  for (let i = 0; i <= Uo; i++) {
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
  const { mesh: r } = n, o = (m) => e && m === e.vertex ? e : r.vertices.get(m), i = /* @__PURE__ */ new Set(), a = [], c = [], f = [], h = r.triangles.keys().next().value;
  if (h === void 0) return mt("unsupported");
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
        for (const S of lr(r, e.forw, v.triangle)) i.add(S);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, S = Bs(r, r.vertices.get(v).forw, e.forw, h);
      if (!S) return mt("pointOutside");
      for (const E of S) i.add(E);
    }
  }
  const l = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const F = [w.start, ...w.nodes, w.end];
      for (let P = 0; P + 1 < F.length; P++) f.push([F[P], F[P + 1]]);
      if (w.nodes.length === 0)
        for (const P of r.byEdge.get(at(w.start, w.end)) ?? []) i.add(P);
      for (const P of w.nodes) {
        for (const U of r.byVertex.get(P)) i.add(U);
        c.push(P), a.push({ vertex: P, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = o(w.start), S = o(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, x = E ? or(
      [v.forw, ...m.forwNodes, S.forw],
      [v.bakw, ...m.bakwNodes, S.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      cr(n) ? "legacy" : "perPoint"
    ).map(([F, P]) => [F, P]) : [];
    if (E && x.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), l.push({ spec: m, nodes: x });
    for (const [F, P] of x)
      a.push({ to: { forw: F, bakw: P }, gcp: !1, counted: !0 });
    const A = [v.forw, ...x.map(([F]) => F), S.forw];
    for (let F = 0; F + 1 < A.length; F++) {
      const P = Bs(r, A[F], A[F + 1], h);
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
  const u = c.map((m) => r.vertices.get(m).ref), g = [], p = [], k = [], M = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of l) {
    const { edge: v } = m, S = Ue(v.id);
    if (m.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: F } = r.vertices.get(A);
        F.includes(S) || (F.push(S), k.push({ vertex: A, group: S }));
      }
    const E = w.map(
      ([A, F], P) => r.addVertex({ kind: "edgeNode", edge: v.id, order: P }, A, F, [S])
    );
    g.push(...E), M.set(m, E);
    const x = [v.start, ...E, v.end];
    for (let A = 0; A + 1 < x.length; A++)
      p.push([x[A], x[A + 1], zt]);
  }
  const b = {
    added: g,
    removed: u,
    moved: e ? [e.vertex] : []
  };
  let y;
  if (i.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      y = mt("constraint");
    else {
      for (const [m, w] of f) r.clearFlag(m, w, zt);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, y = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: fr, vertices: b };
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
function qo(n, t, e, s) {
  const { mesh: r } = n, o = n.pointVertex.get(t);
  if (o === void 0) return mt("unknownPoint");
  const i = r.vertices.get(o), a = pt(e.forw ?? i.forw), c = pt(e.bakw ?? i.bakw), h = n.edges.filter(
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
  if (h.length === 0 && Ye(a, i.forw)) {
    const l = Je(
      n,
      [{ vertex: o, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      s
    );
    if (!l) return mt("unsupported");
    const d = r.star(o);
    if (d.size === 0) return mt("unsupported");
    const u = (p) => p === o ? { ...i, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [k, M, b] = r.triangles.get(p);
      return r.okNew(k, M, b, u);
    }))
      return r.relocate(o, a, c), l(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: fr,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return Ze(n, h, { vertex: o, forw: a, bakw: c }, s);
}
function Yo(n, t, e, s, r, o) {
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
  if (i.triangles.get(f.triangle).some((u) => Ye(i.vertices.get(u).forw, e)))
    return mt("duplicate");
  const l = i.addVertex({ kind: "gcp", id: t }, e, s), d = Qe(
    i,
    lr(i, e, f.triangle),
    { add: [l] },
    { added: [l], removed: [], moved: [] }
  );
  return d.ok ? (c(), n.gcps.splice(r ?? n.gcps.length, 0, l), n.pointVertex.set(t, l), d) : (i.dropVertex(l), d);
}
function jo(n, t, e) {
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
function Go(n, t) {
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
function Wo(n, t, e, s, r = [], o = [], i, a) {
  if (n.edges.some((d) => d.id === t)) return mt("idInUse");
  const c = n.pointVertex.get(e), f = n.pointVertex.get(s);
  if (c === void 0 || f === void 0 || c === f)
    return mt("unknownPoint");
  const h = {
    id: t,
    start: c,
    end: f,
    forwNodes: r.map(pt),
    bakwNodes: o.map(pt),
    nodes: []
  }, l = Ze(
    n,
    [{ edge: h, fresh: !0, drop: !1, forwNodes: r, bakwNodes: o }],
    void 0,
    a
  );
  return l.ok && n.edges.splice(i ?? n.edges.length, 0, h), l;
}
function Ko(n, t, e) {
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
function Ho(n, t, e, s, r) {
  const o = n.edges.find((i) => i.id === t);
  return o ? Ze(
    n,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function Jo(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (L) => e.vertices.get(L), o = new Set(n.supplements.map(({ vertex: L }) => L)), i = [...n.gcps, ...n.nodeOrder()], a = i.filter((L) => !o.has(L));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const L of a)
    c += r(L).forw[0], f += r(L).forw[1];
  const h = [c / a.length, f / a.length], l = e.triangles.keys().next().value, d = l === void 0 ? void 0 : He(e, h, l);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [u, g, p] = e.triangles.get(d.triangle).map(r), k = (g.forw[0] - u.forw[0]) * (p.forw[1] - u.forw[1]) - (p.forw[0] - u.forw[0]) * (g.forw[1] - u.forw[1]);
  if (k === 0) return { ok: !1, reason: "bandFailed" };
  const M = ((h[0] - u.forw[0]) * (p.forw[1] - u.forw[1]) - (p.forw[0] - u.forw[0]) * (h[1] - u.forw[1])) / k, b = ((g.forw[0] - u.forw[0]) * (h[1] - u.forw[1]) - (h[0] - u.forw[0]) * (g.forw[1] - u.forw[1])) / k, y = {
    forw: h,
    bakw: [
      u.bakw[0] + M * (g.bakw[0] - u.bakw[0]) + b * (p.bakw[0] - u.bakw[0]),
      u.bakw[1] + M * (g.bakw[1] - u.bakw[1]) + b * (p.bakw[1] - u.bakw[1])
    ]
  }, m = n.centroid?.forw ?? h, w = {};
  for (const L of ["forw", "bakw"])
    for (const [z] of re(a.map((X) => r(X)[L]))) {
      const X = r(a[z]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = n.gcps.map((L) => r(L).forw[0]), S = n.gcps.map((L) => r(L).forw[1]), E = Math.min(...v), x = Math.max(...v), A = Math.min(...S), F = Math.max(...S), P = {
    convexBuf: w,
    centroid: y,
    allGcps: i.map((L) => ({ forw: r(L).forw, bakw: r(L).bakw })),
    minx: E,
    maxx: x,
    miny: A,
    maxy: F
  }, U = s ? (L) => Ks(L, s) : t === "birdeye" ? Ws : Gs, I = new Set(n.ring.map((L) => Xe(r(L).forw, m))), O = /* @__PURE__ */ new Set();
  for (let L = 0; L < 36; L++) I.has(L) || O.add(L);
  const N = n.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && n.ring.length < 36 ? { skipBins: O } : void 0, T = N ? [N, void 0] : [void 0], D = re(i.map((L) => r(L).forw)), C = n.ring.map((L) => r(L).ref), _ = x - E, B = F - A;
  let V = "bandFailed";
  for (const L of T) for (const z of In) {
    const X = U(
      {
        ...P,
        ...L ? { ring: L } : {},
        minx: E - z * _,
        maxx: x + z * _,
        miny: A - z * B,
        maxy: F + z * B
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: K }) => K.every(Number.isFinite)) || !s && (!le(X.map((K) => K.forw), y.forw, -1) || !le(X.map((K) => K.bakw), y.bakw, 1)))
      continue;
    const j = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: n.ring }, q = er(j, { vertices: X, hull: D });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      V = "bandFailed";
      continue;
    }
    return n.ring = j.ring, s || (n.centroid = y), n.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: C,
      addedVertices: j.ring,
      margin: z
    };
  }
  return { ok: !1, reason: V };
}
const je = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Qo(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), o = n.edges.map(
    ([u, g, [p, k]]) => ({ forwNodes: u, bakwNodes: g, start: n.pointIds[p], end: n.pointIds[k] })
  ), i = n.edgeIds.slice(), a = (u) => {
    const g = r.indexOf(u);
    if (g === -1) throw new Error(`applyEdits: 対応点 ${u} がありません`);
    return g;
  }, c = (u) => {
    const g = i.indexOf(u);
    if (g === -1) throw new Error(`applyEdits: 必須エッジ ${u} がありません`);
    return g;
  }, f = (u, g) => {
    if (u === void 0) return g;
    if (!Number.isInteger(u) || u < 0 || u > g)
      throw new Error(`applyEdits: position ${u} が範囲の外です`);
    return u;
  }, h = (...u) => {
    for (const g of u)
      if (!be(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, l = (u, g) => {
    const p = An(u.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const u of t)
    switch (u.type) {
      case "addPoint": {
        if (!Number.isInteger(u.id) || r.includes(u.id))
          throw new Error(`applyEdits: 対応点の id ${u.id} は使えません`);
        h(u.forw, u.bakw);
        const g = f(u.position, s.length);
        s.splice(g, 0, [u.forw, je(u.bakw, e)]), r.splice(g, 0, u.id);
        break;
      }
      case "removePoint": {
        const g = a(u.id);
        if (o.some((p) => p.start === u.id || p.end === u.id))
          throw new Error(`applyEdits: 対応点 ${u.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        s.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(u.id);
        u.forw && h(u.forw), u.bakw && h(u.bakw), s[g] = [
          u.forw ?? s[g][0],
          u.bakw ? je(u.bakw, e) : s[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(u.id) || i.includes(u.id))
          throw new Error(`applyEdits: 必須エッジの id ${u.id} は使えません`);
        if (a(u.start), a(u.end), u.start === u.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        l(u.forwNodes, u.bakwNodes), h(...u.forwNodes, ...u.bakwNodes);
        const g = f(u.position, o.length);
        o.splice(g, 0, { forwNodes: u.forwNodes, bakwNodes: u.bakwNodes, start: u.start, end: u.end }), i.splice(g, 0, u.id);
        break;
      }
      case "removeEdge": {
        const g = c(u.id);
        o.splice(g, 1), i.splice(g, 1);
        break;
      }
      case "replaceEdgeNodes": {
        const g = c(u.id);
        l(u.forwNodes, u.bakwNodes), h(...u.forwNodes, ...u.bakwNodes), o[g] = { ...o[g], forwNodes: u.forwNodes, bakwNodes: u.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${u.type} は扱えません`);
    }
  const d = new Map(r.map((u, g) => [u, g]));
  return {
    points: s,
    pointIds: r,
    edges: o.map((u) => [
      u.forwNodes,
      u.bakwNodes,
      [d.get(u.start), d.get(u.end)]
    ]),
    edgeIds: i
  };
}
const Rs = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Ps(n, t, e, s, r = !1) {
  const { mesh: o } = n, i = [...o.bad].sort((x, A) => x - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), h = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = (x, A) => {
    switch (x.type) {
      case "addPoint":
        return Yo(n, x.id, x.forw, je(x.bakw, e), x.position, A);
      case "removePoint":
        return jo(n, x.id, A);
      case "movePoint":
        return qo(
          n,
          x.id,
          { forw: x.forw, bakw: x.bakw ? je(x.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return Wo(n, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, A);
      case "removeEdge":
        return Ko(n, x.id, A);
      case "replaceEdgeNodes":
        return Ho(n, x.id, x.forwNodes, x.bakwNodes, A);
    }
  };
  let g = r && s !== void 0, p = !1;
  const k = (x) => {
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.vertices.removed) h.set(f(A), A);
    for (const A of x.vertices.added) l.add(A);
    for (const A of x.vertices.moved) d.add(A);
  };
  for (const x of t) {
    let A = u(x);
    if (!A.ok && A.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (x.type === "removePoint")
        for (const F of Go(n, x.id)) {
          if (!F.ok) return { ok: !1, reason: Rs(F.reason) };
          k(F), p = !0, g = !0;
        }
      A = u(x, { force: !0 }), A.ok && (g = !0);
    }
    if (!A.ok) return { ok: !1, reason: Rs(A.reason) };
    k(A);
  }
  if (g) {
    const x = Jo(n, s.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.removedVertices) h.set(f(A), A);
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
    const F = f(A.ref), P = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    h.delete(F) ? M.set(F, P) : b.push(P);
  }
  const y = /* @__PURE__ */ new Set();
  for (const x of h.keys())
    M.has(x) && y.add(x);
  for (const x of y) h.delete(x);
  let m;
  const w = (x) => {
    m = m ? [Math.min(m[0], x[0]), Math.min(m[1], x[1]), Math.max(m[2], x[0]), Math.max(m[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const A = o.triangles.get(x);
    if (!A) continue;
    const F = A.map((P) => {
      const U = o.vertices.get(P);
      return w(U.forw), U.ref;
    });
    v.push({ id: x, vertices: F });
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
      ...h.size > 0 ? { removedVertices: [...h.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: S } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Ds = 2.00704, Cs = 3.00001, Zo = 12, ta = 4, Ls = 1, Vs = 4, ea = 8, na = 24;
function sa(n) {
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
const $s = /* @__PURE__ */ Symbol("supplement pairs out of budget"), ra = 32, Xs = 1e-6, ia = 24;
class ot extends Bn {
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
    const s = this.yaxisMode === ot.YAXIS_FOLLOW, r = Qo(this.currentInputs(), t, s);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => hn(c[0], a)))
        o = "unsupported";
      else {
        const c = Ps(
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
    if (super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || ot.VERTEX_PLAIN), this.strictMode = t.strictMode || ot.MODE_AUTO, this.yaxisMode = t.yaxisMode || ot.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, this.useSupplementPairs = t.supplementPairs ?? !0, this.incremental = t.incremental ?? !1, this.incrementalRebuild = t.incrementalRebuild ?? !0, this.incrementalBand = t.incrementalBand ?? !1, t.outerTransform === "worldFile") {
      if (this.useV2Algorithm) throw new Error("V2 では world file 外周を使えません");
      if (!t.worldFile) throw new Error("worldFile が必要です");
      ur(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Ds : Cs;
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
    this.syncFromMesh(), this.edges = Rn(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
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
    i.push(t[0]), this.boundsPolygon = ke([i]), this.xy = [e, r], this.wh = [s - e, o - r], this.vertexMode = ot.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Ds : Cs, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    }), this.strict_status === ot.STATUS_LOOSE ? (t.tins_points[1] = [], this.tins.bakw.features.map((e) => {
      t.tins_points[1].push(
        ["a", "b", "c"].map(
          (s) => e.properties[s].index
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
    const s = (u) => (u !== "disabled" && (this.originIncremental = !1, this.strict_status === ot.STATUS_STRICT && (this.strict_status = u === "notStrict" || u === "boundary" ? ot.STATUS_ERROR : void 0)), { ok: !1, reason: u });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, s("inconsistent");
    }
    if (!this.incremental) return s("disabled");
    const r = this.yaxisMode === ot.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], k) => {
      const [M, b] = this.points[k];
      return g[0] === M[0] && g[1] === M[1] && p[0] === b[0] && (r ? -1 * p[1] : p[1]) === b[1];
    })) || e?.edges && JSON.stringify(Rn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const o = this.edgeNodes ?? [], i = (u) => {
      const g = u.edgeNodes;
      return g.length + this.supplementRecords.length === o.length && g.every((k, M) => k.every((b, y) => b[0] === o[M][y][0] && b[1] === o[M][y][1])) ? u.edges : void 0;
    };
    let a, c = !1;
    try {
      if (a = i(this.buildPointsSet("perPoint")), !a) {
        const u = this.buildPointsSet("legacy");
        a = i(u), c = a !== void 0;
      }
    } catch {
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const f = Os(t, a);
    if (!("model" in f)) return s(f.reason);
    const { model: h } = f, l = h.mesh.audit();
    if (l.nonManifoldEdges > 0 || l.orphanVertices > 0 || !l.indexMatches) return s("inconsistent");
    if (l.bad.length > 0 || l.forwFolds > 0) return s("notStrict");
    if (!l.boundarySimple) return s("boundary");
    if (l.missingRequired > 0) return s("requiredEdge");
    if (l.forbiddenBoundary > 0) return s("forbidden");
    const d = t.vertices_params;
    return h.verticesParamsMismatch(d) > 0 ? s("verticesParams") : h.worldFileMismatches() > 0 ? s("inconsistent") : (this.mesh = h, this.meshFailure = void 0, c && Po(h), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Ps(this.mesh, [], this.yaxisMode === ot.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    const i = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Bn();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(i)));
      let c = 0, f = 0;
      const h = i.yaxisMode === ot.YAXIS_FOLLOW;
      for (const [l, d] of i.points) {
        const u = h ? [d[0], -1 * d[1]] : d, g = a.transform(l, !1), p = a.transform(u, !0);
        c = Math.max(c, g ? Math.hypot(g[0] - u[0], g[1] - u[1]) : 1 / 0), f = Math.max(f, p ? Math.hypot(p[0] - l[0], p[1] - l[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: c, backward: f };
    } catch {
    }
    for (const c of ["forw", "bakw"]) {
      const f = [...r.triangles.values()].map((h) => {
        const l = h.map((d) => r.vertices.get(d)[c]);
        return [...l, l[0]];
      });
      e.sweepKinks += Le(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Xs && e.gcpRoundTrip.backward <= Xs || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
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
  calculateStrictTin(t = ls) {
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
      Qs(e, { forw: r, bakw: i });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    no(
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
    e[0].length === 0 && e[1].length === 0 ? (this.strict_status = ot.STATUS_STRICT, delete this.kinks) : (this.strict_status = ot.STATUS_ERROR, this.kinks = {
      forw: xt(e[0]),
      bakw: xt(e[1])
    });
  }
  /**
   * 点群セットを生成します。
   * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   *
   * 中継点の突き合わせは、この網が旧方式でしか再現できない（`restoreMesh` で旧方式だけが一致した）と
   * 覚えている間は旧方式、それ以外は新方式（既定）を使う。
   */
  generatePointsSet() {
    const t = this.buildPointsSet(cr(this.mesh) ? "legacy" : "perPoint");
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
      oa(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], h = Vt(c, f, a);
      e.forw.push(h), e.bakw.push(te(h));
    }
    const s = [], r = [];
    let o = 0;
    const i = this.edges ?? [];
    for (let a = 0; a < i.length; a++)
      ca(i[a][2], this.points.length, a), aa(i[a], a);
    for (let a = 0; a < i.length; a++) {
      const c = i[a][2], f = Object.assign([], i[a][0]), h = Object.assign([], i[a][1]);
      if (f.length === 0 && h.length === 0) {
        s.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), h.unshift(this.points[c[0]][1]), h.push(this.points[c[1]][1]), or(f, h, t).forEach((l, d, u) => {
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
        ]), d === u.length - 1 && s.push([e.forw.length - 1, c[1]]);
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
    if (!this.points.reduce((c, f) => c && (o ? hn(f[0], o) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= s && f[0][1] <= r), !0))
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
    if (this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.rebuildAll(), this.incremental) {
      const t = Os(this.getCompiled(), this.pointsSet.edges, {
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
    const e = !this.useV2Algorithm, s = this.requestedWorldFile;
    if (s && !e) throw new Error("V2 では world file 外周を使えません");
    let r, o, i, a, c;
    if (e) {
      if (this.bounds) {
        const _ = this.boundsPolygon;
        if (!_) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (V) => hn(V[0], _)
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
    }, h = Te(
      f.forw,
      r.edges,
      "target"
    ), l = Te(
      f.bakw,
      r.edges,
      "target"
    );
    if (h.features.length === 0 || l.features.length === 0)
      throw "TOO LINEAR1";
    const d = zr(f.forw), u = Qn(f.forw);
    if (!u) throw "TOO LINEAR2";
    const g = {}, p = u.geometry.coordinates[0];
    let k;
    try {
      k = p.map((_) => ({
        forw: _,
        bakw: en(se(_), h)
      })), k.forEach((_) => {
        g[`${_.forw[0]}:${_.forw[1]}`] = _;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const M = Qn(f.bakw);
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
      bakw: en(d, h)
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
    }, S = t === ot.MODE_STRICT || t === ot.MODE_AUTO, E = (_, B, V) => {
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
        for (let st = 0; st < ta && !(q() + B >= Vs * B); st++) {
          const R = W.boundary.vertices.map(({ forw: nt }) => nt), $ = H.size;
          for (const nt of Si(this.tins.forw)) {
            if (K(nt, R)) continue;
            const it = Xe(nt, y.forw);
            for (let ut = -Ls; ut <= Ls; ut++) H.add((it + ut + 36) % 36);
          }
          if (H.size === $ || H.size >= na) break;
          const Y = J({ skipBins: new Set(H) });
          if (!Y.built.boundary)
            return z(X), { result: _ };
          if (Y.strict) {
            let nt = { result: Y.built, state: L() };
            for (const it of sa(H)) {
              if (!it.some((Ht) => tt.has(Ht))) continue;
              if (q() >= ea * B) break;
              const ut = new Set([...H].filter((Ht) => !it.includes(Ht))), Tt = J({ skipBins: ut });
              if (Tt.strict) {
                for (const Ht of it) H.delete(Ht);
                nt = { result: Tt.built, state: L() };
              }
            }
            return z(nt.state), { result: nt.result, kind: "thinned" };
          }
          W = Y.built;
        }
        if (q() < Vs * B) {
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
    let F;
    const P = r.forw.length, U = (_, B, V, L, z) => {
      const X = _ ? { ...v, ring: _ } : v, j = i - o, q = c - a, K = re(r.forw.map(({ geometry: R }) => R.coordinates)), J = K.filter((R) => !B.has(ge(R))), H = r.forw.slice(P).map((R) => ({
        index: R.properties.target.index,
        forw: R.geometry.coordinates,
        bakw: R.properties.target.geom
      }));
      let Q;
      for (const R of In) {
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
          if (Y.length < 4 || !Y.every(({ bakw: Tt }) => Tt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !le(Y.map((Tt) => Tt.forw), y.forw, -1) || !le(Y.map((Tt) => Tt.bakw), y.bakw, 1)
        ) continue;
        const nt = ho(F), it = er(nt, { vertices: Y, addPoints: H, hull: J, forwOnly: !0 });
        if (!it.ok) continue;
        nt.mesh.repairBad(), nt.mesh.bad.size > 0 && nt.mesh.bad.size <= ra && nt.mesh.healBad();
        const ut = go(nt);
        if (!(z && ut > 0) && ((!Q || ut < Q.flips) && (Q = { build: nt, vertices: Y, margin: R, flips: ut, applied: it.applied }), ut === 0))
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
      const W = nn(uo(Q.build));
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
      const _ = this.yaxisMode === ot.YAXIS_FOLLOW, B = _ ? 1 : -1, V = (H) => {
        const [Q, tt] = zs(s, H);
        return [Q, _ ? -tt : tt];
      }, L = (H) => Ks(H, V), z = (H) => this.buildWithSupplements(t, r, w, (Q, tt, W) => (st) => {
        if (F) {
          const Y = performance.now(), nt = U(H, st, Q, L, !0);
          if (A.localMs += performance.now() - Y, nt)
            return A.localAttempts++, { boundary: nt.boundary };
          A.localFailures++;
        }
        A.fullAttempts++;
        const R = F !== void 0, $ = { boundary: is(
          H ? { ...v, ring: H } : v,
          L,
          r,
          this.points.length,
          {
            orientation: B,
            accept: (Y) => Y.hasMapBoundary ? (x && !F && !H && !W && st.size === 0 && r.forw.length === P && Y.hasBoundary && (F = ks(
              [...r.forw, ...Y.vertices.map(({ forw: nt, bakw: it }, ut) => Vt(nt, it, `b${ut}`))],
              Y.forw,
              r.edges,
              this.points.length,
              B
            )), this.buildTin(r, Y.vertices, tt, Y, st.size > 0, W), (this.strict_status !== ot.STATUS_LOOSE || Y.hasBoundary) && $e(this.tins.forw, B) === 0 && $e(this.tins.bakw, B) === 0) : !1
          },
          st,
          Q
        ) };
        return R || !F || !$.boundary ? $ : O($, () => {
          const Y = U(H, st, Q, L, !0);
          return Y && { boundary: Y.boundary };
        });
      }), X = this.attemptTotal, j = z(), q = this.attemptTotal - X, { result: { boundary: K }, kind: J } = E(j, q, z);
      if (F = void 0, K) {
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
    const N = this.vertexMode === ot.VERTEX_BIRDEYE ? Ws : Gs;
    let T, D, C;
    if (e) {
      const _ = (z) => this.buildWithSupplements(t, r, w, (X, j, q) => (K) => {
        if (F) {
          const W = performance.now(), st = U(z, K, X, N, !1);
          if (A.localMs += performance.now() - W, st)
            return A.localAttempts++, st;
          A.localFailures++;
        }
        A.fullAttempts++;
        const J = z ? { ...v, ring: z } : v, H = is(
          J,
          N,
          r,
          this.points.length,
          void 0,
          K,
          X
        ), Q = F !== void 0;
        x && !F && !z && !q && K.size === 0 && r.forw.length === P && H?.hasBoundary && (F = ks(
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
        return Q || !F ? tt : O(tt, () => U(z, K, X, N, !1));
      }), B = this.attemptTotal, V = _(), L = E(V, this.attemptTotal - B, _);
      if ({ boundary: T, verticesList: D } = L.result, C = L.kind, !I(-1)) return;
    } else
      D = this.buildTin(
        r,
        N(v, !1),
        t,
        void 0
      );
    this.vertices_params = {
      forw: ss(D.forw, this.centroid.forw),
      bakw: ss(D.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = T && C ? { ...T.diagnostics, ringRescue: C } : T?.diagnostics, s && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), h = o;
    let l = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = wn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const u = this.edgeNodes.length, g = e.forw.length, p = s.length;
    let k = [], M;
    const b = (v, S) => v.length === S.length && v.every((E, x) => E.every((A, F) => A[0] === S[x][F][0] && A[1] === S[x][F][1])), y = (v) => {
      e.forw.length = g, e.bakw.length = g, s.length = p, this.edgeNodes.length = u;
      for (const [S, E] of v) {
        const x = Vt(S, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([S, E]), e.forw.push(x), e.bakw.push(te(x)), s.push({ forw: S, bakw: E });
      }
      k = v;
    }, w = Mo({
      edgeBase: u,
      baseCost: h,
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
          const { boundary: x } = r(E, ot.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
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
          A = this.buildWithHull(c, (F) => {
            if (o - x >= S) throw $s;
            return i(E, c, !1)(F);
          });
        } catch (F) {
          if (F !== $s) throw F;
          l += o - x;
          return;
        }
        if (l += o - x, !(!A.boundary || this.strict_status !== ot.STATUS_STRICT))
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
        strict: y.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (m.strict || k) && (m.state = this.captureBuild()), s.set(M, m), r = m, m;
    }, a = (p) => (r !== p && this.restoreBuild(p.state), r = p, p.value), c = i(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const h = new Set(c.value.boundary.forwHull.all.map(ge)), l = () => this.pointsSet.forw.features.map(
      (p) => p.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let u = c, g;
    for (let p = 0; p < Zo; p++) {
      const k = ao(
        this.tins.forw,
        u.value.boundary.forwHull.applied,
        l()
      ).filter((M) => !d.has(ge(M)));
      if (k.length === 0) break;
      for (const M of k) d.add(ge(M));
      if (u = i(d), !u.value.boundary) break;
      if (u.strict) {
        g = u;
        break;
      }
    }
    if (g) {
      let p = g;
      for (const k of [...d].slice(0, ia)) {
        const M = new Set(d);
        M.delete(k);
        const b = i(M);
        b.strict && (d.delete(k), p = b);
      }
      return a(p);
    }
    if (d.size < h.size) {
      const p = i(h);
      if (p.strict) return a(p);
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
  buildTin(t, e, s, r, o = !1, i = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, h = e[c].bakw, l = Vt(f, h, `b${c}`), d = te(l);
      a.forw.push(l), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: xt([...t.forw, ...a.forw]),
      bakw: xt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: nn(
        r?.forw ?? Te(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === ot.MODE_STRICT || s === ot.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === ot.MODE_AUTO || o ? 1 : ls
    )), (s === ot.MODE_LOOSE || s === ot.MODE_AUTO && this.strict_status === ot.STATUS_ERROR) && (this.tins.bakw = nn(
      r?.bakw ?? Te(this.pointsSet.bakw, t.edges, "target")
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
function oa(n, t) {
  if (!Array.isArray(n) || !be(n[0]) || !be(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${_n}`
    );
}
function aa(n, t) {
  const [e, s] = n;
  for (const o of [e, s])
    if (!Array.isArray(o) || !o.every(be))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${_n}`
      );
  const r = An(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function ca(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  fe as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  ws as EDGE_PROTECT,
  zt as EDGE_REQUIRED,
  Ke as IncrementalMesh,
  es as MAX_ABS_COORDINATE,
  ns as MAX_EDGE_BENDS,
  zo as MeshModel,
  ot as Tin,
  Te as constrainedTin,
  te as counterPoint,
  Vt as createPoint,
  ot as default,
  la as findIntersections,
  Ds as format_version,
  Wo as insertEdge,
  Yo as insertPoint,
  Qs as insertSearchIndex,
  Os as meshFromCompiled,
  qo as movePoint,
  Ko as removeEdge,
  jo as removePoint,
  Ho as replaceEdgeNodes,
  ss as vertexCalc
};

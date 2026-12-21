import { counterTri as un, worldFileToCrs as Fs, Transform as En, validateWorldFile as tr, normalizeEdges as _n, transformArr as Ke, rotateVerticesTriangle as He } from "@maplat/transform";
function ge(r, t, e = {}) {
  const n = { type: "Feature" };
  return (e.id === 0 || e.id) && (n.id = e.id), e.bbox && (n.bbox = e.bbox), n.properties = t || {}, n.geometry = r, n;
}
function Zt(r, t, e = {}) {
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
function er(r) {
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
function nr(r) {
  return r.type === "Feature" ? r.geometry : r;
}
function mn(r, t, e) {
  if (r !== null)
    for (var n, s, o, i, a, c, f, h = 0, l = 0, d, u = r.type, w = u === "FeatureCollection", g = u === "Feature", k = w ? r.features.length : 1, S = 0; S < k; S++) {
      f = w ? (
        // @ts-expect-error: Known type conflict
        r.features[S].geometry
      ) : g ? (
        // @ts-expect-error: Known type conflict
        r.geometry
      ) : r, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var y = 0, p = 0;
        if (i = d ? f.geometries[b] : f, i !== null) {
          c = i.coordinates;
          var m = i.type;
          switch (h = e && (m === "Polygon" || m === "MultiPolygon") ? 1 : 0, m) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  c,
                  l,
                  S,
                  y,
                  p
                ) === !1
              )
                return !1;
              l++, y++;
              break;
            case "LineString":
            case "MultiPoint":
              for (n = 0; n < c.length; n++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[n],
                    l,
                    S,
                    y,
                    p
                  ) === !1
                )
                  return !1;
                l++, m === "MultiPoint" && y++;
              }
              m === "LineString" && y++;
              break;
            case "Polygon":
            case "MultiLineString":
              for (n = 0; n < c.length; n++) {
                for (s = 0; s < c[n].length - h; s++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      c[n][s],
                      l,
                      S,
                      y,
                      p
                    ) === !1
                  )
                    return !1;
                  l++;
                }
                m === "MultiLineString" && y++, m === "Polygon" && p++;
              }
              m === "Polygon" && y++;
              break;
            case "MultiPolygon":
              for (n = 0; n < c.length; n++) {
                for (p = 0, s = 0; s < c[n].length; s++) {
                  for (o = 0; o < c[n][s].length - h; o++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[n][s][o],
                        l,
                        S,
                        y,
                        p
                      ) === !1
                    )
                      return !1;
                    l++;
                  }
                  p++;
                }
                y++;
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
  let o, i, a, c, f = t[0], h = n[0], l = 0, d = 0;
  h > f == h > -f ? (o = f, f = t[++l]) : (o = h, h = n[++d]);
  let u = 0;
  if (l < r && d < e)
    for (h > f == h > -f ? (i = f + o, a = o - (i - f), f = t[++l]) : (i = h + o, a = o - (i - h), h = n[++d]), o = i, a !== 0 && (s[u++] = a); l < r && d < e; )
      h > f == h > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l]) : (i = o + h, c = i - o, a = o - (i - c) + (h - c), h = n[++d]), o = i, a !== 0 && (s[u++] = a);
  for (; l < r; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l], o = i, a !== 0 && (s[u++] = a);
  for (; d < e; )
    i = o + h, c = i - o, a = o - (i - c) + (h - c), h = n[++d], o = i, a !== 0 && (s[u++] = a);
  return (o !== 0 || u === 0) && (s[u++] = o), u;
}
function Nt(r, t, e, n, s, o, i, a) {
  return vt(vt(r, t, e, n, i), i, s, o, a);
}
function G(r, t, e, n) {
  let s, o, i, a, c, f, h, l, d, u, w;
  h = Z * e, u = h - (h - e), w = e - u;
  let g = t[0];
  s = g * e, h = Z * g, l = h - (h - g), d = g - l, i = d * w - (s - l * u - d * u - l * w);
  let k = 0;
  i !== 0 && (n[k++] = i);
  for (let S = 1; S < r; S++)
    g = t[S], a = g * e, h = Z * g, l = h - (h - g), d = g - l, c = d * w - (a - l * u - d * u - l * w), o = s + c, f = o - s, i = s - (o - f) + (c - f), i !== 0 && (n[k++] = i), s = a + o, i = o - (s - a), i !== 0 && (n[k++] = i);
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
const sr = (3 + 16 * xt) * xt, rr = (2 + 12 * xt) * xt, ir = (9 + 64 * xt) * xt * xt, ee = ft(4), Nn = ft(8), On = ft(12), Fn = ft(16), kt = ft(4);
function or(r, t, e, n, s, o, i) {
  let a, c, f, h, l, d, u, w, g, k, S, b, y, p, m, v, M, E;
  const x = r - s, A = e - s, O = t - o, R = n - o;
  p = x * R, d = Z * x, u = d - (d - x), w = x - u, d = Z * R, g = d - (d - R), k = R - g, m = w * k - (p - u * g - w * g - u * k), v = O * A, d = Z * O, u = d - (d - O), w = O - u, d = Z * A, g = d - (d - A), k = A - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, ee[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, ee[1] = y - (S + l) + (l - v), E = b + S, l = E - b, ee[2] = b - (E - l) + (S - l), ee[3] = E;
  let z = Bs(4, ee), _ = rr * i;
  if (z >= _ || -z >= _ || (l = r - x, a = r - (x + l) + (l - s), l = e - A, f = e - (A + l) + (l - s), l = t - O, c = t - (O + l) + (l - o), l = n - R, h = n - (R + l) + (l - o), a === 0 && c === 0 && f === 0 && h === 0) || (_ = ir * i + Ts * Math.abs(z), z += x * h + R * a - (O * f + A * c), z >= _ || -z >= _)) return z;
  p = a * R, d = Z * a, u = d - (d - a), w = a - u, d = Z * R, g = d - (d - R), k = R - g, m = w * k - (p - u * g - w * g - u * k), v = c * A, d = Z * c, u = d - (d - c), w = c - u, d = Z * A, g = d - (d - A), k = A - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, kt[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, kt[1] = y - (S + l) + (l - v), E = b + S, l = E - b, kt[2] = b - (E - l) + (S - l), kt[3] = E;
  const F = vt(4, ee, 4, kt, Nn);
  p = x * h, d = Z * x, u = d - (d - x), w = x - u, d = Z * h, g = d - (d - h), k = h - g, m = w * k - (p - u * g - w * g - u * k), v = O * f, d = Z * O, u = d - (d - O), w = O - u, d = Z * f, g = d - (d - f), k = f - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, kt[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, kt[1] = y - (S + l) + (l - v), E = b + S, l = E - b, kt[2] = b - (E - l) + (S - l), kt[3] = E;
  const I = vt(F, Nn, 4, kt, On);
  p = a * h, d = Z * a, u = d - (d - a), w = a - u, d = Z * h, g = d - (d - h), k = h - g, m = w * k - (p - u * g - w * g - u * k), v = c * f, d = Z * c, u = d - (d - c), w = c - u, d = Z * f, g = d - (d - f), k = f - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, kt[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, kt[1] = y - (S + l) + (l - v), E = b + S, l = E - b, kt[2] = b - (E - l) + (S - l), kt[3] = E;
  const B = vt(I, On, 4, kt, Fn);
  return Fn[B - 1];
}
function ct(r, t, e, n, s, o) {
  const i = (t - o) * (e - s), a = (r - s) * (n - o), c = i - a, f = Math.abs(i + a);
  return Math.abs(c) >= sr * f ? c : -or(r, t, e, n, s, o, f);
}
const ar = (10 + 96 * xt) * xt, cr = (4 + 48 * xt) * xt, fr = (44 + 576 * xt) * xt * xt, Xt = ft(4), zt = ft(4), Yt = ft(4), Tt = ft(4), Bt = ft(4), Rt = ft(4), Mt = ft(4), St = ft(4), Je = ft(8), Qe = ft(8), Ze = ft(8), tn = ft(8), en = ft(8), nn = ft(8), ye = ft(8), xe = ft(8), ke = ft(8), Gt = ft(4), Wt = ft(4), Kt = ft(4), et = ft(8), st = ft(16), ht = ft(16), ut = ft(16), lt = ft(32), Ut = ft(32), mt = ft(48), _t = ft(64);
let re = ft(1152), sn = ft(1152);
function wt(r, t, e) {
  r = vt(r, re, t, e, sn);
  const n = re;
  return re = sn, sn = n, r;
}
function lr(r, t, e, n, s, o, i, a, c) {
  let f, h, l, d, u, w, g, k, S, b, y, p, m, v, M, E, x, A, O, R, z, _, F, I, B, C, T, N, P, $, V, Y, X, q, U;
  const H = r - i, W = e - i, J = s - i, tt = t - a, K = n - a, Q = o - a;
  V = W * Q, F = Z * W, I = F - (F - W), B = W - I, F = Z * Q, C = F - (F - Q), T = Q - C, Y = B * T - (V - I * C - B * C - I * T), X = J * K, F = Z * J, I = F - (F - J), B = J - I, F = Z * K, C = F - (F - K), T = K - C, q = B * T - (X - I * C - B * C - I * T), N = Y - q, _ = Y - N, Xt[0] = Y - (N + _) + (_ - q), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ - X, _ = $ - N, Xt[1] = $ - (N + _) + (_ - X), U = P + N, _ = U - P, Xt[2] = P - (U - _) + (N - _), Xt[3] = U, V = J * tt, F = Z * J, I = F - (F - J), B = J - I, F = Z * tt, C = F - (F - tt), T = tt - C, Y = B * T - (V - I * C - B * C - I * T), X = H * Q, F = Z * H, I = F - (F - H), B = H - I, F = Z * Q, C = F - (F - Q), T = Q - C, q = B * T - (X - I * C - B * C - I * T), N = Y - q, _ = Y - N, zt[0] = Y - (N + _) + (_ - q), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ - X, _ = $ - N, zt[1] = $ - (N + _) + (_ - X), U = P + N, _ = U - P, zt[2] = P - (U - _) + (N - _), zt[3] = U, V = H * K, F = Z * H, I = F - (F - H), B = H - I, F = Z * K, C = F - (F - K), T = K - C, Y = B * T - (V - I * C - B * C - I * T), X = W * tt, F = Z * W, I = F - (F - W), B = W - I, F = Z * tt, C = F - (F - tt), T = tt - C, q = B * T - (X - I * C - B * C - I * T), N = Y - q, _ = Y - N, Yt[0] = Y - (N + _) + (_ - q), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ - X, _ = $ - N, Yt[1] = $ - (N + _) + (_ - X), U = P + N, _ = U - P, Yt[2] = P - (U - _) + (N - _), Yt[3] = U, f = vt(
    vt(
      vt(
        G(G(4, Xt, H, et), et, H, st),
        st,
        G(G(4, Xt, tt, et), et, tt, ht),
        ht,
        lt
      ),
      lt,
      vt(
        G(G(4, zt, W, et), et, W, st),
        st,
        G(G(4, zt, K, et), et, K, ht),
        ht,
        Ut
      ),
      Ut,
      _t
    ),
    _t,
    vt(
      G(G(4, Yt, J, et), et, J, st),
      st,
      G(G(4, Yt, Q, et), et, Q, ht),
      ht,
      lt
    ),
    lt,
    re
  );
  let nt = Bs(f, re), D = cr * c;
  if (nt >= D || -nt >= D || (_ = r - H, h = r - (H + _) + (_ - i), _ = t - tt, u = t - (tt + _) + (_ - a), _ = e - W, l = e - (W + _) + (_ - i), _ = n - K, w = n - (K + _) + (_ - a), _ = s - J, d = s - (J + _) + (_ - i), _ = o - Q, g = o - (Q + _) + (_ - a), h === 0 && l === 0 && d === 0 && u === 0 && w === 0 && g === 0) || (D = fr * c + Ts * Math.abs(nt), nt += (H * H + tt * tt) * (W * g + Q * l - (K * d + J * w)) + 2 * (H * h + tt * u) * (W * Q - K * J) + ((W * W + K * K) * (J * u + tt * d - (Q * h + H * g)) + 2 * (W * l + K * w) * (J * tt - Q * H)) + ((J * J + Q * Q) * (H * w + K * h - (tt * l + W * u)) + 2 * (J * d + Q * g) * (H * K - tt * W)), nt >= D || -nt >= D))
    return nt;
  if ((l !== 0 || w !== 0 || d !== 0 || g !== 0) && (V = H * H, F = Z * H, I = F - (F - H), B = H - I, Y = B * B - (V - I * I - (I + I) * B), X = tt * tt, F = Z * tt, I = F - (F - tt), B = tt - I, q = B * B - (X - I * I - (I + I) * B), N = Y + q, _ = N - Y, Tt[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, Tt[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, Tt[2] = P - (U - _) + (N - _), Tt[3] = U), (d !== 0 || g !== 0 || h !== 0 || u !== 0) && (V = W * W, F = Z * W, I = F - (F - W), B = W - I, Y = B * B - (V - I * I - (I + I) * B), X = K * K, F = Z * K, I = F - (F - K), B = K - I, q = B * B - (X - I * I - (I + I) * B), N = Y + q, _ = N - Y, Bt[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, Bt[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, Bt[2] = P - (U - _) + (N - _), Bt[3] = U), (h !== 0 || u !== 0 || l !== 0 || w !== 0) && (V = J * J, F = Z * J, I = F - (F - J), B = J - I, Y = B * B - (V - I * I - (I + I) * B), X = Q * Q, F = Z * Q, I = F - (F - Q), B = Q - I, q = B * B - (X - I * I - (I + I) * B), N = Y + q, _ = N - Y, Rt[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, Rt[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, Rt[2] = P - (U - _) + (N - _), Rt[3] = U), h !== 0 && (k = G(4, Xt, h, Je), f = wt(f, Nt(
    G(k, Je, 2 * H, st),
    st,
    G(G(4, Rt, h, et), et, K, ht),
    ht,
    G(G(4, Bt, h, et), et, -Q, ut),
    ut,
    lt,
    mt
  ), mt)), u !== 0 && (S = G(4, Xt, u, Qe), f = wt(f, Nt(
    G(S, Qe, 2 * tt, st),
    st,
    G(G(4, Bt, u, et), et, J, ht),
    ht,
    G(G(4, Rt, u, et), et, -W, ut),
    ut,
    lt,
    mt
  ), mt)), l !== 0 && (b = G(4, zt, l, Ze), f = wt(f, Nt(
    G(b, Ze, 2 * W, st),
    st,
    G(G(4, Tt, l, et), et, Q, ht),
    ht,
    G(G(4, Rt, l, et), et, -tt, ut),
    ut,
    lt,
    mt
  ), mt)), w !== 0 && (y = G(4, zt, w, tn), f = wt(f, Nt(
    G(y, tn, 2 * K, st),
    st,
    G(G(4, Rt, w, et), et, H, ht),
    ht,
    G(G(4, Tt, w, et), et, -J, ut),
    ut,
    lt,
    mt
  ), mt)), d !== 0 && (p = G(4, Yt, d, en), f = wt(f, Nt(
    G(p, en, 2 * J, st),
    st,
    G(G(4, Bt, d, et), et, tt, ht),
    ht,
    G(G(4, Tt, d, et), et, -K, ut),
    ut,
    lt,
    mt
  ), mt)), g !== 0 && (m = G(4, Yt, g, nn), f = wt(f, Nt(
    G(m, nn, 2 * Q, st),
    st,
    G(G(4, Tt, g, et), et, W, ht),
    ht,
    G(G(4, Bt, g, et), et, -H, ut),
    ut,
    lt,
    mt
  ), mt)), h !== 0 || u !== 0) {
    if (l !== 0 || w !== 0 || d !== 0 || g !== 0 ? (V = l * Q, F = Z * l, I = F - (F - l), B = l - I, F = Z * Q, C = F - (F - Q), T = Q - C, Y = B * T - (V - I * C - B * C - I * T), X = W * g, F = Z * W, I = F - (F - W), B = W - I, F = Z * g, C = F - (F - g), T = g - C, q = B * T - (X - I * C - B * C - I * T), N = Y + q, _ = N - Y, Mt[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, Mt[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, Mt[2] = P - (U - _) + (N - _), Mt[3] = U, V = d * -K, F = Z * d, I = F - (F - d), B = d - I, F = Z * -K, C = F - (F - -K), T = -K - C, Y = B * T - (V - I * C - B * C - I * T), X = J * -w, F = Z * J, I = F - (F - J), B = J - I, F = Z * -w, C = F - (F - -w), T = -w - C, q = B * T - (X - I * C - B * C - I * T), N = Y + q, _ = N - Y, St[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, St[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, St[2] = P - (U - _) + (N - _), St[3] = U, M = vt(4, Mt, 4, St, xe), V = l * g, F = Z * l, I = F - (F - l), B = l - I, F = Z * g, C = F - (F - g), T = g - C, Y = B * T - (V - I * C - B * C - I * T), X = d * w, F = Z * d, I = F - (F - d), B = d - I, F = Z * w, C = F - (F - w), T = w - C, q = B * T - (X - I * C - B * C - I * T), N = Y - q, _ = Y - N, Wt[0] = Y - (N + _) + (_ - q), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ - X, _ = $ - N, Wt[1] = $ - (N + _) + (_ - X), U = P + N, _ = U - P, Wt[2] = P - (U - _) + (N - _), Wt[3] = U, A = 4) : (xe[0] = 0, M = 1, Wt[0] = 0, A = 1), h !== 0) {
      const L = G(M, xe, h, ut);
      f = wt(f, vt(
        G(k, Je, h, st),
        st,
        G(L, ut, 2 * H, lt),
        lt,
        mt
      ), mt);
      const j = G(A, Wt, h, et);
      f = wt(f, Nt(
        G(j, et, 2 * H, st),
        st,
        G(j, et, h, ht),
        ht,
        G(L, ut, h, lt),
        lt,
        Ut,
        _t
      ), _t), w !== 0 && (f = wt(f, G(G(4, Rt, h, et), et, w, st), st)), g !== 0 && (f = wt(f, G(G(4, Bt, -h, et), et, g, st), st));
    }
    if (u !== 0) {
      const L = G(M, xe, u, ut);
      f = wt(f, vt(
        G(S, Qe, u, st),
        st,
        G(L, ut, 2 * tt, lt),
        lt,
        mt
      ), mt);
      const j = G(A, Wt, u, et);
      f = wt(f, Nt(
        G(j, et, 2 * tt, st),
        st,
        G(j, et, u, ht),
        ht,
        G(L, ut, u, lt),
        lt,
        Ut,
        _t
      ), _t);
    }
  }
  if (l !== 0 || w !== 0) {
    if (d !== 0 || g !== 0 || h !== 0 || u !== 0 ? (V = d * tt, F = Z * d, I = F - (F - d), B = d - I, F = Z * tt, C = F - (F - tt), T = tt - C, Y = B * T - (V - I * C - B * C - I * T), X = J * u, F = Z * J, I = F - (F - J), B = J - I, F = Z * u, C = F - (F - u), T = u - C, q = B * T - (X - I * C - B * C - I * T), N = Y + q, _ = N - Y, Mt[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, Mt[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, Mt[2] = P - (U - _) + (N - _), Mt[3] = U, R = -Q, z = -g, V = h * R, F = Z * h, I = F - (F - h), B = h - I, F = Z * R, C = F - (F - R), T = R - C, Y = B * T - (V - I * C - B * C - I * T), X = H * z, F = Z * H, I = F - (F - H), B = H - I, F = Z * z, C = F - (F - z), T = z - C, q = B * T - (X - I * C - B * C - I * T), N = Y + q, _ = N - Y, St[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, St[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, St[2] = P - (U - _) + (N - _), St[3] = U, E = vt(4, Mt, 4, St, ke), V = d * u, F = Z * d, I = F - (F - d), B = d - I, F = Z * u, C = F - (F - u), T = u - C, Y = B * T - (V - I * C - B * C - I * T), X = h * g, F = Z * h, I = F - (F - h), B = h - I, F = Z * g, C = F - (F - g), T = g - C, q = B * T - (X - I * C - B * C - I * T), N = Y - q, _ = Y - N, Kt[0] = Y - (N + _) + (_ - q), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ - X, _ = $ - N, Kt[1] = $ - (N + _) + (_ - X), U = P + N, _ = U - P, Kt[2] = P - (U - _) + (N - _), Kt[3] = U, O = 4) : (ke[0] = 0, E = 1, Kt[0] = 0, O = 1), l !== 0) {
      const L = G(E, ke, l, ut);
      f = wt(f, vt(
        G(b, Ze, l, st),
        st,
        G(L, ut, 2 * W, lt),
        lt,
        mt
      ), mt);
      const j = G(O, Kt, l, et);
      f = wt(f, Nt(
        G(j, et, 2 * W, st),
        st,
        G(j, et, l, ht),
        ht,
        G(L, ut, l, lt),
        lt,
        Ut,
        _t
      ), _t), g !== 0 && (f = wt(f, G(G(4, Tt, l, et), et, g, st), st)), u !== 0 && (f = wt(f, G(G(4, Rt, -l, et), et, u, st), st));
    }
    if (w !== 0) {
      const L = G(E, ke, w, ut);
      f = wt(f, vt(
        G(y, tn, w, st),
        st,
        G(L, ut, 2 * K, lt),
        lt,
        mt
      ), mt);
      const j = G(O, Kt, w, et);
      f = wt(f, Nt(
        G(j, et, 2 * K, st),
        st,
        G(j, et, w, ht),
        ht,
        G(L, ut, w, lt),
        lt,
        Ut,
        _t
      ), _t);
    }
  }
  if (d !== 0 || g !== 0) {
    if (h !== 0 || u !== 0 || l !== 0 || w !== 0 ? (V = h * K, F = Z * h, I = F - (F - h), B = h - I, F = Z * K, C = F - (F - K), T = K - C, Y = B * T - (V - I * C - B * C - I * T), X = H * w, F = Z * H, I = F - (F - H), B = H - I, F = Z * w, C = F - (F - w), T = w - C, q = B * T - (X - I * C - B * C - I * T), N = Y + q, _ = N - Y, Mt[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, Mt[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, Mt[2] = P - (U - _) + (N - _), Mt[3] = U, R = -tt, z = -u, V = l * R, F = Z * l, I = F - (F - l), B = l - I, F = Z * R, C = F - (F - R), T = R - C, Y = B * T - (V - I * C - B * C - I * T), X = W * z, F = Z * W, I = F - (F - W), B = W - I, F = Z * z, C = F - (F - z), T = z - C, q = B * T - (X - I * C - B * C - I * T), N = Y + q, _ = N - Y, St[0] = Y - (N - _) + (q - _), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ + X, _ = N - $, St[1] = $ - (N - _) + (X - _), U = P + N, _ = U - P, St[2] = P - (U - _) + (N - _), St[3] = U, v = vt(4, Mt, 4, St, ye), V = h * w, F = Z * h, I = F - (F - h), B = h - I, F = Z * w, C = F - (F - w), T = w - C, Y = B * T - (V - I * C - B * C - I * T), X = l * u, F = Z * l, I = F - (F - l), B = l - I, F = Z * u, C = F - (F - u), T = u - C, q = B * T - (X - I * C - B * C - I * T), N = Y - q, _ = Y - N, Gt[0] = Y - (N + _) + (_ - q), P = V + N, _ = P - V, $ = V - (P - _) + (N - _), N = $ - X, _ = $ - N, Gt[1] = $ - (N + _) + (_ - X), U = P + N, _ = U - P, Gt[2] = P - (U - _) + (N - _), Gt[3] = U, x = 4) : (ye[0] = 0, v = 1, Gt[0] = 0, x = 1), d !== 0) {
      const L = G(v, ye, d, ut);
      f = wt(f, vt(
        G(p, en, d, st),
        st,
        G(L, ut, 2 * J, lt),
        lt,
        mt
      ), mt);
      const j = G(x, Gt, d, et);
      f = wt(f, Nt(
        G(j, et, 2 * J, st),
        st,
        G(j, et, d, ht),
        ht,
        G(L, ut, d, lt),
        lt,
        Ut,
        _t
      ), _t), u !== 0 && (f = wt(f, G(G(4, Bt, d, et), et, u, st), st)), w !== 0 && (f = wt(f, G(G(4, Tt, -d, et), et, w, st), st));
    }
    if (g !== 0) {
      const L = G(v, ye, g, ut);
      f = wt(f, vt(
        G(m, nn, g, st),
        st,
        G(L, ut, 2 * Q, lt),
        lt,
        mt
      ), mt);
      const j = G(x, Gt, g, et);
      f = wt(f, Nt(
        G(j, et, 2 * Q, st),
        st,
        G(j, et, g, ht),
        ht,
        G(L, ut, g, lt),
        lt,
        Ut,
        _t
      ), _t);
    }
  }
  return re[f - 1];
}
function Xe(r, t, e, n, s, o, i, a) {
  const c = r - i, f = e - i, h = s - i, l = t - a, d = n - a, u = o - a, w = f * u, g = h * d, k = c * c + l * l, S = h * l, b = c * u, y = f * f + d * d, p = c * d, m = f * l, v = h * h + u * u, M = k * (w - g) + y * (S - b) + v * (p - m), E = (Math.abs(w) + Math.abs(g)) * k + (Math.abs(S) + Math.abs(b)) * y + (Math.abs(p) + Math.abs(m)) * v, x = ar * E;
  return M > x || -M > x ? M : lr(r, t, e, n, s, o, i, a, E);
}
function hr(r, t) {
  var e, n, s = 0, o, i, a, c, f, h, l, d = r[0], u = r[1], w = t.length;
  for (e = 0; e < w; e++) {
    n = 0;
    var g = t[e], k = g.length - 1;
    if (h = g[0], h[0] !== g[k][0] && h[1] !== g[k][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = h[0] - d, a = h[1] - u, n; n < k; n++) {
      if (l = g[n + 1], c = l[0] - d, f = l[1] - u, a === 0 && f === 0) {
        if (c <= 0 && i >= 0 || i <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (o = ct(i, c, a, f, 0, 0), o === 0)
          return 0;
        (o > 0 && f > 0 && a <= 0 || o < 0 && f <= 0 && a > 0) && s++;
      }
      h = l, a = f, i = c;
    }
  }
  return s % 2 !== 0;
}
function rn(r, t, e = {}) {
  if (!r)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const n = er(r), s = nr(t), o = s.type, i = t.bbox;
  let a = s.coordinates;
  if (i && ur(n, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = hr(n, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function ur(r, t) {
  return t[0] <= r[0] && t[1] <= r[1] && t[2] >= r[0] && t[3] >= r[1];
}
class wn {
  constructor(t = [], e = dr) {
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
function dr(r, t) {
  return r < t ? -1 : r > t ? 1 : 0;
}
const gr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wn
}, Symbol.toStringTag, { value: "Module" })), Lt = 11102230246251565e-32, yt = 134217729, pr = (3 + 8 * Lt) * Lt;
function on(r, t, e, n, s) {
  let o, i, a, c, f = t[0], h = n[0], l = 0, d = 0;
  h > f == h > -f ? (o = f, f = t[++l]) : (o = h, h = n[++d]);
  let u = 0;
  if (l < r && d < e)
    for (h > f == h > -f ? (i = f + o, a = o - (i - f), f = t[++l]) : (i = h + o, a = o - (i - h), h = n[++d]), o = i, a !== 0 && (s[u++] = a); l < r && d < e; )
      h > f == h > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l]) : (i = o + h, c = i - o, a = o - (i - c) + (h - c), h = n[++d]), o = i, a !== 0 && (s[u++] = a);
  for (; l < r; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++l], o = i, a !== 0 && (s[u++] = a);
  for (; d < e; )
    i = o + h, c = i - o, a = o - (i - c) + (h - c), h = n[++d], o = i, a !== 0 && (s[u++] = a);
  return (o !== 0 || u === 0) && (s[u++] = o), u;
}
function mr(r, t) {
  let e = t[0];
  for (let n = 1; n < r; n++) e += t[n];
  return e;
}
function be(r) {
  return new Float64Array(r);
}
const wr = (3 + 16 * Lt) * Lt, vr = (2 + 12 * Lt) * Lt, br = (9 + 64 * Lt) * Lt * Lt, ne = be(4), Tn = be(8), Bn = be(12), Rn = be(16), Et = be(4);
function yr(r, t, e, n, s, o, i) {
  let a, c, f, h, l, d, u, w, g, k, S, b, y, p, m, v, M, E;
  const x = r - s, A = e - s, O = t - o, R = n - o;
  p = x * R, d = yt * x, u = d - (d - x), w = x - u, d = yt * R, g = d - (d - R), k = R - g, m = w * k - (p - u * g - w * g - u * k), v = O * A, d = yt * O, u = d - (d - O), w = O - u, d = yt * A, g = d - (d - A), k = A - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, ne[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, ne[1] = y - (S + l) + (l - v), E = b + S, l = E - b, ne[2] = b - (E - l) + (S - l), ne[3] = E;
  let z = mr(4, ne), _ = vr * i;
  if (z >= _ || -z >= _ || (l = r - x, a = r - (x + l) + (l - s), l = e - A, f = e - (A + l) + (l - s), l = t - O, c = t - (O + l) + (l - o), l = n - R, h = n - (R + l) + (l - o), a === 0 && c === 0 && f === 0 && h === 0) || (_ = br * i + pr * Math.abs(z), z += x * h + R * a - (O * f + A * c), z >= _ || -z >= _)) return z;
  p = a * R, d = yt * a, u = d - (d - a), w = a - u, d = yt * R, g = d - (d - R), k = R - g, m = w * k - (p - u * g - w * g - u * k), v = c * A, d = yt * c, u = d - (d - c), w = c - u, d = yt * A, g = d - (d - A), k = A - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, Et[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, Et[1] = y - (S + l) + (l - v), E = b + S, l = E - b, Et[2] = b - (E - l) + (S - l), Et[3] = E;
  const F = on(4, ne, 4, Et, Tn);
  p = x * h, d = yt * x, u = d - (d - x), w = x - u, d = yt * h, g = d - (d - h), k = h - g, m = w * k - (p - u * g - w * g - u * k), v = O * f, d = yt * O, u = d - (d - O), w = O - u, d = yt * f, g = d - (d - f), k = f - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, Et[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, Et[1] = y - (S + l) + (l - v), E = b + S, l = E - b, Et[2] = b - (E - l) + (S - l), Et[3] = E;
  const I = on(F, Tn, 4, Et, Bn);
  p = a * h, d = yt * a, u = d - (d - a), w = a - u, d = yt * h, g = d - (d - h), k = h - g, m = w * k - (p - u * g - w * g - u * k), v = c * f, d = yt * c, u = d - (d - c), w = c - u, d = yt * f, g = d - (d - f), k = f - g, M = w * k - (v - u * g - w * g - u * k), S = m - M, l = m - S, Et[0] = m - (S + l) + (l - M), b = p + S, l = b - p, y = p - (b - l) + (S - l), S = y - v, l = y - S, Et[1] = y - (S + l) + (l - v), E = b + S, l = E - b, Et[2] = b - (E - l) + (S - l), Et[3] = E;
  const B = on(I, Bn, 4, Et, Rn);
  return Rn[B - 1];
}
function Pn(r, t, e, n, s, o) {
  const i = (t - o) * (e - s), a = (r - s) * (n - o), c = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return c;
  const f = Math.abs(i + a);
  return Math.abs(c) >= wr * f ? c : -yr(r, t, e, n, s, o, f);
}
function xr(r, t) {
  const e = new wn([], Rs);
  return Mr(r, e), Sr(e, t);
}
function Rs(r, t) {
  return r.p.x > t.p.x ? 1 : r.p.x < t.p.x || r.p.x === t.p.x && (r.featureId !== t.featureId || r.ringId !== t.ringId) && r.isLeftEndpoint && !t.isLeftEndpoint ? -1 : r.p.y !== t.p.y ? r.p.y > t.p.y ? 1 : -1 : 1;
}
function kr(r, t) {
  return r.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : r.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : r.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? r.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Mr(r, t) {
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
        const f = new Cn(i, Me, Se, Ee), h = new Cn(a, Me, Se, Ee + 1);
        f.otherEvent = h, h.otherEvent = f, Rs(f, h) > 0 ? (h.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, h.isLeftEndpoint = !1), t.push(f), t.push(h), i = a, Ee = Ee + 1;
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
function Sr(r, t = !1) {
  const e = [], n = new wn([], kr);
  for (; r.length; ) {
    const s = r.pop();
    if (s.isLeftEndpoint) {
      const o = new Er(s);
      for (let i = 0; i < n.data.length; i++) {
        const a = n.data[i];
        if (t && a.leftSweepEvent.featureId === s.featureId)
          continue;
        const c = _r(o, a);
        c !== !1 && e.push(c);
      }
      n.push(o);
    } else s.isLeftEndpoint === !1 && n.pop();
  }
  return e;
}
var Er = class {
  /** @param event must have otherEvent non-null */
  constructor(r) {
    this.leftSweepEvent = r, this.rightSweepEvent = r.otherEvent;
  }
};
function _r(r, t) {
  if (r === null || t === null) return !1;
  const e = r.leftSweepEvent.p.x, n = r.leftSweepEvent.p.y, s = r.rightSweepEvent.p.x, o = r.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, h = Pn(e, n, s, o, i, a), l = Pn(e, n, s, o, c, f);
  if (h > 0 && l > 0) return !1;
  if (h < 0 && l < 0) return !1;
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
    const S = e + g * (s - e), b = n + g * (o - n);
    return [S, b];
  }
  return !1;
}
function Ar(r, t, e = {}) {
  const { removeDuplicates: n = !0, ignoreSelfIntersections: s = !0 } = e;
  let o = [];
  r.type === "FeatureCollection" ? o = o.concat(r.features) : r.type === "Feature" ? o.push(r) : (r.type === "LineString" || r.type === "Polygon" || r.type === "MultiLineString" || r.type === "MultiPolygon") && o.push(ge(r)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(ge(t));
  const i = xr(
    bt(o),
    s
  );
  let a = [];
  if (n) {
    const c = {};
    i.forEach((f) => {
      const h = f.join(",");
      c[h] || (c[h] = !0, a.push(f));
    });
  } else
    a = i;
  return bt(a.map((c) => Zt(c)));
}
function Ir(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
function Nr(r) {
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
function Or(r, t = {}) {
  let e = 0, n = 0, s = 0;
  return mn(
    r,
    function(o) {
      e += o[0], n += o[1], s++;
    },
    !0
  ), Zt([e / s, n / s], t.properties);
}
var _e = { exports: {} }, Te = { exports: {} }, Fr = Te.exports, Vn;
function Tr() {
  return Vn || (Vn = 1, (function(r, t) {
    (function(e, n) {
      r.exports = n();
    })(Fr, function() {
      function e(b, y, p, m, v) {
        (function M(E, x, A, O, R) {
          for (; O > A; ) {
            if (O - A > 600) {
              var z = O - A + 1, _ = x - A + 1, F = Math.log(z), I = 0.5 * Math.exp(2 * F / 3), B = 0.5 * Math.sqrt(F * I * (z - I) / z) * (_ - z / 2 < 0 ? -1 : 1), C = Math.max(A, Math.floor(x - _ * I / z + B)), T = Math.min(O, Math.floor(x + (z - _) * I / z + B));
              M(E, x, C, T, R);
            }
            var N = E[x], P = A, $ = O;
            for (n(E, A, x), R(E[O], N) > 0 && n(E, A, O); P < $; ) {
              for (n(E, P, $), P++, $--; R(E[P], N) < 0; ) P++;
              for (; R(E[$], N) > 0; ) $--;
            }
            R(E[A], N) === 0 ? n(E, A, $) : n(E, ++$, O), $ <= x && (A = $ + 1), x <= $ && (O = $ - 1);
          }
        })(b, y, p || 0, m || b.length - 1, v || s);
      }
      function n(b, y, p) {
        var m = b[y];
        b[y] = b[p], b[p] = m;
      }
      function s(b, y) {
        return b < y ? -1 : b > y ? 1 : 0;
      }
      var o = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function i(b, y, p) {
        if (!p) return y.indexOf(b);
        for (var m = 0; m < y.length; m++) if (p(b, y[m])) return m;
        return -1;
      }
      function a(b, y) {
        c(b, 0, b.children.length, y, b);
      }
      function c(b, y, p, m, v) {
        v || (v = k(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var M = y; M < p; M++) {
          var E = b.children[M];
          f(v, b.leaf ? m(E) : E);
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
      function w(b, y) {
        return b.minX <= y.minX && b.minY <= y.minY && y.maxX <= b.maxX && y.maxY <= b.maxY;
      }
      function g(b, y) {
        return y.minX <= b.maxX && y.minY <= b.maxY && y.maxX >= b.minX && y.maxY >= b.minY;
      }
      function k(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function S(b, y, p, m, v) {
        for (var M = [y, p]; M.length; ) if (!((p = M.pop()) - (y = M.pop()) <= m)) {
          var E = y + Math.ceil((p - y) / m / 2) * m;
          e(b, E, y, p, v), M.push(y, E, E, p);
        }
      }
      return o.prototype.all = function() {
        return this._all(this.data, []);
      }, o.prototype.search = function(b) {
        var y = this.data, p = [];
        if (!g(b, y)) return p;
        for (var m = this.toBBox, v = []; y; ) {
          for (var M = 0; M < y.children.length; M++) {
            var E = y.children[M], x = y.leaf ? m(E) : E;
            g(b, x) && (y.leaf ? p.push(E) : w(b, x) ? this._all(E, p) : v.push(E));
          }
          y = v.pop();
        }
        return p;
      }, o.prototype.collides = function(b) {
        var y = this.data;
        if (!g(b, y)) return !1;
        for (var p = []; y; ) {
          for (var m = 0; m < y.children.length; m++) {
            var v = y.children[m], M = y.leaf ? this.toBBox(v) : v;
            if (g(b, M)) {
              if (y.leaf || w(b, M)) return !0;
              p.push(v);
            }
          }
          y = p.pop();
        }
        return !1;
      }, o.prototype.load = function(b) {
        if (!b || !b.length) return this;
        if (b.length < this._minEntries) {
          for (var y = 0; y < b.length; y++) this.insert(b[y]);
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
      }, o.prototype.remove = function(b, y) {
        if (!b) return this;
        for (var p, m, v, M = this.data, E = this.toBBox(b), x = [], A = []; M || x.length; ) {
          if (M || (M = x.pop(), m = x[x.length - 1], p = A.pop(), v = !0), M.leaf) {
            var O = i(b, M.children, y);
            if (O !== -1) return M.children.splice(O, 1), x.push(M), this._condense(x), this;
          }
          v || M.leaf || !w(M, E) ? m ? (p++, M = m.children[p], v = !1) : M = null : (x.push(M), A.push(p), p = 0, m = M, M = M.children[0]);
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
        for (var p = []; b; ) b.leaf ? y.push.apply(y, b.children) : p.push.apply(p, b.children), b = p.pop();
        return y;
      }, o.prototype._build = function(b, y, p, m) {
        var v, M = p - y + 1, E = this._maxEntries;
        if (M <= E) return a(v = k(b.slice(y, p + 1)), this.toBBox), v;
        m || (m = Math.ceil(Math.log(M) / Math.log(E)), E = Math.ceil(M / Math.pow(E, m - 1))), (v = k([])).leaf = !1, v.height = m;
        var x = Math.ceil(M / E), A = x * Math.ceil(Math.sqrt(E));
        S(b, y, p, A, this.compareMinX);
        for (var O = y; O <= p; O += A) {
          var R = Math.min(O + A - 1, p);
          S(b, O, R, x, this.compareMinY);
          for (var z = O; z <= R; z += x) {
            var _ = Math.min(z + x - 1, R);
            v.children.push(this._build(b, z, _, m - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, o.prototype._chooseSubtree = function(b, y, p, m) {
        for (; m.push(y), !y.leaf && m.length - 1 !== p; ) {
          for (var v = 1 / 0, M = 1 / 0, E = void 0, x = 0; x < y.children.length; x++) {
            var A = y.children[x], O = d(A), R = (z = b, _ = A, (Math.max(_.maxX, z.maxX) - Math.min(_.minX, z.minX)) * (Math.max(_.maxY, z.maxY) - Math.min(_.minY, z.minY)) - O);
            R < M ? (M = R, v = O < v ? O : v, E = A) : R === M && O < v && (v = O, E = A);
          }
          y = E || y.children[0];
        }
        var z, _;
        return y;
      }, o.prototype._insert = function(b, y, p) {
        var m = p ? b : this.toBBox(b), v = [], M = this._chooseSubtree(m, this.data, y, v);
        for (M.children.push(b), f(M, m); y >= 0 && v[y].children.length > this._maxEntries; ) this._split(v, y), y--;
        this._adjustParentBBoxes(m, v, y);
      }, o.prototype._split = function(b, y) {
        var p = b[y], m = p.children.length, v = this._minEntries;
        this._chooseSplitAxis(p, v, m);
        var M = this._chooseSplitIndex(p, v, m), E = k(p.children.splice(M, p.children.length - M));
        E.height = p.height, E.leaf = p.leaf, a(p, this.toBBox), a(E, this.toBBox), y ? b[y - 1].children.push(E) : this._splitRoot(p, E);
      }, o.prototype._splitRoot = function(b, y) {
        this.data = k([b, y]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, o.prototype._chooseSplitIndex = function(b, y, p) {
        for (var m, v, M, E, x, A, O, R = 1 / 0, z = 1 / 0, _ = y; _ <= p - y; _++) {
          var F = c(b, 0, _, this.toBBox), I = c(b, _, p, this.toBBox), B = (v = F, M = I, E = void 0, x = void 0, A = void 0, O = void 0, E = Math.max(v.minX, M.minX), x = Math.max(v.minY, M.minY), A = Math.min(v.maxX, M.maxX), O = Math.min(v.maxY, M.maxY), Math.max(0, A - E) * Math.max(0, O - x)), C = d(F) + d(I);
          B < R ? (R = B, m = _, z = C < z ? C : z) : B === R && C < z && (z = C, m = _);
        }
        return m || p - y;
      }, o.prototype._chooseSplitAxis = function(b, y, p) {
        var m = b.leaf ? this.compareMinX : h, v = b.leaf ? this.compareMinY : l;
        this._allDistMargin(b, y, p, m) < this._allDistMargin(b, y, p, v) && b.children.sort(m);
      }, o.prototype._allDistMargin = function(b, y, p, m) {
        b.children.sort(m);
        for (var v = this.toBBox, M = c(b, 0, y, v), E = c(b, p - y, p, v), x = u(M) + u(E), A = y; A < p - y; A++) {
          var O = b.children[A];
          f(M, b.leaf ? v(O) : O), x += u(M);
        }
        for (var R = p - y - 1; R >= y; R--) {
          var z = b.children[R];
          f(E, b.leaf ? v(z) : z), x += u(E);
        }
        return x;
      }, o.prototype._adjustParentBBoxes = function(b, y, p) {
        for (var m = p; m >= 0; m--) f(y[m], b);
      }, o.prototype._condense = function(b) {
        for (var y = b.length - 1, p = void 0; y >= 0; y--) b[y].children.length === 0 ? y > 0 ? (p = b[y - 1].children).splice(p.indexOf(b[y]), 1) : this.clear() : a(b[y], this.toBBox);
      }, o;
    });
  })(Te)), Te.exports;
}
const Br = /* @__PURE__ */ Nr(gr);
var ae = { exports: {} }, an, $n;
function Rr() {
  return $n || ($n = 1, an = function(t, e, n, s) {
    var o = t[0], i = t[1], a = !1;
    n === void 0 && (n = 0), s === void 0 && (s = e.length);
    for (var c = (s - n) / 2, f = 0, h = c - 1; f < c; h = f++) {
      var l = e[n + f * 2 + 0], d = e[n + f * 2 + 1], u = e[n + h * 2 + 0], w = e[n + h * 2 + 1], g = d > i != w > i && o < (u - l) * (i - d) / (w - d) + l;
      g && (a = !a);
    }
    return a;
  }), an;
}
var cn, Ln;
function Pr() {
  return Ln || (Ln = 1, cn = function(t, e, n, s) {
    var o = t[0], i = t[1], a = !1;
    n === void 0 && (n = 0), s === void 0 && (s = e.length);
    for (var c = s - n, f = 0, h = c - 1; f < c; h = f++) {
      var l = e[f + n][0], d = e[f + n][1], u = e[h + n][0], w = e[h + n][1], g = d > i != w > i && o < (u - l) * (i - d) / (w - d) + l;
      g && (a = !a);
    }
    return a;
  }), cn;
}
var Xn;
function Dr() {
  if (Xn) return ae.exports;
  Xn = 1;
  var r = Rr(), t = Pr();
  return ae.exports = function(n, s, o, i) {
    return s.length > 0 && Array.isArray(s[0]) ? t(n, s, o, i) : r(n, s, o, i);
  }, ae.exports.nested = t, ae.exports.flat = r, ae.exports;
}
var fe = { exports: {} }, Cr = fe.exports, zn;
function Vr() {
  return zn || (zn = 1, (function(r, t) {
    (function(e, n) {
      n(t);
    })(Cr, function(e) {
      const s = 33306690738754706e-32;
      function o(g, k, S, b, y) {
        let p, m, v, M, E = k[0], x = b[0], A = 0, O = 0;
        x > E == x > -E ? (p = E, E = k[++A]) : (p = x, x = b[++O]);
        let R = 0;
        if (A < g && O < S) for (x > E == x > -E ? (v = p - ((m = E + p) - E), E = k[++A]) : (v = p - ((m = x + p) - x), x = b[++O]), p = m, v !== 0 && (y[R++] = v); A < g && O < S; ) x > E == x > -E ? (v = p - ((m = p + E) - (M = m - p)) + (E - M), E = k[++A]) : (v = p - ((m = p + x) - (M = m - p)) + (x - M), x = b[++O]), p = m, v !== 0 && (y[R++] = v);
        for (; A < g; ) v = p - ((m = p + E) - (M = m - p)) + (E - M), E = k[++A], p = m, v !== 0 && (y[R++] = v);
        for (; O < S; ) v = p - ((m = p + x) - (M = m - p)) + (x - M), x = b[++O], p = m, v !== 0 && (y[R++] = v);
        return p === 0 && R !== 0 || (y[R++] = p), R;
      }
      function i(g) {
        return new Float64Array(g);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, h = i(4), l = i(8), d = i(12), u = i(16), w = i(4);
      e.orient2d = function(g, k, S, b, y, p) {
        const m = (k - p) * (S - y), v = (g - y) * (b - p), M = m - v;
        if (m === 0 || v === 0 || m > 0 != v > 0) return M;
        const E = Math.abs(m + v);
        return Math.abs(M) >= a * E ? M : -(function(x, A, O, R, z, _, F) {
          let I, B, C, T, N, P, $, V, Y, X, q, U, H, W, J, tt, K, Q;
          const nt = x - z, D = O - z, L = A - _, j = R - _;
          N = (J = (V = nt - ($ = (P = 134217729 * nt) - (P - nt))) * (X = j - (Y = (P = 134217729 * j) - (P - j))) - ((W = nt * j) - $ * Y - V * Y - $ * X)) - (q = J - (K = (V = L - ($ = (P = 134217729 * L) - (P - L))) * (X = D - (Y = (P = 134217729 * D) - (P - D))) - ((tt = L * D) - $ * Y - V * Y - $ * X))), h[0] = J - (q + N) + (N - K), N = (H = W - ((U = W + q) - (N = U - W)) + (q - N)) - (q = H - tt), h[1] = H - (q + N) + (N - tt), N = (Q = U + q) - U, h[2] = U - (Q - N) + (q - N), h[3] = Q;
          let rt = (function(Zs, Mn) {
            let Sn = Mn[0];
            for (let We = 1; We < Zs; We++) Sn += Mn[We];
            return Sn;
          })(4, h), it = c * F;
          if (rt >= it || -rt >= it || (I = x - (nt + (N = x - nt)) + (N - z), C = O - (D + (N = O - D)) + (N - z), B = A - (L + (N = A - L)) + (N - _), T = R - (j + (N = R - j)) + (N - _), I === 0 && B === 0 && C === 0 && T === 0) || (it = f * F + s * Math.abs(rt), (rt += nt * T + j * I - (L * C + D * B)) >= it || -rt >= it)) return rt;
          N = (J = (V = I - ($ = (P = 134217729 * I) - (P - I))) * (X = j - (Y = (P = 134217729 * j) - (P - j))) - ((W = I * j) - $ * Y - V * Y - $ * X)) - (q = J - (K = (V = B - ($ = (P = 134217729 * B) - (P - B))) * (X = D - (Y = (P = 134217729 * D) - (P - D))) - ((tt = B * D) - $ * Y - V * Y - $ * X))), w[0] = J - (q + N) + (N - K), N = (H = W - ((U = W + q) - (N = U - W)) + (q - N)) - (q = H - tt), w[1] = H - (q + N) + (N - tt), N = (Q = U + q) - U, w[2] = U - (Q - N) + (q - N), w[3] = Q;
          const gt = o(4, h, 4, w, l);
          N = (J = (V = nt - ($ = (P = 134217729 * nt) - (P - nt))) * (X = T - (Y = (P = 134217729 * T) - (P - T))) - ((W = nt * T) - $ * Y - V * Y - $ * X)) - (q = J - (K = (V = L - ($ = (P = 134217729 * L) - (P - L))) * (X = C - (Y = (P = 134217729 * C) - (P - C))) - ((tt = L * C) - $ * Y - V * Y - $ * X))), w[0] = J - (q + N) + (N - K), N = (H = W - ((U = W + q) - (N = U - W)) + (q - N)) - (q = H - tt), w[1] = H - (q + N) + (N - tt), N = (Q = U + q) - U, w[2] = U - (Q - N) + (q - N), w[3] = Q;
          const Pt = o(gt, l, 4, w, d);
          N = (J = (V = I - ($ = (P = 134217729 * I) - (P - I))) * (X = T - (Y = (P = 134217729 * T) - (P - T))) - ((W = I * T) - $ * Y - V * Y - $ * X)) - (q = J - (K = (V = B - ($ = (P = 134217729 * B) - (P - B))) * (X = C - (Y = (P = 134217729 * C) - (P - C))) - ((tt = B * C) - $ * Y - V * Y - $ * X))), w[0] = J - (q + N) + (N - K), N = (H = W - ((U = W + q) - (N = U - W)) + (q - N)) - (q = H - tt), w[1] = H - (q + N) + (N - tt), N = (Q = U + q) - U, w[2] = U - (Q - N) + (q - N), w[3] = Q;
          const Qs = o(Pt, d, 4, w, u);
          return u[Qs - 1];
        })(g, k, S, b, y, p, E);
      }, e.orient2dfast = function(g, k, S, b, y, p) {
        return (k - p) * (S - y) - (g - y) * (b - p);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(fe, fe.exports)), fe.exports;
}
var Yn;
function $r() {
  if (Yn) return _e.exports;
  Yn = 1;
  var r = Tr(), t = Br, e = Dr(), n = Vr().orient2d;
  t.default && (t = t.default), _e.exports = s, _e.exports.default = s;
  function s(p, m, v) {
    m = Math.max(0, m === void 0 ? 2 : m), v = v || 0;
    var M = u(p), E = new r(16);
    E.toBBox = function($) {
      return {
        minX: $[0],
        minY: $[1],
        maxX: $[0],
        maxY: $[1]
      };
    }, E.compareMinX = function($, V) {
      return $[0] - V[0];
    }, E.compareMinY = function($, V) {
      return $[1] - V[1];
    }, E.load(p);
    for (var x = [], A = 0, O; A < M.length; A++) {
      var R = M[A];
      E.remove(R), O = w(R, O), x.push(O);
    }
    var z = new r(16);
    for (A = 0; A < x.length; A++) z.insert(d(x[A]));
    for (var _ = m * m, F = v * v; x.length; ) {
      var I = x.shift(), B = I.p, C = I.next.p, T = g(B, C);
      if (!(T < F)) {
        var N = T / _;
        R = o(E, I.prev.p, B, C, I.next.next.p, N, z), R && Math.min(g(R, B), g(R, C)) <= N && (x.push(I), x.push(w(R, I)), E.remove(R), z.remove(I), z.insert(d(I)), z.insert(d(I.next)));
      }
    }
    I = O;
    var P = [];
    do
      P.push(I.p), I = I.next;
    while (I !== O);
    return P.push(I.p), P;
  }
  function o(p, m, v, M, E, x, A) {
    for (var O = new t([], i), R = p.data; R; ) {
      for (var z = 0; z < R.children.length; z++) {
        var _ = R.children[z], F = R.leaf ? k(_, v, M) : a(v, M, _);
        F > x || O.push({
          node: _,
          dist: F
        });
      }
      for (; O.length && !O.peek().node.children; ) {
        var I = O.pop(), B = I.node, C = k(B, m, v), T = k(B, M, E);
        if (I.dist < C && I.dist < T && f(v, B, A) && f(M, B, A)) return B;
      }
      R = O.pop(), R && (R = R.node);
    }
    return null;
  }
  function i(p, m) {
    return p.dist - m.dist;
  }
  function a(p, m, v) {
    if (c(p, v) || c(m, v)) return 0;
    var M = S(p[0], p[1], m[0], m[1], v.minX, v.minY, v.maxX, v.minY);
    if (M === 0) return 0;
    var E = S(p[0], p[1], m[0], m[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var x = S(p[0], p[1], m[0], m[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (x === 0) return 0;
    var A = S(p[0], p[1], m[0], m[1], v.minX, v.maxY, v.maxX, v.maxY);
    return A === 0 ? 0 : Math.min(M, E, x, A);
  }
  function c(p, m) {
    return p[0] >= m.minX && p[0] <= m.maxX && p[1] >= m.minY && p[1] <= m.maxY;
  }
  function f(p, m, v) {
    for (var M = Math.min(p[0], m[0]), E = Math.min(p[1], m[1]), x = Math.max(p[0], m[0]), A = Math.max(p[1], m[1]), O = v.search({ minX: M, minY: E, maxX: x, maxY: A }), R = 0; R < O.length; R++)
      if (l(O[R].p, O[R].next.p, p, m)) return !1;
    return !0;
  }
  function h(p, m, v) {
    return n(p[0], p[1], m[0], m[1], v[0], v[1]);
  }
  function l(p, m, v, M) {
    return p !== M && m !== v && h(p, m, v) > 0 != h(p, m, M) > 0 && h(v, M, p) > 0 != h(v, M, m) > 0;
  }
  function d(p) {
    var m = p.p, v = p.next.p;
    return p.minX = Math.min(m[0], v[0]), p.minY = Math.min(m[1], v[1]), p.maxX = Math.max(m[0], v[0]), p.maxY = Math.max(m[1], v[1]), p;
  }
  function u(p) {
    for (var m = p[0], v = p[0], M = p[0], E = p[0], x = 0; x < p.length; x++) {
      var A = p[x];
      A[0] < m[0] && (m = A), A[0] > M[0] && (M = A), A[1] < v[1] && (v = A), A[1] > E[1] && (E = A);
    }
    var O = [m, v, M, E], R = O.slice();
    for (x = 0; x < p.length; x++)
      e(p[x], O) || R.push(p[x]);
    return y(R);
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
    var v = p[0] - m[0], M = p[1] - m[1];
    return v * v + M * M;
  }
  function k(p, m, v) {
    var M = m[0], E = m[1], x = v[0] - M, A = v[1] - E;
    if (x !== 0 || A !== 0) {
      var O = ((p[0] - M) * x + (p[1] - E) * A) / (x * x + A * A);
      O > 1 ? (M = v[0], E = v[1]) : O > 0 && (M += x * O, E += A * O);
    }
    return x = p[0] - M, A = p[1] - E, x * x + A * A;
  }
  function S(p, m, v, M, E, x, A, O) {
    var R = v - p, z = M - m, _ = A - E, F = O - x, I = p - E, B = m - x, C = R * R + z * z, T = R * _ + z * F, N = _ * _ + F * F, P = R * I + z * B, $ = _ * I + F * B, V = C * N - T * T, Y, X, q, U, H = V, W = V;
    V === 0 ? (X = 0, H = 1, U = $, W = N) : (X = T * $ - N * P, U = C * $ - T * P, X < 0 ? (X = 0, U = $, W = N) : X > H && (X = H, U = $ + T, W = N)), U < 0 ? (U = 0, -P < 0 ? X = 0 : -P > C ? X = H : (X = -P, H = C)) : U > W && (U = W, -P + T < 0 ? X = 0 : -P + T > C ? X = H : (X = -P + T, H = C)), Y = X === 0 ? 0 : X / H, q = U === 0 ? 0 : U / W;
    var J = (1 - Y) * p + Y * v, tt = (1 - Y) * m + Y * M, K = (1 - q) * E + q * A, Q = (1 - q) * x + q * O, nt = K - J, D = Q - tt;
    return nt * nt + D * D;
  }
  function b(p, m) {
    return p[0] === m[0] ? p[1] - m[1] : p[0] - m[0];
  }
  function y(p) {
    p.sort(b);
    for (var m = [], v = 0; v < p.length; v++) {
      for (; m.length >= 2 && h(m[m.length - 2], m[m.length - 1], p[v]) <= 0; )
        m.pop();
      m.push(p[v]);
    }
    for (var M = [], E = p.length - 1; E >= 0; E--) {
      for (; M.length >= 2 && h(M[M.length - 2], M[M.length - 1], p[E]) <= 0; )
        M.pop();
      M.push(p[E]);
    }
    return M.pop(), m.pop(), m.concat(M);
  }
  return _e.exports;
}
var Lr = $r();
const Xr = /* @__PURE__ */ Ir(Lr);
function Un(r, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (mn(r, (s) => {
    e.push([s[0], s[1]]);
  }), !e.length)
    return null;
  const n = Xr(e, t.concavity);
  return n.length > 3 ? ve([n], t.properties) : null;
}
const qn = Math.pow(2, -52), Ae = new Uint32Array(512);
class ze {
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
  static from(t, e = jr, n = Gr) {
    const s = t.length, o = new Float64Array(s * 2);
    for (let i = 0; i < s; i++) {
      const a = t[i];
      o[2 * i] = e(a), o[2 * i + 1] = n(a);
    }
    return new ze(o);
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
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, h = -1 / 0;
    for (let x = 0; x < i; x++) {
      const A = t[2 * x], O = t[2 * x + 1];
      A < a && (a = A), O < c && (c = O), A > f && (f = A), O > h && (h = O), this._ids[x] = x;
    }
    const l = (a + f) / 2, d = (c + h) / 2;
    let u = 0, w = 0, g = 0;
    for (let x = 0, A = 1 / 0; x < i; x++) {
      const O = fn(l, d, t[2 * x], t[2 * x + 1]);
      O < A && (u = x, A = O);
    }
    const k = t[2 * u], S = t[2 * u + 1];
    for (let x = 0, A = 1 / 0; x < i; x++) {
      if (x === u) continue;
      const O = fn(k, S, t[2 * x], t[2 * x + 1]);
      O < A && O > 0 && (w = x, A = O);
    }
    let b = t[2 * w], y = t[2 * w + 1], p = 1 / 0;
    for (let x = 0; x < i; x++) {
      if (x === u || x === w) continue;
      const A = Ur(k, S, b, y, t[2 * x], t[2 * x + 1]);
      A < p && (g = x, p = A);
    }
    let m = t[2 * g], v = t[2 * g + 1];
    if (p === 1 / 0) {
      for (let O = 0; O < i; O++)
        this._dists[O] = t[2 * O] - t[0] || t[2 * O + 1] - t[1];
      se(this._ids, this._dists, 0, i - 1);
      const x = new Uint32Array(i);
      let A = 0;
      for (let O = 0, R = -1 / 0; O < i; O++) {
        const z = this._ids[O], _ = this._dists[z];
        _ > R && (x[A++] = z, R = _);
      }
      this.hull = x.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(k, S, b, y, m, v) < 0) {
      const x = w, A = b, O = y;
      w = g, b = m, y = v, g = x, m = A, v = O;
    }
    const M = qr(k, S, b, y, m, v);
    this._cx = M.x, this._cy = M.y;
    for (let x = 0; x < i; x++)
      this._dists[x] = fn(t[2 * x], t[2 * x + 1], M.x, M.y);
    se(this._ids, this._dists, 0, i - 1), this._hullStart = u;
    let E = 3;
    n[u] = e[g] = w, n[w] = e[u] = g, n[g] = e[w] = u, s[u] = 0, s[w] = 1, s[g] = 2, o.fill(-1), o[this._hashKey(k, S)] = u, o[this._hashKey(b, y)] = w, o[this._hashKey(m, v)] = g, this.trianglesLen = 0, this._addTriangle(u, w, g, -1, -1, -1);
    for (let x = 0, A = 0, O = 0; x < this._ids.length; x++) {
      const R = this._ids[x], z = t[2 * R], _ = t[2 * R + 1];
      if (x > 0 && Math.abs(z - A) <= qn && Math.abs(_ - O) <= qn || (A = z, O = _, R === u || R === w || R === g)) continue;
      let F = 0;
      for (let N = 0, P = this._hashKey(z, _); N < this._hashSize && (F = o[(P + N) % this._hashSize], !(F !== -1 && F !== n[F])); N++)
        ;
      F = e[F];
      let I = F, B;
      for (; B = n[I], ct(z, _, t[2 * I], t[2 * I + 1], t[2 * B], t[2 * B + 1]) >= 0; )
        if (I = B, I === F) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let C = this._addTriangle(I, R, n[I], -1, -1, s[I]);
      s[R] = this._legalize(C + 2), s[I] = C, E++;
      let T = n[I];
      for (; B = n[T], ct(z, _, t[2 * T], t[2 * T + 1], t[2 * B], t[2 * B + 1]) < 0; )
        C = this._addTriangle(T, R, B, s[R], -1, s[T]), s[R] = this._legalize(C + 2), n[T] = T, E--, T = B;
      if (I === F)
        for (; B = e[I], ct(z, _, t[2 * B], t[2 * B + 1], t[2 * I], t[2 * I + 1]) < 0; )
          C = this._addTriangle(B, R, I, -1, s[I], s[B]), this._legalize(C + 2), s[B] = C, n[I] = I, E--, I = B;
      this._hullStart = e[R] = I, n[I] = e[T] = R, n[R] = T, o[this._hashKey(z, _)] = R, o[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
    }
    this.hull = new Uint32Array(E);
    for (let x = 0, A = this._hullStart; x < E; x++)
      this.hull[x] = A, A = n[A];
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
    return Math.floor(zr(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const f = a - a % 3, h = c + (t + 1) % 3, l = f + (a + 2) % 3, d = e[i], u = e[t], w = e[h], g = e[l];
      if (Yr(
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
        const S = n[l];
        if (S === -1) {
          let y = this._hullStart;
          do {
            if (this._hullTri[y] === l) {
              this._hullTri[y] = t;
              break;
            }
            y = this._hullPrev[y];
          } while (y !== this._hullStart);
        }
        this._link(t, S), this._link(a, n[i]), this._link(i, l);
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
function zr(r, t) {
  const e = r / (Math.abs(r) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function fn(r, t, e, n) {
  const s = r - e, o = t - n;
  return s * s + o * o;
}
function Yr(r, t, e, n, s, o, i, a) {
  const c = r - i, f = t - a, h = e - i, l = n - a, d = s - i, u = o - a, w = c * c + f * f, g = h * h + l * l, k = d * d + u * u;
  return c * (l * k - g * u) - f * (h * k - g * d) + w * (h * u - l * d) < 0;
}
function Ur(r, t, e, n, s, o) {
  const i = e - r, a = n - t, c = s - r, f = o - t, h = i * i + a * a, l = c * c + f * f, d = 0.5 / (i * f - a * c), u = (f * h - a * l) * d, w = (i * l - c * h) * d;
  return u * u + w * w;
}
function qr(r, t, e, n, s, o) {
  const i = e - r, a = n - t, c = s - r, f = o - t, h = i * i + a * a, l = c * c + f * f, d = 0.5 / (i * f - a * c), u = r + (f * h - a * l) * d, w = t + (i * l - c * h) * d;
  return { x: u, y: w };
}
function se(r, t, e, n) {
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
    ce(r, s, o), t[r[e]] > t[r[n]] && ce(r, e, n), t[r[o]] > t[r[n]] && ce(r, o, n), t[r[e]] > t[r[o]] && ce(r, e, o);
    const a = r[o], c = t[a];
    for (; ; ) {
      do
        o++;
      while (t[r[o]] < c);
      do
        i--;
      while (t[r[i]] > c);
      if (i < o) break;
      ce(r, o, i);
    }
    r[e + 1] = r[i], r[i] = a, n - o + 1 >= i - e ? (se(r, t, o, n), se(r, t, e, i - 1)) : (se(r, t, e, i - 1), se(r, t, o, n));
  }
}
function ce(r, t, e) {
  const n = r[t];
  r[t] = r[e], r[e] = n;
}
function jr(r) {
  return r[0];
}
function Gr(r) {
  return r[1];
}
class Wr {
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
class jn extends Wr {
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
function Re(r, t, e, n, s, o, i, a) {
  const c = ct(r, t, s, o, i, a), f = ct(e, n, s, o, i, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const h = ct(s, o, r, t, e, n), l = ct(i, a, r, t, e, n);
  return h > 0 && l > 0 || h < 0 && l < 0 ? !1 : c === 0 && f === 0 && h === 0 && l === 0 ? !(Math.max(s, i) < Math.min(r, e) || Math.max(r, e) < Math.min(s, i) || Math.max(o, a) < Math.min(t, n) || Math.max(t, n) < Math.min(o, a)) : !0;
}
class Kr {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class Jt extends Kr {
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
    const e = new Jt({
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
      const l = n[c], d = Ot(c);
      if (l === e)
        return this.protect(c);
      const u = It(c), w = n[u];
      if (w === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, w, l)) {
        c = u;
        break;
      }
      c = s[d];
    } while (c !== -1 && c !== o);
    let f = c, h = -1;
    for (; c !== -1; ) {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const l = s[c], d = It(c), u = It(l), w = Ot(l);
      if (l === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(c))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, e, n[c]) || this.isCollinear(t, e, n[l]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        n[c],
        n[l],
        n[d],
        n[u]
      )) {
        if (h === -1 && (h = c), n[u] === e) {
          if (c === h)
            throw new Error("Infinite loop: non-convex quadrilateral");
          c = h, h = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          n[u],
          n[l]
        ))
          c = u;
        else if (this.intersectSegments(
          t,
          e,
          n[w],
          n[u]
        ))
          c = w;
        else if (h === c)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(c), this.intersectSegments(
        t,
        e,
        n[d],
        n[u]
      ) && (h === -1 && (h = d), h === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      n[u] === e ? (f = u, c = h, h = -1) : this.intersectSegments(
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
      const S = t(g), b = t(k);
      return t(w).some((y) => S.includes(y) && b.includes(y));
    }, a = (w) => i(n[w * 3], n[w * 3 + 1], n[w * 3 + 2]), c = (w, g, k, S) => Math.sign(ct(w[g * 2], w[g * 2 + 1], w[k * 2], w[k * 2 + 1], w[S * 2], w[S * 2 + 1])), f = e.map((w) => {
      let g = 0;
      for (let k = 0; k < o; k++) g += c(w, n[k * 3], n[k * 3 + 1], n[k * 3 + 2]);
      return g < 0 ? -1 : 1;
    }), h = (w) => {
      if (this.consd.has(w)) return !1;
      const g = s[w];
      if (g === -1) return !1;
      const k = n[w], S = n[Ot(w)], b = n[It(w)], y = n[It(g)];
      return e.every((p, m) => c(p, b, k, y) === f[m] && c(p, y, S, b) === f[m]);
    };
    let l = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let w = 0; w < o; w++)
        if (a(w))
          for (let g = 0; g < 3; g++) {
            const k = w * 3 + g;
            if (!h(k)) continue;
            const S = s[k], b = n[k], y = n[Ot(k)], p = n[It(k)], m = n[It(S)];
            if (!(i(p, b, m) && i(m, y, p))) {
              this.protect(this.flipDiagonal(k)), l++, d = !0;
              break;
            }
          }
    }
    let u = 0;
    for (let w = 0; w < o; w++) a(w) && u++;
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
    const { triangles: e, halfedges: n } = this.del, s = this.flips, o = this.consd, i = n[t], a = It(t), c = Ot(t), f = It(i), h = Ot(i), l = n[a], d = n[f];
    if (o.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], n[t] = d, s.set(t, s.has(f)) || o.set(t, o.has(f)), d !== -1 && (n[d] = t), n[a] = f, e[i] = e[a], n[i] = l, s.set(i, s.has(a)) || o.set(i, o.has(a)), l !== -1 && (n[l] = i), n[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(i), this.markFlip(h), s.add(a), o.delete(a), s.add(f), o.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(i), this.updateVert(h), a;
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
    return Xe(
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
    return t === n || t === s || e === n || e === s ? !1 : Re(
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
  static intersectSegments = Re;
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
  let i = s?.snapshot ? Jt.restore(s.snapshot) : void 0;
  const a = i ? void 0 : ze.from(o);
  let c = i ? i.del : a, f = 0, h;
  const l = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || n)) {
    if (!i) {
      i = new Jt(c);
      try {
        i.constrainAll(t);
      } catch (S) {
        if (!n?.allowUnusableBoundary) throw S;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      s && (s.snapshot = i.snapshot());
    }
    const g = n ? s?.snapshot ?? i.snapshot() : void 0, k = (S) => {
      const b = Jt.restore(g);
      return b.constrainAll(S), b;
    };
    for (const S of n?.hull ?? [])
      try {
        i.constrainOne(S[0], S[1]), l.push(S);
      } catch {
        i = k(l);
      }
    n?.boundary && (h = Hr(i, n.boundary), h || (i = k(l))), n && ({ remaining: f } = i.forbidGroupTriangles(
      n.groupsOf,
      n.planes
    ), f -= h?.size ?? 0), c = i.del;
  }
  const d = [];
  for (let g = 0; g < c.triangles.length; g += 3)
    h?.has(g / 3) || d.push([c.triangles[g], c.triangles[g + 1], c.triangles[g + 2]]);
  const u = ["a", "b", "c"];
  return { tin: bt(
    d.map((g) => {
      const k = {}, S = g.map((b, y) => {
        const p = r.features[b], m = p.geometry.coordinates, v = [m[0], m[1]];
        return m.length === 3 ? v[2] = m[2] : k[u[y]] = p.properties[e], v;
      });
      return S[3] = S[0], ve([S], k);
    })
  ), remaining: f, hasBoundary: h !== void 0, hull: l };
}
function Hr(r, t) {
  try {
    r.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: n, halfedges: s } = r.del, o = (f) => {
    const h = n[f], l = n[Ot(f)];
    return e.get(h) === l || e.get(l) === h;
  }, i = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const h = Math.floor(f / 3);
    i.has(h) || (i.add(h), a.push(h));
  };
  for (let f = 0; f < s.length; f++)
    s[f] === -1 && !o(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let h = a[f] * 3; h < a[f] * 3 + 3; h++) {
      if (!e.has(n[h])) return;
      s[h] !== -1 && !o(h) && c(s[h]);
    }
  return i;
}
function te(r) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (r.forEach(([c, f], h) => {
    const l = `${c}:${f}`;
    t.has(l) || (t.add(l), e.push({ i: h, x: c, y: f }));
  }), e.length < 3) return [];
  const n = (c, f, h) => ct(c.x, c.y, f.x, f.y, h.x, h.y), s = [...e].sort((c, f) => c.x - f.x || c.y - f.y), o = (c) => {
    const f = [];
    for (const h of c) {
      for (; f.length >= 2 && n(f[f.length - 2], f[f.length - 1], h) <= 0; ) f.pop();
      f.push(h);
    }
    return f.pop(), f;
  }, i = [...o(s), ...o([...s].reverse())];
  if (i.length < 3) return [];
  const a = [];
  for (let c = 0; c < i.length; c++) {
    const f = i[c], h = i[(c + 1) % i.length], l = h.x - f.x, d = h.y - f.y, u = l * l + d * d, w = e.filter((k) => k !== f && k !== h && n(f, h, k) === 0).map((k) => ({ r: k, t: ((k.x - f.x) * l + (k.y - f.y) * d) / u })).filter(({ t: k }) => k > 0 && k < 1).sort((k, S) => k.t - S.t).map(({ r: k }) => k), g = [f, ...w, h];
    for (let k = 0; k + 1 < g.length; k++) a.push([g[k].i, g[k + 1].i]);
  }
  return a;
}
function le([r, t]) {
  return r < t ? `${r}-${t}` : `${t}-${r}`;
}
function Dt(r, t, e) {
  return Zt(r, { target: { geom: t, index: e } });
}
function Ht(r) {
  return Zt(r.properties.target.geom, {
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
    }, d = bt([
      ve([h], l)
    ]);
    return [f, d];
  }).reduce(
    (s, o) => (s[0].push(o[0]), s[1].push(o[1]), s),
    [[], []]
  );
}
const yn = [0.1, 0.15, 0.225, 0.34, 0.5];
function Jr(r, t) {
  return t ? r.hasBoundary !== t.hasBoundary ? r.hasBoundary : r.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function Hn(r, t, e) {
  return Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1]));
}
function Pe(r, t = -1) {
  let e = 0;
  for (const n of r.features) {
    const { a: s, b: o, c: i } = n.properties;
    if (![s, o, i].some(
      ({ index: l }) => typeof l == "string" && l.startsWith("b")
    ))
      continue;
    const [a, c, f] = n.geometry.coordinates[0];
    Hn(a, c, f) * Hn(s.geom, o.geom, i.geom) * t <= 0 && e++;
  }
  return e;
}
function oe(r, t, e) {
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
function Qr(r, t) {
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
  const { minx: a, maxx: c, miny: f, maxy: h, centroid: l } = r, d = c - a, u = h - f, w = e.forw.length, g = Array.from({ length: w }, () => []);
  let k = 1;
  for (const [M, E] of e.edges)
    M < n && g[M].push(k), g[E].push(k), E < n && k++;
  const S = (M) => M.slice(0, w).map(({ geometry: E }) => E.coordinates), b = te(S(e.forw)), y = {
    forw: b.filter((M) => !o.has(le(M))),
    bakw: te(S(e.bakw))
  }, p = [0], m = (M) => M >= w ? p : g[M];
  let v;
  for (const M of yn) {
    const E = i?.get(M) ?? { forwReuse: {} };
    i?.set(M, E);
    const x = E.vertices ?? (E.vertices = Qr(
      t(
        {
          ...r,
          minx: a - M * d,
          maxx: c + M * d,
          miny: f - M * u,
          maxy: h + M * u
        },
        !0
      ),
      e
    ));
    if (s && (x.length < 4 || !x.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = x.map(
      ({ forw: X, bakw: q }, U) => Dt(X, q, `b${U}`)
    ), O = bt([...e.forw, ...A]), R = bt([
      ...e.bakw,
      ...A.map(Ht)
    ]), z = [O, R].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [q, U]
            }
          }) => [q, U]
        )
      )
    ), F = s !== void 0 || oe(
      x.map((X) => X.forw),
      l.forw,
      -1
    ) && oe(
      x.map((X) => X.bakw),
      l.bakw,
      1
    ) ? x.map((X, q) => [
      w + q,
      w + (q + 1) % x.length
    ]) : void 0, I = { groupsOf: m, planes: z, boundary: F, allowUnusableBoundary: s !== void 0 }, B = s?.orientation ?? -1, C = dn(
      O,
      e.edges,
      "target",
      { ...I, hull: y.forw },
      E.forwReuse
    ), T = E.geographic ?? (E.geographic = (() => {
      const X = dn(R, e.edges, "target", {
        ...I,
        hull: y.bakw
      });
      return { built: X, flips: Pe(X.tin, B) };
    })()), N = T.built, P = C.tin, $ = {
      ...N.tin,
      features: [...N.tin.features]
    }, V = Pe(P, B) + T.flips, Y = {
      vertices: x,
      forw: P,
      bakw: $,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: V,
        remainingForbiddenTriangles: C.remaining + N.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && N.hasBoundary,
      forwHull: { all: b, applied: C.hull }
    };
    if (s) {
      if (s.accept(Y)) return Y;
      continue;
    }
    if (V === 0 && Y.hasBoundary)
      return Y;
    Jr(Y, v) && (v = Y);
  }
  return v;
}
const Qn = 1e-9;
function Zr(r, t) {
  const e = [[], [], [], []], n = [];
  return Object.keys(r).forEach((s) => {
    const o = r[s], i = o.forw, a = o.bakw, c = [
      i[0] - t.forw[0],
      i[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], h = { forw: c, bakw: f };
    if (n.push(h), c[0] === 0 || c[1] === 0)
      return;
    let l = 0;
    c[0] > 0 && (l += 1), c[1] > 0 && (l += 2), e[l].push(h);
  }), { perQuad: e, aggregate: n };
}
function Ps(r) {
  let t = 1 / 0, e = 0, n = 0;
  return r.forEach((s) => {
    const { forw: o, bakw: i } = s, a = Math.hypot(o[0], o[1]), c = Math.hypot(i[0], i[1]);
    if (c === 0) return;
    const f = a / c, h = Math.atan2(o[0], o[1]) - Math.atan2(i[0], i[1]);
    t = Math.min(t, f), e += Math.cos(h), n += Math.sin(h);
  }), isFinite(t) ? [t, Math.atan2(n, e)] : [1, 0];
}
const ti = 0.6, ei = 3, ni = 0.5;
function si(r) {
  let t = 0, e = 0, n = 0, s = 0;
  if (r.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], n += a[0] * a[0] + a[1] * a[1], s += i[0] * i[0] + i[1] * i[1];
  }), !(!(n > 0 && s > 0) || !(Math.hypot(t, e) / Math.sqrt(s * n) >= ni)))
    return [Math.hypot(t, e) / n, Math.atan2(e, t)];
}
function ri(r) {
  const t = (s) => Math.hypot(s.forw[0], s.forw[1]), e = Math.max(...r.map(t)), n = r.filter((s) => t(s) >= ti * e);
  return si(n.length >= ei ? n : r) ?? Ps(r);
}
function ii(r, t, e, n) {
  const { perQuad: s, aggregate: o } = Zr(r, t), i = s.every((h) => h.length > 0), a = e === "birdeye" ? i ? s : [o] : [o], c = n === "farLsq" ? ri : Ps, f = a.map((h) => c(h));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function oi(r, t) {
  let e = 0;
  return r[0] > t[0] && (e += 1), r[1] > t[1] && (e += 2), e;
}
function ai(r, t, e) {
  const n = [
    r[0] - t.forw[0],
    r[1] - t.forw[1]
  ], o = Math.sqrt(n[0] ** 2 + n[1] ** 2) / e[0], i = Math.atan2(n[0], n[1]) - e[1];
  return [
    t.bakw[0] + o * Math.sin(i),
    t.bakw[1] - o * Math.cos(i)
  ];
}
function ci(r, t, e, n) {
  const s = t[0] - r[0], o = t[1] - r[1];
  if (Math.abs(s) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = n[0] - e[0], a = n[1] - e[1], c = e[0] - r[0], f = e[1] - r[1], h = s * a - o * i;
  if (Math.abs(h) < 1e-12) return null;
  const l = (c * a - f * i) / h, d = (c * o - f * s) / h;
  return l <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: l, point: [r[0] + l * s, r[1] + l * o] };
}
function fi(r, t, e) {
  const n = e.length;
  let s = -1 / 0, o = null;
  for (let i = 0; i < n; i++) {
    const a = (i + 1) % n, c = ci(
      r,
      t,
      e[i].bakw,
      e[a].bakw
    );
    c && c.t > s && (s = c.t, o = c.point);
  }
  return o;
}
function De(r, t) {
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
    for (const h of [e, n]) {
      const l = (h - r[0]) / i;
      if (l > 0) {
        const d = r[1] + l * a;
        d >= s && d <= o && c.push({ t: l, x: h, y: d });
      }
    }
  if (a !== 0)
    for (const h of [s, o]) {
      const l = (h - r[1]) / a;
      if (l > 0) {
        const d = r[0] + l * i;
        d >= e && d <= n && c.push({ t: l, x: d, y: h });
      }
    }
  if (c.length === 0) return null;
  c.sort((h, l) => h.t - l.t);
  const f = c[0];
  return [f.x, f.y];
}
function li(r, t, e, n) {
  const s = r[0], o = r[1], i = t[0], a = t[1], c = e[0], f = e[1], h = n[0], l = n[1];
  if (!(Number.isFinite(s) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(h) && Number.isFinite(l)) || s === c || s === h || i === c || i === h || s === i && o === a || c === h && f === l) {
    const P = Ar(An([r, t]), An([e, n]));
    return P.features.length > 0 && P.features[0].geometry ? P.features[0].geometry.coordinates : null;
  }
  const d = s > i || s === i && o > a, u = d ? i : s, w = d ? a : o, g = d ? s : i, k = d ? o : a, S = c > h || c === h && f > l, b = S ? h : c, y = S ? l : f, p = S ? c : h, m = S ? f : l;
  let v, M, E, x, A, O, R, z;
  if (u < b) {
    if (g < b) return null;
    v = b, M = y, E = p, x = m, A = u, O = w, R = g, z = k;
  } else {
    if (p < u) return null;
    v = u, M = w, E = g, x = k, A = b, O = y, R = p, z = m;
  }
  const _ = ct(v, M, E, x, A, O), F = ct(v, M, E, x, R, z);
  if (_ > 0 && F > 0 || _ < 0 && F < 0) return null;
  const I = (z - O) * (E - v) - (R - A) * (x - M), B = (R - A) * (M - O) - (z - O) * (v - A), C = (E - v) * (M - O) - (x - M) * (v - A);
  if (I === 0) return null;
  const T = B / I, N = C / I;
  return T >= 0 && T <= 1 && N >= 0 && N <= 1 ? [v + T * (E - v), M + T * (x - M)] : null;
}
function ts(r, t, e) {
  const n = r.length, s = new Array(n).fill(1);
  for (const o of t)
    for (let i = 0; i < n; i++) {
      const a = (i + 1) % n, c = li(
        r[i].bakw,
        r[a].bakw,
        e.bakw,
        o.bakw
      );
      if (c) {
        const f = Math.sqrt(
          Math.pow(o.bakw[0] - e.bakw[0], 2) + Math.pow(o.bakw[1] - e.bakw[1], 2)
        ), h = Math.sqrt(
          Math.pow(c[0] - e.bakw[0], 2) + Math.pow(c[1] - e.bakw[1], 2)
        ), l = f / h;
        l > s[i] && (s[i] = l), l > s[a] && (s[a] = l);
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
  const { convexBuf: o, centroid: i, allGcps: a, minx: c, maxx: f, miny: h, maxy: l } = r, d = s ? void 0 : ii(o, i, t, n), w = [
    [c, h],
    [f, h],
    [f, l],
    [c, l]
  ].map((E) => ({
    forw: E,
    bakw: s ? s(E) : ai(
      E,
      i,
      d[oi(E, i.forw)]
    )
  }));
  if (w.sort(
    (E, x) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(x.forw[0] - i.forw[0], x.forw[1] - i.forw[1])
  ), s || ts(w, a, i), !e || r.ring?.cornersOnly) return w;
  const g = 4, k = w.map(
    (E) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1])
  ), S = w.map(
    (E) => Math.atan2(
      E.bakw[0] - i.bakw[0],
      -(E.bakw[1] - i.bakw[1])
    )
  );
  function b(E) {
    for (let x = 0; x < g; x++) {
      const A = (x + 1) % g, O = k[x], R = x < g - 1 ? k[A] : k[A] + 2 * Math.PI;
      let z = E;
      for (; z < O; ) z += 2 * Math.PI;
      for (; z >= O + 2 * Math.PI; ) z -= 2 * Math.PI;
      if (z >= O && z < R)
        return { i: x, j: A, frac: (z - O) / (R - O) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function y(E) {
    const { i: x, j: A, frac: O } = b(E), R = S[x];
    let _ = S[A] - R;
    for (; _ > Math.PI; ) _ -= 2 * Math.PI;
    for (; _ < -Math.PI; ) _ += 2 * Math.PI;
    return R + O * _;
  }
  const p = new Set(
    w.map(
      (E) => Math.floor(gn(E.forw, i.forw) / 10) % 36
    )
  ), m = a.map((E) => ({
    forw: E.forw,
    bakw: E.bakw,
    angleDeg: gn(E.forw, i.forw),
    forwDist: Math.hypot(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1])
  })), v = [];
  for (let E = 0; E < 36; E++) {
    if (p.has(E) || r.ring?.skipBins?.has(E)) continue;
    const x = E * 10, A = m.filter((N) => {
      if (N.forwDist === 0) return !1;
      const P = ((N.angleDeg - x) % 360 + 360) % 360;
      return P < 10 + Qn || P > 360 - Qn;
    });
    let O = null;
    if (A.length > 0) {
      const N = A.reduce((P, $) => $.forwDist > P.forwDist ? $ : P);
      O = Zn(i.forw, N.forw, c, f, h, l);
    }
    if (!O) {
      const N = (x + 5) % 360 * (Math.PI / 180), P = [
        i.forw[0] + Math.sin(N),
        i.forw[1] + Math.cos(N)
      ];
      O = Zn(i.forw, P, c, f, h, l);
    }
    if (!O) continue;
    const [R, z] = O, _ = 1e-9 * Math.max(f - c, l - h);
    if ([...w, ...v].some(
      (N) => Math.abs(N.forw[0] - R) <= _ && Math.abs(N.forw[1] - z) <= _
    )) continue;
    if (s) {
      v.push({ forw: O, bakw: s(O) });
      continue;
    }
    const F = [O[0] - i.forw[0], O[1] - i.forw[1]], I = Math.atan2(F[0], F[1]), B = y(I), C = [
      i.bakw[0] + Math.sin(B),
      i.bakw[1] - Math.cos(B)
    ], T = fi(i.bakw, C, w);
    T && v.push({ forw: O, bakw: T });
  }
  const M = [...w, ...v];
  return M.sort(
    (E, x) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(x.forw[0] - i.forw[0], x.forw[1] - i.forw[1])
  ), s || ts(M, a, i), M;
}
function Ds(r, t = !1) {
  return xn(r, "plain", t, t ? "farLsq" : "min");
}
function Cs(r, t = !1) {
  return xn(r, "birdeye", t, "min");
}
function Vs(r, t) {
  const e = /* @__PURE__ */ new Set();
  return xn(r, "plain", !0, "min", t).filter(({ forw: [n, s] }) => {
    const o = `${n}:${s}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
const es = (r) => typeof r == "string" && r.startsWith("b");
function hi(r, t) {
  const e = (n, s) => {
    for (let o = 0; o < 3; o++) {
      const i = n.g[o], a = n.g[(o + 1) % 3];
      if (s.g.every((c) => n.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(r, t) && !e(t, r);
}
function ui(r) {
  const t = r.features.map((a) => {
    const { a: c, b: f, c: h } = a.properties, l = [c.geom, f.geom, h.geom], d = a.geometry.coordinates[0].slice(0, 3), u = l.map(([S]) => S), w = l.map(([, S]) => S), g = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), k = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [c.index, f.index, h.index],
      f: d,
      g: l,
      sign: k,
      ratio: g * k,
      aux: [c.index, f.index, h.index].some(es),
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
        const h = t[o[f]];
        if (h.minx >= c.maxx) break;
        h.sign === 0 || h.miny >= c.maxy || c.miny >= h.maxy || !c.aux && !h.aux || hi(c, h) && (s.add(o[a]), s.add(o[f]));
      }
  }
  const i = /* @__PURE__ */ new Map();
  for (const a of s)
    t[a].ids.forEach((c, f) => {
      es(c) && i.set(String(c), t[a].f[f]);
    });
  return [...i.values()];
}
function jo(r) {
  return Be(r, 1 / 0);
}
const ns = 1e5, di = 16;
function Be(r, t) {
  return gi(r), new pi(r).findSegmentIntersections(t).map(
    (s) => Zt([s.x, s.y])
  );
}
function gi(r) {
  for (let t = 0, e = r.length; t < e; t++) {
    const n = r[t];
    me(n) || Qt(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${n}`
    );
    for (let s = 0, o = n.length; s < o; s++) {
      const i = n[s];
      (!me(i) || !Number.isFinite(i[0]) || !Number.isFinite(i[1])) && Qt(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${s}`,
        `coordinates=${JSON.stringify(i)}`
      );
    }
  }
}
class pi {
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
    (o != this._xx.length || this._xx.length != this._yy.length) && Qt("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new Pi(this._xx, this._yy);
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
    let a = 0, c, f, h;
    for (let l = 0; l < s; l++)
      c = n[l], c > 0 && (f = l * 4, h = Di(t, e, a, c), o[f++] = h[0], o[f++] = h[1], o[f++] = h[2], o[f] = h[3], a += c, i.mergeBounds(h));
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
    let c = n ? this._ii[s] : this._ii[s] + i - 1, f = c, h = 0;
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
    const e = this.getBounds(), n = e.ymin || 0, s = (e.ymax || 0) - n, o = this.calcSegmentIntersectionStripeCount(), i = new Uint32Array(o), a = o > 1 ? (y) => Math.floor((o - 1) * (y - n) / s) : () => 0, c = o + 1;
    let f;
    this.forEachSegment(
      (y, p, m, v) => {
        let M = a(v[y]);
        const E = a(v[p]);
        let x = 0;
        for (; i[M] = i[M] + 2, M != E; )
          x++, x > c && Qt(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const h = this.getUint32Array(vi(i));
    let l = 0;
    const d = [];
    bi(i, (y) => {
      const p = l;
      l += y, d.push(h.subarray(p, l));
    }), yi(i, 0), this.forEachSegment(
      (y, p, m, v) => {
        let M = a(v[y]);
        const E = a(v[p]);
        let x, A, O = 0;
        for (; x = i[M], i[M] = x + 2, A = d[M], A[x] = y, A[x + 1] = p, M != E; )
          O++, O > c && Qt(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const u = this.getVertexData(), w = t * di;
    let g = 0;
    const k = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), b = (y) => {
      g++;
      const p = Ri(y);
      return k.has(p) || (k.add(p), S.set(`${y.x}:${y.y}`, y)), S.size >= t || g >= w;
    };
    if (u.xx && u.yy)
      for (f = 0; f < o && !xi(d[f], u.xx, u.yy, b); f++)
        ;
    return Array.from(S.values());
  }
}
function Qt(...r) {
  const t = r.join(" ");
  throw new Error(t);
}
function me(r) {
  return r ? wi(r) ? !0 : mi(r) ? !1 : r.length === 0 ? !0 : r.length > 0 : !1;
}
function mi(r) {
  return r != null && r.toString === String.prototype.toString;
}
function wi(r) {
  return Array.isArray(r);
}
function vi(r, t) {
  me(r) || Qt("utils.sum() expects an array, received:", r);
  let e = 0, n;
  for (let s = 0, o = r.length; s < o; s++)
    n = r[s], n && (e += n);
  return e;
}
function bi(r, t, e) {
  if (!me(r))
    throw new Error(`#forEach() takes an array-like argument. ${r}`);
  for (let n = 0, s = r.length; n < s; n++)
    t.call(e, r[n], n);
}
function yi(r, t) {
  for (let e = 0, n = r.length; e < n; e++)
    r[e] = t;
  return r;
}
function xi(r, t, e, n) {
  const s = r.length - 2;
  let o, i, a, c, f, h, l, d, u, w, g, k, S, b, y, p, m;
  for (Fi(t, r), p = 0; p < s; ) {
    for (o = r[p], i = r[p + 1], f = t[o], h = t[i], u = e[o], w = e[i], m = p; m < s && (m += 2, a = r[m], l = t[a], !(h < l)); ) {
      if (g = e[a], c = r[m + 1], d = t[c], k = e[c], u >= g) {
        if (u > k && w > g && w > k) continue;
      } else if (u < k && w < g && w < k) continue;
      if (!(o == a || o == c || i == a || i == c) && (S = ki(
        f,
        u,
        h,
        w,
        l,
        g,
        d,
        k
      ), S && (b = [o, i], y = [a, c], n(rs(S, b, y, t, e)) || S.length == 4 && n(rs(S.slice(2), b, y, t, e)))))
        return !0;
    }
    p += 2;
  }
  return !1;
}
function ki(r, t, e, n, s, o, i, a) {
  const c = Mi(r, t, e, n, s, o, i, a);
  let f = null;
  return c && (f = Si(r, t, e, n, s, o, i, a), f ? Oi(r, t, e, n, s, o, i, a) && (f = null) : f = Ni(r, t, e, n, s, o, i, a)), f;
}
function Mi(r, t, e, n, s, o, i, a) {
  return he(r, t, e, n, s, o) * he(r, t, e, n, i, a) <= 0 && he(s, o, i, a, r, t) * he(s, o, i, a, e, n) <= 0;
}
function he(r, t, e, n, s, o) {
  return $s(r - s, t - o, e - s, n - o);
}
function $s(r, t, e, n) {
  return r * n - t * e;
}
function Si(r, t, e, n, s, o, i, a) {
  let c = Ne(r, t, e, n, s, o, i, a), f;
  return c && (f = _i(c[0], c[1], r, t, e, n, s, o, i, a), f == 1 ? c = Ne(e, n, r, t, s, o, i, a) : f == 2 ? c = Ne(s, o, i, a, r, t, e, n) : f == 3 && (c = Ne(i, a, s, o, r, t, e, n))), c && Ii(c, r, t, e, n, s, o, i, a), c;
}
function Ne(r, t, e, n, s, o, i, a) {
  const c = $s(e - r, n - t, i - s, a - o), f = 1e-18;
  let h;
  if (c === 0) return null;
  const l = he(s, o, i, a, r, t) / c;
  return c <= f && c >= -f ? h = Ei(r, t, e, n, s, o, i, a) : h = [r + l * (e - r), t + l * (n - t)], h;
}
function Ei(r, t, e, n, s, o, i, a) {
  let c = null;
  return !Ct(r, s, i) && !Ct(t, o, a) ? c = [r, t] : !Ct(e, s, i) && !Ct(n, o, a) ? c = [e, n] : !Ct(s, r, e) && !Ct(o, t, n) ? c = [s, o] : !Ct(i, r, e) && !Ct(a, t, n) && (c = [i, a]), c;
}
function Ct(r, t, e) {
  let n;
  return t < e ? n = r < t || r > e : t > e ? n = r > t || r < e : n = r != t, n;
}
function _i(r, t, ...e) {
  let n = -1, s = 1 / 0, o;
  for (let i = 0, a = 0, c = e.length; a < c; i++, a += 2)
    o = Ai(r, t, e[a], e[a + 1]), o < s && (s = o, n = i);
  return n;
}
function Ai(r, t, e, n) {
  const s = r - e, o = t - n;
  return s * s + o * o;
}
function Ii(r, t, e, n, s, o, i, a, c) {
  let f = r[0], h = r[1];
  f = Oe(f, t, n), f = Oe(f, o, a), h = Oe(h, e, s), h = Oe(h, i, c), r[0] = f, r[1] = h;
}
function Oe(r, t, e) {
  let n;
  return Ct(r, t, e) && (n = Math.abs(r - t) < Math.abs(r - e) ? t : e, r = n), r;
}
function Ni(r, t, e, n, s, o, i, a) {
  const c = Math.min(r, e, s, i), f = Math.max(r, e, s, i), h = Math.min(t, n, o, a), l = Math.max(t, n, o, a), d = l - h > f - c;
  let u = [];
  return (d ? qt(t, h, l) : qt(r, c, f)) && u.push(r, t), (d ? qt(n, h, l) : qt(e, c, f)) && u.push(e, n), (d ? qt(o, h, l) : qt(s, c, f)) && u.push(s, o), (d ? qt(a, h, l) : qt(i, c, f)) && u.push(i, a), (u.length != 2 && u.length != 4 || u.length == 4 && u[0] == u[2] && u[1] == u[3]) && (u = null), u;
}
function Oi(r, t, e, n, s, o, i, a) {
  return r == s && t == o || r == i && t == a || e == s && n == o || e == i && n == a;
}
function qt(r, t, e) {
  return r > t && r < e;
}
function Fi(r, t) {
  Ti(r, t), Ls(r, t, 0, t.length - 2);
}
function Ti(r, t) {
  for (let e = 0, n = t.length; e < n; e += 2)
    r[t[e]] > r[t[e + 1]] && Bi(t, e, e + 1);
}
function Bi(r, t, e) {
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
function Ri(r) {
  return `${r.a.join(",")};${r.b.join(",")}`;
}
class Pi {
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
function Di(r, t, e, n) {
  let s = e | 0;
  const o = isNaN(n) ? r.length - s : n + s;
  let i, a, c, f, h, l;
  if (o > 0)
    c = h = r[s], f = l = t[s];
  else return [void 0, void 0, void 0, void 0];
  for (s++; s < o; s++)
    i = r[s], a = t[s], i < c && (c = i), i > h && (h = i), a < f && (f = a), a > l && (l = a);
  return [c, f, h, l];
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
    return t instanceof we ? (n = t.xmin, s = t.ymin, o = t.xmax, i = t.ymax) : e.length == 3 ? (n = t, s = e[0], o = e[1], i = e[2]) : t.length == 4 ? (n = t[0], s = t[1], o = t[2], i = t[3]) : Qt("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(n, s, o, i) : (n < this.xmin && (this.xmin = n), s < this.ymin && (this.ymin = s), o > this.xmax && (this.xmax = o), i > this.ymax && (this.ymax = i)), this;
  }
}
function Ce(r) {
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
  const n = Ce(t.forw), s = Ce(t.bakw);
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
  const n = Ce(t.forw), s = Ce(t.bakw);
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
function ln(r, t = 1e-6) {
  const [e, n] = r[0], [s, o] = r[1], [i, a] = r[2];
  return Math.abs((s - e) * (a - n) - (i - e) * (o - n)) < t;
}
function Ci(r, t) {
  const e = /* @__PURE__ */ new Set();
  return r.forEach((n) => {
    if (n.length !== 2) return;
    const s = n.map((o) => `${t?.[o] ?? o}`);
    e.add(s.sort().join("-"));
  }), e;
}
function ue(r) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: r.properties[t],
    geom: r.geometry.coordinates[0][e]
  }));
}
const Vi = 10, $i = 64;
function zs(r) {
  let t = 0, e = 0;
  for (const [n, s] of r)
    t = Math.max(t, Math.abs(n), Math.abs(s)), e = Math.max(e, Math.hypot(n - r[0][0], s - r[0][1]));
  return $i * Number.EPSILON * t * e;
}
function de(r, t, e) {
  return ct(r[0], r[1], t[0], t[1], e[0], e[1]);
}
function Li(r, t) {
  const e = zs([r[0], r[1], t[0], t[1]]), n = de(t[0], t[1], r[0]), s = de(t[0], t[1], r[1]);
  if (!(n > e && s < -e || n < -e && s > e)) return !1;
  const i = de(r[0], r[1], t[0]), a = de(r[0], r[1], t[1]);
  return !(i > e && a > e || i < -e && a < -e);
}
function Xi(r) {
  return Math.abs(de(r[0], r[1], r[2])) <= zs(r);
}
function zi(r, t, e, n, s, o) {
  if (!r && !t) return !1;
  const i = r ? 0 : 1, a = 1 - i, c = e[i], f = e[a];
  if (!c || !f) return !1;
  const h = At(f.geom);
  let l = !1, d = !1;
  for (let u = 0; u <= 1; u++) {
    const w = n[u];
    if (!w) continue;
    const g = [String(w.prop.index), String(c.prop.index)].sort().join("-"), k = s[g];
    if (!k || k.length < 2) continue;
    const S = k.find(
      (O) => O.bakw !== o[i].bakw
    );
    if (!S) continue;
    const y = ue(S.bakw).find(
      (O) => String(O.prop.index) !== String(w.prop.index) && String(O.prop.index) !== String(c.prop.index)
    );
    if (!y) continue;
    l = !0;
    const p = At(y.geom), m = At(w.geom), v = At(c.geom), M = v[0] - m[0], E = v[1] - m[1], x = M * (h[1] - m[1]) - E * (h[0] - m[0]), A = M * (p[1] - m[1]) - E * (p[0] - m[0]);
    if (x * A > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function Yi(r, t, e, n) {
  if (!r && !t) return !1;
  if (e[0] && e[1] && n[0] && n[1]) {
    const s = n.map((h) => At(h.geom)), o = e.map((h) => At(h.geom)), i = s[1][0] - s[0][0], a = s[1][1] - s[0][1], c = i * (o[0][1] - s[0][1]) - a * (o[0][0] - s[0][0]), f = i * (o[1][1] - s[0][1]) - a * (o[1][0] - s[0][0]);
    return c * f < 0;
  }
  return !1;
}
function Ui(r, t, e, n, s) {
  const o = Ci(e, n), i = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < Vi; c++) {
    let f = !1;
    for (const h of Object.keys(t)) {
      if (i.has(h)) continue;
      i.add(h);
      const l = t[h];
      if (!l || l.length < 2) continue;
      const d = h.split("-");
      if (d.length !== 2 || o.has(h)) continue;
      const u = ue(l[0].bakw), w = ue(l[1].bakw), g = ue(l[0].forw), k = ue(l[1].forw), S = d.map(
        (T) => u.find((N) => `${N.prop.index}` === T) || w.find((N) => `${N.prop.index}` === T)
      ), b = d.map(
        (T) => g.find((N) => `${N.prop.index}` === T) || k.find((N) => `${N.prop.index}` === T)
      );
      if (S.some((T) => !T) || b.some((T) => !T))
        continue;
      const y = [u, w].map(
        (T) => T.find((N) => !d.includes(`${N.prop.index}`))
      ), p = [g, k].map(
        (T) => T.find((N) => !d.includes(`${N.prop.index}`))
      );
      if (y.some((T) => !T) || p.some((T) => !T))
        continue;
      const m = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((T) => At(T)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((T) => At(T)), M = l[0].forw.geometry.coordinates[0].slice(0, 3).map((T) => At(T)), E = l[1].forw.geometry.coordinates[0].slice(0, 3).map((T) => At(T)), x = ln(m), A = ln(v), O = s ? ln : Xi, R = O(M), z = O(E), _ = zi(
        x,
        A,
        y,
        S,
        t,
        l
      ), F = Yi(
        R,
        z,
        y,
        S
      );
      if (!(_ || F || as(
        At(y[0].geom),
        v
      ) || as(
        At(y[1].geom),
        m
      )))
        continue;
      const B = b.map(
        (T) => At(T.geom)
      ), C = p.map(
        (T) => At(T.geom)
      );
      if (s) {
        const T = qi([
          ...B,
          ...C
        ]), N = ji(T), P = cs(
          B[0],
          B[1],
          C[0]
        ) + cs(
          B[0],
          B[1],
          C[1]
        );
        if (!pn(N, P))
          continue;
      } else if (!Li(
        B,
        C
      ))
        continue;
      os(t, l[0], r), os(t, l[1], r), S.forEach((T) => {
        if (!T) return;
        const N = [
          T.geom,
          y[0].geom,
          y[1].geom,
          T.geom
        ], P = {
          a: T.prop,
          b: y[0].prop,
          c: y[1].prop
        }, $ = ve([N], P), V = un($);
        Xs(t, {
          forw: V,
          bakw: $
        }, r);
      }), f = !0, a = !0;
    }
    if (!f) break;
  }
  return a;
}
function At(r) {
  return [r[0], r[1]];
}
function as(r, t) {
  const [e, n] = t[0], [s, o] = t[1], [i, a] = t[2], c = i - e, f = a - n, h = s - e, l = o - n, d = r[0] - e, u = r[1] - n, w = c * c + f * f, g = c * h + f * l, k = c * d + f * u, S = h * h + l * l, b = h * d + l * u, y = w * S - g * g;
  if (y === 0) return !1;
  const p = 1 / y, m = (S * k - g * b) * p, v = (w * b - g * k) * p, M = 1e-9;
  return m >= -M && v >= -M && m + v <= 1 + M;
}
function qi(r) {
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
function ji(r) {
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
const Gi = (r) => typeof r == "string" && r.startsWith("b");
function Wi(r, t) {
  const e = (n, s) => {
    for (let o = 0; o < 3; o++) {
      const i = n.g[o], a = n.g[(o + 1) % 3];
      if (s.g.every((c) => n.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(r, t) && !e(t, r);
}
function Ki(r, t, e) {
  if (t.length === 0) return [];
  const n = r.features.map((g) => {
    const { a: k, b: S, c: b } = g.properties, y = [k.geom, S.geom, b.geom], [p, m, v] = g.geometry.coordinates[0], M = y.map(([O]) => O), E = y.map(([, O]) => O), x = Math.sign(ct(p[0], p[1], m[0], m[1], v[0], v[1])), A = Math.sign(ct(y[0][0], y[0][1], y[1][0], y[1][1], y[2][0], y[2][1]));
    return {
      ids: [k.index, S.index, b.index].map(String),
      g: y,
      sign: A,
      ratio: x * A,
      aux: [k.index, S.index, b.index].some(Gi),
      minx: Math.min(...M),
      maxx: Math.max(...M),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), s = n.map((g) => g.ratio), o = s.reduce((g, k) => g + k, 0) < 0 ? -1 : 1, i = (g, k) => g < k ? `${g}|${k}` : `${k}|${g}`, a = /* @__PURE__ */ new Map();
  n.forEach((g, k) => {
    for (let S = 0; S < 3; S++) {
      const b = i(g.ids[S], g.ids[(S + 1) % 3]), y = a.get(b);
      y ? y.push(k) : a.set(b, [k]);
    }
  });
  const c = ([g, k]) => i(String(e[g]), String(e[k])), f = /* @__PURE__ */ new Set();
  for (const g of t) for (const k of a.get(c(g)) ?? []) f.add(k);
  const h = (g) => n[g].aux || f.has(g), l = /* @__PURE__ */ new Set();
  n.forEach((g, k) => {
    h(k) && (s[k] === 0 || s[k] !== o) && l.add(k);
  });
  const d = n.map((g, k) => k).sort((g, k) => n[g].minx - n[k].minx);
  for (let g = 0; g < d.length; g++) {
    const k = n[d[g]];
    if (k.sign !== 0)
      for (let S = g + 1; S < d.length; S++) {
        const b = n[d[S]];
        if (b.minx >= k.maxx) break;
        b.sign === 0 || b.miny >= k.maxy || k.miny >= b.maxy || !h(d[g]) && !h(d[S]) || Wi(k, b) && (l.add(d[g]), l.add(d[S]));
      }
  }
  if (l.size === 0) return [];
  const u = t.filter((g) => (a.get(c(g)) ?? []).some((k) => l.has(k)));
  if (u.length > 0) return u;
  const w = /* @__PURE__ */ new Set();
  for (const g of l) for (const k of n[g].ids) k.startsWith("b") || w.add(k);
  return t.filter(
    ([g, k]) => w.has(String(e[g])) || w.has(String(e[k]))
  );
}
const ie = 0, Ve = (r) => r + 1, $t = 1, Ft = 2, fs = 4, ls = 1e-6, Hi = 0.2, Ji = 4, Ys = Math.sign(
  Xe(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), dt = (r) => [
  r[0],
  r[1]
];
function hs(r) {
  const t = r.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const n = r[e], s = r[(e + 1) % t], o = r[(e + 2) % t];
    if (Vt(n, s, o) === 0 && (n[0] - s[0]) * (o[0] - s[0]) + (n[1] - s[1]) * (o[1] - s[1]) > 0)
      return !1;
    for (let i = e + 2; i < t; i++) {
      if (e === 0 && i === t - 1) continue;
      const a = r[i], c = r[(i + 1) % t];
      if (Re(n[0], n[1], s[0], s[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const us = 2 ** 26;
function at(r, t) {
  return r < t ? r * us + t : t * us + r;
}
const Vt = (r, t, e) => Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1])), Fe = (r, t, e) => Math.abs((t[0] - r[0]) * (e[1] - r[1]) - (e[0] - r[0]) * (t[1] - r[1]));
class Qi {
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
          const c = i[a], f = i[(a + 1) % 3], h = i[(a + 2) % 3], l = at(c, f);
          if (n.has(l)) continue;
          const d = s.get(l);
          if (d.length !== 2) continue;
          const u = d[0] === o ? d[1] : d[0], w = this.triangles[u].find((S) => S !== c && S !== f), g = [
            [c, w, h],
            [w, f, h]
          ], k = e([i, this.triangles[u]], g, at(h, w));
          if (k) {
            for (const S of k) n.add(S);
            return this.triangles[o] = g[0], this.triangles[u] = g[1], !0;
          }
        }
    }
    return !1;
  }
}
class Ye {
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
      forw: dt(e),
      bakw: dt(n),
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
    return i === ie ? this.forbiddenBoundary++ : i !== void 0 && this.forbiddenEdge++, s;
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
    n === ie ? this.forbiddenBoundary-- : n !== void 0 && this.forbiddenEdge--;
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
    return Vt(o.forw, i.forw, a.forw) * Vt(o.bakw, i.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, n, s = this.vertexAt) {
    if (!this.ok(t, e, n, s)) return !1;
    const o = s(t), i = s(e), a = s(n);
    return Fe(o.forw, i.forw, a.forw) >= ls && Fe(o.bakw, i.bakw, a.bakw) >= ls;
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
    const [e, n, s] = this.triangles.get(t), o = Vt(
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
        const c = i[a], f = i[(a + 1) % 3], h = this.byEdge.get(at(c, f));
        if (h.length > 2) return;
        if (!(h.length === 2 && t.has(h[0]) && t.has(h[1]))) {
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
    const n = (D) => ({
      ok: !1,
      reason: D
    });
    if (!e.unlimited && t.size > this.triangles.size * Hi)
      return n("tooLarge");
    const s = new Set(e.remove ?? []), o = [], i = /* @__PURE__ */ new Set();
    let a = 0;
    for (const D of t) {
      const L = this.positive(D);
      if (!L) return n("notDisk");
      for (let j = 0; j < 3; j++) {
        const rt = L[j], it = L[(j + 1) % 3], gt = this.byEdge.get(at(rt, it));
        if (gt.length > 2) return n("notDisk");
        gt.length === 2 && t.has(gt[0]) && t.has(gt[1]) || gt.length === 1 && (s.has(rt) || s.has(it)) || (gt.length === 1 && a++, o.push([rt, it]), i.add(rt).add(it));
      }
    }
    if (o.length < 3) return n("notDisk");
    const c = new Set(e.add ?? []);
    for (const D of t)
      for (const L of this.triangles.get(D))
        !i.has(L) && !s.has(L) && c.add(L);
    for (const D of s) {
      if (i.has(D)) return n("notDisk");
      for (const L of this.byVertex.get(D))
        if (!t.has(L)) return n("notDisk");
    }
    for (const D of e.move?.keys() ?? [])
      if (!c.has(D)) return n("notDisk");
    const f = (D) => {
      const L = e.move?.get(D), j = this.vertices.get(D);
      return L ? { ...j, ...L } : j;
    }, h = e.outerRing;
    if (h) {
      if (h.some((D) => !c.has(D))) return n("boundary");
      for (const D of ["forw", "bakw"])
        if (!hs(h.map((L) => f(L)[D])))
          return n("boundary");
    }
    const l = [...i, ...c], d = new Map(l.map((D, L) => [D, L])), u = /* @__PURE__ */ new Set(), w = [];
    for (const [D, L] of o)
      u.add(at(D, L)), w.push([d.get(D), d.get(L)]);
    const g = /* @__PURE__ */ new Set();
    if (h)
      for (let D = 0; D < h.length; D++) {
        const L = h[D], j = h[(D + 1) % h.length];
        g.add(at(L, j)), w.push([d.get(L), d.get(j)]);
      }
    const k = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([D, L]) => at(D, L))
    );
    for (const D of t) {
      const L = this.triangles.get(D);
      for (let j = 0; j < 3; j++) {
        const rt = L[j], it = L[(j + 1) % 3], gt = at(rt, it);
        u.has(gt) || (S.add(gt), (this.edgeFlags.get(gt) ?? 0) & ($t | Ft) && (s.has(rt) || s.has(it) || b.has(gt) || k.set(gt, [rt, it])));
      }
    }
    for (const [D, L] of e.constrain ?? []) {
      if (!d.has(D) || !d.has(L)) return n("constraint");
      const j = at(D, L);
      !u.has(j) && !g.has(j) && k.set(j, [D, L]);
    }
    for (const [D, L] of k.values())
      w.push([d.get(D), d.get(L)]);
    let y;
    const p = [];
    try {
      const D = ze.from(l.map((rt) => f(rt).forw));
      if (D.triangles.length === 0) return n("constraint");
      let L = new Jt(D, w);
      const j = (e.soft ?? []).filter(
        ([rt, it]) => d.has(rt) && d.has(it) && !u.has(at(rt, it)) && !g.has(at(rt, it)) && !k.has(at(rt, it))
      );
      if (j.length > 0) {
        const rt = L.snapshot();
        for (const it of j)
          try {
            L.constrainOne(d.get(it[0]), d.get(it[1])), p.push([it[0], it[1], it[2]]);
          } catch {
            L = Jt.restore(rt), L.constrainAll(
              p.map(([gt, Pt]) => [
                d.get(gt),
                d.get(Pt)
              ])
            );
          }
      }
      y = L.del;
    } catch {
      return n("constraint");
    }
    const { triangles: m, halfedges: v } = y, M = m.length / 3, E = (D) => f(l[D]).forw;
    let x = 0, A = 0;
    for (let D = 0; D < M; D++) {
      const L = E(m[D * 3]), j = E(m[D * 3 + 1]), rt = E(m[D * 3 + 2]), it = Fe(L, j, rt);
      if (it > A) {
        const gt = Vt(L, j, rt);
        gt !== 0 && (A = it, x = gt);
      }
    }
    if (x === 0) return n("count");
    const O = /* @__PURE__ */ new Map();
    for (let D = 0; D < m.length; D++)
      O.set(m[D] * l.length + m[Ot(D)], D);
    const R = /* @__PURE__ */ new Set();
    for (const [D, L] of o) {
      const j = d.get(D), rt = d.get(L), it = O.get(
        x > 0 ? j * l.length + rt : rt * l.length + j
      );
      if (it === void 0) return n("pointOutside");
      R.add(it);
    }
    const z = (D) => g.size > 0 && g.has(at(l[m[D]], l[m[Ot(D)]])), _ = /* @__PURE__ */ new Set(), F = [];
    for (const D of R) {
      const L = Math.floor(D / 3);
      _.has(L) || (_.add(L), F.push(L));
    }
    for (let D = 0; D < F.length; D++)
      for (let L = F[D] * 3; L < F[D] * 3 + 3; L++) {
        if (R.has(L) || z(L)) continue;
        const j = v[L];
        if (j === -1 || R.has(j)) return n("pointOutside");
        const rt = Math.floor(j / 3);
        _.has(rt) || (_.add(rt), F.push(rt));
      }
    for (const D of R) {
      const L = v[D];
      if (L !== -1 && !R.has(L) && _.has(Math.floor(L / 3)))
        return n("pointOutside");
    }
    for (let D = 0; D < m.length; D++) {
      if (!z(D) || !_.has(Math.floor(D / 3))) continue;
      const L = v[D];
      if (L !== -1 && _.has(Math.floor(L / 3))) return n("boundary");
    }
    const I = [], B = /* @__PURE__ */ new Set();
    for (const D of _) {
      const L = l[m[D * 3]], j = l[m[D * 3 + 1]], rt = l[m[D * 3 + 2]];
      B.add(L).add(j).add(rt), I.push(x === this.forwSign ? [L, j, rt] : [L, rt, j]);
    }
    for (const D of c) if (!B.has(D)) return n("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [D, L, j] of I)
      C.add(at(D, L)).add(at(L, j)).add(at(j, D));
    for (const D of k.keys())
      if (!C.has(D)) return n("constraint");
    for (const D of g)
      if (!C.has(D)) return n("boundary");
    const T = p.map(([D, L]) => at(D, L)).filter((D) => C.has(D)), N = /* @__PURE__ */ new Set([
      ...u,
      ...g,
      ...k.keys(),
      ...T
    ]), P = new Qi(I), $ = (D) => Vt(f(D[0]).forw, f(D[1]).forw, f(D[2]).forw) === this.forwSign && this.okNew(D[0], D[1], D[2], f), V = (D) => this.forbiddenGroup(D[0], D[1], D[2]) !== void 0, Y = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : P.repair(
      (D) => !this.okNew(D[0], D[1], D[2], f),
      (D, L) => L.every($) ? [] : void 0,
      N
    );
    if (!Y) {
      for (const D of P.triangles) if (!$(D)) return n("notStrict");
    }
    let q = 0;
    for (const D of t) {
      const [L, j, rt] = this.triangles.get(D);
      this.forbiddenGroup(L, j, rt) !== void 0 && q++;
    }
    const U = () => P.triangles.filter(V).length, H = [];
    let W = 0;
    if (U() > q && (W = P.repair(
      V,
      (D, L, j) => {
        if (L.every($) && !(L.filter(V).length >= D.filter(V).length))
          return H.push(j), [j];
      },
      N,
      () => U() <= q
    ), U() > q && !Y))
      return n("forbidden");
    I.splice(0, I.length, ...P.triangles);
    for (const [D, L] of e.move ?? []) {
      const j = this.vertices.get(D);
      j.forw = dt(L.forw), j.bakw = dt(L.bakw);
    }
    const J = [...t];
    for (const D of J) this.removeTriangle(D);
    const tt = I.map(([D, L, j]) => this.addTriangle(D, L, j));
    for (const D of S) {
      const L = (this.edgeFlags.get(D) ?? 0) & ~fs;
      L && this.byEdge.has(D) ? this.edgeFlags.set(D, L) : this.edgeFlags.delete(D);
    }
    for (const [D, L] of e.release ?? [])
      !s.has(D) && !s.has(L) && this.clearFlag(D, L, $t);
    for (const [D, L, j] of e.constrain ?? [])
      j && this.setFlag(D, L, j);
    for (const [D, L, j] of p)
      j && this.hasEdge(D, L) && this.setFlag(D, L, j);
    for (const D of H)
      this.byEdge.has(D) && this.edgeFlags.set(D, (this.edgeFlags.get(D) ?? 0) | fs);
    for (const D of s) this.dropVertex(D);
    h && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const K = new Set(J), Q = new Set(tt);
    let nt = 0;
    return e.noPolish || (nt = this.polish(
      o,
      Ji * o.length,
      K,
      Q,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...K],
      added: [...Q],
      soft: p.map(([D, L]) => [D, L]),
      flips: {
        overlap: X,
        forbidden: W,
        polish: nt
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
      (S, b) => (S === t || S === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), f = a[c], h = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(i[1]).find((S) => S !== t && S !== e), u = [
      [f, d, l],
      [d, h, l]
    ], w = this.vertexAt;
    for (const [S, b, y] of u)
      if (Vt(w(S).forw, w(b).forw, w(y).forw) <= 0 || !o && !this.okNew(S, b, y)) return;
    const g = (S) => S.filter(([b, y, p]) => this.forbiddenGroup(b, y, p) !== void 0).length, k = i.map((S) => this.triangles.get(S));
    if (!(g(u) > g(k))) {
      for (const S of [...i])
        this.removeTriangle(S), s?.has(S) ? s.delete(S) : n?.add(S);
      for (const [S, b, y] of u) {
        const p = this.forwSign > 0 ? this.addTriangle(S, b, y) : this.addTriangle(S, y, b);
        s?.add(p);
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
  polish(t, e, n, s, o = !1) {
    const i = [...t];
    let a = 0;
    for (let c = 0; c < i.length && c < e; c++) {
      const [f, h] = i[c], l = at(f, h);
      if ((this.edgeFlags.get(l) ?? 0) !== 0) continue;
      const d = this.byEdge.get(l);
      if (!d || d.length !== 2) continue;
      const u = this.positive(d[0]);
      if (!u) continue;
      const w = this.triangles.get(d[1]).find((p) => p !== f && p !== h), [g, k, S, b] = [...u, w].map((p) => this.vertices.get(p).forw);
      if (Xe(g[0], g[1], k[0], k[1], S[0], S[1], b[0], b[1]) * Ys <= 0)
        continue;
      const y = this.flipEdge(f, h, n, s, o);
      y && (a++, i.push(...y));
    }
    return a > 0 && this.revision++, a;
  }
  /**
   * 接続を変えずに、頂点の座標だけを変える（地理面だけの移動。設計書 §4.3）。星の三角形の `bad` を
   * 判定し直す。採ってよいかどうか（星の三角形が全部 okNew か）は、呼び出し側が先に確かめる。
   */
  relocate(t, e, n) {
    const s = this.vertices.get(t);
    s.forw = dt(e), s.bakw = dt(n);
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
    const e = new Ye(this.sigma, this.forwSign);
    for (const [n, s] of this.vertices)
      e.vertices.set(
        n,
        t ? s : {
          ref: s.ref,
          forw: dt(s.forw),
          bakw: dt(s.bakw),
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
            if (!((this.edgeFlags.get(at(a, c)) ?? 0) & $t) && this.flipEdge(a, c)) {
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
      k === ie ? e++ : k !== void 0 && n++, s += Fe(
        this.vertices.get(u).forw,
        this.vertices.get(w).forw,
        this.vertices.get(g).forw
      ) / 2;
      for (const [S, b] of [
        [u, w],
        [w, g],
        [g, u]
      ]) {
        const y = at(S, b);
        i.set(y, (i.get(y) ?? 0) + 1), this.byEdge.get(y)?.includes(d) || (o = !1), this.byVertex.get(S)?.has(d) || (o = !1);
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
      const u = this.triangles.get(d[0]), w = this.triangles.get(d[1]), g = u.filter((m) => w.includes(m)), k = u.find((m) => !w.includes(m)), S = w.find((m) => !u.includes(m));
      if (g.length !== 2 || k === void 0 || S === void 0) {
        h++;
        continue;
      }
      const [b, y] = g.map((m) => this.vertices.get(m).forw);
      Vt(b, y, this.vertices.get(k).forw) * Vt(b, y, this.vertices.get(S).forw) !== -1 && h++;
    }
    c !== this.triangles.size * 3 && (o = !1);
    let l = 0;
    for (const [d, u] of this.edgeFlags)
      u & $t && !this.byEdge.has(d) && l++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((d) => this.bad.has(d)),
      indexMatches: o,
      nonManifoldEdges: a,
      boundarySimple: this.computeBoundarySimple(),
      missingRequired: l,
      forbiddenBoundary: e,
      forbiddenEdge: n,
      forbiddenMatches: e === this.forbiddenBoundary && n === this.forbiddenEdge,
      forwArea: s,
      forwFolds: h,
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
    const { a: w, b: g, c: k } = u.properties, [S, b, y] = [w, g, k].map(({ index: m }) => o.get(m));
    if (!S || !b || !y) return;
    const p = ds(S.forw, b.forw, y.forw);
    a += p, i += p * ds(S.bakw, b.bakw, y.bakw);
  }
  if ((i < 0 ? -1 : 1) !== s) return;
  const c = new Ye(s, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, h = /* @__PURE__ */ new Map(), l = r.map(() => []);
  let d = 1;
  for (const [u, w] of e)
    u < n && l[u].push(d), l[w].push(d), w < n && d++;
  r.forEach((u, w) => {
    const { index: g, geom: k } = u.properties.target, S = typeof g == "string" && g.startsWith("b"), b = c.addVertex(
      S ? { kind: "boundary", order: f.ring.length } : typeof g == "number" ? { kind: "gcp", id: g } : { kind: "edgeNode", edge: -1, order: w },
      u.geometry.coordinates,
      k,
      S ? [ie] : l[w]
    );
    h.set(g, b), f.indexOf.set(b, g), (S ? f.ring : f.interior).push(b);
  });
  for (const u of t.features) {
    const { a: w, b: g, c: k } = u.properties;
    c.addTriangle(h.get(w.index), h.get(g.index), h.get(k.index));
  }
  for (const [u, w] of e)
    c.setFlag(f.interior[u], f.interior[w], $t);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Zi(r) {
  return {
    mesh: r.mesh.clone(!0),
    indexOf: new Map(r.indexOf),
    interior: [...r.interior],
    ring: [...r.ring]
  };
}
function to(r) {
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
function Us(r, t) {
  const { mesh: e } = r, n = r.ring.length;
  for (let g = 0; g < n; g++)
    if (e.byEdge.get(at(r.ring[g], r.ring[(g + 1) % n]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const g of r.ring) {
    let k = 0;
    for (const S of e.byVertex.get(g)) {
      const b = e.triangles.get(S);
      for (let y = 0; y < 3; y++) {
        const p = b[y], m = b[(y + 1) % 3];
        (p === g || m === g) && e.byEdge.get(at(p, m)).length === 1 && k++;
      }
    }
    if (k !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const s = new Set(t.extra ?? []);
  for (const g of r.ring)
    for (const k of e.byVertex.get(g)) s.add(k);
  const o = (t.addPoints ?? []).map(({ index: g, forw: k, bakw: S }) => ({
    index: g,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, k, S)
  })), i = t.vertices.map(
    ({ forw: g, bakw: k }, S) => e.addVertex({ kind: "boundary", order: S }, g, k, [ie])
  ), a = [...r.interior, ...o.map(({ vertex: g }) => g)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [g, k] of e.edgeFlags)
    k & Ft && f.push([g, k]);
  for (const [g, k] of f)
    k & ~Ft ? e.edgeFlags.set(g, k & ~Ft) : e.edgeFlags.delete(g);
  const h = [], l = [];
  for (const [g, k] of t.hull) {
    const S = a[g], b = a[k];
    if (S === void 0 || b === void 0 || c.has(S) || c.has(b)) continue;
    h.push([S, b]);
    const y = e.byEdge.get(at(S, b));
    y && !y.every((p) => s.has(p)) ? e.setFlag(S, b, Ft) : l.push([S, b, Ft]);
  }
  const d = e.replace(s, {
    ...t.edit,
    remove: [...r.ring, ...t.edit?.remove ?? []],
    add: [...i, ...o.map(({ vertex: g }) => g), ...t.edit?.add ?? []],
    outerRing: i,
    replacesWholeBoundary: !0,
    soft: l,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!d.ok) {
    for (const g of [...i].reverse()) e.dropVertex(g);
    for (const { vertex: g } of [...o].reverse()) e.dropVertex(g);
    for (const [g, k] of e.edgeFlags)
      k & Ft && (k & ~Ft ? e.edgeFlags.set(g, k & ~Ft) : e.edgeFlags.delete(g));
    for (const [g, k] of f) e.edgeFlags.set(g, (e.edgeFlags.get(g) ?? 0) | k);
    return d;
  }
  for (const g of r.ring) r.indexOf.delete(g);
  i.forEach((g, k) => r.indexOf.set(g, `b${k}`));
  for (const { index: g, vertex: k } of o) r.indexOf.set(k, g);
  r.ring = i, r.interior = a;
  const u = new Map(a.map((g, k) => [g, k])), w = [];
  for (const [g, k] of h)
    e.hasEdge(g, k) && (e.setFlag(g, k, Ft), w.push([u.get(g), u.get(k)]));
  return { ok: !0, applied: w, removed: d.removed, added: d.added };
}
function eo(r) {
  const { mesh: t } = r;
  let e = 0;
  for (const n of t.bad)
    t.triangles.get(n).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const no = 4, ps = 32, so = 1, ro = 0.4, qs = 4, io = 1e-4, js = 0.25, oo = 0.01, jt = (r, t) => String(r) < String(t) ? `${r}|${t}` : `${t}|${r}`;
function hn(r, t, e) {
  const n = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), s = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = r.features.map((f) => {
    const { a: h, b: l, c: d } = f.properties, [u, w, g] = f.geometry.coordinates[0];
    s.add(jt(h.index, l.index)), s.add(jt(h.index, d.index)), s.add(jt(l.index, d.index));
    const k = Math.sign(ct(u[0], u[1], w[0], w[1], g[0], g[1])) * Math.sign(ct(h.geom[0], h.geom[1], l.geom[0], l.geom[1], d.geom[0], d.geom[1]));
    return k > 0 ? o++ : k < 0 && i++, {
      ids: [String(h.index), String(l.index), String(d.index)],
      paper: [u, w, g],
      geo: [h.geom, l.geom, d.geom],
      sign: k
    };
  }), c = e.filter(([f, h]) => !s.has(jt(n[f].id, n[h].id)));
  return { points: n, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: c };
}
function Gs(r) {
  return [r.foot[0] + r.height * r.normal[0], r.foot[1] + r.height * r.normal[1]];
}
function ao(r, [t, e], { lambda: n = js, epsilon: s = io } = {}) {
  const { points: o, majority: i } = r, a = o[t], c = o[e], f = o.reduce((I, B) => I + B.paper[0], 0) / o.length, h = o.reduce((I, B) => I + B.paper[1], 0) / o.length, l = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, h));
  if (l === 0) return;
  const d = l * i, u = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], w = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], g = Math.hypot(u[0], u[1]), k = Math.hypot(w[0], w[1]);
  if (!(g > 0 && k > 0)) return;
  const S = [];
  for (const I of o) {
    if (I === a || I === c) continue;
    const B = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], I.geo[0], I.geo[1]);
    if (B * d >= 0) continue;
    const C = ((I.geo[0] - a.geo[0]) * w[0] + (I.geo[1] - a.geo[1]) * w[1]) / (k * k), T = ((I.paper[0] - a.paper[0]) * u[0] + (I.paper[1] - a.paper[1]) * u[1]) / (g * g);
    C > 0 && C < 1 && T > 0 && T < 1 && S.push({ id: I.id, u: C, t: T, d: Math.abs(B) / k });
  }
  const b = S.length > 0;
  b || S.push({ u: 0.5, t: 0.5, d: 0 });
  const y = S.reduce((I, B) => B.d > I.d ? B : I);
  let p = 0;
  for (const I of S)
    p = Math.max(p, I.u <= y.u ? I.d * y.u / I.u : I.d * (1 - y.u) / (1 - I.u));
  p *= 1 + n;
  const m = [-u[1] / g * l, u[0] / g * l], v = [-w[1] / k * d, w[0] / k * d], M = (I) => [
    a.paper[0] + I * u[0] + s * g * m[0],
    a.paper[1] + I * u[1] + s * g * m[1]
  ], E = (I, B, C, T) => ({
    paper: M(I),
    foot: [a.geo[0] + B * w[0], a.geo[1] + B * w[1]],
    normal: v,
    height: C,
    chord: k,
    protrusion: y.d,
    ...T === void 0 ? {} : { anchor: T }
  }), x = [E(y.t, y.u, p, b ? y.id : void 0)], A = [...S].sort((I, B) => I.u - B.u), O = [{ u: 0, d: 0 }], R = (I, B, C) => (B.u - I.u) * (C.d - I.d) - (B.d - I.d) * (C.u - I.u);
  for (const I of [...A, { u: 1, d: 0 }]) {
    for (; O.length >= 2 && R(O[O.length - 2], O[O.length - 1], I) >= 0; ) O.pop();
    O.push(I);
  }
  const z = n * y.d, _ = [];
  let F = 0;
  for (const I of O.slice(1, -1))
    I.t === void 0 || !(I.t > F) || (F = I.t, _.push(E(I.t, I.u, I.d + z, b ? I.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && _.length > 1 ? [x, _] : [x]
  };
}
function co(r, t, e, { lambda: n = js, mu: s = oo, maxIterations: o = qs } = {}) {
  let i = r.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const c = e(i.map(({ ray: l }) => [l.paper, Gs(l)]));
    if (!c) return;
    let f = !1;
    const h = /* @__PURE__ */ new Set();
    for (const [l, { ray: d }] of i.entries()) {
      const u = `e${t + l}`;
      let w = -1 / 0, g = 1 / 0, k = 0;
      for (const p of c.triangles) {
        const m = p.ids.indexOf(u);
        if (m < 0) continue;
        p.sign !== c.majority && k++;
        const v = p.geo[(m + 1) % 3], M = p.geo[(m + 2) % 3], E = Math.sign(
          ct(
            p.paper[m][0],
            p.paper[m][1],
            p.paper[(m + 1) % 3][0],
            p.paper[(m + 1) % 3][1],
            p.paper[(m + 2) % 3][0],
            p.paper[(m + 2) % 3][1]
          )
        ), x = ct(d.foot[0], d.foot[1], v[0], v[1], M[0], M[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], M[0], M[1]) - x, O = E * c.majority;
        if (A === 0) {
          x * O <= 0 && (w = 1 / 0);
          continue;
        }
        const R = -x / A;
        A * O > 0 ? w = Math.max(w, R) : g = Math.min(g, R);
      }
      if (!(w < g)) {
        h.add(l);
        continue;
      }
      const S = Math.min(Math.max(n * Math.max(w, d.protrusion), s * d.chord), (g - w) / 2), b = Math.max(w, 0) + S, y = Math.abs(b - d.height) > 1e-9 * d.chord;
      (k > 0 || y) && (y && (f = !0), d.height = b);
    }
    if (h.size > 0 && (i = i.filter((l, d) => !h.has(d)), f = !0), !f) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function fo(r, t) {
  const e = (i) => typeof i == "string" && i.startsWith("e") && Number(i.slice(1)) >= t ? Number(i.slice(1)) : void 0, n = /* @__PURE__ */ new Set();
  for (const { ids: i } of r.triangles)
    n.add(jt(i[0], i[1])), n.add(jt(i[0], i[2])), n.add(jt(i[1], i[2]));
  const s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [i, a] of r.hullEdges) {
    const c = n.has(jt(r.points[i].id, r.points[a].id));
    for (const f of [i, a]) {
      const h = e(r.points[f].id);
      h !== void 0 && (o.add(h), c || s.add(h));
    }
  }
  for (const i of r.points) {
    const a = e(i.id);
    a !== void 0 && !o.has(a) && s.add(a);
  }
  return s;
}
function lo(r, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let n = [], s = [], o = t, i = r.snapshot();
  const a = /* @__PURE__ */ new Set(), c = so * r.baseCost;
  e.budget = c;
  const f = r.buildCost();
  let h = 0;
  const l = () => h * ro + r.buildCost() - f, d = () => l() >= c, u = (b) => {
    if (!d())
      return e.builds++, h++, r.measure(b);
  }, w = (b) => [b.paper, Gs(b)], g = (b, y, p) => {
    const m = co(
      b.map(({ ray: v }) => v),
      y,
      (v) => u([...n, ...v]),
      { maxIterations: p }
    );
    return m?.rays.map((v, M) => ({ ray: v, edge: b[m.kept[M]].edge }));
  }, k = (b, y) => b.length === y.length && b.every(({ ray: p }, m) => Math.abs(p.height - y[m].ray.height) <= 1e-9 * p.chord), S = (b) => {
    if (b.length === 0 || n.length + b.length > ps) return !1;
    const y = r.edgeBase + n.length;
    let p = g(b, y, 1), m = !1;
    for (; p && p.length > 0 && !d(); ) {
      const v = [...n, ...p.map(({ ray: A }) => w(A))];
      e.builds++;
      const M = r.build(v, Math.max(1, Math.ceil(c - l()))), E = M ? fo(M.analysis, y) : void 0;
      if (M && E.size === 0)
        return s = s.concat(
          p.map(({ ray: A, edge: O }, R) => ({
            node: y + R,
            kind: "hullEdge",
            edge: O,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), n = v, o = M, i = r.snapshot(), !0;
      if (r.restore(i), M && E.size < p.length) {
        p = p.filter((A, O) => !E.has(y + O));
        continue;
      }
      if (m) return !1;
      m = !0;
      const x = g(p, y, qs);
      if (!x || k(x, p)) return !1;
      p = x;
    }
    return !1;
  };
  for (let b = 1; b <= no && !d(); b++) {
    const { analysis: y } = o, p = [];
    for (const v of y.dropped) {
      const M = v.map((x) => y.points[x].paper.join(",")).join("|");
      if (a.has(M) || (a.add(M), n.length + p.length + 1 > ps)) continue;
      const E = ao(y, v);
      E && p.push(E);
    }
    if (p.length === 0) break;
    e.rounds = b;
    const m = (v, M) => M.map((E) => ({ ray: E, edge: v.edge }));
    if (S(p.flatMap((v) => m(v, v.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const v of p)
      for (const [M, E] of v.variants.entries()) {
        if (d()) break;
        if (S(m(v, E))) {
          e.perEdge++, M > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return r.restore(i), e.cost = l(), { pairs: n, records: s, result: o.result, diagnostics: e };
}
const ho = 256 * Number.EPSILON, Ws = 4, uo = 1e-9;
function go(r) {
  const t = Math.abs(r);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const n = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(n, 1) - 1023 - 52);
}
function po(r) {
  let t = 0;
  for (const e of r)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function mo(r, t, e = Ws) {
  const n = (o) => {
    let i = 0;
    for (let c = 1; c < o.length; c++)
      i += Math.sqrt(
        Math.pow(o[c][0] - o[c - 1][0], 2) + Math.pow(o[c][1] - o[c - 1][1], 2)
      );
    const a = go(po(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, s = ho + e * (n(r) + n(t));
  return Math.min(s, uo);
}
function wo(r, t, e) {
  const n = new Int32Array(r.length).fill(-1), s = new Int32Array(t.length).fill(-1), o = r.length - 2, i = t.length - 2;
  if (o < 1 || i < 1) return { illstToMerc: n, mercToIllst: s };
  const a = (m, v) => Math.abs(t[v + 1][3] - r[m + 1][3]) <= e;
  let c = o, f = -1, h = i, l = -1;
  for (let m = 0; m < o; m++)
    for (let v = 0; v < i; v++)
      a(m, v) && (c = Math.min(c, m), f = Math.max(f, m), h = Math.min(h, v), l = Math.max(l, v));
  if (f < 0) return { illstToMerc: n, mercToIllst: s };
  const d = f - c + 1, u = l - h + 1, w = u + 1, g = new Int32Array((d + 1) * w), k = new Float64Array((d + 1) * w), S = new Uint8Array((d + 1) * w), b = (m, v, M, E) => m > M || m === M && v < E;
  for (let m = 1; m <= d; m++)
    for (let v = 1; v <= u; v++) {
      const M = m * w + v, E = M - w, x = M - 1;
      let A = g[E], O = k[E], R = 0;
      b(g[x], k[x], A, O) && (A = g[x], O = k[x], R = 1);
      const z = c + m - 1, _ = h + v - 1;
      if (a(z, _)) {
        const F = E - 1, I = g[F] + 1, B = k[F] + Math.abs(t[_ + 1][3] - r[z + 1][3]);
        b(I, B, A, O) && (A = I, O = B, R = 2);
      }
      g[M] = A, k[M] = O, S[M] = R;
    }
  let y = d, p = u;
  for (; y > 0 && p > 0; ) {
    const m = S[y * w + p];
    if (m === 2) {
      const v = c + y - 1 + 1, M = h + p - 1 + 1;
      n[v] = M, s[M] = v, y--, p--;
    } else m === 0 ? y-- : p--;
  }
  return { illstToMerc: n, mercToIllst: s };
}
function Ks(r, t, e = Ws) {
  const n = bn(r.length - 2, t.length - 2);
  if (n) throw new Error(`interpolateEdgeNodes: ${n}`);
  const s = mo(r, t, e), o = [r, t].map((l) => {
    const d = l.map((w, g, k) => {
      if (g === 0) return 0;
      const S = k[g - 1];
      return Math.sqrt(
        Math.pow(w[0] - S[0], 2) + Math.pow(w[1] - S[1], 2)
      );
    }), u = d.reduce((w, g, k) => k === 0 ? [0] : (w.push(w[k - 1] + g), w), []);
    return u.map((w, g, k) => {
      const S = w / k[k.length - 1];
      return [l[g], d[g], u[g], S];
    });
  }), { illstToMerc: i, mercToIllst: a } = wo(o[0], o[1], s), c = [i, a], f = (l, d) => {
    for (let u = 1; u < d.length - 1; u++)
      if (Math.abs(d[u][3] - l) <= s) return !0;
    return !1;
  }, h = [];
  return o.forEach((l, d) => {
    const u = o[d ? 0 : 1];
    l.forEach((w, g) => {
      if (g === 0 || g === l.length - 1) return;
      const k = w[0], S = w[3], b = c[d][g];
      if (b >= 0) {
        d === 0 && h.push([k, u[b][0], S]);
        return;
      }
      if (!f(S, u))
        for (let y = 0; y < u.length - 1; y++) {
          const p = u[y], m = u[y + 1], v = p[3], M = m[3];
          if (v < S && M > S) {
            const E = (S - v) / (M - v), x = [
              (m[0][0] - p[0][0]) * E + p[0][0],
              (m[0][1] - p[0][1]) * E + p[0][1]
            ];
            h.push(
              d === 0 ? [k, x, S] : [x, k, S]
            );
            return;
          }
        }
    });
  }), h.sort((l, d) => l[2] - d[2]);
}
const vo = 5e-3, bo = 0.999, ms = 1e-9, yo = (r, t) => {
  const e = Math.atan2(r[0] - t[0], r[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function ws(r, t) {
  const e = De(r, t), n = yo(r, t) - e * 10;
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
    const { mesh: e } = t, n = (h) => e.vertices.get(h);
    this.ring = t.ring.map((h) => n(h).bakw);
    const s = [...t.gcps, ...t.nodeOrder()], o = new Set(t.supplements.map(({ vertex: h }) => h));
    for (const h of s)
      o.has(h) || (this.sum[0] += n(h).forw[0], this.sum[1] += n(h).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const i = (h) => {
      const l = te(s.map((d) => n(d)[h]));
      for (const [d, u] of l)
        this.hullVertices.add(s[d]), this.hullVertices.add(s[u]);
      return l.map(([d]) => n(s[d])[h]);
    };
    this.hull = { forw: i("forw"), bakw: i("bakw") };
    const a = t.gcps.map((h) => n(h).forw[0]), c = t.gcps.map((h) => n(h).forw[1]);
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
    for (const h of s) {
      const { forw: l } = n(h), d = this.forwDistance(l);
      if (d !== 0)
        for (const u of ws(l, this.centroid.forw))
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
      const a = this.ring[i], c = this.ring[(i + 1) % this.ring.length], f = c[0] - a[0], h = c[1] - a[1], l = f * s - h * n;
      if (l === 0) continue;
      const d = (f * (a[1] - e[1]) - h * (a[0] - e[0])) / l, u = (n * (a[1] - e[1]) - s * (a[0] - e[0])) / l;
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
        const f = c.vertex, { forw: h, bakw: l } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < bo) || c.gcp && (h[0] === n.minx || h[0] === n.maxx || h[1] === n.miny || h[1] === n.maxy))
          return;
        c.counted && (s -= h[0], o -= h[1], i--);
      }
      if (c.to) {
        const { forw: f, bakw: h } = c.to;
        if (!vs(this.hull.forw, f) || !vs(this.hull.bakw, h) || c.gcp && !(f[0] > n.minx && f[0] < n.maxx && f[1] > n.miny && f[1] < n.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of ws(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(h) < 1)) return;
        c.counted && (s += f[0], o += f[1], i++);
      }
    }
    if (!(i === 0 || !(Math.hypot(
      s / i - this.mean0[0],
      o / i - this.mean0[1]
    ) <= vo * this.diagonal)))
      return { sum: [s, o], count: i };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const bs = (r, t, e) => Math.sign(ct(r[0], r[1], t[0], t[1], e[0], e[1])), xo = 1024 * 2 ** -51, ko = 1024 * Number.EPSILON;
function Mo(r, t) {
  return typeof t != "number" || !Number.isFinite(r) || !Number.isFinite(t) ? !1 : Math.abs(r - t) <= xo + ko * Math.max(Math.abs(r), Math.abs(t));
}
class So {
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
      const [o, i] = Fs(e, s);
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
        forw: dt(n),
        bakw: dt(s)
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
        Mo(a, i[c]) || n++;
      });
    }), n;
  }
  /** 対応点と必須エッジ（`setPoints`・`setEdges` に入れる形。座標は内部の座標系）と、その id の並び。 */
  inputs() {
    const t = (n) => this.mesh.vertices.get(n), e = new Map(this.gcps.map((n, s) => [n, s]));
    return {
      points: this.gcps.map((n) => [
        dt(t(n).forw),
        dt(t(n).bakw)
      ]),
      edges: this.edges.map((n) => [
        n.forwNodes.map(dt),
        n.bakwNodes.map(dt),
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
    const { mesh: t, context: e } = this, n = (h) => t.vertices.get(h), s = (h) => [
      dt(n(h).forw),
      dt(n(h).bakw)
    ], o = this.indexTable(), i = {};
    i.version = e.version, i.points = this.gcps.map(s), i.weight_buffer = {};
    const a = this.ring.map(s);
    if (e.outer?.outerTransform === "worldFile")
      i.outerTransform = "worldFile", i.worldFile = e.outer.worldFile, i.vertices_points = a;
    else {
      const h = this.centroid;
      i.centroid_point = [
        dt(h.forw),
        dt(h.bakw)
      ], i.vertices_params = this.verticesParams(), i.vertices_points = a;
    }
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return i.strict_status = f, i.tins_points = [
      [...t.triangles.values()].map(
        (h) => h.map((l) => o.get(l))
      )
    ], !c && f === "strict_error" && e.kinks_points && (i.kinks_points = e.kinks_points), i.yaxisMode = e.yaxisMode, i.vertexMode = e.vertexMode, i.strictMode = e.strictMode, e.bounds ? (i.bounds = e.bounds, i.boundsPolygon = e.boundsPolygon, e.hasXy && (i.xy = e.xy), e.hasWh && (i.wh = e.wh)) : i.wh = e.wh, i.edges = this.edges.map(
      (h) => [
        h.forwNodes.map(dt),
        h.bakwNodes.map(dt),
        [o.get(h.start), o.get(h.end)]
      ]
    ), i.edgeNodes = this.nodeOrder().map(s), this.supplements.length > 0 && (i.supplementPairs = this.supplements.map((h) => ({
      node: Number(o.get(h.vertex).slice(1)),
      kind: h.kind,
      edge: h.edge.map((l) => o.get(l)),
      ...h.anchor === void 0 ? {} : { anchor: o.get(h.anchor) }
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
  let h = 0, l = 0;
  for (const m of r.tins_points[0]) {
    const [v, M, E] = m.map(f);
    if (!v || !M || !E) return { reason: "inconsistent" };
    const x = bs(v[0], M[0], E[0]);
    l += x, h += x * bs(v[1], M[1], E[1]);
  }
  if ((h < 0 ? -1 : 1) !== s) return { reason: "orientation" };
  const d = new Ye(s, l < 0 ? -1 : 1), u = new So(d, {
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
  o.forEach(([m, v], M) => {
    const E = e.points?.[M] ?? M, x = d.addVertex({ kind: "gcp", id: E }, m, v);
    u.gcps.push(x), u.pointVertex.set(E, x), w.set(M, x);
  });
  const g = r.edges ?? [];
  if (u.edges = g.map(
    ([m, v, [M, E]], x) => ({
      id: e.edges?.[x] ?? x,
      start: w.get(M),
      end: w.get(E),
      forwNodes: m.map(dt),
      bakwNodes: v.map(dt),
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
  i.forEach(([m, v], M) => {
    const E = k.get(M);
    let x;
    if (E !== void 0) {
      const A = u.edges[E];
      x = d.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        m,
        v,
        [Ve(A.id)]
      ), A.nodes.push(x);
    } else
      x = d.addVertex(
        { kind: "supplement", key: `s${u.nextSupplement++}` },
        m,
        v
      );
    w.set(`e${M}`, x);
  });
  for (const m of u.edges) {
    const v = Ve(m.id);
    d.vertices.get(m.start).groups.push(v), d.vertices.get(m.end).groups.push(v);
  }
  a.forEach(([m, v], M) => {
    const E = d.addVertex({ kind: "boundary", order: M }, m, v, [
      ie
    ]);
    u.ring.push(E), w.set(`b${M}`, E);
  });
  const S = new Map(
    (r.supplementPairs ?? []).map((m) => [m.node, m])
  );
  for (let m = 0; m < i.length; m++) {
    if (k.has(m)) continue;
    const v = S.get(m), M = v?.edge.map((E) => w.get(E));
    if (!v || !M || M.some((E) => E === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && w.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    u.supplements.push({
      vertex: w.get(`e${m}`),
      kind: v.kind,
      edge: M,
      ...v.anchor === void 0 ? {} : { anchor: w.get(v.anchor) }
    });
  }
  if (r.centroid_point)
    u.centroid = {
      forw: dt(r.centroid_point[0]),
      bakw: dt(r.centroid_point[1])
    };
  else if (n !== "worldFile") return { reason: "inconsistent" };
  for (const m of r.tins_points[0]) {
    const [v, M, E] = m.map((x) => w.get(x));
    d.addTriangle(v, M, E);
  }
  const b = (m) => m < c ? w.get(m) : w.get(`e${m - c}`);
  for (const [m, v] of t) {
    const M = b(m), E = b(v);
    if (M === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(M, E, $t);
  }
  const y = [...u.gcps, ...u.nodeOrder()], p = te(
    y.map((m) => d.vertices.get(m).forw)
  );
  for (const [m, v] of p)
    d.hasEdge(y[m], y[v]) && d.setFlag(y[m], y[v], Ft);
  return d.boundarySimple = d.computeBoundarySimple(), { model: u };
}
const Eo = 3, pt = (r) => ({ ok: !1, reason: r }), Hs = { overlap: 0, forbidden: 0, polish: 0 }, xs = (r, t, e) => ct(r[0], r[1], t[0], t[1], e[0], e[1]), $e = (r, t) => r[0] === t[0] && r[1] === t[1];
function Ue(r, t, e) {
  const n = (a) => r.vertices.get(a).forw, s = (a) => {
    const c = r.positive(a);
    return c !== void 0 && c.every((f, h) => xs(n(f), n(c[(h + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= r.triangles.size; a++) {
    const c = r.positive(i);
    if (!c) break;
    let f, h = !1;
    for (let l = 0; l < 3 && f === void 0; l++) {
      const d = c[l], u = c[(l + 1) % 3];
      xs(n(d), n(u), t) >= 0 || (h = !0, f = r.byEdge.get(at(d, u)).find((w) => w !== i));
    }
    if (!h) return { triangle: i, path: o };
    if (f === void 0) break;
    i = f, o.push(i);
  }
  for (const a of r.triangles.keys())
    if (s(a)) return { triangle: a, path: [a] };
}
function Js(r, t, e) {
  const n = (i) => r.vertices.get(i).forw, s = /* @__PURE__ */ new Set([e]), o = [e];
  for (let i = 0; i < o.length; i++) {
    const a = r.triangles.get(o[i]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((r.edgeFlags.get(f) ?? 0) & ($t | Ft)))
        for (const h of r.byEdge.get(f)) {
          if (s.has(h)) continue;
          const l = r.positive(h);
          if (!l) continue;
          const [d, u, w] = l.map(n);
          Xe(
            d[0],
            d[1],
            u[0],
            u[1],
            w[0],
            w[1],
            t[0],
            t[1]
          ) * Ys > 0 && (s.add(h), o.push(h));
        }
    }
  }
  return s;
}
function ks(r, t, e, n) {
  const s = Ue(r, t, n);
  if (!s) return;
  const o = (f) => r.vertices.get(f).forw, i = (f) => {
    const h = r.triangles.get(f);
    for (let l = 0; l < 3; l++) {
      const d = o(h[l]), u = o(h[(l + 1) % 3]);
      if (Re(t[0], t[1], e[0], e[1], d[0], d[1], u[0], u[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([s.triangle]), c = [s.triangle];
  for (let f = 0; f < c.length; f++) {
    const h = r.triangles.get(c[f]);
    for (let l = 0; l < 3; l++)
      for (const d of r.byEdge.get(at(h[l], h[(l + 1) % 3])))
        a.has(d) || !i(d) || (a.add(d), c.push(d));
  }
  return a;
}
function qe(r, t, e) {
  if (e?.force) return () => r.resetBand();
  const n = r.band(), s = n?.keeps(r, t);
  if (!(!n || !s))
    return () => n.commit(s);
}
function je(r, t, e, n) {
  let s = t, o;
  for (let i = 0; i <= Eo; i++) {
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
function Ge(r, t, e, n) {
  const { mesh: s } = r, o = (p) => e && p === e.vertex ? e : s.vertices.get(p), i = /* @__PURE__ */ new Set(), a = [], c = [], f = [], h = s.triangles.keys().next().value;
  if (h === void 0) return pt("unsupported");
  if (e) {
    const p = s.star(e.vertex);
    if (p.size === 0) return pt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of p) i.add(v);
    const m = s.vertices.get(e.vertex);
    if (!$e(e.forw, m.forw)) {
      const v = Ue(s, e.forw, p.values().next().value);
      if (!v) return pt("pointOutside");
      if (s.triangles.get(v.triangle).some((M) => M !== e.vertex && $e(s.vertices.get(M).forw, e.forw)))
        return pt("duplicate");
      if (!p.has(v.triangle)) {
        for (const M of v.path) i.add(M);
        for (const M of Js(s, e.forw, v.triangle)) i.add(M);
      }
    }
  }
  if (e) {
    const p = new Set(t.map((m) => m.edge));
    for (const m of r.edges) {
      if (p.has(m) || m.nodes.length > 0 || m.start !== e.vertex && m.end !== e.vertex) continue;
      const v = m.start === e.vertex ? m.end : m.start, M = ks(s, s.vertices.get(v).forw, e.forw, h);
      if (!M) return pt("pointOutside");
      for (const E of M) i.add(E);
    }
  }
  const l = [];
  for (const p of t) {
    const { edge: m } = p;
    if (!p.fresh) {
      const O = [m.start, ...m.nodes, m.end];
      for (let R = 0; R + 1 < O.length; R++) f.push([O[R], O[R + 1]]);
      if (m.nodes.length === 0)
        for (const R of s.byEdge.get(at(m.start, m.end)) ?? []) i.add(R);
      for (const R of m.nodes) {
        for (const z of s.byVertex.get(R)) i.add(z);
        c.push(R), a.push({ vertex: R, gcp: !1, counted: !0 });
      }
    }
    if (p.drop) continue;
    const v = o(m.start), M = o(m.end), E = p.forwNodes.length > 0 || p.bakwNodes.length > 0, x = E ? Ks(
      [v.forw, ...p.forwNodes, M.forw],
      [v.bakw, ...p.bakwNodes, M.bakw]
    ).map(([O, R]) => [O, R]) : [];
    if (E && x.length === 0) return pt("unsupported");
    p.forwNodes = p.forwNodes.map(dt), p.bakwNodes = p.bakwNodes.map(dt), l.push({ spec: p, nodes: x });
    for (const [O, R] of x)
      a.push({ to: { forw: O, bakw: R }, gcp: !1, counted: !0 });
    const A = [v.forw, ...x.map(([O]) => O), M.forw];
    for (let O = 0; O + 1 < A.length; O++) {
      const R = ks(s, A[O], A[O + 1], h);
      if (!R) return pt("pointOutside");
      for (const z of R) i.add(z);
    }
  }
  if (f.length > 0) {
    const p = new Set(t.map((v) => v.edge)), m = /* @__PURE__ */ new Set();
    for (const v of r.edges) {
      if (p.has(v)) continue;
      const M = [v.start, ...v.nodes, v.end];
      for (let E = 0; E + 1 < M.length; E++) m.add(at(M[E], M[E + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      m.has(at(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = qe(r, a, n);
  if (!d) return pt("unsupported");
  const u = c.map((p) => s.vertices.get(p).ref), w = [], g = [], k = [], S = /* @__PURE__ */ new Map();
  for (const { spec: p, nodes: m } of l) {
    const { edge: v } = p, M = Ve(v.id);
    if (p.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: O } = s.vertices.get(A);
        O.includes(M) || (O.push(M), k.push({ vertex: A, group: M }));
      }
    const E = m.map(
      ([A, O], R) => s.addVertex({ kind: "edgeNode", edge: v.id, order: R }, A, O, [M])
    );
    w.push(...E), S.set(p, E);
    const x = [v.start, ...E, v.end];
    for (let A = 0; A + 1 < x.length; A++)
      g.push([x[A], x[A + 1], $t]);
  }
  const b = {
    added: w,
    removed: u,
    moved: e ? [e.vertex] : []
  };
  let y;
  if (i.size === 0)
    if (!g.every(([p, m]) => s.hasEdge(p, m)))
      y = pt("constraint");
    else {
      for (const [p, m] of f) s.clearFlag(p, m, $t);
      for (const [p, m, v] of g) s.setFlag(p, m, v);
      s.revision++, y = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: Hs, vertices: b };
    }
  else
    y = je(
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
  if (!y.ok) {
    for (const p of w) s.dropVertex(p);
    for (const { vertex: p, group: m } of k) {
      const { groups: v } = s.vertices.get(p);
      v.splice(v.indexOf(m), 1);
    }
    return y;
  }
  d();
  for (const p of t) {
    const { edge: m } = p;
    if (p.drop) {
      const v = Ve(m.id);
      for (const M of [m.start, m.end]) {
        const { groups: E } = s.vertices.get(M), x = E.indexOf(v);
        x !== -1 && E.splice(x, 1);
      }
      m.nodes = [];
      continue;
    }
    m.nodes = S.get(p), m.forwNodes = p.forwNodes, m.bakwNodes = p.bakwNodes;
  }
  return y;
}
function _o(r, t, e, n) {
  const { mesh: s } = r, o = r.pointVertex.get(t);
  if (o === void 0) return pt("unknownPoint");
  const i = s.vertices.get(o), a = dt(e.forw ?? i.forw), c = dt(e.bakw ?? i.bakw), h = r.edges.filter(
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
  if (h.length === 0 && $e(a, i.forw)) {
    const l = qe(
      r,
      [{ vertex: o, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      n
    );
    if (!l) return pt("unsupported");
    const d = s.star(o);
    if (d.size === 0) return pt("unsupported");
    const u = (g) => g === o ? { ...i, bakw: c } : s.vertices.get(g);
    if ([...d].every((g) => {
      const [k, S, b] = s.triangles.get(g);
      return s.okNew(k, S, b, u);
    }))
      return s.relocate(o, a, c), l(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: Hs,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return Ge(r, h, { vertex: o, forw: a, bakw: c }, n);
}
function Ao(r, t, e, n, s, o) {
  const { mesh: i } = r;
  if (r.pointVertex.has(t)) return pt("idInUse");
  const a = i.triangles.keys().next().value;
  if (a === void 0) return pt("unsupported");
  const c = qe(
    r,
    [{ to: { forw: e, bakw: n }, gcp: !0, counted: !0 }],
    o
  );
  if (!c) return pt("unsupported");
  const f = Ue(i, e, a);
  if (!f) return pt("pointOutside");
  if (i.triangles.get(f.triangle).some((u) => $e(i.vertices.get(u).forw, e)))
    return pt("duplicate");
  const l = i.addVertex({ kind: "gcp", id: t }, e, n), d = je(
    i,
    Js(i, e, f.triangle),
    { add: [l] },
    { added: [l], removed: [], moved: [] }
  );
  return d.ok ? (c(), r.gcps.splice(s ?? r.gcps.length, 0, l), r.pointVertex.set(t, l), d) : (i.dropVertex(l), d);
}
function Io(r, t, e) {
  const { mesh: n } = r, s = r.pointVertex.get(t);
  if (s === void 0) return pt("unknownPoint");
  if (r.edges.some((f) => f.start === s || f.end === s) || r.supplements.some(
    (f) => f.edge.includes(s) || f.anchor === s
  ))
    return pt("unsupported");
  const o = qe(
    r,
    [{ vertex: s, gcp: !0, counted: !0 }],
    e
  );
  if (!o) return pt("unsupported");
  const i = n.star(s);
  if (i.size === 0) return pt("unsupported");
  const a = n.vertices.get(s).ref, c = je(
    n,
    i,
    { remove: [s] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (o(), r.gcps.splice(r.gcps.indexOf(s), 1), r.pointVertex.delete(t)), c;
}
function No(r, t) {
  const { mesh: e } = r, n = r.pointVertex.get(t), s = [];
  if (n === void 0) return s;
  for (const o of [...r.supplements]) {
    if (!o.edge.includes(n) && o.anchor !== n) continue;
    const i = e.star(o.vertex), a = e.vertices.get(o.vertex).ref, c = je(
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
function Oo(r, t, e, n, s = [], o = [], i, a) {
  if (r.edges.some((d) => d.id === t)) return pt("idInUse");
  const c = r.pointVertex.get(e), f = r.pointVertex.get(n);
  if (c === void 0 || f === void 0 || c === f)
    return pt("unknownPoint");
  const h = {
    id: t,
    start: c,
    end: f,
    forwNodes: s.map(dt),
    bakwNodes: o.map(dt),
    nodes: []
  }, l = Ge(
    r,
    [{ edge: h, fresh: !0, drop: !1, forwNodes: s, bakwNodes: o }],
    void 0,
    a
  );
  return l.ok && r.edges.splice(i ?? r.edges.length, 0, h), l;
}
function Fo(r, t, e) {
  const n = r.edges.find((o) => o.id === t);
  if (!n) return pt("unknownEdge");
  const s = Ge(
    r,
    [{ edge: n, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return s.ok && r.edges.splice(r.edges.indexOf(n), 1), s;
}
function To(r, t, e, n, s) {
  const o = r.edges.find((i) => i.id === t);
  return o ? Ge(
    r,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: n }],
    void 0,
    s
  ) : pt("unknownEdge");
}
function Bo(r, t) {
  const { mesh: e } = r, n = r.worldFileProjection();
  if (!r.centroid && !n) return { ok: !1, reason: "bandNotAnnulus" };
  const s = (V) => e.vertices.get(V), o = new Set(r.supplements.map(({ vertex: V }) => V)), i = [...r.gcps, ...r.nodeOrder()], a = i.filter((V) => !o.has(V));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const V of a)
    c += s(V).forw[0], f += s(V).forw[1];
  const h = [c / a.length, f / a.length], l = e.triangles.keys().next().value, d = l === void 0 ? void 0 : Ue(e, h, l);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [u, w, g] = e.triangles.get(d.triangle).map(s), k = (w.forw[0] - u.forw[0]) * (g.forw[1] - u.forw[1]) - (g.forw[0] - u.forw[0]) * (w.forw[1] - u.forw[1]);
  if (k === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((h[0] - u.forw[0]) * (g.forw[1] - u.forw[1]) - (g.forw[0] - u.forw[0]) * (h[1] - u.forw[1])) / k, b = ((w.forw[0] - u.forw[0]) * (h[1] - u.forw[1]) - (h[0] - u.forw[0]) * (w.forw[1] - u.forw[1])) / k, y = {
    forw: h,
    bakw: [
      u.bakw[0] + S * (w.bakw[0] - u.bakw[0]) + b * (g.bakw[0] - u.bakw[0]),
      u.bakw[1] + S * (w.bakw[1] - u.bakw[1]) + b * (g.bakw[1] - u.bakw[1])
    ]
  }, p = r.centroid?.forw ?? h, m = {};
  for (const V of ["forw", "bakw"])
    for (const [Y] of te(a.map((X) => s(X)[V]))) {
      const X = s(a[Y]);
      m[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = r.gcps.map((V) => s(V).forw[0]), M = r.gcps.map((V) => s(V).forw[1]), E = Math.min(...v), x = Math.max(...v), A = Math.min(...M), O = Math.max(...M), R = {
    convexBuf: m,
    centroid: y,
    allGcps: i.map((V) => ({ forw: s(V).forw, bakw: s(V).bakw })),
    minx: E,
    maxx: x,
    miny: A,
    maxy: O
  }, z = n ? (V) => Vs(V, n) : t === "birdeye" ? Cs : Ds, _ = new Set(r.ring.map((V) => De(s(V).forw, p))), F = /* @__PURE__ */ new Set();
  for (let V = 0; V < 36; V++) _.has(V) || F.add(V);
  const I = r.ring.length <= 4 ? { cornersOnly: !0 } : F.size > 0 && r.ring.length < 36 ? { skipBins: F } : void 0, B = I ? [I, void 0] : [void 0], C = te(i.map((V) => s(V).forw)), T = r.ring.map((V) => s(V).ref), N = x - E, P = O - A;
  let $ = "bandFailed";
  for (const V of B) for (const Y of yn) {
    const X = z(
      {
        ...R,
        ...V ? { ring: V } : {},
        minx: E - Y * N,
        maxx: x + Y * N,
        miny: A - Y * P,
        maxy: O + Y * P
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: H }) => H.every(Number.isFinite)) || !n && (!oe(X.map((H) => H.forw), y.forw, -1) || !oe(X.map((H) => H.bakw), y.bakw, 1)))
      continue;
    const q = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: r.ring }, U = Us(q, { vertices: X, hull: C });
    if (!U.ok) {
      if (U.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      $ = "bandFailed";
      continue;
    }
    return r.ring = q.ring, n || (r.centroid = y), r.resetBand(), {
      ok: !0,
      removed: U.removed,
      added: U.added,
      removedVertices: T,
      addedVertices: q.ring,
      margin: Y
    };
  }
  return { ok: !1, reason: $ };
}
const Le = (r, t) => t ? [r[0], -1 * r[1]] : r;
function Ro(r, t, e) {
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
  }, h = (...u) => {
    for (const w of u)
      if (!pe(w))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, l = (u, w) => {
    const g = bn(u.length, w.length);
    if (g) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${g}）`);
  };
  for (const u of t)
    switch (u.type) {
      case "addPoint": {
        if (!Number.isInteger(u.id) || s.includes(u.id))
          throw new Error(`applyEdits: 対応点の id ${u.id} は使えません`);
        h(u.forw, u.bakw);
        const w = f(u.position, n.length);
        n.splice(w, 0, [u.forw, Le(u.bakw, e)]), s.splice(w, 0, u.id);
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
        u.forw && h(u.forw), u.bakw && h(u.bakw), n[w] = [
          u.forw ?? n[w][0],
          u.bakw ? Le(u.bakw, e) : n[w][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(u.id) || i.includes(u.id))
          throw new Error(`applyEdits: 必須エッジの id ${u.id} は使えません`);
        if (a(u.start), a(u.end), u.start === u.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        l(u.forwNodes, u.bakwNodes), h(...u.forwNodes, ...u.bakwNodes);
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
        l(u.forwNodes, u.bakwNodes), h(...u.forwNodes, ...u.bakwNodes), o[w] = { ...o[w], forwNodes: u.forwNodes, bakwNodes: u.bakwNodes };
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
  const { mesh: o } = r, i = [...o.bad].sort((x, A) => x - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), h = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = (x, A) => {
    switch (x.type) {
      case "addPoint":
        return Ao(r, x.id, x.forw, Le(x.bakw, e), x.position, A);
      case "removePoint":
        return Io(r, x.id, A);
      case "movePoint":
        return _o(
          r,
          x.id,
          { forw: x.forw, bakw: x.bakw ? Le(x.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return Oo(r, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, A);
      case "removeEdge":
        return Fo(r, x.id, A);
      case "replaceEdgeNodes":
        return To(r, x.id, x.forwNodes, x.bakwNodes, A);
    }
  };
  let w = s && n !== void 0, g = !1;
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
    if (!A.ok && A.reason === "unsupported" && n && (r.centroid || r.isWorldFile)) {
      if (x.type === "removePoint")
        for (const O of No(r, x.id)) {
          if (!O.ok) return { ok: !1, reason: Ms(O.reason) };
          k(O), g = !0, w = !0;
        }
      A = u(x, { force: !0 }), A.ok && (w = !0);
    }
    if (!A.ok) return { ok: !1, reason: Ms(A.reason) };
    k(A);
  }
  if (w) {
    const x = Bo(r, n.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.removedVertices) h.set(f(A), A);
    for (const A of x.addedVertices) l.add(A);
  }
  const S = /* @__PURE__ */ new Map(), b = [];
  for (const x of d) {
    const A = o.vertices.get(x);
    A && !l.has(x) && S.set(f(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const x of l) {
    const A = o.vertices.get(x);
    if (!A) continue;
    const O = f(A.ref), R = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    h.delete(O) ? S.set(O, R) : b.push(R);
  }
  const y = /* @__PURE__ */ new Set();
  for (const x of h.keys())
    S.has(x) && y.add(x);
  for (const x of y) h.delete(x);
  let p;
  const m = (x) => {
    p = p ? [Math.min(p[0], x[0]), Math.min(p[1], x[1]), Math.max(p[2], x[0]), Math.max(p[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const A = o.triangles.get(x);
    if (!A) continue;
    const O = A.map((R) => {
      const z = o.vertices.get(R);
      return m(z.forw), z.ref;
    });
    v.push({ id: x, vertices: O });
  }
  for (const { forw: x } of S.values()) m(x);
  const M = [...o.bad].sort((x, A) => x - A), E = M.length !== i.length || M.some((x, A) => x !== i[A]);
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
      ...S.size > 0 ? { movedVertices: [...S.values()] } : {},
      ...h.size > 0 ? { removedVertices: [...h.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: M } : {},
      ...p ? { dirtyBounds: p } : {}
    }
  };
}
const Es = 2.00704, _s = 3.00001, Po = 12, Do = 4, As = 1, Is = 4, Co = 8, Vo = 24;
function $o(r) {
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
const Ns = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Lo = 32, Os = 1e-6, Xo = 24;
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
    const n = this.yaxisMode === ot.YAXIS_FOLLOW, s = Ro(this.currentInputs(), t, n);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !s.points.every((c) => rn(c[0], a)))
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
    if (super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || ot.VERTEX_PLAIN), this.strictMode = t.strictMode || ot.MODE_AUTO, this.yaxisMode = t.yaxisMode || ot.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, this.useSupplementPairs = t.supplementPairs ?? !0, this.incremental = t.incremental ?? !1, this.incrementalRebuild = t.incrementalRebuild ?? !1, this.incrementalBand = t.incrementalBand ?? !1, t.outerTransform === "worldFile") {
      if (this.useV2Algorithm) throw new Error("V2 では world file 外周を使えません");
      if (!t.worldFile) throw new Error("worldFile が必要です");
      tr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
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
      const [S, b] = this.points[k];
      return w[0] === S[0] && w[1] === S[1] && g[0] === b[0] && (s ? -1 * g[1] : g[1]) === b[1];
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
    const { model: h } = f, l = h.mesh.audit();
    if (l.nonManifoldEdges > 0 || l.orphanVertices > 0 || !l.indexMatches) return n("inconsistent");
    if (l.bad.length > 0 || l.forwFolds > 0) return n("notStrict");
    if (!l.boundarySimple) return n("boundary");
    if (l.missingRequired > 0) return n("requiredEdge");
    if (l.forbiddenBoundary > 0) return n("forbidden");
    const d = t.vertices_params;
    return h.verticesParamsMismatch(d) > 0 ? n("verticesParams") : h.worldFileMismatches() > 0 ? n("inconsistent") : (this.mesh = h, this.meshFailure = void 0, { ok: !0 });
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
      const h = i.yaxisMode === ot.YAXIS_FOLLOW;
      for (const [l, d] of i.points) {
        const u = h ? [d[0], -1 * d[1]] : d, w = a.transform(l, !1), g = a.transform(u, !0);
        c = Math.max(c, w ? Math.hypot(w[0] - u[0], w[1] - u[1]) : 1 / 0), f = Math.max(f, g ? Math.hypot(g[0] - l[0], g[1] - l[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: c, backward: f };
    } catch {
    }
    for (const c of ["forw", "bakw"]) {
      const f = [...s.triangles.values()].map((h) => {
        const l = h.map((d) => s.vertices.get(d)[c]);
        return [...l, l[0]];
      });
      e.sweepKinks += Be(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Os && e.gcpRoundTrip.backward <= Os || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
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
    Ui(
      this.tins,
      e,
      this.pointsSet?.edges || [],
      n,
      this.useV2Algorithm
    );
  }
  /** `calculateStrictTin` の後半: 両面の交差を数え、`strict_status` と `kinks` を決める。 */
  detectStrictKinks(t) {
    const e = ["forw", "bakw"].map((n) => {
      const s = this.tins[n].features.map(
        (o) => o.geometry.coordinates[0]
      );
      return Be(s, t);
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
      zo(this.points[s], s);
    for (let s = 0; s < this.points.length; s++) {
      const o = this.points[s][0], i = this.points[s][1], a = Dt(o, i, s);
      t.forw.push(a), t.bakw.push(Ht(a));
    }
    const e = [];
    let n = 0;
    this.edgeNodes = [], this.edges || (this.edges = []);
    for (let s = 0; s < this.edges.length; s++)
      Uo(this.edges[s][2], this.points.length, s), Yo(this.edges[s], s);
    for (let s = 0; s < this.edges.length; s++) {
      const o = this.edges[s][2], i = Object.assign([], this.edges[s][0]), a = Object.assign([], this.edges[s][1]);
      if (i.length === 0 && a.length === 0) {
        e.push(o);
        continue;
      }
      i.unshift(this.points[o[0]][0]), i.push(this.points[o[1]][0]), a.unshift(this.points[o[0]][1]), a.push(this.points[o[1]][1]), Ks(i, a).forEach((c, f, h) => {
        this.edgeNodes[n] = [
          c[0],
          c[1]
        ];
        const l = Dt(
          c[0],
          c[1],
          `e${n}`
        );
        n++, t.forw.push(l), t.bakw.push(Ht(l)), f === 0 ? e.push([o[0], t.forw.length - 1]) : e.push([
          t.forw.length - 2,
          t.forw.length - 1
        ]), f === h.length - 1 && e.push([t.forw.length - 1, o[1]]);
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
    if (!this.points.reduce((c, f) => c && (o ? rn(f[0], o) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= n && f[0][1] <= s), !0))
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
        const T = this.boundsPolygon;
        if (!T) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (P) => rn(P[0], T)
        )) throw "SOME POINTS OUTSIDE";
      }
      s = this.generatePointsSet(), { minx: o, maxx: i, miny: a, maxy: c } = this.computeGcpBbox();
    } else {
      const T = this.validateAndPrepareInputs();
      s = T.pointsSet, o = T.minx, i = T.maxx, a = T.miny, c = T.maxy;
    }
    const f = {
      forw: bt([...s.forw]),
      bakw: bt([...s.bakw])
    }, h = Ie(
      f.forw,
      s.edges,
      "target"
    ), l = Ie(
      f.bakw,
      s.edges,
      "target"
    );
    if (h.features.length === 0 || l.features.length === 0)
      throw "TOO LINEAR1";
    const d = Or(f.forw), u = Un(f.forw);
    if (!u) throw "TOO LINEAR2";
    const w = {}, g = u.geometry.coordinates[0];
    let k;
    try {
      k = g.map((T) => ({
        forw: T,
        bakw: Ke(Zt(T), h)
      })), k.forEach((T) => {
        w[`${T.forw[0]}:${T.forw[1]}`] = T;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const S = Un(f.bakw);
    if (!S) throw "TOO LINEAR2";
    const b = S.geometry.coordinates[0];
    try {
      k = b.map((T) => ({
        bakw: T,
        forw: Ke(Zt(T), l)
      })), k.forEach((T) => {
        w[`${T.forw[0]}:${T.forw[1]}`] = T;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const y = {
      forw: d.geometry.coordinates,
      bakw: Ke(d, h)
    }, p = Dt(y.forw, y.bakw, "c");
    this.centroid = {
      forw: p,
      bakw: Ht(p)
    };
    const m = [
      ...this.points.map((T) => ({ forw: T[0], bakw: T[1] })),
      ...(this.edgeNodes ?? []).map((T) => ({ forw: T[0], bakw: T[1] }))
    ], v = {
      convexBuf: w,
      centroid: y,
      allGcps: m,
      minx: o,
      maxx: i,
      miny: a,
      maxy: c
    }, M = t === ot.MODE_STRICT || t === ot.MODE_AUTO, E = (T, N, P) => {
      if (!M || this.isStrict() || !T.boundary) return { result: T };
      const $ = () => ({
        build: this.captureBuild(),
        raw: [s.forw.slice(), s.bakw.slice()],
        gcps: m.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), V = (K) => {
        s.forw.splice(0, s.forw.length, ...K.raw[0]), s.bakw.splice(0, s.bakw.length, ...K.raw[1]), m.splice(0, m.length, ...K.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...K.edgeNodes), this.restoreBuild(K.build), this.supplementRecords = K.supplementRecords, this.lastSupplementDiagnostics = K.supplementDiagnostics;
      }, Y = $(), X = this.attemptTotal, q = () => this.attemptTotal - X, U = (K, Q) => {
        const nt = Q.map(([L]) => L), D = Q.map(([, L]) => L);
        return (K[0] === Math.min(...nt) || K[0] === Math.max(...nt)) && (K[1] === Math.min(...D) || K[1] === Math.max(...D));
      }, H = (K) => {
        s.forw.splice(0, s.forw.length, ...Y.raw[0]), s.bakw.splice(0, s.bakw.length, ...Y.raw[1]), m.splice(0, m.length, ...Y.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...Y.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const Q = P(K);
        return { built: Q, strict: Q.boundary !== void 0 && this.isStrict() };
      }, W = /* @__PURE__ */ new Set(), J = T.boundary.vertices.map(({ forw: K }) => K), tt = new Set(
        J.filter((K) => !U(K, J)).map((K) => De(K, y.forw))
      );
      try {
        let K = T;
        for (let Q = 0; Q < Do && !(q() + N >= Is * N); Q++) {
          const nt = K.boundary.vertices.map(({ forw: j }) => j), D = W.size;
          for (const j of ui(this.tins.forw)) {
            if (U(j, nt)) continue;
            const rt = De(j, y.forw);
            for (let it = -As; it <= As; it++) W.add((rt + it + 36) % 36);
          }
          if (W.size === D || W.size >= Vo) break;
          const L = H({ skipBins: new Set(W) });
          if (!L.built.boundary)
            return V(Y), { result: T };
          if (L.strict) {
            let j = { result: L.built, state: $() };
            for (const rt of $o(W)) {
              if (!rt.some((Pt) => tt.has(Pt))) continue;
              if (q() >= Co * N) break;
              const it = new Set([...W].filter((Pt) => !rt.includes(Pt))), gt = H({ skipBins: it });
              if (gt.strict) {
                for (const Pt of rt) W.delete(Pt);
                j = { result: gt.built, state: $() };
              }
            }
            return V(j.state), { result: j.result, kind: "thinned" };
          }
          K = L.built;
        }
        if (q() < Is * N) {
          const Q = H({ cornersOnly: !0 });
          if (Q.strict) return { result: Q.built, kind: "corners" };
        }
      } catch {
      }
      return V(Y), { result: T };
    }, x = this.incrementalRebuild && !this.localRebuildDisabled && M, A = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? A : void 0;
    let O;
    const R = s.forw.length, z = (T, N, P, $, V) => {
      const Y = T ? { ...v, ring: T } : v, X = i - o, q = c - a, U = te(s.forw.map(({ geometry: nt }) => nt.coordinates)), H = U.filter((nt) => !N.has(le(nt))), W = s.forw.slice(R).map((nt) => ({
        index: nt.properties.target.index,
        forw: nt.geometry.coordinates,
        bakw: nt.properties.target.geom
      }));
      let J;
      for (const nt of yn) {
        const D = P.get(nt) ?? { forwReuse: {} };
        P.set(nt, D);
        const L = D.vertices ?? (D.vertices = $({
          ...Y,
          minx: o - nt * X,
          maxx: i + nt * X,
          miny: a - nt * q,
          maxy: c + nt * q
        }, !0));
        if (V) {
          if (L.length < 4 || !L.every(({ bakw: gt }) => gt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !oe(L.map((gt) => gt.forw), y.forw, -1) || !oe(L.map((gt) => gt.bakw), y.bakw, 1)
        ) continue;
        const j = Zi(O), rt = Us(j, { vertices: L, addPoints: W, hull: H, forwOnly: !0 });
        if (!rt.ok) continue;
        j.mesh.repairBad(), j.mesh.bad.size > 0 && j.mesh.bad.size <= Lo && j.mesh.healBad();
        const it = eo(j);
        if (!(V && it > 0) && ((!J || it < J.flips) && (J = { build: j, vertices: L, margin: nt, flips: it, applied: rt.applied }), it === 0))
          break;
      }
      if (!J) return;
      const tt = {
        forw: J.vertices.map(({ forw: nt, bakw: D }, L) => Dt(nt, D, `b${L}`)),
        bakw: []
      };
      tt.bakw = tt.forw.map(Ht), this.pointsSet = {
        forw: bt([...s.forw, ...tt.forw]),
        bakw: bt([...s.bakw, ...tt.bakw]),
        edges: s.edges
      };
      const K = He(to(J.build));
      this.tins = { forw: K }, this.localTins.add(this.tins), this.strict_status = J.build.mesh.isStrict() ? ot.STATUS_STRICT : ot.STATUS_ERROR, delete this.kinks;
      const { mesh: Q } = J.build;
      return {
        boundary: {
          vertices: J.vertices,
          forw: K,
          bakw: K,
          diagnostics: {
            margin: J.margin,
            boundaryTriangleFlips: J.flips,
            remainingForbiddenTriangles: Q.forbiddenBoundary + Q.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: U, applied: J.applied }
        },
        verticesList: tt
      };
    }, _ = (T) => {
      if (!this.localTins.has(this.tins) || (A.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map(($) => un($))), this.tins.forw.features.every(($) => {
        const { a: V, b: Y, c: X } = $.properties, [q, U, H] = $.geometry.coordinates[0];
        return Math.sign(ct(q[0], q[1], U[0], U[1], H[0], H[1])) * Math.sign(ct(V.geom[0], V.geom[1], Y.geom[0], Y.geom[1], X.geom[0], X.geom[1])) === T;
      }) && ["forw", "bakw"].every(
        ($) => Be(
          this.tins[$].features.map((V) => V.geometry.coordinates[0]),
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
    };
    if (n) {
      this.stateTriangle = void 0;
      const T = this.yaxisMode === ot.YAXIS_FOLLOW, N = T ? 1 : -1, P = (W) => {
        const [J, tt] = Fs(n, W);
        return [J, T ? -tt : tt];
      }, $ = (W) => Vs(W, P), V = (W) => this.buildWithSupplements(t, s, m, (J, tt, K) => (Q) => {
        if (O) {
          const nt = performance.now(), D = z(W, Q, J, $, !0);
          if (A.localMs += performance.now() - nt, D)
            return A.localAttempts++, { boundary: D.boundary };
          A.localFailures++;
        }
        return A.fullAttempts++, { boundary: Jn(
          W ? { ...v, ring: W } : v,
          $,
          s,
          this.points.length,
          {
            orientation: N,
            accept: (nt) => nt.hasMapBoundary ? (x && !O && !W && !K && Q.size === 0 && s.forw.length === R && nt.hasBoundary && (O = gs(
              [...s.forw, ...nt.vertices.map(({ forw: D, bakw: L }, j) => Dt(D, L, `b${j}`))],
              nt.forw,
              s.edges,
              this.points.length,
              N
            )), this.buildTin(s, nt.vertices, tt, nt, Q.size > 0, K), (this.strict_status !== ot.STATUS_LOOSE || nt.hasBoundary) && Pe(this.tins.forw, N) === 0 && Pe(this.tins.bakw, N) === 0) : !1
          },
          Q,
          J
        ) };
      }), Y = this.attemptTotal, X = V(), q = this.attemptTotal - Y, { result: { boundary: U }, kind: H } = E(X, q, V);
      if (O = void 0, U) {
        if (!_(N)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: n,
          vertices_points: U.vertices.map(({ forw: Q, bakw: nt }) => [Q, nt])
        };
        const { centroid: W, xy: J, wh: tt, kinks: K } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: W, xy: J, wh: tt, kinks: K }), this.lastBoundaryDiagnostics = {
          ...U.diagnostics,
          ...H ? { ringRescue: H } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const F = this.vertexMode === ot.VERTEX_BIRDEYE ? Cs : Ds;
    let I, B, C;
    if (e) {
      const T = (V) => this.buildWithSupplements(t, s, m, (Y, X, q) => (U) => {
        if (O) {
          const tt = performance.now(), K = z(V, U, Y, F, !1);
          if (A.localMs += performance.now() - tt, K)
            return A.localAttempts++, K;
          A.localFailures++;
        }
        A.fullAttempts++;
        const H = V ? { ...v, ring: V } : v, W = Jn(
          H,
          F,
          s,
          this.points.length,
          void 0,
          U,
          Y
        );
        return x && !O && !V && !q && U.size === 0 && s.forw.length === R && W?.hasBoundary && (O = gs(
          [...s.forw, ...W.vertices.map(({ forw: tt, bakw: K }, Q) => Dt(tt, K, `b${Q}`))],
          W.forw,
          s.edges,
          this.points.length,
          -1
        )), {
          boundary: W,
          verticesList: this.buildTin(
            s,
            W?.vertices ?? F(H, !1),
            X,
            W,
            U.size > 0,
            q
          )
        };
      }), N = this.attemptTotal, P = T(), $ = E(P, this.attemptTotal - N, T);
      if ({ boundary: I, verticesList: B } = $.result, C = $.kind, !_(-1)) return;
    } else
      B = this.buildTin(
        s,
        F(v, !1),
        t,
        void 0
      );
    this.vertices_params = {
      forw: Kn(B.forw, this.centroid.forw),
      bakw: Kn(B.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = I && C ? { ...I.diagnostics, ringRescue: C } : I?.diagnostics, n && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    const i = (v, M, E) => {
      const x = s(v, M, E);
      return (A) => (o++, this.attemptTotal++, x(A));
    }, a = (v) => this.buildWithHull(v, i(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), h = o;
    let l = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = hn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const u = this.edgeNodes.length, w = e.forw.length, g = n.length;
    let k = [], S;
    const b = (v, M) => v.length === M.length && v.every((E, x) => E.every((A, O) => A[0] === M[x][O][0] && A[1] === M[x][O][1])), y = (v) => {
      e.forw.length = w, e.bakw.length = w, n.length = g, this.edgeNodes.length = u;
      for (const [M, E] of v) {
        const x = Dt(M, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([M, E]), e.forw.push(x), e.bakw.push(Ht(x)), n.push({ forw: M, bakw: E });
      }
      k = v;
    }, m = lo({
      edgeBase: u,
      baseCost: h,
      buildCost: () => l,
      snapshot: () => ({ pairs: k, state: this.captureBuild() }),
      restore: ({ pairs: v, state: M }) => {
        y(v), this.restoreBuild(M);
      },
      measure: (v) => {
        y(v);
        const M = this.captureBuild();
        try {
          const E = /* @__PURE__ */ new Map();
          S = { pairs: v, cache: E };
          const { boundary: x } = s(E, ot.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return x ? hn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(M);
        }
      },
      build: (v, M) => {
        y(v);
        const E = S && b(S.pairs, v) ? S.cache : /* @__PURE__ */ new Map(), x = o;
        let A;
        try {
          A = this.buildWithHull(c, (O) => {
            if (o - x >= M) throw Ns;
            return i(E, c, !1)(O);
          });
        } catch (O) {
          if (O !== Ns) throw O;
          l += o - x;
          return;
        }
        if (l += o - x, !(!A.boundary || this.strict_status !== ot.STATUS_STRICT))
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
      const S = o(g), b = n.get(S);
      if (b) return b;
      const y = e(g), p = {
        value: y,
        strict: y.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (p.strict || k) && (p.state = this.captureBuild()), n.set(S, p), s = p, p;
    }, a = (g) => (s !== g && this.restoreBuild(g.state), s = g, g.value), c = i(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const h = new Set(c.value.boundary.forwHull.all.map(le)), l = () => this.pointsSet.forw.features.map(
      (g) => g.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let u = c, w;
    for (let g = 0; g < Po; g++) {
      const k = Ki(
        this.tins.forw,
        u.value.boundary.forwHull.applied,
        l()
      ).filter((S) => !d.has(le(S)));
      if (k.length === 0) break;
      for (const S of k) d.add(le(S));
      if (u = i(d), !u.value.boundary) break;
      if (u.strict) {
        w = u;
        break;
      }
    }
    if (w) {
      let g = w;
      for (const k of [...d].slice(0, Xo)) {
        const S = new Set(d);
        S.delete(k);
        const b = i(S);
        b.strict && (d.delete(k), g = b);
      }
      return a(g);
    }
    if (d.size < h.size) {
      const g = i(h);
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
      const f = e[c].forw, h = e[c].bakw, l = Dt(f, h, `b${c}`), d = Ht(l);
      a.forw.push(l), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: He(
        s?.forw ?? Ie(this.pointsSet.forw, t.edges, "target")
      )
    }, (n === ot.MODE_STRICT || n === ot.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      n === ot.MODE_AUTO || o ? 1 : ns
    )), (n === ot.MODE_LOOSE || n === ot.MODE_AUTO && this.strict_status === ot.STATUS_ERROR) && (this.tins.bakw = He(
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
function zo(r, t) {
  if (!Array.isArray(r) || !pe(r[0]) || !pe(r[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${vn}`
    );
}
function Yo(r, t) {
  const [e, n] = r;
  for (const o of [e, n])
    if (!Array.isArray(o) || !o.every(pe))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${vn}`
      );
  const s = bn(e.length, n.length);
  if (s) throw new Error(`Invalid edge at edges[${t}]: ${s}`);
}
function Uo(r, t, e) {
  const n = (s) => Number.isInteger(s) && s >= 0 && s < t;
  if (!Array.isArray(r) || !n(r[0]) || !n(r[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(r)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  ie as BOUNDARY_GROUP,
  Ft as EDGE_HULL,
  fs as EDGE_PROTECT,
  $t as EDGE_REQUIRED,
  Ye as IncrementalMesh,
  Gn as MAX_ABS_COORDINATE,
  Wn as MAX_EDGE_BENDS,
  So as MeshModel,
  ot as Tin,
  Ie as constrainedTin,
  Ht as counterPoint,
  Dt as createPoint,
  ot as default,
  jo as findIntersections,
  Es as format_version,
  Oo as insertEdge,
  Ao as insertPoint,
  Xs as insertSearchIndex,
  ys as meshFromCompiled,
  _o as movePoint,
  Fo as removeEdge,
  Io as removePoint,
  To as replaceEdgeNodes,
  Kn as vertexCalc
};

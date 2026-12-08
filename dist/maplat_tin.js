function ae(e, t, n = {}) {
  const r = { type: "Feature" };
  return (n.id === 0 || n.id) && (r.id = n.id), n.bbox && (r.bbox = n.bbox), r.properties = t || {}, r.geometry = e, r;
}
function Lt(e, t, n = {}) {
  if (!e)
    throw new Error("coordinates is required");
  if (!Array.isArray(e))
    throw new Error("coordinates must be an Array");
  if (e.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Ze(e[0]) || !Ze(e[1]))
    throw new Error("coordinates must contain numbers");
  return ae({
    type: "Point",
    coordinates: e
  }, t, n);
}
function he(e, t, n = {}) {
  for (const o of e) {
    if (o.length < 4)
      throw new Error(
        "Each LinearRing of a Polygon must have 4 or more Positions."
      );
    if (o[o.length - 1].length !== o[0].length)
      throw new Error("First and last Position are not equivalent.");
    for (let i = 0; i < o[o.length - 1].length; i++)
      if (o[o.length - 1][i] !== o[0][i])
        throw new Error("First and last Position are not equivalent.");
  }
  return ae({
    type: "Polygon",
    coordinates: e
  }, t, n);
}
function We(e, t, n = {}) {
  if (e.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return ae({
    type: "LineString",
    coordinates: e
  }, t, n);
}
function St(e, t = {}) {
  const n = { type: "FeatureCollection" };
  return t.id && (n.id = t.id), t.bbox && (n.bbox = t.bbox), n.features = e, n;
}
function Ze(e) {
  return !isNaN(e) && e !== null && !Array.isArray(e);
}
function hr(e) {
  if (!e)
    throw new Error("coord is required");
  if (!Array.isArray(e)) {
    if (e.type === "Feature" && e.geometry !== null && e.geometry.type === "Point")
      return [...e.geometry.coordinates];
    if (e.type === "Point")
      return [...e.coordinates];
  }
  if (Array.isArray(e) && e.length >= 2 && !Array.isArray(e[0]) && !Array.isArray(e[1]))
    return [...e];
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function ur(e) {
  return e.type === "Feature" ? e.geometry : e;
}
function Je(e, t, n) {
  if (e !== null)
    for (var r, o, i, s, a, l, f, h = 0, c = 0, u, p = e.type, v = p === "FeatureCollection", w = p === "Feature", S = v ? e.features.length : 1, _ = 0; _ < S; _++) {
      f = v ? (
        // @ts-expect-error: Known type conflict
        e.features[_].geometry
      ) : w ? (
        // @ts-expect-error: Known type conflict
        e.geometry
      ) : e, u = f ? f.type === "GeometryCollection" : !1, a = u ? f.geometries.length : 1;
      for (var m = 0; m < a; m++) {
        var b = 0, d = 0;
        if (s = u ? f.geometries[m] : f, s !== null) {
          l = s.coordinates;
          var y = s.type;
          switch (h = n && (y === "Polygon" || y === "MultiPolygon") ? 1 : 0, y) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  l,
                  c,
                  _,
                  b,
                  d
                ) === !1
              )
                return !1;
              c++, b++;
              break;
            case "LineString":
            case "MultiPoint":
              for (r = 0; r < l.length; r++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    l[r],
                    c,
                    _,
                    b,
                    d
                  ) === !1
                )
                  return !1;
                c++, y === "MultiPoint" && b++;
              }
              y === "LineString" && b++;
              break;
            case "Polygon":
            case "MultiLineString":
              for (r = 0; r < l.length; r++) {
                for (o = 0; o < l[r].length - h; o++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      l[r][o],
                      c,
                      _,
                      b,
                      d
                    ) === !1
                  )
                    return !1;
                  c++;
                }
                y === "MultiLineString" && b++, y === "Polygon" && d++;
              }
              y === "Polygon" && b++;
              break;
            case "MultiPolygon":
              for (r = 0; r < l.length; r++) {
                for (d = 0, o = 0; o < l[r].length; o++) {
                  for (i = 0; i < l[r][o].length - h; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        l[r][o][i],
                        c,
                        _,
                        b,
                        d
                      ) === !1
                    )
                      return !1;
                    c++;
                  }
                  d++;
                }
                b++;
              }
              break;
            case "GeometryCollection":
              for (r = 0; r < s.geometries.length; r++)
                if (
                  // @ts-expect-error: Known type conflict
                  Je(s.geometries[r], t, n) === !1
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
const pt = 11102230246251565e-32, U = 134217729, zn = (3 + 8 * pt) * pt;
function ht(e, t, n, r, o) {
  let i, s, a, l, f = t[0], h = r[0], c = 0, u = 0;
  h > f == h > -f ? (i = f, f = t[++c]) : (i = h, h = r[++u]);
  let p = 0;
  if (c < e && u < n)
    for (h > f == h > -f ? (s = f + i, a = i - (s - f), f = t[++c]) : (s = h + i, a = i - (s - h), h = r[++u]), i = s, a !== 0 && (o[p++] = a); c < e && u < n; )
      h > f == h > -f ? (s = i + f, l = s - i, a = i - (s - l) + (f - l), f = t[++c]) : (s = i + h, l = s - i, a = i - (s - l) + (h - l), h = r[++u]), i = s, a !== 0 && (o[p++] = a);
  for (; c < e; )
    s = i + f, l = s - i, a = i - (s - l) + (f - l), f = t[++c], i = s, a !== 0 && (o[p++] = a);
  for (; u < n; )
    s = i + h, l = s - i, a = i - (s - l) + (h - l), h = r[++u], i = s, a !== 0 && (o[p++] = a);
  return (i !== 0 || p === 0) && (o[p++] = i), p;
}
function Et(e, t, n, r, o, i, s, a) {
  return ht(ht(e, t, n, r, s), s, o, i, a);
}
function Y(e, t, n, r) {
  let o, i, s, a, l, f, h, c, u, p, v;
  h = U * n, p = h - (h - n), v = n - p;
  let w = t[0];
  o = w * n, h = U * w, c = h - (h - w), u = w - c, s = u * v - (o - c * p - u * p - c * v);
  let S = 0;
  s !== 0 && (r[S++] = s);
  for (let _ = 1; _ < e; _++)
    w = t[_], a = w * n, h = U * w, c = h - (h - w), u = w - c, l = u * v - (a - c * p - u * p - c * v), i = o + l, f = i - o, s = o - (i - f) + (l - f), s !== 0 && (r[S++] = s), o = a + i, s = i - (o - a), s !== 0 && (r[S++] = s);
  return (o !== 0 || S === 0) && (r[S++] = o), S;
}
function Gn(e, t) {
  let n = t[0];
  for (let r = 1; r < e; r++) n += t[r];
  return n;
}
function tt(e) {
  return new Float64Array(e);
}
const dr = (3 + 16 * pt) * pt, pr = (2 + 12 * pt) * pt, mr = (9 + 64 * pt) * pt * pt, zt = tt(4), tn = tt(8), en = tt(12), nn = tt(16), mt = tt(4);
function gr(e, t, n, r, o, i, s) {
  let a, l, f, h, c, u, p, v, w, S, _, m, b, d, y, g, E, O;
  const A = e - o, B = n - o, T = t - i, P = r - i;
  d = A * P, u = U * A, p = u - (u - A), v = A - p, u = U * P, w = u - (u - P), S = P - w, y = v * S - (d - p * w - v * w - p * S), g = T * B, u = U * T, p = u - (u - T), v = T - p, u = U * B, w = u - (u - B), S = B - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, zt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, zt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, zt[2] = m - (O - c) + (_ - c), zt[3] = O;
  let D = Gn(4, zt), x = pr * s;
  if (D >= x || -D >= x || (c = e - A, a = e - (A + c) + (c - o), c = n - B, f = n - (B + c) + (c - o), c = t - T, l = t - (T + c) + (c - i), c = r - P, h = r - (P + c) + (c - i), a === 0 && l === 0 && f === 0 && h === 0) || (x = mr * s + zn * Math.abs(D), D += A * h + P * a - (T * f + B * l), D >= x || -D >= x)) return D;
  d = a * P, u = U * a, p = u - (u - a), v = a - p, u = U * P, w = u - (u - P), S = P - w, y = v * S - (d - p * w - v * w - p * S), g = l * B, u = U * l, p = u - (u - l), v = l - p, u = U * B, w = u - (u - B), S = B - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, mt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, mt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, mt[2] = m - (O - c) + (_ - c), mt[3] = O;
  const I = ht(4, zt, 4, mt, tn);
  d = A * h, u = U * A, p = u - (u - A), v = A - p, u = U * h, w = u - (u - h), S = h - w, y = v * S - (d - p * w - v * w - p * S), g = T * f, u = U * T, p = u - (u - T), v = T - p, u = U * f, w = u - (u - f), S = f - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, mt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, mt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, mt[2] = m - (O - c) + (_ - c), mt[3] = O;
  const k = ht(I, tn, 4, mt, en);
  d = a * h, u = U * a, p = u - (u - a), v = a - p, u = U * h, w = u - (u - h), S = h - w, y = v * S - (d - p * w - v * w - p * S), g = l * f, u = U * l, p = u - (u - l), v = l - p, u = U * f, w = u - (u - f), S = f - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, mt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, mt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, mt[2] = m - (O - c) + (_ - c), mt[3] = O;
  const N = ht(k, en, 4, mt, nn);
  return nn[N - 1];
}
function kt(e, t, n, r, o, i) {
  const s = (t - i) * (n - o), a = (e - o) * (r - i), l = s - a, f = Math.abs(s + a);
  return Math.abs(l) >= dr * f ? l : -gr(e, t, n, r, o, i, f);
}
const wr = (10 + 96 * pt) * pt, yr = (4 + 48 * pt) * pt, vr = (44 + 576 * pt) * pt * pt, Dt = tt(4), Xt = tt(4), $t = tt(4), It = tt(4), Bt = tt(4), Ot = tt(4), gt = tt(4), wt = tt(4), Oe = tt(8), Te = tt(8), Ne = tt(8), Pe = tt(8), Ce = tt(8), Fe = tt(8), pe = tt(8), me = tt(8), ge = tt(8), Vt = tt(4), jt = tt(4), qt = tt(4), z = tt(8), K = tt(16), nt = tt(16), rt = tt(16), et = tt(32), Rt = tt(32), at = tt(48), bt = tt(64);
let Ht = tt(1152), De = tt(1152);
function ct(e, t, n) {
  e = ht(e, Ht, t, n, De);
  const r = Ht;
  return Ht = De, De = r, e;
}
function br(e, t, n, r, o, i, s, a, l) {
  let f, h, c, u, p, v, w, S, _, m, b, d, y, g, E, O, A, B, T, P, D, x, I, k, N, F, $, M, C, X, R, L, V, q, j;
  const J = e - s, G = n - s, H = o - s, Q = t - a, Z = r - a, W = i - a;
  R = G * W, I = U * G, k = I - (I - G), N = G - k, I = U * W, F = I - (I - W), $ = W - F, L = N * $ - (R - k * F - N * F - k * $), V = H * Z, I = U * H, k = I - (I - H), N = H - k, I = U * Z, F = I - (I - Z), $ = Z - F, q = N * $ - (V - k * F - N * F - k * $), M = L - q, x = L - M, Dt[0] = L - (M + x) + (x - q), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X - V, x = X - M, Dt[1] = X - (M + x) + (x - V), j = C + M, x = j - C, Dt[2] = C - (j - x) + (M - x), Dt[3] = j, R = H * Q, I = U * H, k = I - (I - H), N = H - k, I = U * Q, F = I - (I - Q), $ = Q - F, L = N * $ - (R - k * F - N * F - k * $), V = J * W, I = U * J, k = I - (I - J), N = J - k, I = U * W, F = I - (I - W), $ = W - F, q = N * $ - (V - k * F - N * F - k * $), M = L - q, x = L - M, Xt[0] = L - (M + x) + (x - q), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X - V, x = X - M, Xt[1] = X - (M + x) + (x - V), j = C + M, x = j - C, Xt[2] = C - (j - x) + (M - x), Xt[3] = j, R = J * Z, I = U * J, k = I - (I - J), N = J - k, I = U * Z, F = I - (I - Z), $ = Z - F, L = N * $ - (R - k * F - N * F - k * $), V = G * Q, I = U * G, k = I - (I - G), N = G - k, I = U * Q, F = I - (I - Q), $ = Q - F, q = N * $ - (V - k * F - N * F - k * $), M = L - q, x = L - M, $t[0] = L - (M + x) + (x - q), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X - V, x = X - M, $t[1] = X - (M + x) + (x - V), j = C + M, x = j - C, $t[2] = C - (j - x) + (M - x), $t[3] = j, f = ht(
    ht(
      ht(
        Y(Y(4, Dt, J, z), z, J, K),
        K,
        Y(Y(4, Dt, Q, z), z, Q, nt),
        nt,
        et
      ),
      et,
      ht(
        Y(Y(4, Xt, G, z), z, G, K),
        K,
        Y(Y(4, Xt, Z, z), z, Z, nt),
        nt,
        Rt
      ),
      Rt,
      bt
    ),
    bt,
    ht(
      Y(Y(4, $t, H, z), z, H, K),
      K,
      Y(Y(4, $t, W, z), z, W, nt),
      nt,
      et
    ),
    et,
    Ht
  );
  let st = Gn(f, Ht), ft = yr * l;
  if (st >= ft || -st >= ft || (x = e - J, h = e - (J + x) + (x - s), x = t - Q, p = t - (Q + x) + (x - a), x = n - G, c = n - (G + x) + (x - s), x = r - Z, v = r - (Z + x) + (x - a), x = o - H, u = o - (H + x) + (x - s), x = i - W, w = i - (W + x) + (x - a), h === 0 && c === 0 && u === 0 && p === 0 && v === 0 && w === 0) || (ft = vr * l + zn * Math.abs(st), st += (J * J + Q * Q) * (G * w + W * c - (Z * u + H * v)) + 2 * (J * h + Q * p) * (G * W - Z * H) + ((G * G + Z * Z) * (H * p + Q * u - (W * h + J * w)) + 2 * (G * c + Z * v) * (H * Q - W * J)) + ((H * H + W * W) * (J * v + Z * h - (Q * c + G * p)) + 2 * (H * u + W * w) * (J * Z - Q * G)), st >= ft || -st >= ft))
    return st;
  if ((c !== 0 || v !== 0 || u !== 0 || w !== 0) && (R = J * J, I = U * J, k = I - (I - J), N = J - k, L = N * N - (R - k * k - (k + k) * N), V = Q * Q, I = U * Q, k = I - (I - Q), N = Q - k, q = N * N - (V - k * k - (k + k) * N), M = L + q, x = M - L, It[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, It[1] = X - (M - x) + (V - x), j = C + M, x = j - C, It[2] = C - (j - x) + (M - x), It[3] = j), (u !== 0 || w !== 0 || h !== 0 || p !== 0) && (R = G * G, I = U * G, k = I - (I - G), N = G - k, L = N * N - (R - k * k - (k + k) * N), V = Z * Z, I = U * Z, k = I - (I - Z), N = Z - k, q = N * N - (V - k * k - (k + k) * N), M = L + q, x = M - L, Bt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, Bt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, Bt[2] = C - (j - x) + (M - x), Bt[3] = j), (h !== 0 || p !== 0 || c !== 0 || v !== 0) && (R = H * H, I = U * H, k = I - (I - H), N = H - k, L = N * N - (R - k * k - (k + k) * N), V = W * W, I = U * W, k = I - (I - W), N = W - k, q = N * N - (V - k * k - (k + k) * N), M = L + q, x = M - L, Ot[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, Ot[1] = X - (M - x) + (V - x), j = C + M, x = j - C, Ot[2] = C - (j - x) + (M - x), Ot[3] = j), h !== 0 && (S = Y(4, Dt, h, Oe), f = ct(f, Et(
    Y(S, Oe, 2 * J, K),
    K,
    Y(Y(4, Ot, h, z), z, Z, nt),
    nt,
    Y(Y(4, Bt, h, z), z, -W, rt),
    rt,
    et,
    at
  ), at)), p !== 0 && (_ = Y(4, Dt, p, Te), f = ct(f, Et(
    Y(_, Te, 2 * Q, K),
    K,
    Y(Y(4, Bt, p, z), z, H, nt),
    nt,
    Y(Y(4, Ot, p, z), z, -G, rt),
    rt,
    et,
    at
  ), at)), c !== 0 && (m = Y(4, Xt, c, Ne), f = ct(f, Et(
    Y(m, Ne, 2 * G, K),
    K,
    Y(Y(4, It, c, z), z, W, nt),
    nt,
    Y(Y(4, Ot, c, z), z, -Q, rt),
    rt,
    et,
    at
  ), at)), v !== 0 && (b = Y(4, Xt, v, Pe), f = ct(f, Et(
    Y(b, Pe, 2 * Z, K),
    K,
    Y(Y(4, Ot, v, z), z, J, nt),
    nt,
    Y(Y(4, It, v, z), z, -H, rt),
    rt,
    et,
    at
  ), at)), u !== 0 && (d = Y(4, $t, u, Ce), f = ct(f, Et(
    Y(d, Ce, 2 * H, K),
    K,
    Y(Y(4, Bt, u, z), z, Q, nt),
    nt,
    Y(Y(4, It, u, z), z, -Z, rt),
    rt,
    et,
    at
  ), at)), w !== 0 && (y = Y(4, $t, w, Fe), f = ct(f, Et(
    Y(y, Fe, 2 * W, K),
    K,
    Y(Y(4, It, w, z), z, G, nt),
    nt,
    Y(Y(4, Bt, w, z), z, -J, rt),
    rt,
    et,
    at
  ), at)), h !== 0 || p !== 0) {
    if (c !== 0 || v !== 0 || u !== 0 || w !== 0 ? (R = c * W, I = U * c, k = I - (I - c), N = c - k, I = U * W, F = I - (I - W), $ = W - F, L = N * $ - (R - k * F - N * F - k * $), V = G * w, I = U * G, k = I - (I - G), N = G - k, I = U * w, F = I - (I - w), $ = w - F, q = N * $ - (V - k * F - N * F - k * $), M = L + q, x = M - L, gt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, gt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, gt[2] = C - (j - x) + (M - x), gt[3] = j, R = u * -Z, I = U * u, k = I - (I - u), N = u - k, I = U * -Z, F = I - (I - -Z), $ = -Z - F, L = N * $ - (R - k * F - N * F - k * $), V = H * -v, I = U * H, k = I - (I - H), N = H - k, I = U * -v, F = I - (I - -v), $ = -v - F, q = N * $ - (V - k * F - N * F - k * $), M = L + q, x = M - L, wt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, wt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, wt[2] = C - (j - x) + (M - x), wt[3] = j, E = ht(4, gt, 4, wt, me), R = c * w, I = U * c, k = I - (I - c), N = c - k, I = U * w, F = I - (I - w), $ = w - F, L = N * $ - (R - k * F - N * F - k * $), V = u * v, I = U * u, k = I - (I - u), N = u - k, I = U * v, F = I - (I - v), $ = v - F, q = N * $ - (V - k * F - N * F - k * $), M = L - q, x = L - M, jt[0] = L - (M + x) + (x - q), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X - V, x = X - M, jt[1] = X - (M + x) + (x - V), j = C + M, x = j - C, jt[2] = C - (j - x) + (M - x), jt[3] = j, B = 4) : (me[0] = 0, E = 1, jt[0] = 0, B = 1), h !== 0) {
      const it = Y(E, me, h, rt);
      f = ct(f, ht(
        Y(S, Oe, h, K),
        K,
        Y(it, rt, 2 * J, et),
        et,
        at
      ), at);
      const ot = Y(B, jt, h, z);
      f = ct(f, Et(
        Y(ot, z, 2 * J, K),
        K,
        Y(ot, z, h, nt),
        nt,
        Y(it, rt, h, et),
        et,
        Rt,
        bt
      ), bt), v !== 0 && (f = ct(f, Y(Y(4, Ot, h, z), z, v, K), K)), w !== 0 && (f = ct(f, Y(Y(4, Bt, -h, z), z, w, K), K));
    }
    if (p !== 0) {
      const it = Y(E, me, p, rt);
      f = ct(f, ht(
        Y(_, Te, p, K),
        K,
        Y(it, rt, 2 * Q, et),
        et,
        at
      ), at);
      const ot = Y(B, jt, p, z);
      f = ct(f, Et(
        Y(ot, z, 2 * Q, K),
        K,
        Y(ot, z, p, nt),
        nt,
        Y(it, rt, p, et),
        et,
        Rt,
        bt
      ), bt);
    }
  }
  if (c !== 0 || v !== 0) {
    if (u !== 0 || w !== 0 || h !== 0 || p !== 0 ? (R = u * Q, I = U * u, k = I - (I - u), N = u - k, I = U * Q, F = I - (I - Q), $ = Q - F, L = N * $ - (R - k * F - N * F - k * $), V = H * p, I = U * H, k = I - (I - H), N = H - k, I = U * p, F = I - (I - p), $ = p - F, q = N * $ - (V - k * F - N * F - k * $), M = L + q, x = M - L, gt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, gt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, gt[2] = C - (j - x) + (M - x), gt[3] = j, P = -W, D = -w, R = h * P, I = U * h, k = I - (I - h), N = h - k, I = U * P, F = I - (I - P), $ = P - F, L = N * $ - (R - k * F - N * F - k * $), V = J * D, I = U * J, k = I - (I - J), N = J - k, I = U * D, F = I - (I - D), $ = D - F, q = N * $ - (V - k * F - N * F - k * $), M = L + q, x = M - L, wt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, wt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, wt[2] = C - (j - x) + (M - x), wt[3] = j, O = ht(4, gt, 4, wt, ge), R = u * p, I = U * u, k = I - (I - u), N = u - k, I = U * p, F = I - (I - p), $ = p - F, L = N * $ - (R - k * F - N * F - k * $), V = h * w, I = U * h, k = I - (I - h), N = h - k, I = U * w, F = I - (I - w), $ = w - F, q = N * $ - (V - k * F - N * F - k * $), M = L - q, x = L - M, qt[0] = L - (M + x) + (x - q), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X - V, x = X - M, qt[1] = X - (M + x) + (x - V), j = C + M, x = j - C, qt[2] = C - (j - x) + (M - x), qt[3] = j, T = 4) : (ge[0] = 0, O = 1, qt[0] = 0, T = 1), c !== 0) {
      const it = Y(O, ge, c, rt);
      f = ct(f, ht(
        Y(m, Ne, c, K),
        K,
        Y(it, rt, 2 * G, et),
        et,
        at
      ), at);
      const ot = Y(T, qt, c, z);
      f = ct(f, Et(
        Y(ot, z, 2 * G, K),
        K,
        Y(ot, z, c, nt),
        nt,
        Y(it, rt, c, et),
        et,
        Rt,
        bt
      ), bt), w !== 0 && (f = ct(f, Y(Y(4, It, c, z), z, w, K), K)), p !== 0 && (f = ct(f, Y(Y(4, Ot, -c, z), z, p, K), K));
    }
    if (v !== 0) {
      const it = Y(O, ge, v, rt);
      f = ct(f, ht(
        Y(b, Pe, v, K),
        K,
        Y(it, rt, 2 * Z, et),
        et,
        at
      ), at);
      const ot = Y(T, qt, v, z);
      f = ct(f, Et(
        Y(ot, z, 2 * Z, K),
        K,
        Y(ot, z, v, nt),
        nt,
        Y(it, rt, v, et),
        et,
        Rt,
        bt
      ), bt);
    }
  }
  if (u !== 0 || w !== 0) {
    if (h !== 0 || p !== 0 || c !== 0 || v !== 0 ? (R = h * Z, I = U * h, k = I - (I - h), N = h - k, I = U * Z, F = I - (I - Z), $ = Z - F, L = N * $ - (R - k * F - N * F - k * $), V = J * v, I = U * J, k = I - (I - J), N = J - k, I = U * v, F = I - (I - v), $ = v - F, q = N * $ - (V - k * F - N * F - k * $), M = L + q, x = M - L, gt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, gt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, gt[2] = C - (j - x) + (M - x), gt[3] = j, P = -Q, D = -p, R = c * P, I = U * c, k = I - (I - c), N = c - k, I = U * P, F = I - (I - P), $ = P - F, L = N * $ - (R - k * F - N * F - k * $), V = G * D, I = U * G, k = I - (I - G), N = G - k, I = U * D, F = I - (I - D), $ = D - F, q = N * $ - (V - k * F - N * F - k * $), M = L + q, x = M - L, wt[0] = L - (M - x) + (q - x), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X + V, x = M - X, wt[1] = X - (M - x) + (V - x), j = C + M, x = j - C, wt[2] = C - (j - x) + (M - x), wt[3] = j, g = ht(4, gt, 4, wt, pe), R = h * v, I = U * h, k = I - (I - h), N = h - k, I = U * v, F = I - (I - v), $ = v - F, L = N * $ - (R - k * F - N * F - k * $), V = c * p, I = U * c, k = I - (I - c), N = c - k, I = U * p, F = I - (I - p), $ = p - F, q = N * $ - (V - k * F - N * F - k * $), M = L - q, x = L - M, Vt[0] = L - (M + x) + (x - q), C = R + M, x = C - R, X = R - (C - x) + (M - x), M = X - V, x = X - M, Vt[1] = X - (M + x) + (x - V), j = C + M, x = j - C, Vt[2] = C - (j - x) + (M - x), Vt[3] = j, A = 4) : (pe[0] = 0, g = 1, Vt[0] = 0, A = 1), u !== 0) {
      const it = Y(g, pe, u, rt);
      f = ct(f, ht(
        Y(d, Ce, u, K),
        K,
        Y(it, rt, 2 * H, et),
        et,
        at
      ), at);
      const ot = Y(A, Vt, u, z);
      f = ct(f, Et(
        Y(ot, z, 2 * H, K),
        K,
        Y(ot, z, u, nt),
        nt,
        Y(it, rt, u, et),
        et,
        Rt,
        bt
      ), bt), p !== 0 && (f = ct(f, Y(Y(4, Bt, u, z), z, p, K), K)), v !== 0 && (f = ct(f, Y(Y(4, It, -u, z), z, v, K), K));
    }
    if (w !== 0) {
      const it = Y(g, pe, w, rt);
      f = ct(f, ht(
        Y(y, Fe, w, K),
        K,
        Y(it, rt, 2 * W, et),
        et,
        at
      ), at);
      const ot = Y(A, Vt, w, z);
      f = ct(f, Et(
        Y(ot, z, 2 * W, K),
        K,
        Y(ot, z, w, nt),
        nt,
        Y(it, rt, w, et),
        et,
        Rt,
        bt
      ), bt);
    }
  }
  return Ht[f - 1];
}
function xr(e, t, n, r, o, i, s, a) {
  const l = e - s, f = n - s, h = o - s, c = t - a, u = r - a, p = i - a, v = f * p, w = h * u, S = l * l + c * c, _ = h * c, m = l * p, b = f * f + u * u, d = l * u, y = f * c, g = h * h + p * p, E = S * (v - w) + b * (_ - m) + g * (d - y), O = (Math.abs(v) + Math.abs(w)) * S + (Math.abs(_) + Math.abs(m)) * b + (Math.abs(d) + Math.abs(y)) * g, A = wr * O;
  return E > A || -E > A ? E : br(e, t, n, r, o, i, s, a, O);
}
function _r(e, t) {
  var n, r, o = 0, i, s, a, l, f, h, c, u = e[0], p = e[1], v = t.length;
  for (n = 0; n < v; n++) {
    r = 0;
    var w = t[n], S = w.length - 1;
    if (h = w[0], h[0] !== w[S][0] && h[1] !== w[S][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (s = h[0] - u, a = h[1] - p, r; r < S; r++) {
      if (c = w[r + 1], l = c[0] - u, f = c[1] - p, a === 0 && f === 0) {
        if (l <= 0 && s >= 0 || s <= 0 && l >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (i = kt(s, l, a, f, 0, 0), i === 0)
          return 0;
        (i > 0 && f > 0 && a <= 0 || i < 0 && f <= 0 && a > 0) && o++;
      }
      h = c, a = f, s = l;
    }
  }
  return o % 2 !== 0;
}
function Xe(e, t, n = {}) {
  if (!e)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const r = hr(e), o = ur(t), i = o.type, s = t.bbox;
  let a = o.coordinates;
  if (s && Mr(r, s) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var l = 0; l < a.length; ++l) {
    const f = _r(r, a[l]);
    if (f === 0 && !n.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Mr(e, t) {
  return t[0] <= e[0] && t[1] <= e[1] && t[2] >= e[0] && t[3] >= e[1];
}
class Ke {
  constructor(t = [], n = Sr) {
    if (this.data = t, this.length = this.data.length, this.compare = n, this.length > 0)
      for (let r = (this.length >> 1) - 1; r >= 0; r--) this._down(r);
  }
  push(t) {
    this.data.push(t), this.length++, this._up(this.length - 1);
  }
  pop() {
    if (this.length === 0) return;
    const t = this.data[0], n = this.data.pop();
    return this.length--, this.length > 0 && (this.data[0] = n, this._down(0)), t;
  }
  peek() {
    return this.data[0];
  }
  _up(t) {
    const { data: n, compare: r } = this, o = n[t];
    for (; t > 0; ) {
      const i = t - 1 >> 1, s = n[i];
      if (r(o, s) >= 0) break;
      n[t] = s, t = i;
    }
    n[t] = o;
  }
  _down(t) {
    const { data: n, compare: r } = this, o = this.length >> 1, i = n[t];
    for (; t < o; ) {
      let s = (t << 1) + 1, a = n[s];
      const l = s + 1;
      if (l < this.length && r(n[l], a) < 0 && (s = l, a = n[l]), r(a, i) >= 0) break;
      n[t] = a, t = s;
    }
    n[t] = i;
  }
}
function Sr(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
const Er = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ke
}, Symbol.toStringTag, { value: "Module" })), Pt = 11102230246251565e-32, ut = 134217729, kr = (3 + 8 * Pt) * Pt;
function $e(e, t, n, r, o) {
  let i, s, a, l, f = t[0], h = r[0], c = 0, u = 0;
  h > f == h > -f ? (i = f, f = t[++c]) : (i = h, h = r[++u]);
  let p = 0;
  if (c < e && u < n)
    for (h > f == h > -f ? (s = f + i, a = i - (s - f), f = t[++c]) : (s = h + i, a = i - (s - h), h = r[++u]), i = s, a !== 0 && (o[p++] = a); c < e && u < n; )
      h > f == h > -f ? (s = i + f, l = s - i, a = i - (s - l) + (f - l), f = t[++c]) : (s = i + h, l = s - i, a = i - (s - l) + (h - l), h = r[++u]), i = s, a !== 0 && (o[p++] = a);
  for (; c < e; )
    s = i + f, l = s - i, a = i - (s - l) + (f - l), f = t[++c], i = s, a !== 0 && (o[p++] = a);
  for (; u < n; )
    s = i + h, l = s - i, a = i - (s - l) + (h - l), h = r[++u], i = s, a !== 0 && (o[p++] = a);
  return (i !== 0 || p === 0) && (o[p++] = i), p;
}
function Ar(e, t) {
  let n = t[0];
  for (let r = 1; r < e; r++) n += t[r];
  return n;
}
function ue(e) {
  return new Float64Array(e);
}
const Ir = (3 + 16 * Pt) * Pt, Br = (2 + 12 * Pt) * Pt, Or = (9 + 64 * Pt) * Pt * Pt, Gt = ue(4), rn = ue(8), on = ue(12), sn = ue(16), yt = ue(4);
function Tr(e, t, n, r, o, i, s) {
  let a, l, f, h, c, u, p, v, w, S, _, m, b, d, y, g, E, O;
  const A = e - o, B = n - o, T = t - i, P = r - i;
  d = A * P, u = ut * A, p = u - (u - A), v = A - p, u = ut * P, w = u - (u - P), S = P - w, y = v * S - (d - p * w - v * w - p * S), g = T * B, u = ut * T, p = u - (u - T), v = T - p, u = ut * B, w = u - (u - B), S = B - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, Gt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, Gt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, Gt[2] = m - (O - c) + (_ - c), Gt[3] = O;
  let D = Ar(4, Gt), x = Br * s;
  if (D >= x || -D >= x || (c = e - A, a = e - (A + c) + (c - o), c = n - B, f = n - (B + c) + (c - o), c = t - T, l = t - (T + c) + (c - i), c = r - P, h = r - (P + c) + (c - i), a === 0 && l === 0 && f === 0 && h === 0) || (x = Or * s + kr * Math.abs(D), D += A * h + P * a - (T * f + B * l), D >= x || -D >= x)) return D;
  d = a * P, u = ut * a, p = u - (u - a), v = a - p, u = ut * P, w = u - (u - P), S = P - w, y = v * S - (d - p * w - v * w - p * S), g = l * B, u = ut * l, p = u - (u - l), v = l - p, u = ut * B, w = u - (u - B), S = B - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, yt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, yt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, yt[2] = m - (O - c) + (_ - c), yt[3] = O;
  const I = $e(4, Gt, 4, yt, rn);
  d = A * h, u = ut * A, p = u - (u - A), v = A - p, u = ut * h, w = u - (u - h), S = h - w, y = v * S - (d - p * w - v * w - p * S), g = T * f, u = ut * T, p = u - (u - T), v = T - p, u = ut * f, w = u - (u - f), S = f - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, yt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, yt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, yt[2] = m - (O - c) + (_ - c), yt[3] = O;
  const k = $e(I, rn, 4, yt, on);
  d = a * h, u = ut * a, p = u - (u - a), v = a - p, u = ut * h, w = u - (u - h), S = h - w, y = v * S - (d - p * w - v * w - p * S), g = l * f, u = ut * l, p = u - (u - l), v = l - p, u = ut * f, w = u - (u - f), S = f - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, yt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, yt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, yt[2] = m - (O - c) + (_ - c), yt[3] = O;
  const N = $e(k, on, 4, yt, sn);
  return sn[N - 1];
}
function an(e, t, n, r, o, i) {
  const s = (t - i) * (n - o), a = (e - o) * (r - i), l = s - a;
  if (s === 0 || a === 0 || s > 0 != a > 0) return l;
  const f = Math.abs(s + a);
  return Math.abs(l) >= Ir * f ? l : -Tr(e, t, n, r, o, i, f);
}
function Nr(e, t) {
  const n = new Ke([], Jn);
  return Cr(e, n), Fr(n, t);
}
function Jn(e, t) {
  return e.p.x > t.p.x ? 1 : e.p.x < t.p.x || e.p.x === t.p.x && (e.featureId !== t.featureId || e.ringId !== t.ringId) && e.isLeftEndpoint && !t.isLeftEndpoint ? -1 : e.p.y !== t.p.y ? e.p.y > t.p.y ? 1 : -1 : 1;
}
function Pr(e, t) {
  return e.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : e.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : e.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? e.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Cr(e, t) {
  if (e.type === "FeatureCollection") {
    const n = e.features;
    for (let r = 0; r < n.length; r++)
      cn(n[r], t);
  } else
    cn(e, t);
}
var we = 0, ye = 0, ve = 0;
function cn(e, t) {
  const n = e.type === "Feature" ? e.geometry : e;
  let r = n.coordinates;
  (n.type === "Polygon" || n.type === "MultiLineString") && (r = [r]), n.type === "LineString" && (r = [[r]]);
  for (let o = 0; o < r.length; o++)
    for (let i = 0; i < r[o].length; i++) {
      let s = r[o][i][0], a = null;
      ye = ye + 1;
      for (let l = 0; l < r[o][i].length - 1; l++) {
        a = r[o][i][l + 1];
        const f = new ln(s, we, ye, ve), h = new ln(a, we, ye, ve + 1);
        f.otherEvent = h, h.otherEvent = f, Jn(f, h) > 0 ? (h.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, h.isLeftEndpoint = !1), t.push(f), t.push(h), s = a, ve = ve + 1;
      }
    }
  we = we + 1;
}
var ln = class {
  constructor(e, t, n, r) {
    this.p = {
      x: e[0],
      y: e[1]
    }, this.featureId = t, this.ringId = n, this.eventId = r, this.otherEvent = null, this.isLeftEndpoint = null;
  }
  isSamePoint(e) {
    return this.p.x === e.p.x && this.p.y === e.p.y;
  }
  asNewXY() {
    return [this.p.x, this.p.y];
  }
};
function Fr(e, t = !1) {
  const n = [], r = new Ke([], Pr);
  for (; e.length; ) {
    const o = e.pop();
    if (o.isLeftEndpoint) {
      const i = new Dr(o);
      for (let s = 0; s < r.data.length; s++) {
        const a = r.data[s];
        if (t && a.leftSweepEvent.featureId === o.featureId)
          continue;
        const l = Xr(i, a);
        l !== !1 && n.push(l);
      }
      r.push(i);
    } else o.isLeftEndpoint === !1 && r.pop();
  }
  return n;
}
var Dr = class {
  /** @param event must have otherEvent non-null */
  constructor(e) {
    this.leftSweepEvent = e, this.rightSweepEvent = e.otherEvent;
  }
};
function Xr(e, t) {
  if (e === null || t === null) return !1;
  const n = e.leftSweepEvent.p.x, r = e.leftSweepEvent.p.y, o = e.rightSweepEvent.p.x, i = e.rightSweepEvent.p.y, s = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, l = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, h = an(n, r, o, i, s, a), c = an(n, r, o, i, l, f);
  if (h > 0 && c > 0) return !1;
  if (h < 0 && c < 0) return !1;
  if (e.leftSweepEvent.ringId === t.leftSweepEvent.ringId) {
    if (e.rightSweepEvent.isSamePoint(t.leftSweepEvent) || e.rightSweepEvent.isSamePoint(t.rightSweepEvent) || e.leftSweepEvent.isSamePoint(t.leftSweepEvent) || e.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return !1;
  } else {
    if (e.rightSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (e.rightSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
    if (e.leftSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (e.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
  }
  const u = (f - a) * (o - n) - (l - s) * (i - r), p = (l - s) * (r - a) - (f - a) * (n - s), v = (o - n) * (r - a) - (i - r) * (n - s);
  if (u === 0)
    return !1;
  const w = p / u, S = v / u;
  if (w >= 0 && w <= 1 && S >= 0 && S <= 1) {
    const _ = n + w * (o - n), m = r + w * (i - r);
    return [_, m];
  }
  return !1;
}
function $r(e, t, n = {}) {
  const { removeDuplicates: r = !0, ignoreSelfIntersections: o = !0 } = n;
  let i = [];
  e.type === "FeatureCollection" ? i = i.concat(e.features) : e.type === "Feature" ? i.push(e) : (e.type === "LineString" || e.type === "Polygon" || e.type === "MultiLineString" || e.type === "MultiPolygon") && i.push(ae(e)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(ae(t));
  const s = Nr(
    St(i),
    o
  );
  let a = [];
  if (r) {
    const l = {};
    s.forEach((f) => {
      const h = f.join(",");
      l[h] || (l[h] = !0, a.push(f));
    });
  } else
    a = s;
  return St(a.map((l) => Lt(l)));
}
function Rr(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Yr(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var n = function r() {
      var o = !1;
      try {
        o = this instanceof r;
      } catch {
      }
      return o ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    n.prototype = t.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(e).forEach(function(r) {
    var o = Object.getOwnPropertyDescriptor(e, r);
    Object.defineProperty(n, r, o.get ? o : {
      enumerable: !0,
      get: function() {
        return e[r];
      }
    });
  }), n;
}
function Lr(e, t = {}) {
  let n = 0, r = 0, o = 0;
  return Je(
    e,
    function(i) {
      n += i[0], r += i[1], o++;
    },
    !0
  ), Lt([n / o, r / o], t.properties);
}
var be = { exports: {} }, ke = { exports: {} }, Vr = ke.exports, fn;
function jr() {
  return fn || (fn = 1, (function(e, t) {
    (function(n, r) {
      e.exports = r();
    })(Vr, function() {
      function n(m, b, d, y, g) {
        (function E(O, A, B, T, P) {
          for (; T > B; ) {
            if (T - B > 600) {
              var D = T - B + 1, x = A - B + 1, I = Math.log(D), k = 0.5 * Math.exp(2 * I / 3), N = 0.5 * Math.sqrt(I * k * (D - k) / D) * (x - D / 2 < 0 ? -1 : 1), F = Math.max(B, Math.floor(A - x * k / D + N)), $ = Math.min(T, Math.floor(A + (D - x) * k / D + N));
              E(O, A, F, $, P);
            }
            var M = O[A], C = B, X = T;
            for (r(O, B, A), P(O[T], M) > 0 && r(O, B, T); C < X; ) {
              for (r(O, C, X), C++, X--; P(O[C], M) < 0; ) C++;
              for (; P(O[X], M) > 0; ) X--;
            }
            P(O[B], M) === 0 ? r(O, B, X) : r(O, ++X, T), X <= A && (B = X + 1), A <= X && (T = X - 1);
          }
        })(m, b, d || 0, y || m.length - 1, g || o);
      }
      function r(m, b, d) {
        var y = m[b];
        m[b] = m[d], m[d] = y;
      }
      function o(m, b) {
        return m < b ? -1 : m > b ? 1 : 0;
      }
      var i = function(m) {
        m === void 0 && (m = 9), this._maxEntries = Math.max(4, m), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function s(m, b, d) {
        if (!d) return b.indexOf(m);
        for (var y = 0; y < b.length; y++) if (d(m, b[y])) return y;
        return -1;
      }
      function a(m, b) {
        l(m, 0, m.children.length, b, m);
      }
      function l(m, b, d, y, g) {
        g || (g = S(null)), g.minX = 1 / 0, g.minY = 1 / 0, g.maxX = -1 / 0, g.maxY = -1 / 0;
        for (var E = b; E < d; E++) {
          var O = m.children[E];
          f(g, m.leaf ? y(O) : O);
        }
        return g;
      }
      function f(m, b) {
        return m.minX = Math.min(m.minX, b.minX), m.minY = Math.min(m.minY, b.minY), m.maxX = Math.max(m.maxX, b.maxX), m.maxY = Math.max(m.maxY, b.maxY), m;
      }
      function h(m, b) {
        return m.minX - b.minX;
      }
      function c(m, b) {
        return m.minY - b.minY;
      }
      function u(m) {
        return (m.maxX - m.minX) * (m.maxY - m.minY);
      }
      function p(m) {
        return m.maxX - m.minX + (m.maxY - m.minY);
      }
      function v(m, b) {
        return m.minX <= b.minX && m.minY <= b.minY && b.maxX <= m.maxX && b.maxY <= m.maxY;
      }
      function w(m, b) {
        return b.minX <= m.maxX && b.minY <= m.maxY && b.maxX >= m.minX && b.maxY >= m.minY;
      }
      function S(m) {
        return { children: m, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function _(m, b, d, y, g) {
        for (var E = [b, d]; E.length; ) if (!((d = E.pop()) - (b = E.pop()) <= y)) {
          var O = b + Math.ceil((d - b) / y / 2) * y;
          n(m, O, b, d, g), E.push(b, O, O, d);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(m) {
        var b = this.data, d = [];
        if (!w(m, b)) return d;
        for (var y = this.toBBox, g = []; b; ) {
          for (var E = 0; E < b.children.length; E++) {
            var O = b.children[E], A = b.leaf ? y(O) : O;
            w(m, A) && (b.leaf ? d.push(O) : v(m, A) ? this._all(O, d) : g.push(O));
          }
          b = g.pop();
        }
        return d;
      }, i.prototype.collides = function(m) {
        var b = this.data;
        if (!w(m, b)) return !1;
        for (var d = []; b; ) {
          for (var y = 0; y < b.children.length; y++) {
            var g = b.children[y], E = b.leaf ? this.toBBox(g) : g;
            if (w(m, E)) {
              if (b.leaf || v(m, E)) return !0;
              d.push(g);
            }
          }
          b = d.pop();
        }
        return !1;
      }, i.prototype.load = function(m) {
        if (!m || !m.length) return this;
        if (m.length < this._minEntries) {
          for (var b = 0; b < m.length; b++) this.insert(m[b]);
          return this;
        }
        var d = this._build(m.slice(), 0, m.length - 1, 0);
        if (this.data.children.length) if (this.data.height === d.height) this._splitRoot(this.data, d);
        else {
          if (this.data.height < d.height) {
            var y = this.data;
            this.data = d, d = y;
          }
          this._insert(d, this.data.height - d.height - 1, !0);
        }
        else this.data = d;
        return this;
      }, i.prototype.insert = function(m) {
        return m && this._insert(m, this.data.height - 1), this;
      }, i.prototype.clear = function() {
        return this.data = S([]), this;
      }, i.prototype.remove = function(m, b) {
        if (!m) return this;
        for (var d, y, g, E = this.data, O = this.toBBox(m), A = [], B = []; E || A.length; ) {
          if (E || (E = A.pop(), y = A[A.length - 1], d = B.pop(), g = !0), E.leaf) {
            var T = s(m, E.children, b);
            if (T !== -1) return E.children.splice(T, 1), A.push(E), this._condense(A), this;
          }
          g || E.leaf || !v(E, O) ? y ? (d++, E = y.children[d], g = !1) : E = null : (A.push(E), B.push(d), d = 0, y = E, E = E.children[0]);
        }
        return this;
      }, i.prototype.toBBox = function(m) {
        return m;
      }, i.prototype.compareMinX = function(m, b) {
        return m.minX - b.minX;
      }, i.prototype.compareMinY = function(m, b) {
        return m.minY - b.minY;
      }, i.prototype.toJSON = function() {
        return this.data;
      }, i.prototype.fromJSON = function(m) {
        return this.data = m, this;
      }, i.prototype._all = function(m, b) {
        for (var d = []; m; ) m.leaf ? b.push.apply(b, m.children) : d.push.apply(d, m.children), m = d.pop();
        return b;
      }, i.prototype._build = function(m, b, d, y) {
        var g, E = d - b + 1, O = this._maxEntries;
        if (E <= O) return a(g = S(m.slice(b, d + 1)), this.toBBox), g;
        y || (y = Math.ceil(Math.log(E) / Math.log(O)), O = Math.ceil(E / Math.pow(O, y - 1))), (g = S([])).leaf = !1, g.height = y;
        var A = Math.ceil(E / O), B = A * Math.ceil(Math.sqrt(O));
        _(m, b, d, B, this.compareMinX);
        for (var T = b; T <= d; T += B) {
          var P = Math.min(T + B - 1, d);
          _(m, T, P, A, this.compareMinY);
          for (var D = T; D <= P; D += A) {
            var x = Math.min(D + A - 1, P);
            g.children.push(this._build(m, D, x, y - 1));
          }
        }
        return a(g, this.toBBox), g;
      }, i.prototype._chooseSubtree = function(m, b, d, y) {
        for (; y.push(b), !b.leaf && y.length - 1 !== d; ) {
          for (var g = 1 / 0, E = 1 / 0, O = void 0, A = 0; A < b.children.length; A++) {
            var B = b.children[A], T = u(B), P = (D = m, x = B, (Math.max(x.maxX, D.maxX) - Math.min(x.minX, D.minX)) * (Math.max(x.maxY, D.maxY) - Math.min(x.minY, D.minY)) - T);
            P < E ? (E = P, g = T < g ? T : g, O = B) : P === E && T < g && (g = T, O = B);
          }
          b = O || b.children[0];
        }
        var D, x;
        return b;
      }, i.prototype._insert = function(m, b, d) {
        var y = d ? m : this.toBBox(m), g = [], E = this._chooseSubtree(y, this.data, b, g);
        for (E.children.push(m), f(E, y); b >= 0 && g[b].children.length > this._maxEntries; ) this._split(g, b), b--;
        this._adjustParentBBoxes(y, g, b);
      }, i.prototype._split = function(m, b) {
        var d = m[b], y = d.children.length, g = this._minEntries;
        this._chooseSplitAxis(d, g, y);
        var E = this._chooseSplitIndex(d, g, y), O = S(d.children.splice(E, d.children.length - E));
        O.height = d.height, O.leaf = d.leaf, a(d, this.toBBox), a(O, this.toBBox), b ? m[b - 1].children.push(O) : this._splitRoot(d, O);
      }, i.prototype._splitRoot = function(m, b) {
        this.data = S([m, b]), this.data.height = m.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(m, b, d) {
        for (var y, g, E, O, A, B, T, P = 1 / 0, D = 1 / 0, x = b; x <= d - b; x++) {
          var I = l(m, 0, x, this.toBBox), k = l(m, x, d, this.toBBox), N = (g = I, E = k, O = void 0, A = void 0, B = void 0, T = void 0, O = Math.max(g.minX, E.minX), A = Math.max(g.minY, E.minY), B = Math.min(g.maxX, E.maxX), T = Math.min(g.maxY, E.maxY), Math.max(0, B - O) * Math.max(0, T - A)), F = u(I) + u(k);
          N < P ? (P = N, y = x, D = F < D ? F : D) : N === P && F < D && (D = F, y = x);
        }
        return y || d - b;
      }, i.prototype._chooseSplitAxis = function(m, b, d) {
        var y = m.leaf ? this.compareMinX : h, g = m.leaf ? this.compareMinY : c;
        this._allDistMargin(m, b, d, y) < this._allDistMargin(m, b, d, g) && m.children.sort(y);
      }, i.prototype._allDistMargin = function(m, b, d, y) {
        m.children.sort(y);
        for (var g = this.toBBox, E = l(m, 0, b, g), O = l(m, d - b, d, g), A = p(E) + p(O), B = b; B < d - b; B++) {
          var T = m.children[B];
          f(E, m.leaf ? g(T) : T), A += p(E);
        }
        for (var P = d - b - 1; P >= b; P--) {
          var D = m.children[P];
          f(O, m.leaf ? g(D) : D), A += p(O);
        }
        return A;
      }, i.prototype._adjustParentBBoxes = function(m, b, d) {
        for (var y = d; y >= 0; y--) f(b[y], m);
      }, i.prototype._condense = function(m) {
        for (var b = m.length - 1, d = void 0; b >= 0; b--) m[b].children.length === 0 ? b > 0 ? (d = m[b - 1].children).splice(d.indexOf(m[b]), 1) : this.clear() : a(m[b], this.toBBox);
      }, i;
    });
  })(ke)), ke.exports;
}
const qr = /* @__PURE__ */ Yr(Er);
var Zt = { exports: {} }, Re, hn;
function Ur() {
  return hn || (hn = 1, Re = function(t, n, r, o) {
    var i = t[0], s = t[1], a = !1;
    r === void 0 && (r = 0), o === void 0 && (o = n.length);
    for (var l = (o - r) / 2, f = 0, h = l - 1; f < l; h = f++) {
      var c = n[r + f * 2 + 0], u = n[r + f * 2 + 1], p = n[r + h * 2 + 0], v = n[r + h * 2 + 1], w = u > s != v > s && i < (p - c) * (s - u) / (v - u) + c;
      w && (a = !a);
    }
    return a;
  }), Re;
}
var Ye, un;
function zr() {
  return un || (un = 1, Ye = function(t, n, r, o) {
    var i = t[0], s = t[1], a = !1;
    r === void 0 && (r = 0), o === void 0 && (o = n.length);
    for (var l = o - r, f = 0, h = l - 1; f < l; h = f++) {
      var c = n[f + r][0], u = n[f + r][1], p = n[h + r][0], v = n[h + r][1], w = u > s != v > s && i < (p - c) * (s - u) / (v - u) + c;
      w && (a = !a);
    }
    return a;
  }), Ye;
}
var dn;
function Gr() {
  if (dn) return Zt.exports;
  dn = 1;
  var e = Ur(), t = zr();
  return Zt.exports = function(r, o, i, s) {
    return o.length > 0 && Array.isArray(o[0]) ? t(r, o, i, s) : e(r, o, i, s);
  }, Zt.exports.nested = t, Zt.exports.flat = e, Zt.exports;
}
var ee = { exports: {} }, Jr = ee.exports, pn;
function Kr() {
  return pn || (pn = 1, (function(e, t) {
    (function(n, r) {
      r(t);
    })(Jr, function(n) {
      const o = 33306690738754706e-32;
      function i(w, S, _, m, b) {
        let d, y, g, E, O = S[0], A = m[0], B = 0, T = 0;
        A > O == A > -O ? (d = O, O = S[++B]) : (d = A, A = m[++T]);
        let P = 0;
        if (B < w && T < _) for (A > O == A > -O ? (g = d - ((y = O + d) - O), O = S[++B]) : (g = d - ((y = A + d) - A), A = m[++T]), d = y, g !== 0 && (b[P++] = g); B < w && T < _; ) A > O == A > -O ? (g = d - ((y = d + O) - (E = y - d)) + (O - E), O = S[++B]) : (g = d - ((y = d + A) - (E = y - d)) + (A - E), A = m[++T]), d = y, g !== 0 && (b[P++] = g);
        for (; B < w; ) g = d - ((y = d + O) - (E = y - d)) + (O - E), O = S[++B], d = y, g !== 0 && (b[P++] = g);
        for (; T < _; ) g = d - ((y = d + A) - (E = y - d)) + (A - E), A = m[++T], d = y, g !== 0 && (b[P++] = g);
        return d === 0 && P !== 0 || (b[P++] = d), P;
      }
      function s(w) {
        return new Float64Array(w);
      }
      const a = 33306690738754716e-32, l = 22204460492503146e-32, f = 11093356479670487e-47, h = s(4), c = s(8), u = s(12), p = s(16), v = s(4);
      n.orient2d = function(w, S, _, m, b, d) {
        const y = (S - d) * (_ - b), g = (w - b) * (m - d), E = y - g;
        if (y === 0 || g === 0 || y > 0 != g > 0) return E;
        const O = Math.abs(y + g);
        return Math.abs(E) >= a * O ? E : -(function(A, B, T, P, D, x, I) {
          let k, N, F, $, M, C, X, R, L, V, q, j, J, G, H, Q, Z, W;
          const st = A - D, ft = T - D, it = B - x, ot = P - x;
          M = (H = (R = st - (X = (C = 134217729 * st) - (C - st))) * (V = ot - (L = (C = 134217729 * ot) - (C - ot))) - ((G = st * ot) - X * L - R * L - X * V)) - (q = H - (Z = (R = it - (X = (C = 134217729 * it) - (C - it))) * (V = ft - (L = (C = 134217729 * ft) - (C - ft))) - ((Q = it * ft) - X * L - R * L - X * V))), h[0] = H - (q + M) + (M - Z), M = (J = G - ((j = G + q) - (M = j - G)) + (q - M)) - (q = J - Q), h[1] = J - (q + M) + (M - Q), M = (W = j + q) - j, h[2] = j - (W - M) + (q - M), h[3] = W;
          let Ft = (function(fr, He) {
            let Qe = He[0];
            for (let Be = 1; Be < fr; Be++) Qe += He[Be];
            return Qe;
          })(4, h), Wt = l * I;
          if (Ft >= Wt || -Ft >= Wt || (k = A - (st + (M = A - st)) + (M - D), F = T - (ft + (M = T - ft)) + (M - D), N = B - (it + (M = B - it)) + (M - x), $ = P - (ot + (M = P - ot)) + (M - x), k === 0 && N === 0 && F === 0 && $ === 0) || (Wt = f * I + o * Math.abs(Ft), (Ft += st * $ + ot * k - (it * F + ft * N)) >= Wt || -Ft >= Wt)) return Ft;
          M = (H = (R = k - (X = (C = 134217729 * k) - (C - k))) * (V = ot - (L = (C = 134217729 * ot) - (C - ot))) - ((G = k * ot) - X * L - R * L - X * V)) - (q = H - (Z = (R = N - (X = (C = 134217729 * N) - (C - N))) * (V = ft - (L = (C = 134217729 * ft) - (C - ft))) - ((Q = N * ft) - X * L - R * L - X * V))), v[0] = H - (q + M) + (M - Z), M = (J = G - ((j = G + q) - (M = j - G)) + (q - M)) - (q = J - Q), v[1] = J - (q + M) + (M - Q), M = (W = j + q) - j, v[2] = j - (W - M) + (q - M), v[3] = W;
          const ar = i(4, h, 4, v, c);
          M = (H = (R = st - (X = (C = 134217729 * st) - (C - st))) * (V = $ - (L = (C = 134217729 * $) - (C - $))) - ((G = st * $) - X * L - R * L - X * V)) - (q = H - (Z = (R = it - (X = (C = 134217729 * it) - (C - it))) * (V = F - (L = (C = 134217729 * F) - (C - F))) - ((Q = it * F) - X * L - R * L - X * V))), v[0] = H - (q + M) + (M - Z), M = (J = G - ((j = G + q) - (M = j - G)) + (q - M)) - (q = J - Q), v[1] = J - (q + M) + (M - Q), M = (W = j + q) - j, v[2] = j - (W - M) + (q - M), v[3] = W;
          const cr = i(ar, c, 4, v, u);
          M = (H = (R = k - (X = (C = 134217729 * k) - (C - k))) * (V = $ - (L = (C = 134217729 * $) - (C - $))) - ((G = k * $) - X * L - R * L - X * V)) - (q = H - (Z = (R = N - (X = (C = 134217729 * N) - (C - N))) * (V = F - (L = (C = 134217729 * F) - (C - F))) - ((Q = N * F) - X * L - R * L - X * V))), v[0] = H - (q + M) + (M - Z), M = (J = G - ((j = G + q) - (M = j - G)) + (q - M)) - (q = J - Q), v[1] = J - (q + M) + (M - Q), M = (W = j + q) - j, v[2] = j - (W - M) + (q - M), v[3] = W;
          const lr = i(cr, u, 4, v, p);
          return p[lr - 1];
        })(w, S, _, m, b, d, O);
      }, n.orient2dfast = function(w, S, _, m, b, d) {
        return (S - d) * (_ - b) - (w - b) * (m - d);
      }, Object.defineProperty(n, "__esModule", { value: !0 });
    });
  })(ee, ee.exports)), ee.exports;
}
var mn;
function Hr() {
  if (mn) return be.exports;
  mn = 1;
  var e = jr(), t = qr, n = Gr(), r = Kr().orient2d;
  t.default && (t = t.default), be.exports = o, be.exports.default = o;
  function o(d, y, g) {
    y = Math.max(0, y === void 0 ? 2 : y), g = g || 0;
    var E = p(d), O = new e(16);
    O.toBBox = function(X) {
      return {
        minX: X[0],
        minY: X[1],
        maxX: X[0],
        maxY: X[1]
      };
    }, O.compareMinX = function(X, R) {
      return X[0] - R[0];
    }, O.compareMinY = function(X, R) {
      return X[1] - R[1];
    }, O.load(d);
    for (var A = [], B = 0, T; B < E.length; B++) {
      var P = E[B];
      O.remove(P), T = v(P, T), A.push(T);
    }
    var D = new e(16);
    for (B = 0; B < A.length; B++) D.insert(u(A[B]));
    for (var x = y * y, I = g * g; A.length; ) {
      var k = A.shift(), N = k.p, F = k.next.p, $ = w(N, F);
      if (!($ < I)) {
        var M = $ / x;
        P = i(O, k.prev.p, N, F, k.next.next.p, M, D), P && Math.min(w(P, N), w(P, F)) <= M && (A.push(k), A.push(v(P, k)), O.remove(P), D.remove(k), D.insert(u(k)), D.insert(u(k.next)));
      }
    }
    k = T;
    var C = [];
    do
      C.push(k.p), k = k.next;
    while (k !== T);
    return C.push(k.p), C;
  }
  function i(d, y, g, E, O, A, B) {
    for (var T = new t([], s), P = d.data; P; ) {
      for (var D = 0; D < P.children.length; D++) {
        var x = P.children[D], I = P.leaf ? S(x, g, E) : a(g, E, x);
        I > A || T.push({
          node: x,
          dist: I
        });
      }
      for (; T.length && !T.peek().node.children; ) {
        var k = T.pop(), N = k.node, F = S(N, y, g), $ = S(N, E, O);
        if (k.dist < F && k.dist < $ && f(g, N, B) && f(E, N, B)) return N;
      }
      P = T.pop(), P && (P = P.node);
    }
    return null;
  }
  function s(d, y) {
    return d.dist - y.dist;
  }
  function a(d, y, g) {
    if (l(d, g) || l(y, g)) return 0;
    var E = _(d[0], d[1], y[0], y[1], g.minX, g.minY, g.maxX, g.minY);
    if (E === 0) return 0;
    var O = _(d[0], d[1], y[0], y[1], g.minX, g.minY, g.minX, g.maxY);
    if (O === 0) return 0;
    var A = _(d[0], d[1], y[0], y[1], g.maxX, g.minY, g.maxX, g.maxY);
    if (A === 0) return 0;
    var B = _(d[0], d[1], y[0], y[1], g.minX, g.maxY, g.maxX, g.maxY);
    return B === 0 ? 0 : Math.min(E, O, A, B);
  }
  function l(d, y) {
    return d[0] >= y.minX && d[0] <= y.maxX && d[1] >= y.minY && d[1] <= y.maxY;
  }
  function f(d, y, g) {
    for (var E = Math.min(d[0], y[0]), O = Math.min(d[1], y[1]), A = Math.max(d[0], y[0]), B = Math.max(d[1], y[1]), T = g.search({ minX: E, minY: O, maxX: A, maxY: B }), P = 0; P < T.length; P++)
      if (c(T[P].p, T[P].next.p, d, y)) return !1;
    return !0;
  }
  function h(d, y, g) {
    return r(d[0], d[1], y[0], y[1], g[0], g[1]);
  }
  function c(d, y, g, E) {
    return d !== E && y !== g && h(d, y, g) > 0 != h(d, y, E) > 0 && h(g, E, d) > 0 != h(g, E, y) > 0;
  }
  function u(d) {
    var y = d.p, g = d.next.p;
    return d.minX = Math.min(y[0], g[0]), d.minY = Math.min(y[1], g[1]), d.maxX = Math.max(y[0], g[0]), d.maxY = Math.max(y[1], g[1]), d;
  }
  function p(d) {
    for (var y = d[0], g = d[0], E = d[0], O = d[0], A = 0; A < d.length; A++) {
      var B = d[A];
      B[0] < y[0] && (y = B), B[0] > E[0] && (E = B), B[1] < g[1] && (g = B), B[1] > O[1] && (O = B);
    }
    var T = [y, g, E, O], P = T.slice();
    for (A = 0; A < d.length; A++)
      n(d[A], T) || P.push(d[A]);
    return b(P);
  }
  function v(d, y) {
    var g = {
      p: d,
      prev: null,
      next: null,
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0
    };
    return y ? (g.next = y.next, g.prev = y, y.next.prev = g, y.next = g) : (g.prev = g, g.next = g), g;
  }
  function w(d, y) {
    var g = d[0] - y[0], E = d[1] - y[1];
    return g * g + E * E;
  }
  function S(d, y, g) {
    var E = y[0], O = y[1], A = g[0] - E, B = g[1] - O;
    if (A !== 0 || B !== 0) {
      var T = ((d[0] - E) * A + (d[1] - O) * B) / (A * A + B * B);
      T > 1 ? (E = g[0], O = g[1]) : T > 0 && (E += A * T, O += B * T);
    }
    return A = d[0] - E, B = d[1] - O, A * A + B * B;
  }
  function _(d, y, g, E, O, A, B, T) {
    var P = g - d, D = E - y, x = B - O, I = T - A, k = d - O, N = y - A, F = P * P + D * D, $ = P * x + D * I, M = x * x + I * I, C = P * k + D * N, X = x * k + I * N, R = F * M - $ * $, L, V, q, j, J = R, G = R;
    R === 0 ? (V = 0, J = 1, j = X, G = M) : (V = $ * X - M * C, j = F * X - $ * C, V < 0 ? (V = 0, j = X, G = M) : V > J && (V = J, j = X + $, G = M)), j < 0 ? (j = 0, -C < 0 ? V = 0 : -C > F ? V = J : (V = -C, J = F)) : j > G && (j = G, -C + $ < 0 ? V = 0 : -C + $ > F ? V = J : (V = -C + $, J = F)), L = V === 0 ? 0 : V / J, q = j === 0 ? 0 : j / G;
    var H = (1 - L) * d + L * g, Q = (1 - L) * y + L * E, Z = (1 - q) * O + q * B, W = (1 - q) * A + q * T, st = Z - H, ft = W - Q;
    return st * st + ft * ft;
  }
  function m(d, y) {
    return d[0] === y[0] ? d[1] - y[1] : d[0] - y[0];
  }
  function b(d) {
    d.sort(m);
    for (var y = [], g = 0; g < d.length; g++) {
      for (; y.length >= 2 && h(y[y.length - 2], y[y.length - 1], d[g]) <= 0; )
        y.pop();
      y.push(d[g]);
    }
    for (var E = [], O = d.length - 1; O >= 0; O--) {
      for (; E.length >= 2 && h(E[E.length - 2], E[E.length - 1], d[O]) <= 0; )
        E.pop();
      E.push(d[O]);
    }
    return E.pop(), y.pop(), y.concat(E);
  }
  return be.exports;
}
var Qr = Hr();
const Wr = /* @__PURE__ */ Rr(Qr);
function gn(e, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const n = [];
  if (Je(e, (o) => {
    n.push([o[0], o[1]]);
  }), !n.length)
    return null;
  const r = Wr(n, t.concavity);
  return r.length > 3 ? he([r], t.properties) : null;
}
function Kn(e, t, n = {}) {
  const r = { type: "Feature" };
  return (n.id === 0 || n.id) && (r.id = n.id), n.bbox && (r.bbox = n.bbox), r.properties = t || {}, r.geometry = e, r;
}
function ce(e, t, n = {}) {
  if (!e)
    throw new Error("coordinates is required");
  if (!Array.isArray(e))
    throw new Error("coordinates must be an Array");
  if (e.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!wn(e[0]) || !wn(e[1]))
    throw new Error("coordinates must contain numbers");
  return Kn({
    type: "Point",
    coordinates: e
  }, t, n);
}
function Hn(e, t, n = {}) {
  for (const r of e) {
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
  return Kn({
    type: "Polygon",
    coordinates: e
  }, t, n);
}
function Qt(e, t = {}) {
  const n = { type: "FeatureCollection" };
  return t.id && (n.id = t.id), t.bbox && (n.bbox = t.bbox), n.features = e, n;
}
function wn(e) {
  return !isNaN(e) && e !== null && !Array.isArray(e);
}
function Zr(e) {
  if (!e)
    throw new Error("coord is required");
  if (!Array.isArray(e)) {
    if (e.type === "Feature" && e.geometry !== null && e.geometry.type === "Point")
      return [...e.geometry.coordinates];
    if (e.type === "Point")
      return [...e.coordinates];
  }
  if (Array.isArray(e) && e.length >= 2 && !Array.isArray(e[0]) && !Array.isArray(e[1]))
    return [...e];
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function yn(e) {
  if (Array.isArray(e))
    return e;
  if (e.type === "Feature") {
    if (e.geometry !== null)
      return e.geometry.coordinates;
  } else if (e.coordinates)
    return e.coordinates;
  throw new Error(
    "coords must be GeoJSON Feature, Geometry Object or an Array"
  );
}
function ti(e) {
  return e.type === "Feature" ? e.geometry : e;
}
const Ct = 11102230246251565e-32, dt = 134217729, ei = (3 + 8 * Ct) * Ct;
function Le(e, t, n, r, o) {
  let i, s, a, l, f = t[0], h = r[0], c = 0, u = 0;
  h > f == h > -f ? (i = f, f = t[++c]) : (i = h, h = r[++u]);
  let p = 0;
  if (c < e && u < n)
    for (h > f == h > -f ? (s = f + i, a = i - (s - f), f = t[++c]) : (s = h + i, a = i - (s - h), h = r[++u]), i = s, a !== 0 && (o[p++] = a); c < e && u < n; )
      h > f == h > -f ? (s = i + f, l = s - i, a = i - (s - l) + (f - l), f = t[++c]) : (s = i + h, l = s - i, a = i - (s - l) + (h - l), h = r[++u]), i = s, a !== 0 && (o[p++] = a);
  for (; c < e; )
    s = i + f, l = s - i, a = i - (s - l) + (f - l), f = t[++c], i = s, a !== 0 && (o[p++] = a);
  for (; u < n; )
    s = i + h, l = s - i, a = i - (s - l) + (h - l), h = r[++u], i = s, a !== 0 && (o[p++] = a);
  return (i !== 0 || p === 0) && (o[p++] = i), p;
}
function ni(e, t) {
  let n = t[0];
  for (let r = 1; r < e; r++) n += t[r];
  return n;
}
function de(e) {
  return new Float64Array(e);
}
const ri = (3 + 16 * Ct) * Ct, ii = (2 + 12 * Ct) * Ct, oi = (9 + 64 * Ct) * Ct * Ct, Jt = de(4), vn = de(8), bn = de(12), xn = de(16), vt = de(4);
function si(e, t, n, r, o, i, s) {
  let a, l, f, h, c, u, p, v, w, S, _, m, b, d, y, g, E, O;
  const A = e - o, B = n - o, T = t - i, P = r - i;
  d = A * P, u = dt * A, p = u - (u - A), v = A - p, u = dt * P, w = u - (u - P), S = P - w, y = v * S - (d - p * w - v * w - p * S), g = T * B, u = dt * T, p = u - (u - T), v = T - p, u = dt * B, w = u - (u - B), S = B - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, Jt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, Jt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, Jt[2] = m - (O - c) + (_ - c), Jt[3] = O;
  let D = ni(4, Jt), x = ii * s;
  if (D >= x || -D >= x || (c = e - A, a = e - (A + c) + (c - o), c = n - B, f = n - (B + c) + (c - o), c = t - T, l = t - (T + c) + (c - i), c = r - P, h = r - (P + c) + (c - i), a === 0 && l === 0 && f === 0 && h === 0) || (x = oi * s + ei * Math.abs(D), D += A * h + P * a - (T * f + B * l), D >= x || -D >= x)) return D;
  d = a * P, u = dt * a, p = u - (u - a), v = a - p, u = dt * P, w = u - (u - P), S = P - w, y = v * S - (d - p * w - v * w - p * S), g = l * B, u = dt * l, p = u - (u - l), v = l - p, u = dt * B, w = u - (u - B), S = B - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, vt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, vt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, vt[2] = m - (O - c) + (_ - c), vt[3] = O;
  const I = Le(4, Jt, 4, vt, vn);
  d = A * h, u = dt * A, p = u - (u - A), v = A - p, u = dt * h, w = u - (u - h), S = h - w, y = v * S - (d - p * w - v * w - p * S), g = T * f, u = dt * T, p = u - (u - T), v = T - p, u = dt * f, w = u - (u - f), S = f - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, vt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, vt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, vt[2] = m - (O - c) + (_ - c), vt[3] = O;
  const k = Le(I, vn, 4, vt, bn);
  d = a * h, u = dt * a, p = u - (u - a), v = a - p, u = dt * h, w = u - (u - h), S = h - w, y = v * S - (d - p * w - v * w - p * S), g = l * f, u = dt * l, p = u - (u - l), v = l - p, u = dt * f, w = u - (u - f), S = f - w, E = v * S - (g - p * w - v * w - p * S), _ = y - E, c = y - _, vt[0] = y - (_ + c) + (c - E), m = d + _, c = m - d, b = d - (m - c) + (_ - c), _ = b - g, c = b - _, vt[1] = b - (_ + c) + (c - g), O = m + _, c = O - m, vt[2] = m - (O - c) + (_ - c), vt[3] = O;
  const N = Le(k, bn, 4, vt, xn);
  return xn[N - 1];
}
function ai(e, t, n, r, o, i) {
  const s = (t - i) * (n - o), a = (e - o) * (r - i), l = s - a, f = Math.abs(s + a);
  return Math.abs(l) >= ri * f ? l : -si(e, t, n, r, o, i, f);
}
function ci(e, t) {
  var n, r, o = 0, i, s, a, l, f, h, c, u = e[0], p = e[1], v = t.length;
  for (n = 0; n < v; n++) {
    r = 0;
    var w = t[n], S = w.length - 1;
    if (h = w[0], h[0] !== w[S][0] && h[1] !== w[S][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (s = h[0] - u, a = h[1] - p, r; r < S; r++) {
      if (c = w[r + 1], l = c[0] - u, f = c[1] - p, a === 0 && f === 0) {
        if (l <= 0 && s >= 0 || s <= 0 && l >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (i = ai(s, l, a, f, 0, 0), i === 0)
          return 0;
        (i > 0 && f > 0 && a <= 0 || i < 0 && f <= 0 && a > 0) && o++;
      }
      h = c, a = f, s = l;
    }
  }
  return o % 2 !== 0;
}
function qe(e, t, n = {}) {
  if (!e)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const r = Zr(e), o = ti(t), i = o.type, s = t.bbox;
  let a = o.coordinates;
  if (s && li(r, s) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var l = 0; l < a.length; ++l) {
    const f = ci(r, a[l]);
    if (f === 0 && !n.ignoreBoundary || f) return !0;
  }
  return !1;
}
function li(e, t) {
  return t[0] <= e[0] && t[1] <= e[1] && t[2] >= e[0] && t[3] >= e[1];
}
function Ve(e, t) {
  for (let n = 0; n < t.features.length; n++)
    if (qe(e, t.features[n]))
      return t.features[n];
}
function Qn(e, t) {
  const n = t.geometry.coordinates[0][0], r = t.geometry.coordinates[0][1], o = t.geometry.coordinates[0][2], i = e.geometry.coordinates, s = t.properties.a.geom, a = t.properties.b.geom, l = t.properties.c.geom, f = [r[0] - n[0], r[1] - n[1]], h = [o[0] - n[0], o[1] - n[1]], c = [i[0] - n[0], i[1] - n[1]], u = [a[0] - s[0], a[1] - s[1]], p = [l[0] - s[0], l[1] - s[1]], v = (h[1] * c[0] - h[0] * c[1]) / (f[0] * h[1] - f[1] * h[0]), w = (f[0] * c[1] - f[1] * c[0]) / (f[0] * h[1] - f[1] * h[0]);
  return [
    v * u[0] + w * p[0] + s[0],
    v * u[1] + w * p[1] + s[1]
  ];
}
function fi(e, t, n) {
  const r = e.geometry.coordinates, o = n.geometry.coordinates, i = Math.atan2(r[0] - o[0], r[1] - o[1]), s = ui(i, t[0]);
  if (s === void 0)
    throw new Error("Unable to determine vertex index");
  const a = t[1][s];
  return Qn(e, a.features[0]);
}
function ne(e, t, n, r, o, i, s, a) {
  let l;
  if (s && (l = Ve(e, Qt([s]))), !l)
    if (n) {
      const f = e.geometry.coordinates, h = n.gridNum, c = n.xOrigin, u = n.yOrigin, p = n.xUnit, v = n.yUnit, w = n.gridCache, S = xt(f[0], c, p, h), _ = xt(f[1], u, v, h), m = w[S] ? w[S][_] ? w[S][_] : [] : [], b = Qt(m.map((d) => t.features[d]));
      l = Ve(e, b);
    } else
      l = Ve(e, t);
  return a && a(l), l ? Qn(e, l) : fi(e, r, o);
}
function xt(e, t, n, r) {
  let o = Math.floor((e - t) / n);
  return o < 0 && (o = 0), o >= r && (o = r - 1), o;
}
const hi = 36;
function _n(e, t, n) {
  const r = (t[1][0] - t[0][0]) / n, o = (t[1][1] - t[0][1]) / n;
  return e.reduce((i, s) => {
    const a = xt(s[0][0], t[0][0], r, n), l = xt(s[1][0], t[0][0], r, n), f = xt(s[0][1], t[0][1], o, n), h = xt(s[1][1], t[0][1], o, n), c = (l - a + 1) * (h - f + 1);
    return c > 0 ? i + c : i;
  }, 0);
}
function ui(e, t) {
  let n = Mn(e - t[0]), r = Math.PI * 2, o;
  for (let i = 0; i < t.length; i++) {
    const s = (i + 1) % t.length, a = Mn(e - t[s]), l = Math.min(Math.abs(n), Math.abs(a));
    n * a <= 0 && l < r && (r = l, o = i), n = a;
  }
  return o;
}
function Mn(e, t = !1) {
  const n = 2 * Math.PI, r = e - Math.floor(e / n) * n;
  return t ? r : r > Math.PI ? r - n : r;
}
function Sn(e) {
  const t = e.features;
  for (let n = 0; n < t.length; n++) {
    const r = t[n];
    `${r.properties.a.index}`.substring(0, 1) === "b" && `${r.properties.b.index}`.substring(0, 1) === "b" ? t[n] = {
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            r.geometry.coordinates[0][2],
            r.geometry.coordinates[0][0],
            r.geometry.coordinates[0][1],
            r.geometry.coordinates[0][2]
          ]
        ]
      },
      properties: {
        a: {
          geom: r.properties.c.geom,
          index: r.properties.c.index
        },
        b: {
          geom: r.properties.a.geom,
          index: r.properties.a.index
        },
        c: {
          geom: r.properties.b.geom,
          index: r.properties.b.index
        }
      },
      type: "Feature"
    } : `${r.properties.c.index}`.substring(0, 1) === "b" && `${r.properties.a.index}`.substring(0, 1) === "b" && (t[n] = {
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            r.geometry.coordinates[0][1],
            r.geometry.coordinates[0][2],
            r.geometry.coordinates[0][0],
            r.geometry.coordinates[0][1]
          ]
        ]
      },
      properties: {
        a: {
          geom: r.properties.b.geom,
          index: r.properties.b.index
        },
        b: {
          geom: r.properties.c.geom,
          index: r.properties.c.index
        },
        c: {
          geom: r.properties.a.geom,
          index: r.properties.a.index
        }
      },
      type: "Feature"
    });
  }
  return e;
}
function Wn(e) {
  const t = ["a", "b", "c", "a"].map(
    (i) => e.properties[i].geom
  ), n = e.geometry.coordinates[0], r = e.properties, o = {
    a: { geom: n[0], index: r.a.index },
    b: { geom: n[1], index: r.b.index },
    c: { geom: n[2], index: r.c.index }
  };
  return Hn([t], o);
}
function di(e) {
  const t = [0, 1, 2, 0].map((r) => e[r][0][0]), n = {
    a: { geom: e[0][0][1], index: e[0][1] },
    b: { geom: e[1][0][1], index: e[1][1] },
    c: { geom: e[2][0][1], index: e[2][1] }
  };
  return Hn([t], n);
}
function Ue(e, t, n, r, o, i = !1, s) {
  const a = e.map(
    (l) => {
      (!s || s < 2.00703) && (l = pi(l));
      const f = isFinite(l) ? t[l] : l === "c" ? r : (function() {
        const h = l.match(/^b(\d+)$/);
        if (h) return o[parseInt(h[1])];
        const c = l.match(/^e(\d+)$/);
        if (c) return n[parseInt(c[1])];
        throw new Error("Bad index value for indexesToTri");
      })();
      return i ? [[f[1], f[0]], l] : [[f[0], f[1]], l];
    }
  );
  return di(a);
}
function pi(e) {
  return typeof e == "number" ? e : e.replace(/^(c|e|b)(?:ent|dgeNode|box)(\d+)?$/, "$1$2");
}
function Zn(e, t) {
  return t && t >= 2.00703 || Array.isArray(e[0]) ? e : e.map((n) => [
    n.illstNodes,
    n.mercNodes,
    n.startEnd
  ]);
}
const mi = 2.00704;
function gi(e) {
  return !!(e.version !== void 0 || !e.tins && e.points && e.tins_points);
}
function wi(e) {
  return {
    points: e.points,
    strictStatus: vi(e),
    verticesParams: bi(e),
    centroid: xi(e),
    edges: Zn(e.edges || []),
    edgeNodes: e.edgeNodes || [],
    tins: _i(e),
    kinks: Mi(e.kinks_points),
    yaxisMode: e.yaxisMode ?? "invert",
    strictMode: e.strictMode ?? "auto",
    vertexMode: e.vertexMode,
    bounds: e.bounds,
    boundsPolygon: e.boundsPolygon,
    wh: e.wh,
    xy: e.xy ?? [0, 0]
  };
}
function yi(e) {
  const t = Si(e), n = t.tins, r = t.vertices_params;
  return r != null && tr(r), {
    compiled: t,
    tins: n,
    points: Ei(n),
    strictStatus: t.strict_status,
    verticesParams: r,
    centroid: t.centroid,
    kinks: t.kinks
  };
}
function vi(e) {
  return e.strict_status ? e.strict_status : e.kinks_points ? "strict_error" : e.tins_points.length === 2 ? "loose" : "strict";
}
function bi(e) {
  if (!Array.isArray(e.vertices_params) || !Array.isArray(e.vertices_points))
    throw new Error(
      "Invalid compiled data: vertices_params and vertices_points must be arrays"
    );
  const t = {
    forw: [e.vertices_params[0]],
    bakw: [e.vertices_params[1]]
  };
  return t.forw[1] = En(e, !1), t.bakw[1] = En(e, !0), tr(t), t;
}
function tr(e) {
  if (typeof e != "object")
    throw new Error("Invalid compiled data: vertices_params has a wrong shape");
  ["forw", "bakw"].forEach((t) => {
    const n = e[t];
    if (n == null) return;
    const r = `vertices_params.${t}`, o = n[0], i = n[1];
    if (!Array.isArray(o) || !Array.isArray(i))
      throw new Error(`Invalid compiled data: ${r} must hold two arrays`);
    if (o.length !== i.length)
      throw new Error(
        `Invalid compiled data: ${r} must have one angle per vertex`
      );
    for (let s = 0; s < o.length; s++)
      if (typeof o[s] != "number" || !Number.isFinite(o[s]))
        throw new Error(
          `Invalid compiled data: ${r} must contain only finite numbers`
        );
  });
}
function En(e, t) {
  const n = e.vertices_points.length;
  return Array.from({ length: n }, (r, o) => {
    const i = (o + 1) % n, s = Ue(
      ["c", `b${o}`, `b${i}`],
      e.points,
      e.edgeNodes || [],
      e.centroid_point,
      e.vertices_points,
      t,
      mi
    );
    return Qt([s]);
  });
}
function xi(e) {
  return {
    forw: ce(e.centroid_point[0], {
      target: {
        geom: e.centroid_point[1],
        index: "c"
      }
    }),
    bakw: ce(e.centroid_point[1], {
      target: {
        geom: e.centroid_point[0],
        index: "c"
      }
    })
  };
}
function _i(e) {
  const t = e.tins_points.length === 1 ? 0 : 1;
  return {
    forw: Qt(
      e.tins_points[0].map(
        (n) => Ue(
          n,
          e.points,
          e.edgeNodes || [],
          e.centroid_point,
          e.vertices_points,
          !1,
          e.version
        )
      )
    ),
    bakw: Qt(
      e.tins_points[t].map(
        (n) => Ue(
          n,
          e.points,
          e.edgeNodes || [],
          e.centroid_point,
          e.vertices_points,
          !0,
          e.version
        )
      )
    )
  };
}
function Mi(e) {
  if (e)
    return {
      bakw: Qt(
        e.map((t) => ce(t))
      )
    };
}
function Si(e) {
  return JSON.parse(
    JSON.stringify(e).replace('"cent"', '"c"').replace(/"bbox(\d+)"/g, '"b$1"')
  );
}
function Ei(e) {
  const t = [], n = e.forw.features;
  for (let r = 0; r < n.length; r++) {
    const o = n[r];
    ["a", "b", "c"].forEach((i, s) => {
      const a = o.geometry.coordinates[0][s], l = o.properties[i].geom, f = o.properties[i].index;
      typeof f == "number" && (t[f] = [a, l]);
    });
  }
  return t;
}
class At {
  /**
   * 各種モードの定数定義
   * すべてreadonlyで、型安全性を確保
   */
  static VERTEX_PLAIN = "plain";
  static VERTEX_BIRDEYE = "birdeye";
  static MODE_STRICT = "strict";
  static MODE_AUTO = "auto";
  static MODE_LOOSE = "loose";
  static STATUS_STRICT = "strict";
  static STATUS_ERROR = "strict_error";
  static STATUS_LOOSE = "loose";
  static YAXIS_FOLLOW = "follow";
  static YAXIS_INVERT = "invert";
  points = [];
  /** @deprecated 2.00704 以降、Transform はこのプロパティを設定も参照もしない。サブクラス（MaplatTin）は、旧 @maplat/transform と組まれたときの互換のため {} を入れる */
  pointsWeightBuffer;
  strict_status;
  vertices_params;
  centroid;
  edgeNodes;
  edges;
  tins;
  kinks;
  yaxisMode = At.YAXIS_INVERT;
  strictMode = At.MODE_AUTO;
  vertexMode = At.VERTEX_PLAIN;
  bounds;
  boundsPolygon;
  wh;
  xy;
  indexedTins;
  stateFull = !1;
  stateTriangle;
  stateBackward;
  /**
   * Optional properties for MaplatCore extension
   * These properties allow consuming applications to extend Transform instances
   * with additional metadata without requiring Module Augmentation
   */
  /** Layer priority for rendering order */
  priority;
  /** Layer importance for display decisions */
  importance;
  /** Bounds in XY (source) coordinate system */
  xyBounds;
  /** Bounds in Mercator (Web Mercator) coordinate system */
  mercBounds;
  constructor() {
  }
  /**
   * コンパイルされた設定を適用します
   *
   * @param compiled - コンパイルされた設定オブジェクト
   * @returns 変換に必要な主要なオブジェクトのセット
   *
   * 以下の処理を行います：
   * 1. バージョンに応じた設定の解釈
   * 2. 各種パラメータの復元
   * 3. TINネットワークの再構築
   * 4. インデックスの作成
   */
  setCompiled(t) {
    if (gi(t)) {
      this.applyModernState(wi(t));
      return;
    }
    this.applyLegacyState(yi(t));
  }
  applyModernState(t) {
    this.points = t.points, this.strict_status = t.strictStatus, this.vertices_params = t.verticesParams, this.centroid = t.centroid, this.edges = t.edges, this.edgeNodes = t.edgeNodes || [], this.tins = t.tins, this.addIndexedTin(), this.kinks = t.kinks, this.yaxisMode = t.yaxisMode ?? At.YAXIS_INVERT, this.vertexMode = t.vertexMode ?? At.VERTEX_PLAIN, this.strictMode = t.strictMode ?? At.MODE_AUTO, t.bounds ? (this.bounds = t.bounds, this.boundsPolygon = t.boundsPolygon, this.xy = t.xy, this.wh = t.wh) : (this.bounds = void 0, this.boundsPolygon = void 0, this.xy = t.xy ?? [0, 0], t.wh && (this.wh = t.wh));
  }
  applyLegacyState(t) {
    this.tins = t.tins, this.addIndexedTin(), this.strict_status = t.strictStatus, this.vertices_params = t.verticesParams, this.centroid = t.centroid, this.kinks = t.kinks, this.points = t.points;
  }
  /**
   * TINネットワークのインデックスを作成します
   *
   * インデックスは変換処理を高速化するために使用されます。
   * グリッド形式のインデックスを作成し、各グリッドに
   * 含まれる三角形を記録します。
   * セル数が MAX_INDEX_CELLS_PER_TRIANGLE で決まる上限を超えるデータは
   * 索引を作らず、変換時に全三角形を線形に探します。
   */
  addIndexedTin() {
    const t = this.tins, n = t.forw, r = t.bakw, o = Math.ceil(Math.sqrt(n.features.length));
    if (o < 3) {
      this.indexedTins = void 0;
      return;
    }
    let i = [], s = [];
    const a = n.features.map((w) => {
      let S = [];
      return yn(w)[0].map((_) => {
        i.length === 0 ? i = [Array.from(_), Array.from(_)] : (_[0] < i[0][0] && (i[0][0] = _[0]), _[0] > i[1][0] && (i[1][0] = _[0]), _[1] < i[0][1] && (i[0][1] = _[1]), _[1] > i[1][1] && (i[1][1] = _[1])), S.length === 0 ? S = [Array.from(_), Array.from(_)] : (_[0] < S[0][0] && (S[0][0] = _[0]), _[0] > S[1][0] && (S[1][0] = _[0]), _[1] < S[0][1] && (S[0][1] = _[1]), _[1] > S[1][1] && (S[1][1] = _[1]));
      }), S;
    }), l = r.features.map((w) => {
      let S = [];
      return yn(w)[0].map((_) => {
        s.length === 0 ? s = [Array.from(_), Array.from(_)] : (_[0] < s[0][0] && (s[0][0] = _[0]), _[0] > s[1][0] && (s[1][0] = _[0]), _[1] < s[0][1] && (s[0][1] = _[1]), _[1] > s[1][1] && (s[1][1] = _[1])), S.length === 0 ? S = [Array.from(_), Array.from(_)] : (_[0] < S[0][0] && (S[0][0] = _[0]), _[0] > S[1][0] && (S[1][0] = _[0]), _[1] < S[0][1] && (S[0][1] = _[1]), _[1] > S[1][1] && (S[1][1] = _[1]));
      }), S;
    });
    if (Math.max(
      _n(a, i, o),
      _n(l, s, o)
    ) > hi * n.features.length) {
      this.indexedTins = void 0;
      return;
    }
    const f = (i[1][0] - i[0][0]) / o, h = (i[1][1] - i[0][1]) / o, c = a.reduce(
      (w, S, _) => {
        const m = xt(S[0][0], i[0][0], f, o), b = xt(S[1][0], i[0][0], f, o), d = xt(S[0][1], i[0][1], h, o), y = xt(S[1][1], i[0][1], h, o);
        for (let g = m; g <= b; g++) {
          w[g] || (w[g] = []);
          for (let E = d; E <= y; E++)
            w[g][E] || (w[g][E] = []), w[g][E].push(_);
        }
        return w;
      },
      []
    ), u = (s[1][0] - s[0][0]) / o, p = (s[1][1] - s[0][1]) / o, v = l.reduce(
      (w, S, _) => {
        const m = xt(S[0][0], s[0][0], u, o), b = xt(S[1][0], s[0][0], u, o), d = xt(S[0][1], s[0][1], p, o), y = xt(S[1][1], s[0][1], p, o);
        for (let g = m; g <= b; g++) {
          w[g] || (w[g] = []);
          for (let E = d; E <= y; E++)
            w[g][E] || (w[g][E] = []), w[g][E].push(_);
        }
        return w;
      },
      []
    );
    this.indexedTins = {
      forw: {
        gridNum: o,
        xOrigin: i[0][0],
        yOrigin: i[0][1],
        xUnit: f,
        yUnit: h,
        gridCache: c
      },
      bakw: {
        gridNum: o,
        xOrigin: s[0][0],
        yOrigin: s[0][1],
        xUnit: u,
        yUnit: p,
        gridCache: v
      }
    };
  }
  /**
   * 座標変換を実行します
   *
   * @param apoint - 変換する座標
   * @param backward - 逆方向の変換かどうか
   * @param ignoreBounds - 境界チェックを無視するかどうか
   * @returns 変換後の座標、または境界外の場合はfalse
   *
   * @throws {Error} 逆方向変換が許可されていない状態での逆変換時
   */
  transform(t, n, r) {
    if (!this.tins)
      throw new Error("setCompiled() must be called before transform()");
    if (n && this.strict_status == At.STATUS_ERROR)
      throw new Error('Backward transform is not allowed if strict_status == "strict_error"');
    this.yaxisMode == At.YAXIS_FOLLOW && n && (t = [t[0], -1 * t[1]]);
    const o = ce(t);
    if (this.bounds && !n && !r && !qe(o, this.boundsPolygon))
      return !1;
    const i = n ? this.tins.bakw : this.tins.forw, s = n ? this.indexedTins?.bakw : this.indexedTins?.forw, a = n ? this.vertices_params.bakw : this.vertices_params.forw, l = n ? this.centroid.bakw : this.centroid.forw;
    let f, h;
    this.stateFull && (this.stateBackward == n ? f = this.stateTriangle : (this.stateBackward = n, this.stateTriangle = void 0), h = (u) => {
      this.stateTriangle = u;
    });
    let c = ne(
      o,
      i,
      s,
      a,
      l,
      void 0,
      f,
      h
    );
    if (this.bounds && n && !r) {
      const u = ce(c);
      if (!qe(u, this.boundsPolygon)) return !1;
    } else this.yaxisMode == At.YAXIS_FOLLOW && !n && (c = [c[0], -1 * c[1]]);
    return c;
  }
}
const kn = Math.pow(2, -52), xe = new Uint32Array(512);
class Ae {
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
  static from(t, n = Oi, r = Ti) {
    const o = t.length, i = new Float64Array(o * 2);
    for (let s = 0; s < o; s++) {
      const a = t[s];
      i[2 * s] = n(a), i[2 * s + 1] = r(a);
    }
    return new Ae(i);
  }
  /**
   * Constructs a delaunay triangulation object given an array of point coordinates of the form:
   * `[x0, y0, x1, y1, ...]` (use a typed array for best performance). Duplicate points are skipped.
   *
   * @param {T} coords
   */
  constructor(t) {
    const n = t.length >> 1;
    if (n > 0 && typeof t[0] != "number") throw new Error("Expected coords to contain numbers.");
    this.coords = t;
    const r = Math.max(2 * n - 5, 0);
    this._triangles = new Uint32Array(r * 3), this._halfedges = new Int32Array(r * 3), this._hashSize = Math.ceil(Math.sqrt(n)), this._hullPrev = new Uint32Array(n), this._hullNext = new Uint32Array(n), this._hullTri = new Uint32Array(n), this._hullHash = new Int32Array(this._hashSize), this._ids = new Uint32Array(n), this._dists = new Float64Array(n), this.trianglesLen = 0, this._cx = 0, this._cy = 0, this._hullStart = 0, this.hull = this._triangles, this.triangles = this._triangles, this.halfedges = this._halfedges, this.update();
  }
  /**
   * Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
   * Useful for iterative relaxation algorithms such as Lloyd's.
   */
  update() {
    const { coords: t, _hullPrev: n, _hullNext: r, _hullTri: o, _hullHash: i } = this, s = t.length >> 1;
    let a = 1 / 0, l = 1 / 0, f = -1 / 0, h = -1 / 0;
    for (let A = 0; A < s; A++) {
      const B = t[2 * A], T = t[2 * A + 1];
      B < a && (a = B), T < l && (l = T), B > f && (f = B), T > h && (h = T), this._ids[A] = A;
    }
    const c = (a + f) / 2, u = (l + h) / 2;
    let p = 0, v = 0, w = 0;
    for (let A = 0, B = 1 / 0; A < s; A++) {
      const T = je(c, u, t[2 * A], t[2 * A + 1]);
      T < B && (p = A, B = T);
    }
    const S = t[2 * p], _ = t[2 * p + 1];
    for (let A = 0, B = 1 / 0; A < s; A++) {
      if (A === p) continue;
      const T = je(S, _, t[2 * A], t[2 * A + 1]);
      T < B && T > 0 && (v = A, B = T);
    }
    let m = t[2 * v], b = t[2 * v + 1], d = 1 / 0;
    for (let A = 0; A < s; A++) {
      if (A === p || A === v) continue;
      const B = Ii(S, _, m, b, t[2 * A], t[2 * A + 1]);
      B < d && (w = A, d = B);
    }
    let y = t[2 * w], g = t[2 * w + 1];
    if (d === 1 / 0) {
      for (let T = 0; T < s; T++)
        this._dists[T] = t[2 * T] - t[0] || t[2 * T + 1] - t[1];
      Kt(this._ids, this._dists, 0, s - 1);
      const A = new Uint32Array(s);
      let B = 0;
      for (let T = 0, P = -1 / 0; T < s; T++) {
        const D = this._ids[T], x = this._dists[D];
        x > P && (A[B++] = D, P = x);
      }
      this.hull = A.subarray(0, B), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (kt(S, _, m, b, y, g) < 0) {
      const A = v, B = m, T = b;
      v = w, m = y, b = g, w = A, y = B, g = T;
    }
    const E = Bi(S, _, m, b, y, g);
    this._cx = E.x, this._cy = E.y;
    for (let A = 0; A < s; A++)
      this._dists[A] = je(t[2 * A], t[2 * A + 1], E.x, E.y);
    Kt(this._ids, this._dists, 0, s - 1), this._hullStart = p;
    let O = 3;
    r[p] = n[w] = v, r[v] = n[p] = w, r[w] = n[v] = p, o[p] = 0, o[v] = 1, o[w] = 2, i.fill(-1), i[this._hashKey(S, _)] = p, i[this._hashKey(m, b)] = v, i[this._hashKey(y, g)] = w, this.trianglesLen = 0, this._addTriangle(p, v, w, -1, -1, -1);
    for (let A = 0, B = 0, T = 0; A < this._ids.length; A++) {
      const P = this._ids[A], D = t[2 * P], x = t[2 * P + 1];
      if (A > 0 && Math.abs(D - B) <= kn && Math.abs(x - T) <= kn || (B = D, T = x, P === p || P === v || P === w)) continue;
      let I = 0;
      for (let M = 0, C = this._hashKey(D, x); M < this._hashSize && (I = i[(C + M) % this._hashSize], !(I !== -1 && I !== r[I])); M++)
        ;
      I = n[I];
      let k = I, N;
      for (; N = r[k], kt(D, x, t[2 * k], t[2 * k + 1], t[2 * N], t[2 * N + 1]) >= 0; )
        if (k = N, k === I) {
          k = -1;
          break;
        }
      if (k === -1) continue;
      let F = this._addTriangle(k, P, r[k], -1, -1, o[k]);
      o[P] = this._legalize(F + 2), o[k] = F, O++;
      let $ = r[k];
      for (; N = r[$], kt(D, x, t[2 * $], t[2 * $ + 1], t[2 * N], t[2 * N + 1]) < 0; )
        F = this._addTriangle($, P, N, o[P], -1, o[$]), o[P] = this._legalize(F + 2), r[$] = $, O--, $ = N;
      if (k === I)
        for (; N = n[k], kt(D, x, t[2 * N], t[2 * N + 1], t[2 * k], t[2 * k + 1]) < 0; )
          F = this._addTriangle(N, P, k, -1, o[k], o[N]), this._legalize(F + 2), o[N] = F, r[k] = k, O--, k = N;
      this._hullStart = n[P] = k, r[k] = n[$] = P, r[P] = $, i[this._hashKey(D, x)] = P, i[this._hashKey(t[2 * k], t[2 * k + 1])] = k;
    }
    this.hull = new Uint32Array(O);
    for (let A = 0, B = this._hullStart; A < O; A++)
      this.hull[A] = B, B = r[B];
    this.triangles = this._triangles.subarray(0, this.trianglesLen), this.halfedges = this._halfedges.subarray(0, this.trianglesLen);
  }
  /**
   * Calculate an angle-based key for the edge hash used for advancing convex hull.
   *
   * @param {number} x
   * @param {number} y
   * @private
   */
  _hashKey(t, n) {
    return Math.floor(ki(t - this._cx, n - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(t) {
    const { _triangles: n, _halfedges: r, coords: o } = this;
    let i = 0, s = 0;
    for (; ; ) {
      const a = r[t], l = t - t % 3;
      if (s = l + (t + 2) % 3, a === -1) {
        if (i === 0) break;
        t = xe[--i];
        continue;
      }
      const f = a - a % 3, h = l + (t + 1) % 3, c = f + (a + 2) % 3, u = n[s], p = n[t], v = n[h], w = n[c];
      if (Ai(
        o[2 * u],
        o[2 * u + 1],
        o[2 * p],
        o[2 * p + 1],
        o[2 * v],
        o[2 * v + 1],
        o[2 * w],
        o[2 * w + 1]
      )) {
        n[t] = w, n[a] = u;
        const _ = r[c];
        if (_ === -1) {
          let b = this._hullStart;
          do {
            if (this._hullTri[b] === c) {
              this._hullTri[b] = t;
              break;
            }
            b = this._hullPrev[b];
          } while (b !== this._hullStart);
        }
        this._link(t, _), this._link(a, r[s]), this._link(s, c);
        const m = f + (a + 1) % 3;
        i < xe.length && (xe[i++] = m);
      } else {
        if (i === 0) break;
        t = xe[--i];
      }
    }
    return s;
  }
  /**
   * Link two half-edges to each other.
   * @param {number} a
   * @param {number} b
   * @private
   */
  _link(t, n) {
    this._halfedges[t] = n, n !== -1 && (this._halfedges[n] = t);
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
  _addTriangle(t, n, r, o, i, s) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = n, this._triangles[a + 2] = r, this._link(a, o), this._link(a + 1, i), this._link(a + 2, s), this.trianglesLen += 3, a;
  }
}
function ki(e, t) {
  const n = e / (Math.abs(e) + Math.abs(t));
  return (t > 0 ? 3 - n : 1 + n) / 4;
}
function je(e, t, n, r) {
  const o = e - n, i = t - r;
  return o * o + i * i;
}
function Ai(e, t, n, r, o, i, s, a) {
  const l = e - s, f = t - a, h = n - s, c = r - a, u = o - s, p = i - a, v = l * l + f * f, w = h * h + c * c, S = u * u + p * p;
  return l * (c * S - w * p) - f * (h * S - w * u) + v * (h * p - c * u) < 0;
}
function Ii(e, t, n, r, o, i) {
  const s = n - e, a = r - t, l = o - e, f = i - t, h = s * s + a * a, c = l * l + f * f, u = 0.5 / (s * f - a * l), p = (f * h - a * c) * u, v = (s * c - l * h) * u;
  return p * p + v * v;
}
function Bi(e, t, n, r, o, i) {
  const s = n - e, a = r - t, l = o - e, f = i - t, h = s * s + a * a, c = l * l + f * f, u = 0.5 / (s * f - a * l), p = e + (f * h - a * c) * u, v = t + (s * c - l * h) * u;
  return { x: p, y: v };
}
function Kt(e, t, n, r) {
  if (r - n <= 20)
    for (let o = n + 1; o <= r; o++) {
      const i = e[o], s = t[i];
      let a = o - 1;
      for (; a >= n && t[e[a]] > s; ) e[a + 1] = e[a--];
      e[a + 1] = i;
    }
  else {
    const o = n + r >> 1;
    let i = n + 1, s = r;
    te(e, o, i), t[e[n]] > t[e[r]] && te(e, n, r), t[e[i]] > t[e[r]] && te(e, i, r), t[e[n]] > t[e[i]] && te(e, n, i);
    const a = e[i], l = t[a];
    for (; ; ) {
      do
        i++;
      while (t[e[i]] < l);
      do
        s--;
      while (t[e[s]] > l);
      if (s < i) break;
      te(e, i, s);
    }
    e[n + 1] = e[s], e[s] = a, r - i + 1 >= s - n ? (Kt(e, t, i, r), Kt(e, t, n, s - 1)) : (Kt(e, t, n, s - 1), Kt(e, t, i, r));
  }
}
function te(e, t, n) {
  const r = e[t];
  e[t] = e[n], e[n] = r;
}
function Oi(e) {
  return e[0];
}
function Ti(e) {
  return e[1];
}
class Ni {
  bs;
  width;
  constructor(t, n) {
    this.width = t, this.bs = n;
  }
  /**
   * Add a number to the set.
   *
   * @param idx The number to add. Must be 0 <= idx < len.
   */
  add(t) {
    const n = Math.floor(t / this.width), r = t % this.width;
    return this.bs[n] |= 1 << r, this;
  }
  /**
   * Delete a number from the set.
   *
   * @param idx The number to delete. Must be 0 <= idx < len.
   */
  delete(t) {
    const n = Math.floor(t / this.width), r = t % this.width;
    return this.bs[n] &= ~(1 << r), this;
  }
  /**
   * Add or delete a number in the set, depending on the second argument.
   *
   * @param idx The number to add or delete. Must be 0 <= idx < len.
   * @param val If true, add the number, otherwise delete.
   */
  set(t, n) {
    const r = Math.floor(t / this.width), i = 1 << t % this.width;
    return this.bs[r] ^= (-Number(n) ^ this.bs[r]) & i, n;
  }
  /**
   * Whether the number is in the set.
   *
   * @param idx The number to test. Must be 0 <= idx < len.
   */
  has(t) {
    const n = Math.floor(t / this.width), r = t % this.width;
    return (this.bs[n] & 1 << r) !== 0;
  }
  /**
   * Iterate over the numbers that are in the set.
   */
  forEach(t) {
    const n = this.bs.length;
    for (let r = 0; r < n; r++) {
      let o = 0;
      for (; this.bs[r] && o < this.width; )
        this.bs[r] & 1 << o && t(r * this.width + o), o++;
    }
    return this;
  }
}
class An extends Ni {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Tt(e) {
  return e % 3 === 2 ? e - 2 : e + 1;
}
function Mt(e) {
  return e % 3 === 0 ? e + 2 : e - 1;
}
function In(e, t, n, r, o, i, s, a) {
  const l = kt(e, t, o, i, s, a), f = kt(n, r, o, i, s, a);
  if (l > 0 && f > 0 || l < 0 && f < 0)
    return !1;
  const h = kt(o, i, e, t, n, r), c = kt(s, a, e, t, n, r);
  return h > 0 && c > 0 || h < 0 && c < 0 ? !1 : l === 0 && f === 0 && h === 0 && c === 0 ? !(Math.max(o, s) < Math.min(e, n) || Math.max(e, n) < Math.min(o, s) || Math.max(i, a) < Math.min(t, r) || Math.max(t, r) < Math.min(i, a)) : !0;
}
class Pi {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class Bn extends Pi {
  vertMap;
  flips;
  consd;
  /**
   * Create a Constrain instance.
   *
   * @param del The triangulation output from Delaunator.
   * @param edges If provided, constrain these edges via constrainAll.
   */
  constructor(t, n) {
    if (!t || typeof t != "object" || !t.triangles || !t.halfedges || !t.coords)
      throw new Error("Expected an object with Delaunator output");
    if (t.triangles.length % 3 || t.halfedges.length !== t.triangles.length || t.coords.length % 2)
      throw new Error("Delaunator output appears inconsistent");
    if (t.triangles.length < 3)
      throw new Error("No edges in triangulation");
    super(t);
    const r = 2 ** 32 - 1, o = t.coords.length >> 1, i = t.triangles.length;
    this.vertMap = new Uint32Array(o).fill(r), this.flips = new An(i), this.consd = new An(i);
    for (let s = 0; s < i; s++) {
      const a = t.triangles[s];
      this.vertMap[a] === r && this.updateVert(s);
    }
    n && this.constrainAll(n);
  }
  /**
   * Constrain the triangulation such that there is an edge between p1 and p2.
   */
  constrainOne(t, n) {
    const { triangles: r, halfedges: o } = this.del;
    this.assertVertex(t, t, n), this.assertVertex(n, t, n), this.assertInTriangulation(t, t, n), this.assertInTriangulation(n, t, n);
    const i = this.vertMap[t], s = this.maxConstrainSteps();
    let a = 0, l = i;
    do {
      if (++a > s)
        throw new Error(
          `Constraining edge [${t}, ${n}] exceeded the iteration limit`
        );
      const c = r[l], u = Tt(l);
      if (c === n)
        return this.protect(l);
      const p = Mt(l), v = r[p];
      if (v === n)
        return this.protect(u), u;
      if (this.intersectSegments(t, n, v, c)) {
        l = p;
        break;
      }
      l = o[u];
    } while (l !== -1 && l !== i);
    let f = l, h = -1;
    for (; l !== -1; ) {
      if (++a > s)
        throw new Error(
          `Constraining edge [${t}, ${n}] exceeded the iteration limit`
        );
      const c = o[l], u = Mt(l), p = Mt(c), v = Tt(c);
      if (c === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(l))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, n, r[l]) || this.isCollinear(t, n, r[c]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        r[l],
        r[c],
        r[u],
        r[p]
      )) {
        if (h === -1 && (h = l), r[p] === n) {
          if (l === h)
            throw new Error("Infinite loop: non-convex quadrilateral");
          l = h, h = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          n,
          r[p],
          r[c]
        ))
          l = p;
        else if (this.intersectSegments(
          t,
          n,
          r[v],
          r[p]
        ))
          l = v;
        else if (h === l)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(l), this.intersectSegments(
        t,
        n,
        r[u],
        r[p]
      ) && (h === -1 && (h = u), h === u))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      r[p] === n ? (f = p, l = h, h = -1) : this.intersectSegments(
        t,
        n,
        r[v],
        r[p]
      ) && (l = v);
    }
    return this.protect(f), this.delaunify(!0), this.findEdge(t, n);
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
  assertInTriangulation(t, n, r) {
    if (this.vertMap[t] >= this.del.triangles.length)
      throw new Error(
        `Invalid edge [${n}, ${r}]: vertex ${t} is not part of the triangulation`
      );
  }
  /**
   * Throw unless `vertex` is an id of a point given to Delaunator.
   */
  assertVertex(t, n, r) {
    const o = this.vertMap.length;
    if (!Number.isInteger(t) || t < 0 || t >= o)
      throw new Error(
        `Invalid edge [${String(n)}, ${String(r)}]: vertex ids must be integers from 0 to ${o - 1}`
      );
  }
  /**
   * Fix the Delaunay condition.
   */
  delaunify(t = !1) {
    const { halfedges: n } = this.del, r = this.flips, o = this.consd, i = n.length;
    let s;
    do {
      s = 0;
      for (let a = 0; a < i; a++) {
        if (o.has(a))
          continue;
        r.delete(a);
        const l = n[a];
        l !== -1 && (r.delete(l), this.isDelaunay(a) || (this.flipDiagonal(a), s++));
      }
    } while (t && s > 0);
    return this;
  }
  /**
   * Call constrainOne on each edge.
   */
  constrainAll(t) {
    const n = t.length;
    for (let r = 0; r < n; r++) {
      const o = t[r];
      this.constrainOne(o[0], o[1]);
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
  forbidGroupTriangles(t, n = [this.del.coords]) {
    const { triangles: r, halfedges: o } = this.del, i = r.length / 3, s = (v, w, S) => {
      const _ = t(w), m = t(S);
      return t(v).some((b) => _.includes(b) && m.includes(b));
    }, a = (v) => s(r[v * 3], r[v * 3 + 1], r[v * 3 + 2]), l = (v, w, S, _) => Math.sign(kt(v[w * 2], v[w * 2 + 1], v[S * 2], v[S * 2 + 1], v[_ * 2], v[_ * 2 + 1])), f = n.map((v) => {
      let w = 0;
      for (let S = 0; S < i; S++) w += l(v, r[S * 3], r[S * 3 + 1], r[S * 3 + 2]);
      return w < 0 ? -1 : 1;
    }), h = (v) => {
      if (this.consd.has(v)) return !1;
      const w = o[v];
      if (w === -1) return !1;
      const S = r[v], _ = r[Tt(v)], m = r[Mt(v)], b = r[Mt(w)];
      return n.every((d, y) => l(d, m, S, b) === f[y] && l(d, b, _, m) === f[y]);
    };
    let c = 0, u = !0;
    for (; u; ) {
      u = !1;
      for (let v = 0; v < i; v++)
        if (a(v))
          for (let w = 0; w < 3; w++) {
            const S = v * 3 + w;
            if (!h(S)) continue;
            const _ = o[S], m = r[S], b = r[Tt(S)], d = r[Mt(S)], y = r[Mt(_)];
            if (!(s(d, m, y) && s(y, b, d))) {
              this.protect(this.flipDiagonal(S)), c++, u = !0;
              break;
            }
          }
    }
    let p = 0;
    for (let v = 0; v < i; v++) a(v) && p++;
    return { flips: c, remaining: p };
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
  findEdge(t, n) {
    const r = this.vertMap[n], { triangles: o, halfedges: i } = this.del;
    if (!(r < o.length))
      return 1 / 0;
    let s = r, a, l = 0;
    do {
      if (++l > o.length)
        throw new Error(
          `Looking up edge [${t}, ${n}] exceeded the iteration limit`
        );
      if (o[s] === t)
        return s;
      a = Tt(s), s = i[a];
    } while (s !== -1 && s !== r);
    return o[Tt(a)] === t ? -a : 1 / 0;
  }
  /**
   * Mark an edge as constrained, i.e. should not be touched by `delaunify`.
   */
  protect(t) {
    const n = this.del.halfedges[t], r = this.flips, o = this.consd;
    return r.delete(t), o.add(t), n !== -1 ? (r.delete(n), o.add(n), n) : -t;
  }
  /**
   * Mark an edge as flipped unless constrained.
   */
  markFlip(t) {
    const n = this.del.halfedges, r = this.flips;
    if (this.consd.has(t))
      return !1;
    const i = n[t];
    return i !== -1 && (r.add(t), r.add(i)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: n, halfedges: r } = this.del, o = this.flips, i = this.consd, s = r[t], a = Mt(t), l = Tt(t), f = Mt(s), h = Tt(s), c = r[a], u = r[f];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return n[t] = n[f], r[t] = u, o.set(t, o.has(f)) || i.set(t, i.has(f)), u !== -1 && (r[u] = t), r[a] = f, n[s] = n[a], r[s] = c, o.set(s, o.has(a)) || i.set(s, i.has(a)), c !== -1 && (r[c] = s), r[f] = a, this.markFlip(t), this.markFlip(l), this.markFlip(s), this.markFlip(h), o.add(a), i.delete(a), o.add(f), i.delete(f), this.updateVert(t), this.updateVert(l), this.updateVert(s), this.updateVert(h), a;
  }
  /**
   * Whether point p1, p2, and p are collinear.
   */
  isCollinear(t, n, r) {
    const o = this.del.coords;
    return kt(
      o[t * 2],
      o[t * 2 + 1],
      o[n * 2],
      o[n * 2 + 1],
      o[r * 2],
      o[r * 2 + 1]
    ) === 0;
  }
  /**
   * Whether the triangle formed by p1, p2, p3 keeps px outside the circumcircle.
   */
  inCircle(t, n, r, o) {
    const i = this.del.coords;
    return xr(
      i[t * 2],
      i[t * 2 + 1],
      i[n * 2],
      i[n * 2 + 1],
      i[r * 2],
      i[r * 2 + 1],
      i[o * 2],
      i[o * 2 + 1]
    ) < 0;
  }
  /**
   * Whether the triangles sharing edg conform to the Delaunay condition.
   */
  isDelaunay(t) {
    const { triangles: n, halfedges: r } = this.del, o = r[t];
    if (o === -1)
      return !0;
    const i = n[Mt(t)], s = n[t], a = n[Tt(t)], l = n[Mt(o)];
    return !this.inCircle(i, s, a, l);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: n, halfedges: r } = this.del, o = this.vertMap, i = n[t];
    let s = Mt(t), a = r[s];
    for (; a !== -1 && a !== t; )
      s = Mt(a), a = r[s];
    return o[i] = s, s;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, n, r, o) {
    const i = this.del.coords;
    return t === r || t === o || n === r || n === o ? !1 : In(
      i[t * 2],
      i[t * 2 + 1],
      i[n * 2],
      i[n * 2 + 1],
      i[r * 2],
      i[r * 2 + 1],
      i[o * 2],
      i[o * 2 + 1]
    );
  }
  static intersectSegments = In;
}
function _e(e, t, n) {
  return ze(e, t, n).tin;
}
function ze(e, t, n, r) {
  if (t || (t = []), typeof e != "object" || e.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const o = e.features.map(
    (c) => c.geometry.coordinates
  );
  let i = Ae.from(o), s = 0, a;
  if (i.triangles.length !== 0 && (t.length !== 0 || r)) {
    let c = new Bn(i);
    c.constrainAll(t), r?.boundary && (a = Ci(c, r.boundary), a || (i = Ae.from(o), c = new Bn(i, t))), r && ({ remaining: s } = c.forbidGroupTriangles(
      r.groupsOf,
      r.planes
    ), s -= a?.size ?? 0);
  }
  const l = [];
  for (let c = 0; c < i.triangles.length; c += 3)
    a?.has(c / 3) || l.push([i.triangles[c], i.triangles[c + 1], i.triangles[c + 2]]);
  const f = ["a", "b", "c"];
  return { tin: St(
    l.map((c) => {
      const u = {}, p = c.map((v, w) => {
        const S = e.features[v], _ = S.geometry.coordinates, m = [_[0], _[1]];
        return _.length === 3 ? m[2] = _[2] : u[f[w]] = S.properties[n], m;
      });
      return p[3] = p[0], he([p], u);
    })
  ), remaining: s, hasBoundary: a !== void 0 };
}
function Ci(e, t) {
  try {
    e.constrainAll(t);
  } catch {
    return;
  }
  const n = new Map(t), { triangles: r, halfedges: o } = e.del, i = (f) => {
    const h = r[f], c = r[Tt(f)];
    return n.get(h) === c || n.get(c) === h;
  }, s = /* @__PURE__ */ new Set(), a = [], l = (f) => {
    const h = Math.floor(f / 3);
    s.has(h) || (s.add(h), a.push(h));
  };
  for (let f = 0; f < o.length; f++)
    o[f] === -1 && !i(f) && l(f);
  for (let f = 0; f < a.length; f++)
    for (let h = a[f] * 3; h < a[f] * 3 + 3; h++) {
      if (!n.has(r[h])) return;
      o[h] !== -1 && !i(h) && l(o[h]);
    }
  return s;
}
function re(e, t, n) {
  return Lt(e, { target: { geom: t, index: n } });
}
function ie(e) {
  return Lt(e.properties.target.geom, {
    target: {
      geom: e.geometry.coordinates,
      index: e.properties.target.index
    }
  });
}
function On(e, t) {
  const n = e.length, r = t.geometry.coordinates;
  return Array.from({ length: n }, (o, i) => i).map((o) => {
    const i = (o + 1) % n, s = e[o], a = e[i], l = s.geometry.coordinates, f = Math.atan2(
      l[0] - r[0],
      l[1] - r[1]
    ), h = [t, s, a, t].map(
      (p) => p.geometry.coordinates
    ), c = {
      a: {
        geom: t.properties.target.geom,
        index: t.properties.target.index
      },
      b: {
        geom: s.properties.target.geom,
        index: s.properties.target.index
      },
      c: {
        geom: a.properties.target.geom,
        index: a.properties.target.index
      }
    }, u = St([
      he([h], c)
    ]);
    return [f, u];
  }).reduce(
    (o, i) => (o[0].push(i[0]), o[1].push(i[1]), o),
    [[], []]
  );
}
const Fi = [0.1, 0.15, 0.225, 0.34, 0.5];
function Di(e, t) {
  return t ? e.hasBoundary !== t.hasBoundary ? e.hasBoundary : e.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function Tn(e, t, n) {
  return Math.sign(kt(e[0], e[1], t[0], t[1], n[0], n[1]));
}
function Nn(e) {
  let t = 0;
  for (const n of e.features) {
    const { a: r, b: o, c: i } = n.properties;
    if (![r, o, i].some(
      ({ index: f }) => typeof f == "string" && f.startsWith("b")
    ))
      continue;
    const [s, a, l] = n.geometry.coordinates[0];
    Tn(s, a, l) * Tn(r.geom, o.geom, i.geom) >= 0 && t++;
  }
  return t;
}
function Pn(e, t, n) {
  if (e.some(([s, a]) => s === t[0] && a === t[1])) return !1;
  const r = e.map(
    ([s, a]) => Math.atan2(a - t[1], s - t[0])
  ), o = 2 * Math.PI;
  let i = 0;
  for (let s = 0; s < r.length; s++) {
    const l = (n * (r[(s + 1) % r.length] - r[s]) + o) % o;
    if (!(l > 0 && l < Math.PI)) return !1;
    i += l;
  }
  return Math.abs(i - o) < 1e-6;
}
function Xi(e, t) {
  const n = new Set(
    t.forw.map(({ geometry: o }) => String(o.coordinates))
  ), r = new Set(
    t.bakw.map(({ geometry: o }) => String(o.coordinates))
  );
  return e.filter(({ forw: o, bakw: i }) => {
    const s = String(o), a = String(i);
    return n.has(s) || r.has(a) ? !1 : (n.add(s), r.add(a), !0);
  });
}
function $i(e, t, n, r) {
  const { minx: o, maxx: i, miny: s, maxy: a, centroid: l } = e, f = i - o, h = a - s, c = n.forw.length, u = Array.from({ length: c }, () => []);
  let p = 1;
  for (const [_, m] of n.edges)
    _ < r && u[_].push(p), u[m].push(p), m < r && p++;
  const v = [0], w = (_) => _ >= c ? v : u[_];
  let S;
  for (const _ of Fi) {
    const m = Xi(
      t(
        {
          ...e,
          minx: o - _ * f,
          maxx: i + _ * f,
          miny: s - _ * h,
          maxy: a + _ * h
        },
        !0
      ),
      n
    ), b = m.map(
      ({ forw: k, bakw: N }, F) => re(k, N, `b${F}`)
    ), d = St([...n.forw, ...b]), y = St([
      ...n.bakw,
      ...b.map(ie)
    ]), g = [d, y].map(
      ({ features: k }) => Float64Array.from(
        k.flatMap(
          ({
            geometry: {
              coordinates: [N, F]
            }
          }) => [N, F]
        )
      )
    ), O = Pn(
      m.map((k) => k.forw),
      l.forw,
      -1
    ) && Pn(
      m.map((k) => k.bakw),
      l.bakw,
      1
    ) ? m.map((k, N) => [
      c + N,
      c + (N + 1) % m.length
    ]) : void 0, A = { groupsOf: w, planes: g, boundary: O }, B = ze(
      d,
      n.edges,
      "target",
      A
    ), T = ze(
      y,
      n.edges,
      "target",
      A
    ), P = B.tin, D = T.tin, x = Nn(P) + Nn(D), I = {
      vertices: m,
      forw: P,
      bakw: D,
      diagnostics: {
        margin: _,
        boundaryTriangleFlips: x,
        remainingForbiddenTriangles: B.remaining + T.remaining
      },
      hasBoundary: B.hasBoundary && T.hasBoundary
    };
    if (x === 0 && I.hasBoundary)
      return I;
    Di(I, S) && (S = I);
  }
  return S;
}
const Ri = 256 * Number.EPSILON, er = 4, Yi = 1e-9;
function Li(e) {
  const t = Math.abs(e);
  if (!Number.isFinite(t)) return NaN;
  const n = new DataView(new ArrayBuffer(8));
  n.setFloat64(0, t);
  const r = n.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(r, 1) - 1023 - 52);
}
function Vi(e) {
  let t = 0;
  for (const n of e)
    t = Math.max(t, Math.abs(n[0]), Math.abs(n[1]));
  return t;
}
function ji(e, t, n = er) {
  const r = (i) => {
    let s = 0;
    for (let l = 1; l < i.length; l++)
      s += Math.sqrt(
        Math.pow(i[l][0] - i[l - 1][0], 2) + Math.pow(i[l][1] - i[l - 1][1], 2)
      );
    const a = Li(Vi(i)) / s;
    return Number.isFinite(a) ? a : 0;
  }, o = Ri + n * (r(e) + r(t));
  return Math.min(o, Yi);
}
function qi(e, t, n) {
  const r = new Int32Array(e.length).fill(-1), o = new Int32Array(t.length).fill(-1), i = e.length - 2, s = t.length - 2;
  if (i < 1 || s < 1) return { illstToMerc: r, mercToIllst: o };
  const a = (y, g) => Math.abs(t[g + 1][3] - e[y + 1][3]) <= n;
  let l = i, f = -1, h = s, c = -1;
  for (let y = 0; y < i; y++)
    for (let g = 0; g < s; g++)
      a(y, g) && (l = Math.min(l, y), f = Math.max(f, y), h = Math.min(h, g), c = Math.max(c, g));
  if (f < 0) return { illstToMerc: r, mercToIllst: o };
  const u = f - l + 1, p = c - h + 1, v = p + 1, w = new Int32Array((u + 1) * v), S = new Float64Array((u + 1) * v), _ = new Uint8Array((u + 1) * v), m = (y, g, E, O) => y > E || y === E && g < O;
  for (let y = 1; y <= u; y++)
    for (let g = 1; g <= p; g++) {
      const E = y * v + g, O = E - v, A = E - 1;
      let B = w[O], T = S[O], P = 0;
      m(w[A], S[A], B, T) && (B = w[A], T = S[A], P = 1);
      const D = l + y - 1, x = h + g - 1;
      if (a(D, x)) {
        const I = O - 1, k = w[I] + 1, N = S[I] + Math.abs(t[x + 1][3] - e[D + 1][3]);
        m(k, N, B, T) && (B = k, T = N, P = 2);
      }
      w[E] = B, S[E] = T, _[E] = P;
    }
  let b = u, d = p;
  for (; b > 0 && d > 0; ) {
    const y = _[b * v + d];
    if (y === 2) {
      const g = l + b - 1 + 1, E = h + d - 1 + 1;
      r[g] = E, o[E] = g, b--, d--;
    } else y === 0 ? b-- : d--;
  }
  return { illstToMerc: r, mercToIllst: o };
}
function Ui(e, t, n = er) {
  const r = ji(e, t, n), o = [e, t].map((h) => {
    const c = h.map((p, v, w) => {
      if (v === 0) return 0;
      const S = w[v - 1];
      return Math.sqrt(
        Math.pow(p[0] - S[0], 2) + Math.pow(p[1] - S[1], 2)
      );
    }), u = c.reduce((p, v, w) => w === 0 ? [0] : (p.push(p[w - 1] + v), p), []);
    return u.map((p, v, w) => {
      const S = p / w[w.length - 1];
      return [h[v], c[v], u[v], S];
    });
  }), { illstToMerc: i, mercToIllst: s } = qi(o[0], o[1], r), a = [i, s], l = (h, c) => {
    for (let u = 1; u < c.length - 1; u++)
      if (Math.abs(c[u][3] - h) <= r) return !0;
    return !1;
  }, f = [];
  return o.forEach((h, c) => {
    const u = o[c ? 0 : 1];
    h.forEach((p, v) => {
      if (v === 0 || v === h.length - 1) return;
      const w = p[0], S = p[3], _ = a[c][v];
      if (_ >= 0) {
        c === 0 && f.push([w, u[_][0], S]);
        return;
      }
      if (!l(S, u))
        for (let m = 0; m < u.length - 1; m++) {
          const b = u[m], d = u[m + 1], y = b[3], g = d[3];
          if (y < S && g > S) {
            const E = (S - y) / (g - y), O = [
              (d[0][0] - b[0][0]) * E + b[0][0],
              (d[0][1] - b[0][1]) * E + b[0][1]
            ];
            f.push(
              c === 0 ? [w, O, S] : [O, w, S]
            );
            return;
          }
        }
    });
  }), f.sort((h, c) => h[2] - c[2]);
}
function zi(e, t) {
  const n = [[], [], [], []], r = [];
  return Object.keys(e).forEach((o) => {
    const i = e[o], s = i.forw, a = i.bakw, l = [
      s[0] - t.forw[0],
      s[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], h = { forw: l, bakw: f };
    if (r.push(h), l[0] === 0 || l[1] === 0)
      return;
    let c = 0;
    l[0] > 0 && (c += 1), l[1] > 0 && (c += 2), n[c].push(h);
  }), { perQuad: n, aggregate: r };
}
function Gi(e) {
  let t = 1 / 0, n = 0, r = 0;
  return e.forEach((o) => {
    const { forw: i, bakw: s } = o, a = Math.hypot(i[0], i[1]), l = Math.hypot(s[0], s[1]);
    if (l === 0) return;
    const f = a / l, h = Math.atan2(i[0], i[1]) - Math.atan2(s[0], s[1]);
    t = Math.min(t, f), n += Math.cos(h), r += Math.sin(h);
  }), isFinite(t) ? [t, Math.atan2(r, n)] : [1, 0];
}
function Ji(e, t, n) {
  const { perQuad: r, aggregate: o } = zi(e, t), i = r.every((l) => l.length > 0), a = (n === "birdeye" ? i ? r : [o] : [o]).map((l) => Gi(l));
  return a.length === 1 ? [a[0], a[0], a[0], a[0]] : a;
}
function Ki(e, t) {
  let n = 0;
  return e[0] > t[0] && (n += 1), e[1] > t[1] && (n += 2), n;
}
function Hi(e, t, n) {
  const r = [
    e[0] - t.forw[0],
    e[1] - t.forw[1]
  ], i = Math.sqrt(r[0] ** 2 + r[1] ** 2) / n[0], s = Math.atan2(r[0], r[1]) - n[1];
  return [
    t.bakw[0] + i * Math.sin(s),
    t.bakw[1] - i * Math.cos(s)
  ];
}
function Qi(e, t, n, r) {
  const o = t[0] - e[0], i = t[1] - e[1];
  if (Math.abs(o) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const s = r[0] - n[0], a = r[1] - n[1], l = n[0] - e[0], f = n[1] - e[1], h = o * a - i * s;
  if (Math.abs(h) < 1e-12) return null;
  const c = (l * a - f * s) / h, u = (l * i - f * o) / h;
  return c <= 1e-10 || u < -1e-10 || u > 1 + 1e-10 ? null : { t: c, point: [e[0] + c * o, e[1] + c * i] };
}
function Wi(e, t, n) {
  const r = n.length;
  let o = -1 / 0, i = null;
  for (let s = 0; s < r; s++) {
    const a = (s + 1) % r, l = Qi(
      e,
      t,
      n[s].bakw,
      n[a].bakw
    );
    l && l.t > o && (o = l.t, i = l.point);
  }
  return i;
}
function Cn(e, t) {
  const r = Math.atan2(e[0] - t[0], e[1] - t[1]) * (180 / Math.PI);
  return r < 0 ? r + 360 : r;
}
function Fn(e, t, n, r, o, i) {
  const s = t[0] - e[0], a = t[1] - e[1];
  if (s === 0 && a === 0) return null;
  const l = [];
  if (s !== 0)
    for (const h of [n, r]) {
      const c = (h - e[0]) / s;
      if (c > 0) {
        const u = e[1] + c * a;
        u >= o && u <= i && l.push({ t: c, x: h, y: u });
      }
    }
  if (a !== 0)
    for (const h of [o, i]) {
      const c = (h - e[1]) / a;
      if (c > 0) {
        const u = e[0] + c * s;
        u >= n && u <= r && l.push({ t: c, x: u, y: h });
      }
    }
  if (l.length === 0) return null;
  l.sort((h, c) => h.t - c.t);
  const f = l[0];
  return [f.x, f.y];
}
function Dn(e, t, n) {
  const r = e.length, o = new Array(r).fill(1);
  for (const i of t)
    for (let s = 0; s < r; s++) {
      const a = (s + 1) % r, l = We([e[s].bakw, e[a].bakw]), f = We([n.bakw, i.bakw]), h = $r(l, f);
      if (h.features.length > 0 && h.features[0].geometry) {
        const c = h.features[0], u = Math.sqrt(
          Math.pow(i.bakw[0] - n.bakw[0], 2) + Math.pow(i.bakw[1] - n.bakw[1], 2)
        ), p = Math.sqrt(
          Math.pow(c.geometry.coordinates[0] - n.bakw[0], 2) + Math.pow(c.geometry.coordinates[1] - n.bakw[1], 2)
        ), v = u / p;
        v > o[s] && (o[s] = v), v > o[a] && (o[a] = v);
      }
    }
  e.forEach((i, s) => {
    const a = o[s];
    i.bakw = [
      (i.bakw[0] - n.bakw[0]) * a + n.bakw[0],
      (i.bakw[1] - n.bakw[1]) * a + n.bakw[1]
    ];
  });
}
function nr(e, t, n) {
  const { convexBuf: r, centroid: o, allGcps: i, minx: s, maxx: a, miny: l, maxy: f } = e, h = Ji(r, o, t), u = [
    [s, l],
    [a, l],
    [a, f],
    [s, f]
  ].map((g) => ({
    forw: g,
    bakw: Hi(
      g,
      o,
      h[Ki(g, o.forw)]
    )
  }));
  if (u.sort(
    (g, E) => Math.atan2(g.forw[0] - o.forw[0], g.forw[1] - o.forw[1]) - Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  ), Dn(u, i, o), !n) return u;
  const p = 4, v = u.map(
    (g) => Math.atan2(g.forw[0] - o.forw[0], g.forw[1] - o.forw[1])
  ), w = u.map(
    (g) => Math.atan2(
      g.bakw[0] - o.bakw[0],
      -(g.bakw[1] - o.bakw[1])
    )
  );
  function S(g) {
    for (let E = 0; E < p; E++) {
      const O = (E + 1) % p, A = v[E], B = E < p - 1 ? v[O] : v[O] + 2 * Math.PI;
      let T = g;
      for (; T < A; ) T += 2 * Math.PI;
      for (; T >= A + 2 * Math.PI; ) T -= 2 * Math.PI;
      if (T >= A && T < B)
        return { i: E, j: O, frac: (T - A) / (B - A) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function _(g) {
    const { i: E, j: O, frac: A } = S(g), B = w[E];
    let P = w[O] - B;
    for (; P > Math.PI; ) P -= 2 * Math.PI;
    for (; P < -Math.PI; ) P += 2 * Math.PI;
    return B + A * P;
  }
  const m = new Set(
    u.map(
      (g) => Math.floor(Cn(g.forw, o.forw) / 10) % 36
    )
  ), b = i.map((g) => ({
    forw: g.forw,
    bakw: g.bakw,
    angleDeg: Cn(g.forw, o.forw),
    forwDist: Math.hypot(g.forw[0] - o.forw[0], g.forw[1] - o.forw[1])
  })), d = [];
  for (let g = 0; g < 36; g++) {
    if (m.has(g)) continue;
    const E = g * 10, O = b.filter(
      (I) => I.angleDeg >= E && I.angleDeg < E + 10
    );
    let A = null;
    if (O.length > 0) {
      const I = O.reduce((k, N) => N.forwDist > k.forwDist ? N : k);
      A = Fn(o.forw, I.forw, s, a, l, f);
    }
    if (!A) {
      const I = (E + 5) % 360 * (Math.PI / 180), k = [
        o.forw[0] + Math.sin(I),
        o.forw[1] + Math.cos(I)
      ];
      A = Fn(o.forw, k, s, a, l, f);
    }
    if (!A) continue;
    const B = [A[0] - o.forw[0], A[1] - o.forw[1]], T = Math.atan2(B[0], B[1]), P = _(T), D = [
      o.bakw[0] + Math.sin(P),
      o.bakw[1] - Math.cos(P)
    ], x = Wi(o.bakw, D, u);
    x && d.push({ forw: A, bakw: x });
  }
  const y = [...u, ...d];
  return y.sort(
    (g, E) => Math.atan2(g.forw[0] - o.forw[0], g.forw[1] - o.forw[1]) - Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  ), Dn(y, i, o), y;
}
function Zi(e, t = !1) {
  return nr(e, "plain", t);
}
function to(e, t = !1) {
  return nr(e, "birdeye", t);
}
function Co(e) {
  return rr(e, 1 / 0);
}
const Xn = 1e5, eo = 16;
function rr(e, t) {
  return no(e), new ro(e).findSegmentIntersections(t).map(
    (o) => Lt([o.x, o.y])
  );
}
function no(e) {
  for (let t = 0, n = e.length; t < n; t++) {
    const r = e[t];
    le(r) || Ut(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${r}`
    );
    for (let o = 0, i = r.length; o < i; o++) {
      const s = r[o];
      (!le(s) || !Number.isFinite(s[0]) || !Number.isFinite(s[1])) && Ut(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${o}`,
        `coordinates=${JSON.stringify(s)}`
      );
    }
  }
}
class ro {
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
    const n = [], r = [], o = t.map((i) => {
      const s = i ? i.length : 0;
      for (let a = 0; a < s; a++)
        n.push(i[a][0]), r.push(i[a][1]);
      return s;
    });
    this.initXYData(o, n, r);
  }
  initXYData(t, n, r) {
    const o = t.length;
    this._xx = new Float64Array(n), this._yy = new Float64Array(r), this._nn = new Uint32Array(t), this._zz = null, this._zlimit = 0, this._filteredArcIter = null, this._ii = new Uint32Array(o);
    let i = 0;
    for (let s = 0; s < o; s++)
      this._ii[s] = i, i += t[s];
    (i != this._xx.length || this._xx.length != this._yy.length) && Ut("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new So(this._xx, this._yy);
  }
  initBounds() {
    const t = this.calcArcBounds_(this._xx, this._yy, this._nn);
    this._bb = t.bb, this._allBounds = t.bounds;
  }
  /**
   * データの境界を計算
   * @returns バウンディングボックス情報
   */
  calcArcBounds_(t, n, r) {
    const o = r.length, i = new Float64Array(o * 4), s = new fe();
    let a = 0, l, f, h;
    for (let c = 0; c < o; c++)
      l = r[c], l > 0 && (f = c * 4, h = Eo(t, n, a, l), i[f++] = h[0], i[f++] = h[1], i[f++] = h[2], i[f] = h[3], a += l, s.mergeBounds(h));
    return {
      bb: i,
      bounds: s
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new fe();
  }
  // @cb function(i, j, xx, yy)
  forEachSegment(t) {
    let n = 0;
    for (let r = 0, o = this.size(); r < o; r++)
      n += this.forEachArcSegment(r, t);
    return n;
  }
  size() {
    return this._ii && this._ii.length || 0;
  }
  // @cb function(i, j, xx, yy)
  forEachArcSegment(t, n) {
    const r = t >= 0, o = r ? t : ~t, i = this.getRetainedInterval(), s = this._nn[o], a = r ? 1 : -1;
    let l = r ? this._ii[o] : this._ii[o] + s - 1, f = l, h = 0;
    for (let c = 1; c < s; c++)
      f += a, (i === 0 || this._zz[f] >= i) && (n(l, f, this._xx, this._yy), l = f, h++);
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
    const n = t * 4;
    return (!this.buf || this.buf.byteLength < n) && (this.buf = new ArrayBuffer(n)), new Uint32Array(this.buf, 0, t);
  }
  // Return average magnitudes of dx, dy (with simplification)
  getAvgSegment2() {
    let t = 0, n = 0;
    const r = this.forEachSegment(
      (o, i, s, a) => {
        t += Math.abs(s[o] - s[i]), n += Math.abs(a[o] - a[i]);
      }
    );
    return [t / r || 0, n / r || 0];
  }
  /**
   * 交差判定のためのストライプ数を計算
   * 線分の平均長さに基づいて最適な分割数を決定
   */
  calcSegmentIntersectionStripeCount() {
    const t = this.getBounds().height(), n = this.getAvgSegment2()[1];
    let r = 1;
    return n > 0 && t > 0 && (r = Math.ceil(t / n / 20)), r || 1;
  }
  /**
   * 線分の交差を検出
   * ストライプ分割による効率的な判定を実装
   *
   * @param limit - 返す交差点の件数の上限（同じ位置の交差は 1 件に数える）
   * @returns 検出された交差点の配列（同じ位置の重複なし）
   */
  findSegmentIntersections(t = 1 / 0) {
    const n = this.getBounds(), r = n.ymin || 0, o = (n.ymax || 0) - r, i = this.calcSegmentIntersectionStripeCount(), s = new Uint32Array(i), a = i > 1 ? (b) => Math.floor((i - 1) * (b - r) / o) : () => 0, l = i + 1;
    let f;
    this.forEachSegment(
      (b, d, y, g) => {
        let E = a(g[b]);
        const O = a(g[d]);
        let A = 0;
        for (; s[E] = s[E] + 2, E != O; )
          A++, A > l && Ut(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${E}`,
            `s2=${O}`
          ), E += O > E ? 1 : -1;
      }
    );
    const h = this.getUint32Array(so(s));
    let c = 0;
    const u = [];
    ao(s, (b) => {
      const d = c;
      c += b, u.push(h.subarray(d, c));
    }), co(s, 0), this.forEachSegment(
      (b, d, y, g) => {
        let E = a(g[b]);
        const O = a(g[d]);
        let A, B, T = 0;
        for (; A = s[E], s[E] = A + 2, B = u[E], B[A] = b, B[A + 1] = d, E != O; )
          T++, T > l && Ut(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${E}`,
            `s2=${O}`
          ), E += O > E ? 1 : -1;
      }
    );
    const p = this.getVertexData(), v = t * eo;
    let w = 0;
    const S = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Map(), m = (b) => {
      w++;
      const d = Mo(b);
      return S.has(d) || (S.add(d), _.set(`${b.x}:${b.y}`, b)), _.size >= t || w >= v;
    };
    if (p.xx && p.yy)
      for (f = 0; f < i && !lo(u[f], p.xx, p.yy, m); f++)
        ;
    return Array.from(_.values());
  }
}
function Ut(...e) {
  const t = e.join(" ");
  throw new Error(t);
}
function le(e) {
  return e ? oo(e) ? !0 : io(e) ? !1 : e.length === 0 ? !0 : e.length > 0 : !1;
}
function io(e) {
  return e != null && e.toString === String.prototype.toString;
}
function oo(e) {
  return Array.isArray(e);
}
function so(e, t) {
  le(e) || Ut("utils.sum() expects an array, received:", e);
  let n = 0, r;
  for (let o = 0, i = e.length; o < i; o++)
    r = e[o], r && (n += r);
  return n;
}
function ao(e, t, n) {
  if (!le(e))
    throw new Error(`#forEach() takes an array-like argument. ${e}`);
  for (let r = 0, o = e.length; r < o; r++)
    t.call(n, e[r], r);
}
function co(e, t) {
  for (let n = 0, r = e.length; n < r; n++)
    e[n] = t;
  return e;
}
function lo(e, t, n, r) {
  const o = e.length - 2;
  let i, s, a, l, f, h, c, u, p, v, w, S, _, m, b, d, y;
  for (bo(t, e), d = 0; d < o; ) {
    for (i = e[d], s = e[d + 1], f = t[i], h = t[s], p = n[i], v = n[s], y = d; y < o && (y += 2, a = e[y], c = t[a], !(h < c)); ) {
      if (w = n[a], l = e[y + 1], u = t[l], S = n[l], p >= w) {
        if (p > S && v > w && v > S) continue;
      } else if (p < S && v < w && v < S) continue;
      if (!(i == a || i == l || s == a || s == l) && (_ = fo(
        f,
        p,
        h,
        v,
        c,
        w,
        u,
        S
      ), _ && (m = [i, s], b = [a, l], r(Rn(_, m, b, t, n)) || _.length == 4 && r(Rn(_.slice(2), m, b, t, n)))))
        return !0;
    }
    d += 2;
  }
  return !1;
}
function fo(e, t, n, r, o, i, s, a) {
  const l = ho(e, t, n, r, o, i, s, a);
  let f = null;
  return l && (f = uo(e, t, n, r, o, i, s, a), f ? vo(e, t, n, r, o, i, s, a) && (f = null) : f = yo(e, t, n, r, o, i, s, a)), f;
}
function ho(e, t, n, r, o, i, s, a) {
  return oe(e, t, n, r, o, i) * oe(e, t, n, r, s, a) <= 0 && oe(o, i, s, a, e, t) * oe(o, i, s, a, n, r) <= 0;
}
function oe(e, t, n, r, o, i) {
  return ir(e - o, t - i, n - o, r - i);
}
function ir(e, t, n, r) {
  return e * r - t * n;
}
function uo(e, t, n, r, o, i, s, a) {
  let l = Me(e, t, n, r, o, i, s, a), f;
  return l && (f = mo(l[0], l[1], e, t, n, r, o, i, s, a), f == 1 ? l = Me(n, r, e, t, o, i, s, a) : f == 2 ? l = Me(o, i, s, a, e, t, n, r) : f == 3 && (l = Me(s, a, o, i, e, t, n, r))), l && wo(l, e, t, n, r, o, i, s, a), l;
}
function Me(e, t, n, r, o, i, s, a) {
  const l = ir(n - e, r - t, s - o, a - i), f = 1e-18;
  let h;
  if (l === 0) return null;
  const c = oe(o, i, s, a, e, t) / l;
  return l <= f && l >= -f ? h = po(e, t, n, r, o, i, s, a) : h = [e + c * (n - e), t + c * (r - t)], h;
}
function po(e, t, n, r, o, i, s, a) {
  let l = null;
  return !Nt(e, o, s) && !Nt(t, i, a) ? l = [e, t] : !Nt(n, o, s) && !Nt(r, i, a) ? l = [n, r] : !Nt(o, e, n) && !Nt(i, t, r) ? l = [o, i] : !Nt(s, e, n) && !Nt(a, t, r) && (l = [s, a]), l;
}
function Nt(e, t, n) {
  let r;
  return t < n ? r = e < t || e > n : t > n ? r = e > t || e < n : r = e != t, r;
}
function mo(e, t, ...n) {
  let r = -1, o = 1 / 0, i;
  for (let s = 0, a = 0, l = n.length; a < l; s++, a += 2)
    i = go(e, t, n[a], n[a + 1]), i < o && (o = i, r = s);
  return r;
}
function go(e, t, n, r) {
  const o = e - n, i = t - r;
  return o * o + i * i;
}
function wo(e, t, n, r, o, i, s, a, l) {
  let f = e[0], h = e[1];
  f = Se(f, t, r), f = Se(f, i, a), h = Se(h, n, o), h = Se(h, s, l), e[0] = f, e[1] = h;
}
function Se(e, t, n) {
  let r;
  return Nt(e, t, n) && (r = Math.abs(e - t) < Math.abs(e - n) ? t : n, e = r), e;
}
function yo(e, t, n, r, o, i, s, a) {
  const l = Math.min(e, n, o, s), f = Math.max(e, n, o, s), h = Math.min(t, r, i, a), c = Math.max(t, r, i, a), u = c - h > f - l;
  let p = [];
  return (u ? Yt(t, h, c) : Yt(e, l, f)) && p.push(e, t), (u ? Yt(r, h, c) : Yt(n, l, f)) && p.push(n, r), (u ? Yt(i, h, c) : Yt(o, l, f)) && p.push(o, i), (u ? Yt(a, h, c) : Yt(s, l, f)) && p.push(s, a), (p.length != 2 && p.length != 4 || p.length == 4 && p[0] == p[2] && p[1] == p[3]) && (p = null), p;
}
function vo(e, t, n, r, o, i, s, a) {
  return e == o && t == i || e == s && t == a || n == o && r == i || n == s && r == a;
}
function Yt(e, t, n) {
  return e > t && e < n;
}
function bo(e, t) {
  xo(e, t), or(e, t, 0, t.length - 2);
}
function xo(e, t) {
  for (let n = 0, r = t.length; n < r; n += 2)
    e[t[n]] > e[t[n + 1]] && _o(t, n, n + 1);
}
function _o(e, t, n) {
  const r = e[t];
  e[t] = e[n], e[n] = r;
}
function or(e, t, n, r) {
  let o = n, i = r, s, a;
  for (; o < r; ) {
    for (s = e[t[n + r >> 2 << 1]]; o <= i; ) {
      for (; e[t[o]] < s; ) o += 2;
      for (; e[t[i]] > s; ) i -= 2;
      o <= i && (a = t[o], t[o] = t[i], t[i] = a, a = t[o + 1], t[o + 1] = t[i + 1], t[i + 1] = a, o += 2, i -= 2);
    }
    if (i - n < 40 ? $n(e, t, n, i) : or(e, t, n, i), r - o < 40) {
      $n(e, t, o, r);
      return;
    }
    n = o, i = r;
  }
}
function $n(e, t, n, r) {
  let o, i;
  for (let s = n + 2; s <= r; s += 2) {
    o = t[s], i = t[s + 1];
    let a;
    for (a = s - 2; a >= n && e[o] < e[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = o, t[a + 3] = i;
  }
}
function Rn(e, t, n, r, o) {
  const i = e[0], s = e[1];
  t = Yn(i, s, t[0], t[1], r, o), n = Yn(i, s, n[0], n[1], r, o);
  const a = t[0] < n[0] ? t : n, l = a == t ? n : t;
  return { x: i, y: s, a, b: l };
}
function Yn(e, t, n, r, o, i) {
  let s = n < r ? n : r, a = s === n ? r : n;
  return o[s] == e && i[s] == t ? a = s : o[a] == e && i[a] == t && (s = a), [s, a];
}
function Mo(e) {
  return `${e.a.join(",")};${e.b.join(",")}`;
}
class So {
  _i = 0;
  _n = 0;
  _inc = 1;
  _xx;
  _yy;
  i = 0;
  x = 0;
  y = 0;
  constructor(t, n) {
    this._xx = t, this._yy = n;
  }
}
function Eo(e, t, n, r) {
  let o = n | 0;
  const i = isNaN(r) ? e.length - o : r + o;
  let s, a, l, f, h, c;
  if (i > 0)
    l = h = e[o], f = c = t[o];
  else return [void 0, void 0, void 0, void 0];
  for (o++; o < i; o++)
    s = e[o], a = t[o], s < l && (l = s), s > h && (h = s), a < f && (f = a), a > c && (c = a);
  return [l, f, h, c];
}
class fe {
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
    return new fe(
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
  setBounds(t, n, r, o) {
    let i, s, a, l;
    if (arguments.length == 1)
      if (le(t)) {
        const f = t;
        i = f[0], s = f[1], a = f[2], l = f[3];
      } else {
        const f = t;
        i = f.xmin, s = f.ymin, a = f.xmax, l = f.ymax;
      }
    else
      i = t, s = n, a = r, l = o;
    return this.xmin = i, this.ymin = s, this.xmax = a, this.ymax = l, (i > a || s > l) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...n) {
    let r, o, i, s;
    return t instanceof fe ? (r = t.xmin, o = t.ymin, i = t.xmax, s = t.ymax) : n.length == 3 ? (r = t, o = n[0], i = n[1], s = n[2]) : t.length == 4 ? (r = t[0], o = t[1], i = t[2], s = t[3]) : Ut("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(r, o, i, s) : (r < this.xmin && (this.xmin = r), o < this.ymin && (this.ymin = o), i > this.xmax && (this.xmax = i), s > this.ymax && (this.ymax = s)), this;
  }
}
function Ie(e) {
  const t = ["a", "b", "c"].map(
    (n) => e.properties[n].index
  );
  return [
    [0, 1],
    [0, 2],
    [1, 2],
    [0, 1, 2]
  ].map(
    (n) => n.map((r) => t[r]).sort().join("-")
  ).sort();
}
function sr(e, t, n) {
  const r = Ie(t.forw), o = Ie(t.bakw);
  if (JSON.stringify(r) != JSON.stringify(o))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(
      r
    )}
${JSON.stringify(o)}`;
  for (let i = 0; i < r.length; i++) {
    const s = r[i];
    e[s] || (e[s] = []), e[s].push(t);
  }
  n && (n.forw.features.push(t.forw), n.bakw.features.push(t.bakw));
}
function Ln(e, t, n) {
  const r = Ie(t.forw), o = Ie(t.bakw);
  if (JSON.stringify(r) != JSON.stringify(o))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(r)}
${JSON.stringify(o)}`;
  if (r.forEach((i) => {
    const s = e[i];
    if (!s) return;
    const a = s.filter((l) => l !== t);
    a.length === 0 ? delete e[i] : e[i] = a;
  }), n) {
    const i = (s, a) => {
      !s || !a || (s.features = s.features.filter((l) => l !== a));
    };
    i(n.forw, t.forw), i(n.bakw, t.bakw);
  }
}
function Ee(e, t = 1e-6) {
  const [n, r] = e[0], [o, i] = e[1], [s, a] = e[2];
  return Math.abs((o - n) * (a - r) - (s - n) * (i - r)) < t;
}
function ko(e, t) {
  const n = /* @__PURE__ */ new Set();
  return e.forEach((r) => {
    if (r.length !== 2) return;
    const o = r.map((i) => `${t?.[i] ?? i}`);
    n.add(o.sort().join("-"));
  }), n;
}
function se(e) {
  return ["a", "b", "c"].map((t, n) => ({
    prop: e.properties[t],
    geom: e.geometry.coordinates[0][n]
  }));
}
const Ao = 10;
function Io(e, t, n, r, o, i) {
  if (!e && !t) return !1;
  const s = e ? 0 : 1, a = 1 - s, l = n[s], f = n[a];
  if (!l || !f) return !1;
  const h = _t(f.geom);
  let c = !1, u = !1;
  for (let p = 0; p <= 1; p++) {
    const v = r[p];
    if (!v) continue;
    const w = [String(v.prop.index), String(l.prop.index)].sort().join("-"), S = o[w];
    if (!S || S.length < 2) continue;
    const _ = S.find(
      (T) => T.bakw !== i[s].bakw
    );
    if (!_) continue;
    const b = se(_.bakw).find(
      (T) => String(T.prop.index) !== String(v.prop.index) && String(T.prop.index) !== String(l.prop.index)
    );
    if (!b) continue;
    c = !0;
    const d = _t(b.geom), y = _t(v.geom), g = _t(l.geom), E = g[0] - y[0], O = g[1] - y[1], A = E * (h[1] - y[1]) - O * (h[0] - y[0]), B = E * (d[1] - y[1]) - O * (d[0] - y[0]);
    if (A * B > 0) {
      u = !0;
      break;
    }
  }
  return c && !u;
}
function Bo(e, t, n, r) {
  if (!e && !t) return !1;
  if (n[0] && n[1] && r[0] && r[1]) {
    const o = r.map((h) => _t(h.geom)), i = n.map((h) => _t(h.geom)), s = o[1][0] - o[0][0], a = o[1][1] - o[0][1], l = s * (i[0][1] - o[0][1]) - a * (i[0][0] - o[0][0]), f = s * (i[1][1] - o[0][1]) - a * (i[1][0] - o[0][0]);
    return l * f < 0;
  }
  return !1;
}
function Oo(e, t, n, r) {
  const o = ko(n, r), i = /* @__PURE__ */ new Set();
  let s = !1;
  for (let a = 0; a < Ao; a++) {
    let l = !1;
    for (const f of Object.keys(t)) {
      if (i.has(f)) continue;
      i.add(f);
      const h = t[f];
      if (!h || h.length < 2) continue;
      const c = f.split("-");
      if (c.length !== 2 || o.has(f)) continue;
      const u = se(h[0].bakw), p = se(h[1].bakw), v = se(h[0].forw), w = se(h[1].forw), S = c.map(
        (M) => u.find((C) => `${C.prop.index}` === M) || p.find((C) => `${C.prop.index}` === M)
      ), _ = c.map(
        (M) => v.find((C) => `${C.prop.index}` === M) || w.find((C) => `${C.prop.index}` === M)
      );
      if (S.some((M) => !M) || _.some((M) => !M))
        continue;
      const m = [u, p].map(
        (M) => M.find((C) => !c.includes(`${C.prop.index}`))
      ), b = [v, w].map(
        (M) => M.find((C) => !c.includes(`${C.prop.index}`))
      );
      if (m.some((M) => !M) || b.some((M) => !M))
        continue;
      const d = h[0].bakw.geometry.coordinates[0].slice(0, 3).map((M) => _t(M)), y = h[1].bakw.geometry.coordinates[0].slice(0, 3).map((M) => _t(M)), g = h[0].forw.geometry.coordinates[0].slice(0, 3).map((M) => _t(M)), E = h[1].forw.geometry.coordinates[0].slice(0, 3).map((M) => _t(M)), O = Ee(d), A = Ee(y), B = Ee(g), T = Ee(E), P = Io(
        O,
        A,
        m,
        S,
        t,
        h
      ), D = Bo(
        B,
        T,
        m,
        S
      );
      if (!(P || D || Vn(
        _t(m[0].geom),
        y
      ) || Vn(
        _t(m[1].geom),
        d
      )))
        continue;
      const I = _.map(
        (M) => _t(M.geom)
      ), k = b.map(
        (M) => _t(M.geom)
      ), N = To([
        ...I,
        ...k
      ]), F = No(N), $ = jn(
        I[0],
        I[1],
        k[0]
      ) + jn(
        I[0],
        I[1],
        k[1]
      );
      Ge(F, $) && (Ln(t, h[0], e), Ln(t, h[1], e), S.forEach((M) => {
        if (!M) return;
        const C = [
          M.geom,
          m[0].geom,
          m[1].geom,
          M.geom
        ], X = {
          a: M.prop,
          b: m[0].prop,
          c: m[1].prop
        }, R = he([C], X), L = Wn(R);
        sr(t, {
          forw: L,
          bakw: R
        }, e);
      }), l = !0, s = !0);
    }
    if (!l) break;
  }
  return s;
}
function _t(e) {
  return [e[0], e[1]];
}
function Vn(e, t) {
  const [n, r] = t[0], [o, i] = t[1], [s, a] = t[2], l = s - n, f = a - r, h = o - n, c = i - r, u = e[0] - n, p = e[1] - r, v = l * l + f * f, w = l * h + f * c, S = l * u + f * p, _ = h * h + c * c, m = h * u + c * p, b = v * _ - w * w;
  if (b === 0) return !1;
  const d = 1 / b, y = (_ * S - w * m) * d, g = (v * m - w * S) * d, E = 1e-9;
  return y >= -E && g >= -E && y + g <= 1 + E;
}
function To(e) {
  const t = e.map((s) => s.slice()).filter(
    (s, a, l) => l.findIndex(
      (f) => Ge(f[0], s[0]) && Ge(f[1], s[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const n = t.sort(
    (s, a) => s[0] === a[0] ? s[1] - a[1] : s[0] - a[0]
  ), r = (s, a, l) => (a[0] - s[0]) * (l[1] - s[1]) - (a[1] - s[1]) * (l[0] - s[0]), o = [];
  for (const s of n) {
    for (; o.length >= 2 && r(
      o[o.length - 2],
      o[o.length - 1],
      s
    ) <= 0; )
      o.pop();
    o.push(s);
  }
  const i = [];
  for (let s = n.length - 1; s >= 0; s--) {
    const a = n[s];
    for (; i.length >= 2 && r(
      i[i.length - 2],
      i[i.length - 1],
      a
    ) <= 0; )
      i.pop();
    i.push(a);
  }
  return i.pop(), o.pop(), o.concat(i);
}
function No(e) {
  if (e.length < 3) return 0;
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const [r, o] = e[n], [i, s] = e[(n + 1) % e.length];
    t += r * s - i * o;
  }
  return Math.abs(t) / 2;
}
function jn(e, t, n) {
  return Math.abs(
    (e[0] * (t[1] - n[1]) + t[0] * (n[1] - e[1]) + n[0] * (e[1] - t[1])) / 2
  );
}
function Ge(e, t, n = 1e-9) {
  return Math.abs(e - t) <= n;
}
const qn = 2.00704, Un = 3.00001;
class lt extends At {
  importance;
  priority;
  pointsSet;
  useV2Algorithm;
  lastBoundaryDiagnostics;
  /** 現在の三角網を V3 で生成したときの外周の診断。 */
  get boundaryDiagnostics() {
    return this.tins && !this.useV2Algorithm ? this.lastBoundaryDiagnostics : void 0;
  }
  /**
   * Tinクラスのインスタンスを生成します
   * @param options - 初期化オプション
   */
  constructor(t = {}) {
    super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || lt.VERTEX_PLAIN), this.strictMode = t.strictMode || lt.MODE_AUTO, this.yaxisMode = t.yaxisMode || lt.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? qn : Un;
  }
  /**
   * 制御点（GCP: Ground Control Points）を設定します。
   * 指定した点群に合わせて内部のTINキャッシュをリセットします。
   */
  setPoints(t) {
    this.yaxisMode === lt.YAXIS_FOLLOW && (t = t.map((n) => [
      n[0],
      [n[1][0], -1 * n[1][1]]
    ])), this.points = t, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * エッジ（制約線）を設定します。
   * 制約線を正規化した上で、依存するキャッシュをリセットします。
   */
  setEdges(t = []) {
    this.edges = Zn(t), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.bounds = t;
    let n = t[0][0], r = n, o = t[0][1], i = o;
    const s = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const l = t[a];
      l[0] < n && (n = l[0]), l[0] > r && (r = l[0]), l[1] < o && (o = l[1]), l[1] > i && (i = l[1]), s.push(l);
    }
    s.push(t[0]), this.boundsPolygon = he([s]), this.xy = [n, o], this.wh = [r - n, i - o], this.vertexMode = lt.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 現在の設定を永続化可能な形式にコンパイルします
   */
  getCompiled() {
    const t = {};
    t.version = this.useV2Algorithm ? qn : Un, t.points = this.points, t.weight_buffer = {}, t.centroid_point = [
      this.centroid.forw.geometry.coordinates,
      this.centroid.forw.properties.target.geom
    ], t.vertices_params = [
      this.vertices_params.forw[0],
      this.vertices_params.bakw[0]
    ], t.vertices_points = [];
    const n = this.vertices_params.forw[1];
    if (n)
      for (let r = 0; r < n.length; r++) {
        const o = n[r].features[0], i = o.geometry.coordinates[0][1], s = o.properties.b.geom;
        t.vertices_points[r] = [i, s];
      }
    return t.strict_status = this.strict_status, t.tins_points = [[]], this.tins.forw.features.map((r) => {
      t.tins_points[0].push(
        ["a", "b", "c"].map(
          (o) => r.properties[o].index
        )
      );
    }), this.strict_status === lt.STATUS_LOOSE ? (t.tins_points[1] = [], this.tins.bakw.features.map((r) => {
      t.tins_points[1].push(
        ["a", "b", "c"].map(
          (o) => r.properties[o].index
        )
      );
    })) : this.strict_status === lt.STATUS_ERROR && this.kinks?.bakw && (t.kinks_points = this.kinks.bakw.features.map(
      (r) => r.geometry.coordinates
    )), t.yaxisMode = this.yaxisMode, t.vertexMode = this.vertexMode, t.strictMode = this.strictMode, this.bounds ? (t.bounds = this.bounds, t.boundsPolygon = this.boundsPolygon, this.useV2Algorithm && (t.xy = this.xy, t.wh = this.wh)) : t.wh = this.wh, t.edges = this.edges ?? [], t.edgeNodes = this.edgeNodes ?? [], t;
  }
  /**
   * コンパイルされた設定を適用します（v3+フォーマット対応）
   *
   * バージョン3以上のコンパイル済みデータが渡された場合は restoreV3State() を
   * 使用してN頂点対応の復元を行います。それ以外は基底クラスの実装に委譲します。
   */
  setCompiled(t) {
    super.setCompiled(t), this.lastBoundaryDiagnostics = void 0;
  }
  /**
   * 幅と高さを設定します
   */
  setWh(t) {
    this.wh = t || [100, 100], this.xy = [0, 0], this.bounds = void 0, this.boundsPolygon = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 頂点モードを設定します
   */
  setVertexMode(t) {
    this.vertexMode = t, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 厳密性モードを設定します
   */
  setStrictMode(t) {
    this.strictMode = t, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 厳密なTINを計算します
   *
   * @param kinkLimit - forw / bakw それぞれで残す交差（kinks）の件数の上限
   *   （同じ位置の交差を 1 件に数えた件数）。届いた時点で数え上げをやめます
   */
  calculateStrictTin(t = Xn) {
    const n = this.tins.forw.features.map(
      (s) => Wn(s)
    );
    this.tins.bakw = St(n);
    const r = {};
    this.tins.forw.features.forEach((s, a) => {
      const l = this.tins.bakw.features[a];
      sr(r, { forw: s, bakw: l });
    });
    const o = (this.pointsSet?.forw.features ?? []).map(
      (s) => s.properties.target.index
    );
    Oo(
      this.tins,
      r,
      this.pointsSet?.edges || [],
      o
    );
    const i = ["forw", "bakw"].map((s) => {
      const a = this.tins[s].features.map(
        (l) => l.geometry.coordinates[0]
      );
      return rr(a, t);
    });
    i[0].length === 0 && i[1].length === 0 ? (this.strict_status = lt.STATUS_STRICT, delete this.kinks) : (this.strict_status = lt.STATUS_ERROR, this.kinks = {
      forw: St(i[0]),
      bakw: St(i[1])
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
    for (let o = 0; o < this.points.length; o++) {
      const i = this.points[o][0], s = this.points[o][1], a = re(i, s, o);
      t.forw.push(a), t.bakw.push(ie(a));
    }
    const n = [];
    let r = 0;
    this.edgeNodes = [], this.edges || (this.edges = []);
    for (let o = 0; o < this.edges.length; o++) {
      const i = this.edges[o][2], s = Object.assign([], this.edges[o][0]), a = Object.assign([], this.edges[o][1]);
      if (Po(i, this.points.length, o), s.length === 0 && a.length === 0) {
        n.push(i);
        continue;
      }
      s.unshift(this.points[i[0]][0]), s.push(this.points[i[1]][0]), a.unshift(this.points[i[0]][1]), a.push(this.points[i[1]][1]), Ui(s, a).map((l, f, h) => {
        this.edgeNodes[r] = [
          l[0],
          l[1]
        ];
        const c = re(
          l[0],
          l[1],
          `e${r}`
        );
        r++, t.forw.push(c), t.bakw.push(ie(c)), f === 0 ? n.push([i[0], t.forw.length - 1]) : n.push([
          t.forw.length - 2,
          t.forw.length - 1
        ]), f === h.length - 1 && n.push([t.forw.length - 1, i[1]]);
      });
    }
    return {
      forw: t.forw,
      bakw: t.bakw,
      edges: n
    };
  }
  /**
   * 入力データの検証と初期データの準備
   */
  validateAndPrepareInputs() {
    const t = this.xy[0] - 0.05 * this.wh[0], n = this.xy[0] + 1.05 * this.wh[0], r = this.xy[1] - 0.05 * this.wh[1], o = this.xy[1] + 1.05 * this.wh[1];
    if (this.bounds && !this.boundsPolygon) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
    const i = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((l, f) => l && (i ? Xe(f[0], i) : f[0][0] >= t && f[0][0] <= n && f[0][1] >= r && f[0][1] <= o), !0))
      throw "SOME POINTS OUTSIDE";
    let a = [];
    return this.wh && (a = [[t, r], [n, r], [t, o], [n, o]]), {
      pointsSet: this.generatePointsSet(),
      bbox: a,
      minx: t,
      maxx: n,
      miny: r,
      maxy: o
    };
  }
  /** 余白を加える前の GCP の外接矩形を求める。 */
  computeGcpBbox() {
    let t = 1 / 0, n = -1 / 0, r = 1 / 0, o = -1 / 0;
    for (const i of this.points) {
      const s = i[0][0], a = i[0][1];
      s < t && (t = s), s > n && (n = s), a < r && (r = a), a > o && (o = a);
    }
    return { minx: t, maxx: n, miny: r, maxy: o };
  }
  /**
   * TINネットワークを同期的に更新し、座標変換の準備を行います。
   * 重めの計算を伴うため、呼び出し側が非同期制御を行いたい場合は
   * {@link updateTinAsync} を利用してください。
   */
  updateTin() {
    this.lastBoundaryDiagnostics = void 0;
    let t = this.strictMode;
    t !== lt.MODE_STRICT && t !== lt.MODE_LOOSE && (t = lt.MODE_AUTO);
    const n = !this.useV2Algorithm;
    let r, o, i, s, a;
    if (n) {
      if (this.bounds) {
        const B = this.boundsPolygon;
        if (!B) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (P) => Xe(P[0], B)
        )) throw "SOME POINTS OUTSIDE";
      }
      r = this.generatePointsSet(), { minx: o, maxx: i, miny: s, maxy: a } = this.computeGcpBbox();
    } else {
      const B = this.validateAndPrepareInputs();
      r = B.pointsSet, o = B.minx, i = B.maxx, s = B.miny, a = B.maxy;
    }
    const l = {
      forw: St(r.forw),
      bakw: St(r.bakw)
    }, f = _e(
      l.forw,
      r.edges,
      "target"
    ), h = _e(
      l.bakw,
      r.edges,
      "target"
    );
    if (f.features.length === 0 || h.features.length === 0)
      throw "TOO LINEAR1";
    const c = Lr(l.forw), u = gn(l.forw);
    if (!u) throw "TOO LINEAR2";
    const p = {}, v = u.geometry.coordinates[0];
    let w;
    try {
      w = v.map((B) => ({
        forw: B,
        bakw: ne(Lt(B), f)
      })), w.forEach((B) => {
        p[`${B.forw[0]}:${B.forw[1]}`] = B;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const S = gn(l.bakw);
    if (!S) throw "TOO LINEAR2";
    const _ = S.geometry.coordinates[0];
    try {
      w = _.map((B) => ({
        bakw: B,
        forw: ne(Lt(B), h)
      })), w.forEach((B) => {
        p[`${B.forw[0]}:${B.forw[1]}`] = B;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    let m;
    if (n) {
      const B = c.geometry.coordinates, T = f.features.find(
        (P) => Xe(
          Lt(B),
          P
        )
      );
      if (T) {
        const P = T.geometry.coordinates[0], D = T.properties.a.geom, x = T.properties.b.geom, I = T.properties.c.geom;
        m = {
          forw: [
            (P[0][0] + P[1][0] + P[2][0]) / 3,
            (P[0][1] + P[1][1] + P[2][1]) / 3
          ],
          bakw: [
            (D[0] + x[0] + I[0]) / 3,
            (D[1] + x[1] + I[1]) / 3
          ]
        };
      } else
        m = {
          forw: B,
          bakw: ne(c, f)
        };
    } else
      m = {
        forw: c.geometry.coordinates,
        bakw: ne(c, f)
      };
    const b = re(m.forw, m.bakw, "c");
    this.centroid = {
      forw: b,
      bakw: ie(b)
    };
    const d = [
      ...this.points.map((B) => ({ forw: B[0], bakw: B[1] })),
      ...(this.edgeNodes ?? []).map((B) => ({ forw: B[0], bakw: B[1] }))
    ], y = {
      convexBuf: p,
      centroid: m,
      allGcps: d,
      minx: o,
      maxx: i,
      miny: s,
      maxy: a
    }, g = this.vertexMode === lt.VERTEX_BIRDEYE ? to : Zi, E = n ? $i(y, g, r, this.points.length) : void 0, O = E?.vertices ?? g(y, !1), A = {
      forw: [],
      bakw: []
    };
    for (let B = 0; B < O.length; B++) {
      const T = O[B].forw, P = O[B].bakw, D = re(T, P, `b${B}`), x = ie(D);
      r.forw.push(D), r.bakw.push(x), A.forw.push(D), A.bakw.push(x);
    }
    this.pointsSet = {
      forw: St(r.forw),
      bakw: St(r.bakw),
      edges: r.edges
    }, this.tins = {
      forw: Sn(
        E?.forw ?? _e(this.pointsSet.forw, r.edges, "target")
      )
    }, (t === lt.MODE_STRICT || t === lt.MODE_AUTO) && this.calculateStrictTin(
      t === lt.MODE_AUTO ? 1 : Xn
    ), (t === lt.MODE_LOOSE || t === lt.MODE_AUTO && this.strict_status === lt.STATUS_ERROR) && (this.tins.bakw = Sn(
      E?.bakw ?? _e(this.pointsSet.bakw, r.edges, "target")
    ), delete this.kinks, this.strict_status = lt.STATUS_LOOSE), this.vertices_params = {
      forw: On(A.forw, this.centroid.forw),
      bakw: On(A.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = E?.diagnostics;
  }
  /**
   * 非同期ラッパーを提供します。
   * 互換性のために Promise ベースの API を維持しますが、内部処理は同期的です。
   */
  async updateTinAsync() {
    this.updateTin();
  }
}
function Po(e, t, n) {
  const r = (o) => Number.isInteger(o) && o >= 0 && o < t;
  if (!Array.isArray(e) || !r(e[0]) || !r(e[1]))
    throw new Error(
      `Invalid edge at edges[${n}]: start/end ${JSON.stringify(e)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  lt as Tin,
  _e as constrainedTin,
  ie as counterPoint,
  re as createPoint,
  lt as default,
  Co as findIntersections,
  qn as format_version,
  sr as insertSearchIndex,
  On as vertexCalc
};

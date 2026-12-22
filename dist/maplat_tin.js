import { counterTri as me, worldFileToCrs as Js, Transform as Ln, validateWorldFile as yr, normalizeEdges as $n, transformArr as on, rotateVerticesTriangle as an } from "@maplat/transform";
function ke(n, t, e = {}) {
  const s = { type: "Feature" };
  return (e.id === 0 || e.id) && (s.id = e.id), e.bbox && (s.bbox = e.bbox), s.properties = t || {}, s.geometry = n, s;
}
function re(n, t, e = {}) {
  if (!n)
    throw new Error("coordinates is required");
  if (!Array.isArray(n))
    throw new Error("coordinates must be an Array");
  if (n.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Xn(n[0]) || !Xn(n[1]))
    throw new Error("coordinates must contain numbers");
  return ke({
    type: "Point",
    coordinates: n
  }, t, e);
}
function he(n, t, e = {}) {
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
  return ke({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function Vn(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return ke({
    type: "LineString",
    coordinates: n
  }, t, e);
}
function yt(n, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = n, e;
}
function Xn(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function xr(n) {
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
function kr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function In(n, t, e) {
  if (n !== null)
    for (var s, r, i, o, a, c, f, l = 0, u = 0, d, h = n.type, g = h === "FeatureCollection", p = h === "Feature", b = g ? n.features.length : 1, M = 0; M < b; M++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        n.features[M].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var x = 0; x < a; x++) {
        var k = 0, m = 0;
        if (o = d ? f.geometries[x] : f, o !== null) {
          c = o.coordinates;
          var w = o.type;
          switch (l = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  c,
                  u,
                  M,
                  k,
                  m
                ) === !1
              )
                return !1;
              u++, k++;
              break;
            case "LineString":
            case "MultiPoint":
              for (s = 0; s < c.length; s++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[s],
                    u,
                    M,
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
              for (s = 0; s < c.length; s++) {
                for (r = 0; r < c[s].length - l; r++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      c[s][r],
                      u,
                      M,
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
              for (s = 0; s < c.length; s++) {
                for (m = 0, r = 0; r < c[s].length; r++) {
                  for (i = 0; i < c[s][r].length - l; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[s][r][i],
                        u,
                        M,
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
              for (s = 0; s < o.geometries.length; s++)
                if (
                  // @ts-expect-error: Known type conflict
                  In(o.geometries[s], t, e) === !1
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
const St = 11102230246251565e-32, Z = 134217729, Qs = (3 + 8 * St) * St;
function bt(n, t, e, s, r) {
  let i, o, a, c, f = t[0], l = s[0], u = 0, d = 0;
  l > f == l > -f ? (i = f, f = t[++u]) : (i = l, l = s[++d]);
  let h = 0;
  if (u < n && d < e)
    for (l > f == l > -f ? (o = f + i, a = i - (o - f), f = t[++u]) : (o = l + i, a = i - (o - l), l = s[++d]), i = o, a !== 0 && (r[h++] = a); u < n && d < e; )
      l > f == l > -f ? (o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u]) : (o = i + l, c = o - i, a = i - (o - c) + (l - c), l = s[++d]), i = o, a !== 0 && (r[h++] = a);
  for (; u < n; )
    o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u], i = o, a !== 0 && (r[h++] = a);
  for (; d < e; )
    o = i + l, c = o - i, a = i - (o - c) + (l - c), l = s[++d], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Bt(n, t, e, s, r, i, o, a) {
  return bt(bt(n, t, e, s, o), o, r, i, a);
}
function j(n, t, e, s) {
  let r, i, o, a, c, f, l, u, d, h, g;
  l = Z * e, h = l - (l - e), g = e - h;
  let p = t[0];
  r = p * e, l = Z * p, u = l - (l - p), d = p - u, o = d * g - (r - u * h - d * h - u * g);
  let b = 0;
  o !== 0 && (s[b++] = o);
  for (let M = 1; M < n; M++)
    p = t[M], a = p * e, l = Z * p, u = l - (l - p), d = p - u, c = d * g - (a - u * h - d * h - u * g), i = r + c, f = i - r, o = r - (i - f) + (c - f), o !== 0 && (s[b++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[b++] = o);
  return (r !== 0 || b === 0) && (s[b++] = r), b;
}
function Zs(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function ft(n) {
  return new Float64Array(n);
}
const Mr = (3 + 16 * St) * St, Sr = (2 + 12 * St) * St, Er = (9 + 64 * St) * St * St, oe = ft(4), Un = ft(8), zn = ft(12), Yn = ft(16), Et = ft(4);
function _r(n, t, e, s, r, i, o) {
  let a, c, f, l, u, d, h, g, p, b, M, x, k, m, w, v, S, E;
  const y = n - r, I = e - r, N = t - i, B = s - i;
  m = y * B, d = Z * y, h = d - (d - y), g = y - h, d = Z * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = N * I, d = Z * N, h = d - (d - N), g = N - h, d = Z * I, p = d - (d - I), b = I - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, oe[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, oe[1] = k - (M + u) + (u - v), E = x + M, u = E - x, oe[2] = x - (E - u) + (M - u), oe[3] = E;
  let U = Zs(4, oe), _ = Sr * o;
  if (U >= _ || -U >= _ || (u = n - y, a = n - (y + u) + (u - r), u = e - I, f = e - (I + u) + (u - r), u = t - N, c = t - (N + u) + (u - i), u = s - B, l = s - (B + u) + (u - i), a === 0 && c === 0 && f === 0 && l === 0) || (_ = Er * o + Qs * Math.abs(U), U += y * l + B * a - (N * f + I * c), U >= _ || -U >= _)) return U;
  m = a * B, d = Z * a, h = d - (d - a), g = a - h, d = Z * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = c * I, d = Z * c, h = d - (d - c), g = c - h, d = Z * I, p = d - (d - I), b = I - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, Et[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, Et[1] = k - (M + u) + (u - v), E = x + M, u = E - x, Et[2] = x - (E - u) + (M - u), Et[3] = E;
  const O = bt(4, oe, 4, Et, Un);
  m = y * l, d = Z * y, h = d - (d - y), g = y - h, d = Z * l, p = d - (d - l), b = l - p, w = g * b - (m - h * p - g * p - h * b), v = N * f, d = Z * N, h = d - (d - N), g = N - h, d = Z * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, Et[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, Et[1] = k - (M + u) + (u - v), E = x + M, u = E - x, Et[2] = x - (E - u) + (M - u), Et[3] = E;
  const A = bt(O, Un, 4, Et, zn);
  m = a * l, d = Z * a, h = d - (d - a), g = a - h, d = Z * l, p = d - (d - l), b = l - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = Z * c, h = d - (d - c), g = c - h, d = Z * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, Et[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, Et[1] = k - (M + u) + (u - v), E = x + M, u = E - x, Et[2] = x - (E - u) + (M - u), Et[3] = E;
  const R = bt(A, zn, 4, Et, Yn);
  return Yn[R - 1];
}
function ct(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a, f = Math.abs(o + a);
  return Math.abs(c) >= Mr * f ? c : -_r(n, t, e, s, r, i, f);
}
const Ar = (10 + 96 * St) * St, Ir = (4 + 48 * St) * St, Tr = (44 + 576 * St) * St * St, qt = ft(4), jt = ft(4), Gt = ft(4), Dt = ft(4), Lt = ft(4), $t = ft(4), _t = ft(4), At = ft(4), cn = ft(8), fn = ft(8), ln = ft(8), un = ft(8), hn = ft(8), dn = ft(8), Ie = ft(8), Te = ft(8), Ne = ft(8), Zt = ft(4), te = ft(4), ee = ft(4), nt = ft(8), rt = ft(16), dt = ft(16), gt = ft(16), lt = ft(32), Wt = ft(32), wt = ft(48), Nt = ft(64);
let le = ft(1152), gn = ft(1152);
function vt(n, t, e) {
  n = bt(n, le, t, e, gn);
  const s = le;
  return le = gn, gn = s, n;
}
function Nr(n, t, e, s, r, i, o, a, c) {
  let f, l, u, d, h, g, p, b, M, x, k, m, w, v, S, E, y, I, N, B, U, _, O, A, R, C, D, T, F, V, L, z, X, Y, q;
  const W = n - o, K = e - o, tt = r - o, H = t - a, J = s - a, et = i - a;
  L = K * et, O = Z * K, A = O - (O - K), R = K - A, O = Z * et, C = O - (O - et), D = et - C, z = R * D - (L - A * C - R * C - A * D), X = tt * J, O = Z * tt, A = O - (O - tt), R = tt - A, O = Z * J, C = O - (O - J), D = J - C, Y = R * D - (X - A * C - R * C - A * D), T = z - Y, _ = z - T, qt[0] = z - (T + _) + (_ - Y), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V - X, _ = V - T, qt[1] = V - (T + _) + (_ - X), q = F + T, _ = q - F, qt[2] = F - (q - _) + (T - _), qt[3] = q, L = tt * H, O = Z * tt, A = O - (O - tt), R = tt - A, O = Z * H, C = O - (O - H), D = H - C, z = R * D - (L - A * C - R * C - A * D), X = W * et, O = Z * W, A = O - (O - W), R = W - A, O = Z * et, C = O - (O - et), D = et - C, Y = R * D - (X - A * C - R * C - A * D), T = z - Y, _ = z - T, jt[0] = z - (T + _) + (_ - Y), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V - X, _ = V - T, jt[1] = V - (T + _) + (_ - X), q = F + T, _ = q - F, jt[2] = F - (q - _) + (T - _), jt[3] = q, L = W * J, O = Z * W, A = O - (O - W), R = W - A, O = Z * J, C = O - (O - J), D = J - C, z = R * D - (L - A * C - R * C - A * D), X = K * H, O = Z * K, A = O - (O - K), R = K - A, O = Z * H, C = O - (O - H), D = H - C, Y = R * D - (X - A * C - R * C - A * D), T = z - Y, _ = z - T, Gt[0] = z - (T + _) + (_ - Y), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V - X, _ = V - T, Gt[1] = V - (T + _) + (_ - X), q = F + T, _ = q - F, Gt[2] = F - (q - _) + (T - _), Gt[3] = q, f = bt(
    bt(
      bt(
        j(j(4, qt, W, nt), nt, W, rt),
        rt,
        j(j(4, qt, H, nt), nt, H, dt),
        dt,
        lt
      ),
      lt,
      bt(
        j(j(4, jt, K, nt), nt, K, rt),
        rt,
        j(j(4, jt, J, nt), nt, J, dt),
        dt,
        Wt
      ),
      Wt,
      Nt
    ),
    Nt,
    bt(
      j(j(4, Gt, tt, nt), nt, tt, rt),
      rt,
      j(j(4, Gt, et, nt), nt, et, dt),
      dt,
      lt
    ),
    lt,
    le
  );
  let st = Zs(f, le), P = Ir * c;
  if (st >= P || -st >= P || (_ = n - W, l = n - (W + _) + (_ - o), _ = t - H, h = t - (H + _) + (_ - a), _ = e - K, u = e - (K + _) + (_ - o), _ = s - J, g = s - (J + _) + (_ - a), _ = r - tt, d = r - (tt + _) + (_ - o), _ = i - et, p = i - (et + _) + (_ - a), l === 0 && u === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (P = Tr * c + Qs * Math.abs(st), st += (W * W + H * H) * (K * p + et * u - (J * d + tt * g)) + 2 * (W * l + H * h) * (K * et - J * tt) + ((K * K + J * J) * (tt * h + H * d - (et * l + W * p)) + 2 * (K * u + J * g) * (tt * H - et * W)) + ((tt * tt + et * et) * (W * g + J * l - (H * u + K * h)) + 2 * (tt * d + et * p) * (W * J - H * K)), st >= P || -st >= P))
    return st;
  if ((u !== 0 || g !== 0 || d !== 0 || p !== 0) && (L = W * W, O = Z * W, A = O - (O - W), R = W - A, z = R * R - (L - A * A - (A + A) * R), X = H * H, O = Z * H, A = O - (O - H), R = H - A, Y = R * R - (X - A * A - (A + A) * R), T = z + Y, _ = T - z, Dt[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, Dt[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, Dt[2] = F - (q - _) + (T - _), Dt[3] = q), (d !== 0 || p !== 0 || l !== 0 || h !== 0) && (L = K * K, O = Z * K, A = O - (O - K), R = K - A, z = R * R - (L - A * A - (A + A) * R), X = J * J, O = Z * J, A = O - (O - J), R = J - A, Y = R * R - (X - A * A - (A + A) * R), T = z + Y, _ = T - z, Lt[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, Lt[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, Lt[2] = F - (q - _) + (T - _), Lt[3] = q), (l !== 0 || h !== 0 || u !== 0 || g !== 0) && (L = tt * tt, O = Z * tt, A = O - (O - tt), R = tt - A, z = R * R - (L - A * A - (A + A) * R), X = et * et, O = Z * et, A = O - (O - et), R = et - A, Y = R * R - (X - A * A - (A + A) * R), T = z + Y, _ = T - z, $t[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, $t[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, $t[2] = F - (q - _) + (T - _), $t[3] = q), l !== 0 && (b = j(4, qt, l, cn), f = vt(f, Bt(
    j(b, cn, 2 * W, rt),
    rt,
    j(j(4, $t, l, nt), nt, J, dt),
    dt,
    j(j(4, Lt, l, nt), nt, -et, gt),
    gt,
    lt,
    wt
  ), wt)), h !== 0 && (M = j(4, qt, h, fn), f = vt(f, Bt(
    j(M, fn, 2 * H, rt),
    rt,
    j(j(4, Lt, h, nt), nt, tt, dt),
    dt,
    j(j(4, $t, h, nt), nt, -K, gt),
    gt,
    lt,
    wt
  ), wt)), u !== 0 && (x = j(4, jt, u, ln), f = vt(f, Bt(
    j(x, ln, 2 * K, rt),
    rt,
    j(j(4, Dt, u, nt), nt, et, dt),
    dt,
    j(j(4, $t, u, nt), nt, -H, gt),
    gt,
    lt,
    wt
  ), wt)), g !== 0 && (k = j(4, jt, g, un), f = vt(f, Bt(
    j(k, un, 2 * J, rt),
    rt,
    j(j(4, $t, g, nt), nt, W, dt),
    dt,
    j(j(4, Dt, g, nt), nt, -tt, gt),
    gt,
    lt,
    wt
  ), wt)), d !== 0 && (m = j(4, Gt, d, hn), f = vt(f, Bt(
    j(m, hn, 2 * tt, rt),
    rt,
    j(j(4, Lt, d, nt), nt, H, dt),
    dt,
    j(j(4, Dt, d, nt), nt, -J, gt),
    gt,
    lt,
    wt
  ), wt)), p !== 0 && (w = j(4, Gt, p, dn), f = vt(f, Bt(
    j(w, dn, 2 * et, rt),
    rt,
    j(j(4, Dt, p, nt), nt, K, dt),
    dt,
    j(j(4, Lt, p, nt), nt, -W, gt),
    gt,
    lt,
    wt
  ), wt)), l !== 0 || h !== 0) {
    if (u !== 0 || g !== 0 || d !== 0 || p !== 0 ? (L = u * et, O = Z * u, A = O - (O - u), R = u - A, O = Z * et, C = O - (O - et), D = et - C, z = R * D - (L - A * C - R * C - A * D), X = K * p, O = Z * K, A = O - (O - K), R = K - A, O = Z * p, C = O - (O - p), D = p - C, Y = R * D - (X - A * C - R * C - A * D), T = z + Y, _ = T - z, _t[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, _t[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, _t[2] = F - (q - _) + (T - _), _t[3] = q, L = d * -J, O = Z * d, A = O - (O - d), R = d - A, O = Z * -J, C = O - (O - -J), D = -J - C, z = R * D - (L - A * C - R * C - A * D), X = tt * -g, O = Z * tt, A = O - (O - tt), R = tt - A, O = Z * -g, C = O - (O - -g), D = -g - C, Y = R * D - (X - A * C - R * C - A * D), T = z + Y, _ = T - z, At[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, At[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, At[2] = F - (q - _) + (T - _), At[3] = q, S = bt(4, _t, 4, At, Te), L = u * p, O = Z * u, A = O - (O - u), R = u - A, O = Z * p, C = O - (O - p), D = p - C, z = R * D - (L - A * C - R * C - A * D), X = d * g, O = Z * d, A = O - (O - d), R = d - A, O = Z * g, C = O - (O - g), D = g - C, Y = R * D - (X - A * C - R * C - A * D), T = z - Y, _ = z - T, te[0] = z - (T + _) + (_ - Y), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V - X, _ = V - T, te[1] = V - (T + _) + (_ - X), q = F + T, _ = q - F, te[2] = F - (q - _) + (T - _), te[3] = q, I = 4) : (Te[0] = 0, S = 1, te[0] = 0, I = 1), l !== 0) {
      const $ = j(S, Te, l, gt);
      f = vt(f, bt(
        j(b, cn, l, rt),
        rt,
        j($, gt, 2 * W, lt),
        lt,
        wt
      ), wt);
      const G = j(I, te, l, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * W, rt),
        rt,
        j(G, nt, l, dt),
        dt,
        j($, gt, l, lt),
        lt,
        Wt,
        Nt
      ), Nt), g !== 0 && (f = vt(f, j(j(4, $t, l, nt), nt, g, rt), rt)), p !== 0 && (f = vt(f, j(j(4, Lt, -l, nt), nt, p, rt), rt));
    }
    if (h !== 0) {
      const $ = j(S, Te, h, gt);
      f = vt(f, bt(
        j(M, fn, h, rt),
        rt,
        j($, gt, 2 * H, lt),
        lt,
        wt
      ), wt);
      const G = j(I, te, h, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * H, rt),
        rt,
        j(G, nt, h, dt),
        dt,
        j($, gt, h, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  if (u !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || l !== 0 || h !== 0 ? (L = d * H, O = Z * d, A = O - (O - d), R = d - A, O = Z * H, C = O - (O - H), D = H - C, z = R * D - (L - A * C - R * C - A * D), X = tt * h, O = Z * tt, A = O - (O - tt), R = tt - A, O = Z * h, C = O - (O - h), D = h - C, Y = R * D - (X - A * C - R * C - A * D), T = z + Y, _ = T - z, _t[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, _t[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, _t[2] = F - (q - _) + (T - _), _t[3] = q, B = -et, U = -p, L = l * B, O = Z * l, A = O - (O - l), R = l - A, O = Z * B, C = O - (O - B), D = B - C, z = R * D - (L - A * C - R * C - A * D), X = W * U, O = Z * W, A = O - (O - W), R = W - A, O = Z * U, C = O - (O - U), D = U - C, Y = R * D - (X - A * C - R * C - A * D), T = z + Y, _ = T - z, At[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, At[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, At[2] = F - (q - _) + (T - _), At[3] = q, E = bt(4, _t, 4, At, Ne), L = d * h, O = Z * d, A = O - (O - d), R = d - A, O = Z * h, C = O - (O - h), D = h - C, z = R * D - (L - A * C - R * C - A * D), X = l * p, O = Z * l, A = O - (O - l), R = l - A, O = Z * p, C = O - (O - p), D = p - C, Y = R * D - (X - A * C - R * C - A * D), T = z - Y, _ = z - T, ee[0] = z - (T + _) + (_ - Y), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V - X, _ = V - T, ee[1] = V - (T + _) + (_ - X), q = F + T, _ = q - F, ee[2] = F - (q - _) + (T - _), ee[3] = q, N = 4) : (Ne[0] = 0, E = 1, ee[0] = 0, N = 1), u !== 0) {
      const $ = j(E, Ne, u, gt);
      f = vt(f, bt(
        j(x, ln, u, rt),
        rt,
        j($, gt, 2 * K, lt),
        lt,
        wt
      ), wt);
      const G = j(N, ee, u, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * K, rt),
        rt,
        j(G, nt, u, dt),
        dt,
        j($, gt, u, lt),
        lt,
        Wt,
        Nt
      ), Nt), p !== 0 && (f = vt(f, j(j(4, Dt, u, nt), nt, p, rt), rt)), h !== 0 && (f = vt(f, j(j(4, $t, -u, nt), nt, h, rt), rt));
    }
    if (g !== 0) {
      const $ = j(E, Ne, g, gt);
      f = vt(f, bt(
        j(k, un, g, rt),
        rt,
        j($, gt, 2 * J, lt),
        lt,
        wt
      ), wt);
      const G = j(N, ee, g, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * J, rt),
        rt,
        j(G, nt, g, dt),
        dt,
        j($, gt, g, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  if (d !== 0 || p !== 0) {
    if (l !== 0 || h !== 0 || u !== 0 || g !== 0 ? (L = l * J, O = Z * l, A = O - (O - l), R = l - A, O = Z * J, C = O - (O - J), D = J - C, z = R * D - (L - A * C - R * C - A * D), X = W * g, O = Z * W, A = O - (O - W), R = W - A, O = Z * g, C = O - (O - g), D = g - C, Y = R * D - (X - A * C - R * C - A * D), T = z + Y, _ = T - z, _t[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, _t[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, _t[2] = F - (q - _) + (T - _), _t[3] = q, B = -H, U = -h, L = u * B, O = Z * u, A = O - (O - u), R = u - A, O = Z * B, C = O - (O - B), D = B - C, z = R * D - (L - A * C - R * C - A * D), X = K * U, O = Z * K, A = O - (O - K), R = K - A, O = Z * U, C = O - (O - U), D = U - C, Y = R * D - (X - A * C - R * C - A * D), T = z + Y, _ = T - z, At[0] = z - (T - _) + (Y - _), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V + X, _ = T - V, At[1] = V - (T - _) + (X - _), q = F + T, _ = q - F, At[2] = F - (q - _) + (T - _), At[3] = q, v = bt(4, _t, 4, At, Ie), L = l * g, O = Z * l, A = O - (O - l), R = l - A, O = Z * g, C = O - (O - g), D = g - C, z = R * D - (L - A * C - R * C - A * D), X = u * h, O = Z * u, A = O - (O - u), R = u - A, O = Z * h, C = O - (O - h), D = h - C, Y = R * D - (X - A * C - R * C - A * D), T = z - Y, _ = z - T, Zt[0] = z - (T + _) + (_ - Y), F = L + T, _ = F - L, V = L - (F - _) + (T - _), T = V - X, _ = V - T, Zt[1] = V - (T + _) + (_ - X), q = F + T, _ = q - F, Zt[2] = F - (q - _) + (T - _), Zt[3] = q, y = 4) : (Ie[0] = 0, v = 1, Zt[0] = 0, y = 1), d !== 0) {
      const $ = j(v, Ie, d, gt);
      f = vt(f, bt(
        j(m, hn, d, rt),
        rt,
        j($, gt, 2 * tt, lt),
        lt,
        wt
      ), wt);
      const G = j(y, Zt, d, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * tt, rt),
        rt,
        j(G, nt, d, dt),
        dt,
        j($, gt, d, lt),
        lt,
        Wt,
        Nt
      ), Nt), h !== 0 && (f = vt(f, j(j(4, Lt, d, nt), nt, h, rt), rt)), g !== 0 && (f = vt(f, j(j(4, Dt, -d, nt), nt, g, rt), rt));
    }
    if (p !== 0) {
      const $ = j(v, Ie, p, gt);
      f = vt(f, bt(
        j(w, dn, p, rt),
        rt,
        j($, gt, 2 * et, lt),
        lt,
        wt
      ), wt);
      const G = j(y, Zt, p, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * et, rt),
        rt,
        j(G, nt, p, dt),
        dt,
        j($, gt, p, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  return le[f - 1];
}
function Je(n, t, e, s, r, i, o, a) {
  const c = n - o, f = e - o, l = r - o, u = t - a, d = s - a, h = i - a, g = f * h, p = l * d, b = c * c + u * u, M = l * u, x = c * h, k = f * f + d * d, m = c * d, w = f * u, v = l * l + h * h, S = b * (g - p) + k * (M - x) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * b + (Math.abs(M) + Math.abs(x)) * k + (Math.abs(m) + Math.abs(w)) * v, y = Ar * E;
  return S > y || -S > y ? S : Nr(n, t, e, s, r, i, o, a, E);
}
function Or(n, t) {
  var e, s, r = 0, i, o, a, c, f, l, u, d = n[0], h = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], b = p.length - 1;
    if (l = p[0], l[0] !== p[b][0] && l[1] !== p[b][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = l[0] - d, a = l[1] - h, s; s < b; s++) {
      if (u = p[s + 1], c = u[0] - d, f = u[1] - h, a === 0 && f === 0) {
        if (c <= 0 && o >= 0 || o <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (i = ct(o, c, a, f, 0, 0), i === 0)
          return 0;
        (i > 0 && f > 0 && a <= 0 || i < 0 && f <= 0 && a > 0) && r++;
      }
      l = u, a = f, o = c;
    }
  }
  return r % 2 !== 0;
}
function pn(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = xr(n), r = kr(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && Fr(s, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Or(s, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Fr(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Tn {
  constructor(t = [], e = Br) {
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
function Br(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const Rr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tn
}, Symbol.toStringTag, { value: "Module" })), Yt = 11102230246251565e-32, Mt = 134217729, Pr = (3 + 8 * Yt) * Yt;
function mn(n, t, e, s, r) {
  let i, o, a, c, f = t[0], l = s[0], u = 0, d = 0;
  l > f == l > -f ? (i = f, f = t[++u]) : (i = l, l = s[++d]);
  let h = 0;
  if (u < n && d < e)
    for (l > f == l > -f ? (o = f + i, a = i - (o - f), f = t[++u]) : (o = l + i, a = i - (o - l), l = s[++d]), i = o, a !== 0 && (r[h++] = a); u < n && d < e; )
      l > f == l > -f ? (o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u]) : (o = i + l, c = o - i, a = i - (o - c) + (l - c), l = s[++d]), i = o, a !== 0 && (r[h++] = a);
  for (; u < n; )
    o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u], i = o, a !== 0 && (r[h++] = a);
  for (; d < e; )
    o = i + l, c = o - i, a = i - (o - c) + (l - c), l = s[++d], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Cr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Ae(n) {
  return new Float64Array(n);
}
const Dr = (3 + 16 * Yt) * Yt, Lr = (2 + 12 * Yt) * Yt, $r = (9 + 64 * Yt) * Yt * Yt, ae = Ae(4), qn = Ae(8), jn = Ae(12), Gn = Ae(16), It = Ae(4);
function Vr(n, t, e, s, r, i, o) {
  let a, c, f, l, u, d, h, g, p, b, M, x, k, m, w, v, S, E;
  const y = n - r, I = e - r, N = t - i, B = s - i;
  m = y * B, d = Mt * y, h = d - (d - y), g = y - h, d = Mt * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = N * I, d = Mt * N, h = d - (d - N), g = N - h, d = Mt * I, p = d - (d - I), b = I - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, ae[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, ae[1] = k - (M + u) + (u - v), E = x + M, u = E - x, ae[2] = x - (E - u) + (M - u), ae[3] = E;
  let U = Cr(4, ae), _ = Lr * o;
  if (U >= _ || -U >= _ || (u = n - y, a = n - (y + u) + (u - r), u = e - I, f = e - (I + u) + (u - r), u = t - N, c = t - (N + u) + (u - i), u = s - B, l = s - (B + u) + (u - i), a === 0 && c === 0 && f === 0 && l === 0) || (_ = $r * o + Pr * Math.abs(U), U += y * l + B * a - (N * f + I * c), U >= _ || -U >= _)) return U;
  m = a * B, d = Mt * a, h = d - (d - a), g = a - h, d = Mt * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = c * I, d = Mt * c, h = d - (d - c), g = c - h, d = Mt * I, p = d - (d - I), b = I - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, It[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, It[1] = k - (M + u) + (u - v), E = x + M, u = E - x, It[2] = x - (E - u) + (M - u), It[3] = E;
  const O = mn(4, ae, 4, It, qn);
  m = y * l, d = Mt * y, h = d - (d - y), g = y - h, d = Mt * l, p = d - (d - l), b = l - p, w = g * b - (m - h * p - g * p - h * b), v = N * f, d = Mt * N, h = d - (d - N), g = N - h, d = Mt * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, It[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, It[1] = k - (M + u) + (u - v), E = x + M, u = E - x, It[2] = x - (E - u) + (M - u), It[3] = E;
  const A = mn(O, qn, 4, It, jn);
  m = a * l, d = Mt * a, h = d - (d - a), g = a - h, d = Mt * l, p = d - (d - l), b = l - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = Mt * c, h = d - (d - c), g = c - h, d = Mt * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, u = w - M, It[0] = w - (M + u) + (u - S), x = m + M, u = x - m, k = m - (x - u) + (M - u), M = k - v, u = k - M, It[1] = k - (M + u) + (u - v), E = x + M, u = E - x, It[2] = x - (E - u) + (M - u), It[3] = E;
  const R = mn(A, jn, 4, It, Gn);
  return Gn[R - 1];
}
function Wn(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return c;
  const f = Math.abs(o + a);
  return Math.abs(c) >= Dr * f ? c : -Vr(n, t, e, s, r, i, f);
}
function Xr(n, t) {
  const e = new Tn([], tr);
  return zr(n, e), Yr(e, t);
}
function tr(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function Ur(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function zr(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      Kn(e[s], t);
  } else
    Kn(n, t);
}
var Oe = 0, Fe = 0, Be = 0;
function Kn(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let i = 0; i < s[r].length; i++) {
      let o = s[r][i][0], a = null;
      Fe = Fe + 1;
      for (let c = 0; c < s[r][i].length - 1; c++) {
        a = s[r][i][c + 1];
        const f = new Hn(o, Oe, Fe, Be), l = new Hn(a, Oe, Fe, Be + 1);
        f.otherEvent = l, l.otherEvent = f, tr(f, l) > 0 ? (l.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(f), t.push(l), o = a, Be = Be + 1;
      }
    }
  Oe = Oe + 1;
}
var Hn = class {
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
function Yr(n, t = !1) {
  const e = [], s = new Tn([], Ur);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const i = new qr(r);
      for (let o = 0; o < s.data.length; o++) {
        const a = s.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = jr(i, a);
        c !== !1 && e.push(c);
      }
      s.push(i);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var qr = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function jr(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, i = n.rightSweepEvent.p.y, o = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, l = Wn(e, s, r, i, o, a), u = Wn(e, s, r, i, c, f);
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
  const d = (f - a) * (r - e) - (c - o) * (i - s), h = (c - o) * (s - a) - (f - a) * (e - o), g = (r - e) * (s - a) - (i - s) * (e - o);
  if (d === 0)
    return !1;
  const p = h / d, b = g / d;
  if (p >= 0 && p <= 1 && b >= 0 && b <= 1) {
    const M = e + p * (r - e), x = s + p * (i - s);
    return [M, x];
  }
  return !1;
}
function Gr(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(ke(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(ke(t));
  const o = Xr(
    yt(i),
    r
  );
  let a = [];
  if (s) {
    const c = {};
    o.forEach((f) => {
      const l = f.join(",");
      c[l] || (c[l] = !0, a.push(f));
    });
  } else
    a = o;
  return yt(a.map((c) => re(c)));
}
function Wr(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Kr(n) {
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
function Hr(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return In(
    n,
    function(i) {
      e += i[0], s += i[1], r++;
    },
    !0
  ), re([e / r, s / r], t.properties);
}
var Re = { exports: {} }, Xe = { exports: {} }, Jr = Xe.exports, Jn;
function Qr() {
  return Jn || (Jn = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(Jr, function() {
      function e(x, k, m, w, v) {
        (function S(E, y, I, N, B) {
          for (; N > I; ) {
            if (N - I > 600) {
              var U = N - I + 1, _ = y - I + 1, O = Math.log(U), A = 0.5 * Math.exp(2 * O / 3), R = 0.5 * Math.sqrt(O * A * (U - A) / U) * (_ - U / 2 < 0 ? -1 : 1), C = Math.max(I, Math.floor(y - _ * A / U + R)), D = Math.min(N, Math.floor(y + (U - _) * A / U + R));
              S(E, y, C, D, B);
            }
            var T = E[y], F = I, V = N;
            for (s(E, I, y), B(E[N], T) > 0 && s(E, I, N); F < V; ) {
              for (s(E, F, V), F++, V--; B(E[F], T) < 0; ) F++;
              for (; B(E[V], T) > 0; ) V--;
            }
            B(E[I], T) === 0 ? s(E, I, V) : s(E, ++V, N), V <= y && (I = V + 1), y <= V && (N = V - 1);
          }
        })(x, k, m || 0, w || x.length - 1, v || r);
      }
      function s(x, k, m) {
        var w = x[k];
        x[k] = x[m], x[m] = w;
      }
      function r(x, k) {
        return x < k ? -1 : x > k ? 1 : 0;
      }
      var i = function(x) {
        x === void 0 && (x = 9), this._maxEntries = Math.max(4, x), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function o(x, k, m) {
        if (!m) return k.indexOf(x);
        for (var w = 0; w < k.length; w++) if (m(x, k[w])) return w;
        return -1;
      }
      function a(x, k) {
        c(x, 0, x.children.length, k, x);
      }
      function c(x, k, m, w, v) {
        v || (v = b(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var S = k; S < m; S++) {
          var E = x.children[S];
          f(v, x.leaf ? w(E) : E);
        }
        return v;
      }
      function f(x, k) {
        return x.minX = Math.min(x.minX, k.minX), x.minY = Math.min(x.minY, k.minY), x.maxX = Math.max(x.maxX, k.maxX), x.maxY = Math.max(x.maxY, k.maxY), x;
      }
      function l(x, k) {
        return x.minX - k.minX;
      }
      function u(x, k) {
        return x.minY - k.minY;
      }
      function d(x) {
        return (x.maxX - x.minX) * (x.maxY - x.minY);
      }
      function h(x) {
        return x.maxX - x.minX + (x.maxY - x.minY);
      }
      function g(x, k) {
        return x.minX <= k.minX && x.minY <= k.minY && k.maxX <= x.maxX && k.maxY <= x.maxY;
      }
      function p(x, k) {
        return k.minX <= x.maxX && k.minY <= x.maxY && k.maxX >= x.minX && k.maxY >= x.minY;
      }
      function b(x) {
        return { children: x, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function M(x, k, m, w, v) {
        for (var S = [k, m]; S.length; ) if (!((m = S.pop()) - (k = S.pop()) <= w)) {
          var E = k + Math.ceil((m - k) / w / 2) * w;
          e(x, E, k, m, v), S.push(k, E, E, m);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(x) {
        var k = this.data, m = [];
        if (!p(x, k)) return m;
        for (var w = this.toBBox, v = []; k; ) {
          for (var S = 0; S < k.children.length; S++) {
            var E = k.children[S], y = k.leaf ? w(E) : E;
            p(x, y) && (k.leaf ? m.push(E) : g(x, y) ? this._all(E, m) : v.push(E));
          }
          k = v.pop();
        }
        return m;
      }, i.prototype.collides = function(x) {
        var k = this.data;
        if (!p(x, k)) return !1;
        for (var m = []; k; ) {
          for (var w = 0; w < k.children.length; w++) {
            var v = k.children[w], S = k.leaf ? this.toBBox(v) : v;
            if (p(x, S)) {
              if (k.leaf || g(x, S)) return !0;
              m.push(v);
            }
          }
          k = m.pop();
        }
        return !1;
      }, i.prototype.load = function(x) {
        if (!x || !x.length) return this;
        if (x.length < this._minEntries) {
          for (var k = 0; k < x.length; k++) this.insert(x[k]);
          return this;
        }
        var m = this._build(x.slice(), 0, x.length - 1, 0);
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
      }, i.prototype.insert = function(x) {
        return x && this._insert(x, this.data.height - 1), this;
      }, i.prototype.clear = function() {
        return this.data = b([]), this;
      }, i.prototype.remove = function(x, k) {
        if (!x) return this;
        for (var m, w, v, S = this.data, E = this.toBBox(x), y = [], I = []; S || y.length; ) {
          if (S || (S = y.pop(), w = y[y.length - 1], m = I.pop(), v = !0), S.leaf) {
            var N = o(x, S.children, k);
            if (N !== -1) return S.children.splice(N, 1), y.push(S), this._condense(y), this;
          }
          v || S.leaf || !g(S, E) ? w ? (m++, S = w.children[m], v = !1) : S = null : (y.push(S), I.push(m), m = 0, w = S, S = S.children[0]);
        }
        return this;
      }, i.prototype.toBBox = function(x) {
        return x;
      }, i.prototype.compareMinX = function(x, k) {
        return x.minX - k.minX;
      }, i.prototype.compareMinY = function(x, k) {
        return x.minY - k.minY;
      }, i.prototype.toJSON = function() {
        return this.data;
      }, i.prototype.fromJSON = function(x) {
        return this.data = x, this;
      }, i.prototype._all = function(x, k) {
        for (var m = []; x; ) x.leaf ? k.push.apply(k, x.children) : m.push.apply(m, x.children), x = m.pop();
        return k;
      }, i.prototype._build = function(x, k, m, w) {
        var v, S = m - k + 1, E = this._maxEntries;
        if (S <= E) return a(v = b(x.slice(k, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(S) / Math.log(E)), E = Math.ceil(S / Math.pow(E, w - 1))), (v = b([])).leaf = !1, v.height = w;
        var y = Math.ceil(S / E), I = y * Math.ceil(Math.sqrt(E));
        M(x, k, m, I, this.compareMinX);
        for (var N = k; N <= m; N += I) {
          var B = Math.min(N + I - 1, m);
          M(x, N, B, y, this.compareMinY);
          for (var U = N; U <= B; U += y) {
            var _ = Math.min(U + y - 1, B);
            v.children.push(this._build(x, U, _, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(x, k, m, w) {
        for (; w.push(k), !k.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, S = 1 / 0, E = void 0, y = 0; y < k.children.length; y++) {
            var I = k.children[y], N = d(I), B = (U = x, _ = I, (Math.max(_.maxX, U.maxX) - Math.min(_.minX, U.minX)) * (Math.max(_.maxY, U.maxY) - Math.min(_.minY, U.minY)) - N);
            B < S ? (S = B, v = N < v ? N : v, E = I) : B === S && N < v && (v = N, E = I);
          }
          k = E || k.children[0];
        }
        var U, _;
        return k;
      }, i.prototype._insert = function(x, k, m) {
        var w = m ? x : this.toBBox(x), v = [], S = this._chooseSubtree(w, this.data, k, v);
        for (S.children.push(x), f(S, w); k >= 0 && v[k].children.length > this._maxEntries; ) this._split(v, k), k--;
        this._adjustParentBBoxes(w, v, k);
      }, i.prototype._split = function(x, k) {
        var m = x[k], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var S = this._chooseSplitIndex(m, v, w), E = b(m.children.splice(S, m.children.length - S));
        E.height = m.height, E.leaf = m.leaf, a(m, this.toBBox), a(E, this.toBBox), k ? x[k - 1].children.push(E) : this._splitRoot(m, E);
      }, i.prototype._splitRoot = function(x, k) {
        this.data = b([x, k]), this.data.height = x.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(x, k, m) {
        for (var w, v, S, E, y, I, N, B = 1 / 0, U = 1 / 0, _ = k; _ <= m - k; _++) {
          var O = c(x, 0, _, this.toBBox), A = c(x, _, m, this.toBBox), R = (v = O, S = A, E = void 0, y = void 0, I = void 0, N = void 0, E = Math.max(v.minX, S.minX), y = Math.max(v.minY, S.minY), I = Math.min(v.maxX, S.maxX), N = Math.min(v.maxY, S.maxY), Math.max(0, I - E) * Math.max(0, N - y)), C = d(O) + d(A);
          R < B ? (B = R, w = _, U = C < U ? C : U) : R === B && C < U && (U = C, w = _);
        }
        return w || m - k;
      }, i.prototype._chooseSplitAxis = function(x, k, m) {
        var w = x.leaf ? this.compareMinX : l, v = x.leaf ? this.compareMinY : u;
        this._allDistMargin(x, k, m, w) < this._allDistMargin(x, k, m, v) && x.children.sort(w);
      }, i.prototype._allDistMargin = function(x, k, m, w) {
        x.children.sort(w);
        for (var v = this.toBBox, S = c(x, 0, k, v), E = c(x, m - k, m, v), y = h(S) + h(E), I = k; I < m - k; I++) {
          var N = x.children[I];
          f(S, x.leaf ? v(N) : N), y += h(S);
        }
        for (var B = m - k - 1; B >= k; B--) {
          var U = x.children[B];
          f(E, x.leaf ? v(U) : U), y += h(E);
        }
        return y;
      }, i.prototype._adjustParentBBoxes = function(x, k, m) {
        for (var w = m; w >= 0; w--) f(k[w], x);
      }, i.prototype._condense = function(x) {
        for (var k = x.length - 1, m = void 0; k >= 0; k--) x[k].children.length === 0 ? k > 0 ? (m = x[k - 1].children).splice(m.indexOf(x[k]), 1) : this.clear() : a(x[k], this.toBBox);
      }, i;
    });
  })(Xe)), Xe.exports;
}
const Zr = /* @__PURE__ */ Kr(Rr);
var ge = { exports: {} }, wn, Qn;
function ti() {
  return Qn || (Qn = 1, wn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = (r - s) / 2, f = 0, l = c - 1; f < c; l = f++) {
      var u = e[s + f * 2 + 0], d = e[s + f * 2 + 1], h = e[s + l * 2 + 0], g = e[s + l * 2 + 1], p = d > o != g > o && i < (h - u) * (o - d) / (g - d) + u;
      p && (a = !a);
    }
    return a;
  }), wn;
}
var vn, Zn;
function ei() {
  return Zn || (Zn = 1, vn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = r - s, f = 0, l = c - 1; f < c; l = f++) {
      var u = e[f + s][0], d = e[f + s][1], h = e[l + s][0], g = e[l + s][1], p = d > o != g > o && i < (h - u) * (o - d) / (g - d) + u;
      p && (a = !a);
    }
    return a;
  }), vn;
}
var ts;
function ni() {
  if (ts) return ge.exports;
  ts = 1;
  var n = ti(), t = ei();
  return ge.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, ge.exports.nested = t, ge.exports.flat = n, ge.exports;
}
var we = { exports: {} }, si = we.exports, es;
function ri() {
  return es || (es = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(si, function(e) {
      const r = 33306690738754706e-32;
      function i(p, b, M, x, k) {
        let m, w, v, S, E = b[0], y = x[0], I = 0, N = 0;
        y > E == y > -E ? (m = E, E = b[++I]) : (m = y, y = x[++N]);
        let B = 0;
        if (I < p && N < M) for (y > E == y > -E ? (v = m - ((w = E + m) - E), E = b[++I]) : (v = m - ((w = y + m) - y), y = x[++N]), m = w, v !== 0 && (k[B++] = v); I < p && N < M; ) y > E == y > -E ? (v = m - ((w = m + E) - (S = w - m)) + (E - S), E = b[++I]) : (v = m - ((w = m + y) - (S = w - m)) + (y - S), y = x[++N]), m = w, v !== 0 && (k[B++] = v);
        for (; I < p; ) v = m - ((w = m + E) - (S = w - m)) + (E - S), E = b[++I], m = w, v !== 0 && (k[B++] = v);
        for (; N < M; ) v = m - ((w = m + y) - (S = w - m)) + (y - S), y = x[++N], m = w, v !== 0 && (k[B++] = v);
        return m === 0 && B !== 0 || (k[B++] = m), B;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, l = o(4), u = o(8), d = o(12), h = o(16), g = o(4);
      e.orient2d = function(p, b, M, x, k, m) {
        const w = (b - m) * (M - k), v = (p - k) * (x - m), S = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return S;
        const E = Math.abs(w + v);
        return Math.abs(S) >= a * E ? S : -(function(y, I, N, B, U, _, O) {
          let A, R, C, D, T, F, V, L, z, X, Y, q, W, K, tt, H, J, et;
          const st = y - U, P = N - U, $ = I - _, G = B - _;
          T = (tt = (L = st - (V = (F = 134217729 * st) - (F - st))) * (X = G - (z = (F = 134217729 * G) - (F - G))) - ((K = st * G) - V * z - L * z - V * X)) - (Y = tt - (J = (L = $ - (V = (F = 134217729 * $) - (F - $))) * (X = P - (z = (F = 134217729 * P) - (F - P))) - ((H = $ * P) - V * z - L * z - V * X))), l[0] = tt - (Y + T) + (T - J), T = (W = K - ((q = K + Y) - (T = q - K)) + (Y - T)) - (Y = W - H), l[1] = W - (Y + T) + (T - H), T = (et = q + Y) - q, l[2] = q - (et - T) + (Y - T), l[3] = et;
          let Q = (function(Qt, Cn) {
            let Dn = Cn[0];
            for (let rn = 1; rn < Qt; rn++) Dn += Cn[rn];
            return Dn;
          })(4, l), it = c * O;
          if (Q >= it || -Q >= it || (A = y - (st + (T = y - st)) + (T - U), C = N - (P + (T = N - P)) + (T - U), R = I - ($ + (T = I - $)) + (T - _), D = B - (G + (T = B - G)) + (T - _), A === 0 && R === 0 && C === 0 && D === 0) || (it = f * O + r * Math.abs(Q), (Q += st * D + G * A - ($ * C + P * R)) >= it || -Q >= it)) return Q;
          T = (tt = (L = A - (V = (F = 134217729 * A) - (F - A))) * (X = G - (z = (F = 134217729 * G) - (F - G))) - ((K = A * G) - V * z - L * z - V * X)) - (Y = tt - (J = (L = R - (V = (F = 134217729 * R) - (F - R))) * (X = P - (z = (F = 134217729 * P) - (F - P))) - ((H = R * P) - V * z - L * z - V * X))), g[0] = tt - (Y + T) + (T - J), T = (W = K - ((q = K + Y) - (T = q - K)) + (Y - T)) - (Y = W - H), g[1] = W - (Y + T) + (T - H), T = (et = q + Y) - q, g[2] = q - (et - T) + (Y - T), g[3] = et;
          const ht = i(4, l, 4, g, u);
          T = (tt = (L = st - (V = (F = 134217729 * st) - (F - st))) * (X = D - (z = (F = 134217729 * D) - (F - D))) - ((K = st * D) - V * z - L * z - V * X)) - (Y = tt - (J = (L = $ - (V = (F = 134217729 * $) - (F - $))) * (X = C - (z = (F = 134217729 * C) - (F - C))) - ((H = $ * C) - V * z - L * z - V * X))), g[0] = tt - (Y + T) + (T - J), T = (W = K - ((q = K + Y) - (T = q - K)) + (Y - T)) - (Y = W - H), g[1] = W - (Y + T) + (T - H), T = (et = q + Y) - q, g[2] = q - (et - T) + (Y - T), g[3] = et;
          const kt = i(ht, u, 4, g, d);
          T = (tt = (L = A - (V = (F = 134217729 * A) - (F - A))) * (X = D - (z = (F = 134217729 * D) - (F - D))) - ((K = A * D) - V * z - L * z - V * X)) - (Y = tt - (J = (L = R - (V = (F = 134217729 * R) - (F - R))) * (X = C - (z = (F = 134217729 * C) - (F - C))) - ((H = R * C) - V * z - L * z - V * X))), g[0] = tt - (Y + T) + (T - J), T = (W = K - ((q = K + Y) - (T = q - K)) + (Y - T)) - (Y = W - H), g[1] = W - (Y + T) + (T - H), T = (et = q + Y) - q, g[2] = q - (et - T) + (Y - T), g[3] = et;
          const Ct = i(kt, d, 4, g, h);
          return h[Ct - 1];
        })(p, b, M, x, k, m, E);
      }, e.orient2dfast = function(p, b, M, x, k, m) {
        return (b - m) * (M - k) - (p - k) * (x - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(we, we.exports)), we.exports;
}
var ns;
function ii() {
  if (ns) return Re.exports;
  ns = 1;
  var n = Qr(), t = Zr, e = ni(), s = ri().orient2d;
  t.default && (t = t.default), Re.exports = r, Re.exports.default = r;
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
    for (var y = [], I = 0, N; I < S.length; I++) {
      var B = S[I];
      E.remove(B), N = g(B, N), y.push(N);
    }
    var U = new n(16);
    for (I = 0; I < y.length; I++) U.insert(d(y[I]));
    for (var _ = w * w, O = v * v; y.length; ) {
      var A = y.shift(), R = A.p, C = A.next.p, D = p(R, C);
      if (!(D < O)) {
        var T = D / _;
        B = i(E, A.prev.p, R, C, A.next.next.p, T, U), B && Math.min(p(B, R), p(B, C)) <= T && (y.push(A), y.push(g(B, A)), E.remove(B), U.remove(A), U.insert(d(A)), U.insert(d(A.next)));
      }
    }
    A = N;
    var F = [];
    do
      F.push(A.p), A = A.next;
    while (A !== N);
    return F.push(A.p), F;
  }
  function i(m, w, v, S, E, y, I) {
    for (var N = new t([], o), B = m.data; B; ) {
      for (var U = 0; U < B.children.length; U++) {
        var _ = B.children[U], O = B.leaf ? b(_, v, S) : a(v, S, _);
        O > y || N.push({
          node: _,
          dist: O
        });
      }
      for (; N.length && !N.peek().node.children; ) {
        var A = N.pop(), R = A.node, C = b(R, w, v), D = b(R, S, E);
        if (A.dist < C && A.dist < D && f(v, R, I) && f(S, R, I)) return R;
      }
      B = N.pop(), B && (B = B.node);
    }
    return null;
  }
  function o(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (c(m, v) || c(w, v)) return 0;
    var S = M(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (S === 0) return 0;
    var E = M(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var y = M(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (y === 0) return 0;
    var I = M(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return I === 0 ? 0 : Math.min(S, E, y, I);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var S = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), y = Math.max(m[0], w[0]), I = Math.max(m[1], w[1]), N = v.search({ minX: S, minY: E, maxX: y, maxY: I }), B = 0; B < N.length; B++)
      if (u(N[B].p, N[B].next.p, m, w)) return !1;
    return !0;
  }
  function l(m, w, v) {
    return s(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function u(m, w, v, S) {
    return m !== S && w !== v && l(m, w, v) > 0 != l(m, w, S) > 0 && l(v, S, m) > 0 != l(v, S, w) > 0;
  }
  function d(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function h(m) {
    for (var w = m[0], v = m[0], S = m[0], E = m[0], y = 0; y < m.length; y++) {
      var I = m[y];
      I[0] < w[0] && (w = I), I[0] > S[0] && (S = I), I[1] < v[1] && (v = I), I[1] > E[1] && (E = I);
    }
    var N = [w, v, S, E], B = N.slice();
    for (y = 0; y < m.length; y++)
      e(m[y], N) || B.push(m[y]);
    return k(B);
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
  function b(m, w, v) {
    var S = w[0], E = w[1], y = v[0] - S, I = v[1] - E;
    if (y !== 0 || I !== 0) {
      var N = ((m[0] - S) * y + (m[1] - E) * I) / (y * y + I * I);
      N > 1 ? (S = v[0], E = v[1]) : N > 0 && (S += y * N, E += I * N);
    }
    return y = m[0] - S, I = m[1] - E, y * y + I * I;
  }
  function M(m, w, v, S, E, y, I, N) {
    var B = v - m, U = S - w, _ = I - E, O = N - y, A = m - E, R = w - y, C = B * B + U * U, D = B * _ + U * O, T = _ * _ + O * O, F = B * A + U * R, V = _ * A + O * R, L = C * T - D * D, z, X, Y, q, W = L, K = L;
    L === 0 ? (X = 0, W = 1, q = V, K = T) : (X = D * V - T * F, q = C * V - D * F, X < 0 ? (X = 0, q = V, K = T) : X > W && (X = W, q = V + D, K = T)), q < 0 ? (q = 0, -F < 0 ? X = 0 : -F > C ? X = W : (X = -F, W = C)) : q > K && (q = K, -F + D < 0 ? X = 0 : -F + D > C ? X = W : (X = -F + D, W = C)), z = X === 0 ? 0 : X / W, Y = q === 0 ? 0 : q / K;
    var tt = (1 - z) * m + z * v, H = (1 - z) * w + z * S, J = (1 - Y) * E + Y * I, et = (1 - Y) * y + Y * N, st = J - tt, P = et - H;
    return st * st + P * P;
  }
  function x(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function k(m) {
    m.sort(x);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && l(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var S = [], E = m.length - 1; E >= 0; E--) {
      for (; S.length >= 2 && l(S[S.length - 2], S[S.length - 1], m[E]) <= 0; )
        S.pop();
      S.push(m[E]);
    }
    return S.pop(), w.pop(), w.concat(S);
  }
  return Re.exports;
}
var oi = ii();
const ai = /* @__PURE__ */ Wr(oi);
function ss(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (In(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = ai(e, t.concavity);
  return s.length > 3 ? he([s], t.properties) : null;
}
const rs = Math.pow(2, -52), Pe = new Uint32Array(512);
class Qe {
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
  static from(t, e = hi, s = di) {
    const r = t.length, i = new Float64Array(r * 2);
    for (let o = 0; o < r; o++) {
      const a = t[o];
      i[2 * o] = e(a), i[2 * o + 1] = s(a);
    }
    return new Qe(i);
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
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, l = -1 / 0;
    for (let y = 0; y < o; y++) {
      const I = t[2 * y], N = t[2 * y + 1];
      I < a && (a = I), N < c && (c = N), I > f && (f = I), N > l && (l = N), this._ids[y] = y;
    }
    const u = (a + f) / 2, d = (c + l) / 2;
    let h = 0, g = 0, p = 0;
    for (let y = 0, I = 1 / 0; y < o; y++) {
      const N = bn(u, d, t[2 * y], t[2 * y + 1]);
      N < I && (h = y, I = N);
    }
    const b = t[2 * h], M = t[2 * h + 1];
    for (let y = 0, I = 1 / 0; y < o; y++) {
      if (y === h) continue;
      const N = bn(b, M, t[2 * y], t[2 * y + 1]);
      N < I && N > 0 && (g = y, I = N);
    }
    let x = t[2 * g], k = t[2 * g + 1], m = 1 / 0;
    for (let y = 0; y < o; y++) {
      if (y === h || y === g) continue;
      const I = li(b, M, x, k, t[2 * y], t[2 * y + 1]);
      I < m && (p = y, m = I);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let N = 0; N < o; N++)
        this._dists[N] = t[2 * N] - t[0] || t[2 * N + 1] - t[1];
      ce(this._ids, this._dists, 0, o - 1);
      const y = new Uint32Array(o);
      let I = 0;
      for (let N = 0, B = -1 / 0; N < o; N++) {
        const U = this._ids[N], _ = this._dists[U];
        _ > B && (y[I++] = U, B = _);
      }
      this.hull = y.subarray(0, I), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(b, M, x, k, w, v) < 0) {
      const y = g, I = x, N = k;
      g = p, x = w, k = v, p = y, w = I, v = N;
    }
    const S = ui(b, M, x, k, w, v);
    this._cx = S.x, this._cy = S.y;
    for (let y = 0; y < o; y++)
      this._dists[y] = bn(t[2 * y], t[2 * y + 1], S.x, S.y);
    ce(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let E = 3;
    s[h] = e[p] = g, s[g] = e[h] = p, s[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(b, M)] = h, i[this._hashKey(x, k)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let y = 0, I = 0, N = 0; y < this._ids.length; y++) {
      const B = this._ids[y], U = t[2 * B], _ = t[2 * B + 1];
      if (y > 0 && Math.abs(U - I) <= rs && Math.abs(_ - N) <= rs || (I = U, N = _, B === h || B === g || B === p)) continue;
      let O = 0;
      for (let T = 0, F = this._hashKey(U, _); T < this._hashSize && (O = i[(F + T) % this._hashSize], !(O !== -1 && O !== s[O])); T++)
        ;
      O = e[O];
      let A = O, R;
      for (; R = s[A], ct(U, _, t[2 * A], t[2 * A + 1], t[2 * R], t[2 * R + 1]) >= 0; )
        if (A = R, A === O) {
          A = -1;
          break;
        }
      if (A === -1) continue;
      let C = this._addTriangle(A, B, s[A], -1, -1, r[A]);
      r[B] = this._legalize(C + 2), r[A] = C, E++;
      let D = s[A];
      for (; R = s[D], ct(U, _, t[2 * D], t[2 * D + 1], t[2 * R], t[2 * R + 1]) < 0; )
        C = this._addTriangle(D, B, R, r[B], -1, r[D]), r[B] = this._legalize(C + 2), s[D] = D, E--, D = R;
      if (A === O)
        for (; R = e[A], ct(U, _, t[2 * R], t[2 * R + 1], t[2 * A], t[2 * A + 1]) < 0; )
          C = this._addTriangle(R, B, A, -1, r[A], r[R]), this._legalize(C + 2), r[R] = C, s[A] = A, E--, A = R;
      this._hullStart = e[B] = A, s[A] = e[D] = B, s[B] = D, i[this._hashKey(U, _)] = B, i[this._hashKey(t[2 * A], t[2 * A + 1])] = A;
    }
    this.hull = new Uint32Array(E);
    for (let y = 0, I = this._hullStart; y < E; y++)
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
    return Math.floor(ci(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
        t = Pe[--i];
        continue;
      }
      const f = a - a % 3, l = c + (t + 1) % 3, u = f + (a + 2) % 3, d = e[o], h = e[t], g = e[l], p = e[u];
      if (fi(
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
        const M = s[u];
        if (M === -1) {
          let k = this._hullStart;
          do {
            if (this._hullTri[k] === u) {
              this._hullTri[k] = t;
              break;
            }
            k = this._hullPrev[k];
          } while (k !== this._hullStart);
        }
        this._link(t, M), this._link(a, s[o]), this._link(o, u);
        const x = f + (a + 1) % 3;
        i < Pe.length && (Pe[i++] = x);
      } else {
        if (i === 0) break;
        t = Pe[--i];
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
function ci(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function bn(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function fi(n, t, e, s, r, i, o, a) {
  const c = n - o, f = t - a, l = e - o, u = s - a, d = r - o, h = i - a, g = c * c + f * f, p = l * l + u * u, b = d * d + h * h;
  return c * (u * b - p * h) - f * (l * b - p * d) + g * (l * h - u * d) < 0;
}
function li(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, l = o * o + a * a, u = c * c + f * f, d = 0.5 / (o * f - a * c), h = (f * l - a * u) * d, g = (o * u - c * l) * d;
  return h * h + g * g;
}
function ui(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, l = o * o + a * a, u = c * c + f * f, d = 0.5 / (o * f - a * c), h = n + (f * l - a * u) * d, g = t + (o * u - c * l) * d;
  return { x: h, y: g };
}
function ce(n, t, e, s) {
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
    pe(n, r, i), t[n[e]] > t[n[s]] && pe(n, e, s), t[n[i]] > t[n[s]] && pe(n, i, s), t[n[e]] > t[n[i]] && pe(n, e, i);
    const a = n[i], c = t[a];
    for (; ; ) {
      do
        i++;
      while (t[n[i]] < c);
      do
        o--;
      while (t[n[o]] > c);
      if (o < i) break;
      pe(n, i, o);
    }
    n[e + 1] = n[o], n[o] = a, s - i + 1 >= o - e ? (ce(n, t, i, s), ce(n, t, e, o - 1)) : (ce(n, t, e, o - 1), ce(n, t, i, s));
  }
}
function pe(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function hi(n) {
  return n[0];
}
function di(n) {
  return n[1];
}
class gi {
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
class is extends gi {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Rt(n) {
  return n % 3 === 2 ? n - 2 : n + 1;
}
function Ft(n) {
  return n % 3 === 0 ? n + 2 : n - 1;
}
function ze(n, t, e, s, r, i, o, a) {
  const c = ct(n, t, r, i, o, a), f = ct(e, s, r, i, o, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const l = ct(r, i, n, t, e, s), u = ct(o, a, n, t, e, s);
  return l > 0 && u > 0 || l < 0 && u < 0 ? !1 : c === 0 && f === 0 && l === 0 && u === 0 ? !(Math.max(r, o) < Math.min(n, e) || Math.max(n, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, s) || Math.max(t, s) < Math.min(i, a)) : !0;
}
class pi {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ne extends pi {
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
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new is(i), this.consd = new is(i);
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
    const e = new ne({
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
      const u = s[c], d = Rt(c);
      if (u === e)
        return this.protect(c);
      const h = Ft(c), g = s[h];
      if (g === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, g, u)) {
        c = h;
        break;
      }
      c = r[d];
    } while (c !== -1 && c !== i);
    let f = c, l = -1;
    for (; c !== -1; ) {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = r[c], d = Ft(c), h = Ft(u), g = Rt(u);
      if (u === -1)
        throw new Error("Constraining edge exited the hull");
      if (this.consd.has(c))
        throw new Error("Edge intersects already constrained edge");
      if (this.isCollinear(t, e, s[c]) || this.isCollinear(t, e, s[u]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        s[c],
        s[u],
        s[d],
        s[h]
      )) {
        if (l === -1 && (l = c), s[h] === e) {
          if (c === l)
            throw new Error("Infinite loop: non-convex quadrilateral");
          c = l, l = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          s[h],
          s[u]
        ))
          c = h;
        else if (this.intersectSegments(
          t,
          e,
          s[g],
          s[h]
        ))
          c = g;
        else if (l === c)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(c), this.intersectSegments(
        t,
        e,
        s[d],
        s[h]
      ) && (l === -1 && (l = d), l === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      s[h] === e ? (f = h, c = l, l = -1) : this.intersectSegments(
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
      const M = t(p), x = t(b);
      return t(g).some((k) => M.includes(k) && x.includes(k));
    }, a = (g) => o(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), c = (g, p, b, M) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[b * 2], g[b * 2 + 1], g[M * 2], g[M * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let b = 0; b < i; b++) p += c(g, s[b * 3], s[b * 3 + 1], s[b * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), l = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const b = s[g], M = s[Rt(g)], x = s[Ft(g)], k = s[Ft(p)];
      return e.every((m, w) => c(m, x, b, k) === f[w] && c(m, k, M, x) === f[w]);
    };
    let u = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const b = g * 3 + p;
            if (!l(b)) continue;
            const M = r[b], x = s[b], k = s[Rt(b)], m = s[Ft(b)], w = s[Ft(M)];
            if (!(o(m, x, w) && o(w, k, m))) {
              this.protect(this.flipDiagonal(b)), u++, d = !0;
              break;
            }
          }
    }
    let h = 0;
    for (let g = 0; g < i; g++) a(g) && h++;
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
    let o = s, a, c = 0;
    do {
      if (++c > r.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (r[o] === t)
        return o;
      a = Rt(o), o = i[a];
    } while (o !== -1 && o !== s);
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
    const i = e[t];
    return i !== -1 && (s.add(t), s.add(i)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.flips, i = this.consd, o = s[t], a = Ft(t), c = Rt(t), f = Ft(o), l = Rt(o), u = s[a], d = s[f];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], s[t] = d, r.set(t, r.has(f)) || i.set(t, i.has(f)), d !== -1 && (s[d] = t), s[a] = f, e[o] = e[a], s[o] = u, r.set(o, r.has(a)) || i.set(o, i.has(a)), u !== -1 && (s[u] = o), s[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(o), this.markFlip(l), r.add(a), i.delete(a), r.add(f), i.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(o), this.updateVert(l), a;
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
    return Je(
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
    const i = e[Ft(t)], o = e[t], a = e[Rt(t)], c = e[Ft(r)];
    return !this.inCircle(i, o, a, c);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: s } = this.del, r = this.vertMap, i = e[t];
    let o = Ft(t), a = s[o];
    for (; a !== -1 && a !== t; )
      o = Ft(a), a = s[o];
    return r[i] = o, o;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, s, r) {
    const i = this.del.coords;
    return t === s || t === r || e === s || e === r ? !1 : ze(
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
  static intersectSegments = ze;
}
const os = 1e12, as = 500;
function Me(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= os && Math.abs(e) <= os;
}
const Nn = "pairs of finite numbers with absolute values at most 1e12";
function On(n, t) {
  const e = Math.max(n, t);
  return e > as ? `too many bends (${e} on one side; at most ${as})` : void 0;
}
function Ce(n, t, e) {
  return Sn(n, t, e).tin;
}
function Sn(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const i = n.features.map(
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < i.length; p++)
    if (!Me(i[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${Nn}`
      );
  let o = r?.snapshot ? ne.restore(r.snapshot) : void 0;
  const a = o ? void 0 : Qe.from(i);
  let c = o ? o.del : a, f = 0, l;
  const u = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!o) {
      o = new ne(c);
      try {
        o.constrainAll(t);
      } catch (M) {
        if (!s?.allowUnusableBoundary) throw M;
        return { tin: yt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = s ? r?.snapshot ?? o.snapshot() : void 0, b = (M) => {
      const x = ne.restore(p);
      return x.constrainAll(M), x;
    };
    for (const M of s?.hull ?? [])
      try {
        o.constrainOne(M[0], M[1]), u.push(M);
      } catch {
        o = b(u);
      }
    s?.boundary && (l = mi(o, s.boundary), l || (o = b(u))), s && ({ remaining: f } = o.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), f -= l?.size ?? 0), c = o.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    l?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const h = ["a", "b", "c"];
  return { tin: yt(
    d.map((p) => {
      const b = {}, M = p.map((x, k) => {
        const m = n.features[x], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : b[h[k]] = m.properties[e], v;
      });
      return M[3] = M[0], he([M], b);
    })
  ), remaining: f, hasBoundary: l !== void 0, hull: u };
}
function mi(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, i = (f) => {
    const l = s[f], u = s[Rt(f)];
    return e.get(l) === u || e.get(u) === l;
  }, o = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const l = Math.floor(f / 3);
    o.has(l) || (o.add(l), a.push(l));
  };
  for (let f = 0; f < r.length; f++)
    r[f] === -1 && !i(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let l = a[f] * 3; l < a[f] * 3 + 3; l++) {
      if (!e.has(s[l])) return;
      r[l] !== -1 && !i(l) && c(r[l]);
    }
  return o;
}
function ie(n) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (n.forEach(([c, f], l) => {
    const u = `${c}:${f}`;
    t.has(u) || (t.add(u), e.push({ i: l, x: c, y: f }));
  }), e.length < 3) return [];
  const s = (c, f, l) => ct(c.x, c.y, f.x, f.y, l.x, l.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), i = (c) => {
    const f = [];
    for (const l of c) {
      for (; f.length >= 2 && s(f[f.length - 2], f[f.length - 1], l) <= 0; ) f.pop();
      f.push(l);
    }
    return f.pop(), f;
  }, o = [...i(r), ...i([...r].reverse())];
  if (o.length < 3) return [];
  const a = [];
  for (let c = 0; c < o.length; c++) {
    const f = o[c], l = o[(c + 1) % o.length], u = l.x - f.x, d = l.y - f.y, h = u * u + d * d, g = e.filter((b) => b !== f && b !== l && s(f, l, b) === 0).map((b) => ({ r: b, t: ((b.x - f.x) * u + (b.y - f.y) * d) / h })).filter(({ t: b }) => b > 0 && b < 1).sort((b, M) => b.t - M.t).map(({ r: b }) => b), p = [f, ...g, l];
    for (let b = 0; b + 1 < p.length; b++) a.push([p[b].i, p[b + 1].i]);
  }
  return a;
}
function ve([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function Vt(n, t, e) {
  return re(n, { target: { geom: t, index: e } });
}
function Ht(n) {
  return re(n.properties.target.geom, {
    target: {
      geom: n.geometry.coordinates,
      index: n.properties.target.index
    }
  });
}
function cs(n, t) {
  const e = n.length, s = t.geometry.coordinates;
  return Array.from({ length: e }, (r, i) => i).map((r) => {
    const i = (r + 1) % e, o = n[r], a = n[i], c = o.geometry.coordinates, f = Math.atan2(
      c[0] - s[0],
      c[1] - s[1]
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
    }, d = yt([
      he([l], u)
    ]);
    return [f, d];
  }).reduce(
    (r, i) => (r[0].push(i[0]), r[1].push(i[1]), r),
    [[], []]
  );
}
const Fn = [0.1, 0.15, 0.225, 0.34, 0.5];
function wi(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function fs(n, t, e) {
  return Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
}
function Ye(n, t = -1) {
  let e = 0;
  for (const s of n.features) {
    const { a: r, b: i, c: o } = s.properties;
    if (![r, i, o].some(
      ({ index: u }) => typeof u == "string" && u.startsWith("b")
    ))
      continue;
    const [a, c, f] = s.geometry.coordinates[0];
    fs(a, c, f) * fs(r.geom, i.geom, o.geom) * t <= 0 && e++;
  }
  return e;
}
function de(n, t, e) {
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
function vi(n, t) {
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
function ls(n, t, e, s, r, i = /* @__PURE__ */ new Set(), o) {
  const { minx: a, maxx: c, miny: f, maxy: l, centroid: u } = n, d = c - a, h = l - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let b = 1;
  for (const [S, E] of e.edges)
    S < s && p[S].push(b), p[E].push(b), E < s && b++;
  const M = (S) => S.slice(0, g).map(({ geometry: E }) => E.coordinates), x = ie(M(e.forw)), k = {
    forw: x.filter((S) => !i.has(ve(S))),
    bakw: ie(M(e.bakw))
  }, m = [0], w = (S) => S >= g ? m : p[S];
  let v;
  for (const S of Fn) {
    const E = o?.get(S) ?? { forwReuse: {} };
    o?.set(S, E);
    const y = E.vertices ?? (E.vertices = vi(
      t(
        {
          ...n,
          minx: a - S * d,
          maxx: c + S * d,
          miny: f - S * h,
          maxy: l + S * h
        },
        !0
      ),
      e
    ));
    if (r && (y.length < 4 || !y.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const I = y.map(
      ({ forw: X, bakw: Y }, q) => Vt(X, Y, `b${q}`)
    ), N = yt([...e.forw, ...I]), B = yt([
      ...e.bakw,
      ...I.map(Ht)
    ]), U = [N, B].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [Y, q]
            }
          }) => [Y, q]
        )
      )
    ), O = r !== void 0 || de(
      y.map((X) => X.forw),
      u.forw,
      -1
    ) && de(
      y.map((X) => X.bakw),
      u.bakw,
      1
    ) ? y.map((X, Y) => [
      g + Y,
      g + (Y + 1) % y.length
    ]) : void 0, A = { groupsOf: w, planes: U, boundary: O, allowUnusableBoundary: r !== void 0 }, R = r?.orientation ?? -1, C = Sn(
      N,
      e.edges,
      "target",
      { ...A, hull: k.forw },
      E.forwReuse
    ), D = E.geographic ?? (E.geographic = (() => {
      const X = Sn(B, e.edges, "target", {
        ...A,
        hull: k.bakw
      });
      return { built: X, flips: Ye(X.tin, R) };
    })()), T = D.built, F = C.tin, V = {
      ...T.tin,
      features: [...T.tin.features]
    }, L = Ye(F, R) + D.flips, z = {
      vertices: y,
      forw: F,
      bakw: V,
      diagnostics: {
        margin: S,
        boundaryTriangleFlips: L,
        remainingForbiddenTriangles: C.remaining + T.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && T.hasBoundary,
      forwHull: { all: x, applied: C.hull }
    };
    if (r) {
      if (r.accept(z)) return z;
      continue;
    }
    if (L === 0 && z.hasBoundary)
      return z;
    wi(z, v) && (v = z);
  }
  return v;
}
const bi = 1 / 256, us = 1e-9;
function yi(n, t) {
  const e = [[], [], [], []], s = [];
  return Object.keys(n).forEach((r) => {
    const i = n[r], o = i.forw, a = i.bakw, c = [
      o[0] - t.forw[0],
      o[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], l = { forw: c, bakw: f };
    if (s.push(l), c[0] === 0 || c[1] === 0)
      return;
    let u = 0;
    c[0] > 0 && (u += 1), c[1] > 0 && (u += 2), e[u].push(l);
  }), { perQuad: e, aggregate: s };
}
function er(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), c = Math.hypot(o[0], o[1]);
    if (c === 0) return;
    const f = a / c, l = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, f), e += Math.cos(l), s += Math.sin(l);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const xi = 0.6, ki = 3, Mi = 0.5;
function Si(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Mi)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Ei(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= xi * e);
  return Si(s.length >= ki ? s : n) ?? er(n);
}
function _i(n, t, e, s) {
  const { perQuad: r, aggregate: i } = yi(n, t), o = r.every((l) => l.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], c = s === "farLsq" ? Ei : er, f = a.map((l) => c(l));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function Ai(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function Ii(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], i = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], o = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function Ti(n, t, e, s) {
  const r = t[0] - n[0], i = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = s[0] - e[0], a = s[1] - e[1], c = e[0] - n[0], f = e[1] - n[1], l = r * a - i * o;
  if (Math.abs(l) < 1e-12) return null;
  const u = (c * a - f * o) / l, d = (c * i - f * r) / l;
  return u <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: u, point: [n[0] + u * r, n[1] + u * i] };
}
function Ni(n, t, e) {
  const s = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < s; o++) {
    const a = (o + 1) % s, c = Ti(
      n,
      t,
      e[o].bakw,
      e[a].bakw
    );
    c && c.t > r && (r = c.t, i = c.point);
  }
  return i;
}
function qe(n, t) {
  return Math.floor(En(n, t) / 10) % 36;
}
function En(n, t) {
  const s = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function hs(n, t, e, s, r, i) {
  const o = t[0] - n[0], a = t[1] - n[1];
  if (o === 0 && a === 0) return null;
  const c = [];
  if (o !== 0)
    for (const l of [e, s]) {
      const u = (l - n[0]) / o;
      if (u > 0) {
        const d = n[1] + u * a;
        d >= r && d <= i && c.push({ t: u, x: l, y: d });
      }
    }
  if (a !== 0)
    for (const l of [r, i]) {
      const u = (l - n[1]) / a;
      if (u > 0) {
        const d = n[0] + u * o;
        d >= e && d <= s && c.push({ t: u, x: d, y: l });
      }
    }
  if (c.length === 0) return null;
  c.sort((l, u) => l.t - u.t);
  const f = c[0];
  return [f.x, f.y];
}
function Oi(n, t, e, s) {
  const r = n[0], i = n[1], o = t[0], a = t[1], c = e[0], f = e[1], l = s[0], u = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(l) && Number.isFinite(u)) || r === c || r === l || o === c || o === l || r === o && i === a || c === l && f === u) {
    const F = Gr(Vn([n, t]), Vn([e, s]));
    return F.features.length > 0 && F.features[0].geometry ? F.features[0].geometry.coordinates : null;
  }
  const d = r > o || r === o && i > a, h = d ? o : r, g = d ? a : i, p = d ? r : o, b = d ? i : a, M = c > l || c === l && f > u, x = M ? l : c, k = M ? u : f, m = M ? c : l, w = M ? f : u;
  let v, S, E, y, I, N, B, U;
  if (h < x) {
    if (p < x) return null;
    v = x, S = k, E = m, y = w, I = h, N = g, B = p, U = b;
  } else {
    if (m < h) return null;
    v = h, S = g, E = p, y = b, I = x, N = k, B = m, U = w;
  }
  const _ = ct(v, S, E, y, I, N), O = ct(v, S, E, y, B, U);
  if (_ > 0 && O > 0 || _ < 0 && O < 0) return null;
  const A = (U - N) * (E - v) - (B - I) * (y - S), R = (B - I) * (S - N) - (U - N) * (v - I), C = (E - v) * (S - N) - (y - S) * (v - I);
  if (A === 0) return null;
  const D = R / A, T = C / A;
  return D >= 0 && D <= 1 && T >= 0 && T <= 1 ? [v + D * (E - v), S + D * (y - S)] : null;
}
function ds(n, t, e, s = 0) {
  const r = n.length, i = new Array(r).fill(1), o = new Array(r).fill(!1);
  for (const a of t)
    for (let c = 0; c < r; c++) {
      const f = (c + 1) % r, l = Oi(
        n[c].bakw,
        n[f].bakw,
        e.bakw,
        a.bakw
      );
      if (l) {
        const u = Math.sqrt(
          Math.pow(a.bakw[0] - e.bakw[0], 2) + Math.pow(a.bakw[1] - e.bakw[1], 2)
        ), d = Math.sqrt(
          Math.pow(l[0] - e.bakw[0], 2) + Math.pow(l[1] - e.bakw[1], 2)
        ), h = u / d;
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
function Bn(n, t, e, s, r) {
  const { convexBuf: i, centroid: o, allGcps: a, minx: c, maxx: f, miny: l, maxy: u } = n, d = r ? void 0 : _i(i, o, t, s), g = [
    [c, l],
    [f, l],
    [f, u],
    [c, u]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : Ii(
      E,
      o,
      d[Ai(E, o.forw)]
    )
  }));
  if (g.sort(
    (E, y) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ds(g, a, o, n.clearance ? bi : 0), !e || n.ring?.cornersOnly) return g;
  const p = 4, b = g.map(
    (E) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  ), M = g.map(
    (E) => Math.atan2(
      E.bakw[0] - o.bakw[0],
      -(E.bakw[1] - o.bakw[1])
    )
  );
  function x(E) {
    for (let y = 0; y < p; y++) {
      const I = (y + 1) % p, N = b[y], B = y < p - 1 ? b[I] : b[I] + 2 * Math.PI;
      let U = E;
      for (; U < N; ) U += 2 * Math.PI;
      for (; U >= N + 2 * Math.PI; ) U -= 2 * Math.PI;
      if (U >= N && U < B)
        return { i: y, j: I, frac: (U - N) / (B - N) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function k(E) {
    const { i: y, j: I, frac: N } = x(E), B = M[y];
    let _ = M[I] - B;
    for (; _ > Math.PI; ) _ -= 2 * Math.PI;
    for (; _ < -Math.PI; ) _ += 2 * Math.PI;
    return B + N * _;
  }
  const m = new Set(
    g.map(
      (E) => Math.floor(En(E.forw, o.forw) / 10) % 36
    )
  ), w = a.map((E) => ({
    forw: E.forw,
    bakw: E.bakw,
    angleDeg: En(E.forw, o.forw),
    forwDist: Math.hypot(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  })), v = [];
  for (let E = 0; E < 36; E++) {
    if (m.has(E) || n.ring?.skipBins?.has(E)) continue;
    const y = E * 10, I = w.filter((T) => {
      if (T.forwDist === 0) return !1;
      const F = ((T.angleDeg - y) % 360 + 360) % 360;
      return F < 10 + us || F > 360 - us;
    });
    let N = null;
    if (I.length > 0) {
      const T = I.reduce((F, V) => V.forwDist > F.forwDist ? V : F);
      N = hs(o.forw, T.forw, c, f, l, u);
    }
    if (!N) {
      const T = (y + 5) % 360 * (Math.PI / 180), F = [
        o.forw[0] + Math.sin(T),
        o.forw[1] + Math.cos(T)
      ];
      N = hs(o.forw, F, c, f, l, u);
    }
    if (!N) continue;
    const [B, U] = N, _ = 1e-9 * Math.max(f - c, u - l);
    if ([...g, ...v].some(
      (T) => Math.abs(T.forw[0] - B) <= _ && Math.abs(T.forw[1] - U) <= _
    )) continue;
    if (r) {
      v.push({ forw: N, bakw: r(N) });
      continue;
    }
    const O = [N[0] - o.forw[0], N[1] - o.forw[1]], A = Math.atan2(O[0], O[1]), R = k(A), C = [
      o.bakw[0] + Math.sin(R),
      o.bakw[1] - Math.cos(R)
    ], D = Ni(o.bakw, C, g);
    D && v.push({ forw: N, bakw: D });
  }
  const S = [...g, ...v];
  return S.sort(
    (E, y) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ds(S, a, o), S;
}
function nr(n, t = !1) {
  return Bn(n, "plain", t, t ? "farLsq" : "min");
}
function sr(n, t = !1) {
  return Bn(n, "birdeye", t, "min");
}
function rr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Bn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const i = `${s}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
const gs = (n) => typeof n == "string" && n.startsWith("b");
function Fi(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Bi(n) {
  const t = n.features.map((a) => {
    const { a: c, b: f, c: l } = a.properties, u = [c.geom, f.geom, l.geom], d = a.geometry.coordinates[0].slice(0, 3), h = u.map(([M]) => M), g = u.map(([, M]) => M), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), b = Math.sign(ct(u[0][0], u[0][1], u[1][0], u[1][1], u[2][0], u[2][1]));
    return {
      ids: [c.index, f.index, l.index],
      f: d,
      g: u,
      sign: b,
      ratio: p * b,
      aux: [c.index, f.index, l.index].some(gs),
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
        const l = t[i[f]];
        if (l.minx >= c.maxx) break;
        l.sign === 0 || l.miny >= c.maxy || c.miny >= l.maxy || !c.aux && !l.aux || Fi(c, l) && (r.add(i[a]), r.add(i[f]));
      }
  }
  const o = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      gs(c) && o.set(String(c), t[a].f[f]);
    });
  return [...o.values()];
}
function Ia(n) {
  return Ue(n, 1 / 0);
}
const ps = 1e5, Ri = 16;
function Ue(n, t) {
  return Pi(n), new Ci(n).findSegmentIntersections(t).map(
    (r) => re([r.x, r.y])
  );
}
function Pi(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    Se(s) || se(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, i = s.length; r < i; r++) {
      const o = s[r];
      (!Se(o) || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) && se(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(o)}`
      );
    }
  }
}
class Ci {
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
    (i != this._xx.length || this._xx.length != this._yy.length) && se("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new no(this._xx, this._yy);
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
    const r = s.length, i = new Float64Array(r * 4), o = new Ee();
    let a = 0, c, f, l;
    for (let u = 0; u < r; u++)
      c = s[u], c > 0 && (f = u * 4, l = so(t, e, a, c), i[f++] = l[0], i[f++] = l[1], i[f++] = l[2], i[f] = l[3], a += c, o.mergeBounds(l));
    return {
      bb: i,
      bounds: o
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new Ee();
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
    let c = s ? this._ii[r] : this._ii[r] + o - 1, f = c, l = 0;
    for (let u = 1; u < o; u++)
      f += a, (i === 0 || this._zz[f] >= i) && (e(c, f, this._xx, this._yy), c = f, l++);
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
        let S = a(v[k]);
        const E = a(v[m]);
        let y = 0;
        for (; o[S] = o[S] + 2, S != E; )
          y++, y > c && se(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const l = this.getUint32Array($i(o));
    let u = 0;
    const d = [];
    Vi(o, (k) => {
      const m = u;
      u += k, d.push(l.subarray(m, u));
    }), Xi(o, 0), this.forEachSegment(
      (k, m, w, v) => {
        let S = a(v[k]);
        const E = a(v[m]);
        let y, I, N = 0;
        for (; y = o[S], o[S] = y + 2, I = d[S], I[y] = k, I[y + 1] = m, S != E; )
          N++, N > c && se(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * Ri;
    let p = 0;
    const b = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map(), x = (k) => {
      p++;
      const m = eo(k);
      return b.has(m) || (b.add(m), M.set(`${k.x}:${k.y}`, k)), M.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < i && !Ui(d[f], h.xx, h.yy, x); f++)
        ;
    return Array.from(M.values());
  }
}
function se(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Se(n) {
  return n ? Li(n) ? !0 : Di(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function Di(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Li(n) {
  return Array.isArray(n);
}
function $i(n, t) {
  Se(n) || se("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function Vi(n, t, e) {
  if (!Se(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function Xi(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function Ui(n, t, e, s) {
  const r = n.length - 2;
  let i, o, a, c, f, l, u, d, h, g, p, b, M, x, k, m, w;
  for (Qi(t, n), m = 0; m < r; ) {
    for (i = n[m], o = n[m + 1], f = t[i], l = t[o], h = e[i], g = e[o], w = m; w < r && (w += 2, a = n[w], u = t[a], !(l < u)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], b = e[c], h >= p) {
        if (h > b && g > p && g > b) continue;
      } else if (h < b && g < p && g < b) continue;
      if (!(i == a || i == c || o == a || o == c) && (M = zi(
        f,
        h,
        l,
        g,
        u,
        p,
        d,
        b
      ), M && (x = [i, o], k = [a, c], s(ws(M, x, k, t, e)) || M.length == 4 && s(ws(M.slice(2), x, k, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function zi(n, t, e, s, r, i, o, a) {
  const c = Yi(n, t, e, s, r, i, o, a);
  let f = null;
  return c && (f = qi(n, t, e, s, r, i, o, a), f ? Ji(n, t, e, s, r, i, o, a) && (f = null) : f = Hi(n, t, e, s, r, i, o, a)), f;
}
function Yi(n, t, e, s, r, i, o, a) {
  return be(n, t, e, s, r, i) * be(n, t, e, s, o, a) <= 0 && be(r, i, o, a, n, t) * be(r, i, o, a, e, s) <= 0;
}
function be(n, t, e, s, r, i) {
  return ir(n - r, t - i, e - r, s - i);
}
function ir(n, t, e, s) {
  return n * s - t * e;
}
function qi(n, t, e, s, r, i, o, a) {
  let c = De(n, t, e, s, r, i, o, a), f;
  return c && (f = Gi(c[0], c[1], n, t, e, s, r, i, o, a), f == 1 ? c = De(e, s, n, t, r, i, o, a) : f == 2 ? c = De(r, i, o, a, n, t, e, s) : f == 3 && (c = De(o, a, r, i, n, t, e, s))), c && Ki(c, n, t, e, s, r, i, o, a), c;
}
function De(n, t, e, s, r, i, o, a) {
  const c = ir(e - n, s - t, o - r, a - i), f = 1e-18;
  let l;
  if (c === 0) return null;
  const u = be(r, i, o, a, n, t) / c;
  return c <= f && c >= -f ? l = ji(n, t, e, s, r, i, o, a) : l = [n + u * (e - n), t + u * (s - t)], l;
}
function ji(n, t, e, s, r, i, o, a) {
  let c = null;
  return !Xt(n, r, o) && !Xt(t, i, a) ? c = [n, t] : !Xt(e, r, o) && !Xt(s, i, a) ? c = [e, s] : !Xt(r, n, e) && !Xt(i, t, s) ? c = [r, i] : !Xt(o, n, e) && !Xt(a, t, s) && (c = [o, a]), c;
}
function Xt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function Gi(n, t, ...e) {
  let s = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, c = e.length; a < c; o++, a += 2)
    i = Wi(n, t, e[a], e[a + 1]), i < r && (r = i, s = o);
  return s;
}
function Wi(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function Ki(n, t, e, s, r, i, o, a, c) {
  let f = n[0], l = n[1];
  f = Le(f, t, s), f = Le(f, i, a), l = Le(l, e, r), l = Le(l, o, c), n[0] = f, n[1] = l;
}
function Le(n, t, e) {
  let s;
  return Xt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function Hi(n, t, e, s, r, i, o, a) {
  const c = Math.min(n, e, r, o), f = Math.max(n, e, r, o), l = Math.min(t, s, i, a), u = Math.max(t, s, i, a), d = u - l > f - c;
  let h = [];
  return (d ? Kt(t, l, u) : Kt(n, c, f)) && h.push(n, t), (d ? Kt(s, l, u) : Kt(e, c, f)) && h.push(e, s), (d ? Kt(i, l, u) : Kt(r, c, f)) && h.push(r, i), (d ? Kt(a, l, u) : Kt(o, c, f)) && h.push(o, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function Ji(n, t, e, s, r, i, o, a) {
  return n == r && t == i || n == o && t == a || e == r && s == i || e == o && s == a;
}
function Kt(n, t, e) {
  return n > t && n < e;
}
function Qi(n, t) {
  Zi(n, t), or(n, t, 0, t.length - 2);
}
function Zi(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && to(t, e, e + 1);
}
function to(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function or(n, t, e, s) {
  let r = e, i = s, o, a;
  for (; r < s; ) {
    for (o = n[t[e + s >> 2 << 1]]; r <= i; ) {
      for (; n[t[r]] < o; ) r += 2;
      for (; n[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? ms(n, t, e, i) : or(n, t, e, i), s - r < 40) {
      ms(n, t, r, s);
      return;
    }
    e = r, i = s;
  }
}
function ms(n, t, e, s) {
  let r, i;
  for (let o = e + 2; o <= s; o += 2) {
    r = t[o], i = t[o + 1];
    let a;
    for (a = o - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = i;
  }
}
function ws(n, t, e, s, r) {
  const i = n[0], o = n[1];
  t = vs(i, o, t[0], t[1], s, r), e = vs(i, o, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: i, y: o, a, b: c };
}
function vs(n, t, e, s, r, i) {
  let o = e < s ? e : s, a = o === e ? s : e;
  return r[o] == n && i[o] == t ? a = o : r[a] == n && i[a] == t && (o = a), [o, a];
}
function eo(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class no {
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
function so(n, t, e, s) {
  let r = e | 0;
  const i = isNaN(s) ? n.length - r : s + r;
  let o, a, c, f, l, u;
  if (i > 0)
    c = l = n[r], f = u = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < i; r++)
    o = n[r], a = t[r], o < c && (c = o), o > l && (l = o), a < f && (f = a), a > u && (u = a);
  return [c, f, l, u];
}
class Ee {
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
    return new Ee(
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
      if (Se(t)) {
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
    return t instanceof Ee ? (s = t.xmin, r = t.ymin, i = t.xmax, o = t.ymax) : e.length == 3 ? (s = t, r = e[0], i = e[1], o = e[2]) : t.length == 4 ? (s = t[0], r = t[1], i = t[2], o = t[3]) : se("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, i, o) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), i > this.xmax && (this.xmax = i), o > this.ymax && (this.ymax = o)), this;
  }
}
function je(n) {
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
function ar(n, t, e) {
  const s = je(t.forw), r = je(t.bakw);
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
function bs(n, t, e) {
  const s = je(t.forw), r = je(t.bakw);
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
function yn(n, t = 1e-6) {
  const [e, s] = n[0], [r, i] = n[1], [o, a] = n[2];
  return Math.abs((r - e) * (a - s) - (o - e) * (i - s)) < t;
}
function ro(n, t) {
  const e = /* @__PURE__ */ new Set();
  return n.forEach((s) => {
    if (s.length !== 2) return;
    const r = s.map((i) => `${t?.[i] ?? i}`);
    e.add(r.sort().join("-"));
  }), e;
}
function ye(n) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: n.properties[t],
    geom: n.geometry.coordinates[0][e]
  }));
}
const io = 10, oo = 64;
function cr(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return oo * Number.EPSILON * t * e;
}
function xe(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function ao(n, t) {
  const e = cr([n[0], n[1], t[0], t[1]]), s = xe(t[0], t[1], n[0]), r = xe(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = xe(n[0], n[1], t[0]), a = xe(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function _e(n) {
  return Math.abs(xe(n[0], n[1], n[2])) <= cr(n);
}
function co(n) {
  return _e(n);
}
function fo(n, t, e, s, r, i) {
  if (!n && !t) return !1;
  const o = n ? 0 : 1, a = 1 - o, c = e[o], f = e[a];
  if (!c || !f) return !1;
  const l = Ot(f.geom);
  let u = !1, d = !1;
  for (let h = 0; h <= 1; h++) {
    const g = s[h];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), b = r[p];
    if (!b || b.length < 2) continue;
    const M = b.find(
      (N) => N.bakw !== i[o].bakw
    );
    if (!M) continue;
    const k = ye(M.bakw).find(
      (N) => String(N.prop.index) !== String(g.prop.index) && String(N.prop.index) !== String(c.prop.index)
    );
    if (!k) continue;
    u = !0;
    const m = Ot(k.geom), w = Ot(g.geom), v = Ot(c.geom), S = v[0] - w[0], E = v[1] - w[1], y = S * (l[1] - w[1]) - E * (l[0] - w[0]), I = S * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (y * I > 0) {
      d = !0;
      break;
    }
  }
  return u && !d;
}
function lo(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((l) => Ot(l.geom)), i = e.map((l) => Ot(l.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), f = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function uo(n, t, e, s, r) {
  const i = ro(e, s), o = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < io; c++) {
    let f = !1;
    for (const l of Object.keys(t)) {
      if (o.has(l)) continue;
      o.add(l);
      const u = t[l];
      if (!u || u.length < 2) continue;
      const d = l.split("-");
      if (d.length !== 2 || i.has(l)) continue;
      const h = ye(u[0].bakw), g = ye(u[1].bakw), p = ye(u[0].forw), b = ye(u[1].forw), M = d.map(
        (D) => h.find((T) => `${T.prop.index}` === D) || g.find((T) => `${T.prop.index}` === D)
      ), x = d.map(
        (D) => p.find((T) => `${T.prop.index}` === D) || b.find((T) => `${T.prop.index}` === D)
      );
      if (M.some((D) => !D) || x.some((D) => !D))
        continue;
      const k = [h, g].map(
        (D) => D.find((T) => !d.includes(`${T.prop.index}`))
      ), m = [p, b].map(
        (D) => D.find((T) => !d.includes(`${T.prop.index}`))
      );
      if (k.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = u[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), v = u[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), S = u[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), E = u[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), y = yn(w), I = yn(v), N = r ? yn : co, B = N(S), U = N(E), _ = fo(
        y,
        I,
        k,
        M,
        t,
        u
      ), O = lo(
        B,
        U,
        k,
        M
      );
      if (!(_ || O || ys(
        Ot(k[0].geom),
        v
      ) || ys(
        Ot(k[1].geom),
        w
      )))
        continue;
      const R = x.map(
        (D) => Ot(D.geom)
      ), C = m.map(
        (D) => Ot(D.geom)
      );
      if (r) {
        const D = ho([
          ...R,
          ...C
        ]), T = go(D), F = xs(
          R[0],
          R[1],
          C[0]
        ) + xs(
          R[0],
          R[1],
          C[1]
        );
        if (!_n(T, F))
          continue;
      } else if (!ao(
        R,
        C
      ))
        continue;
      bs(t, u[0], n), bs(t, u[1], n), M.forEach((D) => {
        if (!D) return;
        const T = [
          D.geom,
          k[0].geom,
          k[1].geom,
          D.geom
        ], F = {
          a: D.prop,
          b: k[0].prop,
          c: k[1].prop
        }, V = he([T], F), L = me(V);
        ar(t, {
          forw: L,
          bakw: V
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
function ys(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], c = o - e, f = a - s, l = r - e, u = i - s, d = n[0] - e, h = n[1] - s, g = c * c + f * f, p = c * l + f * u, b = c * d + f * h, M = l * l + u * u, x = l * d + u * h, k = g * M - p * p;
  if (k === 0) return !1;
  const m = 1 / k, w = (M * b - p * x) * m, v = (g * x - p * b) * m, S = 1e-9;
  return w >= -S && v >= -S && w + v <= 1 + S;
}
function ho(n) {
  const t = n.map((o) => o.slice()).filter(
    (o, a, c) => c.findIndex(
      (f) => _n(f[0], o[0]) && _n(f[1], o[1])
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
function go(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [i, o] = n[(e + 1) % n.length];
    t += s * o - i * r;
  }
  return Math.abs(t) / 2;
}
function xs(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function _n(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const ks = ["a", "b", "c"], Ms = (n) => [n[0], n[1]];
function Ss(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], i = ks.map((a) => e.properties[a].geom), o = [];
    _e(r.map(Ms)) && o.push("forw"), _e(i.map(Ms)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: ks.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const po = 32, mo = (n) => [n[0], n[1]], xn = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), fe = (n) => _e(n.map(mo)), Rn = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, wo = (n) => String(n).startsWith("b");
function vo(n, t) {
  return Rn(n, t);
}
function bo(n, t, e) {
  let s = n.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < po; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((f, l) => {
      for (let u = 0; u < 3; u++) {
        const d = Rn(f.ids[u], f.ids[(u + 1) % 3]), h = a.get(d);
        h ? h.push(l) : a.set(d, [l]);
      }
    });
    let c = !1;
    for (let f = 0; f < s.length; f++) {
      const l = s[f], u = fe(l.paper), d = fe(l.geo);
      if (!u && !d || i.has(o(l))) continue;
      const h = u !== d ? yo(s, f, u ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!h) {
        i.add(o(l));
        continue;
      }
      s = s.filter((g, p) => p !== f && p !== h.neighbor).concat(h.triangles), r.push(h.point), c = !0;
      break;
    }
    if (!c) break;
  }
  return r.length > 0 ? { triangles: s, added: r } : void 0;
}
function yo(n, t, e, s, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(wo)) return;
  let c = 0, f = -1;
  for (let O = 0; O < 3; O++) {
    const A = a[e][(O + 1) % 3], R = a[e][(O + 2) % 3], C = Math.hypot(R[0] - A[0], R[1] - A[1]);
    C > f && (f = C, c = O);
  }
  const l = (c + 2) % 3, u = (c + 1) % 3, d = { id: a.ids[l], flat: a[e][l], full: a[o][l] }, h = { id: a.ids[c], flat: a[e][c], full: a[o][c] }, g = { id: a.ids[u], flat: a[e][u], full: a[o][u] };
  if (!(f > 0)) return;
  const p = ((h.flat[0] - d.flat[0]) * (g.flat[0] - d.flat[0]) + (h.flat[1] - d.flat[1]) * (g.flat[1] - d.flat[1])) / (f * f);
  if (!(p > 0 && p < 1)) return;
  const b = Rn(d.id, g.id);
  if (r.has(b)) return;
  const M = s.get(b) ?? [];
  if (M.length !== 2) return;
  const x = M[0] === t ? M[1] : M[0], k = n[x], m = k.ids.findIndex((O) => O !== d.id && O !== g.id);
  if (m < 0 || fe(k.paper) || fe(k.geo)) return;
  const w = { id: k.ids[m], flat: k[e][m], full: k[o][m] }, v = xn(d.full, g.full, h.full), S = xn(d.full, g.full, w.full);
  if (!(v * S < 0)) return;
  const E = Math.abs(v) / (Math.abs(v) + Math.abs(S));
  if (!(E > 0 && E < 1)) return;
  const y = {
    id: i,
    full: [d.full[0] + p * (g.full[0] - d.full[0]), d.full[1] + p * (g.full[1] - d.full[1])],
    flat: [h.flat[0] + E * (w.flat[0] - h.flat[0]), h.flat[1] + E * (w.flat[1] - h.flat[1])]
  }, I = (O, A, R) => {
    const C = { [e]: [O.flat, A.flat, R.flat], [o]: [O.full, A.full, R.full] };
    return { ids: [O.id, A.id, R.id], paper: C.paper, geo: C.geo };
  }, N = [I(y, d, h), I(y, h, g), I(y, g, w), I(y, w, d)], B = (O, A) => Math.sign(xn(O[A][0], O[A][1], O[A][2])), U = I(d, g, w);
  for (const O of N)
    if (fe(O.paper) || fe(O.geo) || B(O, "paper") !== B(U, "paper") || B(O, "geo") !== B(U, "geo")) return;
  const _ = { [e]: y.flat, [o]: y.full };
  return {
    neighbor: x,
    triangles: N,
    point: { id: i, paper: _.paper, geo: _.geo, edge: [d.id, g.id], anchor: h.id }
  };
}
const xo = (n) => typeof n == "string" && n.startsWith("b");
function ko(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Mo(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((p) => {
    const { a: b, b: M, c: x } = p.properties, k = [b.geom, M.geom, x.geom], [m, w, v] = p.geometry.coordinates[0], S = k.map(([N]) => N), E = k.map(([, N]) => N), y = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), I = Math.sign(ct(k[0][0], k[0][1], k[1][0], k[1][1], k[2][0], k[2][1]));
    return {
      ids: [b.index, M.index, x.index].map(String),
      g: k,
      sign: I,
      ratio: y * I,
      aux: [b.index, M.index, x.index].some(xo),
      minx: Math.min(...S),
      maxx: Math.max(...S),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = s.map((p) => p.ratio), i = r.reduce((p, b) => p + b, 0) < 0 ? -1 : 1, o = (p, b) => p < b ? `${p}|${b}` : `${b}|${p}`, a = /* @__PURE__ */ new Map();
  s.forEach((p, b) => {
    for (let M = 0; M < 3; M++) {
      const x = o(p.ids[M], p.ids[(M + 1) % 3]), k = a.get(x);
      k ? k.push(b) : a.set(x, [b]);
    }
  });
  const c = ([p, b]) => o(String(e[p]), String(e[b])), f = /* @__PURE__ */ new Set();
  for (const p of t) for (const b of a.get(c(p)) ?? []) f.add(b);
  const l = (p) => s[p].aux || f.has(p), u = /* @__PURE__ */ new Set();
  s.forEach((p, b) => {
    l(b) && (r[b] === 0 || r[b] !== i) && u.add(b);
  });
  const d = s.map((p, b) => b).sort((p, b) => s[p].minx - s[b].minx);
  for (let p = 0; p < d.length; p++) {
    const b = s[d[p]];
    if (b.sign !== 0)
      for (let M = p + 1; M < d.length; M++) {
        const x = s[d[M]];
        if (x.minx >= b.maxx) break;
        x.sign === 0 || x.miny >= b.maxy || b.miny >= x.maxy || !l(d[p]) && !l(d[M]) || ko(b, x) && (u.add(d[p]), u.add(d[M]));
      }
  }
  if (u.size === 0) return [];
  const h = t.filter((p) => (a.get(c(p)) ?? []).some((b) => u.has(b)));
  if (h.length > 0) return h;
  const g = /* @__PURE__ */ new Set();
  for (const p of u) for (const b of s[p].ids) b.startsWith("b") || g.add(b);
  return t.filter(
    ([p, b]) => g.has(String(e[p])) || g.has(String(e[b]))
  );
}
const ue = 0, Ge = (n) => n + 1, zt = 1, Pt = 2, Es = 4, _s = 1e-6, So = 0.2, Eo = 4, fr = Math.sign(
  Je(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function As(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], i = n[(e + 2) % t];
    if (Ut(s, r, i) === 0 && (s[0] - r[0]) * (i[0] - r[0]) + (s[1] - r[1]) * (i[1] - r[1]) > 0)
      return !1;
    for (let o = e + 2; o < t; o++) {
      if (e === 0 && o === t - 1) continue;
      const a = n[o], c = n[(o + 1) % t];
      if (ze(s[0], s[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const Is = 2 ** 26;
function at(n, t) {
  return n < t ? n * Is + t : t * Is + n;
}
const Ut = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), $e = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class _o {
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
        const c = at(i[a], i[(a + 1) % 3]), f = r.get(c);
        f ? f.push(o) : r.set(c, [o]);
      }
    });
    for (let i = 0; i < this.triangles.length; i++) {
      const o = this.triangles[i];
      if (t(o))
        for (let a = 0; a < 3; a++) {
          const c = o[a], f = o[(a + 1) % 3], l = o[(a + 2) % 3], u = at(c, f);
          if (s.has(u)) continue;
          const d = r.get(u);
          if (d.length !== 2) continue;
          const h = d[0] === i ? d[1] : d[0], g = this.triangles[h].find((M) => M !== c && M !== f), p = [
            [c, g, l],
            [g, f, l]
          ], b = e([o, this.triangles[h]], p, at(l, g));
          if (b) {
            for (const M of b) s.add(M);
            return this.triangles[i] = p[0], this.triangles[h] = p[1], !0;
          }
        }
    }
    return !1;
  }
}
class Ze {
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
      const c = at(i[a], i[(a + 1) % 3]), f = this.byEdge.get(c);
      f ? f.push(r) : this.byEdge.set(c, [r]);
    }
    this.ok(t, e, s) || this.bad.add(r);
    const o = this.forbiddenGroup(t, e, s);
    return o === ue ? this.forbiddenBoundary++ : o !== void 0 && this.forbiddenEdge++, r;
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
    s === ue ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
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
    return Ut(i.forw, o.forw, a.forw) * Ut(i.bakw, o.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, s, r = this.vertexAt) {
    if (!this.ok(t, e, s, r)) return !1;
    const i = r(t), o = r(e), a = r(s);
    return $e(i.forw, o.forw, a.forw) >= _s && $e(i.bakw, o.bakw, a.bakw) >= _s;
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
    const [e, s, r] = this.triangles.get(t), i = Ut(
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
        const c = o[a], f = o[(a + 1) % 3], l = this.byEdge.get(at(c, f));
        if (l.length > 2) return;
        if (!(l.length === 2 && t.has(l[0]) && t.has(l[1]))) {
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
   * 範囲 R の外周の輪を固定して、内側だけを三角形分割し直す（設計書 §5.1）。
   * 失敗したときは、網を変えない。
   *
   * 新しい三角形に okNew でないものがあれば、R' の中の辺の反転で直す（重なりの解消。§5.2）。禁止制約の
   * 三角形が増えたら、違反の三角形の所だけ反転で直し、反転した辺に protect を付ける。それでも残れば
   * "notStrict"・"forbidden" で失敗する。差し替えの後に、輪の辺を上限つきで磨く（§5.3）。
   */
  replace(t, e = {}) {
    const s = (P) => ({
      ok: !1,
      reason: P
    });
    if (!e.unlimited && t.size > this.triangles.size * So)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const P of t) {
      const $ = this.positive(P);
      if (!$) return s("notDisk");
      for (let G = 0; G < 3; G++) {
        const Q = $[G], it = $[(G + 1) % 3], ht = this.byEdge.get(at(Q, it));
        if (ht.length > 2) return s("notDisk");
        ht.length === 2 && t.has(ht[0]) && t.has(ht[1]) || ht.length === 1 && (r.has(Q) || r.has(it)) || (ht.length === 1 && a++, i.push([Q, it]), o.add(Q).add(it));
      }
    }
    if (i.length < 3) return s("notDisk");
    const c = new Set(e.add ?? []);
    for (const P of t)
      for (const $ of this.triangles.get(P))
        !o.has($) && !r.has($) && c.add($);
    for (const P of r) {
      if (o.has(P)) return s("notDisk");
      for (const $ of this.byVertex.get(P))
        if (!t.has($)) return s("notDisk");
    }
    for (const P of e.move?.keys() ?? [])
      if (!c.has(P)) return s("notDisk");
    const f = (P) => {
      const $ = e.move?.get(P), G = this.vertices.get(P);
      return $ ? { ...G, ...$ } : G;
    }, l = e.outerRing;
    if (l) {
      if (l.some((P) => !c.has(P))) return s("boundary");
      for (const P of ["forw", "bakw"])
        if (!As(l.map(($) => f($)[P])))
          return s("boundary");
    }
    const u = [...o, ...c], d = new Map(u.map((P, $) => [P, $])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [P, $] of i)
      h.add(at(P, $)), g.push([d.get(P), d.get($)]);
    const p = /* @__PURE__ */ new Set();
    if (l)
      for (let P = 0; P < l.length; P++) {
        const $ = l[P], G = l[(P + 1) % l.length];
        p.add(at($, G)), g.push([d.get($), d.get(G)]);
      }
    const b = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Set(), x = new Set(
      (e.release ?? []).map(([P, $]) => at(P, $))
    );
    for (const P of t) {
      const $ = this.triangles.get(P);
      for (let G = 0; G < 3; G++) {
        const Q = $[G], it = $[(G + 1) % 3], ht = at(Q, it);
        h.has(ht) || (M.add(ht), (this.edgeFlags.get(ht) ?? 0) & (zt | Pt) && (r.has(Q) || r.has(it) || x.has(ht) || b.set(ht, [Q, it])));
      }
    }
    for (const [P, $] of e.constrain ?? []) {
      if (!d.has(P) || !d.has($)) return s("constraint");
      const G = at(P, $);
      !h.has(G) && !p.has(G) && b.set(G, [P, $]);
    }
    for (const [P, $] of b.values())
      g.push([d.get(P), d.get($)]);
    let k;
    const m = [];
    try {
      const P = Qe.from(u.map((Q) => f(Q).forw));
      if (P.triangles.length === 0) return s("constraint");
      let $ = new ne(P, g);
      const G = (e.soft ?? []).filter(
        ([Q, it]) => d.has(Q) && d.has(it) && !h.has(at(Q, it)) && !p.has(at(Q, it)) && !b.has(at(Q, it))
      );
      if (G.length > 0) {
        const Q = $.snapshot();
        for (const it of G)
          try {
            $.constrainOne(d.get(it[0]), d.get(it[1])), m.push([it[0], it[1], it[2]]);
          } catch {
            $ = ne.restore(Q), $.constrainAll(
              m.map(([ht, kt]) => [
                d.get(ht),
                d.get(kt)
              ])
            );
          }
      }
      k = $.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = k, S = w.length / 3, E = (P) => f(u[P]).forw;
    let y = 0, I = 0;
    for (let P = 0; P < S; P++) {
      const $ = E(w[P * 3]), G = E(w[P * 3 + 1]), Q = E(w[P * 3 + 2]), it = $e($, G, Q);
      if (it > I) {
        const ht = Ut($, G, Q);
        ht !== 0 && (I = it, y = ht);
      }
    }
    if (y === 0) return s("count");
    const N = /* @__PURE__ */ new Map();
    for (let P = 0; P < w.length; P++)
      N.set(w[P] * u.length + w[Rt(P)], P);
    const B = /* @__PURE__ */ new Set();
    for (const [P, $] of i) {
      const G = d.get(P), Q = d.get($), it = N.get(
        y > 0 ? G * u.length + Q : Q * u.length + G
      );
      if (it === void 0) return s("pointOutside");
      B.add(it);
    }
    const U = (P) => p.size > 0 && p.has(at(u[w[P]], u[w[Rt(P)]])), _ = /* @__PURE__ */ new Set(), O = [];
    for (const P of B) {
      const $ = Math.floor(P / 3);
      _.has($) || (_.add($), O.push($));
    }
    for (let P = 0; P < O.length; P++)
      for (let $ = O[P] * 3; $ < O[P] * 3 + 3; $++) {
        if (B.has($) || U($)) continue;
        const G = v[$];
        if (G === -1 || B.has(G)) return s("pointOutside");
        const Q = Math.floor(G / 3);
        _.has(Q) || (_.add(Q), O.push(Q));
      }
    for (const P of B) {
      const $ = v[P];
      if ($ !== -1 && !B.has($) && _.has(Math.floor($ / 3)))
        return s("pointOutside");
    }
    for (let P = 0; P < w.length; P++) {
      if (!U(P) || !_.has(Math.floor(P / 3))) continue;
      const $ = v[P];
      if ($ !== -1 && _.has(Math.floor($ / 3))) return s("boundary");
    }
    const A = [], R = /* @__PURE__ */ new Set();
    for (const P of _) {
      const $ = u[w[P * 3]], G = u[w[P * 3 + 1]], Q = u[w[P * 3 + 2]];
      R.add($).add(G).add(Q), A.push(y === this.forwSign ? [$, G, Q] : [$, Q, G]);
    }
    for (const P of c) if (!R.has(P)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [P, $, G] of A)
      C.add(at(P, $)).add(at($, G)).add(at(G, P));
    for (const P of b.keys())
      if (!C.has(P)) return s("constraint");
    for (const P of p)
      if (!C.has(P)) return s("boundary");
    const D = m.map(([P, $]) => at(P, $)).filter((P) => C.has(P)), T = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...b.keys(),
      ...D
    ]), F = new _o(A), V = (P) => Ut(f(P[0]).forw, f(P[1]).forw, f(P[2]).forw) === this.forwSign && this.okNew(P[0], P[1], P[2], f), L = (P) => this.forbiddenGroup(P[0], P[1], P[2]) !== void 0, z = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : F.repair(
      (P) => !this.okNew(P[0], P[1], P[2], f),
      (P, $) => $.every(V) ? [] : void 0,
      T
    );
    if (!z) {
      for (const P of F.triangles) if (!V(P)) return s("notStrict");
    }
    let Y = 0;
    for (const P of t) {
      const [$, G, Q] = this.triangles.get(P);
      this.forbiddenGroup($, G, Q) !== void 0 && Y++;
    }
    const q = () => F.triangles.filter(L).length, W = [];
    let K = 0;
    if (q() > Y && (K = F.repair(
      L,
      (P, $, G) => {
        if ($.every(V) && !($.filter(L).length >= P.filter(L).length))
          return W.push(G), [G];
      },
      T,
      () => q() <= Y
    ), q() > Y && !z))
      return s("forbidden");
    A.splice(0, A.length, ...F.triangles);
    for (const [P, $] of e.move ?? []) {
      const G = this.vertices.get(P);
      G.forw = pt($.forw), G.bakw = pt($.bakw);
    }
    const tt = [...t];
    for (const P of tt) this.removeTriangle(P);
    const H = A.map(([P, $, G]) => this.addTriangle(P, $, G));
    for (const P of M) {
      const $ = (this.edgeFlags.get(P) ?? 0) & ~Es;
      $ && this.byEdge.has(P) ? this.edgeFlags.set(P, $) : this.edgeFlags.delete(P);
    }
    for (const [P, $] of e.release ?? [])
      !r.has(P) && !r.has($) && this.clearFlag(P, $, zt);
    for (const [P, $, G] of e.constrain ?? [])
      G && this.setFlag(P, $, G);
    for (const [P, $, G] of m)
      G && this.hasEdge(P, $) && this.setFlag(P, $, G);
    for (const P of W)
      this.byEdge.has(P) && this.edgeFlags.set(P, (this.edgeFlags.get(P) ?? 0) | Es);
    for (const P of r) this.dropVertex(P);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const J = new Set(tt), et = new Set(H);
    let st = 0;
    return e.noPolish || (st = this.polish(
      i,
      Eo * i.length,
      J,
      et,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...J],
      added: [...et],
      soft: m.map(([P, $]) => [P, $]),
      flips: {
        overlap: X,
        forbidden: K,
        polish: st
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
    const c = a.findIndex(
      (M, x) => (M === t || M === e) && (a[(x + 1) % 3] === t || a[(x + 1) % 3] === e)
    ), f = a[c], l = a[(c + 1) % 3], u = a[(c + 2) % 3], d = this.triangles.get(o[1]).find((M) => M !== t && M !== e), h = [
      [f, d, u],
      [d, l, u]
    ], g = this.vertexAt;
    for (const [M, x, k] of h)
      if (Ut(g(M).forw, g(x).forw, g(k).forw) <= 0 || !i && !this.okNew(M, x, k)) return;
    const p = (M) => M.filter(([x, k, m]) => this.forbiddenGroup(x, k, m) !== void 0).length, b = o.map((M) => this.triangles.get(M));
    if (!(p(h) > p(b))) {
      for (const M of [...o])
        this.removeTriangle(M), r?.has(M) ? r.delete(M) : s?.add(M);
      for (const [M, x, k] of h) {
        const m = this.forwSign > 0 ? this.addTriangle(M, x, k) : this.addTriangle(M, k, x);
        r?.add(m);
      }
      return [
        [f, d],
        [d, l],
        [l, u],
        [u, f]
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
  polish(t, e, s, r, i = !1) {
    const o = [...t];
    let a = 0;
    for (let c = 0; c < o.length && c < e; c++) {
      const [f, l] = o[c], u = at(f, l);
      if ((this.edgeFlags.get(u) ?? 0) !== 0) continue;
      const d = this.byEdge.get(u);
      if (!d || d.length !== 2) continue;
      const h = this.positive(d[0]);
      if (!h) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== l), [p, b, M, x] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (Je(p[0], p[1], b[0], b[1], M[0], M[1], x[0], x[1]) * fr <= 0)
        continue;
      const k = this.flipEdge(f, l, s, r, i);
      k && (a++, o.push(...k));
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
      (e) => As(t.map((s) => this.vertices.get(s)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new Ze(this.sigma, this.forwSign);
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
    let e = 0, s = 0, r = 0, i = !0;
    const o = /* @__PURE__ */ new Map();
    for (const [d, [h, g, p]] of this.triangles) {
      this.ok(h, g, p) || t.push(d);
      const b = this.forbiddenGroup(h, g, p);
      b === ue ? e++ : b !== void 0 && s++, r += $e(
        this.vertices.get(h).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [M, x] of [
        [h, g],
        [g, p],
        [p, h]
      ]) {
        const k = at(M, x);
        o.set(k, (o.get(k) ?? 0) + 1), this.byEdge.get(k)?.includes(d) || (i = !1), this.byVertex.get(M)?.has(d) || (i = !1);
      }
    }
    let a = 0;
    for (const [d, h] of o)
      h > 2 && a++, this.byEdge.get(d)?.length !== h && (i = !1);
    o.size !== this.byEdge.size && (i = !1);
    let c = 0, f = 0;
    for (const [d, h] of this.byVertex)
      this.vertices.has(d) || (i = !1), h.size === 0 && f++, c += h.size;
    let l = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), b = h.find((w) => !g.includes(w)), M = g.find((w) => !h.includes(w));
      if (p.length !== 2 || b === void 0 || M === void 0) {
        l++;
        continue;
      }
      const [x, k] = p.map((w) => this.vertices.get(w).forw);
      Ut(x, k, this.vertices.get(b).forw) * Ut(x, k, this.vertices.get(M).forw) !== -1 && l++;
    }
    c !== this.triangles.size * 3 && (i = !1);
    let u = 0;
    for (const [d, h] of this.edgeFlags)
      h & zt && !this.byEdge.has(d) && u++;
    return {
      triangles: this.triangles.size,
      bad: t,
      badMatches: t.length === this.bad.size && t.every((d) => this.bad.has(d)),
      indexMatches: i,
      nonManifoldEdges: a,
      boundarySimple: this.computeBoundarySimple(),
      missingRequired: u,
      forbiddenBoundary: e,
      forbiddenEdge: s,
      forbiddenMatches: e === this.forbiddenBoundary && s === this.forbiddenEdge,
      forwArea: r,
      forwFolds: l,
      orphanVertices: f
    };
  }
}
const Ts = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Ns(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Map();
  for (const h of n) {
    const { index: g, geom: p } = h.properties.target;
    i.set(g, { forw: h.geometry.coordinates, bakw: p });
  }
  let o = 0, a = 0;
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties, [M, x, k] = [g, p, b].map(({ index: w }) => i.get(w));
    if (!M || !x || !k) return;
    const m = Ts(M.forw, x.forw, k.forw);
    a += m, o += m * Ts(M.bakw, x.bakw, k.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const c = new Ze(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), u = n.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < s && u[h].push(d), u[g].push(d), g < s && d++;
  n.forEach((h, g) => {
    const { index: p, geom: b } = h.properties.target, M = typeof p == "string" && p.startsWith("b"), x = c.addVertex(
      M ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      b,
      M ? [ue] : u[g]
    );
    l.set(p, x), f.indexOf.set(x, p), (M ? f.ring : f.interior).push(x);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties;
    c.addTriangle(l.get(g.index), l.get(p.index), l.get(b.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], zt);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Ao(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function Io(n) {
  const { mesh: t, indexOf: e } = n, s = [];
  for (const r of t.triangles.values()) {
    const [i, o, a] = r.map((c) => t.vertices.get(c));
    s.push({
      type: "Feature",
      properties: {
        a: { geom: i.bakw, index: e.get(r[0]) },
        b: { geom: o.bakw, index: e.get(r[1]) },
        c: { geom: a.bakw, index: e.get(r[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[i.forw, o.forw, a.forw, i.forw]] }
    });
  }
  return { type: "FeatureCollection", features: s };
}
function lr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let p = 0; p < s; p++)
    if (e.byEdge.get(at(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
    let b = 0;
    for (const M of e.byVertex.get(p)) {
      const x = e.triangles.get(M);
      for (let k = 0; k < 3; k++) {
        const m = x[k], w = x[(k + 1) % 3];
        (m === p || w === p) && e.byEdge.get(at(m, w)).length === 1 && b++;
      }
    }
    if (b !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of n.ring)
    for (const b of e.byVertex.get(p)) r.add(b);
  const i = (t.addPoints ?? []).map(({ index: p, forw: b, bakw: M }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, b, M)
  })), o = t.vertices.map(
    ({ forw: p, bakw: b }, M) => e.addVertex({ kind: "boundary", order: M }, p, b, [ue])
  ), a = [...n.interior, ...i.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, b] of e.edgeFlags)
    b & Pt && f.push([p, b]);
  for (const [p, b] of f)
    b & ~Pt ? e.edgeFlags.set(p, b & ~Pt) : e.edgeFlags.delete(p);
  const l = [], u = [];
  for (const [p, b] of t.hull) {
    const M = a[p], x = a[b];
    if (M === void 0 || x === void 0 || c.has(M) || c.has(x)) continue;
    l.push([M, x]);
    const k = e.byEdge.get(at(M, x));
    k && !k.every((m) => r.has(m)) ? e.setFlag(M, x, Pt) : u.push([M, x, Pt]);
  }
  const d = e.replace(r, {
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
  for (const [p, b] of l)
    e.hasEdge(p, b) && (e.setFlag(p, b, Pt), g.push([h.get(p), h.get(b)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function To(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const No = 4, Os = 32, Oo = 1, Fo = 1, Bo = 0.4, ur = 4, Ro = 1e-4, hr = 0.25, Po = 0.01, Jt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function kn(n, t, e) {
  const s = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = n.features.map((f) => {
    const { a: l, b: u, c: d } = f.properties, [h, g, p] = f.geometry.coordinates[0];
    r.add(Jt(l.index, u.index)), r.add(Jt(l.index, d.index)), r.add(Jt(u.index, d.index));
    const b = Math.sign(ct(h[0], h[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(l.geom[0], l.geom[1], u.geom[0], u.geom[1], d.geom[0], d.geom[1]));
    return b > 0 ? i++ : b < 0 && o++, {
      ids: [String(l.index), String(u.index), String(d.index)],
      paper: [h, g, p],
      geo: [l.geom, u.geom, d.geom],
      sign: b
    };
  }), c = e.filter(([f, l]) => !r.has(Jt(s[f].id, s[l].id)));
  return { points: s, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: c };
}
function dr(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function Co(n, [t, e], { lambda: s = hr, epsilon: r = Ro } = {}) {
  const { points: i, majority: o } = n, a = i[t], c = i[e], f = i.reduce((A, R) => A + R.paper[0], 0) / i.length, l = i.reduce((A, R) => A + R.paper[1], 0) / i.length, u = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, l));
  if (u === 0) return;
  const d = u * o, h = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(h[0], h[1]), b = Math.hypot(g[0], g[1]);
  if (!(p > 0 && b > 0)) return;
  const M = [];
  for (const A of i) {
    if (A === a || A === c) continue;
    const R = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], A.geo[0], A.geo[1]);
    if (R * d >= 0) continue;
    const C = ((A.geo[0] - a.geo[0]) * g[0] + (A.geo[1] - a.geo[1]) * g[1]) / (b * b), D = ((A.paper[0] - a.paper[0]) * h[0] + (A.paper[1] - a.paper[1]) * h[1]) / (p * p);
    C > 0 && C < 1 && D > 0 && D < 1 && M.push({ id: A.id, u: C, t: D, d: Math.abs(R) / b });
  }
  const x = M.length > 0;
  x || M.push({ u: 0.5, t: 0.5, d: 0 });
  const k = M.reduce((A, R) => R.d > A.d ? R : A);
  let m = 0;
  for (const A of M)
    m = Math.max(m, A.u <= k.u ? A.d * k.u / A.u : A.d * (1 - k.u) / (1 - A.u));
  m *= 1 + s;
  const w = [-h[1] / p * u, h[0] / p * u], v = [-g[1] / b * d, g[0] / b * d], S = (A) => [
    a.paper[0] + A * h[0] + r * p * w[0],
    a.paper[1] + A * h[1] + r * p * w[1]
  ], E = (A, R, C, D) => ({
    paper: S(A),
    foot: [a.geo[0] + R * g[0], a.geo[1] + R * g[1]],
    normal: v,
    height: C,
    chord: b,
    protrusion: k.d,
    ...D === void 0 ? {} : { anchor: D }
  }), y = [E(k.t, k.u, m, x ? k.id : void 0)], I = [...M].sort((A, R) => A.u - R.u), N = [{ u: 0, d: 0 }], B = (A, R, C) => (R.u - A.u) * (C.d - A.d) - (R.d - A.d) * (C.u - A.u);
  for (const A of [...I, { u: 1, d: 0 }]) {
    for (; N.length >= 2 && B(N[N.length - 2], N[N.length - 1], A) >= 0; ) N.pop();
    N.push(A);
  }
  const U = s * k.d, _ = [];
  let O = 0;
  for (const A of N.slice(1, -1))
    A.t === void 0 || !(A.t > O) || (O = A.t, _.push(E(A.t, A.u, A.d + U, x ? A.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: x && _.length > 1 ? [y, _] : [y]
  };
}
function Do(n, t, e, { lambda: s = hr, mu: r = Po, maxIterations: i = ur } = {}) {
  let o = n.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const c = e(o.map(({ ray: u }) => [u.paper, dr(u)]));
    if (!c) return;
    let f = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [u, { ray: d }] of o.entries()) {
      const h = `e${t + u}`;
      let g = -1 / 0, p = 1 / 0, b = 0;
      for (const m of c.triangles) {
        const w = m.ids.indexOf(h);
        if (w < 0) continue;
        m.sign !== c.majority && b++;
        const v = m.geo[(w + 1) % 3], S = m.geo[(w + 2) % 3], E = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), y = ct(d.foot[0], d.foot[1], v[0], v[1], S[0], S[1]), I = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], S[0], S[1]) - y, N = E * c.majority;
        if (I === 0) {
          y * N <= 0 && (g = 1 / 0);
          continue;
        }
        const B = -y / I;
        I * N > 0 ? g = Math.max(g, B) : p = Math.min(p, B);
      }
      if (!(g < p)) {
        l.add(u);
        continue;
      }
      const M = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), x = Math.max(g, 0) + M, k = Math.abs(x - d.height) > 1e-9 * d.chord;
      (b > 0 || k) && (k && (f = !0), d.height = x);
    }
    if (l.size > 0 && (o = o.filter((u, d) => !l.has(d)), f = !0), !f) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function Lo(n, t) {
  const e = (o) => typeof o == "string" && o.startsWith("e") && Number(o.slice(1)) >= t ? Number(o.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: o } of n.triangles)
    s.add(Jt(o[0], o[1])), s.add(Jt(o[0], o[2])), s.add(Jt(o[1], o[2]));
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const [o, a] of n.hullEdges) {
    const c = s.has(Jt(n.points[o].id, n.points[a].id));
    for (const f of [o, a]) {
      const l = e(n.points[f].id);
      l !== void 0 && (i.add(l), c || r.add(l));
    }
  }
  for (const o of n.points) {
    const a = e(o.id);
    a !== void 0 && !i.has(a) && r.add(a);
  }
  return r;
}
function $o(n, t) {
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
  const a = /* @__PURE__ */ new Set(), c = Oo * n.baseCost;
  e.budget = c;
  const f = n.buildCost();
  let l = 0;
  const u = () => l * Bo + n.buildCost() - f, d = () => u() >= c;
  let h = !1;
  const g = () => {
    const m = Math.ceil(c - u()), w = h && m < Math.ceil(c);
    return h = !1, !w || e.extraBuilds >= Fo ? d() ? 0 : Math.max(1, m) : (e.extraBuilds++, Math.max(1, Math.ceil(c)));
  }, p = (m) => {
    if (!d())
      return e.builds++, l++, n.measure(m);
  }, b = (m) => [m.paper, dr(m)], M = (m, w, v) => {
    const S = Do(
      m.map(({ ray: E }) => E),
      w,
      (E) => p([...s, ...E]),
      { maxIterations: v }
    );
    return S?.rays.map((E, y) => ({ ray: E, edge: m[S.kept[y]].edge }));
  }, x = (m, w) => m.length === w.length && m.every(({ ray: v }, S) => Math.abs(v.height - w[S].ray.height) <= 1e-9 * v.chord), k = (m) => {
    if (m.length === 0 || s.length + m.length > Os) return !1;
    const w = n.edgeBase + s.length;
    let v = M(m, w, 1), S = !1;
    for (; v && v.length > 0; ) {
      const E = g();
      if (E === 0) break;
      const y = [...s, ...v.map(({ ray: O }) => b(O))];
      e.builds++;
      const I = n.build(y, E), N = I && "result" in I ? I : void 0, B = N ? Lo(N.analysis, w) : void 0;
      if (N && B.size === 0)
        return r = r.concat(
          v.map(({ ray: O, edge: A }, R) => ({
            node: w + R,
            kind: "hullEdge",
            edge: A,
            ...O.anchor === void 0 ? {} : { anchor: O.anchor }
          }))
        ), s = y, i = N, o = n.snapshot(), !0;
      if (n.restore(o), N && B.size < v.length) {
        v = v.filter((O, A) => !B.has(w + A)), h = !0;
        continue;
      }
      const U = I && !("result" in I) ? I : void 0;
      if (U) {
        const O = new Set(U.culprits.filter((A) => A >= w && A < w + v.length));
        if (O.size > 0 && O.size < v.length) {
          v = v.filter((A, R) => !O.has(w + R)), e.culpritRetries++, h = !0;
          continue;
        }
      }
      if (S) return !1;
      S = !0;
      const _ = M(v, w, ur);
      if (!_ || x(_, v)) return !1;
      v = _;
    }
    return !1;
  };
  for (let m = 1; m <= No && !d(); m++) {
    const { analysis: w } = i, v = [];
    for (const E of w.dropped) {
      const y = E.map((N) => w.points[N].paper.join(",")).join("|");
      if (a.has(y) || (a.add(y), s.length + v.length + 1 > Os)) continue;
      const I = Co(w, E);
      I && v.push(I);
    }
    if (v.length === 0) break;
    e.rounds = m;
    const S = (E, y) => y.map((I) => ({ ray: I, edge: E.edge }));
    if (k(v.flatMap((E) => S(E, E.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const E of v)
      for (const [y, I] of E.variants.entries()) {
        if (d()) break;
        if (k(S(E, I))) {
          e.perEdge++, y > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(o), e.cost = u(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const An = new Float64Array(1), Vo = new BigUint64Array(An.buffer);
function ut(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (An[0] = n, Vo[0] += n > 0 ? 1n : -1n, An[0]);
}
function Tt(n) {
  return -ut(-n);
}
const Fs = (() => {
  const n = 11102230246251565e-32;
  return ut(3 * n / (1 - 3 * n));
})(), xt = {
  add: (n, t) => [Tt(n[0] + t[0]), ut(n[1] + t[1])],
  sub: (n, t) => [Tt(n[0] - t[1]), ut(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [Tt(Math.min(...e)), ut(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (n) => n[0] <= 0 && n[1] >= 0 ? 0 : Math.min(Math.abs(n[0]), Math.abs(n[1])),
  absHi: (n) => Math.max(Math.abs(n[0]), Math.abs(n[1])),
  has0: (n) => n[0] <= 0 && n[1] >= 0
};
function Mn(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ut(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function We(n, t, e, s) {
  const r = ut(e + s);
  return [Tt(Tt(n - t) - r), ut(ut(n - t) + r)];
}
function Xo(n, t = 2) {
  const e = n.length - 1, s = ut(
    ut(Math.abs(n[e][0] - n[0][0])) + ut(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const l = Mn(c[f]);
      r = ut(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const i = Tt(1 - ut(4 * t * Fs)), o = ut(ut(s + r) / i), a = ut(ut(t * Fs) * o);
  return {
    e: n.map((c) => [
      ut(Mn(c[0]) + a),
      ut(Mn(c[1]) + a)
    ]),
    Cplus: o
  };
}
function Uo(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function Bs(n, t = 2) {
  const { e } = Xo(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= s; g++) {
    const p = We(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), b = We(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), M = xt.absLo(p), x = xt.absHi(p), k = xt.absLo(b), m = xt.absHi(b), w = Math.max(0, Tt(Math.sqrt(Tt(Tt(M * M) + Tt(k * k))))), v = ut(Math.sqrt(ut(ut(x * x) + ut(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(Tt(a[g - 1] + r[g])), c.push(ut(c[g - 1] + i[g]));
  const f = new Array(s + 1).fill(0), l = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = Tt(f[g + 1] + r[g + 1]), l[g] = ut(l[g + 1] + i[g + 1]);
  const u = Uo(n), d = [], h = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, Tt(a[g] / ut(a[g] + l[g]))), b = Math.min(1, ut(c[g] / Tt(c[g] + f[g])));
    d.push([p, b]), h.push(ut(Math.max(Math.abs(u[g] - p), Math.abs(u[g] - b))));
  }
  for (let g = 1; g <= s; g++) u[g] > u[g - 1] || (o = !1);
  return { I: d, E: h, r: u, e, ok: o };
}
const Ve = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Rs = (n) => [n[0], [-n[1][1], -n[1][0]]];
function zo(n, t, e, s) {
  const r = n.length - 1, i = (d, h, g, p) => [
    We(d[g][0], d[p][0], h[g][0], h[p][0]),
    We(d[g][1], d[p][1], h[g][1], h[p][1])
  ];
  let o = 0, a = -1;
  for (let d = 1; d <= r; d++) {
    const h = Math.hypot(n[d][0] - n[0][0], n[d][1] - n[0][1]);
    h > a && (a = h, o = d);
  }
  if (!(a > 0)) return !1;
  const c = i(n, e, o, 0), f = i(t, s, o, 0);
  if (xt.has0(c[0]) && xt.has0(c[1])) return !1;
  let l = !0, u = !0;
  for (let d = 1; d <= r; d++) {
    const h = i(t, s, d, 0), g = i(n, e, d, 0), p = Ve(h, c), b = Ve(g, f);
    xt.has0(xt.sub(p[0], b[0])) && xt.has0(xt.sub(p[1], b[1])) || (l = !1);
    const M = Ve(h, Rs(c)), x = Ve(Rs(g), f);
    if (xt.has0(xt.sub(M[0], x[0])) && xt.has0(xt.sub(M[1], x[1])) || (u = !1), !l && !u) return !1;
  }
  return l || u;
}
function Yo(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = Bs(n), o = Bs(t);
  if (!i.ok || !o.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(i.r[g] - o.r[g]) <= e || (a = !1), c = Math.max(c, i.E[g]), f = Math.max(f, o.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let g = 1; g <= r; g++) {
    if (i.I[g][1] < o.I[g][0] || o.I[g][1] < i.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ut(i.E[g] + o.E[g]), s);
    l.push(p);
    const b = ut(Math.abs(i.r[g] - o.r[g]));
    if (!(b <= e || b <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!zo(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const u = ut(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), b = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    d = Math.min(d, Tt(b - p));
  }
  const h = Math.max(e, Math.min(u, s));
  if (!(d > ut(h + u))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const qo = 256 * Number.EPSILON, gr = 4, jo = 1e-9;
function Go(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function Wo(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function Ko(n, t, e = gr) {
  const s = (i) => {
    let o = 0;
    for (let c = 1; c < i.length; c++)
      o += Math.sqrt(
        Math.pow(i[c][0] - i[c - 1][0], 2) + Math.pow(i[c][1] - i[c - 1][1], 2)
      );
    const a = Go(Wo(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = qo + e * (s(n) + s(t));
  return Math.min(r, jo);
}
function Ho(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const c = (v, S) => Math.abs(t[S + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === S && s[v] === !0;
  let f = o, l = -1, u = a, d = -1;
  for (let v = 0; v < o; v++)
    for (let S = 0; S < a; S++)
      c(v, S) && (f = Math.min(f, v), l = Math.max(l, v), u = Math.min(u, S), d = Math.max(d, S));
  if (l < 0) return { illstToMerc: r, mercToIllst: i };
  const h = l - f + 1, g = d - u + 1, p = g + 1, b = new Int32Array((h + 1) * p), M = new Float64Array((h + 1) * p), x = new Uint8Array((h + 1) * p), k = (v, S, E, y) => v > E || v === E && S < y;
  for (let v = 1; v <= h; v++)
    for (let S = 1; S <= g; S++) {
      const E = v * p + S, y = E - p, I = E - 1;
      let N = b[y], B = M[y], U = 0;
      k(b[I], M[I], N, B) && (N = b[I], B = M[I], U = 1);
      const _ = f + v - 1, O = u + S - 1;
      if (c(_, O)) {
        const A = y - 1, R = b[A] + 1, C = M[A] + Math.abs(t[O + 1][3] - n[_ + 1][3]);
        k(R, C, N, B) && (N = R, B = C, U = 2);
      }
      b[E] = N, M[E] = B, x[E] = U;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = x[m * p + w];
    if (v === 2) {
      const S = f + m - 1 + 1, E = u + w - 1 + 1;
      r[S] = E, i[E] = S, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function pr(n, t, e, s = gr) {
  const r = On(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = Ko(n, t, s);
  let o;
  e === "perPoint" && Yo(n, t, i).ok && (o = n.map(() => !0));
  const a = [n, t].map((h) => {
    const g = h.map((b, M, x) => {
      if (M === 0) return 0;
      const k = x[M - 1];
      return Math.sqrt(
        Math.pow(b[0] - k[0], 2) + Math.pow(b[1] - k[1], 2)
      );
    }), p = g.reduce((b, M, x) => x === 0 ? [0] : (b.push(b[x - 1] + M), b), []);
    return p.map((b, M, x) => {
      const k = b / x[x.length - 1];
      return [h[M], g[M], p[M], k];
    });
  }), { illstToMerc: c, mercToIllst: f } = Ho(a[0], a[1], i, o), l = [c, f], u = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= i) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((b, M) => {
      if (M === 0 || M === h.length - 1) return;
      const x = b[0], k = b[3], m = l[g][M];
      if (m >= 0) {
        g === 0 && d.push([x, p[m][0], k]);
        return;
      }
      if (!u(k, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], S = p[w + 1], E = v[3], y = S[3];
          if (E < k && y > k) {
            const I = (k - E) / (y - E), N = [
              (S[0][0] - v[0][0]) * I + v[0][0],
              (S[0][1] - v[0][1]) * I + v[0][1]
            ];
            d.push(
              g === 0 ? [x, N, k] : [N, x, k]
            );
            return;
          }
        }
    });
  }), d.sort((h, g) => h[2] - g[2]);
}
const mr = /* @__PURE__ */ new WeakSet();
function Jo(n) {
  mr.add(n);
}
function wr(n) {
  return n !== void 0 && mr.has(n);
}
const Qo = 5e-3, Zo = 0.999, Ps = 1e-9, ta = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Cs(n, t) {
  const e = qe(n, t), s = ta(n, t) - e * 10;
  return s < Ps ? [e, (e + 35) % 36] : s > 10 - Ps ? [e, (e + 1) % 36] : [e];
}
function Ds(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], i = n[(s + 1) % n.length], o = Math.sign(ct(r[0], r[1], i[0], i[1], t[0], t[1]));
    if (o === 0) return !1;
    if (e === 0) e = o;
    else if (o !== e) return !1;
  }
  return e !== 0;
}
class Pn {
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
      const u = ie(r.map((d) => s(d)[l]));
      for (const [d, h] of u)
        this.hullVertices.add(r[d]), this.hullVertices.add(r[h]);
      return u.map(([d]) => s(r[d])[l]);
    };
    this.hull = { forw: o("forw"), bakw: o("bakw") };
    const a = t.gcps.map((l) => s(l).forw[0]), c = t.gcps.map((l) => s(l).forw[1]);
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
    for (const l of r) {
      const { forw: u } = s(l), d = this.forwDistance(u);
      if (d !== 0)
        for (const h of Cs(u, this.centroid.forw))
          d > this.binMax[h] && (this.binMax[h] = d, f[h] = l);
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
    const s = new Set(t.ring);
    return e.every((r) => s.has(r)) ? new Pn(t) : null;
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
      const a = this.ring[o], c = this.ring[(o + 1) % this.ring.length], f = c[0] - a[0], l = c[1] - a[1], u = f * r - l * s;
      if (u === 0) continue;
      const d = (f * (a[1] - e[1]) - l * (a[0] - e[0])) / u, h = (s * (a[1] - e[1]) - r * (a[0] - e[0])) / u;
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
        const f = c.vertex, { forw: l, bakw: u } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(u) < Zo) || c.gcp && (l[0] === s.minx || l[0] === s.maxx || l[1] === s.miny || l[1] === s.maxy))
          return;
        c.counted && (r -= l[0], i -= l[1], o--);
      }
      if (c.to) {
        const { forw: f, bakw: l } = c.to;
        if (!Ds(this.hull.forw, f) || !Ds(this.hull.bakw, l) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const u = this.forwDistance(f);
        if (u > 0) {
          for (const d of Cs(f, this.centroid.forw))
            if (!(u < this.binMax[d])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        c.counted && (r += f[0], i += f[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= Qo * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const ea = 1e-6;
function Ls(n, t) {
  const e = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [i, o, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (f) => e(i[f], o[f]) <= ea * Math.max(e(i[f], a[f]), e(o[f], a[f]))
    ) && s.push(na(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const na = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, $s = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), sa = 1024 * 2 ** -51, ra = 1024 * Number.EPSILON;
function ia(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= sa + ra * Math.max(Math.abs(n), Math.abs(t));
}
class oa {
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
   * 帯（補助頂点・重心）を更新しなくてよいかを判定するための量（設計書 §6.3）。最初に要るときに 1 回だけ作る。
   * 判定できない網（world file 外周・補助頂点の輪が閉じなかった網）では null。
   */
  band() {
    return this.bandStats === void 0 && (this.bandStats = Pn.of(this)), this.bandStats;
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
      const [i, o] = Js(e, r);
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
      for (const i of Ls(s, r)) e.add(i);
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
        if (!_e(s.map((o) => [o[r][0], o[r][1]]))) continue;
        const i = this.legacyNeedles;
        if (!(i && Ls(e, s).some((o) => i.has(o))))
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
        ia(a, o[c]) || s++;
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
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return o.strict_status = f, o.tins_points = [
      [...t.triangles.values()].map(
        (l) => l.map((u) => i.get(u))
      )
    ], !c && f === "strict_error" && e.kinks_points && (o.kinks_points = e.kinks_points), o.yaxisMode = e.yaxisMode, o.vertexMode = e.vertexMode, o.strictMode = e.strictMode, e.bounds ? (o.bounds = e.bounds, o.boundsPolygon = e.boundsPolygon, e.hasXy && (o.xy = e.xy), e.hasWh && (o.wh = e.wh)) : o.wh = e.wh, o.edges = this.edges.map(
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
function Vs(n, t, e = {}) {
  if (n.version !== void 0 && n.version < 3)
    return { reason: "v2" };
  if (n.strict_status === "loose" || n.tins_points.length !== 1)
    return { reason: "loose" };
  const s = n.outerTransform, r = s === "worldFile" && n.yaxisMode === "follow" ? 1 : -1, i = n.points, o = n.edgeNodes ?? [], a = n.vertices_points ?? [], c = i.length, f = (w) => {
    if (typeof w == "number") return i[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? o[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let l = 0, u = 0;
  for (const w of n.tins_points[0]) {
    const [v, S, E] = w.map(f);
    if (!v || !S || !E) return { reason: "inconsistent" };
    const y = $s(v[0], S[0], E[0]);
    u += y, l += y * $s(v[1], S[1], E[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new Ze(r, u < 0 ? -1 : 1), h = new oa(d, {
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
  i.forEach(([w, v], S) => {
    const E = e.points?.[S] ?? S, y = d.addVertex({ kind: "gcp", id: E }, w, v);
    h.gcps.push(y), h.pointVertex.set(E, y), g.set(S, y);
  });
  const p = n.edges ?? [];
  if (h.edges = p.map(
    ([w, v, [S, E]], y) => ({
      id: e.edges?.[y] ?? y,
      start: g.get(S),
      end: g.get(E),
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
  o.forEach(([w, v], S) => {
    const E = b.get(S);
    let y;
    if (E !== void 0) {
      const I = h.edges[E];
      y = d.addVertex(
        { kind: "edgeNode", edge: I.id, order: I.nodes.length },
        w,
        v,
        [Ge(I.id)]
      ), I.nodes.push(y);
    } else
      y = d.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${S}`, y);
  });
  for (const w of h.edges) {
    const v = Ge(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], S) => {
    const E = d.addVertex({ kind: "boundary", order: S }, w, v, [
      ue
    ]);
    h.ring.push(E), g.set(`b${S}`, E);
  });
  const M = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < o.length; w++) {
    if (b.has(w)) continue;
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
    const [v, S, E] = w.map((y) => g.get(y));
    d.addTriangle(v, S, E);
  }
  const x = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const S = x(w), E = x(v);
    if (S === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(S, E, zt);
  }
  const k = [...h.gcps, ...h.nodeOrder()], m = ie(
    k.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(k[w], k[v]) && d.setFlag(k[w], k[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const aa = 3, mt = (n) => ({ ok: !1, reason: n }), vr = { overlap: 0, forbidden: 0, polish: 0 }, Xs = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), Ke = (n, t) => n[0] === t[0] && n[1] === t[1];
function tn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const c = n.positive(a);
    return c !== void 0 && c.every((f, l) => Xs(s(f), s(c[(l + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const c = n.positive(o);
    if (!c) break;
    let f, l = !1;
    for (let u = 0; u < 3 && f === void 0; u++) {
      const d = c[u], h = c[(u + 1) % 3];
      Xs(s(d), s(h), t) >= 0 || (l = !0, f = n.byEdge.get(at(d, h)).find((g) => g !== o));
    }
    if (!l) return { triangle: o, path: i };
    if (f === void 0) break;
    o = f, i.push(o);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function br(n, t, e) {
  const s = (o) => n.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = n.triangles.get(i[o]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (zt | Pt)))
        for (const l of n.byEdge.get(f)) {
          if (r.has(l)) continue;
          const u = n.positive(l);
          if (!u) continue;
          const [d, h, g] = u.map(s);
          Je(
            d[0],
            d[1],
            h[0],
            h[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * fr > 0 && (r.add(l), i.push(l));
        }
    }
  }
  return r;
}
function Us(n, t, e, s) {
  const r = tn(n, t, s);
  if (!r) return;
  const i = (f) => n.vertices.get(f).forw, o = (f) => {
    const l = n.triangles.get(f);
    for (let u = 0; u < 3; u++) {
      const d = i(l[u]), h = i(l[(u + 1) % 3]);
      if (ze(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const l = n.triangles.get(c[f]);
    for (let u = 0; u < 3; u++)
      for (const d of n.byEdge.get(at(l[u], l[(u + 1) % 3])))
        a.has(d) || !o(d) || (a.add(d), c.push(d));
  }
  return a;
}
function en(n, t, e) {
  if (e?.force) return () => n.resetBand();
  const s = n.band(), r = s?.keeps(n, t);
  if (!(!s || !r))
    return () => s.commit(r);
}
function nn(n, t, e, s) {
  let r = t, i;
  for (let o = 0; o <= aa; o++) {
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
function sn(n, t, e, s) {
  const { mesh: r } = n, i = (m) => e && m === e.vertex ? e : r.vertices.get(m), o = /* @__PURE__ */ new Set(), a = [], c = [], f = [], l = r.triangles.keys().next().value;
  if (l === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) o.add(v);
    const w = r.vertices.get(e.vertex);
    if (!Ke(e.forw, w.forw)) {
      const v = tn(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((S) => S !== e.vertex && Ke(r.vertices.get(S).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const S of v.path) o.add(S);
        for (const S of br(r, e.forw, v.triangle)) o.add(S);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, S = Us(r, r.vertices.get(v).forw, e.forw, l);
      if (!S) return mt("pointOutside");
      for (const E of S) o.add(E);
    }
  }
  const u = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const N = [w.start, ...w.nodes, w.end];
      for (let B = 0; B + 1 < N.length; B++) f.push([N[B], N[B + 1]]);
      if (w.nodes.length === 0)
        for (const B of r.byEdge.get(at(w.start, w.end)) ?? []) o.add(B);
      for (const B of w.nodes) {
        if (n.supplements.some((U) => U.edge.includes(B) || U.anchor === B))
          return mt("unsupported");
        for (const U of r.byVertex.get(B)) o.add(U);
        c.push(B), a.push({ vertex: B, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), S = i(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, y = E ? pr(
      [v.forw, ...m.forwNodes, S.forw],
      [v.bakw, ...m.bakwNodes, S.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      wr(n) ? "legacy" : "perPoint"
    ).map(([N, B]) => [N, B]) : [];
    if (E && y.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), u.push({ spec: m, nodes: y });
    for (const [N, B] of y)
      a.push({ to: { forw: N, bakw: B }, gcp: !1, counted: !0 });
    const I = [v.forw, ...y.map(([N]) => N), S.forw];
    for (let N = 0; N + 1 < I.length; N++) {
      const B = Us(r, I[N], I[N + 1], l);
      if (!B) return mt("pointOutside");
      for (const U of B) o.add(U);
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
  const d = en(n, a, s);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], b = [], M = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of u) {
    const { edge: v } = m, S = Ge(v.id);
    if (m.fresh)
      for (const I of [v.start, v.end]) {
        const { groups: N } = r.vertices.get(I);
        N.includes(S) || (N.push(S), b.push({ vertex: I, group: S }));
      }
    const E = w.map(
      ([I, N], B) => r.addVertex({ kind: "edgeNode", edge: v.id, order: B }, I, N, [S])
    );
    g.push(...E), M.set(m, E);
    const y = [v.start, ...E, v.end];
    for (let I = 0; I + 1 < y.length; I++)
      p.push([y[I], y[I + 1], zt]);
  }
  const x = {
    added: g,
    removed: h,
    moved: e ? [e.vertex] : []
  };
  let k;
  if (o.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      k = mt("constraint");
    else {
      for (const [m, w] of f) r.clearFlag(m, w, zt);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, k = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: vr, vertices: x };
    }
  else
    k = nn(
      r,
      o,
      {
        move: e ? /* @__PURE__ */ new Map([[e.vertex, { forw: e.forw, bakw: e.bakw }]]) : void 0,
        add: g,
        remove: c,
        release: f,
        constrain: p
      },
      x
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
      const v = Ge(w.id);
      for (const S of [w.start, w.end]) {
        const { groups: E } = r.vertices.get(S), y = E.indexOf(v);
        y !== -1 && E.splice(y, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = M.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return k;
}
function ca(n, t, e, s) {
  const { mesh: r } = n, i = n.pointVertex.get(t);
  if (i === void 0) return mt("unknownPoint");
  const o = r.vertices.get(i), a = pt(e.forw ?? o.forw), c = pt(e.bakw ?? o.bakw), l = n.edges.filter(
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
  if (l.length === 0 && Ke(a, o.forw)) {
    const u = en(
      n,
      [{ vertex: i, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      s
    );
    if (!u) return mt("unsupported");
    const d = r.star(i);
    if (d.size === 0) return mt("unsupported");
    const h = (p) => p === i ? { ...o, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [b, M, x] = r.triangles.get(p);
      return r.okNew(b, M, x, h);
    }))
      return r.relocate(i, a, c), u(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: vr,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return sn(n, l, { vertex: i, forw: a, bakw: c }, s);
}
function fa(n, t, e, s, r, i) {
  const { mesh: o } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = o.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const c = en(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    i
  );
  if (!c) return mt("unsupported");
  const f = tn(o, e, a);
  if (!f) return mt("pointOutside");
  if (o.triangles.get(f.triangle).some((h) => Ke(o.vertices.get(h).forw, e)))
    return mt("duplicate");
  const u = o.addVertex({ kind: "gcp", id: t }, e, s), d = nn(
    o,
    br(o, e, f.triangle),
    { add: [u] },
    { added: [u], removed: [], moved: [] }
  );
  return d.ok ? (c(), n.gcps.splice(r ?? n.gcps.length, 0, u), n.pointVertex.set(t, u), d) : (o.dropVertex(u), d);
}
function la(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((f) => f.start === r || f.end === r) || n.supplements.some(
    (f) => f.edge.includes(r) || f.anchor === r
  ))
    return mt("unsupported");
  const i = en(
    n,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!i) return mt("unsupported");
  const o = s.star(r);
  if (o.size === 0) return mt("unsupported");
  const a = s.vertices.get(r).ref, c = nn(
    s,
    o,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (i(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), c;
}
function ua(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  const i = new Set(
    n.supplements.filter((a) => a.edge.includes(s) || a.anchor === s).map((a) => a.vertex)
  ), o = (a) => a.edge.some((c) => i.has(c)) || a.anchor !== void 0 && i.has(a.anchor);
  if (n.supplements.some((a) => !i.has(a.vertex) && o(a)))
    return [mt("unsupported")];
  for (const a of [...n.supplements]) {
    if (!a.edge.includes(s) && a.anchor !== s) continue;
    const c = e.star(a.vertex), f = e.vertices.get(a.vertex).ref, l = nn(
      e,
      c,
      { remove: [a.vertex] },
      { added: [], removed: [f], moved: [] }
    );
    if (r.push(l), !l.ok) break;
    n.supplements.splice(n.supplements.indexOf(a), 1), n.resetBand();
  }
  return r;
}
function ha(n, t, e, s, r = [], i = [], o, a) {
  if (n.edges.some((d) => d.id === t)) return mt("idInUse");
  const c = n.pointVertex.get(e), f = n.pointVertex.get(s);
  if (c === void 0 || f === void 0 || c === f)
    return mt("unknownPoint");
  const l = {
    id: t,
    start: c,
    end: f,
    forwNodes: r.map(pt),
    bakwNodes: i.map(pt),
    nodes: []
  }, u = sn(
    n,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: r, bakwNodes: i }],
    void 0,
    a
  );
  return u.ok && n.edges.splice(o ?? n.edges.length, 0, l), u;
}
function da(n, t, e) {
  const s = n.edges.find((i) => i.id === t);
  if (!s) return mt("unknownEdge");
  const r = sn(
    n,
    [{ edge: s, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && n.edges.splice(n.edges.indexOf(s), 1), r;
}
function ga(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? sn(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function pa(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (L) => e.vertices.get(L), i = new Set(n.supplements.map(({ vertex: L }) => L)), o = [...n.gcps, ...n.nodeOrder()], a = o.filter((L) => !i.has(L));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const L of a)
    c += r(L).forw[0], f += r(L).forw[1];
  const l = [c / a.length, f / a.length], u = e.triangles.keys().next().value, d = u === void 0 ? void 0 : tn(e, l, u);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [h, g, p] = e.triangles.get(d.triangle).map(r), b = (g.forw[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (g.forw[1] - h.forw[1]);
  if (b === 0) return { ok: !1, reason: "bandFailed" };
  const M = ((l[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (l[1] - h.forw[1])) / b, x = ((g.forw[0] - h.forw[0]) * (l[1] - h.forw[1]) - (l[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / b, k = {
    forw: l,
    bakw: [
      h.bakw[0] + M * (g.bakw[0] - h.bakw[0]) + x * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + M * (g.bakw[1] - h.bakw[1]) + x * (p.bakw[1] - h.bakw[1])
    ]
  }, m = n.centroid?.forw ?? l, w = {};
  for (const L of ["forw", "bakw"])
    for (const [z] of ie(a.map((X) => r(X)[L]))) {
      const X = r(a[z]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = n.gcps.map((L) => r(L).forw[0]), S = n.gcps.map((L) => r(L).forw[1]), E = Math.min(...v), y = Math.max(...v), I = Math.min(...S), N = Math.max(...S), B = {
    convexBuf: w,
    centroid: k,
    allGcps: o.map((L) => ({ forw: r(L).forw, bakw: r(L).bakw })),
    minx: E,
    maxx: y,
    miny: I,
    maxy: N
  }, U = s ? (L) => rr(L, s) : t === "birdeye" ? sr : nr, _ = new Set(n.ring.map((L) => qe(r(L).forw, m))), O = /* @__PURE__ */ new Set();
  for (let L = 0; L < 36; L++) _.has(L) || O.add(L);
  const A = n.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && n.ring.length < 36 ? { skipBins: O } : void 0, R = A ? [A, void 0] : [void 0], C = ie(o.map((L) => r(L).forw)), D = n.ring.map((L) => r(L).ref), T = y - E, F = N - I;
  let V = "bandFailed";
  for (const L of R) for (const z of Fn) {
    const X = U(
      {
        ...B,
        ...L ? { ring: L } : {},
        minx: E - z * T,
        maxx: y + z * T,
        miny: I - z * F,
        maxy: N + z * F
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: W }) => W.every(Number.isFinite)) || !s && (!de(X.map((W) => W.forw), k.forw, -1) || !de(X.map((W) => W.bakw), k.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, q = lr(Y, { vertices: X, hull: C });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      V = "bandFailed";
      continue;
    }
    return n.ring = Y.ring, s || (n.centroid = k), n.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: D,
      addedVertices: Y.ring,
      margin: z
    };
  }
  return { ok: !1, reason: V };
}
const He = (n, t) => t ? [n[0], -1 * n[1]] : n;
function ma(n, t, e) {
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
  }, l = (...h) => {
    for (const g of h)
      if (!Me(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, u = (h, g) => {
    const p = On(h.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const h of t)
    switch (h.type) {
      case "addPoint": {
        if (!Number.isInteger(h.id) || r.includes(h.id))
          throw new Error(`applyEdits: 対応点の id ${h.id} は使えません`);
        l(h.forw, h.bakw);
        const g = f(h.position, s.length);
        s.splice(g, 0, [h.forw, He(h.bakw, e)]), r.splice(g, 0, h.id);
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
        h.forw && l(h.forw), h.bakw && l(h.bakw), s[g] = [
          h.forw ?? s[g][0],
          h.bakw ? He(h.bakw, e) : s[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(h.id) || o.includes(h.id))
          throw new Error(`applyEdits: 必須エッジの id ${h.id} は使えません`);
        if (a(h.start), a(h.end), h.start === h.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        u(h.forwNodes, h.bakwNodes), l(...h.forwNodes, ...h.bakwNodes);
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
        u(h.forwNodes, h.bakwNodes), l(...h.forwNodes, ...h.bakwNodes), i[g] = { ...i[g], forwNodes: h.forwNodes, bakwNodes: h.bakwNodes };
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
const zs = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Ys(n, t, e, s, r = !1) {
  const { mesh: i } = n, o = [...i.bad].sort((y, I) => y - I), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (y) => JSON.stringify(y), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (y, I) => {
    switch (y.type) {
      case "addPoint":
        return fa(n, y.id, y.forw, He(y.bakw, e), y.position, I);
      case "removePoint":
        return la(n, y.id, I);
      case "movePoint":
        return ca(
          n,
          y.id,
          { forw: y.forw, bakw: y.bakw ? He(y.bakw, e) : void 0 },
          I
        );
      case "addEdge":
        return ha(n, y.id, y.start, y.end, y.forwNodes, y.bakwNodes, y.position, I);
      case "removeEdge":
        return da(n, y.id, I);
      case "replaceEdgeNodes":
        return ga(n, y.id, y.forwNodes, y.bakwNodes, I);
    }
  };
  let g = r && s !== void 0, p = !1;
  const b = (y) => {
    for (const I of y.removed)
      c.delete(I) || a.add(I);
    for (const I of y.added) c.add(I);
    for (const I of y.vertices.removed) l.set(f(I), I);
    for (const I of y.vertices.added) u.add(I);
    for (const I of y.vertices.moved) d.add(I);
  };
  for (const y of t) {
    let I = h(y);
    if (!I.ok && I.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (y.type === "removePoint")
        for (const N of ua(n, y.id)) {
          if (!N.ok) return { ok: !1, reason: zs(N.reason) };
          b(N), p = !0, g = !0;
        }
      I = h(y, { force: !0 }), I.ok && (g = !0);
    }
    if (!I.ok) return { ok: !1, reason: zs(I.reason) };
    b(I);
  }
  if (g) {
    const y = pa(n, s.vertexMode);
    if (!y.ok) return { ok: !1, reason: y.reason };
    for (const I of y.removed)
      c.delete(I) || a.add(I);
    for (const I of y.added) c.add(I);
    for (const I of y.removedVertices) l.set(f(I), I);
    for (const I of y.addedVertices) u.add(I);
  }
  const M = /* @__PURE__ */ new Map(), x = [];
  for (const y of d) {
    const I = i.vertices.get(y);
    I && !u.has(y) && M.set(f(I.ref), { ref: I.ref, forw: I.forw, bakw: I.bakw });
  }
  for (const y of u) {
    const I = i.vertices.get(y);
    if (!I) continue;
    const N = f(I.ref), B = { ref: I.ref, forw: I.forw, bakw: I.bakw };
    l.delete(N) ? M.set(N, B) : x.push(B);
  }
  const k = /* @__PURE__ */ new Set();
  for (const y of l.keys())
    M.has(y) && k.add(y);
  for (const y of k) l.delete(y);
  let m;
  const w = (y) => {
    m = m ? [Math.min(m[0], y[0]), Math.min(m[1], y[1]), Math.max(m[2], y[0]), Math.max(m[3], y[1])] : [y[0], y[1], y[0], y[1]];
  }, v = [];
  for (const y of c) {
    const I = i.triangles.get(y);
    if (!I) continue;
    const N = I.map((B) => {
      const U = i.vertices.get(B);
      return w(U.forw), U.ref;
    });
    v.push({ id: y, vertices: N });
  }
  for (const { forw: y } of M.values()) w(y);
  const S = [...i.bad].sort((y, I) => y - I), E = S.length !== o.length || S.some((y, I) => y !== o[I]);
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
      ...M.size > 0 ? { movedVertices: [...M.values()] } : {},
      ...l.size > 0 ? { removedVertices: [...l.values()] } : {},
      ...x.length > 0 ? { addedVertices: x } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: S } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const qs = 2.00704, js = 3.00001, wa = 12, va = 4, Gs = 1, Ws = 4, ba = 8, ya = 24;
function xa(n) {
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
const Ks = /* @__PURE__ */ Symbol("supplement pairs out of budget"), ka = 32, Hs = 1e-6, Ma = 24;
class ot extends Ln {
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
  /** 輪を広げるときに、いちばん外の点の外側へ余裕を取って組んでいる（MaplatTin#133。`updateTin()` の中だけ）。 */
  ringClearance = !1;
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
    const s = this.yaxisMode === ot.YAXIS_FOLLOW, r = ma(this.currentInputs(), t, s);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => pn(c[0], a)))
        i = "unsupported";
      else {
        const c = Ys(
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
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === ot.STATUS_LOOSE ? [] : Ss(this.tins.forw.features);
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
      yr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? qs : js;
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
    this.syncFromMesh(), this.edges = $n(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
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
    o.push(t[0]), this.boundsPolygon = he([o]), this.xy = [e, r], this.wh = [s - e, i - r], this.vertexMode = ot.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? qs : js, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    }), this.strict_status === ot.STATUS_LOOSE ? (t.tins_points[1] = [], this.tins.bakw.features.map((e) => {
      t.tins_points[1].push(
        ["a", "b", "c"].map(
          (s) => e.properties[s].index
        )
      );
    })) : this.strict_status === ot.STATUS_ERROR && this.kinks?.bakw && (t.kinks_points = this.kinks.bakw.features.map(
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
    const s = (h) => (h !== "disabled" && (this.originIncremental = !1, this.strict_status === ot.STATUS_STRICT && (this.strict_status = h === "notStrict" || h === "boundary" ? ot.STATUS_ERROR : void 0)), { ok: !1, reason: h });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, s("inconsistent");
    }
    if (!this.incremental) return s("disabled");
    const r = this.yaxisMode === ot.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], b) => {
      const [M, x] = this.points[b];
      return g[0] === M[0] && g[1] === M[1] && p[0] === x[0] && (r ? -1 * p[1] : p[1]) === x[1];
    })) || e?.edges && JSON.stringify($n(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const i = this.edgeNodes ?? [], o = (h) => {
      const g = h.edgeNodes;
      return g.length + this.supplementRecords.length === i.length && g.every((b, M) => b.every((x, k) => x[0] === i[M][k][0] && x[1] === i[M][k][1])) ? h.edges : void 0;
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
    const f = Vs(t, a);
    if (!("model" in f)) return s(f.reason);
    const { model: l } = f, u = l.mesh.audit();
    if (u.nonManifoldEdges > 0 || u.orphanVertices > 0 || !u.indexMatches) return s("inconsistent");
    if (u.bad.length > 0 || u.forwFolds > 0) return s("notStrict");
    if (!u.boundarySimple) return s("boundary");
    if (u.missingRequired > 0) return s("requiredEdge");
    if (u.forbiddenBoundary > 0) return s("forbidden");
    const d = t.vertices_params;
    return l.verticesParamsMismatch(d) > 0 ? s("verticesParams") : l.worldFileMismatches() > 0 ? s("inconsistent") : (l.markLegacyNeedles(), this.mesh = l, this.meshFailure = void 0, c && Jo(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Ys(this.mesh, [], this.yaxisMode === ot.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
    if (!t.ok) return;
    const e = this.mesh.hasCollapsedTriangles() ? ot.STATUS_ERROR : t.patch.strict_status;
    return this.afterLocalEdit(e, !1), { revision: this.editRevision, mode: "local", boundaryStale: !1, ...t.patch, strict_status: e };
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
    const { mesh: r } = s, i = r.audit();
    e.badTriangles = i.bad.length + (i.bad.length === 0 && s.hasCollapsedTriangles() ? 1 : 0), e.forwFolds = i.forwFolds, e.nonManifoldEdges = i.nonManifoldEdges, e.indexMatches = i.indexMatches && i.badMatches && i.orphanVertices === 0, e.boundarySimple = i.boundarySimple && s.worldFileMismatches() === 0, e.missingRequiredEdges = i.missingRequired, e.boundaryOnlyTriangles = i.forbiddenBoundary, e.remainingForbiddenTriangles = i.forbiddenEdge;
    const o = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Ln();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(o)));
      let c = 0, f = 0;
      const l = o.yaxisMode === ot.YAXIS_FOLLOW;
      for (const [u, d] of o.points) {
        const h = l ? [d[0], -1 * d[1]] : d, g = a.transform(u, !1), p = a.transform(h, !0);
        c = Math.max(c, g ? Math.hypot(g[0] - h[0], g[1] - h[1]) : 1 / 0), f = Math.max(f, p ? Math.hypot(p[0] - u[0], p[1] - u[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: c, backward: f };
    } catch {
    }
    for (const c of ["forw", "bakw"]) {
      const f = [...r.triangles.values()].map((l) => {
        const u = l.map((d) => r.vertices.get(d)[c]);
        return [...u, u[0]];
      });
      e.sweepKinks += Ue(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Hs && e.gcpRoundTrip.backward <= Hs || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
  calculateStrictTin(t = ps) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (r) => me(r)
    );
    this.tins.bakw = yt(t);
    const e = {};
    this.tins.forw.features.forEach((r, i) => {
      const o = this.tins.bakw.features[i];
      ar(e, { forw: r, bakw: o });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    uo(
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
      return Ue(r, t);
    });
    e[0].length === 0 && e[1].length === 0 ? (this.strict_status = ot.STATUS_STRICT, delete this.kinks) : (this.strict_status = ot.STATUS_ERROR, this.kinks = {
      forw: yt(e[0]),
      bakw: yt(e[1])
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
    return this.useV2Algorithm || this.strict_status !== ot.STATUS_STRICT || !this.hasCollapsedTriangles() ? !1 : this.strictMode !== ot.MODE_STRICT ? !0 : (this.strict_status = ot.STATUS_ERROR, !1);
  }
  /**
   * 地理面・紙面のどちらかでつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が残るか。
   *
   * @param withBoundaryVertex true なら、補助頂点を含む三角形だけを見る
   */
  hasCollapsedTriangles(t = !1) {
    const e = Ss(this.tins?.forw?.features ?? []);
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
    if (this.useV2Algorithm || !this.useSupplementPairs || this.strict_status !== ot.STATUS_STRICT || !this.tins?.forw || !this.pointsSet || !this.hasCollapsedTriangles()) return;
    const t = ["a", "b", "c"], e = (m) => m.map(String).sort().join("|"), s = this.tins.forw.features, r = s.map((m) => {
      const w = m.geometry.coordinates[0];
      return {
        ids: t.map((v) => m.properties[v].index),
        paper: [w[0], w[1], w[2]],
        geo: t.map((v) => m.properties[v].geom)
      };
    }), i = this.pointsSet.forw.features, o = (m) => i[m].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([m, w]) => vo(o(m), o(w)))
    ), c = (this.edgeNodes ?? []).length, f = bo(r, a, c);
    if (!f) return;
    const l = new Set(f.triangles.map(({ ids: m }) => e(m))), u = (m) => l.has(e(t.map((w) => m.properties[w].index))), d = new Set(r), h = f.triangles.filter((m) => !d.has(m)).map(
      (m) => he([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => me(m));
    this.tins = {
      forw: yt([...s.filter(u), ...h]),
      bakw: yt([...g.filter(u), ...h.map((m) => me(m))])
    };
    const p = [], b = [], M = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: S, anchor: E } of f.added) {
      const y = Vt(w, v, m);
      p.push(y), b.push(Ht(y)), M.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: S, anchor: E }), this.edgeNodes.push([w, v]);
    }
    const x = (m) => String(m.properties.target.index).startsWith("b"), k = (m, w) => {
      const v = m.findIndex(x), S = v < 0 ? m.length : v;
      return yt([...m.slice(0, S), ...w, ...m.slice(S)]);
    };
    this.pointsSet = {
      forw: k(this.pointsSet.forw.features, p),
      bakw: k(this.pointsSet.bakw.features, b),
      edges: this.pointsSet.edges
    }, this.supplementRecords = [...this.supplementRecords, ...M], this.addIndexedTin();
  }
  /**
   * 点群セットを生成します。
   * GCP と中間エッジノードを GeoJSON Point に変換し、後続の三角分割に備えます。
   *
   * 中継点の突き合わせは、この網が旧方式でしか再現できない（`restoreMesh` で旧方式だけが一致した）と
   * 覚えている間は旧方式、それ以外は新方式（既定）を使う。
   */
  generatePointsSet() {
    const t = this.buildPointsSet(wr(this.mesh) ? "legacy" : "perPoint");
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
      Sa(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], l = Vt(c, f, a);
      e.forw.push(l), e.bakw.push(Ht(l));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      _a(o[a][2], this.points.length, a), Ea(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const c = o[a][2], f = Object.assign([], o[a][0]), l = Object.assign([], o[a][1]);
      if (f.length === 0 && l.length === 0) {
        s.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), l.unshift(this.points[c[0]][1]), l.push(this.points[c[1]][1]), pr(f, l, t).forEach((u, d, h) => {
        r[i] = [
          u[0],
          u[1]
        ];
        const g = Vt(
          u[0],
          u[1],
          `e${i}`
        );
        i++, e.forw.push(g), e.bakw.push(Ht(g)), d === 0 ? s.push([c[0], e.forw.length - 1]) : s.push([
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
    if (!this.points.reduce((c, f) => c && (i ? pn(f[0], i) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= s && f[0][1] <= r), !0))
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
      const t = this.mesh.inputs();
      this.points = t.points, this.edges = t.edges, this.pointIds = t.pointIds, this.edgeIds = t.edgeIds, this.edgeNodes = void 0;
    }
    this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.ringClearance = !1, this.rebuildAll(), this.relieveCollapsedTriangles(), !this.retryWithRingClearance() && this.finalizeStrictStatus() && this.rebuildAll(ot.MODE_LOOSE), this.finishUpdate();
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
    if (this.useV2Algorithm || this.strict_status !== ot.STATUS_STRICT || this.compiledOuter?.outerTransform === "worldFile" || !this.hasCollapsedTriangles(!0)) return !1;
    this.ringClearance = !0;
    let t = !1;
    try {
      this.rebuildAll(), this.relieveCollapsedTriangles(), t = this.isStrict() && !this.hasCollapsedTriangles();
    } catch {
    }
    return t ? (this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = { ...this.lastBoundaryDiagnostics, ringClearance: !0 }), !0) : (this.ringClearance = !1, this.strictMode === ot.MODE_STRICT ? (this.rebuildAll(), this.relieveCollapsedTriangles(), !1) : (this.rebuildAll(ot.MODE_LOOSE), !0));
  }
  /** `updateTin()` の最後: 局所更新のスイッチが入っていれば、採用した三角網を取り込む。 */
  finishUpdate() {
    if (this.incremental) {
      const t = Vs(this.getCompiled(), this.pointsSet.edges, {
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
    e !== ot.MODE_STRICT && e !== ot.MODE_LOOSE && (e = ot.MODE_AUTO);
    const s = !this.useV2Algorithm, r = this.requestedWorldFile;
    if (r && !s) throw new Error("V2 では world file 外周を使えません");
    let i, o, a, c, f;
    if (s) {
      if (this.bounds) {
        const F = this.boundsPolygon;
        if (!F) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (L) => pn(L[0], F)
        )) throw "SOME POINTS OUTSIDE";
      }
      i = this.generatePointsSet(), { minx: o, maxx: a, miny: c, maxy: f } = this.computeGcpBbox();
    } else {
      const F = this.validateAndPrepareInputs();
      i = F.pointsSet, o = F.minx, a = F.maxx, c = F.miny, f = F.maxy;
    }
    const l = {
      forw: yt([...i.forw]),
      bakw: yt([...i.bakw])
    }, u = Ce(
      l.forw,
      i.edges,
      "target"
    ), d = Ce(
      l.bakw,
      i.edges,
      "target"
    );
    if (u.features.length === 0 || d.features.length === 0)
      throw "TOO LINEAR1";
    const h = Hr(l.forw), g = ss(l.forw);
    if (!g) throw "TOO LINEAR2";
    const p = {}, b = g.geometry.coordinates[0];
    let M;
    try {
      M = b.map((F) => ({
        forw: F,
        bakw: on(re(F), u)
      })), M.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const x = ss(l.bakw);
    if (!x) throw "TOO LINEAR2";
    const k = x.geometry.coordinates[0];
    try {
      M = k.map((F) => ({
        bakw: F,
        forw: on(re(F), d)
      })), M.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const m = {
      forw: h.geometry.coordinates,
      bakw: on(h, u)
    }, w = Vt(m.forw, m.bakw, "c");
    this.centroid = {
      forw: w,
      bakw: Ht(w)
    };
    const v = [
      ...this.points.map((F) => ({ forw: F[0], bakw: F[1] })),
      ...(this.edgeNodes ?? []).map((F) => ({ forw: F[0], bakw: F[1] }))
    ], S = {
      convexBuf: p,
      centroid: m,
      allGcps: v,
      minx: o,
      maxx: a,
      miny: c,
      maxy: f,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, E = e === ot.MODE_STRICT || e === ot.MODE_AUTO, y = (F, V, L) => {
      if (!E || this.isStrict() || !F.boundary) return { result: F };
      const z = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: v.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), X = (st) => {
        i.forw.splice(0, i.forw.length, ...st.raw[0]), i.bakw.splice(0, i.bakw.length, ...st.raw[1]), v.splice(0, v.length, ...st.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...st.edgeNodes), this.restoreBuild(st.build), this.supplementRecords = st.supplementRecords, this.lastSupplementDiagnostics = st.supplementDiagnostics;
      }, Y = z(), q = this.attemptTotal, W = () => this.attemptTotal - q, K = (st, P) => {
        const $ = P.map(([Q]) => Q), G = P.map(([, Q]) => Q);
        return (st[0] === Math.min(...$) || st[0] === Math.max(...$)) && (st[1] === Math.min(...G) || st[1] === Math.max(...G));
      }, tt = (st) => {
        i.forw.splice(0, i.forw.length, ...Y.raw[0]), i.bakw.splice(0, i.bakw.length, ...Y.raw[1]), v.splice(0, v.length, ...Y.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...Y.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const P = L(st);
        return { built: P, strict: P.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), J = F.boundary.vertices.map(({ forw: st }) => st), et = new Set(
        J.filter((st) => !K(st, J)).map((st) => qe(st, m.forw))
      );
      try {
        let st = F;
        for (let P = 0; P < va && !(W() + V >= Ws * V); P++) {
          const $ = st.boundary.vertices.map(({ forw: it }) => it), G = H.size;
          for (const it of Bi(this.tins.forw)) {
            if (K(it, $)) continue;
            const ht = qe(it, m.forw);
            for (let kt = -Gs; kt <= Gs; kt++) H.add((ht + kt + 36) % 36);
          }
          if (H.size === G || H.size >= ya) break;
          const Q = tt({ skipBins: new Set(H) });
          if (!Q.built.boundary)
            return X(Y), { result: F };
          if (Q.strict) {
            let it = { result: Q.built, state: z() };
            for (const ht of xa(H)) {
              if (!ht.some((Qt) => et.has(Qt))) continue;
              if (W() >= ba * V) break;
              const kt = new Set([...H].filter((Qt) => !ht.includes(Qt))), Ct = tt({ skipBins: kt });
              if (Ct.strict) {
                for (const Qt of ht) H.delete(Qt);
                it = { result: Ct.built, state: z() };
              }
            }
            return X(it.state), { result: it.result, kind: "thinned" };
          }
          st = Q.built;
        }
        if (W() < Ws * V) {
          const P = tt({ cornersOnly: !0 });
          if (P.strict) return { result: P.built, kind: "corners" };
        }
      } catch {
      }
      return X(Y), { result: F };
    }, I = this.incrementalRebuild && !this.localRebuildDisabled && E, N = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? N : void 0;
    let B;
    const U = i.forw.length, _ = (F, V, L, z, X) => {
      const Y = F ? { ...S, ring: F } : S, q = a - o, W = f - c, K = ie(i.forw.map(({ geometry: $ }) => $.coordinates)), tt = K.filter(($) => !V.has(ve($))), H = i.forw.slice(U).map(($) => ({
        index: $.properties.target.index,
        forw: $.geometry.coordinates,
        bakw: $.properties.target.geom
      }));
      let J;
      for (const $ of Fn) {
        const G = L.get($) ?? { forwReuse: {} };
        L.set($, G);
        const Q = G.vertices ?? (G.vertices = z({
          ...Y,
          minx: o - $ * q,
          maxx: a + $ * q,
          miny: c - $ * W,
          maxy: f + $ * W
        }, !0));
        if (X) {
          if (Q.length < 4 || !Q.every(({ bakw: Ct }) => Ct.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !de(Q.map((Ct) => Ct.forw), m.forw, -1) || !de(Q.map((Ct) => Ct.bakw), m.bakw, 1)
        ) continue;
        const it = Ao(B), ht = lr(it, { vertices: Q, addPoints: H, hull: tt, forwOnly: !0 });
        if (!ht.ok) continue;
        it.mesh.repairBad(), it.mesh.bad.size > 0 && it.mesh.bad.size <= ka && it.mesh.healBad();
        const kt = To(it);
        if (!(X && kt > 0) && ((!J || kt < J.flips) && (J = { build: it, vertices: Q, margin: $, flips: kt, applied: ht.applied }), kt === 0))
          break;
      }
      if (!J) return;
      const et = {
        forw: J.vertices.map(({ forw: $, bakw: G }, Q) => Vt($, G, `b${Q}`)),
        bakw: []
      };
      et.bakw = et.forw.map(Ht), this.pointsSet = {
        forw: yt([...i.forw, ...et.forw]),
        bakw: yt([...i.bakw, ...et.bakw]),
        edges: i.edges
      };
      const st = an(Io(J.build));
      this.tins = { forw: st }, this.localTins.add(this.tins), this.strict_status = J.build.mesh.isStrict() ? ot.STATUS_STRICT : ot.STATUS_ERROR, delete this.kinks;
      const { mesh: P } = J.build;
      return {
        boundary: {
          vertices: J.vertices,
          forw: st,
          bakw: st,
          diagnostics: {
            margin: J.margin,
            boundaryTriangleFlips: J.flips,
            remainingForbiddenTriangles: P.forbiddenBoundary + P.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: K, applied: J.applied }
        },
        verticesList: et
      };
    }, O = (F) => {
      if (!this.localTins.has(this.tins) || (N.adoptedLocal = !0, this.tins.bakw = yt(this.tins.forw.features.map((z) => me(z))), this.tins.forw.features.every((z) => {
        const { a: X, b: Y, c: q } = z.properties, [W, K, tt] = z.geometry.coordinates[0];
        return Math.sign(ct(W[0], W[1], K[0], K[1], tt[0], tt[1])) * Math.sign(ct(X.geom[0], X.geom[1], Y.geom[0], Y.geom[1], q.geom[0], q.geom[1])) === F;
      }) && ["forw", "bakw"].every(
        (z) => Ue(
          this.tins[z].features.map((X) => X.geometry.coordinates[0]),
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
    }, A = (F, V) => {
      if (this.isStrict()) return F;
      const L = this.captureBuild(), z = performance.now(), X = V();
      return N.localMs += performance.now() - z, X && N.localAttempts++, X && this.isStrict() ? X : (this.restoreBuild(L), F);
    };
    if (r) {
      this.stateTriangle = void 0;
      const F = this.yaxisMode === ot.YAXIS_FOLLOW, V = F ? 1 : -1, L = (H) => {
        const [J, et] = Js(r, H);
        return [J, F ? -et : et];
      }, z = (H) => rr(H, L), X = (H) => this.buildWithSupplements(e, i, v, (J, et, st) => (P) => {
        if (B) {
          const Q = performance.now(), it = _(H, P, J, z, !0);
          if (N.localMs += performance.now() - Q, it)
            return N.localAttempts++, { boundary: it.boundary };
          N.localFailures++;
        }
        N.fullAttempts++;
        const $ = B !== void 0, G = { boundary: ls(
          H ? { ...S, ring: H } : S,
          z,
          i,
          this.points.length,
          {
            orientation: V,
            accept: (Q) => Q.hasMapBoundary ? (I && !B && !H && !st && P.size === 0 && i.forw.length === U && Q.hasBoundary && (B = Ns(
              [...i.forw, ...Q.vertices.map(({ forw: it, bakw: ht }, kt) => Vt(it, ht, `b${kt}`))],
              Q.forw,
              i.edges,
              this.points.length,
              V
            )), this.buildTin(i, Q.vertices, et, Q, P.size > 0, st), (this.strict_status !== ot.STATUS_LOOSE || Q.hasBoundary) && Ye(this.tins.forw, V) === 0 && Ye(this.tins.bakw, V) === 0) : !1
          },
          P,
          J
        ) };
        return $ || !B || !G.boundary ? G : A(G, () => {
          const Q = _(H, P, J, z, !0);
          return Q && { boundary: Q.boundary };
        });
      }), Y = this.attemptTotal, q = X(), W = this.attemptTotal - Y, { result: { boundary: K }, kind: tt } = y(q, W, X);
      if (B = void 0, K) {
        if (!O(V)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: K.vertices.map(({ forw: P, bakw: $ }) => [P, $])
        };
        const { centroid: H, xy: J, wh: et, kinks: st } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: H, xy: J, wh: et, kinks: st }), this.lastBoundaryDiagnostics = {
          ...K.diagnostics,
          ...tt ? { ringRescue: tt } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const R = this.vertexMode === ot.VERTEX_BIRDEYE ? sr : nr;
    let C, D, T;
    if (s) {
      const F = (X) => this.buildWithSupplements(e, i, v, (Y, q, W) => (K) => {
        if (B) {
          const st = performance.now(), P = _(X, K, Y, R, !1);
          if (N.localMs += performance.now() - st, P)
            return N.localAttempts++, P;
          N.localFailures++;
        }
        N.fullAttempts++;
        const tt = X ? { ...S, ring: X } : S, H = ls(
          tt,
          R,
          i,
          this.points.length,
          void 0,
          K,
          Y
        ), J = B !== void 0;
        I && !B && !X && !W && K.size === 0 && i.forw.length === U && H?.hasBoundary && (B = Ns(
          [...i.forw, ...H.vertices.map(({ forw: st, bakw: P }, $) => Vt(st, P, `b${$}`))],
          H.forw,
          i.edges,
          this.points.length,
          -1
        ));
        const et = {
          boundary: H,
          verticesList: this.buildTin(
            i,
            H?.vertices ?? R(tt, !1),
            q,
            H,
            K.size > 0,
            W
          )
        };
        return J || !B ? et : A(et, () => _(X, K, Y, R, !1));
      }), V = this.attemptTotal, L = F(), z = y(L, this.attemptTotal - V, F);
      if ({ boundary: C, verticesList: D } = z.result, T = z.kind, !O(-1)) return;
    } else
      D = this.buildTin(
        i,
        R(S, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: cs(D.forw, this.centroid.forw),
      bakw: cs(D.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = C && T ? { ...C.diagnostics, ringRescue: T } : C?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    let i = 0;
    const o = (v, S, E) => {
      const y = r(v, S, E);
      return (I) => (i++, this.attemptTotal++, y(I));
    }, a = (v) => this.buildWithHull(v, o(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), l = i;
    let u = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = kn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const h = this.edgeNodes.length, g = e.forw.length, p = s.length;
    let b = [], M;
    const x = (v, S) => v.length === S.length && v.every((E, y) => E.every((I, N) => I[0] === S[y][N][0] && I[1] === S[y][N][1])), k = (v) => {
      e.forw.length = g, e.bakw.length = g, s.length = p, this.edgeNodes.length = h;
      for (const [S, E] of v) {
        const y = Vt(S, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([S, E]), e.forw.push(y), e.bakw.push(Ht(y)), s.push({ forw: S, bakw: E });
      }
      b = v;
    }, w = $o({
      edgeBase: h,
      baseCost: l,
      buildCost: () => u,
      snapshot: () => ({ pairs: b, state: this.captureBuild() }),
      restore: ({ pairs: v, state: S }) => {
        k(v), this.restoreBuild(S);
      },
      measure: (v) => {
        k(v);
        const S = this.captureBuild();
        try {
          const E = /* @__PURE__ */ new Map();
          M = { pairs: v, cache: E };
          const { boundary: y } = r(E, ot.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return y ? kn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(S);
        }
      },
      build: (v, S) => {
        k(v);
        const E = M && x(M.pairs, v) ? M.cache : /* @__PURE__ */ new Map(), y = i;
        let I;
        const N = /* @__PURE__ */ new Set();
        try {
          I = this.buildWithHull(
            c,
            (B) => {
              if (i - y >= S) throw Ks;
              return o(E, c, !1)(B);
            },
            (B, U) => {
              for (const _ of B)
                for (const O of _) {
                  const A = U[O];
                  if (typeof A != "string" || !A.startsWith("e")) continue;
                  const R = Number(A.slice(1));
                  R >= h && N.add(R);
                }
            }
          );
        } catch (B) {
          if (B !== Ks) throw B;
          return u += i - y, { culprits: [...N] };
        }
        return u += i - y, !I.boundary || this.strict_status !== ot.STATUS_STRICT ? { culprits: [...N] } : {
          result: I,
          analysis: kn(this.tins.forw, this.pointsSet.forw.features, I.boundary.forwHull.all)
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
  buildWithHull(t, e, s) {
    const r = /* @__PURE__ */ new Map();
    let i;
    const o = (b) => [...b].sort().join(","), a = (b, M = !1) => {
      const x = o(b), k = r.get(x);
      if (k) return k;
      const m = e(b), w = {
        value: m,
        strict: m.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (w.strict || M) && (w.state = this.captureBuild()), r.set(x, w), i = w, w;
    }, c = (b) => (i !== b && this.restoreBuild(b.state), i = b, b.value), f = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !f.value.boundary || f.strict) return f.value;
    const u = new Set(f.value.boundary.forwHull.all.map(ve)), d = () => this.pointsSet.forw.features.map(
      (b) => b.properties.target.index
    ), h = /* @__PURE__ */ new Set();
    let g = f, p;
    for (let b = 0; b < wa; b++) {
      const M = Mo(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        d()
      ).filter((x) => !h.has(ve(x)));
      if (b === 0 && s?.(M, d()), M.length === 0) break;
      for (const x of M) h.add(ve(x));
      if (g = a(h), !g.value.boundary) break;
      if (g.strict) {
        p = g;
        break;
      }
    }
    if (p) {
      let b = p;
      for (const M of [...h].slice(0, Ma)) {
        const x = new Set(h);
        x.delete(M);
        const k = a(x);
        k.strict && (h.delete(M), b = k);
      }
      return c(b);
    }
    if (h.size < u.size) {
      const b = a(u);
      if (b.strict) return c(b);
    }
    return c(f);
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
  buildTin(t, e, s, r, i = !1, o = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, l = e[c].bakw, u = Vt(f, l, `b${c}`), d = Ht(u);
      a.forw.push(u), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: yt([...t.forw, ...a.forw]),
      bakw: yt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: an(
        r?.forw ?? Ce(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === ot.MODE_STRICT || s === ot.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === ot.MODE_AUTO || i ? 1 : ps
    )), (s === ot.MODE_LOOSE || s === ot.MODE_AUTO && this.strict_status === ot.STATUS_ERROR) && (this.tins.bakw = an(
      r?.bakw ?? Ce(this.pointsSet.bakw, t.edges, "target")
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
function Sa(n, t) {
  if (!Array.isArray(n) || !Me(n[0]) || !Me(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Nn}`
    );
}
function Ea(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(Me))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Nn}`
      );
  const r = On(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function _a(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  ue as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  Es as EDGE_PROTECT,
  zt as EDGE_REQUIRED,
  Ze as IncrementalMesh,
  os as MAX_ABS_COORDINATE,
  as as MAX_EDGE_BENDS,
  oa as MeshModel,
  ot as Tin,
  Ce as constrainedTin,
  Ht as counterPoint,
  Vt as createPoint,
  ot as default,
  Ia as findIntersections,
  qs as format_version,
  ha as insertEdge,
  fa as insertPoint,
  ar as insertSearchIndex,
  Vs as meshFromCompiled,
  ca as movePoint,
  da as removeEdge,
  la as removePoint,
  ga as replaceEdgeNodes,
  cs as vertexCalc
};

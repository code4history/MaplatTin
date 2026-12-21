import { counterTri as me, worldFileToCrs as Gs, Transform as Ln, validateWorldFile as mr, normalizeEdges as Vn, transformArr as on, rotateVerticesTriangle as an } from "@maplat/transform";
function ke(s, t, e = {}) {
  const n = { type: "Feature" };
  return (e.id === 0 || e.id) && (n.id = e.id), e.bbox && (n.bbox = e.bbox), n.properties = t || {}, n.geometry = s, n;
}
function re(s, t, e = {}) {
  if (!s)
    throw new Error("coordinates is required");
  if (!Array.isArray(s))
    throw new Error("coordinates must be an Array");
  if (s.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Xn(s[0]) || !Xn(s[1]))
    throw new Error("coordinates must contain numbers");
  return ke({
    type: "Point",
    coordinates: s
  }, t, e);
}
function he(s, t, e = {}) {
  for (const r of s) {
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
    coordinates: s
  }, t, e);
}
function $n(s, t, e = {}) {
  if (s.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return ke({
    type: "LineString",
    coordinates: s
  }, t, e);
}
function yt(s, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = s, e;
}
function Xn(s) {
  return !isNaN(s) && s !== null && !Array.isArray(s);
}
function wr(s) {
  if (!s)
    throw new Error("coord is required");
  if (!Array.isArray(s)) {
    if (s.type === "Feature" && s.geometry !== null && s.geometry.type === "Point")
      return [...s.geometry.coordinates];
    if (s.type === "Point")
      return [...s.coordinates];
  }
  if (Array.isArray(s) && s.length >= 2 && !Array.isArray(s[0]) && !Array.isArray(s[1]))
    return [...s];
  throw new Error("coord must be GeoJSON Point or an Array of numbers");
}
function vr(s) {
  return s.type === "Feature" ? s.geometry : s;
}
function In(s, t, e) {
  if (s !== null)
    for (var n, r, i, o, a, c, f, l = 0, u = 0, d, h = s.type, g = h === "FeatureCollection", p = h === "Feature", k = g ? s.features.length : 1, S = 0; S < k; S++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        s.features[S].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        s.geometry
      ) : s, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var y = 0, m = 0;
        if (o = d ? f.geometries[b] : f, o !== null) {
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
                  S,
                  y,
                  m
                ) === !1
              )
                return !1;
              u++, y++;
              break;
            case "LineString":
            case "MultiPoint":
              for (n = 0; n < c.length; n++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[n],
                    u,
                    S,
                    y,
                    m
                  ) === !1
                )
                  return !1;
                u++, w === "MultiPoint" && y++;
              }
              w === "LineString" && y++;
              break;
            case "Polygon":
            case "MultiLineString":
              for (n = 0; n < c.length; n++) {
                for (r = 0; r < c[n].length - l; r++) {
                  if (
                    // @ts-expect-error: Known type conflict
                    t(
                      c[n][r],
                      u,
                      S,
                      y,
                      m
                    ) === !1
                  )
                    return !1;
                  u++;
                }
                w === "MultiLineString" && y++, w === "Polygon" && m++;
              }
              w === "Polygon" && y++;
              break;
            case "MultiPolygon":
              for (n = 0; n < c.length; n++) {
                for (m = 0, r = 0; r < c[n].length; r++) {
                  for (i = 0; i < c[n][r].length - l; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[n][r][i],
                        u,
                        S,
                        y,
                        m
                      ) === !1
                    )
                      return !1;
                    u++;
                  }
                  m++;
                }
                y++;
              }
              break;
            case "GeometryCollection":
              for (n = 0; n < o.geometries.length; n++)
                if (
                  // @ts-expect-error: Known type conflict
                  In(o.geometries[n], t, e) === !1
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
const St = 11102230246251565e-32, Z = 134217729, Ws = (3 + 8 * St) * St;
function bt(s, t, e, n, r) {
  let i, o, a, c, f = t[0], l = n[0], u = 0, d = 0;
  l > f == l > -f ? (i = f, f = t[++u]) : (i = l, l = n[++d]);
  let h = 0;
  if (u < s && d < e)
    for (l > f == l > -f ? (o = f + i, a = i - (o - f), f = t[++u]) : (o = l + i, a = i - (o - l), l = n[++d]), i = o, a !== 0 && (r[h++] = a); u < s && d < e; )
      l > f == l > -f ? (o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u]) : (o = i + l, c = o - i, a = i - (o - c) + (l - c), l = n[++d]), i = o, a !== 0 && (r[h++] = a);
  for (; u < s; )
    o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u], i = o, a !== 0 && (r[h++] = a);
  for (; d < e; )
    o = i + l, c = o - i, a = i - (o - c) + (l - c), l = n[++d], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Bt(s, t, e, n, r, i, o, a) {
  return bt(bt(s, t, e, n, o), o, r, i, a);
}
function j(s, t, e, n) {
  let r, i, o, a, c, f, l, u, d, h, g;
  l = Z * e, h = l - (l - e), g = e - h;
  let p = t[0];
  r = p * e, l = Z * p, u = l - (l - p), d = p - u, o = d * g - (r - u * h - d * h - u * g);
  let k = 0;
  o !== 0 && (n[k++] = o);
  for (let S = 1; S < s; S++)
    p = t[S], a = p * e, l = Z * p, u = l - (l - p), d = p - u, c = d * g - (a - u * h - d * h - u * g), i = r + c, f = i - r, o = r - (i - f) + (c - f), o !== 0 && (n[k++] = o), r = a + i, o = i - (r - a), o !== 0 && (n[k++] = o);
  return (r !== 0 || k === 0) && (n[k++] = r), k;
}
function Ks(s, t) {
  let e = t[0];
  for (let n = 1; n < s; n++) e += t[n];
  return e;
}
function ft(s) {
  return new Float64Array(s);
}
const br = (3 + 16 * St) * St, yr = (2 + 12 * St) * St, xr = (9 + 64 * St) * St * St, oe = ft(4), Un = ft(8), zn = ft(12), qn = ft(16), Et = ft(4);
function kr(s, t, e, n, r, i, o) {
  let a, c, f, l, u, d, h, g, p, k, S, b, y, m, w, v, M, E;
  const x = s - r, A = e - r, N = t - i, B = n - i;
  m = x * B, d = Z * x, h = d - (d - x), g = x - h, d = Z * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = N * A, d = Z * N, h = d - (d - N), g = N - h, d = Z * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, oe[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, oe[1] = y - (S + u) + (u - v), E = b + S, u = E - b, oe[2] = b - (E - u) + (S - u), oe[3] = E;
  let U = Ks(4, oe), _ = yr * o;
  if (U >= _ || -U >= _ || (u = s - x, a = s - (x + u) + (u - r), u = e - A, f = e - (A + u) + (u - r), u = t - N, c = t - (N + u) + (u - i), u = n - B, l = n - (B + u) + (u - i), a === 0 && c === 0 && f === 0 && l === 0) || (_ = xr * o + Ws * Math.abs(U), U += x * l + B * a - (N * f + A * c), U >= _ || -U >= _)) return U;
  m = a * B, d = Z * a, h = d - (d - a), g = a - h, d = Z * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = c * A, d = Z * c, h = d - (d - c), g = c - h, d = Z * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, Et[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, Et[1] = y - (S + u) + (u - v), E = b + S, u = E - b, Et[2] = b - (E - u) + (S - u), Et[3] = E;
  const O = bt(4, oe, 4, Et, Un);
  m = x * l, d = Z * x, h = d - (d - x), g = x - h, d = Z * l, p = d - (d - l), k = l - p, w = g * k - (m - h * p - g * p - h * k), v = N * f, d = Z * N, h = d - (d - N), g = N - h, d = Z * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, Et[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, Et[1] = y - (S + u) + (u - v), E = b + S, u = E - b, Et[2] = b - (E - u) + (S - u), Et[3] = E;
  const I = bt(O, Un, 4, Et, zn);
  m = a * l, d = Z * a, h = d - (d - a), g = a - h, d = Z * l, p = d - (d - l), k = l - p, w = g * k - (m - h * p - g * p - h * k), v = c * f, d = Z * c, h = d - (d - c), g = c - h, d = Z * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, Et[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, Et[1] = y - (S + u) + (u - v), E = b + S, u = E - b, Et[2] = b - (E - u) + (S - u), Et[3] = E;
  const R = bt(I, zn, 4, Et, qn);
  return qn[R - 1];
}
function ct(s, t, e, n, r, i) {
  const o = (t - i) * (e - r), a = (s - r) * (n - i), c = o - a, f = Math.abs(o + a);
  return Math.abs(c) >= br * f ? c : -kr(s, t, e, n, r, i, f);
}
const Mr = (10 + 96 * St) * St, Sr = (4 + 48 * St) * St, Er = (44 + 576 * St) * St * St, Yt = ft(4), jt = ft(4), Gt = ft(4), Dt = ft(4), Lt = ft(4), Vt = ft(4), _t = ft(4), At = ft(4), cn = ft(8), fn = ft(8), ln = ft(8), un = ft(8), hn = ft(8), dn = ft(8), Ie = ft(8), Te = ft(8), Ne = ft(8), Zt = ft(4), te = ft(4), ee = ft(4), nt = ft(8), rt = ft(16), dt = ft(16), gt = ft(16), lt = ft(32), Wt = ft(32), wt = ft(48), Nt = ft(64);
let le = ft(1152), gn = ft(1152);
function vt(s, t, e) {
  s = bt(s, le, t, e, gn);
  const n = le;
  return le = gn, gn = n, s;
}
function _r(s, t, e, n, r, i, o, a, c) {
  let f, l, u, d, h, g, p, k, S, b, y, m, w, v, M, E, x, A, N, B, U, _, O, I, R, C, D, T, F, $, L, z, X, q, Y;
  const W = s - o, K = e - o, tt = r - o, H = t - a, J = n - a, et = i - a;
  L = K * et, O = Z * K, I = O - (O - K), R = K - I, O = Z * et, C = O - (O - et), D = et - C, z = R * D - (L - I * C - R * C - I * D), X = tt * J, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * J, C = O - (O - J), D = J - C, q = R * D - (X - I * C - R * C - I * D), T = z - q, _ = z - T, Yt[0] = z - (T + _) + (_ - q), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ - X, _ = $ - T, Yt[1] = $ - (T + _) + (_ - X), Y = F + T, _ = Y - F, Yt[2] = F - (Y - _) + (T - _), Yt[3] = Y, L = tt * H, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * H, C = O - (O - H), D = H - C, z = R * D - (L - I * C - R * C - I * D), X = W * et, O = Z * W, I = O - (O - W), R = W - I, O = Z * et, C = O - (O - et), D = et - C, q = R * D - (X - I * C - R * C - I * D), T = z - q, _ = z - T, jt[0] = z - (T + _) + (_ - q), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ - X, _ = $ - T, jt[1] = $ - (T + _) + (_ - X), Y = F + T, _ = Y - F, jt[2] = F - (Y - _) + (T - _), jt[3] = Y, L = W * J, O = Z * W, I = O - (O - W), R = W - I, O = Z * J, C = O - (O - J), D = J - C, z = R * D - (L - I * C - R * C - I * D), X = K * H, O = Z * K, I = O - (O - K), R = K - I, O = Z * H, C = O - (O - H), D = H - C, q = R * D - (X - I * C - R * C - I * D), T = z - q, _ = z - T, Gt[0] = z - (T + _) + (_ - q), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ - X, _ = $ - T, Gt[1] = $ - (T + _) + (_ - X), Y = F + T, _ = Y - F, Gt[2] = F - (Y - _) + (T - _), Gt[3] = Y, f = bt(
    bt(
      bt(
        j(j(4, Yt, W, nt), nt, W, rt),
        rt,
        j(j(4, Yt, H, nt), nt, H, dt),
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
  let st = Ks(f, le), P = Sr * c;
  if (st >= P || -st >= P || (_ = s - W, l = s - (W + _) + (_ - o), _ = t - H, h = t - (H + _) + (_ - a), _ = e - K, u = e - (K + _) + (_ - o), _ = n - J, g = n - (J + _) + (_ - a), _ = r - tt, d = r - (tt + _) + (_ - o), _ = i - et, p = i - (et + _) + (_ - a), l === 0 && u === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (P = Er * c + Ws * Math.abs(st), st += (W * W + H * H) * (K * p + et * u - (J * d + tt * g)) + 2 * (W * l + H * h) * (K * et - J * tt) + ((K * K + J * J) * (tt * h + H * d - (et * l + W * p)) + 2 * (K * u + J * g) * (tt * H - et * W)) + ((tt * tt + et * et) * (W * g + J * l - (H * u + K * h)) + 2 * (tt * d + et * p) * (W * J - H * K)), st >= P || -st >= P))
    return st;
  if ((u !== 0 || g !== 0 || d !== 0 || p !== 0) && (L = W * W, O = Z * W, I = O - (O - W), R = W - I, z = R * R - (L - I * I - (I + I) * R), X = H * H, O = Z * H, I = O - (O - H), R = H - I, q = R * R - (X - I * I - (I + I) * R), T = z + q, _ = T - z, Dt[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, Dt[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, Dt[2] = F - (Y - _) + (T - _), Dt[3] = Y), (d !== 0 || p !== 0 || l !== 0 || h !== 0) && (L = K * K, O = Z * K, I = O - (O - K), R = K - I, z = R * R - (L - I * I - (I + I) * R), X = J * J, O = Z * J, I = O - (O - J), R = J - I, q = R * R - (X - I * I - (I + I) * R), T = z + q, _ = T - z, Lt[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, Lt[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, Lt[2] = F - (Y - _) + (T - _), Lt[3] = Y), (l !== 0 || h !== 0 || u !== 0 || g !== 0) && (L = tt * tt, O = Z * tt, I = O - (O - tt), R = tt - I, z = R * R - (L - I * I - (I + I) * R), X = et * et, O = Z * et, I = O - (O - et), R = et - I, q = R * R - (X - I * I - (I + I) * R), T = z + q, _ = T - z, Vt[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, Vt[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, Vt[2] = F - (Y - _) + (T - _), Vt[3] = Y), l !== 0 && (k = j(4, Yt, l, cn), f = vt(f, Bt(
    j(k, cn, 2 * W, rt),
    rt,
    j(j(4, Vt, l, nt), nt, J, dt),
    dt,
    j(j(4, Lt, l, nt), nt, -et, gt),
    gt,
    lt,
    wt
  ), wt)), h !== 0 && (S = j(4, Yt, h, fn), f = vt(f, Bt(
    j(S, fn, 2 * H, rt),
    rt,
    j(j(4, Lt, h, nt), nt, tt, dt),
    dt,
    j(j(4, Vt, h, nt), nt, -K, gt),
    gt,
    lt,
    wt
  ), wt)), u !== 0 && (b = j(4, jt, u, ln), f = vt(f, Bt(
    j(b, ln, 2 * K, rt),
    rt,
    j(j(4, Dt, u, nt), nt, et, dt),
    dt,
    j(j(4, Vt, u, nt), nt, -H, gt),
    gt,
    lt,
    wt
  ), wt)), g !== 0 && (y = j(4, jt, g, un), f = vt(f, Bt(
    j(y, un, 2 * J, rt),
    rt,
    j(j(4, Vt, g, nt), nt, W, dt),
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
    if (u !== 0 || g !== 0 || d !== 0 || p !== 0 ? (L = u * et, O = Z * u, I = O - (O - u), R = u - I, O = Z * et, C = O - (O - et), D = et - C, z = R * D - (L - I * C - R * C - I * D), X = K * p, O = Z * K, I = O - (O - K), R = K - I, O = Z * p, C = O - (O - p), D = p - C, q = R * D - (X - I * C - R * C - I * D), T = z + q, _ = T - z, _t[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, _t[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, _t[2] = F - (Y - _) + (T - _), _t[3] = Y, L = d * -J, O = Z * d, I = O - (O - d), R = d - I, O = Z * -J, C = O - (O - -J), D = -J - C, z = R * D - (L - I * C - R * C - I * D), X = tt * -g, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * -g, C = O - (O - -g), D = -g - C, q = R * D - (X - I * C - R * C - I * D), T = z + q, _ = T - z, At[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, At[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, At[2] = F - (Y - _) + (T - _), At[3] = Y, M = bt(4, _t, 4, At, Te), L = u * p, O = Z * u, I = O - (O - u), R = u - I, O = Z * p, C = O - (O - p), D = p - C, z = R * D - (L - I * C - R * C - I * D), X = d * g, O = Z * d, I = O - (O - d), R = d - I, O = Z * g, C = O - (O - g), D = g - C, q = R * D - (X - I * C - R * C - I * D), T = z - q, _ = z - T, te[0] = z - (T + _) + (_ - q), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ - X, _ = $ - T, te[1] = $ - (T + _) + (_ - X), Y = F + T, _ = Y - F, te[2] = F - (Y - _) + (T - _), te[3] = Y, A = 4) : (Te[0] = 0, M = 1, te[0] = 0, A = 1), l !== 0) {
      const V = j(M, Te, l, gt);
      f = vt(f, bt(
        j(k, cn, l, rt),
        rt,
        j(V, gt, 2 * W, lt),
        lt,
        wt
      ), wt);
      const G = j(A, te, l, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * W, rt),
        rt,
        j(G, nt, l, dt),
        dt,
        j(V, gt, l, lt),
        lt,
        Wt,
        Nt
      ), Nt), g !== 0 && (f = vt(f, j(j(4, Vt, l, nt), nt, g, rt), rt)), p !== 0 && (f = vt(f, j(j(4, Lt, -l, nt), nt, p, rt), rt));
    }
    if (h !== 0) {
      const V = j(M, Te, h, gt);
      f = vt(f, bt(
        j(S, fn, h, rt),
        rt,
        j(V, gt, 2 * H, lt),
        lt,
        wt
      ), wt);
      const G = j(A, te, h, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * H, rt),
        rt,
        j(G, nt, h, dt),
        dt,
        j(V, gt, h, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  if (u !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || l !== 0 || h !== 0 ? (L = d * H, O = Z * d, I = O - (O - d), R = d - I, O = Z * H, C = O - (O - H), D = H - C, z = R * D - (L - I * C - R * C - I * D), X = tt * h, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * h, C = O - (O - h), D = h - C, q = R * D - (X - I * C - R * C - I * D), T = z + q, _ = T - z, _t[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, _t[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, _t[2] = F - (Y - _) + (T - _), _t[3] = Y, B = -et, U = -p, L = l * B, O = Z * l, I = O - (O - l), R = l - I, O = Z * B, C = O - (O - B), D = B - C, z = R * D - (L - I * C - R * C - I * D), X = W * U, O = Z * W, I = O - (O - W), R = W - I, O = Z * U, C = O - (O - U), D = U - C, q = R * D - (X - I * C - R * C - I * D), T = z + q, _ = T - z, At[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, At[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, At[2] = F - (Y - _) + (T - _), At[3] = Y, E = bt(4, _t, 4, At, Ne), L = d * h, O = Z * d, I = O - (O - d), R = d - I, O = Z * h, C = O - (O - h), D = h - C, z = R * D - (L - I * C - R * C - I * D), X = l * p, O = Z * l, I = O - (O - l), R = l - I, O = Z * p, C = O - (O - p), D = p - C, q = R * D - (X - I * C - R * C - I * D), T = z - q, _ = z - T, ee[0] = z - (T + _) + (_ - q), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ - X, _ = $ - T, ee[1] = $ - (T + _) + (_ - X), Y = F + T, _ = Y - F, ee[2] = F - (Y - _) + (T - _), ee[3] = Y, N = 4) : (Ne[0] = 0, E = 1, ee[0] = 0, N = 1), u !== 0) {
      const V = j(E, Ne, u, gt);
      f = vt(f, bt(
        j(b, ln, u, rt),
        rt,
        j(V, gt, 2 * K, lt),
        lt,
        wt
      ), wt);
      const G = j(N, ee, u, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * K, rt),
        rt,
        j(G, nt, u, dt),
        dt,
        j(V, gt, u, lt),
        lt,
        Wt,
        Nt
      ), Nt), p !== 0 && (f = vt(f, j(j(4, Dt, u, nt), nt, p, rt), rt)), h !== 0 && (f = vt(f, j(j(4, Vt, -u, nt), nt, h, rt), rt));
    }
    if (g !== 0) {
      const V = j(E, Ne, g, gt);
      f = vt(f, bt(
        j(y, un, g, rt),
        rt,
        j(V, gt, 2 * J, lt),
        lt,
        wt
      ), wt);
      const G = j(N, ee, g, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * J, rt),
        rt,
        j(G, nt, g, dt),
        dt,
        j(V, gt, g, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  if (d !== 0 || p !== 0) {
    if (l !== 0 || h !== 0 || u !== 0 || g !== 0 ? (L = l * J, O = Z * l, I = O - (O - l), R = l - I, O = Z * J, C = O - (O - J), D = J - C, z = R * D - (L - I * C - R * C - I * D), X = W * g, O = Z * W, I = O - (O - W), R = W - I, O = Z * g, C = O - (O - g), D = g - C, q = R * D - (X - I * C - R * C - I * D), T = z + q, _ = T - z, _t[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, _t[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, _t[2] = F - (Y - _) + (T - _), _t[3] = Y, B = -H, U = -h, L = u * B, O = Z * u, I = O - (O - u), R = u - I, O = Z * B, C = O - (O - B), D = B - C, z = R * D - (L - I * C - R * C - I * D), X = K * U, O = Z * K, I = O - (O - K), R = K - I, O = Z * U, C = O - (O - U), D = U - C, q = R * D - (X - I * C - R * C - I * D), T = z + q, _ = T - z, At[0] = z - (T - _) + (q - _), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ + X, _ = T - $, At[1] = $ - (T - _) + (X - _), Y = F + T, _ = Y - F, At[2] = F - (Y - _) + (T - _), At[3] = Y, v = bt(4, _t, 4, At, Ie), L = l * g, O = Z * l, I = O - (O - l), R = l - I, O = Z * g, C = O - (O - g), D = g - C, z = R * D - (L - I * C - R * C - I * D), X = u * h, O = Z * u, I = O - (O - u), R = u - I, O = Z * h, C = O - (O - h), D = h - C, q = R * D - (X - I * C - R * C - I * D), T = z - q, _ = z - T, Zt[0] = z - (T + _) + (_ - q), F = L + T, _ = F - L, $ = L - (F - _) + (T - _), T = $ - X, _ = $ - T, Zt[1] = $ - (T + _) + (_ - X), Y = F + T, _ = Y - F, Zt[2] = F - (Y - _) + (T - _), Zt[3] = Y, x = 4) : (Ie[0] = 0, v = 1, Zt[0] = 0, x = 1), d !== 0) {
      const V = j(v, Ie, d, gt);
      f = vt(f, bt(
        j(m, hn, d, rt),
        rt,
        j(V, gt, 2 * tt, lt),
        lt,
        wt
      ), wt);
      const G = j(x, Zt, d, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * tt, rt),
        rt,
        j(G, nt, d, dt),
        dt,
        j(V, gt, d, lt),
        lt,
        Wt,
        Nt
      ), Nt), h !== 0 && (f = vt(f, j(j(4, Lt, d, nt), nt, h, rt), rt)), g !== 0 && (f = vt(f, j(j(4, Dt, -d, nt), nt, g, rt), rt));
    }
    if (p !== 0) {
      const V = j(v, Ie, p, gt);
      f = vt(f, bt(
        j(w, dn, p, rt),
        rt,
        j(V, gt, 2 * et, lt),
        lt,
        wt
      ), wt);
      const G = j(x, Zt, p, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * et, rt),
        rt,
        j(G, nt, p, dt),
        dt,
        j(V, gt, p, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  return le[f - 1];
}
function Je(s, t, e, n, r, i, o, a) {
  const c = s - o, f = e - o, l = r - o, u = t - a, d = n - a, h = i - a, g = f * h, p = l * d, k = c * c + u * u, S = l * u, b = c * h, y = f * f + d * d, m = c * d, w = f * u, v = l * l + h * h, M = k * (g - p) + y * (S - b) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * k + (Math.abs(S) + Math.abs(b)) * y + (Math.abs(m) + Math.abs(w)) * v, x = Mr * E;
  return M > x || -M > x ? M : _r(s, t, e, n, r, i, o, a, E);
}
function Ar(s, t) {
  var e, n, r = 0, i, o, a, c, f, l, u, d = s[0], h = s[1], g = t.length;
  for (e = 0; e < g; e++) {
    n = 0;
    var p = t[e], k = p.length - 1;
    if (l = p[0], l[0] !== p[k][0] && l[1] !== p[k][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = l[0] - d, a = l[1] - h, n; n < k; n++) {
      if (u = p[n + 1], c = u[0] - d, f = u[1] - h, a === 0 && f === 0) {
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
function pn(s, t, e = {}) {
  if (!s)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const n = wr(s), r = vr(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && Ir(n, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Ar(n, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Ir(s, t) {
  return t[0] <= s[0] && t[1] <= s[1] && t[2] >= s[0] && t[3] >= s[1];
}
class Tn {
  constructor(t = [], e = Tr) {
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
    const { data: e, compare: n } = this, r = e[t];
    for (; t > 0; ) {
      const i = t - 1 >> 1, o = e[i];
      if (n(r, o) >= 0) break;
      e[t] = o, t = i;
    }
    e[t] = r;
  }
  _down(t) {
    const { data: e, compare: n } = this, r = this.length >> 1, i = e[t];
    for (; t < r; ) {
      let o = (t << 1) + 1, a = e[o];
      const c = o + 1;
      if (c < this.length && n(e[c], a) < 0 && (o = c, a = e[c]), n(a, i) >= 0) break;
      e[t] = a, t = o;
    }
    e[t] = i;
  }
}
function Tr(s, t) {
  return s < t ? -1 : s > t ? 1 : 0;
}
const Nr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tn
}, Symbol.toStringTag, { value: "Module" })), qt = 11102230246251565e-32, Mt = 134217729, Or = (3 + 8 * qt) * qt;
function mn(s, t, e, n, r) {
  let i, o, a, c, f = t[0], l = n[0], u = 0, d = 0;
  l > f == l > -f ? (i = f, f = t[++u]) : (i = l, l = n[++d]);
  let h = 0;
  if (u < s && d < e)
    for (l > f == l > -f ? (o = f + i, a = i - (o - f), f = t[++u]) : (o = l + i, a = i - (o - l), l = n[++d]), i = o, a !== 0 && (r[h++] = a); u < s && d < e; )
      l > f == l > -f ? (o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u]) : (o = i + l, c = o - i, a = i - (o - c) + (l - c), l = n[++d]), i = o, a !== 0 && (r[h++] = a);
  for (; u < s; )
    o = i + f, c = o - i, a = i - (o - c) + (f - c), f = t[++u], i = o, a !== 0 && (r[h++] = a);
  for (; d < e; )
    o = i + l, c = o - i, a = i - (o - c) + (l - c), l = n[++d], i = o, a !== 0 && (r[h++] = a);
  return (i !== 0 || h === 0) && (r[h++] = i), h;
}
function Fr(s, t) {
  let e = t[0];
  for (let n = 1; n < s; n++) e += t[n];
  return e;
}
function Ae(s) {
  return new Float64Array(s);
}
const Br = (3 + 16 * qt) * qt, Rr = (2 + 12 * qt) * qt, Pr = (9 + 64 * qt) * qt * qt, ae = Ae(4), Yn = Ae(8), jn = Ae(12), Gn = Ae(16), It = Ae(4);
function Cr(s, t, e, n, r, i, o) {
  let a, c, f, l, u, d, h, g, p, k, S, b, y, m, w, v, M, E;
  const x = s - r, A = e - r, N = t - i, B = n - i;
  m = x * B, d = Mt * x, h = d - (d - x), g = x - h, d = Mt * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = N * A, d = Mt * N, h = d - (d - N), g = N - h, d = Mt * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, ae[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, ae[1] = y - (S + u) + (u - v), E = b + S, u = E - b, ae[2] = b - (E - u) + (S - u), ae[3] = E;
  let U = Fr(4, ae), _ = Rr * o;
  if (U >= _ || -U >= _ || (u = s - x, a = s - (x + u) + (u - r), u = e - A, f = e - (A + u) + (u - r), u = t - N, c = t - (N + u) + (u - i), u = n - B, l = n - (B + u) + (u - i), a === 0 && c === 0 && f === 0 && l === 0) || (_ = Pr * o + Or * Math.abs(U), U += x * l + B * a - (N * f + A * c), U >= _ || -U >= _)) return U;
  m = a * B, d = Mt * a, h = d - (d - a), g = a - h, d = Mt * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = c * A, d = Mt * c, h = d - (d - c), g = c - h, d = Mt * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, It[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, It[1] = y - (S + u) + (u - v), E = b + S, u = E - b, It[2] = b - (E - u) + (S - u), It[3] = E;
  const O = mn(4, ae, 4, It, Yn);
  m = x * l, d = Mt * x, h = d - (d - x), g = x - h, d = Mt * l, p = d - (d - l), k = l - p, w = g * k - (m - h * p - g * p - h * k), v = N * f, d = Mt * N, h = d - (d - N), g = N - h, d = Mt * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, It[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, It[1] = y - (S + u) + (u - v), E = b + S, u = E - b, It[2] = b - (E - u) + (S - u), It[3] = E;
  const I = mn(O, Yn, 4, It, jn);
  m = a * l, d = Mt * a, h = d - (d - a), g = a - h, d = Mt * l, p = d - (d - l), k = l - p, w = g * k - (m - h * p - g * p - h * k), v = c * f, d = Mt * c, h = d - (d - c), g = c - h, d = Mt * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, u = w - S, It[0] = w - (S + u) + (u - M), b = m + S, u = b - m, y = m - (b - u) + (S - u), S = y - v, u = y - S, It[1] = y - (S + u) + (u - v), E = b + S, u = E - b, It[2] = b - (E - u) + (S - u), It[3] = E;
  const R = mn(I, jn, 4, It, Gn);
  return Gn[R - 1];
}
function Wn(s, t, e, n, r, i) {
  const o = (t - i) * (e - r), a = (s - r) * (n - i), c = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return c;
  const f = Math.abs(o + a);
  return Math.abs(c) >= Br * f ? c : -Cr(s, t, e, n, r, i, f);
}
function Dr(s, t) {
  const e = new Tn([], Hs);
  return Vr(s, e), $r(e, t);
}
function Hs(s, t) {
  return s.p.x > t.p.x ? 1 : s.p.x < t.p.x || s.p.x === t.p.x && (s.featureId !== t.featureId || s.ringId !== t.ringId) && s.isLeftEndpoint && !t.isLeftEndpoint ? -1 : s.p.y !== t.p.y ? s.p.y > t.p.y ? 1 : -1 : 1;
}
function Lr(s, t) {
  return s.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : s.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : s.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? s.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Vr(s, t) {
  if (s.type === "FeatureCollection") {
    const e = s.features;
    for (let n = 0; n < e.length; n++)
      Kn(e[n], t);
  } else
    Kn(s, t);
}
var Oe = 0, Fe = 0, Be = 0;
function Kn(s, t) {
  const e = s.type === "Feature" ? s.geometry : s;
  let n = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (n = [n]), e.type === "LineString" && (n = [[n]]);
  for (let r = 0; r < n.length; r++)
    for (let i = 0; i < n[r].length; i++) {
      let o = n[r][i][0], a = null;
      Fe = Fe + 1;
      for (let c = 0; c < n[r][i].length - 1; c++) {
        a = n[r][i][c + 1];
        const f = new Hn(o, Oe, Fe, Be), l = new Hn(a, Oe, Fe, Be + 1);
        f.otherEvent = l, l.otherEvent = f, Hs(f, l) > 0 ? (l.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(f), t.push(l), o = a, Be = Be + 1;
      }
    }
  Oe = Oe + 1;
}
var Hn = class {
  constructor(s, t, e, n) {
    this.p = {
      x: s[0],
      y: s[1]
    }, this.featureId = t, this.ringId = e, this.eventId = n, this.otherEvent = null, this.isLeftEndpoint = null;
  }
  isSamePoint(s) {
    return this.p.x === s.p.x && this.p.y === s.p.y;
  }
  asNewXY() {
    return [this.p.x, this.p.y];
  }
};
function $r(s, t = !1) {
  const e = [], n = new Tn([], Lr);
  for (; s.length; ) {
    const r = s.pop();
    if (r.isLeftEndpoint) {
      const i = new Xr(r);
      for (let o = 0; o < n.data.length; o++) {
        const a = n.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = Ur(i, a);
        c !== !1 && e.push(c);
      }
      n.push(i);
    } else r.isLeftEndpoint === !1 && n.pop();
  }
  return e;
}
var Xr = class {
  /** @param event must have otherEvent non-null */
  constructor(s) {
    this.leftSweepEvent = s, this.rightSweepEvent = s.otherEvent;
  }
};
function Ur(s, t) {
  if (s === null || t === null) return !1;
  const e = s.leftSweepEvent.p.x, n = s.leftSweepEvent.p.y, r = s.rightSweepEvent.p.x, i = s.rightSweepEvent.p.y, o = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, l = Wn(e, n, r, i, o, a), u = Wn(e, n, r, i, c, f);
  if (l > 0 && u > 0) return !1;
  if (l < 0 && u < 0) return !1;
  if (s.leftSweepEvent.ringId === t.leftSweepEvent.ringId) {
    if (s.rightSweepEvent.isSamePoint(t.leftSweepEvent) || s.rightSweepEvent.isSamePoint(t.rightSweepEvent) || s.leftSweepEvent.isSamePoint(t.leftSweepEvent) || s.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return !1;
  } else {
    if (s.rightSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (s.rightSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
    if (s.leftSweepEvent.isSamePoint(t.leftSweepEvent))
      return t.leftSweepEvent.asNewXY();
    if (s.leftSweepEvent.isSamePoint(t.rightSweepEvent))
      return t.rightSweepEvent.asNewXY();
  }
  const d = (f - a) * (r - e) - (c - o) * (i - n), h = (c - o) * (n - a) - (f - a) * (e - o), g = (r - e) * (n - a) - (i - n) * (e - o);
  if (d === 0)
    return !1;
  const p = h / d, k = g / d;
  if (p >= 0 && p <= 1 && k >= 0 && k <= 1) {
    const S = e + p * (r - e), b = n + p * (i - n);
    return [S, b];
  }
  return !1;
}
function zr(s, t, e = {}) {
  const { removeDuplicates: n = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  s.type === "FeatureCollection" ? i = i.concat(s.features) : s.type === "Feature" ? i.push(s) : (s.type === "LineString" || s.type === "Polygon" || s.type === "MultiLineString" || s.type === "MultiPolygon") && i.push(ke(s)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(ke(t));
  const o = Dr(
    yt(i),
    r
  );
  let a = [];
  if (n) {
    const c = {};
    o.forEach((f) => {
      const l = f.join(",");
      c[l] || (c[l] = !0, a.push(f));
    });
  } else
    a = o;
  return yt(a.map((c) => re(c)));
}
function qr(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
function Yr(s) {
  if (Object.prototype.hasOwnProperty.call(s, "__esModule")) return s;
  var t = s.default;
  if (typeof t == "function") {
    var e = function n() {
      var r = !1;
      try {
        r = this instanceof n;
      } catch {
      }
      return r ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    e.prototype = t.prototype;
  } else e = {};
  return Object.defineProperty(e, "__esModule", { value: !0 }), Object.keys(s).forEach(function(n) {
    var r = Object.getOwnPropertyDescriptor(s, n);
    Object.defineProperty(e, n, r.get ? r : {
      enumerable: !0,
      get: function() {
        return s[n];
      }
    });
  }), e;
}
function jr(s, t = {}) {
  let e = 0, n = 0, r = 0;
  return In(
    s,
    function(i) {
      e += i[0], n += i[1], r++;
    },
    !0
  ), re([e / r, n / r], t.properties);
}
var Re = { exports: {} }, Xe = { exports: {} }, Gr = Xe.exports, Jn;
function Wr() {
  return Jn || (Jn = 1, (function(s, t) {
    (function(e, n) {
      s.exports = n();
    })(Gr, function() {
      function e(b, y, m, w, v) {
        (function M(E, x, A, N, B) {
          for (; N > A; ) {
            if (N - A > 600) {
              var U = N - A + 1, _ = x - A + 1, O = Math.log(U), I = 0.5 * Math.exp(2 * O / 3), R = 0.5 * Math.sqrt(O * I * (U - I) / U) * (_ - U / 2 < 0 ? -1 : 1), C = Math.max(A, Math.floor(x - _ * I / U + R)), D = Math.min(N, Math.floor(x + (U - _) * I / U + R));
              M(E, x, C, D, B);
            }
            var T = E[x], F = A, $ = N;
            for (n(E, A, x), B(E[N], T) > 0 && n(E, A, N); F < $; ) {
              for (n(E, F, $), F++, $--; B(E[F], T) < 0; ) F++;
              for (; B(E[$], T) > 0; ) $--;
            }
            B(E[A], T) === 0 ? n(E, A, $) : n(E, ++$, N), $ <= x && (A = $ + 1), x <= $ && (N = $ - 1);
          }
        })(b, y, m || 0, w || b.length - 1, v || r);
      }
      function n(b, y, m) {
        var w = b[y];
        b[y] = b[m], b[m] = w;
      }
      function r(b, y) {
        return b < y ? -1 : b > y ? 1 : 0;
      }
      var i = function(b) {
        b === void 0 && (b = 9), this._maxEntries = Math.max(4, b), this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries)), this.clear();
      };
      function o(b, y, m) {
        if (!m) return y.indexOf(b);
        for (var w = 0; w < y.length; w++) if (m(b, y[w])) return w;
        return -1;
      }
      function a(b, y) {
        c(b, 0, b.children.length, y, b);
      }
      function c(b, y, m, w, v) {
        v || (v = k(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
        for (var M = y; M < m; M++) {
          var E = b.children[M];
          f(v, b.leaf ? w(E) : E);
        }
        return v;
      }
      function f(b, y) {
        return b.minX = Math.min(b.minX, y.minX), b.minY = Math.min(b.minY, y.minY), b.maxX = Math.max(b.maxX, y.maxX), b.maxY = Math.max(b.maxY, y.maxY), b;
      }
      function l(b, y) {
        return b.minX - y.minX;
      }
      function u(b, y) {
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
      function S(b, y, m, w, v) {
        for (var M = [y, m]; M.length; ) if (!((m = M.pop()) - (y = M.pop()) <= w)) {
          var E = y + Math.ceil((m - y) / w / 2) * w;
          e(b, E, y, m, v), M.push(y, E, E, m);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(b) {
        var y = this.data, m = [];
        if (!p(b, y)) return m;
        for (var w = this.toBBox, v = []; y; ) {
          for (var M = 0; M < y.children.length; M++) {
            var E = y.children[M], x = y.leaf ? w(E) : E;
            p(b, x) && (y.leaf ? m.push(E) : g(b, x) ? this._all(E, m) : v.push(E));
          }
          y = v.pop();
        }
        return m;
      }, i.prototype.collides = function(b) {
        var y = this.data;
        if (!p(b, y)) return !1;
        for (var m = []; y; ) {
          for (var w = 0; w < y.children.length; w++) {
            var v = y.children[w], M = y.leaf ? this.toBBox(v) : v;
            if (p(b, M)) {
              if (y.leaf || g(b, M)) return !0;
              m.push(v);
            }
          }
          y = m.pop();
        }
        return !1;
      }, i.prototype.load = function(b) {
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
      }, i.prototype.insert = function(b) {
        return b && this._insert(b, this.data.height - 1), this;
      }, i.prototype.clear = function() {
        return this.data = k([]), this;
      }, i.prototype.remove = function(b, y) {
        if (!b) return this;
        for (var m, w, v, M = this.data, E = this.toBBox(b), x = [], A = []; M || x.length; ) {
          if (M || (M = x.pop(), w = x[x.length - 1], m = A.pop(), v = !0), M.leaf) {
            var N = o(b, M.children, y);
            if (N !== -1) return M.children.splice(N, 1), x.push(M), this._condense(x), this;
          }
          v || M.leaf || !g(M, E) ? w ? (m++, M = w.children[m], v = !1) : M = null : (x.push(M), A.push(m), m = 0, w = M, M = M.children[0]);
        }
        return this;
      }, i.prototype.toBBox = function(b) {
        return b;
      }, i.prototype.compareMinX = function(b, y) {
        return b.minX - y.minX;
      }, i.prototype.compareMinY = function(b, y) {
        return b.minY - y.minY;
      }, i.prototype.toJSON = function() {
        return this.data;
      }, i.prototype.fromJSON = function(b) {
        return this.data = b, this;
      }, i.prototype._all = function(b, y) {
        for (var m = []; b; ) b.leaf ? y.push.apply(y, b.children) : m.push.apply(m, b.children), b = m.pop();
        return y;
      }, i.prototype._build = function(b, y, m, w) {
        var v, M = m - y + 1, E = this._maxEntries;
        if (M <= E) return a(v = k(b.slice(y, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(M) / Math.log(E)), E = Math.ceil(M / Math.pow(E, w - 1))), (v = k([])).leaf = !1, v.height = w;
        var x = Math.ceil(M / E), A = x * Math.ceil(Math.sqrt(E));
        S(b, y, m, A, this.compareMinX);
        for (var N = y; N <= m; N += A) {
          var B = Math.min(N + A - 1, m);
          S(b, N, B, x, this.compareMinY);
          for (var U = N; U <= B; U += x) {
            var _ = Math.min(U + x - 1, B);
            v.children.push(this._build(b, U, _, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(b, y, m, w) {
        for (; w.push(y), !y.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, M = 1 / 0, E = void 0, x = 0; x < y.children.length; x++) {
            var A = y.children[x], N = d(A), B = (U = b, _ = A, (Math.max(_.maxX, U.maxX) - Math.min(_.minX, U.minX)) * (Math.max(_.maxY, U.maxY) - Math.min(_.minY, U.minY)) - N);
            B < M ? (M = B, v = N < v ? N : v, E = A) : B === M && N < v && (v = N, E = A);
          }
          y = E || y.children[0];
        }
        var U, _;
        return y;
      }, i.prototype._insert = function(b, y, m) {
        var w = m ? b : this.toBBox(b), v = [], M = this._chooseSubtree(w, this.data, y, v);
        for (M.children.push(b), f(M, w); y >= 0 && v[y].children.length > this._maxEntries; ) this._split(v, y), y--;
        this._adjustParentBBoxes(w, v, y);
      }, i.prototype._split = function(b, y) {
        var m = b[y], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var M = this._chooseSplitIndex(m, v, w), E = k(m.children.splice(M, m.children.length - M));
        E.height = m.height, E.leaf = m.leaf, a(m, this.toBBox), a(E, this.toBBox), y ? b[y - 1].children.push(E) : this._splitRoot(m, E);
      }, i.prototype._splitRoot = function(b, y) {
        this.data = k([b, y]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(b, y, m) {
        for (var w, v, M, E, x, A, N, B = 1 / 0, U = 1 / 0, _ = y; _ <= m - y; _++) {
          var O = c(b, 0, _, this.toBBox), I = c(b, _, m, this.toBBox), R = (v = O, M = I, E = void 0, x = void 0, A = void 0, N = void 0, E = Math.max(v.minX, M.minX), x = Math.max(v.minY, M.minY), A = Math.min(v.maxX, M.maxX), N = Math.min(v.maxY, M.maxY), Math.max(0, A - E) * Math.max(0, N - x)), C = d(O) + d(I);
          R < B ? (B = R, w = _, U = C < U ? C : U) : R === B && C < U && (U = C, w = _);
        }
        return w || m - y;
      }, i.prototype._chooseSplitAxis = function(b, y, m) {
        var w = b.leaf ? this.compareMinX : l, v = b.leaf ? this.compareMinY : u;
        this._allDistMargin(b, y, m, w) < this._allDistMargin(b, y, m, v) && b.children.sort(w);
      }, i.prototype._allDistMargin = function(b, y, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, M = c(b, 0, y, v), E = c(b, m - y, m, v), x = h(M) + h(E), A = y; A < m - y; A++) {
          var N = b.children[A];
          f(M, b.leaf ? v(N) : N), x += h(M);
        }
        for (var B = m - y - 1; B >= y; B--) {
          var U = b.children[B];
          f(E, b.leaf ? v(U) : U), x += h(E);
        }
        return x;
      }, i.prototype._adjustParentBBoxes = function(b, y, m) {
        for (var w = m; w >= 0; w--) f(y[w], b);
      }, i.prototype._condense = function(b) {
        for (var y = b.length - 1, m = void 0; y >= 0; y--) b[y].children.length === 0 ? y > 0 ? (m = b[y - 1].children).splice(m.indexOf(b[y]), 1) : this.clear() : a(b[y], this.toBBox);
      }, i;
    });
  })(Xe)), Xe.exports;
}
const Kr = /* @__PURE__ */ Yr(Nr);
var ge = { exports: {} }, wn, Qn;
function Hr() {
  return Qn || (Qn = 1, wn = function(t, e, n, r) {
    var i = t[0], o = t[1], a = !1;
    n === void 0 && (n = 0), r === void 0 && (r = e.length);
    for (var c = (r - n) / 2, f = 0, l = c - 1; f < c; l = f++) {
      var u = e[n + f * 2 + 0], d = e[n + f * 2 + 1], h = e[n + l * 2 + 0], g = e[n + l * 2 + 1], p = d > o != g > o && i < (h - u) * (o - d) / (g - d) + u;
      p && (a = !a);
    }
    return a;
  }), wn;
}
var vn, Zn;
function Jr() {
  return Zn || (Zn = 1, vn = function(t, e, n, r) {
    var i = t[0], o = t[1], a = !1;
    n === void 0 && (n = 0), r === void 0 && (r = e.length);
    for (var c = r - n, f = 0, l = c - 1; f < c; l = f++) {
      var u = e[f + n][0], d = e[f + n][1], h = e[l + n][0], g = e[l + n][1], p = d > o != g > o && i < (h - u) * (o - d) / (g - d) + u;
      p && (a = !a);
    }
    return a;
  }), vn;
}
var ts;
function Qr() {
  if (ts) return ge.exports;
  ts = 1;
  var s = Hr(), t = Jr();
  return ge.exports = function(n, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(n, r, i, o) : s(n, r, i, o);
  }, ge.exports.nested = t, ge.exports.flat = s, ge.exports;
}
var we = { exports: {} }, Zr = we.exports, es;
function ti() {
  return es || (es = 1, (function(s, t) {
    (function(e, n) {
      n(t);
    })(Zr, function(e) {
      const r = 33306690738754706e-32;
      function i(p, k, S, b, y) {
        let m, w, v, M, E = k[0], x = b[0], A = 0, N = 0;
        x > E == x > -E ? (m = E, E = k[++A]) : (m = x, x = b[++N]);
        let B = 0;
        if (A < p && N < S) for (x > E == x > -E ? (v = m - ((w = E + m) - E), E = k[++A]) : (v = m - ((w = x + m) - x), x = b[++N]), m = w, v !== 0 && (y[B++] = v); A < p && N < S; ) x > E == x > -E ? (v = m - ((w = m + E) - (M = w - m)) + (E - M), E = k[++A]) : (v = m - ((w = m + x) - (M = w - m)) + (x - M), x = b[++N]), m = w, v !== 0 && (y[B++] = v);
        for (; A < p; ) v = m - ((w = m + E) - (M = w - m)) + (E - M), E = k[++A], m = w, v !== 0 && (y[B++] = v);
        for (; N < S; ) v = m - ((w = m + x) - (M = w - m)) + (x - M), x = b[++N], m = w, v !== 0 && (y[B++] = v);
        return m === 0 && B !== 0 || (y[B++] = m), B;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, l = o(4), u = o(8), d = o(12), h = o(16), g = o(4);
      e.orient2d = function(p, k, S, b, y, m) {
        const w = (k - m) * (S - y), v = (p - y) * (b - m), M = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return M;
        const E = Math.abs(w + v);
        return Math.abs(M) >= a * E ? M : -(function(x, A, N, B, U, _, O) {
          let I, R, C, D, T, F, $, L, z, X, q, Y, W, K, tt, H, J, et;
          const st = x - U, P = N - U, V = A - _, G = B - _;
          T = (tt = (L = st - ($ = (F = 134217729 * st) - (F - st))) * (X = G - (z = (F = 134217729 * G) - (F - G))) - ((K = st * G) - $ * z - L * z - $ * X)) - (q = tt - (J = (L = V - ($ = (F = 134217729 * V) - (F - V))) * (X = P - (z = (F = 134217729 * P) - (F - P))) - ((H = V * P) - $ * z - L * z - $ * X))), l[0] = tt - (q + T) + (T - J), T = (W = K - ((Y = K + q) - (T = Y - K)) + (q - T)) - (q = W - H), l[1] = W - (q + T) + (T - H), T = (et = Y + q) - Y, l[2] = Y - (et - T) + (q - T), l[3] = et;
          let Q = (function(Qt, Cn) {
            let Dn = Cn[0];
            for (let rn = 1; rn < Qt; rn++) Dn += Cn[rn];
            return Dn;
          })(4, l), it = c * O;
          if (Q >= it || -Q >= it || (I = x - (st + (T = x - st)) + (T - U), C = N - (P + (T = N - P)) + (T - U), R = A - (V + (T = A - V)) + (T - _), D = B - (G + (T = B - G)) + (T - _), I === 0 && R === 0 && C === 0 && D === 0) || (it = f * O + r * Math.abs(Q), (Q += st * D + G * I - (V * C + P * R)) >= it || -Q >= it)) return Q;
          T = (tt = (L = I - ($ = (F = 134217729 * I) - (F - I))) * (X = G - (z = (F = 134217729 * G) - (F - G))) - ((K = I * G) - $ * z - L * z - $ * X)) - (q = tt - (J = (L = R - ($ = (F = 134217729 * R) - (F - R))) * (X = P - (z = (F = 134217729 * P) - (F - P))) - ((H = R * P) - $ * z - L * z - $ * X))), g[0] = tt - (q + T) + (T - J), T = (W = K - ((Y = K + q) - (T = Y - K)) + (q - T)) - (q = W - H), g[1] = W - (q + T) + (T - H), T = (et = Y + q) - Y, g[2] = Y - (et - T) + (q - T), g[3] = et;
          const ht = i(4, l, 4, g, u);
          T = (tt = (L = st - ($ = (F = 134217729 * st) - (F - st))) * (X = D - (z = (F = 134217729 * D) - (F - D))) - ((K = st * D) - $ * z - L * z - $ * X)) - (q = tt - (J = (L = V - ($ = (F = 134217729 * V) - (F - V))) * (X = C - (z = (F = 134217729 * C) - (F - C))) - ((H = V * C) - $ * z - L * z - $ * X))), g[0] = tt - (q + T) + (T - J), T = (W = K - ((Y = K + q) - (T = Y - K)) + (q - T)) - (q = W - H), g[1] = W - (q + T) + (T - H), T = (et = Y + q) - Y, g[2] = Y - (et - T) + (q - T), g[3] = et;
          const kt = i(ht, u, 4, g, d);
          T = (tt = (L = I - ($ = (F = 134217729 * I) - (F - I))) * (X = D - (z = (F = 134217729 * D) - (F - D))) - ((K = I * D) - $ * z - L * z - $ * X)) - (q = tt - (J = (L = R - ($ = (F = 134217729 * R) - (F - R))) * (X = C - (z = (F = 134217729 * C) - (F - C))) - ((H = R * C) - $ * z - L * z - $ * X))), g[0] = tt - (q + T) + (T - J), T = (W = K - ((Y = K + q) - (T = Y - K)) + (q - T)) - (q = W - H), g[1] = W - (q + T) + (T - H), T = (et = Y + q) - Y, g[2] = Y - (et - T) + (q - T), g[3] = et;
          const Ct = i(kt, d, 4, g, h);
          return h[Ct - 1];
        })(p, k, S, b, y, m, E);
      }, e.orient2dfast = function(p, k, S, b, y, m) {
        return (k - m) * (S - y) - (p - y) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(we, we.exports)), we.exports;
}
var ns;
function ei() {
  if (ns) return Re.exports;
  ns = 1;
  var s = Wr(), t = Kr, e = Qr(), n = ti().orient2d;
  t.default && (t = t.default), Re.exports = r, Re.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var M = h(m), E = new s(16);
    E.toBBox = function($) {
      return {
        minX: $[0],
        minY: $[1],
        maxX: $[0],
        maxY: $[1]
      };
    }, E.compareMinX = function($, L) {
      return $[0] - L[0];
    }, E.compareMinY = function($, L) {
      return $[1] - L[1];
    }, E.load(m);
    for (var x = [], A = 0, N; A < M.length; A++) {
      var B = M[A];
      E.remove(B), N = g(B, N), x.push(N);
    }
    var U = new s(16);
    for (A = 0; A < x.length; A++) U.insert(d(x[A]));
    for (var _ = w * w, O = v * v; x.length; ) {
      var I = x.shift(), R = I.p, C = I.next.p, D = p(R, C);
      if (!(D < O)) {
        var T = D / _;
        B = i(E, I.prev.p, R, C, I.next.next.p, T, U), B && Math.min(p(B, R), p(B, C)) <= T && (x.push(I), x.push(g(B, I)), E.remove(B), U.remove(I), U.insert(d(I)), U.insert(d(I.next)));
      }
    }
    I = N;
    var F = [];
    do
      F.push(I.p), I = I.next;
    while (I !== N);
    return F.push(I.p), F;
  }
  function i(m, w, v, M, E, x, A) {
    for (var N = new t([], o), B = m.data; B; ) {
      for (var U = 0; U < B.children.length; U++) {
        var _ = B.children[U], O = B.leaf ? k(_, v, M) : a(v, M, _);
        O > x || N.push({
          node: _,
          dist: O
        });
      }
      for (; N.length && !N.peek().node.children; ) {
        var I = N.pop(), R = I.node, C = k(R, w, v), D = k(R, M, E);
        if (I.dist < C && I.dist < D && f(v, R, A) && f(M, R, A)) return R;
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
    var M = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (M === 0) return 0;
    var E = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var x = S(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (x === 0) return 0;
    var A = S(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return A === 0 ? 0 : Math.min(M, E, x, A);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var M = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), x = Math.max(m[0], w[0]), A = Math.max(m[1], w[1]), N = v.search({ minX: M, minY: E, maxX: x, maxY: A }), B = 0; B < N.length; B++)
      if (u(N[B].p, N[B].next.p, m, w)) return !1;
    return !0;
  }
  function l(m, w, v) {
    return n(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function u(m, w, v, M) {
    return m !== M && w !== v && l(m, w, v) > 0 != l(m, w, M) > 0 && l(v, M, m) > 0 != l(v, M, w) > 0;
  }
  function d(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function h(m) {
    for (var w = m[0], v = m[0], M = m[0], E = m[0], x = 0; x < m.length; x++) {
      var A = m[x];
      A[0] < w[0] && (w = A), A[0] > M[0] && (M = A), A[1] < v[1] && (v = A), A[1] > E[1] && (E = A);
    }
    var N = [w, v, M, E], B = N.slice();
    for (x = 0; x < m.length; x++)
      e(m[x], N) || B.push(m[x]);
    return y(B);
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
    var v = m[0] - w[0], M = m[1] - w[1];
    return v * v + M * M;
  }
  function k(m, w, v) {
    var M = w[0], E = w[1], x = v[0] - M, A = v[1] - E;
    if (x !== 0 || A !== 0) {
      var N = ((m[0] - M) * x + (m[1] - E) * A) / (x * x + A * A);
      N > 1 ? (M = v[0], E = v[1]) : N > 0 && (M += x * N, E += A * N);
    }
    return x = m[0] - M, A = m[1] - E, x * x + A * A;
  }
  function S(m, w, v, M, E, x, A, N) {
    var B = v - m, U = M - w, _ = A - E, O = N - x, I = m - E, R = w - x, C = B * B + U * U, D = B * _ + U * O, T = _ * _ + O * O, F = B * I + U * R, $ = _ * I + O * R, L = C * T - D * D, z, X, q, Y, W = L, K = L;
    L === 0 ? (X = 0, W = 1, Y = $, K = T) : (X = D * $ - T * F, Y = C * $ - D * F, X < 0 ? (X = 0, Y = $, K = T) : X > W && (X = W, Y = $ + D, K = T)), Y < 0 ? (Y = 0, -F < 0 ? X = 0 : -F > C ? X = W : (X = -F, W = C)) : Y > K && (Y = K, -F + D < 0 ? X = 0 : -F + D > C ? X = W : (X = -F + D, W = C)), z = X === 0 ? 0 : X / W, q = Y === 0 ? 0 : Y / K;
    var tt = (1 - z) * m + z * v, H = (1 - z) * w + z * M, J = (1 - q) * E + q * A, et = (1 - q) * x + q * N, st = J - tt, P = et - H;
    return st * st + P * P;
  }
  function b(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function y(m) {
    m.sort(b);
    for (var w = [], v = 0; v < m.length; v++) {
      for (; w.length >= 2 && l(w[w.length - 2], w[w.length - 1], m[v]) <= 0; )
        w.pop();
      w.push(m[v]);
    }
    for (var M = [], E = m.length - 1; E >= 0; E--) {
      for (; M.length >= 2 && l(M[M.length - 2], M[M.length - 1], m[E]) <= 0; )
        M.pop();
      M.push(m[E]);
    }
    return M.pop(), w.pop(), w.concat(M);
  }
  return Re.exports;
}
var ni = ei();
const si = /* @__PURE__ */ qr(ni);
function ss(s, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (In(s, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const n = si(e, t.concavity);
  return n.length > 3 ? he([n], t.properties) : null;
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
  static from(t, e = ci, n = fi) {
    const r = t.length, i = new Float64Array(r * 2);
    for (let o = 0; o < r; o++) {
      const a = t[o];
      i[2 * o] = e(a), i[2 * o + 1] = n(a);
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
    const n = Math.max(2 * e - 5, 0);
    this._triangles = new Uint32Array(n * 3), this._halfedges = new Int32Array(n * 3), this._hashSize = Math.ceil(Math.sqrt(e)), this._hullPrev = new Uint32Array(e), this._hullNext = new Uint32Array(e), this._hullTri = new Uint32Array(e), this._hullHash = new Int32Array(this._hashSize), this._ids = new Uint32Array(e), this._dists = new Float64Array(e), this.trianglesLen = 0, this._cx = 0, this._cy = 0, this._hullStart = 0, this.hull = this._triangles, this.triangles = this._triangles, this.halfedges = this._halfedges, this.update();
  }
  /**
   * Updates the triangulation if you modified `delaunay.coords` values in place, avoiding expensive memory allocations.
   * Useful for iterative relaxation algorithms such as Lloyd's.
   */
  update() {
    const { coords: t, _hullPrev: e, _hullNext: n, _hullTri: r, _hullHash: i } = this, o = t.length >> 1;
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, l = -1 / 0;
    for (let x = 0; x < o; x++) {
      const A = t[2 * x], N = t[2 * x + 1];
      A < a && (a = A), N < c && (c = N), A > f && (f = A), N > l && (l = N), this._ids[x] = x;
    }
    const u = (a + f) / 2, d = (c + l) / 2;
    let h = 0, g = 0, p = 0;
    for (let x = 0, A = 1 / 0; x < o; x++) {
      const N = bn(u, d, t[2 * x], t[2 * x + 1]);
      N < A && (h = x, A = N);
    }
    const k = t[2 * h], S = t[2 * h + 1];
    for (let x = 0, A = 1 / 0; x < o; x++) {
      if (x === h) continue;
      const N = bn(k, S, t[2 * x], t[2 * x + 1]);
      N < A && N > 0 && (g = x, A = N);
    }
    let b = t[2 * g], y = t[2 * g + 1], m = 1 / 0;
    for (let x = 0; x < o; x++) {
      if (x === h || x === g) continue;
      const A = oi(k, S, b, y, t[2 * x], t[2 * x + 1]);
      A < m && (p = x, m = A);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let N = 0; N < o; N++)
        this._dists[N] = t[2 * N] - t[0] || t[2 * N + 1] - t[1];
      ce(this._ids, this._dists, 0, o - 1);
      const x = new Uint32Array(o);
      let A = 0;
      for (let N = 0, B = -1 / 0; N < o; N++) {
        const U = this._ids[N], _ = this._dists[U];
        _ > B && (x[A++] = U, B = _);
      }
      this.hull = x.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(k, S, b, y, w, v) < 0) {
      const x = g, A = b, N = y;
      g = p, b = w, y = v, p = x, w = A, v = N;
    }
    const M = ai(k, S, b, y, w, v);
    this._cx = M.x, this._cy = M.y;
    for (let x = 0; x < o; x++)
      this._dists[x] = bn(t[2 * x], t[2 * x + 1], M.x, M.y);
    ce(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let E = 3;
    n[h] = e[p] = g, n[g] = e[h] = p, n[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(k, S)] = h, i[this._hashKey(b, y)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let x = 0, A = 0, N = 0; x < this._ids.length; x++) {
      const B = this._ids[x], U = t[2 * B], _ = t[2 * B + 1];
      if (x > 0 && Math.abs(U - A) <= rs && Math.abs(_ - N) <= rs || (A = U, N = _, B === h || B === g || B === p)) continue;
      let O = 0;
      for (let T = 0, F = this._hashKey(U, _); T < this._hashSize && (O = i[(F + T) % this._hashSize], !(O !== -1 && O !== n[O])); T++)
        ;
      O = e[O];
      let I = O, R;
      for (; R = n[I], ct(U, _, t[2 * I], t[2 * I + 1], t[2 * R], t[2 * R + 1]) >= 0; )
        if (I = R, I === O) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let C = this._addTriangle(I, B, n[I], -1, -1, r[I]);
      r[B] = this._legalize(C + 2), r[I] = C, E++;
      let D = n[I];
      for (; R = n[D], ct(U, _, t[2 * D], t[2 * D + 1], t[2 * R], t[2 * R + 1]) < 0; )
        C = this._addTriangle(D, B, R, r[B], -1, r[D]), r[B] = this._legalize(C + 2), n[D] = D, E--, D = R;
      if (I === O)
        for (; R = e[I], ct(U, _, t[2 * R], t[2 * R + 1], t[2 * I], t[2 * I + 1]) < 0; )
          C = this._addTriangle(R, B, I, -1, r[I], r[R]), this._legalize(C + 2), r[R] = C, n[I] = I, E--, I = R;
      this._hullStart = e[B] = I, n[I] = e[D] = B, n[B] = D, i[this._hashKey(U, _)] = B, i[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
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
    return Math.floor(ri(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(t) {
    const { _triangles: e, _halfedges: n, coords: r } = this;
    let i = 0, o = 0;
    for (; ; ) {
      const a = n[t], c = t - t % 3;
      if (o = c + (t + 2) % 3, a === -1) {
        if (i === 0) break;
        t = Pe[--i];
        continue;
      }
      const f = a - a % 3, l = c + (t + 1) % 3, u = f + (a + 2) % 3, d = e[o], h = e[t], g = e[l], p = e[u];
      if (ii(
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
        const S = n[u];
        if (S === -1) {
          let y = this._hullStart;
          do {
            if (this._hullTri[y] === u) {
              this._hullTri[y] = t;
              break;
            }
            y = this._hullPrev[y];
          } while (y !== this._hullStart);
        }
        this._link(t, S), this._link(a, n[o]), this._link(o, u);
        const b = f + (a + 1) % 3;
        i < Pe.length && (Pe[i++] = b);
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
  _addTriangle(t, e, n, r, i, o) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = e, this._triangles[a + 2] = n, this._link(a, r), this._link(a + 1, i), this._link(a + 2, o), this.trianglesLen += 3, a;
  }
}
function ri(s, t) {
  const e = s / (Math.abs(s) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function bn(s, t, e, n) {
  const r = s - e, i = t - n;
  return r * r + i * i;
}
function ii(s, t, e, n, r, i, o, a) {
  const c = s - o, f = t - a, l = e - o, u = n - a, d = r - o, h = i - a, g = c * c + f * f, p = l * l + u * u, k = d * d + h * h;
  return c * (u * k - p * h) - f * (l * k - p * d) + g * (l * h - u * d) < 0;
}
function oi(s, t, e, n, r, i) {
  const o = e - s, a = n - t, c = r - s, f = i - t, l = o * o + a * a, u = c * c + f * f, d = 0.5 / (o * f - a * c), h = (f * l - a * u) * d, g = (o * u - c * l) * d;
  return h * h + g * g;
}
function ai(s, t, e, n, r, i) {
  const o = e - s, a = n - t, c = r - s, f = i - t, l = o * o + a * a, u = c * c + f * f, d = 0.5 / (o * f - a * c), h = s + (f * l - a * u) * d, g = t + (o * u - c * l) * d;
  return { x: h, y: g };
}
function ce(s, t, e, n) {
  if (n - e <= 20)
    for (let r = e + 1; r <= n; r++) {
      const i = s[r], o = t[i];
      let a = r - 1;
      for (; a >= e && t[s[a]] > o; ) s[a + 1] = s[a--];
      s[a + 1] = i;
    }
  else {
    const r = e + n >> 1;
    let i = e + 1, o = n;
    pe(s, r, i), t[s[e]] > t[s[n]] && pe(s, e, n), t[s[i]] > t[s[n]] && pe(s, i, n), t[s[e]] > t[s[i]] && pe(s, e, i);
    const a = s[i], c = t[a];
    for (; ; ) {
      do
        i++;
      while (t[s[i]] < c);
      do
        o--;
      while (t[s[o]] > c);
      if (o < i) break;
      pe(s, i, o);
    }
    s[e + 1] = s[o], s[o] = a, n - i + 1 >= o - e ? (ce(s, t, i, n), ce(s, t, e, o - 1)) : (ce(s, t, e, o - 1), ce(s, t, i, n));
  }
}
function pe(s, t, e) {
  const n = s[t];
  s[t] = s[e], s[e] = n;
}
function ci(s) {
  return s[0];
}
function fi(s) {
  return s[1];
}
class li {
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
    const n = Math.floor(t / this.width), i = 1 << t % this.width;
    return this.bs[n] ^= (-Number(e) ^ this.bs[n]) & i, e;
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
      let r = 0;
      for (; this.bs[n] && r < this.width; )
        this.bs[n] & 1 << r && t(n * this.width + r), r++;
    }
    return this;
  }
}
class is extends li {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Rt(s) {
  return s % 3 === 2 ? s - 2 : s + 1;
}
function Ft(s) {
  return s % 3 === 0 ? s + 2 : s - 1;
}
function ze(s, t, e, n, r, i, o, a) {
  const c = ct(s, t, r, i, o, a), f = ct(e, n, r, i, o, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const l = ct(r, i, s, t, e, n), u = ct(o, a, s, t, e, n);
  return l > 0 && u > 0 || l < 0 && u < 0 ? !1 : c === 0 && f === 0 && l === 0 && u === 0 ? !(Math.max(r, o) < Math.min(s, e) || Math.max(s, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, n) || Math.max(t, n) < Math.min(i, a)) : !0;
}
class ui {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ne extends ui {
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
    const n = 2 ** 32 - 1, r = t.coords.length >> 1, i = t.triangles.length;
    this.vertMap = new Uint32Array(r).fill(n), this.flips = new is(i), this.consd = new is(i);
    for (let o = 0; o < i; o++) {
      const a = t.triangles[o];
      this.vertMap[a] === n && this.updateVert(o);
    }
    e && this.constrainAll(e);
  }
  /** 現在の三角網と制約の状態を控える（三角網の配列は複製する）。 */
  snapshot() {
    const { coords: t, hull: e, triangles: n, halfedges: r } = this.del;
    return {
      coords: t,
      hull: e,
      triangles: Uint32Array.from(n),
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
    const { triangles: n, halfedges: r } = this.del;
    this.assertVertex(t, t, e), this.assertVertex(e, t, e), this.assertInTriangulation(t, t, e), this.assertInTriangulation(e, t, e);
    const i = this.vertMap[t], o = this.maxConstrainSteps();
    let a = 0, c = i;
    do {
      if (++a > o)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const u = n[c], d = Rt(c);
      if (u === e)
        return this.protect(c);
      const h = Ft(c), g = n[h];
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
      if (this.isCollinear(t, e, n[c]) || this.isCollinear(t, e, n[u]))
        throw new Error("Constraining edge intersects point");
      if (!this.intersectSegments(
        n[c],
        n[u],
        n[d],
        n[h]
      )) {
        if (l === -1 && (l = c), n[h] === e) {
          if (c === l)
            throw new Error("Infinite loop: non-convex quadrilateral");
          c = l, l = -1;
          continue;
        }
        if (this.intersectSegments(
          t,
          e,
          n[h],
          n[u]
        ))
          c = h;
        else if (this.intersectSegments(
          t,
          e,
          n[g],
          n[h]
        ))
          c = g;
        else if (l === c)
          throw new Error("Infinite loop: no further intersect after non-convex");
        continue;
      }
      if (this.flipDiagonal(c), this.intersectSegments(
        t,
        e,
        n[d],
        n[h]
      ) && (l === -1 && (l = d), l === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      n[h] === e ? (f = h, c = l, l = -1) : this.intersectSegments(
        t,
        e,
        n[g],
        n[h]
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
    const r = this.vertMap.length;
    if (!Number.isInteger(t) || t < 0 || t >= r)
      throw new Error(
        `Invalid edge [${String(e)}, ${String(n)}]: vertex ids must be integers from 0 to ${r - 1}`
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
    const { halfedges: e } = this.del, n = this.flips, r = this.consd, i = e.length;
    let o, a = !(t && this.cleaned);
    do {
      o = 0;
      for (let c = 0; c < i; c++) {
        if (r.has(c) || !a && !n.has(c))
          continue;
        n.delete(c);
        const f = e[c];
        f !== -1 && (n.delete(f), this.isDelaunay(c) || (this.flipDiagonal(c), o++));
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
    for (let n = 0; n < e; n++) {
      const r = t[n];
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
    const { triangles: n, halfedges: r } = this.del, i = n.length / 3, o = (g, p, k) => {
      const S = t(p), b = t(k);
      return t(g).some((y) => S.includes(y) && b.includes(y));
    }, a = (g) => o(n[g * 3], n[g * 3 + 1], n[g * 3 + 2]), c = (g, p, k, S) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[k * 2], g[k * 2 + 1], g[S * 2], g[S * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let k = 0; k < i; k++) p += c(g, n[k * 3], n[k * 3 + 1], n[k * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), l = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const k = n[g], S = n[Rt(g)], b = n[Ft(g)], y = n[Ft(p)];
      return e.every((m, w) => c(m, b, k, y) === f[w] && c(m, y, S, b) === f[w]);
    };
    let u = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const k = g * 3 + p;
            if (!l(k)) continue;
            const S = r[k], b = n[k], y = n[Rt(k)], m = n[Ft(k)], w = n[Ft(S)];
            if (!(o(m, b, w) && o(w, y, m))) {
              this.protect(this.flipDiagonal(k)), u++, d = !0;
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
    const n = this.vertMap[e], { triangles: r, halfedges: i } = this.del;
    if (!(n < r.length))
      return 1 / 0;
    let o = n, a, c = 0;
    do {
      if (++c > r.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (r[o] === t)
        return o;
      a = Rt(o), o = i[a];
    } while (o !== -1 && o !== n);
    return r[Rt(a)] === t ? -a : 1 / 0;
  }
  /**
   * Mark an edge as constrained, i.e. should not be touched by `delaunify`.
   */
  protect(t) {
    const e = this.del.halfedges[t], n = this.flips, r = this.consd;
    return n.delete(t), r.add(t), e !== -1 ? (n.delete(e), r.add(e), e) : -t;
  }
  /**
   * Mark an edge as flipped unless constrained.
   */
  markFlip(t) {
    const e = this.del.halfedges, n = this.flips;
    if (this.consd.has(t))
      return !1;
    const i = e[t];
    return i !== -1 && (n.add(t), n.add(i)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: e, halfedges: n } = this.del, r = this.flips, i = this.consd, o = n[t], a = Ft(t), c = Rt(t), f = Ft(o), l = Rt(o), u = n[a], d = n[f];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], n[t] = d, r.set(t, r.has(f)) || i.set(t, i.has(f)), d !== -1 && (n[d] = t), n[a] = f, e[o] = e[a], n[o] = u, r.set(o, r.has(a)) || i.set(o, i.has(a)), u !== -1 && (n[u] = o), n[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(o), this.markFlip(l), r.add(a), i.delete(a), r.add(f), i.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(o), this.updateVert(l), a;
  }
  /**
   * Whether point p1, p2, and p are collinear.
   */
  isCollinear(t, e, n) {
    const r = this.del.coords;
    return ct(
      r[t * 2],
      r[t * 2 + 1],
      r[e * 2],
      r[e * 2 + 1],
      r[n * 2],
      r[n * 2 + 1]
    ) === 0;
  }
  /**
   * Whether the triangle formed by p1, p2, p3 keeps px outside the circumcircle.
   */
  inCircle(t, e, n, r) {
    const i = this.del.coords;
    return Je(
      i[t * 2],
      i[t * 2 + 1],
      i[e * 2],
      i[e * 2 + 1],
      i[n * 2],
      i[n * 2 + 1],
      i[r * 2],
      i[r * 2 + 1]
    ) < 0;
  }
  /**
   * Whether the triangles sharing edg conform to the Delaunay condition.
   */
  isDelaunay(t) {
    const { triangles: e, halfedges: n } = this.del, r = n[t];
    if (r === -1)
      return !0;
    const i = e[Ft(t)], o = e[t], a = e[Rt(t)], c = e[Ft(r)];
    return !this.inCircle(i, o, a, c);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: n } = this.del, r = this.vertMap, i = e[t];
    let o = Ft(t), a = n[o];
    for (; a !== -1 && a !== t; )
      o = Ft(a), a = n[o];
    return r[i] = o, o;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, n, r) {
    const i = this.del.coords;
    return t === n || t === r || e === n || e === r ? !1 : ze(
      i[t * 2],
      i[t * 2 + 1],
      i[e * 2],
      i[e * 2 + 1],
      i[n * 2],
      i[n * 2 + 1],
      i[r * 2],
      i[r * 2 + 1]
    );
  }
  static intersectSegments = ze;
}
const os = 1e12, as = 500;
function Me(s) {
  if (!Array.isArray(s)) return !1;
  const [t, e] = s;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= os && Math.abs(e) <= os;
}
const Nn = "pairs of finite numbers with absolute values at most 1e12";
function On(s, t) {
  const e = Math.max(s, t);
  return e > as ? `too many bends (${e} on one side; at most ${as})` : void 0;
}
function Ce(s, t, e) {
  return Sn(s, t, e).tin;
}
function Sn(s, t, e, n, r) {
  if (t || (t = []), typeof s != "object" || s.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const i = s.features.map(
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
  if (c.triangles.length !== 0 && (t.length !== 0 || n)) {
    if (!o) {
      o = new ne(c);
      try {
        o.constrainAll(t);
      } catch (S) {
        if (!n?.allowUnusableBoundary) throw S;
        return { tin: yt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = n ? r?.snapshot ?? o.snapshot() : void 0, k = (S) => {
      const b = ne.restore(p);
      return b.constrainAll(S), b;
    };
    for (const S of n?.hull ?? [])
      try {
        o.constrainOne(S[0], S[1]), u.push(S);
      } catch {
        o = k(u);
      }
    n?.boundary && (l = hi(o, n.boundary), l || (o = k(u))), n && ({ remaining: f } = o.forbidGroupTriangles(
      n.groupsOf,
      n.planes
    ), f -= l?.size ?? 0), c = o.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    l?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const h = ["a", "b", "c"];
  return { tin: yt(
    d.map((p) => {
      const k = {}, S = p.map((b, y) => {
        const m = s.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : k[h[y]] = m.properties[e], v;
      });
      return S[3] = S[0], he([S], k);
    })
  ), remaining: f, hasBoundary: l !== void 0, hull: u };
}
function hi(s, t) {
  try {
    s.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: n, halfedges: r } = s.del, i = (f) => {
    const l = n[f], u = n[Rt(f)];
    return e.get(l) === u || e.get(u) === l;
  }, o = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const l = Math.floor(f / 3);
    o.has(l) || (o.add(l), a.push(l));
  };
  for (let f = 0; f < r.length; f++)
    r[f] === -1 && !i(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let l = a[f] * 3; l < a[f] * 3 + 3; l++) {
      if (!e.has(n[l])) return;
      r[l] !== -1 && !i(l) && c(r[l]);
    }
  return o;
}
function ie(s) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (s.forEach(([c, f], l) => {
    const u = `${c}:${f}`;
    t.has(u) || (t.add(u), e.push({ i: l, x: c, y: f }));
  }), e.length < 3) return [];
  const n = (c, f, l) => ct(c.x, c.y, f.x, f.y, l.x, l.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), i = (c) => {
    const f = [];
    for (const l of c) {
      for (; f.length >= 2 && n(f[f.length - 2], f[f.length - 1], l) <= 0; ) f.pop();
      f.push(l);
    }
    return f.pop(), f;
  }, o = [...i(r), ...i([...r].reverse())];
  if (o.length < 3) return [];
  const a = [];
  for (let c = 0; c < o.length; c++) {
    const f = o[c], l = o[(c + 1) % o.length], u = l.x - f.x, d = l.y - f.y, h = u * u + d * d, g = e.filter((k) => k !== f && k !== l && n(f, l, k) === 0).map((k) => ({ r: k, t: ((k.x - f.x) * u + (k.y - f.y) * d) / h })).filter(({ t: k }) => k > 0 && k < 1).sort((k, S) => k.t - S.t).map(({ r: k }) => k), p = [f, ...g, l];
    for (let k = 0; k + 1 < p.length; k++) a.push([p[k].i, p[k + 1].i]);
  }
  return a;
}
function ve([s, t]) {
  return s < t ? `${s}-${t}` : `${t}-${s}`;
}
function $t(s, t, e) {
  return re(s, { target: { geom: t, index: e } });
}
function Ht(s) {
  return re(s.properties.target.geom, {
    target: {
      geom: s.geometry.coordinates,
      index: s.properties.target.index
    }
  });
}
function cs(s, t) {
  const e = s.length, n = t.geometry.coordinates;
  return Array.from({ length: e }, (r, i) => i).map((r) => {
    const i = (r + 1) % e, o = s[r], a = s[i], c = o.geometry.coordinates, f = Math.atan2(
      c[0] - n[0],
      c[1] - n[1]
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
function di(s, t) {
  return t ? s.hasBoundary !== t.hasBoundary ? s.hasBoundary : s.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function fs(s, t, e) {
  return Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1]));
}
function qe(s, t = -1) {
  let e = 0;
  for (const n of s.features) {
    const { a: r, b: i, c: o } = n.properties;
    if (![r, i, o].some(
      ({ index: u }) => typeof u == "string" && u.startsWith("b")
    ))
      continue;
    const [a, c, f] = n.geometry.coordinates[0];
    fs(a, c, f) * fs(r.geom, i.geom, o.geom) * t <= 0 && e++;
  }
  return e;
}
function de(s, t, e) {
  if (s.some(([o, a]) => o === t[0] && a === t[1])) return !1;
  const n = s.map(
    ([o, a]) => Math.atan2(a - t[1], o - t[0])
  ), r = 2 * Math.PI;
  let i = 0;
  for (let o = 0; o < n.length; o++) {
    const c = (e * (n[(o + 1) % n.length] - n[o]) + r) % r;
    if (!(c > 0 && c < Math.PI)) return !1;
    i += c;
  }
  return Math.abs(i - r) < 1e-6;
}
function gi(s, t) {
  const e = new Set(
    t.forw.map(({ geometry: r }) => String(r.coordinates))
  ), n = new Set(
    t.bakw.map(({ geometry: r }) => String(r.coordinates))
  );
  return s.filter(({ forw: r, bakw: i }) => {
    const o = String(r), a = String(i);
    return e.has(o) || n.has(a) ? !1 : (e.add(o), n.add(a), !0);
  });
}
function ls(s, t, e, n, r, i = /* @__PURE__ */ new Set(), o) {
  const { minx: a, maxx: c, miny: f, maxy: l, centroid: u } = s, d = c - a, h = l - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let k = 1;
  for (const [M, E] of e.edges)
    M < n && p[M].push(k), p[E].push(k), E < n && k++;
  const S = (M) => M.slice(0, g).map(({ geometry: E }) => E.coordinates), b = ie(S(e.forw)), y = {
    forw: b.filter((M) => !i.has(ve(M))),
    bakw: ie(S(e.bakw))
  }, m = [0], w = (M) => M >= g ? m : p[M];
  let v;
  for (const M of Fn) {
    const E = o?.get(M) ?? { forwReuse: {} };
    o?.set(M, E);
    const x = E.vertices ?? (E.vertices = gi(
      t(
        {
          ...s,
          minx: a - M * d,
          maxx: c + M * d,
          miny: f - M * h,
          maxy: l + M * h
        },
        !0
      ),
      e
    ));
    if (r && (x.length < 4 || !x.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = x.map(
      ({ forw: X, bakw: q }, Y) => $t(X, q, `b${Y}`)
    ), N = yt([...e.forw, ...A]), B = yt([
      ...e.bakw,
      ...A.map(Ht)
    ]), U = [N, B].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [q, Y]
            }
          }) => [q, Y]
        )
      )
    ), O = r !== void 0 || de(
      x.map((X) => X.forw),
      u.forw,
      -1
    ) && de(
      x.map((X) => X.bakw),
      u.bakw,
      1
    ) ? x.map((X, q) => [
      g + q,
      g + (q + 1) % x.length
    ]) : void 0, I = { groupsOf: w, planes: U, boundary: O, allowUnusableBoundary: r !== void 0 }, R = r?.orientation ?? -1, C = Sn(
      N,
      e.edges,
      "target",
      { ...I, hull: y.forw },
      E.forwReuse
    ), D = E.geographic ?? (E.geographic = (() => {
      const X = Sn(B, e.edges, "target", {
        ...I,
        hull: y.bakw
      });
      return { built: X, flips: qe(X.tin, R) };
    })()), T = D.built, F = C.tin, $ = {
      ...T.tin,
      features: [...T.tin.features]
    }, L = qe(F, R) + D.flips, z = {
      vertices: x,
      forw: F,
      bakw: $,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: L,
        remainingForbiddenTriangles: C.remaining + T.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && T.hasBoundary,
      forwHull: { all: b, applied: C.hull }
    };
    if (r) {
      if (r.accept(z)) return z;
      continue;
    }
    if (L === 0 && z.hasBoundary)
      return z;
    di(z, v) && (v = z);
  }
  return v;
}
const pi = 1 / 256, us = 1e-9;
function mi(s, t) {
  const e = [[], [], [], []], n = [];
  return Object.keys(s).forEach((r) => {
    const i = s[r], o = i.forw, a = i.bakw, c = [
      o[0] - t.forw[0],
      o[1] - t.forw[1]
    ], f = [
      a[0] - t.bakw[0],
      t.bakw[1] - a[1]
    ], l = { forw: c, bakw: f };
    if (n.push(l), c[0] === 0 || c[1] === 0)
      return;
    let u = 0;
    c[0] > 0 && (u += 1), c[1] > 0 && (u += 2), e[u].push(l);
  }), { perQuad: e, aggregate: n };
}
function Js(s) {
  let t = 1 / 0, e = 0, n = 0;
  return s.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), c = Math.hypot(o[0], o[1]);
    if (c === 0) return;
    const f = a / c, l = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, f), e += Math.cos(l), n += Math.sin(l);
  }), isFinite(t) ? [t, Math.atan2(n, e)] : [1, 0];
}
const wi = 0.6, vi = 3, bi = 0.5;
function yi(s) {
  let t = 0, e = 0, n = 0, r = 0;
  if (s.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], n += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(n > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * n) >= bi)))
    return [Math.hypot(t, e) / n, Math.atan2(e, t)];
}
function xi(s) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...s.map(t)), n = s.filter((r) => t(r) >= wi * e);
  return yi(n.length >= vi ? n : s) ?? Js(s);
}
function ki(s, t, e, n) {
  const { perQuad: r, aggregate: i } = mi(s, t), o = r.every((l) => l.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], c = n === "farLsq" ? xi : Js, f = a.map((l) => c(l));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function Mi(s, t) {
  let e = 0;
  return s[0] > t[0] && (e += 1), s[1] > t[1] && (e += 2), e;
}
function Si(s, t, e) {
  const n = [
    s[0] - t.forw[0],
    s[1] - t.forw[1]
  ], i = Math.sqrt(n[0] ** 2 + n[1] ** 2) / e[0], o = Math.atan2(n[0], n[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function Ei(s, t, e, n) {
  const r = t[0] - s[0], i = t[1] - s[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = n[0] - e[0], a = n[1] - e[1], c = e[0] - s[0], f = e[1] - s[1], l = r * a - i * o;
  if (Math.abs(l) < 1e-12) return null;
  const u = (c * a - f * o) / l, d = (c * i - f * r) / l;
  return u <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: u, point: [s[0] + u * r, s[1] + u * i] };
}
function _i(s, t, e) {
  const n = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < n; o++) {
    const a = (o + 1) % n, c = Ei(
      s,
      t,
      e[o].bakw,
      e[a].bakw
    );
    c && c.t > r && (r = c.t, i = c.point);
  }
  return i;
}
function Ye(s, t) {
  return Math.floor(En(s, t) / 10) % 36;
}
function En(s, t) {
  const n = Math.atan2(s[0] - t[0], s[1] - t[1]) * (180 / Math.PI);
  return n < 0 ? n + 360 : n;
}
function hs(s, t, e, n, r, i) {
  const o = t[0] - s[0], a = t[1] - s[1];
  if (o === 0 && a === 0) return null;
  const c = [];
  if (o !== 0)
    for (const l of [e, n]) {
      const u = (l - s[0]) / o;
      if (u > 0) {
        const d = s[1] + u * a;
        d >= r && d <= i && c.push({ t: u, x: l, y: d });
      }
    }
  if (a !== 0)
    for (const l of [r, i]) {
      const u = (l - s[1]) / a;
      if (u > 0) {
        const d = s[0] + u * o;
        d >= e && d <= n && c.push({ t: u, x: d, y: l });
      }
    }
  if (c.length === 0) return null;
  c.sort((l, u) => l.t - u.t);
  const f = c[0];
  return [f.x, f.y];
}
function Ai(s, t, e, n) {
  const r = s[0], i = s[1], o = t[0], a = t[1], c = e[0], f = e[1], l = n[0], u = n[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(l) && Number.isFinite(u)) || r === c || r === l || o === c || o === l || r === o && i === a || c === l && f === u) {
    const F = zr($n([s, t]), $n([e, n]));
    return F.features.length > 0 && F.features[0].geometry ? F.features[0].geometry.coordinates : null;
  }
  const d = r > o || r === o && i > a, h = d ? o : r, g = d ? a : i, p = d ? r : o, k = d ? i : a, S = c > l || c === l && f > u, b = S ? l : c, y = S ? u : f, m = S ? c : l, w = S ? f : u;
  let v, M, E, x, A, N, B, U;
  if (h < b) {
    if (p < b) return null;
    v = b, M = y, E = m, x = w, A = h, N = g, B = p, U = k;
  } else {
    if (m < h) return null;
    v = h, M = g, E = p, x = k, A = b, N = y, B = m, U = w;
  }
  const _ = ct(v, M, E, x, A, N), O = ct(v, M, E, x, B, U);
  if (_ > 0 && O > 0 || _ < 0 && O < 0) return null;
  const I = (U - N) * (E - v) - (B - A) * (x - M), R = (B - A) * (M - N) - (U - N) * (v - A), C = (E - v) * (M - N) - (x - M) * (v - A);
  if (I === 0) return null;
  const D = R / I, T = C / I;
  return D >= 0 && D <= 1 && T >= 0 && T <= 1 ? [v + D * (E - v), M + D * (x - M)] : null;
}
function ds(s, t, e, n = 0) {
  const r = s.length, i = new Array(r).fill(1), o = new Array(r).fill(!1);
  for (const a of t)
    for (let c = 0; c < r; c++) {
      const f = (c + 1) % r, l = Ai(
        s[c].bakw,
        s[f].bakw,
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
  s.forEach((a, c) => {
    const f = n > 0 && o[c] ? i[c] * (1 + n) : i[c];
    a.bakw = [
      (a.bakw[0] - e.bakw[0]) * f + e.bakw[0],
      (a.bakw[1] - e.bakw[1]) * f + e.bakw[1]
    ];
  });
}
function Bn(s, t, e, n, r) {
  const { convexBuf: i, centroid: o, allGcps: a, minx: c, maxx: f, miny: l, maxy: u } = s, d = r ? void 0 : ki(i, o, t, n), g = [
    [c, l],
    [f, l],
    [f, u],
    [c, u]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : Si(
      E,
      o,
      d[Mi(E, o.forw)]
    )
  }));
  if (g.sort(
    (E, x) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || ds(g, a, o, s.clearance ? pi : 0), !e || s.ring?.cornersOnly) return g;
  const p = 4, k = g.map(
    (E) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  ), S = g.map(
    (E) => Math.atan2(
      E.bakw[0] - o.bakw[0],
      -(E.bakw[1] - o.bakw[1])
    )
  );
  function b(E) {
    for (let x = 0; x < p; x++) {
      const A = (x + 1) % p, N = k[x], B = x < p - 1 ? k[A] : k[A] + 2 * Math.PI;
      let U = E;
      for (; U < N; ) U += 2 * Math.PI;
      for (; U >= N + 2 * Math.PI; ) U -= 2 * Math.PI;
      if (U >= N && U < B)
        return { i: x, j: A, frac: (U - N) / (B - N) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function y(E) {
    const { i: x, j: A, frac: N } = b(E), B = S[x];
    let _ = S[A] - B;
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
    if (m.has(E) || s.ring?.skipBins?.has(E)) continue;
    const x = E * 10, A = w.filter((T) => {
      if (T.forwDist === 0) return !1;
      const F = ((T.angleDeg - x) % 360 + 360) % 360;
      return F < 10 + us || F > 360 - us;
    });
    let N = null;
    if (A.length > 0) {
      const T = A.reduce((F, $) => $.forwDist > F.forwDist ? $ : F);
      N = hs(o.forw, T.forw, c, f, l, u);
    }
    if (!N) {
      const T = (x + 5) % 360 * (Math.PI / 180), F = [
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
    const O = [N[0] - o.forw[0], N[1] - o.forw[1]], I = Math.atan2(O[0], O[1]), R = y(I), C = [
      o.bakw[0] + Math.sin(R),
      o.bakw[1] - Math.cos(R)
    ], D = _i(o.bakw, C, g);
    D && v.push({ forw: N, bakw: D });
  }
  const M = [...g, ...v];
  return M.sort(
    (E, x) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || ds(M, a, o), M;
}
function Qs(s, t = !1) {
  return Bn(s, "plain", t, t ? "farLsq" : "min");
}
function Zs(s, t = !1) {
  return Bn(s, "birdeye", t, "min");
}
function tr(s, t) {
  const e = /* @__PURE__ */ new Set();
  return Bn(s, "plain", !0, "min", t).filter(({ forw: [n, r] }) => {
    const i = `${n}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
const gs = (s) => typeof s == "string" && s.startsWith("b");
function Ii(s, t) {
  const e = (n, r) => {
    for (let i = 0; i < 3; i++) {
      const o = n.g[i], a = n.g[(i + 1) % 3];
      if (r.g.every((c) => n.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(s, t) && !e(t, s);
}
function Ti(s) {
  const t = s.features.map((a) => {
    const { a: c, b: f, c: l } = a.properties, u = [c.geom, f.geom, l.geom], d = a.geometry.coordinates[0].slice(0, 3), h = u.map(([S]) => S), g = u.map(([, S]) => S), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), k = Math.sign(ct(u[0][0], u[0][1], u[1][0], u[1][1], u[2][0], u[2][1]));
    return {
      ids: [c.index, f.index, l.index],
      f: d,
      g: u,
      sign: k,
      ratio: p * k,
      aux: [c.index, f.index, l.index].some(gs),
      minx: Math.min(...h),
      maxx: Math.max(...h),
      miny: Math.min(...g),
      maxy: Math.max(...g)
    };
  }), e = t.map((a) => a.ratio), n = e.reduce((a, c) => a + c, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((a, c) => {
    a.aux && (e[c] === 0 || e[c] !== n) && r.add(c);
  });
  const i = t.map((a, c) => c).sort((a, c) => t[a].minx - t[c].minx);
  for (let a = 0; a < i.length; a++) {
    const c = t[i[a]];
    if (c.sign !== 0)
      for (let f = a + 1; f < i.length; f++) {
        const l = t[i[f]];
        if (l.minx >= c.maxx) break;
        l.sign === 0 || l.miny >= c.maxy || c.miny >= l.maxy || !c.aux && !l.aux || Ii(c, l) && (r.add(i[a]), r.add(i[f]));
      }
  }
  const o = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      gs(c) && o.set(String(c), t[a].f[f]);
    });
  return [...o.values()];
}
function Ma(s) {
  return Ue(s, 1 / 0);
}
const ps = 1e5, Ni = 16;
function Ue(s, t) {
  return Oi(s), new Fi(s).findSegmentIntersections(t).map(
    (r) => re([r.x, r.y])
  );
}
function Oi(s) {
  for (let t = 0, e = s.length; t < e; t++) {
    const n = s[t];
    Se(n) || se(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${n}`
    );
    for (let r = 0, i = n.length; r < i; r++) {
      const o = n[r];
      (!Se(o) || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) && se(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(o)}`
      );
    }
  }
}
class Fi {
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
    const e = [], n = [], r = t.map((i) => {
      const o = i ? i.length : 0;
      for (let a = 0; a < o; a++)
        e.push(i[a][0]), n.push(i[a][1]);
      return o;
    });
    this.initXYData(r, e, n);
  }
  initXYData(t, e, n) {
    const r = t.length;
    this._xx = new Float64Array(e), this._yy = new Float64Array(n), this._nn = new Uint32Array(t), this._zz = null, this._zlimit = 0, this._filteredArcIter = null, this._ii = new Uint32Array(r);
    let i = 0;
    for (let o = 0; o < r; o++)
      this._ii[o] = i, i += t[o];
    (i != this._xx.length || this._xx.length != this._yy.length) && se("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new Qi(this._xx, this._yy);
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
    const r = n.length, i = new Float64Array(r * 4), o = new Ee();
    let a = 0, c, f, l;
    for (let u = 0; u < r; u++)
      c = n[u], c > 0 && (f = u * 4, l = Zi(t, e, a, c), i[f++] = l[0], i[f++] = l[1], i[f++] = l[2], i[f] = l[3], a += c, o.mergeBounds(l));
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
    for (let n = 0, r = this.size(); n < r; n++)
      e += this.forEachArcSegment(n, t);
    return e;
  }
  size() {
    return this._ii && this._ii.length || 0;
  }
  // @cb function(i, j, xx, yy)
  forEachArcSegment(t, e) {
    const n = t >= 0, r = n ? t : ~t, i = this.getRetainedInterval(), o = this._nn[r], a = n ? 1 : -1;
    let c = n ? this._ii[r] : this._ii[r] + o - 1, f = c, l = 0;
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
    const n = this.forEachSegment(
      (r, i, o, a) => {
        t += Math.abs(o[r] - o[i]), e += Math.abs(a[r] - a[i]);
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
    const e = this.getBounds(), n = e.ymin || 0, r = (e.ymax || 0) - n, i = this.calcSegmentIntersectionStripeCount(), o = new Uint32Array(i), a = i > 1 ? (y) => Math.floor((i - 1) * (y - n) / r) : () => 0, c = i + 1;
    let f;
    this.forEachSegment(
      (y, m, w, v) => {
        let M = a(v[y]);
        const E = a(v[m]);
        let x = 0;
        for (; o[M] = o[M] + 2, M != E; )
          x++, x > c && se(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const l = this.getUint32Array(Pi(o));
    let u = 0;
    const d = [];
    Ci(o, (y) => {
      const m = u;
      u += y, d.push(l.subarray(m, u));
    }), Di(o, 0), this.forEachSegment(
      (y, m, w, v) => {
        let M = a(v[y]);
        const E = a(v[m]);
        let x, A, N = 0;
        for (; x = o[M], o[M] = x + 2, A = d[M], A[x] = y, A[x + 1] = m, M != E; )
          N++, N > c && se(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * Ni;
    let p = 0;
    const k = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), b = (y) => {
      p++;
      const m = Ji(y);
      return k.has(m) || (k.add(m), S.set(`${y.x}:${y.y}`, y)), S.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < i && !Li(d[f], h.xx, h.yy, b); f++)
        ;
    return Array.from(S.values());
  }
}
function se(...s) {
  const t = s.join(" ");
  throw new Error(t);
}
function Se(s) {
  return s ? Ri(s) ? !0 : Bi(s) ? !1 : s.length === 0 ? !0 : s.length > 0 : !1;
}
function Bi(s) {
  return s != null && s.toString === String.prototype.toString;
}
function Ri(s) {
  return Array.isArray(s);
}
function Pi(s, t) {
  Se(s) || se("utils.sum() expects an array, received:", s);
  let e = 0, n;
  for (let r = 0, i = s.length; r < i; r++)
    n = s[r], n && (e += n);
  return e;
}
function Ci(s, t, e) {
  if (!Se(s))
    throw new Error(`#forEach() takes an array-like argument. ${s}`);
  for (let n = 0, r = s.length; n < r; n++)
    t.call(e, s[n], n);
}
function Di(s, t) {
  for (let e = 0, n = s.length; e < n; e++)
    s[e] = t;
  return s;
}
function Li(s, t, e, n) {
  const r = s.length - 2;
  let i, o, a, c, f, l, u, d, h, g, p, k, S, b, y, m, w;
  for (Wi(t, s), m = 0; m < r; ) {
    for (i = s[m], o = s[m + 1], f = t[i], l = t[o], h = e[i], g = e[o], w = m; w < r && (w += 2, a = s[w], u = t[a], !(l < u)); ) {
      if (p = e[a], c = s[w + 1], d = t[c], k = e[c], h >= p) {
        if (h > k && g > p && g > k) continue;
      } else if (h < k && g < p && g < k) continue;
      if (!(i == a || i == c || o == a || o == c) && (S = Vi(
        f,
        h,
        l,
        g,
        u,
        p,
        d,
        k
      ), S && (b = [i, o], y = [a, c], n(ws(S, b, y, t, e)) || S.length == 4 && n(ws(S.slice(2), b, y, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Vi(s, t, e, n, r, i, o, a) {
  const c = $i(s, t, e, n, r, i, o, a);
  let f = null;
  return c && (f = Xi(s, t, e, n, r, i, o, a), f ? Gi(s, t, e, n, r, i, o, a) && (f = null) : f = ji(s, t, e, n, r, i, o, a)), f;
}
function $i(s, t, e, n, r, i, o, a) {
  return be(s, t, e, n, r, i) * be(s, t, e, n, o, a) <= 0 && be(r, i, o, a, s, t) * be(r, i, o, a, e, n) <= 0;
}
function be(s, t, e, n, r, i) {
  return er(s - r, t - i, e - r, n - i);
}
function er(s, t, e, n) {
  return s * n - t * e;
}
function Xi(s, t, e, n, r, i, o, a) {
  let c = De(s, t, e, n, r, i, o, a), f;
  return c && (f = zi(c[0], c[1], s, t, e, n, r, i, o, a), f == 1 ? c = De(e, n, s, t, r, i, o, a) : f == 2 ? c = De(r, i, o, a, s, t, e, n) : f == 3 && (c = De(o, a, r, i, s, t, e, n))), c && Yi(c, s, t, e, n, r, i, o, a), c;
}
function De(s, t, e, n, r, i, o, a) {
  const c = er(e - s, n - t, o - r, a - i), f = 1e-18;
  let l;
  if (c === 0) return null;
  const u = be(r, i, o, a, s, t) / c;
  return c <= f && c >= -f ? l = Ui(s, t, e, n, r, i, o, a) : l = [s + u * (e - s), t + u * (n - t)], l;
}
function Ui(s, t, e, n, r, i, o, a) {
  let c = null;
  return !Xt(s, r, o) && !Xt(t, i, a) ? c = [s, t] : !Xt(e, r, o) && !Xt(n, i, a) ? c = [e, n] : !Xt(r, s, e) && !Xt(i, t, n) ? c = [r, i] : !Xt(o, s, e) && !Xt(a, t, n) && (c = [o, a]), c;
}
function Xt(s, t, e) {
  let n;
  return t < e ? n = s < t || s > e : t > e ? n = s > t || s < e : n = s != t, n;
}
function zi(s, t, ...e) {
  let n = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, c = e.length; a < c; o++, a += 2)
    i = qi(s, t, e[a], e[a + 1]), i < r && (r = i, n = o);
  return n;
}
function qi(s, t, e, n) {
  const r = s - e, i = t - n;
  return r * r + i * i;
}
function Yi(s, t, e, n, r, i, o, a, c) {
  let f = s[0], l = s[1];
  f = Le(f, t, n), f = Le(f, i, a), l = Le(l, e, r), l = Le(l, o, c), s[0] = f, s[1] = l;
}
function Le(s, t, e) {
  let n;
  return Xt(s, t, e) && (n = Math.abs(s - t) < Math.abs(s - e) ? t : e, s = n), s;
}
function ji(s, t, e, n, r, i, o, a) {
  const c = Math.min(s, e, r, o), f = Math.max(s, e, r, o), l = Math.min(t, n, i, a), u = Math.max(t, n, i, a), d = u - l > f - c;
  let h = [];
  return (d ? Kt(t, l, u) : Kt(s, c, f)) && h.push(s, t), (d ? Kt(n, l, u) : Kt(e, c, f)) && h.push(e, n), (d ? Kt(i, l, u) : Kt(r, c, f)) && h.push(r, i), (d ? Kt(a, l, u) : Kt(o, c, f)) && h.push(o, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function Gi(s, t, e, n, r, i, o, a) {
  return s == r && t == i || s == o && t == a || e == r && n == i || e == o && n == a;
}
function Kt(s, t, e) {
  return s > t && s < e;
}
function Wi(s, t) {
  Ki(s, t), nr(s, t, 0, t.length - 2);
}
function Ki(s, t) {
  for (let e = 0, n = t.length; e < n; e += 2)
    s[t[e]] > s[t[e + 1]] && Hi(t, e, e + 1);
}
function Hi(s, t, e) {
  const n = s[t];
  s[t] = s[e], s[e] = n;
}
function nr(s, t, e, n) {
  let r = e, i = n, o, a;
  for (; r < n; ) {
    for (o = s[t[e + n >> 2 << 1]]; r <= i; ) {
      for (; s[t[r]] < o; ) r += 2;
      for (; s[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? ms(s, t, e, i) : nr(s, t, e, i), n - r < 40) {
      ms(s, t, r, n);
      return;
    }
    e = r, i = n;
  }
}
function ms(s, t, e, n) {
  let r, i;
  for (let o = e + 2; o <= n; o += 2) {
    r = t[o], i = t[o + 1];
    let a;
    for (a = o - 2; a >= e && s[r] < s[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = i;
  }
}
function ws(s, t, e, n, r) {
  const i = s[0], o = s[1];
  t = vs(i, o, t[0], t[1], n, r), e = vs(i, o, e[0], e[1], n, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: i, y: o, a, b: c };
}
function vs(s, t, e, n, r, i) {
  let o = e < n ? e : n, a = o === e ? n : e;
  return r[o] == s && i[o] == t ? a = o : r[a] == s && i[a] == t && (o = a), [o, a];
}
function Ji(s) {
  return `${s.a.join(",")};${s.b.join(",")}`;
}
class Qi {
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
function Zi(s, t, e, n) {
  let r = e | 0;
  const i = isNaN(n) ? s.length - r : n + r;
  let o, a, c, f, l, u;
  if (i > 0)
    c = l = s[r], f = u = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < i; r++)
    o = s[r], a = t[r], o < c && (c = o), o > l && (l = o), a < f && (f = a), a > u && (u = a);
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
  setBounds(t, e, n, r) {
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
      i = t, o = e, a = n, c = r;
    return this.xmin = i, this.ymin = o, this.xmax = a, this.ymax = c, (i > a || o > c) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...e) {
    let n, r, i, o;
    return t instanceof Ee ? (n = t.xmin, r = t.ymin, i = t.xmax, o = t.ymax) : e.length == 3 ? (n = t, r = e[0], i = e[1], o = e[2]) : t.length == 4 ? (n = t[0], r = t[1], i = t[2], o = t[3]) : se("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(n, r, i, o) : (n < this.xmin && (this.xmin = n), r < this.ymin && (this.ymin = r), i > this.xmax && (this.xmax = i), o > this.ymax && (this.ymax = o)), this;
  }
}
function je(s) {
  const t = ["a", "b", "c"].map(
    (e) => s.properties[e].index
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
function sr(s, t, e) {
  const n = je(t.forw), r = je(t.bakw);
  if (JSON.stringify(n) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(
      n
    )}
${JSON.stringify(r)}`;
  for (let i = 0; i < n.length; i++) {
    const o = n[i];
    s[o] || (s[o] = []), s[o].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function bs(s, t, e) {
  const n = je(t.forw), r = je(t.bakw);
  if (JSON.stringify(n) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(n)}
${JSON.stringify(r)}`;
  if (n.forEach((i) => {
    const o = s[i];
    if (!o) return;
    const a = o.filter((c) => c !== t);
    a.length === 0 ? delete s[i] : s[i] = a;
  }), e) {
    const i = (o, a) => {
      !o || !a || (o.features = o.features.filter((c) => c !== a));
    };
    i(e.forw, t.forw), i(e.bakw, t.bakw);
  }
}
function yn(s, t = 1e-6) {
  const [e, n] = s[0], [r, i] = s[1], [o, a] = s[2];
  return Math.abs((r - e) * (a - n) - (o - e) * (i - n)) < t;
}
function to(s, t) {
  const e = /* @__PURE__ */ new Set();
  return s.forEach((n) => {
    if (n.length !== 2) return;
    const r = n.map((i) => `${t?.[i] ?? i}`);
    e.add(r.sort().join("-"));
  }), e;
}
function ye(s) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: s.properties[t],
    geom: s.geometry.coordinates[0][e]
  }));
}
const eo = 10, no = 64;
function rr(s) {
  let t = 0, e = 0;
  for (const [n, r] of s)
    t = Math.max(t, Math.abs(n), Math.abs(r)), e = Math.max(e, Math.hypot(n - s[0][0], r - s[0][1]));
  return no * Number.EPSILON * t * e;
}
function xe(s, t, e) {
  return ct(s[0], s[1], t[0], t[1], e[0], e[1]);
}
function so(s, t) {
  const e = rr([s[0], s[1], t[0], t[1]]), n = xe(t[0], t[1], s[0]), r = xe(t[0], t[1], s[1]);
  if (!(n > e && r < -e || n < -e && r > e)) return !1;
  const o = xe(s[0], s[1], t[0]), a = xe(s[0], s[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function _e(s) {
  return Math.abs(xe(s[0], s[1], s[2])) <= rr(s);
}
function ro(s) {
  return _e(s);
}
function io(s, t, e, n, r, i) {
  if (!s && !t) return !1;
  const o = s ? 0 : 1, a = 1 - o, c = e[o], f = e[a];
  if (!c || !f) return !1;
  const l = Ot(f.geom);
  let u = !1, d = !1;
  for (let h = 0; h <= 1; h++) {
    const g = n[h];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), k = r[p];
    if (!k || k.length < 2) continue;
    const S = k.find(
      (N) => N.bakw !== i[o].bakw
    );
    if (!S) continue;
    const y = ye(S.bakw).find(
      (N) => String(N.prop.index) !== String(g.prop.index) && String(N.prop.index) !== String(c.prop.index)
    );
    if (!y) continue;
    u = !0;
    const m = Ot(y.geom), w = Ot(g.geom), v = Ot(c.geom), M = v[0] - w[0], E = v[1] - w[1], x = M * (l[1] - w[1]) - E * (l[0] - w[0]), A = M * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (x * A > 0) {
      d = !0;
      break;
    }
  }
  return u && !d;
}
function oo(s, t, e, n) {
  if (!s && !t) return !1;
  if (e[0] && e[1] && n[0] && n[1]) {
    const r = n.map((l) => Ot(l.geom)), i = e.map((l) => Ot(l.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), f = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function ao(s, t, e, n, r) {
  const i = to(e, n), o = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < eo; c++) {
    let f = !1;
    for (const l of Object.keys(t)) {
      if (o.has(l)) continue;
      o.add(l);
      const u = t[l];
      if (!u || u.length < 2) continue;
      const d = l.split("-");
      if (d.length !== 2 || i.has(l)) continue;
      const h = ye(u[0].bakw), g = ye(u[1].bakw), p = ye(u[0].forw), k = ye(u[1].forw), S = d.map(
        (D) => h.find((T) => `${T.prop.index}` === D) || g.find((T) => `${T.prop.index}` === D)
      ), b = d.map(
        (D) => p.find((T) => `${T.prop.index}` === D) || k.find((T) => `${T.prop.index}` === D)
      );
      if (S.some((D) => !D) || b.some((D) => !D))
        continue;
      const y = [h, g].map(
        (D) => D.find((T) => !d.includes(`${T.prop.index}`))
      ), m = [p, k].map(
        (D) => D.find((T) => !d.includes(`${T.prop.index}`))
      );
      if (y.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = u[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), v = u[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), M = u[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), E = u[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), x = yn(w), A = yn(v), N = r ? yn : ro, B = N(M), U = N(E), _ = io(
        x,
        A,
        y,
        S,
        t,
        u
      ), O = oo(
        B,
        U,
        y,
        S
      );
      if (!(_ || O || ys(
        Ot(y[0].geom),
        v
      ) || ys(
        Ot(y[1].geom),
        w
      )))
        continue;
      const R = b.map(
        (D) => Ot(D.geom)
      ), C = m.map(
        (D) => Ot(D.geom)
      );
      if (r) {
        const D = co([
          ...R,
          ...C
        ]), T = fo(D), F = xs(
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
      } else if (!so(
        R,
        C
      ))
        continue;
      bs(t, u[0], s), bs(t, u[1], s), S.forEach((D) => {
        if (!D) return;
        const T = [
          D.geom,
          y[0].geom,
          y[1].geom,
          D.geom
        ], F = {
          a: D.prop,
          b: y[0].prop,
          c: y[1].prop
        }, $ = he([T], F), L = me($);
        sr(t, {
          forw: L,
          bakw: $
        }, s);
      }), f = !0, a = !0;
    }
    if (!f) break;
  }
  return a;
}
function Ot(s) {
  return [s[0], s[1]];
}
function ys(s, t) {
  const [e, n] = t[0], [r, i] = t[1], [o, a] = t[2], c = o - e, f = a - n, l = r - e, u = i - n, d = s[0] - e, h = s[1] - n, g = c * c + f * f, p = c * l + f * u, k = c * d + f * h, S = l * l + u * u, b = l * d + u * h, y = g * S - p * p;
  if (y === 0) return !1;
  const m = 1 / y, w = (S * k - p * b) * m, v = (g * b - p * k) * m, M = 1e-9;
  return w >= -M && v >= -M && w + v <= 1 + M;
}
function co(s) {
  const t = s.map((o) => o.slice()).filter(
    (o, a, c) => c.findIndex(
      (f) => _n(f[0], o[0]) && _n(f[1], o[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (o, a) => o[0] === a[0] ? o[1] - a[1] : o[0] - a[0]
  ), n = (o, a, c) => (a[0] - o[0]) * (c[1] - o[1]) - (a[1] - o[1]) * (c[0] - o[0]), r = [];
  for (const o of e) {
    for (; r.length >= 2 && n(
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
    for (; i.length >= 2 && n(
      i[i.length - 2],
      i[i.length - 1],
      a
    ) <= 0; )
      i.pop();
    i.push(a);
  }
  return i.pop(), r.pop(), r.concat(i);
}
function fo(s) {
  if (s.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < s.length; e++) {
    const [n, r] = s[e], [i, o] = s[(e + 1) % s.length];
    t += n * o - i * r;
  }
  return Math.abs(t) / 2;
}
function xs(s, t, e) {
  return Math.abs(
    (s[0] * (t[1] - e[1]) + t[0] * (e[1] - s[1]) + e[0] * (s[1] - t[1])) / 2
  );
}
function _n(s, t, e = 1e-9) {
  return Math.abs(s - t) <= e;
}
const lo = 32, uo = (s) => [s[0], s[1]], xn = (s, t, e) => ct(s[0], s[1], t[0], t[1], e[0], e[1]), fe = (s) => _e(s.map(uo)), Rn = (s, t) => {
  const [e, n] = [String(s), String(t)];
  return e < n ? `${e}|${n}` : `${n}|${e}`;
}, ho = (s) => String(s).startsWith("b");
function go(s, t) {
  return Rn(s, t);
}
function po(s, t, e) {
  let n = s.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < lo; ) {
    const a = /* @__PURE__ */ new Map();
    n.forEach((f, l) => {
      for (let u = 0; u < 3; u++) {
        const d = Rn(f.ids[u], f.ids[(u + 1) % 3]), h = a.get(d);
        h ? h.push(l) : a.set(d, [l]);
      }
    });
    let c = !1;
    for (let f = 0; f < n.length; f++) {
      const l = n[f], u = fe(l.paper), d = fe(l.geo);
      if (!u && !d || i.has(o(l))) continue;
      const h = u !== d ? mo(n, f, u ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
      if (!h) {
        i.add(o(l));
        continue;
      }
      n = n.filter((g, p) => p !== f && p !== h.neighbor).concat(h.triangles), r.push(h.point), c = !0;
      break;
    }
    if (!c) break;
  }
  return r.length > 0 ? { triangles: n, added: r } : void 0;
}
function mo(s, t, e, n, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = s[t];
  if (a.ids.some(ho)) return;
  let c = 0, f = -1;
  for (let O = 0; O < 3; O++) {
    const I = a[e][(O + 1) % 3], R = a[e][(O + 2) % 3], C = Math.hypot(R[0] - I[0], R[1] - I[1]);
    C > f && (f = C, c = O);
  }
  const l = (c + 2) % 3, u = (c + 1) % 3, d = { id: a.ids[l], flat: a[e][l], full: a[o][l] }, h = { id: a.ids[c], flat: a[e][c], full: a[o][c] }, g = { id: a.ids[u], flat: a[e][u], full: a[o][u] };
  if (!(f > 0)) return;
  const p = ((h.flat[0] - d.flat[0]) * (g.flat[0] - d.flat[0]) + (h.flat[1] - d.flat[1]) * (g.flat[1] - d.flat[1])) / (f * f);
  if (!(p > 0 && p < 1)) return;
  const k = Rn(d.id, g.id);
  if (r.has(k)) return;
  const S = n.get(k) ?? [];
  if (S.length !== 2) return;
  const b = S[0] === t ? S[1] : S[0], y = s[b], m = y.ids.findIndex((O) => O !== d.id && O !== g.id);
  if (m < 0 || fe(y.paper) || fe(y.geo)) return;
  const w = { id: y.ids[m], flat: y[e][m], full: y[o][m] }, v = xn(d.full, g.full, h.full), M = xn(d.full, g.full, w.full);
  if (!(v * M < 0)) return;
  const E = Math.abs(v) / (Math.abs(v) + Math.abs(M));
  if (!(E > 0 && E < 1)) return;
  const x = {
    id: i,
    full: [d.full[0] + p * (g.full[0] - d.full[0]), d.full[1] + p * (g.full[1] - d.full[1])],
    flat: [h.flat[0] + E * (w.flat[0] - h.flat[0]), h.flat[1] + E * (w.flat[1] - h.flat[1])]
  }, A = (O, I, R) => {
    const C = { [e]: [O.flat, I.flat, R.flat], [o]: [O.full, I.full, R.full] };
    return { ids: [O.id, I.id, R.id], paper: C.paper, geo: C.geo };
  }, N = [A(x, d, h), A(x, h, g), A(x, g, w), A(x, w, d)], B = (O, I) => Math.sign(xn(O[I][0], O[I][1], O[I][2])), U = A(d, g, w);
  for (const O of N)
    if (fe(O.paper) || fe(O.geo) || B(O, "paper") !== B(U, "paper") || B(O, "geo") !== B(U, "geo")) return;
  const _ = { [e]: x.flat, [o]: x.full };
  return {
    neighbor: b,
    triangles: N,
    point: { id: i, paper: _.paper, geo: _.geo, edge: [d.id, g.id], anchor: h.id }
  };
}
const wo = (s) => typeof s == "string" && s.startsWith("b");
function vo(s, t) {
  const e = (n, r) => {
    for (let i = 0; i < 3; i++) {
      const o = n.g[i], a = n.g[(i + 1) % 3];
      if (r.g.every((c) => n.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(s, t) && !e(t, s);
}
function bo(s, t, e) {
  if (t.length === 0) return [];
  const n = s.features.map((p) => {
    const { a: k, b: S, c: b } = p.properties, y = [k.geom, S.geom, b.geom], [m, w, v] = p.geometry.coordinates[0], M = y.map(([N]) => N), E = y.map(([, N]) => N), x = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), A = Math.sign(ct(y[0][0], y[0][1], y[1][0], y[1][1], y[2][0], y[2][1]));
    return {
      ids: [k.index, S.index, b.index].map(String),
      g: y,
      sign: A,
      ratio: x * A,
      aux: [k.index, S.index, b.index].some(wo),
      minx: Math.min(...M),
      maxx: Math.max(...M),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = n.map((p) => p.ratio), i = r.reduce((p, k) => p + k, 0) < 0 ? -1 : 1, o = (p, k) => p < k ? `${p}|${k}` : `${k}|${p}`, a = /* @__PURE__ */ new Map();
  n.forEach((p, k) => {
    for (let S = 0; S < 3; S++) {
      const b = o(p.ids[S], p.ids[(S + 1) % 3]), y = a.get(b);
      y ? y.push(k) : a.set(b, [k]);
    }
  });
  const c = ([p, k]) => o(String(e[p]), String(e[k])), f = /* @__PURE__ */ new Set();
  for (const p of t) for (const k of a.get(c(p)) ?? []) f.add(k);
  const l = (p) => n[p].aux || f.has(p), u = /* @__PURE__ */ new Set();
  n.forEach((p, k) => {
    l(k) && (r[k] === 0 || r[k] !== i) && u.add(k);
  });
  const d = n.map((p, k) => k).sort((p, k) => n[p].minx - n[k].minx);
  for (let p = 0; p < d.length; p++) {
    const k = n[d[p]];
    if (k.sign !== 0)
      for (let S = p + 1; S < d.length; S++) {
        const b = n[d[S]];
        if (b.minx >= k.maxx) break;
        b.sign === 0 || b.miny >= k.maxy || k.miny >= b.maxy || !l(d[p]) && !l(d[S]) || vo(k, b) && (u.add(d[p]), u.add(d[S]));
      }
  }
  if (u.size === 0) return [];
  const h = t.filter((p) => (a.get(c(p)) ?? []).some((k) => u.has(k)));
  if (h.length > 0) return h;
  const g = /* @__PURE__ */ new Set();
  for (const p of u) for (const k of n[p].ids) k.startsWith("b") || g.add(k);
  return t.filter(
    ([p, k]) => g.has(String(e[p])) || g.has(String(e[k]))
  );
}
const ue = 0, Ge = (s) => s + 1, zt = 1, Pt = 2, ks = 4, Ms = 1e-6, yo = 0.2, xo = 4, ir = Math.sign(
  Je(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (s) => [
  s[0],
  s[1]
];
function Ss(s) {
  const t = s.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const n = s[e], r = s[(e + 1) % t], i = s[(e + 2) % t];
    if (Ut(n, r, i) === 0 && (n[0] - r[0]) * (i[0] - r[0]) + (n[1] - r[1]) * (i[1] - r[1]) > 0)
      return !1;
    for (let o = e + 2; o < t; o++) {
      if (e === 0 && o === t - 1) continue;
      const a = s[o], c = s[(o + 1) % t];
      if (ze(n[0], n[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const Es = 2 ** 26;
function at(s, t) {
  return s < t ? s * Es + t : t * Es + s;
}
const Ut = (s, t, e) => Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1])), Ve = (s, t, e) => Math.abs((t[0] - s[0]) * (e[1] - s[1]) - (e[0] - s[0]) * (t[1] - s[1]));
class ko {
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
  repair(t, e, n, r = () => !1) {
    let i = 0;
    const o = this.triangles.length * 4 + 8;
    for (let a = 0; a < o && !r() && this.repairOne(t, e, n); a++)
      i++;
    return i;
  }
  repairOne(t, e, n) {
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
          if (n.has(u)) continue;
          const d = r.get(u);
          if (d.length !== 2) continue;
          const h = d[0] === i ? d[1] : d[0], g = this.triangles[h].find((S) => S !== c && S !== f), p = [
            [c, g, l],
            [g, f, l]
          ], k = e([o, this.triangles[h]], p, at(l, g));
          if (k) {
            for (const S of k) n.add(S);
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
  addVertex(t, e, n, r = []) {
    const i = this.nextVertex++;
    return this.vertices.set(i, {
      ref: t,
      forw: pt(e),
      bakw: pt(n),
      groups: r
    }), this.byVertex.set(i, /* @__PURE__ */ new Set()), i;
  }
  /** 三角形を 1 つも持たない頂点を消す。 */
  dropVertex(t) {
    if (this.byVertex.get(t)?.size)
      throw new Error(`頂点 ${t} は三角形の頂点です`);
    this.vertices.delete(t), this.byVertex.delete(t), t === this.nextVertex - 1 && this.nextVertex--;
  }
  addTriangle(t, e, n) {
    const r = this.nextTriangle++, i = [t, e, n];
    this.triangles.set(r, i);
    for (let a = 0; a < 3; a++) {
      this.byVertex.get(i[a]).add(r);
      const c = at(i[a], i[(a + 1) % 3]), f = this.byEdge.get(c);
      f ? f.push(r) : this.byEdge.set(c, [r]);
    }
    this.ok(t, e, n) || this.bad.add(r);
    const o = this.forbiddenGroup(t, e, n);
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
    const n = this.forbiddenGroup(e[0], e[1], e[2]);
    n === ue ? this.forbiddenBoundary-- : n !== void 0 && this.forbiddenEdge--;
  }
  hasEdge(t, e) {
    return this.byEdge.has(at(t, e));
  }
  flagsOf(t, e) {
    return this.edgeFlags.get(at(t, e)) ?? 0;
  }
  setFlag(t, e, n) {
    const r = at(t, e);
    this.edgeFlags.set(r, (this.edgeFlags.get(r) ?? 0) | n);
  }
  clearFlag(t, e, n) {
    const r = at(t, e), i = (this.edgeFlags.get(r) ?? 0) & ~n;
    i ? this.edgeFlags.set(r, i) : this.edgeFlags.delete(r);
  }
  // ── 判定 ──
  /** 三角形の合格（S1）: 両面の向きの積が σ に等しい。面積 0 は不合格。向きは厳密な述語で取る。 */
  ok(t, e, n, r = this.vertexAt) {
    const i = r(t), o = r(e), a = r(n);
    return Ut(i.forw, o.forw, a.forw) * Ut(i.bakw, o.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, n, r = this.vertexAt) {
    if (!this.ok(t, e, n, r)) return !1;
    const i = r(t), o = r(e), a = r(n);
    return Ve(i.forw, o.forw, a.forw) >= Ms && Ve(i.bakw, o.bakw, a.bakw) >= Ms;
  }
  /** 3 頂点が同じ群に属するなら、その群の番号（禁止制約の違反）。属さなければ undefined。 */
  forbiddenGroup(t, e, n) {
    const r = this.vertices.get(e).groups, i = this.vertices.get(n).groups;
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
    for (const n of t)
      for (const r of this.triangles.get(n))
        for (const i of this.byVertex.get(r)) e.add(i);
    return e;
  }
  /** 三角形の頂点を、紙の面で正の向き（orient2d > 0）に並べ直す。面積 0 なら undefined。 */
  positive(t) {
    const [e, n, r] = this.triangles.get(t), i = Ut(
      this.vertices.get(e).forw,
      this.vertices.get(n).forw,
      this.vertices.get(r).forw
    );
    if (i !== 0)
      return i > 0 ? [e, n, r] : [e, r, n];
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
    const n = e.keys().next().value, r = [n];
    for (let i = e.get(n); i !== n; i = e.get(i)) {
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
    const n = (P) => ({
      ok: !1,
      reason: P
    });
    if (!e.unlimited && t.size > this.triangles.size * yo)
      return n("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const P of t) {
      const V = this.positive(P);
      if (!V) return n("notDisk");
      for (let G = 0; G < 3; G++) {
        const Q = V[G], it = V[(G + 1) % 3], ht = this.byEdge.get(at(Q, it));
        if (ht.length > 2) return n("notDisk");
        ht.length === 2 && t.has(ht[0]) && t.has(ht[1]) || ht.length === 1 && (r.has(Q) || r.has(it)) || (ht.length === 1 && a++, i.push([Q, it]), o.add(Q).add(it));
      }
    }
    if (i.length < 3) return n("notDisk");
    const c = new Set(e.add ?? []);
    for (const P of t)
      for (const V of this.triangles.get(P))
        !o.has(V) && !r.has(V) && c.add(V);
    for (const P of r) {
      if (o.has(P)) return n("notDisk");
      for (const V of this.byVertex.get(P))
        if (!t.has(V)) return n("notDisk");
    }
    for (const P of e.move?.keys() ?? [])
      if (!c.has(P)) return n("notDisk");
    const f = (P) => {
      const V = e.move?.get(P), G = this.vertices.get(P);
      return V ? { ...G, ...V } : G;
    }, l = e.outerRing;
    if (l) {
      if (l.some((P) => !c.has(P))) return n("boundary");
      for (const P of ["forw", "bakw"])
        if (!Ss(l.map((V) => f(V)[P])))
          return n("boundary");
    }
    const u = [...o, ...c], d = new Map(u.map((P, V) => [P, V])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [P, V] of i)
      h.add(at(P, V)), g.push([d.get(P), d.get(V)]);
    const p = /* @__PURE__ */ new Set();
    if (l)
      for (let P = 0; P < l.length; P++) {
        const V = l[P], G = l[(P + 1) % l.length];
        p.add(at(V, G)), g.push([d.get(V), d.get(G)]);
      }
    const k = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([P, V]) => at(P, V))
    );
    for (const P of t) {
      const V = this.triangles.get(P);
      for (let G = 0; G < 3; G++) {
        const Q = V[G], it = V[(G + 1) % 3], ht = at(Q, it);
        h.has(ht) || (S.add(ht), (this.edgeFlags.get(ht) ?? 0) & (zt | Pt) && (r.has(Q) || r.has(it) || b.has(ht) || k.set(ht, [Q, it])));
      }
    }
    for (const [P, V] of e.constrain ?? []) {
      if (!d.has(P) || !d.has(V)) return n("constraint");
      const G = at(P, V);
      !h.has(G) && !p.has(G) && k.set(G, [P, V]);
    }
    for (const [P, V] of k.values())
      g.push([d.get(P), d.get(V)]);
    let y;
    const m = [];
    try {
      const P = Qe.from(u.map((Q) => f(Q).forw));
      if (P.triangles.length === 0) return n("constraint");
      let V = new ne(P, g);
      const G = (e.soft ?? []).filter(
        ([Q, it]) => d.has(Q) && d.has(it) && !h.has(at(Q, it)) && !p.has(at(Q, it)) && !k.has(at(Q, it))
      );
      if (G.length > 0) {
        const Q = V.snapshot();
        for (const it of G)
          try {
            V.constrainOne(d.get(it[0]), d.get(it[1])), m.push([it[0], it[1], it[2]]);
          } catch {
            V = ne.restore(Q), V.constrainAll(
              m.map(([ht, kt]) => [
                d.get(ht),
                d.get(kt)
              ])
            );
          }
      }
      y = V.del;
    } catch {
      return n("constraint");
    }
    const { triangles: w, halfedges: v } = y, M = w.length / 3, E = (P) => f(u[P]).forw;
    let x = 0, A = 0;
    for (let P = 0; P < M; P++) {
      const V = E(w[P * 3]), G = E(w[P * 3 + 1]), Q = E(w[P * 3 + 2]), it = Ve(V, G, Q);
      if (it > A) {
        const ht = Ut(V, G, Q);
        ht !== 0 && (A = it, x = ht);
      }
    }
    if (x === 0) return n("count");
    const N = /* @__PURE__ */ new Map();
    for (let P = 0; P < w.length; P++)
      N.set(w[P] * u.length + w[Rt(P)], P);
    const B = /* @__PURE__ */ new Set();
    for (const [P, V] of i) {
      const G = d.get(P), Q = d.get(V), it = N.get(
        x > 0 ? G * u.length + Q : Q * u.length + G
      );
      if (it === void 0) return n("pointOutside");
      B.add(it);
    }
    const U = (P) => p.size > 0 && p.has(at(u[w[P]], u[w[Rt(P)]])), _ = /* @__PURE__ */ new Set(), O = [];
    for (const P of B) {
      const V = Math.floor(P / 3);
      _.has(V) || (_.add(V), O.push(V));
    }
    for (let P = 0; P < O.length; P++)
      for (let V = O[P] * 3; V < O[P] * 3 + 3; V++) {
        if (B.has(V) || U(V)) continue;
        const G = v[V];
        if (G === -1 || B.has(G)) return n("pointOutside");
        const Q = Math.floor(G / 3);
        _.has(Q) || (_.add(Q), O.push(Q));
      }
    for (const P of B) {
      const V = v[P];
      if (V !== -1 && !B.has(V) && _.has(Math.floor(V / 3)))
        return n("pointOutside");
    }
    for (let P = 0; P < w.length; P++) {
      if (!U(P) || !_.has(Math.floor(P / 3))) continue;
      const V = v[P];
      if (V !== -1 && _.has(Math.floor(V / 3))) return n("boundary");
    }
    const I = [], R = /* @__PURE__ */ new Set();
    for (const P of _) {
      const V = u[w[P * 3]], G = u[w[P * 3 + 1]], Q = u[w[P * 3 + 2]];
      R.add(V).add(G).add(Q), I.push(x === this.forwSign ? [V, G, Q] : [V, Q, G]);
    }
    for (const P of c) if (!R.has(P)) return n("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [P, V, G] of I)
      C.add(at(P, V)).add(at(V, G)).add(at(G, P));
    for (const P of k.keys())
      if (!C.has(P)) return n("constraint");
    for (const P of p)
      if (!C.has(P)) return n("boundary");
    const D = m.map(([P, V]) => at(P, V)).filter((P) => C.has(P)), T = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...k.keys(),
      ...D
    ]), F = new ko(I), $ = (P) => Ut(f(P[0]).forw, f(P[1]).forw, f(P[2]).forw) === this.forwSign && this.okNew(P[0], P[1], P[2], f), L = (P) => this.forbiddenGroup(P[0], P[1], P[2]) !== void 0, z = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : F.repair(
      (P) => !this.okNew(P[0], P[1], P[2], f),
      (P, V) => V.every($) ? [] : void 0,
      T
    );
    if (!z) {
      for (const P of F.triangles) if (!$(P)) return n("notStrict");
    }
    let q = 0;
    for (const P of t) {
      const [V, G, Q] = this.triangles.get(P);
      this.forbiddenGroup(V, G, Q) !== void 0 && q++;
    }
    const Y = () => F.triangles.filter(L).length, W = [];
    let K = 0;
    if (Y() > q && (K = F.repair(
      L,
      (P, V, G) => {
        if (V.every($) && !(V.filter(L).length >= P.filter(L).length))
          return W.push(G), [G];
      },
      T,
      () => Y() <= q
    ), Y() > q && !z))
      return n("forbidden");
    I.splice(0, I.length, ...F.triangles);
    for (const [P, V] of e.move ?? []) {
      const G = this.vertices.get(P);
      G.forw = pt(V.forw), G.bakw = pt(V.bakw);
    }
    const tt = [...t];
    for (const P of tt) this.removeTriangle(P);
    const H = I.map(([P, V, G]) => this.addTriangle(P, V, G));
    for (const P of S) {
      const V = (this.edgeFlags.get(P) ?? 0) & ~ks;
      V && this.byEdge.has(P) ? this.edgeFlags.set(P, V) : this.edgeFlags.delete(P);
    }
    for (const [P, V] of e.release ?? [])
      !r.has(P) && !r.has(V) && this.clearFlag(P, V, zt);
    for (const [P, V, G] of e.constrain ?? [])
      G && this.setFlag(P, V, G);
    for (const [P, V, G] of m)
      G && this.hasEdge(P, V) && this.setFlag(P, V, G);
    for (const P of W)
      this.byEdge.has(P) && this.edgeFlags.set(P, (this.edgeFlags.get(P) ?? 0) | ks);
    for (const P of r) this.dropVertex(P);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const J = new Set(tt), et = new Set(H);
    let st = 0;
    return e.noPolish || (st = this.polish(
      i,
      xo * i.length,
      J,
      et,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...J],
      added: [...et],
      soft: m.map(([P, V]) => [P, V]),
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
  flipEdge(t, e, n, r, i = !1) {
    const o = this.byEdge.get(at(t, e));
    if (!o || o.length !== 2) return;
    const a = this.positive(o[0]);
    if (!a) return;
    const c = a.findIndex(
      (S, b) => (S === t || S === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), f = a[c], l = a[(c + 1) % 3], u = a[(c + 2) % 3], d = this.triangles.get(o[1]).find((S) => S !== t && S !== e), h = [
      [f, d, u],
      [d, l, u]
    ], g = this.vertexAt;
    for (const [S, b, y] of h)
      if (Ut(g(S).forw, g(b).forw, g(y).forw) <= 0 || !i && !this.okNew(S, b, y)) return;
    const p = (S) => S.filter(([b, y, m]) => this.forbiddenGroup(b, y, m) !== void 0).length, k = o.map((S) => this.triangles.get(S));
    if (!(p(h) > p(k))) {
      for (const S of [...o])
        this.removeTriangle(S), r?.has(S) ? r.delete(S) : n?.add(S);
      for (const [S, b, y] of h) {
        const m = this.forwSign > 0 ? this.addTriangle(S, b, y) : this.addTriangle(S, y, b);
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
  polish(t, e, n, r, i = !1) {
    const o = [...t];
    let a = 0;
    for (let c = 0; c < o.length && c < e; c++) {
      const [f, l] = o[c], u = at(f, l);
      if ((this.edgeFlags.get(u) ?? 0) !== 0) continue;
      const d = this.byEdge.get(u);
      if (!d || d.length !== 2) continue;
      const h = this.positive(d[0]);
      if (!h) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== l), [p, k, S, b] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (Je(p[0], p[1], k[0], k[1], S[0], S[1], b[0], b[1]) * ir <= 0)
        continue;
      const y = this.flipEdge(f, l, n, r, i);
      y && (a++, o.push(...y));
    }
    return a > 0 && this.revision++, a;
  }
  /**
   * 接続を変えずに、頂点の座標だけを変える（地理面だけの移動。設計書 §4.3）。星の三角形の `bad` を
   * 判定し直す。採ってよいかどうか（星の三角形が全部 okNew か）は、呼び出し側が先に確かめる。
   */
  relocate(t, e, n) {
    const r = this.vertices.get(t);
    r.forw = pt(e), r.bakw = pt(n);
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
    const e = t.keys().next().value, n = [e];
    for (let r = t.get(e); r !== e; r = t.get(r)) {
      if (r === void 0 || n.length > t.size) return;
      n.push(r);
    }
    return n.length === t.size ? n : void 0;
  }
  /** 外周 ∂M が 1 本の輪で、両面とも単純な多角形か（S2）を計算し直す。 */
  computeBoundarySimple() {
    const t = this.boundaryRing();
    return t ? ["forw", "bakw"].every(
      (e) => Ss(t.map((n) => this.vertices.get(n)[e]))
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
    for (const [n, r] of this.vertices)
      e.vertices.set(
        n,
        t ? r : {
          ref: r.ref,
          forw: pt(r.forw),
          bakw: pt(r.bakw),
          groups: [...r.groups]
        }
      );
    for (const [n, r] of this.triangles)
      e.triangles.set(n, r);
    for (const [n, r] of this.byVertex)
      e.byVertex.set(n, new Set(r));
    for (const [n, r] of this.byEdge) e.byEdge.set(n, [...r]);
    for (const [n, r] of this.edgeFlags) e.edgeFlags.set(n, r);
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
      const r = /* @__PURE__ */ new Set([n]), i = [n];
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
      let n = !1;
      for (const r of [...this.bad]) {
        const i = this.bad.has(r) ? this.triangles.get(r) : void 0;
        if (i)
          for (let o = 0; o < 3; o++) {
            const a = i[o], c = i[(o + 1) % 3];
            if (!((this.edgeFlags.get(at(a, c)) ?? 0) & zt) && this.flipEdge(a, c)) {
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
    let e = 0, n = 0, r = 0, i = !0;
    const o = /* @__PURE__ */ new Map();
    for (const [d, [h, g, p]] of this.triangles) {
      this.ok(h, g, p) || t.push(d);
      const k = this.forbiddenGroup(h, g, p);
      k === ue ? e++ : k !== void 0 && n++, r += Ve(
        this.vertices.get(h).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [S, b] of [
        [h, g],
        [g, p],
        [p, h]
      ]) {
        const y = at(S, b);
        o.set(y, (o.get(y) ?? 0) + 1), this.byEdge.get(y)?.includes(d) || (i = !1), this.byVertex.get(S)?.has(d) || (i = !1);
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
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), k = h.find((w) => !g.includes(w)), S = g.find((w) => !h.includes(w));
      if (p.length !== 2 || k === void 0 || S === void 0) {
        l++;
        continue;
      }
      const [b, y] = p.map((w) => this.vertices.get(w).forw);
      Ut(b, y, this.vertices.get(k).forw) * Ut(b, y, this.vertices.get(S).forw) !== -1 && l++;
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
      forbiddenEdge: n,
      forbiddenMatches: e === this.forbiddenBoundary && n === this.forbiddenEdge,
      forwArea: r,
      forwFolds: l,
      orphanVertices: f
    };
  }
}
const _s = (s, t, e) => Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1]));
function As(s, t, e, n, r) {
  const i = /* @__PURE__ */ new Map();
  for (const h of s) {
    const { index: g, geom: p } = h.properties.target;
    i.set(g, { forw: h.geometry.coordinates, bakw: p });
  }
  let o = 0, a = 0;
  for (const h of t.features) {
    const { a: g, b: p, c: k } = h.properties, [S, b, y] = [g, p, k].map(({ index: w }) => i.get(w));
    if (!S || !b || !y) return;
    const m = _s(S.forw, b.forw, y.forw);
    a += m, o += m * _s(S.bakw, b.bakw, y.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const c = new Ze(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), u = s.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < n && u[h].push(d), u[g].push(d), g < n && d++;
  s.forEach((h, g) => {
    const { index: p, geom: k } = h.properties.target, S = typeof p == "string" && p.startsWith("b"), b = c.addVertex(
      S ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      k,
      S ? [ue] : u[g]
    );
    l.set(p, b), f.indexOf.set(b, p), (S ? f.ring : f.interior).push(b);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: k } = h.properties;
    c.addTriangle(l.get(g.index), l.get(p.index), l.get(k.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], zt);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Mo(s) {
  return {
    mesh: s.mesh.clone(!0),
    indexOf: new Map(s.indexOf),
    interior: [...s.interior],
    ring: [...s.ring]
  };
}
function So(s) {
  const { mesh: t, indexOf: e } = s, n = [];
  for (const r of t.triangles.values()) {
    const [i, o, a] = r.map((c) => t.vertices.get(c));
    n.push({
      type: "Feature",
      properties: {
        a: { geom: i.bakw, index: e.get(r[0]) },
        b: { geom: o.bakw, index: e.get(r[1]) },
        c: { geom: a.bakw, index: e.get(r[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[i.forw, o.forw, a.forw, i.forw]] }
    });
  }
  return { type: "FeatureCollection", features: n };
}
function or(s, t) {
  const { mesh: e } = s, n = s.ring.length;
  for (let p = 0; p < n; p++)
    if (e.byEdge.get(at(s.ring[p], s.ring[(p + 1) % n]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of s.ring) {
    let k = 0;
    for (const S of e.byVertex.get(p)) {
      const b = e.triangles.get(S);
      for (let y = 0; y < 3; y++) {
        const m = b[y], w = b[(y + 1) % 3];
        (m === p || w === p) && e.byEdge.get(at(m, w)).length === 1 && k++;
      }
    }
    if (k !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of s.ring)
    for (const k of e.byVertex.get(p)) r.add(k);
  const i = (t.addPoints ?? []).map(({ index: p, forw: k, bakw: S }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, k, S)
  })), o = t.vertices.map(
    ({ forw: p, bakw: k }, S) => e.addVertex({ kind: "boundary", order: S }, p, k, [ue])
  ), a = [...s.interior, ...i.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, k] of e.edgeFlags)
    k & Pt && f.push([p, k]);
  for (const [p, k] of f)
    k & ~Pt ? e.edgeFlags.set(p, k & ~Pt) : e.edgeFlags.delete(p);
  const l = [], u = [];
  for (const [p, k] of t.hull) {
    const S = a[p], b = a[k];
    if (S === void 0 || b === void 0 || c.has(S) || c.has(b)) continue;
    l.push([S, b]);
    const y = e.byEdge.get(at(S, b));
    y && !y.every((m) => r.has(m)) ? e.setFlag(S, b, Pt) : u.push([S, b, Pt]);
  }
  const d = e.replace(r, {
    ...t.edit,
    remove: [...s.ring, ...t.edit?.remove ?? []],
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
    for (const [p, k] of e.edgeFlags)
      k & Pt && (k & ~Pt ? e.edgeFlags.set(p, k & ~Pt) : e.edgeFlags.delete(p));
    for (const [p, k] of f) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | k);
    return d;
  }
  for (const p of s.ring) s.indexOf.delete(p);
  o.forEach((p, k) => s.indexOf.set(p, `b${k}`));
  for (const { index: p, vertex: k } of i) s.indexOf.set(k, p);
  s.ring = o, s.interior = a;
  const h = new Map(a.map((p, k) => [p, k])), g = [];
  for (const [p, k] of l)
    e.hasEdge(p, k) && (e.setFlag(p, k, Pt), g.push([h.get(p), h.get(k)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function Eo(s) {
  const { mesh: t } = s;
  let e = 0;
  for (const n of t.bad)
    t.triangles.get(n).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const _o = 4, Is = 32, Ao = 1, Io = 0.4, ar = 4, To = 1e-4, cr = 0.25, No = 0.01, Jt = (s, t) => String(s) < String(t) ? `${s}|${t}` : `${t}|${s}`;
function kn(s, t, e) {
  const n = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = s.features.map((f) => {
    const { a: l, b: u, c: d } = f.properties, [h, g, p] = f.geometry.coordinates[0];
    r.add(Jt(l.index, u.index)), r.add(Jt(l.index, d.index)), r.add(Jt(u.index, d.index));
    const k = Math.sign(ct(h[0], h[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(l.geom[0], l.geom[1], u.geom[0], u.geom[1], d.geom[0], d.geom[1]));
    return k > 0 ? i++ : k < 0 && o++, {
      ids: [String(l.index), String(u.index), String(d.index)],
      paper: [h, g, p],
      geo: [l.geom, u.geom, d.geom],
      sign: k
    };
  }), c = e.filter(([f, l]) => !r.has(Jt(n[f].id, n[l].id)));
  return { points: n, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: c };
}
function fr(s) {
  return [s.foot[0] + s.height * s.normal[0], s.foot[1] + s.height * s.normal[1]];
}
function Oo(s, [t, e], { lambda: n = cr, epsilon: r = To } = {}) {
  const { points: i, majority: o } = s, a = i[t], c = i[e], f = i.reduce((I, R) => I + R.paper[0], 0) / i.length, l = i.reduce((I, R) => I + R.paper[1], 0) / i.length, u = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, l));
  if (u === 0) return;
  const d = u * o, h = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(h[0], h[1]), k = Math.hypot(g[0], g[1]);
  if (!(p > 0 && k > 0)) return;
  const S = [];
  for (const I of i) {
    if (I === a || I === c) continue;
    const R = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], I.geo[0], I.geo[1]);
    if (R * d >= 0) continue;
    const C = ((I.geo[0] - a.geo[0]) * g[0] + (I.geo[1] - a.geo[1]) * g[1]) / (k * k), D = ((I.paper[0] - a.paper[0]) * h[0] + (I.paper[1] - a.paper[1]) * h[1]) / (p * p);
    C > 0 && C < 1 && D > 0 && D < 1 && S.push({ id: I.id, u: C, t: D, d: Math.abs(R) / k });
  }
  const b = S.length > 0;
  b || S.push({ u: 0.5, t: 0.5, d: 0 });
  const y = S.reduce((I, R) => R.d > I.d ? R : I);
  let m = 0;
  for (const I of S)
    m = Math.max(m, I.u <= y.u ? I.d * y.u / I.u : I.d * (1 - y.u) / (1 - I.u));
  m *= 1 + n;
  const w = [-h[1] / p * u, h[0] / p * u], v = [-g[1] / k * d, g[0] / k * d], M = (I) => [
    a.paper[0] + I * h[0] + r * p * w[0],
    a.paper[1] + I * h[1] + r * p * w[1]
  ], E = (I, R, C, D) => ({
    paper: M(I),
    foot: [a.geo[0] + R * g[0], a.geo[1] + R * g[1]],
    normal: v,
    height: C,
    chord: k,
    protrusion: y.d,
    ...D === void 0 ? {} : { anchor: D }
  }), x = [E(y.t, y.u, m, b ? y.id : void 0)], A = [...S].sort((I, R) => I.u - R.u), N = [{ u: 0, d: 0 }], B = (I, R, C) => (R.u - I.u) * (C.d - I.d) - (R.d - I.d) * (C.u - I.u);
  for (const I of [...A, { u: 1, d: 0 }]) {
    for (; N.length >= 2 && B(N[N.length - 2], N[N.length - 1], I) >= 0; ) N.pop();
    N.push(I);
  }
  const U = n * y.d, _ = [];
  let O = 0;
  for (const I of N.slice(1, -1))
    I.t === void 0 || !(I.t > O) || (O = I.t, _.push(E(I.t, I.u, I.d + U, b ? I.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && _.length > 1 ? [x, _] : [x]
  };
}
function Fo(s, t, e, { lambda: n = cr, mu: r = No, maxIterations: i = ar } = {}) {
  let o = s.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const c = e(o.map(({ ray: u }) => [u.paper, fr(u)]));
    if (!c) return;
    let f = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [u, { ray: d }] of o.entries()) {
      const h = `e${t + u}`;
      let g = -1 / 0, p = 1 / 0, k = 0;
      for (const m of c.triangles) {
        const w = m.ids.indexOf(h);
        if (w < 0) continue;
        m.sign !== c.majority && k++;
        const v = m.geo[(w + 1) % 3], M = m.geo[(w + 2) % 3], E = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), x = ct(d.foot[0], d.foot[1], v[0], v[1], M[0], M[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], M[0], M[1]) - x, N = E * c.majority;
        if (A === 0) {
          x * N <= 0 && (g = 1 / 0);
          continue;
        }
        const B = -x / A;
        A * N > 0 ? g = Math.max(g, B) : p = Math.min(p, B);
      }
      if (!(g < p)) {
        l.add(u);
        continue;
      }
      const S = Math.min(Math.max(n * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), b = Math.max(g, 0) + S, y = Math.abs(b - d.height) > 1e-9 * d.chord;
      (k > 0 || y) && (y && (f = !0), d.height = b);
    }
    if (l.size > 0 && (o = o.filter((u, d) => !l.has(d)), f = !0), !f) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function Bo(s, t) {
  const e = (o) => typeof o == "string" && o.startsWith("e") && Number(o.slice(1)) >= t ? Number(o.slice(1)) : void 0, n = /* @__PURE__ */ new Set();
  for (const { ids: o } of s.triangles)
    n.add(Jt(o[0], o[1])), n.add(Jt(o[0], o[2])), n.add(Jt(o[1], o[2]));
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const [o, a] of s.hullEdges) {
    const c = n.has(Jt(s.points[o].id, s.points[a].id));
    for (const f of [o, a]) {
      const l = e(s.points[f].id);
      l !== void 0 && (i.add(l), c || r.add(l));
    }
  }
  for (const o of s.points) {
    const a = e(o.id);
    a !== void 0 && !i.has(a) && r.add(a);
  }
  return r;
}
function Ro(s, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let n = [], r = [], i = t, o = s.snapshot();
  const a = /* @__PURE__ */ new Set(), c = Ao * s.baseCost;
  e.budget = c;
  const f = s.buildCost();
  let l = 0;
  const u = () => l * Io + s.buildCost() - f, d = () => u() >= c, h = (b) => {
    if (!d())
      return e.builds++, l++, s.measure(b);
  }, g = (b) => [b.paper, fr(b)], p = (b, y, m) => {
    const w = Fo(
      b.map(({ ray: v }) => v),
      y,
      (v) => h([...n, ...v]),
      { maxIterations: m }
    );
    return w?.rays.map((v, M) => ({ ray: v, edge: b[w.kept[M]].edge }));
  }, k = (b, y) => b.length === y.length && b.every(({ ray: m }, w) => Math.abs(m.height - y[w].ray.height) <= 1e-9 * m.chord), S = (b) => {
    if (b.length === 0 || n.length + b.length > Is) return !1;
    const y = s.edgeBase + n.length;
    let m = p(b, y, 1), w = !1;
    for (; m && m.length > 0 && !d(); ) {
      const v = [...n, ...m.map(({ ray: A }) => g(A))];
      e.builds++;
      const M = s.build(v, Math.max(1, Math.ceil(c - u()))), E = M ? Bo(M.analysis, y) : void 0;
      if (M && E.size === 0)
        return r = r.concat(
          m.map(({ ray: A, edge: N }, B) => ({
            node: y + B,
            kind: "hullEdge",
            edge: N,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), n = v, i = M, o = s.snapshot(), !0;
      if (s.restore(o), M && E.size < m.length) {
        m = m.filter((A, N) => !E.has(y + N));
        continue;
      }
      if (w) return !1;
      w = !0;
      const x = p(m, y, ar);
      if (!x || k(x, m)) return !1;
      m = x;
    }
    return !1;
  };
  for (let b = 1; b <= _o && !d(); b++) {
    const { analysis: y } = i, m = [];
    for (const v of y.dropped) {
      const M = v.map((x) => y.points[x].paper.join(",")).join("|");
      if (a.has(M) || (a.add(M), n.length + m.length + 1 > Is)) continue;
      const E = Oo(y, v);
      E && m.push(E);
    }
    if (m.length === 0) break;
    e.rounds = b;
    const w = (v, M) => M.map((E) => ({ ray: E, edge: v.edge }));
    if (S(m.flatMap((v) => w(v, v.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const v of m)
      for (const [M, E] of v.variants.entries()) {
        if (d()) break;
        if (S(w(v, E))) {
          e.perEdge++, M > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return s.restore(o), e.cost = u(), { pairs: n, records: r, result: i.result, diagnostics: e };
}
const An = new Float64Array(1), Po = new BigUint64Array(An.buffer);
function ut(s) {
  return Number.isNaN(s) || s === 1 / 0 ? s : s === 0 ? Number.MIN_VALUE : (An[0] = s, Po[0] += s > 0 ? 1n : -1n, An[0]);
}
function Tt(s) {
  return -ut(-s);
}
const Ts = (() => {
  const s = 11102230246251565e-32;
  return ut(3 * s / (1 - 3 * s));
})(), xt = {
  add: (s, t) => [Tt(s[0] + t[0]), ut(s[1] + t[1])],
  sub: (s, t) => [Tt(s[0] - t[1]), ut(s[1] - t[0])],
  mul: (s, t) => {
    const e = [s[0] * t[0], s[0] * t[1], s[1] * t[0], s[1] * t[1]];
    return [Tt(Math.min(...e)), ut(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (s) => s[0] <= 0 && s[1] >= 0 ? 0 : Math.min(Math.abs(s[0]), Math.abs(s[1])),
  absHi: (s) => Math.max(Math.abs(s[0]), Math.abs(s[1])),
  has0: (s) => s[0] <= 0 && s[1] >= 0
};
function Mn(s) {
  if (!Number.isFinite(s)) return NaN;
  const t = Math.abs(s), n = (ut(t) - t) / 2;
  return n > 0 ? n : Number.MIN_VALUE;
}
function We(s, t, e, n) {
  const r = ut(e + n);
  return [Tt(Tt(s - t) - r), ut(ut(s - t) + r)];
}
function Co(s, t = 2) {
  const e = s.length - 1, n = ut(
    ut(Math.abs(s[e][0] - s[0][0])) + ut(Math.abs(s[e][1] - s[0][1]))
  );
  let r = 0;
  for (const c of [s[0], s[e]])
    for (const f of [0, 1]) {
      const l = Mn(c[f]);
      r = ut(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const i = Tt(1 - ut(4 * t * Ts)), o = ut(ut(n + r) / i), a = ut(ut(t * Ts) * o);
  return {
    e: s.map((c) => [
      ut(Mn(c[0]) + a),
      ut(Mn(c[1]) + a)
    ]),
    Cplus: o
  };
}
function Do(s) {
  const t = [0];
  for (let e = 1; e < s.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(s[e][0] - s[e - 1][0], 2) + Math.pow(s[e][1] - s[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function Ns(s, t = 2) {
  const { e } = Co(s, t), n = s.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= n; g++) {
    const p = We(s[g][0], s[g - 1][0], e[g][0], e[g - 1][0]), k = We(s[g][1], s[g - 1][1], e[g][1], e[g - 1][1]), S = xt.absLo(p), b = xt.absHi(p), y = xt.absLo(k), m = xt.absHi(k), w = Math.max(0, Tt(Math.sqrt(Tt(Tt(S * S) + Tt(y * y))))), v = ut(Math.sqrt(ut(ut(b * b) + ut(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= n; g++)
    a.push(Tt(a[g - 1] + r[g])), c.push(ut(c[g - 1] + i[g]));
  const f = new Array(n + 1).fill(0), l = new Array(n + 1).fill(0);
  for (let g = n - 1; g >= 0; g--)
    f[g] = Tt(f[g + 1] + r[g + 1]), l[g] = ut(l[g + 1] + i[g + 1]);
  const u = Do(s), d = [], h = [];
  for (let g = 0; g <= n; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === n) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, Tt(a[g] / ut(a[g] + l[g]))), k = Math.min(1, ut(c[g] / Tt(c[g] + f[g])));
    d.push([p, k]), h.push(ut(Math.max(Math.abs(u[g] - p), Math.abs(u[g] - k))));
  }
  for (let g = 1; g <= n; g++) u[g] > u[g - 1] || (o = !1);
  return { I: d, E: h, r: u, e, ok: o };
}
const $e = (s, t) => [
  xt.sub(xt.mul(s[0], t[0]), xt.mul(s[1], t[1])),
  xt.add(xt.mul(s[0], t[1]), xt.mul(s[1], t[0]))
], Os = (s) => [s[0], [-s[1][1], -s[1][0]]];
function Lo(s, t, e, n) {
  const r = s.length - 1, i = (d, h, g, p) => [
    We(d[g][0], d[p][0], h[g][0], h[p][0]),
    We(d[g][1], d[p][1], h[g][1], h[p][1])
  ];
  let o = 0, a = -1;
  for (let d = 1; d <= r; d++) {
    const h = Math.hypot(s[d][0] - s[0][0], s[d][1] - s[0][1]);
    h > a && (a = h, o = d);
  }
  if (!(a > 0)) return !1;
  const c = i(s, e, o, 0), f = i(t, n, o, 0);
  if (xt.has0(c[0]) && xt.has0(c[1])) return !1;
  let l = !0, u = !0;
  for (let d = 1; d <= r; d++) {
    const h = i(t, n, d, 0), g = i(s, e, d, 0), p = $e(h, c), k = $e(g, f);
    xt.has0(xt.sub(p[0], k[0])) && xt.has0(xt.sub(p[1], k[1])) || (l = !1);
    const S = $e(h, Os(c)), b = $e(Os(g), f);
    if (xt.has0(xt.sub(S[0], b[0])) && xt.has0(xt.sub(S[1], b[1])) || (u = !1), !l && !u) return !1;
  }
  return l || u;
}
function Vo(s, t, e, n = 1e-9) {
  const r = s.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = Ns(s), o = Ns(t);
  if (!i.ok || !o.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(i.r[g] - o.r[g]) <= e || (a = !1), c = Math.max(c, i.E[g]), f = Math.max(f, o.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let g = 1; g <= r; g++) {
    if (i.I[g][1] < o.I[g][0] || o.I[g][1] < i.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ut(i.E[g] + o.E[g]), n);
    l.push(p);
    const k = ut(Math.abs(i.r[g] - o.r[g]));
    if (!(k <= e || k <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!Lo(s, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const u = ut(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), k = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    d = Math.min(d, Tt(k - p));
  }
  const h = Math.max(e, Math.min(u, n));
  if (!(d > ut(h + u))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const $o = 256 * Number.EPSILON, lr = 4, Xo = 1e-9;
function Uo(s) {
  const t = Math.abs(s);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const n = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(n, 1) - 1023 - 52);
}
function zo(s) {
  let t = 0;
  for (const e of s)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function qo(s, t, e = lr) {
  const n = (i) => {
    let o = 0;
    for (let c = 1; c < i.length; c++)
      o += Math.sqrt(
        Math.pow(i[c][0] - i[c - 1][0], 2) + Math.pow(i[c][1] - i[c - 1][1], 2)
      );
    const a = Uo(zo(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = $o + e * (n(s) + n(t));
  return Math.min(r, Xo);
}
function Yo(s, t, e, n) {
  const r = new Int32Array(s.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = s.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const c = (v, M) => Math.abs(t[M + 1][3] - s[v + 1][3]) <= e || n !== void 0 && v === M && n[v] === !0;
  let f = o, l = -1, u = a, d = -1;
  for (let v = 0; v < o; v++)
    for (let M = 0; M < a; M++)
      c(v, M) && (f = Math.min(f, v), l = Math.max(l, v), u = Math.min(u, M), d = Math.max(d, M));
  if (l < 0) return { illstToMerc: r, mercToIllst: i };
  const h = l - f + 1, g = d - u + 1, p = g + 1, k = new Int32Array((h + 1) * p), S = new Float64Array((h + 1) * p), b = new Uint8Array((h + 1) * p), y = (v, M, E, x) => v > E || v === E && M < x;
  for (let v = 1; v <= h; v++)
    for (let M = 1; M <= g; M++) {
      const E = v * p + M, x = E - p, A = E - 1;
      let N = k[x], B = S[x], U = 0;
      y(k[A], S[A], N, B) && (N = k[A], B = S[A], U = 1);
      const _ = f + v - 1, O = u + M - 1;
      if (c(_, O)) {
        const I = x - 1, R = k[I] + 1, C = S[I] + Math.abs(t[O + 1][3] - s[_ + 1][3]);
        y(R, C, N, B) && (N = R, B = C, U = 2);
      }
      k[E] = N, S[E] = B, b[E] = U;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const M = f + m - 1 + 1, E = u + w - 1 + 1;
      r[M] = E, i[E] = M, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function ur(s, t, e, n = lr) {
  const r = On(s.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = qo(s, t, n);
  let o;
  e === "perPoint" && Vo(s, t, i).ok && (o = s.map(() => !0));
  const a = [s, t].map((h) => {
    const g = h.map((k, S, b) => {
      if (S === 0) return 0;
      const y = b[S - 1];
      return Math.sqrt(
        Math.pow(k[0] - y[0], 2) + Math.pow(k[1] - y[1], 2)
      );
    }), p = g.reduce((k, S, b) => b === 0 ? [0] : (k.push(k[b - 1] + S), k), []);
    return p.map((k, S, b) => {
      const y = k / b[b.length - 1];
      return [h[S], g[S], p[S], y];
    });
  }), { illstToMerc: c, mercToIllst: f } = Yo(a[0], a[1], i, o), l = [c, f], u = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= i) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((k, S) => {
      if (S === 0 || S === h.length - 1) return;
      const b = k[0], y = k[3], m = l[g][S];
      if (m >= 0) {
        g === 0 && d.push([b, p[m][0], y]);
        return;
      }
      if (!u(y, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], M = p[w + 1], E = v[3], x = M[3];
          if (E < y && x > y) {
            const A = (y - E) / (x - E), N = [
              (M[0][0] - v[0][0]) * A + v[0][0],
              (M[0][1] - v[0][1]) * A + v[0][1]
            ];
            d.push(
              g === 0 ? [b, N, y] : [N, b, y]
            );
            return;
          }
        }
    });
  }), d.sort((h, g) => h[2] - g[2]);
}
const hr = /* @__PURE__ */ new WeakSet();
function jo(s) {
  hr.add(s);
}
function dr(s) {
  return s !== void 0 && hr.has(s);
}
const Go = 5e-3, Wo = 0.999, Fs = 1e-9, Ko = (s, t) => {
  const e = Math.atan2(s[0] - t[0], s[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Bs(s, t) {
  const e = Ye(s, t), n = Ko(s, t) - e * 10;
  return n < Fs ? [e, (e + 35) % 36] : n > 10 - Fs ? [e, (e + 1) % 36] : [e];
}
function Rs(s, t) {
  let e = 0;
  for (let n = 0; n < s.length; n++) {
    const r = s[n], i = s[(n + 1) % s.length], o = Math.sign(ct(r[0], r[1], i[0], i[1], t[0], t[1]));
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
    const { mesh: e } = t, n = (l) => e.vertices.get(l);
    this.ring = t.ring.map((l) => n(l).bakw);
    const r = [...t.gcps, ...t.nodeOrder()], i = new Set(t.supplements.map(({ vertex: l }) => l));
    for (const l of r)
      i.has(l) || (this.sum[0] += n(l).forw[0], this.sum[1] += n(l).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const o = (l) => {
      const u = ie(r.map((d) => n(d)[l]));
      for (const [d, h] of u)
        this.hullVertices.add(r[d]), this.hullVertices.add(r[h]);
      return u.map(([d]) => n(r[d])[l]);
    };
    this.hull = { forw: o("forw"), bakw: o("bakw") };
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
    for (const l of r) {
      const { forw: u } = n(l), d = this.forwDistance(u);
      if (d !== 0)
        for (const h of Bs(u, this.centroid.forw))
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
    const n = new Set(t.ring);
    return e.every((r) => n.has(r)) ? new Pn(t) : null;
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
    const n = t[0] - e[0], r = t[1] - e[1];
    let i = 1 / 0;
    for (let o = 0; o < this.ring.length; o++) {
      const a = this.ring[o], c = this.ring[(o + 1) % this.ring.length], f = c[0] - a[0], l = c[1] - a[1], u = f * r - l * n;
      if (u === 0) continue;
      const d = (f * (a[1] - e[1]) - l * (a[0] - e[0])) / u, h = (n * (a[1] - e[1]) - r * (a[0] - e[0])) / u;
      d > 0 && h >= 0 && h <= 1 && (i = Math.min(i, 1 / d));
    }
    return i;
  }
  /**
   * 編集が、帯を更新しなくてよい条件（C1〜C7）を全部満たすか。満たすなら、編集の後の座標の和と数を返す
   * （編集を当てた後に {@link commit} へ渡す）。満たさなければ undefined。網を動かす前に呼ぶ。
   */
  keeps(t, e) {
    const { box: n } = this;
    let r = this.sum[0], i = this.sum[1], o = this.count;
    for (const c of e) {
      if (c.vertex !== void 0) {
        const f = c.vertex, { forw: l, bakw: u } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(u) < Wo) || c.gcp && (l[0] === n.minx || l[0] === n.maxx || l[1] === n.miny || l[1] === n.maxy))
          return;
        c.counted && (r -= l[0], i -= l[1], o--);
      }
      if (c.to) {
        const { forw: f, bakw: l } = c.to;
        if (!Rs(this.hull.forw, f) || !Rs(this.hull.bakw, l) || c.gcp && !(f[0] > n.minx && f[0] < n.maxx && f[1] > n.miny && f[1] < n.maxy))
          return;
        const u = this.forwDistance(f);
        if (u > 0) {
          for (const d of Bs(f, this.centroid.forw))
            if (!(u < this.binMax[d])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        c.counted && (r += f[0], i += f[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= Go * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Ho = 1e-6;
function Jo(s) {
  const t = (e, n) => Math.hypot(e[0] - n[0], e[1] - n[1]);
  for (let e = 0; e < 3; e++) {
    const [n, r, i] = [s[e], s[(e + 1) % 3], s[(e + 2) % 3]];
    if (["forw", "bakw"].every(
      (a) => t(n[a], r[a]) <= Ho * Math.max(t(n[a], i[a]), t(r[a], i[a]))
    )) return !0;
  }
  return !1;
}
const Ps = (s, t, e) => Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1])), Qo = 1024 * 2 ** -51, Zo = 1024 * Number.EPSILON;
function ta(s, t) {
  return typeof t != "number" || !Number.isFinite(s) || !Number.isFinite(t) ? !1 : Math.abs(s - t) <= Qo + Zo * Math.max(Math.abs(s), Math.abs(t));
}
class ea {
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
    const e = t.worldFile, n = this.context.yaxisMode === "follow";
    return (r) => {
      const [i, o] = Gs(e, r);
      return [i, n ? -o : o];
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
      const { forw: r, bakw: i } = this.mesh.vertices.get(n), o = t(r);
      (o[0] !== i[0] || o[1] !== i[1]) && e++;
    }
    return e;
  }
  /** 補完点の一覧（compiled の `supplementPairs` に、座標を付けたもの。`Tin#supplementPairs` と同じ形）。 */
  supplementPairs() {
    const t = this.indexTable();
    return this.supplements.map((e) => {
      const { forw: n, bakw: r } = this.mesh.vertices.get(e.vertex);
      return {
        node: Number(t.get(e.vertex).slice(1)),
        kind: e.kind,
        edge: e.edge.map((i) => t.get(i)),
        ...e.anchor === void 0 ? {} : { anchor: t.get(e.anchor) },
        forw: pt(n),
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
      (e) => !t.has(e.vertex) || e.edge.some((n) => !t.has(n)) || e.anchor !== void 0 && !t.has(e.anchor)
    );
  }
  /**
   * 片方の面でつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が、網にあるか。`Tin#updateTin()` の
   * strict の最終判定（MaplatTin#131）と同じ判定（幅は座標の大きさと広がりに比例）。局所の編集は、新しい
   * 三角形を面積の絶対値（2×面積 ≥ 1e-6）で受け入れるので、編集の後にこれで確かめる（MaplatTin#134）。
   *
   * 両面でほぼ同じ位置にある 2 頂点を持つ針の三角形（{@link isDuplicateNeedle}）だけは数えない。古い版が
   * 保存した compiled には、必須エッジの同じ折れ点から、数 ULP だけ離れた中継点が 2 つできているものがあり、
   * その 2 点を持つ三角形は、両面で同じように細い（片方の面だけでつぶれた形ではなく、向きも両面で合う）が、
   * 座標の大きい面では、つぶれの幅の内側に入る。これを数えると、そういう保存物を戻した網への局所の編集が
   * 毎回全部組み直しへ落ち、保存物を戻して編集を続け、そのまま保存し直す経路（`collectIncrementalEvidence`）が
   * 使えなくなる。全部組み直し（`updateTin()`）の最終判定は、今までどおり、この針も数える。
   */
  hasCollapsedTriangles() {
    const { mesh: t } = this;
    for (const e of t.triangles.values()) {
      const n = e.map((r) => t.vertices.get(r));
      for (const r of ["forw", "bakw"])
        if (_e(n.map((i) => [i[r][0], i[r][1]])) && !Jo(n))
          return !0;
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
        (e) => this.ring.map((n) => {
          const r = this.mesh.vertices.get(n)[e];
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
    let n = 0;
    for (let r = e.length; r < t.length; r++) {
      const i = t[r];
      n += Array.isArray(i) ? Math.max(i.length, 1) : 1;
    }
    return e.forEach((r, i) => {
      const o = t[i];
      if (!Array.isArray(o) || o.length !== r.length) {
        n += Math.max(r.length, 1);
        return;
      }
      r.forEach((a, c) => {
        ta(a, o[c]) || n++;
      });
    }), n;
  }
  /** 対応点と必須エッジ（`setPoints`・`setEdges` に入れる形。座標は内部の座標系）と、その id の並び。 */
  inputs() {
    const t = (n) => this.mesh.vertices.get(n), e = new Map(this.gcps.map((n, r) => [n, r]));
    return {
      points: this.gcps.map((n) => [
        pt(t(n).forw),
        pt(t(n).bakw)
      ]),
      edges: this.edges.map((n) => [
        n.forwNodes.map(pt),
        n.bakwNodes.map(pt),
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
    const { mesh: t, context: e } = this, n = (l) => t.vertices.get(l), r = (l) => [
      pt(n(l).forw),
      pt(n(l).bakw)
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
function Cs(s, t, e = {}) {
  if (s.version !== void 0 && s.version < 3)
    return { reason: "v2" };
  if (s.strict_status === "loose" || s.tins_points.length !== 1)
    return { reason: "loose" };
  const n = s.outerTransform, r = n === "worldFile" && s.yaxisMode === "follow" ? 1 : -1, i = s.points, o = s.edgeNodes ?? [], a = s.vertices_points ?? [], c = i.length, f = (w) => {
    if (typeof w == "number") return i[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? o[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let l = 0, u = 0;
  for (const w of s.tins_points[0]) {
    const [v, M, E] = w.map(f);
    if (!v || !M || !E) return { reason: "inconsistent" };
    const x = Ps(v[0], M[0], E[0]);
    u += x, l += x * Ps(v[1], M[1], E[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new Ze(r, u < 0 ? -1 : 1), h = new ea(d, {
    version: s.version,
    yaxisMode: s.yaxisMode,
    vertexMode: s.vertexMode,
    strictMode: s.strictMode,
    bounds: s.bounds,
    boundsPolygon: s.boundsPolygon,
    xy: s.xy,
    wh: s.wh,
    hasXy: "xy" in s,
    hasWh: "wh" in s,
    outer: n === "worldFile" ? {
      outerTransform: "worldFile",
      worldFile: s.worldFile
    } : n === "extrapolate" ? { outerTransform: "extrapolate" } : void 0,
    strict_status: s.strict_status,
    kinks_points: s.kinks_points
  }), g = /* @__PURE__ */ new Map();
  i.forEach(([w, v], M) => {
    const E = e.points?.[M] ?? M, x = d.addVertex({ kind: "gcp", id: E }, w, v);
    h.gcps.push(x), h.pointVertex.set(E, x), g.set(M, x);
  });
  const p = s.edges ?? [];
  if (h.edges = p.map(
    ([w, v, [M, E]], x) => ({
      id: e.edges?.[x] ?? x,
      start: g.get(M),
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
  o.forEach(([w, v], M) => {
    const E = k.get(M);
    let x;
    if (E !== void 0) {
      const A = h.edges[E];
      x = d.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        w,
        v,
        [Ge(A.id)]
      ), A.nodes.push(x);
    } else
      x = d.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${M}`, x);
  });
  for (const w of h.edges) {
    const v = Ge(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], M) => {
    const E = d.addVertex({ kind: "boundary", order: M }, w, v, [
      ue
    ]);
    h.ring.push(E), g.set(`b${M}`, E);
  });
  const S = new Map(
    (s.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < o.length; w++) {
    if (k.has(w)) continue;
    const v = S.get(w), M = v?.edge.map((E) => g.get(E));
    if (!v || !M || M.some((E) => E === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && g.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    h.supplements.push({
      vertex: g.get(`e${w}`),
      kind: v.kind,
      edge: M,
      ...v.anchor === void 0 ? {} : { anchor: g.get(v.anchor) }
    });
  }
  if (s.centroid_point)
    h.centroid = {
      forw: pt(s.centroid_point[0]),
      bakw: pt(s.centroid_point[1])
    };
  else if (n !== "worldFile") return { reason: "inconsistent" };
  for (const w of s.tins_points[0]) {
    const [v, M, E] = w.map((x) => g.get(x));
    d.addTriangle(v, M, E);
  }
  const b = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const M = b(w), E = b(v);
    if (M === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(M, E, zt);
  }
  const y = [...h.gcps, ...h.nodeOrder()], m = ie(
    y.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(y[w], y[v]) && d.setFlag(y[w], y[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const na = 3, mt = (s) => ({ ok: !1, reason: s }), gr = { overlap: 0, forbidden: 0, polish: 0 }, Ds = (s, t, e) => ct(s[0], s[1], t[0], t[1], e[0], e[1]), Ke = (s, t) => s[0] === t[0] && s[1] === t[1];
function tn(s, t, e) {
  const n = (a) => s.vertices.get(a).forw, r = (a) => {
    const c = s.positive(a);
    return c !== void 0 && c.every((f, l) => Ds(n(f), n(c[(l + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= s.triangles.size; a++) {
    const c = s.positive(o);
    if (!c) break;
    let f, l = !1;
    for (let u = 0; u < 3 && f === void 0; u++) {
      const d = c[u], h = c[(u + 1) % 3];
      Ds(n(d), n(h), t) >= 0 || (l = !0, f = s.byEdge.get(at(d, h)).find((g) => g !== o));
    }
    if (!l) return { triangle: o, path: i };
    if (f === void 0) break;
    o = f, i.push(o);
  }
  for (const a of s.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function pr(s, t, e) {
  const n = (o) => s.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = s.triangles.get(i[o]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((s.edgeFlags.get(f) ?? 0) & (zt | Pt)))
        for (const l of s.byEdge.get(f)) {
          if (r.has(l)) continue;
          const u = s.positive(l);
          if (!u) continue;
          const [d, h, g] = u.map(n);
          Je(
            d[0],
            d[1],
            h[0],
            h[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * ir > 0 && (r.add(l), i.push(l));
        }
    }
  }
  return r;
}
function Ls(s, t, e, n) {
  const r = tn(s, t, n);
  if (!r) return;
  const i = (f) => s.vertices.get(f).forw, o = (f) => {
    const l = s.triangles.get(f);
    for (let u = 0; u < 3; u++) {
      const d = i(l[u]), h = i(l[(u + 1) % 3]);
      if (ze(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const l = s.triangles.get(c[f]);
    for (let u = 0; u < 3; u++)
      for (const d of s.byEdge.get(at(l[u], l[(u + 1) % 3])))
        a.has(d) || !o(d) || (a.add(d), c.push(d));
  }
  return a;
}
function en(s, t, e) {
  if (e?.force) return () => s.resetBand();
  const n = s.band(), r = n?.keeps(s, t);
  if (!(!n || !r))
    return () => n.commit(r);
}
function nn(s, t, e, n) {
  let r = t, i;
  for (let o = 0; o <= na; o++) {
    const a = s.replace(r, e);
    if (a.ok)
      return {
        ok: !0,
        mode: "replaced",
        removed: a.removed,
        added: a.added,
        grown: o,
        size: r.size,
        flips: a.flips,
        vertices: n
      };
    if (i ??= a.reason, a.reason === "tooLarge") break;
    r = s.grow(r);
  }
  return mt(i ?? "notDisk");
}
function sn(s, t, e, n) {
  const { mesh: r } = s, i = (m) => e && m === e.vertex ? e : r.vertices.get(m), o = /* @__PURE__ */ new Set(), a = [], c = [], f = [], l = r.triangles.keys().next().value;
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
      if (r.triangles.get(v.triangle).some((M) => M !== e.vertex && Ke(r.vertices.get(M).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const M of v.path) o.add(M);
        for (const M of pr(r, e.forw, v.triangle)) o.add(M);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of s.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, M = Ls(r, r.vertices.get(v).forw, e.forw, l);
      if (!M) return mt("pointOutside");
      for (const E of M) o.add(E);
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
        if (s.supplements.some((U) => U.edge.includes(B) || U.anchor === B))
          return mt("unsupported");
        for (const U of r.byVertex.get(B)) o.add(U);
        c.push(B), a.push({ vertex: B, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), M = i(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, x = E ? ur(
      [v.forw, ...m.forwNodes, M.forw],
      [v.bakw, ...m.bakwNodes, M.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      dr(s) ? "legacy" : "perPoint"
    ).map(([N, B]) => [N, B]) : [];
    if (E && x.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), u.push({ spec: m, nodes: x });
    for (const [N, B] of x)
      a.push({ to: { forw: N, bakw: B }, gcp: !1, counted: !0 });
    const A = [v.forw, ...x.map(([N]) => N), M.forw];
    for (let N = 0; N + 1 < A.length; N++) {
      const B = Ls(r, A[N], A[N + 1], l);
      if (!B) return mt("pointOutside");
      for (const U of B) o.add(U);
    }
  }
  if (f.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of s.edges) {
      if (m.has(v)) continue;
      const M = [v.start, ...v.nodes, v.end];
      for (let E = 0; E + 1 < M.length; E++) w.add(at(M[E], M[E + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      w.has(at(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = en(s, a, n);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], k = [], S = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of u) {
    const { edge: v } = m, M = Ge(v.id);
    if (m.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: N } = r.vertices.get(A);
        N.includes(M) || (N.push(M), k.push({ vertex: A, group: M }));
      }
    const E = w.map(
      ([A, N], B) => r.addVertex({ kind: "edgeNode", edge: v.id, order: B }, A, N, [M])
    );
    g.push(...E), S.set(m, E);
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
  if (o.size === 0)
    if (!p.every(([m, w]) => r.hasEdge(m, w)))
      y = mt("constraint");
    else {
      for (const [m, w] of f) r.clearFlag(m, w, zt);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, y = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: gr, vertices: b };
    }
  else
    y = nn(
      r,
      o,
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
      const v = Ge(w.id);
      for (const M of [w.start, w.end]) {
        const { groups: E } = r.vertices.get(M), x = E.indexOf(v);
        x !== -1 && E.splice(x, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = S.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return y;
}
function sa(s, t, e, n) {
  const { mesh: r } = s, i = s.pointVertex.get(t);
  if (i === void 0) return mt("unknownPoint");
  const o = r.vertices.get(i), a = pt(e.forw ?? o.forw), c = pt(e.bakw ?? o.bakw), l = s.edges.filter(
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
      s,
      [{ vertex: i, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      n
    );
    if (!u) return mt("unsupported");
    const d = r.star(i);
    if (d.size === 0) return mt("unsupported");
    const h = (p) => p === i ? { ...o, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [k, S, b] = r.triangles.get(p);
      return r.okNew(k, S, b, h);
    }))
      return r.relocate(i, a, c), u(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: gr,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return sn(s, l, { vertex: i, forw: a, bakw: c }, n);
}
function ra(s, t, e, n, r, i) {
  const { mesh: o } = s;
  if (s.pointVertex.has(t)) return mt("idInUse");
  const a = o.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const c = en(
    s,
    [{ to: { forw: e, bakw: n }, gcp: !0, counted: !0 }],
    i
  );
  if (!c) return mt("unsupported");
  const f = tn(o, e, a);
  if (!f) return mt("pointOutside");
  if (o.triangles.get(f.triangle).some((h) => Ke(o.vertices.get(h).forw, e)))
    return mt("duplicate");
  const u = o.addVertex({ kind: "gcp", id: t }, e, n), d = nn(
    o,
    pr(o, e, f.triangle),
    { add: [u] },
    { added: [u], removed: [], moved: [] }
  );
  return d.ok ? (c(), s.gcps.splice(r ?? s.gcps.length, 0, u), s.pointVertex.set(t, u), d) : (o.dropVertex(u), d);
}
function ia(s, t, e) {
  const { mesh: n } = s, r = s.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (s.edges.some((f) => f.start === r || f.end === r) || s.supplements.some(
    (f) => f.edge.includes(r) || f.anchor === r
  ))
    return mt("unsupported");
  const i = en(
    s,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!i) return mt("unsupported");
  const o = n.star(r);
  if (o.size === 0) return mt("unsupported");
  const a = n.vertices.get(r).ref, c = nn(
    n,
    o,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (i(), s.gcps.splice(s.gcps.indexOf(r), 1), s.pointVertex.delete(t)), c;
}
function oa(s, t) {
  const { mesh: e } = s, n = s.pointVertex.get(t), r = [];
  if (n === void 0) return r;
  const i = new Set(
    s.supplements.filter((a) => a.edge.includes(n) || a.anchor === n).map((a) => a.vertex)
  ), o = (a) => a.edge.some((c) => i.has(c)) || a.anchor !== void 0 && i.has(a.anchor);
  if (s.supplements.some((a) => !i.has(a.vertex) && o(a)))
    return [mt("unsupported")];
  for (const a of [...s.supplements]) {
    if (!a.edge.includes(n) && a.anchor !== n) continue;
    const c = e.star(a.vertex), f = e.vertices.get(a.vertex).ref, l = nn(
      e,
      c,
      { remove: [a.vertex] },
      { added: [], removed: [f], moved: [] }
    );
    if (r.push(l), !l.ok) break;
    s.supplements.splice(s.supplements.indexOf(a), 1), s.resetBand();
  }
  return r;
}
function aa(s, t, e, n, r = [], i = [], o, a) {
  if (s.edges.some((d) => d.id === t)) return mt("idInUse");
  const c = s.pointVertex.get(e), f = s.pointVertex.get(n);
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
    s,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: r, bakwNodes: i }],
    void 0,
    a
  );
  return u.ok && s.edges.splice(o ?? s.edges.length, 0, l), u;
}
function ca(s, t, e) {
  const n = s.edges.find((i) => i.id === t);
  if (!n) return mt("unknownEdge");
  const r = sn(
    s,
    [{ edge: n, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && s.edges.splice(s.edges.indexOf(n), 1), r;
}
function fa(s, t, e, n, r) {
  const i = s.edges.find((o) => o.id === t);
  return i ? sn(
    s,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: n }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function la(s, t) {
  const { mesh: e } = s, n = s.worldFileProjection();
  if (!s.centroid && !n) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (L) => e.vertices.get(L), i = new Set(s.supplements.map(({ vertex: L }) => L)), o = [...s.gcps, ...s.nodeOrder()], a = o.filter((L) => !i.has(L));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const L of a)
    c += r(L).forw[0], f += r(L).forw[1];
  const l = [c / a.length, f / a.length], u = e.triangles.keys().next().value, d = u === void 0 ? void 0 : tn(e, l, u);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [h, g, p] = e.triangles.get(d.triangle).map(r), k = (g.forw[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (g.forw[1] - h.forw[1]);
  if (k === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((l[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (l[1] - h.forw[1])) / k, b = ((g.forw[0] - h.forw[0]) * (l[1] - h.forw[1]) - (l[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / k, y = {
    forw: l,
    bakw: [
      h.bakw[0] + S * (g.bakw[0] - h.bakw[0]) + b * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + S * (g.bakw[1] - h.bakw[1]) + b * (p.bakw[1] - h.bakw[1])
    ]
  }, m = s.centroid?.forw ?? l, w = {};
  for (const L of ["forw", "bakw"])
    for (const [z] of ie(a.map((X) => r(X)[L]))) {
      const X = r(a[z]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = s.gcps.map((L) => r(L).forw[0]), M = s.gcps.map((L) => r(L).forw[1]), E = Math.min(...v), x = Math.max(...v), A = Math.min(...M), N = Math.max(...M), B = {
    convexBuf: w,
    centroid: y,
    allGcps: o.map((L) => ({ forw: r(L).forw, bakw: r(L).bakw })),
    minx: E,
    maxx: x,
    miny: A,
    maxy: N
  }, U = n ? (L) => tr(L, n) : t === "birdeye" ? Zs : Qs, _ = new Set(s.ring.map((L) => Ye(r(L).forw, m))), O = /* @__PURE__ */ new Set();
  for (let L = 0; L < 36; L++) _.has(L) || O.add(L);
  const I = s.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && s.ring.length < 36 ? { skipBins: O } : void 0, R = I ? [I, void 0] : [void 0], C = ie(o.map((L) => r(L).forw)), D = s.ring.map((L) => r(L).ref), T = x - E, F = N - A;
  let $ = "bandFailed";
  for (const L of R) for (const z of Fn) {
    const X = U(
      {
        ...B,
        ...L ? { ring: L } : {},
        minx: E - z * T,
        maxx: x + z * T,
        miny: A - z * F,
        maxy: N + z * F
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: W }) => W.every(Number.isFinite)) || !n && (!de(X.map((W) => W.forw), y.forw, -1) || !de(X.map((W) => W.bakw), y.bakw, 1)))
      continue;
    const q = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: s.ring }, Y = or(q, { vertices: X, hull: C });
    if (!Y.ok) {
      if (Y.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      $ = "bandFailed";
      continue;
    }
    return s.ring = q.ring, n || (s.centroid = y), s.resetBand(), {
      ok: !0,
      removed: Y.removed,
      added: Y.added,
      removedVertices: D,
      addedVertices: q.ring,
      margin: z
    };
  }
  return { ok: !1, reason: $ };
}
const He = (s, t) => t ? [s[0], -1 * s[1]] : s;
function ua(s, t, e) {
  const n = s.points.slice(), r = s.pointIds.slice(), i = s.edges.map(
    ([h, g, [p, k]]) => ({ forwNodes: h, bakwNodes: g, start: s.pointIds[p], end: s.pointIds[k] })
  ), o = s.edgeIds.slice(), a = (h) => {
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
        const g = f(h.position, n.length);
        n.splice(g, 0, [h.forw, He(h.bakw, e)]), r.splice(g, 0, h.id);
        break;
      }
      case "removePoint": {
        const g = a(h.id);
        if (i.some((p) => p.start === h.id || p.end === h.id))
          throw new Error(`applyEdits: 対応点 ${h.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        n.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(h.id);
        h.forw && l(h.forw), h.bakw && l(h.bakw), n[g] = [
          h.forw ?? n[g][0],
          h.bakw ? He(h.bakw, e) : n[g][1]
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
    points: n,
    pointIds: r,
    edges: i.map((h) => [
      h.forwNodes,
      h.bakwNodes,
      [d.get(h.start), d.get(h.end)]
    ]),
    edgeIds: o
  };
}
const Vs = (s) => s === "duplicate" || s === "unknownPoint" || s === "unknownEdge" || s === "idInUse" ? "unsupported" : s;
function $s(s, t, e, n, r = !1) {
  const { mesh: i } = s, o = [...i.bad].sort((x, A) => x - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (x, A) => {
    switch (x.type) {
      case "addPoint":
        return ra(s, x.id, x.forw, He(x.bakw, e), x.position, A);
      case "removePoint":
        return ia(s, x.id, A);
      case "movePoint":
        return sa(
          s,
          x.id,
          { forw: x.forw, bakw: x.bakw ? He(x.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return aa(s, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, A);
      case "removeEdge":
        return ca(s, x.id, A);
      case "replaceEdgeNodes":
        return fa(s, x.id, x.forwNodes, x.bakwNodes, A);
    }
  };
  let g = r && n !== void 0, p = !1;
  const k = (x) => {
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.vertices.removed) l.set(f(A), A);
    for (const A of x.vertices.added) u.add(A);
    for (const A of x.vertices.moved) d.add(A);
  };
  for (const x of t) {
    let A = h(x);
    if (!A.ok && A.reason === "unsupported" && n && (s.centroid || s.isWorldFile)) {
      if (x.type === "removePoint")
        for (const N of oa(s, x.id)) {
          if (!N.ok) return { ok: !1, reason: Vs(N.reason) };
          k(N), p = !0, g = !0;
        }
      A = h(x, { force: !0 }), A.ok && (g = !0);
    }
    if (!A.ok) return { ok: !1, reason: Vs(A.reason) };
    k(A);
  }
  if (g) {
    const x = la(s, n.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.removedVertices) l.set(f(A), A);
    for (const A of x.addedVertices) u.add(A);
  }
  const S = /* @__PURE__ */ new Map(), b = [];
  for (const x of d) {
    const A = i.vertices.get(x);
    A && !u.has(x) && S.set(f(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const x of u) {
    const A = i.vertices.get(x);
    if (!A) continue;
    const N = f(A.ref), B = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    l.delete(N) ? S.set(N, B) : b.push(B);
  }
  const y = /* @__PURE__ */ new Set();
  for (const x of l.keys())
    S.has(x) && y.add(x);
  for (const x of y) l.delete(x);
  let m;
  const w = (x) => {
    m = m ? [Math.min(m[0], x[0]), Math.min(m[1], x[1]), Math.max(m[2], x[0]), Math.max(m[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const A = i.triangles.get(x);
    if (!A) continue;
    const N = A.map((B) => {
      const U = i.vertices.get(B);
      return w(U.forw), U.ref;
    });
    v.push({ id: x, vertices: N });
  }
  for (const { forw: x } of S.values()) w(x);
  const M = [...i.bad].sort((x, A) => x - A), E = M.length !== o.length || M.some((x, A) => x !== o[A]);
  return {
    ok: !0,
    refreshed: g,
    patch: {
      strict_status: i.isStrict() ? "strict" : "strict_error",
      // 帯を差し替えたときだけ、重心と補助頂点の扇形の値を入れる
      ...g && s.centroid ? {
        centroid: { forw: [...s.centroid.forw], bakw: [...s.centroid.bakw] },
        verticesParams: s.verticesParams()
      } : {},
      // 補完点の一覧が変わったときだけ入れる
      ...p ? { supplementPairs: s.supplementPairs() } : {},
      ...S.size > 0 ? { movedVertices: [...S.values()] } : {},
      ...l.size > 0 ? { removedVertices: [...l.values()] } : {},
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: M } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Xs = 2.00704, Us = 3.00001, ha = 12, da = 4, zs = 1, qs = 4, ga = 8, pa = 24;
function ma(s) {
  if (s.size === 0) return [];
  if (s.size >= 36) return [[...s].sort((e, n) => e - n)];
  const t = [];
  for (let e = 0; e < 36; e++) {
    if (!s.has(e) || s.has((e + 35) % 36)) continue;
    const n = [e];
    for (let r = (e + 1) % 36; s.has(r); r = (r + 1) % 36) n.push(r);
    t.push(n);
  }
  return t;
}
const Ys = /* @__PURE__ */ Symbol("supplement pairs out of budget"), wa = 32, js = 1e-6, va = 24;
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
    const t = this.mesh, e = t.toCompiled(), n = t.inputs(), { xy: r, wh: i } = this;
    super.setCompiled(e), Object.assign(this, { xy: r, wh: i }), delete this.kinks, this.pointsSet = void 0, this.pointIds = n.pointIds, this.edgeIds = n.edgeIds, this.supplementRecords = (e.supplementPairs ?? []).map((o) => ({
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
    const n = this.yaxisMode === ot.YAXIS_FOLLOW, r = ua(this.currentInputs(), t, n);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => pn(c[0], a)))
        i = "unsupported";
      else {
        const c = $s(
          this.mesh,
          t,
          n,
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
      mr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Xs : Us;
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
    this.syncFromMesh(), this.edges = Vn(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.retireMesh(), this.bounds = t;
    let e = t[0][0], n = e, r = t[0][1], i = r;
    const o = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const c = t[a];
      c[0] < e && (e = c[0]), c[0] > n && (n = c[0]), c[1] < r && (r = c[1]), c[1] > i && (i = c[1]), o.push(c);
    }
    o.push(t[0]), this.boundsPolygon = he([o]), this.xy = [e, r], this.wh = [n - e, i - r], this.vertexMode = ot.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Xs : Us, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
          const r = e[n].features[0], i = r.geometry.coordinates[0][1], o = r.properties.b.geom;
          t.vertices_points[n] = [i, o];
        }
    }
    if (t.strict_status = this.strict_status, t.tins_points = [[]], this.tins.forw.features.map((e) => {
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
    )), t.yaxisMode = this.yaxisMode, t.vertexMode = this.vertexMode, t.strictMode = this.strictMode, this.bounds ? (t.bounds = this.bounds, t.boundsPolygon = this.boundsPolygon, this.useV2Algorithm && (t.xy = this.xy, t.wh = this.wh)) : t.wh = this.wh, t.edges = this.edges ?? [], t.edgeNodes = this.edgeNodes ?? [], this.supplementRecords.length > 0) {
      const e = this.supplementRecords.map((n) => ({
        ...n,
        edge: [...n.edge]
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
    const n = this.outerTransform === "worldFile" || e?.outerTransform === "worldFile";
    this.dropMesh(), this.pointIds = void 0, this.edgeIds = void 0, super.setCompiled(t), this.supplementRecords = (t.supplementPairs ?? []).map((r) => ({
      ...r,
      edge: [...r.edge]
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
    const n = (h) => (h !== "disabled" && (this.originIncremental = !1, this.strict_status === ot.STATUS_STRICT && (this.strict_status = h === "notStrict" || h === "boundary" ? ot.STATUS_ERROR : void 0)), { ok: !1, reason: h });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, n("inconsistent");
    }
    if (!this.incremental) return n("disabled");
    const r = this.yaxisMode === ot.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], k) => {
      const [S, b] = this.points[k];
      return g[0] === S[0] && g[1] === S[1] && p[0] === b[0] && (r ? -1 * p[1] : p[1]) === b[1];
    })) || e?.edges && JSON.stringify(Vn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return n("inputMismatch");
    const i = this.edgeNodes ?? [], o = (h) => {
      const g = h.edgeNodes;
      return g.length + this.supplementRecords.length === i.length && g.every((k, S) => k.every((b, y) => b[0] === i[S][y][0] && b[1] === i[S][y][1])) ? h.edges : void 0;
    };
    let a, c = !1;
    try {
      if (a = o(this.buildPointsSet("perPoint")), !a) {
        const h = this.buildPointsSet("legacy");
        a = o(h), c = a !== void 0;
      }
    } catch {
      return n("inconsistent");
    }
    if (!a) return n("edgeNodes");
    const f = Cs(t, a);
    if (!("model" in f)) return n(f.reason);
    const { model: l } = f, u = l.mesh.audit();
    if (u.nonManifoldEdges > 0 || u.orphanVertices > 0 || !u.indexMatches) return n("inconsistent");
    if (u.bad.length > 0 || u.forwFolds > 0) return n("notStrict");
    if (!u.boundarySimple) return n("boundary");
    if (u.missingRequired > 0) return n("requiredEdge");
    if (u.forbiddenBoundary > 0) return n("forbidden");
    const d = t.vertices_params;
    return l.verticesParamsMismatch(d) > 0 ? n("verticesParams") : l.worldFileMismatches() > 0 ? n("inconsistent") : (this.mesh = l, this.meshFailure = void 0, c && jo(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = $s(this.mesh, [], this.yaxisMode === ot.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    }, n = this.mesh;
    if (!n)
      return e.failed.push("noMesh"), e;
    const { mesh: r } = n, i = r.audit();
    e.badTriangles = i.bad.length + (i.bad.length === 0 && n.hasCollapsedTriangles() ? 1 : 0), e.forwFolds = i.forwFolds, e.nonManifoldEdges = i.nonManifoldEdges, e.indexMatches = i.indexMatches && i.badMatches && i.orphanVertices === 0, e.boundarySimple = i.boundarySimple && n.worldFileMismatches() === 0, e.missingRequiredEdges = i.missingRequired, e.boundaryOnlyTriangles = i.forbiddenBoundary, e.remainingForbiddenTriangles = i.forbiddenEdge;
    const o = { ...n.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Ln();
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
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= js && e.gcpRoundTrip.backward <= js || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
      sr(e, { forw: r, bakw: o });
    });
    const n = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    ao(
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
      const r = this.tins[n].features.map(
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
    for (const e of this.tins?.forw?.features ?? []) {
      if (t && !["a", "b", "c"].some((i) => String(e.properties[i].index).startsWith("b"))) continue;
      const n = e.geometry.coordinates[0];
      if (_e([n[0], n[1], n[2]])) return !0;
      const r = ["a", "b", "c"].map(
        (i) => e.properties[i].geom
      );
      if (_e(r)) return !0;
    }
    return !1;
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
    const t = ["a", "b", "c"], e = (m) => m.map(String).sort().join("|"), n = this.tins.forw.features, r = n.map((m) => {
      const w = m.geometry.coordinates[0];
      return {
        ids: t.map((v) => m.properties[v].index),
        paper: [w[0], w[1], w[2]],
        geo: t.map((v) => m.properties[v].geom)
      };
    }), i = this.pointsSet.forw.features, o = (m) => i[m].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([m, w]) => go(o(m), o(w)))
    ), c = (this.edgeNodes ?? []).length, f = po(r, a, c);
    if (!f) return;
    const l = new Set(f.triangles.map(({ ids: m }) => e(m))), u = (m) => l.has(e(t.map((w) => m.properties[w].index))), d = new Set(r), h = f.triangles.filter((m) => !d.has(m)).map(
      (m) => he([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? n.map((m) => me(m));
    this.tins = {
      forw: yt([...n.filter(u), ...h]),
      bakw: yt([...g.filter(u), ...h.map((m) => me(m))])
    };
    const p = [], k = [], S = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: M, anchor: E } of f.added) {
      const x = $t(w, v, m);
      p.push(x), k.push(Ht(x)), S.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: M, anchor: E }), this.edgeNodes.push([w, v]);
    }
    const b = (m) => String(m.properties.target.index).startsWith("b"), y = (m, w) => {
      const v = m.findIndex(b), M = v < 0 ? m.length : v;
      return yt([...m.slice(0, M), ...w, ...m.slice(M)]);
    };
    this.pointsSet = {
      forw: y(this.pointsSet.forw.features, p),
      bakw: y(this.pointsSet.bakw.features, k),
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
    const t = this.buildPointsSet(dr(this.mesh) ? "legacy" : "perPoint");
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
      ba(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], l = $t(c, f, a);
      e.forw.push(l), e.bakw.push(Ht(l));
    }
    const n = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      xa(o[a][2], this.points.length, a), ya(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const c = o[a][2], f = Object.assign([], o[a][0]), l = Object.assign([], o[a][1]);
      if (f.length === 0 && l.length === 0) {
        n.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), l.unshift(this.points[c[0]][1]), l.push(this.points[c[1]][1]), ur(f, l, t).forEach((u, d, h) => {
        r[i] = [
          u[0],
          u[1]
        ];
        const g = $t(
          u[0],
          u[1],
          `e${i}`
        );
        i++, e.forw.push(g), e.bakw.push(Ht(g)), d === 0 ? n.push([c[0], e.forw.length - 1]) : n.push([
          e.forw.length - 2,
          e.forw.length - 1
        ]), d === h.length - 1 && n.push([e.forw.length - 1, c[1]]);
      });
    }
    return {
      forw: e.forw,
      bakw: e.bakw,
      edges: n,
      edgeNodes: r
    };
  }
  /**
   * 入力データの検証と初期データの準備
   */
  validateAndPrepareInputs() {
    const t = this.xy[0] - 0.05 * this.wh[0], e = this.xy[0] + 1.05 * this.wh[0], n = this.xy[1] - 0.05 * this.wh[1], r = this.xy[1] + 1.05 * this.wh[1];
    if (this.bounds && !this.boundsPolygon) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
    const i = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((c, f) => c && (i ? pn(f[0], i) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= n && f[0][1] <= r), !0))
      throw "SOME POINTS OUTSIDE";
    let a = [];
    return this.wh && (a = [[t, n], [e, n], [t, r], [e, r]]), {
      pointsSet: this.generatePointsSet(),
      bbox: a,
      minx: t,
      maxx: e,
      miny: n,
      maxy: r
    };
  }
  /** 余白を加える前の GCP の外接矩形を求める。 */
  computeGcpBbox() {
    let t = 1 / 0, e = -1 / 0, n = 1 / 0, r = -1 / 0;
    for (const i of this.points) {
      const o = i[0][0], a = i[0][1];
      o < t && (t = o), o > e && (e = o), a < n && (n = a), a > r && (r = a);
    }
    return { minx: t, maxx: e, miny: n, maxy: r };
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
      const t = Cs(this.getCompiled(), this.pointsSet.edges, {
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
    const n = !this.useV2Algorithm, r = this.requestedWorldFile;
    if (r && !n) throw new Error("V2 では world file 外周を使えません");
    let i, o, a, c, f;
    if (n) {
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
    const h = jr(l.forw), g = ss(l.forw);
    if (!g) throw "TOO LINEAR2";
    const p = {}, k = g.geometry.coordinates[0];
    let S;
    try {
      S = k.map((F) => ({
        forw: F,
        bakw: on(re(F), u)
      })), S.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const b = ss(l.bakw);
    if (!b) throw "TOO LINEAR2";
    const y = b.geometry.coordinates[0];
    try {
      S = y.map((F) => ({
        bakw: F,
        forw: on(re(F), d)
      })), S.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const m = {
      forw: h.geometry.coordinates,
      bakw: on(h, u)
    }, w = $t(m.forw, m.bakw, "c");
    this.centroid = {
      forw: w,
      bakw: Ht(w)
    };
    const v = [
      ...this.points.map((F) => ({ forw: F[0], bakw: F[1] })),
      ...(this.edgeNodes ?? []).map((F) => ({ forw: F[0], bakw: F[1] }))
    ], M = {
      convexBuf: p,
      centroid: m,
      allGcps: v,
      minx: o,
      maxx: a,
      miny: c,
      maxy: f,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, E = e === ot.MODE_STRICT || e === ot.MODE_AUTO, x = (F, $, L) => {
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
      }, q = z(), Y = this.attemptTotal, W = () => this.attemptTotal - Y, K = (st, P) => {
        const V = P.map(([Q]) => Q), G = P.map(([, Q]) => Q);
        return (st[0] === Math.min(...V) || st[0] === Math.max(...V)) && (st[1] === Math.min(...G) || st[1] === Math.max(...G));
      }, tt = (st) => {
        i.forw.splice(0, i.forw.length, ...q.raw[0]), i.bakw.splice(0, i.bakw.length, ...q.raw[1]), v.splice(0, v.length, ...q.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...q.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const P = L(st);
        return { built: P, strict: P.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), J = F.boundary.vertices.map(({ forw: st }) => st), et = new Set(
        J.filter((st) => !K(st, J)).map((st) => Ye(st, m.forw))
      );
      try {
        let st = F;
        for (let P = 0; P < da && !(W() + $ >= qs * $); P++) {
          const V = st.boundary.vertices.map(({ forw: it }) => it), G = H.size;
          for (const it of Ti(this.tins.forw)) {
            if (K(it, V)) continue;
            const ht = Ye(it, m.forw);
            for (let kt = -zs; kt <= zs; kt++) H.add((ht + kt + 36) % 36);
          }
          if (H.size === G || H.size >= pa) break;
          const Q = tt({ skipBins: new Set(H) });
          if (!Q.built.boundary)
            return X(q), { result: F };
          if (Q.strict) {
            let it = { result: Q.built, state: z() };
            for (const ht of ma(H)) {
              if (!ht.some((Qt) => et.has(Qt))) continue;
              if (W() >= ga * $) break;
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
        if (W() < qs * $) {
          const P = tt({ cornersOnly: !0 });
          if (P.strict) return { result: P.built, kind: "corners" };
        }
      } catch {
      }
      return X(q), { result: F };
    }, A = this.incrementalRebuild && !this.localRebuildDisabled && E, N = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? N : void 0;
    let B;
    const U = i.forw.length, _ = (F, $, L, z, X) => {
      const q = F ? { ...M, ring: F } : M, Y = a - o, W = f - c, K = ie(i.forw.map(({ geometry: V }) => V.coordinates)), tt = K.filter((V) => !$.has(ve(V))), H = i.forw.slice(U).map((V) => ({
        index: V.properties.target.index,
        forw: V.geometry.coordinates,
        bakw: V.properties.target.geom
      }));
      let J;
      for (const V of Fn) {
        const G = L.get(V) ?? { forwReuse: {} };
        L.set(V, G);
        const Q = G.vertices ?? (G.vertices = z({
          ...q,
          minx: o - V * Y,
          maxx: a + V * Y,
          miny: c - V * W,
          maxy: f + V * W
        }, !0));
        if (X) {
          if (Q.length < 4 || !Q.every(({ bakw: Ct }) => Ct.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !de(Q.map((Ct) => Ct.forw), m.forw, -1) || !de(Q.map((Ct) => Ct.bakw), m.bakw, 1)
        ) continue;
        const it = Mo(B), ht = or(it, { vertices: Q, addPoints: H, hull: tt, forwOnly: !0 });
        if (!ht.ok) continue;
        it.mesh.repairBad(), it.mesh.bad.size > 0 && it.mesh.bad.size <= wa && it.mesh.healBad();
        const kt = Eo(it);
        if (!(X && kt > 0) && ((!J || kt < J.flips) && (J = { build: it, vertices: Q, margin: V, flips: kt, applied: ht.applied }), kt === 0))
          break;
      }
      if (!J) return;
      const et = {
        forw: J.vertices.map(({ forw: V, bakw: G }, Q) => $t(V, G, `b${Q}`)),
        bakw: []
      };
      et.bakw = et.forw.map(Ht), this.pointsSet = {
        forw: yt([...i.forw, ...et.forw]),
        bakw: yt([...i.bakw, ...et.bakw]),
        edges: i.edges
      };
      const st = an(So(J.build));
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
        const { a: X, b: q, c: Y } = z.properties, [W, K, tt] = z.geometry.coordinates[0];
        return Math.sign(ct(W[0], W[1], K[0], K[1], tt[0], tt[1])) * Math.sign(ct(X.geom[0], X.geom[1], q.geom[0], q.geom[1], Y.geom[0], Y.geom[1])) === F;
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
    }, I = (F, $) => {
      if (this.isStrict()) return F;
      const L = this.captureBuild(), z = performance.now(), X = $();
      return N.localMs += performance.now() - z, X && N.localAttempts++, X && this.isStrict() ? X : (this.restoreBuild(L), F);
    };
    if (r) {
      this.stateTriangle = void 0;
      const F = this.yaxisMode === ot.YAXIS_FOLLOW, $ = F ? 1 : -1, L = (H) => {
        const [J, et] = Gs(r, H);
        return [J, F ? -et : et];
      }, z = (H) => tr(H, L), X = (H) => this.buildWithSupplements(e, i, v, (J, et, st) => (P) => {
        if (B) {
          const Q = performance.now(), it = _(H, P, J, z, !0);
          if (N.localMs += performance.now() - Q, it)
            return N.localAttempts++, { boundary: it.boundary };
          N.localFailures++;
        }
        N.fullAttempts++;
        const V = B !== void 0, G = { boundary: ls(
          H ? { ...M, ring: H } : M,
          z,
          i,
          this.points.length,
          {
            orientation: $,
            accept: (Q) => Q.hasMapBoundary ? (A && !B && !H && !st && P.size === 0 && i.forw.length === U && Q.hasBoundary && (B = As(
              [...i.forw, ...Q.vertices.map(({ forw: it, bakw: ht }, kt) => $t(it, ht, `b${kt}`))],
              Q.forw,
              i.edges,
              this.points.length,
              $
            )), this.buildTin(i, Q.vertices, et, Q, P.size > 0, st), (this.strict_status !== ot.STATUS_LOOSE || Q.hasBoundary) && qe(this.tins.forw, $) === 0 && qe(this.tins.bakw, $) === 0) : !1
          },
          P,
          J
        ) };
        return V || !B || !G.boundary ? G : I(G, () => {
          const Q = _(H, P, J, z, !0);
          return Q && { boundary: Q.boundary };
        });
      }), q = this.attemptTotal, Y = X(), W = this.attemptTotal - q, { result: { boundary: K }, kind: tt } = x(Y, W, X);
      if (B = void 0, K) {
        if (!O($)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: K.vertices.map(({ forw: P, bakw: V }) => [P, V])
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
    const R = this.vertexMode === ot.VERTEX_BIRDEYE ? Zs : Qs;
    let C, D, T;
    if (n) {
      const F = (X) => this.buildWithSupplements(e, i, v, (q, Y, W) => (K) => {
        if (B) {
          const st = performance.now(), P = _(X, K, q, R, !1);
          if (N.localMs += performance.now() - st, P)
            return N.localAttempts++, P;
          N.localFailures++;
        }
        N.fullAttempts++;
        const tt = X ? { ...M, ring: X } : M, H = ls(
          tt,
          R,
          i,
          this.points.length,
          void 0,
          K,
          q
        ), J = B !== void 0;
        A && !B && !X && !W && K.size === 0 && i.forw.length === U && H?.hasBoundary && (B = As(
          [...i.forw, ...H.vertices.map(({ forw: st, bakw: P }, V) => $t(st, P, `b${V}`))],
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
            Y,
            H,
            K.size > 0,
            W
          )
        };
        return J || !B ? et : I(et, () => _(X, K, q, R, !1));
      }), $ = this.attemptTotal, L = F(), z = x(L, this.attemptTotal - $, F);
      if ({ boundary: C, verticesList: D } = z.result, T = z.kind, !O(-1)) return;
    } else
      D = this.buildTin(
        i,
        R(M, !1),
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
  buildWithSupplements(t, e, n, r) {
    let i = 0;
    const o = (v, M, E) => {
      const x = r(v, M, E);
      return (A) => (i++, this.attemptTotal++, x(A));
    }, a = (v) => this.buildWithHull(v, o(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), l = i;
    let u = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = kn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const h = this.edgeNodes.length, g = e.forw.length, p = n.length;
    let k = [], S;
    const b = (v, M) => v.length === M.length && v.every((E, x) => E.every((A, N) => A[0] === M[x][N][0] && A[1] === M[x][N][1])), y = (v) => {
      e.forw.length = g, e.bakw.length = g, n.length = p, this.edgeNodes.length = h;
      for (const [M, E] of v) {
        const x = $t(M, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([M, E]), e.forw.push(x), e.bakw.push(Ht(x)), n.push({ forw: M, bakw: E });
      }
      k = v;
    }, w = Ro({
      edgeBase: h,
      baseCost: l,
      buildCost: () => u,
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
          const { boundary: x } = r(E, ot.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return x ? kn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(M);
        }
      },
      build: (v, M) => {
        y(v);
        const E = S && b(S.pairs, v) ? S.cache : /* @__PURE__ */ new Map(), x = i;
        let A;
        try {
          A = this.buildWithHull(c, (N) => {
            if (i - x >= M) throw Ys;
            return o(E, c, !1)(N);
          });
        } catch (N) {
          if (N !== Ys) throw N;
          u += i - x;
          return;
        }
        if (u += i - x, !(!A.boundary || this.strict_status !== ot.STATUS_STRICT))
          return {
            result: A,
            analysis: kn(this.tins.forw, this.pointsSet.forw.features, A.boundary.forwHull.all)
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
    const n = /* @__PURE__ */ new Map();
    let r;
    const i = (p) => [...p].sort().join(","), o = (p, k = !1) => {
      const S = i(p), b = n.get(S);
      if (b) return b;
      const y = e(p), m = {
        value: y,
        strict: y.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (m.strict || k) && (m.state = this.captureBuild()), n.set(S, m), r = m, m;
    }, a = (p) => (r !== p && this.restoreBuild(p.state), r = p, p.value), c = o(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const l = new Set(c.value.boundary.forwHull.all.map(ve)), u = () => this.pointsSet.forw.features.map(
      (p) => p.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let h = c, g;
    for (let p = 0; p < ha; p++) {
      const k = bo(
        this.tins.forw,
        h.value.boundary.forwHull.applied,
        u()
      ).filter((S) => !d.has(ve(S)));
      if (k.length === 0) break;
      for (const S of k) d.add(ve(S));
      if (h = o(d), !h.value.boundary) break;
      if (h.strict) {
        g = h;
        break;
      }
    }
    if (g) {
      let p = g;
      for (const k of [...d].slice(0, va)) {
        const S = new Set(d);
        S.delete(k);
        const b = o(S);
        b.strict && (d.delete(k), p = b);
      }
      return a(p);
    }
    if (d.size < l.size) {
      const p = o(l);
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
  buildTin(t, e, n, r, i = !1, o = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, l = e[c].bakw, u = $t(f, l, `b${c}`), d = Ht(u);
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
    }, (n === ot.MODE_STRICT || n === ot.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      n === ot.MODE_AUTO || i ? 1 : ps
    )), (n === ot.MODE_LOOSE || n === ot.MODE_AUTO && this.strict_status === ot.STATUS_ERROR) && (this.tins.bakw = an(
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
function ba(s, t) {
  if (!Array.isArray(s) || !Me(s[0]) || !Me(s[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Nn}`
    );
}
function ya(s, t) {
  const [e, n] = s;
  for (const i of [e, n])
    if (!Array.isArray(i) || !i.every(Me))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Nn}`
      );
  const r = On(e.length, n.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function xa(s, t, e) {
  const n = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(s) || !n(s[0]) || !n(s[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(s)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  ue as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  ks as EDGE_PROTECT,
  zt as EDGE_REQUIRED,
  Ze as IncrementalMesh,
  os as MAX_ABS_COORDINATE,
  as as MAX_EDGE_BENDS,
  ea as MeshModel,
  ot as Tin,
  Ce as constrainedTin,
  Ht as counterPoint,
  $t as createPoint,
  ot as default,
  Ma as findIntersections,
  Xs as format_version,
  aa as insertEdge,
  ra as insertPoint,
  sr as insertSearchIndex,
  Cs as meshFromCompiled,
  sa as movePoint,
  ca as removeEdge,
  ia as removePoint,
  fa as replaceEdgeNodes,
  cs as vertexCalc
};

import { counterTri as we, worldFileToCrs as Hs, Transform as Ln, validateWorldFile as br, normalizeEdges as Vn, transformArr as on, rotateVerticesTriangle as an } from "@maplat/transform";
function Me(n, t, e = {}) {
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
  return Me({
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
  return Me({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function $n(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return Me({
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
function yr(n) {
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
function xr(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function In(n, t, e) {
  if (n !== null)
    for (var s, r, i, o, a, c, f, u = 0, l = 0, d, h = n.type, g = h === "FeatureCollection", p = h === "Feature", k = g ? n.features.length : 1, S = 0; S < k; S++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        n.features[S].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        n.geometry
      ) : n, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var y = 0, m = 0;
        if (o = d ? f.geometries[b] : f, o !== null) {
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
                    S,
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
                      S,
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
                  for (i = 0; i < c[s][r].length - u; i++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[s][r][i],
                        l,
                        S,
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
const St = 11102230246251565e-32, Z = 134217729, Js = (3 + 8 * St) * St;
function bt(n, t, e, s, r) {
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
function Bt(n, t, e, s, r, i, o, a) {
  return bt(bt(n, t, e, s, o), o, r, i, a);
}
function j(n, t, e, s) {
  let r, i, o, a, c, f, u, l, d, h, g;
  u = Z * e, h = u - (u - e), g = e - h;
  let p = t[0];
  r = p * e, u = Z * p, l = u - (u - p), d = p - l, o = d * g - (r - l * h - d * h - l * g);
  let k = 0;
  o !== 0 && (s[k++] = o);
  for (let S = 1; S < n; S++)
    p = t[S], a = p * e, u = Z * p, l = u - (u - p), d = p - l, c = d * g - (a - l * h - d * h - l * g), i = r + c, f = i - r, o = r - (i - f) + (c - f), o !== 0 && (s[k++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[k++] = o);
  return (r !== 0 || k === 0) && (s[k++] = r), k;
}
function Qs(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function ft(n) {
  return new Float64Array(n);
}
const kr = (3 + 16 * St) * St, Mr = (2 + 12 * St) * St, Sr = (9 + 64 * St) * St * St, oe = ft(4), zn = ft(8), Un = ft(12), Yn = ft(16), Et = ft(4);
function Er(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, k, S, b, y, m, w, v, M, E;
  const x = n - r, A = e - r, T = t - i, B = s - i;
  m = x * B, d = Z * x, h = d - (d - x), g = x - h, d = Z * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = T * A, d = Z * T, h = d - (d - T), g = T - h, d = Z * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, oe[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, oe[1] = y - (S + l) + (l - v), E = b + S, l = E - b, oe[2] = b - (E - l) + (S - l), oe[3] = E;
  let z = Qs(4, oe), _ = Mr * o;
  if (z >= _ || -z >= _ || (l = n - x, a = n - (x + l) + (l - r), l = e - A, f = e - (A + l) + (l - r), l = t - T, c = t - (T + l) + (l - i), l = s - B, u = s - (B + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (_ = Sr * o + Js * Math.abs(z), z += x * u + B * a - (T * f + A * c), z >= _ || -z >= _)) return z;
  m = a * B, d = Z * a, h = d - (d - a), g = a - h, d = Z * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = c * A, d = Z * c, h = d - (d - c), g = c - h, d = Z * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, Et[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, Et[1] = y - (S + l) + (l - v), E = b + S, l = E - b, Et[2] = b - (E - l) + (S - l), Et[3] = E;
  const O = bt(4, oe, 4, Et, zn);
  m = x * u, d = Z * x, h = d - (d - x), g = x - h, d = Z * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = T * f, d = Z * T, h = d - (d - T), g = T - h, d = Z * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, Et[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, Et[1] = y - (S + l) + (l - v), E = b + S, l = E - b, Et[2] = b - (E - l) + (S - l), Et[3] = E;
  const I = bt(O, zn, 4, Et, Un);
  m = a * u, d = Z * a, h = d - (d - a), g = a - h, d = Z * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = c * f, d = Z * c, h = d - (d - c), g = c - h, d = Z * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, Et[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, Et[1] = y - (S + l) + (l - v), E = b + S, l = E - b, Et[2] = b - (E - l) + (S - l), Et[3] = E;
  const R = bt(I, Un, 4, Et, Yn);
  return Yn[R - 1];
}
function ct(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a, f = Math.abs(o + a);
  return Math.abs(c) >= kr * f ? c : -Er(n, t, e, s, r, i, f);
}
const _r = (10 + 96 * St) * St, Ar = (4 + 48 * St) * St, Ir = (44 + 576 * St) * St * St, qt = ft(4), jt = ft(4), Gt = ft(4), Dt = ft(4), Lt = ft(4), Vt = ft(4), _t = ft(4), At = ft(4), cn = ft(8), fn = ft(8), ln = ft(8), un = ft(8), hn = ft(8), dn = ft(8), Ie = ft(8), Ne = ft(8), Te = ft(8), Zt = ft(4), te = ft(4), ee = ft(4), nt = ft(8), rt = ft(16), dt = ft(16), gt = ft(16), lt = ft(32), Wt = ft(32), wt = ft(48), Tt = ft(64);
let le = ft(1152), gn = ft(1152);
function vt(n, t, e) {
  n = bt(n, le, t, e, gn);
  const s = le;
  return le = gn, gn = s, n;
}
function Nr(n, t, e, s, r, i, o, a, c) {
  let f, u, l, d, h, g, p, k, S, b, y, m, w, v, M, E, x, A, T, B, z, _, O, I, R, C, D, N, F, $, L, U, X, Y, q;
  const W = n - o, K = e - o, tt = r - o, H = t - a, J = s - a, et = i - a;
  L = K * et, O = Z * K, I = O - (O - K), R = K - I, O = Z * et, C = O - (O - et), D = et - C, U = R * D - (L - I * C - R * C - I * D), X = tt * J, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * J, C = O - (O - J), D = J - C, Y = R * D - (X - I * C - R * C - I * D), N = U - Y, _ = U - N, qt[0] = U - (N + _) + (_ - Y), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ - X, _ = $ - N, qt[1] = $ - (N + _) + (_ - X), q = F + N, _ = q - F, qt[2] = F - (q - _) + (N - _), qt[3] = q, L = tt * H, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * H, C = O - (O - H), D = H - C, U = R * D - (L - I * C - R * C - I * D), X = W * et, O = Z * W, I = O - (O - W), R = W - I, O = Z * et, C = O - (O - et), D = et - C, Y = R * D - (X - I * C - R * C - I * D), N = U - Y, _ = U - N, jt[0] = U - (N + _) + (_ - Y), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ - X, _ = $ - N, jt[1] = $ - (N + _) + (_ - X), q = F + N, _ = q - F, jt[2] = F - (q - _) + (N - _), jt[3] = q, L = W * J, O = Z * W, I = O - (O - W), R = W - I, O = Z * J, C = O - (O - J), D = J - C, U = R * D - (L - I * C - R * C - I * D), X = K * H, O = Z * K, I = O - (O - K), R = K - I, O = Z * H, C = O - (O - H), D = H - C, Y = R * D - (X - I * C - R * C - I * D), N = U - Y, _ = U - N, Gt[0] = U - (N + _) + (_ - Y), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ - X, _ = $ - N, Gt[1] = $ - (N + _) + (_ - X), q = F + N, _ = q - F, Gt[2] = F - (q - _) + (N - _), Gt[3] = q, f = bt(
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
      Tt
    ),
    Tt,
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
  let st = Qs(f, le), P = Ar * c;
  if (st >= P || -st >= P || (_ = n - W, u = n - (W + _) + (_ - o), _ = t - H, h = t - (H + _) + (_ - a), _ = e - K, l = e - (K + _) + (_ - o), _ = s - J, g = s - (J + _) + (_ - a), _ = r - tt, d = r - (tt + _) + (_ - o), _ = i - et, p = i - (et + _) + (_ - a), u === 0 && l === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (P = Ir * c + Js * Math.abs(st), st += (W * W + H * H) * (K * p + et * l - (J * d + tt * g)) + 2 * (W * u + H * h) * (K * et - J * tt) + ((K * K + J * J) * (tt * h + H * d - (et * u + W * p)) + 2 * (K * l + J * g) * (tt * H - et * W)) + ((tt * tt + et * et) * (W * g + J * u - (H * l + K * h)) + 2 * (tt * d + et * p) * (W * J - H * K)), st >= P || -st >= P))
    return st;
  if ((l !== 0 || g !== 0 || d !== 0 || p !== 0) && (L = W * W, O = Z * W, I = O - (O - W), R = W - I, U = R * R - (L - I * I - (I + I) * R), X = H * H, O = Z * H, I = O - (O - H), R = H - I, Y = R * R - (X - I * I - (I + I) * R), N = U + Y, _ = N - U, Dt[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, Dt[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, Dt[2] = F - (q - _) + (N - _), Dt[3] = q), (d !== 0 || p !== 0 || u !== 0 || h !== 0) && (L = K * K, O = Z * K, I = O - (O - K), R = K - I, U = R * R - (L - I * I - (I + I) * R), X = J * J, O = Z * J, I = O - (O - J), R = J - I, Y = R * R - (X - I * I - (I + I) * R), N = U + Y, _ = N - U, Lt[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, Lt[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, Lt[2] = F - (q - _) + (N - _), Lt[3] = q), (u !== 0 || h !== 0 || l !== 0 || g !== 0) && (L = tt * tt, O = Z * tt, I = O - (O - tt), R = tt - I, U = R * R - (L - I * I - (I + I) * R), X = et * et, O = Z * et, I = O - (O - et), R = et - I, Y = R * R - (X - I * I - (I + I) * R), N = U + Y, _ = N - U, Vt[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, Vt[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, Vt[2] = F - (q - _) + (N - _), Vt[3] = q), u !== 0 && (k = j(4, qt, u, cn), f = vt(f, Bt(
    j(k, cn, 2 * W, rt),
    rt,
    j(j(4, Vt, u, nt), nt, J, dt),
    dt,
    j(j(4, Lt, u, nt), nt, -et, gt),
    gt,
    lt,
    wt
  ), wt)), h !== 0 && (S = j(4, qt, h, fn), f = vt(f, Bt(
    j(S, fn, 2 * H, rt),
    rt,
    j(j(4, Lt, h, nt), nt, tt, dt),
    dt,
    j(j(4, Vt, h, nt), nt, -K, gt),
    gt,
    lt,
    wt
  ), wt)), l !== 0 && (b = j(4, jt, l, ln), f = vt(f, Bt(
    j(b, ln, 2 * K, rt),
    rt,
    j(j(4, Dt, l, nt), nt, et, dt),
    dt,
    j(j(4, Vt, l, nt), nt, -H, gt),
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
  ), wt)), u !== 0 || h !== 0) {
    if (l !== 0 || g !== 0 || d !== 0 || p !== 0 ? (L = l * et, O = Z * l, I = O - (O - l), R = l - I, O = Z * et, C = O - (O - et), D = et - C, U = R * D - (L - I * C - R * C - I * D), X = K * p, O = Z * K, I = O - (O - K), R = K - I, O = Z * p, C = O - (O - p), D = p - C, Y = R * D - (X - I * C - R * C - I * D), N = U + Y, _ = N - U, _t[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, _t[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, _t[2] = F - (q - _) + (N - _), _t[3] = q, L = d * -J, O = Z * d, I = O - (O - d), R = d - I, O = Z * -J, C = O - (O - -J), D = -J - C, U = R * D - (L - I * C - R * C - I * D), X = tt * -g, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * -g, C = O - (O - -g), D = -g - C, Y = R * D - (X - I * C - R * C - I * D), N = U + Y, _ = N - U, At[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, At[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, At[2] = F - (q - _) + (N - _), At[3] = q, M = bt(4, _t, 4, At, Ne), L = l * p, O = Z * l, I = O - (O - l), R = l - I, O = Z * p, C = O - (O - p), D = p - C, U = R * D - (L - I * C - R * C - I * D), X = d * g, O = Z * d, I = O - (O - d), R = d - I, O = Z * g, C = O - (O - g), D = g - C, Y = R * D - (X - I * C - R * C - I * D), N = U - Y, _ = U - N, te[0] = U - (N + _) + (_ - Y), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ - X, _ = $ - N, te[1] = $ - (N + _) + (_ - X), q = F + N, _ = q - F, te[2] = F - (q - _) + (N - _), te[3] = q, A = 4) : (Ne[0] = 0, M = 1, te[0] = 0, A = 1), u !== 0) {
      const V = j(M, Ne, u, gt);
      f = vt(f, bt(
        j(k, cn, u, rt),
        rt,
        j(V, gt, 2 * W, lt),
        lt,
        wt
      ), wt);
      const G = j(A, te, u, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * W, rt),
        rt,
        j(G, nt, u, dt),
        dt,
        j(V, gt, u, lt),
        lt,
        Wt,
        Tt
      ), Tt), g !== 0 && (f = vt(f, j(j(4, Vt, u, nt), nt, g, rt), rt)), p !== 0 && (f = vt(f, j(j(4, Lt, -u, nt), nt, p, rt), rt));
    }
    if (h !== 0) {
      const V = j(M, Ne, h, gt);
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
        Tt
      ), Tt);
    }
  }
  if (l !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || u !== 0 || h !== 0 ? (L = d * H, O = Z * d, I = O - (O - d), R = d - I, O = Z * H, C = O - (O - H), D = H - C, U = R * D - (L - I * C - R * C - I * D), X = tt * h, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * h, C = O - (O - h), D = h - C, Y = R * D - (X - I * C - R * C - I * D), N = U + Y, _ = N - U, _t[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, _t[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, _t[2] = F - (q - _) + (N - _), _t[3] = q, B = -et, z = -p, L = u * B, O = Z * u, I = O - (O - u), R = u - I, O = Z * B, C = O - (O - B), D = B - C, U = R * D - (L - I * C - R * C - I * D), X = W * z, O = Z * W, I = O - (O - W), R = W - I, O = Z * z, C = O - (O - z), D = z - C, Y = R * D - (X - I * C - R * C - I * D), N = U + Y, _ = N - U, At[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, At[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, At[2] = F - (q - _) + (N - _), At[3] = q, E = bt(4, _t, 4, At, Te), L = d * h, O = Z * d, I = O - (O - d), R = d - I, O = Z * h, C = O - (O - h), D = h - C, U = R * D - (L - I * C - R * C - I * D), X = u * p, O = Z * u, I = O - (O - u), R = u - I, O = Z * p, C = O - (O - p), D = p - C, Y = R * D - (X - I * C - R * C - I * D), N = U - Y, _ = U - N, ee[0] = U - (N + _) + (_ - Y), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ - X, _ = $ - N, ee[1] = $ - (N + _) + (_ - X), q = F + N, _ = q - F, ee[2] = F - (q - _) + (N - _), ee[3] = q, T = 4) : (Te[0] = 0, E = 1, ee[0] = 0, T = 1), l !== 0) {
      const V = j(E, Te, l, gt);
      f = vt(f, bt(
        j(b, ln, l, rt),
        rt,
        j(V, gt, 2 * K, lt),
        lt,
        wt
      ), wt);
      const G = j(T, ee, l, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * K, rt),
        rt,
        j(G, nt, l, dt),
        dt,
        j(V, gt, l, lt),
        lt,
        Wt,
        Tt
      ), Tt), p !== 0 && (f = vt(f, j(j(4, Dt, l, nt), nt, p, rt), rt)), h !== 0 && (f = vt(f, j(j(4, Vt, -l, nt), nt, h, rt), rt));
    }
    if (g !== 0) {
      const V = j(E, Te, g, gt);
      f = vt(f, bt(
        j(y, un, g, rt),
        rt,
        j(V, gt, 2 * J, lt),
        lt,
        wt
      ), wt);
      const G = j(T, ee, g, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * J, rt),
        rt,
        j(G, nt, g, dt),
        dt,
        j(V, gt, g, lt),
        lt,
        Wt,
        Tt
      ), Tt);
    }
  }
  if (d !== 0 || p !== 0) {
    if (u !== 0 || h !== 0 || l !== 0 || g !== 0 ? (L = u * J, O = Z * u, I = O - (O - u), R = u - I, O = Z * J, C = O - (O - J), D = J - C, U = R * D - (L - I * C - R * C - I * D), X = W * g, O = Z * W, I = O - (O - W), R = W - I, O = Z * g, C = O - (O - g), D = g - C, Y = R * D - (X - I * C - R * C - I * D), N = U + Y, _ = N - U, _t[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, _t[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, _t[2] = F - (q - _) + (N - _), _t[3] = q, B = -H, z = -h, L = l * B, O = Z * l, I = O - (O - l), R = l - I, O = Z * B, C = O - (O - B), D = B - C, U = R * D - (L - I * C - R * C - I * D), X = K * z, O = Z * K, I = O - (O - K), R = K - I, O = Z * z, C = O - (O - z), D = z - C, Y = R * D - (X - I * C - R * C - I * D), N = U + Y, _ = N - U, At[0] = U - (N - _) + (Y - _), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ + X, _ = N - $, At[1] = $ - (N - _) + (X - _), q = F + N, _ = q - F, At[2] = F - (q - _) + (N - _), At[3] = q, v = bt(4, _t, 4, At, Ie), L = u * g, O = Z * u, I = O - (O - u), R = u - I, O = Z * g, C = O - (O - g), D = g - C, U = R * D - (L - I * C - R * C - I * D), X = l * h, O = Z * l, I = O - (O - l), R = l - I, O = Z * h, C = O - (O - h), D = h - C, Y = R * D - (X - I * C - R * C - I * D), N = U - Y, _ = U - N, Zt[0] = U - (N + _) + (_ - Y), F = L + N, _ = F - L, $ = L - (F - _) + (N - _), N = $ - X, _ = $ - N, Zt[1] = $ - (N + _) + (_ - X), q = F + N, _ = q - F, Zt[2] = F - (q - _) + (N - _), Zt[3] = q, x = 4) : (Ie[0] = 0, v = 1, Zt[0] = 0, x = 1), d !== 0) {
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
        Tt
      ), Tt), h !== 0 && (f = vt(f, j(j(4, Lt, d, nt), nt, h, rt), rt)), g !== 0 && (f = vt(f, j(j(4, Dt, -d, nt), nt, g, rt), rt));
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
        Tt
      ), Tt);
    }
  }
  return le[f - 1];
}
function Je(n, t, e, s, r, i, o, a) {
  const c = n - o, f = e - o, u = r - o, l = t - a, d = s - a, h = i - a, g = f * h, p = u * d, k = c * c + l * l, S = u * l, b = c * h, y = f * f + d * d, m = c * d, w = f * l, v = u * u + h * h, M = k * (g - p) + y * (S - b) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * k + (Math.abs(S) + Math.abs(b)) * y + (Math.abs(m) + Math.abs(w)) * v, x = _r * E;
  return M > x || -M > x ? M : Nr(n, t, e, s, r, i, o, a, E);
}
function Tr(n, t) {
  var e, s, r = 0, i, o, a, c, f, u, l, d = n[0], h = n[1], g = t.length;
  for (e = 0; e < g; e++) {
    s = 0;
    var p = t[e], k = p.length - 1;
    if (u = p[0], u[0] !== p[k][0] && u[1] !== p[k][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (o = u[0] - d, a = u[1] - h, s; s < k; s++) {
      if (l = p[s + 1], c = l[0] - d, f = l[1] - h, a === 0 && f === 0) {
        if (c <= 0 && o >= 0 || o <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (i = ct(o, c, a, f, 0, 0), i === 0)
          return 0;
        (i > 0 && f > 0 && a <= 0 || i < 0 && f <= 0 && a > 0) && r++;
      }
      u = l, a = f, o = c;
    }
  }
  return r % 2 !== 0;
}
function pn(n, t, e = {}) {
  if (!n)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const s = yr(n), r = xr(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && Or(s, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Tr(s, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Or(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class Nn {
  constructor(t = [], e = Fr) {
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
function Fr(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const Br = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nn
}, Symbol.toStringTag, { value: "Module" })), Yt = 11102230246251565e-32, Mt = 134217729, Rr = (3 + 8 * Yt) * Yt;
function mn(n, t, e, s, r) {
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
function Pr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Ae(n) {
  return new Float64Array(n);
}
const Cr = (3 + 16 * Yt) * Yt, Dr = (2 + 12 * Yt) * Yt, Lr = (9 + 64 * Yt) * Yt * Yt, ae = Ae(4), qn = Ae(8), jn = Ae(12), Gn = Ae(16), It = Ae(4);
function Vr(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, k, S, b, y, m, w, v, M, E;
  const x = n - r, A = e - r, T = t - i, B = s - i;
  m = x * B, d = Mt * x, h = d - (d - x), g = x - h, d = Mt * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = T * A, d = Mt * T, h = d - (d - T), g = T - h, d = Mt * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, ae[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, ae[1] = y - (S + l) + (l - v), E = b + S, l = E - b, ae[2] = b - (E - l) + (S - l), ae[3] = E;
  let z = Pr(4, ae), _ = Dr * o;
  if (z >= _ || -z >= _ || (l = n - x, a = n - (x + l) + (l - r), l = e - A, f = e - (A + l) + (l - r), l = t - T, c = t - (T + l) + (l - i), l = s - B, u = s - (B + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (_ = Lr * o + Rr * Math.abs(z), z += x * u + B * a - (T * f + A * c), z >= _ || -z >= _)) return z;
  m = a * B, d = Mt * a, h = d - (d - a), g = a - h, d = Mt * B, p = d - (d - B), k = B - p, w = g * k - (m - h * p - g * p - h * k), v = c * A, d = Mt * c, h = d - (d - c), g = c - h, d = Mt * A, p = d - (d - A), k = A - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, It[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, It[1] = y - (S + l) + (l - v), E = b + S, l = E - b, It[2] = b - (E - l) + (S - l), It[3] = E;
  const O = mn(4, ae, 4, It, qn);
  m = x * u, d = Mt * x, h = d - (d - x), g = x - h, d = Mt * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = T * f, d = Mt * T, h = d - (d - T), g = T - h, d = Mt * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, It[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, It[1] = y - (S + l) + (l - v), E = b + S, l = E - b, It[2] = b - (E - l) + (S - l), It[3] = E;
  const I = mn(O, qn, 4, It, jn);
  m = a * u, d = Mt * a, h = d - (d - a), g = a - h, d = Mt * u, p = d - (d - u), k = u - p, w = g * k - (m - h * p - g * p - h * k), v = c * f, d = Mt * c, h = d - (d - c), g = c - h, d = Mt * f, p = d - (d - f), k = f - p, M = g * k - (v - h * p - g * p - h * k), S = w - M, l = w - S, It[0] = w - (S + l) + (l - M), b = m + S, l = b - m, y = m - (b - l) + (S - l), S = y - v, l = y - S, It[1] = y - (S + l) + (l - v), E = b + S, l = E - b, It[2] = b - (E - l) + (S - l), It[3] = E;
  const R = mn(I, jn, 4, It, Gn);
  return Gn[R - 1];
}
function Wn(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return c;
  const f = Math.abs(o + a);
  return Math.abs(c) >= Cr * f ? c : -Vr(n, t, e, s, r, i, f);
}
function $r(n, t) {
  const e = new Nn([], Zs);
  return zr(n, e), Ur(e, t);
}
function Zs(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function Xr(n, t) {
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
        const f = new Hn(o, Oe, Fe, Be), u = new Hn(a, Oe, Fe, Be + 1);
        f.otherEvent = u, u.otherEvent = f, Zs(f, u) > 0 ? (u.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, u.isLeftEndpoint = !1), t.push(f), t.push(u), o = a, Be = Be + 1;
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
function Ur(n, t = !1) {
  const e = [], s = new Nn([], Xr);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const i = new Yr(r);
      for (let o = 0; o < s.data.length; o++) {
        const a = s.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = qr(i, a);
        c !== !1 && e.push(c);
      }
      s.push(i);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Yr = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function qr(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, i = n.rightSweepEvent.p.y, o = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, u = Wn(e, s, r, i, o, a), l = Wn(e, s, r, i, c, f);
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
  const p = h / d, k = g / d;
  if (p >= 0 && p <= 1 && k >= 0 && k <= 1) {
    const S = e + p * (r - e), b = s + p * (i - s);
    return [S, b];
  }
  return !1;
}
function jr(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(Me(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(Me(t));
  const o = $r(
    yt(i),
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
  return yt(a.map((c) => re(c)));
}
function Gr(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Wr(n) {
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
function Kr(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return In(
    n,
    function(i) {
      e += i[0], s += i[1], r++;
    },
    !0
  ), re([e / r, s / r], t.properties);
}
var Re = { exports: {} }, Xe = { exports: {} }, Hr = Xe.exports, Jn;
function Jr() {
  return Jn || (Jn = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(Hr, function() {
      function e(b, y, m, w, v) {
        (function M(E, x, A, T, B) {
          for (; T > A; ) {
            if (T - A > 600) {
              var z = T - A + 1, _ = x - A + 1, O = Math.log(z), I = 0.5 * Math.exp(2 * O / 3), R = 0.5 * Math.sqrt(O * I * (z - I) / z) * (_ - z / 2 < 0 ? -1 : 1), C = Math.max(A, Math.floor(x - _ * I / z + R)), D = Math.min(T, Math.floor(x + (z - _) * I / z + R));
              M(E, x, C, D, B);
            }
            var N = E[x], F = A, $ = T;
            for (s(E, A, x), B(E[T], N) > 0 && s(E, A, T); F < $; ) {
              for (s(E, F, $), F++, $--; B(E[F], N) < 0; ) F++;
              for (; B(E[$], N) > 0; ) $--;
            }
            B(E[A], N) === 0 ? s(E, A, $) : s(E, ++$, T), $ <= x && (A = $ + 1), x <= $ && (T = $ - 1);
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
            var T = o(b, M.children, y);
            if (T !== -1) return M.children.splice(T, 1), x.push(M), this._condense(x), this;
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
        for (var T = y; T <= m; T += A) {
          var B = Math.min(T + A - 1, m);
          S(b, T, B, x, this.compareMinY);
          for (var z = T; z <= B; z += x) {
            var _ = Math.min(z + x - 1, B);
            v.children.push(this._build(b, z, _, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(b, y, m, w) {
        for (; w.push(y), !y.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, M = 1 / 0, E = void 0, x = 0; x < y.children.length; x++) {
            var A = y.children[x], T = d(A), B = (z = b, _ = A, (Math.max(_.maxX, z.maxX) - Math.min(_.minX, z.minX)) * (Math.max(_.maxY, z.maxY) - Math.min(_.minY, z.minY)) - T);
            B < M ? (M = B, v = T < v ? T : v, E = A) : B === M && T < v && (v = T, E = A);
          }
          y = E || y.children[0];
        }
        var z, _;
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
        for (var w, v, M, E, x, A, T, B = 1 / 0, z = 1 / 0, _ = y; _ <= m - y; _++) {
          var O = c(b, 0, _, this.toBBox), I = c(b, _, m, this.toBBox), R = (v = O, M = I, E = void 0, x = void 0, A = void 0, T = void 0, E = Math.max(v.minX, M.minX), x = Math.max(v.minY, M.minY), A = Math.min(v.maxX, M.maxX), T = Math.min(v.maxY, M.maxY), Math.max(0, A - E) * Math.max(0, T - x)), C = d(O) + d(I);
          R < B ? (B = R, w = _, z = C < z ? C : z) : R === B && C < z && (z = C, w = _);
        }
        return w || m - y;
      }, i.prototype._chooseSplitAxis = function(b, y, m) {
        var w = b.leaf ? this.compareMinX : u, v = b.leaf ? this.compareMinY : l;
        this._allDistMargin(b, y, m, w) < this._allDistMargin(b, y, m, v) && b.children.sort(w);
      }, i.prototype._allDistMargin = function(b, y, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, M = c(b, 0, y, v), E = c(b, m - y, m, v), x = h(M) + h(E), A = y; A < m - y; A++) {
          var T = b.children[A];
          f(M, b.leaf ? v(T) : T), x += h(M);
        }
        for (var B = m - y - 1; B >= y; B--) {
          var z = b.children[B];
          f(E, b.leaf ? v(z) : z), x += h(E);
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
const Qr = /* @__PURE__ */ Wr(Br);
var pe = { exports: {} }, wn, Qn;
function Zr() {
  return Qn || (Qn = 1, wn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = (r - s) / 2, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[s + f * 2 + 0], d = e[s + f * 2 + 1], h = e[s + u * 2 + 0], g = e[s + u * 2 + 1], p = d > o != g > o && i < (h - l) * (o - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), wn;
}
var vn, Zn;
function ti() {
  return Zn || (Zn = 1, vn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = r - s, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[f + s][0], d = e[f + s][1], h = e[u + s][0], g = e[u + s][1], p = d > o != g > o && i < (h - l) * (o - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), vn;
}
var ts;
function ei() {
  if (ts) return pe.exports;
  ts = 1;
  var n = Zr(), t = ti();
  return pe.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, pe.exports.nested = t, pe.exports.flat = n, pe.exports;
}
var ve = { exports: {} }, ni = ve.exports, es;
function si() {
  return es || (es = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(ni, function(e) {
      const r = 33306690738754706e-32;
      function i(p, k, S, b, y) {
        let m, w, v, M, E = k[0], x = b[0], A = 0, T = 0;
        x > E == x > -E ? (m = E, E = k[++A]) : (m = x, x = b[++T]);
        let B = 0;
        if (A < p && T < S) for (x > E == x > -E ? (v = m - ((w = E + m) - E), E = k[++A]) : (v = m - ((w = x + m) - x), x = b[++T]), m = w, v !== 0 && (y[B++] = v); A < p && T < S; ) x > E == x > -E ? (v = m - ((w = m + E) - (M = w - m)) + (E - M), E = k[++A]) : (v = m - ((w = m + x) - (M = w - m)) + (x - M), x = b[++T]), m = w, v !== 0 && (y[B++] = v);
        for (; A < p; ) v = m - ((w = m + E) - (M = w - m)) + (E - M), E = k[++A], m = w, v !== 0 && (y[B++] = v);
        for (; T < S; ) v = m - ((w = m + x) - (M = w - m)) + (x - M), x = b[++T], m = w, v !== 0 && (y[B++] = v);
        return m === 0 && B !== 0 || (y[B++] = m), B;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, u = o(4), l = o(8), d = o(12), h = o(16), g = o(4);
      e.orient2d = function(p, k, S, b, y, m) {
        const w = (k - m) * (S - y), v = (p - y) * (b - m), M = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return M;
        const E = Math.abs(w + v);
        return Math.abs(M) >= a * E ? M : -(function(x, A, T, B, z, _, O) {
          let I, R, C, D, N, F, $, L, U, X, Y, q, W, K, tt, H, J, et;
          const st = x - z, P = T - z, V = A - _, G = B - _;
          N = (tt = (L = st - ($ = (F = 134217729 * st) - (F - st))) * (X = G - (U = (F = 134217729 * G) - (F - G))) - ((K = st * G) - $ * U - L * U - $ * X)) - (Y = tt - (J = (L = V - ($ = (F = 134217729 * V) - (F - V))) * (X = P - (U = (F = 134217729 * P) - (F - P))) - ((H = V * P) - $ * U - L * U - $ * X))), u[0] = tt - (Y + N) + (N - J), N = (W = K - ((q = K + Y) - (N = q - K)) + (Y - N)) - (Y = W - H), u[1] = W - (Y + N) + (N - H), N = (et = q + Y) - q, u[2] = q - (et - N) + (Y - N), u[3] = et;
          let Q = (function(Qt, Cn) {
            let Dn = Cn[0];
            for (let rn = 1; rn < Qt; rn++) Dn += Cn[rn];
            return Dn;
          })(4, u), it = c * O;
          if (Q >= it || -Q >= it || (I = x - (st + (N = x - st)) + (N - z), C = T - (P + (N = T - P)) + (N - z), R = A - (V + (N = A - V)) + (N - _), D = B - (G + (N = B - G)) + (N - _), I === 0 && R === 0 && C === 0 && D === 0) || (it = f * O + r * Math.abs(Q), (Q += st * D + G * I - (V * C + P * R)) >= it || -Q >= it)) return Q;
          N = (tt = (L = I - ($ = (F = 134217729 * I) - (F - I))) * (X = G - (U = (F = 134217729 * G) - (F - G))) - ((K = I * G) - $ * U - L * U - $ * X)) - (Y = tt - (J = (L = R - ($ = (F = 134217729 * R) - (F - R))) * (X = P - (U = (F = 134217729 * P) - (F - P))) - ((H = R * P) - $ * U - L * U - $ * X))), g[0] = tt - (Y + N) + (N - J), N = (W = K - ((q = K + Y) - (N = q - K)) + (Y - N)) - (Y = W - H), g[1] = W - (Y + N) + (N - H), N = (et = q + Y) - q, g[2] = q - (et - N) + (Y - N), g[3] = et;
          const ht = i(4, u, 4, g, l);
          N = (tt = (L = st - ($ = (F = 134217729 * st) - (F - st))) * (X = D - (U = (F = 134217729 * D) - (F - D))) - ((K = st * D) - $ * U - L * U - $ * X)) - (Y = tt - (J = (L = V - ($ = (F = 134217729 * V) - (F - V))) * (X = C - (U = (F = 134217729 * C) - (F - C))) - ((H = V * C) - $ * U - L * U - $ * X))), g[0] = tt - (Y + N) + (N - J), N = (W = K - ((q = K + Y) - (N = q - K)) + (Y - N)) - (Y = W - H), g[1] = W - (Y + N) + (N - H), N = (et = q + Y) - q, g[2] = q - (et - N) + (Y - N), g[3] = et;
          const kt = i(ht, l, 4, g, d);
          N = (tt = (L = I - ($ = (F = 134217729 * I) - (F - I))) * (X = D - (U = (F = 134217729 * D) - (F - D))) - ((K = I * D) - $ * U - L * U - $ * X)) - (Y = tt - (J = (L = R - ($ = (F = 134217729 * R) - (F - R))) * (X = C - (U = (F = 134217729 * C) - (F - C))) - ((H = R * C) - $ * U - L * U - $ * X))), g[0] = tt - (Y + N) + (N - J), N = (W = K - ((q = K + Y) - (N = q - K)) + (Y - N)) - (Y = W - H), g[1] = W - (Y + N) + (N - H), N = (et = q + Y) - q, g[2] = q - (et - N) + (Y - N), g[3] = et;
          const Ct = i(kt, d, 4, g, h);
          return h[Ct - 1];
        })(p, k, S, b, y, m, E);
      }, e.orient2dfast = function(p, k, S, b, y, m) {
        return (k - m) * (S - y) - (p - y) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(ve, ve.exports)), ve.exports;
}
var ns;
function ri() {
  if (ns) return Re.exports;
  ns = 1;
  var n = Jr(), t = Qr, e = ei(), s = si().orient2d;
  t.default && (t = t.default), Re.exports = r, Re.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var M = h(m), E = new n(16);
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
    for (var x = [], A = 0, T; A < M.length; A++) {
      var B = M[A];
      E.remove(B), T = g(B, T), x.push(T);
    }
    var z = new n(16);
    for (A = 0; A < x.length; A++) z.insert(d(x[A]));
    for (var _ = w * w, O = v * v; x.length; ) {
      var I = x.shift(), R = I.p, C = I.next.p, D = p(R, C);
      if (!(D < O)) {
        var N = D / _;
        B = i(E, I.prev.p, R, C, I.next.next.p, N, z), B && Math.min(p(B, R), p(B, C)) <= N && (x.push(I), x.push(g(B, I)), E.remove(B), z.remove(I), z.insert(d(I)), z.insert(d(I.next)));
      }
    }
    I = T;
    var F = [];
    do
      F.push(I.p), I = I.next;
    while (I !== T);
    return F.push(I.p), F;
  }
  function i(m, w, v, M, E, x, A) {
    for (var T = new t([], o), B = m.data; B; ) {
      for (var z = 0; z < B.children.length; z++) {
        var _ = B.children[z], O = B.leaf ? k(_, v, M) : a(v, M, _);
        O > x || T.push({
          node: _,
          dist: O
        });
      }
      for (; T.length && !T.peek().node.children; ) {
        var I = T.pop(), R = I.node, C = k(R, w, v), D = k(R, M, E);
        if (I.dist < C && I.dist < D && f(v, R, A) && f(M, R, A)) return R;
      }
      B = T.pop(), B && (B = B.node);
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
    for (var M = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), x = Math.max(m[0], w[0]), A = Math.max(m[1], w[1]), T = v.search({ minX: M, minY: E, maxX: x, maxY: A }), B = 0; B < T.length; B++)
      if (l(T[B].p, T[B].next.p, m, w)) return !1;
    return !0;
  }
  function u(m, w, v) {
    return s(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function l(m, w, v, M) {
    return m !== M && w !== v && u(m, w, v) > 0 != u(m, w, M) > 0 && u(v, M, m) > 0 != u(v, M, w) > 0;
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
    var T = [w, v, M, E], B = T.slice();
    for (x = 0; x < m.length; x++)
      e(m[x], T) || B.push(m[x]);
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
      var T = ((m[0] - M) * x + (m[1] - E) * A) / (x * x + A * A);
      T > 1 ? (M = v[0], E = v[1]) : T > 0 && (M += x * T, E += A * T);
    }
    return x = m[0] - M, A = m[1] - E, x * x + A * A;
  }
  function S(m, w, v, M, E, x, A, T) {
    var B = v - m, z = M - w, _ = A - E, O = T - x, I = m - E, R = w - x, C = B * B + z * z, D = B * _ + z * O, N = _ * _ + O * O, F = B * I + z * R, $ = _ * I + O * R, L = C * N - D * D, U, X, Y, q, W = L, K = L;
    L === 0 ? (X = 0, W = 1, q = $, K = N) : (X = D * $ - N * F, q = C * $ - D * F, X < 0 ? (X = 0, q = $, K = N) : X > W && (X = W, q = $ + D, K = N)), q < 0 ? (q = 0, -F < 0 ? X = 0 : -F > C ? X = W : (X = -F, W = C)) : q > K && (q = K, -F + D < 0 ? X = 0 : -F + D > C ? X = W : (X = -F + D, W = C)), U = X === 0 ? 0 : X / W, Y = q === 0 ? 0 : q / K;
    var tt = (1 - U) * m + U * v, H = (1 - U) * w + U * M, J = (1 - Y) * E + Y * A, et = (1 - Y) * x + Y * T, st = J - tt, P = et - H;
    return st * st + P * P;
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
    for (var M = [], E = m.length - 1; E >= 0; E--) {
      for (; M.length >= 2 && u(M[M.length - 2], M[M.length - 1], m[E]) <= 0; )
        M.pop();
      M.push(m[E]);
    }
    return M.pop(), w.pop(), w.concat(M);
  }
  return Re.exports;
}
var ii = ri();
const oi = /* @__PURE__ */ Gr(ii);
function ss(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (In(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = oi(e, t.concavity);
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
  static from(t, e = ui, s = hi) {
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
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, u = -1 / 0;
    for (let x = 0; x < o; x++) {
      const A = t[2 * x], T = t[2 * x + 1];
      A < a && (a = A), T < c && (c = T), A > f && (f = A), T > u && (u = T), this._ids[x] = x;
    }
    const l = (a + f) / 2, d = (c + u) / 2;
    let h = 0, g = 0, p = 0;
    for (let x = 0, A = 1 / 0; x < o; x++) {
      const T = bn(l, d, t[2 * x], t[2 * x + 1]);
      T < A && (h = x, A = T);
    }
    const k = t[2 * h], S = t[2 * h + 1];
    for (let x = 0, A = 1 / 0; x < o; x++) {
      if (x === h) continue;
      const T = bn(k, S, t[2 * x], t[2 * x + 1]);
      T < A && T > 0 && (g = x, A = T);
    }
    let b = t[2 * g], y = t[2 * g + 1], m = 1 / 0;
    for (let x = 0; x < o; x++) {
      if (x === h || x === g) continue;
      const A = fi(k, S, b, y, t[2 * x], t[2 * x + 1]);
      A < m && (p = x, m = A);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let T = 0; T < o; T++)
        this._dists[T] = t[2 * T] - t[0] || t[2 * T + 1] - t[1];
      ce(this._ids, this._dists, 0, o - 1);
      const x = new Uint32Array(o);
      let A = 0;
      for (let T = 0, B = -1 / 0; T < o; T++) {
        const z = this._ids[T], _ = this._dists[z];
        _ > B && (x[A++] = z, B = _);
      }
      this.hull = x.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(k, S, b, y, w, v) < 0) {
      const x = g, A = b, T = y;
      g = p, b = w, y = v, p = x, w = A, v = T;
    }
    const M = li(k, S, b, y, w, v);
    this._cx = M.x, this._cy = M.y;
    for (let x = 0; x < o; x++)
      this._dists[x] = bn(t[2 * x], t[2 * x + 1], M.x, M.y);
    ce(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let E = 3;
    s[h] = e[p] = g, s[g] = e[h] = p, s[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(k, S)] = h, i[this._hashKey(b, y)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let x = 0, A = 0, T = 0; x < this._ids.length; x++) {
      const B = this._ids[x], z = t[2 * B], _ = t[2 * B + 1];
      if (x > 0 && Math.abs(z - A) <= rs && Math.abs(_ - T) <= rs || (A = z, T = _, B === h || B === g || B === p)) continue;
      let O = 0;
      for (let N = 0, F = this._hashKey(z, _); N < this._hashSize && (O = i[(F + N) % this._hashSize], !(O !== -1 && O !== s[O])); N++)
        ;
      O = e[O];
      let I = O, R;
      for (; R = s[I], ct(z, _, t[2 * I], t[2 * I + 1], t[2 * R], t[2 * R + 1]) >= 0; )
        if (I = R, I === O) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let C = this._addTriangle(I, B, s[I], -1, -1, r[I]);
      r[B] = this._legalize(C + 2), r[I] = C, E++;
      let D = s[I];
      for (; R = s[D], ct(z, _, t[2 * D], t[2 * D + 1], t[2 * R], t[2 * R + 1]) < 0; )
        C = this._addTriangle(D, B, R, r[B], -1, r[D]), r[B] = this._legalize(C + 2), s[D] = D, E--, D = R;
      if (I === O)
        for (; R = e[I], ct(z, _, t[2 * R], t[2 * R + 1], t[2 * I], t[2 * I + 1]) < 0; )
          C = this._addTriangle(R, B, I, -1, r[I], r[R]), this._legalize(C + 2), r[R] = C, s[I] = I, E--, I = R;
      this._hullStart = e[B] = I, s[I] = e[D] = B, s[B] = D, i[this._hashKey(z, _)] = B, i[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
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
    return Math.floor(ai(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      const f = a - a % 3, u = c + (t + 1) % 3, l = f + (a + 2) % 3, d = e[o], h = e[t], g = e[u], p = e[l];
      if (ci(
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
          let y = this._hullStart;
          do {
            if (this._hullTri[y] === l) {
              this._hullTri[y] = t;
              break;
            }
            y = this._hullPrev[y];
          } while (y !== this._hullStart);
        }
        this._link(t, S), this._link(a, s[o]), this._link(o, l);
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
  _addTriangle(t, e, s, r, i, o) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = e, this._triangles[a + 2] = s, this._link(a, r), this._link(a + 1, i), this._link(a + 2, o), this.trianglesLen += 3, a;
  }
}
function ai(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function bn(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function ci(n, t, e, s, r, i, o, a) {
  const c = n - o, f = t - a, u = e - o, l = s - a, d = r - o, h = i - a, g = c * c + f * f, p = u * u + l * l, k = d * d + h * h;
  return c * (l * k - p * h) - f * (u * k - p * d) + g * (u * h - l * d) < 0;
}
function fi(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, u = o * o + a * a, l = c * c + f * f, d = 0.5 / (o * f - a * c), h = (f * u - a * l) * d, g = (o * l - c * u) * d;
  return h * h + g * g;
}
function li(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, u = o * o + a * a, l = c * c + f * f, d = 0.5 / (o * f - a * c), h = n + (f * u - a * l) * d, g = t + (o * l - c * u) * d;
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
    me(n, r, i), t[n[e]] > t[n[s]] && me(n, e, s), t[n[i]] > t[n[s]] && me(n, i, s), t[n[e]] > t[n[i]] && me(n, e, i);
    const a = n[i], c = t[a];
    for (; ; ) {
      do
        i++;
      while (t[n[i]] < c);
      do
        o--;
      while (t[n[o]] > c);
      if (o < i) break;
      me(n, i, o);
    }
    n[e + 1] = n[o], n[o] = a, s - i + 1 >= o - e ? (ce(n, t, i, s), ce(n, t, e, o - 1)) : (ce(n, t, e, o - 1), ce(n, t, i, s));
  }
}
function me(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function ui(n) {
  return n[0];
}
function hi(n) {
  return n[1];
}
class di {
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
class is extends di {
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
function Ue(n, t, e, s, r, i, o, a) {
  const c = ct(n, t, r, i, o, a), f = ct(e, s, r, i, o, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const u = ct(r, i, n, t, e, s), l = ct(o, a, n, t, e, s);
  return u > 0 && l > 0 || u < 0 && l < 0 ? !1 : c === 0 && f === 0 && u === 0 && l === 0 ? !(Math.max(r, o) < Math.min(n, e) || Math.max(n, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, s) || Math.max(t, s) < Math.min(i, a)) : !0;
}
class gi {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class ne extends gi {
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
      const l = s[c], d = Rt(c);
      if (l === e)
        return this.protect(c);
      const h = Ft(c), g = s[h];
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
      const l = r[c], d = Ft(c), h = Ft(l), g = Rt(l);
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
    const { triangles: s, halfedges: r } = this.del, i = s.length / 3, o = (g, p, k) => {
      const S = t(p), b = t(k);
      return t(g).some((y) => S.includes(y) && b.includes(y));
    }, a = (g) => o(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), c = (g, p, k, S) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[k * 2], g[k * 2 + 1], g[S * 2], g[S * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let k = 0; k < i; k++) p += c(g, s[k * 3], s[k * 3 + 1], s[k * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), u = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const k = s[g], S = s[Rt(g)], b = s[Ft(g)], y = s[Ft(p)];
      return e.every((m, w) => c(m, b, k, y) === f[w] && c(m, y, S, b) === f[w]);
    };
    let l = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const k = g * 3 + p;
            if (!u(k)) continue;
            const S = r[k], b = s[k], y = s[Rt(k)], m = s[Ft(k)], w = s[Ft(S)];
            if (!(o(m, b, w) && o(w, y, m))) {
              this.protect(this.flipDiagonal(k)), l++, d = !0;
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
    const { triangles: e, halfedges: s } = this.del, r = this.flips, i = this.consd, o = s[t], a = Ft(t), c = Rt(t), f = Ft(o), u = Rt(o), l = s[a], d = s[f];
    if (i.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], s[t] = d, r.set(t, r.has(f)) || i.set(t, i.has(f)), d !== -1 && (s[d] = t), s[a] = f, e[o] = e[a], s[o] = l, r.set(o, r.has(a)) || i.set(o, i.has(a)), l !== -1 && (s[l] = o), s[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(o), this.markFlip(u), r.add(a), i.delete(a), r.add(f), i.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(o), this.updateVert(u), a;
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
    return t === s || t === r || e === s || e === r ? !1 : Ue(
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
  static intersectSegments = Ue;
}
const os = 1e12, as = 500;
function Se(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= os && Math.abs(e) <= os;
}
const Tn = "pairs of finite numbers with absolute values at most 1e12";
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
    if (!Se(i[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${Tn}`
      );
  let o = r?.snapshot ? ne.restore(r.snapshot) : void 0;
  const a = o ? void 0 : Qe.from(i);
  let c = o ? o.del : a, f = 0, u;
  const l = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!o) {
      o = new ne(c);
      try {
        o.constrainAll(t);
      } catch (S) {
        if (!s?.allowUnusableBoundary) throw S;
        return { tin: yt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = s ? r?.snapshot ?? o.snapshot() : void 0, k = (S) => {
      const b = ne.restore(p);
      return b.constrainAll(S), b;
    };
    for (const S of s?.hull ?? [])
      try {
        o.constrainOne(S[0], S[1]), l.push(S);
      } catch {
        o = k(l);
      }
    s?.boundary && (u = pi(o, s.boundary), u || (o = k(l))), s && ({ remaining: f } = o.forbidGroupTriangles(
      s.groupsOf,
      s.planes
    ), f -= u?.size ?? 0), c = o.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    u?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const h = ["a", "b", "c"];
  return { tin: yt(
    d.map((p) => {
      const k = {}, S = p.map((b, y) => {
        const m = n.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : k[h[y]] = m.properties[e], v;
      });
      return S[3] = S[0], he([S], k);
    })
  ), remaining: f, hasBoundary: u !== void 0, hull: l };
}
function pi(n, t) {
  try {
    n.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: s, halfedges: r } = n.del, i = (f) => {
    const u = s[f], l = s[Rt(f)];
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
function ie(n) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (n.forEach(([c, f], u) => {
    const l = `${c}:${f}`;
    t.has(l) || (t.add(l), e.push({ i: u, x: c, y: f }));
  }), e.length < 3) return [];
  const s = (c, f, u) => ct(c.x, c.y, f.x, f.y, u.x, u.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), i = (c) => {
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
    const f = o[c], u = o[(c + 1) % o.length], l = u.x - f.x, d = u.y - f.y, h = l * l + d * d, g = e.filter((k) => k !== f && k !== u && s(f, u, k) === 0).map((k) => ({ r: k, t: ((k.x - f.x) * l + (k.y - f.y) * d) / h })).filter(({ t: k }) => k > 0 && k < 1).sort((k, S) => k.t - S.t).map(({ r: k }) => k), p = [f, ...g, u];
    for (let k = 0; k + 1 < p.length; k++) a.push([p[k].i, p[k + 1].i]);
  }
  return a;
}
function be([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function $t(n, t, e) {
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
    }, d = yt([
      he([u], l)
    ]);
    return [f, d];
  }).reduce(
    (r, i) => (r[0].push(i[0]), r[1].push(i[1]), r),
    [[], []]
  );
}
const Fn = [0.1, 0.15, 0.225, 0.34, 0.5];
function mi(n, t) {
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
      ({ index: l }) => typeof l == "string" && l.startsWith("b")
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
function wi(n, t) {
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
  const { minx: a, maxx: c, miny: f, maxy: u, centroid: l } = n, d = c - a, h = u - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let k = 1;
  for (const [M, E] of e.edges)
    M < s && p[M].push(k), p[E].push(k), E < s && k++;
  const S = (M) => M.slice(0, g).map(({ geometry: E }) => E.coordinates), b = ie(S(e.forw)), y = {
    forw: b.filter((M) => !i.has(be(M))),
    bakw: ie(S(e.bakw))
  }, m = [0], w = (M) => M >= g ? m : p[M];
  let v;
  for (const M of Fn) {
    const E = o?.get(M) ?? { forwReuse: {} };
    o?.set(M, E);
    const x = E.vertices ?? (E.vertices = wi(
      t(
        {
          ...n,
          minx: a - M * d,
          maxx: c + M * d,
          miny: f - M * h,
          maxy: u + M * h
        },
        !0
      ),
      e
    ));
    if (r && (x.length < 4 || !x.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = x.map(
      ({ forw: X, bakw: Y }, q) => $t(X, Y, `b${q}`)
    ), T = yt([...e.forw, ...A]), B = yt([
      ...e.bakw,
      ...A.map(Ht)
    ]), z = [T, B].map(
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
      x.map((X) => X.forw),
      l.forw,
      -1
    ) && de(
      x.map((X) => X.bakw),
      l.bakw,
      1
    ) ? x.map((X, Y) => [
      g + Y,
      g + (Y + 1) % x.length
    ]) : void 0, I = { groupsOf: w, planes: z, boundary: O, allowUnusableBoundary: r !== void 0 }, R = r?.orientation ?? -1, C = Sn(
      T,
      e.edges,
      "target",
      { ...I, hull: y.forw },
      E.forwReuse
    ), D = E.geographic ?? (E.geographic = (() => {
      const X = Sn(B, e.edges, "target", {
        ...I,
        hull: y.bakw
      });
      return { built: X, flips: Ye(X.tin, R) };
    })()), N = D.built, F = C.tin, $ = {
      ...N.tin,
      features: [...N.tin.features]
    }, L = Ye(F, R) + D.flips, U = {
      vertices: x,
      forw: F,
      bakw: $,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: L,
        remainingForbiddenTriangles: C.remaining + N.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && N.hasBoundary,
      forwHull: { all: b, applied: C.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if (L === 0 && U.hasBoundary)
      return U;
    mi(U, v) && (v = U);
  }
  return v;
}
const us = 1e-9;
function vi(n, t) {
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
function tr(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), c = Math.hypot(o[0], o[1]);
    if (c === 0) return;
    const f = a / c, u = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, f), e += Math.cos(u), s += Math.sin(u);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const bi = 0.6, yi = 3, xi = 0.5;
function ki(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= xi)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Mi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= bi * e);
  return ki(s.length >= yi ? s : n) ?? tr(n);
}
function Si(n, t, e, s) {
  const { perQuad: r, aggregate: i } = vi(n, t), o = r.every((u) => u.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], c = s === "farLsq" ? Mi : tr, f = a.map((u) => c(u));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function Ei(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function _i(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], i = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], o = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function Ai(n, t, e, s) {
  const r = t[0] - n[0], i = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = s[0] - e[0], a = s[1] - e[1], c = e[0] - n[0], f = e[1] - n[1], u = r * a - i * o;
  if (Math.abs(u) < 1e-12) return null;
  const l = (c * a - f * o) / u, d = (c * i - f * r) / u;
  return l <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: l, point: [n[0] + l * r, n[1] + l * i] };
}
function Ii(n, t, e) {
  const s = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < s; o++) {
    const a = (o + 1) % s, c = Ai(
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
function Ni(n, t, e, s) {
  const r = n[0], i = n[1], o = t[0], a = t[1], c = e[0], f = e[1], u = s[0], l = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(u) && Number.isFinite(l)) || r === c || r === u || o === c || o === u || r === o && i === a || c === u && f === l) {
    const F = jr($n([n, t]), $n([e, s]));
    return F.features.length > 0 && F.features[0].geometry ? F.features[0].geometry.coordinates : null;
  }
  const d = r > o || r === o && i > a, h = d ? o : r, g = d ? a : i, p = d ? r : o, k = d ? i : a, S = c > u || c === u && f > l, b = S ? u : c, y = S ? l : f, m = S ? c : u, w = S ? f : l;
  let v, M, E, x, A, T, B, z;
  if (h < b) {
    if (p < b) return null;
    v = b, M = y, E = m, x = w, A = h, T = g, B = p, z = k;
  } else {
    if (m < h) return null;
    v = h, M = g, E = p, x = k, A = b, T = y, B = m, z = w;
  }
  const _ = ct(v, M, E, x, A, T), O = ct(v, M, E, x, B, z);
  if (_ > 0 && O > 0 || _ < 0 && O < 0) return null;
  const I = (z - T) * (E - v) - (B - A) * (x - M), R = (B - A) * (M - T) - (z - T) * (v - A), C = (E - v) * (M - T) - (x - M) * (v - A);
  if (I === 0) return null;
  const D = R / I, N = C / I;
  return D >= 0 && D <= 1 && N >= 0 && N <= 1 ? [v + D * (E - v), M + D * (x - M)] : null;
}
function ds(n, t, e) {
  const s = n.length, r = new Array(s).fill(1);
  for (const i of t)
    for (let o = 0; o < s; o++) {
      const a = (o + 1) % s, c = Ni(
        n[o].bakw,
        n[a].bakw,
        e.bakw,
        i.bakw
      );
      if (c) {
        const f = Math.sqrt(
          Math.pow(i.bakw[0] - e.bakw[0], 2) + Math.pow(i.bakw[1] - e.bakw[1], 2)
        ), u = Math.sqrt(
          Math.pow(c[0] - e.bakw[0], 2) + Math.pow(c[1] - e.bakw[1], 2)
        ), l = f / u;
        l > r[o] && (r[o] = l), l > r[a] && (r[a] = l);
      }
    }
  n.forEach((i, o) => {
    const a = r[o];
    i.bakw = [
      (i.bakw[0] - e.bakw[0]) * a + e.bakw[0],
      (i.bakw[1] - e.bakw[1]) * a + e.bakw[1]
    ];
  });
}
function Bn(n, t, e, s, r) {
  const { convexBuf: i, centroid: o, allGcps: a, minx: c, maxx: f, miny: u, maxy: l } = n, d = r ? void 0 : Si(i, o, t, s), g = [
    [c, u],
    [f, u],
    [f, l],
    [c, l]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : _i(
      E,
      o,
      d[Ei(E, o.forw)]
    )
  }));
  if (g.sort(
    (E, x) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || ds(g, a, o), !e || n.ring?.cornersOnly) return g;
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
      const A = (x + 1) % p, T = k[x], B = x < p - 1 ? k[A] : k[A] + 2 * Math.PI;
      let z = E;
      for (; z < T; ) z += 2 * Math.PI;
      for (; z >= T + 2 * Math.PI; ) z -= 2 * Math.PI;
      if (z >= T && z < B)
        return { i: x, j: A, frac: (z - T) / (B - T) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function y(E) {
    const { i: x, j: A, frac: T } = b(E), B = S[x];
    let _ = S[A] - B;
    for (; _ > Math.PI; ) _ -= 2 * Math.PI;
    for (; _ < -Math.PI; ) _ += 2 * Math.PI;
    return B + T * _;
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
    const x = E * 10, A = w.filter((N) => {
      if (N.forwDist === 0) return !1;
      const F = ((N.angleDeg - x) % 360 + 360) % 360;
      return F < 10 + us || F > 360 - us;
    });
    let T = null;
    if (A.length > 0) {
      const N = A.reduce((F, $) => $.forwDist > F.forwDist ? $ : F);
      T = hs(o.forw, N.forw, c, f, u, l);
    }
    if (!T) {
      const N = (x + 5) % 360 * (Math.PI / 180), F = [
        o.forw[0] + Math.sin(N),
        o.forw[1] + Math.cos(N)
      ];
      T = hs(o.forw, F, c, f, u, l);
    }
    if (!T) continue;
    const [B, z] = T, _ = 1e-9 * Math.max(f - c, l - u);
    if ([...g, ...v].some(
      (N) => Math.abs(N.forw[0] - B) <= _ && Math.abs(N.forw[1] - z) <= _
    )) continue;
    if (r) {
      v.push({ forw: T, bakw: r(T) });
      continue;
    }
    const O = [T[0] - o.forw[0], T[1] - o.forw[1]], I = Math.atan2(O[0], O[1]), R = y(I), C = [
      o.bakw[0] + Math.sin(R),
      o.bakw[1] - Math.cos(R)
    ], D = Ii(o.bakw, C, g);
    D && v.push({ forw: T, bakw: D });
  }
  const M = [...g, ...v];
  return M.sort(
    (E, x) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || ds(M, a, o), M;
}
function er(n, t = !1) {
  return Bn(n, "plain", t, t ? "farLsq" : "min");
}
function nr(n, t = !1) {
  return Bn(n, "birdeye", t, "min");
}
function sr(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Bn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const i = `${s}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
const gs = (n) => typeof n == "string" && n.startsWith("b");
function Ti(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Oi(n) {
  const t = n.features.map((a) => {
    const { a: c, b: f, c: u } = a.properties, l = [c.geom, f.geom, u.geom], d = a.geometry.coordinates[0].slice(0, 3), h = l.map(([S]) => S), g = l.map(([, S]) => S), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), k = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [c.index, f.index, u.index],
      f: d,
      g: l,
      sign: k,
      ratio: p * k,
      aux: [c.index, f.index, u.index].some(gs),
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
        u.sign === 0 || u.miny >= c.maxy || c.miny >= u.maxy || !c.aux && !u.aux || Ti(c, u) && (r.add(i[a]), r.add(i[f]));
      }
  }
  const o = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      gs(c) && o.set(String(c), t[a].f[f]);
    });
  return [...o.values()];
}
function Ma(n) {
  return ze(n, 1 / 0);
}
const ps = 1e5, Fi = 16;
function ze(n, t) {
  return Bi(n), new Ri(n).findSegmentIntersections(t).map(
    (r) => re([r.x, r.y])
  );
}
function Bi(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    Ee(s) || se(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, i = s.length; r < i; r++) {
      const o = s[r];
      (!Ee(o) || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) && se(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(o)}`
      );
    }
  }
}
class Ri {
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
    (i != this._xx.length || this._xx.length != this._yy.length) && se("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new to(this._xx, this._yy);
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
    const r = s.length, i = new Float64Array(r * 4), o = new _e();
    let a = 0, c, f, u;
    for (let l = 0; l < r; l++)
      c = s[l], c > 0 && (f = l * 4, u = eo(t, e, a, c), i[f++] = u[0], i[f++] = u[1], i[f++] = u[2], i[f] = u[3], a += c, o.mergeBounds(u));
    return {
      bb: i,
      bounds: o
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new _e();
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
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, i = this.calcSegmentIntersectionStripeCount(), o = new Uint32Array(i), a = i > 1 ? (y) => Math.floor((i - 1) * (y - s) / r) : () => 0, c = i + 1;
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
    const u = this.getUint32Array(Di(o));
    let l = 0;
    const d = [];
    Li(o, (y) => {
      const m = l;
      l += y, d.push(u.subarray(m, l));
    }), Vi(o, 0), this.forEachSegment(
      (y, m, w, v) => {
        let M = a(v[y]);
        const E = a(v[m]);
        let x, A, T = 0;
        for (; x = o[M], o[M] = x + 2, A = d[M], A[x] = y, A[x + 1] = m, M != E; )
          T++, T > c && se(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * Fi;
    let p = 0;
    const k = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), b = (y) => {
      p++;
      const m = Zi(y);
      return k.has(m) || (k.add(m), S.set(`${y.x}:${y.y}`, y)), S.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < i && !$i(d[f], h.xx, h.yy, b); f++)
        ;
    return Array.from(S.values());
  }
}
function se(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Ee(n) {
  return n ? Ci(n) ? !0 : Pi(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function Pi(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Ci(n) {
  return Array.isArray(n);
}
function Di(n, t) {
  Ee(n) || se("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function Li(n, t, e) {
  if (!Ee(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function Vi(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function $i(n, t, e, s) {
  const r = n.length - 2;
  let i, o, a, c, f, u, l, d, h, g, p, k, S, b, y, m, w;
  for (Hi(t, n), m = 0; m < r; ) {
    for (i = n[m], o = n[m + 1], f = t[i], u = t[o], h = e[i], g = e[o], w = m; w < r && (w += 2, a = n[w], l = t[a], !(u < l)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], k = e[c], h >= p) {
        if (h > k && g > p && g > k) continue;
      } else if (h < k && g < p && g < k) continue;
      if (!(i == a || i == c || o == a || o == c) && (S = Xi(
        f,
        h,
        u,
        g,
        l,
        p,
        d,
        k
      ), S && (b = [i, o], y = [a, c], s(ws(S, b, y, t, e)) || S.length == 4 && s(ws(S.slice(2), b, y, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Xi(n, t, e, s, r, i, o, a) {
  const c = zi(n, t, e, s, r, i, o, a);
  let f = null;
  return c && (f = Ui(n, t, e, s, r, i, o, a), f ? Ki(n, t, e, s, r, i, o, a) && (f = null) : f = Wi(n, t, e, s, r, i, o, a)), f;
}
function zi(n, t, e, s, r, i, o, a) {
  return ye(n, t, e, s, r, i) * ye(n, t, e, s, o, a) <= 0 && ye(r, i, o, a, n, t) * ye(r, i, o, a, e, s) <= 0;
}
function ye(n, t, e, s, r, i) {
  return rr(n - r, t - i, e - r, s - i);
}
function rr(n, t, e, s) {
  return n * s - t * e;
}
function Ui(n, t, e, s, r, i, o, a) {
  let c = De(n, t, e, s, r, i, o, a), f;
  return c && (f = qi(c[0], c[1], n, t, e, s, r, i, o, a), f == 1 ? c = De(e, s, n, t, r, i, o, a) : f == 2 ? c = De(r, i, o, a, n, t, e, s) : f == 3 && (c = De(o, a, r, i, n, t, e, s))), c && Gi(c, n, t, e, s, r, i, o, a), c;
}
function De(n, t, e, s, r, i, o, a) {
  const c = rr(e - n, s - t, o - r, a - i), f = 1e-18;
  let u;
  if (c === 0) return null;
  const l = ye(r, i, o, a, n, t) / c;
  return c <= f && c >= -f ? u = Yi(n, t, e, s, r, i, o, a) : u = [n + l * (e - n), t + l * (s - t)], u;
}
function Yi(n, t, e, s, r, i, o, a) {
  let c = null;
  return !Xt(n, r, o) && !Xt(t, i, a) ? c = [n, t] : !Xt(e, r, o) && !Xt(s, i, a) ? c = [e, s] : !Xt(r, n, e) && !Xt(i, t, s) ? c = [r, i] : !Xt(o, n, e) && !Xt(a, t, s) && (c = [o, a]), c;
}
function Xt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function qi(n, t, ...e) {
  let s = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, c = e.length; a < c; o++, a += 2)
    i = ji(n, t, e[a], e[a + 1]), i < r && (r = i, s = o);
  return s;
}
function ji(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function Gi(n, t, e, s, r, i, o, a, c) {
  let f = n[0], u = n[1];
  f = Le(f, t, s), f = Le(f, i, a), u = Le(u, e, r), u = Le(u, o, c), n[0] = f, n[1] = u;
}
function Le(n, t, e) {
  let s;
  return Xt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function Wi(n, t, e, s, r, i, o, a) {
  const c = Math.min(n, e, r, o), f = Math.max(n, e, r, o), u = Math.min(t, s, i, a), l = Math.max(t, s, i, a), d = l - u > f - c;
  let h = [];
  return (d ? Kt(t, u, l) : Kt(n, c, f)) && h.push(n, t), (d ? Kt(s, u, l) : Kt(e, c, f)) && h.push(e, s), (d ? Kt(i, u, l) : Kt(r, c, f)) && h.push(r, i), (d ? Kt(a, u, l) : Kt(o, c, f)) && h.push(o, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function Ki(n, t, e, s, r, i, o, a) {
  return n == r && t == i || n == o && t == a || e == r && s == i || e == o && s == a;
}
function Kt(n, t, e) {
  return n > t && n < e;
}
function Hi(n, t) {
  Ji(n, t), ir(n, t, 0, t.length - 2);
}
function Ji(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && Qi(t, e, e + 1);
}
function Qi(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function ir(n, t, e, s) {
  let r = e, i = s, o, a;
  for (; r < s; ) {
    for (o = n[t[e + s >> 2 << 1]]; r <= i; ) {
      for (; n[t[r]] < o; ) r += 2;
      for (; n[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? ms(n, t, e, i) : ir(n, t, e, i), s - r < 40) {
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
function Zi(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class to {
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
function eo(n, t, e, s) {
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
class _e {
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
    return new _e(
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
      if (Ee(t)) {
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
    return t instanceof _e ? (s = t.xmin, r = t.ymin, i = t.xmax, o = t.ymax) : e.length == 3 ? (s = t, r = e[0], i = e[1], o = e[2]) : t.length == 4 ? (s = t[0], r = t[1], i = t[2], o = t[3]) : se("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, i, o) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), i > this.xmax && (this.xmax = i), o > this.ymax && (this.ymax = o)), this;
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
function or(n, t, e) {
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
function no(n, t) {
  const e = /* @__PURE__ */ new Set();
  return n.forEach((s) => {
    if (s.length !== 2) return;
    const r = s.map((i) => `${t?.[i] ?? i}`);
    e.add(r.sort().join("-"));
  }), e;
}
function xe(n) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: n.properties[t],
    geom: n.geometry.coordinates[0][e]
  }));
}
const so = 10, ro = 64;
function ar(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return ro * Number.EPSILON * t * e;
}
function ke(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function io(n, t) {
  const e = ar([n[0], n[1], t[0], t[1]]), s = ke(t[0], t[1], n[0]), r = ke(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = ke(n[0], n[1], t[0]), a = ke(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function ge(n) {
  return Math.abs(ke(n[0], n[1], n[2])) <= ar(n);
}
function oo(n) {
  return ge(n);
}
function ao(n, t, e, s, r, i) {
  if (!n && !t) return !1;
  const o = n ? 0 : 1, a = 1 - o, c = e[o], f = e[a];
  if (!c || !f) return !1;
  const u = Ot(f.geom);
  let l = !1, d = !1;
  for (let h = 0; h <= 1; h++) {
    const g = s[h];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), k = r[p];
    if (!k || k.length < 2) continue;
    const S = k.find(
      (T) => T.bakw !== i[o].bakw
    );
    if (!S) continue;
    const y = xe(S.bakw).find(
      (T) => String(T.prop.index) !== String(g.prop.index) && String(T.prop.index) !== String(c.prop.index)
    );
    if (!y) continue;
    l = !0;
    const m = Ot(y.geom), w = Ot(g.geom), v = Ot(c.geom), M = v[0] - w[0], E = v[1] - w[1], x = M * (u[1] - w[1]) - E * (u[0] - w[0]), A = M * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (x * A > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function co(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((u) => Ot(u.geom)), i = e.map((u) => Ot(u.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), f = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function fo(n, t, e, s, r) {
  const i = no(e, s), o = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < so; c++) {
    let f = !1;
    for (const u of Object.keys(t)) {
      if (o.has(u)) continue;
      o.add(u);
      const l = t[u];
      if (!l || l.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || i.has(u)) continue;
      const h = xe(l[0].bakw), g = xe(l[1].bakw), p = xe(l[0].forw), k = xe(l[1].forw), S = d.map(
        (D) => h.find((N) => `${N.prop.index}` === D) || g.find((N) => `${N.prop.index}` === D)
      ), b = d.map(
        (D) => p.find((N) => `${N.prop.index}` === D) || k.find((N) => `${N.prop.index}` === D)
      );
      if (S.some((D) => !D) || b.some((D) => !D))
        continue;
      const y = [h, g].map(
        (D) => D.find((N) => !d.includes(`${N.prop.index}`))
      ), m = [p, k].map(
        (D) => D.find((N) => !d.includes(`${N.prop.index}`))
      );
      if (y.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), M = l[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), E = l[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), x = yn(w), A = yn(v), T = r ? yn : oo, B = T(M), z = T(E), _ = ao(
        x,
        A,
        y,
        S,
        t,
        l
      ), O = co(
        B,
        z,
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
        const D = lo([
          ...R,
          ...C
        ]), N = uo(D), F = xs(
          R[0],
          R[1],
          C[0]
        ) + xs(
          R[0],
          R[1],
          C[1]
        );
        if (!_n(N, F))
          continue;
      } else if (!io(
        R,
        C
      ))
        continue;
      bs(t, l[0], n), bs(t, l[1], n), S.forEach((D) => {
        if (!D) return;
        const N = [
          D.geom,
          y[0].geom,
          y[1].geom,
          D.geom
        ], F = {
          a: D.prop,
          b: y[0].prop,
          c: y[1].prop
        }, $ = he([N], F), L = we($);
        or(t, {
          forw: L,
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
function ys(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], c = o - e, f = a - s, u = r - e, l = i - s, d = n[0] - e, h = n[1] - s, g = c * c + f * f, p = c * u + f * l, k = c * d + f * h, S = u * u + l * l, b = u * d + l * h, y = g * S - p * p;
  if (y === 0) return !1;
  const m = 1 / y, w = (S * k - p * b) * m, v = (g * b - p * k) * m, M = 1e-9;
  return w >= -M && v >= -M && w + v <= 1 + M;
}
function lo(n) {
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
function uo(n) {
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
function ho(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], i = ks.map((a) => e.properties[a].geom), o = [];
    ge(r.map(Ms)) && o.push("forw"), ge(i.map(Ms)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: ks.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const go = 32, po = (n) => [n[0], n[1]], xn = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), fe = (n) => ge(n.map(po)), Rn = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, Ss = (n) => String(n).startsWith("b");
function mo(n, t) {
  return Rn(n, t);
}
function wo(n, t, e) {
  let s = n.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < go; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((f, u) => {
      for (let l = 0; l < 3; l++) {
        const d = Rn(f.ids[l], f.ids[(l + 1) % 3]), h = a.get(d);
        h ? h.push(u) : a.set(d, [u]);
      }
    });
    let c = !1;
    for (let f = 0; f < s.length; f++) {
      const u = s[f], l = fe(u.paper), d = fe(u.geo);
      if (!l && !d || i.has(o(u))) continue;
      const h = l !== d ? vo(s, f, l ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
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
function vo(n, t, e, s, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(Ss)) return;
  let c = 0, f = -1;
  for (let O = 0; O < 3; O++) {
    const I = a[e][(O + 1) % 3], R = a[e][(O + 2) % 3], C = Math.hypot(R[0] - I[0], R[1] - I[1]);
    C > f && (f = C, c = O);
  }
  const u = (c + 2) % 3, l = (c + 1) % 3, d = { id: a.ids[u], flat: a[e][u], full: a[o][u] }, h = { id: a.ids[c], flat: a[e][c], full: a[o][c] }, g = { id: a.ids[l], flat: a[e][l], full: a[o][l] };
  if (!(f > 0)) return;
  const p = ((h.flat[0] - d.flat[0]) * (g.flat[0] - d.flat[0]) + (h.flat[1] - d.flat[1]) * (g.flat[1] - d.flat[1])) / (f * f);
  if (!(p > 0 && p < 1)) return;
  const k = Rn(d.id, g.id);
  if (r.has(k)) return;
  const S = s.get(k) ?? [];
  if (S.length !== 2) return;
  const b = S[0] === t ? S[1] : S[0], y = n[b], m = y.ids.findIndex((O) => O !== d.id && O !== g.id);
  if (m < 0 || y.ids.some(Ss) || fe(y.paper) || fe(y.geo)) return;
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
  }, T = [A(x, d, h), A(x, h, g), A(x, g, w), A(x, w, d)], B = (O, I) => Math.sign(xn(O[I][0], O[I][1], O[I][2])), z = A(d, g, w);
  for (const O of T)
    if (fe(O.paper) || fe(O.geo) || B(O, "paper") !== B(z, "paper") || B(O, "geo") !== B(z, "geo")) return;
  const _ = { [e]: x.flat, [o]: x.full };
  return {
    neighbor: b,
    triangles: T,
    point: { id: i, paper: _.paper, geo: _.geo, edge: [d.id, g.id], anchor: h.id }
  };
}
const bo = (n) => typeof n == "string" && n.startsWith("b");
function yo(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function xo(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((p) => {
    const { a: k, b: S, c: b } = p.properties, y = [k.geom, S.geom, b.geom], [m, w, v] = p.geometry.coordinates[0], M = y.map(([T]) => T), E = y.map(([, T]) => T), x = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), A = Math.sign(ct(y[0][0], y[0][1], y[1][0], y[1][1], y[2][0], y[2][1]));
    return {
      ids: [k.index, S.index, b.index].map(String),
      g: y,
      sign: A,
      ratio: x * A,
      aux: [k.index, S.index, b.index].some(bo),
      minx: Math.min(...M),
      maxx: Math.max(...M),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = s.map((p) => p.ratio), i = r.reduce((p, k) => p + k, 0) < 0 ? -1 : 1, o = (p, k) => p < k ? `${p}|${k}` : `${k}|${p}`, a = /* @__PURE__ */ new Map();
  s.forEach((p, k) => {
    for (let S = 0; S < 3; S++) {
      const b = o(p.ids[S], p.ids[(S + 1) % 3]), y = a.get(b);
      y ? y.push(k) : a.set(b, [k]);
    }
  });
  const c = ([p, k]) => o(String(e[p]), String(e[k])), f = /* @__PURE__ */ new Set();
  for (const p of t) for (const k of a.get(c(p)) ?? []) f.add(k);
  const u = (p) => s[p].aux || f.has(p), l = /* @__PURE__ */ new Set();
  s.forEach((p, k) => {
    u(k) && (r[k] === 0 || r[k] !== i) && l.add(k);
  });
  const d = s.map((p, k) => k).sort((p, k) => s[p].minx - s[k].minx);
  for (let p = 0; p < d.length; p++) {
    const k = s[d[p]];
    if (k.sign !== 0)
      for (let S = p + 1; S < d.length; S++) {
        const b = s[d[S]];
        if (b.minx >= k.maxx) break;
        b.sign === 0 || b.miny >= k.maxy || k.miny >= b.maxy || !u(d[p]) && !u(d[S]) || yo(k, b) && (l.add(d[p]), l.add(d[S]));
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
const ue = 0, Ge = (n) => n + 1, Ut = 1, Pt = 2, Es = 4, _s = 1e-6, ko = 0.2, Mo = 4, cr = Math.sign(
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
    if (zt(s, r, i) === 0 && (s[0] - r[0]) * (i[0] - r[0]) + (s[1] - r[1]) * (i[1] - r[1]) > 0)
      return !1;
    for (let o = e + 2; o < t; o++) {
      if (e === 0 && o === t - 1) continue;
      const a = n[o], c = n[(o + 1) % t];
      if (Ue(s[0], s[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const Is = 2 ** 26;
function at(n, t) {
  return n < t ? n * Is + t : t * Is + n;
}
const zt = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Ve = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class So {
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
          const c = o[a], f = o[(a + 1) % 3], u = o[(a + 2) % 3], l = at(c, f);
          if (s.has(l)) continue;
          const d = r.get(l);
          if (d.length !== 2) continue;
          const h = d[0] === i ? d[1] : d[0], g = this.triangles[h].find((S) => S !== c && S !== f), p = [
            [c, g, u],
            [g, f, u]
          ], k = e([o, this.triangles[h]], p, at(u, g));
          if (k) {
            for (const S of k) s.add(S);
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
    return zt(i.forw, o.forw, a.forw) * zt(i.bakw, o.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, s, r = this.vertexAt) {
    if (!this.ok(t, e, s, r)) return !1;
    const i = r(t), o = r(e), a = r(s);
    return Ve(i.forw, o.forw, a.forw) >= _s && Ve(i.bakw, o.bakw, a.bakw) >= _s;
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
    const [e, s, r] = this.triangles.get(t), i = zt(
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
        const c = o[a], f = o[(a + 1) % 3], u = this.byEdge.get(at(c, f));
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
    if (!e.unlimited && t.size > this.triangles.size * ko)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const P of t) {
      const V = this.positive(P);
      if (!V) return s("notDisk");
      for (let G = 0; G < 3; G++) {
        const Q = V[G], it = V[(G + 1) % 3], ht = this.byEdge.get(at(Q, it));
        if (ht.length > 2) return s("notDisk");
        ht.length === 2 && t.has(ht[0]) && t.has(ht[1]) || ht.length === 1 && (r.has(Q) || r.has(it)) || (ht.length === 1 && a++, i.push([Q, it]), o.add(Q).add(it));
      }
    }
    if (i.length < 3) return s("notDisk");
    const c = new Set(e.add ?? []);
    for (const P of t)
      for (const V of this.triangles.get(P))
        !o.has(V) && !r.has(V) && c.add(V);
    for (const P of r) {
      if (o.has(P)) return s("notDisk");
      for (const V of this.byVertex.get(P))
        if (!t.has(V)) return s("notDisk");
    }
    for (const P of e.move?.keys() ?? [])
      if (!c.has(P)) return s("notDisk");
    const f = (P) => {
      const V = e.move?.get(P), G = this.vertices.get(P);
      return V ? { ...G, ...V } : G;
    }, u = e.outerRing;
    if (u) {
      if (u.some((P) => !c.has(P))) return s("boundary");
      for (const P of ["forw", "bakw"])
        if (!As(u.map((V) => f(V)[P])))
          return s("boundary");
    }
    const l = [...o, ...c], d = new Map(l.map((P, V) => [P, V])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [P, V] of i)
      h.add(at(P, V)), g.push([d.get(P), d.get(V)]);
    const p = /* @__PURE__ */ new Set();
    if (u)
      for (let P = 0; P < u.length; P++) {
        const V = u[P], G = u[(P + 1) % u.length];
        p.add(at(V, G)), g.push([d.get(V), d.get(G)]);
      }
    const k = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([P, V]) => at(P, V))
    );
    for (const P of t) {
      const V = this.triangles.get(P);
      for (let G = 0; G < 3; G++) {
        const Q = V[G], it = V[(G + 1) % 3], ht = at(Q, it);
        h.has(ht) || (S.add(ht), (this.edgeFlags.get(ht) ?? 0) & (Ut | Pt) && (r.has(Q) || r.has(it) || b.has(ht) || k.set(ht, [Q, it])));
      }
    }
    for (const [P, V] of e.constrain ?? []) {
      if (!d.has(P) || !d.has(V)) return s("constraint");
      const G = at(P, V);
      !h.has(G) && !p.has(G) && k.set(G, [P, V]);
    }
    for (const [P, V] of k.values())
      g.push([d.get(P), d.get(V)]);
    let y;
    const m = [];
    try {
      const P = Qe.from(l.map((Q) => f(Q).forw));
      if (P.triangles.length === 0) return s("constraint");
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
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = y, M = w.length / 3, E = (P) => f(l[P]).forw;
    let x = 0, A = 0;
    for (let P = 0; P < M; P++) {
      const V = E(w[P * 3]), G = E(w[P * 3 + 1]), Q = E(w[P * 3 + 2]), it = Ve(V, G, Q);
      if (it > A) {
        const ht = zt(V, G, Q);
        ht !== 0 && (A = it, x = ht);
      }
    }
    if (x === 0) return s("count");
    const T = /* @__PURE__ */ new Map();
    for (let P = 0; P < w.length; P++)
      T.set(w[P] * l.length + w[Rt(P)], P);
    const B = /* @__PURE__ */ new Set();
    for (const [P, V] of i) {
      const G = d.get(P), Q = d.get(V), it = T.get(
        x > 0 ? G * l.length + Q : Q * l.length + G
      );
      if (it === void 0) return s("pointOutside");
      B.add(it);
    }
    const z = (P) => p.size > 0 && p.has(at(l[w[P]], l[w[Rt(P)]])), _ = /* @__PURE__ */ new Set(), O = [];
    for (const P of B) {
      const V = Math.floor(P / 3);
      _.has(V) || (_.add(V), O.push(V));
    }
    for (let P = 0; P < O.length; P++)
      for (let V = O[P] * 3; V < O[P] * 3 + 3; V++) {
        if (B.has(V) || z(V)) continue;
        const G = v[V];
        if (G === -1 || B.has(G)) return s("pointOutside");
        const Q = Math.floor(G / 3);
        _.has(Q) || (_.add(Q), O.push(Q));
      }
    for (const P of B) {
      const V = v[P];
      if (V !== -1 && !B.has(V) && _.has(Math.floor(V / 3)))
        return s("pointOutside");
    }
    for (let P = 0; P < w.length; P++) {
      if (!z(P) || !_.has(Math.floor(P / 3))) continue;
      const V = v[P];
      if (V !== -1 && _.has(Math.floor(V / 3))) return s("boundary");
    }
    const I = [], R = /* @__PURE__ */ new Set();
    for (const P of _) {
      const V = l[w[P * 3]], G = l[w[P * 3 + 1]], Q = l[w[P * 3 + 2]];
      R.add(V).add(G).add(Q), I.push(x === this.forwSign ? [V, G, Q] : [V, Q, G]);
    }
    for (const P of c) if (!R.has(P)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [P, V, G] of I)
      C.add(at(P, V)).add(at(V, G)).add(at(G, P));
    for (const P of k.keys())
      if (!C.has(P)) return s("constraint");
    for (const P of p)
      if (!C.has(P)) return s("boundary");
    const D = m.map(([P, V]) => at(P, V)).filter((P) => C.has(P)), N = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...k.keys(),
      ...D
    ]), F = new So(I), $ = (P) => zt(f(P[0]).forw, f(P[1]).forw, f(P[2]).forw) === this.forwSign && this.okNew(P[0], P[1], P[2], f), L = (P) => this.forbiddenGroup(P[0], P[1], P[2]) !== void 0, U = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : F.repair(
      (P) => !this.okNew(P[0], P[1], P[2], f),
      (P, V) => V.every($) ? [] : void 0,
      N
    );
    if (!U) {
      for (const P of F.triangles) if (!$(P)) return s("notStrict");
    }
    let Y = 0;
    for (const P of t) {
      const [V, G, Q] = this.triangles.get(P);
      this.forbiddenGroup(V, G, Q) !== void 0 && Y++;
    }
    const q = () => F.triangles.filter(L).length, W = [];
    let K = 0;
    if (q() > Y && (K = F.repair(
      L,
      (P, V, G) => {
        if (V.every($) && !(V.filter(L).length >= P.filter(L).length))
          return W.push(G), [G];
      },
      N,
      () => q() <= Y
    ), q() > Y && !U))
      return s("forbidden");
    I.splice(0, I.length, ...F.triangles);
    for (const [P, V] of e.move ?? []) {
      const G = this.vertices.get(P);
      G.forw = pt(V.forw), G.bakw = pt(V.bakw);
    }
    const tt = [...t];
    for (const P of tt) this.removeTriangle(P);
    const H = I.map(([P, V, G]) => this.addTriangle(P, V, G));
    for (const P of S) {
      const V = (this.edgeFlags.get(P) ?? 0) & ~Es;
      V && this.byEdge.has(P) ? this.edgeFlags.set(P, V) : this.edgeFlags.delete(P);
    }
    for (const [P, V] of e.release ?? [])
      !r.has(P) && !r.has(V) && this.clearFlag(P, V, Ut);
    for (const [P, V, G] of e.constrain ?? [])
      G && this.setFlag(P, V, G);
    for (const [P, V, G] of m)
      G && this.hasEdge(P, V) && this.setFlag(P, V, G);
    for (const P of W)
      this.byEdge.has(P) && this.edgeFlags.set(P, (this.edgeFlags.get(P) ?? 0) | Es);
    for (const P of r) this.dropVertex(P);
    u && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const J = new Set(tt), et = new Set(H);
    let st = 0;
    return e.noPolish || (st = this.polish(
      i,
      Mo * i.length,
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
  flipEdge(t, e, s, r, i = !1) {
    const o = this.byEdge.get(at(t, e));
    if (!o || o.length !== 2) return;
    const a = this.positive(o[0]);
    if (!a) return;
    const c = a.findIndex(
      (S, b) => (S === t || S === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), f = a[c], u = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(o[1]).find((S) => S !== t && S !== e), h = [
      [f, d, l],
      [d, u, l]
    ], g = this.vertexAt;
    for (const [S, b, y] of h)
      if (zt(g(S).forw, g(b).forw, g(y).forw) <= 0 || !i && !this.okNew(S, b, y)) return;
    const p = (S) => S.filter(([b, y, m]) => this.forbiddenGroup(b, y, m) !== void 0).length, k = o.map((S) => this.triangles.get(S));
    if (!(p(h) > p(k))) {
      for (const S of [...o])
        this.removeTriangle(S), r?.has(S) ? r.delete(S) : s?.add(S);
      for (const [S, b, y] of h) {
        const m = this.forwSign > 0 ? this.addTriangle(S, b, y) : this.addTriangle(S, y, b);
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
  polish(t, e, s, r, i = !1) {
    const o = [...t];
    let a = 0;
    for (let c = 0; c < o.length && c < e; c++) {
      const [f, u] = o[c], l = at(f, u);
      if ((this.edgeFlags.get(l) ?? 0) !== 0) continue;
      const d = this.byEdge.get(l);
      if (!d || d.length !== 2) continue;
      const h = this.positive(d[0]);
      if (!h) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== u), [p, k, S, b] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (Je(p[0], p[1], k[0], k[1], S[0], S[1], b[0], b[1]) * cr <= 0)
        continue;
      const y = this.flipEdge(f, u, s, r, i);
      y && (a++, o.push(...y));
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
            if (!((this.edgeFlags.get(at(a, c)) ?? 0) & Ut) && this.flipEdge(a, c)) {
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
      const k = this.forbiddenGroup(h, g, p);
      k === ue ? e++ : k !== void 0 && s++, r += Ve(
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
    let u = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), k = h.find((w) => !g.includes(w)), S = g.find((w) => !h.includes(w));
      if (p.length !== 2 || k === void 0 || S === void 0) {
        u++;
        continue;
      }
      const [b, y] = p.map((w) => this.vertices.get(w).forw);
      zt(b, y, this.vertices.get(k).forw) * zt(b, y, this.vertices.get(S).forw) !== -1 && u++;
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
const Ns = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Ts(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Map();
  for (const h of n) {
    const { index: g, geom: p } = h.properties.target;
    i.set(g, { forw: h.geometry.coordinates, bakw: p });
  }
  let o = 0, a = 0;
  for (const h of t.features) {
    const { a: g, b: p, c: k } = h.properties, [S, b, y] = [g, p, k].map(({ index: w }) => i.get(w));
    if (!S || !b || !y) return;
    const m = Ns(S.forw, b.forw, y.forw);
    a += m, o += m * Ns(S.bakw, b.bakw, y.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const c = new Ze(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, u = /* @__PURE__ */ new Map(), l = n.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < s && l[h].push(d), l[g].push(d), g < s && d++;
  n.forEach((h, g) => {
    const { index: p, geom: k } = h.properties.target, S = typeof p == "string" && p.startsWith("b"), b = c.addVertex(
      S ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      k,
      S ? [ue] : l[g]
    );
    u.set(p, b), f.indexOf.set(b, p), (S ? f.ring : f.interior).push(b);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: k } = h.properties;
    c.addTriangle(u.get(g.index), u.get(p.index), u.get(k.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], Ut);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Eo(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function _o(n) {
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
function fr(n, t) {
  const { mesh: e } = n, s = n.ring.length;
  for (let p = 0; p < s; p++)
    if (e.byEdge.get(at(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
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
  for (const p of n.ring)
    for (const k of e.byVertex.get(p)) r.add(k);
  const i = (t.addPoints ?? []).map(({ index: p, forw: k, bakw: S }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, k, S)
  })), o = t.vertices.map(
    ({ forw: p, bakw: k }, S) => e.addVertex({ kind: "boundary", order: S }, p, k, [ue])
  ), a = [...n.interior, ...i.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, k] of e.edgeFlags)
    k & Pt && f.push([p, k]);
  for (const [p, k] of f)
    k & ~Pt ? e.edgeFlags.set(p, k & ~Pt) : e.edgeFlags.delete(p);
  const u = [], l = [];
  for (const [p, k] of t.hull) {
    const S = a[p], b = a[k];
    if (S === void 0 || b === void 0 || c.has(S) || c.has(b)) continue;
    u.push([S, b]);
    const y = e.byEdge.get(at(S, b));
    y && !y.every((m) => r.has(m)) ? e.setFlag(S, b, Pt) : l.push([S, b, Pt]);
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
    for (const [p, k] of e.edgeFlags)
      k & Pt && (k & ~Pt ? e.edgeFlags.set(p, k & ~Pt) : e.edgeFlags.delete(p));
    for (const [p, k] of f) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | k);
    return d;
  }
  for (const p of n.ring) n.indexOf.delete(p);
  o.forEach((p, k) => n.indexOf.set(p, `b${k}`));
  for (const { index: p, vertex: k } of i) n.indexOf.set(k, p);
  n.ring = o, n.interior = a;
  const h = new Map(a.map((p, k) => [p, k])), g = [];
  for (const [p, k] of u)
    e.hasEdge(p, k) && (e.setFlag(p, k, Pt), g.push([h.get(p), h.get(k)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function Ao(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const Io = 4, Os = 32, No = 1, To = 0.4, lr = 4, Oo = 1e-4, ur = 0.25, Fo = 0.01, Jt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function kn(n, t, e) {
  const s = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = n.features.map((f) => {
    const { a: u, b: l, c: d } = f.properties, [h, g, p] = f.geometry.coordinates[0];
    r.add(Jt(u.index, l.index)), r.add(Jt(u.index, d.index)), r.add(Jt(l.index, d.index));
    const k = Math.sign(ct(h[0], h[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(u.geom[0], u.geom[1], l.geom[0], l.geom[1], d.geom[0], d.geom[1]));
    return k > 0 ? i++ : k < 0 && o++, {
      ids: [String(u.index), String(l.index), String(d.index)],
      paper: [h, g, p],
      geo: [u.geom, l.geom, d.geom],
      sign: k
    };
  }), c = e.filter(([f, u]) => !r.has(Jt(s[f].id, s[u].id)));
  return { points: s, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: c };
}
function hr(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function Bo(n, [t, e], { lambda: s = ur, epsilon: r = Oo } = {}) {
  const { points: i, majority: o } = n, a = i[t], c = i[e], f = i.reduce((I, R) => I + R.paper[0], 0) / i.length, u = i.reduce((I, R) => I + R.paper[1], 0) / i.length, l = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, u));
  if (l === 0) return;
  const d = l * o, h = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(h[0], h[1]), k = Math.hypot(g[0], g[1]);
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
  m *= 1 + s;
  const w = [-h[1] / p * l, h[0] / p * l], v = [-g[1] / k * d, g[0] / k * d], M = (I) => [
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
  }), x = [E(y.t, y.u, m, b ? y.id : void 0)], A = [...S].sort((I, R) => I.u - R.u), T = [{ u: 0, d: 0 }], B = (I, R, C) => (R.u - I.u) * (C.d - I.d) - (R.d - I.d) * (C.u - I.u);
  for (const I of [...A, { u: 1, d: 0 }]) {
    for (; T.length >= 2 && B(T[T.length - 2], T[T.length - 1], I) >= 0; ) T.pop();
    T.push(I);
  }
  const z = s * y.d, _ = [];
  let O = 0;
  for (const I of T.slice(1, -1))
    I.t === void 0 || !(I.t > O) || (O = I.t, _.push(E(I.t, I.u, I.d + z, b ? I.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && _.length > 1 ? [x, _] : [x]
  };
}
function Ro(n, t, e, { lambda: s = ur, mu: r = Fo, maxIterations: i = lr } = {}) {
  let o = n.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const c = e(o.map(({ ray: l }) => [l.paper, hr(l)]));
    if (!c) return;
    let f = !1;
    const u = /* @__PURE__ */ new Set();
    for (const [l, { ray: d }] of o.entries()) {
      const h = `e${t + l}`;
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
        ), x = ct(d.foot[0], d.foot[1], v[0], v[1], M[0], M[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], M[0], M[1]) - x, T = E * c.majority;
        if (A === 0) {
          x * T <= 0 && (g = 1 / 0);
          continue;
        }
        const B = -x / A;
        A * T > 0 ? g = Math.max(g, B) : p = Math.min(p, B);
      }
      if (!(g < p)) {
        u.add(l);
        continue;
      }
      const S = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), b = Math.max(g, 0) + S, y = Math.abs(b - d.height) > 1e-9 * d.chord;
      (k > 0 || y) && (y && (f = !0), d.height = b);
    }
    if (u.size > 0 && (o = o.filter((l, d) => !u.has(d)), f = !0), !f) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function Po(n, t) {
  const e = (o) => typeof o == "string" && o.startsWith("e") && Number(o.slice(1)) >= t ? Number(o.slice(1)) : void 0, s = /* @__PURE__ */ new Set();
  for (const { ids: o } of n.triangles)
    s.add(Jt(o[0], o[1])), s.add(Jt(o[0], o[2])), s.add(Jt(o[1], o[2]));
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const [o, a] of n.hullEdges) {
    const c = s.has(Jt(n.points[o].id, n.points[a].id));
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
function Co(n, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let s = [], r = [], i = t, o = n.snapshot();
  const a = /* @__PURE__ */ new Set(), c = No * n.baseCost;
  e.budget = c;
  const f = n.buildCost();
  let u = 0;
  const l = () => u * To + n.buildCost() - f, d = () => l() >= c, h = (b) => {
    if (!d())
      return e.builds++, u++, n.measure(b);
  }, g = (b) => [b.paper, hr(b)], p = (b, y, m) => {
    const w = Ro(
      b.map(({ ray: v }) => v),
      y,
      (v) => h([...s, ...v]),
      { maxIterations: m }
    );
    return w?.rays.map((v, M) => ({ ray: v, edge: b[w.kept[M]].edge }));
  }, k = (b, y) => b.length === y.length && b.every(({ ray: m }, w) => Math.abs(m.height - y[w].ray.height) <= 1e-9 * m.chord), S = (b) => {
    if (b.length === 0 || s.length + b.length > Os) return !1;
    const y = n.edgeBase + s.length;
    let m = p(b, y, 1), w = !1;
    for (; m && m.length > 0 && !d(); ) {
      const v = [...s, ...m.map(({ ray: A }) => g(A))];
      e.builds++;
      const M = n.build(v, Math.max(1, Math.ceil(c - l()))), E = M ? Po(M.analysis, y) : void 0;
      if (M && E.size === 0)
        return r = r.concat(
          m.map(({ ray: A, edge: T }, B) => ({
            node: y + B,
            kind: "hullEdge",
            edge: T,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), s = v, i = M, o = n.snapshot(), !0;
      if (n.restore(o), M && E.size < m.length) {
        m = m.filter((A, T) => !E.has(y + T));
        continue;
      }
      if (w) return !1;
      w = !0;
      const x = p(m, y, lr);
      if (!x || k(x, m)) return !1;
      m = x;
    }
    return !1;
  };
  for (let b = 1; b <= Io && !d(); b++) {
    const { analysis: y } = i, m = [];
    for (const v of y.dropped) {
      const M = v.map((x) => y.points[x].paper.join(",")).join("|");
      if (a.has(M) || (a.add(M), s.length + m.length + 1 > Os)) continue;
      const E = Bo(y, v);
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
  return n.restore(o), e.cost = l(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const An = new Float64Array(1), Do = new BigUint64Array(An.buffer);
function ut(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (An[0] = n, Do[0] += n > 0 ? 1n : -1n, An[0]);
}
function Nt(n) {
  return -ut(-n);
}
const Fs = (() => {
  const n = 11102230246251565e-32;
  return ut(3 * n / (1 - 3 * n));
})(), xt = {
  add: (n, t) => [Nt(n[0] + t[0]), ut(n[1] + t[1])],
  sub: (n, t) => [Nt(n[0] - t[1]), ut(n[1] - t[0])],
  mul: (n, t) => {
    const e = [n[0] * t[0], n[0] * t[1], n[1] * t[0], n[1] * t[1]];
    return [Nt(Math.min(...e)), ut(Math.max(...e))];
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
  return [Nt(Nt(n - t) - r), ut(ut(n - t) + r)];
}
function Lo(n, t = 2) {
  const e = n.length - 1, s = ut(
    ut(Math.abs(n[e][0] - n[0][0])) + ut(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const u = Mn(c[f]);
      r = ut(r + (Number.isFinite(u) ? u : 1 / 0));
    }
  const i = Nt(1 - ut(4 * t * Fs)), o = ut(ut(s + r) / i), a = ut(ut(t * Fs) * o);
  return {
    e: n.map((c) => [
      ut(Mn(c[0]) + a),
      ut(Mn(c[1]) + a)
    ]),
    Cplus: o
  };
}
function Vo(n) {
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
  const { e } = Lo(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= s; g++) {
    const p = We(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), k = We(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), S = xt.absLo(p), b = xt.absHi(p), y = xt.absLo(k), m = xt.absHi(k), w = Math.max(0, Nt(Math.sqrt(Nt(Nt(S * S) + Nt(y * y))))), v = ut(Math.sqrt(ut(ut(b * b) + ut(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(Nt(a[g - 1] + r[g])), c.push(ut(c[g - 1] + i[g]));
  const f = new Array(s + 1).fill(0), u = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = Nt(f[g + 1] + r[g + 1]), u[g] = ut(u[g + 1] + i[g + 1]);
  const l = Vo(n), d = [], h = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, Nt(a[g] / ut(a[g] + u[g]))), k = Math.min(1, ut(c[g] / Nt(c[g] + f[g])));
    d.push([p, k]), h.push(ut(Math.max(Math.abs(l[g] - p), Math.abs(l[g] - k))));
  }
  for (let g = 1; g <= s; g++) l[g] > l[g - 1] || (o = !1);
  return { I: d, E: h, r: l, e, ok: o };
}
const $e = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Rs = (n) => [n[0], [-n[1][1], -n[1][0]]];
function $o(n, t, e, s) {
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
  let u = !0, l = !0;
  for (let d = 1; d <= r; d++) {
    const h = i(t, s, d, 0), g = i(n, e, d, 0), p = $e(h, c), k = $e(g, f);
    xt.has0(xt.sub(p[0], k[0])) && xt.has0(xt.sub(p[1], k[1])) || (u = !1);
    const S = $e(h, Rs(c)), b = $e(Rs(g), f);
    if (xt.has0(xt.sub(S[0], b[0])) && xt.has0(xt.sub(S[1], b[1])) || (l = !1), !u && !l) return !1;
  }
  return u || l;
}
function Xo(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = Bs(n), o = Bs(t);
  if (!i.ok || !o.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(i.r[g] - o.r[g]) <= e || (a = !1), c = Math.max(c, i.E[g]), f = Math.max(f, o.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const u = [0];
  for (let g = 1; g <= r; g++) {
    if (i.I[g][1] < o.I[g][0] || o.I[g][1] < i.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(ut(i.E[g] + o.E[g]), s);
    u.push(p);
    const k = ut(Math.abs(i.r[g] - o.r[g]));
    if (!(k <= e || k <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!$o(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const l = ut(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), k = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    d = Math.min(d, Nt(k - p));
  }
  const h = Math.max(e, Math.min(l, s));
  if (!(d > ut(h + l))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: u };
}
const zo = 256 * Number.EPSILON, dr = 4, Uo = 1e-9;
function Yo(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function qo(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function jo(n, t, e = dr) {
  const s = (i) => {
    let o = 0;
    for (let c = 1; c < i.length; c++)
      o += Math.sqrt(
        Math.pow(i[c][0] - i[c - 1][0], 2) + Math.pow(i[c][1] - i[c - 1][1], 2)
      );
    const a = Yo(qo(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = zo + e * (s(n) + s(t));
  return Math.min(r, Uo);
}
function Go(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const c = (v, M) => Math.abs(t[M + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === M && s[v] === !0;
  let f = o, u = -1, l = a, d = -1;
  for (let v = 0; v < o; v++)
    for (let M = 0; M < a; M++)
      c(v, M) && (f = Math.min(f, v), u = Math.max(u, v), l = Math.min(l, M), d = Math.max(d, M));
  if (u < 0) return { illstToMerc: r, mercToIllst: i };
  const h = u - f + 1, g = d - l + 1, p = g + 1, k = new Int32Array((h + 1) * p), S = new Float64Array((h + 1) * p), b = new Uint8Array((h + 1) * p), y = (v, M, E, x) => v > E || v === E && M < x;
  for (let v = 1; v <= h; v++)
    for (let M = 1; M <= g; M++) {
      const E = v * p + M, x = E - p, A = E - 1;
      let T = k[x], B = S[x], z = 0;
      y(k[A], S[A], T, B) && (T = k[A], B = S[A], z = 1);
      const _ = f + v - 1, O = l + M - 1;
      if (c(_, O)) {
        const I = x - 1, R = k[I] + 1, C = S[I] + Math.abs(t[O + 1][3] - n[_ + 1][3]);
        y(R, C, T, B) && (T = R, B = C, z = 2);
      }
      k[E] = T, S[E] = B, b[E] = z;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const M = f + m - 1 + 1, E = l + w - 1 + 1;
      r[M] = E, i[E] = M, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function gr(n, t, e, s = dr) {
  const r = On(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = jo(n, t, s);
  let o;
  e === "perPoint" && Xo(n, t, i).ok && (o = n.map(() => !0));
  const a = [n, t].map((h) => {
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
  }), { illstToMerc: c, mercToIllst: f } = Go(a[0], a[1], i, o), u = [c, f], l = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= i) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((k, S) => {
      if (S === 0 || S === h.length - 1) return;
      const b = k[0], y = k[3], m = u[g][S];
      if (m >= 0) {
        g === 0 && d.push([b, p[m][0], y]);
        return;
      }
      if (!l(y, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], M = p[w + 1], E = v[3], x = M[3];
          if (E < y && x > y) {
            const A = (y - E) / (x - E), T = [
              (M[0][0] - v[0][0]) * A + v[0][0],
              (M[0][1] - v[0][1]) * A + v[0][1]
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
const pr = /* @__PURE__ */ new WeakSet();
function Wo(n) {
  pr.add(n);
}
function mr(n) {
  return n !== void 0 && pr.has(n);
}
const Ko = 5e-3, Ho = 0.999, Ps = 1e-9, Jo = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Cs(n, t) {
  const e = qe(n, t), s = Jo(n, t) - e * 10;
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
    const { mesh: e } = t, s = (u) => e.vertices.get(u);
    this.ring = t.ring.map((u) => s(u).bakw);
    const r = [...t.gcps, ...t.nodeOrder()], i = new Set(t.supplements.map(({ vertex: u }) => u));
    for (const u of r)
      i.has(u) || (this.sum[0] += s(u).forw[0], this.sum[1] += s(u).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const o = (u) => {
      const l = ie(r.map((d) => s(d)[u]));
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
        for (const h of Cs(l, this.centroid.forw))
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
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < Ho) || c.gcp && (u[0] === s.minx || u[0] === s.maxx || u[1] === s.miny || u[1] === s.maxy))
          return;
        c.counted && (r -= u[0], i -= u[1], o--);
      }
      if (c.to) {
        const { forw: f, bakw: u } = c.to;
        if (!Ds(this.hull.forw, f) || !Ds(this.hull.bakw, u) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of Cs(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(u) < 1)) return;
        c.counted && (r += f[0], i += f[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= Ko * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Ls = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Qo = 1024 * 2 ** -51, Zo = 1024 * Number.EPSILON;
function ta(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= Qo + Zo * Math.max(Math.abs(n), Math.abs(t));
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
    const e = t.worldFile, s = this.context.yaxisMode === "follow";
    return (r) => {
      const [i, o] = Hs(e, r);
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
        ta(a, o[c]) || s++;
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
  let u = 0, l = 0;
  for (const w of n.tins_points[0]) {
    const [v, M, E] = w.map(f);
    if (!v || !M || !E) return { reason: "inconsistent" };
    const x = Ls(v[0], M[0], E[0]);
    l += x, u += x * Ls(v[1], M[1], E[1]);
  }
  if ((u < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new Ze(r, l < 0 ? -1 : 1), h = new ea(d, {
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
  i.forEach(([w, v], M) => {
    const E = e.points?.[M] ?? M, x = d.addVertex({ kind: "gcp", id: E }, w, v);
    h.gcps.push(x), h.pointVertex.set(E, x), g.set(M, x);
  });
  const p = n.edges ?? [];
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
    (n.supplementPairs ?? []).map((w) => [w.node, w])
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
  if (n.centroid_point)
    h.centroid = {
      forw: pt(n.centroid_point[0]),
      bakw: pt(n.centroid_point[1])
    };
  else if (s !== "worldFile") return { reason: "inconsistent" };
  for (const w of n.tins_points[0]) {
    const [v, M, E] = w.map((x) => g.get(x));
    d.addTriangle(v, M, E);
  }
  const b = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const M = b(w), E = b(v);
    if (M === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(M, E, Ut);
  }
  const y = [...h.gcps, ...h.nodeOrder()], m = ie(
    y.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(y[w], y[v]) && d.setFlag(y[w], y[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const na = 3, mt = (n) => ({ ok: !1, reason: n }), wr = { overlap: 0, forbidden: 0, polish: 0 }, $s = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), Ke = (n, t) => n[0] === t[0] && n[1] === t[1];
function tn(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const c = n.positive(a);
    return c !== void 0 && c.every((f, u) => $s(s(f), s(c[(u + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const c = n.positive(o);
    if (!c) break;
    let f, u = !1;
    for (let l = 0; l < 3 && f === void 0; l++) {
      const d = c[l], h = c[(l + 1) % 3];
      $s(s(d), s(h), t) >= 0 || (u = !0, f = n.byEdge.get(at(d, h)).find((g) => g !== o));
    }
    if (!u) return { triangle: o, path: i };
    if (f === void 0) break;
    o = f, i.push(o);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function vr(n, t, e) {
  const s = (o) => n.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = n.triangles.get(i[o]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (Ut | Pt)))
        for (const u of n.byEdge.get(f)) {
          if (r.has(u)) continue;
          const l = n.positive(u);
          if (!l) continue;
          const [d, h, g] = l.map(s);
          Je(
            d[0],
            d[1],
            h[0],
            h[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * cr > 0 && (r.add(u), i.push(u));
        }
    }
  }
  return r;
}
function Xs(n, t, e, s) {
  const r = tn(n, t, s);
  if (!r) return;
  const i = (f) => n.vertices.get(f).forw, o = (f) => {
    const u = n.triangles.get(f);
    for (let l = 0; l < 3; l++) {
      const d = i(u[l]), h = i(u[(l + 1) % 3]);
      if (Ue(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const u = n.triangles.get(c[f]);
    for (let l = 0; l < 3; l++)
      for (const d of n.byEdge.get(at(u[l], u[(l + 1) % 3])))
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
  for (let o = 0; o <= na; o++) {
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
  const { mesh: r } = n, i = (m) => e && m === e.vertex ? e : r.vertices.get(m), o = /* @__PURE__ */ new Set(), a = [], c = [], f = [], u = r.triangles.keys().next().value;
  if (u === void 0) return mt("unsupported");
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
        for (const M of vr(r, e.forw, v.triangle)) o.add(M);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, M = Xs(r, r.vertices.get(v).forw, e.forw, u);
      if (!M) return mt("pointOutside");
      for (const E of M) o.add(E);
    }
  }
  const l = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const T = [w.start, ...w.nodes, w.end];
      for (let B = 0; B + 1 < T.length; B++) f.push([T[B], T[B + 1]]);
      if (w.nodes.length === 0)
        for (const B of r.byEdge.get(at(w.start, w.end)) ?? []) o.add(B);
      for (const B of w.nodes) {
        if (n.supplements.some((z) => z.edge.includes(B) || z.anchor === B))
          return mt("unsupported");
        for (const z of r.byVertex.get(B)) o.add(z);
        c.push(B), a.push({ vertex: B, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), M = i(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, x = E ? gr(
      [v.forw, ...m.forwNodes, M.forw],
      [v.bakw, ...m.bakwNodes, M.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      mr(n) ? "legacy" : "perPoint"
    ).map(([T, B]) => [T, B]) : [];
    if (E && x.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), l.push({ spec: m, nodes: x });
    for (const [T, B] of x)
      a.push({ to: { forw: T, bakw: B }, gcp: !1, counted: !0 });
    const A = [v.forw, ...x.map(([T]) => T), M.forw];
    for (let T = 0; T + 1 < A.length; T++) {
      const B = Xs(r, A[T], A[T + 1], u);
      if (!B) return mt("pointOutside");
      for (const z of B) o.add(z);
    }
  }
  if (f.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (m.has(v)) continue;
      const M = [v.start, ...v.nodes, v.end];
      for (let E = 0; E + 1 < M.length; E++) w.add(at(M[E], M[E + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      w.has(at(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = en(n, a, s);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], k = [], S = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of l) {
    const { edge: v } = m, M = Ge(v.id);
    if (m.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: T } = r.vertices.get(A);
        T.includes(M) || (T.push(M), k.push({ vertex: A, group: M }));
      }
    const E = w.map(
      ([A, T], B) => r.addVertex({ kind: "edgeNode", edge: v.id, order: B }, A, T, [M])
    );
    g.push(...E), S.set(m, E);
    const x = [v.start, ...E, v.end];
    for (let A = 0; A + 1 < x.length; A++)
      p.push([x[A], x[A + 1], Ut]);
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
      for (const [m, w] of f) r.clearFlag(m, w, Ut);
      for (const [m, w, v] of p) r.setFlag(m, w, v);
      r.revision++, y = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: wr, vertices: b };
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
function sa(n, t, e, s) {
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
  if (u.length === 0 && Ke(a, o.forw)) {
    const l = en(
      n,
      [{ vertex: i, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      s
    );
    if (!l) return mt("unsupported");
    const d = r.star(i);
    if (d.size === 0) return mt("unsupported");
    const h = (p) => p === i ? { ...o, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [k, S, b] = r.triangles.get(p);
      return r.okNew(k, S, b, h);
    }))
      return r.relocate(i, a, c), l(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: wr,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return sn(n, u, { vertex: i, forw: a, bakw: c }, s);
}
function ra(n, t, e, s, r, i) {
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
  const l = o.addVertex({ kind: "gcp", id: t }, e, s), d = nn(
    o,
    vr(o, e, f.triangle),
    { add: [l] },
    { added: [l], removed: [], moved: [] }
  );
  return d.ok ? (c(), n.gcps.splice(r ?? n.gcps.length, 0, l), n.pointVertex.set(t, l), d) : (o.dropVertex(l), d);
}
function ia(n, t, e) {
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
function oa(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  for (const i of [...n.supplements]) {
    if (!i.edge.includes(s) && i.anchor !== s) continue;
    const o = e.star(i.vertex), a = e.vertices.get(i.vertex).ref, c = nn(
      e,
      o,
      { remove: [i.vertex] },
      { added: [], removed: [a], moved: [] }
    );
    if (r.push(c), !c.ok) break;
    n.supplements.splice(n.supplements.indexOf(i), 1), n.resetBand();
  }
  return r;
}
function aa(n, t, e, s, r = [], i = [], o, a) {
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
  }, l = sn(
    n,
    [{ edge: u, fresh: !0, drop: !1, forwNodes: r, bakwNodes: i }],
    void 0,
    a
  );
  return l.ok && n.edges.splice(o ?? n.edges.length, 0, u), l;
}
function ca(n, t, e) {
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
function fa(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? sn(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function la(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (L) => e.vertices.get(L), i = new Set(n.supplements.map(({ vertex: L }) => L)), o = [...n.gcps, ...n.nodeOrder()], a = o.filter((L) => !i.has(L));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const L of a)
    c += r(L).forw[0], f += r(L).forw[1];
  const u = [c / a.length, f / a.length], l = e.triangles.keys().next().value, d = l === void 0 ? void 0 : tn(e, u, l);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [h, g, p] = e.triangles.get(d.triangle).map(r), k = (g.forw[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (g.forw[1] - h.forw[1]);
  if (k === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((u[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (u[1] - h.forw[1])) / k, b = ((g.forw[0] - h.forw[0]) * (u[1] - h.forw[1]) - (u[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / k, y = {
    forw: u,
    bakw: [
      h.bakw[0] + S * (g.bakw[0] - h.bakw[0]) + b * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + S * (g.bakw[1] - h.bakw[1]) + b * (p.bakw[1] - h.bakw[1])
    ]
  }, m = n.centroid?.forw ?? u, w = {};
  for (const L of ["forw", "bakw"])
    for (const [U] of ie(a.map((X) => r(X)[L]))) {
      const X = r(a[U]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = n.gcps.map((L) => r(L).forw[0]), M = n.gcps.map((L) => r(L).forw[1]), E = Math.min(...v), x = Math.max(...v), A = Math.min(...M), T = Math.max(...M), B = {
    convexBuf: w,
    centroid: y,
    allGcps: o.map((L) => ({ forw: r(L).forw, bakw: r(L).bakw })),
    minx: E,
    maxx: x,
    miny: A,
    maxy: T
  }, z = s ? (L) => sr(L, s) : t === "birdeye" ? nr : er, _ = new Set(n.ring.map((L) => qe(r(L).forw, m))), O = /* @__PURE__ */ new Set();
  for (let L = 0; L < 36; L++) _.has(L) || O.add(L);
  const I = n.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && n.ring.length < 36 ? { skipBins: O } : void 0, R = I ? [I, void 0] : [void 0], C = ie(o.map((L) => r(L).forw)), D = n.ring.map((L) => r(L).ref), N = x - E, F = T - A;
  let $ = "bandFailed";
  for (const L of R) for (const U of Fn) {
    const X = z(
      {
        ...B,
        ...L ? { ring: L } : {},
        minx: E - U * N,
        maxx: x + U * N,
        miny: A - U * F,
        maxy: T + U * F
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: W }) => W.every(Number.isFinite)) || !s && (!de(X.map((W) => W.forw), y.forw, -1) || !de(X.map((W) => W.bakw), y.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, q = fr(Y, { vertices: X, hull: C });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      $ = "bandFailed";
      continue;
    }
    return n.ring = Y.ring, s || (n.centroid = y), n.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: D,
      addedVertices: Y.ring,
      margin: U
    };
  }
  return { ok: !1, reason: $ };
}
const He = (n, t) => t ? [n[0], -1 * n[1]] : n;
function ua(n, t, e) {
  const s = n.points.slice(), r = n.pointIds.slice(), i = n.edges.map(
    ([h, g, [p, k]]) => ({ forwNodes: h, bakwNodes: g, start: n.pointIds[p], end: n.pointIds[k] })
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
      if (!Se(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, l = (h, g) => {
    const p = On(h.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const h of t)
    switch (h.type) {
      case "addPoint": {
        if (!Number.isInteger(h.id) || r.includes(h.id))
          throw new Error(`applyEdits: 対応点の id ${h.id} は使えません`);
        u(h.forw, h.bakw);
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
        h.forw && u(h.forw), h.bakw && u(h.bakw), s[g] = [
          h.forw ?? s[g][0],
          h.bakw ? He(h.bakw, e) : s[g][1]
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
const zs = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Us(n, t, e, s, r = !1) {
  const { mesh: i } = n, o = [...i.bad].sort((x, A) => x - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), u = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (x, A) => {
    switch (x.type) {
      case "addPoint":
        return ra(n, x.id, x.forw, He(x.bakw, e), x.position, A);
      case "removePoint":
        return ia(n, x.id, A);
      case "movePoint":
        return sa(
          n,
          x.id,
          { forw: x.forw, bakw: x.bakw ? He(x.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return aa(n, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, A);
      case "removeEdge":
        return ca(n, x.id, A);
      case "replaceEdgeNodes":
        return fa(n, x.id, x.forwNodes, x.bakwNodes, A);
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
        for (const T of oa(n, x.id)) {
          if (!T.ok) return { ok: !1, reason: zs(T.reason) };
          k(T), p = !0, g = !0;
        }
      A = h(x, { force: !0 }), A.ok && (g = !0);
    }
    if (!A.ok) return { ok: !1, reason: zs(A.reason) };
    k(A);
  }
  if (g) {
    const x = la(n, s.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const A of x.removed)
      c.delete(A) || a.add(A);
    for (const A of x.added) c.add(A);
    for (const A of x.removedVertices) u.set(f(A), A);
    for (const A of x.addedVertices) l.add(A);
  }
  const S = /* @__PURE__ */ new Map(), b = [];
  for (const x of d) {
    const A = i.vertices.get(x);
    A && !l.has(x) && S.set(f(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const x of l) {
    const A = i.vertices.get(x);
    if (!A) continue;
    const T = f(A.ref), B = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    u.delete(T) ? S.set(T, B) : b.push(B);
  }
  const y = /* @__PURE__ */ new Set();
  for (const x of u.keys())
    S.has(x) && y.add(x);
  for (const x of y) u.delete(x);
  let m;
  const w = (x) => {
    m = m ? [Math.min(m[0], x[0]), Math.min(m[1], x[1]), Math.max(m[2], x[0]), Math.max(m[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const A = i.triangles.get(x);
    if (!A) continue;
    const T = A.map((B) => {
      const z = i.vertices.get(B);
      return w(z.forw), z.ref;
    });
    v.push({ id: x, vertices: T });
  }
  for (const { forw: x } of S.values()) w(x);
  const M = [...i.bad].sort((x, A) => x - A), E = M.length !== o.length || M.some((x, A) => x !== o[A]);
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
      ...b.length > 0 ? { addedVertices: b } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: M } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Ys = 2.00704, qs = 3.00001, ha = 12, da = 4, js = 1, Gs = 4, ga = 8, pa = 24;
function ma(n) {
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
const Ws = /* @__PURE__ */ Symbol("supplement pairs out of budget"), wa = 32, Ks = 1e-6, va = 24;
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
    const s = this.yaxisMode === ot.YAXIS_FOLLOW, r = ua(this.currentInputs(), t, s);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => pn(c[0], a)))
        i = "unsupported";
      else {
        const c = Us(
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
        i = c.reason;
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
   * 判定は最終判定と同じ（{@link isCollapsedTriangle}）。`setCompiled()` で読み込んだ三角網・局所更新を
   * 当てた後の網にも使える。
   *
   * V2 の網（strict の報告につぶれを含めない）・loose の網（面ごとに独立に組むので、片方の面のつぶれは
   * 逆変換を妨げない）・三角網がまだ無いときは、空を返す。
   */
  get collapsedTriangles() {
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === ot.STATUS_LOOSE ? [] : ho(this.tins.forw.features);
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
      br(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Ys : qs;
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
    if (t.version = this.useV2Algorithm ? Ys : qs, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], k) => {
      const [S, b] = this.points[k];
      return g[0] === S[0] && g[1] === S[1] && p[0] === b[0] && (r ? -1 * p[1] : p[1]) === b[1];
    })) || e?.edges && JSON.stringify(Vn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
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
      return s("inconsistent");
    }
    if (!a) return s("edgeNodes");
    const f = Vs(t, a);
    if (!("model" in f)) return s(f.reason);
    const { model: u } = f, l = u.mesh.audit();
    if (l.nonManifoldEdges > 0 || l.orphanVertices > 0 || !l.indexMatches) return s("inconsistent");
    if (l.bad.length > 0 || l.forwFolds > 0) return s("notStrict");
    if (!l.boundarySimple) return s("boundary");
    if (l.missingRequired > 0) return s("requiredEdge");
    if (l.forbiddenBoundary > 0) return s("forbidden");
    const d = t.vertices_params;
    return u.verticesParamsMismatch(d) > 0 ? s("verticesParams") : u.worldFileMismatches() > 0 ? s("inconsistent") : (this.mesh = u, this.meshFailure = void 0, c && Wo(u), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Us(this.mesh, [], this.yaxisMode === ot.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    const { mesh: r } = s, i = r.audit();
    e.badTriangles = i.bad.length, e.forwFolds = i.forwFolds, e.nonManifoldEdges = i.nonManifoldEdges, e.indexMatches = i.indexMatches && i.badMatches && i.orphanVertices === 0, e.boundarySimple = i.boundarySimple && s.worldFileMismatches() === 0, e.missingRequiredEdges = i.missingRequired, e.boundaryOnlyTriangles = i.forbiddenBoundary, e.remainingForbiddenTriangles = i.forbiddenEdge;
    const o = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Ln();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(o)));
      let c = 0, f = 0;
      const u = o.yaxisMode === ot.YAXIS_FOLLOW;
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
      e.sweepKinks += ze(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Ks && e.gcpRoundTrip.backward <= Ks || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
      (r) => we(r)
    );
    this.tins.bakw = yt(t);
    const e = {};
    this.tins.forw.features.forEach((r, i) => {
      const o = this.tins.bakw.features[i];
      or(e, { forw: r, bakw: o });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    fo(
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
      return ze(r, t);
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
  /** 地理面・紙面のどちらかでつぶれた三角形（3 点が一直線。丸めの幅の内側を含む）が残るか。 */
  hasCollapsedTriangles() {
    for (const t of this.tins?.forw?.features ?? []) {
      const e = t.geometry.coordinates[0];
      if (ge([e[0], e[1], e[2]])) return !0;
      const s = ["a", "b", "c"].map(
        (r) => t.properties[r].geom
      );
      if (ge(s)) return !0;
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
    const t = ["a", "b", "c"], e = (m) => m.map(String).sort().join("|"), s = this.tins.forw.features, r = s.map((m) => {
      const w = m.geometry.coordinates[0];
      return {
        ids: t.map((v) => m.properties[v].index),
        paper: [w[0], w[1], w[2]],
        geo: t.map((v) => m.properties[v].geom)
      };
    }), i = this.pointsSet.forw.features, o = (m) => i[m].properties.target.index, a = new Set(
      this.pointsSet.edges.map(([m, w]) => mo(o(m), o(w)))
    ), c = (this.edgeNodes ?? []).length, f = wo(r, a, c);
    if (!f) return;
    const u = new Set(f.triangles.map(({ ids: m }) => e(m))), l = (m) => u.has(e(t.map((w) => m.properties[w].index))), d = new Set(r), h = f.triangles.filter((m) => !d.has(m)).map(
      (m) => he([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => we(m));
    this.tins = {
      forw: yt([...s.filter(l), ...h]),
      bakw: yt([...g.filter(l), ...h.map((m) => we(m))])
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
    const t = this.buildPointsSet(mr(this.mesh) ? "legacy" : "perPoint");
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
      const c = this.points[a][0], f = this.points[a][1], u = $t(c, f, a);
      e.forw.push(u), e.bakw.push(Ht(u));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      xa(o[a][2], this.points.length, a), ya(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const c = o[a][2], f = Object.assign([], o[a][0]), u = Object.assign([], o[a][1]);
      if (f.length === 0 && u.length === 0) {
        s.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), u.unshift(this.points[c[0]][1]), u.push(this.points[c[1]][1]), gr(f, u, t).forEach((l, d, h) => {
        r[i] = [
          l[0],
          l[1]
        ];
        const g = $t(
          l[0],
          l[1],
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
    if (this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.rebuildAll(), this.relieveCollapsedTriangles(), this.finalizeStrictStatus() && this.rebuildAll(ot.MODE_LOOSE), this.incremental) {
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
    const u = {
      forw: yt([...i.forw]),
      bakw: yt([...i.bakw])
    }, l = Ce(
      u.forw,
      i.edges,
      "target"
    ), d = Ce(
      u.bakw,
      i.edges,
      "target"
    );
    if (l.features.length === 0 || d.features.length === 0)
      throw "TOO LINEAR1";
    const h = Kr(u.forw), g = ss(u.forw);
    if (!g) throw "TOO LINEAR2";
    const p = {}, k = g.geometry.coordinates[0];
    let S;
    try {
      S = k.map((F) => ({
        forw: F,
        bakw: on(re(F), l)
      })), S.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const b = ss(u.bakw);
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
      bakw: on(h, l)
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
      maxy: f
    }, E = e === ot.MODE_STRICT || e === ot.MODE_AUTO, x = (F, $, L) => {
      if (!E || this.isStrict() || !F.boundary) return { result: F };
      const U = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: v.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), X = (st) => {
        i.forw.splice(0, i.forw.length, ...st.raw[0]), i.bakw.splice(0, i.bakw.length, ...st.raw[1]), v.splice(0, v.length, ...st.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...st.edgeNodes), this.restoreBuild(st.build), this.supplementRecords = st.supplementRecords, this.lastSupplementDiagnostics = st.supplementDiagnostics;
      }, Y = U(), q = this.attemptTotal, W = () => this.attemptTotal - q, K = (st, P) => {
        const V = P.map(([Q]) => Q), G = P.map(([, Q]) => Q);
        return (st[0] === Math.min(...V) || st[0] === Math.max(...V)) && (st[1] === Math.min(...G) || st[1] === Math.max(...G));
      }, tt = (st) => {
        i.forw.splice(0, i.forw.length, ...Y.raw[0]), i.bakw.splice(0, i.bakw.length, ...Y.raw[1]), v.splice(0, v.length, ...Y.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...Y.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const P = L(st);
        return { built: P, strict: P.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), J = F.boundary.vertices.map(({ forw: st }) => st), et = new Set(
        J.filter((st) => !K(st, J)).map((st) => qe(st, m.forw))
      );
      try {
        let st = F;
        for (let P = 0; P < da && !(W() + $ >= Gs * $); P++) {
          const V = st.boundary.vertices.map(({ forw: it }) => it), G = H.size;
          for (const it of Oi(this.tins.forw)) {
            if (K(it, V)) continue;
            const ht = qe(it, m.forw);
            for (let kt = -js; kt <= js; kt++) H.add((ht + kt + 36) % 36);
          }
          if (H.size === G || H.size >= pa) break;
          const Q = tt({ skipBins: new Set(H) });
          if (!Q.built.boundary)
            return X(Y), { result: F };
          if (Q.strict) {
            let it = { result: Q.built, state: U() };
            for (const ht of ma(H)) {
              if (!ht.some((Qt) => et.has(Qt))) continue;
              if (W() >= ga * $) break;
              const kt = new Set([...H].filter((Qt) => !ht.includes(Qt))), Ct = tt({ skipBins: kt });
              if (Ct.strict) {
                for (const Qt of ht) H.delete(Qt);
                it = { result: Ct.built, state: U() };
              }
            }
            return X(it.state), { result: it.result, kind: "thinned" };
          }
          st = Q.built;
        }
        if (W() < Gs * $) {
          const P = tt({ cornersOnly: !0 });
          if (P.strict) return { result: P.built, kind: "corners" };
        }
      } catch {
      }
      return X(Y), { result: F };
    }, A = this.incrementalRebuild && !this.localRebuildDisabled && E, T = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? T : void 0;
    let B;
    const z = i.forw.length, _ = (F, $, L, U, X) => {
      const Y = F ? { ...M, ring: F } : M, q = a - o, W = f - c, K = ie(i.forw.map(({ geometry: V }) => V.coordinates)), tt = K.filter((V) => !$.has(be(V))), H = i.forw.slice(z).map((V) => ({
        index: V.properties.target.index,
        forw: V.geometry.coordinates,
        bakw: V.properties.target.geom
      }));
      let J;
      for (const V of Fn) {
        const G = L.get(V) ?? { forwReuse: {} };
        L.set(V, G);
        const Q = G.vertices ?? (G.vertices = U({
          ...Y,
          minx: o - V * q,
          maxx: a + V * q,
          miny: c - V * W,
          maxy: f + V * W
        }, !0));
        if (X) {
          if (Q.length < 4 || !Q.every(({ bakw: Ct }) => Ct.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !de(Q.map((Ct) => Ct.forw), m.forw, -1) || !de(Q.map((Ct) => Ct.bakw), m.bakw, 1)
        ) continue;
        const it = Eo(B), ht = fr(it, { vertices: Q, addPoints: H, hull: tt, forwOnly: !0 });
        if (!ht.ok) continue;
        it.mesh.repairBad(), it.mesh.bad.size > 0 && it.mesh.bad.size <= wa && it.mesh.healBad();
        const kt = Ao(it);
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
      const st = an(_o(J.build));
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
      if (!this.localTins.has(this.tins) || (T.adoptedLocal = !0, this.tins.bakw = yt(this.tins.forw.features.map((U) => we(U))), this.tins.forw.features.every((U) => {
        const { a: X, b: Y, c: q } = U.properties, [W, K, tt] = U.geometry.coordinates[0];
        return Math.sign(ct(W[0], W[1], K[0], K[1], tt[0], tt[1])) * Math.sign(ct(X.geom[0], X.geom[1], Y.geom[0], Y.geom[1], q.geom[0], q.geom[1])) === F;
      }) && ["forw", "bakw"].every(
        (U) => ze(
          this.tins[U].features.map((X) => X.geometry.coordinates[0]),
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
      const L = this.captureBuild(), U = performance.now(), X = $();
      return T.localMs += performance.now() - U, X && T.localAttempts++, X && this.isStrict() ? X : (this.restoreBuild(L), F);
    };
    if (r) {
      this.stateTriangle = void 0;
      const F = this.yaxisMode === ot.YAXIS_FOLLOW, $ = F ? 1 : -1, L = (H) => {
        const [J, et] = Hs(r, H);
        return [J, F ? -et : et];
      }, U = (H) => sr(H, L), X = (H) => this.buildWithSupplements(e, i, v, (J, et, st) => (P) => {
        if (B) {
          const Q = performance.now(), it = _(H, P, J, U, !0);
          if (T.localMs += performance.now() - Q, it)
            return T.localAttempts++, { boundary: it.boundary };
          T.localFailures++;
        }
        T.fullAttempts++;
        const V = B !== void 0, G = { boundary: ls(
          H ? { ...M, ring: H } : M,
          U,
          i,
          this.points.length,
          {
            orientation: $,
            accept: (Q) => Q.hasMapBoundary ? (A && !B && !H && !st && P.size === 0 && i.forw.length === z && Q.hasBoundary && (B = Ts(
              [...i.forw, ...Q.vertices.map(({ forw: it, bakw: ht }, kt) => $t(it, ht, `b${kt}`))],
              Q.forw,
              i.edges,
              this.points.length,
              $
            )), this.buildTin(i, Q.vertices, et, Q, P.size > 0, st), (this.strict_status !== ot.STATUS_LOOSE || Q.hasBoundary) && Ye(this.tins.forw, $) === 0 && Ye(this.tins.bakw, $) === 0) : !1
          },
          P,
          J
        ) };
        return V || !B || !G.boundary ? G : I(G, () => {
          const Q = _(H, P, J, U, !0);
          return Q && { boundary: Q.boundary };
        });
      }), Y = this.attemptTotal, q = X(), W = this.attemptTotal - Y, { result: { boundary: K }, kind: tt } = x(q, W, X);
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
    const R = this.vertexMode === ot.VERTEX_BIRDEYE ? nr : er;
    let C, D, N;
    if (s) {
      const F = (X) => this.buildWithSupplements(e, i, v, (Y, q, W) => (K) => {
        if (B) {
          const st = performance.now(), P = _(X, K, Y, R, !1);
          if (T.localMs += performance.now() - st, P)
            return T.localAttempts++, P;
          T.localFailures++;
        }
        T.fullAttempts++;
        const tt = X ? { ...M, ring: X } : M, H = ls(
          tt,
          R,
          i,
          this.points.length,
          void 0,
          K,
          Y
        ), J = B !== void 0;
        A && !B && !X && !W && K.size === 0 && i.forw.length === z && H?.hasBoundary && (B = Ts(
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
            q,
            H,
            K.size > 0,
            W
          )
        };
        return J || !B ? et : I(et, () => _(X, K, Y, R, !1));
      }), $ = this.attemptTotal, L = F(), U = x(L, this.attemptTotal - $, F);
      if ({ boundary: C, verticesList: D } = U.result, N = U.kind, !O(-1)) return;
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
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = C && N ? { ...C.diagnostics, ringRescue: N } : C?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    const o = (v, M, E) => {
      const x = r(v, M, E);
      return (A) => (i++, this.attemptTotal++, x(A));
    }, a = (v) => this.buildWithHull(v, o(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), u = i;
    let l = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = kn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const h = this.edgeNodes.length, g = e.forw.length, p = s.length;
    let k = [], S;
    const b = (v, M) => v.length === M.length && v.every((E, x) => E.every((A, T) => A[0] === M[x][T][0] && A[1] === M[x][T][1])), y = (v) => {
      e.forw.length = g, e.bakw.length = g, s.length = p, this.edgeNodes.length = h;
      for (const [M, E] of v) {
        const x = $t(M, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([M, E]), e.forw.push(x), e.bakw.push(Ht(x)), s.push({ forw: M, bakw: E });
      }
      k = v;
    }, w = Co({
      edgeBase: h,
      baseCost: u,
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
          A = this.buildWithHull(c, (T) => {
            if (i - x >= M) throw Ws;
            return o(E, c, !1)(T);
          });
        } catch (T) {
          if (T !== Ws) throw T;
          l += i - x;
          return;
        }
        if (l += i - x, !(!A.boundary || this.strict_status !== ot.STATUS_STRICT))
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
    const s = /* @__PURE__ */ new Map();
    let r;
    const i = (p) => [...p].sort().join(","), o = (p, k = !1) => {
      const S = i(p), b = s.get(S);
      if (b) return b;
      const y = e(p), m = {
        value: y,
        strict: y.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (m.strict || k) && (m.state = this.captureBuild()), s.set(S, m), r = m, m;
    }, a = (p) => (r !== p && this.restoreBuild(p.state), r = p, p.value), c = o(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const u = new Set(c.value.boundary.forwHull.all.map(be)), l = () => this.pointsSet.forw.features.map(
      (p) => p.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let h = c, g;
    for (let p = 0; p < ha; p++) {
      const k = xo(
        this.tins.forw,
        h.value.boundary.forwHull.applied,
        l()
      ).filter((S) => !d.has(be(S)));
      if (k.length === 0) break;
      for (const S of k) d.add(be(S));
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
    if (d.size < u.size) {
      const p = o(u);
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
  buildTin(t, e, s, r, i = !1, o = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, u = e[c].bakw, l = $t(f, u, `b${c}`), d = Ht(l);
      a.forw.push(l), a.bakw.push(d);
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
function ba(n, t) {
  if (!Array.isArray(n) || !Se(n[0]) || !Se(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Tn}`
    );
}
function ya(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(Se))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Tn}`
      );
  const r = On(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function xa(n, t, e) {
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
  Ut as EDGE_REQUIRED,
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
  Ys as format_version,
  aa as insertEdge,
  ra as insertPoint,
  or as insertSearchIndex,
  Vs as meshFromCompiled,
  sa as movePoint,
  ca as removeEdge,
  ia as removePoint,
  fa as replaceEdgeNodes,
  cs as vertexCalc
};

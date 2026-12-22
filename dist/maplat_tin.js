import { counterTri as fe, worldFileToCrs as tr, Transform as Vn, validateWorldFile as Mr, normalizeEdges as zn, rotateVerticesTriangle as Ie, transformArr as an } from "@maplat/transform";
function Se(n, t, e = {}) {
  const s = { type: "Feature" };
  return (e.id === 0 || e.id) && (s.id = e.id), e.bbox && (s.bbox = e.bbox), s.properties = t || {}, s.geometry = n, s;
}
function ie(n, t, e = {}) {
  if (!n)
    throw new Error("coordinates is required");
  if (!Array.isArray(n))
    throw new Error("coordinates must be an Array");
  if (n.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Un(n[0]) || !Un(n[1]))
    throw new Error("coordinates must contain numbers");
  return Se({
    type: "Point",
    coordinates: n
  }, t, e);
}
function de(n, t, e = {}) {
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
  return Se({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function Xn(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return Se({
    type: "LineString",
    coordinates: n
  }, t, e);
}
function bt(n, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = n, e;
}
function Un(n) {
  return !isNaN(n) && n !== null && !Array.isArray(n);
}
function Er(n) {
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
function _r(n) {
  return n.type === "Feature" ? n.geometry : n;
}
function Nn(n, t, e) {
  if (n !== null)
    for (var s, r, i, o, a, c, f, u = 0, l = 0, d, h = n.type, g = h === "FeatureCollection", p = h === "Feature", b = g ? n.features.length : 1, M = 0; M < b; M++) {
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
                    M,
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
                      M,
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
                        M,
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
const Mt = 11102230246251565e-32, Z = 134217729, er = (3 + 8 * Mt) * Mt;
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
function Bt(n, t, e, s, r, i, o, a) {
  return yt(yt(n, t, e, s, o), o, r, i, a);
}
function j(n, t, e, s) {
  let r, i, o, a, c, f, u, l, d, h, g;
  u = Z * e, h = u - (u - e), g = e - h;
  let p = t[0];
  r = p * e, u = Z * p, l = u - (u - p), d = p - l, o = d * g - (r - l * h - d * h - l * g);
  let b = 0;
  o !== 0 && (s[b++] = o);
  for (let M = 1; M < n; M++)
    p = t[M], a = p * e, u = Z * p, l = u - (u - p), d = p - l, c = d * g - (a - l * h - d * h - l * g), i = r + c, f = i - r, o = r - (i - f) + (c - f), o !== 0 && (s[b++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[b++] = o);
  return (r !== 0 || b === 0) && (s[b++] = r), b;
}
function nr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function ft(n) {
  return new Float64Array(n);
}
const Ar = (3 + 16 * Mt) * Mt, Ir = (2 + 12 * Mt) * Mt, Tr = (9 + 64 * Mt) * Mt * Mt, ae = ft(4), qn = ft(8), Yn = ft(12), jn = ft(16), Et = ft(4);
function Nr(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, b, M, x, k, m, w, v, S, E;
  const y = n - r, _ = e - r, T = t - i, B = s - i;
  m = y * B, d = Z * y, h = d - (d - y), g = y - h, d = Z * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = T * _, d = Z * T, h = d - (d - T), g = T - h, d = Z * _, p = d - (d - _), b = _ - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, ae[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, ae[1] = k - (M + l) + (l - v), E = x + M, l = E - x, ae[2] = x - (E - l) + (M - l), ae[3] = E;
  let V = nr(4, ae), A = Ir * o;
  if (V >= A || -V >= A || (l = n - y, a = n - (y + l) + (l - r), l = e - _, f = e - (_ + l) + (l - r), l = t - T, c = t - (T + l) + (l - i), l = s - B, u = s - (B + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (A = Tr * o + er * Math.abs(V), V += y * u + B * a - (T * f + _ * c), V >= A || -V >= A)) return V;
  m = a * B, d = Z * a, h = d - (d - a), g = a - h, d = Z * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = c * _, d = Z * c, h = d - (d - c), g = c - h, d = Z * _, p = d - (d - _), b = _ - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, Et[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, Et[1] = k - (M + l) + (l - v), E = x + M, l = E - x, Et[2] = x - (E - l) + (M - l), Et[3] = E;
  const O = yt(4, ae, 4, Et, qn);
  m = y * u, d = Z * y, h = d - (d - y), g = y - h, d = Z * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = T * f, d = Z * T, h = d - (d - T), g = T - h, d = Z * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, Et[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, Et[1] = k - (M + l) + (l - v), E = x + M, l = E - x, Et[2] = x - (E - l) + (M - l), Et[3] = E;
  const I = yt(O, qn, 4, Et, Yn);
  m = a * u, d = Z * a, h = d - (d - a), g = a - h, d = Z * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = Z * c, h = d - (d - c), g = c - h, d = Z * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, Et[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, Et[1] = k - (M + l) + (l - v), E = x + M, l = E - x, Et[2] = x - (E - l) + (M - l), Et[3] = E;
  const R = yt(I, Yn, 4, Et, jn);
  return jn[R - 1];
}
function ct(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a, f = Math.abs(o + a);
  return Math.abs(c) >= Ar * f ? c : -Nr(n, t, e, s, r, i, f);
}
const Or = (10 + 96 * Mt) * Mt, Fr = (4 + 48 * Mt) * Mt, Br = (44 + 576 * Mt) * Mt * Mt, Yt = ft(4), jt = ft(4), Gt = ft(4), Dt = ft(4), Lt = ft(4), $t = ft(4), _t = ft(4), At = ft(4), cn = ft(8), fn = ft(8), ln = ft(8), un = ft(8), hn = ft(8), dn = ft(8), Te = ft(8), Ne = ft(8), Oe = ft(8), te = ft(4), ee = ft(4), ne = ft(4), nt = ft(8), it = ft(16), dt = ft(16), gt = ft(16), lt = ft(32), Wt = ft(32), wt = ft(48), Nt = ft(64);
let he = ft(1152), gn = ft(1152);
function vt(n, t, e) {
  n = yt(n, he, t, e, gn);
  const s = he;
  return he = gn, gn = s, n;
}
function Rr(n, t, e, s, r, i, o, a, c) {
  let f, u, l, d, h, g, p, b, M, x, k, m, w, v, S, E, y, _, T, B, V, A, O, I, R, P, D, N, F, X, L, U, z, q, Y;
  const W = n - o, K = e - o, tt = r - o, H = t - a, J = s - a, et = i - a;
  L = K * et, O = Z * K, I = O - (O - K), R = K - I, O = Z * et, P = O - (O - et), D = et - P, U = R * D - (L - I * P - R * P - I * D), z = tt * J, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * J, P = O - (O - J), D = J - P, q = R * D - (z - I * P - R * P - I * D), N = U - q, A = U - N, Yt[0] = U - (N + A) + (A - q), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X - z, A = X - N, Yt[1] = X - (N + A) + (A - z), Y = F + N, A = Y - F, Yt[2] = F - (Y - A) + (N - A), Yt[3] = Y, L = tt * H, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * H, P = O - (O - H), D = H - P, U = R * D - (L - I * P - R * P - I * D), z = W * et, O = Z * W, I = O - (O - W), R = W - I, O = Z * et, P = O - (O - et), D = et - P, q = R * D - (z - I * P - R * P - I * D), N = U - q, A = U - N, jt[0] = U - (N + A) + (A - q), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X - z, A = X - N, jt[1] = X - (N + A) + (A - z), Y = F + N, A = Y - F, jt[2] = F - (Y - A) + (N - A), jt[3] = Y, L = W * J, O = Z * W, I = O - (O - W), R = W - I, O = Z * J, P = O - (O - J), D = J - P, U = R * D - (L - I * P - R * P - I * D), z = K * H, O = Z * K, I = O - (O - K), R = K - I, O = Z * H, P = O - (O - H), D = H - P, q = R * D - (z - I * P - R * P - I * D), N = U - q, A = U - N, Gt[0] = U - (N + A) + (A - q), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X - z, A = X - N, Gt[1] = X - (N + A) + (A - z), Y = F + N, A = Y - F, Gt[2] = F - (Y - A) + (N - A), Gt[3] = Y, f = yt(
    yt(
      yt(
        j(j(4, Yt, W, nt), nt, W, it),
        it,
        j(j(4, Yt, H, nt), nt, H, dt),
        dt,
        lt
      ),
      lt,
      yt(
        j(j(4, jt, K, nt), nt, K, it),
        it,
        j(j(4, jt, J, nt), nt, J, dt),
        dt,
        Wt
      ),
      Wt,
      Nt
    ),
    Nt,
    yt(
      j(j(4, Gt, tt, nt), nt, tt, it),
      it,
      j(j(4, Gt, et, nt), nt, et, dt),
      dt,
      lt
    ),
    lt,
    he
  );
  let st = nr(f, he), C = Fr * c;
  if (st >= C || -st >= C || (A = n - W, u = n - (W + A) + (A - o), A = t - H, h = t - (H + A) + (A - a), A = e - K, l = e - (K + A) + (A - o), A = s - J, g = s - (J + A) + (A - a), A = r - tt, d = r - (tt + A) + (A - o), A = i - et, p = i - (et + A) + (A - a), u === 0 && l === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (C = Br * c + er * Math.abs(st), st += (W * W + H * H) * (K * p + et * l - (J * d + tt * g)) + 2 * (W * u + H * h) * (K * et - J * tt) + ((K * K + J * J) * (tt * h + H * d - (et * u + W * p)) + 2 * (K * l + J * g) * (tt * H - et * W)) + ((tt * tt + et * et) * (W * g + J * u - (H * l + K * h)) + 2 * (tt * d + et * p) * (W * J - H * K)), st >= C || -st >= C))
    return st;
  if ((l !== 0 || g !== 0 || d !== 0 || p !== 0) && (L = W * W, O = Z * W, I = O - (O - W), R = W - I, U = R * R - (L - I * I - (I + I) * R), z = H * H, O = Z * H, I = O - (O - H), R = H - I, q = R * R - (z - I * I - (I + I) * R), N = U + q, A = N - U, Dt[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, Dt[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, Dt[2] = F - (Y - A) + (N - A), Dt[3] = Y), (d !== 0 || p !== 0 || u !== 0 || h !== 0) && (L = K * K, O = Z * K, I = O - (O - K), R = K - I, U = R * R - (L - I * I - (I + I) * R), z = J * J, O = Z * J, I = O - (O - J), R = J - I, q = R * R - (z - I * I - (I + I) * R), N = U + q, A = N - U, Lt[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, Lt[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, Lt[2] = F - (Y - A) + (N - A), Lt[3] = Y), (u !== 0 || h !== 0 || l !== 0 || g !== 0) && (L = tt * tt, O = Z * tt, I = O - (O - tt), R = tt - I, U = R * R - (L - I * I - (I + I) * R), z = et * et, O = Z * et, I = O - (O - et), R = et - I, q = R * R - (z - I * I - (I + I) * R), N = U + q, A = N - U, $t[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, $t[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, $t[2] = F - (Y - A) + (N - A), $t[3] = Y), u !== 0 && (b = j(4, Yt, u, cn), f = vt(f, Bt(
    j(b, cn, 2 * W, it),
    it,
    j(j(4, $t, u, nt), nt, J, dt),
    dt,
    j(j(4, Lt, u, nt), nt, -et, gt),
    gt,
    lt,
    wt
  ), wt)), h !== 0 && (M = j(4, Yt, h, fn), f = vt(f, Bt(
    j(M, fn, 2 * H, it),
    it,
    j(j(4, Lt, h, nt), nt, tt, dt),
    dt,
    j(j(4, $t, h, nt), nt, -K, gt),
    gt,
    lt,
    wt
  ), wt)), l !== 0 && (x = j(4, jt, l, ln), f = vt(f, Bt(
    j(x, ln, 2 * K, it),
    it,
    j(j(4, Dt, l, nt), nt, et, dt),
    dt,
    j(j(4, $t, l, nt), nt, -H, gt),
    gt,
    lt,
    wt
  ), wt)), g !== 0 && (k = j(4, jt, g, un), f = vt(f, Bt(
    j(k, un, 2 * J, it),
    it,
    j(j(4, $t, g, nt), nt, W, dt),
    dt,
    j(j(4, Dt, g, nt), nt, -tt, gt),
    gt,
    lt,
    wt
  ), wt)), d !== 0 && (m = j(4, Gt, d, hn), f = vt(f, Bt(
    j(m, hn, 2 * tt, it),
    it,
    j(j(4, Lt, d, nt), nt, H, dt),
    dt,
    j(j(4, Dt, d, nt), nt, -J, gt),
    gt,
    lt,
    wt
  ), wt)), p !== 0 && (w = j(4, Gt, p, dn), f = vt(f, Bt(
    j(w, dn, 2 * et, it),
    it,
    j(j(4, Dt, p, nt), nt, K, dt),
    dt,
    j(j(4, Lt, p, nt), nt, -W, gt),
    gt,
    lt,
    wt
  ), wt)), u !== 0 || h !== 0) {
    if (l !== 0 || g !== 0 || d !== 0 || p !== 0 ? (L = l * et, O = Z * l, I = O - (O - l), R = l - I, O = Z * et, P = O - (O - et), D = et - P, U = R * D - (L - I * P - R * P - I * D), z = K * p, O = Z * K, I = O - (O - K), R = K - I, O = Z * p, P = O - (O - p), D = p - P, q = R * D - (z - I * P - R * P - I * D), N = U + q, A = N - U, _t[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, _t[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, _t[2] = F - (Y - A) + (N - A), _t[3] = Y, L = d * -J, O = Z * d, I = O - (O - d), R = d - I, O = Z * -J, P = O - (O - -J), D = -J - P, U = R * D - (L - I * P - R * P - I * D), z = tt * -g, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * -g, P = O - (O - -g), D = -g - P, q = R * D - (z - I * P - R * P - I * D), N = U + q, A = N - U, At[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, At[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, At[2] = F - (Y - A) + (N - A), At[3] = Y, S = yt(4, _t, 4, At, Ne), L = l * p, O = Z * l, I = O - (O - l), R = l - I, O = Z * p, P = O - (O - p), D = p - P, U = R * D - (L - I * P - R * P - I * D), z = d * g, O = Z * d, I = O - (O - d), R = d - I, O = Z * g, P = O - (O - g), D = g - P, q = R * D - (z - I * P - R * P - I * D), N = U - q, A = U - N, ee[0] = U - (N + A) + (A - q), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X - z, A = X - N, ee[1] = X - (N + A) + (A - z), Y = F + N, A = Y - F, ee[2] = F - (Y - A) + (N - A), ee[3] = Y, _ = 4) : (Ne[0] = 0, S = 1, ee[0] = 0, _ = 1), u !== 0) {
      const $ = j(S, Ne, u, gt);
      f = vt(f, yt(
        j(b, cn, u, it),
        it,
        j($, gt, 2 * W, lt),
        lt,
        wt
      ), wt);
      const G = j(_, ee, u, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * W, it),
        it,
        j(G, nt, u, dt),
        dt,
        j($, gt, u, lt),
        lt,
        Wt,
        Nt
      ), Nt), g !== 0 && (f = vt(f, j(j(4, $t, u, nt), nt, g, it), it)), p !== 0 && (f = vt(f, j(j(4, Lt, -u, nt), nt, p, it), it));
    }
    if (h !== 0) {
      const $ = j(S, Ne, h, gt);
      f = vt(f, yt(
        j(M, fn, h, it),
        it,
        j($, gt, 2 * H, lt),
        lt,
        wt
      ), wt);
      const G = j(_, ee, h, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * H, it),
        it,
        j(G, nt, h, dt),
        dt,
        j($, gt, h, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  if (l !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || u !== 0 || h !== 0 ? (L = d * H, O = Z * d, I = O - (O - d), R = d - I, O = Z * H, P = O - (O - H), D = H - P, U = R * D - (L - I * P - R * P - I * D), z = tt * h, O = Z * tt, I = O - (O - tt), R = tt - I, O = Z * h, P = O - (O - h), D = h - P, q = R * D - (z - I * P - R * P - I * D), N = U + q, A = N - U, _t[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, _t[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, _t[2] = F - (Y - A) + (N - A), _t[3] = Y, B = -et, V = -p, L = u * B, O = Z * u, I = O - (O - u), R = u - I, O = Z * B, P = O - (O - B), D = B - P, U = R * D - (L - I * P - R * P - I * D), z = W * V, O = Z * W, I = O - (O - W), R = W - I, O = Z * V, P = O - (O - V), D = V - P, q = R * D - (z - I * P - R * P - I * D), N = U + q, A = N - U, At[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, At[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, At[2] = F - (Y - A) + (N - A), At[3] = Y, E = yt(4, _t, 4, At, Oe), L = d * h, O = Z * d, I = O - (O - d), R = d - I, O = Z * h, P = O - (O - h), D = h - P, U = R * D - (L - I * P - R * P - I * D), z = u * p, O = Z * u, I = O - (O - u), R = u - I, O = Z * p, P = O - (O - p), D = p - P, q = R * D - (z - I * P - R * P - I * D), N = U - q, A = U - N, ne[0] = U - (N + A) + (A - q), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X - z, A = X - N, ne[1] = X - (N + A) + (A - z), Y = F + N, A = Y - F, ne[2] = F - (Y - A) + (N - A), ne[3] = Y, T = 4) : (Oe[0] = 0, E = 1, ne[0] = 0, T = 1), l !== 0) {
      const $ = j(E, Oe, l, gt);
      f = vt(f, yt(
        j(x, ln, l, it),
        it,
        j($, gt, 2 * K, lt),
        lt,
        wt
      ), wt);
      const G = j(T, ne, l, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * K, it),
        it,
        j(G, nt, l, dt),
        dt,
        j($, gt, l, lt),
        lt,
        Wt,
        Nt
      ), Nt), p !== 0 && (f = vt(f, j(j(4, Dt, l, nt), nt, p, it), it)), h !== 0 && (f = vt(f, j(j(4, $t, -l, nt), nt, h, it), it));
    }
    if (g !== 0) {
      const $ = j(E, Oe, g, gt);
      f = vt(f, yt(
        j(k, un, g, it),
        it,
        j($, gt, 2 * J, lt),
        lt,
        wt
      ), wt);
      const G = j(T, ne, g, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * J, it),
        it,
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
    if (u !== 0 || h !== 0 || l !== 0 || g !== 0 ? (L = u * J, O = Z * u, I = O - (O - u), R = u - I, O = Z * J, P = O - (O - J), D = J - P, U = R * D - (L - I * P - R * P - I * D), z = W * g, O = Z * W, I = O - (O - W), R = W - I, O = Z * g, P = O - (O - g), D = g - P, q = R * D - (z - I * P - R * P - I * D), N = U + q, A = N - U, _t[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, _t[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, _t[2] = F - (Y - A) + (N - A), _t[3] = Y, B = -H, V = -h, L = l * B, O = Z * l, I = O - (O - l), R = l - I, O = Z * B, P = O - (O - B), D = B - P, U = R * D - (L - I * P - R * P - I * D), z = K * V, O = Z * K, I = O - (O - K), R = K - I, O = Z * V, P = O - (O - V), D = V - P, q = R * D - (z - I * P - R * P - I * D), N = U + q, A = N - U, At[0] = U - (N - A) + (q - A), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X + z, A = N - X, At[1] = X - (N - A) + (z - A), Y = F + N, A = Y - F, At[2] = F - (Y - A) + (N - A), At[3] = Y, v = yt(4, _t, 4, At, Te), L = u * g, O = Z * u, I = O - (O - u), R = u - I, O = Z * g, P = O - (O - g), D = g - P, U = R * D - (L - I * P - R * P - I * D), z = l * h, O = Z * l, I = O - (O - l), R = l - I, O = Z * h, P = O - (O - h), D = h - P, q = R * D - (z - I * P - R * P - I * D), N = U - q, A = U - N, te[0] = U - (N + A) + (A - q), F = L + N, A = F - L, X = L - (F - A) + (N - A), N = X - z, A = X - N, te[1] = X - (N + A) + (A - z), Y = F + N, A = Y - F, te[2] = F - (Y - A) + (N - A), te[3] = Y, y = 4) : (Te[0] = 0, v = 1, te[0] = 0, y = 1), d !== 0) {
      const $ = j(v, Te, d, gt);
      f = vt(f, yt(
        j(m, hn, d, it),
        it,
        j($, gt, 2 * tt, lt),
        lt,
        wt
      ), wt);
      const G = j(y, te, d, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * tt, it),
        it,
        j(G, nt, d, dt),
        dt,
        j($, gt, d, lt),
        lt,
        Wt,
        Nt
      ), Nt), h !== 0 && (f = vt(f, j(j(4, Lt, d, nt), nt, h, it), it)), g !== 0 && (f = vt(f, j(j(4, Dt, -d, nt), nt, g, it), it));
    }
    if (p !== 0) {
      const $ = j(v, Te, p, gt);
      f = vt(f, yt(
        j(w, dn, p, it),
        it,
        j($, gt, 2 * et, lt),
        lt,
        wt
      ), wt);
      const G = j(y, te, p, nt);
      f = vt(f, Bt(
        j(G, nt, 2 * et, it),
        it,
        j(G, nt, p, dt),
        dt,
        j($, gt, p, lt),
        lt,
        Wt,
        Nt
      ), Nt);
    }
  }
  return he[f - 1];
}
function Qe(n, t, e, s, r, i, o, a) {
  const c = n - o, f = e - o, u = r - o, l = t - a, d = s - a, h = i - a, g = f * h, p = u * d, b = c * c + l * l, M = u * l, x = c * h, k = f * f + d * d, m = c * d, w = f * l, v = u * u + h * h, S = b * (g - p) + k * (M - x) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * b + (Math.abs(M) + Math.abs(x)) * k + (Math.abs(m) + Math.abs(w)) * v, y = Or * E;
  return S > y || -S > y ? S : Rr(n, t, e, s, r, i, o, a, E);
}
function Cr(n, t) {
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
  const s = Er(n), r = _r(t), i = r.type, o = t.bbox;
  let a = r.coordinates;
  if (o && Pr(s, o) === !1)
    return !1;
  i === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = Cr(s, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function Pr(n, t) {
  return t[0] <= n[0] && t[1] <= n[1] && t[2] >= n[0] && t[3] >= n[1];
}
class On {
  constructor(t = [], e = Dr) {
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
function Dr(n, t) {
  return n < t ? -1 : n > t ? 1 : 0;
}
const Lr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: On
}, Symbol.toStringTag, { value: "Module" })), qt = 11102230246251565e-32, St = 134217729, $r = (3 + 8 * qt) * qt;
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
function Vr(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Ae(n) {
  return new Float64Array(n);
}
const zr = (3 + 16 * qt) * qt, Xr = (2 + 12 * qt) * qt, Ur = (9 + 64 * qt) * qt * qt, ce = Ae(4), Gn = Ae(8), Wn = Ae(12), Kn = Ae(16), It = Ae(4);
function qr(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, b, M, x, k, m, w, v, S, E;
  const y = n - r, _ = e - r, T = t - i, B = s - i;
  m = y * B, d = St * y, h = d - (d - y), g = y - h, d = St * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = T * _, d = St * T, h = d - (d - T), g = T - h, d = St * _, p = d - (d - _), b = _ - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, ce[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, ce[1] = k - (M + l) + (l - v), E = x + M, l = E - x, ce[2] = x - (E - l) + (M - l), ce[3] = E;
  let V = Vr(4, ce), A = Xr * o;
  if (V >= A || -V >= A || (l = n - y, a = n - (y + l) + (l - r), l = e - _, f = e - (_ + l) + (l - r), l = t - T, c = t - (T + l) + (l - i), l = s - B, u = s - (B + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (A = Ur * o + $r * Math.abs(V), V += y * u + B * a - (T * f + _ * c), V >= A || -V >= A)) return V;
  m = a * B, d = St * a, h = d - (d - a), g = a - h, d = St * B, p = d - (d - B), b = B - p, w = g * b - (m - h * p - g * p - h * b), v = c * _, d = St * c, h = d - (d - c), g = c - h, d = St * _, p = d - (d - _), b = _ - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, It[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, It[1] = k - (M + l) + (l - v), E = x + M, l = E - x, It[2] = x - (E - l) + (M - l), It[3] = E;
  const O = mn(4, ce, 4, It, Gn);
  m = y * u, d = St * y, h = d - (d - y), g = y - h, d = St * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = T * f, d = St * T, h = d - (d - T), g = T - h, d = St * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, It[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, It[1] = k - (M + l) + (l - v), E = x + M, l = E - x, It[2] = x - (E - l) + (M - l), It[3] = E;
  const I = mn(O, Gn, 4, It, Wn);
  m = a * u, d = St * a, h = d - (d - a), g = a - h, d = St * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = St * c, h = d - (d - c), g = c - h, d = St * f, p = d - (d - f), b = f - p, S = g * b - (v - h * p - g * p - h * b), M = w - S, l = w - M, It[0] = w - (M + l) + (l - S), x = m + M, l = x - m, k = m - (x - l) + (M - l), M = k - v, l = k - M, It[1] = k - (M + l) + (l - v), E = x + M, l = E - x, It[2] = x - (E - l) + (M - l), It[3] = E;
  const R = mn(I, Wn, 4, It, Kn);
  return Kn[R - 1];
}
function Hn(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a;
  if (o === 0 || a === 0 || o > 0 != a > 0) return c;
  const f = Math.abs(o + a);
  return Math.abs(c) >= zr * f ? c : -qr(n, t, e, s, r, i, f);
}
function Yr(n, t) {
  const e = new On([], sr);
  return Gr(n, e), Wr(e, t);
}
function sr(n, t) {
  return n.p.x > t.p.x ? 1 : n.p.x < t.p.x || n.p.x === t.p.x && (n.featureId !== t.featureId || n.ringId !== t.ringId) && n.isLeftEndpoint && !t.isLeftEndpoint ? -1 : n.p.y !== t.p.y ? n.p.y > t.p.y ? 1 : -1 : 1;
}
function jr(n, t) {
  return n.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : n.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : n.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? n.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Gr(n, t) {
  if (n.type === "FeatureCollection") {
    const e = n.features;
    for (let s = 0; s < e.length; s++)
      Jn(e[s], t);
  } else
    Jn(n, t);
}
var Fe = 0, Be = 0, Re = 0;
function Jn(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let i = 0; i < s[r].length; i++) {
      let o = s[r][i][0], a = null;
      Be = Be + 1;
      for (let c = 0; c < s[r][i].length - 1; c++) {
        a = s[r][i][c + 1];
        const f = new Qn(o, Fe, Be, Re), u = new Qn(a, Fe, Be, Re + 1);
        f.otherEvent = u, u.otherEvent = f, sr(f, u) > 0 ? (u.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, u.isLeftEndpoint = !1), t.push(f), t.push(u), o = a, Re = Re + 1;
      }
    }
  Fe = Fe + 1;
}
var Qn = class {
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
function Wr(n, t = !1) {
  const e = [], s = new On([], jr);
  for (; n.length; ) {
    const r = n.pop();
    if (r.isLeftEndpoint) {
      const i = new Kr(r);
      for (let o = 0; o < s.data.length; o++) {
        const a = s.data[o];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = Hr(i, a);
        c !== !1 && e.push(c);
      }
      s.push(i);
    } else r.isLeftEndpoint === !1 && s.pop();
  }
  return e;
}
var Kr = class {
  /** @param event must have otherEvent non-null */
  constructor(n) {
    this.leftSweepEvent = n, this.rightSweepEvent = n.otherEvent;
  }
};
function Hr(n, t) {
  if (n === null || t === null) return !1;
  const e = n.leftSweepEvent.p.x, s = n.leftSweepEvent.p.y, r = n.rightSweepEvent.p.x, i = n.rightSweepEvent.p.y, o = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, u = Hn(e, s, r, i, o, a), l = Hn(e, s, r, i, c, f);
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
    const M = e + p * (r - e), x = s + p * (i - s);
    return [M, x];
  }
  return !1;
}
function Jr(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(Se(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(Se(t));
  const o = Yr(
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
  return bt(a.map((c) => ie(c)));
}
function Qr(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Zr(n) {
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
function ti(n, t = {}) {
  let e = 0, s = 0, r = 0;
  return Nn(
    n,
    function(i) {
      e += i[0], s += i[1], r++;
    },
    !0
  ), ie([e / r, s / r], t.properties);
}
var Ce = { exports: {} }, Xe = { exports: {} }, ei = Xe.exports, Zn;
function ni() {
  return Zn || (Zn = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(ei, function() {
      function e(x, k, m, w, v) {
        (function S(E, y, _, T, B) {
          for (; T > _; ) {
            if (T - _ > 600) {
              var V = T - _ + 1, A = y - _ + 1, O = Math.log(V), I = 0.5 * Math.exp(2 * O / 3), R = 0.5 * Math.sqrt(O * I * (V - I) / V) * (A - V / 2 < 0 ? -1 : 1), P = Math.max(_, Math.floor(y - A * I / V + R)), D = Math.min(T, Math.floor(y + (V - A) * I / V + R));
              S(E, y, P, D, B);
            }
            var N = E[y], F = _, X = T;
            for (s(E, _, y), B(E[T], N) > 0 && s(E, _, T); F < X; ) {
              for (s(E, F, X), F++, X--; B(E[F], N) < 0; ) F++;
              for (; B(E[X], N) > 0; ) X--;
            }
            B(E[_], N) === 0 ? s(E, _, X) : s(E, ++X, T), X <= y && (_ = X + 1), y <= X && (T = X - 1);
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
      function u(x, k) {
        return x.minX - k.minX;
      }
      function l(x, k) {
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
        for (var m, w, v, S = this.data, E = this.toBBox(x), y = [], _ = []; S || y.length; ) {
          if (S || (S = y.pop(), w = y[y.length - 1], m = _.pop(), v = !0), S.leaf) {
            var T = o(x, S.children, k);
            if (T !== -1) return S.children.splice(T, 1), y.push(S), this._condense(y), this;
          }
          v || S.leaf || !g(S, E) ? w ? (m++, S = w.children[m], v = !1) : S = null : (y.push(S), _.push(m), m = 0, w = S, S = S.children[0]);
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
        var y = Math.ceil(S / E), _ = y * Math.ceil(Math.sqrt(E));
        M(x, k, m, _, this.compareMinX);
        for (var T = k; T <= m; T += _) {
          var B = Math.min(T + _ - 1, m);
          M(x, T, B, y, this.compareMinY);
          for (var V = T; V <= B; V += y) {
            var A = Math.min(V + y - 1, B);
            v.children.push(this._build(x, V, A, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(x, k, m, w) {
        for (; w.push(k), !k.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, S = 1 / 0, E = void 0, y = 0; y < k.children.length; y++) {
            var _ = k.children[y], T = d(_), B = (V = x, A = _, (Math.max(A.maxX, V.maxX) - Math.min(A.minX, V.minX)) * (Math.max(A.maxY, V.maxY) - Math.min(A.minY, V.minY)) - T);
            B < S ? (S = B, v = T < v ? T : v, E = _) : B === S && T < v && (v = T, E = _);
          }
          k = E || k.children[0];
        }
        var V, A;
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
        for (var w, v, S, E, y, _, T, B = 1 / 0, V = 1 / 0, A = k; A <= m - k; A++) {
          var O = c(x, 0, A, this.toBBox), I = c(x, A, m, this.toBBox), R = (v = O, S = I, E = void 0, y = void 0, _ = void 0, T = void 0, E = Math.max(v.minX, S.minX), y = Math.max(v.minY, S.minY), _ = Math.min(v.maxX, S.maxX), T = Math.min(v.maxY, S.maxY), Math.max(0, _ - E) * Math.max(0, T - y)), P = d(O) + d(I);
          R < B ? (B = R, w = A, V = P < V ? P : V) : R === B && P < V && (V = P, w = A);
        }
        return w || m - k;
      }, i.prototype._chooseSplitAxis = function(x, k, m) {
        var w = x.leaf ? this.compareMinX : u, v = x.leaf ? this.compareMinY : l;
        this._allDistMargin(x, k, m, w) < this._allDistMargin(x, k, m, v) && x.children.sort(w);
      }, i.prototype._allDistMargin = function(x, k, m, w) {
        x.children.sort(w);
        for (var v = this.toBBox, S = c(x, 0, k, v), E = c(x, m - k, m, v), y = h(S) + h(E), _ = k; _ < m - k; _++) {
          var T = x.children[_];
          f(S, x.leaf ? v(T) : T), y += h(S);
        }
        for (var B = m - k - 1; B >= k; B--) {
          var V = x.children[B];
          f(E, x.leaf ? v(V) : V), y += h(E);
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
const si = /* @__PURE__ */ Zr(Lr);
var me = { exports: {} }, wn, ts;
function ri() {
  return ts || (ts = 1, wn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = (r - s) / 2, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[s + f * 2 + 0], d = e[s + f * 2 + 1], h = e[s + u * 2 + 0], g = e[s + u * 2 + 1], p = d > o != g > o && i < (h - l) * (o - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), wn;
}
var vn, es;
function ii() {
  return es || (es = 1, vn = function(t, e, s, r) {
    var i = t[0], o = t[1], a = !1;
    s === void 0 && (s = 0), r === void 0 && (r = e.length);
    for (var c = r - s, f = 0, u = c - 1; f < c; u = f++) {
      var l = e[f + s][0], d = e[f + s][1], h = e[u + s][0], g = e[u + s][1], p = d > o != g > o && i < (h - l) * (o - d) / (g - d) + l;
      p && (a = !a);
    }
    return a;
  }), vn;
}
var ns;
function oi() {
  if (ns) return me.exports;
  ns = 1;
  var n = ri(), t = ii();
  return me.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, me.exports.nested = t, me.exports.flat = n, me.exports;
}
var ve = { exports: {} }, ai = ve.exports, ss;
function ci() {
  return ss || (ss = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(ai, function(e) {
      const r = 33306690738754706e-32;
      function i(p, b, M, x, k) {
        let m, w, v, S, E = b[0], y = x[0], _ = 0, T = 0;
        y > E == y > -E ? (m = E, E = b[++_]) : (m = y, y = x[++T]);
        let B = 0;
        if (_ < p && T < M) for (y > E == y > -E ? (v = m - ((w = E + m) - E), E = b[++_]) : (v = m - ((w = y + m) - y), y = x[++T]), m = w, v !== 0 && (k[B++] = v); _ < p && T < M; ) y > E == y > -E ? (v = m - ((w = m + E) - (S = w - m)) + (E - S), E = b[++_]) : (v = m - ((w = m + y) - (S = w - m)) + (y - S), y = x[++T]), m = w, v !== 0 && (k[B++] = v);
        for (; _ < p; ) v = m - ((w = m + E) - (S = w - m)) + (E - S), E = b[++_], m = w, v !== 0 && (k[B++] = v);
        for (; T < M; ) v = m - ((w = m + y) - (S = w - m)) + (y - S), y = x[++T], m = w, v !== 0 && (k[B++] = v);
        return m === 0 && B !== 0 || (k[B++] = m), B;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, u = o(4), l = o(8), d = o(12), h = o(16), g = o(4);
      e.orient2d = function(p, b, M, x, k, m) {
        const w = (b - m) * (M - k), v = (p - k) * (x - m), S = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return S;
        const E = Math.abs(w + v);
        return Math.abs(S) >= a * E ? S : -(function(y, _, T, B, V, A, O) {
          let I, R, P, D, N, F, X, L, U, z, q, Y, W, K, tt, H, J, et;
          const st = y - V, C = T - V, $ = _ - A, G = B - A;
          N = (tt = (L = st - (X = (F = 134217729 * st) - (F - st))) * (z = G - (U = (F = 134217729 * G) - (F - G))) - ((K = st * G) - X * U - L * U - X * z)) - (q = tt - (J = (L = $ - (X = (F = 134217729 * $) - (F - $))) * (z = C - (U = (F = 134217729 * C) - (F - C))) - ((H = $ * C) - X * U - L * U - X * z))), u[0] = tt - (q + N) + (N - J), N = (W = K - ((Y = K + q) - (N = Y - K)) + (q - N)) - (q = W - H), u[1] = W - (q + N) + (N - H), N = (et = Y + q) - Y, u[2] = Y - (et - N) + (q - N), u[3] = et;
          let Q = (function(Zt, Ln) {
            let $n = Ln[0];
            for (let on = 1; on < Zt; on++) $n += Ln[on];
            return $n;
          })(4, u), ot = c * O;
          if (Q >= ot || -Q >= ot || (I = y - (st + (N = y - st)) + (N - V), P = T - (C + (N = T - C)) + (N - V), R = _ - ($ + (N = _ - $)) + (N - A), D = B - (G + (N = B - G)) + (N - A), I === 0 && R === 0 && P === 0 && D === 0) || (ot = f * O + r * Math.abs(Q), (Q += st * D + G * I - ($ * P + C * R)) >= ot || -Q >= ot)) return Q;
          N = (tt = (L = I - (X = (F = 134217729 * I) - (F - I))) * (z = G - (U = (F = 134217729 * G) - (F - G))) - ((K = I * G) - X * U - L * U - X * z)) - (q = tt - (J = (L = R - (X = (F = 134217729 * R) - (F - R))) * (z = C - (U = (F = 134217729 * C) - (F - C))) - ((H = R * C) - X * U - L * U - X * z))), g[0] = tt - (q + N) + (N - J), N = (W = K - ((Y = K + q) - (N = Y - K)) + (q - N)) - (q = W - H), g[1] = W - (q + N) + (N - H), N = (et = Y + q) - Y, g[2] = Y - (et - N) + (q - N), g[3] = et;
          const ht = i(4, u, 4, g, l);
          N = (tt = (L = st - (X = (F = 134217729 * st) - (F - st))) * (z = D - (U = (F = 134217729 * D) - (F - D))) - ((K = st * D) - X * U - L * U - X * z)) - (q = tt - (J = (L = $ - (X = (F = 134217729 * $) - (F - $))) * (z = P - (U = (F = 134217729 * P) - (F - P))) - ((H = $ * P) - X * U - L * U - X * z))), g[0] = tt - (q + N) + (N - J), N = (W = K - ((Y = K + q) - (N = Y - K)) + (q - N)) - (q = W - H), g[1] = W - (q + N) + (N - H), N = (et = Y + q) - Y, g[2] = Y - (et - N) + (q - N), g[3] = et;
          const kt = i(ht, l, 4, g, d);
          N = (tt = (L = I - (X = (F = 134217729 * I) - (F - I))) * (z = D - (U = (F = 134217729 * D) - (F - D))) - ((K = I * D) - X * U - L * U - X * z)) - (q = tt - (J = (L = R - (X = (F = 134217729 * R) - (F - R))) * (z = P - (U = (F = 134217729 * P) - (F - P))) - ((H = R * P) - X * U - L * U - X * z))), g[0] = tt - (q + N) + (N - J), N = (W = K - ((Y = K + q) - (N = Y - K)) + (q - N)) - (q = W - H), g[1] = W - (q + N) + (N - H), N = (et = Y + q) - Y, g[2] = Y - (et - N) + (q - N), g[3] = et;
          const Pt = i(kt, d, 4, g, h);
          return h[Pt - 1];
        })(p, b, M, x, k, m, E);
      }, e.orient2dfast = function(p, b, M, x, k, m) {
        return (b - m) * (M - k) - (p - k) * (x - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(ve, ve.exports)), ve.exports;
}
var rs;
function fi() {
  if (rs) return Ce.exports;
  rs = 1;
  var n = ni(), t = si, e = oi(), s = ci().orient2d;
  t.default && (t = t.default), Ce.exports = r, Ce.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var S = h(m), E = new n(16);
    E.toBBox = function(X) {
      return {
        minX: X[0],
        minY: X[1],
        maxX: X[0],
        maxY: X[1]
      };
    }, E.compareMinX = function(X, L) {
      return X[0] - L[0];
    }, E.compareMinY = function(X, L) {
      return X[1] - L[1];
    }, E.load(m);
    for (var y = [], _ = 0, T; _ < S.length; _++) {
      var B = S[_];
      E.remove(B), T = g(B, T), y.push(T);
    }
    var V = new n(16);
    for (_ = 0; _ < y.length; _++) V.insert(d(y[_]));
    for (var A = w * w, O = v * v; y.length; ) {
      var I = y.shift(), R = I.p, P = I.next.p, D = p(R, P);
      if (!(D < O)) {
        var N = D / A;
        B = i(E, I.prev.p, R, P, I.next.next.p, N, V), B && Math.min(p(B, R), p(B, P)) <= N && (y.push(I), y.push(g(B, I)), E.remove(B), V.remove(I), V.insert(d(I)), V.insert(d(I.next)));
      }
    }
    I = T;
    var F = [];
    do
      F.push(I.p), I = I.next;
    while (I !== T);
    return F.push(I.p), F;
  }
  function i(m, w, v, S, E, y, _) {
    for (var T = new t([], o), B = m.data; B; ) {
      for (var V = 0; V < B.children.length; V++) {
        var A = B.children[V], O = B.leaf ? b(A, v, S) : a(v, S, A);
        O > y || T.push({
          node: A,
          dist: O
        });
      }
      for (; T.length && !T.peek().node.children; ) {
        var I = T.pop(), R = I.node, P = b(R, w, v), D = b(R, S, E);
        if (I.dist < P && I.dist < D && f(v, R, _) && f(S, R, _)) return R;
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
    var S = M(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (S === 0) return 0;
    var E = M(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var y = M(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (y === 0) return 0;
    var _ = M(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return _ === 0 ? 0 : Math.min(S, E, y, _);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var S = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), y = Math.max(m[0], w[0]), _ = Math.max(m[1], w[1]), T = v.search({ minX: S, minY: E, maxX: y, maxY: _ }), B = 0; B < T.length; B++)
      if (l(T[B].p, T[B].next.p, m, w)) return !1;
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
    for (var w = m[0], v = m[0], S = m[0], E = m[0], y = 0; y < m.length; y++) {
      var _ = m[y];
      _[0] < w[0] && (w = _), _[0] > S[0] && (S = _), _[1] < v[1] && (v = _), _[1] > E[1] && (E = _);
    }
    var T = [w, v, S, E], B = T.slice();
    for (y = 0; y < m.length; y++)
      e(m[y], T) || B.push(m[y]);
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
    var S = w[0], E = w[1], y = v[0] - S, _ = v[1] - E;
    if (y !== 0 || _ !== 0) {
      var T = ((m[0] - S) * y + (m[1] - E) * _) / (y * y + _ * _);
      T > 1 ? (S = v[0], E = v[1]) : T > 0 && (S += y * T, E += _ * T);
    }
    return y = m[0] - S, _ = m[1] - E, y * y + _ * _;
  }
  function M(m, w, v, S, E, y, _, T) {
    var B = v - m, V = S - w, A = _ - E, O = T - y, I = m - E, R = w - y, P = B * B + V * V, D = B * A + V * O, N = A * A + O * O, F = B * I + V * R, X = A * I + O * R, L = P * N - D * D, U, z, q, Y, W = L, K = L;
    L === 0 ? (z = 0, W = 1, Y = X, K = N) : (z = D * X - N * F, Y = P * X - D * F, z < 0 ? (z = 0, Y = X, K = N) : z > W && (z = W, Y = X + D, K = N)), Y < 0 ? (Y = 0, -F < 0 ? z = 0 : -F > P ? z = W : (z = -F, W = P)) : Y > K && (Y = K, -F + D < 0 ? z = 0 : -F + D > P ? z = W : (z = -F + D, W = P)), U = z === 0 ? 0 : z / W, q = Y === 0 ? 0 : Y / K;
    var tt = (1 - U) * m + U * v, H = (1 - U) * w + U * S, J = (1 - q) * E + q * _, et = (1 - q) * y + q * T, st = J - tt, C = et - H;
    return st * st + C * C;
  }
  function x(m, w) {
    return m[0] === w[0] ? m[1] - w[1] : m[0] - w[0];
  }
  function k(m) {
    m.sort(x);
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
  return Ce.exports;
}
var li = fi();
const ui = /* @__PURE__ */ Qr(li);
function is(n, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (Nn(n, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const s = ui(e, t.concavity);
  return s.length > 3 ? de([s], t.properties) : null;
}
const os = Math.pow(2, -52), Pe = new Uint32Array(512);
class Ze {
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
  static from(t, e = mi, s = wi) {
    const r = t.length, i = new Float64Array(r * 2);
    for (let o = 0; o < r; o++) {
      const a = t[o];
      i[2 * o] = e(a), i[2 * o + 1] = s(a);
    }
    return new Ze(i);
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
    for (let y = 0; y < o; y++) {
      const _ = t[2 * y], T = t[2 * y + 1];
      _ < a && (a = _), T < c && (c = T), _ > f && (f = _), T > u && (u = T), this._ids[y] = y;
    }
    const l = (a + f) / 2, d = (c + u) / 2;
    let h = 0, g = 0, p = 0;
    for (let y = 0, _ = 1 / 0; y < o; y++) {
      const T = bn(l, d, t[2 * y], t[2 * y + 1]);
      T < _ && (h = y, _ = T);
    }
    const b = t[2 * h], M = t[2 * h + 1];
    for (let y = 0, _ = 1 / 0; y < o; y++) {
      if (y === h) continue;
      const T = bn(b, M, t[2 * y], t[2 * y + 1]);
      T < _ && T > 0 && (g = y, _ = T);
    }
    let x = t[2 * g], k = t[2 * g + 1], m = 1 / 0;
    for (let y = 0; y < o; y++) {
      if (y === h || y === g) continue;
      const _ = gi(b, M, x, k, t[2 * y], t[2 * y + 1]);
      _ < m && (p = y, m = _);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let T = 0; T < o; T++)
        this._dists[T] = t[2 * T] - t[0] || t[2 * T + 1] - t[1];
      le(this._ids, this._dists, 0, o - 1);
      const y = new Uint32Array(o);
      let _ = 0;
      for (let T = 0, B = -1 / 0; T < o; T++) {
        const V = this._ids[T], A = this._dists[V];
        A > B && (y[_++] = V, B = A);
      }
      this.hull = y.subarray(0, _), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(b, M, x, k, w, v) < 0) {
      const y = g, _ = x, T = k;
      g = p, x = w, k = v, p = y, w = _, v = T;
    }
    const S = pi(b, M, x, k, w, v);
    this._cx = S.x, this._cy = S.y;
    for (let y = 0; y < o; y++)
      this._dists[y] = bn(t[2 * y], t[2 * y + 1], S.x, S.y);
    le(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let E = 3;
    s[h] = e[p] = g, s[g] = e[h] = p, s[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(b, M)] = h, i[this._hashKey(x, k)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let y = 0, _ = 0, T = 0; y < this._ids.length; y++) {
      const B = this._ids[y], V = t[2 * B], A = t[2 * B + 1];
      if (y > 0 && Math.abs(V - _) <= os && Math.abs(A - T) <= os || (_ = V, T = A, B === h || B === g || B === p)) continue;
      let O = 0;
      for (let N = 0, F = this._hashKey(V, A); N < this._hashSize && (O = i[(F + N) % this._hashSize], !(O !== -1 && O !== s[O])); N++)
        ;
      O = e[O];
      let I = O, R;
      for (; R = s[I], ct(V, A, t[2 * I], t[2 * I + 1], t[2 * R], t[2 * R + 1]) >= 0; )
        if (I = R, I === O) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let P = this._addTriangle(I, B, s[I], -1, -1, r[I]);
      r[B] = this._legalize(P + 2), r[I] = P, E++;
      let D = s[I];
      for (; R = s[D], ct(V, A, t[2 * D], t[2 * D + 1], t[2 * R], t[2 * R + 1]) < 0; )
        P = this._addTriangle(D, B, R, r[B], -1, r[D]), r[B] = this._legalize(P + 2), s[D] = D, E--, D = R;
      if (I === O)
        for (; R = e[I], ct(V, A, t[2 * R], t[2 * R + 1], t[2 * I], t[2 * I + 1]) < 0; )
          P = this._addTriangle(R, B, I, -1, r[I], r[R]), this._legalize(P + 2), r[R] = P, s[I] = I, E--, I = R;
      this._hullStart = e[B] = I, s[I] = e[D] = B, s[B] = D, i[this._hashKey(V, A)] = B, i[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
    }
    this.hull = new Uint32Array(E);
    for (let y = 0, _ = this._hullStart; y < E; y++)
      this.hull[y] = _, _ = s[_];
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
    return Math.floor(hi(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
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
      if (di(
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
          let k = this._hullStart;
          do {
            if (this._hullTri[k] === l) {
              this._hullTri[k] = t;
              break;
            }
            k = this._hullPrev[k];
          } while (k !== this._hullStart);
        }
        this._link(t, M), this._link(a, s[o]), this._link(o, l);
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
function hi(n, t) {
  const e = n / (Math.abs(n) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function bn(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function di(n, t, e, s, r, i, o, a) {
  const c = n - o, f = t - a, u = e - o, l = s - a, d = r - o, h = i - a, g = c * c + f * f, p = u * u + l * l, b = d * d + h * h;
  return c * (l * b - p * h) - f * (u * b - p * d) + g * (u * h - l * d) < 0;
}
function gi(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, u = o * o + a * a, l = c * c + f * f, d = 0.5 / (o * f - a * c), h = (f * u - a * l) * d, g = (o * l - c * u) * d;
  return h * h + g * g;
}
function pi(n, t, e, s, r, i) {
  const o = e - n, a = s - t, c = r - n, f = i - t, u = o * o + a * a, l = c * c + f * f, d = 0.5 / (o * f - a * c), h = n + (f * u - a * l) * d, g = t + (o * l - c * u) * d;
  return { x: h, y: g };
}
function le(n, t, e, s) {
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
    we(n, r, i), t[n[e]] > t[n[s]] && we(n, e, s), t[n[i]] > t[n[s]] && we(n, i, s), t[n[e]] > t[n[i]] && we(n, e, i);
    const a = n[i], c = t[a];
    for (; ; ) {
      do
        i++;
      while (t[n[i]] < c);
      do
        o--;
      while (t[n[o]] > c);
      if (o < i) break;
      we(n, i, o);
    }
    n[e + 1] = n[o], n[o] = a, s - i + 1 >= o - e ? (le(n, t, i, s), le(n, t, e, o - 1)) : (le(n, t, e, o - 1), le(n, t, i, s));
  }
}
function we(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function mi(n) {
  return n[0];
}
function wi(n) {
  return n[1];
}
class vi {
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
class as extends vi {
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
function qe(n, t, e, s, r, i, o, a) {
  const c = ct(n, t, r, i, o, a), f = ct(e, s, r, i, o, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const u = ct(r, i, n, t, e, s), l = ct(o, a, n, t, e, s);
  return u > 0 && l > 0 || u < 0 && l < 0 ? !1 : c === 0 && f === 0 && u === 0 && l === 0 ? !(Math.max(r, o) < Math.min(n, e) || Math.max(n, e) < Math.min(r, o) || Math.max(i, a) < Math.min(t, s) || Math.max(t, s) < Math.min(i, a)) : !0;
}
class bi {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class se extends bi {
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
    this.vertMap = new Uint32Array(r).fill(s), this.flips = new as(i), this.consd = new as(i);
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
    const e = new se({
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
    const { triangles: s, halfedges: r } = this.del, i = s.length / 3, o = (g, p, b) => {
      const M = t(p), x = t(b);
      return t(g).some((k) => M.includes(k) && x.includes(k));
    }, a = (g) => o(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), c = (g, p, b, M) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[b * 2], g[b * 2 + 1], g[M * 2], g[M * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let b = 0; b < i; b++) p += c(g, s[b * 3], s[b * 3 + 1], s[b * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), u = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const b = s[g], M = s[Rt(g)], x = s[Ft(g)], k = s[Ft(p)];
      return e.every((m, w) => c(m, x, b, k) === f[w] && c(m, k, M, x) === f[w]);
    };
    let l = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const b = g * 3 + p;
            if (!u(b)) continue;
            const M = r[b], x = s[b], k = s[Rt(b)], m = s[Ft(b)], w = s[Ft(M)];
            if (!(o(m, x, w) && o(w, k, m))) {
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
    return Qe(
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
    return t === s || t === r || e === s || e === r ? !1 : qe(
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
  static intersectSegments = qe;
}
const cs = 1e12, fs = 500;
function Me(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= cs && Math.abs(e) <= cs;
}
const Fn = "pairs of finite numbers with absolute values at most 1e12";
function Bn(n, t) {
  const e = Math.max(n, t);
  return e > fs ? `too many bends (${e} on one side; at most ${fs})` : void 0;
}
function De(n, t, e) {
  return En(n, t, e).tin;
}
function En(n, t, e, s, r) {
  if (t || (t = []), typeof n != "object" || n.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const i = n.features.map(
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < i.length; p++)
    if (!Me(i[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${Fn}`
      );
  let o = r?.snapshot ? se.restore(r.snapshot) : void 0;
  const a = o ? void 0 : Ze.from(i);
  let c = o ? o.del : a, f = 0, u;
  const l = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || s)) {
    if (!o) {
      o = new se(c);
      try {
        o.constrainAll(t);
      } catch (M) {
        if (!s?.allowUnusableBoundary) throw M;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = s ? r?.snapshot ?? o.snapshot() : void 0, b = (M) => {
      const x = se.restore(p);
      return x.constrainAll(M), x;
    };
    for (const M of s?.hull ?? [])
      try {
        o.constrainOne(M[0], M[1]), l.push(M);
      } catch {
        o = b(l);
      }
    s?.boundary && (u = yi(o, s.boundary), u || (o = b(l))), s && ({ remaining: f } = o.forbidGroupTriangles(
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
      const b = {}, M = p.map((x, k) => {
        const m = n.features[x], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : b[h[k]] = m.properties[e], v;
      });
      return M[3] = M[0], de([M], b);
    })
  ), remaining: f, hasBoundary: u !== void 0, hull: l };
}
function yi(n, t) {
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
function oe(n) {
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
    const f = o[c], u = o[(c + 1) % o.length], l = u.x - f.x, d = u.y - f.y, h = l * l + d * d, g = e.filter((b) => b !== f && b !== u && s(f, u, b) === 0).map((b) => ({ r: b, t: ((b.x - f.x) * l + (b.y - f.y) * d) / h })).filter(({ t: b }) => b > 0 && b < 1).sort((b, M) => b.t - M.t).map(({ r: b }) => b), p = [f, ...g, u];
    for (let b = 0; b + 1 < p.length; b++) a.push([p[b].i, p[b + 1].i]);
  }
  return a;
}
function be([n, t]) {
  return n < t ? `${n}-${t}` : `${t}-${n}`;
}
function Vt(n, t, e) {
  return ie(n, { target: { geom: t, index: e } });
}
function Ht(n) {
  return ie(n.properties.target.geom, {
    target: {
      geom: n.geometry.coordinates,
      index: n.properties.target.index
    }
  });
}
function ls(n, t) {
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
      de([u], l)
    ]);
    return [f, d];
  }).reduce(
    (r, i) => (r[0].push(i[0]), r[1].push(i[1]), r),
    [[], []]
  );
}
const Rn = [0.1, 0.15, 0.225, 0.34, 0.5];
function xi(n, t) {
  return t ? n.hasBoundary !== t.hasBoundary ? n.hasBoundary : n.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function us(n, t, e) {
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
    us(a, c, f) * us(r.geom, i.geom, o.geom) * t <= 0 && e++;
  }
  return e;
}
function ge(n, t, e) {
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
function ki(n, t) {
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
function hs(n, t, e, s, r, i = /* @__PURE__ */ new Set(), o) {
  const { minx: a, maxx: c, miny: f, maxy: u, centroid: l } = n, d = c - a, h = u - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let b = 1;
  for (const [S, E] of e.edges)
    S < s && p[S].push(b), p[E].push(b), E < s && b++;
  const M = (S) => S.slice(0, g).map(({ geometry: E }) => E.coordinates), x = oe(M(e.forw)), k = {
    forw: x.filter((S) => !i.has(be(S))),
    bakw: oe(M(e.bakw))
  }, m = [0], w = (S) => S >= g ? m : p[S];
  let v;
  for (const S of Rn) {
    const E = o?.get(S) ?? { forwReuse: {} };
    o?.set(S, E);
    const y = E.vertices ?? (E.vertices = ki(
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
    if (r && (y.length < 4 || !y.every(({ bakw: z }) => z.every(Number.isFinite)))) continue;
    const _ = y.map(
      ({ forw: z, bakw: q }, Y) => Vt(z, q, `b${Y}`)
    ), T = bt([...e.forw, ..._]), B = bt([
      ...e.bakw,
      ..._.map(Ht)
    ]), V = [T, B].map(
      ({ features: z }) => Float64Array.from(
        z.flatMap(
          ({
            geometry: {
              coordinates: [q, Y]
            }
          }) => [q, Y]
        )
      )
    ), O = r !== void 0 || ge(
      y.map((z) => z.forw),
      l.forw,
      -1
    ) && ge(
      y.map((z) => z.bakw),
      l.bakw,
      1
    ) ? y.map((z, q) => [
      g + q,
      g + (q + 1) % y.length
    ]) : void 0, I = { groupsOf: w, planes: V, boundary: O, allowUnusableBoundary: r !== void 0 }, R = r?.orientation ?? -1, P = En(
      T,
      e.edges,
      "target",
      { ...I, hull: k.forw },
      E.forwReuse
    ), D = E.geographic ?? (E.geographic = (() => {
      const z = En(B, e.edges, "target", {
        ...I,
        hull: k.bakw
      });
      return { built: z, flips: Ye(z.tin, R) };
    })()), N = D.built, F = P.tin, X = {
      ...N.tin,
      features: [...N.tin.features]
    }, L = Ye(F, R) + D.flips, U = {
      vertices: y,
      forw: F,
      bakw: X,
      diagnostics: {
        margin: S,
        boundaryTriangleFlips: L,
        remainingForbiddenTriangles: P.remaining + N.remaining
      },
      hasMapBoundary: P.hasBoundary,
      hasBoundary: P.hasBoundary && N.hasBoundary,
      forwHull: { all: x, applied: P.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if (L === 0 && U.hasBoundary)
      return U;
    xi(U, v) && (v = U);
  }
  return v;
}
const Si = 1 / 256, ds = 1e-9;
function Mi(n, t) {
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
function rr(n) {
  let t = 1 / 0, e = 0, s = 0;
  return n.forEach((r) => {
    const { forw: i, bakw: o } = r, a = Math.hypot(i[0], i[1]), c = Math.hypot(o[0], o[1]);
    if (c === 0) return;
    const f = a / c, u = Math.atan2(i[0], i[1]) - Math.atan2(o[0], o[1]);
    t = Math.min(t, f), e += Math.cos(u), s += Math.sin(u);
  }), isFinite(t) ? [t, Math.atan2(s, e)] : [1, 0];
}
const Ei = 0.6, _i = 3, Ai = 0.5;
function Ii(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Ai)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Ti(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Ei * e);
  return Ii(s.length >= _i ? s : n) ?? rr(n);
}
function Ni(n, t, e, s) {
  const { perQuad: r, aggregate: i } = Mi(n, t), o = r.every((u) => u.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], c = s === "farLsq" ? Ti : rr, f = a.map((u) => c(u));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function Oi(n, t) {
  let e = 0;
  return n[0] > t[0] && (e += 1), n[1] > t[1] && (e += 2), e;
}
function Fi(n, t, e) {
  const s = [
    n[0] - t.forw[0],
    n[1] - t.forw[1]
  ], i = Math.sqrt(s[0] ** 2 + s[1] ** 2) / e[0], o = Math.atan2(s[0], s[1]) - e[1];
  return [
    t.bakw[0] + i * Math.sin(o),
    t.bakw[1] - i * Math.cos(o)
  ];
}
function Bi(n, t, e, s) {
  const r = t[0] - n[0], i = t[1] - n[1];
  if (Math.abs(r) < 1e-12 && Math.abs(i) < 1e-12) return null;
  const o = s[0] - e[0], a = s[1] - e[1], c = e[0] - n[0], f = e[1] - n[1], u = r * a - i * o;
  if (Math.abs(u) < 1e-12) return null;
  const l = (c * a - f * o) / u, d = (c * i - f * r) / u;
  return l <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: l, point: [n[0] + l * r, n[1] + l * i] };
}
function Ri(n, t, e) {
  const s = e.length;
  let r = -1 / 0, i = null;
  for (let o = 0; o < s; o++) {
    const a = (o + 1) % s, c = Bi(
      n,
      t,
      e[o].bakw,
      e[a].bakw
    );
    c && c.t > r && (r = c.t, i = c.point);
  }
  return i;
}
function je(n, t) {
  return Math.floor(_n(n, t) / 10) % 36;
}
function _n(n, t) {
  const s = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return s < 0 ? s + 360 : s;
}
function gs(n, t, e, s, r, i) {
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
function Ci(n, t, e, s) {
  const r = n[0], i = n[1], o = t[0], a = t[1], c = e[0], f = e[1], u = s[0], l = s[1];
  if (!(Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(u) && Number.isFinite(l)) || r === c || r === u || o === c || o === u || r === o && i === a || c === u && f === l) {
    const F = Jr(Xn([n, t]), Xn([e, s]));
    return F.features.length > 0 && F.features[0].geometry ? F.features[0].geometry.coordinates : null;
  }
  const d = r > o || r === o && i > a, h = d ? o : r, g = d ? a : i, p = d ? r : o, b = d ? i : a, M = c > u || c === u && f > l, x = M ? u : c, k = M ? l : f, m = M ? c : u, w = M ? f : l;
  let v, S, E, y, _, T, B, V;
  if (h < x) {
    if (p < x) return null;
    v = x, S = k, E = m, y = w, _ = h, T = g, B = p, V = b;
  } else {
    if (m < h) return null;
    v = h, S = g, E = p, y = b, _ = x, T = k, B = m, V = w;
  }
  const A = ct(v, S, E, y, _, T), O = ct(v, S, E, y, B, V);
  if (A > 0 && O > 0 || A < 0 && O < 0) return null;
  const I = (V - T) * (E - v) - (B - _) * (y - S), R = (B - _) * (S - T) - (V - T) * (v - _), P = (E - v) * (S - T) - (y - S) * (v - _);
  if (I === 0) return null;
  const D = R / I, N = P / I;
  return D >= 0 && D <= 1 && N >= 0 && N <= 1 ? [v + D * (E - v), S + D * (y - S)] : null;
}
function ps(n, t, e, s = 0) {
  const r = n.length, i = new Array(r).fill(1), o = new Array(r).fill(!1);
  for (const a of t)
    for (let c = 0; c < r; c++) {
      const f = (c + 1) % r, u = Ci(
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
function Cn(n, t, e, s, r) {
  const { convexBuf: i, centroid: o, allGcps: a, minx: c, maxx: f, miny: u, maxy: l } = n, d = r ? void 0 : Ni(i, o, t, s), g = [
    [c, u],
    [f, u],
    [f, l],
    [c, l]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : Fi(
      E,
      o,
      d[Oi(E, o.forw)]
    )
  }));
  if (g.sort(
    (E, y) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ps(g, a, o, n.clearance ? Si : 0), !e || n.ring?.cornersOnly) return g;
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
      const _ = (y + 1) % p, T = b[y], B = y < p - 1 ? b[_] : b[_] + 2 * Math.PI;
      let V = E;
      for (; V < T; ) V += 2 * Math.PI;
      for (; V >= T + 2 * Math.PI; ) V -= 2 * Math.PI;
      if (V >= T && V < B)
        return { i: y, j: _, frac: (V - T) / (B - T) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function k(E) {
    const { i: y, j: _, frac: T } = x(E), B = M[y];
    let A = M[_] - B;
    for (; A > Math.PI; ) A -= 2 * Math.PI;
    for (; A < -Math.PI; ) A += 2 * Math.PI;
    return B + T * A;
  }
  const m = new Set(
    g.map(
      (E) => Math.floor(_n(E.forw, o.forw) / 10) % 36
    )
  ), w = a.map((E) => ({
    forw: E.forw,
    bakw: E.bakw,
    angleDeg: _n(E.forw, o.forw),
    forwDist: Math.hypot(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  })), v = [];
  for (let E = 0; E < 36; E++) {
    if (m.has(E) || n.ring?.skipBins?.has(E)) continue;
    const y = E * 10, _ = w.filter((N) => {
      if (N.forwDist === 0) return !1;
      const F = ((N.angleDeg - y) % 360 + 360) % 360;
      return F < 10 + ds || F > 360 - ds;
    });
    let T = null;
    if (_.length > 0) {
      const N = _.reduce((F, X) => X.forwDist > F.forwDist ? X : F);
      T = gs(o.forw, N.forw, c, f, u, l);
    }
    if (!T) {
      const N = (y + 5) % 360 * (Math.PI / 180), F = [
        o.forw[0] + Math.sin(N),
        o.forw[1] + Math.cos(N)
      ];
      T = gs(o.forw, F, c, f, u, l);
    }
    if (!T) continue;
    const [B, V] = T, A = 1e-9 * Math.max(f - c, l - u);
    if ([...g, ...v].some(
      (N) => Math.abs(N.forw[0] - B) <= A && Math.abs(N.forw[1] - V) <= A
    )) continue;
    if (r) {
      v.push({ forw: T, bakw: r(T) });
      continue;
    }
    const O = [T[0] - o.forw[0], T[1] - o.forw[1]], I = Math.atan2(O[0], O[1]), R = k(I), P = [
      o.bakw[0] + Math.sin(R),
      o.bakw[1] - Math.cos(R)
    ], D = Ri(o.bakw, P, g);
    D && v.push({ forw: T, bakw: D });
  }
  const S = [...g, ...v];
  return S.sort(
    (E, y) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(y.forw[0] - o.forw[0], y.forw[1] - o.forw[1])
  ), r || ps(S, a, o), S;
}
function ir(n, t = !1) {
  return Cn(n, "plain", t, t ? "farLsq" : "min");
}
function or(n, t = !1) {
  return Cn(n, "birdeye", t, "min");
}
function ar(n, t) {
  const e = /* @__PURE__ */ new Set();
  return Cn(n, "plain", !0, "min", t).filter(({ forw: [s, r] }) => {
    const i = `${s}:${r}`;
    return e.has(i) ? !1 : (e.add(i), !0);
  });
}
const ms = (n) => typeof n == "string" && n.startsWith("b");
function Pi(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Di(n) {
  const t = n.features.map((a) => {
    const { a: c, b: f, c: u } = a.properties, l = [c.geom, f.geom, u.geom], d = a.geometry.coordinates[0].slice(0, 3), h = l.map(([M]) => M), g = l.map(([, M]) => M), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), b = Math.sign(ct(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
    return {
      ids: [c.index, f.index, u.index],
      f: d,
      g: l,
      sign: b,
      ratio: p * b,
      aux: [c.index, f.index, u.index].some(ms),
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
        u.sign === 0 || u.miny >= c.maxy || c.miny >= u.maxy || !c.aux && !u.aux || Pi(c, u) && (r.add(i[a]), r.add(i[f]));
      }
  }
  const o = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      ms(c) && o.set(String(c), t[a].f[f]);
    });
  return [...o.values()];
}
function Da(n) {
  return Ue(n, 1 / 0);
}
const ws = 1e5, Li = 16;
function Ue(n, t) {
  return $i(n), new Vi(n).findSegmentIntersections(t).map(
    (r) => ie([r.x, r.y])
  );
}
function $i(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    Ee(s) || re(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, i = s.length; r < i; r++) {
      const o = s[r];
      (!Ee(o) || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) && re(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(o)}`
      );
    }
  }
}
class Vi {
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
    (i != this._xx.length || this._xx.length != this._yy.length) && re("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new oo(this._xx, this._yy);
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
      c = s[l], c > 0 && (f = l * 4, u = ao(t, e, a, c), i[f++] = u[0], i[f++] = u[1], i[f++] = u[2], i[f] = u[3], a += c, o.mergeBounds(u));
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
    const e = this.getBounds(), s = e.ymin || 0, r = (e.ymax || 0) - s, i = this.calcSegmentIntersectionStripeCount(), o = new Uint32Array(i), a = i > 1 ? (k) => Math.floor((i - 1) * (k - s) / r) : () => 0, c = i + 1;
    let f;
    this.forEachSegment(
      (k, m, w, v) => {
        let S = a(v[k]);
        const E = a(v[m]);
        let y = 0;
        for (; o[S] = o[S] + 2, S != E; )
          y++, y > c && re(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const u = this.getUint32Array(Ui(o));
    let l = 0;
    const d = [];
    qi(o, (k) => {
      const m = l;
      l += k, d.push(u.subarray(m, l));
    }), Yi(o, 0), this.forEachSegment(
      (k, m, w, v) => {
        let S = a(v[k]);
        const E = a(v[m]);
        let y, _, T = 0;
        for (; y = o[S], o[S] = y + 2, _ = d[S], _[y] = k, _[y + 1] = m, S != E; )
          T++, T > c && re(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${S}`,
            `s2=${E}`
          ), S += E > S ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * Li;
    let p = 0;
    const b = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map(), x = (k) => {
      p++;
      const m = io(k);
      return b.has(m) || (b.add(m), M.set(`${k.x}:${k.y}`, k)), M.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < i && !ji(d[f], h.xx, h.yy, x); f++)
        ;
    return Array.from(M.values());
  }
}
function re(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Ee(n) {
  return n ? Xi(n) ? !0 : zi(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function zi(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Xi(n) {
  return Array.isArray(n);
}
function Ui(n, t) {
  Ee(n) || re("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function qi(n, t, e) {
  if (!Ee(n))
    throw new Error(`#forEach() takes an array-like argument. ${n}`);
  for (let s = 0, r = n.length; s < r; s++)
    t.call(e, n[s], s);
}
function Yi(n, t) {
  for (let e = 0, s = n.length; e < s; e++)
    n[e] = t;
  return n;
}
function ji(n, t, e, s) {
  const r = n.length - 2;
  let i, o, a, c, f, u, l, d, h, g, p, b, M, x, k, m, w;
  for (no(t, n), m = 0; m < r; ) {
    for (i = n[m], o = n[m + 1], f = t[i], u = t[o], h = e[i], g = e[o], w = m; w < r && (w += 2, a = n[w], l = t[a], !(u < l)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], b = e[c], h >= p) {
        if (h > b && g > p && g > b) continue;
      } else if (h < b && g < p && g < b) continue;
      if (!(i == a || i == c || o == a || o == c) && (M = Gi(
        f,
        h,
        u,
        g,
        l,
        p,
        d,
        b
      ), M && (x = [i, o], k = [a, c], s(bs(M, x, k, t, e)) || M.length == 4 && s(bs(M.slice(2), x, k, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Gi(n, t, e, s, r, i, o, a) {
  const c = Wi(n, t, e, s, r, i, o, a);
  let f = null;
  return c && (f = Ki(n, t, e, s, r, i, o, a), f ? eo(n, t, e, s, r, i, o, a) && (f = null) : f = to(n, t, e, s, r, i, o, a)), f;
}
function Wi(n, t, e, s, r, i, o, a) {
  return ye(n, t, e, s, r, i) * ye(n, t, e, s, o, a) <= 0 && ye(r, i, o, a, n, t) * ye(r, i, o, a, e, s) <= 0;
}
function ye(n, t, e, s, r, i) {
  return cr(n - r, t - i, e - r, s - i);
}
function cr(n, t, e, s) {
  return n * s - t * e;
}
function Ki(n, t, e, s, r, i, o, a) {
  let c = Le(n, t, e, s, r, i, o, a), f;
  return c && (f = Ji(c[0], c[1], n, t, e, s, r, i, o, a), f == 1 ? c = Le(e, s, n, t, r, i, o, a) : f == 2 ? c = Le(r, i, o, a, n, t, e, s) : f == 3 && (c = Le(o, a, r, i, n, t, e, s))), c && Zi(c, n, t, e, s, r, i, o, a), c;
}
function Le(n, t, e, s, r, i, o, a) {
  const c = cr(e - n, s - t, o - r, a - i), f = 1e-18;
  let u;
  if (c === 0) return null;
  const l = ye(r, i, o, a, n, t) / c;
  return c <= f && c >= -f ? u = Hi(n, t, e, s, r, i, o, a) : u = [n + l * (e - n), t + l * (s - t)], u;
}
function Hi(n, t, e, s, r, i, o, a) {
  let c = null;
  return !Xt(n, r, o) && !Xt(t, i, a) ? c = [n, t] : !Xt(e, r, o) && !Xt(s, i, a) ? c = [e, s] : !Xt(r, n, e) && !Xt(i, t, s) ? c = [r, i] : !Xt(o, n, e) && !Xt(a, t, s) && (c = [o, a]), c;
}
function Xt(n, t, e) {
  let s;
  return t < e ? s = n < t || n > e : t > e ? s = n > t || n < e : s = n != t, s;
}
function Ji(n, t, ...e) {
  let s = -1, r = 1 / 0, i;
  for (let o = 0, a = 0, c = e.length; a < c; o++, a += 2)
    i = Qi(n, t, e[a], e[a + 1]), i < r && (r = i, s = o);
  return s;
}
function Qi(n, t, e, s) {
  const r = n - e, i = t - s;
  return r * r + i * i;
}
function Zi(n, t, e, s, r, i, o, a, c) {
  let f = n[0], u = n[1];
  f = $e(f, t, s), f = $e(f, i, a), u = $e(u, e, r), u = $e(u, o, c), n[0] = f, n[1] = u;
}
function $e(n, t, e) {
  let s;
  return Xt(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
}
function to(n, t, e, s, r, i, o, a) {
  const c = Math.min(n, e, r, o), f = Math.max(n, e, r, o), u = Math.min(t, s, i, a), l = Math.max(t, s, i, a), d = l - u > f - c;
  let h = [];
  return (d ? Kt(t, u, l) : Kt(n, c, f)) && h.push(n, t), (d ? Kt(s, u, l) : Kt(e, c, f)) && h.push(e, s), (d ? Kt(i, u, l) : Kt(r, c, f)) && h.push(r, i), (d ? Kt(a, u, l) : Kt(o, c, f)) && h.push(o, a), (h.length != 2 && h.length != 4 || h.length == 4 && h[0] == h[2] && h[1] == h[3]) && (h = null), h;
}
function eo(n, t, e, s, r, i, o, a) {
  return n == r && t == i || n == o && t == a || e == r && s == i || e == o && s == a;
}
function Kt(n, t, e) {
  return n > t && n < e;
}
function no(n, t) {
  so(n, t), fr(n, t, 0, t.length - 2);
}
function so(n, t) {
  for (let e = 0, s = t.length; e < s; e += 2)
    n[t[e]] > n[t[e + 1]] && ro(t, e, e + 1);
}
function ro(n, t, e) {
  const s = n[t];
  n[t] = n[e], n[e] = s;
}
function fr(n, t, e, s) {
  let r = e, i = s, o, a;
  for (; r < s; ) {
    for (o = n[t[e + s >> 2 << 1]]; r <= i; ) {
      for (; n[t[r]] < o; ) r += 2;
      for (; n[t[i]] > o; ) i -= 2;
      r <= i && (a = t[r], t[r] = t[i], t[i] = a, a = t[r + 1], t[r + 1] = t[i + 1], t[i + 1] = a, r += 2, i -= 2);
    }
    if (i - e < 40 ? vs(n, t, e, i) : fr(n, t, e, i), s - r < 40) {
      vs(n, t, r, s);
      return;
    }
    e = r, i = s;
  }
}
function vs(n, t, e, s) {
  let r, i;
  for (let o = e + 2; o <= s; o += 2) {
    r = t[o], i = t[o + 1];
    let a;
    for (a = o - 2; a >= e && n[r] < n[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = i;
  }
}
function bs(n, t, e, s, r) {
  const i = n[0], o = n[1];
  t = ys(i, o, t[0], t[1], s, r), e = ys(i, o, e[0], e[1], s, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: i, y: o, a, b: c };
}
function ys(n, t, e, s, r, i) {
  let o = e < s ? e : s, a = o === e ? s : e;
  return r[o] == n && i[o] == t ? a = o : r[a] == n && i[a] == t && (o = a), [o, a];
}
function io(n) {
  return `${n.a.join(",")};${n.b.join(",")}`;
}
class oo {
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
function ao(n, t, e, s) {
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
    return t instanceof _e ? (s = t.xmin, r = t.ymin, i = t.xmax, o = t.ymax) : e.length == 3 ? (s = t, r = e[0], i = e[1], o = e[2]) : t.length == 4 ? (s = t[0], r = t[1], i = t[2], o = t[3]) : re("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, i, o) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), i > this.xmax && (this.xmax = i), o > this.ymax && (this.ymax = o)), this;
  }
}
function Ge(n) {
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
function lr(n, t, e) {
  const s = Ge(t.forw), r = Ge(t.bakw);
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
function xs(n, t, e) {
  const s = Ge(t.forw), r = Ge(t.bakw);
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
function co(n, t) {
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
const fo = 10, lo = 64;
function ur(n) {
  let t = 0, e = 0;
  for (const [s, r] of n)
    t = Math.max(t, Math.abs(s), Math.abs(r)), e = Math.max(e, Math.hypot(s - n[0][0], r - n[0][1]));
  return lo * Number.EPSILON * t * e;
}
function ke(n, t, e) {
  return ct(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function uo(n, t) {
  const e = ur([n[0], n[1], t[0], t[1]]), s = ke(t[0], t[1], n[0]), r = ke(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = ke(n[0], n[1], t[0]), a = ke(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function pe(n) {
  return Math.abs(ke(n[0], n[1], n[2])) <= ur(n);
}
function ho(n) {
  return pe(n);
}
function go(n, t, e, s, r, i) {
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
    const M = b.find(
      (T) => T.bakw !== i[o].bakw
    );
    if (!M) continue;
    const k = xe(M.bakw).find(
      (T) => String(T.prop.index) !== String(g.prop.index) && String(T.prop.index) !== String(c.prop.index)
    );
    if (!k) continue;
    l = !0;
    const m = Ot(k.geom), w = Ot(g.geom), v = Ot(c.geom), S = v[0] - w[0], E = v[1] - w[1], y = S * (u[1] - w[1]) - E * (u[0] - w[0]), _ = S * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (y * _ > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function po(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((u) => Ot(u.geom)), i = e.map((u) => Ot(u.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), f = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function mo(n, t, e, s, r) {
  const i = co(e, s), o = /* @__PURE__ */ new Set();
  let a = !1;
  for (let c = 0; c < fo; c++) {
    let f = !1;
    for (const u of Object.keys(t)) {
      if (o.has(u)) continue;
      o.add(u);
      const l = t[u];
      if (!l || l.length < 2) continue;
      const d = u.split("-");
      if (d.length !== 2 || i.has(u)) continue;
      const h = xe(l[0].bakw), g = xe(l[1].bakw), p = xe(l[0].forw), b = xe(l[1].forw), M = d.map(
        (D) => h.find((N) => `${N.prop.index}` === D) || g.find((N) => `${N.prop.index}` === D)
      ), x = d.map(
        (D) => p.find((N) => `${N.prop.index}` === D) || b.find((N) => `${N.prop.index}` === D)
      );
      if (M.some((D) => !D) || x.some((D) => !D))
        continue;
      const k = [h, g].map(
        (D) => D.find((N) => !d.includes(`${N.prop.index}`))
      ), m = [p, b].map(
        (D) => D.find((N) => !d.includes(`${N.prop.index}`))
      );
      if (k.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), S = l[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), E = l[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ot(D)), y = yn(w), _ = yn(v), T = r ? yn : ho, B = T(S), V = T(E), A = go(
        y,
        _,
        k,
        M,
        t,
        l
      ), O = po(
        B,
        V,
        k,
        M
      );
      if (!(A || O || ks(
        Ot(k[0].geom),
        v
      ) || ks(
        Ot(k[1].geom),
        w
      )))
        continue;
      const R = x.map(
        (D) => Ot(D.geom)
      ), P = m.map(
        (D) => Ot(D.geom)
      );
      if (r) {
        const D = wo([
          ...R,
          ...P
        ]), N = vo(D), F = Ss(
          R[0],
          R[1],
          P[0]
        ) + Ss(
          R[0],
          R[1],
          P[1]
        );
        if (!An(N, F))
          continue;
      } else if (!uo(
        R,
        P
      ))
        continue;
      xs(t, l[0], n), xs(t, l[1], n), M.forEach((D) => {
        if (!D) return;
        const N = [
          D.geom,
          k[0].geom,
          k[1].geom,
          D.geom
        ], F = {
          a: D.prop,
          b: k[0].prop,
          c: k[1].prop
        }, X = de([N], F), L = fe(X);
        lr(t, {
          forw: L,
          bakw: X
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
function ks(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], c = o - e, f = a - s, u = r - e, l = i - s, d = n[0] - e, h = n[1] - s, g = c * c + f * f, p = c * u + f * l, b = c * d + f * h, M = u * u + l * l, x = u * d + l * h, k = g * M - p * p;
  if (k === 0) return !1;
  const m = 1 / k, w = (M * b - p * x) * m, v = (g * x - p * b) * m, S = 1e-9;
  return w >= -S && v >= -S && w + v <= 1 + S;
}
function wo(n) {
  const t = n.map((o) => o.slice()).filter(
    (o, a, c) => c.findIndex(
      (f) => An(f[0], o[0]) && An(f[1], o[1])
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
function vo(n) {
  if (n.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < n.length; e++) {
    const [s, r] = n[e], [i, o] = n[(e + 1) % n.length];
    t += s * o - i * r;
  }
  return Math.abs(t) / 2;
}
function Ss(n, t, e) {
  return Math.abs(
    (n[0] * (t[1] - e[1]) + t[0] * (e[1] - n[1]) + e[0] * (n[1] - t[1])) / 2
  );
}
function An(n, t, e = 1e-9) {
  return Math.abs(n - t) <= e;
}
const Ms = ["a", "b", "c"], Es = (n) => [n[0], n[1]];
function _s(n) {
  const t = [];
  for (const e of n) {
    const s = e.geometry.coordinates[0], r = [s[0], s[1], s[2]], i = Ms.map((a) => e.properties[a].geom), o = [];
    pe(r.map(Es)) && o.push("forw"), pe(i.map(Es)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: Ms.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const bo = 32, yo = (n) => [n[0], n[1]], xn = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), ue = (n) => pe(n.map(yo)), Pn = (n, t) => {
  const [e, s] = [String(n), String(t)];
  return e < s ? `${e}|${s}` : `${s}|${e}`;
}, xo = (n) => String(n).startsWith("b");
function ko(n, t) {
  return Pn(n, t);
}
function So(n, t, e) {
  let s = n.slice();
  const r = [], i = /* @__PURE__ */ new Set(), o = (a) => a.ids.map(String).sort().join("|");
  for (; r.length < bo; ) {
    const a = /* @__PURE__ */ new Map();
    s.forEach((f, u) => {
      for (let l = 0; l < 3; l++) {
        const d = Pn(f.ids[l], f.ids[(l + 1) % 3]), h = a.get(d);
        h ? h.push(u) : a.set(d, [u]);
      }
    });
    let c = !1;
    for (let f = 0; f < s.length; f++) {
      const u = s[f], l = ue(u.paper), d = ue(u.geo);
      if (!l && !d || i.has(o(u))) continue;
      const h = l !== d ? Mo(s, f, l ? "paper" : "geo", a, t, `e${e + r.length}`) : void 0;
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
function Mo(n, t, e, s, r, i) {
  const o = e === "paper" ? "geo" : "paper", a = n[t];
  if (a.ids.some(xo)) return;
  let c = 0, f = -1;
  for (let O = 0; O < 3; O++) {
    const I = a[e][(O + 1) % 3], R = a[e][(O + 2) % 3], P = Math.hypot(R[0] - I[0], R[1] - I[1]);
    P > f && (f = P, c = O);
  }
  const u = (c + 2) % 3, l = (c + 1) % 3, d = { id: a.ids[u], flat: a[e][u], full: a[o][u] }, h = { id: a.ids[c], flat: a[e][c], full: a[o][c] }, g = { id: a.ids[l], flat: a[e][l], full: a[o][l] };
  if (!(f > 0)) return;
  const p = ((h.flat[0] - d.flat[0]) * (g.flat[0] - d.flat[0]) + (h.flat[1] - d.flat[1]) * (g.flat[1] - d.flat[1])) / (f * f);
  if (!(p > 0 && p < 1)) return;
  const b = Pn(d.id, g.id);
  if (r.has(b)) return;
  const M = s.get(b) ?? [];
  if (M.length !== 2) return;
  const x = M[0] === t ? M[1] : M[0], k = n[x], m = k.ids.findIndex((O) => O !== d.id && O !== g.id);
  if (m < 0 || ue(k.paper) || ue(k.geo)) return;
  const w = { id: k.ids[m], flat: k[e][m], full: k[o][m] }, v = xn(d.full, g.full, h.full), S = xn(d.full, g.full, w.full);
  if (!(v * S < 0)) return;
  const E = Math.abs(v) / (Math.abs(v) + Math.abs(S));
  if (!(E > 0 && E < 1)) return;
  const y = {
    id: i,
    full: [d.full[0] + p * (g.full[0] - d.full[0]), d.full[1] + p * (g.full[1] - d.full[1])],
    flat: [h.flat[0] + E * (w.flat[0] - h.flat[0]), h.flat[1] + E * (w.flat[1] - h.flat[1])]
  }, _ = (O, I, R) => {
    const P = { [e]: [O.flat, I.flat, R.flat], [o]: [O.full, I.full, R.full] };
    return { ids: [O.id, I.id, R.id], paper: P.paper, geo: P.geo };
  }, T = [_(y, d, h), _(y, h, g), _(y, g, w), _(y, w, d)], B = (O, I) => Math.sign(xn(O[I][0], O[I][1], O[I][2])), V = _(d, g, w);
  for (const O of T)
    if (ue(O.paper) || ue(O.geo) || B(O, "paper") !== B(V, "paper") || B(O, "geo") !== B(V, "geo")) return;
  const A = { [e]: y.flat, [o]: y.full };
  return {
    neighbor: x,
    triangles: T,
    point: { id: i, paper: A.paper, geo: A.geo, edge: [d.id, g.id], anchor: h.id }
  };
}
const Eo = (n) => typeof n == "string" && n.startsWith("b");
function _o(n, t) {
  const e = (s, r) => {
    for (let i = 0; i < 3; i++) {
      const o = s.g[i], a = s.g[(i + 1) % 3];
      if (r.g.every((c) => s.sign * ct(o[0], o[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(n, t) && !e(t, n);
}
function Ao(n, t, e) {
  if (t.length === 0) return [];
  const s = n.features.map((p) => {
    const { a: b, b: M, c: x } = p.properties, k = [b.geom, M.geom, x.geom], [m, w, v] = p.geometry.coordinates[0], S = k.map(([T]) => T), E = k.map(([, T]) => T), y = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), _ = Math.sign(ct(k[0][0], k[0][1], k[1][0], k[1][1], k[2][0], k[2][1]));
    return {
      ids: [b.index, M.index, x.index].map(String),
      g: k,
      sign: _,
      ratio: y * _,
      aux: [b.index, M.index, x.index].some(Eo),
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
  const u = (p) => s[p].aux || f.has(p), l = /* @__PURE__ */ new Set();
  s.forEach((p, b) => {
    u(b) && (r[b] === 0 || r[b] !== i) && l.add(b);
  });
  const d = s.map((p, b) => b).sort((p, b) => s[p].minx - s[b].minx);
  for (let p = 0; p < d.length; p++) {
    const b = s[d[p]];
    if (b.sign !== 0)
      for (let M = p + 1; M < d.length; M++) {
        const x = s[d[M]];
        if (x.minx >= b.maxx) break;
        x.sign === 0 || x.miny >= b.maxy || b.miny >= x.maxy || !u(d[p]) && !u(d[M]) || _o(b, x) && (l.add(d[p]), l.add(d[M]));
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
const Qt = 0, We = (n) => n + 1, zt = 1, Ct = 2, As = 4, Is = 1e-6, Io = 0.2, To = 4, hr = Math.sign(
  Qe(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), pt = (n) => [
  n[0],
  n[1]
];
function Ts(n) {
  const t = n.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const s = n[e], r = n[(e + 1) % t], i = n[(e + 2) % t];
    if (Ut(s, r, i) === 0 && (s[0] - r[0]) * (i[0] - r[0]) + (s[1] - r[1]) * (i[1] - r[1]) > 0)
      return !1;
    for (let o = e + 2; o < t; o++) {
      if (e === 0 && o === t - 1) continue;
      const a = n[o], c = n[(o + 1) % t];
      if (qe(s[0], s[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const Ns = 2 ** 26;
function at(n, t) {
  return n < t ? n * Ns + t : t * Ns + n;
}
const Ut = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), Ve = (n, t, e) => Math.abs((t[0] - n[0]) * (e[1] - n[1]) - (e[0] - n[0]) * (t[1] - n[1]));
class No {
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
          const h = d[0] === i ? d[1] : d[0], g = this.triangles[h].find((M) => M !== c && M !== f), p = [
            [c, g, u],
            [g, f, u]
          ], b = e([o, this.triangles[h]], p, at(u, g));
          if (b) {
            for (const M of b) s.add(M);
            return this.triangles[i] = p[0], this.triangles[h] = p[1], !0;
          }
        }
    }
    return !1;
  }
}
class tn {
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
    return o === Qt ? this.forbiddenBoundary++ : o !== void 0 && this.forbiddenEdge++, r;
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
    s === Qt ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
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
    return Ve(i.forw, o.forw, a.forw) >= Is && Ve(i.bakw, o.bakw, a.bakw) >= Is;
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
    const s = (C) => ({
      ok: !1,
      reason: C
    });
    if (!e.unlimited && t.size > this.triangles.size * Io)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const C of t) {
      const $ = this.positive(C);
      if (!$) return s("notDisk");
      for (let G = 0; G < 3; G++) {
        const Q = $[G], ot = $[(G + 1) % 3], ht = this.byEdge.get(at(Q, ot));
        if (ht.length > 2) return s("notDisk");
        ht.length === 2 && t.has(ht[0]) && t.has(ht[1]) || ht.length === 1 && (r.has(Q) || r.has(ot)) || (ht.length === 1 && a++, i.push([Q, ot]), o.add(Q).add(ot));
      }
    }
    if (i.length < 3) return s("notDisk");
    const c = new Set(e.add ?? []);
    for (const C of t)
      for (const $ of this.triangles.get(C))
        !o.has($) && !r.has($) && c.add($);
    for (const C of r) {
      if (o.has(C)) return s("notDisk");
      for (const $ of this.byVertex.get(C))
        if (!t.has($)) return s("notDisk");
    }
    for (const C of e.move?.keys() ?? [])
      if (!c.has(C)) return s("notDisk");
    const f = (C) => {
      const $ = e.move?.get(C), G = this.vertices.get(C);
      return $ ? { ...G, ...$ } : G;
    }, u = e.outerRing;
    if (u) {
      if (u.some((C) => !c.has(C))) return s("boundary");
      for (const C of ["forw", "bakw"])
        if (!Ts(u.map(($) => f($)[C])))
          return s("boundary");
    }
    const l = [...o, ...c], d = new Map(l.map((C, $) => [C, $])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [C, $] of i)
      h.add(at(C, $)), g.push([d.get(C), d.get($)]);
    const p = /* @__PURE__ */ new Set();
    if (u)
      for (let C = 0; C < u.length; C++) {
        const $ = u[C], G = u[(C + 1) % u.length];
        p.add(at($, G)), g.push([d.get($), d.get(G)]);
      }
    const b = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Set(), x = new Set(
      (e.release ?? []).map(([C, $]) => at(C, $))
    );
    for (const C of t) {
      const $ = this.triangles.get(C);
      for (let G = 0; G < 3; G++) {
        const Q = $[G], ot = $[(G + 1) % 3], ht = at(Q, ot);
        h.has(ht) || (M.add(ht), (this.edgeFlags.get(ht) ?? 0) & (zt | Ct) && (r.has(Q) || r.has(ot) || x.has(ht) || b.set(ht, [Q, ot])));
      }
    }
    for (const [C, $] of e.constrain ?? []) {
      if (!d.has(C) || !d.has($)) return s("constraint");
      const G = at(C, $);
      !h.has(G) && !p.has(G) && b.set(G, [C, $]);
    }
    for (const [C, $] of b.values())
      g.push([d.get(C), d.get($)]);
    let k;
    const m = [];
    try {
      const C = Ze.from(l.map((Q) => f(Q).forw));
      if (C.triangles.length === 0) return s("constraint");
      let $ = new se(C, g);
      const G = (e.soft ?? []).filter(
        ([Q, ot]) => d.has(Q) && d.has(ot) && !h.has(at(Q, ot)) && !p.has(at(Q, ot)) && !b.has(at(Q, ot))
      );
      if (G.length > 0) {
        const Q = $.snapshot();
        for (const ot of G)
          try {
            $.constrainOne(d.get(ot[0]), d.get(ot[1])), m.push([ot[0], ot[1], ot[2]]);
          } catch {
            $ = se.restore(Q), $.constrainAll(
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
    const { triangles: w, halfedges: v } = k, S = w.length / 3, E = (C) => f(l[C]).forw;
    let y = 0, _ = 0;
    for (let C = 0; C < S; C++) {
      const $ = E(w[C * 3]), G = E(w[C * 3 + 1]), Q = E(w[C * 3 + 2]), ot = Ve($, G, Q);
      if (ot > _) {
        const ht = Ut($, G, Q);
        ht !== 0 && (_ = ot, y = ht);
      }
    }
    if (y === 0) return s("count");
    const T = /* @__PURE__ */ new Map();
    for (let C = 0; C < w.length; C++)
      T.set(w[C] * l.length + w[Rt(C)], C);
    const B = /* @__PURE__ */ new Set();
    for (const [C, $] of i) {
      const G = d.get(C), Q = d.get($), ot = T.get(
        y > 0 ? G * l.length + Q : Q * l.length + G
      );
      if (ot === void 0) return s("pointOutside");
      B.add(ot);
    }
    const V = (C) => p.size > 0 && p.has(at(l[w[C]], l[w[Rt(C)]])), A = /* @__PURE__ */ new Set(), O = [];
    for (const C of B) {
      const $ = Math.floor(C / 3);
      A.has($) || (A.add($), O.push($));
    }
    for (let C = 0; C < O.length; C++)
      for (let $ = O[C] * 3; $ < O[C] * 3 + 3; $++) {
        if (B.has($) || V($)) continue;
        const G = v[$];
        if (G === -1 || B.has(G)) return s("pointOutside");
        const Q = Math.floor(G / 3);
        A.has(Q) || (A.add(Q), O.push(Q));
      }
    for (const C of B) {
      const $ = v[C];
      if ($ !== -1 && !B.has($) && A.has(Math.floor($ / 3)))
        return s("pointOutside");
    }
    for (let C = 0; C < w.length; C++) {
      if (!V(C) || !A.has(Math.floor(C / 3))) continue;
      const $ = v[C];
      if ($ !== -1 && A.has(Math.floor($ / 3))) return s("boundary");
    }
    const I = [], R = /* @__PURE__ */ new Set();
    for (const C of A) {
      const $ = l[w[C * 3]], G = l[w[C * 3 + 1]], Q = l[w[C * 3 + 2]];
      R.add($).add(G).add(Q), I.push(y === this.forwSign ? [$, G, Q] : [$, Q, G]);
    }
    for (const C of c) if (!R.has(C)) return s("pointOutside");
    const P = /* @__PURE__ */ new Set();
    for (const [C, $, G] of I)
      P.add(at(C, $)).add(at($, G)).add(at(G, C));
    for (const C of b.keys())
      if (!P.has(C)) return s("constraint");
    for (const C of p)
      if (!P.has(C)) return s("boundary");
    const D = m.map(([C, $]) => at(C, $)).filter((C) => P.has(C)), N = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...b.keys(),
      ...D
    ]), F = new No(I), X = (C) => Ut(f(C[0]).forw, f(C[1]).forw, f(C[2]).forw) === this.forwSign && this.okNew(C[0], C[1], C[2], f), L = (C) => this.forbiddenGroup(C[0], C[1], C[2]) !== void 0, U = e.allowBad || e.forwOnly, z = e.forwOnly ? 0 : F.repair(
      (C) => !this.okNew(C[0], C[1], C[2], f),
      (C, $) => $.every(X) ? [] : void 0,
      N
    );
    if (!U) {
      for (const C of F.triangles) if (!X(C)) return s("notStrict");
    }
    let q = 0;
    for (const C of t) {
      const [$, G, Q] = this.triangles.get(C);
      this.forbiddenGroup($, G, Q) !== void 0 && q++;
    }
    const Y = () => F.triangles.filter(L).length, W = [];
    let K = 0;
    if (Y() > q && (K = F.repair(
      L,
      (C, $, G) => {
        if ($.every(X) && !($.filter(L).length >= C.filter(L).length))
          return W.push(G), [G];
      },
      N,
      () => Y() <= q
    ), Y() > q && !U))
      return s("forbidden");
    I.splice(0, I.length, ...F.triangles);
    for (const [C, $] of e.move ?? []) {
      const G = this.vertices.get(C);
      G.forw = pt($.forw), G.bakw = pt($.bakw);
    }
    const tt = [...t];
    for (const C of tt) this.removeTriangle(C);
    const H = I.map(([C, $, G]) => this.addTriangle(C, $, G));
    for (const C of M) {
      const $ = (this.edgeFlags.get(C) ?? 0) & ~As;
      $ && this.byEdge.has(C) ? this.edgeFlags.set(C, $) : this.edgeFlags.delete(C);
    }
    for (const [C, $] of e.release ?? [])
      !r.has(C) && !r.has($) && this.clearFlag(C, $, zt);
    for (const [C, $, G] of e.constrain ?? [])
      G && this.setFlag(C, $, G);
    for (const [C, $, G] of m)
      G && this.hasEdge(C, $) && this.setFlag(C, $, G);
    for (const C of W)
      this.byEdge.has(C) && this.edgeFlags.set(C, (this.edgeFlags.get(C) ?? 0) | As);
    for (const C of r) this.dropVertex(C);
    u && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const J = new Set(tt), et = new Set(H);
    let st = 0;
    return e.noPolish || (st = this.polish(
      i,
      To * i.length,
      J,
      et,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...J],
      added: [...et],
      soft: m.map(([C, $]) => [C, $]),
      flips: {
        overlap: z,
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
    ), f = a[c], u = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(o[1]).find((M) => M !== t && M !== e), h = [
      [f, d, l],
      [d, u, l]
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
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== u), [p, b, M, x] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (Qe(p[0], p[1], b[0], b[1], M[0], M[1], x[0], x[1]) * hr <= 0)
        continue;
      const k = this.flipEdge(f, u, s, r, i);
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
      (e) => Ts(t.map((s) => this.vertices.get(s)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new tn(this.sigma, this.forwSign);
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
      b === Qt ? e++ : b !== void 0 && s++, r += Ve(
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
    let u = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), b = h.find((w) => !g.includes(w)), M = g.find((w) => !h.includes(w));
      if (p.length !== 2 || b === void 0 || M === void 0) {
        u++;
        continue;
      }
      const [x, k] = p.map((w) => this.vertices.get(w).forw);
      Ut(x, k, this.vertices.get(b).forw) * Ut(x, k, this.vertices.get(M).forw) !== -1 && u++;
    }
    c !== this.triangles.size * 3 && (i = !1);
    let l = 0;
    for (const [d, h] of this.edgeFlags)
      h & zt && !this.byEdge.has(d) && l++;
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
const Os = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function kn(n, t, e, s, r) {
  const i = /* @__PURE__ */ new Map();
  for (const h of n) {
    const { index: g, geom: p } = h.properties.target;
    i.set(g, { forw: h.geometry.coordinates, bakw: p });
  }
  let o = 0, a = 0;
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties, [M, x, k] = [g, p, b].map(({ index: w }) => i.get(w));
    if (!M || !x || !k) return;
    const m = Os(M.forw, x.forw, k.forw);
    a += m, o += m * Os(M.bakw, x.bakw, k.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const c = new tn(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, u = /* @__PURE__ */ new Map(), l = n.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < s && l[h].push(d), l[g].push(d), g < s && d++;
  n.forEach((h, g) => {
    const { index: p, geom: b } = h.properties.target, M = typeof p == "string" && p.startsWith("b"), x = c.addVertex(
      M ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      b,
      M ? [Qt] : l[g]
    );
    u.set(p, x), f.indexOf.set(x, p), (M ? f.ring : f.interior).push(x);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties;
    c.addTriangle(u.get(g.index), u.get(p.index), u.get(b.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], zt);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function Oo(n) {
  return {
    mesh: n.mesh.clone(!0),
    indexOf: new Map(n.indexOf),
    interior: [...n.interior],
    ring: [...n.ring]
  };
}
function Fo(n) {
  return dr(n, n.mesh.triangles.values());
}
function dr(n, t) {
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
function gr(n, t) {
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
    ({ forw: p, bakw: b }, M) => e.addVertex({ kind: "boundary", order: M }, p, b, [Qt])
  ), a = [...n.interior, ...i.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, b] of e.edgeFlags)
    b & Ct && f.push([p, b]);
  for (const [p, b] of f)
    b & ~Ct ? e.edgeFlags.set(p, b & ~Ct) : e.edgeFlags.delete(p);
  const u = [], l = [];
  for (const [p, b] of t.hull) {
    const M = a[p], x = a[b];
    if (M === void 0 || x === void 0 || c.has(M) || c.has(x)) continue;
    u.push([M, x]);
    const k = e.byEdge.get(at(M, x));
    k && !k.every((m) => r.has(m)) ? e.setFlag(M, x, Ct) : l.push([M, x, Ct]);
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
      b & Ct && (b & ~Ct ? e.edgeFlags.set(p, b & ~Ct) : e.edgeFlags.delete(p));
    for (const [p, b] of f) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | b);
    return d;
  }
  for (const p of n.ring) n.indexOf.delete(p);
  o.forEach((p, b) => n.indexOf.set(p, `b${b}`));
  for (const { index: p, vertex: b } of i) n.indexOf.set(b, p);
  n.ring = o, n.interior = a;
  const h = new Map(a.map((p, b) => [p, b])), g = [];
  for (const [p, b] of u)
    e.hasEdge(p, b) && (e.setFlag(p, b, Ct), g.push([h.get(p), h.get(b)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function Bo(n) {
  const { mesh: t } = n;
  let e = 0;
  for (const s of t.bad)
    t.triangles.get(s).some((i) => t.vertices.get(i).ref.kind === "boundary") && e++;
  return e;
}
const Ro = 1e3, Fs = [5, 5, 12], Co = 32, Bs = 15e4, In = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1]));
function Po(n, t, e, s) {
  const r = n < t ? n : t, i = n < t ? t : n;
  let o = Math.imul(r + 1, 2654435761) ^ Math.imul(i + 1, 2246822507) ^ Math.imul(e + 1, 3266489909) ^ Math.imul(s + 1, 668265263);
  return o ^= o >>> 15, o = Math.imul(o, 739982445), o ^= o >>> 12, o = Math.imul(o, 695872825), o ^= o >>> 15, o >>> 0;
}
function Do(n) {
  const t = [...n.triangles.keys()];
  if (t.length === 0) return;
  const e = /* @__PURE__ */ new Map(), s = t[0];
  e.set(s, [...n.triangles.get(s)]);
  const r = [s];
  for (let a = 0; a < r.length; a++) {
    const c = e.get(r[a]);
    for (let f = 0; f < 3; f++) {
      const u = c[f], l = c[(f + 1) % 3], d = n.byEdge.get(at(u, l));
      if (d.length > 2) return;
      for (const h of d) {
        if (h === r[a]) continue;
        const g = n.triangles.get(h), p = g.indexOf(l), M = g[(p + 1) % 3] === u ? [...g] : [g[0], g[2], g[1]], x = e.get(h);
        if (x) {
          const k = x.indexOf(l);
          if (x[(k + 1) % 3] !== u) return;
          continue;
        }
        e.set(h, M), r.push(h);
      }
    }
  }
  if (e.size !== t.length) return;
  let i = 0;
  for (const [a, c, f] of e.values())
    i += In(n.vertices.get(a).forw, n.vertices.get(c).forw, n.vertices.get(f).forw);
  const o = (i < 0 ? -1 : 1) !== n.forwSign;
  return t.map((a) => {
    const [c, f, u] = e.get(a);
    return o ? [c, u, f] : [c, f, u];
  });
}
function Lo(n, t) {
  if (!n.boundarySimple) return;
  const e = Do(n);
  if (!e) return;
  const s = (l) => n.vertices.get(l), r = /* @__PURE__ */ new Map();
  for (const [l, d] of n.vertices) r.set(l, d.groups.includes(Qt));
  const i = (l) => [l[0], l[1]], o = /* @__PURE__ */ new Map(), a = (l) => {
    const d = Math.min(l[0], l[1], l[2]), h = l.indexOf(d), g = `${l[h]},${l[(h + 1) % 3]},${l[(h + 2) % 3]}`, p = o.get(g);
    if (p !== void 0) return p;
    const b = s(l[0]), M = s(l[1]), x = s(l[2]), k = In(b.forw, M.forw, x.forw), m = k === n.forwSign && k * In(b.bakw, M.bakw, x.bakw) === n.sigma && !(r.get(l[0]) && r.get(l[1]) && r.get(l[2])) && !t([i(b.forw), i(M.forw), i(x.forw)]) && !t([i(b.bakw), i(M.bakw), i(x.bakw)]);
    return o.set(g, m), m;
  }, c = (l) => {
    const d = n.forbiddenGroup(l[0], l[1], l[2]);
    return d !== void 0 && d !== Qt;
  }, f = e.reduce((l, d) => l + (a(d) ? 0 : 1), 0);
  if (f === 0 || f > Co) return;
  let u = 0;
  for (let l = 0; l < Fs.length && u < Bs; l++) {
    const d = Fs[l], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set();
    let M = 0;
    const x = (S) => {
      const E = M++;
      h.set(E, S);
      for (let y = 0; y < 3; y++) {
        const _ = at(S[y], S[(y + 1) % 3]), T = g.get(_);
        T ? T.push(E) : g.set(_, [E]);
        let B = p.get(S[y]);
        B || p.set(S[y], B = /* @__PURE__ */ new Set()), B.add(E);
      }
      a(S) || b.add(E);
    }, k = (S) => {
      const E = h.get(S);
      h.delete(S);
      for (let y = 0; y < 3; y++) {
        const _ = at(E[y], E[(y + 1) % 3]), T = g.get(_);
        T.length === 1 ? g.delete(_) : T.splice(T.indexOf(S), 1), p.get(E[y]).delete(S);
      }
      b.delete(S);
    };
    for (const S of e) x([...S]);
    const m = /* @__PURE__ */ new Map();
    let w = b.size, v = 0;
    for (let S = 0; S < Ro && b.size > 0 && u < Bs; S++) {
      const E = /* @__PURE__ */ new Set();
      for (const T of b)
        for (const B of h.get(T))
          for (const V of p.get(B)) E.add(V);
      const y = /* @__PURE__ */ new Set();
      let _;
      for (const T of E) {
        const B = h.get(T);
        for (let V = 0; V < 3; V++) {
          const A = B[V], O = B[(V + 1) % 3], I = B[(V + 2) % 3], R = at(A, O);
          if (y.has(R)) continue;
          y.add(R), u++;
          const P = g.get(R);
          if (P.length !== 2 || (n.edgeFlags.get(R) ?? 0) & zt) continue;
          const D = P[0] === T ? P[1] : P[0], N = h.get(D), F = N.find((Y) => Y !== A && Y !== O), X = at(I, F);
          if (g.has(X)) continue;
          const L = [
            [A, F, I],
            [F, O, I]
          ];
          if ((c(L[0]) ? 1 : 0) + (c(L[1]) ? 1 : 0) - (c(B) ? 1 : 0) - (c(N) ? 1 : 0) > 0) continue;
          const z = (a(L[0]) ? 0 : 1) + (a(L[1]) ? 0 : 1) - (b.has(T) ? 1 : 0) - (b.has(D) ? 1 : 0);
          if ((m.get(X) ?? 0) > S && b.size + z >= w) continue;
          const q = Po(A, O, S, l);
          (!_ || z < _.delta || z === _.delta && q < _.order) && (_ = { delta: z, order: q, first: T, second: D, after: L, key: R });
        }
      }
      if (!_) break;
      k(_.first), k(_.second), x(_.after[0]), x(_.after[1]), v++, m.set(_.key, S + d), b.size < w && (w = b.size);
    }
    if (b.size === 0) return { triangles: [...h.values()], flips: v, round: l };
  }
}
const $o = 4, Rs = 32, Vo = 1, zo = 1, Xo = 0.4, pr = 4, Uo = 1e-4, mr = 0.25, qo = 0.01, Jt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
function Sn(n, t, e) {
  const s = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let i = 0, o = 0;
  const a = n.features.map((f) => {
    const { a: u, b: l, c: d } = f.properties, [h, g, p] = f.geometry.coordinates[0];
    r.add(Jt(u.index, l.index)), r.add(Jt(u.index, d.index)), r.add(Jt(l.index, d.index));
    const b = Math.sign(ct(h[0], h[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(u.geom[0], u.geom[1], l.geom[0], l.geom[1], d.geom[0], d.geom[1]));
    return b > 0 ? i++ : b < 0 && o++, {
      ids: [String(u.index), String(l.index), String(d.index)],
      paper: [h, g, p],
      geo: [u.geom, l.geom, d.geom],
      sign: b
    };
  }), c = e.filter(([f, u]) => !r.has(Jt(s[f].id, s[u].id)));
  return { points: s, triangles: a, majority: i >= o ? 1 : -1, hullEdges: e, dropped: c };
}
function wr(n) {
  return [n.foot[0] + n.height * n.normal[0], n.foot[1] + n.height * n.normal[1]];
}
function Yo(n, [t, e], { lambda: s = mr, epsilon: r = Uo } = {}) {
  const { points: i, majority: o } = n, a = i[t], c = i[e], f = i.reduce((I, R) => I + R.paper[0], 0) / i.length, u = i.reduce((I, R) => I + R.paper[1], 0) / i.length, l = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, u));
  if (l === 0) return;
  const d = l * o, h = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(h[0], h[1]), b = Math.hypot(g[0], g[1]);
  if (!(p > 0 && b > 0)) return;
  const M = [];
  for (const I of i) {
    if (I === a || I === c) continue;
    const R = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], I.geo[0], I.geo[1]);
    if (R * d >= 0) continue;
    const P = ((I.geo[0] - a.geo[0]) * g[0] + (I.geo[1] - a.geo[1]) * g[1]) / (b * b), D = ((I.paper[0] - a.paper[0]) * h[0] + (I.paper[1] - a.paper[1]) * h[1]) / (p * p);
    P > 0 && P < 1 && D > 0 && D < 1 && M.push({ id: I.id, u: P, t: D, d: Math.abs(R) / b });
  }
  const x = M.length > 0;
  x || M.push({ u: 0.5, t: 0.5, d: 0 });
  const k = M.reduce((I, R) => R.d > I.d ? R : I);
  let m = 0;
  for (const I of M)
    m = Math.max(m, I.u <= k.u ? I.d * k.u / I.u : I.d * (1 - k.u) / (1 - I.u));
  m *= 1 + s;
  const w = [-h[1] / p * l, h[0] / p * l], v = [-g[1] / b * d, g[0] / b * d], S = (I) => [
    a.paper[0] + I * h[0] + r * p * w[0],
    a.paper[1] + I * h[1] + r * p * w[1]
  ], E = (I, R, P, D) => ({
    paper: S(I),
    foot: [a.geo[0] + R * g[0], a.geo[1] + R * g[1]],
    normal: v,
    height: P,
    chord: b,
    protrusion: k.d,
    ...D === void 0 ? {} : { anchor: D }
  }), y = [E(k.t, k.u, m, x ? k.id : void 0)], _ = [...M].sort((I, R) => I.u - R.u), T = [{ u: 0, d: 0 }], B = (I, R, P) => (R.u - I.u) * (P.d - I.d) - (R.d - I.d) * (P.u - I.u);
  for (const I of [..._, { u: 1, d: 0 }]) {
    for (; T.length >= 2 && B(T[T.length - 2], T[T.length - 1], I) >= 0; ) T.pop();
    T.push(I);
  }
  const V = s * k.d, A = [];
  let O = 0;
  for (const I of T.slice(1, -1))
    I.t === void 0 || !(I.t > O) || (O = I.t, A.push(E(I.t, I.u, I.d + V, x ? I.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: x && A.length > 1 ? [y, A] : [y]
  };
}
function jo(n, t, e, { lambda: s = mr, mu: r = qo, maxIterations: i = pr } = {}) {
  let o = n.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < i && o.length > 0; a++) {
    const c = e(o.map(({ ray: l }) => [l.paper, wr(l)]));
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
        const v = m.geo[(w + 1) % 3], S = m.geo[(w + 2) % 3], E = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), y = ct(d.foot[0], d.foot[1], v[0], v[1], S[0], S[1]), _ = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], S[0], S[1]) - y, T = E * c.majority;
        if (_ === 0) {
          y * T <= 0 && (g = 1 / 0);
          continue;
        }
        const B = -y / _;
        _ * T > 0 ? g = Math.max(g, B) : p = Math.min(p, B);
      }
      if (!(g < p)) {
        u.add(l);
        continue;
      }
      const M = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), x = Math.max(g, 0) + M, k = Math.abs(x - d.height) > 1e-9 * d.chord;
      (b > 0 || k) && (k && (f = !0), d.height = x);
    }
    if (u.size > 0 && (o = o.filter((l, d) => !u.has(d)), f = !0), !f) break;
  }
  if (o.length !== 0)
    return { rays: o.map(({ ray: a }) => a), kept: o.map(({ index: a }) => a) };
}
function Go(n, t) {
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
function Wo(n, t) {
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
  const a = /* @__PURE__ */ new Set(), c = Vo * n.baseCost;
  e.budget = c;
  const f = n.buildCost();
  let u = 0;
  const l = () => u * Xo + n.buildCost() - f, d = () => l() >= c;
  let h = !1;
  const g = () => {
    const m = Math.ceil(c - l()), w = h && m < Math.ceil(c);
    return h = !1, !w || e.extraBuilds >= zo ? d() ? 0 : Math.max(1, m) : (e.extraBuilds++, Math.max(1, Math.ceil(c)));
  }, p = (m) => {
    if (!d())
      return e.builds++, u++, n.measure(m);
  }, b = (m) => [m.paper, wr(m)], M = (m, w, v) => {
    const S = jo(
      m.map(({ ray: E }) => E),
      w,
      (E) => p([...s, ...E]),
      { maxIterations: v }
    );
    return S?.rays.map((E, y) => ({ ray: E, edge: m[S.kept[y]].edge }));
  }, x = (m, w) => m.length === w.length && m.every(({ ray: v }, S) => Math.abs(v.height - w[S].ray.height) <= 1e-9 * v.chord), k = (m) => {
    if (m.length === 0 || s.length + m.length > Rs) return !1;
    const w = n.edgeBase + s.length;
    let v = M(m, w, 1), S = !1;
    for (; v && v.length > 0; ) {
      const E = g();
      if (E === 0) break;
      const y = [...s, ...v.map(({ ray: O }) => b(O))];
      e.builds++;
      const _ = n.build(y, E), T = _ && "result" in _ ? _ : void 0, B = T ? Go(T.analysis, w) : void 0;
      if (T && B.size === 0)
        return r = r.concat(
          v.map(({ ray: O, edge: I }, R) => ({
            node: w + R,
            kind: "hullEdge",
            edge: I,
            ...O.anchor === void 0 ? {} : { anchor: O.anchor }
          }))
        ), s = y, i = T, o = n.snapshot(), !0;
      if (n.restore(o), T && B.size < v.length) {
        v = v.filter((O, I) => !B.has(w + I)), h = !0;
        continue;
      }
      const V = _ && !("result" in _) ? _ : void 0;
      if (V) {
        const O = new Set(V.culprits.filter((I) => I >= w && I < w + v.length));
        if (O.size > 0 && O.size < v.length) {
          v = v.filter((I, R) => !O.has(w + R)), e.culpritRetries++, h = !0;
          continue;
        }
      }
      if (S) return !1;
      S = !0;
      const A = M(v, w, pr);
      if (!A || x(A, v)) return !1;
      v = A;
    }
    return !1;
  };
  for (let m = 1; m <= $o && !d(); m++) {
    const { analysis: w } = i, v = [];
    for (const E of w.dropped) {
      const y = E.map((T) => w.points[T].paper.join(",")).join("|");
      if (a.has(y) || (a.add(y), s.length + v.length + 1 > Rs)) continue;
      const _ = Yo(w, E);
      _ && v.push(_);
    }
    if (v.length === 0) break;
    e.rounds = m;
    const S = (E, y) => y.map((_) => ({ ray: _, edge: E.edge }));
    if (k(v.flatMap((E) => S(E, E.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const E of v)
      for (const [y, _] of E.variants.entries()) {
        if (d()) break;
        if (k(S(E, _))) {
          e.perEdge++, y > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(o), e.cost = l(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const Tn = new Float64Array(1), Ko = new BigUint64Array(Tn.buffer);
function ut(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Tn[0] = n, Ko[0] += n > 0 ? 1n : -1n, Tn[0]);
}
function Tt(n) {
  return -ut(-n);
}
const Cs = (() => {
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
function Ke(n, t, e, s) {
  const r = ut(e + s);
  return [Tt(Tt(n - t) - r), ut(ut(n - t) + r)];
}
function Ho(n, t = 2) {
  const e = n.length - 1, s = ut(
    ut(Math.abs(n[e][0] - n[0][0])) + ut(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const u = Mn(c[f]);
      r = ut(r + (Number.isFinite(u) ? u : 1 / 0));
    }
  const i = Tt(1 - ut(4 * t * Cs)), o = ut(ut(s + r) / i), a = ut(ut(t * Cs) * o);
  return {
    e: n.map((c) => [
      ut(Mn(c[0]) + a),
      ut(Mn(c[1]) + a)
    ]),
    Cplus: o
  };
}
function Jo(n) {
  const t = [0];
  for (let e = 1; e < n.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(n[e][0] - n[e - 1][0], 2) + Math.pow(n[e][1] - n[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function Ps(n, t = 2) {
  const { e } = Ho(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= s; g++) {
    const p = Ke(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), b = Ke(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), M = xt.absLo(p), x = xt.absHi(p), k = xt.absLo(b), m = xt.absHi(b), w = Math.max(0, Tt(Math.sqrt(Tt(Tt(M * M) + Tt(k * k))))), v = ut(Math.sqrt(ut(ut(x * x) + ut(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(Tt(a[g - 1] + r[g])), c.push(ut(c[g - 1] + i[g]));
  const f = new Array(s + 1).fill(0), u = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = Tt(f[g + 1] + r[g + 1]), u[g] = ut(u[g + 1] + i[g + 1]);
  const l = Jo(n), d = [], h = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, Tt(a[g] / ut(a[g] + u[g]))), b = Math.min(1, ut(c[g] / Tt(c[g] + f[g])));
    d.push([p, b]), h.push(ut(Math.max(Math.abs(l[g] - p), Math.abs(l[g] - b))));
  }
  for (let g = 1; g <= s; g++) l[g] > l[g - 1] || (o = !1);
  return { I: d, E: h, r: l, e, ok: o };
}
const ze = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Ds = (n) => [n[0], [-n[1][1], -n[1][0]]];
function Qo(n, t, e, s) {
  const r = n.length - 1, i = (d, h, g, p) => [
    Ke(d[g][0], d[p][0], h[g][0], h[p][0]),
    Ke(d[g][1], d[p][1], h[g][1], h[p][1])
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
    const h = i(t, s, d, 0), g = i(n, e, d, 0), p = ze(h, c), b = ze(g, f);
    xt.has0(xt.sub(p[0], b[0])) && xt.has0(xt.sub(p[1], b[1])) || (u = !1);
    const M = ze(h, Ds(c)), x = ze(Ds(g), f);
    if (xt.has0(xt.sub(M[0], x[0])) && xt.has0(xt.sub(M[1], x[1])) || (l = !1), !u && !l) return !1;
  }
  return u || l;
}
function Zo(n, t, e, s = 1e-9) {
  const r = n.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const i = Ps(n), o = Ps(t);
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
    const b = ut(Math.abs(i.r[g] - o.r[g]));
    if (!(b <= e || b <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!Qo(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const l = ut(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), b = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    d = Math.min(d, Tt(b - p));
  }
  const h = Math.max(e, Math.min(l, s));
  if (!(d > ut(h + l))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: u };
}
const ta = 256 * Number.EPSILON, vr = 4, ea = 1e-9;
function na(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function sa(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function ra(n, t, e = vr) {
  const s = (i) => {
    let o = 0;
    for (let c = 1; c < i.length; c++)
      o += Math.sqrt(
        Math.pow(i[c][0] - i[c - 1][0], 2) + Math.pow(i[c][1] - i[c - 1][1], 2)
      );
    const a = na(sa(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = ta + e * (s(n) + s(t));
  return Math.min(r, ea);
}
function ia(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const c = (v, S) => Math.abs(t[S + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === S && s[v] === !0;
  let f = o, u = -1, l = a, d = -1;
  for (let v = 0; v < o; v++)
    for (let S = 0; S < a; S++)
      c(v, S) && (f = Math.min(f, v), u = Math.max(u, v), l = Math.min(l, S), d = Math.max(d, S));
  if (u < 0) return { illstToMerc: r, mercToIllst: i };
  const h = u - f + 1, g = d - l + 1, p = g + 1, b = new Int32Array((h + 1) * p), M = new Float64Array((h + 1) * p), x = new Uint8Array((h + 1) * p), k = (v, S, E, y) => v > E || v === E && S < y;
  for (let v = 1; v <= h; v++)
    for (let S = 1; S <= g; S++) {
      const E = v * p + S, y = E - p, _ = E - 1;
      let T = b[y], B = M[y], V = 0;
      k(b[_], M[_], T, B) && (T = b[_], B = M[_], V = 1);
      const A = f + v - 1, O = l + S - 1;
      if (c(A, O)) {
        const I = y - 1, R = b[I] + 1, P = M[I] + Math.abs(t[O + 1][3] - n[A + 1][3]);
        k(R, P, T, B) && (T = R, B = P, V = 2);
      }
      b[E] = T, M[E] = B, x[E] = V;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = x[m * p + w];
    if (v === 2) {
      const S = f + m - 1 + 1, E = l + w - 1 + 1;
      r[S] = E, i[E] = S, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function br(n, t, e, s = vr) {
  const r = Bn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = ra(n, t, s);
  let o;
  e === "perPoint" && Zo(n, t, i).ok && (o = n.map(() => !0));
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
  }), { illstToMerc: c, mercToIllst: f } = ia(a[0], a[1], i, o), u = [c, f], l = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= i) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((b, M) => {
      if (M === 0 || M === h.length - 1) return;
      const x = b[0], k = b[3], m = u[g][M];
      if (m >= 0) {
        g === 0 && d.push([x, p[m][0], k]);
        return;
      }
      if (!l(k, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], S = p[w + 1], E = v[3], y = S[3];
          if (E < k && y > k) {
            const _ = (k - E) / (y - E), T = [
              (S[0][0] - v[0][0]) * _ + v[0][0],
              (S[0][1] - v[0][1]) * _ + v[0][1]
            ];
            d.push(
              g === 0 ? [x, T, k] : [T, x, k]
            );
            return;
          }
        }
    });
  }), d.sort((h, g) => h[2] - g[2]);
}
const yr = /* @__PURE__ */ new WeakSet();
function oa(n) {
  yr.add(n);
}
function xr(n) {
  return n !== void 0 && yr.has(n);
}
const aa = 5e-3, ca = 0.999, Ls = 1e-9, fa = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function $s(n, t) {
  const e = je(n, t), s = fa(n, t) - e * 10;
  return s < Ls ? [e, (e + 35) % 36] : s > 10 - Ls ? [e, (e + 1) % 36] : [e];
}
function Vs(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], i = n[(s + 1) % n.length], o = Math.sign(ct(r[0], r[1], i[0], i[1], t[0], t[1]));
    if (o === 0) return !1;
    if (e === 0) e = o;
    else if (o !== e) return !1;
  }
  return e !== 0;
}
class Dn {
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
      const l = oe(r.map((d) => s(d)[u]));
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
        for (const h of $s(l, this.centroid.forw))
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
    return e.every((r) => s.has(r)) ? new Dn(t) : null;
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
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < ca) || c.gcp && (u[0] === s.minx || u[0] === s.maxx || u[1] === s.miny || u[1] === s.maxy))
          return;
        c.counted && (r -= u[0], i -= u[1], o--);
      }
      if (c.to) {
        const { forw: f, bakw: u } = c.to;
        if (!Vs(this.hull.forw, f) || !Vs(this.hull.bakw, u) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of $s(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(u) < 1)) return;
        c.counted && (r += f[0], i += f[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= aa * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const la = 1e-6;
function zs(n, t) {
  const e = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [i, o, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (f) => e(i[f], o[f]) <= la * Math.max(e(i[f], a[f]), e(o[f], a[f]))
    ) && s.push(ua(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const ua = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, Xs = (n, t, e) => Math.sign(ct(n[0], n[1], t[0], t[1], e[0], e[1])), ha = 1024 * 2 ** -51, da = 1024 * Number.EPSILON;
function ga(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= ha + da * Math.max(Math.abs(n), Math.abs(t));
}
class pa {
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
    return this.bandStats === void 0 && (this.bandStats = Dn.of(this)), this.bandStats;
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
      const [i, o] = tr(e, r);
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
      for (const i of zs(s, r)) e.add(i);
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
        if (!pe(s.map((o) => [o[r][0], o[r][1]]))) continue;
        const i = this.legacyNeedles;
        if (!(i && zs(e, s).some((o) => i.has(o))))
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
        ga(a, o[c]) || s++;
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
function Us(n, t, e = {}) {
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
    const [v, S, E] = w.map(f);
    if (!v || !S || !E) return { reason: "inconsistent" };
    const y = Xs(v[0], S[0], E[0]);
    l += y, u += y * Xs(v[1], S[1], E[1]);
  }
  if ((u < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new tn(r, l < 0 ? -1 : 1), h = new pa(d, {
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
      const _ = h.edges[E];
      y = d.addVertex(
        { kind: "edgeNode", edge: _.id, order: _.nodes.length },
        w,
        v,
        [We(_.id)]
      ), _.nodes.push(y);
    } else
      y = d.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${S}`, y);
  });
  for (const w of h.edges) {
    const v = We(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], S) => {
    const E = d.addVertex({ kind: "boundary", order: S }, w, v, [
      Qt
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
  const k = [...h.gcps, ...h.nodeOrder()], m = oe(
    k.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(k[w], k[v]) && d.setFlag(k[w], k[v], Ct);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const ma = 3, mt = (n) => ({ ok: !1, reason: n }), kr = { overlap: 0, forbidden: 0, polish: 0 }, qs = (n, t, e) => ct(n[0], n[1], t[0], t[1], e[0], e[1]), He = (n, t) => n[0] === t[0] && n[1] === t[1];
function en(n, t, e) {
  const s = (a) => n.vertices.get(a).forw, r = (a) => {
    const c = n.positive(a);
    return c !== void 0 && c.every((f, u) => qs(s(f), s(c[(u + 1) % 3]), t) >= 0);
  }, i = [e];
  let o = e;
  for (let a = 0; a <= n.triangles.size; a++) {
    const c = n.positive(o);
    if (!c) break;
    let f, u = !1;
    for (let l = 0; l < 3 && f === void 0; l++) {
      const d = c[l], h = c[(l + 1) % 3];
      qs(s(d), s(h), t) >= 0 || (u = !0, f = n.byEdge.get(at(d, h)).find((g) => g !== o));
    }
    if (!u) return { triangle: o, path: i };
    if (f === void 0) break;
    o = f, i.push(o);
  }
  for (const a of n.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function Sr(n, t, e) {
  const s = (o) => n.vertices.get(o).forw, r = /* @__PURE__ */ new Set([e]), i = [e];
  for (let o = 0; o < i.length; o++) {
    const a = n.triangles.get(i[o]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (zt | Ct)))
        for (const u of n.byEdge.get(f)) {
          if (r.has(u)) continue;
          const l = n.positive(u);
          if (!l) continue;
          const [d, h, g] = l.map(s);
          Qe(
            d[0],
            d[1],
            h[0],
            h[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * hr > 0 && (r.add(u), i.push(u));
        }
    }
  }
  return r;
}
function Ys(n, t, e, s) {
  const r = en(n, t, s);
  if (!r) return;
  const i = (f) => n.vertices.get(f).forw, o = (f) => {
    const u = n.triangles.get(f);
    for (let l = 0; l < 3; l++) {
      const d = i(u[l]), h = i(u[(l + 1) % 3]);
      if (qe(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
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
function nn(n, t, e) {
  if (e?.force) return () => n.resetBand();
  const s = n.band(), r = s?.keeps(n, t);
  if (!(!s || !r))
    return () => s.commit(r);
}
function sn(n, t, e, s) {
  let r = t, i;
  for (let o = 0; o <= ma; o++) {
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
function rn(n, t, e, s) {
  const { mesh: r } = n, i = (m) => e && m === e.vertex ? e : r.vertices.get(m), o = /* @__PURE__ */ new Set(), a = [], c = [], f = [], u = r.triangles.keys().next().value;
  if (u === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) o.add(v);
    const w = r.vertices.get(e.vertex);
    if (!He(e.forw, w.forw)) {
      const v = en(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((S) => S !== e.vertex && He(r.vertices.get(S).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const S of v.path) o.add(S);
        for (const S of Sr(r, e.forw, v.triangle)) o.add(S);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, S = Ys(r, r.vertices.get(v).forw, e.forw, u);
      if (!S) return mt("pointOutside");
      for (const E of S) o.add(E);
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
        if (n.supplements.some((V) => V.edge.includes(B) || V.anchor === B))
          return mt("unsupported");
        for (const V of r.byVertex.get(B)) o.add(V);
        c.push(B), a.push({ vertex: B, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), S = i(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, y = E ? br(
      [v.forw, ...m.forwNodes, S.forw],
      [v.bakw, ...m.bakwNodes, S.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      xr(n) ? "legacy" : "perPoint"
    ).map(([T, B]) => [T, B]) : [];
    if (E && y.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), l.push({ spec: m, nodes: y });
    for (const [T, B] of y)
      a.push({ to: { forw: T, bakw: B }, gcp: !1, counted: !0 });
    const _ = [v.forw, ...y.map(([T]) => T), S.forw];
    for (let T = 0; T + 1 < _.length; T++) {
      const B = Ys(r, _[T], _[T + 1], u);
      if (!B) return mt("pointOutside");
      for (const V of B) o.add(V);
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
  const d = nn(n, a, s);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], b = [], M = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of l) {
    const { edge: v } = m, S = We(v.id);
    if (m.fresh)
      for (const _ of [v.start, v.end]) {
        const { groups: T } = r.vertices.get(_);
        T.includes(S) || (T.push(S), b.push({ vertex: _, group: S }));
      }
    const E = w.map(
      ([_, T], B) => r.addVertex({ kind: "edgeNode", edge: v.id, order: B }, _, T, [S])
    );
    g.push(...E), M.set(m, E);
    const y = [v.start, ...E, v.end];
    for (let _ = 0; _ + 1 < y.length; _++)
      p.push([y[_], y[_ + 1], zt]);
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
      r.revision++, k = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: kr, vertices: x };
    }
  else
    k = sn(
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
      const v = We(w.id);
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
function wa(n, t, e, s) {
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
  if (u.length === 0 && He(a, o.forw)) {
    const l = nn(
      n,
      [{ vertex: i, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      s
    );
    if (!l) return mt("unsupported");
    const d = r.star(i);
    if (d.size === 0) return mt("unsupported");
    const h = (p) => p === i ? { ...o, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [b, M, x] = r.triangles.get(p);
      return r.okNew(b, M, x, h);
    }))
      return r.relocate(i, a, c), l(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: kr,
        vertices: { added: [], removed: [], moved: [i] }
      };
  }
  return rn(n, u, { vertex: i, forw: a, bakw: c }, s);
}
function va(n, t, e, s, r, i) {
  const { mesh: o } = n;
  if (n.pointVertex.has(t)) return mt("idInUse");
  const a = o.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const c = nn(
    n,
    [{ to: { forw: e, bakw: s }, gcp: !0, counted: !0 }],
    i
  );
  if (!c) return mt("unsupported");
  const f = en(o, e, a);
  if (!f) return mt("pointOutside");
  if (o.triangles.get(f.triangle).some((h) => He(o.vertices.get(h).forw, e)))
    return mt("duplicate");
  const l = o.addVertex({ kind: "gcp", id: t }, e, s), d = sn(
    o,
    Sr(o, e, f.triangle),
    { add: [l] },
    { added: [l], removed: [], moved: [] }
  );
  return d.ok ? (c(), n.gcps.splice(r ?? n.gcps.length, 0, l), n.pointVertex.set(t, l), d) : (o.dropVertex(l), d);
}
function ba(n, t, e) {
  const { mesh: s } = n, r = n.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (n.edges.some((f) => f.start === r || f.end === r) || n.supplements.some(
    (f) => f.edge.includes(r) || f.anchor === r
  ))
    return mt("unsupported");
  const i = nn(
    n,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!i) return mt("unsupported");
  const o = s.star(r);
  if (o.size === 0) return mt("unsupported");
  const a = s.vertices.get(r).ref, c = sn(
    s,
    o,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (i(), n.gcps.splice(n.gcps.indexOf(r), 1), n.pointVertex.delete(t)), c;
}
function ya(n, t) {
  const { mesh: e } = n, s = n.pointVertex.get(t), r = [];
  if (s === void 0) return r;
  const i = new Set(
    n.supplements.filter((a) => a.edge.includes(s) || a.anchor === s).map((a) => a.vertex)
  ), o = (a) => a.edge.some((c) => i.has(c)) || a.anchor !== void 0 && i.has(a.anchor);
  if (n.supplements.some((a) => !i.has(a.vertex) && o(a)))
    return [mt("unsupported")];
  for (const a of [...n.supplements]) {
    if (!a.edge.includes(s) && a.anchor !== s) continue;
    const c = e.star(a.vertex), f = e.vertices.get(a.vertex).ref, u = sn(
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
function xa(n, t, e, s, r = [], i = [], o, a) {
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
  }, l = rn(
    n,
    [{ edge: u, fresh: !0, drop: !1, forwNodes: r, bakwNodes: i }],
    void 0,
    a
  );
  return l.ok && n.edges.splice(o ?? n.edges.length, 0, u), l;
}
function ka(n, t, e) {
  const s = n.edges.find((i) => i.id === t);
  if (!s) return mt("unknownEdge");
  const r = rn(
    n,
    [{ edge: s, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && n.edges.splice(n.edges.indexOf(s), 1), r;
}
function Sa(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? rn(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function Ma(n, t) {
  const { mesh: e } = n, s = n.worldFileProjection();
  if (!n.centroid && !s) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (L) => e.vertices.get(L), i = new Set(n.supplements.map(({ vertex: L }) => L)), o = [...n.gcps, ...n.nodeOrder()], a = o.filter((L) => !i.has(L));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const L of a)
    c += r(L).forw[0], f += r(L).forw[1];
  const u = [c / a.length, f / a.length], l = e.triangles.keys().next().value, d = l === void 0 ? void 0 : en(e, u, l);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [h, g, p] = e.triangles.get(d.triangle).map(r), b = (g.forw[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (g.forw[1] - h.forw[1]);
  if (b === 0) return { ok: !1, reason: "bandFailed" };
  const M = ((u[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (u[1] - h.forw[1])) / b, x = ((g.forw[0] - h.forw[0]) * (u[1] - h.forw[1]) - (u[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / b, k = {
    forw: u,
    bakw: [
      h.bakw[0] + M * (g.bakw[0] - h.bakw[0]) + x * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + M * (g.bakw[1] - h.bakw[1]) + x * (p.bakw[1] - h.bakw[1])
    ]
  }, m = n.centroid?.forw ?? u, w = {};
  for (const L of ["forw", "bakw"])
    for (const [U] of oe(a.map((z) => r(z)[L]))) {
      const z = r(a[U]);
      w[`${z.forw[0]}:${z.forw[1]}`] = { forw: z.forw, bakw: z.bakw };
    }
  const v = n.gcps.map((L) => r(L).forw[0]), S = n.gcps.map((L) => r(L).forw[1]), E = Math.min(...v), y = Math.max(...v), _ = Math.min(...S), T = Math.max(...S), B = {
    convexBuf: w,
    centroid: k,
    allGcps: o.map((L) => ({ forw: r(L).forw, bakw: r(L).bakw })),
    minx: E,
    maxx: y,
    miny: _,
    maxy: T
  }, V = s ? (L) => ar(L, s) : t === "birdeye" ? or : ir, A = new Set(n.ring.map((L) => je(r(L).forw, m))), O = /* @__PURE__ */ new Set();
  for (let L = 0; L < 36; L++) A.has(L) || O.add(L);
  const I = n.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && n.ring.length < 36 ? { skipBins: O } : void 0, R = I ? [I, void 0] : [void 0], P = oe(o.map((L) => r(L).forw)), D = n.ring.map((L) => r(L).ref), N = y - E, F = T - _;
  let X = "bandFailed";
  for (const L of R) for (const U of Rn) {
    const z = V(
      {
        ...B,
        ...L ? { ring: L } : {},
        minx: E - U * N,
        maxx: y + U * N,
        miny: _ - U * F,
        maxy: T + U * F
      },
      !0
    );
    if (z.length < 4 || !z.every(({ bakw: W }) => W.every(Number.isFinite)) || !s && (!ge(z.map((W) => W.forw), k.forw, -1) || !ge(z.map((W) => W.bakw), k.bakw, 1)))
      continue;
    const q = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, Y = gr(q, { vertices: z, hull: P });
    if (!Y.ok) {
      if (Y.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      X = "bandFailed";
      continue;
    }
    return n.ring = q.ring, s || (n.centroid = k), n.resetBand(), {
      ok: !0,
      removed: Y.removed,
      added: Y.added,
      removedVertices: D,
      addedVertices: q.ring,
      margin: U
    };
  }
  return { ok: !1, reason: X };
}
const Je = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Ea(n, t, e) {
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
      if (!Me(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, l = (h, g) => {
    const p = Bn(h.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const h of t)
    switch (h.type) {
      case "addPoint": {
        if (!Number.isInteger(h.id) || r.includes(h.id))
          throw new Error(`applyEdits: 対応点の id ${h.id} は使えません`);
        u(h.forw, h.bakw);
        const g = f(h.position, s.length);
        s.splice(g, 0, [h.forw, Je(h.bakw, e)]), r.splice(g, 0, h.id);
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
          h.bakw ? Je(h.bakw, e) : s[g][1]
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
const js = (n) => n === "duplicate" || n === "unknownPoint" || n === "unknownEdge" || n === "idInUse" ? "unsupported" : n;
function Gs(n, t, e, s, r = !1) {
  const { mesh: i } = n, o = [...i.bad].sort((y, _) => y - _), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (y) => JSON.stringify(y), u = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (y, _) => {
    switch (y.type) {
      case "addPoint":
        return va(n, y.id, y.forw, Je(y.bakw, e), y.position, _);
      case "removePoint":
        return ba(n, y.id, _);
      case "movePoint":
        return wa(
          n,
          y.id,
          { forw: y.forw, bakw: y.bakw ? Je(y.bakw, e) : void 0 },
          _
        );
      case "addEdge":
        return xa(n, y.id, y.start, y.end, y.forwNodes, y.bakwNodes, y.position, _);
      case "removeEdge":
        return ka(n, y.id, _);
      case "replaceEdgeNodes":
        return Sa(n, y.id, y.forwNodes, y.bakwNodes, _);
    }
  };
  let g = r && s !== void 0, p = !1;
  const b = (y) => {
    for (const _ of y.removed)
      c.delete(_) || a.add(_);
    for (const _ of y.added) c.add(_);
    for (const _ of y.vertices.removed) u.set(f(_), _);
    for (const _ of y.vertices.added) l.add(_);
    for (const _ of y.vertices.moved) d.add(_);
  };
  for (const y of t) {
    let _ = h(y);
    if (!_.ok && _.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (y.type === "removePoint")
        for (const T of ya(n, y.id)) {
          if (!T.ok) return { ok: !1, reason: js(T.reason) };
          b(T), p = !0, g = !0;
        }
      _ = h(y, { force: !0 }), _.ok && (g = !0);
    }
    if (!_.ok) return { ok: !1, reason: js(_.reason) };
    b(_);
  }
  if (g) {
    const y = Ma(n, s.vertexMode);
    if (!y.ok) return { ok: !1, reason: y.reason };
    for (const _ of y.removed)
      c.delete(_) || a.add(_);
    for (const _ of y.added) c.add(_);
    for (const _ of y.removedVertices) u.set(f(_), _);
    for (const _ of y.addedVertices) l.add(_);
  }
  const M = /* @__PURE__ */ new Map(), x = [];
  for (const y of d) {
    const _ = i.vertices.get(y);
    _ && !l.has(y) && M.set(f(_.ref), { ref: _.ref, forw: _.forw, bakw: _.bakw });
  }
  for (const y of l) {
    const _ = i.vertices.get(y);
    if (!_) continue;
    const T = f(_.ref), B = { ref: _.ref, forw: _.forw, bakw: _.bakw };
    u.delete(T) ? M.set(T, B) : x.push(B);
  }
  const k = /* @__PURE__ */ new Set();
  for (const y of u.keys())
    M.has(y) && k.add(y);
  for (const y of k) u.delete(y);
  let m;
  const w = (y) => {
    m = m ? [Math.min(m[0], y[0]), Math.min(m[1], y[1]), Math.max(m[2], y[0]), Math.max(m[3], y[1])] : [y[0], y[1], y[0], y[1]];
  }, v = [];
  for (const y of c) {
    const _ = i.triangles.get(y);
    if (!_) continue;
    const T = _.map((B) => {
      const V = i.vertices.get(B);
      return w(V.forw), V.ref;
    });
    v.push({ id: y, vertices: T });
  }
  for (const { forw: y } of M.values()) w(y);
  const S = [...i.bad].sort((y, _) => y - _), E = S.length !== o.length || S.some((y, _) => y !== o[_]);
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
      ...u.size > 0 ? { removedVertices: [...u.values()] } : {},
      ...x.length > 0 ? { addedVertices: x } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: S } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Ws = 2.00704, Ks = 3.00001, _a = 12, Aa = 4, Hs = 1, Js = 4, Ia = 8, Ta = 24;
function Na(n) {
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
const Qs = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Oa = 32, Zs = 1e-6, Fa = 24;
class rt extends Vn {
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
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Ea(this.currentInputs(), t, s);
    let i = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => pn(c[0], a)))
        i = "unsupported";
      else {
        const c = Gs(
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
    return this.syncFromMesh(), !this.tins?.forw || this.useV2Algorithm || this.strict_status === rt.STATUS_LOOSE ? [] : _s(this.tins.forw.features);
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
    if (super(), t.bounds ? this.setBounds(t.bounds) : (this.setWh(t.wh), this.vertexMode = t.vertexMode || rt.VERTEX_PLAIN), this.strictMode = t.strictMode || rt.MODE_AUTO, this.yaxisMode = t.yaxisMode || rt.YAXIS_INVERT, this.importance = t.importance || 0, this.priority = t.priority || 0, this.stateFull = t.stateFull || !1, this.useV2Algorithm = t.useV2Algorithm ?? !1, this.useSupplementPairs = t.supplementPairs ?? !0, this.incremental = t.incremental ?? !1, this.incrementalRebuild = t.incrementalRebuild ?? !0, this.incrementalBand = t.incrementalBand ?? !1, this.strictFlipSearch = t.strictFlipSearch ?? !0, t.outerTransform === "worldFile") {
      if (this.useV2Algorithm) throw new Error("V2 では world file 外周を使えません");
      if (!t.worldFile) throw new Error("worldFile が必要です");
      Mr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Ws : Ks;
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
    this.syncFromMesh(), this.edges = zn(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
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
    o.push(t[0]), this.boundsPolygon = de([o]), this.xy = [e, r], this.wh = [s - e, i - r], this.vertexMode = rt.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Ws : Ks, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
      const [M, x] = this.points[b];
      return g[0] === M[0] && g[1] === M[1] && p[0] === x[0] && (r ? -1 * p[1] : p[1]) === x[1];
    })) || e?.edges && JSON.stringify(zn(e.edges)) !== JSON.stringify(this.edges ?? []))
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
    const f = Us(t, a);
    if (!("model" in f)) return s(f.reason);
    const { model: u } = f, l = u.mesh.audit();
    if (l.nonManifoldEdges > 0 || l.orphanVertices > 0 || !l.indexMatches) return s("inconsistent");
    if (l.bad.length > 0 || l.forwFolds > 0) return s("notStrict");
    if (!l.boundarySimple) return s("boundary");
    if (l.missingRequired > 0) return s("requiredEdge");
    if (l.forbiddenBoundary > 0) return s("forbidden");
    const d = t.vertices_params;
    return u.verticesParamsMismatch(d) > 0 ? s("verticesParams") : u.worldFileMismatches() > 0 ? s("inconsistent") : (u.markLegacyNeedles(), this.mesh = u, this.meshFailure = void 0, c && oa(u), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Gs(this.mesh, [], this.yaxisMode === rt.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
    if (!t.ok) return;
    const e = this.mesh.hasCollapsedTriangles() ? rt.STATUS_ERROR : t.patch.strict_status;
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
    const o = { ...s.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Vn();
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
      e.sweepKinks += Ue(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Zs && e.gcpRoundTrip.backward <= Zs || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = o), e;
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
  calculateStrictTin(t = ws) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (r) => fe(r)
    );
    this.tins.bakw = bt(t);
    const e = {};
    this.tins.forw.features.forEach((r, i) => {
      const o = this.tins.bakw.features[i];
      lr(e, { forw: r, bakw: o });
    });
    const s = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    mo(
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
    const e = _s(this.tins?.forw?.features ?? []);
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
      this.pointsSet.edges.map(([m, w]) => ko(o(m), o(w)))
    ), c = (this.edgeNodes ?? []).length, f = So(r, a, c);
    if (!f) return;
    const u = new Set(f.triangles.map(({ ids: m }) => e(m))), l = (m) => u.has(e(t.map((w) => m.properties[w].index))), d = new Set(r), h = f.triangles.filter((m) => !d.has(m)).map(
      (m) => de([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => fe(m));
    this.tins = {
      forw: bt([...s.filter(l), ...h]),
      bakw: bt([...g.filter(l), ...h.map((m) => fe(m))])
    };
    const p = [], b = [], M = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: S, anchor: E } of f.added) {
      const y = Vt(w, v, m);
      p.push(y), b.push(Ht(y)), M.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: S, anchor: E }), this.edgeNodes.push([w, v]);
    }
    const x = (m) => String(m.properties.target.index).startsWith("b"), k = (m, w) => {
      const v = m.findIndex(x), S = v < 0 ? m.length : v;
      return bt([...m.slice(0, S), ...w, ...m.slice(S)]);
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
    const t = this.buildPointsSet(xr(this.mesh) ? "legacy" : "perPoint");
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
      Ba(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], u = Vt(c, f, a);
      e.forw.push(u), e.bakw.push(Ht(u));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      Ca(o[a][2], this.points.length, a), Ra(o[a], a);
    for (let a = 0; a < o.length; a++) {
      const c = o[a][2], f = Object.assign([], o[a][0]), u = Object.assign([], o[a][1]);
      if (f.length === 0 && u.length === 0) {
        s.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), u.unshift(this.points[c[0]][1]), u.push(this.points[c[1]][1]), br(f, u, t).forEach((l, d, h) => {
        r[i] = [
          l[0],
          l[1]
        ];
        const g = Vt(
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
    const t = kn(
      this.pointsSet.forw.features,
      this.tins.forw,
      this.pointsSet.edges,
      this.points.length,
      -1
    );
    if (!t) return !1;
    const e = Lo(t.mesh, pe);
    if (!e) return !1;
    const s = this.captureBuild(), r = Ie(dr(t, e.triangles));
    return this.tins = { forw: r, bakw: bt(r.features.map((i) => fe(i))) }, this.detectStrictKinks(1), !this.isStrict() || this.hasCollapsedTriangles() ? (this.restoreBuild(s), !1) : (this.addIndexedTin(), this.lastFlipSearch = { flips: e.flips, round: e.round }, !0);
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
      const t = Us(this.getCompiled(), this.pointsSet.edges, {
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
      forw: bt([...i.forw]),
      bakw: bt([...i.bakw])
    }, l = De(
      u.forw,
      i.edges,
      "target"
    ), d = De(
      u.bakw,
      i.edges,
      "target"
    );
    if (l.features.length === 0 || d.features.length === 0)
      throw "TOO LINEAR1";
    const h = ti(u.forw), g = is(u.forw);
    if (!g) throw "TOO LINEAR2";
    const p = {}, b = g.geometry.coordinates[0];
    let M;
    try {
      M = b.map((F) => ({
        forw: F,
        bakw: an(ie(F), l)
      })), M.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const x = is(u.bakw);
    if (!x) throw "TOO LINEAR2";
    const k = x.geometry.coordinates[0];
    try {
      M = k.map((F) => ({
        bakw: F,
        forw: an(ie(F), d)
      })), M.forEach((F) => {
        p[`${F.forw[0]}:${F.forw[1]}`] = F;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const m = {
      forw: h.geometry.coordinates,
      bakw: an(h, l)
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
    }, E = e === rt.MODE_STRICT || e === rt.MODE_AUTO, y = (F, X, L) => {
      if (!E || this.isStrict() || !F.boundary) return { result: F };
      const U = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: v.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), z = (st) => {
        i.forw.splice(0, i.forw.length, ...st.raw[0]), i.bakw.splice(0, i.bakw.length, ...st.raw[1]), v.splice(0, v.length, ...st.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...st.edgeNodes), this.restoreBuild(st.build), this.supplementRecords = st.supplementRecords, this.lastSupplementDiagnostics = st.supplementDiagnostics;
      }, q = U(), Y = this.attemptTotal, W = () => this.attemptTotal - Y, K = (st, C) => {
        const $ = C.map(([Q]) => Q), G = C.map(([, Q]) => Q);
        return (st[0] === Math.min(...$) || st[0] === Math.max(...$)) && (st[1] === Math.min(...G) || st[1] === Math.max(...G));
      }, tt = (st) => {
        i.forw.splice(0, i.forw.length, ...q.raw[0]), i.bakw.splice(0, i.bakw.length, ...q.raw[1]), v.splice(0, v.length, ...q.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...q.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const C = L(st);
        return { built: C, strict: C.boundary !== void 0 && this.isStrict() };
      }, H = /* @__PURE__ */ new Set(), J = F.boundary.vertices.map(({ forw: st }) => st), et = new Set(
        J.filter((st) => !K(st, J)).map((st) => je(st, m.forw))
      );
      try {
        let st = F;
        for (let C = 0; C < Aa && !(W() + X >= Js * X); C++) {
          const $ = st.boundary.vertices.map(({ forw: ot }) => ot), G = H.size;
          for (const ot of Di(this.tins.forw)) {
            if (K(ot, $)) continue;
            const ht = je(ot, m.forw);
            for (let kt = -Hs; kt <= Hs; kt++) H.add((ht + kt + 36) % 36);
          }
          if (H.size === G || H.size >= Ta) break;
          const Q = tt({ skipBins: new Set(H) });
          if (!Q.built.boundary)
            return z(q), { result: F };
          if (Q.strict) {
            let ot = { result: Q.built, state: U() };
            for (const ht of Na(H)) {
              if (!ht.some((Zt) => et.has(Zt))) continue;
              if (W() >= Ia * X) break;
              const kt = new Set([...H].filter((Zt) => !ht.includes(Zt))), Pt = tt({ skipBins: kt });
              if (Pt.strict) {
                for (const Zt of ht) H.delete(Zt);
                ot = { result: Pt.built, state: U() };
              }
            }
            return z(ot.state), { result: ot.result, kind: "thinned" };
          }
          st = Q.built;
        }
        if (W() < Js * X) {
          const C = tt({ cornersOnly: !0 });
          if (C.strict) return { result: C.built, kind: "corners" };
        }
      } catch {
      }
      return z(q), { result: F };
    }, _ = this.incrementalRebuild && !this.localRebuildDisabled && E, T = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? T : void 0;
    let B;
    const V = i.forw.length, A = (F, X, L, U, z) => {
      const q = F ? { ...S, ring: F } : S, Y = a - o, W = f - c, K = oe(i.forw.map(({ geometry: $ }) => $.coordinates)), tt = K.filter(($) => !X.has(be($))), H = i.forw.slice(V).map(($) => ({
        index: $.properties.target.index,
        forw: $.geometry.coordinates,
        bakw: $.properties.target.geom
      }));
      let J;
      for (const $ of Rn) {
        const G = L.get($) ?? { forwReuse: {} };
        L.set($, G);
        const Q = G.vertices ?? (G.vertices = U({
          ...q,
          minx: o - $ * Y,
          maxx: a + $ * Y,
          miny: c - $ * W,
          maxy: f + $ * W
        }, !0));
        if (z) {
          if (Q.length < 4 || !Q.every(({ bakw: Pt }) => Pt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !ge(Q.map((Pt) => Pt.forw), m.forw, -1) || !ge(Q.map((Pt) => Pt.bakw), m.bakw, 1)
        ) continue;
        const ot = Oo(B), ht = gr(ot, { vertices: Q, addPoints: H, hull: tt, forwOnly: !0 });
        if (!ht.ok) continue;
        ot.mesh.repairBad(), ot.mesh.bad.size > 0 && ot.mesh.bad.size <= Oa && ot.mesh.healBad();
        const kt = Bo(ot);
        if (!(z && kt > 0) && ((!J || kt < J.flips) && (J = { build: ot, vertices: Q, margin: $, flips: kt, applied: ht.applied }), kt === 0))
          break;
      }
      if (!J) return;
      const et = {
        forw: J.vertices.map(({ forw: $, bakw: G }, Q) => Vt($, G, `b${Q}`)),
        bakw: []
      };
      et.bakw = et.forw.map(Ht), this.pointsSet = {
        forw: bt([...i.forw, ...et.forw]),
        bakw: bt([...i.bakw, ...et.bakw]),
        edges: i.edges
      };
      const st = Ie(Fo(J.build));
      this.tins = { forw: st }, this.localTins.add(this.tins), this.strict_status = J.build.mesh.isStrict() ? rt.STATUS_STRICT : rt.STATUS_ERROR, delete this.kinks;
      const { mesh: C } = J.build;
      return {
        boundary: {
          vertices: J.vertices,
          forw: st,
          bakw: st,
          diagnostics: {
            margin: J.margin,
            boundaryTriangleFlips: J.flips,
            remainingForbiddenTriangles: C.forbiddenBoundary + C.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: K, applied: J.applied }
        },
        verticesList: et
      };
    }, O = (F) => {
      if (!this.localTins.has(this.tins) || (T.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((U) => fe(U))), this.tins.forw.features.every((U) => {
        const { a: z, b: q, c: Y } = U.properties, [W, K, tt] = U.geometry.coordinates[0];
        return Math.sign(ct(W[0], W[1], K[0], K[1], tt[0], tt[1])) * Math.sign(ct(z.geom[0], z.geom[1], q.geom[0], q.geom[1], Y.geom[0], Y.geom[1])) === F;
      }) && ["forw", "bakw"].every(
        (U) => Ue(
          this.tins[U].features.map((z) => z.geometry.coordinates[0]),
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
    }, I = (F, X) => {
      if (this.isStrict()) return F;
      const L = this.captureBuild(), U = performance.now(), z = X();
      return T.localMs += performance.now() - U, z && T.localAttempts++, z && this.isStrict() ? z : (this.restoreBuild(L), F);
    };
    if (r) {
      this.stateTriangle = void 0;
      const F = this.yaxisMode === rt.YAXIS_FOLLOW, X = F ? 1 : -1, L = (H) => {
        const [J, et] = tr(r, H);
        return [J, F ? -et : et];
      }, U = (H) => ar(H, L), z = (H) => this.buildWithSupplements(e, i, v, (J, et, st) => (C) => {
        if (B) {
          const Q = performance.now(), ot = A(H, C, J, U, !0);
          if (T.localMs += performance.now() - Q, ot)
            return T.localAttempts++, { boundary: ot.boundary };
          T.localFailures++;
        }
        T.fullAttempts++;
        const $ = B !== void 0, G = { boundary: hs(
          H ? { ...S, ring: H } : S,
          U,
          i,
          this.points.length,
          {
            orientation: X,
            accept: (Q) => Q.hasMapBoundary ? (_ && !B && !H && !st && C.size === 0 && i.forw.length === V && Q.hasBoundary && (B = kn(
              [...i.forw, ...Q.vertices.map(({ forw: ot, bakw: ht }, kt) => Vt(ot, ht, `b${kt}`))],
              Q.forw,
              i.edges,
              this.points.length,
              X
            )), this.buildTin(i, Q.vertices, et, Q, C.size > 0, st), (this.strict_status !== rt.STATUS_LOOSE || Q.hasBoundary) && Ye(this.tins.forw, X) === 0 && Ye(this.tins.bakw, X) === 0) : !1
          },
          C,
          J
        ) };
        return $ || !B || !G.boundary ? G : I(G, () => {
          const Q = A(H, C, J, U, !0);
          return Q && { boundary: Q.boundary };
        });
      }), q = this.attemptTotal, Y = z(), W = this.attemptTotal - q, { result: { boundary: K }, kind: tt } = y(Y, W, z);
      if (B = void 0, K) {
        if (!O(X)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: K.vertices.map(({ forw: C, bakw: $ }) => [C, $])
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
    const R = this.vertexMode === rt.VERTEX_BIRDEYE ? or : ir;
    let P, D, N;
    if (s) {
      const F = (z) => this.buildWithSupplements(e, i, v, (q, Y, W) => (K) => {
        if (B) {
          const st = performance.now(), C = A(z, K, q, R, !1);
          if (T.localMs += performance.now() - st, C)
            return T.localAttempts++, C;
          T.localFailures++;
        }
        T.fullAttempts++;
        const tt = z ? { ...S, ring: z } : S, H = hs(
          tt,
          R,
          i,
          this.points.length,
          void 0,
          K,
          q
        ), J = B !== void 0;
        _ && !B && !z && !W && K.size === 0 && i.forw.length === V && H?.hasBoundary && (B = kn(
          [...i.forw, ...H.vertices.map(({ forw: st, bakw: C }, $) => Vt(st, C, `b${$}`))],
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
        return J || !B ? et : I(et, () => A(z, K, q, R, !1));
      }), X = this.attemptTotal, L = F(), U = y(L, this.attemptTotal - X, F);
      if ({ boundary: P, verticesList: D } = U.result, N = U.kind, !O(-1)) return;
    } else
      D = this.buildTin(
        i,
        R(S, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: ls(D.forw, this.centroid.forw),
      bakw: ls(D.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = P && N ? { ...P.diagnostics, ringRescue: N } : P?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
      return (_) => (i++, this.attemptTotal++, y(_));
    }, a = (v) => this.buildWithHull(v, o(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === rt.MODE_LOOSE) return a(t);
    const c = t, f = a(c), u = i;
    let l = 0;
    if (!f.boundary || this.strict_status !== rt.STATUS_STRICT) return f;
    const d = Sn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const h = this.edgeNodes.length, g = e.forw.length, p = s.length;
    let b = [], M;
    const x = (v, S) => v.length === S.length && v.every((E, y) => E.every((_, T) => _[0] === S[y][T][0] && _[1] === S[y][T][1])), k = (v) => {
      e.forw.length = g, e.bakw.length = g, s.length = p, this.edgeNodes.length = h;
      for (const [S, E] of v) {
        const y = Vt(S, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([S, E]), e.forw.push(y), e.bakw.push(Ht(y)), s.push({ forw: S, bakw: E });
      }
      b = v;
    }, w = Wo({
      edgeBase: h,
      baseCost: u,
      buildCost: () => l,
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
          const { boundary: y } = r(E, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return y ? Sn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(S);
        }
      },
      build: (v, S) => {
        k(v);
        const E = M && x(M.pairs, v) ? M.cache : /* @__PURE__ */ new Map(), y = i;
        let _;
        const T = /* @__PURE__ */ new Set();
        try {
          _ = this.buildWithHull(
            c,
            (B) => {
              if (i - y >= S) throw Qs;
              return o(E, c, !1)(B);
            },
            (B, V) => {
              for (const A of B)
                for (const O of A) {
                  const I = V[O];
                  if (typeof I != "string" || !I.startsWith("e")) continue;
                  const R = Number(I.slice(1));
                  R >= h && T.add(R);
                }
            }
          );
        } catch (B) {
          if (B !== Qs) throw B;
          return l += i - y, { culprits: [...T] };
        }
        return l += i - y, !_.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...T] } : {
          result: _,
          analysis: Sn(this.tins.forw, this.pointsSet.forw.features, _.boundary.forwHull.all)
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
        strict: m.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || M) && (w.state = this.captureBuild()), r.set(x, w), i = w, w;
    }, c = (b) => (i !== b && this.restoreBuild(b.state), i = b, b.value), f = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !f.value.boundary || f.strict) return f.value;
    const l = new Set(f.value.boundary.forwHull.all.map(be)), d = () => this.pointsSet.forw.features.map(
      (b) => b.properties.target.index
    ), h = /* @__PURE__ */ new Set();
    let g = f, p;
    for (let b = 0; b < _a; b++) {
      const M = Ao(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        d()
      ).filter((x) => !h.has(be(x)));
      if (b === 0 && s?.(M, d()), M.length === 0) break;
      for (const x of M) h.add(be(x));
      if (g = a(h), !g.value.boundary) break;
      if (g.strict) {
        p = g;
        break;
      }
    }
    if (p) {
      let b = p;
      for (const M of [...h].slice(0, Fa)) {
        const x = new Set(h);
        x.delete(M);
        const k = a(x);
        k.strict && (h.delete(M), b = k);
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
      const f = e[c].forw, u = e[c].bakw, l = Vt(f, u, `b${c}`), d = Ht(l);
      a.forw.push(l), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: bt([...t.forw, ...a.forw]),
      bakw: bt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: Ie(
        r?.forw ?? De(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || i ? 1 : ws
    )), (s === rt.MODE_LOOSE || s === rt.MODE_AUTO && this.strict_status === rt.STATUS_ERROR) && (this.tins.bakw = Ie(
      r?.bakw ?? De(this.pointsSet.bakw, t.edges, "target")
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
function Ba(n, t) {
  if (!Array.isArray(n) || !Me(n[0]) || !Me(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Fn}`
    );
}
function Ra(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(Me))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Fn}`
      );
  const r = Bn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function Ca(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  Qt as BOUNDARY_GROUP,
  Ct as EDGE_HULL,
  As as EDGE_PROTECT,
  zt as EDGE_REQUIRED,
  tn as IncrementalMesh,
  cs as MAX_ABS_COORDINATE,
  fs as MAX_EDGE_BENDS,
  pa as MeshModel,
  rt as Tin,
  De as constrainedTin,
  Ht as counterPoint,
  Vt as createPoint,
  rt as default,
  Da as findIntersections,
  Ws as format_version,
  xa as insertEdge,
  va as insertPoint,
  lr as insertSearchIndex,
  Us as meshFromCompiled,
  wa as movePoint,
  ka as removeEdge,
  ba as removePoint,
  Sa as replaceEdgeNodes,
  ls as vertexCalc
};

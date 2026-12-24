import { counterTri as le, worldFileToCrs as sr, Transform as qn, validateWorldFile as Ar, normalizeEdges as Yn, rotateVerticesTriangle as Ne, transformArr as cn } from "@maplat/transform";
function Ee(n, t, e = {}) {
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
  return Ee({
    type: "Point",
    coordinates: n
  }, t, e);
}
function ge(n, t, e = {}) {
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
  return Ee({
    type: "Polygon",
    coordinates: n
  }, t, e);
}
function jn(n, t, e = {}) {
  if (n.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return Ee({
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
    for (var s, r, i, o, a, c, f, u = 0, l = 0, d, h = n.type, g = h === "FeatureCollection", p = h === "Feature", b = g ? n.features.length : 1, _ = 0; _ < b; _++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        n.features[_].geometry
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
                  _,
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
                    _,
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
                      _,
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
                        _,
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
const Mt = 11102230246251565e-32, tt = 134217729, rr = (3 + 8 * Mt) * Mt;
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
  for (let _ = 1; _ < n; _++)
    p = t[_], a = p * e, u = tt * p, l = u - (u - p), d = p - l, c = d * g - (a - l * h - d * h - l * g), i = r + c, f = i - r, o = r - (i - f) + (c - f), o !== 0 && (s[b++] = o), r = a + i, o = i - (r - a), o !== 0 && (s[b++] = o);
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
const Nr = (3 + 16 * Mt) * Mt, Or = (2 + 12 * Mt) * Mt, Fr = (9 + 64 * Mt) * Mt * Mt, ce = lt(4), Gn = lt(8), Kn = lt(12), Hn = lt(16), St = lt(4);
function Br(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, b, _, y, k, m, w, v, M, E;
  const x = n - r, S = e - r, T = t - i, F = s - i;
  m = x * F, d = tt * x, h = d - (d - x), g = x - h, d = tt * F, p = d - (d - F), b = F - p, w = g * b - (m - h * p - g * p - h * b), v = T * S, d = tt * T, h = d - (d - T), g = T - h, d = tt * S, p = d - (d - S), b = S - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, ce[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, ce[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, ce[2] = y - (E - l) + (_ - l), ce[3] = E;
  let $ = ir(4, ce), A = Or * o;
  if ($ >= A || -$ >= A || (l = n - x, a = n - (x + l) + (l - r), l = e - S, f = e - (S + l) + (l - r), l = t - T, c = t - (T + l) + (l - i), l = s - F, u = s - (F + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (A = Fr * o + rr * Math.abs($), $ += x * u + F * a - (T * f + S * c), $ >= A || -$ >= A)) return $;
  m = a * F, d = tt * a, h = d - (d - a), g = a - h, d = tt * F, p = d - (d - F), b = F - p, w = g * b - (m - h * p - g * p - h * b), v = c * S, d = tt * c, h = d - (d - c), g = c - h, d = tt * S, p = d - (d - S), b = S - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, St[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, St[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, St[2] = y - (E - l) + (_ - l), St[3] = E;
  const O = yt(4, ce, 4, St, Gn);
  m = x * u, d = tt * x, h = d - (d - x), g = x - h, d = tt * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = T * f, d = tt * T, h = d - (d - T), g = T - h, d = tt * f, p = d - (d - f), b = f - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, St[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, St[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, St[2] = y - (E - l) + (_ - l), St[3] = E;
  const I = yt(O, Gn, 4, St, Kn);
  m = a * u, d = tt * a, h = d - (d - a), g = a - h, d = tt * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = tt * c, h = d - (d - c), g = c - h, d = tt * f, p = d - (d - f), b = f - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, St[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, St[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, St[2] = y - (E - l) + (_ - l), St[3] = E;
  const B = yt(I, Kn, 4, St, Hn);
  return Hn[B - 1];
}
function at(n, t, e, s, r, i) {
  const o = (t - i) * (e - r), a = (n - r) * (s - i), c = o - a, f = Math.abs(o + a);
  return Math.abs(c) >= Nr * f ? c : -Br(n, t, e, s, r, i, f);
}
const Rr = (10 + 96 * Mt) * Mt, Cr = (4 + 48 * Mt) * Mt, Pr = (44 + 576 * Mt) * Mt * Mt, Wt = lt(4), Gt = lt(4), Kt = lt(4), Lt = lt(4), $t = lt(4), Vt = lt(4), Et = lt(4), _t = lt(4), fn = lt(8), ln = lt(8), un = lt(8), hn = lt(8), dn = lt(8), gn = lt(8), Oe = lt(8), Fe = lt(8), Be = lt(8), ee = lt(4), ne = lt(4), se = lt(4), et = lt(8), it = lt(16), dt = lt(16), gt = lt(16), ut = lt(32), Ht = lt(32), wt = lt(48), Ot = lt(64);
let de = lt(1152), pn = lt(1152);
function vt(n, t, e) {
  n = yt(n, de, t, e, pn);
  const s = de;
  return de = pn, pn = s, n;
}
function Dr(n, t, e, s, r, i, o, a, c) {
  let f, u, l, d, h, g, p, b, _, y, k, m, w, v, M, E, x, S, T, F, $, A, O, I, B, C, D, N, P, L, V, Y, X, U, q;
  const G = n - o, H = e - o, Q = r - o, Z = t - a, K = s - a, J = i - a;
  V = H * J, O = tt * H, I = O - (O - H), B = H - I, O = tt * J, C = O - (O - J), D = J - C, Y = B * D - (V - I * C - B * C - I * D), X = Q * K, O = tt * Q, I = O - (O - Q), B = Q - I, O = tt * K, C = O - (O - K), D = K - C, U = B * D - (X - I * C - B * C - I * D), N = Y - U, A = Y - N, Wt[0] = Y - (N + A) + (A - U), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L - X, A = L - N, Wt[1] = L - (N + A) + (A - X), q = P + N, A = q - P, Wt[2] = P - (q - A) + (N - A), Wt[3] = q, V = Q * Z, O = tt * Q, I = O - (O - Q), B = Q - I, O = tt * Z, C = O - (O - Z), D = Z - C, Y = B * D - (V - I * C - B * C - I * D), X = G * J, O = tt * G, I = O - (O - G), B = G - I, O = tt * J, C = O - (O - J), D = J - C, U = B * D - (X - I * C - B * C - I * D), N = Y - U, A = Y - N, Gt[0] = Y - (N + A) + (A - U), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L - X, A = L - N, Gt[1] = L - (N + A) + (A - X), q = P + N, A = q - P, Gt[2] = P - (q - A) + (N - A), Gt[3] = q, V = G * K, O = tt * G, I = O - (O - G), B = G - I, O = tt * K, C = O - (O - K), D = K - C, Y = B * D - (V - I * C - B * C - I * D), X = H * Z, O = tt * H, I = O - (O - H), B = H - I, O = tt * Z, C = O - (O - Z), D = Z - C, U = B * D - (X - I * C - B * C - I * D), N = Y - U, A = Y - N, Kt[0] = Y - (N + A) + (A - U), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L - X, A = L - N, Kt[1] = L - (N + A) + (A - X), q = P + N, A = q - P, Kt[2] = P - (q - A) + (N - A), Kt[3] = q, f = yt(
    yt(
      yt(
        W(W(4, Wt, G, et), et, G, it),
        it,
        W(W(4, Wt, Z, et), et, Z, dt),
        dt,
        ut
      ),
      ut,
      yt(
        W(W(4, Gt, H, et), et, H, it),
        it,
        W(W(4, Gt, K, et), et, K, dt),
        dt,
        Ht
      ),
      Ht,
      Ot
    ),
    Ot,
    yt(
      W(W(4, Kt, Q, et), et, Q, it),
      it,
      W(W(4, Kt, J, et), et, J, dt),
      dt,
      ut
    ),
    ut,
    de
  );
  let ot = ir(f, de), R = Cr * c;
  if (ot >= R || -ot >= R || (A = n - G, u = n - (G + A) + (A - o), A = t - Z, h = t - (Z + A) + (A - a), A = e - H, l = e - (H + A) + (A - o), A = s - K, g = s - (K + A) + (A - a), A = r - Q, d = r - (Q + A) + (A - o), A = i - J, p = i - (J + A) + (A - a), u === 0 && l === 0 && d === 0 && h === 0 && g === 0 && p === 0) || (R = Pr * c + rr * Math.abs(ot), ot += (G * G + Z * Z) * (H * p + J * l - (K * d + Q * g)) + 2 * (G * u + Z * h) * (H * J - K * Q) + ((H * H + K * K) * (Q * h + Z * d - (J * u + G * p)) + 2 * (H * l + K * g) * (Q * Z - J * G)) + ((Q * Q + J * J) * (G * g + K * u - (Z * l + H * h)) + 2 * (Q * d + J * p) * (G * K - Z * H)), ot >= R || -ot >= R))
    return ot;
  if ((l !== 0 || g !== 0 || d !== 0 || p !== 0) && (V = G * G, O = tt * G, I = O - (O - G), B = G - I, Y = B * B - (V - I * I - (I + I) * B), X = Z * Z, O = tt * Z, I = O - (O - Z), B = Z - I, U = B * B - (X - I * I - (I + I) * B), N = Y + U, A = N - Y, Lt[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, Lt[1] = L - (N - A) + (X - A), q = P + N, A = q - P, Lt[2] = P - (q - A) + (N - A), Lt[3] = q), (d !== 0 || p !== 0 || u !== 0 || h !== 0) && (V = H * H, O = tt * H, I = O - (O - H), B = H - I, Y = B * B - (V - I * I - (I + I) * B), X = K * K, O = tt * K, I = O - (O - K), B = K - I, U = B * B - (X - I * I - (I + I) * B), N = Y + U, A = N - Y, $t[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, $t[1] = L - (N - A) + (X - A), q = P + N, A = q - P, $t[2] = P - (q - A) + (N - A), $t[3] = q), (u !== 0 || h !== 0 || l !== 0 || g !== 0) && (V = Q * Q, O = tt * Q, I = O - (O - Q), B = Q - I, Y = B * B - (V - I * I - (I + I) * B), X = J * J, O = tt * J, I = O - (O - J), B = J - I, U = B * B - (X - I * I - (I + I) * B), N = Y + U, A = N - Y, Vt[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, Vt[1] = L - (N - A) + (X - A), q = P + N, A = q - P, Vt[2] = P - (q - A) + (N - A), Vt[3] = q), u !== 0 && (b = W(4, Wt, u, fn), f = vt(f, Rt(
    W(b, fn, 2 * G, it),
    it,
    W(W(4, Vt, u, et), et, K, dt),
    dt,
    W(W(4, $t, u, et), et, -J, gt),
    gt,
    ut,
    wt
  ), wt)), h !== 0 && (_ = W(4, Wt, h, ln), f = vt(f, Rt(
    W(_, ln, 2 * Z, it),
    it,
    W(W(4, $t, h, et), et, Q, dt),
    dt,
    W(W(4, Vt, h, et), et, -H, gt),
    gt,
    ut,
    wt
  ), wt)), l !== 0 && (y = W(4, Gt, l, un), f = vt(f, Rt(
    W(y, un, 2 * H, it),
    it,
    W(W(4, Lt, l, et), et, J, dt),
    dt,
    W(W(4, Vt, l, et), et, -Z, gt),
    gt,
    ut,
    wt
  ), wt)), g !== 0 && (k = W(4, Gt, g, hn), f = vt(f, Rt(
    W(k, hn, 2 * K, it),
    it,
    W(W(4, Vt, g, et), et, G, dt),
    dt,
    W(W(4, Lt, g, et), et, -Q, gt),
    gt,
    ut,
    wt
  ), wt)), d !== 0 && (m = W(4, Kt, d, dn), f = vt(f, Rt(
    W(m, dn, 2 * Q, it),
    it,
    W(W(4, $t, d, et), et, Z, dt),
    dt,
    W(W(4, Lt, d, et), et, -K, gt),
    gt,
    ut,
    wt
  ), wt)), p !== 0 && (w = W(4, Kt, p, gn), f = vt(f, Rt(
    W(w, gn, 2 * J, it),
    it,
    W(W(4, Lt, p, et), et, H, dt),
    dt,
    W(W(4, $t, p, et), et, -G, gt),
    gt,
    ut,
    wt
  ), wt)), u !== 0 || h !== 0) {
    if (l !== 0 || g !== 0 || d !== 0 || p !== 0 ? (V = l * J, O = tt * l, I = O - (O - l), B = l - I, O = tt * J, C = O - (O - J), D = J - C, Y = B * D - (V - I * C - B * C - I * D), X = H * p, O = tt * H, I = O - (O - H), B = H - I, O = tt * p, C = O - (O - p), D = p - C, U = B * D - (X - I * C - B * C - I * D), N = Y + U, A = N - Y, Et[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, Et[1] = L - (N - A) + (X - A), q = P + N, A = q - P, Et[2] = P - (q - A) + (N - A), Et[3] = q, V = d * -K, O = tt * d, I = O - (O - d), B = d - I, O = tt * -K, C = O - (O - -K), D = -K - C, Y = B * D - (V - I * C - B * C - I * D), X = Q * -g, O = tt * Q, I = O - (O - Q), B = Q - I, O = tt * -g, C = O - (O - -g), D = -g - C, U = B * D - (X - I * C - B * C - I * D), N = Y + U, A = N - Y, _t[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, _t[1] = L - (N - A) + (X - A), q = P + N, A = q - P, _t[2] = P - (q - A) + (N - A), _t[3] = q, M = yt(4, Et, 4, _t, Fe), V = l * p, O = tt * l, I = O - (O - l), B = l - I, O = tt * p, C = O - (O - p), D = p - C, Y = B * D - (V - I * C - B * C - I * D), X = d * g, O = tt * d, I = O - (O - d), B = d - I, O = tt * g, C = O - (O - g), D = g - C, U = B * D - (X - I * C - B * C - I * D), N = Y - U, A = Y - N, ne[0] = Y - (N + A) + (A - U), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L - X, A = L - N, ne[1] = L - (N + A) + (A - X), q = P + N, A = q - P, ne[2] = P - (q - A) + (N - A), ne[3] = q, S = 4) : (Fe[0] = 0, M = 1, ne[0] = 0, S = 1), u !== 0) {
      const z = W(M, Fe, u, gt);
      f = vt(f, yt(
        W(b, fn, u, it),
        it,
        W(z, gt, 2 * G, ut),
        ut,
        wt
      ), wt);
      const j = W(S, ne, u, et);
      f = vt(f, Rt(
        W(j, et, 2 * G, it),
        it,
        W(j, et, u, dt),
        dt,
        W(z, gt, u, ut),
        ut,
        Ht,
        Ot
      ), Ot), g !== 0 && (f = vt(f, W(W(4, Vt, u, et), et, g, it), it)), p !== 0 && (f = vt(f, W(W(4, $t, -u, et), et, p, it), it));
    }
    if (h !== 0) {
      const z = W(M, Fe, h, gt);
      f = vt(f, yt(
        W(_, ln, h, it),
        it,
        W(z, gt, 2 * Z, ut),
        ut,
        wt
      ), wt);
      const j = W(S, ne, h, et);
      f = vt(f, Rt(
        W(j, et, 2 * Z, it),
        it,
        W(j, et, h, dt),
        dt,
        W(z, gt, h, ut),
        ut,
        Ht,
        Ot
      ), Ot);
    }
  }
  if (l !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || u !== 0 || h !== 0 ? (V = d * Z, O = tt * d, I = O - (O - d), B = d - I, O = tt * Z, C = O - (O - Z), D = Z - C, Y = B * D - (V - I * C - B * C - I * D), X = Q * h, O = tt * Q, I = O - (O - Q), B = Q - I, O = tt * h, C = O - (O - h), D = h - C, U = B * D - (X - I * C - B * C - I * D), N = Y + U, A = N - Y, Et[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, Et[1] = L - (N - A) + (X - A), q = P + N, A = q - P, Et[2] = P - (q - A) + (N - A), Et[3] = q, F = -J, $ = -p, V = u * F, O = tt * u, I = O - (O - u), B = u - I, O = tt * F, C = O - (O - F), D = F - C, Y = B * D - (V - I * C - B * C - I * D), X = G * $, O = tt * G, I = O - (O - G), B = G - I, O = tt * $, C = O - (O - $), D = $ - C, U = B * D - (X - I * C - B * C - I * D), N = Y + U, A = N - Y, _t[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, _t[1] = L - (N - A) + (X - A), q = P + N, A = q - P, _t[2] = P - (q - A) + (N - A), _t[3] = q, E = yt(4, Et, 4, _t, Be), V = d * h, O = tt * d, I = O - (O - d), B = d - I, O = tt * h, C = O - (O - h), D = h - C, Y = B * D - (V - I * C - B * C - I * D), X = u * p, O = tt * u, I = O - (O - u), B = u - I, O = tt * p, C = O - (O - p), D = p - C, U = B * D - (X - I * C - B * C - I * D), N = Y - U, A = Y - N, se[0] = Y - (N + A) + (A - U), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L - X, A = L - N, se[1] = L - (N + A) + (A - X), q = P + N, A = q - P, se[2] = P - (q - A) + (N - A), se[3] = q, T = 4) : (Be[0] = 0, E = 1, se[0] = 0, T = 1), l !== 0) {
      const z = W(E, Be, l, gt);
      f = vt(f, yt(
        W(y, un, l, it),
        it,
        W(z, gt, 2 * H, ut),
        ut,
        wt
      ), wt);
      const j = W(T, se, l, et);
      f = vt(f, Rt(
        W(j, et, 2 * H, it),
        it,
        W(j, et, l, dt),
        dt,
        W(z, gt, l, ut),
        ut,
        Ht,
        Ot
      ), Ot), p !== 0 && (f = vt(f, W(W(4, Lt, l, et), et, p, it), it)), h !== 0 && (f = vt(f, W(W(4, Vt, -l, et), et, h, it), it));
    }
    if (g !== 0) {
      const z = W(E, Be, g, gt);
      f = vt(f, yt(
        W(k, hn, g, it),
        it,
        W(z, gt, 2 * K, ut),
        ut,
        wt
      ), wt);
      const j = W(T, se, g, et);
      f = vt(f, Rt(
        W(j, et, 2 * K, it),
        it,
        W(j, et, g, dt),
        dt,
        W(z, gt, g, ut),
        ut,
        Ht,
        Ot
      ), Ot);
    }
  }
  if (d !== 0 || p !== 0) {
    if (u !== 0 || h !== 0 || l !== 0 || g !== 0 ? (V = u * K, O = tt * u, I = O - (O - u), B = u - I, O = tt * K, C = O - (O - K), D = K - C, Y = B * D - (V - I * C - B * C - I * D), X = G * g, O = tt * G, I = O - (O - G), B = G - I, O = tt * g, C = O - (O - g), D = g - C, U = B * D - (X - I * C - B * C - I * D), N = Y + U, A = N - Y, Et[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, Et[1] = L - (N - A) + (X - A), q = P + N, A = q - P, Et[2] = P - (q - A) + (N - A), Et[3] = q, F = -Z, $ = -h, V = l * F, O = tt * l, I = O - (O - l), B = l - I, O = tt * F, C = O - (O - F), D = F - C, Y = B * D - (V - I * C - B * C - I * D), X = H * $, O = tt * H, I = O - (O - H), B = H - I, O = tt * $, C = O - (O - $), D = $ - C, U = B * D - (X - I * C - B * C - I * D), N = Y + U, A = N - Y, _t[0] = Y - (N - A) + (U - A), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L + X, A = N - L, _t[1] = L - (N - A) + (X - A), q = P + N, A = q - P, _t[2] = P - (q - A) + (N - A), _t[3] = q, v = yt(4, Et, 4, _t, Oe), V = u * g, O = tt * u, I = O - (O - u), B = u - I, O = tt * g, C = O - (O - g), D = g - C, Y = B * D - (V - I * C - B * C - I * D), X = l * h, O = tt * l, I = O - (O - l), B = l - I, O = tt * h, C = O - (O - h), D = h - C, U = B * D - (X - I * C - B * C - I * D), N = Y - U, A = Y - N, ee[0] = Y - (N + A) + (A - U), P = V + N, A = P - V, L = V - (P - A) + (N - A), N = L - X, A = L - N, ee[1] = L - (N + A) + (A - X), q = P + N, A = q - P, ee[2] = P - (q - A) + (N - A), ee[3] = q, x = 4) : (Oe[0] = 0, v = 1, ee[0] = 0, x = 1), d !== 0) {
      const z = W(v, Oe, d, gt);
      f = vt(f, yt(
        W(m, dn, d, it),
        it,
        W(z, gt, 2 * Q, ut),
        ut,
        wt
      ), wt);
      const j = W(x, ee, d, et);
      f = vt(f, Rt(
        W(j, et, 2 * Q, it),
        it,
        W(j, et, d, dt),
        dt,
        W(z, gt, d, ut),
        ut,
        Ht,
        Ot
      ), Ot), h !== 0 && (f = vt(f, W(W(4, $t, d, et), et, h, it), it)), g !== 0 && (f = vt(f, W(W(4, Lt, -d, et), et, g, it), it));
    }
    if (p !== 0) {
      const z = W(v, Oe, p, gt);
      f = vt(f, yt(
        W(w, gn, p, it),
        it,
        W(z, gt, 2 * J, ut),
        ut,
        wt
      ), wt);
      const j = W(x, ee, p, et);
      f = vt(f, Rt(
        W(j, et, 2 * J, it),
        it,
        W(j, et, p, dt),
        dt,
        W(z, gt, p, ut),
        ut,
        Ht,
        Ot
      ), Ot);
    }
  }
  return de[f - 1];
}
function we(n, t, e, s, r, i, o, a) {
  const c = n - o, f = e - o, u = r - o, l = t - a, d = s - a, h = i - a, g = f * h, p = u * d, b = c * c + l * l, _ = u * l, y = c * h, k = f * f + d * d, m = c * d, w = f * l, v = u * u + h * h, M = b * (g - p) + k * (_ - y) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * b + (Math.abs(_) + Math.abs(y)) * k + (Math.abs(m) + Math.abs(w)) * v, x = Rr * E;
  return M > x || -M > x ? M : Dr(n, t, e, s, r, i, o, a, E);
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
}, Symbol.toStringTag, { value: "Module" })), Yt = 11102230246251565e-32, kt = 134217729, Xr = (3 + 8 * Yt) * Yt;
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
function Ur(n, t) {
  let e = t[0];
  for (let s = 1; s < n; s++) e += t[s];
  return e;
}
function Te(n) {
  return new Float64Array(n);
}
const qr = (3 + 16 * Yt) * Yt, Yr = (2 + 12 * Yt) * Yt, jr = (9 + 64 * Yt) * Yt * Yt, fe = Te(4), Jn = Te(8), Qn = Te(12), Zn = Te(16), At = Te(4);
function Wr(n, t, e, s, r, i, o) {
  let a, c, f, u, l, d, h, g, p, b, _, y, k, m, w, v, M, E;
  const x = n - r, S = e - r, T = t - i, F = s - i;
  m = x * F, d = kt * x, h = d - (d - x), g = x - h, d = kt * F, p = d - (d - F), b = F - p, w = g * b - (m - h * p - g * p - h * b), v = T * S, d = kt * T, h = d - (d - T), g = T - h, d = kt * S, p = d - (d - S), b = S - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, fe[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, fe[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, fe[2] = y - (E - l) + (_ - l), fe[3] = E;
  let $ = Ur(4, fe), A = Yr * o;
  if ($ >= A || -$ >= A || (l = n - x, a = n - (x + l) + (l - r), l = e - S, f = e - (S + l) + (l - r), l = t - T, c = t - (T + l) + (l - i), l = s - F, u = s - (F + l) + (l - i), a === 0 && c === 0 && f === 0 && u === 0) || (A = jr * o + Xr * Math.abs($), $ += x * u + F * a - (T * f + S * c), $ >= A || -$ >= A)) return $;
  m = a * F, d = kt * a, h = d - (d - a), g = a - h, d = kt * F, p = d - (d - F), b = F - p, w = g * b - (m - h * p - g * p - h * b), v = c * S, d = kt * c, h = d - (d - c), g = c - h, d = kt * S, p = d - (d - S), b = S - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, At[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, At[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, At[2] = y - (E - l) + (_ - l), At[3] = E;
  const O = wn(4, fe, 4, At, Jn);
  m = x * u, d = kt * x, h = d - (d - x), g = x - h, d = kt * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = T * f, d = kt * T, h = d - (d - T), g = T - h, d = kt * f, p = d - (d - f), b = f - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, At[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, At[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, At[2] = y - (E - l) + (_ - l), At[3] = E;
  const I = wn(O, Jn, 4, At, Qn);
  m = a * u, d = kt * a, h = d - (d - a), g = a - h, d = kt * u, p = d - (d - u), b = u - p, w = g * b - (m - h * p - g * p - h * b), v = c * f, d = kt * c, h = d - (d - c), g = c - h, d = kt * f, p = d - (d - f), b = f - p, M = g * b - (v - h * p - g * p - h * b), _ = w - M, l = w - _, At[0] = w - (_ + l) + (l - M), y = m + _, l = y - m, k = m - (y - l) + (_ - l), _ = k - v, l = k - _, At[1] = k - (_ + l) + (l - v), E = y + _, l = E - y, At[2] = y - (E - l) + (_ - l), At[3] = E;
  const B = wn(I, Qn, 4, At, Zn);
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
var Re = 0, Ce = 0, Pe = 0;
function es(n, t) {
  const e = n.type === "Feature" ? n.geometry : n;
  let s = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (s = [s]), e.type === "LineString" && (s = [[s]]);
  for (let r = 0; r < s.length; r++)
    for (let i = 0; i < s[r].length; i++) {
      let o = s[r][i][0], a = null;
      Ce = Ce + 1;
      for (let c = 0; c < s[r][i].length - 1; c++) {
        a = s[r][i][c + 1];
        const f = new ns(o, Re, Ce, Pe), u = new ns(a, Re, Ce, Pe + 1);
        f.otherEvent = u, u.otherEvent = f, or(f, u) > 0 ? (u.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, u.isLeftEndpoint = !1), t.push(f), t.push(u), o = a, Pe = Pe + 1;
      }
    }
  Re = Re + 1;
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
    const _ = e + p * (r - e), y = s + p * (i - s);
    return [_, y];
  }
  return !1;
}
function ti(n, t, e = {}) {
  const { removeDuplicates: s = !0, ignoreSelfIntersections: r = !0 } = e;
  let i = [];
  n.type === "FeatureCollection" ? i = i.concat(n.features) : n.type === "Feature" ? i.push(n) : (n.type === "LineString" || n.type === "Polygon" || n.type === "MultiLineString" || n.type === "MultiPolygon") && i.push(Ee(n)), t.type === "FeatureCollection" ? i = i.concat(t.features) : t.type === "Feature" ? i.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && i.push(Ee(t));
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
var De = { exports: {} }, qe = { exports: {} }, ri = qe.exports, ss;
function ii() {
  return ss || (ss = 1, (function(n, t) {
    (function(e, s) {
      n.exports = s();
    })(ri, function() {
      function e(y, k, m, w, v) {
        (function M(E, x, S, T, F) {
          for (; T > S; ) {
            if (T - S > 600) {
              var $ = T - S + 1, A = x - S + 1, O = Math.log($), I = 0.5 * Math.exp(2 * O / 3), B = 0.5 * Math.sqrt(O * I * ($ - I) / $) * (A - $ / 2 < 0 ? -1 : 1), C = Math.max(S, Math.floor(x - A * I / $ + B)), D = Math.min(T, Math.floor(x + ($ - A) * I / $ + B));
              M(E, x, C, D, F);
            }
            var N = E[x], P = S, L = T;
            for (s(E, S, x), F(E[T], N) > 0 && s(E, S, T); P < L; ) {
              for (s(E, P, L), P++, L--; F(E[P], N) < 0; ) P++;
              for (; F(E[L], N) > 0; ) L--;
            }
            F(E[S], N) === 0 ? s(E, S, L) : s(E, ++L, T), L <= x && (S = L + 1), x <= L && (T = L - 1);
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
        for (var M = k; M < m; M++) {
          var E = y.children[M];
          f(v, y.leaf ? w(E) : E);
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
      function _(y, k, m, w, v) {
        for (var M = [k, m]; M.length; ) if (!((m = M.pop()) - (k = M.pop()) <= w)) {
          var E = k + Math.ceil((m - k) / w / 2) * w;
          e(y, E, k, m, v), M.push(k, E, E, m);
        }
      }
      return i.prototype.all = function() {
        return this._all(this.data, []);
      }, i.prototype.search = function(y) {
        var k = this.data, m = [];
        if (!p(y, k)) return m;
        for (var w = this.toBBox, v = []; k; ) {
          for (var M = 0; M < k.children.length; M++) {
            var E = k.children[M], x = k.leaf ? w(E) : E;
            p(y, x) && (k.leaf ? m.push(E) : g(y, x) ? this._all(E, m) : v.push(E));
          }
          k = v.pop();
        }
        return m;
      }, i.prototype.collides = function(y) {
        var k = this.data;
        if (!p(y, k)) return !1;
        for (var m = []; k; ) {
          for (var w = 0; w < k.children.length; w++) {
            var v = k.children[w], M = k.leaf ? this.toBBox(v) : v;
            if (p(y, M)) {
              if (k.leaf || g(y, M)) return !0;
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
        for (var m, w, v, M = this.data, E = this.toBBox(y), x = [], S = []; M || x.length; ) {
          if (M || (M = x.pop(), w = x[x.length - 1], m = S.pop(), v = !0), M.leaf) {
            var T = o(y, M.children, k);
            if (T !== -1) return M.children.splice(T, 1), x.push(M), this._condense(x), this;
          }
          v || M.leaf || !g(M, E) ? w ? (m++, M = w.children[m], v = !1) : M = null : (x.push(M), S.push(m), m = 0, w = M, M = M.children[0]);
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
        var v, M = m - k + 1, E = this._maxEntries;
        if (M <= E) return a(v = b(y.slice(k, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(M) / Math.log(E)), E = Math.ceil(M / Math.pow(E, w - 1))), (v = b([])).leaf = !1, v.height = w;
        var x = Math.ceil(M / E), S = x * Math.ceil(Math.sqrt(E));
        _(y, k, m, S, this.compareMinX);
        for (var T = k; T <= m; T += S) {
          var F = Math.min(T + S - 1, m);
          _(y, T, F, x, this.compareMinY);
          for (var $ = T; $ <= F; $ += x) {
            var A = Math.min($ + x - 1, F);
            v.children.push(this._build(y, $, A, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, i.prototype._chooseSubtree = function(y, k, m, w) {
        for (; w.push(k), !k.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, M = 1 / 0, E = void 0, x = 0; x < k.children.length; x++) {
            var S = k.children[x], T = d(S), F = ($ = y, A = S, (Math.max(A.maxX, $.maxX) - Math.min(A.minX, $.minX)) * (Math.max(A.maxY, $.maxY) - Math.min(A.minY, $.minY)) - T);
            F < M ? (M = F, v = T < v ? T : v, E = S) : F === M && T < v && (v = T, E = S);
          }
          k = E || k.children[0];
        }
        var $, A;
        return k;
      }, i.prototype._insert = function(y, k, m) {
        var w = m ? y : this.toBBox(y), v = [], M = this._chooseSubtree(w, this.data, k, v);
        for (M.children.push(y), f(M, w); k >= 0 && v[k].children.length > this._maxEntries; ) this._split(v, k), k--;
        this._adjustParentBBoxes(w, v, k);
      }, i.prototype._split = function(y, k) {
        var m = y[k], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var M = this._chooseSplitIndex(m, v, w), E = b(m.children.splice(M, m.children.length - M));
        E.height = m.height, E.leaf = m.leaf, a(m, this.toBBox), a(E, this.toBBox), k ? y[k - 1].children.push(E) : this._splitRoot(m, E);
      }, i.prototype._splitRoot = function(y, k) {
        this.data = b([y, k]), this.data.height = y.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, i.prototype._chooseSplitIndex = function(y, k, m) {
        for (var w, v, M, E, x, S, T, F = 1 / 0, $ = 1 / 0, A = k; A <= m - k; A++) {
          var O = c(y, 0, A, this.toBBox), I = c(y, A, m, this.toBBox), B = (v = O, M = I, E = void 0, x = void 0, S = void 0, T = void 0, E = Math.max(v.minX, M.minX), x = Math.max(v.minY, M.minY), S = Math.min(v.maxX, M.maxX), T = Math.min(v.maxY, M.maxY), Math.max(0, S - E) * Math.max(0, T - x)), C = d(O) + d(I);
          B < F ? (F = B, w = A, $ = C < $ ? C : $) : B === F && C < $ && ($ = C, w = A);
        }
        return w || m - k;
      }, i.prototype._chooseSplitAxis = function(y, k, m) {
        var w = y.leaf ? this.compareMinX : u, v = y.leaf ? this.compareMinY : l;
        this._allDistMargin(y, k, m, w) < this._allDistMargin(y, k, m, v) && y.children.sort(w);
      }, i.prototype._allDistMargin = function(y, k, m, w) {
        y.children.sort(w);
        for (var v = this.toBBox, M = c(y, 0, k, v), E = c(y, m - k, m, v), x = h(M) + h(E), S = k; S < m - k; S++) {
          var T = y.children[S];
          f(M, y.leaf ? v(T) : T), x += h(M);
        }
        for (var F = m - k - 1; F >= k; F--) {
          var $ = y.children[F];
          f(E, y.leaf ? v($) : $), x += h(E);
        }
        return x;
      }, i.prototype._adjustParentBBoxes = function(y, k, m) {
        for (var w = m; w >= 0; w--) f(k[w], y);
      }, i.prototype._condense = function(y) {
        for (var k = y.length - 1, m = void 0; k >= 0; k--) y[k].children.length === 0 ? k > 0 ? (m = y[k - 1].children).splice(m.indexOf(y[k]), 1) : this.clear() : a(y[k], this.toBBox);
      }, i;
    });
  })(qe)), qe.exports;
}
const oi = /* @__PURE__ */ ni(zr);
var ve = { exports: {} }, vn, rs;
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
  if (os) return ve.exports;
  os = 1;
  var n = ai(), t = ci();
  return ve.exports = function(s, r, i, o) {
    return r.length > 0 && Array.isArray(r[0]) ? t(s, r, i, o) : n(s, r, i, o);
  }, ve.exports.nested = t, ve.exports.flat = n, ve.exports;
}
var ye = { exports: {} }, li = ye.exports, as;
function ui() {
  return as || (as = 1, (function(n, t) {
    (function(e, s) {
      s(t);
    })(li, function(e) {
      const r = 33306690738754706e-32;
      function i(p, b, _, y, k) {
        let m, w, v, M, E = b[0], x = y[0], S = 0, T = 0;
        x > E == x > -E ? (m = E, E = b[++S]) : (m = x, x = y[++T]);
        let F = 0;
        if (S < p && T < _) for (x > E == x > -E ? (v = m - ((w = E + m) - E), E = b[++S]) : (v = m - ((w = x + m) - x), x = y[++T]), m = w, v !== 0 && (k[F++] = v); S < p && T < _; ) x > E == x > -E ? (v = m - ((w = m + E) - (M = w - m)) + (E - M), E = b[++S]) : (v = m - ((w = m + x) - (M = w - m)) + (x - M), x = y[++T]), m = w, v !== 0 && (k[F++] = v);
        for (; S < p; ) v = m - ((w = m + E) - (M = w - m)) + (E - M), E = b[++S], m = w, v !== 0 && (k[F++] = v);
        for (; T < _; ) v = m - ((w = m + x) - (M = w - m)) + (x - M), x = y[++T], m = w, v !== 0 && (k[F++] = v);
        return m === 0 && F !== 0 || (k[F++] = m), F;
      }
      function o(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, u = o(4), l = o(8), d = o(12), h = o(16), g = o(4);
      e.orient2d = function(p, b, _, y, k, m) {
        const w = (b - m) * (_ - k), v = (p - k) * (y - m), M = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return M;
        const E = Math.abs(w + v);
        return Math.abs(M) >= a * E ? M : -(function(x, S, T, F, $, A, O) {
          let I, B, C, D, N, P, L, V, Y, X, U, q, G, H, Q, Z, K, J;
          const ot = x - $, R = T - $, z = S - A, j = F - A;
          N = (Q = (V = ot - (L = (P = 134217729 * ot) - (P - ot))) * (X = j - (Y = (P = 134217729 * j) - (P - j))) - ((H = ot * j) - L * Y - V * Y - L * X)) - (U = Q - (K = (V = z - (L = (P = 134217729 * z) - (P - z))) * (X = R - (Y = (P = 134217729 * R) - (P - R))) - ((Z = z * R) - L * Y - V * Y - L * X))), u[0] = Q - (U + N) + (N - K), N = (G = H - ((q = H + U) - (N = q - H)) + (U - N)) - (U = G - Z), u[1] = G - (U + N) + (N - Z), N = (J = q + U) - q, u[2] = q - (J - N) + (U - N), u[3] = J;
          let st = (function(Dt, jt) {
            let Un = jt[0];
            for (let an = 1; an < Dt; an++) Un += jt[an];
            return Un;
          })(4, u), nt = c * O;
          if (st >= nt || -st >= nt || (I = x - (ot + (N = x - ot)) + (N - $), C = T - (R + (N = T - R)) + (N - $), B = S - (z + (N = S - z)) + (N - A), D = F - (j + (N = F - j)) + (N - A), I === 0 && B === 0 && C === 0 && D === 0) || (nt = f * O + r * Math.abs(st), (st += ot * D + j * I - (z * C + R * B)) >= nt || -st >= nt)) return st;
          N = (Q = (V = I - (L = (P = 134217729 * I) - (P - I))) * (X = j - (Y = (P = 134217729 * j) - (P - j))) - ((H = I * j) - L * Y - V * Y - L * X)) - (U = Q - (K = (V = B - (L = (P = 134217729 * B) - (P - B))) * (X = R - (Y = (P = 134217729 * R) - (P - R))) - ((Z = B * R) - L * Y - V * Y - L * X))), g[0] = Q - (U + N) + (N - K), N = (G = H - ((q = H + U) - (N = q - H)) + (U - N)) - (U = G - Z), g[1] = G - (U + N) + (N - Z), N = (J = q + U) - q, g[2] = q - (J - N) + (U - N), g[3] = J;
          const ft = i(4, u, 4, g, l);
          N = (Q = (V = ot - (L = (P = 134217729 * ot) - (P - ot))) * (X = D - (Y = (P = 134217729 * D) - (P - D))) - ((H = ot * D) - L * Y - V * Y - L * X)) - (U = Q - (K = (V = z - (L = (P = 134217729 * z) - (P - z))) * (X = C - (Y = (P = 134217729 * C) - (P - C))) - ((Z = z * C) - L * Y - V * Y - L * X))), g[0] = Q - (U + N) + (N - K), N = (G = H - ((q = H + U) - (N = q - H)) + (U - N)) - (U = G - Z), g[1] = G - (U + N) + (N - Z), N = (J = q + U) - q, g[2] = q - (J - N) + (U - N), g[3] = J;
          const Tt = i(ft, l, 4, g, d);
          N = (Q = (V = I - (L = (P = 134217729 * I) - (P - I))) * (X = D - (Y = (P = 134217729 * D) - (P - D))) - ((H = I * D) - L * Y - V * Y - L * X)) - (U = Q - (K = (V = B - (L = (P = 134217729 * B) - (P - B))) * (X = C - (Y = (P = 134217729 * C) - (P - C))) - ((Z = B * C) - L * Y - V * Y - L * X))), g[0] = Q - (U + N) + (N - K), N = (G = H - ((q = H + U) - (N = q - H)) + (U - N)) - (U = G - Z), g[1] = G - (U + N) + (N - Z), N = (J = q + U) - q, g[2] = q - (J - N) + (U - N), g[3] = J;
          const Nt = i(Tt, d, 4, g, h);
          return h[Nt - 1];
        })(p, b, _, y, k, m, E);
      }, e.orient2dfast = function(p, b, _, y, k, m) {
        return (b - m) * (_ - k) - (p - k) * (y - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(ye, ye.exports)), ye.exports;
}
var cs;
function hi() {
  if (cs) return De.exports;
  cs = 1;
  var n = ii(), t = oi, e = fi(), s = ui().orient2d;
  t.default && (t = t.default), De.exports = r, De.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var M = h(m), E = new n(16);
    E.toBBox = function(L) {
      return {
        minX: L[0],
        minY: L[1],
        maxX: L[0],
        maxY: L[1]
      };
    }, E.compareMinX = function(L, V) {
      return L[0] - V[0];
    }, E.compareMinY = function(L, V) {
      return L[1] - V[1];
    }, E.load(m);
    for (var x = [], S = 0, T; S < M.length; S++) {
      var F = M[S];
      E.remove(F), T = g(F, T), x.push(T);
    }
    var $ = new n(16);
    for (S = 0; S < x.length; S++) $.insert(d(x[S]));
    for (var A = w * w, O = v * v; x.length; ) {
      var I = x.shift(), B = I.p, C = I.next.p, D = p(B, C);
      if (!(D < O)) {
        var N = D / A;
        F = i(E, I.prev.p, B, C, I.next.next.p, N, $), F && Math.min(p(F, B), p(F, C)) <= N && (x.push(I), x.push(g(F, I)), E.remove(F), $.remove(I), $.insert(d(I)), $.insert(d(I.next)));
      }
    }
    I = T;
    var P = [];
    do
      P.push(I.p), I = I.next;
    while (I !== T);
    return P.push(I.p), P;
  }
  function i(m, w, v, M, E, x, S) {
    for (var T = new t([], o), F = m.data; F; ) {
      for (var $ = 0; $ < F.children.length; $++) {
        var A = F.children[$], O = F.leaf ? b(A, v, M) : a(v, M, A);
        O > x || T.push({
          node: A,
          dist: O
        });
      }
      for (; T.length && !T.peek().node.children; ) {
        var I = T.pop(), B = I.node, C = b(B, w, v), D = b(B, M, E);
        if (I.dist < C && I.dist < D && f(v, B, S) && f(M, B, S)) return B;
      }
      F = T.pop(), F && (F = F.node);
    }
    return null;
  }
  function o(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (c(m, v) || c(w, v)) return 0;
    var M = _(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (M === 0) return 0;
    var E = _(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var x = _(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (x === 0) return 0;
    var S = _(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return S === 0 ? 0 : Math.min(M, E, x, S);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var M = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), x = Math.max(m[0], w[0]), S = Math.max(m[1], w[1]), T = v.search({ minX: M, minY: E, maxX: x, maxY: S }), F = 0; F < T.length; F++)
      if (l(T[F].p, T[F].next.p, m, w)) return !1;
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
      var S = m[x];
      S[0] < w[0] && (w = S), S[0] > M[0] && (M = S), S[1] < v[1] && (v = S), S[1] > E[1] && (E = S);
    }
    var T = [w, v, M, E], F = T.slice();
    for (x = 0; x < m.length; x++)
      e(m[x], T) || F.push(m[x]);
    return k(F);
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
  function b(m, w, v) {
    var M = w[0], E = w[1], x = v[0] - M, S = v[1] - E;
    if (x !== 0 || S !== 0) {
      var T = ((m[0] - M) * x + (m[1] - E) * S) / (x * x + S * S);
      T > 1 ? (M = v[0], E = v[1]) : T > 0 && (M += x * T, E += S * T);
    }
    return x = m[0] - M, S = m[1] - E, x * x + S * S;
  }
  function _(m, w, v, M, E, x, S, T) {
    var F = v - m, $ = M - w, A = S - E, O = T - x, I = m - E, B = w - x, C = F * F + $ * $, D = F * A + $ * O, N = A * A + O * O, P = F * I + $ * B, L = A * I + O * B, V = C * N - D * D, Y, X, U, q, G = V, H = V;
    V === 0 ? (X = 0, G = 1, q = L, H = N) : (X = D * L - N * P, q = C * L - D * P, X < 0 ? (X = 0, q = L, H = N) : X > G && (X = G, q = L + D, H = N)), q < 0 ? (q = 0, -P < 0 ? X = 0 : -P > C ? X = G : (X = -P, G = C)) : q > H && (q = H, -P + D < 0 ? X = 0 : -P + D > C ? X = G : (X = -P + D, G = C)), Y = X === 0 ? 0 : X / G, U = q === 0 ? 0 : q / H;
    var Q = (1 - Y) * m + Y * v, Z = (1 - Y) * w + Y * M, K = (1 - U) * E + U * S, J = (1 - U) * x + U * T, ot = K - Q, R = J - Z;
    return ot * ot + R * R;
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
    for (var M = [], E = m.length - 1; E >= 0; E--) {
      for (; M.length >= 2 && u(M[M.length - 2], M[M.length - 1], m[E]) <= 0; )
        M.pop();
      M.push(m[E]);
    }
    return M.pop(), w.pop(), w.concat(M);
  }
  return De.exports;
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
  return s.length > 3 ? ge([s], t.properties) : null;
}
const ls = Math.pow(2, -52), Le = new Uint32Array(512);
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
      const S = t[2 * x], T = t[2 * x + 1];
      S < a && (a = S), T < c && (c = T), S > f && (f = S), T > u && (u = T), this._ids[x] = x;
    }
    const l = (a + f) / 2, d = (c + u) / 2;
    let h = 0, g = 0, p = 0;
    for (let x = 0, S = 1 / 0; x < o; x++) {
      const T = yn(l, d, t[2 * x], t[2 * x + 1]);
      T < S && (h = x, S = T);
    }
    const b = t[2 * h], _ = t[2 * h + 1];
    for (let x = 0, S = 1 / 0; x < o; x++) {
      if (x === h) continue;
      const T = yn(b, _, t[2 * x], t[2 * x + 1]);
      T < S && T > 0 && (g = x, S = T);
    }
    let y = t[2 * g], k = t[2 * g + 1], m = 1 / 0;
    for (let x = 0; x < o; x++) {
      if (x === h || x === g) continue;
      const S = wi(b, _, y, k, t[2 * x], t[2 * x + 1]);
      S < m && (p = x, m = S);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let T = 0; T < o; T++)
        this._dists[T] = t[2 * T] - t[0] || t[2 * T + 1] - t[1];
      ue(this._ids, this._dists, 0, o - 1);
      const x = new Uint32Array(o);
      let S = 0;
      for (let T = 0, F = -1 / 0; T < o; T++) {
        const $ = this._ids[T], A = this._dists[$];
        A > F && (x[S++] = $, F = A);
      }
      this.hull = x.subarray(0, S), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (at(b, _, y, k, w, v) < 0) {
      const x = g, S = y, T = k;
      g = p, y = w, k = v, p = x, w = S, v = T;
    }
    const M = vi(b, _, y, k, w, v);
    this._cx = M.x, this._cy = M.y;
    for (let x = 0; x < o; x++)
      this._dists[x] = yn(t[2 * x], t[2 * x + 1], M.x, M.y);
    ue(this._ids, this._dists, 0, o - 1), this._hullStart = h;
    let E = 3;
    s[h] = e[p] = g, s[g] = e[h] = p, s[p] = e[g] = h, r[h] = 0, r[g] = 1, r[p] = 2, i.fill(-1), i[this._hashKey(b, _)] = h, i[this._hashKey(y, k)] = g, i[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(h, g, p, -1, -1, -1);
    for (let x = 0, S = 0, T = 0; x < this._ids.length; x++) {
      const F = this._ids[x], $ = t[2 * F], A = t[2 * F + 1];
      if (x > 0 && Math.abs($ - S) <= ls && Math.abs(A - T) <= ls || (S = $, T = A, F === h || F === g || F === p)) continue;
      let O = 0;
      for (let N = 0, P = this._hashKey($, A); N < this._hashSize && (O = i[(P + N) % this._hashSize], !(O !== -1 && O !== s[O])); N++)
        ;
      O = e[O];
      let I = O, B;
      for (; B = s[I], at($, A, t[2 * I], t[2 * I + 1], t[2 * B], t[2 * B + 1]) >= 0; )
        if (I = B, I === O) {
          I = -1;
          break;
        }
      if (I === -1) continue;
      let C = this._addTriangle(I, F, s[I], -1, -1, r[I]);
      r[F] = this._legalize(C + 2), r[I] = C, E++;
      let D = s[I];
      for (; B = s[D], at($, A, t[2 * D], t[2 * D + 1], t[2 * B], t[2 * B + 1]) < 0; )
        C = this._addTriangle(D, F, B, r[F], -1, r[D]), r[F] = this._legalize(C + 2), s[D] = D, E--, D = B;
      if (I === O)
        for (; B = e[I], at($, A, t[2 * B], t[2 * B + 1], t[2 * I], t[2 * I + 1]) < 0; )
          C = this._addTriangle(B, F, I, -1, r[I], r[B]), this._legalize(C + 2), r[B] = C, s[I] = I, E--, I = B;
      this._hullStart = e[F] = I, s[I] = e[D] = F, s[F] = D, i[this._hashKey($, A)] = F, i[this._hashKey(t[2 * I], t[2 * I + 1])] = I;
    }
    this.hull = new Uint32Array(E);
    for (let x = 0, S = this._hullStart; x < E; x++)
      this.hull[x] = S, S = s[S];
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
        t = Le[--i];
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
        const _ = s[l];
        if (_ === -1) {
          let k = this._hullStart;
          do {
            if (this._hullTri[k] === l) {
              this._hullTri[k] = t;
              break;
            }
            k = this._hullPrev[k];
          } while (k !== this._hullStart);
        }
        this._link(t, _), this._link(a, s[o]), this._link(o, l);
        const y = f + (a + 1) % 3;
        i < Le.length && (Le[i++] = y);
      } else {
        if (i === 0) break;
        t = Le[--i];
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
    be(n, r, i), t[n[e]] > t[n[s]] && be(n, e, s), t[n[i]] > t[n[s]] && be(n, i, s), t[n[e]] > t[n[i]] && be(n, e, i);
    const a = n[i], c = t[a];
    for (; ; ) {
      do
        i++;
      while (t[n[i]] < c);
      do
        o--;
      while (t[n[o]] > c);
      if (o < i) break;
      be(n, i, o);
    }
    n[e + 1] = n[o], n[o] = a, s - i + 1 >= o - e ? (ue(n, t, i, s), ue(n, t, e, o - 1)) : (ue(n, t, e, o - 1), ue(n, t, i, s));
  }
}
function be(n, t, e) {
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
function je(n, t, e, s, r, i, o, a) {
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
      const _ = t(p), y = t(b);
      return t(g).some((k) => _.includes(k) && y.includes(k));
    }, a = (g) => o(s[g * 3], s[g * 3 + 1], s[g * 3 + 2]), c = (g, p, b, _) => Math.sign(at(g[p * 2], g[p * 2 + 1], g[b * 2], g[b * 2 + 1], g[_ * 2], g[_ * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let b = 0; b < i; b++) p += c(g, s[b * 3], s[b * 3 + 1], s[b * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), u = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const b = s[g], _ = s[Ct(g)], y = s[Bt(g)], k = s[Bt(p)];
      return e.every((m, w) => c(m, y, b, k) === f[w] && c(m, k, _, y) === f[w]);
    };
    let l = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < i; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const b = g * 3 + p;
            if (!u(b)) continue;
            const _ = r[b], y = s[b], k = s[Ct(b)], m = s[Bt(b)], w = s[Bt(_)];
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
    return we(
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
    return t === s || t === r || e === s || e === r ? !1 : je(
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
  static intersectSegments = je;
}
const hs = 1e12, ds = 500;
function _e(n) {
  if (!Array.isArray(n)) return !1;
  const [t, e] = n;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= hs && Math.abs(e) <= hs;
}
const Cn = "pairs of finite numbers with absolute values at most 1e12";
function Pn(n, t) {
  const e = Math.max(n, t);
  return e > ds ? `too many bends (${e} on one side; at most ${ds})` : void 0;
}
function $e(n, t, e) {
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
    if (!_e(i[p]))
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
      } catch (_) {
        if (!s?.allowUnusableBoundary) throw _;
        return { tin: bt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = o.snapshot());
    }
    const p = s ? r?.snapshot ?? o.snapshot() : void 0, b = (_) => {
      const y = re.restore(p);
      return y.constrainAll(_), y;
    };
    for (const _ of s?.hull ?? [])
      try {
        o.constrainOne(_[0], _[1]), l.push(_);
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
      const b = {}, _ = p.map((y, k) => {
        const m = n.features[y], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : b[h[k]] = m.properties[e], v;
      });
      return _[3] = _[0], ge([_], b);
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
    const f = o[c], u = o[(c + 1) % o.length], l = u.x - f.x, d = u.y - f.y, h = l * l + d * d, g = e.filter((b) => b !== f && b !== u && s(f, u, b) === 0).map((b) => ({ r: b, t: ((b.x - f.x) * l + (b.y - f.y) * d) / h })).filter(({ t: b }) => b > 0 && b < 1).sort((b, _) => b.t - _.t).map(({ r: b }) => b), p = [f, ...g, u];
    for (let b = 0; b + 1 < p.length; b++) a.push([p[b].i, p[b + 1].i]);
  }
  return a;
}
function xe([n, t]) {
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
      ge([u], l)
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
function We(n, t = -1) {
  let e = 0;
  for (const s of n.features) {
    const { a: r, b: i, c: o } = s.properties;
    if (![r, i, o].some(
      ({ index: l }) => typeof l == "string" && l.startsWith("b")
    ))
      continue;
    const [a, c, f] = s.geometry.coordinates[0];
    ps(a, c, f) * ps(r.geom, i.geom, o.geom) * t <= 0 && e++;
  }
  return e;
}
function pe(n, t, e) {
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
function ms(n, t, e, s, r, i = /* @__PURE__ */ new Set(), o) {
  const { minx: a, maxx: c, miny: f, maxy: u, centroid: l } = n, d = c - a, h = u - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let b = 1;
  for (const [M, E] of e.edges)
    M < s && p[M].push(b), p[E].push(b), E < s && b++;
  const _ = (M) => M.slice(0, g).map(({ geometry: E }) => E.coordinates), y = ae(_(e.forw)), k = {
    forw: y.filter((M) => !i.has(xe(M))),
    bakw: ae(_(e.bakw))
  }, m = [0], w = (M) => M >= g ? m : p[M];
  let v;
  for (const M of Dn) {
    const E = o?.get(M) ?? { forwReuse: {} };
    o?.set(M, E);
    const x = E.vertices ?? (E.vertices = Ei(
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
    const S = x.map(
      ({ forw: X, bakw: U }, q) => zt(X, U, `b${q}`)
    ), T = bt([...e.forw, ...S]), F = bt([
      ...e.bakw,
      ...S.map(Qt)
    ]), $ = [T, F].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [U, q]
            }
          }) => [U, q]
        )
      )
    ), O = r !== void 0 || pe(
      x.map((X) => X.forw),
      l.forw,
      -1
    ) && pe(
      x.map((X) => X.bakw),
      l.bakw,
      1
    ) ? x.map((X, U) => [
      g + U,
      g + (U + 1) % x.length
    ]) : void 0, I = { groupsOf: w, planes: $, boundary: O, allowUnusableBoundary: r !== void 0 }, B = r?.orientation ?? -1, C = An(
      T,
      e.edges,
      "target",
      { ...I, hull: k.forw },
      E.forwReuse
    ), D = E.geographic ?? (E.geographic = (() => {
      const X = An(F, e.edges, "target", {
        ...I,
        hull: k.bakw
      });
      return { built: X, flips: We(X.tin, B) };
    })()), N = D.built, P = C.tin, L = {
      ...N.tin,
      features: [...N.tin.features]
    }, V = We(P, B) + D.flips, Y = {
      vertices: x,
      forw: P,
      bakw: L,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: V,
        remainingForbiddenTriangles: C.remaining + N.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && N.hasBoundary,
      forwHull: { all: y, applied: C.hull }
    };
    if (r) {
      if (r.accept(Y)) return Y;
      continue;
    }
    if (V === 0 && Y.hasBoundary)
      return Y;
    Si(Y, v) && (v = Y);
  }
  return v;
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
function Oi(n) {
  let t = 0, e = 0, s = 0, r = 0;
  if (n.forEach(({ forw: o, bakw: a }) => {
    t += o[1] * a[1] + o[0] * a[0], e += o[0] * a[1] - o[1] * a[0], s += a[0] * a[0] + a[1] * a[1], r += o[0] * o[0] + o[1] * o[1];
  }), !(!(s > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * s) >= Ni)))
    return [Math.hypot(t, e) / s, Math.atan2(e, t)];
}
function Fi(n) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...n.map(t)), s = n.filter((r) => t(r) >= Ii * e);
  return Oi(s.length >= Ti ? s : n) ?? ar(n);
}
function Bi(n, t, e, s) {
  const { perQuad: r, aggregate: i } = Ai(n, t), o = r.every((u) => u.length > 0), a = e === "birdeye" ? o ? r : [i] : [i], c = s === "farLsq" ? Fi : ar, f = a.map((u) => c(u));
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
    const P = ti(jn([n, t]), jn([e, s]));
    return P.features.length > 0 && P.features[0].geometry ? P.features[0].geometry.coordinates : null;
  }
  const d = r > o || r === o && i > a, h = d ? o : r, g = d ? a : i, p = d ? r : o, b = d ? i : a, _ = c > u || c === u && f > l, y = _ ? u : c, k = _ ? l : f, m = _ ? c : u, w = _ ? f : l;
  let v, M, E, x, S, T, F, $;
  if (h < y) {
    if (p < y) return null;
    v = y, M = k, E = m, x = w, S = h, T = g, F = p, $ = b;
  } else {
    if (m < h) return null;
    v = h, M = g, E = p, x = b, S = y, T = k, F = m, $ = w;
  }
  const A = at(v, M, E, x, S, T), O = at(v, M, E, x, F, $);
  if (A > 0 && O > 0 || A < 0 && O < 0) return null;
  const I = ($ - T) * (E - v) - (F - S) * (x - M), B = (F - S) * (M - T) - ($ - T) * (v - S), C = (E - v) * (M - T) - (x - M) * (v - S);
  if (I === 0) return null;
  const D = B / I, N = C / I;
  return D >= 0 && D <= 1 && N >= 0 && N <= 1 ? [v + D * (E - v), M + D * (x - M)] : null;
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
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : Ci(
      E,
      o,
      d[Ri(E, o.forw)]
    )
  }));
  if (g.sort(
    (E, x) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || bs(g, a, o, n.clearance ? _i : 0), !e || n.ring?.cornersOnly) return g;
  const p = 4, b = g.map(
    (E) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  ), _ = g.map(
    (E) => Math.atan2(
      E.bakw[0] - o.bakw[0],
      -(E.bakw[1] - o.bakw[1])
    )
  );
  function y(E) {
    for (let x = 0; x < p; x++) {
      const S = (x + 1) % p, T = b[x], F = x < p - 1 ? b[S] : b[S] + 2 * Math.PI;
      let $ = E;
      for (; $ < T; ) $ += 2 * Math.PI;
      for (; $ >= T + 2 * Math.PI; ) $ -= 2 * Math.PI;
      if ($ >= T && $ < F)
        return { i: x, j: S, frac: ($ - T) / (F - T) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function k(E) {
    const { i: x, j: S, frac: T } = y(E), F = _[x];
    let A = _[S] - F;
    for (; A > Math.PI; ) A -= 2 * Math.PI;
    for (; A < -Math.PI; ) A += 2 * Math.PI;
    return F + T * A;
  }
  const m = new Set(
    g.map(
      (E) => Math.floor(In(E.forw, o.forw) / 10) % 36
    )
  ), w = a.map((E) => ({
    forw: E.forw,
    bakw: E.bakw,
    angleDeg: In(E.forw, o.forw),
    forwDist: Math.hypot(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1])
  })), v = [];
  for (let E = 0; E < 36; E++) {
    if (m.has(E) || n.ring?.skipBins?.has(E)) continue;
    const x = E * 10, S = w.filter((N) => {
      if (N.forwDist === 0) return !1;
      const P = ((N.angleDeg - x) % 360 + 360) % 360;
      return P < 10 + ws || P > 360 - ws;
    });
    let T = null;
    if (S.length > 0) {
      const N = S.reduce((P, L) => L.forwDist > P.forwDist ? L : P);
      T = vs(o.forw, N.forw, c, f, u, l);
    }
    if (!T) {
      const N = (x + 5) % 360 * (Math.PI / 180), P = [
        o.forw[0] + Math.sin(N),
        o.forw[1] + Math.cos(N)
      ];
      T = vs(o.forw, P, c, f, u, l);
    }
    if (!T) continue;
    const [F, $] = T, A = 1e-9 * Math.max(f - c, l - u);
    if ([...g, ...v].some(
      (N) => Math.abs(N.forw[0] - F) <= A && Math.abs(N.forw[1] - $) <= A
    )) continue;
    if (r) {
      v.push({ forw: T, bakw: r(T) });
      continue;
    }
    const O = [T[0] - o.forw[0], T[1] - o.forw[1]], I = Math.atan2(O[0], O[1]), B = k(I), C = [
      o.bakw[0] + Math.sin(B),
      o.bakw[1] - Math.cos(B)
    ], D = Di(o.bakw, C, g);
    D && v.push({ forw: T, bakw: D });
  }
  const M = [...g, ...v];
  return M.sort(
    (E, x) => Math.atan2(E.forw[0] - o.forw[0], E.forw[1] - o.forw[1]) - Math.atan2(x.forw[0] - o.forw[0], x.forw[1] - o.forw[1])
  ), r || bs(M, a, o), M;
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
    const { a: c, b: f, c: u } = a.properties, l = [c.geom, f.geom, u.geom], d = a.geometry.coordinates[0].slice(0, 3), h = l.map(([_]) => _), g = l.map(([, _]) => _), p = Math.sign(at(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), b = Math.sign(at(l[0][0], l[0][1], l[1][0], l[1][1], l[2][0], l[2][1]));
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
function Va(n) {
  return Ye(n, 1 / 0);
}
const xs = 1e5, zi = 16;
function Ye(n, t) {
  return Xi(n), new Ui(n).findSegmentIntersections(t).map(
    (r) => oe([r.x, r.y])
  );
}
function Xi(n) {
  for (let t = 0, e = n.length; t < e; t++) {
    const s = n[t];
    Ae(s) || ie(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${s}`
    );
    for (let r = 0, i = s.length; r < i; r++) {
      const o = s[r];
      (!Ae(o) || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) && ie(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(o)}`
      );
    }
  }
}
class Ui {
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
    const r = s.length, i = new Float64Array(r * 4), o = new Ie();
    let a = 0, c, f, u;
    for (let l = 0; l < r; l++)
      c = s[l], c > 0 && (f = l * 4, u = lo(t, e, a, c), i[f++] = u[0], i[f++] = u[1], i[f++] = u[2], i[f] = u[3], a += c, o.mergeBounds(u));
    return {
      bb: i,
      bounds: o
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new Ie();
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
        let M = a(v[k]);
        const E = a(v[m]);
        let x = 0;
        for (; o[M] = o[M] + 2, M != E; )
          x++, x > c && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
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
        let M = a(v[k]);
        const E = a(v[m]);
        let x, S, T = 0;
        for (; x = o[M], o[M] = x + 2, S = d[M], S[x] = k, S[x + 1] = m, M != E; )
          T++, T > c && ie(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${i}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const h = this.getVertexData(), g = t * zi;
    let p = 0;
    const b = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Map(), y = (k) => {
      p++;
      const m = co(k);
      return b.has(m) || (b.add(m), _.set(`${k.x}:${k.y}`, k)), _.size >= t || p >= g;
    };
    if (h.xx && h.yy)
      for (f = 0; f < i && !Ki(d[f], h.xx, h.yy, y); f++)
        ;
    return Array.from(_.values());
  }
}
function ie(...n) {
  const t = n.join(" ");
  throw new Error(t);
}
function Ae(n) {
  return n ? Yi(n) ? !0 : qi(n) ? !1 : n.length === 0 ? !0 : n.length > 0 : !1;
}
function qi(n) {
  return n != null && n.toString === String.prototype.toString;
}
function Yi(n) {
  return Array.isArray(n);
}
function ji(n, t) {
  Ae(n) || ie("utils.sum() expects an array, received:", n);
  let e = 0, s;
  for (let r = 0, i = n.length; r < i; r++)
    s = n[r], s && (e += s);
  return e;
}
function Wi(n, t, e) {
  if (!Ae(n))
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
  let i, o, a, c, f, u, l, d, h, g, p, b, _, y, k, m, w;
  for (io(t, n), m = 0; m < r; ) {
    for (i = n[m], o = n[m + 1], f = t[i], u = t[o], h = e[i], g = e[o], w = m; w < r && (w += 2, a = n[w], l = t[a], !(u < l)); ) {
      if (p = e[a], c = n[w + 1], d = t[c], b = e[c], h >= p) {
        if (h > b && g > p && g > b) continue;
      } else if (h < b && g < p && g < b) continue;
      if (!(i == a || i == c || o == a || o == c) && (_ = Hi(
        f,
        h,
        u,
        g,
        l,
        p,
        d,
        b
      ), _ && (y = [i, o], k = [a, c], s(Ms(_, y, k, t, e)) || _.length == 4 && s(Ms(_.slice(2), y, k, t, e)))))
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
  return ke(n, t, e, s, r, i) * ke(n, t, e, s, o, a) <= 0 && ke(r, i, o, a, n, t) * ke(r, i, o, a, e, s) <= 0;
}
function ke(n, t, e, s, r, i) {
  return ur(n - r, t - i, e - r, s - i);
}
function ur(n, t, e, s) {
  return n * s - t * e;
}
function Qi(n, t, e, s, r, i, o, a) {
  let c = Ve(n, t, e, s, r, i, o, a), f;
  return c && (f = to(c[0], c[1], n, t, e, s, r, i, o, a), f == 1 ? c = Ve(e, s, n, t, r, i, o, a) : f == 2 ? c = Ve(r, i, o, a, n, t, e, s) : f == 3 && (c = Ve(o, a, r, i, n, t, e, s))), c && no(c, n, t, e, s, r, i, o, a), c;
}
function Ve(n, t, e, s, r, i, o, a) {
  const c = ur(e - n, s - t, o - r, a - i), f = 1e-18;
  let u;
  if (c === 0) return null;
  const l = ke(r, i, o, a, n, t) / c;
  return c <= f && c >= -f ? u = Zi(n, t, e, s, r, i, o, a) : u = [n + l * (e - n), t + l * (s - t)], u;
}
function Zi(n, t, e, s, r, i, o, a) {
  let c = null;
  return !Ut(n, r, o) && !Ut(t, i, a) ? c = [n, t] : !Ut(e, r, o) && !Ut(s, i, a) ? c = [e, s] : !Ut(r, n, e) && !Ut(i, t, s) ? c = [r, i] : !Ut(o, n, e) && !Ut(a, t, s) && (c = [o, a]), c;
}
function Ut(n, t, e) {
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
  f = ze(f, t, s), f = ze(f, i, a), u = ze(u, e, r), u = ze(u, o, c), n[0] = f, n[1] = u;
}
function ze(n, t, e) {
  let s;
  return Ut(n, t, e) && (s = Math.abs(n - t) < Math.abs(n - e) ? t : e, n = s), n;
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
class Ie {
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
    return new Ie(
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
      if (Ae(t)) {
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
    return t instanceof Ie ? (s = t.xmin, r = t.ymin, i = t.xmax, o = t.ymax) : e.length == 3 ? (s = t, r = e[0], i = e[1], o = e[2]) : t.length == 4 ? (s = t[0], r = t[1], i = t[2], o = t[3]) : ie("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(s, r, i, o) : (s < this.xmin && (this.xmin = s), r < this.ymin && (this.ymin = r), i > this.xmax && (this.xmax = i), o > this.ymax && (this.ymax = o)), this;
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
function Me(n) {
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
function Se(n, t, e) {
  return at(n[0], n[1], t[0], t[1], e[0], e[1]);
}
function po(n, t) {
  const e = gr([n[0], n[1], t[0], t[1]]), s = Se(t[0], t[1], n[0]), r = Se(t[0], t[1], n[1]);
  if (!(s > e && r < -e || s < -e && r > e)) return !1;
  const o = Se(n[0], n[1], t[0]), a = Se(n[0], n[1], t[1]);
  return !(o > e && a > e || o < -e && a < -e);
}
function me(n) {
  return Math.abs(Se(n[0], n[1], n[2])) <= gr(n);
}
function mo(n) {
  return me(n);
}
function wo(n, t, e, s, r, i) {
  if (!n && !t) return !1;
  const o = n ? 0 : 1, a = 1 - o, c = e[o], f = e[a];
  if (!c || !f) return !1;
  const u = Ft(f.geom);
  let l = !1, d = !1;
  for (let h = 0; h <= 1; h++) {
    const g = s[h];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), b = r[p];
    if (!b || b.length < 2) continue;
    const _ = b.find(
      (T) => T.bakw !== i[o].bakw
    );
    if (!_) continue;
    const k = Me(_.bakw).find(
      (T) => String(T.prop.index) !== String(g.prop.index) && String(T.prop.index) !== String(c.prop.index)
    );
    if (!k) continue;
    l = !0;
    const m = Ft(k.geom), w = Ft(g.geom), v = Ft(c.geom), M = v[0] - w[0], E = v[1] - w[1], x = M * (u[1] - w[1]) - E * (u[0] - w[0]), S = M * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (x * S > 0) {
      d = !0;
      break;
    }
  }
  return l && !d;
}
function vo(n, t, e, s) {
  if (!n && !t) return !1;
  if (e[0] && e[1] && s[0] && s[1]) {
    const r = s.map((u) => Ft(u.geom)), i = e.map((u) => Ft(u.geom)), o = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = o * (i[0][1] - r[0][1]) - a * (i[0][0] - r[0][0]), f = o * (i[1][1] - r[0][1]) - a * (i[1][0] - r[0][0]);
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
      const h = Me(l[0].bakw), g = Me(l[1].bakw), p = Me(l[0].forw), b = Me(l[1].forw), _ = d.map(
        (D) => h.find((N) => `${N.prop.index}` === D) || g.find((N) => `${N.prop.index}` === D)
      ), y = d.map(
        (D) => p.find((N) => `${N.prop.index}` === D) || b.find((N) => `${N.prop.index}` === D)
      );
      if (_.some((D) => !D) || y.some((D) => !D))
        continue;
      const k = [h, g].map(
        (D) => D.find((N) => !d.includes(`${N.prop.index}`))
      ), m = [p, b].map(
        (D) => D.find((N) => !d.includes(`${N.prop.index}`))
      );
      if (k.some((D) => !D) || m.some((D) => !D))
        continue;
      const w = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ft(D)), v = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((D) => Ft(D)), M = l[0].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ft(D)), E = l[1].forw.geometry.coordinates[0].slice(0, 3).map((D) => Ft(D)), x = xn(w), S = xn(v), T = r ? xn : mo, F = T(M), $ = T(E), A = wo(
        x,
        S,
        k,
        _,
        t,
        l
      ), O = vo(
        F,
        $,
        k,
        _
      );
      if (!(A || O || _s(
        Ft(k[0].geom),
        v
      ) || _s(
        Ft(k[1].geom),
        w
      )))
        continue;
      const B = y.map(
        (D) => Ft(D.geom)
      ), C = m.map(
        (D) => Ft(D.geom)
      );
      if (r) {
        const D = yo([
          ...B,
          ...C
        ]), N = xo(D), P = As(
          B[0],
          B[1],
          C[0]
        ) + As(
          B[0],
          B[1],
          C[1]
        );
        if (!Tn(N, P))
          continue;
      } else if (!po(
        B,
        C
      ))
        continue;
      Es(t, l[0], n), Es(t, l[1], n), _.forEach((D) => {
        if (!D) return;
        const N = [
          D.geom,
          k[0].geom,
          k[1].geom,
          D.geom
        ], P = {
          a: D.prop,
          b: k[0].prop,
          c: k[1].prop
        }, L = ge([N], P), V = le(L);
        dr(t, {
          forw: V,
          bakw: L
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
function _s(n, t) {
  const [e, s] = t[0], [r, i] = t[1], [o, a] = t[2], c = o - e, f = a - s, u = r - e, l = i - s, d = n[0] - e, h = n[1] - s, g = c * c + f * f, p = c * u + f * l, b = c * d + f * h, _ = u * u + l * l, y = u * d + l * h, k = g * _ - p * p;
  if (k === 0) return !1;
  const m = 1 / k, w = (_ * b - p * y) * m, v = (g * y - p * b) * m, M = 1e-9;
  return w >= -M && v >= -M && w + v <= 1 + M;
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
    me(r.map(Ts)) && o.push("forw"), me(i.map(Ts)) && o.push("bakw"), o.length !== 0 && t.push({
      vertices: Is.map((a) => e.properties[a].index),
      forw: r.map((a) => [...a]),
      bakw: i.map((a) => [...a]),
      planes: o
    });
  }
  return t;
}
const ko = 32, Mo = (n) => [n[0], n[1]], kn = (n, t, e) => at(n[0], n[1], t[0], t[1], e[0], e[1]), he = (n) => me(n.map(Mo)), $n = (n, t) => {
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
      const u = s[f], l = he(u.paper), d = he(u.geo);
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
  for (let O = 0; O < 3; O++) {
    const I = a[e][(O + 1) % 3], B = a[e][(O + 2) % 3], C = Math.hypot(B[0] - I[0], B[1] - I[1]);
    C > f && (f = C, c = O);
  }
  const u = (c + 2) % 3, l = (c + 1) % 3, d = { id: a.ids[u], flat: a[e][u], full: a[o][u] }, h = { id: a.ids[c], flat: a[e][c], full: a[o][c] }, g = { id: a.ids[l], flat: a[e][l], full: a[o][l] };
  if (!(f > 0)) return;
  const p = ((h.flat[0] - d.flat[0]) * (g.flat[0] - d.flat[0]) + (h.flat[1] - d.flat[1]) * (g.flat[1] - d.flat[1])) / (f * f);
  if (!(p > 0 && p < 1)) return;
  const b = $n(d.id, g.id);
  if (r.has(b)) return;
  const _ = s.get(b) ?? [];
  if (_.length !== 2) return;
  const y = _[0] === t ? _[1] : _[0], k = n[y], m = k.ids.findIndex((O) => O !== d.id && O !== g.id);
  if (m < 0 || he(k.paper) || he(k.geo)) return;
  const w = { id: k.ids[m], flat: k[e][m], full: k[o][m] }, v = kn(d.full, g.full, h.full), M = kn(d.full, g.full, w.full);
  if (!(v * M < 0)) return;
  const E = Math.abs(v) / (Math.abs(v) + Math.abs(M));
  if (!(E > 0 && E < 1)) return;
  const x = {
    id: i,
    full: [d.full[0] + p * (g.full[0] - d.full[0]), d.full[1] + p * (g.full[1] - d.full[1])],
    flat: [h.flat[0] + E * (w.flat[0] - h.flat[0]), h.flat[1] + E * (w.flat[1] - h.flat[1])]
  }, S = (O, I, B) => {
    const C = { [e]: [O.flat, I.flat, B.flat], [o]: [O.full, I.full, B.full] };
    return { ids: [O.id, I.id, B.id], paper: C.paper, geo: C.geo };
  }, T = [S(x, d, h), S(x, h, g), S(x, g, w), S(x, w, d)], F = (O, I) => Math.sign(kn(O[I][0], O[I][1], O[I][2])), $ = S(d, g, w);
  for (const O of T)
    if (he(O.paper) || he(O.geo) || F(O, "paper") !== F($, "paper") || F(O, "geo") !== F($, "geo")) return;
  const A = { [e]: x.flat, [o]: x.full };
  return {
    neighbor: y,
    triangles: T,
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
    const { a: b, b: _, c: y } = p.properties, k = [b.geom, _.geom, y.geom], [m, w, v] = p.geometry.coordinates[0], M = k.map(([T]) => T), E = k.map(([, T]) => T), x = Math.sign(at(m[0], m[1], w[0], w[1], v[0], v[1])), S = Math.sign(at(k[0][0], k[0][1], k[1][0], k[1][1], k[2][0], k[2][1]));
    return {
      ids: [b.index, _.index, y.index].map(String),
      g: k,
      sign: S,
      ratio: x * S,
      aux: [b.index, _.index, y.index].some(Io),
      minx: Math.min(...M),
      maxx: Math.max(...M),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = s.map((p) => p.ratio), i = r.reduce((p, b) => p + b, 0) < 0 ? -1 : 1, o = (p, b) => p < b ? `${p}|${b}` : `${b}|${p}`, a = /* @__PURE__ */ new Map();
  s.forEach((p, b) => {
    for (let _ = 0; _ < 3; _++) {
      const y = o(p.ids[_], p.ids[(_ + 1) % 3]), k = a.get(y);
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
      for (let _ = p + 1; _ < d.length; _++) {
        const y = s[d[_]];
        if (y.minx >= b.maxx) break;
        y.sign === 0 || y.miny >= b.maxy || b.miny >= y.maxy || !u(d[p]) && !u(d[_]) || To(b, y) && (l.add(d[p]), l.add(d[_]));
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
const te = 0, He = (n) => n + 1, Xt = 1, Pt = 2, Os = 4, Fs = 1e-6, Oo = 0.2, Fo = 4, pr = Math.sign(
  we(0, 0, 1, 0, 0, 1, 0.25, 0.25) * at(0, 0, 1, 0, 0, 1)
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
      if (je(s[0], s[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const Rs = 2 ** 26;
function ct(n, t) {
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
        const c = ct(i[a], i[(a + 1) % 3]), f = r.get(c);
        f ? f.push(o) : r.set(c, [o]);
      }
    });
    for (let i = 0; i < this.triangles.length; i++) {
      const o = this.triangles[i];
      if (t(o))
        for (let a = 0; a < 3; a++) {
          const c = o[a], f = o[(a + 1) % 3], u = o[(a + 2) % 3], l = ct(c, f);
          if (s.has(l)) continue;
          const d = r.get(l);
          if (d.length !== 2) continue;
          const h = d[0] === i ? d[1] : d[0], g = this.triangles[h].find((_) => _ !== c && _ !== f), p = [
            [c, g, u],
            [g, f, u]
          ], b = e([o, this.triangles[h]], p, ct(u, g));
          if (b) {
            for (const _ of b) s.add(_);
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
      const c = ct(i[a], i[(a + 1) % 3]), f = this.byEdge.get(c);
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
      const i = ct(e[r], e[(r + 1) % 3]), o = this.byEdge.get(i);
      o.length === 1 ? this.byEdge.delete(i) : o.splice(o.indexOf(t), 1);
    }
    this.bad.delete(t);
    const s = this.forbiddenGroup(e[0], e[1], e[2]);
    s === te ? this.forbiddenBoundary-- : s !== void 0 && this.forbiddenEdge--;
  }
  hasEdge(t, e) {
    return this.byEdge.has(ct(t, e));
  }
  flagsOf(t, e) {
    return this.edgeFlags.get(ct(t, e)) ?? 0;
  }
  setFlag(t, e, s) {
    const r = ct(t, e);
    this.edgeFlags.set(r, (this.edgeFlags.get(r) ?? 0) | s);
  }
  clearFlag(t, e, s) {
    const r = ct(t, e), i = (this.edgeFlags.get(r) ?? 0) & ~s;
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
    return Xe(i.forw, o.forw, a.forw) >= Fs && Xe(i.bakw, o.bakw, a.bakw) >= Fs;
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
        const c = o[a], f = o[(a + 1) % 3], u = this.byEdge.get(ct(c, f));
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
    const s = (R) => ({
      ok: !1,
      reason: R
    });
    if (!e.unlimited && t.size > this.triangles.size * Oo)
      return s("tooLarge");
    const r = new Set(e.remove ?? []), i = [], o = /* @__PURE__ */ new Set();
    let a = 0;
    for (const R of t) {
      const z = this.positive(R);
      if (!z) return s("notDisk");
      for (let j = 0; j < 3; j++) {
        const st = z[j], nt = z[(j + 1) % 3], ft = this.byEdge.get(ct(st, nt));
        if (ft.length > 2) return s("notDisk");
        ft.length === 2 && t.has(ft[0]) && t.has(ft[1]) || ft.length === 1 && (r.has(st) || r.has(nt)) || (ft.length === 1 && a++, i.push([st, nt]), o.add(st).add(nt));
      }
    }
    if (i.length < 3) return s("notDisk");
    const c = new Set(e.add ?? []);
    for (const R of t)
      for (const z of this.triangles.get(R))
        !o.has(z) && !r.has(z) && c.add(z);
    for (const R of r) {
      if (o.has(R)) return s("notDisk");
      for (const z of this.byVertex.get(R))
        if (!t.has(z)) return s("notDisk");
    }
    for (const R of e.move?.keys() ?? [])
      if (!c.has(R)) return s("notDisk");
    const f = (R) => {
      const z = e.move?.get(R), j = this.vertices.get(R);
      return z ? { ...j, ...z } : j;
    }, u = e.outerRing;
    if (u) {
      if (u.some((R) => !c.has(R))) return s("boundary");
      for (const R of ["forw", "bakw"])
        if (!Bs(u.map((z) => f(z)[R])))
          return s("boundary");
    }
    const l = [...o, ...c], d = new Map(l.map((R, z) => [R, z])), h = /* @__PURE__ */ new Set(), g = [];
    for (const [R, z] of i)
      h.add(ct(R, z)), g.push([d.get(R), d.get(z)]);
    const p = /* @__PURE__ */ new Set();
    if (u)
      for (let R = 0; R < u.length; R++) {
        const z = u[R], j = u[(R + 1) % u.length];
        p.add(ct(z, j)), g.push([d.get(z), d.get(j)]);
      }
    const b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Set(), y = new Set(
      (e.release ?? []).map(([R, z]) => ct(R, z))
    );
    for (const R of t) {
      const z = this.triangles.get(R);
      for (let j = 0; j < 3; j++) {
        const st = z[j], nt = z[(j + 1) % 3], ft = ct(st, nt);
        h.has(ft) || (_.add(ft), (this.edgeFlags.get(ft) ?? 0) & (Xt | Pt) && (r.has(st) || r.has(nt) || y.has(ft) || b.set(ft, [st, nt])));
      }
    }
    for (const [R, z] of e.constrain ?? []) {
      if (!d.has(R) || !d.has(z)) return s("constraint");
      const j = ct(R, z);
      !h.has(j) && !p.has(j) && b.set(j, [R, z]);
    }
    for (const [R, z] of b.values())
      g.push([d.get(R), d.get(z)]);
    let k;
    const m = [];
    try {
      const R = tn.from(l.map((st) => f(st).forw));
      if (R.triangles.length === 0) return s("constraint");
      let z = new re(R, g);
      const j = (e.soft ?? []).filter(
        ([st, nt]) => d.has(st) && d.has(nt) && !h.has(ct(st, nt)) && !p.has(ct(st, nt)) && !b.has(ct(st, nt))
      );
      if (j.length > 0) {
        const st = z.snapshot();
        for (const nt of j)
          try {
            z.constrainOne(d.get(nt[0]), d.get(nt[1])), m.push([nt[0], nt[1], nt[2]]);
          } catch {
            z = re.restore(st), z.constrainAll(
              m.map(([ft, Tt]) => [
                d.get(ft),
                d.get(Tt)
              ])
            );
          }
      }
      k = z.del;
    } catch {
      return s("constraint");
    }
    const { triangles: w, halfedges: v } = k, M = w.length / 3, E = (R) => f(l[R]).forw;
    let x = 0, S = 0;
    for (let R = 0; R < M; R++) {
      const z = E(w[R * 3]), j = E(w[R * 3 + 1]), st = E(w[R * 3 + 2]), nt = Xe(z, j, st);
      if (nt > S) {
        const ft = qt(z, j, st);
        ft !== 0 && (S = nt, x = ft);
      }
    }
    if (x === 0) return s("count");
    const T = /* @__PURE__ */ new Map();
    for (let R = 0; R < w.length; R++)
      T.set(w[R] * l.length + w[Ct(R)], R);
    const F = /* @__PURE__ */ new Set();
    for (const [R, z] of i) {
      const j = d.get(R), st = d.get(z), nt = T.get(
        x > 0 ? j * l.length + st : st * l.length + j
      );
      if (nt === void 0) return s("pointOutside");
      F.add(nt);
    }
    const $ = (R) => p.size > 0 && p.has(ct(l[w[R]], l[w[Ct(R)]])), A = /* @__PURE__ */ new Set(), O = [];
    for (const R of F) {
      const z = Math.floor(R / 3);
      A.has(z) || (A.add(z), O.push(z));
    }
    for (let R = 0; R < O.length; R++)
      for (let z = O[R] * 3; z < O[R] * 3 + 3; z++) {
        if (F.has(z) || $(z)) continue;
        const j = v[z];
        if (j === -1 || F.has(j)) return s("pointOutside");
        const st = Math.floor(j / 3);
        A.has(st) || (A.add(st), O.push(st));
      }
    for (const R of F) {
      const z = v[R];
      if (z !== -1 && !F.has(z) && A.has(Math.floor(z / 3)))
        return s("pointOutside");
    }
    for (let R = 0; R < w.length; R++) {
      if (!$(R) || !A.has(Math.floor(R / 3))) continue;
      const z = v[R];
      if (z !== -1 && A.has(Math.floor(z / 3))) return s("boundary");
    }
    const I = [], B = /* @__PURE__ */ new Set();
    for (const R of A) {
      const z = l[w[R * 3]], j = l[w[R * 3 + 1]], st = l[w[R * 3 + 2]];
      B.add(z).add(j).add(st), I.push(x === this.forwSign ? [z, j, st] : [z, st, j]);
    }
    for (const R of c) if (!B.has(R)) return s("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [R, z, j] of I)
      C.add(ct(R, z)).add(ct(z, j)).add(ct(j, R));
    for (const R of b.keys())
      if (!C.has(R)) return s("constraint");
    for (const R of p)
      if (!C.has(R)) return s("boundary");
    const D = m.map(([R, z]) => ct(R, z)).filter((R) => C.has(R)), N = /* @__PURE__ */ new Set([
      ...h,
      ...p,
      ...b.keys(),
      ...D
    ]), P = new Bo(I), L = (R) => qt(f(R[0]).forw, f(R[1]).forw, f(R[2]).forw) === this.forwSign && this.okNew(R[0], R[1], R[2], f), V = (R) => this.forbiddenGroup(R[0], R[1], R[2]) !== void 0, Y = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : P.repair(
      (R) => !this.okNew(R[0], R[1], R[2], f),
      (R, z) => z.every(L) ? [] : void 0,
      N
    );
    if (!Y) {
      for (const R of P.triangles) if (!L(R)) return s("notStrict");
    }
    let U = 0;
    for (const R of t) {
      const [z, j, st] = this.triangles.get(R);
      this.forbiddenGroup(z, j, st) !== void 0 && U++;
    }
    const q = () => P.triangles.filter(V).length, G = [];
    let H = 0;
    if (q() > U && (H = P.repair(
      V,
      (R, z, j) => {
        if (z.every(L) && !(z.filter(V).length >= R.filter(V).length))
          return G.push(j), [j];
      },
      N,
      () => q() <= U
    ), q() > U && !Y))
      return s("forbidden");
    I.splice(0, I.length, ...P.triangles);
    for (const [R, z] of e.move ?? []) {
      const j = this.vertices.get(R);
      j.forw = pt(z.forw), j.bakw = pt(z.bakw);
    }
    const Q = [...t];
    for (const R of Q) this.removeTriangle(R);
    const Z = I.map(([R, z, j]) => this.addTriangle(R, z, j));
    for (const R of _) {
      const z = (this.edgeFlags.get(R) ?? 0) & ~Os;
      z && this.byEdge.has(R) ? this.edgeFlags.set(R, z) : this.edgeFlags.delete(R);
    }
    for (const [R, z] of e.release ?? [])
      !r.has(R) && !r.has(z) && this.clearFlag(R, z, Xt);
    for (const [R, z, j] of e.constrain ?? [])
      j && this.setFlag(R, z, j);
    for (const [R, z, j] of m)
      j && this.hasEdge(R, z) && this.setFlag(R, z, j);
    for (const R of G)
      this.byEdge.has(R) && this.edgeFlags.set(R, (this.edgeFlags.get(R) ?? 0) | Os);
    for (const R of r) this.dropVertex(R);
    u && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const K = new Set(Q), J = new Set(Z);
    let ot = 0;
    return e.noPolish || (ot = this.polish(
      i,
      Fo * i.length,
      K,
      J,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...K],
      added: [...J],
      soft: m.map(([R, z]) => [R, z]),
      flips: {
        overlap: X,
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
    const o = this.byEdge.get(ct(t, e));
    if (!o || o.length !== 2) return;
    const a = this.positive(o[0]);
    if (!a) return;
    const c = a.findIndex(
      (_, y) => (_ === t || _ === e) && (a[(y + 1) % 3] === t || a[(y + 1) % 3] === e)
    ), f = a[c], u = a[(c + 1) % 3], l = a[(c + 2) % 3], d = this.triangles.get(o[1]).find((_) => _ !== t && _ !== e), h = [
      [f, d, l],
      [d, u, l]
    ], g = this.vertexAt;
    for (const [_, y, k] of h)
      if (qt(g(_).forw, g(y).forw, g(k).forw) <= 0 || !i && !this.okNew(_, y, k)) return;
    const p = (_) => _.filter(([y, k, m]) => this.forbiddenGroup(y, k, m) !== void 0).length, b = o.map((_) => this.triangles.get(_));
    if (!(p(h) > p(b))) {
      for (const _ of [...o])
        this.removeTriangle(_), r?.has(_) ? r.delete(_) : s?.add(_);
      for (const [_, y, k] of h) {
        const m = this.forwSign > 0 ? this.addTriangle(_, y, k) : this.addTriangle(_, k, y);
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
      const [f, u] = o[c], l = ct(f, u);
      if ((this.edgeFlags.get(l) ?? 0) !== 0) continue;
      const d = this.byEdge.get(l);
      if (!d || d.length !== 2) continue;
      const h = this.positive(d[0]);
      if (!h) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== u), [p, b, _, y] = [...h, g].map((m) => this.vertices.get(m).forw);
      if (we(p[0], p[1], b[0], b[1], _[0], _[1], y[0], y[1]) * pr <= 0)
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
        if (ct(c, f) === r) {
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
            if (!((this.edgeFlags.get(ct(a, c)) ?? 0) & Xt) && this.flipEdge(a, c)) {
              this.edgeFlags.delete(ct(a, c)), s = !0, t++;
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
      for (const [_, y] of [
        [h, g],
        [g, p],
        [p, h]
      ]) {
        const k = ct(_, y);
        o.set(k, (o.get(k) ?? 0) + 1), this.byEdge.get(k)?.includes(d) || (i = !1), this.byVertex.get(_)?.has(d) || (i = !1);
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
      const h = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = h.filter((w) => g.includes(w)), b = h.find((w) => !g.includes(w)), _ = g.find((w) => !h.includes(w));
      if (p.length !== 2 || b === void 0 || _ === void 0) {
        u++;
        continue;
      }
      const [y, k] = p.map((w) => this.vertices.get(w).forw);
      qt(y, k, this.vertices.get(b).forw) * qt(y, k, this.vertices.get(_).forw) !== -1 && u++;
    }
    c !== this.triangles.size * 3 && (i = !1);
    let l = 0;
    for (const [d, h] of this.edgeFlags)
      h & Xt && !this.byEdge.has(d) && l++;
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
    const { a: g, b: p, c: b } = h.properties, [_, y, k] = [g, p, b].map(({ index: w }) => i.get(w));
    if (!_ || !y || !k) return;
    const m = Cs(_.forw, y.forw, k.forw);
    a += m, o += m * Cs(_.bakw, y.bakw, k.bakw);
  }
  if ((o < 0 ? -1 : 1) !== r) return;
  const c = new en(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, u = /* @__PURE__ */ new Map(), l = n.map(() => []);
  let d = 1;
  for (const [h, g] of e)
    h < s && l[h].push(d), l[g].push(d), g < s && d++;
  n.forEach((h, g) => {
    const { index: p, geom: b } = h.properties.target, _ = typeof p == "string" && p.startsWith("b"), y = c.addVertex(
      _ ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      h.geometry.coordinates,
      b,
      _ ? [te] : l[g]
    );
    u.set(p, y), f.indexOf.set(y, p), (_ ? f.ring : f.interior).push(y);
  });
  for (const h of t.features) {
    const { a: g, b: p, c: b } = h.properties;
    c.addTriangle(u.get(g.index), u.get(p.index), u.get(b.index));
  }
  for (const [h, g] of e)
    c.setFlag(f.interior[h], f.interior[g], Xt);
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
    if (e.byEdge.get(ct(n.ring[p], n.ring[(p + 1) % s]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of n.ring) {
    let b = 0;
    for (const _ of e.byVertex.get(p)) {
      const y = e.triangles.get(_);
      for (let k = 0; k < 3; k++) {
        const m = y[k], w = y[(k + 1) % 3];
        (m === p || w === p) && e.byEdge.get(ct(m, w)).length === 1 && b++;
      }
    }
    if (b !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of n.ring)
    for (const b of e.byVertex.get(p)) r.add(b);
  const i = (t.addPoints ?? []).map(({ index: p, forw: b, bakw: _ }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, b, _)
  })), o = t.vertices.map(
    ({ forw: p, bakw: b }, _) => e.addVertex({ kind: "boundary", order: _ }, p, b, [te])
  ), a = [...n.interior, ...i.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, b] of e.edgeFlags)
    b & Pt && f.push([p, b]);
  for (const [p, b] of f)
    b & ~Pt ? e.edgeFlags.set(p, b & ~Pt) : e.edgeFlags.delete(p);
  const u = [], l = [];
  for (const [p, b] of t.hull) {
    const _ = a[p], y = a[b];
    if (_ === void 0 || y === void 0 || c.has(_) || c.has(y)) continue;
    u.push([_, y]);
    const k = e.byEdge.get(ct(_, y));
    k && !k.every((m) => r.has(m)) ? e.setFlag(_, y, Pt) : l.push([_, y, Pt]);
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
      const u = c[f], l = c[(f + 1) % 3], d = n.byEdge.get(ct(u, l));
      if (d.length > 2) return;
      for (const h of d) {
        if (h === r[a]) continue;
        const g = n.triangles.get(h), p = g.indexOf(l), _ = g[(p + 1) % 3] === u ? [...g] : [g[0], g[2], g[1]], y = e.get(h);
        if (y) {
          const k = y.indexOf(l);
          if (y[(k + 1) % 3] !== u) return;
          continue;
        }
        e.set(h, _), r.push(h);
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
    const b = s(l[0]), _ = s(l[1]), y = s(l[2]), k = Nn(b.forw, _.forw, y.forw), m = k === n.forwSign && k * Nn(b.bakw, _.bakw, y.bakw) === n.sigma && !(r.get(l[0]) && r.get(l[1]) && r.get(l[2])) && !t([i(b.forw), i(_.forw), i(y.forw)]) && !t([i(b.bakw), i(_.bakw), i(y.bakw)]);
    return o.set(g, m), m;
  }, c = (l) => {
    const d = n.forbiddenGroup(l[0], l[1], l[2]);
    return d !== void 0 && d !== te;
  }, f = e.reduce((l, d) => l + (a(d) ? 0 : 1), 0);
  if (f === 0 || f > Lo) return;
  let u = 0;
  for (let l = 0; l < Ps.length && u < Ds; l++) {
    const d = Ps[l], h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set();
    let _ = 0;
    const y = (M) => {
      const E = _++;
      h.set(E, M);
      for (let x = 0; x < 3; x++) {
        const S = ct(M[x], M[(x + 1) % 3]), T = g.get(S);
        T ? T.push(E) : g.set(S, [E]);
        let F = p.get(M[x]);
        F || p.set(M[x], F = /* @__PURE__ */ new Set()), F.add(E);
      }
      a(M) || b.add(E);
    }, k = (M) => {
      const E = h.get(M);
      h.delete(M);
      for (let x = 0; x < 3; x++) {
        const S = ct(E[x], E[(x + 1) % 3]), T = g.get(S);
        T.length === 1 ? g.delete(S) : T.splice(T.indexOf(M), 1), p.get(E[x]).delete(M);
      }
      b.delete(M);
    };
    for (const M of e) y([...M]);
    const m = /* @__PURE__ */ new Map();
    let w = b.size, v = 0;
    for (let M = 0; M < Do && b.size > 0 && u < Ds; M++) {
      const E = /* @__PURE__ */ new Set();
      for (const T of b)
        for (const F of h.get(T))
          for (const $ of p.get(F)) E.add($);
      const x = /* @__PURE__ */ new Set();
      let S;
      for (const T of E) {
        const F = h.get(T);
        for (let $ = 0; $ < 3; $++) {
          const A = F[$], O = F[($ + 1) % 3], I = F[($ + 2) % 3], B = ct(A, O);
          if (x.has(B)) continue;
          x.add(B), u++;
          const C = g.get(B);
          if (C.length !== 2 || (n.edgeFlags.get(B) ?? 0) & Xt) continue;
          const D = C[0] === T ? C[1] : C[0], N = h.get(D), P = N.find((q) => q !== A && q !== O), L = ct(I, P);
          if (g.has(L)) continue;
          const V = [
            [A, P, I],
            [P, O, I]
          ];
          if ((c(V[0]) ? 1 : 0) + (c(V[1]) ? 1 : 0) - (c(F) ? 1 : 0) - (c(N) ? 1 : 0) > 0) continue;
          const X = (a(V[0]) ? 0 : 1) + (a(V[1]) ? 0 : 1) - (b.has(T) ? 1 : 0) - (b.has(D) ? 1 : 0);
          if ((m.get(L) ?? 0) > M && b.size + X >= w) continue;
          const U = $o(A, O, M, l);
          (!S || X < S.delta || X === S.delta && U < S.order) && (S = { delta: X, order: U, first: T, second: D, after: V, key: B });
        }
      }
      if (!S) break;
      k(S.first), k(S.second), y(S.after[0]), y(S.after[1]), v++, m.set(S.key, M + d), b.size < w && (w = b.size);
    }
    if (b.size === 0) return { triangles: [...h.values()], flips: v, round: l };
  }
}
const Xo = 4, On = 32, Uo = 1, qo = 1, Yo = 0.4, vr = 4, jo = 1e-4, Vn = 0.25, br = 0.01, Zt = (n, t) => String(n) < String(t) ? `${n}|${t}` : `${t}|${n}`;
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
  const _ = [];
  for (const I of i) {
    if (I === a || I === c) continue;
    const B = at(a.geo[0], a.geo[1], c.geo[0], c.geo[1], I.geo[0], I.geo[1]);
    if (B * d >= 0) continue;
    const C = ((I.geo[0] - a.geo[0]) * g[0] + (I.geo[1] - a.geo[1]) * g[1]) / (b * b), D = ((I.paper[0] - a.paper[0]) * h[0] + (I.paper[1] - a.paper[1]) * h[1]) / (p * p);
    C > 0 && C < 1 && D > 0 && D < 1 && _.push({ id: I.id, u: C, t: D, d: Math.abs(B) / b });
  }
  const y = _.length > 0;
  y || _.push({ u: 0.5, t: 0.5, d: 0 });
  const k = _.reduce((I, B) => B.d > I.d ? B : I);
  let m = 0;
  for (const I of _)
    m = Math.max(m, I.u <= k.u ? I.d * k.u / I.u : I.d * (1 - k.u) / (1 - I.u));
  m *= 1 + s;
  const w = [-h[1] / p * l, h[0] / p * l], v = [-g[1] / b * d, g[0] / b * d], M = (I) => [
    a.paper[0] + I * h[0] + r * p * w[0],
    a.paper[1] + I * h[1] + r * p * w[1]
  ], E = (I, B, C, D) => ({
    paper: M(I),
    foot: [a.geo[0] + B * g[0], a.geo[1] + B * g[1]],
    normal: v,
    height: C,
    chord: b,
    protrusion: k.d,
    ...D === void 0 ? {} : { anchor: D }
  }), x = [E(k.t, k.u, m, y ? k.id : void 0)], S = [..._].sort((I, B) => I.u - B.u), T = [{ u: 0, d: 0 }], F = (I, B, C) => (B.u - I.u) * (C.d - I.d) - (B.d - I.d) * (C.u - I.u);
  for (const I of [...S, { u: 1, d: 0 }]) {
    for (; T.length >= 2 && F(T[T.length - 2], T[T.length - 1], I) >= 0; ) T.pop();
    T.push(I);
  }
  const $ = s * k.d, A = [];
  let O = 0;
  for (const I of T.slice(1, -1))
    I.t === void 0 || !(I.t > O) || (O = I.t, A.push(E(I.t, I.u, I.d + $, y ? I.id : void 0)));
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
        const v = m.geo[(w + 1) % 3], M = m.geo[(w + 2) % 3], E = Math.sign(
          at(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), x = at(d.foot[0], d.foot[1], v[0], v[1], M[0], M[1]), S = at(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], M[0], M[1]) - x, T = E * c.majority;
        if (S === 0) {
          x * T <= 0 && (g = 1 / 0);
          continue;
        }
        const F = -x / S;
        S * T > 0 ? g = Math.max(g, F) : p = Math.min(p, F);
      }
      if (!(g < p)) {
        u.add(l);
        continue;
      }
      const _ = Math.min(Math.max(s * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), y = Math.max(g, 0) + _, k = Math.abs(y - d.height) > 1e-9 * d.chord;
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
  const a = /* @__PURE__ */ new Set(), c = Uo * n.baseCost;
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
  }, b = (m) => [m.paper, zn(m)], _ = (m, w, v) => {
    const M = Wo(
      m.map(({ ray: E }) => E),
      w,
      (E) => p([...s, ...E]),
      { maxIterations: v }
    );
    return M?.rays.map((E, x) => ({ ray: E, edge: m[M.kept[x]].edge }));
  }, y = (m, w) => m.length === w.length && m.every(({ ray: v }, M) => Math.abs(v.height - w[M].ray.height) <= 1e-9 * v.chord), k = (m) => {
    if (m.length === 0 || s.length + m.length > On) return !1;
    const w = n.edgeBase + s.length;
    let v = _(m, w, 1), M = !1;
    for (; v && v.length > 0; ) {
      const E = g();
      if (E === 0) break;
      const x = [...s, ...v.map(({ ray: O }) => b(O))];
      e.builds++;
      const S = n.build(x, E), T = S && "result" in S ? S : void 0, F = T ? Go(T.analysis, w) : void 0;
      if (T && F.size === 0)
        return r = r.concat(
          v.map(({ ray: O, edge: I }, B) => ({
            node: w + B,
            kind: "hullEdge",
            edge: I,
            ...O.anchor === void 0 ? {} : { anchor: O.anchor }
          }))
        ), s = x, i = T, o = n.snapshot(), !0;
      if (n.restore(o), T && F.size < v.length) {
        v = v.filter((O, I) => !F.has(w + I)), h = !0;
        continue;
      }
      const $ = S && !("result" in S) ? S : void 0;
      if ($) {
        const O = new Set($.culprits.filter((I) => I >= w && I < w + v.length));
        if (O.size > 0 && O.size < v.length) {
          v = v.filter((I, B) => !O.has(w + B)), e.culpritRetries++, h = !0;
          continue;
        }
      }
      if (M) return !1;
      M = !0;
      const A = _(v, w, vr);
      if (!A || y(A, v)) return !1;
      v = A;
    }
    return !1;
  };
  for (let m = 1; m <= Xo && !d(); m++) {
    const { analysis: w } = i, v = [];
    for (const E of w.dropped) {
      const x = E.map((T) => w.points[T].paper.join(",")).join("|");
      if (a.has(x) || (a.add(x), s.length + v.length + 1 > On)) continue;
      const S = yr(w, E);
      S && v.push(S);
    }
    if (v.length === 0) break;
    e.rounds = m;
    const M = (E, x) => x.map((S) => ({ ray: S, edge: E.edge }));
    if (k(v.flatMap((E) => M(E, E.variants[0])))) {
      e.batches++;
      continue;
    }
    for (const E of v)
      for (const [x, S] of E.variants.entries()) {
        if (d()) break;
        if (k(M(E, S))) {
          e.perEdge++, x > 0 && e.multiPoint++;
          break;
        }
      }
  }
  return n.restore(o), e.cost = l(), { pairs: s, records: r, result: i.result, diagnostics: e };
}
const Ho = Math.sign(we(0, 0, 1, 0, 0, 1, 0.25, 0.25) * at(0, 0, 1, 0, 0, 1));
function Jo(n, t, e, s) {
  const r = t.length, i = t.map((S) => ({
    id: S.properties.target.index,
    paper: S.geometry.coordinates,
    geo: S.properties.target.geom
  }));
  let o;
  const a = (S) => typeof S == "number" && i[S]?.id === S ? S : (o || (o = /* @__PURE__ */ new Map(), i.forEach((T, F) => o.set(T.id, F))), o.get(S)), c = n.features.length, f = new Int32Array(c * 3), u = new Int8Array(c), l = new Int8Array(c);
  let d = 0, h = 0;
  for (let S = 0; S < c; S++) {
    const { a: T, b: F, c: $ } = n.features[S].properties, A = a(T.index), O = a(F.index), I = a($.index);
    if (A === void 0 || O === void 0 || I === void 0) return { pairs: [], records: [], flips: 0 };
    f[S * 3] = A, f[S * 3 + 1] = O, f[S * 3 + 2] = I;
    const B = i[A], C = i[O], D = i[I];
    u[S] = Math.sign(at(B.paper[0], B.paper[1], C.paper[0], C.paper[1], D.paper[0], D.paper[1])), l[S] = u[S] * Math.sign(at(B.geo[0], B.geo[1], C.geo[0], C.geo[1], D.geo[0], D.geo[1])), l[S] > 0 ? d++ : l[S] < 0 && h++;
  }
  const g = d >= h ? 1 : -1, p = c - (g > 0 ? d : h), b = { pairs: [], records: [], flips: p };
  if (p === 0) return b;
  const _ = new Int32Array(r + 1);
  for (let S = 0; S < f.length; S++) _[f[S] + 1]++;
  for (let S = 0; S < r; S++) _[S + 1] += _[S];
  const y = new Int32Array(f.length), k = _.slice(0, r);
  for (let S = 0; S < f.length; S++) y[k[f[S]]++] = Math.floor(S / 3);
  const m = (S, T, F) => {
    for (let $ = _[T]; $ < _[T + 1]; $++) {
      const A = y[$];
      if (A !== S && (f[A * 3] === F || f[A * 3 + 1] === F || f[A * 3 + 2] === F)) return A;
    }
    return -1;
  };
  let w;
  const v = (S, T) => {
    if (e.length === 0) return !1;
    if (!w) {
      w = /* @__PURE__ */ new Set();
      for (const [F, $] of e) w.add(F < $ ? F * r + $ : $ * r + F);
    }
    return w.has(S < T ? S * r + T : T * r + S);
  }, M = new Uint8Array(c), E = new Int32Array(c);
  let x = 0;
  for (let S = 0; S < f.length && !(b.pairs.length >= On); S++) {
    const T = Math.floor(S / 3), F = S % 3, $ = f[S], A = f[T * 3 + (F + 1) % 3];
    if (m(T, $, A) >= 0 || v($, A)) continue;
    const O = yr({ points: i, majority: g }, [$, A]), I = O?.variants[0][0];
    if (I?.anchor === void 0) continue;
    const [B, C] = I.paper, D = (U) => {
      const q = i[f[U * 3]].paper, G = i[f[U * 3 + 1]].paper, H = i[f[U * 3 + 2]].paper;
      return Math.sign(we(q[0], q[1], G[0], G[1], H[0], H[1], B, C)) * u[U] === Ho;
    };
    if (!D(T)) continue;
    const N = [T];
    E[T] = ++x;
    let P = -1 / 0, L = 1 / 0, V = !1, Y = !0;
    for (let U = 0; U < N.length && Y; U++) {
      const q = N[U];
      M[q] && (Y = !1), l[q] !== g && (V = !0);
      for (let G = 0; G < 3 && Y; G++) {
        const H = f[q * 3 + G], Q = f[q * 3 + (G + 1) % 3], Z = m(q, H, Q);
        if (Z < 0 && q === T && G === F) continue;
        if (Z >= 0 && !v(H, Q)) {
          if (E[Z] === x) continue;
          if (D(Z)) {
            E[Z] = x, N.push(Z);
            continue;
          }
        }
        const K = i[H], J = i[Q], ot = Math.sign(at(K.paper[0], K.paper[1], J.paper[0], J.paper[1], B, C));
        if (ot !== u[q]) {
          Y = !1;
          break;
        }
        const R = at(K.geo[0], K.geo[1], J.geo[0], J.geo[1], I.foot[0], I.foot[1]), z = at(
          K.geo[0],
          K.geo[1],
          J.geo[0],
          J.geo[1],
          I.foot[0] + I.normal[0],
          I.foot[1] + I.normal[1]
        ) - R, j = ot * g;
        if (z === 0) {
          R * j <= 0 && (P = 1 / 0);
          continue;
        }
        const st = -R / z;
        z * j > 0 ? P = Math.max(P, st) : L = Math.min(L, st);
      }
    }
    if (!Y || !V || !(P < L)) continue;
    const X = Math.min(
      Math.max(Vn * Math.max(P, I.protrusion), br * I.chord),
      (L - P) / 2
    );
    for (const U of N) M[U] = 1;
    b.records.push({
      node: s + b.pairs.length,
      kind: "hullEdge",
      edge: O.edge,
      anchor: I.anchor
    }), b.pairs.push([I.paper, zn({ ...I, height: Math.max(P, 0) + X })]);
  }
  return b;
}
function En(n) {
  let t = 0, e = 0;
  for (const s of n.features) {
    const { a: r, b: i, c: o } = s.properties, [a, c, f] = s.geometry.coordinates[0], u = Math.sign(at(a[0], a[1], c[0], c[1], f[0], f[1])) * Math.sign(at(r.geom[0], r.geom[1], i.geom[0], i.geom[1], o.geom[0], o.geom[1]));
    u > 0 ? t++ : u < 0 && e++;
  }
  return n.features.length - Math.max(t, e);
}
const Fn = new Float64Array(1), Qo = new BigUint64Array(Fn.buffer);
function ht(n) {
  return Number.isNaN(n) || n === 1 / 0 ? n : n === 0 ? Number.MIN_VALUE : (Fn[0] = n, Qo[0] += n > 0 ? 1n : -1n, Fn[0]);
}
function It(n) {
  return -ht(-n);
}
const Ls = (() => {
  const n = 11102230246251565e-32;
  return ht(3 * n / (1 - 3 * n));
})(), xt = {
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
function _n(n) {
  if (!Number.isFinite(n)) return NaN;
  const t = Math.abs(n), s = (ht(t) - t) / 2;
  return s > 0 ? s : Number.MIN_VALUE;
}
function Je(n, t, e, s) {
  const r = ht(e + s);
  return [It(It(n - t) - r), ht(ht(n - t) + r)];
}
function Zo(n, t = 2) {
  const e = n.length - 1, s = ht(
    ht(Math.abs(n[e][0] - n[0][0])) + ht(Math.abs(n[e][1] - n[0][1]))
  );
  let r = 0;
  for (const c of [n[0], n[e]])
    for (const f of [0, 1]) {
      const u = _n(c[f]);
      r = ht(r + (Number.isFinite(u) ? u : 1 / 0));
    }
  const i = It(1 - ht(4 * t * Ls)), o = ht(ht(s + r) / i), a = ht(ht(t * Ls) * o);
  return {
    e: n.map((c) => [
      ht(_n(c[0]) + a),
      ht(_n(c[1]) + a)
    ]),
    Cplus: o
  };
}
function ta(n) {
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
  const { e } = Zo(n, t), s = n.length - 1, r = [0], i = [0];
  let o = !0;
  for (let g = 1; g <= s; g++) {
    const p = Je(n[g][0], n[g - 1][0], e[g][0], e[g - 1][0]), b = Je(n[g][1], n[g - 1][1], e[g][1], e[g - 1][1]), _ = xt.absLo(p), y = xt.absHi(p), k = xt.absLo(b), m = xt.absHi(b), w = Math.max(0, It(Math.sqrt(It(It(_ * _) + It(k * k))))), v = ht(Math.sqrt(ht(ht(y * y) + ht(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (o = !1), r.push(w), i.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= s; g++)
    a.push(It(a[g - 1] + r[g])), c.push(ht(c[g - 1] + i[g]));
  const f = new Array(s + 1).fill(0), u = new Array(s + 1).fill(0);
  for (let g = s - 1; g >= 0; g--)
    f[g] = It(f[g + 1] + r[g + 1]), u[g] = ht(u[g + 1] + i[g + 1]);
  const l = ta(n), d = [], h = [];
  for (let g = 0; g <= s; g++) {
    if (g === 0) {
      d.push([0, 0]), h.push(0);
      continue;
    }
    if (g === s) {
      d.push([1, 1]), h.push(0);
      continue;
    }
    const p = Math.max(0, It(a[g] / ht(a[g] + u[g]))), b = Math.min(1, ht(c[g] / It(c[g] + f[g])));
    d.push([p, b]), h.push(ht(Math.max(Math.abs(l[g] - p), Math.abs(l[g] - b))));
  }
  for (let g = 1; g <= s; g++) l[g] > l[g - 1] || (o = !1);
  return { I: d, E: h, r: l, e, ok: o };
}
const Ue = (n, t) => [
  xt.sub(xt.mul(n[0], t[0]), xt.mul(n[1], t[1])),
  xt.add(xt.mul(n[0], t[1]), xt.mul(n[1], t[0]))
], Vs = (n) => [n[0], [-n[1][1], -n[1][0]]];
function ea(n, t, e, s) {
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
    const h = i(t, s, d, 0), g = i(n, e, d, 0), p = Ue(h, c), b = Ue(g, f);
    xt.has0(xt.sub(p[0], b[0])) && xt.has0(xt.sub(p[1], b[1])) || (u = !1);
    const _ = Ue(h, Vs(c)), y = Ue(Vs(g), f);
    if (xt.has0(xt.sub(_[0], y[0])) && xt.has0(xt.sub(_[1], y[1])) || (l = !1), !u && !l) return !1;
  }
  return u || l;
}
function na(n, t, e, s = 1e-9) {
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
  if (!ea(n, t, i.e, o.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const l = ht(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(i.I[g][1], o.I[g][1]), b = Math.min(i.I[g + 1][0], o.I[g + 1][0]);
    d = Math.min(d, It(b - p));
  }
  const h = Math.max(e, Math.min(l, s));
  if (!(d > ht(h + l))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(i.r[g] - o.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: u };
}
const sa = 256 * Number.EPSILON, xr = 4, ra = 1e-9;
function ia(n) {
  const t = Math.abs(n);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const s = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(s, 1) - 1023 - 52);
}
function oa(n) {
  let t = 0;
  for (const e of n)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function aa(n, t, e = xr) {
  const s = (i) => {
    let o = 0;
    for (let c = 1; c < i.length; c++)
      o += Math.sqrt(
        Math.pow(i[c][0] - i[c - 1][0], 2) + Math.pow(i[c][1] - i[c - 1][1], 2)
      );
    const a = ia(oa(i)) / o;
    return Number.isFinite(a) ? a : 0;
  }, r = sa + e * (s(n) + s(t));
  return Math.min(r, ra);
}
function ca(n, t, e, s) {
  const r = new Int32Array(n.length).fill(-1), i = new Int32Array(t.length).fill(-1), o = n.length - 2, a = t.length - 2;
  if (o < 1 || a < 1) return { illstToMerc: r, mercToIllst: i };
  const c = (v, M) => Math.abs(t[M + 1][3] - n[v + 1][3]) <= e || s !== void 0 && v === M && s[v] === !0;
  let f = o, u = -1, l = a, d = -1;
  for (let v = 0; v < o; v++)
    for (let M = 0; M < a; M++)
      c(v, M) && (f = Math.min(f, v), u = Math.max(u, v), l = Math.min(l, M), d = Math.max(d, M));
  if (u < 0) return { illstToMerc: r, mercToIllst: i };
  const h = u - f + 1, g = d - l + 1, p = g + 1, b = new Int32Array((h + 1) * p), _ = new Float64Array((h + 1) * p), y = new Uint8Array((h + 1) * p), k = (v, M, E, x) => v > E || v === E && M < x;
  for (let v = 1; v <= h; v++)
    for (let M = 1; M <= g; M++) {
      const E = v * p + M, x = E - p, S = E - 1;
      let T = b[x], F = _[x], $ = 0;
      k(b[S], _[S], T, F) && (T = b[S], F = _[S], $ = 1);
      const A = f + v - 1, O = l + M - 1;
      if (c(A, O)) {
        const I = x - 1, B = b[I] + 1, C = _[I] + Math.abs(t[O + 1][3] - n[A + 1][3]);
        k(B, C, T, F) && (T = B, F = C, $ = 2);
      }
      b[E] = T, _[E] = F, y[E] = $;
    }
  let m = h, w = g;
  for (; m > 0 && w > 0; ) {
    const v = y[m * p + w];
    if (v === 2) {
      const M = f + m - 1 + 1, E = l + w - 1 + 1;
      r[M] = E, i[E] = M, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: i };
}
function kr(n, t, e, s = xr) {
  const r = Pn(n.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const i = aa(n, t, s);
  let o;
  e === "perPoint" && na(n, t, i).ok && (o = n.map(() => !0));
  const a = [n, t].map((h) => {
    const g = h.map((b, _, y) => {
      if (_ === 0) return 0;
      const k = y[_ - 1];
      return Math.sqrt(
        Math.pow(b[0] - k[0], 2) + Math.pow(b[1] - k[1], 2)
      );
    }), p = g.reduce((b, _, y) => y === 0 ? [0] : (b.push(b[y - 1] + _), b), []);
    return p.map((b, _, y) => {
      const k = b / y[y.length - 1];
      return [h[_], g[_], p[_], k];
    });
  }), { illstToMerc: c, mercToIllst: f } = ca(a[0], a[1], i, o), u = [c, f], l = (h, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - h) <= i) return !0;
    return !1;
  }, d = [];
  return a.forEach((h, g) => {
    const p = a[g ? 0 : 1];
    h.forEach((b, _) => {
      if (_ === 0 || _ === h.length - 1) return;
      const y = b[0], k = b[3], m = u[g][_];
      if (m >= 0) {
        g === 0 && d.push([y, p[m][0], k]);
        return;
      }
      if (!l(k, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], M = p[w + 1], E = v[3], x = M[3];
          if (E < k && x > k) {
            const S = (k - E) / (x - E), T = [
              (M[0][0] - v[0][0]) * S + v[0][0],
              (M[0][1] - v[0][1]) * S + v[0][1]
            ];
            d.push(
              g === 0 ? [y, T, k] : [T, y, k]
            );
            return;
          }
        }
    });
  }), d.sort((h, g) => h[2] - g[2]);
}
const Mr = /* @__PURE__ */ new WeakSet();
function fa(n) {
  Mr.add(n);
}
function Sr(n) {
  return n !== void 0 && Mr.has(n);
}
const la = 5e-3, ua = 0.999, zs = 1e-9, ha = (n, t) => {
  const e = Math.atan2(n[0] - t[0], n[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function Xs(n, t) {
  const e = Ge(n, t), s = ha(n, t) - e * 10;
  return s < zs ? [e, (e + 35) % 36] : s > 10 - zs ? [e, (e + 1) % 36] : [e];
}
function Us(n, t) {
  let e = 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s], i = n[(s + 1) % n.length], o = Math.sign(at(r[0], r[1], i[0], i[1], t[0], t[1]));
    if (o === 0) return !1;
    if (e === 0) e = o;
    else if (o !== e) return !1;
  }
  return e !== 0;
}
class Xn {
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
        for (const h of Xs(l, this.centroid.forw))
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
    return e.every((r) => s.has(r)) ? new Xn(t) : null;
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
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(l) < ua) || c.gcp && (u[0] === s.minx || u[0] === s.maxx || u[1] === s.miny || u[1] === s.maxy))
          return;
        c.counted && (r -= u[0], i -= u[1], o--);
      }
      if (c.to) {
        const { forw: f, bakw: u } = c.to;
        if (!Us(this.hull.forw, f) || !Us(this.hull.bakw, u) || c.gcp && !(f[0] > s.minx && f[0] < s.maxx && f[1] > s.miny && f[1] < s.maxy))
          return;
        const l = this.forwDistance(f);
        if (l > 0) {
          for (const d of Xs(f, this.centroid.forw))
            if (!(l < this.binMax[d])) return;
        }
        if (!(this.ringRatio(u) < 1)) return;
        c.counted && (r += f[0], i += f[1], o++);
      }
    }
    if (!(o === 0 || !(Math.hypot(
      r / o - this.mean0[0],
      i / o - this.mean0[1]
    ) <= la * this.diagonal)))
      return { sum: [r, i], count: o };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const da = 1e-6;
function qs(n, t) {
  const e = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1]), s = [];
  for (let r = 0; r < 3; r++) {
    const [i, o, a] = [t[r], t[(r + 1) % 3], t[(r + 2) % 3]];
    ["forw", "bakw"].every(
      (f) => e(i[f], o[f]) <= da * Math.max(e(i[f], a[f]), e(o[f], a[f]))
    ) && s.push(ga(n[r], n[(r + 1) % 3]));
  }
  return s;
}
const ga = (n, t) => n < t ? `${n}:${t}` : `${t}:${n}`, Ys = (n, t, e) => Math.sign(at(n[0], n[1], t[0], t[1], e[0], e[1])), pa = 1024 * 2 ** -51, ma = 1024 * Number.EPSILON;
function wa(n, t) {
  return typeof t != "number" || !Number.isFinite(n) || !Number.isFinite(t) ? !1 : Math.abs(n - t) <= pa + ma * Math.max(Math.abs(n), Math.abs(t));
}
class va {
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
    return this.bandStats === void 0 && (this.bandStats = Xn.of(this)), this.bandStats;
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
        if (!me(s.map((o) => [o[r][0], o[r][1]]))) continue;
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
        wa(a, o[c]) || s++;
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
    const [v, M, E] = w.map(f);
    if (!v || !M || !E) return { reason: "inconsistent" };
    const x = Ys(v[0], M[0], E[0]);
    l += x, u += x * Ys(v[1], M[1], E[1]);
  }
  if ((u < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new en(r, l < 0 ? -1 : 1), h = new va(d, {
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
  const b = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= c ? b.has(v - c) || b.set(v - c, w) : w++;
    if (w !== h.edges.length) return { reason: "inconsistent" };
  }
  o.forEach(([w, v], M) => {
    const E = b.get(M);
    let x;
    if (E !== void 0) {
      const S = h.edges[E];
      x = d.addVertex(
        { kind: "edgeNode", edge: S.id, order: S.nodes.length },
        w,
        v,
        [He(S.id)]
      ), S.nodes.push(x);
    } else
      x = d.addVertex(
        { kind: "supplement", key: `s${h.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${M}`, x);
  });
  for (const w of h.edges) {
    const v = He(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], M) => {
    const E = d.addVertex({ kind: "boundary", order: M }, w, v, [
      te
    ]);
    h.ring.push(E), g.set(`b${M}`, E);
  });
  const _ = new Map(
    (n.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < o.length; w++) {
    if (b.has(w)) continue;
    const v = _.get(w), M = v?.edge.map((E) => g.get(E));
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
  const y = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const M = y(w), E = y(v);
    if (M === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(M, E, Xt);
  }
  const k = [...h.gcps, ...h.nodeOrder()], m = ae(
    k.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(k[w], k[v]) && d.setFlag(k[w], k[v], Pt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: h };
}
const ba = 3, mt = (n) => ({ ok: !1, reason: n }), Er = { overlap: 0, forbidden: 0, polish: 0 }, Ws = (n, t, e) => at(n[0], n[1], t[0], t[1], e[0], e[1]), Qe = (n, t) => n[0] === t[0] && n[1] === t[1];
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
      Ws(s(d), s(h), t) >= 0 || (u = !0, f = n.byEdge.get(ct(d, h)).find((g) => g !== o));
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
      const f = ct(a[c], a[(c + 1) % 3]);
      if (!((n.edgeFlags.get(f) ?? 0) & (Xt | Pt)))
        for (const u of n.byEdge.get(f)) {
          if (r.has(u)) continue;
          const l = n.positive(u);
          if (!l) continue;
          const [d, h, g] = l.map(s);
          we(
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
      if (je(t[0], t[1], e[0], e[1], d[0], d[1], h[0], h[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const u = n.triangles.get(c[f]);
    for (let l = 0; l < 3; l++)
      for (const d of n.byEdge.get(ct(u[l], u[(l + 1) % 3])))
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
  for (let o = 0; o <= ba; o++) {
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
      if (r.triangles.get(v.triangle).some((M) => M !== e.vertex && Qe(r.vertices.get(M).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const M of v.path) o.add(M);
        for (const M of _r(r, e.forw, v.triangle)) o.add(M);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of n.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, M = Gs(r, r.vertices.get(v).forw, e.forw, u);
      if (!M) return mt("pointOutside");
      for (const E of M) o.add(E);
    }
  }
  const l = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const T = [w.start, ...w.nodes, w.end];
      for (let F = 0; F + 1 < T.length; F++) f.push([T[F], T[F + 1]]);
      if (w.nodes.length === 0)
        for (const F of r.byEdge.get(ct(w.start, w.end)) ?? []) o.add(F);
      for (const F of w.nodes) {
        if (n.supplements.some(($) => $.edge.includes(F) || $.anchor === F))
          return mt("unsupported");
        for (const $ of r.byVertex.get(F)) o.add($);
        c.push(F), a.push({ vertex: F, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = i(w.start), M = i(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, x = E ? kr(
      [v.forw, ...m.forwNodes, M.forw],
      [v.bakw, ...m.bakwNodes, M.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      Sr(n) ? "legacy" : "perPoint"
    ).map(([T, F]) => [T, F]) : [];
    if (E && x.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(pt), m.bakwNodes = m.bakwNodes.map(pt), l.push({ spec: m, nodes: x });
    for (const [T, F] of x)
      a.push({ to: { forw: T, bakw: F }, gcp: !1, counted: !0 });
    const S = [v.forw, ...x.map(([T]) => T), M.forw];
    for (let T = 0; T + 1 < S.length; T++) {
      const F = Gs(r, S[T], S[T + 1], u);
      if (!F) return mt("pointOutside");
      for (const $ of F) o.add($);
    }
  }
  if (f.length > 0) {
    const m = new Set(t.map((v) => v.edge)), w = /* @__PURE__ */ new Set();
    for (const v of n.edges) {
      if (m.has(v)) continue;
      const M = [v.start, ...v.nodes, v.end];
      for (let E = 0; E + 1 < M.length; E++) w.add(ct(M[E], M[E + 1]));
    }
    for (let v = f.length - 1; v >= 0; v--)
      w.has(ct(f[v][0], f[v][1])) && f.splice(v, 1);
  }
  const d = sn(n, a, s);
  if (!d) return mt("unsupported");
  const h = c.map((m) => r.vertices.get(m).ref), g = [], p = [], b = [], _ = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of l) {
    const { edge: v } = m, M = He(v.id);
    if (m.fresh)
      for (const S of [v.start, v.end]) {
        const { groups: T } = r.vertices.get(S);
        T.includes(M) || (T.push(M), b.push({ vertex: S, group: M }));
      }
    const E = w.map(
      ([S, T], F) => r.addVertex({ kind: "edgeNode", edge: v.id, order: F }, S, T, [M])
    );
    g.push(...E), _.set(m, E);
    const x = [v.start, ...E, v.end];
    for (let S = 0; S + 1 < x.length; S++)
      p.push([x[S], x[S + 1], Xt]);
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
      for (const [m, w] of f) r.clearFlag(m, w, Xt);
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
      for (const M of [w.start, w.end]) {
        const { groups: E } = r.vertices.get(M), x = E.indexOf(v);
        x !== -1 && E.splice(x, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = _.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return k;
}
function ya(n, t, e, s) {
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
      const [b, _, y] = r.triangles.get(p);
      return r.okNew(b, _, y, h);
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
function xa(n, t, e, s, r, i) {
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
function ka(n, t, e) {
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
function Ma(n, t) {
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
function Sa(n, t, e, s, r = [], i = [], o, a) {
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
function Ea(n, t, e) {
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
function _a(n, t, e, s, r) {
  const i = n.edges.find((o) => o.id === t);
  return i ? on(
    n,
    [{ edge: i, fresh: !1, drop: !1, forwNodes: e, bakwNodes: s }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function Aa(n, t) {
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
  const _ = ((u[0] - h.forw[0]) * (p.forw[1] - h.forw[1]) - (p.forw[0] - h.forw[0]) * (u[1] - h.forw[1])) / b, y = ((g.forw[0] - h.forw[0]) * (u[1] - h.forw[1]) - (u[0] - h.forw[0]) * (g.forw[1] - h.forw[1])) / b, k = {
    forw: u,
    bakw: [
      h.bakw[0] + _ * (g.bakw[0] - h.bakw[0]) + y * (p.bakw[0] - h.bakw[0]),
      h.bakw[1] + _ * (g.bakw[1] - h.bakw[1]) + y * (p.bakw[1] - h.bakw[1])
    ]
  }, m = n.centroid?.forw ?? u, w = {};
  for (const V of ["forw", "bakw"])
    for (const [Y] of ae(a.map((X) => r(X)[V]))) {
      const X = r(a[Y]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = n.gcps.map((V) => r(V).forw[0]), M = n.gcps.map((V) => r(V).forw[1]), E = Math.min(...v), x = Math.max(...v), S = Math.min(...M), T = Math.max(...M), F = {
    convexBuf: w,
    centroid: k,
    allGcps: o.map((V) => ({ forw: r(V).forw, bakw: r(V).bakw })),
    minx: E,
    maxx: x,
    miny: S,
    maxy: T
  }, $ = s ? (V) => lr(V, s) : t === "birdeye" ? fr : cr, A = new Set(n.ring.map((V) => Ge(r(V).forw, m))), O = /* @__PURE__ */ new Set();
  for (let V = 0; V < 36; V++) A.has(V) || O.add(V);
  const I = n.ring.length <= 4 ? { cornersOnly: !0 } : O.size > 0 && n.ring.length < 36 ? { skipBins: O } : void 0, B = I ? [I, void 0] : [void 0], C = ae(o.map((V) => r(V).forw)), D = n.ring.map((V) => r(V).ref), N = x - E, P = T - S;
  let L = "bandFailed";
  for (const V of B) for (const Y of Dn) {
    const X = $(
      {
        ...F,
        ...V ? { ring: V } : {},
        minx: E - Y * N,
        maxx: x + Y * N,
        miny: S - Y * P,
        maxy: T + Y * P
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: G }) => G.every(Number.isFinite)) || !s && (!pe(X.map((G) => G.forw), k.forw, -1) || !pe(X.map((G) => G.bakw), k.bakw, 1)))
      continue;
    const U = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: o, ring: n.ring }, q = wr(U, { vertices: X, hull: C });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      L = "bandFailed";
      continue;
    }
    return n.ring = U.ring, s || (n.centroid = k), n.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: D,
      addedVertices: U.ring,
      margin: Y
    };
  }
  return { ok: !1, reason: L };
}
const Ze = (n, t) => t ? [n[0], -1 * n[1]] : n;
function Ia(n, t, e) {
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
      if (!_e(g))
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
  const { mesh: i } = n, o = [...i.bad].sort((x, S) => x - S), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (x) => JSON.stringify(x), u = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = (x, S) => {
    switch (x.type) {
      case "addPoint":
        return xa(n, x.id, x.forw, Ze(x.bakw, e), x.position, S);
      case "removePoint":
        return ka(n, x.id, S);
      case "movePoint":
        return ya(
          n,
          x.id,
          { forw: x.forw, bakw: x.bakw ? Ze(x.bakw, e) : void 0 },
          S
        );
      case "addEdge":
        return Sa(n, x.id, x.start, x.end, x.forwNodes, x.bakwNodes, x.position, S);
      case "removeEdge":
        return Ea(n, x.id, S);
      case "replaceEdgeNodes":
        return _a(n, x.id, x.forwNodes, x.bakwNodes, S);
    }
  };
  let g = r && s !== void 0, p = !1;
  const b = (x) => {
    for (const S of x.removed)
      c.delete(S) || a.add(S);
    for (const S of x.added) c.add(S);
    for (const S of x.vertices.removed) u.set(f(S), S);
    for (const S of x.vertices.added) l.add(S);
    for (const S of x.vertices.moved) d.add(S);
  };
  for (const x of t) {
    let S = h(x);
    if (!S.ok && S.reason === "unsupported" && s && (n.centroid || n.isWorldFile)) {
      if (x.type === "removePoint")
        for (const T of Ma(n, x.id)) {
          if (!T.ok) return { ok: !1, reason: Ks(T.reason) };
          b(T), p = !0, g = !0;
        }
      S = h(x, { force: !0 }), S.ok && (g = !0);
    }
    if (!S.ok) return { ok: !1, reason: Ks(S.reason) };
    b(S);
  }
  if (g) {
    const x = Aa(n, s.vertexMode);
    if (!x.ok) return { ok: !1, reason: x.reason };
    for (const S of x.removed)
      c.delete(S) || a.add(S);
    for (const S of x.added) c.add(S);
    for (const S of x.removedVertices) u.set(f(S), S);
    for (const S of x.addedVertices) l.add(S);
  }
  const _ = /* @__PURE__ */ new Map(), y = [];
  for (const x of d) {
    const S = i.vertices.get(x);
    S && !l.has(x) && _.set(f(S.ref), { ref: S.ref, forw: S.forw, bakw: S.bakw });
  }
  for (const x of l) {
    const S = i.vertices.get(x);
    if (!S) continue;
    const T = f(S.ref), F = { ref: S.ref, forw: S.forw, bakw: S.bakw };
    u.delete(T) ? _.set(T, F) : y.push(F);
  }
  const k = /* @__PURE__ */ new Set();
  for (const x of u.keys())
    _.has(x) && k.add(x);
  for (const x of k) u.delete(x);
  let m;
  const w = (x) => {
    m = m ? [Math.min(m[0], x[0]), Math.min(m[1], x[1]), Math.max(m[2], x[0]), Math.max(m[3], x[1])] : [x[0], x[1], x[0], x[1]];
  }, v = [];
  for (const x of c) {
    const S = i.triangles.get(x);
    if (!S) continue;
    const T = S.map((F) => {
      const $ = i.vertices.get(F);
      return w($.forw), $.ref;
    });
    v.push({ id: x, vertices: T });
  }
  for (const { forw: x } of _.values()) w(x);
  const M = [...i.bad].sort((x, S) => x - S), E = M.length !== o.length || M.some((x, S) => x !== o[S]);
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
      ..._.size > 0 ? { movedVertices: [..._.values()] } : {},
      ...u.size > 0 ? { removedVertices: [...u.values()] } : {},
      ...y.length > 0 ? { addedVertices: y } : {},
      removedTriangles: [...a],
      addedTriangles: v,
      ...E ? { badTriangles: M } : {},
      ...m ? { dirtyBounds: m } : {}
    }
  };
}
const Js = 2.00704, Qs = 3.00001, Ta = 12, Na = 4, Zs = 1, tr = 4, Oa = 8, Fa = 24;
function Ba(n) {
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
const er = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Ra = 32, nr = 1e-6, Ca = 24;
class rt extends qn {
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
    const s = this.yaxisMode === rt.YAXIS_FOLLOW, r = Ia(this.currentInputs(), t, s);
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
    o.push(t[0]), this.boundsPolygon = ge([o]), this.xy = [e, r], this.wh = [s - e, i - r], this.vertexMode = rt.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
      const [_, y] = this.points[b];
      return g[0] === _[0] && g[1] === _[1] && p[0] === y[0] && (r ? -1 * p[1] : p[1]) === y[1];
    })) || e?.edges && JSON.stringify(Yn(e.edges)) !== JSON.stringify(this.edges ?? []))
      return s("inputMismatch");
    const i = this.edgeNodes ?? [], o = (h) => {
      const g = h.edgeNodes;
      return g.length + this.supplementRecords.length === i.length && g.every((b, _) => b.every((y, k) => y[0] === i[_][k][0] && y[1] === i[_][k][1])) ? h.edges : void 0;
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
    return u.verticesParamsMismatch(d) > 0 ? s("verticesParams") : u.worldFileMismatches() > 0 ? s("inconsistent") : (u.markLegacyNeedles(), this.mesh = u, this.meshFailure = void 0, c && fa(u), { ok: !0 });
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
      e.sweepKinks += Ye(f, 1).length;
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
      return Ye(r, t);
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
      (m) => ge([[...m.paper, m.paper[0]]], {
        a: { geom: m.geo[0], index: m.ids[0] },
        b: { geom: m.geo[1], index: m.ids[1] },
        c: { geom: m.geo[2], index: m.ids[2] }
      })
    ), g = this.tins.bakw?.features ?? s.map((m) => le(m));
    this.tins = {
      forw: bt([...s.filter(l), ...h]),
      bakw: bt([...g.filter(l), ...h.map((m) => le(m))])
    };
    const p = [], b = [], _ = [];
    this.edgeNodes ??= [];
    for (const { id: m, paper: w, geo: v, edge: M, anchor: E } of f.added) {
      const x = zt(w, v, m);
      p.push(x), b.push(Qt(x)), _.push({ node: this.edgeNodes.length, kind: "collapsedTriangle", edge: M, anchor: E }), this.edgeNodes.push([w, v]);
    }
    const y = (m) => String(m.properties.target.index).startsWith("b"), k = (m, w) => {
      const v = m.findIndex(y), M = v < 0 ? m.length : v;
      return bt([...m.slice(0, M), ...w, ...m.slice(M)]);
    };
    this.pointsSet = {
      forw: k(this.pointsSet.forw.features, p),
      bakw: k(this.pointsSet.bakw.features, b),
      edges: this.pointsSet.edges
    }, this.supplementRecords = [...this.supplementRecords, ..._], this.addIndexedTin();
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
      Pa(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], u = zt(c, f, a);
      e.forw.push(u), e.bakw.push(Qt(u));
    }
    const s = [], r = [];
    let i = 0;
    const o = this.edges ?? [];
    for (let a = 0; a < o.length; a++)
      La(o[a][2], this.points.length, a), Da(o[a], a);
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
    const e = zo(t.mesh, me);
    if (!e) return !1;
    const s = this.captureBuild(), r = Ne(mr(t, e.triangles));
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
        const L = this.boundsPolygon;
        if (!L) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (Y) => mn(Y[0], L)
        )) throw "SOME POINTS OUTSIDE";
      }
      i = this.generatePointsSet(), { minx: o, maxx: a, miny: c, maxy: f } = this.computeGcpBbox();
    } else {
      const L = this.validateAndPrepareInputs();
      i = L.pointsSet, o = L.minx, a = L.maxx, c = L.miny, f = L.maxy;
    }
    const u = {
      forw: bt([...i.forw]),
      bakw: bt([...i.bakw])
    }, l = $e(
      u.forw,
      i.edges,
      "target"
    ), d = $e(
      u.bakw,
      i.edges,
      "target"
    );
    if (l.features.length === 0 || d.features.length === 0)
      throw "TOO LINEAR1";
    const h = { forw: l, bakw: d }, g = si(u.forw), p = fs(u.forw);
    if (!p) throw "TOO LINEAR2";
    const b = {}, _ = p.geometry.coordinates[0];
    let y;
    try {
      y = _.map((L) => ({
        forw: L,
        bakw: cn(oe(L), l)
      })), y.forEach((L) => {
        b[`${L.forw[0]}:${L.forw[1]}`] = L;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const k = fs(u.bakw);
    if (!k) throw "TOO LINEAR2";
    const m = k.geometry.coordinates[0];
    try {
      y = m.map((L) => ({
        bakw: L,
        forw: cn(oe(L), d)
      })), y.forEach((L) => {
        b[`${L.forw[0]}:${L.forw[1]}`] = L;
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
    const M = [
      ...this.points.map((L) => ({ forw: L[0], bakw: L[1] })),
      ...(this.edgeNodes ?? []).map((L) => ({ forw: L[0], bakw: L[1] }))
    ], E = {
      convexBuf: b,
      centroid: w,
      allGcps: M,
      minx: o,
      maxx: a,
      miny: c,
      maxy: f,
      ...this.ringClearance ? { clearance: !0 } : {}
    }, x = e === rt.MODE_STRICT || e === rt.MODE_AUTO, S = (L, V, Y) => {
      if (!x || this.isStrict() || !L.boundary) return { result: L };
      const X = () => ({
        build: this.captureBuild(),
        raw: [i.forw.slice(), i.bakw.slice()],
        gcps: M.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), U = (R) => {
        i.forw.splice(0, i.forw.length, ...R.raw[0]), i.bakw.splice(0, i.bakw.length, ...R.raw[1]), M.splice(0, M.length, ...R.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...R.edgeNodes), this.restoreBuild(R.build), this.supplementRecords = R.supplementRecords, this.lastSupplementDiagnostics = R.supplementDiagnostics;
      }, q = X(), G = this.attemptTotal, H = () => this.attemptTotal - G, Q = (R, z) => {
        const j = z.map(([nt]) => nt), st = z.map(([, nt]) => nt);
        return (R[0] === Math.min(...j) || R[0] === Math.max(...j)) && (R[1] === Math.min(...st) || R[1] === Math.max(...st));
      }, Z = (R) => {
        i.forw.splice(0, i.forw.length, ...q.raw[0]), i.bakw.splice(0, i.bakw.length, ...q.raw[1]), M.splice(0, M.length, ...q.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...q.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const z = Y(R);
        return { built: z, strict: z.boundary !== void 0 && this.isStrict() };
      }, K = /* @__PURE__ */ new Set(), J = L.boundary.vertices.map(({ forw: R }) => R), ot = new Set(
        J.filter((R) => !Q(R, J)).map((R) => Ge(R, w.forw))
      );
      try {
        let R = L;
        for (let z = 0; z < Na && !(H() + V >= tr * V); z++) {
          const j = R.boundary.vertices.map(({ forw: ft }) => ft), st = K.size;
          for (const ft of Vi(this.tins.forw)) {
            if (Q(ft, j)) continue;
            const Tt = Ge(ft, w.forw);
            for (let Nt = -Zs; Nt <= Zs; Nt++) K.add((Tt + Nt + 36) % 36);
          }
          if (K.size === st || K.size >= Fa) break;
          const nt = Z({ skipBins: new Set(K) });
          if (!nt.built.boundary)
            return U(q), { result: L };
          if (nt.strict) {
            let ft = { result: nt.built, state: X() };
            for (const Tt of Ba(K)) {
              if (!Tt.some((jt) => ot.has(jt))) continue;
              if (H() >= Oa * V) break;
              const Nt = new Set([...K].filter((jt) => !Tt.includes(jt))), Dt = Z({ skipBins: Nt });
              if (Dt.strict) {
                for (const jt of Tt) K.delete(jt);
                ft = { result: Dt.built, state: X() };
              }
            }
            return U(ft.state), { result: ft.result, kind: "thinned" };
          }
          R = nt.built;
        }
        if (H() < tr * V) {
          const z = Z({ cornersOnly: !0 });
          if (z.strict) return { result: z.built, kind: "corners" };
        }
      } catch {
      }
      return U(q), { result: L };
    }, T = this.incrementalRebuild && !this.localRebuildDisabled && x, F = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? F : void 0;
    let $;
    const A = i.forw.length, O = (L, V, Y, X, U) => {
      const q = L ? { ...E, ring: L } : E, G = a - o, H = f - c, Q = ae(i.forw.map(({ geometry: j }) => j.coordinates)), Z = Q.filter((j) => !V.has(xe(j))), K = i.forw.slice(A).map((j) => ({
        index: j.properties.target.index,
        forw: j.geometry.coordinates,
        bakw: j.properties.target.geom
      }));
      let J;
      for (const j of Dn) {
        const st = Y.get(j) ?? { forwReuse: {} };
        Y.set(j, st);
        const nt = st.vertices ?? (st.vertices = X({
          ...q,
          minx: o - j * G,
          maxx: a + j * G,
          miny: c - j * H,
          maxy: f + j * H
        }, !0));
        if (U) {
          if (nt.length < 4 || !nt.every(({ bakw: Dt }) => Dt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !pe(nt.map((Dt) => Dt.forw), w.forw, -1) || !pe(nt.map((Dt) => Dt.bakw), w.bakw, 1)
        ) continue;
        const ft = Ro($), Tt = wr(ft, { vertices: nt, addPoints: K, hull: Z, forwOnly: !0 });
        if (!Tt.ok) continue;
        ft.mesh.repairBad(), ft.mesh.bad.size > 0 && ft.mesh.bad.size <= Ra && ft.mesh.healBad();
        const Nt = Po(ft);
        if (!(U && Nt > 0) && ((!J || Nt < J.flips) && (J = { build: ft, vertices: nt, margin: j, flips: Nt, applied: Tt.applied }), Nt === 0))
          break;
      }
      if (!J) return;
      const ot = {
        forw: J.vertices.map(({ forw: j, bakw: st }, nt) => zt(j, st, `b${nt}`)),
        bakw: []
      };
      ot.bakw = ot.forw.map(Qt), this.pointsSet = {
        forw: bt([...i.forw, ...ot.forw]),
        bakw: bt([...i.bakw, ...ot.bakw]),
        edges: i.edges
      };
      const R = Ne(Co(J.build));
      this.tins = { forw: R }, this.localTins.add(this.tins), this.strict_status = J.build.mesh.isStrict() ? rt.STATUS_STRICT : rt.STATUS_ERROR, delete this.kinks;
      const { mesh: z } = J.build;
      return {
        boundary: {
          vertices: J.vertices,
          forw: R,
          bakw: R,
          diagnostics: {
            margin: J.margin,
            boundaryTriangleFlips: J.flips,
            remainingForbiddenTriangles: z.forbiddenBoundary + z.forbiddenEdge
          },
          hasMapBoundary: !0,
          hasBoundary: !0,
          forwHull: { all: Q, applied: J.applied }
        },
        verticesList: ot
      };
    }, I = (L) => {
      if (!this.localTins.has(this.tins) || (F.adoptedLocal = !0, this.tins.bakw = bt(this.tins.forw.features.map((X) => le(X))), this.tins.forw.features.every((X) => {
        const { a: U, b: q, c: G } = X.properties, [H, Q, Z] = X.geometry.coordinates[0];
        return Math.sign(at(H[0], H[1], Q[0], Q[1], Z[0], Z[1])) * Math.sign(at(U.geom[0], U.geom[1], q.geom[0], q.geom[1], G.geom[0], G.geom[1])) === L;
      }) && ["forw", "bakw"].every(
        (X) => Ye(
          this.tins[X].features.map((U) => U.geometry.coordinates[0]),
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
    }, B = (L, V) => {
      if (this.isStrict()) return L;
      const Y = this.captureBuild(), X = performance.now(), U = V();
      return F.localMs += performance.now() - X, U && F.localAttempts++, U && this.isStrict() ? U : (this.restoreBuild(Y), L);
    };
    if (r) {
      this.stateTriangle = void 0;
      const L = this.yaxisMode === rt.YAXIS_FOLLOW, V = L ? 1 : -1, Y = (K) => {
        const [J, ot] = sr(r, K);
        return [J, L ? -ot : ot];
      }, X = (K) => lr(K, Y), U = (K) => this.buildWithSupplements(e, i, M, h, (J, ot, R) => (z) => {
        if ($) {
          const nt = performance.now(), ft = O(K, z, J, X, !0);
          if (F.localMs += performance.now() - nt, ft)
            return F.localAttempts++, { boundary: ft.boundary };
          F.localFailures++;
        }
        F.fullAttempts++;
        const j = $ !== void 0, st = { boundary: ms(
          K ? { ...E, ring: K } : E,
          X,
          i,
          this.points.length,
          {
            orientation: V,
            accept: (nt) => nt.hasMapBoundary ? (T && !$ && !K && !R && z.size === 0 && i.forw.length === A && nt.hasBoundary && ($ = Mn(
              [...i.forw, ...nt.vertices.map(({ forw: ft, bakw: Tt }, Nt) => zt(ft, Tt, `b${Nt}`))],
              nt.forw,
              i.edges,
              this.points.length,
              V
            )), this.buildTin(i, nt.vertices, ot, nt, z.size > 0, R), (this.strict_status !== rt.STATUS_LOOSE || nt.hasBoundary) && We(this.tins.forw, V) === 0 && We(this.tins.bakw, V) === 0) : !1
          },
          z,
          J
        ) };
        return j || !$ || !st.boundary ? st : B(st, () => {
          const nt = O(K, z, J, X, !0);
          return nt && { boundary: nt.boundary };
        });
      }), q = this.attemptTotal, G = U(), H = this.attemptTotal - q, { result: { boundary: Q }, kind: Z } = S(G, H, U);
      if ($ = void 0, Q) {
        if (!I(V)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: r,
          vertices_points: Q.vertices.map(({ forw: z, bakw: j }) => [z, j])
        };
        const { centroid: K, xy: J, wh: ot, kinks: R } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: K, xy: J, wh: ot, kinks: R }), this.lastBoundaryDiagnostics = {
          ...Q.diagnostics,
          ...Z ? { ringRescue: Z } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const C = this.vertexMode === rt.VERTEX_BIRDEYE ? fr : cr;
    let D, N, P;
    if (s) {
      const L = (U) => this.buildWithSupplements(e, i, M, h, (q, G, H) => (Q) => {
        if ($) {
          const R = performance.now(), z = O(U, Q, q, C, !1);
          if (F.localMs += performance.now() - R, z)
            return F.localAttempts++, z;
          F.localFailures++;
        }
        F.fullAttempts++;
        const Z = U ? { ...E, ring: U } : E, K = ms(
          Z,
          C,
          i,
          this.points.length,
          void 0,
          Q,
          q
        ), J = $ !== void 0;
        T && !$ && !U && !H && Q.size === 0 && i.forw.length === A && K?.hasBoundary && ($ = Mn(
          [...i.forw, ...K.vertices.map(({ forw: R, bakw: z }, j) => zt(R, z, `b${j}`))],
          K.forw,
          i.edges,
          this.points.length,
          -1
        ));
        const ot = {
          boundary: K,
          verticesList: this.buildTin(
            i,
            K?.vertices ?? C(Z, !1),
            G,
            K,
            Q.size > 0,
            H
          )
        };
        return J || !$ ? ot : B(ot, () => O(U, Q, q, C, !1));
      }), V = this.attemptTotal, Y = L(), X = S(Y, this.attemptTotal - V, L);
      if ({ boundary: D, verticesList: N } = X.result, P = X.kind, !I(-1)) return;
    } else
      N = this.buildTin(
        i,
        C(E, !1),
        e,
        void 0
      );
    this.vertices_params = {
      forw: gs(N.forw, this.centroid.forw),
      bakw: gs(N.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = D && P ? { ...D.diagnostics, ringRescue: P } : D?.diagnostics, r && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    const a = (M, E, x) => {
      const S = i(M, E, x);
      return (T) => (o++, this.attemptTotal++, S(T));
    }, c = (M) => this.buildWithHull(M, a(/* @__PURE__ */ new Map(), M, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm) return c(t);
    if (t === rt.MODE_LOOSE)
      return this.buildLooseWithSupplements(e, s, r, () => c(t));
    const f = t, u = c(f), l = o;
    let d = 0;
    if (!u.boundary || this.strict_status !== rt.STATUS_STRICT) return u;
    const h = Sn(this.tins.forw, this.pointsSet.forw.features, u.boundary.forwHull.all);
    if (h.dropped.length === 0) return u;
    const g = this.edgeNodes.length, p = e.forw.length, b = s.length;
    let _ = [], y;
    const k = (M, E) => M.length === E.length && M.every((x, S) => x.every((T, F) => T[0] === E[S][F][0] && T[1] === E[S][F][1])), m = (M) => {
      this.placeSupplements(e, s, { raw: p, gcps: b, edgeNodes: g }, M), _ = M;
    }, v = Ko({
      edgeBase: g,
      baseCost: l,
      buildCost: () => d,
      snapshot: () => ({ pairs: _, state: this.captureBuild() }),
      restore: ({ pairs: M, state: E }) => {
        m(M), this.restoreBuild(E);
      },
      measure: (M) => {
        m(M);
        const E = this.captureBuild();
        try {
          const x = /* @__PURE__ */ new Map();
          y = { pairs: M, cache: x };
          const { boundary: S } = i(x, rt.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return S ? Sn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(E);
        }
      },
      build: (M, E) => {
        m(M);
        const x = y && k(y.pairs, M) ? y.cache : /* @__PURE__ */ new Map(), S = o;
        let T;
        const F = /* @__PURE__ */ new Set();
        try {
          T = this.buildWithHull(
            f,
            ($) => {
              if (o - S >= E) throw er;
              return a(x, f, !1)($);
            },
            ($, A) => {
              for (const O of $)
                for (const I of O) {
                  const B = A[I];
                  if (typeof B != "string" || !B.startsWith("e")) continue;
                  const C = Number(B.slice(1));
                  C >= g && F.add(C);
                }
            }
          );
        } catch ($) {
          if ($ !== er) throw $;
          return d += o - S, { culprits: [...F] };
        }
        return d += o - S, !T.boundary || this.strict_status !== rt.STATUS_STRICT ? { culprits: [...F] } : {
          result: T,
          analysis: Sn(this.tins.forw, this.pointsSet.forw.features, T.boundary.forwHull.all)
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
    const i = { raw: t.forw.length, gcps: e.length, edgeNodes: this.edgeNodes.length }, o = Jo(s.forw, t.forw, t.edges, i.edgeNodes);
    if (o.pairs.length === 0) return r();
    this.placeSupplements(t, e, i, o.pairs);
    try {
      const a = r();
      if (a.boundary) {
        const c = En(this.tins.forw);
        if (c <= o.flips && c + En(this.tins.bakw) <= o.flips + En(s.bakw))
          return this.supplementRecords = o.records, a;
      }
    } catch {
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
    const o = (b) => [...b].sort().join(","), a = (b, _ = !1) => {
      const y = o(b), k = r.get(y);
      if (k) return k;
      const m = e(b), w = {
        value: m,
        strict: m.boundary !== void 0 && this.strict_status === rt.STATUS_STRICT
      };
      return (w.strict || _) && (w.state = this.captureBuild()), r.set(y, w), i = w, w;
    }, c = (b) => (i !== b && this.restoreBuild(b.state), i = b, b.value), f = a(/* @__PURE__ */ new Set(), !0);
    if (!(t === rt.MODE_STRICT || t === rt.MODE_AUTO) || !f.value.boundary || f.strict) return f.value;
    const l = new Set(f.value.boundary.forwHull.all.map(xe)), d = () => this.pointsSet.forw.features.map(
      (b) => b.properties.target.index
    ), h = /* @__PURE__ */ new Set();
    let g = f, p;
    for (let b = 0; b < Ta; b++) {
      const _ = No(
        this.tins.forw,
        g.value.boundary.forwHull.applied,
        d()
      ).filter((y) => !h.has(xe(y)));
      if (b === 0 && s?.(_, d()), _.length === 0) break;
      for (const y of _) h.add(xe(y));
      if (g = a(h), !g.value.boundary) break;
      if (g.strict) {
        p = g;
        break;
      }
    }
    if (p) {
      let b = p;
      for (const _ of [...h].slice(0, Ca)) {
        const y = new Set(h);
        y.delete(_);
        const k = a(y);
        k.strict && (h.delete(_), b = k);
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
      forw: Ne(
        r?.forw ?? $e(this.pointsSet.forw, t.edges, "target")
      )
    }, (s === rt.MODE_STRICT || s === rt.MODE_AUTO) && (o ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      s === rt.MODE_AUTO || i ? 1 : xs
    )), (s === rt.MODE_LOOSE || s === rt.MODE_AUTO && this.strict_status === rt.STATUS_ERROR) && (this.tins.bakw = Ne(
      r?.bakw ?? $e(this.pointsSet.bakw, t.edges, "target")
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
function Pa(n, t) {
  if (!Array.isArray(n) || !_e(n[0]) || !_e(n[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Cn}`
    );
}
function Da(n, t) {
  const [e, s] = n;
  for (const i of [e, s])
    if (!Array.isArray(i) || !i.every(_e))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Cn}`
      );
  const r = Pn(e.length, s.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function La(n, t, e) {
  const s = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(n) || !s(n[0]) || !s(n[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(n)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  te as BOUNDARY_GROUP,
  Pt as EDGE_HULL,
  Os as EDGE_PROTECT,
  Xt as EDGE_REQUIRED,
  en as IncrementalMesh,
  hs as MAX_ABS_COORDINATE,
  ds as MAX_EDGE_BENDS,
  va as MeshModel,
  rt as Tin,
  $e as constrainedTin,
  Qt as counterPoint,
  zt as createPoint,
  rt as default,
  Va as findIntersections,
  Js as format_version,
  Sa as insertEdge,
  xa as insertPoint,
  dr as insertSearchIndex,
  js as meshFromCompiled,
  ya as movePoint,
  Ea as removeEdge,
  ka as removePoint,
  _a as replaceEdgeNodes,
  gs as vertexCalc
};

import { counterTri as wn, worldFileToCrs as $s, Transform as Fn, validateWorldFile as lr, normalizeEdges as On, transformArr as tn, rotateVerticesTriangle as en } from "@maplat/transform";
function me(s, t, e = {}) {
  const n = { type: "Feature" };
  return (e.id === 0 || e.id) && (n.id = e.id), e.bbox && (n.bbox = e.bbox), n.properties = t || {}, n.geometry = s, n;
}
function ne(s, t, e = {}) {
  if (!s)
    throw new Error("coordinates is required");
  if (!Array.isArray(s))
    throw new Error("coordinates must be an Array");
  if (s.length < 2)
    throw new Error("coordinates must be at least 2 numbers long");
  if (!Rn(s[0]) || !Rn(s[1]))
    throw new Error("coordinates must contain numbers");
  return me({
    type: "Point",
    coordinates: s
  }, t, e);
}
function ye(s, t, e = {}) {
  for (const r of s) {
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
  return me({
    type: "Polygon",
    coordinates: s
  }, t, e);
}
function Bn(s, t, e = {}) {
  if (s.length < 2)
    throw new Error("coordinates must be an array of two or more positions");
  return me({
    type: "LineString",
    coordinates: s
  }, t, e);
}
function xt(s, t = {}) {
  const e = { type: "FeatureCollection" };
  return t.id && (e.id = t.id), t.bbox && (e.bbox = t.bbox), e.features = s, e;
}
function Rn(s) {
  return !isNaN(s) && s !== null && !Array.isArray(s);
}
function hr(s) {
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
function ur(s) {
  return s.type === "Feature" ? s.geometry : s;
}
function kn(s, t, e) {
  if (s !== null)
    for (var n, r, o, i, a, c, f, l = 0, h = 0, d, u = s.type, g = u === "FeatureCollection", p = u === "Feature", x = g ? s.features.length : 1, S = 0; S < x; S++) {
      f = g ? (
        // @ts-expect-error: Known type conflict
        s.features[S].geometry
      ) : p ? (
        // @ts-expect-error: Known type conflict
        s.geometry
      ) : s, d = f ? f.type === "GeometryCollection" : !1, a = d ? f.geometries.length : 1;
      for (var b = 0; b < a; b++) {
        var y = 0, m = 0;
        if (i = d ? f.geometries[b] : f, i !== null) {
          c = i.coordinates;
          var w = i.type;
          switch (l = e && (w === "Polygon" || w === "MultiPolygon") ? 1 : 0, w) {
            case null:
              break;
            case "Point":
              if (
                // @ts-expect-error: Known type conflict
                t(
                  c,
                  h,
                  S,
                  y,
                  m
                ) === !1
              )
                return !1;
              h++, y++;
              break;
            case "LineString":
            case "MultiPoint":
              for (n = 0; n < c.length; n++) {
                if (
                  // @ts-expect-error: Known type conflict
                  t(
                    c[n],
                    h,
                    S,
                    y,
                    m
                  ) === !1
                )
                  return !1;
                h++, w === "MultiPoint" && y++;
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
                      h,
                      S,
                      y,
                      m
                    ) === !1
                  )
                    return !1;
                  h++;
                }
                w === "MultiLineString" && y++, w === "Polygon" && m++;
              }
              w === "Polygon" && y++;
              break;
            case "MultiPolygon":
              for (n = 0; n < c.length; n++) {
                for (m = 0, r = 0; r < c[n].length; r++) {
                  for (o = 0; o < c[n][r].length - l; o++) {
                    if (
                      // @ts-expect-error: Known type conflict
                      t(
                        c[n][r][o],
                        h,
                        S,
                        y,
                        m
                      ) === !1
                    )
                      return !1;
                    h++;
                  }
                  m++;
                }
                y++;
              }
              break;
            case "GeometryCollection":
              for (n = 0; n < i.geometries.length; n++)
                if (
                  // @ts-expect-error: Known type conflict
                  kn(i.geometries[n], t, e) === !1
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
const Mt = 11102230246251565e-32, Z = 134217729, Xs = (3 + 8 * Mt) * Mt;
function bt(s, t, e, n, r) {
  let o, i, a, c, f = t[0], l = n[0], h = 0, d = 0;
  l > f == l > -f ? (o = f, f = t[++h]) : (o = l, l = n[++d]);
  let u = 0;
  if (h < s && d < e)
    for (l > f == l > -f ? (i = f + o, a = o - (i - f), f = t[++h]) : (i = l + o, a = o - (i - l), l = n[++d]), o = i, a !== 0 && (r[u++] = a); h < s && d < e; )
      l > f == l > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h]) : (i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d]), o = i, a !== 0 && (r[u++] = a);
  for (; h < s; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h], o = i, a !== 0 && (r[u++] = a);
  for (; d < e; )
    i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d], o = i, a !== 0 && (r[u++] = a);
  return (o !== 0 || u === 0) && (r[u++] = o), u;
}
function Ot(s, t, e, n, r, o, i, a) {
  return bt(bt(s, t, e, n, i), i, r, o, a);
}
function G(s, t, e, n) {
  let r, o, i, a, c, f, l, h, d, u, g;
  l = Z * e, u = l - (l - e), g = e - u;
  let p = t[0];
  r = p * e, l = Z * p, h = l - (l - p), d = p - h, i = d * g - (r - h * u - d * u - h * g);
  let x = 0;
  i !== 0 && (n[x++] = i);
  for (let S = 1; S < s; S++)
    p = t[S], a = p * e, l = Z * p, h = l - (l - p), d = p - h, c = d * g - (a - h * u - d * u - h * g), o = r + c, f = o - r, i = r - (o - f) + (c - f), i !== 0 && (n[x++] = i), r = a + o, i = o - (r - a), i !== 0 && (n[x++] = i);
  return (r !== 0 || x === 0) && (n[x++] = r), x;
}
function zs(s, t) {
  let e = t[0];
  for (let n = 1; n < s; n++) e += t[n];
  return e;
}
function ft(s) {
  return new Float64Array(s);
}
const dr = (3 + 16 * Mt) * Mt, gr = (2 + 12 * Mt) * Mt, pr = (9 + 64 * Mt) * Mt * Mt, re = ft(4), Pn = ft(8), Dn = ft(12), Cn = ft(16), St = ft(4);
function mr(s, t, e, n, r, o, i) {
  let a, c, f, l, h, d, u, g, p, x, S, b, y, m, w, v, M, E;
  const k = s - r, A = e - r, T = t - o, R = n - o;
  m = k * R, d = Z * k, u = d - (d - k), g = k - u, d = Z * R, p = d - (d - R), x = R - p, w = g * x - (m - u * p - g * p - u * x), v = T * A, d = Z * T, u = d - (d - T), g = T - u, d = Z * A, p = d - (d - A), x = A - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, re[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, re[1] = y - (S + h) + (h - v), E = b + S, h = E - b, re[2] = b - (E - h) + (S - h), re[3] = E;
  let z = zs(4, re), I = gr * i;
  if (z >= I || -z >= I || (h = s - k, a = s - (k + h) + (h - r), h = e - A, f = e - (A + h) + (h - r), h = t - T, c = t - (T + h) + (h - o), h = n - R, l = n - (R + h) + (h - o), a === 0 && c === 0 && f === 0 && l === 0) || (I = pr * i + Xs * Math.abs(z), z += k * l + R * a - (T * f + A * c), z >= I || -z >= I)) return z;
  m = a * R, d = Z * a, u = d - (d - a), g = a - u, d = Z * R, p = d - (d - R), x = R - p, w = g * x - (m - u * p - g * p - u * x), v = c * A, d = Z * c, u = d - (d - c), g = c - u, d = Z * A, p = d - (d - A), x = A - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, St[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, St[1] = y - (S + h) + (h - v), E = b + S, h = E - b, St[2] = b - (E - h) + (S - h), St[3] = E;
  const F = bt(4, re, 4, St, Pn);
  m = k * l, d = Z * k, u = d - (d - k), g = k - u, d = Z * l, p = d - (d - l), x = l - p, w = g * x - (m - u * p - g * p - u * x), v = T * f, d = Z * T, u = d - (d - T), g = T - u, d = Z * f, p = d - (d - f), x = f - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, St[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, St[1] = y - (S + h) + (h - v), E = b + S, h = E - b, St[2] = b - (E - h) + (S - h), St[3] = E;
  const N = bt(F, Pn, 4, St, Dn);
  m = a * l, d = Z * a, u = d - (d - a), g = a - u, d = Z * l, p = d - (d - l), x = l - p, w = g * x - (m - u * p - g * p - u * x), v = c * f, d = Z * c, u = d - (d - c), g = c - u, d = Z * f, p = d - (d - f), x = f - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, St[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, St[1] = y - (S + h) + (h - v), E = b + S, h = E - b, St[2] = b - (E - h) + (S - h), St[3] = E;
  const B = bt(N, Dn, 4, St, Cn);
  return Cn[B - 1];
}
function ct(s, t, e, n, r, o) {
  const i = (t - o) * (e - r), a = (s - r) * (n - o), c = i - a, f = Math.abs(i + a);
  return Math.abs(c) >= dr * f ? c : -mr(s, t, e, n, r, o, f);
}
const wr = (10 + 96 * Mt) * Mt, vr = (4 + 48 * Mt) * Mt, br = (44 + 576 * Mt) * Mt * Mt, qt = ft(4), Yt = ft(4), jt = ft(4), Pt = ft(4), Dt = ft(4), Ct = ft(4), Et = ft(4), _t = ft(4), nn = ft(8), sn = ft(8), rn = ft(8), on = ft(8), an = ft(8), cn = ft(8), ke = ft(8), Me = ft(8), Se = ft(8), Ht = ft(4), Jt = ft(4), Qt = ft(4), et = ft(8), st = ft(16), ht = ft(16), ut = ft(16), lt = ft(32), Gt = ft(32), wt = ft(48), Nt = ft(64);
let ae = ft(1152), fn = ft(1152);
function vt(s, t, e) {
  s = bt(s, ae, t, e, fn);
  const n = ae;
  return ae = fn, fn = n, s;
}
function yr(s, t, e, n, r, o, i, a, c) {
  let f, l, h, d, u, g, p, x, S, b, y, m, w, v, M, E, k, A, T, R, z, I, F, N, B, C, P, _, O, L, V, U, X, Y, q;
  const H = s - i, W = e - i, J = r - i, tt = t - a, K = n - a, Q = o - a;
  V = W * Q, F = Z * W, N = F - (F - W), B = W - N, F = Z * Q, C = F - (F - Q), P = Q - C, U = B * P - (V - N * C - B * C - N * P), X = J * K, F = Z * J, N = F - (F - J), B = J - N, F = Z * K, C = F - (F - K), P = K - C, Y = B * P - (X - N * C - B * C - N * P), _ = U - Y, I = U - _, qt[0] = U - (_ + I) + (I - Y), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L - X, I = L - _, qt[1] = L - (_ + I) + (I - X), q = O + _, I = q - O, qt[2] = O - (q - I) + (_ - I), qt[3] = q, V = J * tt, F = Z * J, N = F - (F - J), B = J - N, F = Z * tt, C = F - (F - tt), P = tt - C, U = B * P - (V - N * C - B * C - N * P), X = H * Q, F = Z * H, N = F - (F - H), B = H - N, F = Z * Q, C = F - (F - Q), P = Q - C, Y = B * P - (X - N * C - B * C - N * P), _ = U - Y, I = U - _, Yt[0] = U - (_ + I) + (I - Y), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L - X, I = L - _, Yt[1] = L - (_ + I) + (I - X), q = O + _, I = q - O, Yt[2] = O - (q - I) + (_ - I), Yt[3] = q, V = H * K, F = Z * H, N = F - (F - H), B = H - N, F = Z * K, C = F - (F - K), P = K - C, U = B * P - (V - N * C - B * C - N * P), X = W * tt, F = Z * W, N = F - (F - W), B = W - N, F = Z * tt, C = F - (F - tt), P = tt - C, Y = B * P - (X - N * C - B * C - N * P), _ = U - Y, I = U - _, jt[0] = U - (_ + I) + (I - Y), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L - X, I = L - _, jt[1] = L - (_ + I) + (I - X), q = O + _, I = q - O, jt[2] = O - (q - I) + (_ - I), jt[3] = q, f = bt(
    bt(
      bt(
        G(G(4, qt, H, et), et, H, st),
        st,
        G(G(4, qt, tt, et), et, tt, ht),
        ht,
        lt
      ),
      lt,
      bt(
        G(G(4, Yt, W, et), et, W, st),
        st,
        G(G(4, Yt, K, et), et, K, ht),
        ht,
        Gt
      ),
      Gt,
      Nt
    ),
    Nt,
    bt(
      G(G(4, jt, J, et), et, J, st),
      st,
      G(G(4, jt, Q, et), et, Q, ht),
      ht,
      lt
    ),
    lt,
    ae
  );
  let nt = zs(f, ae), D = vr * c;
  if (nt >= D || -nt >= D || (I = s - H, l = s - (H + I) + (I - i), I = t - tt, u = t - (tt + I) + (I - a), I = e - W, h = e - (W + I) + (I - i), I = n - K, g = n - (K + I) + (I - a), I = r - J, d = r - (J + I) + (I - i), I = o - Q, p = o - (Q + I) + (I - a), l === 0 && h === 0 && d === 0 && u === 0 && g === 0 && p === 0) || (D = br * c + Xs * Math.abs(nt), nt += (H * H + tt * tt) * (W * p + Q * h - (K * d + J * g)) + 2 * (H * l + tt * u) * (W * Q - K * J) + ((W * W + K * K) * (J * u + tt * d - (Q * l + H * p)) + 2 * (W * h + K * g) * (J * tt - Q * H)) + ((J * J + Q * Q) * (H * g + K * l - (tt * h + W * u)) + 2 * (J * d + Q * p) * (H * K - tt * W)), nt >= D || -nt >= D))
    return nt;
  if ((h !== 0 || g !== 0 || d !== 0 || p !== 0) && (V = H * H, F = Z * H, N = F - (F - H), B = H - N, U = B * B - (V - N * N - (N + N) * B), X = tt * tt, F = Z * tt, N = F - (F - tt), B = tt - N, Y = B * B - (X - N * N - (N + N) * B), _ = U + Y, I = _ - U, Pt[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, Pt[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, Pt[2] = O - (q - I) + (_ - I), Pt[3] = q), (d !== 0 || p !== 0 || l !== 0 || u !== 0) && (V = W * W, F = Z * W, N = F - (F - W), B = W - N, U = B * B - (V - N * N - (N + N) * B), X = K * K, F = Z * K, N = F - (F - K), B = K - N, Y = B * B - (X - N * N - (N + N) * B), _ = U + Y, I = _ - U, Dt[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, Dt[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, Dt[2] = O - (q - I) + (_ - I), Dt[3] = q), (l !== 0 || u !== 0 || h !== 0 || g !== 0) && (V = J * J, F = Z * J, N = F - (F - J), B = J - N, U = B * B - (V - N * N - (N + N) * B), X = Q * Q, F = Z * Q, N = F - (F - Q), B = Q - N, Y = B * B - (X - N * N - (N + N) * B), _ = U + Y, I = _ - U, Ct[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, Ct[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, Ct[2] = O - (q - I) + (_ - I), Ct[3] = q), l !== 0 && (x = G(4, qt, l, nn), f = vt(f, Ot(
    G(x, nn, 2 * H, st),
    st,
    G(G(4, Ct, l, et), et, K, ht),
    ht,
    G(G(4, Dt, l, et), et, -Q, ut),
    ut,
    lt,
    wt
  ), wt)), u !== 0 && (S = G(4, qt, u, sn), f = vt(f, Ot(
    G(S, sn, 2 * tt, st),
    st,
    G(G(4, Dt, u, et), et, J, ht),
    ht,
    G(G(4, Ct, u, et), et, -W, ut),
    ut,
    lt,
    wt
  ), wt)), h !== 0 && (b = G(4, Yt, h, rn), f = vt(f, Ot(
    G(b, rn, 2 * W, st),
    st,
    G(G(4, Pt, h, et), et, Q, ht),
    ht,
    G(G(4, Ct, h, et), et, -tt, ut),
    ut,
    lt,
    wt
  ), wt)), g !== 0 && (y = G(4, Yt, g, on), f = vt(f, Ot(
    G(y, on, 2 * K, st),
    st,
    G(G(4, Ct, g, et), et, H, ht),
    ht,
    G(G(4, Pt, g, et), et, -J, ut),
    ut,
    lt,
    wt
  ), wt)), d !== 0 && (m = G(4, jt, d, an), f = vt(f, Ot(
    G(m, an, 2 * J, st),
    st,
    G(G(4, Dt, d, et), et, tt, ht),
    ht,
    G(G(4, Pt, d, et), et, -K, ut),
    ut,
    lt,
    wt
  ), wt)), p !== 0 && (w = G(4, jt, p, cn), f = vt(f, Ot(
    G(w, cn, 2 * Q, st),
    st,
    G(G(4, Pt, p, et), et, W, ht),
    ht,
    G(G(4, Dt, p, et), et, -H, ut),
    ut,
    lt,
    wt
  ), wt)), l !== 0 || u !== 0) {
    if (h !== 0 || g !== 0 || d !== 0 || p !== 0 ? (V = h * Q, F = Z * h, N = F - (F - h), B = h - N, F = Z * Q, C = F - (F - Q), P = Q - C, U = B * P - (V - N * C - B * C - N * P), X = W * p, F = Z * W, N = F - (F - W), B = W - N, F = Z * p, C = F - (F - p), P = p - C, Y = B * P - (X - N * C - B * C - N * P), _ = U + Y, I = _ - U, Et[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, Et[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, Et[2] = O - (q - I) + (_ - I), Et[3] = q, V = d * -K, F = Z * d, N = F - (F - d), B = d - N, F = Z * -K, C = F - (F - -K), P = -K - C, U = B * P - (V - N * C - B * C - N * P), X = J * -g, F = Z * J, N = F - (F - J), B = J - N, F = Z * -g, C = F - (F - -g), P = -g - C, Y = B * P - (X - N * C - B * C - N * P), _ = U + Y, I = _ - U, _t[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, _t[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, _t[2] = O - (q - I) + (_ - I), _t[3] = q, M = bt(4, Et, 4, _t, Me), V = h * p, F = Z * h, N = F - (F - h), B = h - N, F = Z * p, C = F - (F - p), P = p - C, U = B * P - (V - N * C - B * C - N * P), X = d * g, F = Z * d, N = F - (F - d), B = d - N, F = Z * g, C = F - (F - g), P = g - C, Y = B * P - (X - N * C - B * C - N * P), _ = U - Y, I = U - _, Jt[0] = U - (_ + I) + (I - Y), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L - X, I = L - _, Jt[1] = L - (_ + I) + (I - X), q = O + _, I = q - O, Jt[2] = O - (q - I) + (_ - I), Jt[3] = q, A = 4) : (Me[0] = 0, M = 1, Jt[0] = 0, A = 1), l !== 0) {
      const $ = G(M, Me, l, ut);
      f = vt(f, bt(
        G(x, nn, l, st),
        st,
        G($, ut, 2 * H, lt),
        lt,
        wt
      ), wt);
      const j = G(A, Jt, l, et);
      f = vt(f, Ot(
        G(j, et, 2 * H, st),
        st,
        G(j, et, l, ht),
        ht,
        G($, ut, l, lt),
        lt,
        Gt,
        Nt
      ), Nt), g !== 0 && (f = vt(f, G(G(4, Ct, l, et), et, g, st), st)), p !== 0 && (f = vt(f, G(G(4, Dt, -l, et), et, p, st), st));
    }
    if (u !== 0) {
      const $ = G(M, Me, u, ut);
      f = vt(f, bt(
        G(S, sn, u, st),
        st,
        G($, ut, 2 * tt, lt),
        lt,
        wt
      ), wt);
      const j = G(A, Jt, u, et);
      f = vt(f, Ot(
        G(j, et, 2 * tt, st),
        st,
        G(j, et, u, ht),
        ht,
        G($, ut, u, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  if (h !== 0 || g !== 0) {
    if (d !== 0 || p !== 0 || l !== 0 || u !== 0 ? (V = d * tt, F = Z * d, N = F - (F - d), B = d - N, F = Z * tt, C = F - (F - tt), P = tt - C, U = B * P - (V - N * C - B * C - N * P), X = J * u, F = Z * J, N = F - (F - J), B = J - N, F = Z * u, C = F - (F - u), P = u - C, Y = B * P - (X - N * C - B * C - N * P), _ = U + Y, I = _ - U, Et[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, Et[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, Et[2] = O - (q - I) + (_ - I), Et[3] = q, R = -Q, z = -p, V = l * R, F = Z * l, N = F - (F - l), B = l - N, F = Z * R, C = F - (F - R), P = R - C, U = B * P - (V - N * C - B * C - N * P), X = H * z, F = Z * H, N = F - (F - H), B = H - N, F = Z * z, C = F - (F - z), P = z - C, Y = B * P - (X - N * C - B * C - N * P), _ = U + Y, I = _ - U, _t[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, _t[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, _t[2] = O - (q - I) + (_ - I), _t[3] = q, E = bt(4, Et, 4, _t, Se), V = d * u, F = Z * d, N = F - (F - d), B = d - N, F = Z * u, C = F - (F - u), P = u - C, U = B * P - (V - N * C - B * C - N * P), X = l * p, F = Z * l, N = F - (F - l), B = l - N, F = Z * p, C = F - (F - p), P = p - C, Y = B * P - (X - N * C - B * C - N * P), _ = U - Y, I = U - _, Qt[0] = U - (_ + I) + (I - Y), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L - X, I = L - _, Qt[1] = L - (_ + I) + (I - X), q = O + _, I = q - O, Qt[2] = O - (q - I) + (_ - I), Qt[3] = q, T = 4) : (Se[0] = 0, E = 1, Qt[0] = 0, T = 1), h !== 0) {
      const $ = G(E, Se, h, ut);
      f = vt(f, bt(
        G(b, rn, h, st),
        st,
        G($, ut, 2 * W, lt),
        lt,
        wt
      ), wt);
      const j = G(T, Qt, h, et);
      f = vt(f, Ot(
        G(j, et, 2 * W, st),
        st,
        G(j, et, h, ht),
        ht,
        G($, ut, h, lt),
        lt,
        Gt,
        Nt
      ), Nt), p !== 0 && (f = vt(f, G(G(4, Pt, h, et), et, p, st), st)), u !== 0 && (f = vt(f, G(G(4, Ct, -h, et), et, u, st), st));
    }
    if (g !== 0) {
      const $ = G(E, Se, g, ut);
      f = vt(f, bt(
        G(y, on, g, st),
        st,
        G($, ut, 2 * K, lt),
        lt,
        wt
      ), wt);
      const j = G(T, Qt, g, et);
      f = vt(f, Ot(
        G(j, et, 2 * K, st),
        st,
        G(j, et, g, ht),
        ht,
        G($, ut, g, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  if (d !== 0 || p !== 0) {
    if (l !== 0 || u !== 0 || h !== 0 || g !== 0 ? (V = l * K, F = Z * l, N = F - (F - l), B = l - N, F = Z * K, C = F - (F - K), P = K - C, U = B * P - (V - N * C - B * C - N * P), X = H * g, F = Z * H, N = F - (F - H), B = H - N, F = Z * g, C = F - (F - g), P = g - C, Y = B * P - (X - N * C - B * C - N * P), _ = U + Y, I = _ - U, Et[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, Et[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, Et[2] = O - (q - I) + (_ - I), Et[3] = q, R = -tt, z = -u, V = h * R, F = Z * h, N = F - (F - h), B = h - N, F = Z * R, C = F - (F - R), P = R - C, U = B * P - (V - N * C - B * C - N * P), X = W * z, F = Z * W, N = F - (F - W), B = W - N, F = Z * z, C = F - (F - z), P = z - C, Y = B * P - (X - N * C - B * C - N * P), _ = U + Y, I = _ - U, _t[0] = U - (_ - I) + (Y - I), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L + X, I = _ - L, _t[1] = L - (_ - I) + (X - I), q = O + _, I = q - O, _t[2] = O - (q - I) + (_ - I), _t[3] = q, v = bt(4, Et, 4, _t, ke), V = l * g, F = Z * l, N = F - (F - l), B = l - N, F = Z * g, C = F - (F - g), P = g - C, U = B * P - (V - N * C - B * C - N * P), X = h * u, F = Z * h, N = F - (F - h), B = h - N, F = Z * u, C = F - (F - u), P = u - C, Y = B * P - (X - N * C - B * C - N * P), _ = U - Y, I = U - _, Ht[0] = U - (_ + I) + (I - Y), O = V + _, I = O - V, L = V - (O - I) + (_ - I), _ = L - X, I = L - _, Ht[1] = L - (_ + I) + (I - X), q = O + _, I = q - O, Ht[2] = O - (q - I) + (_ - I), Ht[3] = q, k = 4) : (ke[0] = 0, v = 1, Ht[0] = 0, k = 1), d !== 0) {
      const $ = G(v, ke, d, ut);
      f = vt(f, bt(
        G(m, an, d, st),
        st,
        G($, ut, 2 * J, lt),
        lt,
        wt
      ), wt);
      const j = G(k, Ht, d, et);
      f = vt(f, Ot(
        G(j, et, 2 * J, st),
        st,
        G(j, et, d, ht),
        ht,
        G($, ut, d, lt),
        lt,
        Gt,
        Nt
      ), Nt), u !== 0 && (f = vt(f, G(G(4, Dt, d, et), et, u, st), st)), g !== 0 && (f = vt(f, G(G(4, Pt, -d, et), et, g, st), st));
    }
    if (p !== 0) {
      const $ = G(v, ke, p, ut);
      f = vt(f, bt(
        G(w, cn, p, st),
        st,
        G($, ut, 2 * Q, lt),
        lt,
        wt
      ), wt);
      const j = G(k, Ht, p, et);
      f = vt(f, Ot(
        G(j, et, 2 * Q, st),
        st,
        G(j, et, p, ht),
        ht,
        G($, ut, p, lt),
        lt,
        Gt,
        Nt
      ), Nt);
    }
  }
  return ae[f - 1];
}
function je(s, t, e, n, r, o, i, a) {
  const c = s - i, f = e - i, l = r - i, h = t - a, d = n - a, u = o - a, g = f * u, p = l * d, x = c * c + h * h, S = l * h, b = c * u, y = f * f + d * d, m = c * d, w = f * h, v = l * l + u * u, M = x * (g - p) + y * (S - b) + v * (m - w), E = (Math.abs(g) + Math.abs(p)) * x + (Math.abs(S) + Math.abs(b)) * y + (Math.abs(m) + Math.abs(w)) * v, k = wr * E;
  return M > k || -M > k ? M : yr(s, t, e, n, r, o, i, a, E);
}
function xr(s, t) {
  var e, n, r = 0, o, i, a, c, f, l, h, d = s[0], u = s[1], g = t.length;
  for (e = 0; e < g; e++) {
    n = 0;
    var p = t[e], x = p.length - 1;
    if (l = p[0], l[0] !== p[x][0] && l[1] !== p[x][1])
      throw new Error("First and last coordinates in a ring must be the same");
    for (i = l[0] - d, a = l[1] - u, n; n < x; n++) {
      if (h = p[n + 1], c = h[0] - d, f = h[1] - u, a === 0 && f === 0) {
        if (c <= 0 && i >= 0 || i <= 0 && c >= 0)
          return 0;
      } else if (f >= 0 && a <= 0 || f <= 0 && a >= 0) {
        if (o = ct(i, c, a, f, 0, 0), o === 0)
          return 0;
        (o > 0 && f > 0 && a <= 0 || o < 0 && f <= 0 && a > 0) && r++;
      }
      l = h, a = f, i = c;
    }
  }
  return r % 2 !== 0;
}
function ln(s, t, e = {}) {
  if (!s)
    throw new Error("point is required");
  if (!t)
    throw new Error("polygon is required");
  const n = hr(s), r = ur(t), o = r.type, i = t.bbox;
  let a = r.coordinates;
  if (i && kr(n, i) === !1)
    return !1;
  o === "Polygon" && (a = [a]);
  for (var c = 0; c < a.length; ++c) {
    const f = xr(n, a[c]);
    if (f === 0 && !e.ignoreBoundary) return !0;
    if (f) return !0;
  }
  return !1;
}
function kr(s, t) {
  return t[0] <= s[0] && t[1] <= s[1] && t[2] >= s[0] && t[3] >= s[1];
}
class Mn {
  constructor(t = [], e = Mr) {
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
      const o = t - 1 >> 1, i = e[o];
      if (n(r, i) >= 0) break;
      e[t] = i, t = o;
    }
    e[t] = r;
  }
  _down(t) {
    const { data: e, compare: n } = this, r = this.length >> 1, o = e[t];
    for (; t < r; ) {
      let i = (t << 1) + 1, a = e[i];
      const c = i + 1;
      if (c < this.length && n(e[c], a) < 0 && (i = c, a = e[c]), n(a, o) >= 0) break;
      e[t] = a, t = i;
    }
    e[t] = o;
  }
}
function Mr(s, t) {
  return s < t ? -1 : s > t ? 1 : 0;
}
const Sr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mn
}, Symbol.toStringTag, { value: "Module" })), Ut = 11102230246251565e-32, kt = 134217729, Er = (3 + 8 * Ut) * Ut;
function hn(s, t, e, n, r) {
  let o, i, a, c, f = t[0], l = n[0], h = 0, d = 0;
  l > f == l > -f ? (o = f, f = t[++h]) : (o = l, l = n[++d]);
  let u = 0;
  if (h < s && d < e)
    for (l > f == l > -f ? (i = f + o, a = o - (i - f), f = t[++h]) : (i = l + o, a = o - (i - l), l = n[++d]), o = i, a !== 0 && (r[u++] = a); h < s && d < e; )
      l > f == l > -f ? (i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h]) : (i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d]), o = i, a !== 0 && (r[u++] = a);
  for (; h < s; )
    i = o + f, c = i - o, a = o - (i - c) + (f - c), f = t[++h], o = i, a !== 0 && (r[u++] = a);
  for (; d < e; )
    i = o + l, c = i - o, a = o - (i - c) + (l - c), l = n[++d], o = i, a !== 0 && (r[u++] = a);
  return (o !== 0 || u === 0) && (r[u++] = o), u;
}
function _r(s, t) {
  let e = t[0];
  for (let n = 1; n < s; n++) e += t[n];
  return e;
}
function xe(s) {
  return new Float64Array(s);
}
const Ar = (3 + 16 * Ut) * Ut, Ir = (2 + 12 * Ut) * Ut, Nr = (9 + 64 * Ut) * Ut * Ut, ie = xe(4), Vn = xe(8), Ln = xe(12), $n = xe(16), At = xe(4);
function Tr(s, t, e, n, r, o, i) {
  let a, c, f, l, h, d, u, g, p, x, S, b, y, m, w, v, M, E;
  const k = s - r, A = e - r, T = t - o, R = n - o;
  m = k * R, d = kt * k, u = d - (d - k), g = k - u, d = kt * R, p = d - (d - R), x = R - p, w = g * x - (m - u * p - g * p - u * x), v = T * A, d = kt * T, u = d - (d - T), g = T - u, d = kt * A, p = d - (d - A), x = A - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, ie[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, ie[1] = y - (S + h) + (h - v), E = b + S, h = E - b, ie[2] = b - (E - h) + (S - h), ie[3] = E;
  let z = _r(4, ie), I = Ir * i;
  if (z >= I || -z >= I || (h = s - k, a = s - (k + h) + (h - r), h = e - A, f = e - (A + h) + (h - r), h = t - T, c = t - (T + h) + (h - o), h = n - R, l = n - (R + h) + (h - o), a === 0 && c === 0 && f === 0 && l === 0) || (I = Nr * i + Er * Math.abs(z), z += k * l + R * a - (T * f + A * c), z >= I || -z >= I)) return z;
  m = a * R, d = kt * a, u = d - (d - a), g = a - u, d = kt * R, p = d - (d - R), x = R - p, w = g * x - (m - u * p - g * p - u * x), v = c * A, d = kt * c, u = d - (d - c), g = c - u, d = kt * A, p = d - (d - A), x = A - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, At[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, At[1] = y - (S + h) + (h - v), E = b + S, h = E - b, At[2] = b - (E - h) + (S - h), At[3] = E;
  const F = hn(4, ie, 4, At, Vn);
  m = k * l, d = kt * k, u = d - (d - k), g = k - u, d = kt * l, p = d - (d - l), x = l - p, w = g * x - (m - u * p - g * p - u * x), v = T * f, d = kt * T, u = d - (d - T), g = T - u, d = kt * f, p = d - (d - f), x = f - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, At[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, At[1] = y - (S + h) + (h - v), E = b + S, h = E - b, At[2] = b - (E - h) + (S - h), At[3] = E;
  const N = hn(F, Vn, 4, At, Ln);
  m = a * l, d = kt * a, u = d - (d - a), g = a - u, d = kt * l, p = d - (d - l), x = l - p, w = g * x - (m - u * p - g * p - u * x), v = c * f, d = kt * c, u = d - (d - c), g = c - u, d = kt * f, p = d - (d - f), x = f - p, M = g * x - (v - u * p - g * p - u * x), S = w - M, h = w - S, At[0] = w - (S + h) + (h - M), b = m + S, h = b - m, y = m - (b - h) + (S - h), S = y - v, h = y - S, At[1] = y - (S + h) + (h - v), E = b + S, h = E - b, At[2] = b - (E - h) + (S - h), At[3] = E;
  const B = hn(N, Ln, 4, At, $n);
  return $n[B - 1];
}
function Xn(s, t, e, n, r, o) {
  const i = (t - o) * (e - r), a = (s - r) * (n - o), c = i - a;
  if (i === 0 || a === 0 || i > 0 != a > 0) return c;
  const f = Math.abs(i + a);
  return Math.abs(c) >= Ar * f ? c : -Tr(s, t, e, n, r, o, f);
}
function Fr(s, t) {
  const e = new Mn([], Us);
  return Br(s, e), Rr(e, t);
}
function Us(s, t) {
  return s.p.x > t.p.x ? 1 : s.p.x < t.p.x || s.p.x === t.p.x && (s.featureId !== t.featureId || s.ringId !== t.ringId) && s.isLeftEndpoint && !t.isLeftEndpoint ? -1 : s.p.y !== t.p.y ? s.p.y > t.p.y ? 1 : -1 : 1;
}
function Or(s, t) {
  return s.rightSweepEvent.p.x > t.rightSweepEvent.p.x ? 1 : s.rightSweepEvent.p.x < t.rightSweepEvent.p.x ? -1 : s.rightSweepEvent.p.y !== t.rightSweepEvent.p.y ? s.rightSweepEvent.p.y < t.rightSweepEvent.p.y ? 1 : -1 : 1;
}
function Br(s, t) {
  if (s.type === "FeatureCollection") {
    const e = s.features;
    for (let n = 0; n < e.length; n++)
      zn(e[n], t);
  } else
    zn(s, t);
}
var Ee = 0, _e = 0, Ae = 0;
function zn(s, t) {
  const e = s.type === "Feature" ? s.geometry : s;
  let n = e.coordinates;
  (e.type === "Polygon" || e.type === "MultiLineString") && (n = [n]), e.type === "LineString" && (n = [[n]]);
  for (let r = 0; r < n.length; r++)
    for (let o = 0; o < n[r].length; o++) {
      let i = n[r][o][0], a = null;
      _e = _e + 1;
      for (let c = 0; c < n[r][o].length - 1; c++) {
        a = n[r][o][c + 1];
        const f = new Un(i, Ee, _e, Ae), l = new Un(a, Ee, _e, Ae + 1);
        f.otherEvent = l, l.otherEvent = f, Us(f, l) > 0 ? (l.isLeftEndpoint = !0, f.isLeftEndpoint = !1) : (f.isLeftEndpoint = !0, l.isLeftEndpoint = !1), t.push(f), t.push(l), i = a, Ae = Ae + 1;
      }
    }
  Ee = Ee + 1;
}
var Un = class {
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
function Rr(s, t = !1) {
  const e = [], n = new Mn([], Or);
  for (; s.length; ) {
    const r = s.pop();
    if (r.isLeftEndpoint) {
      const o = new Pr(r);
      for (let i = 0; i < n.data.length; i++) {
        const a = n.data[i];
        if (t && a.leftSweepEvent.featureId === r.featureId)
          continue;
        const c = Dr(o, a);
        c !== !1 && e.push(c);
      }
      n.push(o);
    } else r.isLeftEndpoint === !1 && n.pop();
  }
  return e;
}
var Pr = class {
  /** @param event must have otherEvent non-null */
  constructor(s) {
    this.leftSweepEvent = s, this.rightSweepEvent = s.otherEvent;
  }
};
function Dr(s, t) {
  if (s === null || t === null) return !1;
  const e = s.leftSweepEvent.p.x, n = s.leftSweepEvent.p.y, r = s.rightSweepEvent.p.x, o = s.rightSweepEvent.p.y, i = t.leftSweepEvent.p.x, a = t.leftSweepEvent.p.y, c = t.rightSweepEvent.p.x, f = t.rightSweepEvent.p.y, l = Xn(e, n, r, o, i, a), h = Xn(e, n, r, o, c, f);
  if (l > 0 && h > 0) return !1;
  if (l < 0 && h < 0) return !1;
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
  const d = (f - a) * (r - e) - (c - i) * (o - n), u = (c - i) * (n - a) - (f - a) * (e - i), g = (r - e) * (n - a) - (o - n) * (e - i);
  if (d === 0)
    return !1;
  const p = u / d, x = g / d;
  if (p >= 0 && p <= 1 && x >= 0 && x <= 1) {
    const S = e + p * (r - e), b = n + p * (o - n);
    return [S, b];
  }
  return !1;
}
function Cr(s, t, e = {}) {
  const { removeDuplicates: n = !0, ignoreSelfIntersections: r = !0 } = e;
  let o = [];
  s.type === "FeatureCollection" ? o = o.concat(s.features) : s.type === "Feature" ? o.push(s) : (s.type === "LineString" || s.type === "Polygon" || s.type === "MultiLineString" || s.type === "MultiPolygon") && o.push(me(s)), t.type === "FeatureCollection" ? o = o.concat(t.features) : t.type === "Feature" ? o.push(t) : (t.type === "LineString" || t.type === "Polygon" || t.type === "MultiLineString" || t.type === "MultiPolygon") && o.push(me(t));
  const i = Fr(
    xt(o),
    r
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
  return xt(a.map((c) => ne(c)));
}
function Vr(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
function Lr(s) {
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
function $r(s, t = {}) {
  let e = 0, n = 0, r = 0;
  return kn(
    s,
    function(o) {
      e += o[0], n += o[1], r++;
    },
    !0
  ), ne([e / r, n / r], t.properties);
}
var Ie = { exports: {} }, De = { exports: {} }, Xr = De.exports, qn;
function zr() {
  return qn || (qn = 1, (function(s, t) {
    (function(e, n) {
      s.exports = n();
    })(Xr, function() {
      function e(b, y, m, w, v) {
        (function M(E, k, A, T, R) {
          for (; T > A; ) {
            if (T - A > 600) {
              var z = T - A + 1, I = k - A + 1, F = Math.log(z), N = 0.5 * Math.exp(2 * F / 3), B = 0.5 * Math.sqrt(F * N * (z - N) / z) * (I - z / 2 < 0 ? -1 : 1), C = Math.max(A, Math.floor(k - I * N / z + B)), P = Math.min(T, Math.floor(k + (z - I) * N / z + B));
              M(E, k, C, P, R);
            }
            var _ = E[k], O = A, L = T;
            for (n(E, A, k), R(E[T], _) > 0 && n(E, A, T); O < L; ) {
              for (n(E, O, L), O++, L--; R(E[O], _) < 0; ) O++;
              for (; R(E[L], _) > 0; ) L--;
            }
            R(E[A], _) === 0 ? n(E, A, L) : n(E, ++L, T), L <= k && (A = L + 1), k <= L && (T = L - 1);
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
        v || (v = x(null)), v.minX = 1 / 0, v.minY = 1 / 0, v.maxX = -1 / 0, v.maxY = -1 / 0;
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
      function h(b, y) {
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
      function x(b) {
        return { children: b, height: 1, leaf: !0, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
      }
      function S(b, y, m, w, v) {
        for (var M = [y, m]; M.length; ) if (!((m = M.pop()) - (y = M.pop()) <= w)) {
          var E = y + Math.ceil((m - y) / w / 2) * w;
          e(b, E, y, m, v), M.push(y, E, E, m);
        }
      }
      return o.prototype.all = function() {
        return this._all(this.data, []);
      }, o.prototype.search = function(b) {
        var y = this.data, m = [];
        if (!p(b, y)) return m;
        for (var w = this.toBBox, v = []; y; ) {
          for (var M = 0; M < y.children.length; M++) {
            var E = y.children[M], k = y.leaf ? w(E) : E;
            p(b, k) && (y.leaf ? m.push(E) : g(b, k) ? this._all(E, m) : v.push(E));
          }
          y = v.pop();
        }
        return m;
      }, o.prototype.collides = function(b) {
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
        return this.data = x([]), this;
      }, o.prototype.remove = function(b, y) {
        if (!b) return this;
        for (var m, w, v, M = this.data, E = this.toBBox(b), k = [], A = []; M || k.length; ) {
          if (M || (M = k.pop(), w = k[k.length - 1], m = A.pop(), v = !0), M.leaf) {
            var T = i(b, M.children, y);
            if (T !== -1) return M.children.splice(T, 1), k.push(M), this._condense(k), this;
          }
          v || M.leaf || !g(M, E) ? w ? (m++, M = w.children[m], v = !1) : M = null : (k.push(M), A.push(m), m = 0, w = M, M = M.children[0]);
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
        var v, M = m - y + 1, E = this._maxEntries;
        if (M <= E) return a(v = x(b.slice(y, m + 1)), this.toBBox), v;
        w || (w = Math.ceil(Math.log(M) / Math.log(E)), E = Math.ceil(M / Math.pow(E, w - 1))), (v = x([])).leaf = !1, v.height = w;
        var k = Math.ceil(M / E), A = k * Math.ceil(Math.sqrt(E));
        S(b, y, m, A, this.compareMinX);
        for (var T = y; T <= m; T += A) {
          var R = Math.min(T + A - 1, m);
          S(b, T, R, k, this.compareMinY);
          for (var z = T; z <= R; z += k) {
            var I = Math.min(z + k - 1, R);
            v.children.push(this._build(b, z, I, w - 1));
          }
        }
        return a(v, this.toBBox), v;
      }, o.prototype._chooseSubtree = function(b, y, m, w) {
        for (; w.push(y), !y.leaf && w.length - 1 !== m; ) {
          for (var v = 1 / 0, M = 1 / 0, E = void 0, k = 0; k < y.children.length; k++) {
            var A = y.children[k], T = d(A), R = (z = b, I = A, (Math.max(I.maxX, z.maxX) - Math.min(I.minX, z.minX)) * (Math.max(I.maxY, z.maxY) - Math.min(I.minY, z.minY)) - T);
            R < M ? (M = R, v = T < v ? T : v, E = A) : R === M && T < v && (v = T, E = A);
          }
          y = E || y.children[0];
        }
        var z, I;
        return y;
      }, o.prototype._insert = function(b, y, m) {
        var w = m ? b : this.toBBox(b), v = [], M = this._chooseSubtree(w, this.data, y, v);
        for (M.children.push(b), f(M, w); y >= 0 && v[y].children.length > this._maxEntries; ) this._split(v, y), y--;
        this._adjustParentBBoxes(w, v, y);
      }, o.prototype._split = function(b, y) {
        var m = b[y], w = m.children.length, v = this._minEntries;
        this._chooseSplitAxis(m, v, w);
        var M = this._chooseSplitIndex(m, v, w), E = x(m.children.splice(M, m.children.length - M));
        E.height = m.height, E.leaf = m.leaf, a(m, this.toBBox), a(E, this.toBBox), y ? b[y - 1].children.push(E) : this._splitRoot(m, E);
      }, o.prototype._splitRoot = function(b, y) {
        this.data = x([b, y]), this.data.height = b.height + 1, this.data.leaf = !1, a(this.data, this.toBBox);
      }, o.prototype._chooseSplitIndex = function(b, y, m) {
        for (var w, v, M, E, k, A, T, R = 1 / 0, z = 1 / 0, I = y; I <= m - y; I++) {
          var F = c(b, 0, I, this.toBBox), N = c(b, I, m, this.toBBox), B = (v = F, M = N, E = void 0, k = void 0, A = void 0, T = void 0, E = Math.max(v.minX, M.minX), k = Math.max(v.minY, M.minY), A = Math.min(v.maxX, M.maxX), T = Math.min(v.maxY, M.maxY), Math.max(0, A - E) * Math.max(0, T - k)), C = d(F) + d(N);
          B < R ? (R = B, w = I, z = C < z ? C : z) : B === R && C < z && (z = C, w = I);
        }
        return w || m - y;
      }, o.prototype._chooseSplitAxis = function(b, y, m) {
        var w = b.leaf ? this.compareMinX : l, v = b.leaf ? this.compareMinY : h;
        this._allDistMargin(b, y, m, w) < this._allDistMargin(b, y, m, v) && b.children.sort(w);
      }, o.prototype._allDistMargin = function(b, y, m, w) {
        b.children.sort(w);
        for (var v = this.toBBox, M = c(b, 0, y, v), E = c(b, m - y, m, v), k = u(M) + u(E), A = y; A < m - y; A++) {
          var T = b.children[A];
          f(M, b.leaf ? v(T) : T), k += u(M);
        }
        for (var R = m - y - 1; R >= y; R--) {
          var z = b.children[R];
          f(E, b.leaf ? v(z) : z), k += u(E);
        }
        return k;
      }, o.prototype._adjustParentBBoxes = function(b, y, m) {
        for (var w = m; w >= 0; w--) f(y[w], b);
      }, o.prototype._condense = function(b) {
        for (var y = b.length - 1, m = void 0; y >= 0; y--) b[y].children.length === 0 ? y > 0 ? (m = b[y - 1].children).splice(m.indexOf(b[y]), 1) : this.clear() : a(b[y], this.toBBox);
      }, o;
    });
  })(De)), De.exports;
}
const Ur = /* @__PURE__ */ Lr(Sr);
var le = { exports: {} }, un, Yn;
function qr() {
  return Yn || (Yn = 1, un = function(t, e, n, r) {
    var o = t[0], i = t[1], a = !1;
    n === void 0 && (n = 0), r === void 0 && (r = e.length);
    for (var c = (r - n) / 2, f = 0, l = c - 1; f < c; l = f++) {
      var h = e[n + f * 2 + 0], d = e[n + f * 2 + 1], u = e[n + l * 2 + 0], g = e[n + l * 2 + 1], p = d > i != g > i && o < (u - h) * (i - d) / (g - d) + h;
      p && (a = !a);
    }
    return a;
  }), un;
}
var dn, jn;
function Yr() {
  return jn || (jn = 1, dn = function(t, e, n, r) {
    var o = t[0], i = t[1], a = !1;
    n === void 0 && (n = 0), r === void 0 && (r = e.length);
    for (var c = r - n, f = 0, l = c - 1; f < c; l = f++) {
      var h = e[f + n][0], d = e[f + n][1], u = e[l + n][0], g = e[l + n][1], p = d > i != g > i && o < (u - h) * (i - d) / (g - d) + h;
      p && (a = !a);
    }
    return a;
  }), dn;
}
var Gn;
function jr() {
  if (Gn) return le.exports;
  Gn = 1;
  var s = qr(), t = Yr();
  return le.exports = function(n, r, o, i) {
    return r.length > 0 && Array.isArray(r[0]) ? t(n, r, o, i) : s(n, r, o, i);
  }, le.exports.nested = t, le.exports.flat = s, le.exports;
}
var ue = { exports: {} }, Gr = ue.exports, Wn;
function Wr() {
  return Wn || (Wn = 1, (function(s, t) {
    (function(e, n) {
      n(t);
    })(Gr, function(e) {
      const r = 33306690738754706e-32;
      function o(p, x, S, b, y) {
        let m, w, v, M, E = x[0], k = b[0], A = 0, T = 0;
        k > E == k > -E ? (m = E, E = x[++A]) : (m = k, k = b[++T]);
        let R = 0;
        if (A < p && T < S) for (k > E == k > -E ? (v = m - ((w = E + m) - E), E = x[++A]) : (v = m - ((w = k + m) - k), k = b[++T]), m = w, v !== 0 && (y[R++] = v); A < p && T < S; ) k > E == k > -E ? (v = m - ((w = m + E) - (M = w - m)) + (E - M), E = x[++A]) : (v = m - ((w = m + k) - (M = w - m)) + (k - M), k = b[++T]), m = w, v !== 0 && (y[R++] = v);
        for (; A < p; ) v = m - ((w = m + E) - (M = w - m)) + (E - M), E = x[++A], m = w, v !== 0 && (y[R++] = v);
        for (; T < S; ) v = m - ((w = m + k) - (M = w - m)) + (k - M), k = b[++T], m = w, v !== 0 && (y[R++] = v);
        return m === 0 && R !== 0 || (y[R++] = m), R;
      }
      function i(p) {
        return new Float64Array(p);
      }
      const a = 33306690738754716e-32, c = 22204460492503146e-32, f = 11093356479670487e-47, l = i(4), h = i(8), d = i(12), u = i(16), g = i(4);
      e.orient2d = function(p, x, S, b, y, m) {
        const w = (x - m) * (S - y), v = (p - y) * (b - m), M = w - v;
        if (w === 0 || v === 0 || w > 0 != v > 0) return M;
        const E = Math.abs(w + v);
        return Math.abs(M) >= a * E ? M : -(function(k, A, T, R, z, I, F) {
          let N, B, C, P, _, O, L, V, U, X, Y, q, H, W, J, tt, K, Q;
          const nt = k - z, D = T - z, $ = A - I, j = R - I;
          _ = (J = (V = nt - (L = (O = 134217729 * nt) - (O - nt))) * (X = j - (U = (O = 134217729 * j) - (O - j))) - ((W = nt * j) - L * U - V * U - L * X)) - (Y = J - (K = (V = $ - (L = (O = 134217729 * $) - (O - $))) * (X = D - (U = (O = 134217729 * D) - (O - D))) - ((tt = $ * D) - L * U - V * U - L * X))), l[0] = J - (Y + _) + (_ - K), _ = (H = W - ((q = W + Y) - (_ = q - W)) + (Y - _)) - (Y = H - tt), l[1] = H - (Y + _) + (_ - tt), _ = (Q = q + Y) - q, l[2] = q - (Q - _) + (Y - _), l[3] = Q;
          let rt = (function(fr, Nn) {
            let Tn = Nn[0];
            for (let Ze = 1; Ze < fr; Ze++) Tn += Nn[Ze];
            return Tn;
          })(4, l), it = c * F;
          if (rt >= it || -rt >= it || (N = k - (nt + (_ = k - nt)) + (_ - z), C = T - (D + (_ = T - D)) + (_ - z), B = A - ($ + (_ = A - $)) + (_ - I), P = R - (j + (_ = R - j)) + (_ - I), N === 0 && B === 0 && C === 0 && P === 0) || (it = f * F + r * Math.abs(rt), (rt += nt * P + j * N - ($ * C + D * B)) >= it || -rt >= it)) return rt;
          _ = (J = (V = N - (L = (O = 134217729 * N) - (O - N))) * (X = j - (U = (O = 134217729 * j) - (O - j))) - ((W = N * j) - L * U - V * U - L * X)) - (Y = J - (K = (V = B - (L = (O = 134217729 * B) - (O - B))) * (X = D - (U = (O = 134217729 * D) - (O - D))) - ((tt = B * D) - L * U - V * U - L * X))), g[0] = J - (Y + _) + (_ - K), _ = (H = W - ((q = W + Y) - (_ = q - W)) + (Y - _)) - (Y = H - tt), g[1] = H - (Y + _) + (_ - tt), _ = (Q = q + Y) - q, g[2] = q - (Q - _) + (Y - _), g[3] = Q;
          const pt = o(4, l, 4, g, h);
          _ = (J = (V = nt - (L = (O = 134217729 * nt) - (O - nt))) * (X = P - (U = (O = 134217729 * P) - (O - P))) - ((W = nt * P) - L * U - V * U - L * X)) - (Y = J - (K = (V = $ - (L = (O = 134217729 * $) - (O - $))) * (X = C - (U = (O = 134217729 * C) - (O - C))) - ((tt = $ * C) - L * U - V * U - L * X))), g[0] = J - (Y + _) + (_ - K), _ = (H = W - ((q = W + Y) - (_ = q - W)) + (Y - _)) - (Y = H - tt), g[1] = H - (Y + _) + (_ - tt), _ = (Q = q + Y) - q, g[2] = q - (Q - _) + (Y - _), g[3] = Q;
          const Vt = o(pt, h, 4, g, d);
          _ = (J = (V = N - (L = (O = 134217729 * N) - (O - N))) * (X = P - (U = (O = 134217729 * P) - (O - P))) - ((W = N * P) - L * U - V * U - L * X)) - (Y = J - (K = (V = B - (L = (O = 134217729 * B) - (O - B))) * (X = C - (U = (O = 134217729 * C) - (O - C))) - ((tt = B * C) - L * U - V * U - L * X))), g[0] = J - (Y + _) + (_ - K), _ = (H = W - ((q = W + Y) - (_ = q - W)) + (Y - _)) - (Y = H - tt), g[1] = H - (Y + _) + (_ - tt), _ = (Q = q + Y) - q, g[2] = q - (Q - _) + (Y - _), g[3] = Q;
          const cr = o(Vt, d, 4, g, u);
          return u[cr - 1];
        })(p, x, S, b, y, m, E);
      }, e.orient2dfast = function(p, x, S, b, y, m) {
        return (x - m) * (S - y) - (p - y) * (b - m);
      }, Object.defineProperty(e, "__esModule", { value: !0 });
    });
  })(ue, ue.exports)), ue.exports;
}
var Kn;
function Kr() {
  if (Kn) return Ie.exports;
  Kn = 1;
  var s = zr(), t = Ur, e = jr(), n = Wr().orient2d;
  t.default && (t = t.default), Ie.exports = r, Ie.exports.default = r;
  function r(m, w, v) {
    w = Math.max(0, w === void 0 ? 2 : w), v = v || 0;
    var M = u(m), E = new s(16);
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
    for (var k = [], A = 0, T; A < M.length; A++) {
      var R = M[A];
      E.remove(R), T = g(R, T), k.push(T);
    }
    var z = new s(16);
    for (A = 0; A < k.length; A++) z.insert(d(k[A]));
    for (var I = w * w, F = v * v; k.length; ) {
      var N = k.shift(), B = N.p, C = N.next.p, P = p(B, C);
      if (!(P < F)) {
        var _ = P / I;
        R = o(E, N.prev.p, B, C, N.next.next.p, _, z), R && Math.min(p(R, B), p(R, C)) <= _ && (k.push(N), k.push(g(R, N)), E.remove(R), z.remove(N), z.insert(d(N)), z.insert(d(N.next)));
      }
    }
    N = T;
    var O = [];
    do
      O.push(N.p), N = N.next;
    while (N !== T);
    return O.push(N.p), O;
  }
  function o(m, w, v, M, E, k, A) {
    for (var T = new t([], i), R = m.data; R; ) {
      for (var z = 0; z < R.children.length; z++) {
        var I = R.children[z], F = R.leaf ? x(I, v, M) : a(v, M, I);
        F > k || T.push({
          node: I,
          dist: F
        });
      }
      for (; T.length && !T.peek().node.children; ) {
        var N = T.pop(), B = N.node, C = x(B, w, v), P = x(B, M, E);
        if (N.dist < C && N.dist < P && f(v, B, A) && f(M, B, A)) return B;
      }
      R = T.pop(), R && (R = R.node);
    }
    return null;
  }
  function i(m, w) {
    return m.dist - w.dist;
  }
  function a(m, w, v) {
    if (c(m, v) || c(w, v)) return 0;
    var M = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.maxX, v.minY);
    if (M === 0) return 0;
    var E = S(m[0], m[1], w[0], w[1], v.minX, v.minY, v.minX, v.maxY);
    if (E === 0) return 0;
    var k = S(m[0], m[1], w[0], w[1], v.maxX, v.minY, v.maxX, v.maxY);
    if (k === 0) return 0;
    var A = S(m[0], m[1], w[0], w[1], v.minX, v.maxY, v.maxX, v.maxY);
    return A === 0 ? 0 : Math.min(M, E, k, A);
  }
  function c(m, w) {
    return m[0] >= w.minX && m[0] <= w.maxX && m[1] >= w.minY && m[1] <= w.maxY;
  }
  function f(m, w, v) {
    for (var M = Math.min(m[0], w[0]), E = Math.min(m[1], w[1]), k = Math.max(m[0], w[0]), A = Math.max(m[1], w[1]), T = v.search({ minX: M, minY: E, maxX: k, maxY: A }), R = 0; R < T.length; R++)
      if (h(T[R].p, T[R].next.p, m, w)) return !1;
    return !0;
  }
  function l(m, w, v) {
    return n(m[0], m[1], w[0], w[1], v[0], v[1]);
  }
  function h(m, w, v, M) {
    return m !== M && w !== v && l(m, w, v) > 0 != l(m, w, M) > 0 && l(v, M, m) > 0 != l(v, M, w) > 0;
  }
  function d(m) {
    var w = m.p, v = m.next.p;
    return m.minX = Math.min(w[0], v[0]), m.minY = Math.min(w[1], v[1]), m.maxX = Math.max(w[0], v[0]), m.maxY = Math.max(w[1], v[1]), m;
  }
  function u(m) {
    for (var w = m[0], v = m[0], M = m[0], E = m[0], k = 0; k < m.length; k++) {
      var A = m[k];
      A[0] < w[0] && (w = A), A[0] > M[0] && (M = A), A[1] < v[1] && (v = A), A[1] > E[1] && (E = A);
    }
    var T = [w, v, M, E], R = T.slice();
    for (k = 0; k < m.length; k++)
      e(m[k], T) || R.push(m[k]);
    return y(R);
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
  function x(m, w, v) {
    var M = w[0], E = w[1], k = v[0] - M, A = v[1] - E;
    if (k !== 0 || A !== 0) {
      var T = ((m[0] - M) * k + (m[1] - E) * A) / (k * k + A * A);
      T > 1 ? (M = v[0], E = v[1]) : T > 0 && (M += k * T, E += A * T);
    }
    return k = m[0] - M, A = m[1] - E, k * k + A * A;
  }
  function S(m, w, v, M, E, k, A, T) {
    var R = v - m, z = M - w, I = A - E, F = T - k, N = m - E, B = w - k, C = R * R + z * z, P = R * I + z * F, _ = I * I + F * F, O = R * N + z * B, L = I * N + F * B, V = C * _ - P * P, U, X, Y, q, H = V, W = V;
    V === 0 ? (X = 0, H = 1, q = L, W = _) : (X = P * L - _ * O, q = C * L - P * O, X < 0 ? (X = 0, q = L, W = _) : X > H && (X = H, q = L + P, W = _)), q < 0 ? (q = 0, -O < 0 ? X = 0 : -O > C ? X = H : (X = -O, H = C)) : q > W && (q = W, -O + P < 0 ? X = 0 : -O + P > C ? X = H : (X = -O + P, H = C)), U = X === 0 ? 0 : X / H, Y = q === 0 ? 0 : q / W;
    var J = (1 - U) * m + U * v, tt = (1 - U) * w + U * M, K = (1 - Y) * E + Y * A, Q = (1 - Y) * k + Y * T, nt = K - J, D = Q - tt;
    return nt * nt + D * D;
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
  return Ie.exports;
}
var Hr = Kr();
const Jr = /* @__PURE__ */ Vr(Hr);
function Hn(s, t = {}) {
  t.concavity = t.concavity || 1 / 0;
  const e = [];
  if (kn(s, (r) => {
    e.push([r[0], r[1]]);
  }), !e.length)
    return null;
  const n = Jr(e, t.concavity);
  return n.length > 3 ? ye([n], t.properties) : null;
}
const Jn = Math.pow(2, -52), Ne = new Uint32Array(512);
class Ge {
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
  static from(t, e = ni, n = si) {
    const r = t.length, o = new Float64Array(r * 2);
    for (let i = 0; i < r; i++) {
      const a = t[i];
      o[2 * i] = e(a), o[2 * i + 1] = n(a);
    }
    return new Ge(o);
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
    const { coords: t, _hullPrev: e, _hullNext: n, _hullTri: r, _hullHash: o } = this, i = t.length >> 1;
    let a = 1 / 0, c = 1 / 0, f = -1 / 0, l = -1 / 0;
    for (let k = 0; k < i; k++) {
      const A = t[2 * k], T = t[2 * k + 1];
      A < a && (a = A), T < c && (c = T), A > f && (f = A), T > l && (l = T), this._ids[k] = k;
    }
    const h = (a + f) / 2, d = (c + l) / 2;
    let u = 0, g = 0, p = 0;
    for (let k = 0, A = 1 / 0; k < i; k++) {
      const T = gn(h, d, t[2 * k], t[2 * k + 1]);
      T < A && (u = k, A = T);
    }
    const x = t[2 * u], S = t[2 * u + 1];
    for (let k = 0, A = 1 / 0; k < i; k++) {
      if (k === u) continue;
      const T = gn(x, S, t[2 * k], t[2 * k + 1]);
      T < A && T > 0 && (g = k, A = T);
    }
    let b = t[2 * g], y = t[2 * g + 1], m = 1 / 0;
    for (let k = 0; k < i; k++) {
      if (k === u || k === g) continue;
      const A = ti(x, S, b, y, t[2 * k], t[2 * k + 1]);
      A < m && (p = k, m = A);
    }
    let w = t[2 * p], v = t[2 * p + 1];
    if (m === 1 / 0) {
      for (let T = 0; T < i; T++)
        this._dists[T] = t[2 * T] - t[0] || t[2 * T + 1] - t[1];
      oe(this._ids, this._dists, 0, i - 1);
      const k = new Uint32Array(i);
      let A = 0;
      for (let T = 0, R = -1 / 0; T < i; T++) {
        const z = this._ids[T], I = this._dists[z];
        I > R && (k[A++] = z, R = I);
      }
      this.hull = k.subarray(0, A), this.triangles = new Uint32Array(0), this.halfedges = new Int32Array(0);
      return;
    }
    if (ct(x, S, b, y, w, v) < 0) {
      const k = g, A = b, T = y;
      g = p, b = w, y = v, p = k, w = A, v = T;
    }
    const M = ei(x, S, b, y, w, v);
    this._cx = M.x, this._cy = M.y;
    for (let k = 0; k < i; k++)
      this._dists[k] = gn(t[2 * k], t[2 * k + 1], M.x, M.y);
    oe(this._ids, this._dists, 0, i - 1), this._hullStart = u;
    let E = 3;
    n[u] = e[p] = g, n[g] = e[u] = p, n[p] = e[g] = u, r[u] = 0, r[g] = 1, r[p] = 2, o.fill(-1), o[this._hashKey(x, S)] = u, o[this._hashKey(b, y)] = g, o[this._hashKey(w, v)] = p, this.trianglesLen = 0, this._addTriangle(u, g, p, -1, -1, -1);
    for (let k = 0, A = 0, T = 0; k < this._ids.length; k++) {
      const R = this._ids[k], z = t[2 * R], I = t[2 * R + 1];
      if (k > 0 && Math.abs(z - A) <= Jn && Math.abs(I - T) <= Jn || (A = z, T = I, R === u || R === g || R === p)) continue;
      let F = 0;
      for (let _ = 0, O = this._hashKey(z, I); _ < this._hashSize && (F = o[(O + _) % this._hashSize], !(F !== -1 && F !== n[F])); _++)
        ;
      F = e[F];
      let N = F, B;
      for (; B = n[N], ct(z, I, t[2 * N], t[2 * N + 1], t[2 * B], t[2 * B + 1]) >= 0; )
        if (N = B, N === F) {
          N = -1;
          break;
        }
      if (N === -1) continue;
      let C = this._addTriangle(N, R, n[N], -1, -1, r[N]);
      r[R] = this._legalize(C + 2), r[N] = C, E++;
      let P = n[N];
      for (; B = n[P], ct(z, I, t[2 * P], t[2 * P + 1], t[2 * B], t[2 * B + 1]) < 0; )
        C = this._addTriangle(P, R, B, r[R], -1, r[P]), r[R] = this._legalize(C + 2), n[P] = P, E--, P = B;
      if (N === F)
        for (; B = e[N], ct(z, I, t[2 * B], t[2 * B + 1], t[2 * N], t[2 * N + 1]) < 0; )
          C = this._addTriangle(B, R, N, -1, r[N], r[B]), this._legalize(C + 2), r[B] = C, n[N] = N, E--, N = B;
      this._hullStart = e[R] = N, n[N] = e[P] = R, n[R] = P, o[this._hashKey(z, I)] = R, o[this._hashKey(t[2 * N], t[2 * N + 1])] = N;
    }
    this.hull = new Uint32Array(E);
    for (let k = 0, A = this._hullStart; k < E; k++)
      this.hull[k] = A, A = n[A];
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
    return Math.floor(Qr(t - this._cx, e - this._cy) * this._hashSize) % this._hashSize;
  }
  /**
   * Flip an edge in a pair of triangles if it doesn't satisfy the Delaunay condition.
   *
   * @param {number} a
   * @private
   */
  _legalize(t) {
    const { _triangles: e, _halfedges: n, coords: r } = this;
    let o = 0, i = 0;
    for (; ; ) {
      const a = n[t], c = t - t % 3;
      if (i = c + (t + 2) % 3, a === -1) {
        if (o === 0) break;
        t = Ne[--o];
        continue;
      }
      const f = a - a % 3, l = c + (t + 1) % 3, h = f + (a + 2) % 3, d = e[i], u = e[t], g = e[l], p = e[h];
      if (Zr(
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
        const S = n[h];
        if (S === -1) {
          let y = this._hullStart;
          do {
            if (this._hullTri[y] === h) {
              this._hullTri[y] = t;
              break;
            }
            y = this._hullPrev[y];
          } while (y !== this._hullStart);
        }
        this._link(t, S), this._link(a, n[i]), this._link(i, h);
        const b = f + (a + 1) % 3;
        o < Ne.length && (Ne[o++] = b);
      } else {
        if (o === 0) break;
        t = Ne[--o];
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
  _addTriangle(t, e, n, r, o, i) {
    const a = this.trianglesLen;
    return this._triangles[a] = t, this._triangles[a + 1] = e, this._triangles[a + 2] = n, this._link(a, r), this._link(a + 1, o), this._link(a + 2, i), this.trianglesLen += 3, a;
  }
}
function Qr(s, t) {
  const e = s / (Math.abs(s) + Math.abs(t));
  return (t > 0 ? 3 - e : 1 + e) / 4;
}
function gn(s, t, e, n) {
  const r = s - e, o = t - n;
  return r * r + o * o;
}
function Zr(s, t, e, n, r, o, i, a) {
  const c = s - i, f = t - a, l = e - i, h = n - a, d = r - i, u = o - a, g = c * c + f * f, p = l * l + h * h, x = d * d + u * u;
  return c * (h * x - p * u) - f * (l * x - p * d) + g * (l * u - h * d) < 0;
}
function ti(s, t, e, n, r, o) {
  const i = e - s, a = n - t, c = r - s, f = o - t, l = i * i + a * a, h = c * c + f * f, d = 0.5 / (i * f - a * c), u = (f * l - a * h) * d, g = (i * h - c * l) * d;
  return u * u + g * g;
}
function ei(s, t, e, n, r, o) {
  const i = e - s, a = n - t, c = r - s, f = o - t, l = i * i + a * a, h = c * c + f * f, d = 0.5 / (i * f - a * c), u = s + (f * l - a * h) * d, g = t + (i * h - c * l) * d;
  return { x: u, y: g };
}
function oe(s, t, e, n) {
  if (n - e <= 20)
    for (let r = e + 1; r <= n; r++) {
      const o = s[r], i = t[o];
      let a = r - 1;
      for (; a >= e && t[s[a]] > i; ) s[a + 1] = s[a--];
      s[a + 1] = o;
    }
  else {
    const r = e + n >> 1;
    let o = e + 1, i = n;
    he(s, r, o), t[s[e]] > t[s[n]] && he(s, e, n), t[s[o]] > t[s[n]] && he(s, o, n), t[s[e]] > t[s[o]] && he(s, e, o);
    const a = s[o], c = t[a];
    for (; ; ) {
      do
        o++;
      while (t[s[o]] < c);
      do
        i--;
      while (t[s[i]] > c);
      if (i < o) break;
      he(s, o, i);
    }
    s[e + 1] = s[i], s[i] = a, n - o + 1 >= i - e ? (oe(s, t, o, n), oe(s, t, e, i - 1)) : (oe(s, t, e, i - 1), oe(s, t, o, n));
  }
}
function he(s, t, e) {
  const n = s[t];
  s[t] = s[e], s[e] = n;
}
function ni(s) {
  return s[0];
}
function si(s) {
  return s[1];
}
class ri {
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
      let r = 0;
      for (; this.bs[n] && r < this.width; )
        this.bs[n] & 1 << r && t(n * this.width + r), r++;
    }
    return this;
  }
}
class Qn extends ri {
  constructor(t) {
    super(8, new Uint8Array(Math.ceil(t / 8)).fill(0));
  }
}
function Bt(s) {
  return s % 3 === 2 ? s - 2 : s + 1;
}
function Ft(s) {
  return s % 3 === 0 ? s + 2 : s - 1;
}
function Ve(s, t, e, n, r, o, i, a) {
  const c = ct(s, t, r, o, i, a), f = ct(e, n, r, o, i, a);
  if (c > 0 && f > 0 || c < 0 && f < 0)
    return !1;
  const l = ct(r, o, s, t, e, n), h = ct(i, a, s, t, e, n);
  return l > 0 && h > 0 || l < 0 && h < 0 ? !1 : c === 0 && f === 0 && l === 0 && h === 0 ? !(Math.max(r, i) < Math.min(s, e) || Math.max(s, e) < Math.min(r, i) || Math.max(o, a) < Math.min(t, n) || Math.max(t, n) < Math.min(o, a)) : !0;
}
class ii {
  /**
   * The triangulation object from Delaunator.
   */
  del;
  constructor(t) {
    this.del = t;
  }
}
class te extends ii {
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
    const n = 2 ** 32 - 1, r = t.coords.length >> 1, o = t.triangles.length;
    this.vertMap = new Uint32Array(r).fill(n), this.flips = new Qn(o), this.consd = new Qn(o);
    for (let i = 0; i < o; i++) {
      const a = t.triangles[i];
      this.vertMap[a] === n && this.updateVert(i);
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
    const e = new te({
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
    const o = this.vertMap[t], i = this.maxConstrainSteps();
    let a = 0, c = o;
    do {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const h = n[c], d = Bt(c);
      if (h === e)
        return this.protect(c);
      const u = Ft(c), g = n[u];
      if (g === e)
        return this.protect(d), d;
      if (this.intersectSegments(t, e, g, h)) {
        c = u;
        break;
      }
      c = r[d];
    } while (c !== -1 && c !== o);
    let f = c, l = -1;
    for (; c !== -1; ) {
      if (++a > i)
        throw new Error(
          `Constraining edge [${t}, ${e}] exceeded the iteration limit`
        );
      const h = r[c], d = Ft(c), u = Ft(h), g = Bt(h);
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
          n[g],
          n[u]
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
        n[u]
      ) && (l === -1 && (l = d), l === d))
        throw new Error("Infinite loop: flipped diagonal still intersects");
      n[u] === e ? (f = u, c = l, l = -1) : this.intersectSegments(
        t,
        e,
        n[g],
        n[u]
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
    const { halfedges: e } = this.del, n = this.flips, r = this.consd, o = e.length;
    let i, a = !(t && this.cleaned);
    do {
      i = 0;
      for (let c = 0; c < o; c++) {
        if (r.has(c) || !a && !n.has(c))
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
    const { triangles: n, halfedges: r } = this.del, o = n.length / 3, i = (g, p, x) => {
      const S = t(p), b = t(x);
      return t(g).some((y) => S.includes(y) && b.includes(y));
    }, a = (g) => i(n[g * 3], n[g * 3 + 1], n[g * 3 + 2]), c = (g, p, x, S) => Math.sign(ct(g[p * 2], g[p * 2 + 1], g[x * 2], g[x * 2 + 1], g[S * 2], g[S * 2 + 1])), f = e.map((g) => {
      let p = 0;
      for (let x = 0; x < o; x++) p += c(g, n[x * 3], n[x * 3 + 1], n[x * 3 + 2]);
      return p < 0 ? -1 : 1;
    }), l = (g) => {
      if (this.consd.has(g)) return !1;
      const p = r[g];
      if (p === -1) return !1;
      const x = n[g], S = n[Bt(g)], b = n[Ft(g)], y = n[Ft(p)];
      return e.every((m, w) => c(m, b, x, y) === f[w] && c(m, y, S, b) === f[w]);
    };
    let h = 0, d = !0;
    for (; d; ) {
      d = !1;
      for (let g = 0; g < o; g++)
        if (a(g))
          for (let p = 0; p < 3; p++) {
            const x = g * 3 + p;
            if (!l(x)) continue;
            const S = r[x], b = n[x], y = n[Bt(x)], m = n[Ft(x)], w = n[Ft(S)];
            if (!(i(m, b, w) && i(w, y, m))) {
              this.protect(this.flipDiagonal(x)), h++, d = !0;
              break;
            }
          }
    }
    let u = 0;
    for (let g = 0; g < o; g++) a(g) && u++;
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
    const n = this.vertMap[e], { triangles: r, halfedges: o } = this.del;
    if (!(n < r.length))
      return 1 / 0;
    let i = n, a, c = 0;
    do {
      if (++c > r.length)
        throw new Error(
          `Looking up edge [${t}, ${e}] exceeded the iteration limit`
        );
      if (r[i] === t)
        return i;
      a = Bt(i), i = o[a];
    } while (i !== -1 && i !== n);
    return r[Bt(a)] === t ? -a : 1 / 0;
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
    const o = e[t];
    return o !== -1 && (n.add(t), n.add(o)), !0;
  }
  /**
   * Flip the edge shared by two triangles.
   */
  flipDiagonal(t) {
    const { triangles: e, halfedges: n } = this.del, r = this.flips, o = this.consd, i = n[t], a = Ft(t), c = Bt(t), f = Ft(i), l = Bt(i), h = n[a], d = n[f];
    if (o.has(t))
      throw new Error("Trying to flip a constrained edge");
    return e[t] = e[f], n[t] = d, r.set(t, r.has(f)) || o.set(t, o.has(f)), d !== -1 && (n[d] = t), n[a] = f, e[i] = e[a], n[i] = h, r.set(i, r.has(a)) || o.set(i, o.has(a)), h !== -1 && (n[h] = i), n[f] = a, this.markFlip(t), this.markFlip(c), this.markFlip(i), this.markFlip(l), r.add(a), o.delete(a), r.add(f), o.delete(f), this.updateVert(t), this.updateVert(c), this.updateVert(i), this.updateVert(l), a;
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
    const o = this.del.coords;
    return je(
      o[t * 2],
      o[t * 2 + 1],
      o[e * 2],
      o[e * 2 + 1],
      o[n * 2],
      o[n * 2 + 1],
      o[r * 2],
      o[r * 2 + 1]
    ) < 0;
  }
  /**
   * Whether the triangles sharing edg conform to the Delaunay condition.
   */
  isDelaunay(t) {
    const { triangles: e, halfedges: n } = this.del, r = n[t];
    if (r === -1)
      return !0;
    const o = e[Ft(t)], i = e[t], a = e[Bt(t)], c = e[Ft(r)];
    return !this.inCircle(o, i, a, c);
  }
  /**
   * Update the vertex -> incoming edge map.
   */
  updateVert(t) {
    const { triangles: e, halfedges: n } = this.del, r = this.vertMap, o = e[t];
    let i = Ft(t), a = n[i];
    for (; a !== -1 && a !== t; )
      i = Ft(a), a = n[i];
    return r[o] = i, i;
  }
  /**
   * Whether the segments between vertices intersect.
   */
  intersectSegments(t, e, n, r) {
    const o = this.del.coords;
    return t === n || t === r || e === n || e === r ? !1 : Ve(
      o[t * 2],
      o[t * 2 + 1],
      o[e * 2],
      o[e * 2 + 1],
      o[n * 2],
      o[n * 2 + 1],
      o[r * 2],
      o[r * 2 + 1]
    );
  }
  static intersectSegments = Ve;
}
const Zn = 1e12, ts = 500;
function we(s) {
  if (!Array.isArray(s)) return !1;
  const [t, e] = s;
  return typeof t == "number" && typeof e == "number" && Number.isFinite(t) && Number.isFinite(e) && Math.abs(t) <= Zn && Math.abs(e) <= Zn;
}
const Sn = "pairs of finite numbers with absolute values at most 1e12";
function En(s, t) {
  const e = Math.max(s, t);
  return e > ts ? `too many bends (${e} on one side; at most ${ts})` : void 0;
}
function Te(s, t, e) {
  return vn(s, t, e).tin;
}
function vn(s, t, e, n, r) {
  if (t || (t = []), typeof s != "object" || s.type !== "FeatureCollection")
    throw "Argument points must be FeatureCollection";
  if (!Array.isArray(t)) throw "Argument points must be Array of Array";
  const o = s.features.map(
    (p) => p.geometry.coordinates
  );
  for (let p = 0; p < o.length; p++)
    if (!we(o[p]))
      throw new Error(
        `Invalid point at points.features[${p}]: coordinates must be ${Sn}`
      );
  let i = r?.snapshot ? te.restore(r.snapshot) : void 0;
  const a = i ? void 0 : Ge.from(o);
  let c = i ? i.del : a, f = 0, l;
  const h = [];
  if (c.triangles.length !== 0 && (t.length !== 0 || n)) {
    if (!i) {
      i = new te(c);
      try {
        i.constrainAll(t);
      } catch (S) {
        if (!n?.allowUnusableBoundary) throw S;
        return { tin: xt([]), remaining: 0, hasBoundary: !1, hull: [] };
      }
      r && (r.snapshot = i.snapshot());
    }
    const p = n ? r?.snapshot ?? i.snapshot() : void 0, x = (S) => {
      const b = te.restore(p);
      return b.constrainAll(S), b;
    };
    for (const S of n?.hull ?? [])
      try {
        i.constrainOne(S[0], S[1]), h.push(S);
      } catch {
        i = x(h);
      }
    n?.boundary && (l = oi(i, n.boundary), l || (i = x(h))), n && ({ remaining: f } = i.forbidGroupTriangles(
      n.groupsOf,
      n.planes
    ), f -= l?.size ?? 0), c = i.del;
  }
  const d = [];
  for (let p = 0; p < c.triangles.length; p += 3)
    l?.has(p / 3) || d.push([c.triangles[p], c.triangles[p + 1], c.triangles[p + 2]]);
  const u = ["a", "b", "c"];
  return { tin: xt(
    d.map((p) => {
      const x = {}, S = p.map((b, y) => {
        const m = s.features[b], w = m.geometry.coordinates, v = [w[0], w[1]];
        return w.length === 3 ? v[2] = w[2] : x[u[y]] = m.properties[e], v;
      });
      return S[3] = S[0], ye([S], x);
    })
  ), remaining: f, hasBoundary: l !== void 0, hull: h };
}
function oi(s, t) {
  try {
    s.constrainAll(t);
  } catch {
    return;
  }
  const e = new Map(t), { triangles: n, halfedges: r } = s.del, o = (f) => {
    const l = n[f], h = n[Bt(f)];
    return e.get(l) === h || e.get(h) === l;
  }, i = /* @__PURE__ */ new Set(), a = [], c = (f) => {
    const l = Math.floor(f / 3);
    i.has(l) || (i.add(l), a.push(l));
  };
  for (let f = 0; f < r.length; f++)
    r[f] === -1 && !o(f) && c(f);
  for (let f = 0; f < a.length; f++)
    for (let l = a[f] * 3; l < a[f] * 3 + 3; l++) {
      if (!e.has(n[l])) return;
      r[l] !== -1 && !o(l) && c(r[l]);
    }
  return i;
}
function se(s) {
  const t = /* @__PURE__ */ new Set(), e = [];
  if (s.forEach(([c, f], l) => {
    const h = `${c}:${f}`;
    t.has(h) || (t.add(h), e.push({ i: l, x: c, y: f }));
  }), e.length < 3) return [];
  const n = (c, f, l) => ct(c.x, c.y, f.x, f.y, l.x, l.y), r = [...e].sort((c, f) => c.x - f.x || c.y - f.y), o = (c) => {
    const f = [];
    for (const l of c) {
      for (; f.length >= 2 && n(f[f.length - 2], f[f.length - 1], l) <= 0; ) f.pop();
      f.push(l);
    }
    return f.pop(), f;
  }, i = [...o(r), ...o([...r].reverse())];
  if (i.length < 3) return [];
  const a = [];
  for (let c = 0; c < i.length; c++) {
    const f = i[c], l = i[(c + 1) % i.length], h = l.x - f.x, d = l.y - f.y, u = h * h + d * d, g = e.filter((x) => x !== f && x !== l && n(f, l, x) === 0).map((x) => ({ r: x, t: ((x.x - f.x) * h + (x.y - f.y) * d) / u })).filter(({ t: x }) => x > 0 && x < 1).sort((x, S) => x.t - S.t).map(({ r: x }) => x), p = [f, ...g, l];
    for (let x = 0; x + 1 < p.length; x++) a.push([p[x].i, p[x + 1].i]);
  }
  return a;
}
function de([s, t]) {
  return s < t ? `${s}-${t}` : `${t}-${s}`;
}
function Lt(s, t, e) {
  return ne(s, { target: { geom: t, index: e } });
}
function Zt(s) {
  return ne(s.properties.target.geom, {
    target: {
      geom: s.geometry.coordinates,
      index: s.properties.target.index
    }
  });
}
function es(s, t) {
  const e = s.length, n = t.geometry.coordinates;
  return Array.from({ length: e }, (r, o) => o).map((r) => {
    const o = (r + 1) % e, i = s[r], a = s[o], c = i.geometry.coordinates, f = Math.atan2(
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
    }, d = xt([
      ye([l], h)
    ]);
    return [f, d];
  }).reduce(
    (r, o) => (r[0].push(o[0]), r[1].push(o[1]), r),
    [[], []]
  );
}
const _n = [0.1, 0.15, 0.225, 0.34, 0.5];
function ai(s, t) {
  return t ? s.hasBoundary !== t.hasBoundary ? s.hasBoundary : s.diagnostics.boundaryTriangleFlips < t.diagnostics.boundaryTriangleFlips : !0;
}
function ns(s, t, e) {
  return Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1]));
}
function Le(s, t = -1) {
  let e = 0;
  for (const n of s.features) {
    const { a: r, b: o, c: i } = n.properties;
    if (![r, o, i].some(
      ({ index: h }) => typeof h == "string" && h.startsWith("b")
    ))
      continue;
    const [a, c, f] = n.geometry.coordinates[0];
    ns(a, c, f) * ns(r.geom, o.geom, i.geom) * t <= 0 && e++;
  }
  return e;
}
function fe(s, t, e) {
  if (s.some(([i, a]) => i === t[0] && a === t[1])) return !1;
  const n = s.map(
    ([i, a]) => Math.atan2(a - t[1], i - t[0])
  ), r = 2 * Math.PI;
  let o = 0;
  for (let i = 0; i < n.length; i++) {
    const c = (e * (n[(i + 1) % n.length] - n[i]) + r) % r;
    if (!(c > 0 && c < Math.PI)) return !1;
    o += c;
  }
  return Math.abs(o - r) < 1e-6;
}
function ci(s, t) {
  const e = new Set(
    t.forw.map(({ geometry: r }) => String(r.coordinates))
  ), n = new Set(
    t.bakw.map(({ geometry: r }) => String(r.coordinates))
  );
  return s.filter(({ forw: r, bakw: o }) => {
    const i = String(r), a = String(o);
    return e.has(i) || n.has(a) ? !1 : (e.add(i), n.add(a), !0);
  });
}
function ss(s, t, e, n, r, o = /* @__PURE__ */ new Set(), i) {
  const { minx: a, maxx: c, miny: f, maxy: l, centroid: h } = s, d = c - a, u = l - f, g = e.forw.length, p = Array.from({ length: g }, () => []);
  let x = 1;
  for (const [M, E] of e.edges)
    M < n && p[M].push(x), p[E].push(x), E < n && x++;
  const S = (M) => M.slice(0, g).map(({ geometry: E }) => E.coordinates), b = se(S(e.forw)), y = {
    forw: b.filter((M) => !o.has(de(M))),
    bakw: se(S(e.bakw))
  }, m = [0], w = (M) => M >= g ? m : p[M];
  let v;
  for (const M of _n) {
    const E = i?.get(M) ?? { forwReuse: {} };
    i?.set(M, E);
    const k = E.vertices ?? (E.vertices = ci(
      t(
        {
          ...s,
          minx: a - M * d,
          maxx: c + M * d,
          miny: f - M * u,
          maxy: l + M * u
        },
        !0
      ),
      e
    ));
    if (r && (k.length < 4 || !k.every(({ bakw: X }) => X.every(Number.isFinite)))) continue;
    const A = k.map(
      ({ forw: X, bakw: Y }, q) => Lt(X, Y, `b${q}`)
    ), T = xt([...e.forw, ...A]), R = xt([
      ...e.bakw,
      ...A.map(Zt)
    ]), z = [T, R].map(
      ({ features: X }) => Float64Array.from(
        X.flatMap(
          ({
            geometry: {
              coordinates: [Y, q]
            }
          }) => [Y, q]
        )
      )
    ), F = r !== void 0 || fe(
      k.map((X) => X.forw),
      h.forw,
      -1
    ) && fe(
      k.map((X) => X.bakw),
      h.bakw,
      1
    ) ? k.map((X, Y) => [
      g + Y,
      g + (Y + 1) % k.length
    ]) : void 0, N = { groupsOf: w, planes: z, boundary: F, allowUnusableBoundary: r !== void 0 }, B = r?.orientation ?? -1, C = vn(
      T,
      e.edges,
      "target",
      { ...N, hull: y.forw },
      E.forwReuse
    ), P = E.geographic ?? (E.geographic = (() => {
      const X = vn(R, e.edges, "target", {
        ...N,
        hull: y.bakw
      });
      return { built: X, flips: Le(X.tin, B) };
    })()), _ = P.built, O = C.tin, L = {
      ..._.tin,
      features: [..._.tin.features]
    }, V = Le(O, B) + P.flips, U = {
      vertices: k,
      forw: O,
      bakw: L,
      diagnostics: {
        margin: M,
        boundaryTriangleFlips: V,
        remainingForbiddenTriangles: C.remaining + _.remaining
      },
      hasMapBoundary: C.hasBoundary,
      hasBoundary: C.hasBoundary && _.hasBoundary,
      forwHull: { all: b, applied: C.hull }
    };
    if (r) {
      if (r.accept(U)) return U;
      continue;
    }
    if (V === 0 && U.hasBoundary)
      return U;
    ai(U, v) && (v = U);
  }
  return v;
}
const rs = 1e-9;
function fi(s, t) {
  const e = [[], [], [], []], n = [];
  return Object.keys(s).forEach((r) => {
    const o = s[r], i = o.forw, a = o.bakw, c = [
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
function qs(s) {
  let t = 1 / 0, e = 0, n = 0;
  return s.forEach((r) => {
    const { forw: o, bakw: i } = r, a = Math.hypot(o[0], o[1]), c = Math.hypot(i[0], i[1]);
    if (c === 0) return;
    const f = a / c, l = Math.atan2(o[0], o[1]) - Math.atan2(i[0], i[1]);
    t = Math.min(t, f), e += Math.cos(l), n += Math.sin(l);
  }), isFinite(t) ? [t, Math.atan2(n, e)] : [1, 0];
}
const li = 0.6, hi = 3, ui = 0.5;
function di(s) {
  let t = 0, e = 0, n = 0, r = 0;
  if (s.forEach(({ forw: i, bakw: a }) => {
    t += i[1] * a[1] + i[0] * a[0], e += i[0] * a[1] - i[1] * a[0], n += a[0] * a[0] + a[1] * a[1], r += i[0] * i[0] + i[1] * i[1];
  }), !(!(n > 0 && r > 0) || !(Math.hypot(t, e) / Math.sqrt(r * n) >= ui)))
    return [Math.hypot(t, e) / n, Math.atan2(e, t)];
}
function gi(s) {
  const t = (r) => Math.hypot(r.forw[0], r.forw[1]), e = Math.max(...s.map(t)), n = s.filter((r) => t(r) >= li * e);
  return di(n.length >= hi ? n : s) ?? qs(s);
}
function pi(s, t, e, n) {
  const { perQuad: r, aggregate: o } = fi(s, t), i = r.every((l) => l.length > 0), a = e === "birdeye" ? i ? r : [o] : [o], c = n === "farLsq" ? gi : qs, f = a.map((l) => c(l));
  return f.length === 1 ? [f[0], f[0], f[0], f[0]] : f;
}
function mi(s, t) {
  let e = 0;
  return s[0] > t[0] && (e += 1), s[1] > t[1] && (e += 2), e;
}
function wi(s, t, e) {
  const n = [
    s[0] - t.forw[0],
    s[1] - t.forw[1]
  ], o = Math.sqrt(n[0] ** 2 + n[1] ** 2) / e[0], i = Math.atan2(n[0], n[1]) - e[1];
  return [
    t.bakw[0] + o * Math.sin(i),
    t.bakw[1] - o * Math.cos(i)
  ];
}
function vi(s, t, e, n) {
  const r = t[0] - s[0], o = t[1] - s[1];
  if (Math.abs(r) < 1e-12 && Math.abs(o) < 1e-12) return null;
  const i = n[0] - e[0], a = n[1] - e[1], c = e[0] - s[0], f = e[1] - s[1], l = r * a - o * i;
  if (Math.abs(l) < 1e-12) return null;
  const h = (c * a - f * i) / l, d = (c * o - f * r) / l;
  return h <= 1e-10 || d < -1e-10 || d > 1 + 1e-10 ? null : { t: h, point: [s[0] + h * r, s[1] + h * o] };
}
function bi(s, t, e) {
  const n = e.length;
  let r = -1 / 0, o = null;
  for (let i = 0; i < n; i++) {
    const a = (i + 1) % n, c = vi(
      s,
      t,
      e[i].bakw,
      e[a].bakw
    );
    c && c.t > r && (r = c.t, o = c.point);
  }
  return o;
}
function $e(s, t) {
  return Math.floor(bn(s, t) / 10) % 36;
}
function bn(s, t) {
  const n = Math.atan2(s[0] - t[0], s[1] - t[1]) * (180 / Math.PI);
  return n < 0 ? n + 360 : n;
}
function is(s, t, e, n, r, o) {
  const i = t[0] - s[0], a = t[1] - s[1];
  if (i === 0 && a === 0) return null;
  const c = [];
  if (i !== 0)
    for (const l of [e, n]) {
      const h = (l - s[0]) / i;
      if (h > 0) {
        const d = s[1] + h * a;
        d >= r && d <= o && c.push({ t: h, x: l, y: d });
      }
    }
  if (a !== 0)
    for (const l of [r, o]) {
      const h = (l - s[1]) / a;
      if (h > 0) {
        const d = s[0] + h * i;
        d >= e && d <= n && c.push({ t: h, x: d, y: l });
      }
    }
  if (c.length === 0) return null;
  c.sort((l, h) => l.t - h.t);
  const f = c[0];
  return [f.x, f.y];
}
function yi(s, t, e, n) {
  const r = s[0], o = s[1], i = t[0], a = t[1], c = e[0], f = e[1], l = n[0], h = n[1];
  if (!(Number.isFinite(r) && Number.isFinite(o) && Number.isFinite(i) && Number.isFinite(a) && Number.isFinite(c) && Number.isFinite(f) && Number.isFinite(l) && Number.isFinite(h)) || r === c || r === l || i === c || i === l || r === i && o === a || c === l && f === h) {
    const O = Cr(Bn([s, t]), Bn([e, n]));
    return O.features.length > 0 && O.features[0].geometry ? O.features[0].geometry.coordinates : null;
  }
  const d = r > i || r === i && o > a, u = d ? i : r, g = d ? a : o, p = d ? r : i, x = d ? o : a, S = c > l || c === l && f > h, b = S ? l : c, y = S ? h : f, m = S ? c : l, w = S ? f : h;
  let v, M, E, k, A, T, R, z;
  if (u < b) {
    if (p < b) return null;
    v = b, M = y, E = m, k = w, A = u, T = g, R = p, z = x;
  } else {
    if (m < u) return null;
    v = u, M = g, E = p, k = x, A = b, T = y, R = m, z = w;
  }
  const I = ct(v, M, E, k, A, T), F = ct(v, M, E, k, R, z);
  if (I > 0 && F > 0 || I < 0 && F < 0) return null;
  const N = (z - T) * (E - v) - (R - A) * (k - M), B = (R - A) * (M - T) - (z - T) * (v - A), C = (E - v) * (M - T) - (k - M) * (v - A);
  if (N === 0) return null;
  const P = B / N, _ = C / N;
  return P >= 0 && P <= 1 && _ >= 0 && _ <= 1 ? [v + P * (E - v), M + P * (k - M)] : null;
}
function os(s, t, e) {
  const n = s.length, r = new Array(n).fill(1);
  for (const o of t)
    for (let i = 0; i < n; i++) {
      const a = (i + 1) % n, c = yi(
        s[i].bakw,
        s[a].bakw,
        e.bakw,
        o.bakw
      );
      if (c) {
        const f = Math.sqrt(
          Math.pow(o.bakw[0] - e.bakw[0], 2) + Math.pow(o.bakw[1] - e.bakw[1], 2)
        ), l = Math.sqrt(
          Math.pow(c[0] - e.bakw[0], 2) + Math.pow(c[1] - e.bakw[1], 2)
        ), h = f / l;
        h > r[i] && (r[i] = h), h > r[a] && (r[a] = h);
      }
    }
  s.forEach((o, i) => {
    const a = r[i];
    o.bakw = [
      (o.bakw[0] - e.bakw[0]) * a + e.bakw[0],
      (o.bakw[1] - e.bakw[1]) * a + e.bakw[1]
    ];
  });
}
function An(s, t, e, n, r) {
  const { convexBuf: o, centroid: i, allGcps: a, minx: c, maxx: f, miny: l, maxy: h } = s, d = r ? void 0 : pi(o, i, t, n), g = [
    [c, l],
    [f, l],
    [f, h],
    [c, h]
  ].map((E) => ({
    forw: E,
    bakw: r ? r(E) : wi(
      E,
      i,
      d[mi(E, i.forw)]
    )
  }));
  if (g.sort(
    (E, k) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(k.forw[0] - i.forw[0], k.forw[1] - i.forw[1])
  ), r || os(g, a, i), !e || s.ring?.cornersOnly) return g;
  const p = 4, x = g.map(
    (E) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1])
  ), S = g.map(
    (E) => Math.atan2(
      E.bakw[0] - i.bakw[0],
      -(E.bakw[1] - i.bakw[1])
    )
  );
  function b(E) {
    for (let k = 0; k < p; k++) {
      const A = (k + 1) % p, T = x[k], R = k < p - 1 ? x[A] : x[A] + 2 * Math.PI;
      let z = E;
      for (; z < T; ) z += 2 * Math.PI;
      for (; z >= T + 2 * Math.PI; ) z -= 2 * Math.PI;
      if (z >= T && z < R)
        return { i: k, j: A, frac: (z - T) / (R - T) };
    }
    return { i: 0, j: 1, frac: 0 };
  }
  function y(E) {
    const { i: k, j: A, frac: T } = b(E), R = S[k];
    let I = S[A] - R;
    for (; I > Math.PI; ) I -= 2 * Math.PI;
    for (; I < -Math.PI; ) I += 2 * Math.PI;
    return R + T * I;
  }
  const m = new Set(
    g.map(
      (E) => Math.floor(bn(E.forw, i.forw) / 10) % 36
    )
  ), w = a.map((E) => ({
    forw: E.forw,
    bakw: E.bakw,
    angleDeg: bn(E.forw, i.forw),
    forwDist: Math.hypot(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1])
  })), v = [];
  for (let E = 0; E < 36; E++) {
    if (m.has(E) || s.ring?.skipBins?.has(E)) continue;
    const k = E * 10, A = w.filter((_) => {
      if (_.forwDist === 0) return !1;
      const O = ((_.angleDeg - k) % 360 + 360) % 360;
      return O < 10 + rs || O > 360 - rs;
    });
    let T = null;
    if (A.length > 0) {
      const _ = A.reduce((O, L) => L.forwDist > O.forwDist ? L : O);
      T = is(i.forw, _.forw, c, f, l, h);
    }
    if (!T) {
      const _ = (k + 5) % 360 * (Math.PI / 180), O = [
        i.forw[0] + Math.sin(_),
        i.forw[1] + Math.cos(_)
      ];
      T = is(i.forw, O, c, f, l, h);
    }
    if (!T) continue;
    const [R, z] = T, I = 1e-9 * Math.max(f - c, h - l);
    if ([...g, ...v].some(
      (_) => Math.abs(_.forw[0] - R) <= I && Math.abs(_.forw[1] - z) <= I
    )) continue;
    if (r) {
      v.push({ forw: T, bakw: r(T) });
      continue;
    }
    const F = [T[0] - i.forw[0], T[1] - i.forw[1]], N = Math.atan2(F[0], F[1]), B = y(N), C = [
      i.bakw[0] + Math.sin(B),
      i.bakw[1] - Math.cos(B)
    ], P = bi(i.bakw, C, g);
    P && v.push({ forw: T, bakw: P });
  }
  const M = [...g, ...v];
  return M.sort(
    (E, k) => Math.atan2(E.forw[0] - i.forw[0], E.forw[1] - i.forw[1]) - Math.atan2(k.forw[0] - i.forw[0], k.forw[1] - i.forw[1])
  ), r || os(M, a, i), M;
}
function Ys(s, t = !1) {
  return An(s, "plain", t, t ? "farLsq" : "min");
}
function js(s, t = !1) {
  return An(s, "birdeye", t, "min");
}
function Gs(s, t) {
  const e = /* @__PURE__ */ new Set();
  return An(s, "plain", !0, "min", t).filter(({ forw: [n, r] }) => {
    const o = `${n}:${r}`;
    return e.has(o) ? !1 : (e.add(o), !0);
  });
}
const as = (s) => typeof s == "string" && s.startsWith("b");
function xi(s, t) {
  const e = (n, r) => {
    for (let o = 0; o < 3; o++) {
      const i = n.g[o], a = n.g[(o + 1) % 3];
      if (r.g.every((c) => n.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(s, t) && !e(t, s);
}
function ki(s) {
  const t = s.features.map((a) => {
    const { a: c, b: f, c: l } = a.properties, h = [c.geom, f.geom, l.geom], d = a.geometry.coordinates[0].slice(0, 3), u = h.map(([S]) => S), g = h.map(([, S]) => S), p = Math.sign(ct(d[0][0], d[0][1], d[1][0], d[1][1], d[2][0], d[2][1])), x = Math.sign(ct(h[0][0], h[0][1], h[1][0], h[1][1], h[2][0], h[2][1]));
    return {
      ids: [c.index, f.index, l.index],
      f: d,
      g: h,
      sign: x,
      ratio: p * x,
      aux: [c.index, f.index, l.index].some(as),
      minx: Math.min(...u),
      maxx: Math.max(...u),
      miny: Math.min(...g),
      maxy: Math.max(...g)
    };
  }), e = t.map((a) => a.ratio), n = e.reduce((a, c) => a + c, 0) < 0 ? -1 : 1, r = /* @__PURE__ */ new Set();
  t.forEach((a, c) => {
    a.aux && (e[c] === 0 || e[c] !== n) && r.add(c);
  });
  const o = t.map((a, c) => c).sort((a, c) => t[a].minx - t[c].minx);
  for (let a = 0; a < o.length; a++) {
    const c = t[o[a]];
    if (c.sign !== 0)
      for (let f = a + 1; f < o.length; f++) {
        const l = t[o[f]];
        if (l.minx >= c.maxx) break;
        l.sign === 0 || l.miny >= c.maxy || c.miny >= l.maxy || !c.aux && !l.aux || xi(c, l) && (r.add(o[a]), r.add(o[f]));
      }
  }
  const i = /* @__PURE__ */ new Map();
  for (const a of r)
    t[a].ids.forEach((c, f) => {
      as(c) && i.set(String(c), t[a].f[f]);
    });
  return [...i.values()];
}
function ia(s) {
  return Ce(s, 1 / 0);
}
const cs = 1e5, Mi = 16;
function Ce(s, t) {
  return Si(s), new Ei(s).findSegmentIntersections(t).map(
    (r) => ne([r.x, r.y])
  );
}
function Si(s) {
  for (let t = 0, e = s.length; t < e; t++) {
    const n = s[t];
    ve(n) || ee(
      "findIntersections() received invalid coordinates:",
      `line=${t}`,
      `points=${n}`
    );
    for (let r = 0, o = n.length; r < o; r++) {
      const i = n[r];
      (!ve(i) || !Number.isFinite(i[0]) || !Number.isFinite(i[1])) && ee(
        "findIntersections() received non-finite coordinates:",
        `line=${t}`,
        `point=${r}`,
        `coordinates=${JSON.stringify(i)}`
      );
    }
  }
}
class Ei {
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
    const e = [], n = [], r = t.map((o) => {
      const i = o ? o.length : 0;
      for (let a = 0; a < i; a++)
        e.push(o[a][0]), n.push(o[a][1]);
      return i;
    });
    this.initXYData(r, e, n);
  }
  initXYData(t, e, n) {
    const r = t.length;
    this._xx = new Float64Array(e), this._yy = new Float64Array(n), this._nn = new Uint32Array(t), this._zz = null, this._zlimit = 0, this._filteredArcIter = null, this._ii = new Uint32Array(r);
    let o = 0;
    for (let i = 0; i < r; i++)
      this._ii[i] = o, o += t[i];
    (o != this._xx.length || this._xx.length != this._yy.length) && ee("ArcCollection#initXYData() Counting error"), this.initBounds(), this._arcIter = new Yi(this._xx, this._yy);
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
    const r = n.length, o = new Float64Array(r * 4), i = new be();
    let a = 0, c, f, l;
    for (let h = 0; h < r; h++)
      c = n[h], c > 0 && (f = h * 4, l = ji(t, e, a, c), o[f++] = l[0], o[f++] = l[1], o[f++] = l[2], o[f] = l[3], a += c, i.mergeBounds(l));
    return {
      bb: o,
      bounds: i
    };
  }
  getBounds() {
    return this._allBounds ? this._allBounds.clone() : new be();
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
    const n = t >= 0, r = n ? t : ~t, o = this.getRetainedInterval(), i = this._nn[r], a = n ? 1 : -1;
    let c = n ? this._ii[r] : this._ii[r] + i - 1, f = c, l = 0;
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
      (r, o, i, a) => {
        t += Math.abs(i[r] - i[o]), e += Math.abs(a[r] - a[o]);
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
    const e = this.getBounds(), n = e.ymin || 0, r = (e.ymax || 0) - n, o = this.calcSegmentIntersectionStripeCount(), i = new Uint32Array(o), a = o > 1 ? (y) => Math.floor((o - 1) * (y - n) / r) : () => 0, c = o + 1;
    let f;
    this.forEachSegment(
      (y, m, w, v) => {
        let M = a(v[y]);
        const E = a(v[m]);
        let k = 0;
        for (; i[M] = i[M] + 2, M != E; )
          k++, k > c && ee(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const l = this.getUint32Array(Ii(i));
    let h = 0;
    const d = [];
    Ni(i, (y) => {
      const m = h;
      h += y, d.push(l.subarray(m, h));
    }), Ti(i, 0), this.forEachSegment(
      (y, m, w, v) => {
        let M = a(v[y]);
        const E = a(v[m]);
        let k, A, T = 0;
        for (; k = i[M], i[M] = k + 2, A = d[M], A[k] = y, A[k + 1] = m, M != E; )
          T++, T > c && ee(
            "findSegmentIntersections() exceeded the stripe iteration limit:",
            `stripeCount=${o}`,
            `s1=${M}`,
            `s2=${E}`
          ), M += E > M ? 1 : -1;
      }
    );
    const u = this.getVertexData(), g = t * Mi;
    let p = 0;
    const x = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), b = (y) => {
      p++;
      const m = qi(y);
      return x.has(m) || (x.add(m), S.set(`${y.x}:${y.y}`, y)), S.size >= t || p >= g;
    };
    if (u.xx && u.yy)
      for (f = 0; f < o && !Fi(d[f], u.xx, u.yy, b); f++)
        ;
    return Array.from(S.values());
  }
}
function ee(...s) {
  const t = s.join(" ");
  throw new Error(t);
}
function ve(s) {
  return s ? Ai(s) ? !0 : _i(s) ? !1 : s.length === 0 ? !0 : s.length > 0 : !1;
}
function _i(s) {
  return s != null && s.toString === String.prototype.toString;
}
function Ai(s) {
  return Array.isArray(s);
}
function Ii(s, t) {
  ve(s) || ee("utils.sum() expects an array, received:", s);
  let e = 0, n;
  for (let r = 0, o = s.length; r < o; r++)
    n = s[r], n && (e += n);
  return e;
}
function Ni(s, t, e) {
  if (!ve(s))
    throw new Error(`#forEach() takes an array-like argument. ${s}`);
  for (let n = 0, r = s.length; n < r; n++)
    t.call(e, s[n], n);
}
function Ti(s, t) {
  for (let e = 0, n = s.length; e < n; e++)
    s[e] = t;
  return s;
}
function Fi(s, t, e, n) {
  const r = s.length - 2;
  let o, i, a, c, f, l, h, d, u, g, p, x, S, b, y, m, w;
  for (Xi(t, s), m = 0; m < r; ) {
    for (o = s[m], i = s[m + 1], f = t[o], l = t[i], u = e[o], g = e[i], w = m; w < r && (w += 2, a = s[w], h = t[a], !(l < h)); ) {
      if (p = e[a], c = s[w + 1], d = t[c], x = e[c], u >= p) {
        if (u > x && g > p && g > x) continue;
      } else if (u < x && g < p && g < x) continue;
      if (!(o == a || o == c || i == a || i == c) && (S = Oi(
        f,
        u,
        l,
        g,
        h,
        p,
        d,
        x
      ), S && (b = [o, i], y = [a, c], n(ls(S, b, y, t, e)) || S.length == 4 && n(ls(S.slice(2), b, y, t, e)))))
        return !0;
    }
    m += 2;
  }
  return !1;
}
function Oi(s, t, e, n, r, o, i, a) {
  const c = Bi(s, t, e, n, r, o, i, a);
  let f = null;
  return c && (f = Ri(s, t, e, n, r, o, i, a), f ? $i(s, t, e, n, r, o, i, a) && (f = null) : f = Li(s, t, e, n, r, o, i, a)), f;
}
function Bi(s, t, e, n, r, o, i, a) {
  return ge(s, t, e, n, r, o) * ge(s, t, e, n, i, a) <= 0 && ge(r, o, i, a, s, t) * ge(r, o, i, a, e, n) <= 0;
}
function ge(s, t, e, n, r, o) {
  return Ws(s - r, t - o, e - r, n - o);
}
function Ws(s, t, e, n) {
  return s * n - t * e;
}
function Ri(s, t, e, n, r, o, i, a) {
  let c = Fe(s, t, e, n, r, o, i, a), f;
  return c && (f = Di(c[0], c[1], s, t, e, n, r, o, i, a), f == 1 ? c = Fe(e, n, s, t, r, o, i, a) : f == 2 ? c = Fe(r, o, i, a, s, t, e, n) : f == 3 && (c = Fe(i, a, r, o, s, t, e, n))), c && Vi(c, s, t, e, n, r, o, i, a), c;
}
function Fe(s, t, e, n, r, o, i, a) {
  const c = Ws(e - s, n - t, i - r, a - o), f = 1e-18;
  let l;
  if (c === 0) return null;
  const h = ge(r, o, i, a, s, t) / c;
  return c <= f && c >= -f ? l = Pi(s, t, e, n, r, o, i, a) : l = [s + h * (e - s), t + h * (n - t)], l;
}
function Pi(s, t, e, n, r, o, i, a) {
  let c = null;
  return !$t(s, r, i) && !$t(t, o, a) ? c = [s, t] : !$t(e, r, i) && !$t(n, o, a) ? c = [e, n] : !$t(r, s, e) && !$t(o, t, n) ? c = [r, o] : !$t(i, s, e) && !$t(a, t, n) && (c = [i, a]), c;
}
function $t(s, t, e) {
  let n;
  return t < e ? n = s < t || s > e : t > e ? n = s > t || s < e : n = s != t, n;
}
function Di(s, t, ...e) {
  let n = -1, r = 1 / 0, o;
  for (let i = 0, a = 0, c = e.length; a < c; i++, a += 2)
    o = Ci(s, t, e[a], e[a + 1]), o < r && (r = o, n = i);
  return n;
}
function Ci(s, t, e, n) {
  const r = s - e, o = t - n;
  return r * r + o * o;
}
function Vi(s, t, e, n, r, o, i, a, c) {
  let f = s[0], l = s[1];
  f = Oe(f, t, n), f = Oe(f, o, a), l = Oe(l, e, r), l = Oe(l, i, c), s[0] = f, s[1] = l;
}
function Oe(s, t, e) {
  let n;
  return $t(s, t, e) && (n = Math.abs(s - t) < Math.abs(s - e) ? t : e, s = n), s;
}
function Li(s, t, e, n, r, o, i, a) {
  const c = Math.min(s, e, r, i), f = Math.max(s, e, r, i), l = Math.min(t, n, o, a), h = Math.max(t, n, o, a), d = h - l > f - c;
  let u = [];
  return (d ? Wt(t, l, h) : Wt(s, c, f)) && u.push(s, t), (d ? Wt(n, l, h) : Wt(e, c, f)) && u.push(e, n), (d ? Wt(o, l, h) : Wt(r, c, f)) && u.push(r, o), (d ? Wt(a, l, h) : Wt(i, c, f)) && u.push(i, a), (u.length != 2 && u.length != 4 || u.length == 4 && u[0] == u[2] && u[1] == u[3]) && (u = null), u;
}
function $i(s, t, e, n, r, o, i, a) {
  return s == r && t == o || s == i && t == a || e == r && n == o || e == i && n == a;
}
function Wt(s, t, e) {
  return s > t && s < e;
}
function Xi(s, t) {
  zi(s, t), Ks(s, t, 0, t.length - 2);
}
function zi(s, t) {
  for (let e = 0, n = t.length; e < n; e += 2)
    s[t[e]] > s[t[e + 1]] && Ui(t, e, e + 1);
}
function Ui(s, t, e) {
  const n = s[t];
  s[t] = s[e], s[e] = n;
}
function Ks(s, t, e, n) {
  let r = e, o = n, i, a;
  for (; r < n; ) {
    for (i = s[t[e + n >> 2 << 1]]; r <= o; ) {
      for (; s[t[r]] < i; ) r += 2;
      for (; s[t[o]] > i; ) o -= 2;
      r <= o && (a = t[r], t[r] = t[o], t[o] = a, a = t[r + 1], t[r + 1] = t[o + 1], t[o + 1] = a, r += 2, o -= 2);
    }
    if (o - e < 40 ? fs(s, t, e, o) : Ks(s, t, e, o), n - r < 40) {
      fs(s, t, r, n);
      return;
    }
    e = r, o = n;
  }
}
function fs(s, t, e, n) {
  let r, o;
  for (let i = e + 2; i <= n; i += 2) {
    r = t[i], o = t[i + 1];
    let a;
    for (a = i - 2; a >= e && s[r] < s[t[a]]; a -= 2)
      t[a + 2] = t[a], t[a + 3] = t[a + 1];
    t[a + 2] = r, t[a + 3] = o;
  }
}
function ls(s, t, e, n, r) {
  const o = s[0], i = s[1];
  t = hs(o, i, t[0], t[1], n, r), e = hs(o, i, e[0], e[1], n, r);
  const a = t[0] < e[0] ? t : e, c = a == t ? e : t;
  return { x: o, y: i, a, b: c };
}
function hs(s, t, e, n, r, o) {
  let i = e < n ? e : n, a = i === e ? n : e;
  return r[i] == s && o[i] == t ? a = i : r[a] == s && o[a] == t && (i = a), [i, a];
}
function qi(s) {
  return `${s.a.join(",")};${s.b.join(",")}`;
}
class Yi {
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
function ji(s, t, e, n) {
  let r = e | 0;
  const o = isNaN(n) ? s.length - r : n + r;
  let i, a, c, f, l, h;
  if (o > 0)
    c = l = s[r], f = h = t[r];
  else return [void 0, void 0, void 0, void 0];
  for (r++; r < o; r++)
    i = s[r], a = t[r], i < c && (c = i), i > l && (l = i), a < f && (f = a), a > h && (h = a);
  return [c, f, l, h];
}
class be {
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
    return new be(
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
    let o, i, a, c;
    if (arguments.length == 1)
      if (ve(t)) {
        const f = t;
        o = f[0], i = f[1], a = f[2], c = f[3];
      } else {
        const f = t;
        o = f.xmin, i = f.ymin, a = f.xmax, c = f.ymax;
      }
    else
      o = t, i = e, a = n, c = r;
    return this.xmin = o, this.ymin = i, this.xmax = a, this.ymax = c, (o > a || i > c) && this.update(), this;
  }
  update() {
    let t;
    this.xmin > this.xmax && (t = this.xmin, this.xmin = this.xmax, this.xmax = t), this.ymin > this.ymax && (t = this.ymin, this.ymin = this.ymax, this.ymax = t);
  }
  mergeBounds(t, ...e) {
    let n, r, o, i;
    return t instanceof be ? (n = t.xmin, r = t.ymin, o = t.xmax, i = t.ymax) : e.length == 3 ? (n = t, r = e[0], o = e[1], i = e[2]) : t.length == 4 ? (n = t[0], r = t[1], o = t[2], i = t[3]) : ee("Bounds#mergeBounds() invalid argument:", t), this.xmin === void 0 ? this.setBounds(n, r, o, i) : (n < this.xmin && (this.xmin = n), r < this.ymin && (this.ymin = r), o > this.xmax && (this.xmax = o), i > this.ymax && (this.ymax = i)), this;
  }
}
function Xe(s) {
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
function Hs(s, t, e) {
  const n = Xe(t.forw), r = Xe(t.bakw);
  if (JSON.stringify(n) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(
      n
    )}
${JSON.stringify(r)}`;
  for (let o = 0; o < n.length; o++) {
    const i = n[o];
    s[i] || (s[i] = []), s[i].push(t);
  }
  e && (e.forw.features.push(t.forw), e.bakw.features.push(t.bakw));
}
function us(s, t, e) {
  const n = Xe(t.forw), r = Xe(t.bakw);
  if (JSON.stringify(n) != JSON.stringify(r))
    throw `${JSON.stringify(t, null, 2)}
${JSON.stringify(n)}
${JSON.stringify(r)}`;
  if (n.forEach((o) => {
    const i = s[o];
    if (!i) return;
    const a = i.filter((c) => c !== t);
    a.length === 0 ? delete s[o] : s[o] = a;
  }), e) {
    const o = (i, a) => {
      !i || !a || (i.features = i.features.filter((c) => c !== a));
    };
    o(e.forw, t.forw), o(e.bakw, t.bakw);
  }
}
function Be(s, t = 1e-6) {
  const [e, n] = s[0], [r, o] = s[1], [i, a] = s[2];
  return Math.abs((r - e) * (a - n) - (i - e) * (o - n)) < t;
}
function Gi(s, t) {
  const e = /* @__PURE__ */ new Set();
  return s.forEach((n) => {
    if (n.length !== 2) return;
    const r = n.map((o) => `${t?.[o] ?? o}`);
    e.add(r.sort().join("-"));
  }), e;
}
function pe(s) {
  return ["a", "b", "c"].map((t, e) => ({
    prop: s.properties[t],
    geom: s.geometry.coordinates[0][e]
  }));
}
const Wi = 10;
function Ki(s, t, e, n, r, o) {
  if (!s && !t) return !1;
  const i = s ? 0 : 1, a = 1 - i, c = e[i], f = e[a];
  if (!c || !f) return !1;
  const l = Tt(f.geom);
  let h = !1, d = !1;
  for (let u = 0; u <= 1; u++) {
    const g = n[u];
    if (!g) continue;
    const p = [String(g.prop.index), String(c.prop.index)].sort().join("-"), x = r[p];
    if (!x || x.length < 2) continue;
    const S = x.find(
      (T) => T.bakw !== o[i].bakw
    );
    if (!S) continue;
    const y = pe(S.bakw).find(
      (T) => String(T.prop.index) !== String(g.prop.index) && String(T.prop.index) !== String(c.prop.index)
    );
    if (!y) continue;
    h = !0;
    const m = Tt(y.geom), w = Tt(g.geom), v = Tt(c.geom), M = v[0] - w[0], E = v[1] - w[1], k = M * (l[1] - w[1]) - E * (l[0] - w[0]), A = M * (m[1] - w[1]) - E * (m[0] - w[0]);
    if (k * A > 0) {
      d = !0;
      break;
    }
  }
  return h && !d;
}
function Hi(s, t, e, n) {
  if (!s && !t) return !1;
  if (e[0] && e[1] && n[0] && n[1]) {
    const r = n.map((l) => Tt(l.geom)), o = e.map((l) => Tt(l.geom)), i = r[1][0] - r[0][0], a = r[1][1] - r[0][1], c = i * (o[0][1] - r[0][1]) - a * (o[0][0] - r[0][0]), f = i * (o[1][1] - r[0][1]) - a * (o[1][0] - r[0][0]);
    return c * f < 0;
  }
  return !1;
}
function Ji(s, t, e, n) {
  const r = Gi(e, n), o = /* @__PURE__ */ new Set();
  let i = !1;
  for (let a = 0; a < Wi; a++) {
    let c = !1;
    for (const f of Object.keys(t)) {
      if (o.has(f)) continue;
      o.add(f);
      const l = t[f];
      if (!l || l.length < 2) continue;
      const h = f.split("-");
      if (h.length !== 2 || r.has(f)) continue;
      const d = pe(l[0].bakw), u = pe(l[1].bakw), g = pe(l[0].forw), p = pe(l[1].forw), x = h.map(
        (_) => d.find((O) => `${O.prop.index}` === _) || u.find((O) => `${O.prop.index}` === _)
      ), S = h.map(
        (_) => g.find((O) => `${O.prop.index}` === _) || p.find((O) => `${O.prop.index}` === _)
      );
      if (x.some((_) => !_) || S.some((_) => !_))
        continue;
      const b = [d, u].map(
        (_) => _.find((O) => !h.includes(`${O.prop.index}`))
      ), y = [g, p].map(
        (_) => _.find((O) => !h.includes(`${O.prop.index}`))
      );
      if (b.some((_) => !_) || y.some((_) => !_))
        continue;
      const m = l[0].bakw.geometry.coordinates[0].slice(0, 3).map((_) => Tt(_)), w = l[1].bakw.geometry.coordinates[0].slice(0, 3).map((_) => Tt(_)), v = l[0].forw.geometry.coordinates[0].slice(0, 3).map((_) => Tt(_)), M = l[1].forw.geometry.coordinates[0].slice(0, 3).map((_) => Tt(_)), E = Be(m), k = Be(w), A = Be(v), T = Be(M), R = Ki(
        E,
        k,
        b,
        x,
        t,
        l
      ), z = Hi(
        A,
        T,
        b,
        x
      );
      if (!(R || z || ds(
        Tt(b[0].geom),
        w
      ) || ds(
        Tt(b[1].geom),
        m
      )))
        continue;
      const F = S.map(
        (_) => Tt(_.geom)
      ), N = y.map(
        (_) => Tt(_.geom)
      ), B = Qi([
        ...F,
        ...N
      ]), C = Zi(B), P = gs(
        F[0],
        F[1],
        N[0]
      ) + gs(
        F[0],
        F[1],
        N[1]
      );
      yn(C, P) && (us(t, l[0], s), us(t, l[1], s), x.forEach((_) => {
        if (!_) return;
        const O = [
          _.geom,
          b[0].geom,
          b[1].geom,
          _.geom
        ], L = {
          a: _.prop,
          b: b[0].prop,
          c: b[1].prop
        }, V = ye([O], L), U = wn(V);
        Hs(t, {
          forw: U,
          bakw: V
        }, s);
      }), c = !0, i = !0);
    }
    if (!c) break;
  }
  return i;
}
function Tt(s) {
  return [s[0], s[1]];
}
function ds(s, t) {
  const [e, n] = t[0], [r, o] = t[1], [i, a] = t[2], c = i - e, f = a - n, l = r - e, h = o - n, d = s[0] - e, u = s[1] - n, g = c * c + f * f, p = c * l + f * h, x = c * d + f * u, S = l * l + h * h, b = l * d + h * u, y = g * S - p * p;
  if (y === 0) return !1;
  const m = 1 / y, w = (S * x - p * b) * m, v = (g * b - p * x) * m, M = 1e-9;
  return w >= -M && v >= -M && w + v <= 1 + M;
}
function Qi(s) {
  const t = s.map((i) => i.slice()).filter(
    (i, a, c) => c.findIndex(
      (f) => yn(f[0], i[0]) && yn(f[1], i[1])
    ) === a
  );
  if (t.length <= 1) return t;
  const e = t.sort(
    (i, a) => i[0] === a[0] ? i[1] - a[1] : i[0] - a[0]
  ), n = (i, a, c) => (a[0] - i[0]) * (c[1] - i[1]) - (a[1] - i[1]) * (c[0] - i[0]), r = [];
  for (const i of e) {
    for (; r.length >= 2 && n(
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
    for (; o.length >= 2 && n(
      o[o.length - 2],
      o[o.length - 1],
      a
    ) <= 0; )
      o.pop();
    o.push(a);
  }
  return o.pop(), r.pop(), r.concat(o);
}
function Zi(s) {
  if (s.length < 3) return 0;
  let t = 0;
  for (let e = 0; e < s.length; e++) {
    const [n, r] = s[e], [o, i] = s[(e + 1) % s.length];
    t += n * i - o * r;
  }
  return Math.abs(t) / 2;
}
function gs(s, t, e) {
  return Math.abs(
    (s[0] * (t[1] - e[1]) + t[0] * (e[1] - s[1]) + e[0] * (s[1] - t[1])) / 2
  );
}
function yn(s, t, e = 1e-9) {
  return Math.abs(s - t) <= e;
}
const to = (s) => typeof s == "string" && s.startsWith("b");
function eo(s, t) {
  const e = (n, r) => {
    for (let o = 0; o < 3; o++) {
      const i = n.g[o], a = n.g[(o + 1) % 3];
      if (r.g.every((c) => n.sign * ct(i[0], i[1], a[0], a[1], c[0], c[1]) <= 0)) return !0;
    }
    return !1;
  };
  return !e(s, t) && !e(t, s);
}
function no(s, t, e) {
  if (t.length === 0) return [];
  const n = s.features.map((p) => {
    const { a: x, b: S, c: b } = p.properties, y = [x.geom, S.geom, b.geom], [m, w, v] = p.geometry.coordinates[0], M = y.map(([T]) => T), E = y.map(([, T]) => T), k = Math.sign(ct(m[0], m[1], w[0], w[1], v[0], v[1])), A = Math.sign(ct(y[0][0], y[0][1], y[1][0], y[1][1], y[2][0], y[2][1]));
    return {
      ids: [x.index, S.index, b.index].map(String),
      g: y,
      sign: A,
      ratio: k * A,
      aux: [x.index, S.index, b.index].some(to),
      minx: Math.min(...M),
      maxx: Math.max(...M),
      miny: Math.min(...E),
      maxy: Math.max(...E)
    };
  }), r = n.map((p) => p.ratio), o = r.reduce((p, x) => p + x, 0) < 0 ? -1 : 1, i = (p, x) => p < x ? `${p}|${x}` : `${x}|${p}`, a = /* @__PURE__ */ new Map();
  n.forEach((p, x) => {
    for (let S = 0; S < 3; S++) {
      const b = i(p.ids[S], p.ids[(S + 1) % 3]), y = a.get(b);
      y ? y.push(x) : a.set(b, [x]);
    }
  });
  const c = ([p, x]) => i(String(e[p]), String(e[x])), f = /* @__PURE__ */ new Set();
  for (const p of t) for (const x of a.get(c(p)) ?? []) f.add(x);
  const l = (p) => n[p].aux || f.has(p), h = /* @__PURE__ */ new Set();
  n.forEach((p, x) => {
    l(x) && (r[x] === 0 || r[x] !== o) && h.add(x);
  });
  const d = n.map((p, x) => x).sort((p, x) => n[p].minx - n[x].minx);
  for (let p = 0; p < d.length; p++) {
    const x = n[d[p]];
    if (x.sign !== 0)
      for (let S = p + 1; S < d.length; S++) {
        const b = n[d[S]];
        if (b.minx >= x.maxx) break;
        b.sign === 0 || b.miny >= x.maxy || x.miny >= b.maxy || !l(d[p]) && !l(d[S]) || eo(x, b) && (h.add(d[p]), h.add(d[S]));
      }
  }
  if (h.size === 0) return [];
  const u = t.filter((p) => (a.get(c(p)) ?? []).some((x) => h.has(x)));
  if (u.length > 0) return u;
  const g = /* @__PURE__ */ new Set();
  for (const p of h) for (const x of n[p].ids) x.startsWith("b") || g.add(x);
  return t.filter(
    ([p, x]) => g.has(String(e[p])) || g.has(String(e[x]))
  );
}
const ce = 0, ze = (s) => s + 1, zt = 1, Rt = 2, ps = 4, ms = 1e-6, so = 0.2, ro = 4, Js = Math.sign(
  je(0, 0, 1, 0, 0, 1, 0.25, 0.25) * ct(0, 0, 1, 0, 0, 1)
), dt = (s) => [
  s[0],
  s[1]
];
function ws(s) {
  const t = s.length;
  if (t < 3) return !1;
  for (let e = 0; e < t; e++) {
    const n = s[e], r = s[(e + 1) % t], o = s[(e + 2) % t];
    if (Xt(n, r, o) === 0 && (n[0] - r[0]) * (o[0] - r[0]) + (n[1] - r[1]) * (o[1] - r[1]) > 0)
      return !1;
    for (let i = e + 2; i < t; i++) {
      if (e === 0 && i === t - 1) continue;
      const a = s[i], c = s[(i + 1) % t];
      if (Ve(n[0], n[1], r[0], r[1], a[0], a[1], c[0], c[1]))
        return !1;
    }
  }
  return !0;
}
const vs = 2 ** 26;
function at(s, t) {
  return s < t ? s * vs + t : t * vs + s;
}
const Xt = (s, t, e) => Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1])), Re = (s, t, e) => Math.abs((t[0] - s[0]) * (e[1] - s[1]) - (e[0] - s[0]) * (t[1] - s[1]));
class io {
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
    let o = 0;
    const i = this.triangles.length * 4 + 8;
    for (let a = 0; a < i && !r() && this.repairOne(t, e, n); a++)
      o++;
    return o;
  }
  repairOne(t, e, n) {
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
          const c = i[a], f = i[(a + 1) % 3], l = i[(a + 2) % 3], h = at(c, f);
          if (n.has(h)) continue;
          const d = r.get(h);
          if (d.length !== 2) continue;
          const u = d[0] === o ? d[1] : d[0], g = this.triangles[u].find((S) => S !== c && S !== f), p = [
            [c, g, l],
            [g, f, l]
          ], x = e([i, this.triangles[u]], p, at(l, g));
          if (x) {
            for (const S of x) n.add(S);
            return this.triangles[o] = p[0], this.triangles[u] = p[1], !0;
          }
        }
    }
    return !1;
  }
}
class We {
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
    const o = this.nextVertex++;
    return this.vertices.set(o, {
      ref: t,
      forw: dt(e),
      bakw: dt(n),
      groups: r
    }), this.byVertex.set(o, /* @__PURE__ */ new Set()), o;
  }
  /** 三角形を 1 つも持たない頂点を消す。 */
  dropVertex(t) {
    if (this.byVertex.get(t)?.size)
      throw new Error(`頂点 ${t} は三角形の頂点です`);
    this.vertices.delete(t), this.byVertex.delete(t), t === this.nextVertex - 1 && this.nextVertex--;
  }
  addTriangle(t, e, n) {
    const r = this.nextTriangle++, o = [t, e, n];
    this.triangles.set(r, o);
    for (let a = 0; a < 3; a++) {
      this.byVertex.get(o[a]).add(r);
      const c = at(o[a], o[(a + 1) % 3]), f = this.byEdge.get(c);
      f ? f.push(r) : this.byEdge.set(c, [r]);
    }
    this.ok(t, e, n) || this.bad.add(r);
    const i = this.forbiddenGroup(t, e, n);
    return i === ce ? this.forbiddenBoundary++ : i !== void 0 && this.forbiddenEdge++, r;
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
    const n = this.forbiddenGroup(e[0], e[1], e[2]);
    n === ce ? this.forbiddenBoundary-- : n !== void 0 && this.forbiddenEdge--;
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
    const r = at(t, e), o = (this.edgeFlags.get(r) ?? 0) & ~n;
    o ? this.edgeFlags.set(r, o) : this.edgeFlags.delete(r);
  }
  // ── 判定 ──
  /** 三角形の合格（S1）: 両面の向きの積が σ に等しい。面積 0 は不合格。向きは厳密な述語で取る。 */
  ok(t, e, n, r = this.vertexAt) {
    const o = r(t), i = r(e), a = r(n);
    return Xt(o.forw, i.forw, a.forw) * Xt(o.bakw, i.bakw, a.bakw) === this.sigma;
  }
  /** 新しく作る三角形の合格: ok に加えて、両面とも 2×面積が閾値以上。 */
  okNew(t, e, n, r = this.vertexAt) {
    if (!this.ok(t, e, n, r)) return !1;
    const o = r(t), i = r(e), a = r(n);
    return Re(o.forw, i.forw, a.forw) >= ms && Re(o.bakw, i.bakw, a.bakw) >= ms;
  }
  /** 3 頂点が同じ群に属するなら、その群の番号（禁止制約の違反）。属さなければ undefined。 */
  forbiddenGroup(t, e, n) {
    const r = this.vertices.get(e).groups, o = this.vertices.get(n).groups;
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
    for (const n of t)
      for (const r of this.triangles.get(n))
        for (const o of this.byVertex.get(r)) e.add(o);
    return e;
  }
  /** 三角形の頂点を、紙の面で正の向き（orient2d > 0）に並べ直す。面積 0 なら undefined。 */
  positive(t) {
    const [e, n, r] = this.triangles.get(t), o = Xt(
      this.vertices.get(e).forw,
      this.vertices.get(n).forw,
      this.vertices.get(r).forw
    );
    if (o !== 0)
      return o > 0 ? [e, n, r] : [e, r, n];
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
    const n = e.keys().next().value, r = [n];
    for (let o = e.get(n); o !== n; o = e.get(o)) {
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
    const n = (D) => ({
      ok: !1,
      reason: D
    });
    if (!e.unlimited && t.size > this.triangles.size * so)
      return n("tooLarge");
    const r = new Set(e.remove ?? []), o = [], i = /* @__PURE__ */ new Set();
    let a = 0;
    for (const D of t) {
      const $ = this.positive(D);
      if (!$) return n("notDisk");
      for (let j = 0; j < 3; j++) {
        const rt = $[j], it = $[(j + 1) % 3], pt = this.byEdge.get(at(rt, it));
        if (pt.length > 2) return n("notDisk");
        pt.length === 2 && t.has(pt[0]) && t.has(pt[1]) || pt.length === 1 && (r.has(rt) || r.has(it)) || (pt.length === 1 && a++, o.push([rt, it]), i.add(rt).add(it));
      }
    }
    if (o.length < 3) return n("notDisk");
    const c = new Set(e.add ?? []);
    for (const D of t)
      for (const $ of this.triangles.get(D))
        !i.has($) && !r.has($) && c.add($);
    for (const D of r) {
      if (i.has(D)) return n("notDisk");
      for (const $ of this.byVertex.get(D))
        if (!t.has($)) return n("notDisk");
    }
    for (const D of e.move?.keys() ?? [])
      if (!c.has(D)) return n("notDisk");
    const f = (D) => {
      const $ = e.move?.get(D), j = this.vertices.get(D);
      return $ ? { ...j, ...$ } : j;
    }, l = e.outerRing;
    if (l) {
      if (l.some((D) => !c.has(D))) return n("boundary");
      for (const D of ["forw", "bakw"])
        if (!ws(l.map(($) => f($)[D])))
          return n("boundary");
    }
    const h = [...i, ...c], d = new Map(h.map((D, $) => [D, $])), u = /* @__PURE__ */ new Set(), g = [];
    for (const [D, $] of o)
      u.add(at(D, $)), g.push([d.get(D), d.get($)]);
    const p = /* @__PURE__ */ new Set();
    if (l)
      for (let D = 0; D < l.length; D++) {
        const $ = l[D], j = l[(D + 1) % l.length];
        p.add(at($, j)), g.push([d.get($), d.get(j)]);
      }
    const x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Set(), b = new Set(
      (e.release ?? []).map(([D, $]) => at(D, $))
    );
    for (const D of t) {
      const $ = this.triangles.get(D);
      for (let j = 0; j < 3; j++) {
        const rt = $[j], it = $[(j + 1) % 3], pt = at(rt, it);
        u.has(pt) || (S.add(pt), (this.edgeFlags.get(pt) ?? 0) & (zt | Rt) && (r.has(rt) || r.has(it) || b.has(pt) || x.set(pt, [rt, it])));
      }
    }
    for (const [D, $] of e.constrain ?? []) {
      if (!d.has(D) || !d.has($)) return n("constraint");
      const j = at(D, $);
      !u.has(j) && !p.has(j) && x.set(j, [D, $]);
    }
    for (const [D, $] of x.values())
      g.push([d.get(D), d.get($)]);
    let y;
    const m = [];
    try {
      const D = Ge.from(h.map((rt) => f(rt).forw));
      if (D.triangles.length === 0) return n("constraint");
      let $ = new te(D, g);
      const j = (e.soft ?? []).filter(
        ([rt, it]) => d.has(rt) && d.has(it) && !u.has(at(rt, it)) && !p.has(at(rt, it)) && !x.has(at(rt, it))
      );
      if (j.length > 0) {
        const rt = $.snapshot();
        for (const it of j)
          try {
            $.constrainOne(d.get(it[0]), d.get(it[1])), m.push([it[0], it[1], it[2]]);
          } catch {
            $ = te.restore(rt), $.constrainAll(
              m.map(([pt, Vt]) => [
                d.get(pt),
                d.get(Vt)
              ])
            );
          }
      }
      y = $.del;
    } catch {
      return n("constraint");
    }
    const { triangles: w, halfedges: v } = y, M = w.length / 3, E = (D) => f(h[D]).forw;
    let k = 0, A = 0;
    for (let D = 0; D < M; D++) {
      const $ = E(w[D * 3]), j = E(w[D * 3 + 1]), rt = E(w[D * 3 + 2]), it = Re($, j, rt);
      if (it > A) {
        const pt = Xt($, j, rt);
        pt !== 0 && (A = it, k = pt);
      }
    }
    if (k === 0) return n("count");
    const T = /* @__PURE__ */ new Map();
    for (let D = 0; D < w.length; D++)
      T.set(w[D] * h.length + w[Bt(D)], D);
    const R = /* @__PURE__ */ new Set();
    for (const [D, $] of o) {
      const j = d.get(D), rt = d.get($), it = T.get(
        k > 0 ? j * h.length + rt : rt * h.length + j
      );
      if (it === void 0) return n("pointOutside");
      R.add(it);
    }
    const z = (D) => p.size > 0 && p.has(at(h[w[D]], h[w[Bt(D)]])), I = /* @__PURE__ */ new Set(), F = [];
    for (const D of R) {
      const $ = Math.floor(D / 3);
      I.has($) || (I.add($), F.push($));
    }
    for (let D = 0; D < F.length; D++)
      for (let $ = F[D] * 3; $ < F[D] * 3 + 3; $++) {
        if (R.has($) || z($)) continue;
        const j = v[$];
        if (j === -1 || R.has(j)) return n("pointOutside");
        const rt = Math.floor(j / 3);
        I.has(rt) || (I.add(rt), F.push(rt));
      }
    for (const D of R) {
      const $ = v[D];
      if ($ !== -1 && !R.has($) && I.has(Math.floor($ / 3)))
        return n("pointOutside");
    }
    for (let D = 0; D < w.length; D++) {
      if (!z(D) || !I.has(Math.floor(D / 3))) continue;
      const $ = v[D];
      if ($ !== -1 && I.has(Math.floor($ / 3))) return n("boundary");
    }
    const N = [], B = /* @__PURE__ */ new Set();
    for (const D of I) {
      const $ = h[w[D * 3]], j = h[w[D * 3 + 1]], rt = h[w[D * 3 + 2]];
      B.add($).add(j).add(rt), N.push(k === this.forwSign ? [$, j, rt] : [$, rt, j]);
    }
    for (const D of c) if (!B.has(D)) return n("pointOutside");
    const C = /* @__PURE__ */ new Set();
    for (const [D, $, j] of N)
      C.add(at(D, $)).add(at($, j)).add(at(j, D));
    for (const D of x.keys())
      if (!C.has(D)) return n("constraint");
    for (const D of p)
      if (!C.has(D)) return n("boundary");
    const P = m.map(([D, $]) => at(D, $)).filter((D) => C.has(D)), _ = /* @__PURE__ */ new Set([
      ...u,
      ...p,
      ...x.keys(),
      ...P
    ]), O = new io(N), L = (D) => Xt(f(D[0]).forw, f(D[1]).forw, f(D[2]).forw) === this.forwSign && this.okNew(D[0], D[1], D[2], f), V = (D) => this.forbiddenGroup(D[0], D[1], D[2]) !== void 0, U = e.allowBad || e.forwOnly, X = e.forwOnly ? 0 : O.repair(
      (D) => !this.okNew(D[0], D[1], D[2], f),
      (D, $) => $.every(L) ? [] : void 0,
      _
    );
    if (!U) {
      for (const D of O.triangles) if (!L(D)) return n("notStrict");
    }
    let Y = 0;
    for (const D of t) {
      const [$, j, rt] = this.triangles.get(D);
      this.forbiddenGroup($, j, rt) !== void 0 && Y++;
    }
    const q = () => O.triangles.filter(V).length, H = [];
    let W = 0;
    if (q() > Y && (W = O.repair(
      V,
      (D, $, j) => {
        if ($.every(L) && !($.filter(V).length >= D.filter(V).length))
          return H.push(j), [j];
      },
      _,
      () => q() <= Y
    ), q() > Y && !U))
      return n("forbidden");
    N.splice(0, N.length, ...O.triangles);
    for (const [D, $] of e.move ?? []) {
      const j = this.vertices.get(D);
      j.forw = dt($.forw), j.bakw = dt($.bakw);
    }
    const J = [...t];
    for (const D of J) this.removeTriangle(D);
    const tt = N.map(([D, $, j]) => this.addTriangle(D, $, j));
    for (const D of S) {
      const $ = (this.edgeFlags.get(D) ?? 0) & ~ps;
      $ && this.byEdge.has(D) ? this.edgeFlags.set(D, $) : this.edgeFlags.delete(D);
    }
    for (const [D, $] of e.release ?? [])
      !r.has(D) && !r.has($) && this.clearFlag(D, $, zt);
    for (const [D, $, j] of e.constrain ?? [])
      j && this.setFlag(D, $, j);
    for (const [D, $, j] of m)
      j && this.hasEdge(D, $) && this.setFlag(D, $, j);
    for (const D of H)
      this.byEdge.has(D) && this.edgeFlags.set(D, (this.edgeFlags.get(D) ?? 0) | ps);
    for (const D of r) this.dropVertex(D);
    l && (this.boundarySimple = a === 0 && e.replacesWholeBoundary ? !0 : this.computeBoundarySimple()), this.revision++;
    const K = new Set(J), Q = new Set(tt);
    let nt = 0;
    return e.noPolish || (nt = this.polish(
      o,
      ro * o.length,
      K,
      Q,
      e.forwOnly
    )), {
      ok: !0,
      removed: [...K],
      added: [...Q],
      soft: m.map(([D, $]) => [D, $]),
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
  flipEdge(t, e, n, r, o = !1) {
    const i = this.byEdge.get(at(t, e));
    if (!i || i.length !== 2) return;
    const a = this.positive(i[0]);
    if (!a) return;
    const c = a.findIndex(
      (S, b) => (S === t || S === e) && (a[(b + 1) % 3] === t || a[(b + 1) % 3] === e)
    ), f = a[c], l = a[(c + 1) % 3], h = a[(c + 2) % 3], d = this.triangles.get(i[1]).find((S) => S !== t && S !== e), u = [
      [f, d, h],
      [d, l, h]
    ], g = this.vertexAt;
    for (const [S, b, y] of u)
      if (Xt(g(S).forw, g(b).forw, g(y).forw) <= 0 || !o && !this.okNew(S, b, y)) return;
    const p = (S) => S.filter(([b, y, m]) => this.forbiddenGroup(b, y, m) !== void 0).length, x = i.map((S) => this.triangles.get(S));
    if (!(p(u) > p(x))) {
      for (const S of [...i])
        this.removeTriangle(S), r?.has(S) ? r.delete(S) : n?.add(S);
      for (const [S, b, y] of u) {
        const m = this.forwSign > 0 ? this.addTriangle(S, b, y) : this.addTriangle(S, y, b);
        r?.add(m);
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
  polish(t, e, n, r, o = !1) {
    const i = [...t];
    let a = 0;
    for (let c = 0; c < i.length && c < e; c++) {
      const [f, l] = i[c], h = at(f, l);
      if ((this.edgeFlags.get(h) ?? 0) !== 0) continue;
      const d = this.byEdge.get(h);
      if (!d || d.length !== 2) continue;
      const u = this.positive(d[0]);
      if (!u) continue;
      const g = this.triangles.get(d[1]).find((m) => m !== f && m !== l), [p, x, S, b] = [...u, g].map((m) => this.vertices.get(m).forw);
      if (je(p[0], p[1], x[0], x[1], S[0], S[1], b[0], b[1]) * Js <= 0)
        continue;
      const y = this.flipEdge(f, l, n, r, o);
      y && (a++, i.push(...y));
    }
    return a > 0 && this.revision++, a;
  }
  /**
   * 接続を変えずに、頂点の座標だけを変える（地理面だけの移動。設計書 §4.3）。星の三角形の `bad` を
   * 判定し直す。採ってよいかどうか（星の三角形が全部 okNew か）は、呼び出し側が先に確かめる。
   */
  relocate(t, e, n) {
    const r = this.vertices.get(t);
    r.forw = dt(e), r.bakw = dt(n);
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
      (e) => ws(t.map((n) => this.vertices.get(n)[e]))
    ) : !1;
  }
  /**
   * 網を複製する（全部組み直しの中の試行で、もとの網を保つために使う）。
   *
   * @param shareVertices 頂点の表の中身（座標・群）を、もとの網と共有する。複製した網で、今ある頂点を
   *   動かさない・群を変えないとき（頂点の追加と削除・三角形の差し替えだけのとき）に限る
   */
  clone(t = !1) {
    const e = new We(this.sigma, this.forwSign);
    for (const [n, r] of this.vertices)
      e.vertices.set(
        n,
        t ? r : {
          ref: r.ref,
          forw: dt(r.forw),
          bakw: dt(r.bakw),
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
      const r = /* @__PURE__ */ new Set([n]), o = [n];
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
      let n = !1;
      for (const r of [...this.bad]) {
        const o = this.bad.has(r) ? this.triangles.get(r) : void 0;
        if (o)
          for (let i = 0; i < 3; i++) {
            const a = o[i], c = o[(i + 1) % 3];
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
    let e = 0, n = 0, r = 0, o = !0;
    const i = /* @__PURE__ */ new Map();
    for (const [d, [u, g, p]] of this.triangles) {
      this.ok(u, g, p) || t.push(d);
      const x = this.forbiddenGroup(u, g, p);
      x === ce ? e++ : x !== void 0 && n++, r += Re(
        this.vertices.get(u).forw,
        this.vertices.get(g).forw,
        this.vertices.get(p).forw
      ) / 2;
      for (const [S, b] of [
        [u, g],
        [g, p],
        [p, u]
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
    let l = 0;
    for (const [, d] of this.byEdge) {
      if (d.length !== 2) continue;
      const u = this.triangles.get(d[0]), g = this.triangles.get(d[1]), p = u.filter((w) => g.includes(w)), x = u.find((w) => !g.includes(w)), S = g.find((w) => !u.includes(w));
      if (p.length !== 2 || x === void 0 || S === void 0) {
        l++;
        continue;
      }
      const [b, y] = p.map((w) => this.vertices.get(w).forw);
      Xt(b, y, this.vertices.get(x).forw) * Xt(b, y, this.vertices.get(S).forw) !== -1 && l++;
    }
    c !== this.triangles.size * 3 && (o = !1);
    let h = 0;
    for (const [d, u] of this.edgeFlags)
      u & zt && !this.byEdge.has(d) && h++;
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
      forwArea: r,
      forwFolds: l,
      orphanVertices: f
    };
  }
}
const bs = (s, t, e) => Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1]));
function ys(s, t, e, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const u of s) {
    const { index: g, geom: p } = u.properties.target;
    o.set(g, { forw: u.geometry.coordinates, bakw: p });
  }
  let i = 0, a = 0;
  for (const u of t.features) {
    const { a: g, b: p, c: x } = u.properties, [S, b, y] = [g, p, x].map(({ index: w }) => o.get(w));
    if (!S || !b || !y) return;
    const m = bs(S.forw, b.forw, y.forw);
    a += m, i += m * bs(S.bakw, b.bakw, y.bakw);
  }
  if ((i < 0 ? -1 : 1) !== r) return;
  const c = new We(r, a < 0 ? -1 : 1), f = { mesh: c, indexOf: /* @__PURE__ */ new Map(), interior: [], ring: [] }, l = /* @__PURE__ */ new Map(), h = s.map(() => []);
  let d = 1;
  for (const [u, g] of e)
    u < n && h[u].push(d), h[g].push(d), g < n && d++;
  s.forEach((u, g) => {
    const { index: p, geom: x } = u.properties.target, S = typeof p == "string" && p.startsWith("b"), b = c.addVertex(
      S ? { kind: "boundary", order: f.ring.length } : typeof p == "number" ? { kind: "gcp", id: p } : { kind: "edgeNode", edge: -1, order: g },
      u.geometry.coordinates,
      x,
      S ? [ce] : h[g]
    );
    l.set(p, b), f.indexOf.set(b, p), (S ? f.ring : f.interior).push(b);
  });
  for (const u of t.features) {
    const { a: g, b: p, c: x } = u.properties;
    c.addTriangle(l.get(g.index), l.get(p.index), l.get(x.index));
  }
  for (const [u, g] of e)
    c.setFlag(f.interior[u], f.interior[g], zt);
  return c.boundarySimple = c.computeBoundarySimple(), f;
}
function oo(s) {
  return {
    mesh: s.mesh.clone(!0),
    indexOf: new Map(s.indexOf),
    interior: [...s.interior],
    ring: [...s.ring]
  };
}
function ao(s) {
  const { mesh: t, indexOf: e } = s, n = [];
  for (const r of t.triangles.values()) {
    const [o, i, a] = r.map((c) => t.vertices.get(c));
    n.push({
      type: "Feature",
      properties: {
        a: { geom: o.bakw, index: e.get(r[0]) },
        b: { geom: i.bakw, index: e.get(r[1]) },
        c: { geom: a.bakw, index: e.get(r[2]) }
      },
      geometry: { type: "Polygon", coordinates: [[o.forw, i.forw, a.forw, o.forw]] }
    });
  }
  return { type: "FeatureCollection", features: n };
}
function Qs(s, t) {
  const { mesh: e } = s, n = s.ring.length;
  for (let p = 0; p < n; p++)
    if (e.byEdge.get(at(s.ring[p], s.ring[(p + 1) % n]))?.length !== 1)
      return { ok: !1, reason: "bandNotAnnulus" };
  for (const p of s.ring) {
    let x = 0;
    for (const S of e.byVertex.get(p)) {
      const b = e.triangles.get(S);
      for (let y = 0; y < 3; y++) {
        const m = b[y], w = b[(y + 1) % 3];
        (m === p || w === p) && e.byEdge.get(at(m, w)).length === 1 && x++;
      }
    }
    if (x !== 2) return { ok: !1, reason: "bandNotAnnulus" };
  }
  const r = new Set(t.extra ?? []);
  for (const p of s.ring)
    for (const x of e.byVertex.get(p)) r.add(x);
  const o = (t.addPoints ?? []).map(({ index: p, forw: x, bakw: S }) => ({
    index: p,
    vertex: e.addVertex({ kind: "edgeNode", edge: -1, order: -1 }, x, S)
  })), i = t.vertices.map(
    ({ forw: p, bakw: x }, S) => e.addVertex({ kind: "boundary", order: S }, p, x, [ce])
  ), a = [...s.interior, ...o.map(({ vertex: p }) => p)], c = new Set(t.edit?.remove ?? []), f = [];
  for (const [p, x] of e.edgeFlags)
    x & Rt && f.push([p, x]);
  for (const [p, x] of f)
    x & ~Rt ? e.edgeFlags.set(p, x & ~Rt) : e.edgeFlags.delete(p);
  const l = [], h = [];
  for (const [p, x] of t.hull) {
    const S = a[p], b = a[x];
    if (S === void 0 || b === void 0 || c.has(S) || c.has(b)) continue;
    l.push([S, b]);
    const y = e.byEdge.get(at(S, b));
    y && !y.every((m) => r.has(m)) ? e.setFlag(S, b, Rt) : h.push([S, b, Rt]);
  }
  const d = e.replace(r, {
    ...t.edit,
    remove: [...s.ring, ...t.edit?.remove ?? []],
    add: [...i, ...o.map(({ vertex: p }) => p), ...t.edit?.add ?? []],
    outerRing: i,
    replacesWholeBoundary: !0,
    soft: h,
    allowBad: t.allowBad,
    forwOnly: t.forwOnly,
    unlimited: !0
  });
  if (!d.ok) {
    for (const p of [...i].reverse()) e.dropVertex(p);
    for (const { vertex: p } of [...o].reverse()) e.dropVertex(p);
    for (const [p, x] of e.edgeFlags)
      x & Rt && (x & ~Rt ? e.edgeFlags.set(p, x & ~Rt) : e.edgeFlags.delete(p));
    for (const [p, x] of f) e.edgeFlags.set(p, (e.edgeFlags.get(p) ?? 0) | x);
    return d;
  }
  for (const p of s.ring) s.indexOf.delete(p);
  i.forEach((p, x) => s.indexOf.set(p, `b${x}`));
  for (const { index: p, vertex: x } of o) s.indexOf.set(x, p);
  s.ring = i, s.interior = a;
  const u = new Map(a.map((p, x) => [p, x])), g = [];
  for (const [p, x] of l)
    e.hasEdge(p, x) && (e.setFlag(p, x, Rt), g.push([u.get(p), u.get(x)]));
  return { ok: !0, applied: g, removed: d.removed, added: d.added };
}
function co(s) {
  const { mesh: t } = s;
  let e = 0;
  for (const n of t.bad)
    t.triangles.get(n).some((o) => t.vertices.get(o).ref.kind === "boundary") && e++;
  return e;
}
const fo = 4, xs = 32, lo = 1, ho = 0.4, Zs = 4, uo = 1e-4, tr = 0.25, go = 0.01, Kt = (s, t) => String(s) < String(t) ? `${s}|${t}` : `${t}|${s}`;
function pn(s, t, e) {
  const n = t.filter((f) => !String(f.properties.target.index).startsWith("b")).map((f) => ({
    id: f.properties.target.index,
    paper: f.geometry.coordinates,
    geo: f.properties.target.geom
  })), r = /* @__PURE__ */ new Set();
  let o = 0, i = 0;
  const a = s.features.map((f) => {
    const { a: l, b: h, c: d } = f.properties, [u, g, p] = f.geometry.coordinates[0];
    r.add(Kt(l.index, h.index)), r.add(Kt(l.index, d.index)), r.add(Kt(h.index, d.index));
    const x = Math.sign(ct(u[0], u[1], g[0], g[1], p[0], p[1])) * Math.sign(ct(l.geom[0], l.geom[1], h.geom[0], h.geom[1], d.geom[0], d.geom[1]));
    return x > 0 ? o++ : x < 0 && i++, {
      ids: [String(l.index), String(h.index), String(d.index)],
      paper: [u, g, p],
      geo: [l.geom, h.geom, d.geom],
      sign: x
    };
  }), c = e.filter(([f, l]) => !r.has(Kt(n[f].id, n[l].id)));
  return { points: n, triangles: a, majority: o >= i ? 1 : -1, hullEdges: e, dropped: c };
}
function er(s) {
  return [s.foot[0] + s.height * s.normal[0], s.foot[1] + s.height * s.normal[1]];
}
function po(s, [t, e], { lambda: n = tr, epsilon: r = uo } = {}) {
  const { points: o, majority: i } = s, a = o[t], c = o[e], f = o.reduce((N, B) => N + B.paper[0], 0) / o.length, l = o.reduce((N, B) => N + B.paper[1], 0) / o.length, h = Math.sign(ct(a.paper[0], a.paper[1], c.paper[0], c.paper[1], f, l));
  if (h === 0) return;
  const d = h * i, u = [c.paper[0] - a.paper[0], c.paper[1] - a.paper[1]], g = [c.geo[0] - a.geo[0], c.geo[1] - a.geo[1]], p = Math.hypot(u[0], u[1]), x = Math.hypot(g[0], g[1]);
  if (!(p > 0 && x > 0)) return;
  const S = [];
  for (const N of o) {
    if (N === a || N === c) continue;
    const B = ct(a.geo[0], a.geo[1], c.geo[0], c.geo[1], N.geo[0], N.geo[1]);
    if (B * d >= 0) continue;
    const C = ((N.geo[0] - a.geo[0]) * g[0] + (N.geo[1] - a.geo[1]) * g[1]) / (x * x), P = ((N.paper[0] - a.paper[0]) * u[0] + (N.paper[1] - a.paper[1]) * u[1]) / (p * p);
    C > 0 && C < 1 && P > 0 && P < 1 && S.push({ id: N.id, u: C, t: P, d: Math.abs(B) / x });
  }
  const b = S.length > 0;
  b || S.push({ u: 0.5, t: 0.5, d: 0 });
  const y = S.reduce((N, B) => B.d > N.d ? B : N);
  let m = 0;
  for (const N of S)
    m = Math.max(m, N.u <= y.u ? N.d * y.u / N.u : N.d * (1 - y.u) / (1 - N.u));
  m *= 1 + n;
  const w = [-u[1] / p * h, u[0] / p * h], v = [-g[1] / x * d, g[0] / x * d], M = (N) => [
    a.paper[0] + N * u[0] + r * p * w[0],
    a.paper[1] + N * u[1] + r * p * w[1]
  ], E = (N, B, C, P) => ({
    paper: M(N),
    foot: [a.geo[0] + B * g[0], a.geo[1] + B * g[1]],
    normal: v,
    height: C,
    chord: x,
    protrusion: y.d,
    ...P === void 0 ? {} : { anchor: P }
  }), k = [E(y.t, y.u, m, b ? y.id : void 0)], A = [...S].sort((N, B) => N.u - B.u), T = [{ u: 0, d: 0 }], R = (N, B, C) => (B.u - N.u) * (C.d - N.d) - (B.d - N.d) * (C.u - N.u);
  for (const N of [...A, { u: 1, d: 0 }]) {
    for (; T.length >= 2 && R(T[T.length - 2], T[T.length - 1], N) >= 0; ) T.pop();
    T.push(N);
  }
  const z = n * y.d, I = [];
  let F = 0;
  for (const N of T.slice(1, -1))
    N.t === void 0 || !(N.t > F) || (F = N.t, I.push(E(N.t, N.u, N.d + z, b ? N.id : void 0)));
  return {
    edge: [a.id, c.id],
    variants: b && I.length > 1 ? [k, I] : [k]
  };
}
function mo(s, t, e, { lambda: n = tr, mu: r = go, maxIterations: o = Zs } = {}) {
  let i = s.map((a, c) => ({ ray: { ...a }, index: c }));
  for (let a = 0; a < o && i.length > 0; a++) {
    const c = e(i.map(({ ray: h }) => [h.paper, er(h)]));
    if (!c) return;
    let f = !1;
    const l = /* @__PURE__ */ new Set();
    for (const [h, { ray: d }] of i.entries()) {
      const u = `e${t + h}`;
      let g = -1 / 0, p = 1 / 0, x = 0;
      for (const m of c.triangles) {
        const w = m.ids.indexOf(u);
        if (w < 0) continue;
        m.sign !== c.majority && x++;
        const v = m.geo[(w + 1) % 3], M = m.geo[(w + 2) % 3], E = Math.sign(
          ct(
            m.paper[w][0],
            m.paper[w][1],
            m.paper[(w + 1) % 3][0],
            m.paper[(w + 1) % 3][1],
            m.paper[(w + 2) % 3][0],
            m.paper[(w + 2) % 3][1]
          )
        ), k = ct(d.foot[0], d.foot[1], v[0], v[1], M[0], M[1]), A = ct(d.foot[0] + d.normal[0], d.foot[1] + d.normal[1], v[0], v[1], M[0], M[1]) - k, T = E * c.majority;
        if (A === 0) {
          k * T <= 0 && (g = 1 / 0);
          continue;
        }
        const R = -k / A;
        A * T > 0 ? g = Math.max(g, R) : p = Math.min(p, R);
      }
      if (!(g < p)) {
        l.add(h);
        continue;
      }
      const S = Math.min(Math.max(n * Math.max(g, d.protrusion), r * d.chord), (p - g) / 2), b = Math.max(g, 0) + S, y = Math.abs(b - d.height) > 1e-9 * d.chord;
      (x > 0 || y) && (y && (f = !0), d.height = b);
    }
    if (l.size > 0 && (i = i.filter((h, d) => !l.has(d)), f = !0), !f) break;
  }
  if (i.length !== 0)
    return { rays: i.map(({ ray: a }) => a), kept: i.map(({ index: a }) => a) };
}
function wo(s, t) {
  const e = (i) => typeof i == "string" && i.startsWith("e") && Number(i.slice(1)) >= t ? Number(i.slice(1)) : void 0, n = /* @__PURE__ */ new Set();
  for (const { ids: i } of s.triangles)
    n.add(Kt(i[0], i[1])), n.add(Kt(i[0], i[2])), n.add(Kt(i[1], i[2]));
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const [i, a] of s.hullEdges) {
    const c = n.has(Kt(s.points[i].id, s.points[a].id));
    for (const f of [i, a]) {
      const l = e(s.points[f].id);
      l !== void 0 && (o.add(l), c || r.add(l));
    }
  }
  for (const i of s.points) {
    const a = e(i.id);
    a !== void 0 && !o.has(a) && r.add(a);
  }
  return r;
}
function vo(s, t) {
  const e = { rounds: 0, builds: 0, cost: 0, budget: 0, batches: 0, perEdge: 0, multiPoint: 0 };
  let n = [], r = [], o = t, i = s.snapshot();
  const a = /* @__PURE__ */ new Set(), c = lo * s.baseCost;
  e.budget = c;
  const f = s.buildCost();
  let l = 0;
  const h = () => l * ho + s.buildCost() - f, d = () => h() >= c, u = (b) => {
    if (!d())
      return e.builds++, l++, s.measure(b);
  }, g = (b) => [b.paper, er(b)], p = (b, y, m) => {
    const w = mo(
      b.map(({ ray: v }) => v),
      y,
      (v) => u([...n, ...v]),
      { maxIterations: m }
    );
    return w?.rays.map((v, M) => ({ ray: v, edge: b[w.kept[M]].edge }));
  }, x = (b, y) => b.length === y.length && b.every(({ ray: m }, w) => Math.abs(m.height - y[w].ray.height) <= 1e-9 * m.chord), S = (b) => {
    if (b.length === 0 || n.length + b.length > xs) return !1;
    const y = s.edgeBase + n.length;
    let m = p(b, y, 1), w = !1;
    for (; m && m.length > 0 && !d(); ) {
      const v = [...n, ...m.map(({ ray: A }) => g(A))];
      e.builds++;
      const M = s.build(v, Math.max(1, Math.ceil(c - h()))), E = M ? wo(M.analysis, y) : void 0;
      if (M && E.size === 0)
        return r = r.concat(
          m.map(({ ray: A, edge: T }, R) => ({
            node: y + R,
            kind: "hullEdge",
            edge: T,
            ...A.anchor === void 0 ? {} : { anchor: A.anchor }
          }))
        ), n = v, o = M, i = s.snapshot(), !0;
      if (s.restore(i), M && E.size < m.length) {
        m = m.filter((A, T) => !E.has(y + T));
        continue;
      }
      if (w) return !1;
      w = !0;
      const k = p(m, y, Zs);
      if (!k || x(k, m)) return !1;
      m = k;
    }
    return !1;
  };
  for (let b = 1; b <= fo && !d(); b++) {
    const { analysis: y } = o, m = [];
    for (const v of y.dropped) {
      const M = v.map((k) => y.points[k].paper.join(",")).join("|");
      if (a.has(M) || (a.add(M), n.length + m.length + 1 > xs)) continue;
      const E = po(y, v);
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
  return s.restore(i), e.cost = h(), { pairs: n, records: r, result: o.result, diagnostics: e };
}
const ks = (() => {
  const s = 11102230246251565e-32;
  return 3 * s / (1 - 3 * s);
})(), xn = new Float64Array(1), bo = new BigUint64Array(xn.buffer);
function gt(s) {
  return Number.isNaN(s) || s === 1 / 0 ? s : s === 0 ? Number.MIN_VALUE : (xn[0] = s, bo[0] += s > 0 ? 1n : -1n, xn[0]);
}
function It(s) {
  return -gt(-s);
}
const yt = {
  add: (s, t) => [It(s[0] + t[0]), gt(s[1] + t[1])],
  sub: (s, t) => [It(s[0] - t[1]), gt(s[1] - t[0])],
  mul: (s, t) => {
    const e = [s[0] * t[0], s[0] * t[1], s[1] * t[0], s[1] * t[1]];
    return [It(Math.min(...e)), gt(Math.max(...e))];
  },
  /** 絶対値の下端。0 を含めば 0。 */
  absLo: (s) => s[0] <= 0 && s[1] >= 0 ? 0 : Math.min(Math.abs(s[0]), Math.abs(s[1])),
  absHi: (s) => Math.max(Math.abs(s[0]), Math.abs(s[1])),
  has0: (s) => s[0] <= 0 && s[1] >= 0
};
function mn(s) {
  if (!Number.isFinite(s)) return NaN;
  const t = Math.abs(s), n = (gt(t) - t) / 2;
  return n > 0 ? n : Number.MIN_VALUE;
}
function Ue(s, t, e, n) {
  const r = gt(e + n);
  return [It(It(s - t) - r), gt(gt(s - t) + r)];
}
function yo(s, t = 2) {
  const e = s.length - 1, n = yt.add(
    [Math.abs(s[e][0] - s[0][0]), Math.abs(s[e][0] - s[0][0])],
    [Math.abs(s[e][1] - s[0][1]), Math.abs(s[e][1] - s[0][1])]
  );
  let r = 0;
  for (const c of [s[0], s[e]])
    for (const f of [0, 1]) {
      const l = mn(c[f]);
      r = gt(r + (Number.isFinite(l) ? l : 1 / 0));
    }
  const o = It(1 - gt(4 * t * ks)), i = gt(gt(n[1] + r) / o), a = gt(gt(t * ks) * i);
  return {
    e: s.map((c) => [
      gt(mn(c[0]) + a),
      gt(mn(c[1]) + a)
    ]),
    Cplus: i
  };
}
function xo(s) {
  const t = [0];
  for (let e = 1; e < s.length; e++)
    t.push(
      t[e - 1] + Math.sqrt(
        Math.pow(s[e][0] - s[e - 1][0], 2) + Math.pow(s[e][1] - s[e - 1][1], 2)
      )
    );
  return t.map((e) => e / t[t.length - 1]);
}
function Ms(s, t = 2) {
  const { e } = yo(s, t), n = s.length - 1, r = [0], o = [0];
  let i = !0;
  for (let g = 1; g <= n; g++) {
    const p = Ue(s[g][0], s[g - 1][0], e[g][0], e[g - 1][0]), x = Ue(s[g][1], s[g - 1][1], e[g][1], e[g - 1][1]), S = yt.absLo(p), b = yt.absHi(p), y = yt.absLo(x), m = yt.absHi(x), w = Math.max(0, It(Math.sqrt(It(It(S * S) + It(y * y))))), v = gt(Math.sqrt(gt(gt(b * b) + gt(m * m))));
    (!(w > 0) || !Number.isFinite(v)) && (i = !1), r.push(w), o.push(v);
  }
  const a = [0], c = [0];
  for (let g = 1; g <= n; g++)
    a.push(It(a[g - 1] + r[g])), c.push(gt(c[g - 1] + o[g]));
  const f = new Array(n + 1).fill(0), l = new Array(n + 1).fill(0);
  for (let g = n - 1; g >= 0; g--)
    f[g] = It(f[g + 1] + r[g + 1]), l[g] = gt(l[g + 1] + o[g + 1]);
  const h = xo(s), d = [], u = [];
  for (let g = 0; g <= n; g++) {
    if (g === 0) {
      d.push([0, 0]), u.push(0);
      continue;
    }
    if (g === n) {
      d.push([1, 1]), u.push(0);
      continue;
    }
    const p = Math.max(0, It(a[g] / gt(a[g] + l[g]))), x = Math.min(1, gt(c[g] / It(c[g] + f[g])));
    d.push([p, x]), u.push(gt(Math.max(Math.abs(h[g] - p), Math.abs(h[g] - x))));
  }
  for (let g = 1; g <= n; g++) h[g] > h[g - 1] || (i = !1);
  return { I: d, E: u, r: h, e, ok: i };
}
const Pe = (s, t) => [
  yt.sub(yt.mul(s[0], t[0]), yt.mul(s[1], t[1])),
  yt.add(yt.mul(s[0], t[1]), yt.mul(s[1], t[0]))
], Ss = (s) => [s[0], [-s[1][1], -s[1][0]]];
function ko(s, t, e, n) {
  const r = s.length - 1, o = (d, u, g, p) => [
    Ue(d[g][0], d[p][0], u[g][0], u[p][0]),
    Ue(d[g][1], d[p][1], u[g][1], u[p][1])
  ];
  let i = 0, a = -1;
  for (let d = 1; d <= r; d++) {
    const u = Math.hypot(s[d][0] - s[0][0], s[d][1] - s[0][1]);
    u > a && (a = u, i = d);
  }
  const c = o(s, e, i, 0), f = o(t, n, i, 0);
  if (!(a > 0)) return !1;
  let l = !0, h = !0;
  for (let d = 1; d <= r; d++) {
    const u = o(t, n, d, 0), g = o(s, e, d, 0), p = Pe(u, c), x = Pe(g, f);
    yt.has0(yt.sub(p[0], x[0])) && yt.has0(yt.sub(p[1], x[1])) || (l = !1);
    const S = Pe(u, Ss(c)), b = Pe(Ss(g), f);
    if (yt.has0(yt.sub(S[0], b[0])) && yt.has0(yt.sub(S[1], b[1])) || (h = !1), !l && !h) return !1;
  }
  return l || h;
}
function Mo(s, t, e, n = 1e-9) {
  const r = s.length - 2;
  if (r !== t.length - 2 || r < 1) return { ok: !1, reason: "count" };
  const o = Ms(s), i = Ms(t);
  if (!o.ok || !i.ok) return { ok: !1, reason: "degenerate", T0: e };
  let a = !0, c = 0, f = 0;
  for (let g = 1; g <= r; g++)
    Math.abs(o.r[g] - i.r[g]) <= e || (a = !1), c = Math.max(c, o.E[g]), f = Math.max(f, i.E[g]);
  if (a) return { ok: !1, reason: "allOld", T0: e };
  const l = [0];
  for (let g = 1; g <= r; g++) {
    if (o.I[g][1] < i.I[g][0] || i.I[g][1] < o.I[g][0])
      return { ok: !1, reason: "disjoint", T0: e };
    const p = Math.min(gt(o.E[g] + i.E[g]), n);
    l.push(p);
    const x = gt(Math.abs(o.r[g] - i.r[g]));
    if (!(x <= e || x <= p))
      return { ok: !1, reason: "cap", T0: e };
  }
  if (!ko(s, t, o.e, i.e))
    return { ok: !1, reason: "notSimilar", T0: e };
  const h = gt(c + f);
  let d = 1 / 0;
  for (let g = 0; g <= r; g++) {
    const p = Math.max(o.I[g][1], i.I[g][1]), x = Math.min(o.I[g + 1][0], i.I[g + 1][0]);
    d = Math.min(d, It(x - p));
  }
  const u = Math.max(e, Math.min(h, n));
  if (!(d > gt(u + h))) return { ok: !1, reason: "separation", T0: e };
  for (let g = 1; g <= r; g++)
    for (let p = 1; p <= r; p++)
      if (g !== p && Math.abs(o.r[g] - i.r[p]) <= e)
        return { ok: !1, reason: "offDiagonal", T0: e };
  return { ok: !0, T0: e, bounds: l };
}
const So = 256 * Number.EPSILON, nr = 4, Eo = 1e-9;
function _o(s) {
  const t = Math.abs(s);
  if (!Number.isFinite(t)) return NaN;
  const e = new DataView(new ArrayBuffer(8));
  e.setFloat64(0, t);
  const n = e.getUint32(0) >>> 20 & 2047;
  return Math.pow(2, Math.max(n, 1) - 1023 - 52);
}
function Ao(s) {
  let t = 0;
  for (const e of s)
    t = Math.max(t, Math.abs(e[0]), Math.abs(e[1]));
  return t;
}
function Io(s, t, e = nr) {
  const n = (o) => {
    let i = 0;
    for (let c = 1; c < o.length; c++)
      i += Math.sqrt(
        Math.pow(o[c][0] - o[c - 1][0], 2) + Math.pow(o[c][1] - o[c - 1][1], 2)
      );
    const a = _o(Ao(o)) / i;
    return Number.isFinite(a) ? a : 0;
  }, r = So + e * (n(s) + n(t));
  return Math.min(r, Eo);
}
function No(s, t, e, n) {
  const r = new Int32Array(s.length).fill(-1), o = new Int32Array(t.length).fill(-1), i = s.length - 2, a = t.length - 2;
  if (i < 1 || a < 1) return { illstToMerc: r, mercToIllst: o };
  const c = (v, M) => Math.abs(t[M + 1][3] - s[v + 1][3]) <= e || n !== void 0 && v === M && n[v] === !0;
  let f = i, l = -1, h = a, d = -1;
  for (let v = 0; v < i; v++)
    for (let M = 0; M < a; M++)
      c(v, M) && (f = Math.min(f, v), l = Math.max(l, v), h = Math.min(h, M), d = Math.max(d, M));
  if (l < 0) return { illstToMerc: r, mercToIllst: o };
  const u = l - f + 1, g = d - h + 1, p = g + 1, x = new Int32Array((u + 1) * p), S = new Float64Array((u + 1) * p), b = new Uint8Array((u + 1) * p), y = (v, M, E, k) => v > E || v === E && M < k;
  for (let v = 1; v <= u; v++)
    for (let M = 1; M <= g; M++) {
      const E = v * p + M, k = E - p, A = E - 1;
      let T = x[k], R = S[k], z = 0;
      y(x[A], S[A], T, R) && (T = x[A], R = S[A], z = 1);
      const I = f + v - 1, F = h + M - 1;
      if (c(I, F)) {
        const N = k - 1, B = x[N] + 1, C = S[N] + Math.abs(t[F + 1][3] - s[I + 1][3]);
        y(B, C, T, R) && (T = B, R = C, z = 2);
      }
      x[E] = T, S[E] = R, b[E] = z;
    }
  let m = u, w = g;
  for (; m > 0 && w > 0; ) {
    const v = b[m * p + w];
    if (v === 2) {
      const M = f + m - 1 + 1, E = h + w - 1 + 1;
      r[M] = E, o[E] = M, m--, w--;
    } else v === 0 ? m-- : w--;
  }
  return { illstToMerc: r, mercToIllst: o };
}
function sr(s, t, e, n = nr) {
  const r = En(s.length - 2, t.length - 2);
  if (r) throw new Error(`interpolateEdgeNodes: ${r}`);
  const o = Io(s, t, n);
  let i;
  e === "perPoint" && Mo(s, t, o).ok && (i = s.map(() => !0));
  const a = [s, t].map((u) => {
    const g = u.map((x, S, b) => {
      if (S === 0) return 0;
      const y = b[S - 1];
      return Math.sqrt(
        Math.pow(x[0] - y[0], 2) + Math.pow(x[1] - y[1], 2)
      );
    }), p = g.reduce((x, S, b) => b === 0 ? [0] : (x.push(x[b - 1] + S), x), []);
    return p.map((x, S, b) => {
      const y = x / b[b.length - 1];
      return [u[S], g[S], p[S], y];
    });
  }), { illstToMerc: c, mercToIllst: f } = No(a[0], a[1], o, i), l = [c, f], h = (u, g) => {
    for (let p = 1; p < g.length - 1; p++)
      if (Math.abs(g[p][3] - u) <= o) return !0;
    return !1;
  }, d = [];
  return a.forEach((u, g) => {
    const p = a[g ? 0 : 1];
    u.forEach((x, S) => {
      if (S === 0 || S === u.length - 1) return;
      const b = x[0], y = x[3], m = l[g][S];
      if (m >= 0) {
        g === 0 && d.push([b, p[m][0], y]);
        return;
      }
      if (!h(y, p))
        for (let w = 0; w < p.length - 1; w++) {
          const v = p[w], M = p[w + 1], E = v[3], k = M[3];
          if (E < y && k > y) {
            const A = (y - E) / (k - E), T = [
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
  }), d.sort((u, g) => u[2] - g[2]);
}
const rr = /* @__PURE__ */ new WeakSet();
function To(s) {
  rr.add(s);
}
function ir(s) {
  return s !== void 0 && rr.has(s);
}
const Fo = 5e-3, Oo = 0.999, Es = 1e-9, Bo = (s, t) => {
  const e = Math.atan2(s[0] - t[0], s[1] - t[1]) * (180 / Math.PI);
  return e < 0 ? e + 360 : e;
};
function _s(s, t) {
  const e = $e(s, t), n = Bo(s, t) - e * 10;
  return n < Es ? [e, (e + 35) % 36] : n > 10 - Es ? [e, (e + 1) % 36] : [e];
}
function As(s, t) {
  let e = 0;
  for (let n = 0; n < s.length; n++) {
    const r = s[n], o = s[(n + 1) % s.length], i = Math.sign(ct(r[0], r[1], o[0], o[1], t[0], t[1]));
    if (i === 0) return !1;
    if (e === 0) e = i;
    else if (i !== e) return !1;
  }
  return e !== 0;
}
class In {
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
    const r = [...t.gcps, ...t.nodeOrder()], o = new Set(t.supplements.map(({ vertex: l }) => l));
    for (const l of r)
      o.has(l) || (this.sum[0] += n(l).forw[0], this.sum[1] += n(l).forw[1], this.count++);
    this.mean0 = [this.sum[0] / this.count, this.sum[1] / this.count], this.centroid = t.centroid ?? { forw: [this.mean0[0], this.mean0[1]] };
    const i = (l) => {
      const h = se(r.map((d) => n(d)[l]));
      for (const [d, u] of h)
        this.hullVertices.add(r[d]), this.hullVertices.add(r[u]);
      return h.map(([d]) => n(r[d])[l]);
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
    for (const l of r) {
      const { forw: h } = n(l), d = this.forwDistance(h);
      if (d !== 0)
        for (const u of _s(h, this.centroid.forw))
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
    return e.every((r) => n.has(r)) ? new In(t) : null;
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
    let o = 1 / 0;
    for (let i = 0; i < this.ring.length; i++) {
      const a = this.ring[i], c = this.ring[(i + 1) % this.ring.length], f = c[0] - a[0], l = c[1] - a[1], h = f * r - l * n;
      if (h === 0) continue;
      const d = (f * (a[1] - e[1]) - l * (a[0] - e[0])) / h, u = (n * (a[1] - e[1]) - r * (a[0] - e[0])) / h;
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
    let r = this.sum[0], o = this.sum[1], i = this.count;
    for (const c of e) {
      if (c.vertex !== void 0) {
        const f = c.vertex, { forw: l, bakw: h } = t.mesh.vertices.get(f);
        if (this.hullVertices.has(f) || this.binHolders.has(f) || !(this.ringRatio(h) < Oo) || c.gcp && (l[0] === n.minx || l[0] === n.maxx || l[1] === n.miny || l[1] === n.maxy))
          return;
        c.counted && (r -= l[0], o -= l[1], i--);
      }
      if (c.to) {
        const { forw: f, bakw: l } = c.to;
        if (!As(this.hull.forw, f) || !As(this.hull.bakw, l) || c.gcp && !(f[0] > n.minx && f[0] < n.maxx && f[1] > n.miny && f[1] < n.maxy))
          return;
        const h = this.forwDistance(f);
        if (h > 0) {
          for (const d of _s(f, this.centroid.forw))
            if (!(h < this.binMax[d])) return;
        }
        if (!(this.ringRatio(l) < 1)) return;
        c.counted && (r += f[0], o += f[1], i++);
      }
    }
    if (!(i === 0 || !(Math.hypot(
      r / i - this.mean0[0],
      o / i - this.mean0[1]
    ) <= Fo * this.diagonal)))
      return { sum: [r, o], count: i };
  }
  /** 当てた編集を、算術平均に反映する（{@link keeps} が返した値を渡す）。 */
  commit(t) {
    this.sum = t.sum, this.count = t.count;
  }
}
const Is = (s, t, e) => Math.sign(ct(s[0], s[1], t[0], t[1], e[0], e[1])), Ro = 1024 * 2 ** -51, Po = 1024 * Number.EPSILON;
function Do(s, t) {
  return typeof t != "number" || !Number.isFinite(s) || !Number.isFinite(t) ? !1 : Math.abs(s - t) <= Ro + Po * Math.max(Math.abs(s), Math.abs(t));
}
class Co {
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
    return this.bandStats === void 0 && (this.bandStats = In.of(this)), this.bandStats;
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
      const [o, i] = $s(e, r);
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
      const { forw: r, bakw: o } = this.mesh.vertices.get(n), i = t(r);
      (i[0] !== o[0] || i[1] !== o[1]) && e++;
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
        edge: e.edge.map((o) => t.get(o)),
        ...e.anchor === void 0 ? {} : { anchor: t.get(e.anchor) },
        forw: dt(n),
        bakw: dt(r)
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
      return e.reduce((r, o) => r + Math.max(o.length, 1), 0);
    let n = 0;
    for (let r = e.length; r < t.length; r++) {
      const o = t[r];
      n += Array.isArray(o) ? Math.max(o.length, 1) : 1;
    }
    return e.forEach((r, o) => {
      const i = t[o];
      if (!Array.isArray(i) || i.length !== r.length) {
        n += Math.max(r.length, 1);
        return;
      }
      r.forEach((a, c) => {
        Do(a, i[c]) || n++;
      });
    }), n;
  }
  /** 対応点と必須エッジ（`setPoints`・`setEdges` に入れる形。座標は内部の座標系）と、その id の並び。 */
  inputs() {
    const t = (n) => this.mesh.vertices.get(n), e = new Map(this.gcps.map((n, r) => [n, r]));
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
    const { mesh: t, context: e } = this, n = (l) => t.vertices.get(l), r = (l) => [
      dt(n(l).forw),
      dt(n(l).bakw)
    ], o = this.indexTable(), i = {};
    i.version = e.version, i.points = this.gcps.map(r), i.weight_buffer = {};
    const a = this.ring.map(r);
    if (e.outer?.outerTransform === "worldFile")
      i.outerTransform = "worldFile", i.worldFile = e.outer.worldFile, i.vertices_points = a;
    else {
      const l = this.centroid;
      i.centroid_point = [
        dt(l.forw),
        dt(l.bakw)
      ], i.vertices_params = this.verticesParams(), i.vertices_points = a;
    }
    const c = t.revision > 0, f = c ? t.isStrict() ? "strict" : "strict_error" : e.strict_status;
    return i.strict_status = f, i.tins_points = [
      [...t.triangles.values()].map(
        (l) => l.map((h) => o.get(h))
      )
    ], !c && f === "strict_error" && e.kinks_points && (i.kinks_points = e.kinks_points), i.yaxisMode = e.yaxisMode, i.vertexMode = e.vertexMode, i.strictMode = e.strictMode, e.bounds ? (i.bounds = e.bounds, i.boundsPolygon = e.boundsPolygon, e.hasXy && (i.xy = e.xy), e.hasWh && (i.wh = e.wh)) : i.wh = e.wh, i.edges = this.edges.map(
      (l) => [
        l.forwNodes.map(dt),
        l.bakwNodes.map(dt),
        [o.get(l.start), o.get(l.end)]
      ]
    ), i.edgeNodes = this.nodeOrder().map(r), this.supplements.length > 0 && (i.supplementPairs = this.supplements.map((l) => ({
      node: Number(o.get(l.vertex).slice(1)),
      kind: l.kind,
      edge: l.edge.map((h) => o.get(h)),
      ...l.anchor === void 0 ? {} : { anchor: o.get(l.anchor) }
    }))), e.outer?.outerTransform === "extrapolate" && (i.outerTransform = "extrapolate"), i;
  }
}
function Ns(s, t, e = {}) {
  if (s.version !== void 0 && s.version < 3)
    return { reason: "v2" };
  if (s.strict_status === "loose" || s.tins_points.length !== 1)
    return { reason: "loose" };
  const n = s.outerTransform, r = n === "worldFile" && s.yaxisMode === "follow" ? 1 : -1, o = s.points, i = s.edgeNodes ?? [], a = s.vertices_points ?? [], c = o.length, f = (w) => {
    if (typeof w == "number") return o[w];
    const v = Number(w.slice(1));
    return w.startsWith("e") ? i[v] : w.startsWith("b") ? a[v] : void 0;
  };
  let l = 0, h = 0;
  for (const w of s.tins_points[0]) {
    const [v, M, E] = w.map(f);
    if (!v || !M || !E) return { reason: "inconsistent" };
    const k = Is(v[0], M[0], E[0]);
    h += k, l += k * Is(v[1], M[1], E[1]);
  }
  if ((l < 0 ? -1 : 1) !== r) return { reason: "orientation" };
  const d = new We(r, h < 0 ? -1 : 1), u = new Co(d, {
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
  o.forEach(([w, v], M) => {
    const E = e.points?.[M] ?? M, k = d.addVertex({ kind: "gcp", id: E }, w, v);
    u.gcps.push(k), u.pointVertex.set(E, k), g.set(M, k);
  });
  const p = s.edges ?? [];
  if (u.edges = p.map(
    ([w, v, [M, E]], k) => ({
      id: e.edges?.[k] ?? k,
      start: g.get(M),
      end: g.get(E),
      forwNodes: w.map(dt),
      bakwNodes: v.map(dt),
      nodes: []
    })
  ), u.edges.some(({ start: w, end: v }) => w === void 0 || v === void 0))
    return { reason: "inconsistent" };
  const x = /* @__PURE__ */ new Map();
  {
    let w = 0;
    for (const [, v] of t)
      v >= c ? x.has(v - c) || x.set(v - c, w) : w++;
    if (w !== u.edges.length) return { reason: "inconsistent" };
  }
  i.forEach(([w, v], M) => {
    const E = x.get(M);
    let k;
    if (E !== void 0) {
      const A = u.edges[E];
      k = d.addVertex(
        { kind: "edgeNode", edge: A.id, order: A.nodes.length },
        w,
        v,
        [ze(A.id)]
      ), A.nodes.push(k);
    } else
      k = d.addVertex(
        { kind: "supplement", key: `s${u.nextSupplement++}` },
        w,
        v
      );
    g.set(`e${M}`, k);
  });
  for (const w of u.edges) {
    const v = ze(w.id);
    d.vertices.get(w.start).groups.push(v), d.vertices.get(w.end).groups.push(v);
  }
  a.forEach(([w, v], M) => {
    const E = d.addVertex({ kind: "boundary", order: M }, w, v, [
      ce
    ]);
    u.ring.push(E), g.set(`b${M}`, E);
  });
  const S = new Map(
    (s.supplementPairs ?? []).map((w) => [w.node, w])
  );
  for (let w = 0; w < i.length; w++) {
    if (x.has(w)) continue;
    const v = S.get(w), M = v?.edge.map((E) => g.get(E));
    if (!v || !M || M.some((E) => E === void 0))
      return { reason: "inconsistent" };
    if (v.anchor !== void 0 && g.get(v.anchor) === void 0)
      return { reason: "inconsistent" };
    u.supplements.push({
      vertex: g.get(`e${w}`),
      kind: v.kind,
      edge: M,
      ...v.anchor === void 0 ? {} : { anchor: g.get(v.anchor) }
    });
  }
  if (s.centroid_point)
    u.centroid = {
      forw: dt(s.centroid_point[0]),
      bakw: dt(s.centroid_point[1])
    };
  else if (n !== "worldFile") return { reason: "inconsistent" };
  for (const w of s.tins_points[0]) {
    const [v, M, E] = w.map((k) => g.get(k));
    d.addTriangle(v, M, E);
  }
  const b = (w) => w < c ? g.get(w) : g.get(`e${w - c}`);
  for (const [w, v] of t) {
    const M = b(w), E = b(v);
    if (M === void 0 || E === void 0) return { reason: "inconsistent" };
    d.setFlag(M, E, zt);
  }
  const y = [...u.gcps, ...u.nodeOrder()], m = se(
    y.map((w) => d.vertices.get(w).forw)
  );
  for (const [w, v] of m)
    d.hasEdge(y[w], y[v]) && d.setFlag(y[w], y[v], Rt);
  return d.boundarySimple = d.computeBoundarySimple(), { model: u };
}
const Vo = 3, mt = (s) => ({ ok: !1, reason: s }), or = { overlap: 0, forbidden: 0, polish: 0 }, Ts = (s, t, e) => ct(s[0], s[1], t[0], t[1], e[0], e[1]), qe = (s, t) => s[0] === t[0] && s[1] === t[1];
function Ke(s, t, e) {
  const n = (a) => s.vertices.get(a).forw, r = (a) => {
    const c = s.positive(a);
    return c !== void 0 && c.every((f, l) => Ts(n(f), n(c[(l + 1) % 3]), t) >= 0);
  }, o = [e];
  let i = e;
  for (let a = 0; a <= s.triangles.size; a++) {
    const c = s.positive(i);
    if (!c) break;
    let f, l = !1;
    for (let h = 0; h < 3 && f === void 0; h++) {
      const d = c[h], u = c[(h + 1) % 3];
      Ts(n(d), n(u), t) >= 0 || (l = !0, f = s.byEdge.get(at(d, u)).find((g) => g !== i));
    }
    if (!l) return { triangle: i, path: o };
    if (f === void 0) break;
    i = f, o.push(i);
  }
  for (const a of s.triangles.keys())
    if (r(a)) return { triangle: a, path: [a] };
}
function ar(s, t, e) {
  const n = (i) => s.vertices.get(i).forw, r = /* @__PURE__ */ new Set([e]), o = [e];
  for (let i = 0; i < o.length; i++) {
    const a = s.triangles.get(o[i]);
    for (let c = 0; c < 3; c++) {
      const f = at(a[c], a[(c + 1) % 3]);
      if (!((s.edgeFlags.get(f) ?? 0) & (zt | Rt)))
        for (const l of s.byEdge.get(f)) {
          if (r.has(l)) continue;
          const h = s.positive(l);
          if (!h) continue;
          const [d, u, g] = h.map(n);
          je(
            d[0],
            d[1],
            u[0],
            u[1],
            g[0],
            g[1],
            t[0],
            t[1]
          ) * Js > 0 && (r.add(l), o.push(l));
        }
    }
  }
  return r;
}
function Fs(s, t, e, n) {
  const r = Ke(s, t, n);
  if (!r) return;
  const o = (f) => s.vertices.get(f).forw, i = (f) => {
    const l = s.triangles.get(f);
    for (let h = 0; h < 3; h++) {
      const d = o(l[h]), u = o(l[(h + 1) % 3]);
      if (Ve(t[0], t[1], e[0], e[1], d[0], d[1], u[0], u[1]))
        return !0;
    }
    return !1;
  }, a = /* @__PURE__ */ new Set([r.triangle]), c = [r.triangle];
  for (let f = 0; f < c.length; f++) {
    const l = s.triangles.get(c[f]);
    for (let h = 0; h < 3; h++)
      for (const d of s.byEdge.get(at(l[h], l[(h + 1) % 3])))
        a.has(d) || !i(d) || (a.add(d), c.push(d));
  }
  return a;
}
function He(s, t, e) {
  if (e?.force) return () => s.resetBand();
  const n = s.band(), r = n?.keeps(s, t);
  if (!(!n || !r))
    return () => n.commit(r);
}
function Je(s, t, e, n) {
  let r = t, o;
  for (let i = 0; i <= Vo; i++) {
    const a = s.replace(r, e);
    if (a.ok)
      return {
        ok: !0,
        mode: "replaced",
        removed: a.removed,
        added: a.added,
        grown: i,
        size: r.size,
        flips: a.flips,
        vertices: n
      };
    if (o ??= a.reason, a.reason === "tooLarge") break;
    r = s.grow(r);
  }
  return mt(o ?? "notDisk");
}
function Qe(s, t, e, n) {
  const { mesh: r } = s, o = (m) => e && m === e.vertex ? e : r.vertices.get(m), i = /* @__PURE__ */ new Set(), a = [], c = [], f = [], l = r.triangles.keys().next().value;
  if (l === void 0) return mt("unsupported");
  if (e) {
    const m = r.star(e.vertex);
    if (m.size === 0) return mt("unsupported");
    a.push({ vertex: e.vertex, to: e, gcp: !0, counted: !0 });
    for (const v of m) i.add(v);
    const w = r.vertices.get(e.vertex);
    if (!qe(e.forw, w.forw)) {
      const v = Ke(r, e.forw, m.values().next().value);
      if (!v) return mt("pointOutside");
      if (r.triangles.get(v.triangle).some((M) => M !== e.vertex && qe(r.vertices.get(M).forw, e.forw)))
        return mt("duplicate");
      if (!m.has(v.triangle)) {
        for (const M of v.path) i.add(M);
        for (const M of ar(r, e.forw, v.triangle)) i.add(M);
      }
    }
  }
  if (e) {
    const m = new Set(t.map((w) => w.edge));
    for (const w of s.edges) {
      if (m.has(w) || w.nodes.length > 0 || w.start !== e.vertex && w.end !== e.vertex) continue;
      const v = w.start === e.vertex ? w.end : w.start, M = Fs(r, r.vertices.get(v).forw, e.forw, l);
      if (!M) return mt("pointOutside");
      for (const E of M) i.add(E);
    }
  }
  const h = [];
  for (const m of t) {
    const { edge: w } = m;
    if (!m.fresh) {
      const T = [w.start, ...w.nodes, w.end];
      for (let R = 0; R + 1 < T.length; R++) f.push([T[R], T[R + 1]]);
      if (w.nodes.length === 0)
        for (const R of r.byEdge.get(at(w.start, w.end)) ?? []) i.add(R);
      for (const R of w.nodes) {
        for (const z of r.byVertex.get(R)) i.add(z);
        c.push(R), a.push({ vertex: R, gcp: !1, counted: !0 });
      }
    }
    if (m.drop) continue;
    const v = o(w.start), M = o(w.end), E = m.forwNodes.length > 0 || m.bakwNodes.length > 0, k = E ? sr(
      [v.forw, ...m.forwNodes, M.forw],
      [v.bakw, ...m.bakwNodes, M.bakw],
      // この網が旧方式でしか再現できなければ、局所編集でも同じ方式を使う
      ir(s) ? "legacy" : "perPoint"
    ).map(([T, R]) => [T, R]) : [];
    if (E && k.length === 0) return mt("unsupported");
    m.forwNodes = m.forwNodes.map(dt), m.bakwNodes = m.bakwNodes.map(dt), h.push({ spec: m, nodes: k });
    for (const [T, R] of k)
      a.push({ to: { forw: T, bakw: R }, gcp: !1, counted: !0 });
    const A = [v.forw, ...k.map(([T]) => T), M.forw];
    for (let T = 0; T + 1 < A.length; T++) {
      const R = Fs(r, A[T], A[T + 1], l);
      if (!R) return mt("pointOutside");
      for (const z of R) i.add(z);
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
  const d = He(s, a, n);
  if (!d) return mt("unsupported");
  const u = c.map((m) => r.vertices.get(m).ref), g = [], p = [], x = [], S = /* @__PURE__ */ new Map();
  for (const { spec: m, nodes: w } of h) {
    const { edge: v } = m, M = ze(v.id);
    if (m.fresh)
      for (const A of [v.start, v.end]) {
        const { groups: T } = r.vertices.get(A);
        T.includes(M) || (T.push(M), x.push({ vertex: A, group: M }));
      }
    const E = w.map(
      ([A, T], R) => r.addVertex({ kind: "edgeNode", edge: v.id, order: R }, A, T, [M])
    );
    g.push(...E), S.set(m, E);
    const k = [v.start, ...E, v.end];
    for (let A = 0; A + 1 < k.length; A++)
      p.push([k[A], k[A + 1], zt]);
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
      r.revision++, y = { ok: !0, mode: "moved", removed: [], added: [], grown: 0, size: 0, flips: or, vertices: b };
    }
  else
    y = Je(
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
    for (const { vertex: m, group: w } of x) {
      const { groups: v } = r.vertices.get(m);
      v.splice(v.indexOf(w), 1);
    }
    return y;
  }
  d();
  for (const m of t) {
    const { edge: w } = m;
    if (m.drop) {
      const v = ze(w.id);
      for (const M of [w.start, w.end]) {
        const { groups: E } = r.vertices.get(M), k = E.indexOf(v);
        k !== -1 && E.splice(k, 1);
      }
      w.nodes = [];
      continue;
    }
    w.nodes = S.get(m), w.forwNodes = m.forwNodes, w.bakwNodes = m.bakwNodes;
  }
  return y;
}
function Lo(s, t, e, n) {
  const { mesh: r } = s, o = s.pointVertex.get(t);
  if (o === void 0) return mt("unknownPoint");
  const i = r.vertices.get(o), a = dt(e.forw ?? i.forw), c = dt(e.bakw ?? i.bakw), l = s.edges.filter(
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
  if (l.length === 0 && qe(a, i.forw)) {
    const h = He(
      s,
      [{ vertex: o, to: { forw: a, bakw: c }, gcp: !0, counted: !0 }],
      n
    );
    if (!h) return mt("unsupported");
    const d = r.star(o);
    if (d.size === 0) return mt("unsupported");
    const u = (p) => p === o ? { ...i, bakw: c } : r.vertices.get(p);
    if ([...d].every((p) => {
      const [x, S, b] = r.triangles.get(p);
      return r.okNew(x, S, b, u);
    }))
      return r.relocate(o, a, c), h(), {
        ok: !0,
        mode: "moved",
        removed: [],
        added: [],
        grown: 0,
        size: d.size,
        flips: or,
        vertices: { added: [], removed: [], moved: [o] }
      };
  }
  return Qe(s, l, { vertex: o, forw: a, bakw: c }, n);
}
function $o(s, t, e, n, r, o) {
  const { mesh: i } = s;
  if (s.pointVertex.has(t)) return mt("idInUse");
  const a = i.triangles.keys().next().value;
  if (a === void 0) return mt("unsupported");
  const c = He(
    s,
    [{ to: { forw: e, bakw: n }, gcp: !0, counted: !0 }],
    o
  );
  if (!c) return mt("unsupported");
  const f = Ke(i, e, a);
  if (!f) return mt("pointOutside");
  if (i.triangles.get(f.triangle).some((u) => qe(i.vertices.get(u).forw, e)))
    return mt("duplicate");
  const h = i.addVertex({ kind: "gcp", id: t }, e, n), d = Je(
    i,
    ar(i, e, f.triangle),
    { add: [h] },
    { added: [h], removed: [], moved: [] }
  );
  return d.ok ? (c(), s.gcps.splice(r ?? s.gcps.length, 0, h), s.pointVertex.set(t, h), d) : (i.dropVertex(h), d);
}
function Xo(s, t, e) {
  const { mesh: n } = s, r = s.pointVertex.get(t);
  if (r === void 0) return mt("unknownPoint");
  if (s.edges.some((f) => f.start === r || f.end === r) || s.supplements.some(
    (f) => f.edge.includes(r) || f.anchor === r
  ))
    return mt("unsupported");
  const o = He(
    s,
    [{ vertex: r, gcp: !0, counted: !0 }],
    e
  );
  if (!o) return mt("unsupported");
  const i = n.star(r);
  if (i.size === 0) return mt("unsupported");
  const a = n.vertices.get(r).ref, c = Je(
    n,
    i,
    { remove: [r] },
    { added: [], removed: [a], moved: [] }
  );
  return c.ok && (o(), s.gcps.splice(s.gcps.indexOf(r), 1), s.pointVertex.delete(t)), c;
}
function zo(s, t) {
  const { mesh: e } = s, n = s.pointVertex.get(t), r = [];
  if (n === void 0) return r;
  for (const o of [...s.supplements]) {
    if (!o.edge.includes(n) && o.anchor !== n) continue;
    const i = e.star(o.vertex), a = e.vertices.get(o.vertex).ref, c = Je(
      e,
      i,
      { remove: [o.vertex] },
      { added: [], removed: [a], moved: [] }
    );
    if (r.push(c), !c.ok) break;
    s.supplements.splice(s.supplements.indexOf(o), 1), s.resetBand();
  }
  return r;
}
function Uo(s, t, e, n, r = [], o = [], i, a) {
  if (s.edges.some((d) => d.id === t)) return mt("idInUse");
  const c = s.pointVertex.get(e), f = s.pointVertex.get(n);
  if (c === void 0 || f === void 0 || c === f)
    return mt("unknownPoint");
  const l = {
    id: t,
    start: c,
    end: f,
    forwNodes: r.map(dt),
    bakwNodes: o.map(dt),
    nodes: []
  }, h = Qe(
    s,
    [{ edge: l, fresh: !0, drop: !1, forwNodes: r, bakwNodes: o }],
    void 0,
    a
  );
  return h.ok && s.edges.splice(i ?? s.edges.length, 0, l), h;
}
function qo(s, t, e) {
  const n = s.edges.find((o) => o.id === t);
  if (!n) return mt("unknownEdge");
  const r = Qe(
    s,
    [{ edge: n, fresh: !1, drop: !0, forwNodes: [], bakwNodes: [] }],
    void 0,
    e
  );
  return r.ok && s.edges.splice(s.edges.indexOf(n), 1), r;
}
function Yo(s, t, e, n, r) {
  const o = s.edges.find((i) => i.id === t);
  return o ? Qe(
    s,
    [{ edge: o, fresh: !1, drop: !1, forwNodes: e, bakwNodes: n }],
    void 0,
    r
  ) : mt("unknownEdge");
}
function jo(s, t) {
  const { mesh: e } = s, n = s.worldFileProjection();
  if (!s.centroid && !n) return { ok: !1, reason: "bandNotAnnulus" };
  const r = (V) => e.vertices.get(V), o = new Set(s.supplements.map(({ vertex: V }) => V)), i = [...s.gcps, ...s.nodeOrder()], a = i.filter((V) => !o.has(V));
  if (a.length < 3) return { ok: !1, reason: "bandFailed" };
  let c = 0, f = 0;
  for (const V of a)
    c += r(V).forw[0], f += r(V).forw[1];
  const l = [c / a.length, f / a.length], h = e.triangles.keys().next().value, d = h === void 0 ? void 0 : Ke(e, l, h);
  if (!d) return { ok: !1, reason: "bandFailed" };
  const [u, g, p] = e.triangles.get(d.triangle).map(r), x = (g.forw[0] - u.forw[0]) * (p.forw[1] - u.forw[1]) - (p.forw[0] - u.forw[0]) * (g.forw[1] - u.forw[1]);
  if (x === 0) return { ok: !1, reason: "bandFailed" };
  const S = ((l[0] - u.forw[0]) * (p.forw[1] - u.forw[1]) - (p.forw[0] - u.forw[0]) * (l[1] - u.forw[1])) / x, b = ((g.forw[0] - u.forw[0]) * (l[1] - u.forw[1]) - (l[0] - u.forw[0]) * (g.forw[1] - u.forw[1])) / x, y = {
    forw: l,
    bakw: [
      u.bakw[0] + S * (g.bakw[0] - u.bakw[0]) + b * (p.bakw[0] - u.bakw[0]),
      u.bakw[1] + S * (g.bakw[1] - u.bakw[1]) + b * (p.bakw[1] - u.bakw[1])
    ]
  }, m = s.centroid?.forw ?? l, w = {};
  for (const V of ["forw", "bakw"])
    for (const [U] of se(a.map((X) => r(X)[V]))) {
      const X = r(a[U]);
      w[`${X.forw[0]}:${X.forw[1]}`] = { forw: X.forw, bakw: X.bakw };
    }
  const v = s.gcps.map((V) => r(V).forw[0]), M = s.gcps.map((V) => r(V).forw[1]), E = Math.min(...v), k = Math.max(...v), A = Math.min(...M), T = Math.max(...M), R = {
    convexBuf: w,
    centroid: y,
    allGcps: i.map((V) => ({ forw: r(V).forw, bakw: r(V).bakw })),
    minx: E,
    maxx: k,
    miny: A,
    maxy: T
  }, z = n ? (V) => Gs(V, n) : t === "birdeye" ? js : Ys, I = new Set(s.ring.map((V) => $e(r(V).forw, m))), F = /* @__PURE__ */ new Set();
  for (let V = 0; V < 36; V++) I.has(V) || F.add(V);
  const N = s.ring.length <= 4 ? { cornersOnly: !0 } : F.size > 0 && s.ring.length < 36 ? { skipBins: F } : void 0, B = N ? [N, void 0] : [void 0], C = se(i.map((V) => r(V).forw)), P = s.ring.map((V) => r(V).ref), _ = k - E, O = T - A;
  let L = "bandFailed";
  for (const V of B) for (const U of _n) {
    const X = z(
      {
        ...R,
        ...V ? { ring: V } : {},
        minx: E - U * _,
        maxx: k + U * _,
        miny: A - U * O,
        maxy: T + U * O
      },
      !0
    );
    if (X.length < 4 || !X.every(({ bakw: H }) => H.every(Number.isFinite)) || !n && (!fe(X.map((H) => H.forw), y.forw, -1) || !fe(X.map((H) => H.bakw), y.bakw, 1)))
      continue;
    const Y = { mesh: e, indexOf: /* @__PURE__ */ new Map(), interior: i, ring: s.ring }, q = Qs(Y, { vertices: X, hull: C });
    if (!q.ok) {
      if (q.reason === "bandNotAnnulus") return { ok: !1, reason: "bandNotAnnulus" };
      L = "bandFailed";
      continue;
    }
    return s.ring = Y.ring, n || (s.centroid = y), s.resetBand(), {
      ok: !0,
      removed: q.removed,
      added: q.added,
      removedVertices: P,
      addedVertices: Y.ring,
      margin: U
    };
  }
  return { ok: !1, reason: L };
}
const Ye = (s, t) => t ? [s[0], -1 * s[1]] : s;
function Go(s, t, e) {
  const n = s.points.slice(), r = s.pointIds.slice(), o = s.edges.map(
    ([u, g, [p, x]]) => ({ forwNodes: u, bakwNodes: g, start: s.pointIds[p], end: s.pointIds[x] })
  ), i = s.edgeIds.slice(), a = (u) => {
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
  }, l = (...u) => {
    for (const g of u)
      if (!we(g))
        throw new Error("applyEdits: 座標が有限の数ではないか、絶対値が上限（1e12）を超えています");
  }, h = (u, g) => {
    const p = En(u.length, g.length);
    if (p) throw new Error(`applyEdits: 必須エッジの折れ点が多すぎます（${p}）`);
  };
  for (const u of t)
    switch (u.type) {
      case "addPoint": {
        if (!Number.isInteger(u.id) || r.includes(u.id))
          throw new Error(`applyEdits: 対応点の id ${u.id} は使えません`);
        l(u.forw, u.bakw);
        const g = f(u.position, n.length);
        n.splice(g, 0, [u.forw, Ye(u.bakw, e)]), r.splice(g, 0, u.id);
        break;
      }
      case "removePoint": {
        const g = a(u.id);
        if (o.some((p) => p.start === u.id || p.end === u.id))
          throw new Error(`applyEdits: 対応点 ${u.id} は必須エッジの端点です（先に必須エッジを外してください）`);
        n.splice(g, 1), r.splice(g, 1);
        break;
      }
      case "movePoint": {
        const g = a(u.id);
        u.forw && l(u.forw), u.bakw && l(u.bakw), n[g] = [
          u.forw ?? n[g][0],
          u.bakw ? Ye(u.bakw, e) : n[g][1]
        ];
        break;
      }
      case "addEdge": {
        if (!Number.isInteger(u.id) || i.includes(u.id))
          throw new Error(`applyEdits: 必須エッジの id ${u.id} は使えません`);
        if (a(u.start), a(u.end), u.start === u.end) throw new Error("applyEdits: 必須エッジの両端が同じ対応点です");
        h(u.forwNodes, u.bakwNodes), l(...u.forwNodes, ...u.bakwNodes);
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
        h(u.forwNodes, u.bakwNodes), l(...u.forwNodes, ...u.bakwNodes), o[g] = { ...o[g], forwNodes: u.forwNodes, bakwNodes: u.bakwNodes };
        break;
      }
      default:
        throw new Error(`applyEdits: 編集の種類 ${u.type} は扱えません`);
    }
  const d = new Map(r.map((u, g) => [u, g]));
  return {
    points: n,
    pointIds: r,
    edges: o.map((u) => [
      u.forwNodes,
      u.bakwNodes,
      [d.get(u.start), d.get(u.end)]
    ]),
    edgeIds: i
  };
}
const Os = (s) => s === "duplicate" || s === "unknownPoint" || s === "unknownEdge" || s === "idInUse" ? "unsupported" : s;
function Bs(s, t, e, n, r = !1) {
  const { mesh: o } = s, i = [...o.bad].sort((k, A) => k - A), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), f = (k) => JSON.stringify(k), l = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), u = (k, A) => {
    switch (k.type) {
      case "addPoint":
        return $o(s, k.id, k.forw, Ye(k.bakw, e), k.position, A);
      case "removePoint":
        return Xo(s, k.id, A);
      case "movePoint":
        return Lo(
          s,
          k.id,
          { forw: k.forw, bakw: k.bakw ? Ye(k.bakw, e) : void 0 },
          A
        );
      case "addEdge":
        return Uo(s, k.id, k.start, k.end, k.forwNodes, k.bakwNodes, k.position, A);
      case "removeEdge":
        return qo(s, k.id, A);
      case "replaceEdgeNodes":
        return Yo(s, k.id, k.forwNodes, k.bakwNodes, A);
    }
  };
  let g = r && n !== void 0, p = !1;
  const x = (k) => {
    for (const A of k.removed)
      c.delete(A) || a.add(A);
    for (const A of k.added) c.add(A);
    for (const A of k.vertices.removed) l.set(f(A), A);
    for (const A of k.vertices.added) h.add(A);
    for (const A of k.vertices.moved) d.add(A);
  };
  for (const k of t) {
    let A = u(k);
    if (!A.ok && A.reason === "unsupported" && n && (s.centroid || s.isWorldFile)) {
      if (k.type === "removePoint")
        for (const T of zo(s, k.id)) {
          if (!T.ok) return { ok: !1, reason: Os(T.reason) };
          x(T), p = !0, g = !0;
        }
      A = u(k, { force: !0 }), A.ok && (g = !0);
    }
    if (!A.ok) return { ok: !1, reason: Os(A.reason) };
    x(A);
  }
  if (g) {
    const k = jo(s, n.vertexMode);
    if (!k.ok) return { ok: !1, reason: k.reason };
    for (const A of k.removed)
      c.delete(A) || a.add(A);
    for (const A of k.added) c.add(A);
    for (const A of k.removedVertices) l.set(f(A), A);
    for (const A of k.addedVertices) h.add(A);
  }
  const S = /* @__PURE__ */ new Map(), b = [];
  for (const k of d) {
    const A = o.vertices.get(k);
    A && !h.has(k) && S.set(f(A.ref), { ref: A.ref, forw: A.forw, bakw: A.bakw });
  }
  for (const k of h) {
    const A = o.vertices.get(k);
    if (!A) continue;
    const T = f(A.ref), R = { ref: A.ref, forw: A.forw, bakw: A.bakw };
    l.delete(T) ? S.set(T, R) : b.push(R);
  }
  const y = /* @__PURE__ */ new Set();
  for (const k of l.keys())
    S.has(k) && y.add(k);
  for (const k of y) l.delete(k);
  let m;
  const w = (k) => {
    m = m ? [Math.min(m[0], k[0]), Math.min(m[1], k[1]), Math.max(m[2], k[0]), Math.max(m[3], k[1])] : [k[0], k[1], k[0], k[1]];
  }, v = [];
  for (const k of c) {
    const A = o.triangles.get(k);
    if (!A) continue;
    const T = A.map((R) => {
      const z = o.vertices.get(R);
      return w(z.forw), z.ref;
    });
    v.push({ id: k, vertices: T });
  }
  for (const { forw: k } of S.values()) w(k);
  const M = [...o.bad].sort((k, A) => k - A), E = M.length !== i.length || M.some((k, A) => k !== i[A]);
  return {
    ok: !0,
    refreshed: g,
    patch: {
      strict_status: o.isStrict() ? "strict" : "strict_error",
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
const Rs = 2.00704, Ps = 3.00001, Wo = 12, Ko = 4, Ds = 1, Cs = 4, Ho = 8, Jo = 24;
function Qo(s) {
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
const Vs = /* @__PURE__ */ Symbol("supplement pairs out of budget"), Zo = 32, Ls = 1e-6, ta = 24;
class ot extends Fn {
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
    const t = this.mesh, e = t.toCompiled(), n = t.inputs(), { xy: r, wh: o } = this;
    super.setCompiled(e), Object.assign(this, { xy: r, wh: o }), delete this.kinks, this.pointsSet = void 0, this.pointIds = n.pointIds, this.edgeIds = n.edgeIds, this.supplementRecords = (e.supplementPairs ?? []).map((i) => ({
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
    const n = this.yaxisMode === ot.YAXIS_FOLLOW, r = Go(this.currentInputs(), t, n);
    let o = "noMesh";
    if (this.mesh) {
      const a = this.bounds ? this.boundsPolygon : void 0;
      if (a && !r.points.every((c) => ln(c[0], a)))
        o = "unsupported";
      else {
        const c = Bs(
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
    return this.mesh = void 0, this.meshAhead = !1, this.points = r.points, this.edges = r.edges, this.edgeNodes = void 0, this.pointIds = r.pointIds, this.edgeIds = r.edgeIds, this.tins = void 0, this.indexedTins = void 0, this.editRevision = i, this.updateTin(), {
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
      lr(t.worldFile), this.requestedWorldFile = { ...t.worldFile };
    }
    t.points && this.setPoints(t.points), t.edges && this.setEdges(t.edges);
  }
  /**
   * フォーマットバージョンを取得します
   */
  getFormatVersion() {
    return this.useV2Algorithm ? Rs : Ps;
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
    this.syncFromMesh(), this.edges = On(t), this.edgeIds = void 0, this.dropMesh(), this.edgeNodes = void 0, this.tins = void 0, this.indexedTins = void 0;
  }
  /**
   * 境界ポリゴンを設定します
   */
  setBounds(t) {
    this.retireMesh(), this.bounds = t;
    let e = t[0][0], n = e, r = t[0][1], o = r;
    const i = [t[0]];
    for (let a = 1; a < t.length; a++) {
      const c = t[a];
      c[0] < e && (e = c[0]), c[0] > n && (n = c[0]), c[1] < r && (r = c[1]), c[1] > o && (o = c[1]), i.push(c);
    }
    i.push(t[0]), this.boundsPolygon = ye([i]), this.xy = [e, r], this.wh = [n - e, o - r], this.vertexMode = ot.VERTEX_PLAIN, this.tins = void 0, this.indexedTins = void 0;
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
    if (t.version = this.useV2Algorithm ? Rs : Ps, t.points = this.points, t.weight_buffer = {}, this.compiledOuter?.outerTransform === "worldFile")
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
          const r = e[n].features[0], o = r.geometry.coordinates[0][1], i = r.properties.b.geom;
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
    const n = (u) => (u !== "disabled" && (this.originIncremental = !1, this.strict_status === ot.STATUS_STRICT && (this.strict_status = u === "notStrict" || u === "boundary" ? ot.STATUS_ERROR : void 0)), { ok: !1, reason: u });
    if (this.useV2Algorithm && t.outerTransform === "worldFile")
      return { ok: !1, reason: "v2" };
    try {
      this.setCompiled(t);
    } catch {
      return this.tins = void 0, this.indexedTins = void 0, n("inconsistent");
    }
    if (!this.incremental) return n("disabled");
    const r = this.yaxisMode === ot.YAXIS_FOLLOW;
    if (e?.points && !(e.points.length === this.points.length && e.points.every(([g, p], x) => {
      const [S, b] = this.points[x];
      return g[0] === S[0] && g[1] === S[1] && p[0] === b[0] && (r ? -1 * p[1] : p[1]) === b[1];
    })) || e?.edges && JSON.stringify(On(e.edges)) !== JSON.stringify(this.edges ?? []))
      return n("inputMismatch");
    const o = this.edgeNodes ?? [], i = (u) => {
      const g = u.edgeNodes;
      return g.length + this.supplementRecords.length === o.length && g.every((x, S) => x.every((b, y) => b[0] === o[S][y][0] && b[1] === o[S][y][1])) ? u.edges : void 0;
    };
    let a, c = !1;
    try {
      if (a = i(this.buildPointsSet("perPoint")), !a) {
        const u = this.buildPointsSet("legacy");
        a = i(u), c = a !== void 0;
      }
    } catch {
      return n("inconsistent");
    }
    if (!a) return n("edgeNodes");
    const f = Ns(t, a);
    if (!("model" in f)) return n(f.reason);
    const { model: l } = f, h = l.mesh.audit();
    if (h.nonManifoldEdges > 0 || h.orphanVertices > 0 || !h.indexMatches) return n("inconsistent");
    if (h.bad.length > 0 || h.forwFolds > 0) return n("notStrict");
    if (!h.boundarySimple) return n("boundary");
    if (h.missingRequired > 0) return n("requiredEdge");
    if (h.forbiddenBoundary > 0) return n("forbidden");
    const d = t.vertices_params;
    return l.verticesParamsMismatch(d) > 0 ? n("verticesParams") : l.worldFileMismatches() > 0 ? n("inconsistent") : (this.mesh = l, this.meshFailure = void 0, c && To(l), { ok: !0 });
  }
  /**
   * 帯（補助頂点・重心）を、今の内側の点から作り直す（保存の直前に、帯を最新にするために呼ぶ。設計書 §9.5 (a)）。
   * スイッチ `incrementalBand` が要る。成り立てば差分を返し、成り立たなければ（スイッチが切れている・網が無い・
   * どの余白でも strict な帯にならない）何も変えずに undefined を返す。
   */
  refreshBand() {
    if (!this.mesh || !this.incrementalBand) return;
    const t = Bs(this.mesh, [], this.yaxisMode === ot.YAXIS_FOLLOW, { vertexMode: this.vertexMode }, !0);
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
    const { mesh: r } = n, o = r.audit();
    e.badTriangles = o.bad.length, e.forwFolds = o.forwFolds, e.nonManifoldEdges = o.nonManifoldEdges, e.indexMatches = o.indexMatches && o.badMatches && o.orphanVertices === 0, e.boundarySimple = o.boundarySimple && n.worldFileMismatches() === 0, e.missingRequiredEdges = o.missingRequired, e.boundaryOnlyTriangles = o.forbiddenBoundary, e.remainingForbiddenTriangles = o.forbiddenEdge;
    const i = { ...n.toCompiled(), strict_status: "strict", meshOrigin: "incremental" }, a = new Fn();
    try {
      a.setCompiled(JSON.parse(JSON.stringify(i)));
      let c = 0, f = 0;
      const l = i.yaxisMode === ot.YAXIS_FOLLOW;
      for (const [h, d] of i.points) {
        const u = l ? [d[0], -1 * d[1]] : d, g = a.transform(h, !1), p = a.transform(u, !0);
        c = Math.max(c, g ? Math.hypot(g[0] - u[0], g[1] - u[1]) : 1 / 0), f = Math.max(f, p ? Math.hypot(p[0] - h[0], p[1] - h[1]) : 1 / 0);
      }
      e.gcpRoundTrip = { forward: c, backward: f };
    } catch {
    }
    for (const c of ["forw", "bakw"]) {
      const f = [...r.triangles.values()].map((l) => {
        const h = l.map((d) => r.vertices.get(d)[c]);
        return [...h, h[0]];
      });
      e.sweepKinks += Ce(f, 1).length;
    }
    return e.boundaryFresh || e.failed.push("boundaryStale"), (e.badTriangles > 0 || e.forwFolds > 0) && e.failed.push("badTriangles"), (e.nonManifoldEdges > 0 || !e.indexMatches) && e.failed.push("meshShape"), e.boundarySimple || e.failed.push("boundary"), e.missingRequiredEdges > 0 && e.failed.push("requiredEdge"), e.boundaryOnlyTriangles > 0 && e.failed.push("boundaryOnlyTriangles"), e.gcpRoundTrip.forward <= Ls && e.gcpRoundTrip.backward <= Ls || e.failed.push("gcpRoundTrip"), e.sweepKinks > 0 && e.failed.push("sweepKinks"), e.eligible = e.failed.length === 0, e.eligible && (e.compiled = i), e;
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
  calculateStrictTin(t = cs) {
    this.resolveStrictOverlaps(), this.detectStrictKinks(t);
  }
  /**
   * 順三角網から逆三角網を写し、重なりを辺の反転で解消する（`calculateStrictTin` の前半）。
   * 交差の判定（`strict_status`・`kinks`）はしない。補完点の置き場所を測る試行は、三角網の向きを読むだけなので
   * これだけを呼ぶ。
   */
  resolveStrictOverlaps() {
    const t = this.tins.forw.features.map(
      (r) => wn(r)
    );
    this.tins.bakw = xt(t);
    const e = {};
    this.tins.forw.features.forEach((r, o) => {
      const i = this.tins.bakw.features[o];
      Hs(e, { forw: r, bakw: i });
    });
    const n = (this.pointsSet?.forw.features ?? []).map(
      (r) => r.properties.target.index
    );
    Ji(
      this.tins,
      e,
      this.pointsSet?.edges || [],
      n
    );
  }
  /** `calculateStrictTin` の後半: 両面の交差を数え、`strict_status` と `kinks` を決める。 */
  detectStrictKinks(t) {
    const e = ["forw", "bakw"].map((n) => {
      const r = this.tins[n].features.map(
        (o) => o.geometry.coordinates[0]
      );
      return Ce(r, t);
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
    const t = this.buildPointsSet(ir(this.mesh) ? "legacy" : "perPoint");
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
      ea(this.points[a], a);
    for (let a = 0; a < this.points.length; a++) {
      const c = this.points[a][0], f = this.points[a][1], l = Lt(c, f, a);
      e.forw.push(l), e.bakw.push(Zt(l));
    }
    const n = [], r = [];
    let o = 0;
    const i = this.edges ?? [];
    for (let a = 0; a < i.length; a++)
      sa(i[a][2], this.points.length, a), na(i[a], a);
    for (let a = 0; a < i.length; a++) {
      const c = i[a][2], f = Object.assign([], i[a][0]), l = Object.assign([], i[a][1]);
      if (f.length === 0 && l.length === 0) {
        n.push(c);
        continue;
      }
      f.unshift(this.points[c[0]][0]), f.push(this.points[c[1]][0]), l.unshift(this.points[c[0]][1]), l.push(this.points[c[1]][1]), sr(f, l, t).forEach((h, d, u) => {
        r[o] = [
          h[0],
          h[1]
        ];
        const g = Lt(
          h[0],
          h[1],
          `e${o}`
        );
        o++, e.forw.push(g), e.bakw.push(Zt(g)), d === 0 ? n.push([c[0], e.forw.length - 1]) : n.push([
          e.forw.length - 2,
          e.forw.length - 1
        ]), d === u.length - 1 && n.push([e.forw.length - 1, c[1]]);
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
    const o = this.bounds ? this.boundsPolygon : void 0;
    if (!this.points.reduce((c, f) => c && (o ? ln(f[0], o) : f[0][0] >= t && f[0][0] <= e && f[0][1] >= n && f[0][1] <= r), !0))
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
    for (const o of this.points) {
      const i = o[0][0], a = o[0][1];
      i < t && (t = i), i > e && (e = i), a < n && (n = a), a > r && (r = a);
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
    if (this.mesh = void 0, this.meshFailure = void 0, this.meshAhead = !1, this.bandStale = !1, this.rebuildAll(), this.incremental) {
      const t = Ns(this.getCompiled(), this.pointsSet.edges, {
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
    let r, o, i, a, c;
    if (e) {
      if (this.bounds) {
        const P = this.boundsPolygon;
        if (!P) throw new Error("Internal error: bounds is set but boundsPolygon is missing");
        if (!this.points.every(
          (O) => ln(O[0], P)
        )) throw "SOME POINTS OUTSIDE";
      }
      r = this.generatePointsSet(), { minx: o, maxx: i, miny: a, maxy: c } = this.computeGcpBbox();
    } else {
      const P = this.validateAndPrepareInputs();
      r = P.pointsSet, o = P.minx, i = P.maxx, a = P.miny, c = P.maxy;
    }
    const f = {
      forw: xt([...r.forw]),
      bakw: xt([...r.bakw])
    }, l = Te(
      f.forw,
      r.edges,
      "target"
    ), h = Te(
      f.bakw,
      r.edges,
      "target"
    );
    if (l.features.length === 0 || h.features.length === 0)
      throw "TOO LINEAR1";
    const d = $r(f.forw), u = Hn(f.forw);
    if (!u) throw "TOO LINEAR2";
    const g = {}, p = u.geometry.coordinates[0];
    let x;
    try {
      x = p.map((P) => ({
        forw: P,
        bakw: tn(ne(P), l)
      })), x.forEach((P) => {
        g[`${P.forw[0]}:${P.forw[1]}`] = P;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const S = Hn(f.bakw);
    if (!S) throw "TOO LINEAR2";
    const b = S.geometry.coordinates[0];
    try {
      x = b.map((P) => ({
        bakw: P,
        forw: tn(ne(P), h)
      })), x.forEach((P) => {
        g[`${P.forw[0]}:${P.forw[1]}`] = P;
      });
    } catch {
      throw "TOO LINEAR2";
    }
    const y = {
      forw: d.geometry.coordinates,
      bakw: tn(d, l)
    }, m = Lt(y.forw, y.bakw, "c");
    this.centroid = {
      forw: m,
      bakw: Zt(m)
    };
    const w = [
      ...this.points.map((P) => ({ forw: P[0], bakw: P[1] })),
      ...(this.edgeNodes ?? []).map((P) => ({ forw: P[0], bakw: P[1] }))
    ], v = {
      convexBuf: g,
      centroid: y,
      allGcps: w,
      minx: o,
      maxx: i,
      miny: a,
      maxy: c
    }, M = t === ot.MODE_STRICT || t === ot.MODE_AUTO, E = (P, _, O) => {
      if (!M || this.isStrict() || !P.boundary) return { result: P };
      const L = () => ({
        build: this.captureBuild(),
        raw: [r.forw.slice(), r.bakw.slice()],
        gcps: w.slice(),
        edgeNodes: this.edgeNodes.slice(),
        supplementRecords: this.supplementRecords,
        supplementDiagnostics: this.lastSupplementDiagnostics
      }), V = (K) => {
        r.forw.splice(0, r.forw.length, ...K.raw[0]), r.bakw.splice(0, r.bakw.length, ...K.raw[1]), w.splice(0, w.length, ...K.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...K.edgeNodes), this.restoreBuild(K.build), this.supplementRecords = K.supplementRecords, this.lastSupplementDiagnostics = K.supplementDiagnostics;
      }, U = L(), X = this.attemptTotal, Y = () => this.attemptTotal - X, q = (K, Q) => {
        const nt = Q.map(([$]) => $), D = Q.map(([, $]) => $);
        return (K[0] === Math.min(...nt) || K[0] === Math.max(...nt)) && (K[1] === Math.min(...D) || K[1] === Math.max(...D));
      }, H = (K) => {
        r.forw.splice(0, r.forw.length, ...U.raw[0]), r.bakw.splice(0, r.bakw.length, ...U.raw[1]), w.splice(0, w.length, ...U.gcps), this.edgeNodes.splice(0, this.edgeNodes.length, ...U.edgeNodes), this.supplementRecords = [], this.lastSupplementDiagnostics = void 0;
        const Q = O(K);
        return { built: Q, strict: Q.boundary !== void 0 && this.isStrict() };
      }, W = /* @__PURE__ */ new Set(), J = P.boundary.vertices.map(({ forw: K }) => K), tt = new Set(
        J.filter((K) => !q(K, J)).map((K) => $e(K, y.forw))
      );
      try {
        let K = P;
        for (let Q = 0; Q < Ko && !(Y() + _ >= Cs * _); Q++) {
          const nt = K.boundary.vertices.map(({ forw: j }) => j), D = W.size;
          for (const j of ki(this.tins.forw)) {
            if (q(j, nt)) continue;
            const rt = $e(j, y.forw);
            for (let it = -Ds; it <= Ds; it++) W.add((rt + it + 36) % 36);
          }
          if (W.size === D || W.size >= Jo) break;
          const $ = H({ skipBins: new Set(W) });
          if (!$.built.boundary)
            return V(U), { result: P };
          if ($.strict) {
            let j = { result: $.built, state: L() };
            for (const rt of Qo(W)) {
              if (!rt.some((Vt) => tt.has(Vt))) continue;
              if (Y() >= Ho * _) break;
              const it = new Set([...W].filter((Vt) => !rt.includes(Vt))), pt = H({ skipBins: it });
              if (pt.strict) {
                for (const Vt of rt) W.delete(Vt);
                j = { result: pt.built, state: L() };
              }
            }
            return V(j.state), { result: j.result, kind: "thinned" };
          }
          K = $.built;
        }
        if (Y() < Cs * _) {
          const Q = H({ cornersOnly: !0 });
          if (Q.strict) return { result: Q.built, kind: "corners" };
        }
      } catch {
      }
      return V(U), { result: P };
    }, k = this.incrementalRebuild && !this.localRebuildDisabled && M, A = {
      fullAttempts: 0,
      localAttempts: 0,
      localFailures: 0,
      localMs: 0,
      adoptedLocal: !1,
      fellBack: this.localRebuildDisabled
    };
    this.lastRebuildDiagnostics = this.incrementalRebuild ? A : void 0;
    let T;
    const R = r.forw.length, z = (P, _, O, L, V) => {
      const U = P ? { ...v, ring: P } : v, X = i - o, Y = c - a, q = se(r.forw.map(({ geometry: nt }) => nt.coordinates)), H = q.filter((nt) => !_.has(de(nt))), W = r.forw.slice(R).map((nt) => ({
        index: nt.properties.target.index,
        forw: nt.geometry.coordinates,
        bakw: nt.properties.target.geom
      }));
      let J;
      for (const nt of _n) {
        const D = O.get(nt) ?? { forwReuse: {} };
        O.set(nt, D);
        const $ = D.vertices ?? (D.vertices = L({
          ...U,
          minx: o - nt * X,
          maxx: i + nt * X,
          miny: a - nt * Y,
          maxy: c + nt * Y
        }, !0));
        if (V) {
          if ($.length < 4 || !$.every(({ bakw: pt }) => pt.every(Number.isFinite))) continue;
        } else if (
          // 扇形の境界には、地図面で時計回り、地理面で反時計回りの星形が必要（searchBoundary と同じ）
          !fe($.map((pt) => pt.forw), y.forw, -1) || !fe($.map((pt) => pt.bakw), y.bakw, 1)
        ) continue;
        const j = oo(T), rt = Qs(j, { vertices: $, addPoints: W, hull: H, forwOnly: !0 });
        if (!rt.ok) continue;
        j.mesh.repairBad(), j.mesh.bad.size > 0 && j.mesh.bad.size <= Zo && j.mesh.healBad();
        const it = co(j);
        if (!(V && it > 0) && ((!J || it < J.flips) && (J = { build: j, vertices: $, margin: nt, flips: it, applied: rt.applied }), it === 0))
          break;
      }
      if (!J) return;
      const tt = {
        forw: J.vertices.map(({ forw: nt, bakw: D }, $) => Lt(nt, D, `b${$}`)),
        bakw: []
      };
      tt.bakw = tt.forw.map(Zt), this.pointsSet = {
        forw: xt([...r.forw, ...tt.forw]),
        bakw: xt([...r.bakw, ...tt.bakw]),
        edges: r.edges
      };
      const K = en(ao(J.build));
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
          forwHull: { all: q, applied: J.applied }
        },
        verticesList: tt
      };
    }, I = (P) => {
      if (!this.localTins.has(this.tins) || (A.adoptedLocal = !0, this.tins.bakw = xt(this.tins.forw.features.map((L) => wn(L))), this.tins.forw.features.every((L) => {
        const { a: V, b: U, c: X } = L.properties, [Y, q, H] = L.geometry.coordinates[0];
        return Math.sign(ct(Y[0], Y[1], q[0], q[1], H[0], H[1])) * Math.sign(ct(V.geom[0], V.geom[1], U.geom[0], U.geom[1], X.geom[0], X.geom[1])) === P;
      }) && ["forw", "bakw"].every(
        (L) => Ce(
          this.tins[L].features.map((V) => V.geometry.coordinates[0]),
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
      const P = this.yaxisMode === ot.YAXIS_FOLLOW, _ = P ? 1 : -1, O = (W) => {
        const [J, tt] = $s(n, W);
        return [J, P ? -tt : tt];
      }, L = (W) => Gs(W, O), V = (W) => this.buildWithSupplements(t, r, w, (J, tt, K) => (Q) => {
        if (T) {
          const nt = performance.now(), D = z(W, Q, J, L, !0);
          if (A.localMs += performance.now() - nt, D)
            return A.localAttempts++, { boundary: D.boundary };
          A.localFailures++;
        }
        return A.fullAttempts++, { boundary: ss(
          W ? { ...v, ring: W } : v,
          L,
          r,
          this.points.length,
          {
            orientation: _,
            accept: (nt) => nt.hasMapBoundary ? (k && !T && !W && !K && Q.size === 0 && r.forw.length === R && nt.hasBoundary && (T = ys(
              [...r.forw, ...nt.vertices.map(({ forw: D, bakw: $ }, j) => Lt(D, $, `b${j}`))],
              nt.forw,
              r.edges,
              this.points.length,
              _
            )), this.buildTin(r, nt.vertices, tt, nt, Q.size > 0, K), (this.strict_status !== ot.STATUS_LOOSE || nt.hasBoundary) && Le(this.tins.forw, _) === 0 && Le(this.tins.bakw, _) === 0) : !1
          },
          Q,
          J
        ) };
      }), U = this.attemptTotal, X = V(), Y = this.attemptTotal - U, { result: { boundary: q }, kind: H } = E(X, Y, V);
      if (T = void 0, q) {
        if (!I(_)) return;
        this.compiledOuter = {
          outerTransform: "worldFile",
          worldFile: n,
          vertices_points: q.vertices.map(({ forw: Q, bakw: nt }) => [Q, nt])
        };
        const { centroid: W, xy: J, wh: tt, kinks: K } = this;
        super.setCompiled(this.getCompiled()), Object.assign(this, { centroid: W, xy: J, wh: tt, kinks: K }), this.lastBoundaryDiagnostics = {
          ...q.diagnostics,
          ...H ? { ringRescue: H } : {},
          requestedOuterTransform: "worldFile",
          outerTransform: "worldFile"
        };
        return;
      }
      this.compiledOuter = { outerTransform: "extrapolate" }, this.outerTransform = "extrapolate", this.worldFile = void 0;
    }
    const F = this.vertexMode === ot.VERTEX_BIRDEYE ? js : Ys;
    let N, B, C;
    if (e) {
      const P = (V) => this.buildWithSupplements(t, r, w, (U, X, Y) => (q) => {
        if (T) {
          const tt = performance.now(), K = z(V, q, U, F, !1);
          if (A.localMs += performance.now() - tt, K)
            return A.localAttempts++, K;
          A.localFailures++;
        }
        A.fullAttempts++;
        const H = V ? { ...v, ring: V } : v, W = ss(
          H,
          F,
          r,
          this.points.length,
          void 0,
          q,
          U
        );
        return k && !T && !V && !Y && q.size === 0 && r.forw.length === R && W?.hasBoundary && (T = ys(
          [...r.forw, ...W.vertices.map(({ forw: tt, bakw: K }, Q) => Lt(tt, K, `b${Q}`))],
          W.forw,
          r.edges,
          this.points.length,
          -1
        )), {
          boundary: W,
          verticesList: this.buildTin(
            r,
            W?.vertices ?? F(H, !1),
            X,
            W,
            q.size > 0,
            Y
          )
        };
      }), _ = this.attemptTotal, O = P(), L = E(O, this.attemptTotal - _, P);
      if ({ boundary: N, verticesList: B } = L.result, C = L.kind, !I(-1)) return;
    } else
      B = this.buildTin(
        r,
        F(v, !1),
        t,
        void 0
      );
    this.vertices_params = {
      forw: es(B.forw, this.centroid.forw),
      bakw: es(B.bakw, this.centroid.bakw)
    }, this.addIndexedTin(), this.pointsWeightBuffer = {}, this.lastBoundaryDiagnostics = N && C ? { ...N.diagnostics, ringRescue: C } : N?.diagnostics, n && this.lastBoundaryDiagnostics && (this.lastBoundaryDiagnostics = {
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
    let o = 0;
    const i = (v, M, E) => {
      const k = r(v, M, E);
      return (A) => (o++, this.attemptTotal++, k(A));
    }, a = (v) => this.buildWithHull(v, i(/* @__PURE__ */ new Map(), v, !1));
    if (!this.useSupplementPairs || this.useV2Algorithm || t === ot.MODE_LOOSE) return a(t);
    const c = t, f = a(c), l = o;
    let h = 0;
    if (!f.boundary || this.strict_status !== ot.STATUS_STRICT) return f;
    const d = pn(this.tins.forw, this.pointsSet.forw.features, f.boundary.forwHull.all);
    if (d.dropped.length === 0) return f;
    const u = this.edgeNodes.length, g = e.forw.length, p = n.length;
    let x = [], S;
    const b = (v, M) => v.length === M.length && v.every((E, k) => E.every((A, T) => A[0] === M[k][T][0] && A[1] === M[k][T][1])), y = (v) => {
      e.forw.length = g, e.bakw.length = g, n.length = p, this.edgeNodes.length = u;
      for (const [M, E] of v) {
        const k = Lt(M, E, `e${this.edgeNodes.length}`);
        this.edgeNodes.push([M, E]), e.forw.push(k), e.bakw.push(Zt(k)), n.push({ forw: M, bakw: E });
      }
      x = v;
    }, w = vo({
      edgeBase: u,
      baseCost: l,
      buildCost: () => h,
      snapshot: () => ({ pairs: x, state: this.captureBuild() }),
      restore: ({ pairs: v, state: M }) => {
        y(v), this.restoreBuild(M);
      },
      measure: (v) => {
        y(v);
        const M = this.captureBuild();
        try {
          const E = /* @__PURE__ */ new Map();
          S = { pairs: v, cache: E };
          const { boundary: k } = r(E, ot.MODE_STRICT, !0)(/* @__PURE__ */ new Set());
          return k ? pn(this.tins.forw, this.pointsSet.forw.features, []) : void 0;
        } finally {
          this.restoreBuild(M);
        }
      },
      build: (v, M) => {
        y(v);
        const E = S && b(S.pairs, v) ? S.cache : /* @__PURE__ */ new Map(), k = o;
        let A;
        try {
          A = this.buildWithHull(c, (T) => {
            if (o - k >= M) throw Vs;
            return i(E, c, !1)(T);
          });
        } catch (T) {
          if (T !== Vs) throw T;
          h += o - k;
          return;
        }
        if (h += o - k, !(!A.boundary || this.strict_status !== ot.STATUS_STRICT))
          return {
            result: A,
            analysis: pn(this.tins.forw, this.pointsSet.forw.features, A.boundary.forwHull.all)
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
    const o = (p) => [...p].sort().join(","), i = (p, x = !1) => {
      const S = o(p), b = n.get(S);
      if (b) return b;
      const y = e(p), m = {
        value: y,
        strict: y.boundary !== void 0 && this.strict_status === ot.STATUS_STRICT
      };
      return (m.strict || x) && (m.state = this.captureBuild()), n.set(S, m), r = m, m;
    }, a = (p) => (r !== p && this.restoreBuild(p.state), r = p, p.value), c = i(/* @__PURE__ */ new Set(), !0);
    if (!(t === ot.MODE_STRICT || t === ot.MODE_AUTO) || !c.value.boundary || c.strict) return c.value;
    const l = new Set(c.value.boundary.forwHull.all.map(de)), h = () => this.pointsSet.forw.features.map(
      (p) => p.properties.target.index
    ), d = /* @__PURE__ */ new Set();
    let u = c, g;
    for (let p = 0; p < Wo; p++) {
      const x = no(
        this.tins.forw,
        u.value.boundary.forwHull.applied,
        h()
      ).filter((S) => !d.has(de(S)));
      if (x.length === 0) break;
      for (const S of x) d.add(de(S));
      if (u = i(d), !u.value.boundary) break;
      if (u.strict) {
        g = u;
        break;
      }
    }
    if (g) {
      let p = g;
      for (const x of [...d].slice(0, ta)) {
        const S = new Set(d);
        S.delete(x);
        const b = i(S);
        b.strict && (d.delete(x), p = b);
      }
      return a(p);
    }
    if (d.size < l.size) {
      const p = i(l);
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
  buildTin(t, e, n, r, o = !1, i = !1) {
    const a = {
      forw: [],
      bakw: []
    };
    for (let c = 0; c < e.length; c++) {
      const f = e[c].forw, l = e[c].bakw, h = Lt(f, l, `b${c}`), d = Zt(h);
      a.forw.push(h), a.bakw.push(d);
    }
    return this.pointsSet = {
      forw: xt([...t.forw, ...a.forw]),
      bakw: xt([...t.bakw, ...a.bakw]),
      edges: t.edges
    }, this.tins = {
      forw: en(
        r?.forw ?? Te(this.pointsSet.forw, t.edges, "target")
      )
    }, (n === ot.MODE_STRICT || n === ot.MODE_AUTO) && (i ? this.resolveStrictOverlaps() : this.calculateStrictTin(
      n === ot.MODE_AUTO || o ? 1 : cs
    )), (n === ot.MODE_LOOSE || n === ot.MODE_AUTO && this.strict_status === ot.STATUS_ERROR) && (this.tins.bakw = en(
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
function ea(s, t) {
  if (!Array.isArray(s) || !we(s[0]) || !we(s[1]))
    throw new Error(
      `Invalid point at points[${t}]: coordinates must be ${Sn}`
    );
}
function na(s, t) {
  const [e, n] = s;
  for (const o of [e, n])
    if (!Array.isArray(o) || !o.every(we))
      throw new Error(
        `Invalid edge at edges[${t}]: bend coordinates must be ${Sn}`
      );
  const r = En(e.length, n.length);
  if (r) throw new Error(`Invalid edge at edges[${t}]: ${r}`);
}
function sa(s, t, e) {
  const n = (r) => Number.isInteger(r) && r >= 0 && r < t;
  if (!Array.isArray(s) || !n(s[0]) || !n(s[1]))
    throw new Error(
      `Invalid edge at edges[${e}]: start/end ${JSON.stringify(s)} must be integer indices of points (0 to ${t - 1})`
    );
}
export {
  ce as BOUNDARY_GROUP,
  Rt as EDGE_HULL,
  ps as EDGE_PROTECT,
  zt as EDGE_REQUIRED,
  We as IncrementalMesh,
  Zn as MAX_ABS_COORDINATE,
  ts as MAX_EDGE_BENDS,
  Co as MeshModel,
  ot as Tin,
  Te as constrainedTin,
  Zt as counterPoint,
  Lt as createPoint,
  ot as default,
  ia as findIntersections,
  Rs as format_version,
  Uo as insertEdge,
  $o as insertPoint,
  Hs as insertSearchIndex,
  Ns as meshFromCompiled,
  Lo as movePoint,
  qo as removeEdge,
  Xo as removePoint,
  Yo as replaceEdgeNodes,
  es as vertexCalc
};

// ../stickman-kit/template/src/engine/period.ts
var LINEN = "#f7f0e0", GOLD = "#d9ac3c", isRobe = (o) => o.top === "gown" || o.top === "habit" || o.top === "cassock" || o.top === "toga", isMan = (o) => o.top === "doublet" || o.top === "jerkin" || o.top === "frock", isEra = (o) => isRobe(o) || isMan(o), bright = (c) => {
  let n = parseInt(c.slice(1), 16);
  return ((n >> 16) + (n >> 8 & 255) + (n & 255)) / 3;
}, lt = (c, k = 0.22) => mix(c, "#ffffff", k), units = (B) => ({ C: (q) => q.map(([X, Y]) => [B.x + X * B.a, B.chin + Y * B.HH]), b: (B.bot - B.chin) / B.HH }), sym = (h) => [...h, ...h.map(([x, y]) => [-x, y]).reverse()], fill = (p, q, c, light, lw = 3.4) => {
  p.gradFill(q, c, shade(c, 0.64), light), p.poly(q, null, lw);
}, lineCollar = (p, C, w = 0.7, d = 0.2) => {
  for (let s of [-1, 1]) p.poly(C([[0, 0.06], [s * 0.34, -0.07], [s * w, 0.02], [s * (w + 0.04), d - 0.03], [s * 0.34, d + 0.03]]), LINEN, 2.6);
}, eraTorso = (p, o, B) => {
  let { C, b } = units(B), { light, skin, back, u, ow } = B, c = o.jacket, dk = shade(c, 0.62), st = o.build === "stout" ? 1.14 : 1, ring = Math.min(ow, 6) * 0.62, bt = o.buttons ?? GOLD, dot = (x, y, r = 1.7) => {
    let [[X, Y]] = C([[x, y]]);
    p.ell(X, Y, r * u, r * u, bt, 1.6);
  }, top = [[0.33, -0.015], [0.66, 0.022], [0.97, 0.07], [1.06, 0.18], [1, 0.36 * b]];
  if (o.top === "frock") {
    let e = b + 0.42, q2 = C(sym([...sm([...top, [0.94 * st, 0.64 * b], [1.1 * st, b], [1.26 * st, e]]), [0.4, e + 0.05]]));
    fill(p, q2, c, light, ring), p.clip(q2, () => {
      if (back) {
        p.stroke(C([[0, 0.1], [0, e + 0.1]]), 2.4, dk);
        for (let s of [-1, 1])
          p.stroke(C(sm([[s * 0.5, 0.2], [s * 0.4, 0.6 * b], [s * 0.62, e]])), 2.2, dk), dot(s * 0.34, 0.72 * b);
        return;
      }
      let W2 = o.tee ?? "#ead9ae", e2 = b + 0.2;
      p.poly(C([[-0.4, -0.06], [0.4, -0.06], [0.46, 0.5 * b], [0.54, e2 - 0.04], [0.08, e2 + 0.02], [0, e2 - 0.14], [-0.08, e2 + 0.02], [-0.54, e2 - 0.04], [-0.46, 0.5 * b]]), W2, 2.8), p.stroke(C([[0, 0.2], [0, e2 - 0.14]]), 2.2, shade(W2, 0.6));
      for (let i = 0; i < 6; i++) dot(0.09, 0.32 + i * 0.145 * b, 1.3);
      for (let s of [-1, 1]) {
        p.poly(C([[s * 0.34, -0.07], [s * 0.66, 0.02], [s * 0.74, 0.3 * b], [s * 0.6, 0.72 * b], [s * 0.45, 0.5 * b]]), lt(c, 0.16), 2.8);
        for (let i = 0; i < 4; i++) dot(s * 0.64, 0.2 + i * 0.16 * b, 1.4);
        p.poly(C([[s * 0.66, b - 0.02], [s * 1.06, b - 0.04], [s * 1.08, b + 0.07], [s * 0.87, b + 0.12], [s * 0.66, b + 0.09]]), lt(c, 0.14), 2.4);
      }
    }), back ? p.stroke(C(sm([[-0.4, -0.02], [0, 0.06], [0.4, -0.02]])), 5 * u, lt(c, 0.16)) : (p.poly(C(sm([[-0.36, -0.08], [0, -0.03], [0.36, -0.08], [0.38, 0.06], [0, 0.11], [-0.38, 0.06], [-0.36, -0.08]])), "#fffdf6", 2.6), p.poly(C([...sm([[-0.1, 0.07], [-0.24, 0.28], [-0.16, 0.4]]), [-0.04, 0.35], [0.06, 0.43], [0.2, 0.36], ...sm([[0.22, 0.28], [0.1, 0.07]])]), "#fffdf6", 2.6), p.stroke(C(sm([[0, 0.12], [-0.03, 0.22], [0.02, 0.34]])), 1.8, "#c9bfae"));
    return;
  }
  let w = (o.top === "doublet" ? 0.86 : 0.98) * st, pep = b + 0.12, q = C(sym([...sm([...top, [w, 0.72 * b]]), ...sm([[w, 0.74 * b], [1.06 * st, 0.9 * b], [1.16 * st, pep]]), [0.5, pep + 0.04]]));
  if (fill(p, q, c, light, ring), p.clip(q, () => {
    let belt = (col, y = 0.73 * b) => p.stroke(C(sm([[-1.3, y], [0, y + 0.035], [1.3, y]])), 4.6 * u, col);
    if (o.top === "doublet") {
      for (let s of [-1, 1]) for (let k of [0.36, 0.68]) p.stroke(C(sm([[s * k, 0.12], [s * k * 0.86, 0.4 * b], [s * k * 0.7, 0.7 * b]])), 2.2, dk);
      for (let i = -3; i <= 3; i++) p.stroke(C([[i * 0.3, 0.76 * b], [i * 0.38, pep + 0.1]]), 2.2, dk);
      if (!back) {
        p.stroke(C([[0, 0.1], [0, 0.72 * b]]), 2.6, dk);
        for (let i = 0; i < 6; i++) dot(0, 0.2 + i * 0.098 * b, 1.5);
      }
      belt(shade(c, 0.5));
    } else {
      if (!back) {
        p.poly(C([[-0.34, -0.06], [0.34, -0.06], [0.12, 0.5 * b], [0, 0.56 * b], [-0.12, 0.5 * b]]), LINEN, 2.8), p.poly(C([[-0.2, -0.08], [0.2, -0.08], [0, 0.16]]), skin, 2.4);
        for (let i = 0; i < 3; i++) {
          let y = 0.2 + i * 0.11 * b, k = 0.25 - i * 0.055;
          p.stroke(C([[-k, y], [k, y + 0.07 * b]]), 2.2, "#5a3a24"), p.stroke(C([[k, y], [-k, y + 0.07 * b]]), 2.2, "#5a3a24");
        }
        p.stroke(C([[0, 0.56 * b], [0, pep + 0.1]]), 2.4, dk);
      }
      for (let s of [-1, 1]) p.stroke(C(sm([[s * 0.98, 0.5 * b], [s * 0.76, 0.54 * b], [s * 0.62, 0.52 * b]])), 2.2, dk);
      if (belt("#4a2c1c", 0.76 * b), !back) {
        let [[X, Y]] = C([[0, 0.76 * b + 0.035]]);
        p.poly([[X - 5 * u, Y - 4 * u], [X + 5 * u, Y - 4 * u], [X + 5 * u, Y + 4 * u], [X - 5 * u, Y + 4 * u]], null, 4.4), p.poly([[X - 5 * u, Y - 4 * u], [X + 5 * u, Y - 4 * u], [X + 5 * u, Y + 4 * u], [X - 5 * u, Y + 4 * u]], null, 2);
      }
    }
  }), o.top === "doublet") {
    for (let s of [-1, 1]) {
      let W2 = C(smc([[s * 0.72, 0], [s * 1.02, 0.02], [s * 1.24, 0.14], [s * 1.2, 0.22], [s * 0.98, 0.13]]));
      p.poly(W2, lt(c, 0.16), 2.8);
    }
    back ? p.poly(C(sm([[-0.5, -0.04], [0, 0.02], [0.5, -0.04], [0.56, 0.1], [0, 0.17], [-0.56, 0.1], [-0.5, -0.04]])), LINEN, 2.6) : lineCollar(p, C);
  } else back && p.stroke(C(sm([[-0.36, -0.02], [0, 0.05], [0.36, -0.02]])), 4 * u, LINEN);
}, eraRobe = (p, o, B, sole, late) => {
  let { C, b } = units(B), { light, skin, back, u, ow, HH, chin } = B, c = o.dress ?? o.jacket, dk = shade(c, 0.6), f = (sole - 0.11 * HH - chin) / HH, ring = Math.min(ow, 6) * 0.62, t = o.top, kid = o.build === "kid" ? 1.15 : 1, hem = (w, y = f) => {
    let h = [];
    for (let i = 0; i <= 12; i++) {
      let k = 1 - i / 6;
      h.push([k * w, y + 0.06 * (1 - k * k) + 0.012 * Math.cos(i * Math.PI)]);
    }
    return h;
  }, pleats = (w0, y0, w1, ks, col = dk) => ks.forEach((k, i) => p.stroke(C(sm([[k * w0, y0], [k * (w0 + w1) * 0.47, y0 + (f - y0) * (0.4 + 0.08 * (i % 2))], [k * w1, f + 0.1]])), i % 2 ? 2.2 : 3, col)), shoulders = [[0.33, -0.015], [0.66, 0.022], [0.95, 0.07], [1.03, 0.18]];
  if (t === "gown") {
    let y = 0.66 * b, W3 = 2.05 * kid, r = sm([[0.8, y], [1.18, y + 0.14], [1.6 * kid, y + (f - y) * 0.45], [W3, f]]), l = r.map(([x, Y]) => [-x, Y]).reverse(), S = C([...r, ...hem(W3), ...l]);
    if (!late) {
      if (fill(p, S, c, light, ring), p.clip(S, () => {
        pleats(0.8, y, W3, [-0.82, -0.56, -0.3, 0.3, 0.56, 0.82]), p.stroke(C(hem(W3 * 1.05, f - 0.09)), 2.4, lt(c, 0.3));
      }), !back && hash(`${o.dress}${o.hair}a`) < 0.62) {
        let A = C([...sm([[0.42, y + 0.02], [0.66, y + 0.3], [0.86, f - 0.22]]), ...hem(0.86, f - 0.22), ...sm([[-0.86, f - 0.22], [-0.66, y + 0.3], [-0.42, y + 0.02]])]);
        p.poly(A, LINEN, 2.8), p.clip(A, () => {
          for (let k of [-0.4, 0, 0.45]) p.stroke(C([[k * 0.8, y + 0.1], [k * 1.3, f]]), 2, "#cfc4ae");
        });
      }
      return;
    }
    let bod = C(sym([...sm([...shoulders, [0.96, 0.3 * b], [0.76, y - 0.03]]), [0.36, y + 0.05], [0, y + 0.1]]));
    fill(p, bod, o.jacket, light, ring * 0.9), p.clip(bod, () => {
      if (back) {
        p.stroke(C([[0, 0.04], [0, y + 0.1]]), 2.4, dk);
        for (let i = 0; i < 4; i++) p.stroke(C([[-0.1, 0.14 + i * 0.11], [0.1, 0.2 + i * 0.11]]), 2, LINEN);
        return;
      }
      p.poly(C([[-0.6, -0.09], [0.6, -0.09], [0.52, 0.23], [0, 0.26], [-0.52, 0.23]]), LINEN, 2.8), p.poly(C([[-0.46, -0.1], [0.46, -0.1], [0.4, 0.13], [0, 0.16], [-0.4, 0.13]]), skin, 2.4);
      for (let i = -3; i <= 3; i++) p.stroke(C([[i * 0.13, 0.16], [i * 0.13, 0.22]]), 1.6, "#c9bda6");
      for (let s of [-1, 1]) p.stroke(C(sm([[s * 0.5, 0.26], [s * 0.4, 0.46 * b], [s * 0.2, y + 0.06]])), 2.4, dk);
      for (let i = 0; i < 3; i++) {
        let Y = 0.32 + i * 0.09, k = 0.24 - i * 0.035;
        p.stroke(C([[-k, Y], [k, Y + 0.07]]), 2.2, LINEN), p.stroke(C([[k, Y], [-k, Y + 0.07]]), 2.2, LINEN);
      }
    });
    return;
  }
  let W2 = (t === "habit" ? 1.6 : t === "toga" ? 1.36 : 1.5) * kid, q = C([...sm([...shoulders, [1, 0.42 * b], [1.08, 0.8 * b], [1.28, b + (f - b) * 0.5], [W2, f]]), ...hem(W2), ...sm([[-W2, f], [-1.28, b + (f - b) * 0.5], [-1.08, 0.8 * b], [-1, 0.42 * b], [-1.03, 0.18], [-0.95, 0.07], [-0.66, 0.022], [-0.33, -0.015]])]);
  late || fill(p, q, c, light, ring);
  let fold = bright(c) < 70 ? lt(c, 0.16) : dk;
  if (late || p.clip(q, () => {
    if (t === "habit")
      pleats(0.8, 0.8 * b, W2, [-0.72, -0.34, 0.34, 0.72], fold), p.stroke(C(sm([[-1.3, 0.74 * b], [0, 0.74 * b + 0.04], [1.3, 0.74 * b]])), 4 * u, "#5a3f2c"), back || p.stroke(C([[0.42, 0.76 * b], [0.46, b + 0.3]]), 3.4, "#8a6240");
    else if (t === "cassock") {
      if (pleats(0.9, 0.86 * b, W2, [-0.78, -0.42, 0.42, 0.78], shade(c, 0.74)), !back) {
        p.stroke(C([[0, 0.3], [0, f + 0.1]]), 2.4, shade(c, 0.66));
        for (let i = 0; i < 13; i++) {
          let [[X, Y]] = C([[0, 0.62 + i * 0.125]]);
          p.ell(X, Y, 1.5 * u, 1.5 * u, "#b5272d", 1.4);
        }
      }
      p.stroke(C(sm([[-1.4, 0.78 * b], [0, 0.78 * b + 0.04], [1.4, 0.78 * b]])), 8 * u, "#f3e6c4");
      for (let d of [-0.055, 0.055]) p.stroke(C(sm([[-1.4, 0.78 * b + d], [0, 0.78 * b + 0.04 + d], [1.4, 0.78 * b + d]])), 2.2, shade(c, 0.6));
    } else pleats(0.9, 0.7 * b, W2, [-0.7, -0.2, 0.3, 0.72], shade(c, 0.72));
  }), !!late) {
    if (t === "toga" && p.clip(q, () => {
      {
        let s = back ? -1 : 1, D = C([...sm([[s * 0.32, -0.06], [s * -0.2, 0.3 * b], [s * -0.95, 0.86 * b], [s * -1.5, b + 0.2]]), ...sm([[s * -1.5, b + 0.62], [s * -0.4, b + 0.78], [s * 0.7, b + 0.4], [s * 1.5, 0.9 * b]]), [s * 1.3, 0], [s * 0.7, -0.06]]);
        p.gradFill(D, lt(c, 0.3), shade(c, 0.78), light), p.poly(D, null, 3), p.clip(D, () => {
          for (let i = 1; i < 5; i++) p.stroke(C(sm([[s * (0.36 + i * 0.16), -0.06], [s * (-0.1 + i * 0.22), 0.34 * b + i * 0.07], [s * (-0.9 + i * 0.12), 0.9 * b + i * 0.14]])), 2.2, shade(c, 0.7));
        }), p.stroke(C(sm([[s * 0.36, -0.04], [s * -0.16, 0.32 * b], [s * -0.91, 0.88 * b], [s * -1.46, b + 0.22]])), 3.4 * u, "#7c2f6b"), p.stroke(C(sm([[s * -1.5, b + 0.57], [s * -0.4, b + 0.73], [s * 0.7, b + 0.35], [s * 1.5, 0.85 * b]])), 3.4 * u, "#7c2f6b");
      }
    }), t === "habit" && !back) {
      let w = C(sm([[-0.42, -0.42], [-0.62, -0.1], [-0.9, 0.14], [-0.6, 0.36], [0, 0.44], [0.6, 0.36], [0.9, 0.14], [0.62, -0.1], [0.42, -0.42]]));
      p.poly(w, "#fbf8f0", 2.8), p.clip(w, () => {
        for (let k of [-0.5, 0.5]) p.stroke(C(sm([[k * 0.8, 0], [k, 0.18], [k * 0.8, 0.4]])), 2, "#cfc8ba");
      });
      let [[X, Y]] = C([[0, 0.62]]);
      p.stroke([[X, Y - 9 * u], [X, Y + 9 * u]], 5.2, "#c9a24a"), p.stroke([[X - 5.5 * u, Y - 3 * u], [X + 5.5 * u, Y - 3 * u]], 5.2, "#c9a24a");
    }
    if (t === "cassock") {
      let R = "#b5272d", m = C([...sm([[0.3, -0.03], [0.74, 0], [1.14, 0.12], [1.3, 0.4], [1.22, 0.56]]), ...sm([[1.22, 0.56], [0.6, 0.66], [0, 0.69], [-0.6, 0.66], [-1.22, 0.56]]), ...sm([[-1.22, 0.56], [-1.3, 0.4], [-1.14, 0.12], [-0.74, 0], [-0.3, -0.03]])]);
      if (fill(p, m, R, light, ring * 0.9), p.clip(m, () => {
        if (p.stroke(C(sm([[-1.3, 0.54], [-0.6, 0.64], [0, 0.67], [0.6, 0.64], [1.3, 0.54]])), 5 * u, LINEN), !back) {
          p.stroke(C([[0, 0.06], [0, 0.62]]), 2.2, shade(R, 0.6));
          for (let i = 0; i < 4; i++) {
            let [[X, Y]] = C([[0, 0.14 + i * 0.11]]);
            p.ell(X, Y, 1.4 * u, 1.4 * u, GOLD, 1.2);
          }
        }
        for (let s of [-1, 1]) p.stroke(C(sm([[s * 0.72, 0.1], [s * 0.9, 0.3], [s * 0.86, 0.5]])), 2.4, shade(R, 0.62));
      }), back) p.stroke(C(sm([[-0.36, -0.02], [0, 0.04], [0.36, -0.02]])), 4.6 * u, LINEN);
      else {
        lineCollar(p, C, 0.44, 0.12), p.stroke(C(sm([[-0.52, 0.06], [-0.3, 0.36], [0, 0.5], [0.3, 0.36], [0.52, 0.06]])), 2.6, GOLD);
        let [[X, Y]] = C([[0, 0.6]]);
        p.stroke([[X, Y - 8 * u], [X, Y + 8 * u]], 6.4, GOLD), p.stroke([[X - 5 * u, Y - 2.6 * u], [X + 5 * u, Y - 2.6 * u]], 6.4, GOLD);
      }
    }
  }
}, eraSide = (p, o, B, sole) => {
  let { C, b } = units(B), { light, u, ow, HH, chin } = B, robe = isRobe(o), c = robe ? o.dress ?? o.jacket : o.jacket, f = (sole - 0.11 * HH - chin) / HH, ring = Math.min(ow, 6) * 0.62, dk = bright(c) < 70 ? lt(c, 0.16) : shade(c, 0.6), e = robe ? f : o.top === "frock" ? b + 0.42 : b + 0.12, k = o.top === "gown" ? 1.75 : robe ? 1.3 : 1.12, ft = (B.feet ?? []).map(([x, y]) => [(x - B.x) / B.a, (y - chin) / HH - 0.06]).sort((m, n) => m[0] - n[0]), [l0, r0] = [ft[0], ft[ft.length - 1]], R = robe && r0 ? [Math.max(k, r0[0] + 0.62), r0[1]] : [k, e], L = robe && l0 ? [Math.min(-k * 1.04, l0[0] - 0.5), l0[1]] : [-k * 1.04, e], fr = robe ? B.seat ? [[R[0] * 0.8, b - 0.16], [R[0] + 0.1, b + 0.1]] : [[Math.max(1.02, 0.55 * R[0] + 0.45), b + (R[1] - b) * 0.36]] : [[1.02, b]], bk = robe ? [[Math.min(-1.06, 0.5 * L[0] - 0.4), b + (L[1] - b) * 0.36]] : [[-1.06, b]], q = C([...sm([[0.36, 0], [0.8, 0.1 * b], [1, 0.3 * b], [0.82, 0.68 * b], ...fr, R]), ...sm([R, [(R[0] + L[0]) / 2, Math.max(R[1], L[1]) + 0.04], L]), ...sm([L, ...bk, [-0.78, 0.66 * b], [-1, 0.28 * b], [-0.84, 0.08 * b], [-0.4, -0.01]])]);
  fill(p, q, c, light, ring), p.clip(q, () => {
    if (robe) for (let x of [0.22, 0.48, 0.74]) {
      let X = L[0] + (R[0] - L[0]) * x;
      p.stroke(C(sm([[x * 1.2 - 0.58, 0.76 * b], [X * 0.5, b + (e - b) * 0.42], [X, e + 0.1]])), 2.6, dk);
    }
    o.top === "frock" && (p.poly(C([[0.5, -0.05], [0.66, 0.5 * b], [0.8, b + 0.2], [1.6, b + 0.2], [1.6, -0.05]]), o.tee ?? "#ead9ae", 2.6), p.poly(C([[0.34, -0.06], [1.2, -0.06], [1.1, 0.36], [0.66, 0.3]]), "#fffdf6", 2.4)), o.top === "jerkin" && p.poly(C([[0.62, -0.05], [0.84, 0.5 * b], [1.5, 0.5 * b], [1.5, -0.05]]), LINEN, 2.4), (!robe || o.top !== "toga") && p.stroke(C([[-1.6, 0.74 * b], [1.6, 0.74 * b]]), o.top === "frock" ? 0.01 : 4.4 * u, o.top === "gown" ? shade(c, 0.6) : o.top === "cassock" ? "#f3e6c4" : "#4a2c1c"), o.top === "cassock" && p.poly(C(sm([[-1.5, -0.1], [-1.5, 0.52], [0, 0.6], [1.5, 0.52], [1.5, -0.1]])), "#b5272d", 2.6), o.top === "toga" && p.stroke(C(sm([[0.6, 0], [0.1, 0.5 * b], [-1.2, b]])), 3.4 * u, "#7c2f6b");
  }), (o.top === "doublet" || o.top === "jerkin" || o.top === "cassock") && p.poly(C(sm([[-0.46, 0.05], [-0.4, -0.08], [0.3, -0.07], [0.72, 0.1], [0.5, 0.17], [0.1, 0.11], [-0.46, 0.05]])), LINEN, 2.6);
}, hx = (cx, hc, R) => (q) => q.map(([x, y]) => [cx + x * R, hc + y * R]), arcP = (rx, ry, y0, a0, a1, n = 22) => Array.from({ length: n + 1 }, (_, i) => {
  let a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
  return [rx * Math.cos(a), y0 + ry * Math.sin(a)];
}), eraHead = (p, o, H2, cx, hc, light, seed, facing, side) => {
  if (!isEra(o) || !o.hair) return !1;
  let R = H2.a, X = hx(cx, hc, R), col = o.hair;
  if (o.top === "habit") {
    if (side) {
      p.poly(X([...sm([[0.8, -0.66], [0.5, -0.5], [0.34, -0.05], [0.34, 0.5], [0.66, 0.92]]), ...sm([[0.3, 1.16], [-0.3, 1.1], [-0.7, 0.4], [-0.5, -0.8], [0.3, -1.08]])]), "#fbf8f0", 3);
      let v2 = X([...sm([[0.66, -0.98], [0.1, -1.26], [-0.6, -1.14], [-1.14, -0.4], [-1.2, 0.5], [-1.5, 1.7]]), ...sm([[-0.9, 1.8], [-0.36, 1.66], [-0.1, 0.9], [0, 0.1], [0.24, -0.5], [0.66, -0.98]])]), vc = o.dress ?? o.jacket;
      fill(p, v2, vc, light);
      for (let d of [0, 0.3]) p.stroke(X(sm([[0.1 - d, -1 + d * 0.3], [-0.4 - d, -0.3], [-0.5 - d, 0.6], [-0.66 - d * 1.2, 1.6]])), 2.2, lt(vc, 0.18));
      return !0;
    }
    let w = X([...arcP(1.04, 1.1, -0.03, 100, 440), ...arcP(0.86, 0.86, 0.06, 440, 100)]);
    p.poly(w, "#fbf8f0", 2.8);
    let veil = o.dress ?? o.jacket, v = X([...sm([[-1.2, 1.28], [-1.2, 0.4], [-1.12, -0.36], [-0.78, -1], [0, -1.27], [0.78, -1], [1.12, -0.36], [1.2, 0.4], [1.2, 1.28]]), ...sm([[0.98, 1.06], [1, 0.4], [0.94, -0.24], [0.6, -0.74], [0, -0.94], [-0.6, -0.74], [-0.94, -0.24], [-1, 0.4], [-0.98, 1.06]])]);
    fill(p, v, veil, light);
    for (let s of [-1, 1]) p.stroke(X(sm([[s * 0.3, -1.12], [s * 0.82, -0.74], [s * 1.06, -0.1], [s * 1.1, 0.8]])), 2.2, lt(veil, 0.18));
    return !0;
  }
  if (o.hat === "bonnet") {
    if (side) {
      hairTop(p, { ...o, hat: "hair", top: "period", hairdo: "bun" }, H2, cx, hc, light, seed, facing, !0);
      let c = X([...sm([[0.5, -0.96], [0.1, -1.28], [-0.6, -1.26], [-1.2, -0.6], [-1.16, 0.1], [-0.7, 0.5]]), ...sm([[-0.1, 0.3], [0.1, -0.3], [0.5, -0.96]])]);
      return p.gradFill(c, LINEN, shade(LINEN, 0.76), light), p.poly(c, null, 3.4), p.clip(c, () => {
        p.stroke(X(sm([[0.36, -1.04], [-0.02, -0.36], [-0.24, 0.3]])), 2.2, "#bfb39b");
        for (let [x, y] of [[-0.3, -1.1], [-0.8, -0.8], [-1.02, -0.3], [-0.9, 0.2]]) p.stroke(X(sm([[-0.46, -0.3], [(x - 0.5) / 2, (y - 0.4) / 2], [x, y]])), 2, "#cfc4ae");
      }), !0;
    }
    for (let s of [-1, 1]) {
      let h = X([...sm([[0, -0.98], [s * 0.5, -0.94], [s * 0.94, -0.5], [s * 1, 0.02]]), ...sm([[s * 0.9, 0.06], [s * 0.84, -0.22], [s * 0.5, -0.54], [0, -0.7]])]);
      mass(p, h, col, light, R, [X(sm([[s * 0.06, -0.8], [s * 0.5, -0.7], [s * 0.9, -0.24]]))], 2.8);
    }
    let cap = X([...sm([[-1.1, 0.2], [-1.14, -0.4], [-0.84, -1.06], [0, -1.36], [0.84, -1.06], [1.14, -0.4], [1.1, 0.2]]), ...sm([[0.96, 0.16], [0.95, -0.34], [0.62, -0.8], [0, -0.95], [-0.62, -0.8], [-0.95, -0.34], [-0.96, 0.16]])]);
    return p.gradFill(cap, LINEN, shade(LINEN, 0.76), light), p.poly(cap, null, 3.4), p.clip(cap, () => {
      p.stroke(X(sm([[-1.02, 0.2], [-1.03, -0.36], [-0.7, -0.92], [0, -1.08], [0.7, -0.92], [1.03, -0.36], [1.02, 0.2]])), 2.2, "#bfb39b");
      for (let k of [-0.5, 0, 0.5]) p.stroke(X([[k * 0.9, -1.1 + 0.2 * k * k], [k * 0.8, -1.32]]), 2, "#cfc4ae");
    }), !0;
  }
  if (o.top === "cassock" && o.hat === "cap") {
    hairTop(p, { ...o, hat: "hair", top: "period" }, H2, cx, hc, light, seed, facing, side);
    let z = X([...sm([[-0.66, -0.9], [-0.46, -1.24], [0, -1.36], [0.46, -1.24], [0.66, -0.9]]), ...sm([[0.4, -0.99], [0, -1.02], [-0.4, -0.99]])].map(([x, y]) => [side ? x - 0.16 : x, y]));
    p.poly(z, o.cap ?? "#fbf8ee", 3.2);
    for (let k of [-0.3, 0, 0.3]) p.stroke(X([[k + (side ? -0.16 : 0), -1], [k * 0.4 + (side ? -0.16 : 0), -1.33]]), 1.8, "#cfc8ba");
    return !0;
  }
  if (o.hairdo === "wig" && side) {
    let tail = X(smc([[-0.98, 0.42], [-0.74, 0.5], [-0.9, 1.1], [-1.04, 1.6], [-1.24, 1.56], [-1.22, 1]]));
    mass(p, tail, col, light, R, [X(sm([[-0.9, 0.6], [-1.06, 1.1], [-1.12, 1.5]]))]);
    for (let s of [-1, 1]) p.poly(X([[-0.94, 0.46], [-0.94 + s * 0.2, 0.26 - s * 0.06], [-0.94 + s * 0.24, 0.6 - s * 0.06]]), "#1c1a22", 2.4);
    let m = X([...sm([[0.92, -0.78], [0.6, -1.24], [0, -1.42], [-0.66, -1.22], [-1.1, -0.6], [-1.1, 0], [-0.86, 0.5]]), ...sm([[-0.4, 0.5], [-0.06, 0.2], [0.1, -0.3], [0.46, -0.62], [0.92, -0.78]])]);
    mass(p, m, col, light, R, flow(X(sm([[0.8, -0.8], [0.4, -0.62], [0.1, -0.3], [-0.1, 0.2]])), X(sm([[0.2, -1.38], [-0.6, -1.2], [-1.08, -0.5], [-0.94, 0.3]])), 8, 0.1));
    for (let y of [0.3, -0.02]) {
      let r = X(smc([[-0.6, y], [-0.46, y - 0.16], [0.02, y - 0.16], [0.16, y], [0.02, y + 0.16], [-0.46, y + 0.16]]));
      p.shadedFill(r, col, dark(col), light, R * 0.3), p.poly(r, null, 3);
      let [[a, b]] = X([[0.03, y]]);
      p.ell(a, b, 0.06 * R, 0.08 * R, null, 2.2);
    }
    return !0;
  }
  if (o.hairdo === "wig" && !side) {
    let t = X([...sm([[-1.04, -0.2], [-1.1, -0.66], [-0.8, -1.2], [-0.3, -1.44], [0.3, -1.44], [0.8, -1.2], [1.1, -0.66], [1.04, -0.2]]), ...sm([[0.86, -0.42], [0.56, -0.72], [0, -0.84], [-0.56, -0.72], [-0.86, -0.42]])]);
    mass(p, t, col, light, R, flow(X(sm([[-0.84, -0.46], [-0.5, -0.74], [0, -0.84], [0.5, -0.74], [0.84, -0.46]])), X(sm([[-1.06, -0.6], [-0.7, -1.2], [0, -1.42], [0.7, -1.2], [1.06, -0.6]])), 11, 0.04));
    for (let s of [-1, 1]) for (let y of [0.26, -0.06]) {
      let r = X(smc([[s * 0.84, y], [s * 0.96, y - 0.16], [s * 1.2, y - 0.16], [s * 1.32, y], [s * 1.2, y + 0.16], [s * 0.96, y + 0.16]]));
      p.shadedFill(r, col, dark(col), light, R * 0.3), p.poly(r, null, 3);
      let [[a, b]] = X([[s * 1.2, y]]);
      p.ell(a, b, 0.05 * R, 0.08 * R, null, 2.2);
    }
    return !0;
  }
  return !1;
}, eraBehind = (p, o, H2, cx, hc, light, side = !1) => {
  if (!isEra(o)) return !1;
  if (o.hat === "bonnet") return !0;
  if (o.top !== "habit") return !1;
  if (side) return !0;
  let X = hx(cx, hc, H2.a), c = o.dress ?? o.jacket, v = X([...sm([[-1.36, 2.1], [-1.26, 1], [-1.14, 0], [-0.8, -0.96], [0, -1.26], [0.8, -0.96], [1.14, 0], [1.26, 1], [1.36, 2.1]]), ...sm([[0.7, 2.24], [0, 2.28], [-0.7, 2.24]])]);
  return fill(p, v, c, light), !0;
}, eraBack = (p, o, H2, cx, hc, light) => {
  if (!isEra(o) || !o.hair) return !1;
  let X = hx(cx, hc, H2.a), R = H2.a;
  if (o.top === "habit") {
    eraBehind(p, o, H2, cx, hc, light);
    let c = o.dress ?? o.jacket;
    for (let [a, b] of [[-0.5, -0.9], [-0.18, -0.35], [0.2, 0.4], [0.55, 0.95]]) p.stroke(X(sm([[a, -0.7 + Math.abs(a)], [(a + b) / 2, 0.6], [b, 2.1]])), 3, lt(c, 0.2));
    return p.stroke(X(sm([[-1, -0.42], [0, -0.7], [1, -0.42]])), 2.4, lt(c, 0.2)), !0;
  }
  if (o.hat === "bonnet") {
    let c = X(smc([[0, -1.34], [0.7, -1.12], [1.12, -0.5], [1.08, 0.2], [0.74, 0.72], [0, 0.88], [-0.74, 0.72], [-1.08, 0.2], [-1.12, -0.5], [-0.7, -1.12]]));
    p.gradFill(c, LINEN, shade(LINEN, 0.76), light), p.poly(c, null, 3.4);
    for (let i = 0; i < 9; i++) {
      let a = Math.PI * (0.1 + 0.8 * i / 8);
      p.stroke(X([[0.2 * Math.cos(a), 0.5 - 0.1 * Math.sin(a)], [0.75 * Math.cos(a), 0.42 - 0.9 * Math.sin(a)]]), 2, "#c9bda6");
    }
    return !0;
  }
  if (o.hairdo === "wig") {
    let c = X(smc([[0, -1.42], [0.74, -1.14], [1.1, -0.5], [1.04, 0.16], [0.6, 0.72], [0, 0.9], [-0.6, 0.72], [-1.04, 0.16], [-1.1, -0.5], [-0.74, -1.14]]));
    mass(p, c, o.hair, light, R, flow(X(sm([[-1, -0.5], [-0.5, -1.2], [0.5, -1.2], [1, -0.5]])), X([[-0.12, 0.8], [0.12, 0.8]]), 11, 0, 0, 1));
    let tail = X(smc([[-0.14, 0.86], [0.14, 0.86], [0.22, 1.4], [0.08, 2], [-0.08, 2], [-0.22, 1.4]]));
    mass(p, tail, o.hair, light, R, [X([[0, 1], [0.02, 1.8]])]);
    for (let s of [-1, 1]) p.poly(X([[0, 0.9], [s * 0.36, 0.74], [s * 0.38, 1.08]]), "#1c1a22", 2.4);
    return !0;
  }
  if (o.top === "cassock") {
    hairBackView(p, { ...o, hat: "hair" }, H2, blobPts(cx, hc, H2), cx, hc, light);
    let z = X(smc([[0, -1.34], [0.5, -1.2], [0.72, -0.8], [0.4, -0.5], [0, -0.42], [-0.4, -0.5], [-0.72, -0.8], [-0.5, -1.2]]));
    p.poly(z, o.cap ?? "#fbf8ee", 3.2);
    for (let a of [0.2, 1.25, 2.3, 3.35, 4.4, 5.45]) p.stroke(X([[0, -0.9], [0.5 * Math.cos(a), -0.88 + 0.34 * Math.sin(a)]]), 1.8, "#cfc8ba");
    return !0;
  }
  return !1;
};

// ../stickman-kit/template/src/engine/wardrobe.ts
var rnd = (seed, k) => {
  let x = Math.sin(seed * 91.7 + k * 217.3) * 43758.5453;
  return x - Math.floor(x);
}, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], sm = (q, n = 7) => {
  let out = [];
  for (let i = 0; i < q.length - 1; i++) {
    let a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(q.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      let t = j / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  return out.push(q[q.length - 1]), out;
}, smc = (q) => {
  let n = q.length;
  return sm([q[n - 1], ...q, q[0], q[1]]).slice(7, 7 * (n + 1));
}, hash = (x) => {
  let h = 7;
  for (let c of x) h = (h * 31 + c.charCodeAt(0)) % 99991;
  return rnd(h, 1);
}, at = (q, t) => {
  let f = Math.max(0, Math.min(1, t)) * (q.length - 1), i = Math.min(q.length - 2, Math.floor(f));
  return lerp(q[i], q[i + 1], f - i);
}, strip = (line, w0, w1, cap = !0) => {
  let n = line.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    let a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (w0 + (w1 - w0) * (i / (n - 1))) / 2, nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w;
    L.push([line[i][0] + nx, line[i][1] + ny]), R.push([line[i][0] - nx, line[i][1] - ny]);
  }
  let c = [];
  if (cap) {
    let a0 = Math.atan2(R[0][1] - line[0][1], R[0][0] - line[0][0]);
    for (let i = 1; i < 8; i++) {
      let a = a0 - Math.PI * i / 8;
      c.push([line[0][0] + Math.cos(a) * w0 / 2, line[0][1] + Math.sin(a) * w0 / 2]);
    }
  }
  return [...L, ...R.reverse(), ...c];
}, resample = (q, n = 16) => {
  let d = [0];
  for (let i = 1; i < q.length; i++) d.push(d[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  let T = d[d.length - 1], out = [];
  for (let i = 0, k = 0; i <= n; i++) {
    let s = T * i / n;
    for (; k < q.length - 2 && d[k + 1] < s; ) k++;
    out.push(lerp(q[k], q[k + 1], (s - d[k]) / (d[k + 1] - d[k] || 1)));
  }
  return out;
}, cut = (q, a, b, n = 12) => {
  let r = resample(q, 40), out = [];
  for (let i = 0; i <= n; i++) out.push(at(r, a + (b - a) * i / n));
  return out;
}, dark = (c) => mix(c, "#0d070c", 0.42), sheen = (c) => mix(c, "#d9a987", 0.27), grey = (c) => {
  let n = parseInt(c.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255;
  return Math.max(r, g, b) > 105 && Math.max(r, g, b) - Math.min(r, g, b) < 34;
}, hairdoOf = (o, _seed) => {
  if (o.hairdo) return o.hairdo;
  let r = hash(`${o.hair}${o.skin}${o.pants}${o.build}`), pick = (l) => l[Math.floor(r * l.length)];
  return o.long ? o.build === "kid" ? pick(["pony", "bangs"]) : grey(o.hair) ? pick(["bob", "bun"]) : pick(["wavy", "straight", "pony", "bangs", "bob"]) : o.build === "kid" ? pick(["messy", "crop", "curly"]) : grey(o.hair) ? pick(["receding", "sidepart"]) : pick(["crop", "sidepart", "quiff", "curly", "curtain", "messy"]);
}, mass = (p, q, col, light, R, strands, lw = 3.4) => {
  p.shadedFill(q, mix(col, sheen(col), 0.22), mix(col, "#120a10", 0.3), light, R * 1.2, 0.5), p.clip(q, () => strands.forEach((s, i) => p.stroke(s, i % 3 === 1 ? 3.2 : 2.4, i % 3 === 1 ? sheen(col) : dark(col)))), p.poly(q, null, lw);
}, flow = (a, b, n, bend = 0, t0 = 0.05, t1 = 0.95) => Array.from({ length: n }, (_, i) => {
  let t = t0 + (t1 - t0) * i / (n - 1), A = at(a, t), B = at(b, t), dx = B[0] - A[0], dy = B[1] - A[1];
  return sm([lerp(A, B, 0.04 + 0.1 * (i % 2)), [(A[0] + B[0]) / 2 - dy * bend, (A[1] + B[1]) / 2 + dx * bend], lerp(A, B, 0.96 - 0.12 * (i % 3 === 0 ? 1 : 0))]);
}), locks = (base, n, len, lean, seed) => {
  let cutAt = [0];
  for (let i = 1; i < n; i++) cutAt.push((i + 0.5 * (rnd(seed, 40 + i) - 0.5)) / n);
  cutAt.push(1);
  let out = [at(base, 0)];
  for (let i = 0; i < n; i++) {
    let a = at(base, cutAt[i]), b = at(base, cutAt[i + 1]), L = len * (0.7 + 0.4 * rnd(seed, 60 + i)), v = len * 0.3, d = Math.sign(lean * (b[0] - a[0])) || 1, m = lerp(a, b, d > 0 ? 0.66 : 0.34), tip = [m[0] + lean * L * 0.6, m[1] + L], a1 = i ? [a[0], a[1] + v] : a, b1 = i < n - 1 ? [b[0], b[1] + v] : b, w = (b[0] - a[0]) * 0.09, q1 = [a1[0] + (tip[0] - a1[0]) * 0.35, a1[1] + (tip[1] - a1[1]) * 0.75], q2 = [b1[0] + (tip[0] - b1[0]) * 0.35, b1[1] + (tip[1] - b1[1]) * 0.75];
    out.push(...sm([a1, q1, [tip[0] - w, tip[1]], [tip[0] + w, tip[1]], q2, b1], 4));
  }
  return out;
}, bumps = (q, n, r, seed) => {
  let out = [];
  for (let i = 0; i < n; i++) {
    let a = at(q, i / n), b = at(q, (i + 1) / n), m = lerp(a, b, 0.5), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = r * (0.8 + 0.45 * rnd(seed, 80 + i)), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
    for (let j = 0; j < 7; j++) {
      let t = Math.PI * j / 7;
      out.push([m[0] - (b[0] - a[0]) / 2 * Math.cos(t) + nx * k * Math.sin(t), m[1] - (b[1] - a[1]) / 2 * Math.cos(t) + ny * k * Math.sin(t)]);
    }
  }
  return out;
}, fade = (p, q, col, skin, y0, y1) => {
  let g = p.g, [ax, ay] = p.P(300, y0), [bx, by] = p.P(300, y1), gr = g.createLinearGradient(ax, ay, bx, by);
  gr.addColorStop(0, mix(col, skin, 0.06)), gr.addColorStop(0.45, mix(col, skin, 0.3)), gr.addColorStop(1, mix(col, skin, 0.8)), p.path(q, !0), g.fillStyle = gr, g.fill();
}, hairTop = (p, o, H2, cx, hc, light, seed, facing, side) => {
  if (!o.hair) return !1;
  let R = H2.a, col = o.hair, skin = o.skin ?? SKIN, do_ = hairdoOf(o, seed), s = side ? 1 : facing || (rnd(seed, 9) < 0.5 ? -1 : 1), X = (q) => q.map(([x, y]) => [cx + x * R * s, hc + y * R]), F = (q) => X(sm(q));
  if (side) return hairSide(p, do_, col, skin, R, F, X, light, seed, hc);
  let sides = (f, vol = 1.03, low = 0.08) => {
    for (let k of [-1, 1]) {
      let q = F([[k * 0.62, -0.95], [k * 0.9, -0.66], [k * vol, -0.34], [k * 1.015, low - 0.08], [k * 0.985, low + 0.06], [k * 0.91, low], [k * 0.88, -0.2], [k * 0.8, -0.46], [k * 0.66, -0.66], [k * 0.55, -0.8]]);
      f ? (fade(p, q, col, skin, hc - 0.85 * R, hc + (low + 0.02) * R), p.stroke(F([[k * 0.9, -0.66], [k * vol, -0.34], [k * 1.015, low - 0.08], [k * 0.99, low + 0.05]]), 3.4)) : (p.shadedFill(q, col, dark(col), light, R), p.poly(q, null, 2.8));
    }
  };
  switch (do_) {
    case "crop": {
      sides(!0);
      let top = [[-0.93, -0.5], [-0.97, -0.8], [-0.74, -1.12], [-0.3, -1.3], [0.2, -1.31], [0.68, -1.17], [0.95, -0.84], [0.93, -0.5]], T = X(sm(top)), base = X(sm([[0.93, -0.5], [0.72, -0.74], [0.3, -0.83], [-0.3, -0.83], [-0.72, -0.74], [-0.93, -0.5]])), fr = locks(base, 7, 0.17 * R, -0.5 * s, seed);
      mass(p, [...T, ...fr], col, light, R, flow([...T].reverse(), base, 13, 0.1));
      break;
    }
    case "sidepart": {
      sides(!0);
      let q = [...F([[-0.9, -0.5], [-0.98, -0.78], [-0.8, -1.06], [-0.56, -1.14]]), ...F([[-0.56, -1.14], [-0.3, -1.36], [0.2, -1.42], [0.7, -1.24], [1, -0.86], [0.96, -0.46]]), ...F([[0.96, -0.46], [0.8, -0.62], [0.4, -0.72], [0, -0.75], [-0.34, -0.8], [-0.5, -0.83]]), ...F([[-0.5, -0.83], [-0.68, -0.7], [-0.9, -0.5]])];
      mass(p, q, col, light, R, [...flow(F([[-0.52, -1.08], [-0.3, -1.3], [0.2, -1.36], [0.7, -1.18], [0.96, -0.84]]), F([[-0.36, -0.9], [0.1, -0.78], [0.5, -0.7], [0.8, -0.6], [0.95, -0.5]]), 8, -0.16), ...flow(F([[-0.58, -1.1], [-0.85, -0.98]]), F([[-0.66, -0.76], [-0.92, -0.56]]), 4, 0.1)]), p.stroke(F([[-0.5, -0.86], [-0.53, -1], [-0.56, -1.12]]), 3.4, mix(skin, col, 0.35));
      break;
    }
    case "quiff": {
      sides(!0);
      let out = [[-0.9, -0.52], [-1, -0.86], [-0.92, -1.2], [-0.5, -1.4], [-0.02, -1.52], [0.46, -1.58], [0.86, -1.42], [1.02, -1.08], [0.93, -0.52]], hl = [[0.93, -0.52], [0.72, -0.72], [0.3, -0.84], [-0.3, -0.84], [-0.7, -0.72], [-0.9, -0.52]], q = [...F(out), ...F(hl)];
      mass(p, q, col, light, R, flow(F([...hl].reverse()), F([[-0.95, -0.95], [-0.72, -1.26], [-0.2, -1.46], [0.36, -1.54], [0.84, -1.36], [0.98, -1]]), 12, 0.2));
      break;
    }
    case "curly": {
      sides(!0);
      let out = X(sm([[-0.92, -0.52], [-1.02, -0.86], [-0.74, -1.2], [-0.24, -1.36], [0.3, -1.35], [0.78, -1.17], [1.03, -0.84], [0.93, -0.52]])), inn = X(sm([[0.93, -0.52], [0.6, -0.76], [0.1, -0.82], [-0.4, -0.8], [-0.92, -0.52]])), q = s > 0 ? [...bumps(out, 11, 0.1 * R, seed), ...bumps(inn, 8, 0.085 * R, seed + 5)] : [...bumps([...out].reverse(), 11, 0.1 * R, seed), ...bumps([...inn].reverse(), 8, 0.085 * R, seed + 5)], curls = [];
      for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
        let x = -0.84 + 1.68 * (i + r % 2 * 0.5) / 8.5, y = -0.72 - r * 0.17 + 0.2 * x * x, a0 = rnd(seed, 100 + r * 9 + i) * 6.28, c = [];
        for (let j = 0; j <= 8; j++) {
          let a = a0 + j * 0.55, k = 0.092 * (1 - j * 0.055);
          c.push([x + k * Math.cos(a), y + k * Math.sin(a)]);
        }
        curls.push(X(c));
      }
      mass(p, q, col, light, R, curls);
      break;
    }
    case "curtain": {
      sides(!0);
      let q = [...F([[-0.95, -0.42], [-1.05, -0.8], [-0.82, -1.18], [-0.4, -1.36], [-0.08, -1.3]]), ...F([[-0.08, -1.3], [0.4, -1.39], [0.86, -1.18], [1.07, -0.8], [0.98, -0.4]]), ...F([[0.98, -0.4], [0.86, -0.52], [0.5, -0.68], [0.18, -0.84], [-0.04, -0.94]]), ...F([[-0.04, -0.94], [-0.2, -0.84], [-0.46, -0.7], [-0.82, -0.54], [-0.95, -0.42]])];
      mass(p, q, col, light, R, [...flow(F([[-0.04, -1.2], [0.4, -1.33], [0.84, -1.14], [1, -0.84]]), F([[0.1, -0.96], [0.45, -0.7], [0.82, -0.54], [0.97, -0.46]]), 7, -0.2), ...flow(F([[-0.1, -1.2], [-0.4, -1.3], [-0.8, -1.12], [-1, -0.82]]), F([[-0.16, -0.92], [-0.46, -0.72], [-0.8, -0.56], [-0.94, -0.48]]), 6, 0.2)]);
      break;
    }
    case "buzz":
    case "receding": {
      let rec = do_ === "receding";
      sides(!rec, 1.04, 0.14);
      let q = rec ? [...F([[-0.9, -0.48], [-0.96, -0.78], [-0.68, -1.04], [-0.2, -1.13], [0.3, -1.12], [0.74, -1], [0.97, -0.76], [0.9, -0.48]]), ...F([[0.9, -0.48], [0.78, -0.64], [0.56, -0.81], [0.2, -0.8], [-0.14, -0.81], [-0.52, -0.82], [-0.78, -0.64], [-0.9, -0.48]])] : [...F([[-0.92, -0.46], [-0.97, -0.74], [-0.7, -1.02], [-0.2, -1.1], [0.2, -1.1], [0.7, -1.02], [0.97, -0.74], [0.92, -0.46]]), ...F([[0.92, -0.46], [0.74, -0.66], [0.4, -0.75], [-0.4, -0.75], [-0.74, -0.66], [-0.92, -0.46]])], c2 = rec ? col : mix(col, skin, 0.16), st = [];
      if (rec) st.push(...flow(F([[-0.94, -0.6], [-0.6, -0.92], [0, -0.9], [0.6, -0.92], [0.94, -0.6]]), F([[-0.95, -0.82], [-0.5, -1.1], [0.1, -1.12], [0.7, -1.02], [0.98, -0.78]]), 12, 0.15));
      else for (let i = 0; i < 46; i++) {
        let x = -0.9 + 1.8 * rnd(seed, 200 + i), y = -0.66 - 0.4 * rnd(seed, 300 + i);
        st.push(X([[x, y], [x + 0.015, y - 0.035]]));
      }
      mass(p, q, c2, light, R, st);
      break;
    }
    case "messy": {
      sides(!1);
      let up = X(sm([[-0.96, -0.56], [-1, -0.86], [-0.7, -1.16], [-0.2, -1.28], [0.3, -1.28], [0.76, -1.13], [1, -0.84], [0.95, -0.56]])), n = 8, T = [];
      for (let i = 0; i < n; i++) {
        let a = at(up, i / n), b = at(up, (i + 1) / n), m = lerp(a, b, 0.62), dx = m[0] - cx, dy = m[1] - (hc - 0.3 * R), l = Math.hypot(dx, dy), k = R * (0.1 + 0.13 * rnd(seed, 20 + i));
        T.push(a, lerp(a, [m[0] + dx / l * k, m[1] + dy / l * k], 0.6), [m[0] + dx / l * k + 0.05 * R * s, m[1] + dy / l * k], lerp([m[0], m[1]], b, 0.45));
      }
      let base = X(sm([[0.95, -0.56], [0.66, -0.8], [0.2, -0.88], [-0.3, -0.88], [-0.7, -0.78], [-0.96, -0.56]])), fr = locks(base, 6, 0.27 * R, 0.4 * s, seed + 2);
      mass(p, [...T, at(up, 1), ...fr], col, light, R, flow([...up].reverse(), base, 12, -0.14));
      break;
    }
    // ---- long hair: the part that frames the face; the rest hangs behind (hairBehind)
    case "bangs": {
      for (let k of [-1, 1]) mass(p, [...F([[k * 0.72, -0.9], [k * 1.06, -0.5], [k * 1.1, 0.1], [k * 1.06, 0.72]]), ...F([[k * 1.06, 0.72], [k * 0.96, 0.62], [k * (0.9 + (facing && k * s > 0 ? 0.08 : 0)), 0.1], [k * (0.82 + (facing && k * s > 0 ? 0.1 : 0)), -0.35], [k * 0.66, -0.6]])], col, light, R, flow(F([[k * 0.76, -0.8], [k * 1, -0.6]]), F([[k * 0.93, 0.5], [k * 1.05, 0.62]]), 3, 0.02 * k));
      let T = F([[-0.98, -0.42], [-1.06, -0.78], [-0.72, -1.16], [-0.2, -1.28], [0.3, -1.27], [0.78, -1.12], [1.06, -0.76], [0.98, -0.42]]), base = F([[0.98, -0.42], [0.76, -0.6], [0.4, -0.66], [-0.4, -0.66], [-0.76, -0.6], [-0.98, -0.42]]), fr = locks(base, 8, 0.12 * R, 0.15 * s, seed);
      mass(p, [...T, ...fr], col, light, R, flow([...T].reverse(), base, 14, 0));
      break;
    }
    case "pony":
    case "bun": {
      let q = [...F([[-0.95, -0.2], [-1.05, -0.6], [-0.78, -1.06], [-0.24, -1.23], [0.28, -1.23], [0.8, -1.06], [1.05, -0.6], [0.95, -0.2]]), ...F([[0.95, -0.2], [0.82, -0.52], [0.5, -0.76], [0.12, -0.88], [-0.1, -0.88], [-0.5, -0.76], [-0.82, -0.52], [-0.95, -0.2]])];
      mass(p, q, col, light, R, flow(F([[-0.93, -0.3], [-0.7, -0.64], [-0.1, -0.88], [0.1, -0.88], [0.7, -0.64], [0.93, -0.3]]), F([[-1.02, -0.64], [-0.62, -1.04], [-0.08, -1.2], [0.1, -1.2], [0.64, -1.04], [1.02, -0.64]]), 13, 0.06));
      for (let k of [-1, 1]) p.stroke(F([[k * 0.84, -0.5], [k * 0.97, -0.1], [k * 0.94, 0.34], [k * 1, 0.56]]), 5, col);
      break;
    }
    default: {
      let eyeRoom = (k) => facing && k * s > 0 ? 0.09 : 0, w = do_ === "wavy" ? 1 : 0, px = do_ === "straight" ? -0.04 : -0.36, end = do_ === "bob" ? 0.86 : 1.5, a = 0.09 * w, long = (k) => {
        let top = [px, -1.2], far = k * 1.1, outl = [top, [px + (far - px) * 0.45, -1.28 + (k * px > 0 ? 0.07 : 0)], [far * 0.92, -0.86], [far + k * 0.02, -0.25], [far + k * (0.02 + a), 0.3], [far + k * (0.02 - a), 0.8 * Math.min(1, end)], [far - k * (0.03 - a), end * 0.92], [k * 0.96, end]], inn = [[k * 0.96, end], [k * (0.86 + a), end * 0.72], [k * (0.9 - a + eyeRoom(k)), 0.36], [k * (0.88 + eyeRoom(k)), -0.1], [k * (0.78 + eyeRoom(k)), -0.44], [(k * 0.5 + px) / 2 + k * 0.16, -0.78], [px, -0.98]], O = F(outl), I = F(inn);
        mass(p, [...O, ...I], col, light, R, flow(O, [...I].reverse(), 2, 0, 0.4, 0.5).slice(0, 0).concat([0.22, 0.42, 0.62, 0.82].map((t) => O.map((q, i) => lerp(q, at([...I].reverse(), i / (O.length - 1)), t)))));
      };
      long(-1), long(1);
    }
  }
  return !0;
}, EARS = !0, earSkin = (p, x, y, R, k, skin) => {
  let e = smc([[0, -0.2], [0.13 * k, -0.17], [0.17 * k, 0], [0.09 * k, 0.19], [0, 0.22], [-0.06 * k, 0]]).map(([a, b]) => [x + a * R, y + b * R]);
  p.poly(e, skin, 3.2), p.stroke(sm([[x + 0.03 * k * R, y - 0.08 * R], [x + 0.1 * k * R, y - 0.05 * R], [x + 0.06 * k * R, y + 0.08 * R]]), 2, mix(skin, "#7a3a34", 0.5));
}, ears = (p, o, H2, cx, hc) => {
  if (!EARS || o.hat !== "hair" || !o.hair) return;
  let d = hairdoOf(o, H2.seed);
  if (!["straight", "wavy", "bangs", "bob"].includes(d))
    for (let k of [-1, 1]) earSkin(p, cx + k * 0.97 * H2.a, hc + 0.12 * H2.b, H2.a, k, o.skin ?? SKIN);
}, hairSide = (p, d, col, skin, R, F, X, light, seed, hc) => {
  let [ex, ey] = X([[-0.2, 0.1]])[0], ear = () => {
    EARS && earSkin(p, ex, ey, R * 1.15, -1, skin);
  };
  if (!["straight", "wavy", "bangs", "bob", "pony", "bun"].includes(d)) {
    let low = F([[0.4, -0.8], [0.3, -0.5], [0.13, -0.28], [0.1, 0.2], [-0.04, 0.22], [-0.1, -0.1], [-0.3, -0.16], [-0.46, 0.1], [-0.5, 0.5], [-0.72, 0.74], [-0.9, 0.5], [-1.03, 0.05], [-1.03, -0.4], [-0.8, -0.8]]);
    d === "receding" || d === "messy" ? (p.shadedFill(low, col, dark(col), light, R), p.poly(low, null, 3)) : (fade(p, low, col, skin, hc - 0.6 * R, hc + 0.72 * R), p.stroke(F([[-0.66, 0.78], [-0.9, 0.5], [-1.03, 0.05], [-1.03, -0.4]]), 3.4));
    let H2 = {
      // outer edge back -> front, lower edge front -> back
      crop: [[[-1, -0.28], [-1.04, -0.66], [-0.72, -1.1], [-0.1, -1.28], [0.5, -1.2], [0.9, -0.86]], [[0.92, -0.62], [0.5, -0.66], [0.1, -0.55], [-0.5, -0.42], [-1, -0.28]]],
      sidepart: [[[-1, -0.28], [-1.04, -0.7], [-0.7, -1.16], [-0.1, -1.36], [0.5, -1.36], [0.96, -1.08]], [[0.9, -0.72], [0.5, -0.66], [0.1, -0.55], [-0.5, -0.42], [-1, -0.28]]],
      quiff: [[[-1, -0.28], [-1.04, -0.7], [-0.7, -1.2], [-0.1, -1.42], [0.5, -1.58], [1, -1.42], [1.06, -1.08]], [[0.82, -0.72], [0.5, -0.68], [0.1, -0.55], [-0.5, -0.42], [-1, -0.28]]],
      buzz: [[[-1, -0.28], [-1.02, -0.6], [-0.7, -1], [-0.1, -1.1], [0.5, -0.98], [0.82, -0.72]], [[0.78, -0.64], [0.5, -0.62], [0.1, -0.5], [-0.5, -0.42], [-1, -0.28]]],
      receding: [[[-1, -0.28], [-1.04, -0.64], [-0.72, -1.04], [-0.1, -1.15], [0.4, -1.08], [0.62, -0.92]], [[0.44, -0.84], [0.24, -0.62], [0.1, -0.5], [-0.5, -0.42], [-1, -0.28]]],
      curtain: [[[-1.02, -0.24], [-1.08, -0.7], [-0.74, -1.2], [-0.1, -1.38], [0.5, -1.32], [0.94, -0.96]], [[0.98, -0.5], [0.66, -0.68], [0.3, -0.46], [-0.4, -0.34], [-1.02, -0.24]]]
    }, [a, b] = H2[d] ?? H2.crop, A2 = F(a), B = F(b);
    if (d === "curly") {
      let c = [];
      for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) {
        let x = -0.92 + 1.8 * (i + r % 2 * 0.5) / 8, y = -0.52 - r * 0.18 + 0.12 * x * x - 0.12 * (x + 0.9), a0 = rnd(seed, 100 + r * 9 + i) * 6.28, q2 = [];
        for (let j = 0; j <= 8; j++) q2.push([x + 0.09 * Math.cos(a0 + j * 0.55), y + 0.09 * Math.sin(a0 + j * 0.55)]);
        c.push(X(q2));
      }
      mass(p, [...bumps(A2, 10, 0.1 * R, seed), ...bumps(B, 7, 0.07 * R, seed + 3)], col, light, R, c);
    } else mass(p, [...A2, ...d === "crop" || d === "messy" ? locks(B, 7, 0.12 * R, d === "messy" ? 0.5 : 0.3, seed) : B], col, light, R, flow([...A2].reverse(), B, 11, d === "quiff" ? -0.2 : 0.12));
    return ear(), !0;
  }
  let up = d === "pony" || d === "bun", end = d === "bob" ? 0.86 : 1.5, w = d === "wavy" ? 0.08 : 0, A = F([[-0.98, 0.3], [-1.1, -0.2], [-1.04, -0.72], [-0.66, -1.16], [-0.06, -1.3], [0.5, -1.2], [0.88, -0.84]]), q = up ? [...A, ...F([[0.8, -0.66], [0.46, -0.62], [0.2, -0.36], [0.06, 0.06], [-0.3, 0.34], [-0.98, 0.3]])] : d === "bangs" ? [...A, ...F([[0.97, -0.5], [0.6, -0.56], [0.3, -0.5]]), ...F([[0.22, -0.2], [0.16, 0.5], [0.12, end], [-0.4, end + 0.05], [-0.9, 0.9], [-0.98, 0.3]])] : [...A, ...F([[0.8, -0.68], [0.42, -0.56], [0.2, -0.2], [0.12 + w, 0.4], [0.16 - w, end * 0.75], [0, end], [-0.5, end + 0.04], [-0.92, 0.9], [-0.98, 0.3]])], st = up ? flow(F([[0.78, -0.7], [0.4, -0.56], [0.1, -0.1], [-0.2, 0.28]]), F([[0.2, -1.24], [-0.5, -1.16], [-1, -0.6], [-1.04, 0]]), 9, 0.14) : flow(F([[0.7, -0.94], [0.1, -1.24], [-0.5, -1.16], [-0.98, -0.6]]), F([[0.08, end - 0.1], [-0.2, end], [-0.6, end], [-0.94, 0.8]]), 8, 0.12);
  return mass(p, q, col, light, R, st), up && ear(), !0;
}, hairBehind = (p, o, H2, cx, hc, light, side, back = !1) => {
  let R = H2.a, col = o.hair, d = hairdoOf(o, H2.seed), X = (q) => q.map(([x, y]) => [cx + x * R, hc + y * R]), F = (q) => X(sm(q)), cap = (fill2 = !0) => {
    if (back && fill2) {
      let c = X(smc([[0, -1.22], [0.62, -1.1], [1.03, -0.6], [1.06, 0.1], [0.8, 0.72], [0.3, 0.98], [-0.3, 0.98], [-0.8, 0.72], [-1.06, 0.1], [-1.03, -0.6], [-0.62, -1.1]]));
      mass(p, c, col, light, R, flow(c, X([[0.06, -0.4], [0, -0.3], [-0.06, -0.4]]), 18, 0.06, 0, 1));
    }
  };
  if (d === "bun") {
    cap();
    let by = back ? -0.5 : -1.28, bx = side ? -0.72 : 0, b2 = X(smc([[bx, by - 0.38], [bx + 0.34, by - 0.24], [bx + 0.44, by + 0.08], [bx + 0.24, by + 0.34], [bx - 0.24, by + 0.34], [bx - 0.44, by + 0.08], [bx - 0.34, by - 0.24]]));
    mass(p, b2, col, light, R * 0.5, [F([[bx - 0.3, by], [bx, by - 0.22], [bx + 0.3, by - 0.04]]), F([[bx - 0.26, by + 0.14], [bx + 0.04, by - 0.06], [bx + 0.3, by + 0.12]]), F([[bx - 0.1, by + 0.24], [bx + 0.12, by + 0.1], [bx + 0.22, by + 0.2]])]);
    return;
  }
  if (d === "pony") {
    cap();
    let k = side ? -1 : H2.seed % 2 ? 1 : -1, x02 = back ? 0 : side ? -0.9 : k * 0.82, y0 = back ? -0.3 : -0.5, dx = back ? 0 : k * 0.42, L2 = sm([[x02, y0], [x02 + dx, y0 + 0.12], [x02 + dx * 1.35, y0 + 0.8], [x02 + dx * 1.1, y0 + 1.5], [x02 + dx * 1.4, y0 + 2.05]]), n2 = L2.length, l = [], r = [];
    L2.forEach(([x, y], i) => {
      let t = i / (n2 - 1), w2 = 0.12 + 0.26 * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12)) * (1 - 0.35 * t);
      l.push([x - w2, y + (t < 0.2 ? w2 * 0.6 : 0)]), r.push([x + w2, y]);
    });
    let q = X([...l, [L2[n2 - 1][0], L2[n2 - 1][1] + 0.16], ...r.reverse()]);
    mass(p, q, col, light, R, [0.25, 0.5, 0.75].map((t) => X(l.map((a2, i) => lerp(a2, r[r.length - 1 - i], t))))), p.ell(cx + (x02 + dx * 0.3) * R, hc + (y0 + 0.04) * R, 0.13 * R, 0.17 * R, "#d6535f", 2.8);
    return;
  }
  let end = d === "bob" ? 1.02 : 1.95, w = d === "wavy" ? 0.07 : 0, x0 = side ? -0.32 : 0, W2 = side ? 0.82 : 1.12, half = [];
  for (let i = 0; i <= 14; i++) {
    let t = i / 14;
    half.push([W2 * (1 + 0.05 * Math.sin(Math.PI * t) - (d === "bob" ? 0.02 : 0.14) * t * t) + w * Math.sin(t * 11), -0.3 + (end + 0.3) * t]);
  }
  let L = half.map(([x, y]) => [x0 - x, y]).reverse(), Rr = half.map(([x, y]) => [x0 + x, y]), crown = sm([[x0 - W2, -0.3], [x0 - 0.78 * W2, -0.92], [x0, -1.24], [x0 + 0.78 * W2, -0.92], [x0 + W2, -0.3]]), tips = [], a = Rr[Rr.length - 1], b = L[0], n = side ? 4 : 6;
  for (let i = 0; i < n; i++) {
    let t0 = i / n, t1 = (i + 1) / n, m = (t0 + t1) / 2, g = d === "bob" ? 0.03 : 0.02 + 0.09 * Math.sin(Math.PI * m);
    tips.push(lerp(a, b, t0), [a[0] + (b[0] - a[0]) * (m - 0.02), a[1] + g + 0.03 * rnd(H2.seed, i)], [a[0] + (b[0] - a[0]) * (t1 - 0.01), a[1] + g * 0.6]);
  }
  mass(p, X([...crown, ...Rr, ...sm(tips, 4), ...L]), col, light, R * 1.7, flow(X(sm([[x0 - 0.5 * W2, -0.9], [x0, -1.15], [x0 + 0.5 * W2, -0.9]])), X([b, a]), back ? 11 : 9, 0.02, 0, 1));
}, hairBackView = (p, o, H2, hp, cx, hc, light) => {
  let R = H2.a, col = o.hair, skin = o.skin ?? SKIN, d = hairdoOf(o, H2.seed), X = (q) => q.map(([x, y]) => [cx + x * R, hc + y * R]), F = (q) => X(sm(q));
  p.shadedFill(hp, skin, mix(skin, "#8a4a40", 0.25), light, R), p.poly(hp, null, 3.4);
  let low = F([[-1, -0.4], [-1.02, 0.1], [-0.86, 0.5], [-0.56, 0.74], [0, 0.8], [0.56, 0.74], [0.86, 0.5], [1.02, 0.1], [1, -0.4], [0, -0.6], [-1, -0.4]]);
  p.clip(hp, () => fade(p, low, col, skin, hc - 0.2 * R, hc + 0.84 * R)), p.poly(hp, null, 3.4);
  let hi = d === "quiff" ? 1.42 : d === "buzz" || d === "receding" ? 1.08 : 1.28, out = F([[-1.01, 0], [-1.07, -0.5], [-0.76, -0.82 - (hi - 1)], [-0.2, -hi], [0.25, -hi], [0.78, -0.82 - (hi - 1)], [1.07, -0.5], [1.01, 0]]), low2 = F([[1.01, 0], [0.7, 0.26], [0.25, 0.36], [-0.25, 0.36], [-0.7, 0.26], [-1.01, 0]]);
  if (d === "curly") {
    let c = [];
    for (let i = 0; i < 44; i++) {
      let x = -0.85 + 1.7 * rnd(H2.seed, 400 + i), y = -1.1 + 1.36 * rnd(H2.seed, 500 + i), a0 = 6.28 * rnd(H2.seed, 600 + i), q = [];
      for (let j = 0; j <= 8; j++) q.push([x + 0.09 * Math.cos(a0 + j * 0.55), y + 0.09 * Math.sin(a0 + j * 0.55)]);
      c.push(X(q));
    }
    mass(p, [...bumps(out, 12, 0.1 * R, H2.seed), ...bumps(low2, 9, 0.05 * R, H2.seed)], col, light, R, c);
    return;
  }
  let w = [];
  for (let i = 0; i <= 10; i++) w.push([0.08 + 0.1 * Math.cos(i * 0.62), -0.62 + 0.1 * Math.sin(i * 0.62)]);
  mass(p, [...out, ...locks(low2, 9, 0.09 * R, 0, H2.seed)], col, light, R, flow(X(w), [...out].concat(low2), 16, 0.1, 0, 1));
}, topOf = (o, _seed) => {
  if (o.top) return o.top;
  if (o.modern) return o.modern;
  let r = hash(`${o.jacket}${o.pants}${o.skin}`), pick = (l) => l[Math.floor(r * l.length)];
  return o.jacket === o.pants ? "suit" : o.build === "kid" ? pick(["tee", "hoodie", "tee"]) : o.long ? pick(["blouse", "knit", "overshirt"]) : pick(["shirt", "polo", "overshirt", "tee"]);
}, dressed = (o, seed) => isEra(o) || !o.belt && !o.sash && !o.dress && !o.sword && !o.rifle && topOf(o, seed) !== "period", isShort = (t) => t === "tee" || t === "polo" || t === "blouse", arm = (p, o, seed, line, w, col, skin, u, part = "full") => {
  let t = topOf(o, seed), q = resample(line, 18), short = isShort(t) && !o.sleeves, cloth = o.jacket;
  if (p.stroke(q, w, col), part === "fore") return;
  let e = (short ? 0.34 : 0.62) * (part === "upper" ? 1.6 : 1), S = strip(cut(q, 0, Math.min(1, e)), w * 1.7, w * 2.15);
  p.gradFill(S, cloth, shade(cloth, 0.66), -2.1), p.poly(S, null, 3.8);
}, buckle = !1, dressy = !1, leg = (p, o, seed, line, w, col, u, part = "full") => {
  dressy = topOf(o, seed) === "suit" || o.bottom === "slacks" || isEra(o), buckle = o.top === "frock" || o.top === "cassock";
  let shorts = o.bottom === "shorts", q = resample(line.length === 3 ? roundKnee(line) : line, 22), cloth = o.pants;
  if (p.stroke(q, w, col), part === "shin") return;
  let S = strip(cut(q, 0, shorts ? 0.34 : 0.5), w * 2.1, w * 2.3);
  p.gradFill(S, cloth, shade(cloth, 0.68), -2.4), p.poly(S, null, 3.8);
}, roundKnee = (l) => [l[0], lerp(l[0], l[1], 0.5), lerp(l[0], l[1], 0.84), lerp(lerp(l[0], l[1], 0.95), lerp(l[1], l[2], 0.05), 0.5), lerp(l[1], l[2], 0.16), lerp(l[1], l[2], 0.5), l[2]], hips = (p, o, cx, y0, hipY, u) => {
  if (isEra(o)) return;
  let w = 20 * u * (o.long ? 0.97 : 1), y = hipY + 12 * u, arch = sm([[cx - 11 * u, y + 9 * u], [cx - 7.5 * u, y + 1.5 * u], [cx, y - 2 * u], [cx + 7.5 * u, y + 1.5 * u], [cx + 11 * u, y + 9 * u]]);
  p.path([[cx + w, y0], [cx - w, y0], [cx - w - 0.6 * u, y - 4 * u], ...arch, [cx + w + 0.6 * u, y - 4 * u]], !0), p.g.fillStyle = mix(o.pants, shade(o.pants, 0.68), 0.15), p.g.fill(), p.stroke(arch, 3.8), p.stroke(sm([[cx, hipY + 8 * u], [cx + 0.6 * u, y - 3 * u]]), 2.2, shade(o.pants, 0.55));
}, shoe = (p, a, b, w, col) => {
  let d = b[0] >= a[0] ? 1 : -1, L = Math.hypot(b[0] - a[0], b[1] - a[1]) + 1.7 * w, an = Math.atan2(b[1] - a[1], (b[0] - a[0]) * d), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], T = (q) => q.map(([x, y]) => {
    let X = x * L, Y = y * w;
    return [m[0] + d * (X * Math.cos(an) - Y * Math.sin(an)), m[1] + X * Math.sin(an) + Y * Math.cos(an)];
  }), n = parseInt(col.slice(1), 16), lightC = ((n >> 16) + (n >> 8 & 255) + (n & 255)) / 3 > 150;
  if (dressy) {
    let c = lightC ? "#4a2c20" : col;
    p.poly(T([...sm([[-0.5, 0.5], [-0.52, -0.2], [-0.44, -0.95], [-0.14, -1], [0.1, -0.42], [0.36, -0.22], [0.55, 0.16], [0.56, 0.5]]), [0.56, 0.5]]), c, 3.6), p.poly(T([[-0.53, 0.46], [0.57, 0.46], [0.54, 0.7], [-0.16, 0.7], [-0.2, 0.84], [-0.52, 0.84]]), "#1c1216", 2.4), p.stroke(T(sm([[0.16, -0.24], [0.34, -0.06], [0.46, 0.14]])), 2.6, mix(c, "#ffffff", 0.42)), buckle && p.poly(T([[-0.1, -0.86], [0.1, -0.5], [0, -0.16], [-0.2, -0.5]]), "#d9ac3c", 2);
    return;
  }
  p.poly(T([...sm([[-0.5, 0.45], [-0.52, -0.3], [-0.42, -1], [-0.12, -1.12], [0.08, -0.66], [0.36, -0.42], [0.52, 0], [0.53, 0.45]]), [0.53, 0.45]]), col, 3.6), p.poly(T([[-0.53, 0.3], [0.55, 0.3], [0.54, 0.74], [0.48, 0.82], [-0.48, 0.82], [-0.53, 0.74]]), lightC ? "#ffffff" : "#e9e2d6", 2.8), p.stroke(T([[0.02, -0.72], [0.1, -0.3]]), 2.2, lightC ? "#8d8790" : "#e9e2d6"), p.stroke(T([[0.14, -0.56], [0.2, -0.16]]), 2.2, lightC ? "#8d8790" : "#e9e2d6");
}, outline = (o, t, B) => {
  let { x, a, chin, bot, HH } = B, h = bot - chin, st = o.build === "stout", f = !!o.long, box = t === "hoodie" || t === "overshirt" || t === "suit" ? 1.05 : 1, wa = st ? 1.12 : f ? 0.83 : 0.95, tuck = st && !!B.seat, he = tuck ? 0.74 : st ? 1.03 : f ? 0.99 : 0.98, half = sm([[0.33 * a, chin - 0.015 * HH], [0.66 * a, chin + 0.022 * HH], [0.96 * a * box, chin + 0.062 * HH], [1.07 * a * box, chin + 0.17 * HH], [0.99 * a * box, chin + 0.36 * h], [wa * a * box, chin + (tuck ? 0.57 : 0.63) * h], ...tuck ? [[1.03 * a, chin + 0.74 * h], [0.89 * a, chin + 0.86 * h]] : [[he * a * box, bot - 0.06 * HH]], [he * a * box, bot + 0.02 * HH]]), hem = [];
  for (let i = 0; i <= 8; i++) {
    let k = 1 - 2 * i / 8;
    hem.push([k * he * a * box, bot + (0.02 + 0.03 * (1 - k * k)) * HH]);
  }
  return [...half, ...hem, ...half.map(([X, Y]) => [-X, Y]).reverse()].map(([X, Y]) => [x + X, Y]);
}, folds = (p, o, B) => {
  let { x, a, chin, bot, u } = B, h = bot - chin, d = mix(o.jacket, shade(o.jacket, 0.55), 0.8);
  for (let s of [-1, 1])
    p.stroke(sm([[x + s * 0.98 * a, chin + 0.27 * h], [x + s * 0.78 * a, chin + 0.31 * h], [x + s * 0.62 * a, chin + 0.39 * h]]), 2.2, d);
  p.stroke(sm([[x - 0.98 * a, chin + 0.7 * h], [x - 0.7 * a, chin + 0.73 * h], [x - 0.5 * a, chin + 0.71 * h]]), 2.2, d), p.stroke(sm([[x + 0.98 * a, chin + 0.79 * h], [x + 0.72 * a, chin + 0.81 * h], [x + 0.56 * a, chin + 0.78 * h]]), 2.2, d);
}, torsoFront = (p, o, B) => {
  if (!dressed(o, B.seed)) return !1;
  if (isRobe(o)) {
    for (let l of [!1, !0]) eraRobe(p, o, B, Math.min(975, B.bot + 0.6 * B.HH), l);
    return !0;
  }
  if (isEra(o))
    return eraTorso(p, o, B), !0;
  let t = topOf(o, B.seed), { x, a, chin, bot, HH, u, fx, light, skin, back, ow } = B, col = o.jacket, lt2 = mix(col, "#ffffff", 0.22), dk = shade(col, 0.66), q = outline(o, t, B), lw = 2.8, C = (pts) => pts.map(([X, Y]) => [fx + X * a, chin + Y * HH]);
  if (t === "hoodie") {
    let H2 = [...sm(C([[-0.74, 0.14], [-0.74, -0.02], [-0.42, -0.1], [0, -0.07], [0.42, -0.1], [0.74, -0.02], [0.74, 0.14]]))];
    p.poly(H2, dk, 3.6);
  }
  return p.gradFill(q, col, shade(col, 0.62), light), p.clip(q, () => {
    if (o.print === "stripes") for (let i = 0; i < 5; i++) p.stroke(sm([[x - 1.1 * a, chin + (0.24 + i * 0.17) * HH], [x, chin + (0.265 + i * 0.17) * HH], [x + 1.1 * a, chin + (0.24 + i * 0.17) * HH]]), 4.6 * u, o.tee ?? "#f7efe0");
    if (o.print === "band" && p.stroke(sm([[x - 1.1 * a, chin + 0.4 * HH], [x, chin + 0.43 * HH], [x + 1.1 * a, chin + 0.4 * HH]]), 17 * u, o.tee ?? "#f7efe0"), folds(p, o, B), back) {
      (t === "shirt" || t === "overshirt") && p.stroke(sm(C([[-1, 0.2], [0, 0.23], [1, 0.2]])), 2.2, dk), t === "suit" && p.stroke(C([[0, 0.1], [0, 1.2]]), 2.4, dk), p.stroke(sm(C([[-0.36, 0], [0, 0.07], [0.36, 0]])), 4.2 * u, t === "suit" ? "#fff6e6" : lt2);
      return;
    }
    let hem = (y, c = dk) => B.seat && o.build === "stout" ? void 0 : p.stroke(sm([[x - 1.1 * a, bot - y * HH], [x, bot + (0.03 - y) * HH], [x + 1.1 * a, bot - y * HH]]), 2, c), collar = (c, w = 0.62, dip = 0.17) => {
      for (let s of [-1, 1]) p.poly(C([[0, 0.085], [s * 0.36, -0.06], [s * w, 0.03], [s * (w - 0.08), dip + 0.02], [s * 0.2, dip]]), c, lw);
    }, neck = (w, d) => {
      let N = [...sm(C([[-w, -0.08], [-w * 0.8, d * 0.55], [0, d], [w * 0.8, d * 0.55], [w, -0.08]]))];
      return p.poly(N, skin, 2.6), N;
    }, button = (y, c = "#fff6e6", X = 0) => p.ell(fx + X * a, chin + y * HH, 1.7 * u, 1.7 * u, c, 1.8);
    switch (t) {
      case "tee": {
        let N = neck(0.4, 0.1);
        p.stroke(N, 3.6 * u, o.tee ?? lt2), p.stroke(sm(C([[-0.46, -0.06], [-0.38, 0.08], [0, 0.145], [0.38, 0.08], [0.46, -0.06]])), 2.2), o.print === "pocket" && p.poly(C([[0.28, 0.32], [0.72, 0.32], [0.72, 0.5], [0.5, 0.55], [0.28, 0.5]]), lt2, 2.2), hem(0.06);
        break;
      }
      case "polo": {
        neck(0.3, 0.09), p.poly(C([[-0.12, 0.08], [0.12, 0.08], [0.12, 0.4], [-0.12, 0.4]]), lt2, 2.4), collar(lt2), button(0.22), button(0.33), p.ell(fx + 0.55 * a, chin + 0.31 * HH, 2.2 * u, 1.7 * u, lt2, 0), hem(0.06);
        break;
      }
      case "shirt": {
        neck(0.28, 0.09), p.poly(C([[-0.11, 0.08], [0.11, 0.08], [0.11, 1.4], [-0.11, 1.4]]), mix(col, lt2, 0.6), 2), collar(lt2, 0.64, 0.18);
        for (let i = 0; i < 5; i++) button(0.25 + i * 0.19);
        p.poly(C([[0.3, 0.32], [0.78, 0.31], [0.78, 0.5], [0.54, 0.55], [0.3, 0.51]]), mix(col, lt2, 0.4), 2.2), p.stroke(C([[0.3, 0.365], [0.78, 0.355]]), 1.8, dk), hem(0.05);
        break;
      }
      case "overshirt": {
        let tee = o.tee ?? "#f7f1e6";
        p.poly([...sm(C([[-0.34, -0.05], [-0.36, 0.5], [-0.46, 1.3]])), ...sm(C([[0.46, 1.3], [0.36, 0.5], [0.34, -0.05]]))], tee, lw);
        let N = neck(0.32, 0.085);
        p.stroke(N, 2.6 * u, shade(tee, 0.88)), p.stroke(sm(C([[-0.1, 0.62], [0.06, 0.7], [0.2, 0.67]])), 2, shade(tee, 0.78));
        for (let s of [-1, 1]) {
          p.poly(C([[s * 0.3, -0.07], [s * 0.64, 0.02], [s * 0.66, 0.2], [s * 0.36, 0.22]]), lt2, lw);
          for (let i = 0; i < 3; i++) p.ell(fx + s * 0.5 * a, chin + (0.36 + 0.25 * i) * HH, 1.4 * u, 1.4 * u, dk, 0);
        }
        p.poly(C([[0.56, 0.36], [0.92, 0.35], [0.92, 0.52], [0.56, 0.54]]), mix(col, lt2, 0.4), 2), hem(0.05);
        break;
      }
      case "hoodie": {
        neck(0.26, 0.06), p.poly([...sm(C([[-0.66, 0], [-0.5, 0.17], [0, 0.28], [0.5, 0.17], [0.66, 0]])), ...sm(C([[0.34, -0.05], [0.24, 0.07], [0, 0.11], [-0.24, 0.07], [-0.34, -0.05]]))], lt2, lw);
        for (let s of [-1, 1])
          p.stroke(sm(C([[s * 0.16, 0.2], [s * 0.2, 0.36], [s * 0.17, 0.48 + 0.04 * s]])), 1.6 * u, "#fff6e6");
        p.poly(C([[-0.42, 0.66], [0.42, 0.66], [0.66, 0.92], [0.6, 1], [-0.6, 1], [-0.66, 0.92]]), mix(col, lt2, 0.3), 2.4), p.stroke(sm([[x - 1.1 * a, bot - 0.03 * HH], [x, bot], [x + 1.1 * a, bot - 0.03 * HH]]), 8 * u, dk);
        for (let i = -5; i <= 5; i++) p.stroke([[x + i * a / 5.4, bot - 0.06 * HH], [x + i * a / 5.4, bot + 0.08 * HH]], 1.6, shade(col, 0.5));
        break;
      }
      case "suit": {
        let tie = o.tie ?? "#b8323a";
        neck(0.26, 0.05), p.poly(C([[-0.4, -0.04], [0.4, -0.04], [0.3, 0.4], [0.02, 0.78], [-0.3, 0.4]]), "#fff6e6", lw), p.poly(C([[-0.12, 0.05], [0.12, 0.05], [0.08, 0.14], [0.19, 0.58], [0.02, 0.7], [-0.17, 0.58], [-0.08, 0.14]]), tie, 2.4), p.stroke(C([[-0.12, 0.35], [0.13, 0.27]]), 2, shade(tie, 0.7)), p.stroke(C([[-0.15, 0.5], [0.16, 0.41]]), 2, shade(tie, 0.7));
        for (let s of [-1, 1]) p.poly(C([[0, 0.07], [s * 0.3, -0.07], [s * 0.42, 0.03], [s * 0.2, 0.16]]), "#fffdf6", 2.2);
        for (let s of [-1, 1]) p.poly(C([[s * 0.4, -0.05], [s * 0.66, 0.1], [s * 0.84, 0.2], [s * 0.64, 0.25], [s * 0.72, 0.32], [s * 0.04, 0.82], [s * 0.26, 0.42]]), lt2, lw);
        p.stroke(sm(C([[0.03, 0.8], [0.05, 0.98], [0.16, 1.3]])), 3), p.ell(fx + 0.12 * a, chin + 0.88 * HH, 2 * u, 2 * u, dk, 2);
        for (let s of [-1, 1]) p.poly(C([[s * 0.4, 0.86], [s * 0.84, 0.83], [s * 0.84, 0.91], [s * 0.4, 0.94]]), mix(col, lt2, 0.3), 2.2);
        o.modern === "suit" ? (p.poly(C([[0.46, 0.4], [0.86, 0.39], [0.86, 0.6], [0.46, 0.61]]), "#fffdf6", 2.2), p.poly(C([[0.52, 0.45], [0.64, 0.45], [0.64, 0.55], [0.52, 0.55]]), o.tie ?? "#b8323a", 0), p.stroke(C([[0.69, 0.48], [0.81, 0.48]]), 2, dk), p.stroke(C([[0.69, 0.54], [0.79, 0.54]]), 2, dk)) : p.poly(C([[0.56, 0.42], [0.62, 0.35], [0.68, 0.39], [0.75, 0.33], [0.82, 0.4]]), "#fff6e6", 2);
        break;
      }
      case "knit": {
        let N = neck(0.44, 0.1);
        p.stroke(N, 5 * u, lt2), p.stroke(sm(C([[-0.54, -0.06], [-0.43, 0.09], [0, 0.155], [0.43, 0.09], [0.54, -0.06]])), 2.2);
        for (let i = -2; i <= 2; i++) p.stroke(C([[i * 0.15, 0.06 + 0.02 * (4 - i * i) / 2], [i * 0.16, 0.12 + 0.02 * (4 - i * i) / 2]]), 1.6, dk);
        for (let k of [-0.5, 0, 0.5])
          for (let i = 0; i < 6; i++) p.stroke(sm(C([[k - 0.07, 0.3 + i * 0.12], [k + 0.07, 0.36 + i * 0.12], [k - 0.07, 0.42 + i * 0.12]])), 1.9, mix(col, dk, 0.6));
        p.stroke(sm([[x - 1.1 * a, bot - 0.02 * HH], [x, bot + 0.01 * HH], [x + 1.1 * a, bot - 0.02 * HH]]), 7 * u, mix(col, dk, 0.6));
        break;
      }
      case "blouse": {
        p.poly(sm(C([[-0.44, -0.07], [-0.26, 0.07], [0, 0.23], [0.26, 0.07], [0.44, -0.07]])), skin, 2.6);
        for (let s of [-1, 1]) p.poly(C([[s * 0.36, -0.07], [s * 0.6, -0.01], [s * 0.1, 0.32], [0, 0.23]]), lt2, 2.6);
        for (let s of [-1, 1])
          p.stroke(sm(C([[s * 0.5, 0.2], [s * 0.46, 0.42], [s * 0.52, 0.6]])), 2, dk), p.stroke(sm(C([[s * 0.3, 0.82], [s * 0.36, 0.95], [s * 0.34, 1.08]])), 2, dk);
        p.stroke(sm(C([[-1.1, 0.73], [0, 0.77], [1.1, 0.73]])), 2.4, dk), button(0.47, lt2), button(0.6, lt2), hem(0.05);
        break;
      }
    }
  }), back ? p.poly(q, null, Math.min(ow, 6) * 0.62) : p.stroke(q, Math.min(ow, 6) * 0.62), !0;
}, torsoSide = (p, o, B) => {
  if (!dressed(o, B.seed)) return !1;
  if (isEra(o))
    return eraSide(p, o, B, Math.min(975, B.bot + 1.3 * B.HH)), !0;
  let t = topOf(o, B.seed), { x, a, chin, bot, HH, u, light, skin, ow } = B, h = bot - chin, col = o.jacket, lt2 = mix(col, "#ffffff", 0.22), dk = shade(col, 0.66), st = o.build === "stout", f = !!o.long, C = (q2) => q2.map(([X, Y]) => [x + X * a, chin + Y * HH]), R = sm([[0.36 * a, 0], [0.78 * a, 0.1 * h], [(f ? 1.06 : 0.98) * a, 0.3 * h], [(st ? 1.2 : f ? 0.8 : 0.93) * a, 0.62 * h], [(st ? 1.08 : 0.96) * a, 0.95 * h], [0.96 * a, 1.03 * h]]), L = sm([[-0.96 * a, 1.03 * h], [-0.9 * a, 0.8 * h], [(f ? -0.74 : -0.84) * a, 0.6 * h], [-1 * a, 0.28 * h], [-0.84 * a, 0.08 * h], [-0.4 * a, -0.01 * h]]), q = [...R, ...L].map(([X, Y]) => [x + X, chin + Y]);
  return t === "hoodie" && p.poly(sm(C([[0.1, 0.12], [-0.3, -0.14], [-0.95, -0.08], [-1.06, 0.14], [-0.6, 0.26]])), dk, 3.6), p.gradFill(q, col, shade(col, 0.62), light), p.clip(q, () => {
    if (o.print === "stripes") for (let i = 0; i < 5; i++) p.stroke(C([[-1.4, 0.24 + i * 0.17], [1.4, 0.24 + i * 0.17]]), 4.6 * u, o.tee ?? "#f7efe0");
    if (o.print === "band" && p.stroke(C([[-1.4, 0.41], [1.4, 0.41]]), 17 * u, o.tee ?? "#f7efe0"), p.stroke(sm(C([[-0.95, 0.72], [-0.4, 0.78], [0.1, 0.74]])), 2.2, dk), p.stroke(sm(C([[0.95, 0.84], [0.5, 0.88], [0.2, 0.84]])), 2.2, dk), t === "suit")
      p.poly(C([[0.2, -0.04], [1.2, -0.04], [1.2, 0.56], [0.95, 0.6]]), "#fff6e6", 2.4), p.poly(C([[0.66, 0.06], [1.2, 0.06], [1.2, 0.56], [0.96, 0.54]]), o.tie ?? "#b8323a", 2.2), p.poly(C([[0.14, -0.04], [0.42, 0.04], [0.64, 0.26], [0.98, 0.66], [0.7, 0.5], [0.24, 0.28]]), lt2, 2.4);
    else if (t === "overshirt") p.poly([...sm(C([[0.5, -0.05], [0.62, 0.5], [0.66, 1.3]])), ...C([[1.5, 1.3], [1.5, -0.05]])], o.tee ?? "#f7f1e6", 2.6);
    else if (t === "shirt" || t === "polo" || t === "blouse") for (let i = 0; i < (t === "shirt" ? 5 : 2); i++) p.ell(x + (0.72 + (i ? 0.1 : 0)) * a, chin + (0.2 + i * 0.17) * HH, 1.6 * u, 1.6 * u, "#fff6e6", 1.6);
    else t === "hoodie" && p.poly(C([[0.2, 0.66], [1.3, 0.66], [1.3, 1], [0, 1]]), mix(col, lt2, 0.3), 2.4);
    t === "hoodie" || t === "knit" ? p.stroke(C([[-1.3, 1.07], [1.3, 1.07]]), 8 * u, dk) : p.stroke(C([[-1.3, 1.03], [1.3, 1.03]]), 2, dk);
  }), p.poly(q, null, Math.min(ow, 6) * 0.62), t === "polo" || t === "shirt" || t === "overshirt" ? p.poly(sm(C([[-0.46, 0.04], [-0.4, -0.08], [0.3, -0.07], [0.74, 0.12], [0.5, 0.17], [0.1, 0.1], [-0.46, 0.04]])), lt2, 2.8) : t === "suit" ? p.poly(C([[-0.4, 0.03], [-0.34, -0.08], [0.34, -0.07], [0.5, 0.06], [0.2, 0.06]]), "#fffdf6", 2.4) : t === "hoodie" ? p.poly(sm(C([[-0.6, 0.1], [-0.3, -0.06], [0.4, -0.05], [0.8, 0.14], [0.3, 0.2], [-0.6, 0.1]])), lt2, 2.8) : p.stroke(sm(C([[-0.42, -0.01], [0, 0.06], [0.46, 0]])), 3.4 * u, t === "blouse" ? lt2 : o.tee && !o.print ? o.tee : lt2), !0;
}, seatLeg = (p, o, seed, h, k, f, w, col, u) => {
  leg(p, o, seed, [k, f], w * 1.16, col, u, "shin");
  let S = strip(resample([[k[0], k[1] - 0.2 * w], [h[0] * 0.75 + k[0] * 0.25, h[1] - 0.7 * w]], 10), w * 1.85, w * 2.05);
  p.gradFill(S, mix(col, "#ffffff", 0.05), shade(col, 0.74), -2.1), p.poly(S, null, 3.8), p.stroke(sm([[k[0] - 0.6 * w, k[1] + 0.3 * w], [k[0], k[1] + 0.5 * w], [k[0] + 0.6 * w, k[1] + 0.3 * w]]), 2.2, shade(col, 0.62));
};

// ../stickman-kit/template/src/engine/toon.ts
var INK = "#241726", SKIN = "#ffe2c2", WHITE = "#ffffff", MOUTH = "#5a1e28", TONGUE = "#e86e78", SH_SKIN = [0.96, 0.86, 0.84], SH_CLOTH = [0.64, 0.66, 0.74], SH_FELT = [0.62, 0.62, 0.7], BAGS = !1, MO, SHADES = !1, DOWN = !1, UPE = !1, rad = (d) => d * Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mul = (c, m) => {
  let n = parseInt(c.slice(1), 16), ch = (v, k) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
  return `#${ch(n >> 16 & 255, m[0])}${ch(n >> 8 & 255, m[1])}${ch(n & 255, m[2])}`;
}, shade = (c, k) => mul(c, [k, k, k]), mix = (a, b, t) => {
  let A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), ch = (s) => Math.round((A >> s & 255) * (1 - t) + (B >> s & 255) * t).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
}, rnd2 = (seed, k) => {
  let x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
}, rotPts = (pts, a, cx, cy) => pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]), rotAbout = (q, a, c) => rotPts([q], a, c[0], c[1])[0], lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], curve = (a, k, b, n = 10) => {
  let c = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out = [];
  for (let i = 0; i <= n; i++) {
    let t = i / n, s = 1 - t;
    out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
  }
  return out;
};
var Pen3 = class {
  g;
  ol = 6.5;
  /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
  rot = null;
  constructor(g) {
    this.g = g;
  }
  P(x, y) {
    if (!this.rot) return [x, y];
    let r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
    return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
  }
  path(pts, close) {
    let g = this.g;
    g.beginPath(), pts.forEach((p, i) => {
      let [x, y] = this.P(p[0], p[1]);
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }), close && g.closePath();
  }
  /** filled shape with an ink outline; fill=null draws the outline only */
  poly(pts, fill2, ol) {
    let g = this.g, w = ol ?? this.ol;
    this.path(pts, !0), fill2 && (g.fillStyle = fill2, g.fill()), w && (g.lineWidth = w, g.strokeStyle = INK, g.lineJoin = "round", g.stroke());
  }
  ell(cx, cy, rx, ry, fill2, ol, a0 = 0, a1 = 360, rot = 0) {
    this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill2, ol);
  }
  /** thick round-capped limb with an ink rim (effects, rope) */
  line(pts, fill2, w, ink = !0) {
    let g = this.g;
    g.lineCap = "round", g.lineJoin = "round", ink && (this.path(pts, !1), g.strokeStyle = INK, g.lineWidth = w + 2 * this.ol * 0.9, g.stroke()), this.path(pts, !1), g.strokeStyle = fill2, g.lineWidth = w, g.stroke();
  }
  stroke(pts, w, fill2 = INK) {
    let g = this.g;
    g.lineCap = "round", g.lineJoin = "round", this.path(pts, !1), g.strokeStyle = fill2, g.lineWidth = w, g.stroke();
  }
  arc(cx, cy, rx, ry, a0, a1, w, fill2 = INK) {
    let pts = [];
    for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + (a1 - a0) * i / 24)), cy + ry * Math.sin(rad(a0 + (a1 - a0) * i / 24))]);
    this.stroke(pts, w, fill2);
  }
  dot(cx, cy, r, fill2 = INK) {
    let [x, y] = this.P(cx, cy);
    this.g.beginPath(), this.g.arc(x, y, r, 0, Math.PI * 2), this.g.fillStyle = fill2, this.g.fill();
  }
  /** draw with a closed shape as clip */
  clip(pts, fn) {
    let g = this.g;
    g.save(), this.path(pts, !0), g.clip(), fn(), g.restore();
  }
  /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
   *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
  shadedFill(pts, base, shadow, light, R, shift = 0.45, r0 = 1.05, r1 = 1.25) {
    shadow = mix(shadow, base, 0.6);
    let g = this.g, n = pts.length, cx = 0, cy = 0;
    for (let [x, y] of pts)
      cx += x / n, cy += y / n;
    let [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R), gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
    gr.addColorStop(0, base), gr.addColorStop(r0 / r1, base), gr.addColorStop(1, shadow), this.path(pts, !0), g.fillStyle = gr, g.fill();
  }
  /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
  gradFill(pts, base, shadow, light, flat = 0.22) {
    shadow = mix(shadow, base, 0.6);
    let g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length, cx = 0, cy = 0, lo = 1 / 0, hi = -1 / 0;
    for (let [x, y] of pts) {
      cx += x / n, cy += y / n;
      let d = x * dx + y * dy;
      lo = Math.min(lo, d), hi = Math.max(hi, d);
    }
    let dc = cx * dx + cy * dy, [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc)), gr = g.createLinearGradient(ax, ay, bx, by);
    gr.addColorStop(0, base), gr.addColorStop(flat, base), gr.addColorStop(1, shadow), this.path(pts, !0), g.fillStyle = gr, g.fill();
  }
  /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
  inkRing(pts, w0, thick, k = 0.45, col = INK) {
    let g = this.g;
    this.path(pts, !0), g.lineWidth = w0 * NW, g.strokeStyle = col, g.lineJoin = "round", g.stroke();
  }
  /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
  band(pts, fill2, w, rim, cap = "butt") {
    let g = this.g;
    g.lineCap = cap, g.lineJoin = "round", this.path(pts, !1), g.strokeStyle = INK, g.lineWidth = w + 2 * rim, g.stroke(), this.path(pts, !1), g.strokeStyle = fill2, g.lineWidth = w, g.stroke(), g.lineCap = "round";
  }
}, ellPts = (cx, cy, rx, ry, a0 = 0, a1 = 360, rot = 0, n = 48) => {
  let r = rad(rot), pts = [];
  for (let i = 0; i <= n; i++) {
    let a = rad(a0 + (a1 - a0) * i / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
    pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
  }
  return pts;
}, rrect = (x0, y0, x1, y1, r, n = 8) => {
  let pts = [];
  for (let [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + 90 * i / n)), cy + r * Math.sin(rad(a + 90 * i / n))]);
  return pts;
}, taper = (p, a, b, wa, wb, col = INK) => {
  let dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([
    [a[0] + nx * wa / 2, a[1] + ny * wa / 2],
    [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
    [b[0] - nx * wb / 2, b[1] - ny * wb / 2],
    [a[0] - nx * wa / 2, a[1] - ny * wa / 2]
  ], col, 0), p.dot(a[0], a[1], wa / 2, col), p.dot(b[0], b[1], wb / 2, col);
}, NW = 0.66, TL = 4, stick = (c) => mix(c, INK, 0.62), ARM_W = 5.4, LEG_W = 6, HAND_R = 5.4, tube = (p, pts, w, col) => {
  p.stroke(pts, w + 2 * TL, INK), p.stroke(pts, w, col);
}, hand = (p, x, y, r, _skin) => p.dot(x, y, r * 0.96), grip = hand, PF = [306, 640], fist = (p, x, y, r, skin, _side, _ang = 0) => hand(p, x, y, r, skin), CHEST = ["phoneChest", "hold", "ball", "photos", "mug", "torch", "cash", "pad", "parcel", "bill", "ccard", "wallet", "terminal", "terminalOk", "piggy", "bente", "fishball", "envelope", "bbq", "bareStick", "finger", "ice", "beam", "pillow"], blobPts = (cx, cy, B, n = 72) => {
  let ph = [rnd2(B.seed, 11), rnd2(B.seed, 12), rnd2(B.seed, 13)].map((v) => v * Math.PI * 2), pts = [];
  for (let i = 0; i < n; i++) {
    let t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot), X = Math.sign(c) * Math.abs(c) ** e, Y = Math.sign(s) * Math.abs(s) ** e;
    X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
    let r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2])), x = B.a * X * r, y = B.b * Y * r;
    pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
  }
  return pts;
}, headBlob = (seed, a = 118, facing = 0) => ({
  a,
  b: a * (0.94 + 0.08 * (rnd2(seed, 1) - 0.5)),
  nTop: 1.75 + 0.3 * (rnd2(seed, 2) - 0.5),
  nBot: 2.3 + 0.3 * (rnd2(seed, 3) - 0.5),
  egg: -0.12 + 0.06 * (rnd2(seed, 4) - 0.5),
  asym: (0.06 + 0.04 * rnd2(seed, 5)) * (facing || (rnd2(seed, 6) < 0.5 ? -1 : 1)),
  rot: rad(8 * (rnd2(seed, 7) - 0.5)),
  noise: 8e-3,
  seed
}), thickAngle = (light) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light)), DEF_LIGHT = rad(-120), FACE = {
  neutral: { eye: ["dot", "dot"], brow: [-2, -1], mouth: "dash" },
  stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
  grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
  laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
  whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
  nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
  shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
  relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
  relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
  dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
  pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
  smile: { eye: ["dot", "dot"], brow: [-3, -2], mouth: "smirk" },
  smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
  lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" },
  sad: { eye: ["dot", "dot"], brow: [-4, 3], mouth: "frown" },
  tired: { eye: ["slit", "slit"], brow: [-4, 3], mouth: "frown" },
  asleep: { eye: ["dash", "dash"], brow: [-2, 1], mouth: "O" },
  sly: { eye: ["lid", "lid"], brow: [-1, -5], mouth: "grin" },
  angry: { eye: ["lid", "lid"], brow: [6, -4], mouth: "teeth" },
  dream: { eye: ["dash", "dash"], brow: [-3, -2], mouth: "grin" },
  lookup: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "wave" }
}, halfLid = (k) => k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k, eyeKind = (k, lid) => lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k, lidOf = (b) => b === !0 ? 1 : Number(b) || 0, eye = (p, kind, x, ey, u, side, look, skin) => {
  let lx = x + look * 3 * u, lw = 3.8 * u;
  switch (kind) {
    case "dot":
      p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0);
      break;
    case "small":
      p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0);
      break;
    case "lid":
      p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180), p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw);
      break;
    case "slit":
      p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180), p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw);
      break;
    case "happy":
      p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw);
      break;
    case "dash":
      p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw);
      break;
    case "squeeze":
      p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw);
      break;
    case "shock":
    case "shockHalf":
      p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u), p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u), kind === "shockHalf" && (p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360), p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u));
      break;
    default: {
      let s = [];
      for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
      p.stroke(s, 2.4 * u);
    }
  }
}, dmouth = (p, mx, y, rx, ry, u, tongue = !1) => {
  p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180), p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180)), tongue && p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0), p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
}, mouth = (p, kind, mx, my, u, k = 1) => {
  let mw = 4 * u;
  switch (kind) {
    case "dash":
      p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw);
      break;
    case "frown":
      p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw);
      break;
    case "smirk":
      p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw);
      break;
    case "smile":
      p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
      break;
    case "smileWide":
      p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw);
      break;
    case "grin":
      dmouth(p, mx, my - u, 12 * u * k, 8 * u, u);
      break;
    case "laugh":
      dmouth(p, mx, my, 16 * u * k, 11 * u, u, !0);
      break;
    case "o":
      p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u);
      break;
    case "O":
      p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u);
      break;
    case "wave": {
      let s = [];
      for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]);
      p.stroke(s, 3 * u);
      break;
    }
    case "teeth":
      p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
      for (let j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
      break;
    case "lick":
      p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw), p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u);
      break;
  }
}, faceFront = (p, cx, cy, W2, expr, facing, look, lid, brim, skin, moustache, stout = !1) => {
  let u = W2 / 100, F = FACE[expr], fx = cx + 7 * u * facing, ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
  for (let side of [-1, 1]) {
    let x = fx + side * ex, kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
    BAGS && p.arc(x, ey + 5 * u, 8 * u, 6 * u, 30, 150, 2.4 * u, "#8a5560"), eye(p, kind, x, ey + (DOWN ? 3 * u : UPE ? -3 * u : 0), u, side, look, skin);
    let [dI, dO] = F.brow, by = ey - (brim ? 17 : 20) * u;
    kind === "shock" || kind === "shockHalf" ? p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u) : taper(p, [x - side * 8.5 * u, by + dI * u], [x + side * 8.5 * u, by + dO * u], 5 * u, 2.5 * u);
  }
  if (SHADES) {
    for (let side of [-1, 1]) {
      let x = fx + side * ex;
      p.ell(x, ey + u, 12 * u, 9 * u, "#1b1b24", 2.4 * u), p.ell(x - 4 * u, ey - 2 * u, 3 * u, 1.6 * u, "#7a8aaa", 0);
    }
    p.stroke([[fx - 2 * u, ey - u], [fx + 2 * u, ey - u]], 3 * u);
  }
  let mx = cx + 8 * u * facing, my = cy + 20 * u;
  if (mouth(p, MO ?? F.mouth, mx, my, u), moustache) for (let s of [-1, 1])
    taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  expr === "nervous" && p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
}, faceSide = (p, hx2, hy, W2, expr, lid, brim, skin, moustache, stout = !1) => {
  let u = W2 / 100, F = FACE[expr], ex = hx2 + 27 * u, ey = hy, kind = eyeKind(F.eye[1], lid);
  eye(p, kind, ex, ey, u, 1, 0.6, skin);
  let by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
  kind === "shock" || kind === "shockHalf" ? p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u) : taper(p, [ex + 8 * u, by + dI * u], [ex - 7 * u, by - u + dO * u], 5 * u, 2.5 * u), p.stroke([[hx2 + 44 * u, hy + 4 * u], [hx2 + 47.5 * u, hy + 9 * u], [hx2 + 43 * u, hy + 10 * u]], 3 * u), mouth(p, MO ?? F.mouth, hx2 + 33 * u, hy + 21 * u, u, 0.62), moustache && taper(p, [hx2 + 41 * u, hy + 13.5 * u], [hx2 + 25 * u, hy + (stout ? 11.5 : 16) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache), expr === "nervous" && p.ell(hx2 - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
}, BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a", hairBack = (p, o, H2, cx, hc, light, thick, ow, side) => {
  if (!o.long || !o.hair || eraBehind(p, o, H2, cx, hc, light, side)) return;
  if (o.hat === "hair") {
    hairBehind(p, o, H2, cx, hc, light, side);
    return;
  }
  let a = H2.a, x0 = cx - (side ? 0.34 * a : 0), w = (side ? 0.86 : 1.1) * a, end = hc + 1.95 * H2.b, pts = [], wAt = (t) => w * (1 + 0.07 * Math.sin(Math.PI * t) - 0.04 * t);
  for (let i = 0; i <= 24; i++) {
    let k = Math.PI + Math.PI * i / 24;
    pts.push([x0 + w * Math.cos(k), hc + 1.06 * H2.b * Math.sin(k)]);
  }
  for (let i = 1; i <= 12; i++) pts.push([x0 + wAt(i / 12), hc + (end - hc) * i / 12]);
  let locks2 = side ? 3 : 4, n = 10, we = wAt(1);
  for (let j = 0; j < locks2; j++) for (let i = 1; i <= n; i++) {
    let t = (j + i / n) / locks2;
    pts.push([x0 + we * (1 - 2 * t), end + 0.2 * a * Math.sin(Math.PI * i / n)]);
  }
  for (let i = 11; i >= 1; i--) pts.push([x0 - wAt(i / 12), hc + (end - hc) * i / 12]);
  p.shadedFill(pts, o.hair, mul(o.hair, SH_FELT), light, a * 1.9), p.inkRing(pts, ow * 0.85, thick);
}, hatBehind = (p, o, H2, cx, hc, light, thick, ow, side) => {
  if (o.long && o.hair) {
    let u = H2.a / 50;
    return;
  }
  if (o.hat !== "bonnet" || isEra(o)) return;
  let bb = blobPts(cx - (side ? 12 : 0) * (H2.a / 50), hc - 0.07 * 2 * H2.b, { ...H2, a: H2.a * 1.17, b: H2.b * 1.13, asym: 0, egg: 0.04, seed: H2.seed + 3 });
  p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H2.a * 1.17), p.inkRing(bb, ow * 0.85, thick);
}, hatOn = (p, o, hp, H2, cx, hc, light, seed, facing, side) => {
  if (eraHead(p, o, H2, cx, hc, light, seed, facing, side)) return;
  let W2 = 2 * H2.a, HH = 2 * H2.b, u = W2 / 100, crown = hc - H2.b, ow = 0.85 * 5 * u, a = H2.rot + rad(4 * (rnd2(seed, 20) - 0.5)), R = (pts) => rotPts(pts, a, cx, hc);
  if (o.hat === "hair" && hairTop(p, o, H2, cx, hc, light, seed, facing, side)) return;
  if (o.hat === "hair" && o.hair) {
    let R2 = H2.a, col = o.hair, s = side ? -1 : facing || 1, st = rnd2(seed, 31), lw = 3.4;
    if (o.long) {
      let pts = side ? [...ellPts(cx, hc, R2 * 1.05, R2 * 1.06, 150, 345), [cx + 0.8 * R2, hc - 0.28 * R2], [cx - 0.2 * R2, hc - 0.18 * R2], [cx - 0.78 * R2, hc + 0.5 * R2]] : [[cx - 0.97 * R2, hc - 0.1 * R2], ...ellPts(cx, hc - 0.03 * R2, R2 * 1, R2 * 1.04, 185, 355), [cx + 0.97 * R2, hc - 0.1 * R2], [cx + 0.9 * R2, hc - 0.26 * R2], [cx - 0.9 * R2, hc - 0.26 * R2]];
      p.poly(pts, col, lw);
    } else if (st < 0.34)
      p.poly(ellPts(cx + (side ? -0.12 * R2 : 0.04 * R2 * s), hc - 0.5 * R2, R2 * 0.98, R2 * 0.62, 172, 368), col, lw);
    else if (st < 0.67)
      for (let i = 0; i < 7; i++) {
        let x0 = cx - 0.7 * R2 + i * 0.23 * R2 + (side ? -0.15 * R2 : 0);
        p.stroke(curve([x0, hc - 0.68 * R2], [x0 - 0.12 * R2, hc - 1.05 * R2], [x0 + 0.15 * R2, hc - 1.25 * R2 - i % 2 * 0.2 * R2]), 0.11 * R2, col);
      }
    else
      for (let i = 0; i < 7; i++) {
        let a2 = rad(195 + i * 25);
        p.ell(cx + Math.cos(a2) * R2 * 0.92, hc + Math.sin(a2) * R2 * 0.92, 0.3 * R2, 0.3 * R2, col, lw);
      }
    return;
  }
  let sag = (yb, wb) => {
    let base = [];
    for (let i = 0; i <= 12; i++) {
      let t = i / 12;
      base.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]);
    }
    return base;
  };
  if (o.hat === "shako" || o.hat === "shako_tall") {
    let tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u, body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4), tall && p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u)), p.poly(body, null, ow);
    let deg = a * 180 / Math.PI;
    if (side) {
      p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
      let [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
    } else {
      let [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
      p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg);
      let [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
      p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg), p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
      let [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
    }
  } else if (o.hat === "cap" || o.hat === "hair") {
    let cut2 = crown + (o.hat === "cap" ? 0.3 : side ? 0.27 : 0.42) * HH, keep = (x, y) => y < cut2 || side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H2.b, n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1]))), arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y)).map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]);
    if (arc.length < 3) return;
    if (o.hat === "hair") {
      let [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
      for (let i = 1; i < 6; i++) arc.push([x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6 + (i % 2 ? 4 * u : 0)]);
    }
    let col = o.hat === "cap" ? o.cap : o.hair;
    if (p.shadedFill(arc, col, mul(col, SH_FELT), light, H2.a, 0.35), p.poly(arc, null, ow), o.hat === "hair") {
      let s = side ? -1 : facing || 1;
      p.stroke([[cx + s * 10 * u, cut2 - 30 * u], [cx + s * 2 * u, cut2 - 12 * u]], 1.2 * u);
    }
    if (o.hat === "cap") {
      let deg = a * 180 / Math.PI;
      if (side) p.poly(R([[cx + 40 * u, cut2 - 2 * u], [cx + 74 * u, cut2 + 4 * u], [cx + 40 * u, cut2 + 6 * u]]), shade(col, 0.8), ow);
      else {
        let s = facing || (rnd2(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut2 + 1.5 * u]])[0];
        p.ell(px, py, 38 * u, 0.1 * HH, shade(col, 0.8), 0.7 * ow, 0, 180, deg);
      }
    }
  } else if (o.hat === "tophat") {
    let yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W2, wt = 0.33 * W2, col = "#2e2a36", body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4), p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u)), p.poly(body, null, ow);
    let [bx, by] = R([[cx, yb + 1 * u]])[0];
    p.ell(bx, by, 0.45 * W2, 0.05 * HH, "#1d1b22", ow, 0, 360, a * 180 / Math.PI);
  } else if (o.hat === "bonnet") {
    let [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
    p.arc(bx, by, 0.5 * W2, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM), p.arc(bx, by, 0.5 * W2 + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
    let cy = hc + H2.b * 0.98;
    p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
  }
}, BUILD = {
  adult: { a: 118, torso: 1, legs: 1.25, tw: 0.62, hk: 1.28, nk: -0.05 },
  stout: { a: 118, torso: 1.05, legs: 1.2, tw: 0.8, hk: 1.28, nk: -0.05 },
  kid: { a: 112, torso: 0.78, legs: 0.92, tw: 0.6, hk: 1.28, nk: -0.05 }
};
var footStroke = (p, a, b, w, col) => {
  if (col !== INK) {
    shoe(p, a, b, w, col);
    return;
  }
  let L = Math.hypot(b[0] - a[0], b[1] - a[1]), deg = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
  p.ell((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.15 * w, L / 2 + 0.9 * w, 0.85 * w, col, 3.6, 0, 360, deg > 90 || deg < -90 ? deg + 180 : deg);
}, bodyFront = (p, o, opts) => {
  let {
    phase = 0,
    expr = "neutral",
    mode = "march",
    look = 0,
    blink = !1,
    lift = 60,
    prop = null,
    tilt = 0,
    headTilt = 0,
    wave,
    light = DEF_LIGHT,
    facing = 0,
    seed = 1,
    back = !1
  } = opts, Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink), H2 = headBlob(seed, Bd.a, facing), W2 = 2 * H2.a, HH = 2 * H2.b, u = W2 / 100, Hd = { ...H2, a: H2.a * Bd.hk, b: H2.b * Bd.hk }, NECK = Bd.nk * HH, tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975, bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0, torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob, chin = torsoBot - Bd.torso * HH, hc = chin - NECK - Hd.b * 0.96, crown = hc - Hd.b, hipY = torsoBot - 0.12 * HH, thick = thickAngle(light), ow = 5 * u, legCol = stick(o.pants), armCol = stick(o.jacket), footCol = o.boots, legW = LEG_W * u, footW = 6.4 * u;
  if (p.rot = null, !(back && mode === "sit"))
    if (mode === "sit")
      for (let side of [-1, 1]) {
        let h = [300 + side * 15 * u, hipY], k = [300 + side * 36 * u, hipY + 0.2 * HH], f = [300 + side * 44 * u, sole - 8 * u];
        dressed(o, seed) ? leg(p, o, seed, curve(h, k, f), legW, legCol, u) : p.stroke(curve(h, k, f), legW, legCol), footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
      }
    else if (mode === "chair")
      for (let side of []) {
        let h = [300 + side * 15 * u, hipY], k = [300 + side * 31 * u, hipY + 0.22 * HH], f = [300 + side * 30 * u, sole - 4 * u];
        dressed(o, seed) ? seatLeg(p, o, seed, h, k, f, legW, legCol, u) : (p.stroke([k, f], legW, legCol), p.stroke([h, k], legW * 1.9, legCol), p.ell(k[0], k[1], 1.05 * legW, 0.95 * legW, legCol, 3.4)), footStroke(p, [f[0] - side * 3 * u, f[1]], [f[0] + side * 13 * u, f[1] + 0.5 * u], footW, footCol);
      }
    else if (mode === "fall")
      [
        [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
        [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]]
      ].forEach(([h, k, f], i) => {
        dressed(o, seed) ? leg(p, o, seed, curve(h, k, f), legW, legCol, u) : p.stroke(curve(h, k, f), legW, legCol), footStroke(p, f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u], footW, footCol);
      });
    else if (mode === "float") {
      let s = clamp(wave ?? 1, 0, 1);
      for (let side of [-1, 1]) {
        let h = [300 + side * 15 * u, hipY], f = [300 + side * (17 + 50 * s) * u, sole - 6 * u - 0.12 * HH * s], k = [(h[0] + f[0]) / 2 + side * 3 * u, (h[1] + f[1]) / 2];
        dressed(o, seed) ? leg(p, o, seed, curve(h, k, f), legW, legCol, u) : p.stroke(curve(h, k, f), legW, legCol), footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 11 * u, f[1] - 4 * u], footW, footCol);
      }
    } else if (o.dress)
      for (let side of [-1, 1]) {
        let fx = 300 + side * 12 * u, fy = sole - 4 * u;
        p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol), footStroke(p, [fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u], footW, footCol);
      }
    else {
      let L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
      for (let [side, ph] of [[-1, 0], [1, 0.5]]) {
        let up = Math.max(0, Math.sin(two * (phase + ph))) * L, hx2 = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up, k = [(hx2 + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
        dressed(o, seed) ? leg(p, o, seed, curve([hx2, hipY], k, [fx, fy]), legW, legCol, u) : p.stroke(curve([hx2, hipY], k, [fx, fy]), legW, legCol), footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], footW, footCol);
      }
    }
  dressed(o, seed) && (mode === "march" || mode === "stroll" || mode === "stand" || mode === "press") && hips(p, o, 300, torsoBot - 0.1 * HH, hipY, u);
  let sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1 * Math.sin(two * phase) : 0, A = tilt + sway;
  p.rot = A ? [rad(A), 300, hipY] : null;
  let dress = !!o.dress && mode !== "sit" && mode !== "fall", T = {
    a: Bd.tw / 2 * W2 / 1.06,
    b: 0.5 * (torsoBot - (chin - 0.04 * HH)),
    nTop: 3,
    nBot: 3.4,
    egg: o.build === "stout" ? 0.1 : 0.02,
    asym: 0.04 * facing,
    rot: 0,
    noise: 6e-3,
    seed: seed + 7
  }, tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T), sh = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH], hang = (side, fwd) => {
    let S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u), hx2 = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
    return [S, [ex, S[1] + 0.48 * HH], [hx2, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
  }, sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0, R0 = [300 + 47 * u, torsoBot + 0.12 * HH], R1 = [300 + 64 * u, crown - 0.32 * HH], rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll"), arms = [], faceArm = () => {
    let S = sh(1);
    if (prop === "camSelfie") return [S, [tcx + 1.45 * T.a + 20 * u, S[1] + 0.02 * HH], [300 + Hd.a + 36 * u, hc + 0.2 * Hd.b]];
    let r = Math.PI * 2 * phase;
    return [S, [tcx + 1.5 * T.a + 12 * u, S[1] + 0.18 * HH], [300 + Hd.a * 0.74 + 3 * u * Math.cos(r), hc + 0.42 * Hd.b + 5 * u * Math.sin(r)]];
  }, earArm = () => {
    let S = sh(1);
    return [S, [tcx + 1.5 * T.a + 8 * u, S[1] + 0.12 * HH], [300 + Hd.a * 0.98 + 7 * u, hc + 0.22 * Hd.b]];
  };
  if (mode === "chair") for (let side of [-1, 1]) arms.push(side === 1 && typeof prop == "string" && CHEST.includes(prop) ? { pts: [sh(1), [tcx + 1.12 * T.a + (prop === "phoneChest" ? 9 : 6) * u, sh(1)[1] + (prop === "phoneChest" ? 0.58 : 0.36) * HH], [tcx + (prop === "phoneChest" ? 15 * u : 0.3 * T.a), sh(1)[1] + (prop === "phoneChest" ? 0.38 : 0.3) * HH]], front: !0 } : side === 1 && prop === "phoneEar" ? { pts: earArm(), front: !1 } : { pts: [sh(side), [tcx + side * (1.12 * T.a + 5 * u), sh(side)[1] + 0.42 * HH], [tcx + side * 0.5 * T.a, torsoBot - 0.31 * HH]], front: !0 });
  else if (mode === "sit") for (let side of [-1, 1]) arms.push(back && wave !== void 0 && side === 1 ? { pts: [sh(1), [tcx + 1.1 * T.a + 10 * u, sh(1)[1] - 0.22 * HH], [tcx + 1.18 * T.a + 22 * u, sh(1)[1] - 0.6 * HH]], front: !1 } : side === opts.reach ? { pts: [sh(side), [tcx + side * (1.25 * T.a + 12 * u), sh(side)[1] + 0.34 * HH], [tcx + side * (1.2 * T.a + 34 * u), torsoBot - 0.18 * HH]], front: !0 } : { pts: [sh(side), [tcx + side * (1.1 * T.a + 6 * u), sh(side)[1] + 0.4 * HH], [tcx + side * (1.2 * T.a + 10 * u), torsoBot + 0.04 * HH]], front: !1 });
  else if (mode === "fall") for (let side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: !1 });
  else if (mode === "float") {
    let s = clamp(wave ?? 1, 0, 1), w = 9 * u * Math.sin(two * phase);
    for (let side of [-1, 1]) {
      let S = sh(side);
      arms.push({ pts: [S, [tcx + side * (1.05 * T.a + (7 + 27 * s) * u), S[1] + (0.42 - 0.38 * s) * HH], [tcx + side * (1.05 * T.a + (8 + 64 * s) * u), S[1] + (0.92 - 0.92 * s) * HH + w * s]], front: !1 });
    }
  } else if (mode === "press") {
    let k = 0.5 - 0.5 * Math.cos(two * phase);
    for (let side of [-1, 1]) {
      let S = sh(side);
      arms.push({ pts: [S, [tcx + side * (1.05 * T.a + 34 * u), S[1] + (0.02 + 0.2 * k) * HH], [tcx + side * (1.05 * T.a + (66 - 8 * k) * u), S[1] + (0.12 + 0.5 * k) * HH]], front: !1 });
    }
  } else if (arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: !1 }), rifle) {
    let G = lerp2(R0, R1, 0.1);
    arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: !1 });
  } else if (prop === "lemonCheek" || prop === "camSelfie")
    arms.push({ pts: faceArm(), front: !1 });
  else if (wave !== void 0) {
    let S = sh(1);
    arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: !1 });
  } else if (prop === "phoneEar")
    arms.push({ pts: earArm(), front: !1 });
  else if (prop === "phoneChest" || prop === "hold" || prop === "ball" || prop === "photos" || prop === "mug" || prop === "torch" || prop === "cash" || prop === "pad" || prop === "parcel" || prop === "bill" || prop === "ccard" || prop === "wallet" || prop === "terminal" || prop === "terminalOk" || prop === "piggy" || prop === "bente" || prop === "fishball" || prop === "envelope" || prop === "bbq" || prop === "bareStick" || prop === "finger" || prop === "ice" || prop === "beam" || prop === "pillow") {
    let S = sh(1);
    arms.push({ pts: [S, [tcx + 1.12 * T.a + 8 * u, S[1] + 0.42 * HH], [tcx + 0.34 * T.a, S[1] + (prop === "ball" ? 0.5 : prop === "photos" ? 0.26 : 0.34) * HH]], front: !0 });
  } else if (prop === "icecream") {
    let S = sh(1);
    arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: !0 });
  } else if (Array.isArray(prop) && prop[0] === "hammer") {
    let S = sh(1), k = clamp(prop[1], 0, 1), S0 = sh(-1), PT = [PF[0], PF[1] - 34 * u];
    arms.length = 0, arms.push({ pts: [S0, [tcx - 1.12 * T.a - 8 * u, S0[1] + 0.36 * HH], [PF[0] - 3 * u, PF[1] - 15 * u]], front: !0 });
    let H0 = [tcx + 1.2 * T.a + 20 * u, S[1] - 0.2 * HH], H1 = [PT[0] + 50 * u, PT[1] - 12 * u];
    arms.push({ pts: [S, lerp2([tcx + 1.3 * T.a + 16 * u, S[1] + 0.2 * HH], [tcx + 1.15 * T.a + 16 * u, S[1] + 0.2 * HH], k), lerp2(H0, H1, k)], front: !0 });
  } else arms.push({ pts: hang(1, sw), front: !1 });
  let BABYC = Array.isArray(prop) && prop[0] === "baby" && !back && (mode === "stand" || mode === "stroll") ? prop[1] : null;
  if (BABYC && (arms.length = 0), o.cast && !back && arms.length) {
    let S = sh(-1);
    arms[0] = { pts: [S, [tcx - 1.12 * T.a - 6 * u, S[1] + 0.4 * HH], [tcx - 0.05 * T.a, S[1] + 0.38 * HH]], front: !0 };
  }
  let CASTA = o.cast && !back && arms.length ? arms[0] : null;
  if (prop === "finger") {
    let fa = arms.filter((a) => a.front).pop();
    fa && (fa.pts = [sh(1), [tcx + 1.3 * T.a + 12 * u, sh(1)[1] + 0.42 * HH], [tcx + 1.5 * T.a + 14 * u, sh(1)[1] + 0 * HH]]);
  }
  let SCR = Array.isArray(prop) && prop[0] === "scratch" ? prop[1] : null;
  if (SCR !== null) {
    let Sa = sh(-1), Sb = sh(1), q = Math.max(0, SCR), up = SCR === -1 ? 0.2 : 0;
    arms.length = 0, arms.push({ pts: [Sa, [tcx - 1.14 * T.a - 8 * u, Sa[1] + 0.47 * HH], [tcx + 0.62 * T.a, Sa[1] + 0.4 * HH]], front: !0 }), arms.push({ pts: [Sb, [tcx + 1.3 * T.a + 12 * u, Sb[1] + 0.42 * HH], SCR === -3 ? [tcx + 0.8 * T.a, Sb[1] + 0.56 * HH] : [tcx - 0.1 * T.a + (q - 0.5) * 17 * u, Sb[1] + (0.36 - up) * HH - (q - 0.5) * 2 * u]], front: !0 });
  }
  let PCARRY = typeof prop == "string" && CHEST.includes(prop) ? arms.filter((a) => a.front).pop() ?? null : null, drawArm = (a) => {
    if (dressed(o, seed) ? arm(p, o, seed, curve(a.pts[0], a.pts[1], a.pts[2]), ARM_W * u, armCol, skin, u, "full") : p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), ARM_W * u, armCol), a !== PCARRY && !(Array.isArray(prop) && prop[0] === "hammer") && hand(p, a.pts[2][0], a.pts[2][1], HAND_R * u, skin), a === CASTA) {
      let E = a.pts[1], Hh = a.pts[2], C = [E[0] + 0.08 * (Hh[0] - E[0]), E[1] + 0.08 * (Hh[1] - E[1])], Hc = [Hh[0] - 0.14 * (Hh[0] - E[0]), Hh[1] - 0.14 * (Hh[1] - E[1])];
      p.band([[tcx + 0.42 * T.a, chin + 0.02 * HH], [E[0] + 2 * u, E[1] - 6 * u]], "#5a86c8", 5 * u, 1.4 * u, "round"), tube(p, [C, Hc], 15 * u, "#f6f3ec");
      for (let k of [0.3, 0.55, 0.8]) {
        let q = [C[0] + k * (Hc[0] - C[0]), C[1] + k * (Hc[1] - C[1])];
        p.stroke([[q[0] - 2 * u, q[1] - 6 * u], [q[0] + 2 * u, q[1] + 6 * u]], 1 * u, "#cfc8bc");
      }
      hand(p, Hh[0], Hh[1], 5.2 * u, skin);
    }
  };
  if (o.long && !back) {
    let ah = A + headTilt, [qx, qy] = rotAbout([300, chin], rad(A), [300, hipY]), keepRot = p.rot;
    p.rot = ah ? [rad(ah), 300, chin, qx - 300, qy - chin] : null, hairBack(p, o, Hd, 300, hc, light, thick, ow, !1), p.rot = keepRot;
  }
  if (rifle && (p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round"), p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round")), o.sword && mode !== "sit") {
    let s0 = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
    p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
  }
  for (let a of arms) a.front || drawArm(a);
  {
    let nk = rotAbout([300, hc + 0.8 * Hd.b], rad(headTilt), [300, chin]);
    tube(p, [[300, chin + 0.12 * HH], nk], 7 * u, skin);
  }
  if (dress && isRobe(o)) {
    let box = { x: tcx, a: T.a, chin, bot: torsoBot, HH, u, fx: tcx, light, skin, back, seed, ow }, rs = mode === "chair" ? torsoBot + 0.14 * HH : sole;
    eraRobe(p, o, box, rs, !1);
    for (let a of arms) a.front || drawArm(a);
    eraRobe(p, o, box, rs, !0);
  } else if (dress) {
    let D = { a: 0.5 * W2 * 0.98, b: 0.5 * (sole - 0.35 * HH - (chin - 0.2 * HH)), nTop: 2, nBot: 3, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 6e-3, seed: seed + 9 }, dp = blobPts(300, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, o.dress, mul(o.dress, SH_CLOTH), light), p.inkRing(dp, ow, thick);
    let Sw = { a: 0.37 * W2, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 6e-3, seed: seed + 8 }, sp = blobPts(300, chin + 0.12 * HH, Sw);
    p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light), p.inkRing(sp, ow * 0.9, thick);
  } else if (!torsoFront(p, o, { x: tcx, a: T.a, chin, bot: torsoBot, HH, u, fx: tcx + 2 * u * facing, light, skin, back, seed, ow, seat: mode === "chair" })) {
    if (p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light), p.clip(tp, () => {
      if (o.belt) {
        for (let s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt, 5.5 * u, 1.8 * u);
        let xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
        p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
      }
      o.sash && p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
      let formal = !back && !o.modern && !o.belt && !o.sash && !o.long && o.build !== "kid" && !["#e8a83a", "#c8453d"].includes(o.jacket), fx = tcx + 2 * u * facing, dk = shade(o.jacket, 0.72), lt2 = mix(o.jacket, "#ffffff", 0.16);
      if (!back && o.modern) {
        let y0 = chin - 0.06 * HH, lw = 1.6 * u, col = mix(o.jacket, "#ffffff", 0.28);
        if (o.modern === "suit") {
          let ye = torsoBot - 0.24 * HH;
          p.poly([[fx - 0.42 * T.a, y0], [fx + 0.42 * T.a, y0], [fx, ye]], "#fff6e6", lw), p.poly([[fx - 5 * u, chin + 0.02 * HH], [fx + 5 * u, chin + 0.02 * HH], [fx + 7 * u, ye - 0.2 * HH], [fx, ye - 0.08 * HH], [fx - 7 * u, ye - 0.2 * HH]], o.tie ?? "#d6232a", lw);
          for (let s of [-1, 1]) p.poly([[fx + s * 0.4 * T.a, y0], [fx + s * 0.78 * T.a, chin + 0.14 * HH], [fx + s * 0.6 * T.a, chin + 0.24 * HH], [fx, ye + 0.02 * HH]], lt2, lw);
          p.stroke([[fx, ye], [fx + u, torsoBot + 4]], 1.8 * u, INK), p.poly([[fx + 0.3 * T.a, chin + 0.42 * HH], [fx + 0.8 * T.a, chin + 0.42 * HH], [fx + 0.8 * T.a, chin + 0.68 * HH], [fx + 0.3 * T.a, chin + 0.68 * HH]], "#fbf8ee", lw), p.dot(fx + 0.55 * T.a, chin + 0.51 * HH, 3.4 * u, "#c98f62"), p.stroke([[fx + 0.4 * T.a, chin + 0.61 * HH], [fx + 0.7 * T.a, chin + 0.61 * HH]], 1.6 * u, INK);
        } else if (o.modern === "polo") {
          p.poly([[fx - 4 * u, chin + 0.05 * HH], [fx + 4 * u, chin + 0.05 * HH], [fx + 4 * u, chin + 0.4 * HH], [fx - 4 * u, chin + 0.4 * HH]], col, 1.2 * u);
          for (let s of [-1, 1]) p.poly([[fx, y0], [fx + s * 0.52 * T.a, y0], [fx + s * 0.5 * T.a, chin + 0.14 * HH], [fx + s * 1 * u, chin + 0.1 * HH]], col, lw);
          for (let i = 0; i < 2; i++) p.dot(fx, chin + (0.2 + i * 0.12) * HH, 1.8 * u, INK);
          p.stroke([[tcx - T.a, torsoBot - 0.07 * HH], [tcx + T.a, torsoBot - 0.07 * HH]], 4 * u, dk);
        } else
          p.ell(fx, chin - 0.02 * HH, 0.5 * T.a, 0.15 * HH, o.skin ?? SKIN, lw), p.stroke([[tcx - T.a, torsoBot - 0.1 * HH], [tcx + T.a, torsoBot - 0.1 * HH]], 1.6 * u, dk);
      }
      if (formal) {
        let vest = ["#7a2f3c", "#b8893e", "#4f6a52", "#5a4a7a", "#8a5a3c"][Math.floor(rnd2(seed, 41) * 5)], tie = ["#b8323a", "#26304f", "#d09a3a", "#3f7a78"][Math.floor(rnd2(seed, 43) * 4)], y0 = chin - 0.06 * HH, yv = chin + 0.3 * HH, ye = torsoBot - 0.2 * HH, w = 0.44 * T.a, lw = 1.5 * u;
        p.poly([[fx - w, y0], [fx + w, y0], [fx + 0.36 * T.a, yv], [fx, ye], [fx - 0.36 * T.a, yv]], vest, lw), p.poly([[fx - 0.34 * T.a, y0], [fx + 0.34 * T.a, y0], [fx, yv + 0.04 * HH]], "#fff6e6", lw);
        for (let s of [-1, 1])
          p.poly([[fx + s * 0.42 * T.a, y0], [fx + s * 0.74 * T.a, chin + 0.12 * HH], [fx + s * 0.62 * T.a, chin + 0.2 * HH], [fx + s * 0.7 * T.a, chin + 0.25 * HH], [fx, ye + 0.01 * HH], [fx + s * 0.3 * T.a, yv]], lt2, lw), p.poly([[fx + s * 0.4 * T.a, torsoBot - 0.2 * HH], [fx + s * 0.84 * T.a, torsoBot - 0.23 * HH], [fx + s * 0.84 * T.a, torsoBot - 0.16 * HH], [fx + s * 0.4 * T.a, torsoBot - 0.13 * HH]], dk, 1.2 * u);
        for (let i = 0; i < 2; i++) p.dot(fx, yv + (0.1 + i * 0.11) * HH, 2.3 * u, "#f0c45a");
        if (p.arc(fx + 0.2 * T.a, yv + 0.1 * HH, 0.2 * T.a, 0.07 * HH, 0, 180, 1.4 * u, "#f0c45a"), rnd2(seed, 45) < 0.6) {
          for (let s of [-1, 1]) p.poly([[fx, chin + 0.05 * HH], [fx + s * 12 * u, chin - 0.01 * HH], [fx + s * 12 * u, chin + 0.11 * HH]], tie, 1.5 * u);
          p.dot(fx, chin + 0.05 * HH, 3 * u, shade(tie, 0.7));
        } else p.poly([[fx - 5 * u, chin], [fx + 5 * u, chin], [fx + 6 * u, yv - 0.04 * HH], [fx, yv + 0.04 * HH], [fx - 6 * u, yv - 0.04 * HH]], tie, 1.5 * u);
        p.poly([[fx + 0.5 * T.a, chin + 0.3 * HH], [fx + 0.78 * T.a, chin + 0.27 * HH], [fx + 0.72 * T.a, chin + 0.19 * HH], [fx + 0.6 * T.a, chin + 0.22 * HH]], "#f7ead0", 1.2 * u), p.stroke([[fx, ye], [fx + 1 * u, torsoBot + 4]], 1.8 * u, INK), p.stroke([[tcx - T.a, torsoBot - 0.06 * HH], [tcx + T.a, torsoBot - 0.06 * HH]], 1.1 * u, dk);
      }
      for (let i = 0; i < (back || formal || o.modern ? 0 : 4); i++) {
        let y = chin + 0.12 * HH + i * 0.2 * HH;
        o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH || (p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK), p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7)));
      }
    }), o.sash) {
      let s = facing || 1;
      p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], o.sash, 1.6 * u);
    }
    p.inkRing(tp, ow, thick);
  }
  if (BABYC) {
    let s1 = sh(1)[1], by = s1 + 0.37 * HH, rx = 1.15 * T.a + 12 * u, ry = 0.15 * HH, bx = tcx + 0.1 * T.a, hr = 0.1 * HH, E1 = [bx - rx + 2 * u, by + 0.05 * HH], H1 = [bx + 0.62 * rx, by + 0.085 * HH], H22 = [bx + 0.2 * rx, by - 0.035 * HH];
    dressed(o, seed) ? arm(p, o, seed, curve(sh(-1), [tcx - 1.15 * T.a - 4 * u, s1 + 0.22 * HH], E1), ARM_W * u, armCol, skin, u, "upper") : p.stroke(curve(sh(-1), [tcx - 1.15 * T.a - 4 * u, s1 + 0.22 * HH], E1), ARM_W * u, armCol), p.ell(bx, by, rx, ry, BABYC, 2.6 * u), p.stroke(curve([bx - 0.2 * rx, by - 0.9 * ry], [bx + 0.15 * rx, by - 0.1 * ry], [bx + 0.05 * rx, by + 0.85 * ry]), 1.6 * u, shade(BABYC, 0.78));
    let hx2 = bx - rx + 0.9 * hr, hy = by - 0.045 * HH;
    p.ell(hx2, hy, 1.3 * hr, 1.22 * hr, BABYC, 2.4 * u), p.ell(hx2 + 0.12 * hr, hy + 0.05 * hr, hr, 0.95 * hr, "#f2c9a2", 2 * u);
    for (let s of [-1, 1]) p.arc(hx2 + 0.12 * hr + s * 0.36 * hr, hy, 0.17 * hr, 0.1 * hr, 20, 160, 1.4 * u, INK);
    p.dot(hx2 + 0.12 * hr, hy + 0.42 * hr, 1.3 * u, "#c86a6a"), dressed(o, seed) ? arm(p, o, seed, curve(E1, [bx - 0.05 * rx, by + ry + 0.035 * HH], H1), ARM_W * u, armCol, skin, u, "fore") : p.stroke(curve(E1, [bx - 0.05 * rx, by + ry + 0.035 * HH], H1), ARM_W * u, armCol), hand(p, H1[0], H1[1] - 3 * u, HAND_R * u, skin), dressed(o, seed) ? arm(p, o, seed, curve(sh(1), [tcx + 1.18 * T.a + 8 * u, s1 + 0.27 * HH], H22), ARM_W * u, armCol, skin, u, "full") : p.stroke(curve(sh(1), [tcx + 1.18 * T.a + 8 * u, s1 + 0.27 * HH], H22), ARM_W * u, armCol), hand(p, H22[0], H22[1], HAND_R * u, skin);
  }
  for (let a of arms) if (a.front) {
    drawArm(a);
    let [hx2, hy] = a.pts[2];
    if (PCARRY && a !== PCARRY) continue;
    if (prop === "phoneChest") {
      let TL2 = rad(-10), HS = 0.76, q = (a2, b) => [hx2 + (a2 * Math.cos(TL2) - b * Math.sin(TL2)) * u * HS, hy + (a2 * Math.sin(TL2) + b * Math.cos(TL2)) * u * HS], Q = (L) => L.map(([a2, b]) => q(a2, b));
      p.poly(Q(rrect(-21, -42, 5, 9, 4)), "#3c4466", 2 * u), p.poly(Q(rrect(-19, -40, 3, 7, 3)), "#46507a", 0), p.poly(Q(rrect(-18.5, -39.5, -8.5, -27, 3)), "#2a3048", 1.2 * u);
      for (let [a2, b] of [[-15, -36], [-15, -30.4]]) {
        let e = q(a2, b);
        p.ell(e[0], e[1], 1.8 * u, 1.8 * u, "#10131c", 1 * u);
      }
      {
        let e = q(-10.8, -36);
        p.dot(e[0], e[1], 1 * u, "#f4f0c8");
      }
      p.stroke(Q([[-17, -43], [1, -43]]), 1.4 * u, "#cfe8ff"), hand(p, hx2, hy, HAND_R * u, skin);
    } else if (prop === "hold")
      grip(p, hx2, hy, HAND_R * u, skin);
    else if (prop === "mug")
      p.arc(hx2 + 23 * u, hy - 15 * u, 8 * u, 9 * u, -90, 90, 3.2 * u, INK), p.poly([[hx2 - 6 * u, hy - 32 * u], [hx2 + 22 * u, hy - 32 * u], [hx2 + 20 * u, hy + 2 * u], [hx2 - 4 * u, hy + 2 * u]], "#fbf8ee", 2.2 * u), p.ell(hx2 + 8 * u, hy - 32 * u, 14 * u, 4 * u, "#6a3a20", 1.6 * u), grip(p, hx2 - 3 * u, hy - 12 * u, HAND_R * u, skin);
    else if (prop === "cash") {
      for (let k = 0; k < 3; k++) {
        let a2 = -0.5 + 0.35 * k, cx = hx2 + 2 * u + 6 * u * k, cy = hy - 16 * u, w = 20 * u, h = 10 * u, c = Math.cos(a2), s = Math.sin(a2), pt = (x, y) => [cx + x * c - y * s, cy + x * s + y * c];
        p.poly([pt(-w, -h), pt(w, -h), pt(w, h), pt(-w, h)], "#9ad08a", 2 * u), p.ell(cx, cy, 5 * u, 5 * u, "#5aa05a", 1.2 * u);
      }
      grip(p, hx2 - 2 * u, hy - 4 * u, HAND_R * u, skin);
    } else if (prop === "pad") {
      p.poly([[hx2 - 16 * u, hy - 38 * u], [hx2 + 18 * u, hy - 38 * u], [hx2 + 18 * u, hy + 4 * u], [hx2 - 16 * u, hy + 4 * u]], "#fbf8ee", 2.2 * u), p.poly([[hx2 - 16 * u, hy - 38 * u], [hx2 + 18 * u, hy - 38 * u], [hx2 + 18 * u, hy - 31 * u], [hx2 - 16 * u, hy - 31 * u]], "#d6402f", 1.6 * u);
      for (let k = 0; k < 4; k++) p.stroke([[hx2 - 11 * u, hy - 24 * u + k * 7 * u], [hx2 + 13 * u, hy - 24 * u + k * 7 * u]], 1.2 * u, "#9ab0c8");
      p.stroke([[hx2 + 22 * u, hy - 44 * u], [hx2 + 22 * u, hy - 8 * u]], 4 * u, "#2a4ad0"), grip(p, hx2 - 4 * u, hy - 2 * u, HAND_R * u, skin);
    } else if (prop === "parcel")
      p.poly([[hx2 - 26 * u, hy - 30 * u], [hx2 + 24 * u, hy - 30 * u], [hx2 + 24 * u, hy + 8 * u], [hx2 - 26 * u, hy + 8 * u]], "#c8925a", 2.4 * u), p.poly([[hx2 - 26 * u, hy - 30 * u], [hx2 - 18 * u, hy - 38 * u], [hx2 + 32 * u, hy - 38 * u], [hx2 + 24 * u, hy - 30 * u]], "#dcaa72", 2 * u), p.stroke([[hx2 - 1 * u, hy - 30 * u], [hx2 - 1 * u, hy + 8 * u]], 4 * u, "#e8d8a8"), p.poly([[hx2 + 6 * u, hy - 22 * u], [hx2 + 20 * u, hy - 22 * u], [hx2 + 20 * u, hy - 12 * u], [hx2 + 6 * u, hy - 12 * u]], "#fbf8ee", 1 * u), grip(p, hx2 - 24 * u, hy - 6 * u, HAND_R * u, skin);
    else if (prop === "bill") {
      p.poly([[hx2 - 15 * u, hy - 10 * u], [hx2 + 17 * u, hy - 10 * u], [hx2 + 19 * u, hy + 62 * u], [hx2 - 13 * u, hy + 62 * u]], "#fbf8ee", 2 * u);
      for (let k = 0; k < 8; k++) p.stroke([[hx2 - 9 * u, hy - 1 * u + k * 7 * u], [hx2 + (k % 3 === 2 ? 4 : 12) * u, hy - 1 * u + k * 7 * u]], 1.3 * u, "#9ab0c8");
      p.stroke([[hx2 - 9 * u, hy + 56 * u], [hx2 + 13 * u, hy + 56 * u]], 2.4 * u, "#d6232a"), grip(p, hx2, hy - 8 * u, HAND_R * u, skin);
    } else if (prop === "ccard")
      p.poly([[hx2 - 22 * u, hy - 40 * u], [hx2 + 20 * u, hy - 46 * u], [hx2 + 24 * u, hy - 18 * u], [hx2 - 18 * u, hy - 12 * u]], "#2a4ad0", 2.2 * u), p.poly([[hx2 - 12 * u, hy - 34 * u], [hx2 - 2 * u, hy - 35.5 * u], [hx2 - 1 * u, hy - 28 * u], [hx2 - 11 * u, hy - 26.5 * u]], "#e8c050", 1.2 * u), p.stroke([[hx2 - 16 * u, hy - 19 * u], [hx2 + 16 * u, hy - 24 * u]], 1.6 * u, "#9ab8f0"), grip(p, hx2 - 1 * u, hy - 8 * u, HAND_R * u, skin);
    else if (prop === "wallet")
      p.poly([[hx2 - 10 * u, hy - 30 * u], [hx2 + 12 * u, hy - 34 * u], [hx2 + 14 * u, hy - 20 * u], [hx2 - 8 * u, hy - 18 * u]], "#9ad08a", 1.6 * u), p.poly([[hx2 - 24 * u, hy - 22 * u], [hx2 + 26 * u, hy - 22 * u], [hx2 + 26 * u, hy + 6 * u], [hx2 - 24 * u, hy + 6 * u]], "#7a4a2a", 2.4 * u), p.stroke([[hx2 + 1 * u, hy - 22 * u], [hx2 + 1 * u, hy + 6 * u]], 1.8 * u, "#4a2a18"), grip(p, hx2 - 2 * u, hy - 2 * u, HAND_R * u, skin);
    else if (prop === "terminal") {
      p.poly([[hx2 - 10 * u, hy - 60 * u], [hx2 + 10 * u, hy - 60 * u], [hx2 + 10 * u, hy - 44 * u], [hx2 - 10 * u, hy - 44 * u]], "#2a4ad0", 1.6 * u), p.poly([[hx2 - 17 * u, hy - 46 * u], [hx2 + 17 * u, hy - 46 * u], [hx2 + 19 * u, hy + 8 * u], [hx2 - 19 * u, hy + 8 * u]], "#4a4f5a", 2.4 * u), p.poly([[hx2 - 12 * u, hy - 40 * u], [hx2 + 12 * u, hy - 40 * u], [hx2 + 12 * u, hy - 26 * u], [hx2 - 12 * u, hy - 26 * u]], "#bfe8b0", 1.4 * u), p.stroke([[hx2 - 6 * u, hy - 36 * u], [hx2 + 6 * u, hy - 30 * u]], 2 * u, "#d6232a"), p.stroke([[hx2 + 6 * u, hy - 36 * u], [hx2 - 6 * u, hy - 30 * u]], 2 * u, "#d6232a");
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) p.dot(hx2 - 8 * u + i * 8 * u, hy - 18 * u + j * 7 * u, 2.2 * u, "#d8dce4");
      grip(p, hx2 - 2 * u, hy + 2 * u, HAND_R * u, skin);
    } else if (prop === "terminalOk") {
      p.poly([[hx2 - 10 * u, hy - 60 * u], [hx2 + 10 * u, hy - 60 * u], [hx2 + 10 * u, hy - 44 * u], [hx2 - 10 * u, hy - 44 * u]], "#2a4ad0", 1.6 * u), p.poly([[hx2 - 17 * u, hy - 46 * u], [hx2 + 17 * u, hy - 46 * u], [hx2 + 19 * u, hy + 8 * u], [hx2 - 19 * u, hy + 8 * u]], "#4a4f5a", 2.4 * u), p.poly([[hx2 - 12 * u, hy - 40 * u], [hx2 + 12 * u, hy - 40 * u], [hx2 + 12 * u, hy - 26 * u], [hx2 - 12 * u, hy - 26 * u]], "#bfe8b0", 1.4 * u), p.stroke([[hx2 - 6 * u, hy - 33 * u], [hx2 - 1 * u, hy - 29 * u], [hx2 + 7 * u, hy - 37 * u]], 2.2 * u, "#1f8a3a");
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) p.dot(hx2 - 8 * u + i * 8 * u, hy - 18 * u + j * 7 * u, 2.2 * u, "#d8dce4");
      grip(p, hx2 - 2 * u, hy + 2 * u, HAND_R * u, skin);
    } else if (prop === "piggy")
      p.ell(hx2 + 2 * u, hy - 16 * u, 26 * u, 19 * u, "#f4a0b8", 2.4 * u), p.poly([[hx2 - 12 * u, hy - 33 * u], [hx2 - 4 * u, hy - 44 * u], [hx2 - 2 * u, hy - 32 * u]], "#f4a0b8", 1.8 * u), p.poly([[hx2 + 8 * u, hy - 34 * u], [hx2 + 16 * u, hy - 44 * u], [hx2 + 16 * u, hy - 31 * u]], "#f4a0b8", 1.8 * u), p.ell(hx2 + 26 * u, hy - 14 * u, 6 * u, 7 * u, "#e87a98", 1.6 * u), p.dot(hx2 - 4 * u, hy - 22 * u, 2.4 * u, INK), p.stroke([[hx2 - 2 * u, hy - 34 * u], [hx2 + 10 * u, hy - 34.5 * u]], 2 * u, INK), grip(p, hx2 - 16 * u, hy - 4 * u, HAND_R * u, skin);
    else if (prop === "bente")
      p.poly([[hx2 - 20 * u, hy - 30 * u], [hx2 + 22 * u, hy - 34 * u], [hx2 + 24 * u, hy - 14 * u], [hx2 - 18 * u, hy - 10 * u]], "#f0a050", 2 * u), p.ell(hx2 + 2 * u, hy - 22 * u, 6 * u, 6 * u, "#d87a30", 1.2 * u), grip(p, hx2 - 2 * u, hy - 6 * u, HAND_R * u, skin);
    else if (prop === "fishball") {
      p.stroke([[hx2, hy - 4 * u], [hx2 + 6 * u, hy - 62 * u]], 2.4 * u, "#c8a060");
      for (let k = 0; k < 3; k++) p.dot(hx2 + 2.6 * u + k * 1.4 * u, hy - 30 * u - k * 11 * u, 6.4 * u, "#e0a060");
      grip(p, hx2, hy - 4 * u, HAND_R * u, skin);
    } else if (prop === "ice") {
      p.poly([[hx2 - 20 * u, hy - 8 * u], [hx2 - 14 * u, hy - 30 * u], [hx2 + 16 * u, hy - 32 * u], [hx2 + 24 * u, hy - 8 * u], [hx2 + 14 * u, hy + 8 * u], [hx2 - 12 * u, hy + 8 * u]], "#f4f8fc", 2.4 * u);
      for (let [a2, b] of [[-9, -33], [3, -38], [13, -32]])
        p.poly([[hx2 + (a2 - 7) * u, hy + (b - 5) * u], [hx2 + (a2 + 6) * u, hy + (b - 7) * u], [hx2 + (a2 + 7) * u, hy + (b + 6) * u], [hx2 + (a2 - 6) * u, hy + (b + 7) * u]], "#a8dcf4", 1.8 * u), p.stroke([[hx2 + (a2 - 3) * u, hy + (b - 2) * u], [hx2 + (a2 + 2) * u, hy + (b - 3) * u]], 1.6 * u, "#ffffff");
      p.stroke([[hx2 - 15 * u, hy - 20 * u], [hx2 + 18 * u, hy - 22 * u]], 3 * u, "#e07a7a"), grip(p, hx2 + 2 * u, hy + 1 * u, HAND_R * u, skin);
    } else if (prop === "beam")
      p.poly([[hx2 + 22 * u, hy - 13 * u], [hx2 + 27 * u, hy - 4 * u], [hx2 - 14 * u, hy + 20 * u], [hx2 - 19 * u, hy + 11 * u]], "#d6402f", 2.2 * u), p.poly([[hx2 - 13 * u, hy + 5 * u], [hx2 - 6 * u, hy + 18 * u], [hx2 - 23 * u, hy + 31 * u], [hx2 - 32 * u, hy + 15 * u]], "#3a3f4a", 2.2 * u), p.poly([[hx2 - 23 * u, hy + 31 * u], [hx2 - 32 * u, hy + 15 * u], [hx2 - 35 * u, hy + 18 * u], [hx2 - 27 * u, hy + 33 * u]], "#fff6c8", 1.6 * u), grip(p, hx2 + 6 * u, hy + 1 * u, HAND_R * u, skin);
    else if (prop === "pillow") {
      p.poly([[hx2 - 34 * u, hy - 24 * u], [hx2 - 6 * u, hy - 20 * u], [hx2 + 26 * u, hy - 25 * u], [hx2 + 22 * u, hy - 4 * u], [hx2 + 27 * u, hy + 20 * u], [hx2 - 4 * u, hy + 16 * u], [hx2 - 35 * u, hy + 20 * u], [hx2 - 30 * u, hy - 2 * u]], "#f6f1e6", 2.6 * u);
      for (let q of [-20, -8, 4, 16]) p.stroke([[hx2 + q * u, hy - 19 * u], [hx2 + (q - 1) * u, hy + 14 * u]], 1.6 * u, "#8ab0d8");
      {
        let E = a.pts[1];
        p.stroke([[E[0] - 1 * u, E[1] + 2 * u], [hx2 + 18 * u, hy + 5 * u], [hx2, hy]], ARM_W * u, armCol);
      }
      grip(p, hx2, hy, HAND_R * u, skin);
    } else if (prop === "bareStick")
      p.stroke([[hx2, hy + 6 * u], [hx2 + 8 * u, hy - 74 * u]], 3 * u, "#d8b070"), p.stroke([[hx2 + 3.6 * u, hy - 30 * u], [hx2 + 7.6 * u, hy - 70 * u]], 3 * u, "#8a4a22"), fist(p, hx2, hy - 1 * u, 6.2 * u, skin, 1, rad(6));
    else if (prop === "bbq") {
      p.stroke([[hx2, hy + 6 * u], [hx2 + 8 * u, hy - 74 * u]], 2.6 * u, "#d8b070");
      for (let k = 0; k < 4; k++) {
        let x = hx2 + 2.6 * u + k * 1.3 * u, y = hy - 26 * u - k * 12 * u;
        p.ell(x, y, 9 * u, 6.4 * u, k % 2 ? "#a8461f" : "#8a3416", 2 * u), p.stroke([[x - 4 * u, y - 2 * u], [x + 1 * u, y - 3.4 * u]], 1.4 * u, "#f0a060");
      }
      fist(p, hx2, hy - 1 * u, 6.2 * u, skin, 1, rad(6));
    } else if (prop === "finger")
      p.stroke([[hx2, hy], [hx2 + 0.6 * u, hy - 17 * u]], 4 * u, INK), hand(p, hx2, hy, HAND_R * 1.1 * u, skin);
    else if (prop === "envelope")
      p.poly([[hx2 - 24 * u, hy - 30 * u], [hx2 + 24 * u, hy - 30 * u], [hx2 + 24 * u, hy + 2 * u], [hx2 - 24 * u, hy + 2 * u]], "#fbf8ee", 2.2 * u), p.stroke([[hx2 - 24 * u, hy - 30 * u], [hx2, hy - 12 * u], [hx2 + 24 * u, hy - 30 * u]], 1.6 * u, "#9a9488"), grip(p, hx2 - 2 * u, hy - 4 * u, HAND_R * u, skin);
    else if (prop === "torch")
      p.poly([[hx2 - 7 * u, hy + 10 * u], [hx2 + 3 * u, hy + 10 * u], [hx2 + 5 * u, hy - 32 * u], [hx2 - 5 * u, hy - 32 * u]], "#d6402f", 2 * u), p.poly([[hx2 - 10 * u, hy - 32 * u], [hx2 + 10 * u, hy - 32 * u], [hx2 + 12 * u, hy - 45 * u], [hx2 - 12 * u, hy - 45 * u]], "#3a3f4a", 2 * u), p.ell(hx2, hy - 45 * u, 12 * u, 3.6 * u, "#fff6c8", 1.6 * u), grip(p, hx2 - 1 * u, hy - 8 * u, HAND_R * u, skin);
    else if (prop === "photos") {
      for (let k = 2; k >= 0; k--) p.poly([[hx2 - 20 * u + k * 3 * u, hy - 40 * u - k * 3 * u], [hx2 + 16 * u + k * 3 * u, hy - 40 * u - k * 3 * u], [hx2 + 16 * u + k * 3 * u, hy + 2 * u - k * 3 * u], [hx2 - 20 * u + k * 3 * u, hy + 2 * u - k * 3 * u]], k ? "#d8d4cc" : "#f4f1ea", 2.2 * u);
      hand(p, hx2 - 2 * u, hy, HAND_R * u, skin);
    } else if (prop === "ball")
      p.ell(hx2, hy - 17 * u, 24 * u, 24 * u, "#ffd23f", 2.4 * u), hand(p, hx2 - 14 * u, hy + 2 * u, HAND_R * u, skin), hand(p, hx2 + 14 * u, hy + 2 * u, HAND_R * u, skin);
    else if (prop === "icecream")
      p.poly([[hx2 - 8 * u, hy - 12 * u], [hx2 + 8 * u, hy - 12 * u], [hx2, hy + 7 * u]], "#e0a35a", 1.8 * u), p.ell(hx2, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u), hand(p, hx2, hy, HAND_R * u, skin);
    else if (Array.isArray(prop) && prop[0] === "scratch") {
      let k = prop[1];
      if (a === arms[0])
        for (let [d, e, r] of [[-2, 0, 5.4], [-17, 3, 4.6], [-29, 4, 4]]) {
          let bx = tcx - 0.1 * T.a + d * u, by = sh(1)[1] + 0.415 * HH + e * u;
          p.ell(bx, by, r * u, r * 0.8 * u, "#e2574c", 1.4 * u), p.dot(bx, by - 0.5 * u, 1.3 * u, "#8a1f1c");
        }
      else {
        if (k === -2) {
          p.poly([[hx2 - 21 * u, hy - 8 * u], [hx2 - 12 * u, hy - 19 * u], [hx2 + 14 * u, hy - 19 * u], [hx2 + 22 * u, hy - 8 * u], [hx2 + 17 * u, hy + 10 * u], [hx2 - 17 * u, hy + 10 * u]], "#f4f8fc", 2.4 * u), p.stroke([[hx2 - 16 * u, hy + 4 * u], [hx2 + 16 * u, hy + 4 * u]], 3 * u, "#e07a7a");
          for (let q of [-9, 3, 12]) p.poly([[hx2 + (q - 6) * u, hy - 25 * u], [hx2 + (q + 5) * u, hy - 26 * u], [hx2 + (q + 5) * u, hy - 16 * u], [hx2 + (q - 6) * u, hy - 16 * u]], "#a8dcf4", 1.6 * u);
        }
        if (hand(p, hx2, hy - 2 * u, 6 * u, skin), k >= 0) for (let s of [-1, 1]) p.stroke([[hx2 + s * 15 * u, hy - 13 * u], [hx2 + s * 21 * u, hy - 19 * u]], 2.4 * u, "#ffe07a");
      }
    } else if (Array.isArray(prop) && prop[0] === "hammer") {
      let k = clamp(prop[1], 0, 1), PT = [PF[0], PF[1] - 34 * u];
      if (a === arms[0])
        p.poly([[PF[0] - 4 * u, PT[1]], [PF[0] + 4 * u, PT[1]], [PF[0] + 3.4 * u, PF[1] + 5 * u], [PF[0] - 3.4 * u, PF[1] + 5 * u]], "#6a7078", 2 * u), fist(p, hx2 + 2 * u, hy, 6.4 * u, skin, -1);
      else {
        let ang = rad(18 - 108 * Math.pow(k, 1.4)), Rh = (pts) => rotPts(pts, ang, hx2, hy);
        if (k > 0.97) for (let q of [-160, -128, -52, -20]) {
          let c = Math.cos(rad(q)), s = Math.sin(rad(q));
          p.stroke([[PT[0] + c * 17 * u, PT[1] + s * 9 * u], [PT[0] + c * 29 * u, PT[1] + s * 18 * u]], 2.4 * u, "#ffe07a");
        }
        p.band(Rh([[hx2, hy + 12 * u], [hx2, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round"), p.poly(Rh([[hx2 - 12 * u, hy - 58 * u], [hx2 + 18 * u, hy - 58 * u], [hx2 + 18 * u, hy - 42 * u], [hx2 - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u), fist(p, hx2, hy, 6.4 * u, skin, 1, ang);
      }
    }
  }
  if (prop === "shako") {
    let [hx2, hy] = arms[0].pts[2];
    p.poly([[hx2 - 14 * u, hy + 3 * u], [hx2 + 14 * u, hy + 3 * u], [hx2 + 16 * u, hy + 30 * u], [hx2 - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u), p.ell(hx2, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u), hand(p, hx2, hy, HAND_R * u, skin);
  }
  if (prop === "cuff") {
    let [hx2, hy] = arms[0].pts[2];
    p.ell(hx2, hy - 7 * u, 10 * u, 5 * u, "#c9ccd2", 2.2 * u);
    for (let k = 1; k <= 3; k++) p.ell(hx2 + 2 * u * k, hy + (2 + 7 * k) * u, 3 * u, 4 * u, "#9aa0a8", 1.4 * u);
    p.ell(hx2 + 9 * u, hy + 38 * u, 11 * u, 12 * u, null, 4.2 * u);
  }
  let Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
  if (p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null, ears(p, o, Hd, 300, hc), back && eraBack(p, o, Hd, 300, hc, light)) {
    p.rot = null;
    return;
  }
  if (back) {
    let hair = o.hair ?? "#2a1d18", hp2 = blobPts(300, hc, Hd), bald = o.hat === null || !o.hair && o.hat !== "hair" && o.hat !== "cap";
    if (o.long && o.hair && o.hat === "hair") hairBehind(p, o, Hd, 300, hc, light, !1, !0);
    else if (o.long && o.hair) hairBack(p, o, Hd, 300, hc, light, thick, ow, !1);
    else if (o.hat === "hair" && o.hair) hairBackView(p, o, Hd, hp2, 300, hc, light);
    else if (p.shadedFill(hp2, bald ? skin : hair, mul(bald ? skin : hair, bald ? SH_SKIN : SH_FELT), light, Hd.a), p.inkRing(hp2, ow, thick), bald || p.clip(hp2, () => p.ell(300, hc + 0.92 * Hd.b, 0.5 * Hd.a, 0.24 * Hd.b, skin, 0)), o.hat === "cap") {
      let cut2 = hc - 0.38 * Hd.b;
      p.clip(hp2, () => p.poly([[300 - 2 * Hd.a, hc - 2 * Hd.b], [300 + 2 * Hd.a, hc - 2 * Hd.b], [300 + 2 * Hd.a, cut2], [300 - 2 * Hd.a, cut2]], o.cap ?? hair, ow)), p.inkRing(hp2, ow, thick);
    }
    p.rot = null;
    return;
  }
  hatBehind(p, o, Hd, 300, hc, light, thick, ow, !1);
  let hp = blobPts(300, hc, Hd);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, Hd.a), p.inkRing(hp, ow, thick);
  let brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  if (BAGS = !!o.bags, MO = o.mo, SHADES = !!o.shades, DOWN = prop === "phoneChest", UPE = expr === "lookup", faceFront(p, 300, hc, 2 * Hd.a, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout"), hatOn(p, o, hp, Hd, 300, hc, light, seed, facing, !1), o.crown) {
    let y1 = hc - 0.62 * Hd.b, y0 = hc - 1.05 * Hd.b, w = 0.74 * Hd.a;
    p.poly([[300 - w, y1], [300 - w * 1.12, y0 - 14 * u], [300 - 0.5 * w, y0 + 8 * u], [300, y0 - 22 * u], [300 + 0.5 * w, y0 + 8 * u], [300 + w * 1.12, y0 - 14 * u], [300 + w, y1]], "#f0c040", 2.6 * u), p.stroke([[300 - w * 0.98, y1 - 6 * u], [300 + w * 0.98, y1 - 6 * u]], 2 * u, "#b8801c");
    for (let q of [-0.5, 0, 0.5]) p.dot(300 + q * w, y1 - 13 * u, 3.4 * u, q ? "#3f7fc0" : "#d6232a");
  }
  if (p.rot = null, prop === "phoneEar") {
    let a = earArm(), hx2 = a[2][0], hy = a[2][1];
    dressed(o, seed) ? arm(p, o, seed, curve(a[0], a[1], a[2]), ARM_W * u, armCol, skin, u, "full") : p.stroke(curve(a[0], a[1], a[2]), ARM_W * u, armCol), p.poly([[hx2 - 8 * u, hy - 24 * u], [hx2 + 8 * u, hy - 24 * u], [hx2 + 8 * u, hy + 8 * u], [hx2 - 8 * u, hy + 8 * u]], "#1b1b20", 2.2 * u), hand(p, hx2, hy + 2 * u, HAND_R * u, skin);
  }
  if ((prop === "lemonCheek" || prop === "camSelfie") && mode !== "chair" && mode !== "sit" && mode !== "fall") {
    let a = faceArm(), hx2 = a[2][0], hy = a[2][1];
    dressed(o, seed) ? arm(p, o, seed, curve(a[0], a[1], a[2]), ARM_W * u, armCol, skin, u, "full") : p.stroke(curve(a[0], a[1], a[2]), ARM_W * u, armCol), prop === "lemonCheek" ? (p.ell(hx2 - 4 * u, hy - 6 * u, 14 * u, 17 * u, "#f2d43a", 2.4 * u), p.ell(hx2 - 13 * u, hy - 6 * u, 4 * u, 13 * u, "#fbf0a8", 1.4 * u), hand(p, hx2 + 9 * u, hy + 5 * u, HAND_R * u, skin)) : (p.poly([[hx2 - 12 * u, hy - 36 * u], [hx2 + 14 * u, hy - 36 * u], [hx2 + 14 * u, hy + 10 * u], [hx2 - 12 * u, hy + 10 * u]], "#2b2f44", 2.4 * u), p.ell(hx2 - 4 * u, hy - 28 * u, 4 * u, 4 * u, "#9ad0f4", 1.4 * u), p.ell(hx2 - 4 * u, hy - 18 * u, 3 * u, 3 * u, "#fbf8ee", 1.2 * u), hand(p, hx2 + 2 * u, hy + 6 * u, HAND_R * u, skin));
  }
}, ik = (hip, ank, l1, l2) => {
  let dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01), A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
  return [hip[0] + l1 * Math.cos(k), hip[1] + l1 * Math.sin(k)];
}, SWING_HIP = 733, bodySide = (p, o, opts) => {
  let { phase = 0, expr = "neutral", mode = "march", blink = !1, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts, Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink), H2 = { ...headBlob(seed, Bd.a, 1), asym: 0.12, rot: rad(3 + 3 * (rnd2(seed, 7) - 0.5)) }, W2 = 2 * H2.a, HH = 2 * H2.b, u = W2 / 100, sole = 975, ankY = sole - 4 * u, Hd = { ...H2, a: H2.a * Bd.hk, b: H2.b * Bd.hk }, NECK = Bd.nk * HH, thick = thickAngle(light), ow = 5 * u;
  mode === "crawl" ? (p.g.save(), p.g.translate(200, 975), p.g.scale(0.85, 0.85), p.g.translate(-300, -975)) : mode === "dash" && (p.g.save(), p.g.translate(-64, 0));
  let legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2, nearCol = stick(o.pants), farCol = shade(stick(o.pants), 0.8), footCol = o.boots, legs = [], hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
  if (mode === "march" || mode === "dash") {
    let S2 = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1)), st = (ph) => {
      let c = ((phase + ph) % 1 + 1) % 1;
      if (c < 0.5) {
        let s2 = c / 0.5;
        return { x: S2 / 2 - S2 * s2, h: 0, stance: !0, s: s2 };
      }
      let s = (c - 0.5) / 0.5;
      return { x: -S2 / 2 + S2 * s - S2 / Math.PI * Math.sin(2 * Math.PI * s), h: liftH * Math.sin(Math.PI * s), stance: !1, s };
    }, nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL, Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
    hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
    for (let [L, near2] of [[fL, !1], [nL, !0]])
      legs.push({ ank: [300 + L.x, ankY - L.h], pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)), near: near2 });
    lean = 4 + 3 * Math.cos(2 * two * phase), nearFwd = nL.x / (S2 / 2), mode === "dash" && (lean = 24);
  } else if (mode === "crawl") {
    hipY = ankY - l1 - 6 * u, lean = 84;
    let lf = (k) => 14 * u * Math.max(0, Math.sin(two * (phase + k)));
    legs.push({ ank: [300 - l2 * 0.98 - 8 * u, ankY - lf(0.5)], pitch: 0, near: !1 }, { ank: [300 - l2 * 0.98, ankY - lf(0)], pitch: 0, near: !0 });
  } else if (mode === "push")
    hipY = ankY - 0.87 * legLen, legs.push({ ank: [300 - 0.5 * legLen, ankY], pitch: rad(-8), near: !1 }, { ank: [300 + 0.32 * legLen, ankY], pitch: 0, near: !0 }), lean = 14 * pose;
  else if (mode === "swing") {
    hipY = SWING_HIP;
    let a = rad(60 * pose);
    for (let [dx, near2] of [[-6, !1], [0, !0]]) {
      let knee = [300 + l1 * 0.98 + dx * u, hipY + 6 * u];
      legs.push({ ank: [knee[0] + l2 * Math.sin(a), knee[1] + l2 * Math.cos(a)], pitch: -a * 0.5, near: near2 });
    }
  } else if (mode === "sit") {
    hipY = ankY - l2 - 2 * u;
    for (let [dx, near2] of [[-6, !1], [0, !0]]) legs.push({ ank: [300 + l1 * 0.98 + dx * u, ankY], pitch: 0, near: near2 });
  } else mode === "kneel" ? (hipY = ankY - l2 - 2 * u, legs.push({ ank: [300 - l2 * 0.92, ankY - 5 * u], pitch: rad(60), near: !1 }, { ank: [300 + l1 * 0.94, ankY], pitch: 0, near: !0 })) : legs.push({ ank: [300 - 4 * u, ankY], pitch: 0, near: !1 }, { ank: [300 + 4 * u, ankY], pitch: 0, near: !0 });
  let torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - NECK - Hd.b * 0.96, crown = hc - Hd.b, hip = [300, hipY];
  p.rot = null;
  for (let L of legs) {
    let knee = mode === "kneel" ? L.near ? [300 + l1 * 0.94, hipY + 6 * u] : [300 - 2 * u, ankY - 5 * u] : mode === "swing" || mode === "sit" ? [300 + l1 * 0.98 + (L.near ? 0 : -6 * u), hipY + 6 * u] : ik(hip, L.ank, l1, l2), hp0 = [300 + (L.near ? 0 : -5 * u), hipY];
    dressed(o, seed) ? leg(p, o, seed, [hp0, knee, L.ank], LEG_W * u, L.near ? nearCol : farCol, u) : p.stroke([hp0, knee, L.ank], LEG_W * u, L.near ? nearCol : farCol);
    let c = Math.cos(L.pitch), s = Math.sin(L.pitch);
    footStroke(
      p,
      [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s],
      [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u],
      6 * u,
      L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82)
    );
  }
  p.rot = lean ? [rad(lean), 300, hipY] : null;
  let T = {
    a: (o.build === "stout" ? 0.3 : o.build === "kid" ? 0.27 : 0.24) * W2,
    b: 0.5 * (torsoBot - (chin - 0.04 * HH)),
    nTop: 3,
    nBot: 3.3,
    egg: 0.03,
    asym: 0.06,
    rot: 0,
    noise: 6e-3,
    seed: seed + 7
  }, tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T), armCol = stick(o.jacket), farArm = shade(stick(o.jacket), 0.8), S = [tcx + 0.05 * T.a, chin + 0.14 * HH], aLen = 0.95 * HH, swingArm = (ang) => {
    let e = [S[0] + Math.sin(ang) * aLen * 0.5, S[1] + Math.cos(ang) * aLen * 0.5], a2 = ang + rad(16) * Math.sign(ang || 1);
    return [S, e, [e[0] + Math.sin(a2) * aLen * 0.5, e[1] + Math.cos(a2) * aLen * 0.5]];
  }, rifle = !!o.rifle && (mode === "march" || mode === "stand"), B0 = [tcx + 0.72 * T.a, chin + 0.58 * HH], B1 = [tcx - 0.95 * T.a - 22 * u, crown - 0.4 * HH], near, far;
  if (mode === "swing")
    near = [S, [S[0] + 12 * u, S[1] - 0.16 * HH], [300 + 6 * u, chin - 0.3 * HH]], far = [S, [S[0] + 8 * u, S[1] - 0.18 * HH], [300 + 2 * u, chin - 0.36 * HH]];
  else if (mode === "sit" || mode === "kneel") {
    let rest = [300 + l1 * 0.72, hipY - 5 * u], out = [S[0] + 0.92 * HH, S[1] + 0.3 * HH], hN = [rest[0] + (out[0] - rest[0]) * pose, rest[1] + (out[1] - rest[1]) * pose];
    near = [S, [(S[0] + hN[0]) / 2 - 2 * u, (S[1] + hN[1]) / 2 + 0.14 * HH * (1 - pose * 0.6)], hN], far = [S, [S[0] + 10 * u, S[1] + 0.4 * HH], [rest[0] - 8 * u, rest[1] - 2 * u]];
  } else if (mode === "push") {
    let reach = 0.55 * HH + 0.45 * HH * pose, hN = [S[0] + reach, S[1] + 0.06 * HH];
    if (opts.hand) {
      let th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY, tg = [300 + dx * Math.cos(th) - dy * Math.sin(th), hipY + dx * Math.sin(th) + dy * Math.cos(th)];
      hN = [hN[0] + (tg[0] - hN[0]) * pose, hN[1] + (tg[1] - hN[1]) * pose];
    }
    near = [S, [(S[0] + hN[0]) / 2, (S[1] + hN[1]) / 2 + 0.06 * HH], hN], far = [S, [(S[0] + hN[0]) / 2 - 4 * u, (S[1] + hN[1]) / 2 - 0.02 * HH], [hN[0] - 6 * u, hN[1] - 0.08 * HH]];
  } else if (mode === "crawl") {
    let th = rad(lean), R = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)], toF = (q) => {
      let r = R([q[0] - 300, q[1] - hipY], th);
      return [300 + r[0], hipY + r[1]];
    }, toL = (q) => {
      let r = R([q[0] - 300, q[1] - hipY], -th);
      return [300 + r[0], hipY + r[1]];
    }, Sf = toF(S), lh = (k) => 14 * u * Math.max(0, Math.sin(two * (phase + k))), arm2 = (dx, k) => {
      let g = [Sf[0] + dx, ankY - 3 * u - lh(k)];
      return [S, toL([(Sf[0] + g[0]) / 2 + 3 * u, (Sf[1] + g[1]) / 2]), toL(g)];
    };
    near = arm2(10 * u, 0.5), far = arm2(-8 * u, 0);
  } else mode === "dash" ? (near = [S, [S[0] - 0.42 * HH, S[1] + 0.2 * HH], [S[0] - 0.92 * HH, S[1] + 0.26 * HH]], far = [S, [S[0] - 0.36 * HH, S[1] + 0.14 * HH], [S[0] - 0.84 * HH, S[1] + 0.16 * HH]]) : rifle ? (near = [S, [S[0] - 4 * u, S[1] + 0.42 * HH], B0], far = swingArm(mode === "march" ? rad(30) * nearFwd : 0)) : (near = swingArm(rad(-30) * nearFwd), far = mode === "march" ? swingArm(rad(30) * nearFwd) : null);
  hairBack(p, o, Hd, 300 + 4 * u, hc, light, thick, ow, !0), far && (dressed(o, seed) ? arm(p, o, seed, curve(far[0], far[1], far[2]), ARM_W * u, farArm, skin, u, "full") : p.stroke(curve(far[0], far[1], far[2]), ARM_W * u, farArm), hand(p, far[2][0], far[2][1], HAND_R * u, skin)), tube(p, [[300 + u, chin + 0.12 * HH], [300 + 4 * u, hc + 0.8 * Hd.b]], 7 * u, skin), torsoSide(p, o, { x: tcx, a: T.a, chin, bot: torsoBot, HH, u, fx: tcx, light, skin, back: !1, seed, ow, seat: mode === "sit", feet: legs.map((L) => rotAbout(L.ank, -rad(lean), [300, hipY])) }) || (p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light), p.clip(tp, () => {
    if (o.belt && p.band([[tcx - 0.65 * T.a, chin - 0.05 * HH], [tcx + 0.75 * T.a, torsoBot - 0.1 * HH]], o.belt, 5.5 * u, 1.8 * u), o.sash && p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u), !o.dress) for (let i = 0; i < 3; i++) {
      let y = chin + 0.16 * HH + i * 0.24 * HH;
      p.dot(tcx + 0.8 * T.a, y, 3 * u, INK), p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
    }
  }), p.inkRing(tp, ow, thick)), rifle && (p.band([B0, B1], "#7a4b2a", 5 * u, 1.5 * u, "round"), p.band([lerp2(B0, B1, 0.6), B1], "#8d949c", 2.4 * u, 1.2 * u, "round")), dressed(o, seed) ? arm(p, o, seed, curve(near[0], near[1], near[2]), ARM_W * u, armCol, skin, u, "full") : p.stroke(curve(near[0], near[1], near[2]), ARM_W * u, armCol), hand(p, near[2][0], near[2][1], HAND_R * u, skin);
  let hx2 = 300 + 4 * u;
  hatBehind(p, o, Hd, hx2, hc, light, thick, ow, !0);
  let hp = blobPts(hx2, hc, Hd);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H2.a), p.inkRing(hp, ow, thick);
  let brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  BAGS = !1, MO = o.mo, faceSide(p, hx2, hc, 2 * Hd.a, expr, lid, brim, skin, o.moustache, o.build === "stout"), hatOn(p, o, hp, Hd, hx2, hc, light, seed, 1, !0), p.rot = null, (mode === "crawl" || mode === "dash") && p.g.restore();
};

// ../stickman-kit/template/src/engine/luxcard.ts
var cv = (w, h) => {
  let c = document.createElement("canvas");
  return c.width = w, c.height = h, c;
}, band = (src, dx, dy, col, blur) => {
  let c = cv(src.width, src.height), g = c.getContext("2d");
  return g.drawImage(src, 0, 0), g.globalCompositeOperation = "source-in", g.fillStyle = col, g.fillRect(0, 0, c.width, c.height), g.globalCompositeOperation = "destination-out", g.filter = `blur(${blur}px)`, g.drawImage(src, dx, dy), g.filter = "none", c;
}, lightPass = (c, k) => {
  let g = c.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0), g.globalAlpha = 1;
  let src = cv(c.width, c.height);
  src.getContext("2d").drawImage(c, 0, 0), g.globalCompositeOperation = "source-atop";
  let on = (m, b, a) => {
    let t = cv(c.width, c.height), q = t.getContext("2d");
    q.drawImage(c, 0, 0), q.globalCompositeOperation = m, q.globalAlpha = a, q.drawImage(b, 0, 0), q.globalAlpha = 1, q.globalCompositeOperation = "destination-in", q.drawImage(src, 0, 0), g.globalCompositeOperation = "copy", g.drawImage(t, 0, 0), g.globalCompositeOperation = "source-over";
  };
  on("multiply", band(src, -34 * k, -14 * k, "#8f7fb0", 12 * k), 0.75), on("overlay", band(src, 20 * k, 10 * k, "#ffc870", 7 * k), 0.85);
  let ol = cv(c.width, c.height), o = ol.getContext("2d");
  for (let i = 0; i < 16; i++) o.drawImage(src, Math.cos(i * 0.3927) * 4.5 * k, Math.sin(i * 0.3927) * 4.5 * k);
  o.globalCompositeOperation = "source-in", o.fillStyle = "#1d1220", o.fillRect(0, 0, ol.width, ol.height), g.globalCompositeOperation = "destination-over", g.drawImage(ol, 0, 0), g.globalCompositeOperation = "source-over";
};

// source/scene.ts
var FPS = 30, W = 1080, H = 1920, PW = 1620, PH = 1920, SU = 216e-5, FONT = "StickPop", cl = (x, a, b) => Math.max(a, Math.min(b, x)), ez = (x) => {
  let u = cl(x, 0, 1);
  return u * u * (3 - 2 * u);
}, lerp3 = (a, b, t) => a + (b - a) * t, EXPRS = ["neutral", "stern", "grin", "laugh", "whistle", "nervous", "shock", "relief", "dazed", "pained", "smile", "smile_closed", "sad", "tired", "asleep", "sly", "angry", "lick"], project = (P, [x, y, z]) => {
  if (P.flat) {
    let d2 = Math.max(0.3, 4 - z), s = P.flat.s * 4.9 / d2;
    return { x: P.pw / 2 + x * s, y: P.flat.hy - (y - 1.5) * s, d: d2, s };
  }
  let n = (v2) => {
    let l = Math.hypot(...v2);
    return [v2[0] / l, v2[1] / l, v2[2] / l];
  }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], D = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], f = n([P.look[0] - P.pos[0], P.look[1] - P.pos[1], P.look[2] - P.pos[2]]), r = n(X(f, [0, 1, 0])), u = X(r, f), v = [x - P.pos[0], y - P.pos[1], z - P.pos[2]], d = D(v, f), F = PH / 2 / Math.tan(P.fov * Math.PI / 360);
  return { x: PW / 2 + D(v, r) * F / d, y: PH / 2 - D(v, u) * F / d, d, s: F / d };
}, Stage = class {
  constructor(host, dir, places_, S, T) {
    this.host = host;
    this.dir = dir;
    this.places_ = places_;
    this.S = S;
    this.T = T;
    globalThis.document ??= { createElement: () => host.canvas(2, 2) };
  }
  places = /* @__PURE__ */ new Map();
  cards = /* @__PURE__ */ new Map();
  things = /* @__PURE__ */ new Map();
  warn = [];
  async load() {
    for (let n of new Set(this.S.scenes.map((s) => s.place))) {
      if (this.S.places?.[n]) {
        this.places.set(n, await this.own(n, this.S.places[n]));
        continue;
      }
      let p = this.places_[n], img = await this.host.image(`${this.dir}/places/${n}.jpg`), di = await this.host.image(`${this.dir}/places/${n}.png`), c = this.host.canvas(di.width, di.height), g = c.getContext("2d");
      g.drawImage(di, 0, 0);
      let q = g.getImageData(0, 0, di.width, di.height).data, depth = new Float32Array(q.length / 4);
      for (let i = 0; i < depth.length; i++) depth[i] = (q[i * 4] + q[i * 4 + 1] / 255) / 255 * 40;
      this.places.set(n, { ...p, pw: PW, img, depth, dw: di.width, dh: di.height, layers: /* @__PURE__ */ new Map() });
    }
    for (let s of this.S.scenes) for (let t of s.things ?? []) this.things.has(t.file) || this.things.set(t.file, await this.host.image(t.file.includes("/") ? t.file : `${this.dir}/things/${t.file}.svg`));
  }
  /** a place of the user: one picture (svg, png, jpg) and, if wanted, front layers that people stand behind */
  async own(n, o) {
    let get = async (f) => {
      try {
        let m = await this.host.image(f);
        if (!m.width) throw 0;
        return m;
      } catch {
        throw new Error(`Place "${n}": cannot read ${f}. Use a .svg, .png or .jpg file.`);
      }
    }, back = await get(o.picture), pw = Math.round(cl(PH * back.width / back.height, W, PW)), w = Math.round(pw * 1.5), h = PH * 1.5, c = this.host.canvas(w, h), g = c.getContext("2d"), dw = pw, dh = PH, depth = new Float32Array(dw * dh).fill(40), svg = /\.svg$/i.test(o.picture), put = (q, m, W_, H_) => {
      let k = Math.max(W_ / m.width, H_ / m.height), a = m.width * k, b = m.height * k;
      q.drawImage(m, (W_ - a) * cl(o.middle ?? 0.5, 0, 1), (H_ - b) / 2, a, b);
    };
    g.imageSmoothingQuality = "high", put(g, back, w, h), !svg && back.height < 900 && this.warn.push(`place "${n}": the picture is small (${back.width}x${back.height}) and will look soft. 1600 pixels high or more is best.`);
    for (let f of [...o.front ?? []].sort((a, b) => a.z - b.z)) {
      let m = await get(f.file), q = this.host.canvas(dw, dh), r = q.getContext("2d");
      if (Math.abs(m.width / m.height - back.width / back.height) > 0.01) throw new Error(`Place "${n}": ${f.file} must have the same size as ${o.picture}.`);
      put(g, m, w, h), put(r, m, dw, dh);
      let a = r.getImageData(0, 0, dw, dh).data, hit = 0;
      for (let i = 0; i < depth.length; i++) a[i * 4 + 3] > 127 && (depth[i] = 4 - f.z, hit++);
      if (hit > depth.length * 0.97) throw new Error(`Place "${n}": ${f.file} covers everything. A front layer needs an empty (transparent) background.`);
    }
    if (svg) {
      g.globalCompositeOperation = "soft-light";
      let l = g.createLinearGradient(0, 0, w, h);
      l.addColorStop(0, "rgba(255,240,205,.5)"), l.addColorStop(0.5, "rgba(255,255,255,0)"), l.addColorStop(1, "rgba(60,30,90,.42)"), g.fillStyle = l, g.fillRect(0, 0, w, h), g.globalCompositeOperation = "source-over";
    }
    let s = (o.tall ?? 0.43) * PH / 1.8;
    return { pw, flat: { s, hy: (o.feet ?? 0.78) * PH - 1.5 * s }, tint: o.tint ?? "#ffffff", img: c, depth, dw, dh, layers: /* @__PURE__ */ new Map() };
  }
  /** everything of the set that stands nearer than d: drawn again over a person, so they really are behind the counter */
  front(P, d) {
    let k = Math.round(d * 10), c = P.layers.get(k);
    if (c) return c;
    let m = this.host.canvas(P.dw, P.dh), g = m.getContext("2d"), id = g.createImageData(P.dw, P.dh), lim = k / 10 - 0.14;
    for (let i = 0; i < P.depth.length; i++) id.data[i * 4 + 3] = P.depth[i] < lim ? 255 : 0;
    g.putImageData(id, 0, 0), c = this.host.canvas(P.img.width, P.img.height);
    let q = c.getContext("2d");
    return q.drawImage(m, 0, 0, c.width, c.height), q.globalCompositeOperation = "source-in", q.drawImage(P.img, 0, 0), P.layers.size > 5 && P.layers.delete(P.layers.keys().next().value), P.layers.set(k, c), c;
  }
  card(o, seed, s, tint, blink) {
    let mo = [void 0, "o", "grin", "laugh"][s.mouth], O = mo && !s.back ? { ...o, mo } : o, key = JSON.stringify([O, seed, s.expr, s.facing, s.look, s.prop, s.wave, s.back, s.pose, s.side, s.side ? s.phase : 0, tint, blink]), c = this.cards.get(key);
    if (c)
      return this.cards.delete(key), this.cards.set(key, c), c;
    let k = 1.3;
    c = this.host.canvas(600 * k, 1e3 * k);
    let g = c.getContext("2d");
    if (g.setTransform(k, 0, 0, k, 0, 0), s.side ? bodySide(new Pen3(g), O, { expr: s.expr ?? "neutral", mode: "march", seed, phase: s.phase, blink }) : bodyFront(new Pen3(g), O, { expr: s.expr ?? "neutral", mode: s.pose === "sit" ? "chair" : "stand", seed, look: s.look ?? 0, wave: s.wave, facing: s.facing ?? 0, prop: s.prop ?? null, back: s.back, blink }), lightPass(c, k), g.setTransform(1, 0, 0, 1, 0, 0), g.globalCompositeOperation = "source-atop", tint !== "#ffffff") {
      let t = this.host.canvas(c.width, c.height), q = t.getContext("2d");
      q.drawImage(c, 0, 0), q.globalCompositeOperation = "multiply", q.fillStyle = tint, q.fillRect(0, 0, t.width, t.height), g.drawImage(t, 0, 0);
    }
    return g.globalCompositeOperation = "source-over", this.cards.set(key, c), this.cards.size > 45 && this.cards.delete(this.cards.keys().next().value), c;
  }
  sceneAt(now) {
    let i = 0;
    for (; i + 1 < this.T.scenes.length && now >= this.T.scenes[i + 1].a; ) i++;
    return i;
  }
  /** where a person is and how they look at a moment */
  state(si, p, now) {
    let s = { x: 0, y: 0, z: -1, size: 1, expr: "neutral", phase: 0, mouth: 0, since: 9, ...p }, sc = this.T.scenes[si];
    for (let a of sc.acts) {
      if (a.who !== p.who) continue;
      let dt = now - a.t;
      if (dt < 0) continue;
      let { x, z, t, who, ...look } = a;
      if (Object.assign(s, look), Object.keys(look).length && (s.since = dt), s.side = !1, x !== void 0 || z !== void 0) {
        let x1 = x ?? s.x, z1 = z ?? s.z, dur = Math.max(0.3, Math.hypot(x1 - s.x, z1 - s.z) / (a.run ? 2.2 : 1.15)), u = cl(dt / dur, 0, 1);
        u < 1 && (s.side = !0, s.flip = x1 < s.x, s.phase = Math.floor(now * (a.run ? 20 : 14)) % 12 / 12), s.x = lerp3(s.x, x1, u), s.z = lerp3(s.z, z1, u);
      }
    }
    s.side || (s.flip = !1);
    for (let l of this.T.lines) l.who === p.who && now >= l.a && now < l.b && (s.mouth = +(l.lv[Math.min(l.lv.length - 1, Math.round((now - l.a) * FPS))] ?? 0));
    return s;
  }
  view(si, now) {
    let sc = this.S.scenes[si], t = this.T.scenes[si], P = this.places.get(sc.place), cam = sc.camera ?? {}, all = (sc.people ?? []).map((p) => p.who), at2 = (c, time) => {
      let on = c.on ? [c.on].flat() : all, z2 = cl(c.zoom ?? 1.12, 1, 1.7), x = 0, y = 0, n = 0;
      for (let w of on) {
        let p = sc.people?.find((q2) => q2.who === w);
        if (!p) continue;
        let s = this.state(si, p, time);
        if (s.hide && on.length > 1) continue;
        let q = project(P, [s.x, s.y + 1.2 * s.size, s.z]);
        x += q.x, y += q.y, n++;
      }
      return { x: n ? x / n : P.pw / 2, y: (n ? y / n : PH / 2) + (W * 0 + 130) / z2, z: z2 };
    }, a = at2(cam.from ?? { zoom: 1.04 }, t.a), b = at2(cam.to ?? cam.from ?? { zoom: 1.16 }, t.b), u = ez((now - t.a) / Math.max(0.1, t.b - t.a)), z = lerp3(a.z, b.z, u), hw = W / 2 / z, hh = H / 2 / z;
    return { z, x: cl(lerp3(a.x, b.x, u), hw, P.pw - hw) - hw, y: cl(lerp3(a.y, b.y, u), hh, PH - hh) - hh };
  }
  draw(g, f) {
    let now = f / FPS, si = this.sceneAt(now), sc = this.S.scenes[si], P = this.places.get(sc.place), v = this.view(si, now), K = P.img.width / P.pw, heads = {}, blit = (im) => g.drawImage(im, v.x * K, v.y * K, W / v.z * K, H / v.z * K, 0, 0, W, H), sx = (x) => (x - v.x) * v.z, sy = (y) => (y - v.y) * v.z;
    g.setTransform(1, 0, 0, 1, 0, 0), g.globalAlpha = 1, g.globalCompositeOperation = "source-over", g.imageSmoothingEnabled = !0, g.imageSmoothingQuality = "medium", blit(P.img);
    let L = [];
    (sc.people ?? []).forEach((p) => {
      let s = this.state(si, p, now);
      s.hide || L.push({ d: project(P, [s.x, s.y, s.z]).d, s, p });
    });
    for (let t of sc.things ?? []) {
      let on = this.T.scenes[si].things.filter((q2) => q2.id === t.id && now >= q2.t).pop(), q = { ...t, ...on ?? {} };
      if (q.hide) continue;
      let x = q.x, y = q.y ?? 0, z = q.z ?? -1;
      if (q.with) {
        let h = L.find((l) => l.p.who === q.with);
        if (!h) continue;
        x = h.s.x + (q.dx ?? 0), y = h.s.y + (q.y ?? 0.75) * h.s.size, z = h.s.z + 0.03;
      }
      L.push({ d: project(P, [x, y, z]).d, t: q, at: [x, y, z] });
    }
    L.sort((a, b) => b.d - a.d);
    for (let o of L) {
      let box;
      if (o.t) {
        let im = this.things.get(o.t.file), q = project(P, o.at), w = (o.t.w ?? 0.4) * q.s * v.z, h = w * im.height / im.width;
        box = [sx(q.x) - w / 2, sy(q.y) - h, w, h], g.drawImage(im, ...box);
      } else {
        let { s, p } = o, O = this.S.cast[p.who], seed = O.seed, off = seed * 0.77, per = 2.3 + seed * 1.31 % 1.9, q = project(P, [s.x, s.y + 17 * SU * s.size, s.z]), m = SU * s.size * q.s * v.z, blink = !s.back && (now + off) % per < 0.134, c = this.card(O, seed, s, P.tint, blink), e = s.since < 0.7 ? 0.09 * Math.exp(-7 * s.since) * Math.cos(17 * s.since) : 0, kx = 1 / Math.sqrt(1 + e) * (s.flip ? -1 : 1), ky = 1 + e + 8e-3 * Math.sin((now + off) * 2.2) + 8e-3 * s.mouth, hop = s.side ? 14 * Math.abs(Math.sin(now * 11)) * m : 0, X = sx(q.x), Y = sy(q.y);
        if (s.pose !== "sit" && s.y < 0.5) {
          g.save(), g.translate(X, Y + 2 * m), g.scale(1, 0.2);
          let R = 120 * m, gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
          gr.addColorStop(0, "rgba(30,16,40,.42)"), gr.addColorStop(0.55, "rgba(30,16,40,.24)"), gr.addColorStop(1, "rgba(30,16,40,0)"), g.fillStyle = gr, g.fillRect(-R, -R, 2 * R, 2 * R), g.restore();
        }
        g.save(), g.translate(X, Y - hop), g.scale(kx, ky), g.drawImage(c, -300 * m, -975 * m, 600 * m, 1e3 * m), g.restore();
        let kid = O.build === "kid";
        heads[p.who] = { x: X, y: Y - (kid ? 535 : 665) * m, r: 150 * m, d: o.d, s }, box = [X - 300 * m, Y - 1e3 * m, 600 * m, 1040 * m];
      }
      g.save(), g.beginPath(), g.rect(...box), g.clip(), blit(this.front(P, o.d)), g.restore();
    }
    let lit = this.T.scenes[si].bubbles.filter((b) => now >= b.t && now < b.end).pop();
    lit && heads[lit.who] && this.bubble(g, lit, heads[lit.who], now), this.caption(g, f);
    let last = this.T.frames - f;
    return last < 10 && (g.fillStyle = `rgba(0,0,0,${cl((10 - last) / 8, 0, 1)})`, g.fillRect(0, 0, W, H)), heads;
  }
  bubble(g, b, h, now) {
    let k = cl((now - b.t) / 0.2, 0, 1), out = cl((b.end - now) / 0.15, 0, 1), e = (k >= 1 ? 1 : (1 - Math.pow(2, -10 * k)) * 1.05) * out;
    if (e <= 0.01) return;
    let words = String(b.text).toUpperCase().split(" "), rows = words.length > 3 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [words.join(" ")], px = 62;
    g.font = `900 ${px}px ${FONT}`;
    let w = Math.max(...rows.map((r) => g.measureText(r).width));
    w > 620 && (px *= 620 / w, w = 620), g.font = `900 ${px}px ${FONT}`;
    let bw = w + 84, bh = rows.length * px * 1.14 + 52, side = h.x > W * 0.5 ? -1 : 1, cx = cl(h.x + side * h.r * 0.55, 70 + bw / 2, 960 - bw / 2), cy = Math.max(225 + bh / 2, h.y - h.r * 0.95 - 50 - bh / 2), tx = h.x + side * h.r * 0.2, ty = h.y - h.r * 0.78, bx = cl(lerp3(cx, tx, 0.6), cx - bw / 2 + 60, cx + bw / 2 - 60), by = cy + bh / 2;
    g.save(), g.translate(tx, ty), g.scale(e, e), g.translate(-tx, -ty), g.lineJoin = "round", g.fillStyle = "#fbf8ee", g.strokeStyle = "#241726", g.lineWidth = 9;
    let tail = () => {
      g.beginPath(), g.moveTo(bx - 30, by - 14), g.quadraticCurveTo(bx - 18, (by + ty) / 2, tx, ty), g.quadraticCurveTo(bx + 26, (by + ty) / 2, bx + 30, by - 14);
    };
    ty > by + 8 && (tail(), g.fill(), g.stroke()), g.beginPath(), g.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, Math.min(bh, bw) * 0.36), g.fill(), g.stroke(), ty > by + 8 && (g.save(), g.beginPath(), g.rect(bx - 34, by - 16, 68, 22), g.clip(), tail(), g.closePath(), g.fill(), g.restore()), g.fillStyle = b.color ?? "#241726", g.textAlign = "center", g.textBaseline = "alphabetic", rows.forEach((r, i) => g.fillText(r, cx, cy - (rows.length - 1) * px * 1.14 / 2 + i * px * 1.14 + px * 0.35)), g.restore();
  }
  caption(g, f) {
    let c = this.T.caps.find((q) => f >= q.a && f < q.b);
    if (!c) return;
    let px = 62, ws = c.words, gap = 20, meas = () => (g.font = `900 ${px}px ${FONT}`, ws.map((w) => g.measureText(w.t).width)), m = meas(), tot = m.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
    tot > 860 && (px *= 860 / tot, m = meas(), tot = m.reduce((a, b) => a + b, 0) + gap * (ws.length - 1));
    let x = 540 - tot / 2, y = 1470;
    g.lineJoin = "round", g.textAlign = "center", g.textBaseline = "alphabetic", ws.forEach((w, i) => {
      g.save(), g.translate(x + m[i] / 2, y - px * 0.35), g.strokeStyle = "#191919", g.lineWidth = 18, g.strokeText(w.t, 0, px * 0.35), g.fillStyle = "#ffffff", g.fillText(w.t, 0, px * 0.35), g.restore(), x += m[i] + gap;
    });
  }
  /** problems a viewer would see, at a few moments of each scene */
  check(g) {
    let out = /* @__PURE__ */ new Set();
    return this.T.scenes.forEach((t, i) => {
      for (let u of [0.02, 0.25, 0.5, 0.75, 0.97]) {
        let now = lerp3(t.a, t.b, u), h = this.draw(g, Math.round(now * FPS)), P = this.places.get(this.S.scenes[i].place), v = this.view(i, now), ks = Object.keys(h);
        ks.forEach((k, j) => {
          let a = h[k], at2 = `scene ${i + 1} at ${now.toFixed(1)}s: `;
          !a.s.side && (a.x - a.r < 10 || a.x + a.r > W - 10) && out.add(at2 + `${k}'s head is cut by the edge. Move ${k} nearer to x 0 or use less zoom.`), a.y + a.r * 0.8 > 1400 && out.add(at2 + `${k}'s face is under the captions. Move ${k} back (lower z).`);
          let px = cl(Math.round((a.x / v.z + v.x) * P.dw / P.pw), 0, P.dw - 1), py = cl(Math.round((a.y / v.z + v.y) * P.dh / PH), 0, P.dh - 1);
          P.depth[py * P.dw + px] < a.d - 0.14 && out.add(at2 + `${k}'s face is behind something in the place. Move ${k}.`);
          for (let q of ks.slice(j + 1)) {
            let b = h[q];
            Math.hypot(a.x - b.x, a.y - b.y) < (a.r + b.r) * 0.95 && out.add(at2 + `the heads of ${k} and ${q} overlap. Keep them 0.75 apart in x.`);
          }
        });
      }
    }), [...this.warn, ...out];
  }
};

// source/timeline.ts
var clean = (w) => w.replace(/\*/g, ""), timeline = (S, voice = {}, exists) => {
  let err = [], T = { lines: [], scenes: [], caps: [], sounds: [], est: [] }, t = 0.15, n = 0;
  if (!S.cast || !S.scenes?.length) throw new Error("story.json needs cast and scenes");
  Object.values(S.cast).forEach((o, i) => {
    o.seed ??= 11 + i * 10, o.hat ??= "hair", o.hair ??= "#2b1a16", o.jacket ??= o.color ?? "#3f7fc0", o.pants ??= "#3a3f55", o.boots ??= "#2b2220";
  });
  for (let [n2, p] of Object.entries(S.places ?? {})) {
    let at2 = `place "${n2}": `;
    if (exists.places.includes(n2) && err.push(at2 + "this name is a ready-made place. Use another name"), !p?.picture) {
      err.push(at2 + 'needs "picture": "./file.svg" (or .png, .jpg)');
      continue;
    }
    for (let [k, a, b] of [["feet", 0.4, 1], ["tall", 0.1, 0.8], ["middle", 0, 1]]) p[k] !== void 0 && !(p[k] >= a && p[k] <= b) && err.push(at2 + `${k} must be ${a} to ${b}`);
    if (p.front && !Array.isArray(p.front)) err.push(at2 + 'front is a list: [ { "file": "./front.svg", "z": -1.2 } ]');
    else for (let f of p.front ?? []) (!f.file || !(f.z > -20 && f.z < 3.5)) && err.push(at2 + 'each front layer needs "file" and "z"');
  }
  let known = [...exists.places, ...Object.keys(S.places ?? {})];
  S.scenes.forEach((s, i) => {
    let at2 = `scene ${i + 1}: `, sc = { a: i ? t - 0.12 : 0, acts: [], bubbles: [], things: [] };
    T.scenes.push(sc);
    let who = new Set((s.people ?? []).map((p) => p.who));
    known.includes(s.place) || err.push(at2 + `no place "${s.place}". Use one of: ${known.join(", ")}, or make your own in "places"`);
    let look = (q, w) => {
      q.expr && !exists.exprs.includes(q.expr) && err.push(at2 + `${w}: no expr "${q.expr}". Use one of: ${exists.exprs.join(", ")}`);
    };
    for (let p of s.people ?? [])
      S.cast[p.who] || err.push(at2 + `"${p.who}" is not in cast`), look(p, "people");
    for (let q of s.things ?? [])
      q.file || (q.file = q.id), !q.file.includes("/") && !exists.things.includes(q.file) && err.push(at2 + `no thing "${q.file}". Use one of: ${exists.things.join(", ")}, or a path to your own .svg or .png`);
    s.lines?.length || err.push(at2 + "needs at least one line");
    for (let l of s.lines ?? []) {
      let id = String(++n), raw = l.text.split(/\s+/).filter(Boolean), words = raw.map(clean), v = voice[id];
      t += l.gap ?? (n === 1 ? 0 : 0.3);
      let w8 = words.map((w) => Math.max(2, w.length) + (/[.,?!:;]$/.test(w) ? 3 : 0)), sum = w8.reduce((a2, b) => a2 + b, 0), dur = v ? v.dur : Math.max(0.7, sum * 0.066), a = t, at_ = [], q = a;
      for (let x of w8)
        at_.push(q), q += x / sum * dur;
      v || T.est.push(id);
      let N = Math.ceil(dur * 30), lv = Array.from({ length: N }, (_, j) => {
        let h = j - j % 2;
        return v ? ((x) => x < 0.03 ? 0 : x < 0.09 ? 1 : x < 0.17 ? 2 : 3)(v.level[h] ?? 0) : [0, 2, 1, 3, 1, 2][h / 2 % 6];
      }).join("");
      T.lines.push({ id, who: l.who ?? "narrator", a, b: a + dur, text: words.join(" "), lv }), l.who && l.who !== "narrator" && !who.has(l.who) && err.push(at2 + `"${l.who}" speaks but is not in people`);
      let when = (x) => (x.word !== void 0 && !(x.word >= 0 && x.word < words.length) && err.push(at2 + `word ${x.word} is not in "${l.text}" (words count from 0)`), (at_[x.word ?? 0] ?? a) + (x.after ?? 0));
      for (let d of l.do ?? []) {
        let { word, after, thing, sound, bubble, ...r } = d, tt = when(d);
        if (sound) T.sounds.push({ t: tt, sound, db: d.db, len: d.len });
        else if (bubble)
          who.has(d.who) || err.push(at2 + 'bubble needs "who" from people'), String(bubble).split(" ").length > 5 && err.push(at2 + `bubble "${bubble}": 4 words at most`), sc.bubbles.push({ t: tt, end: d.stay ? tt + d.stay : a + dur + 0.25, who: d.who, text: bubble, color: d.color });
        else if (thing) {
          let { sound: _s, ...rest } = r;
          sc.things.push({ t: tt, id: thing, ...rest });
        } else
          who.has(r.who) || err.push(at2 + `do: "${r.who}" is not in people`), look(r, "do"), sc.acts.push({ t: tt, ...r });
      }
      let groups = [], cur = [];
      words.forEach((w, j) => {
        let len = cur.map((c) => words[c]).join(" ").length + w.length;
        cur.length && (cur.length >= 4 || len > 18) && (groups.push(cur), cur = []), cur.push(j), /[.,?!:;]$/.test(w) && cur.length >= 2 && (groups.push(cur), cur = []);
      }), cur.length && groups.push(cur), groups.forEach((g, j) => T.caps.push({ a: Math.round(at_[g[0]] * 30), b: Math.round((j + 1 < groups.length ? at_[groups[j + 1][0]] : a + dur + 0.2) * 30), words: g.map((c) => ({ t: words[c].toUpperCase().replace(/[,.;:]+$/, "") })) })), t = a + dur;
    }
    t += s.hold ?? 0.25, sc.b = t, sc.acts.sort((x, y) => x.t - y.t);
    for (let x of ["people"]) for (let p of s[x] ?? []) p.z !== void 0 && p.z > 3 && s.place !== "house-fire" && err.push(at2 + `${p.who}: z ${p.z} is behind the camera`);
  }), t += 1, T.scenes[T.scenes.length - 1].b = t, T.scenes.forEach((s, i) => {
    i + 1 < T.scenes.length && (s.b = T.scenes[i + 1].a);
  });
  for (let i = 0; i + 1 < T.caps.length; i++) T.caps[i].b = Math.min(T.caps[i].b, T.caps[i + 1].a);
  if (T.frames = Math.round(t * 30), err.length) throw new Error(`Fix story.json:
- ` + err.join(`
- `));
  return T;
};

// source/sound.ts
var SR = 48e3, db = (d) => 10 ** (d / 20), sd = 7, rnd3 = () => (sd = (sd * 1103515245 + 12345) % 2147483648, sd / 1073741824 - 1), make = (s, f) => {
  let x = new Float32Array(Math.round(s * 48e3));
  for (let i = 0; i < x.length; i++) x[i] = f(i / 48e3, i);
  return x;
}, norm = (x) => {
  let m = 1e-9;
  for (let v of x) m = Math.max(m, Math.abs(v));
  return x.map((v) => v / m);
}, sin = (f, t) => Math.sin(2 * Math.PI * f * t), band2 = (s, lo, hi) => {
  let l1 = 0, l2 = 0, a = 1 - Math.exp(-2 * Math.PI * hi / 48e3), b = 1 - Math.exp(-2 * Math.PI * lo / 48e3);
  return norm(make(s, () => (l1 += a * (rnd3() - l1), l2 += b * (l1 - l2), l1 - l2)));
}, env = (n, f) => norm(n.map((v, i) => v * f(i / 48e3))), SOUNDS = {
  pop: [-17, () => {
    let p = 0;
    return norm(make(0.09, (t) => (p += (420 + 900 * t / 0.09) / 48e3, Math.sin(2 * Math.PI * p) * Math.exp(-t * 38) * Math.min(1, t / 2e-3))));
  }],
  ding: [-21, () => norm(make(1.1, (t) => (sin(1318, t) * Math.exp(-t * 5) + 0.4 * sin(2637, t) * Math.exp(-t * 8)) * Math.min(1, t / 3e-3)))],
  step: [-25, () => {
    let n = band2(0.13, 90, 900);
    return norm(n.map((v, i) => v * Math.exp(-i / 48e3 * 45) + 0.5 * sin(85, i / 48e3) * Math.exp(-i / 48e3 * 40)));
  }],
  thud: [-15, () => {
    let n = band2(0.35, 60, 700), p = 0;
    return norm(n.map((v, i) => {
      let t = i / 48e3;
      return p += (95 - 90 * t) / 48e3, Math.sin(2 * Math.PI * p) * Math.exp(-t * 14) + 0.3 * v * Math.exp(-t * 30);
    }));
  }],
  click: [-20, () => env(band2(0.05, 1500, 7e3), (t) => Math.exp(-t * 120))],
  whoosh: [-24, () => env(band2(0.45, 250, 2600), (t) => Math.sin(Math.PI * t / 0.45) ** 2)],
  crickets: [-34, (s = 3) => make(s, (t) => 0.8 * sin(4300, t) * Math.max(0, sin(16, t)) ** 2 * (sin(0.9, t) > 0 ? 1 : 0) * Math.min(1, Math.min(t, s - t) / 0.4))]
}, bed = (N) => {
  let x = new Float32Array(N + 96e3), b = 60 / 96, ch = [[130.8, [261.6, 329.6, 392]], [110, [220, 261.6, 329.6]], [87.3, [174.6, 220, 261.6]], [98, [196, 246.9, 293.7]]], pluck = (at2, f, s, a) => {
    let n = Math.round(s * 48e3);
    for (let i = 0; i < n && at2 + i < x.length; i++) {
      let t = i / 48e3;
      x[at2 + i] += a * Math.min(1, t / 4e-3) * Math.exp(-t * 5) * (sin(f, t) + 0.35 * sin(2 * f, t) + 0.12 * sin(3 * f, t));
    }
  };
  for (let k = 0; k * b / 2 < N / 48e3; k++) {
    let [root, c] = ch[(k >> 3) % 4], at2 = Math.round(k * b / 2 * 48e3);
    k % 8 !== 7 && pluck(at2, c[[0, 1, 2, 1][k % 4]], 0.7, 0.5), k % 4 === 0 && pluck(at2, root, 0.9, 0.8);
  }
  return norm(x.slice(0, N));
}, mix2 = (T, voice, music) => {
  let N = Math.round(T.frames / 30 * 48e3), out = new Float32Array(N), talk = new Float32Array(N), mus = music === null ? new Float32Array(N) : music ? norm(Float32Array.from({ length: N }, (_, i) => music[i % music.length])) : bed(N), any = !1;
  for (let l of T.lines) {
    let v = voice[l.id];
    if (!v) continue;
    any = !0;
    let at2 = Math.round(l.a * 48e3);
    for (let i = 0; i < v.length && at2 + i < N; i++) out[at2 + i] += v[i];
    for (let i = Math.max(0, at2 - 48e3 * 0.15 | 0); i < Math.min(N, at2 + v.length + 48e3 * 0.2); i++) talk[i] = 1;
  }
  for (let c of T.sounds) {
    let S = SOUNDS[c.sound];
    if (!S) throw new Error(`no sound "${c.sound}". Use one of: ${Object.keys(SOUNDS).join(", ")}`);
    let x = S[1](c.len), at2 = Math.max(0, Math.round(c.t * 48e3)), k = db(c.db ?? S[0]);
    for (let i = 0; i < x.length && at2 + i < N; i++) out[at2 + i] += x[i] * k;
  }
  let d = 0, a = 1 / (0.09 * 48e3), lo = db(any ? -22 : -16), dip = 1 - db(-7);
  for (let i = 0; i < N; i++)
    d += a * (talk[i] - d), out[i] += mus[i] * lo * (1 - d * dip) * Math.min(1, i / (0.3 * 48e3), (N - i) / 48e3);
  let m = 1;
  for (let v of out) m = Math.max(m, Math.abs(v));
  return m > 1 ? out.map((v) => v / m) : out;
};
export {
  EXPRS,
  FONT,
  FPS,
  H,
  PH,
  PW,
  SOUNDS,
  SR,
  SU,
  Stage,
  W,
  mix2 as mix,
  timeline
};

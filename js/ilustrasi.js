/* =========================================================
   ilustrasi.js — gambar SVG pengganti sementara
   Ganti dengan screenshot/foto asli bila sudah ada.
   ========================================================= */

/* ---------- ilustrasi ---------- */
let gid = 0;
const N = "#0f2a55",
  B = "#2c5aa0",
  L = "#c9d7ea";
const rnd = (seed) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
const grad = (id, a, b, v) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const svgOpen = (id, defs = "") =>
  `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>`;
function person(x, y, s, c) {
  return `<g><rect x="${x - 17 * s}" y="${y - 48 * s}" width="${34 * s}" height="${48 * s}" rx="${12 * s}" fill="${c}"/><circle cx="${x}" cy="${y - 60 * s}" r="${11 * s}" fill="#e6c4a2"/><path d="M${x - 11.5 * s} ${y - 61 * s}a${11.5 * s} ${11.5 * s} 0 0 1 ${23 * s} 0l-${3 * s} -${1 * s}a${9 * s} ${8 * s} 0 0 0 -${17 * s} 0z" fill="#1d2233"/></g>`;
}
function artWeb(v, id) {
  let s =
    svgOpen(id, grad(id, "#e6edf7", "#b7c8e2")) +
    `<rect width="400" height="260" fill="url(#${id})"/><circle cx="350" cy="30" r="90" fill="#fff" opacity=".22"/><ellipse cx="200" cy="232" rx="170" ry="9" fill="${N}" opacity=".16"/>`;
  s += `<rect x="72" y="34" width="256" height="170" rx="10" fill="${N}"/><rect x="80" y="42" width="240" height="152" rx="3" fill="#fff"/><path d="M44 204h312l-16 18H60z" fill="#24467d"/><path d="M44 204h312v3H44z" fill="#3a5f99"/>`;
  s +=
    `<rect x="80" y="42" width="240" height="14" fill="${N}"/><circle cx="89" cy="49" r="2.4" fill="#fff"/>` +
    [246, 264, 282, 300]
      .map((x) => `<rect x="${x}" y="47.5" width="12" height="3" rx="1.5" fill="#fff" opacity=".7"/>`)
      .join("");
  if (v === 0) {
    s += `<rect x="80" y="56" width="240" height="64" fill="#e8eef7"/><rect x="92" y="70" width="72" height="8" rx="2" fill="${N}"/><rect x="92" y="83" width="96" height="4" rx="2" fill="#8aa0c2"/><rect x="92" y="91" width="82" height="4" rx="2" fill="#8aa0c2"/><rect x="92" y="101" width="34" height="10" rx="5" fill="${B}"/>`;
    s += `<rect x="212" y="62" width="96" height="52" rx="3" fill="${L}"/><path d="M218 110l24-26 16 16 10-10 34 20z" fill="#8fa9cf"/><circle cx="292" cy="76" r="6" fill="#fff"/>`;
    s += [0, 1, 2]
      .map((i) => {
        const x = 92 + i * 76;
        return `<rect x="${x}" y="128" width="66" height="56" rx="3" fill="#f1f4f9"/><rect x="${x + 6}" y="134" width="54" height="24" rx="2" fill="${L}"/><rect x="${x + 6}" y="164" width="40" height="4" rx="2" fill="${N}"/><rect x="${x + 6}" y="172" width="30" height="3" rx="1.5" fill="#9aaac2"/>`;
      })
      .join("");
  } else if (v === 1) {
    s +=
      `<rect x="80" y="56" width="44" height="138" fill="#eaf0f8"/>` +
      [0, 1, 2, 3, 4]
        .map(
          (i) =>
            `<rect x="88" y="${68 + i * 16}" width="28" height="5" rx="2.5" fill="${i === 1 ? B : "#9aaac2"}"/>`,
        )
        .join("");
    s += [0, 1, 2]
      .map(
        (i) =>
          `<rect x="${134 + i * 62}" y="64" width="54" height="28" rx="4" fill="${i === 0 ? N : "#e8eef7"}"/><rect x="${142 + i * 62}" y="71" width="24" height="7" rx="2" fill="${i === 0 ? "#fff" : N}"/><rect x="${142 + i * 62}" y="83" width="34" height="3" rx="1.5" fill="${i === 0 ? "#9fb4d6" : "#9aaac2"}"/>`,
      )
      .join("");
    s +=
      `<rect x="134" y="100" width="178" height="10" rx="2" fill="${N}" opacity=".9"/>` +
      [0, 1, 2, 3, 4, 5]
        .map(
          (i) =>
            `<rect x="134" y="${113 + i * 13}" width="178" height="11" fill="${i % 2 ? "#fff" : "#f3f6fa"}"/><rect x="140" y="${117 + i * 13}" width="40" height="3" rx="1.5" fill="#6c7f9f"/><rect x="200" y="${117 + i * 13}" width="26" height="3" rx="1.5" fill="#9aaac2"/><rect x="250" y="${116 + i * 13}" width="${16 + ((i * 37) % 30)}" height="5" rx="2.5" fill="${B}" opacity=".75"/>`,
        )
        .join("");
  } else {
    s += `<rect x="80" y="56" width="240" height="138" fill="#eef3fa"/><circle cx="110" cy="170" r="40" fill="${L}" opacity=".6"/><circle cx="300" cy="80" r="30" fill="${L}" opacity=".6"/>`;
    s +=
      `<rect x="140" y="64" width="120" height="122" rx="6" fill="#fff" stroke="#d5deeb"/><rect x="152" y="74" width="62" height="7" rx="2" fill="${N}"/>` +
      [0, 1, 2, 3]
        .map(
          (i) =>
            `<rect x="152" y="${88 + i * 18}" width="96" height="12" rx="3" fill="#f3f6fa" stroke="#cdd7e6"/>`,
        )
        .join("") +
      `<rect x="152" y="164" width="96" height="14" rx="4" fill="${B}"/>`;
  }
  return s + `</svg>`;
}
function artData(v, id) {
  const r = rnd(7 + v * 13);
  let s =
    svgOpen(id, grad(id, "#eef2f8", "#c8d6ea")) +
    `<rect width="400" height="260" fill="url(#${id})"/><rect x="34" y="28" width="340" height="216" rx="12" fill="${N}" opacity=".1"/><rect x="28" y="20" width="344" height="218" rx="12" fill="#fff"/><rect x="44" y="34" width="96" height="8" rx="2" fill="${N}"/><rect x="44" y="47" width="62" height="4" rx="2" fill="#9aaac2"/>`;
  if (v === 0) {
    s += [0, 1, 2]
      .map(
        (i) =>
          `<rect x="${44 + i * 108}" y="60" width="96" height="36" rx="6" fill="${i === 0 ? N : "#eef2f8"}"/><rect x="${54 + i * 108}" y="69" width="38" height="9" rx="2" fill="${i === 0 ? "#fff" : N}"/><rect x="${54 + i * 108}" y="83" width="58" height="4" rx="2" fill="${i === 0 ? "#9fb4d6" : "#9aaac2"}"/>`,
      )
      .join("");
    s +=
      `<line x1="48" y1="224" x2="232" y2="224" stroke="#cfd8e6"/>` +
      Array.from({ length: 9 }, (_, i) => {
        const h = 30 + r() * 80;
        return `<rect x="${54 + i * 20}" y="${224 - h}" width="13" height="${h}" rx="2" fill="${i === 6 ? B : "#c3d2e8"}"/>`;
      }).join("");
    let pts = [];
    for (let i = 0; i < 7; i++) {
      pts.push(`${252 + i * 17},${206 - i * 11 - r() * 14}`);
    }
    s +=
      `<rect x="246" y="108" width="114" height="118" rx="6" fill="#f6f8fb"/><polyline points="${pts.join(" ")}" fill="none" stroke="${B}" stroke-width="3" stroke-linejoin="round"/>` +
      pts
        .map(
          (p) =>
            `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="3" fill="#fff" stroke="${N}" stroke-width="2"/>`,
        )
        .join("");
  } else if (v === 1) {
    const C = 2 * Math.PI * 46,
      segs = [
        [0.45, N],
        [0.3, B],
        [0.25, L],
      ];
    let off = 0;
    s += segs
      .map(([f, c]) => {
        const t = `<circle cx="118" cy="146" r="46" fill="none" stroke="${c}" stroke-width="24" stroke-dasharray="${f * C} ${C}" stroke-dashoffset="${-off * C}" transform="rotate(-90 118 146)"/>`;
        off += f;
        return t;
      })
      .join("");
    s += segs
      .map(
        ([f, c], i) =>
          `<rect x="186" y="${110 + i * 26}" width="12" height="12" rx="3" fill="${c}"/><rect x="206" y="${113 + i * 26}" width="${50 - i * 8}" height="5" rx="2.5" fill="#6c7f9f"/>`,
      )
      .join("");
    s += Array.from(
      { length: 5 },
      (_, i) =>
        `<rect x="286" y="${102 + i * 24}" width="70" height="10" rx="5" fill="#eef2f8"/><rect x="286" y="${102 + i * 24}" width="${20 + r() * 50}" height="10" rx="5" fill="${i === 0 ? B : "#9fb4d6"}"/>`,
    ).join("");
  } else {
    s +=
      `<rect x="44" y="62" width="312" height="12" rx="2" fill="${N}"/>` +
      Array.from(
        { length: 8 },
        (_, i) =>
          `<rect x="44" y="${78 + i * 19}" width="312" height="16" fill="${i % 2 ? "#fff" : "#f3f6fa"}"/><rect x="52" y="${84 + i * 19}" width="${40 + r() * 30}" height="4" rx="2" fill="#6c7f9f"/><rect x="150" y="${84 + i * 19}" width="30" height="4" rx="2" fill="#9aaac2"/><rect x="240" y="${82 + i * 19}" width="${20 + r() * 100}" height="8" rx="4" fill="${B}" opacity="${0.5 + r() * 0.5}"/>`,
      ).join("");
  }
  return s + `</svg>`;
}
function artPoster(v, id) {
  if (v === 0) {
    let s =
      svgOpen(id, grad(id, N, "#2a5ca8", 1) + grad(id + "w", "#ece8df", "#ddd6c8", 1)) +
      `<rect width="400" height="260" fill="url(#${id}w)"/><rect x="144" y="22" width="124" height="228" fill="#000" opacity=".12"/><rect x="138" y="16" width="124" height="228" fill="url(#${id})"/>`;
    s += Array.from(
      { length: 7 },
      (_, i) => `<path d="M200 244L${150 + i * 17} 16" stroke="#fff" stroke-width="7" opacity=".05"/>`,
    ).join("");
    s += `<path d="M200 46l14 126h-28z" fill="#fff" opacity=".2"/><path d="M178 172h44v8h-44z" fill="#fff" opacity=".25"/><circle cx="200" cy="58" r="22" fill="none" stroke="#fff" stroke-width="1.2" opacity=".35"/>`;
    s += Array.from(
      { length: 14 },
      (_, i) =>
        `<circle cx="${146 + ((i * 53) % 112)}" cy="${26 + ((i * 37) % 70)}" r="1.2" fill="#fff" opacity=".6"/>`,
    ).join("");
    s += `<text x="200" y="146" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-style="italic" font-size="27" fill="#fff">SENSASI</text><text x="200" y="196" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="8.5" font-weight="700" fill="#d5e0ee">Seminar Nasional</text><text x="200" y="207" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="8.5" fill="#d5e0ee">Sistem Informasi Vol. 4</text><rect x="150" y="222" width="100" height="1" fill="#fff" opacity=".4"/><text x="200" y="235" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="8" fill="#fff" opacity=".8">Universitas Pamulang · 2025</text>`;
    return (
      s +
      `<rect x="180" y="8" width="40" height="14" fill="#f2ecdc" opacity=".9" transform="rotate(-4 200 15)"/></svg>`
    );
  }
  if (v === 1) {
    let s =
      svgOpen(id, grad(id, "#0b1a36", "#14305e", 1) + grad(id + "b", N, "#2a5ca8")) +
      `<rect width="400" height="260" fill="url(#${id})"/>`;
    s += [80, 200, 320].map((x) => `<path d="M${x} 0l-40 170h80z" fill="#fff" opacity=".05"/>`).join("");
    s += `<rect x="40" y="26" width="320" height="130" rx="4" fill="url(#${id}b)"/><text x="200" y="98" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-style="italic" font-size="46" fill="#fff">SENSASI</text><text x="200" y="124" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="11" fill="#d5e0ee">Seminar Nasional Sistem Informasi Vol. 4</text>`;
    s += `<path d="M0 156h400v104H0z" fill="#1c3a6c"/><rect x="292" y="128" width="38" height="44" rx="2" fill="#24467d"/>`;
    s +=
      Array.from(
        { length: 12 },
        (_, i) => `<circle cx="${18 + i * 34}" cy="232" r="15" fill="#08142a"/>`,
      ).join("") +
      Array.from({ length: 13 }, (_, i) => `<circle cx="${i * 34}" cy="256" r="16" fill="#050d1c"/>`).join(
        "",
      );
    return s + `</svg>`;
  }
  let s = svgOpen(id) + `<rect width="400" height="260" fill="#dfe7f3"/>`;
  const sq = (x, inner) =>
    `<rect x="${x + 3}" y="64" width="110" height="128" rx="8" fill="${N}" opacity=".1"/><rect x="${x}" y="60" width="110" height="128" rx="8" fill="#fff"/><circle cx="${x + 12}" cy="72" r="5" fill="${L}"/><rect x="${x + 22}" y="70" width="40" height="4" rx="2" fill="#9aaac2"/><g transform="translate(${x + 6} 82)">${inner}</g><rect x="${x + 8}" y="176" width="60" height="4" rx="2" fill="#9aaac2"/>`;
  s += sq(
    22,
    `<rect width="98" height="88" fill="${N}"/><text x="49" y="50" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-style="italic" font-size="19" fill="#fff">SENSASI</text><rect x="24" y="60" width="50" height="3" fill="#9fb4d6"/>`,
  );
  s += sq(
    145,
    `<rect width="98" height="88" fill="${B}"/><text x="49" y="54" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="28" fill="#fff">VOL. 4</text><path d="M0 70h98" stroke="#fff" opacity=".4"/>`,
  );
  s += sq(
    268,
    `<rect width="98" height="88" fill="${L}"/><circle cx="34" cy="36" r="13" fill="${N}"/><rect x="18" y="52" width="32" height="36" rx="12" fill="${N}"/><rect x="58" y="26" width="32" height="6" rx="2" fill="${N}"/><rect x="58" y="38" width="26" height="4" rx="2" fill="${B}"/><rect x="58" y="47" width="30" height="4" rx="2" fill="${B}"/>`,
  );
  return s + `</svg>`;
}
function artVideo(v, id) {
  if (v === 0) {
    let s =
      svgOpen(id, grad(id, "#25487f", "#112752", 1)) +
      `<rect width="400" height="260" fill="url(#${id})"/><rect x="60" y="34" width="280" height="44" rx="4" fill="#fff" opacity=".1"/><rect x="130" y="50" width="140" height="10" rx="3" fill="#fff" opacity=".3"/><path d="M0 182h400v78H0z" fill="#0d2145"/>`;
    s +=
      person(116, 196, 1.15, "#f1ede4") +
      person(200, 196, 1.25, "#5b86c9") +
      person(284, 196, 1.15, "#1b2f55");
    s += `<circle cx="200" cy="118" r="27" fill="#fff" opacity=".93"/><path d="M192 104v28l23-14z" fill="${N}"/><rect y="230" width="400" height="30" fill="#000" opacity=".45"/><line x1="16" y1="245" x2="384" y2="245" stroke="#fff" stroke-opacity=".3" stroke-width="3"/><line x1="16" y1="245" x2="168" y2="245" stroke="#fff" stroke-width="3"/><circle cx="168" cy="245" r="5" fill="#fff"/>`;
    return s + `</svg>`;
  }
  if (v === 1) {
    const r = rnd(29);
    let s =
      svgOpen(id) +
      `<rect width="400" height="260" fill="#111b2e"/><rect x="14" y="14" width="86" height="102" rx="4" fill="#1a2740"/>` +
      Array.from(
        { length: 6 },
        (_, i) =>
          `<rect x="${20 + (i % 2) * 40}" y="${20 + Math.floor(i / 2) * 31}" width="34" height="25" rx="2" fill="${["#2c5aa0", "#5b86c9", "#3e679f", "#8fb0e0", "#24467d", "#6e95cf"][i]}"/>`,
      ).join("");
    s +=
      `<rect x="110" y="14" width="180" height="102" rx="4" fill="#22457e"/>` +
      person(200, 112, 0.95, "#f1ede4") +
      `<circle cx="200" cy="60" r="14" fill="#fff" opacity=".85"/><path d="M196 52v16l13-8z" fill="${N}"/><rect x="300" y="14" width="86" height="102" rx="4" fill="#1a2740"/>` +
      [0, 1, 2, 3]
        .map(
          (i) =>
            `<rect x="308" y="${24 + i * 22}" width="${50 + i * 5}" height="5" rx="2.5" fill="#5b6f92"/><rect x="308" y="${33 + i * 22}" width="70" height="4" rx="2" fill="#2a3a58"/>`,
        )
        .join("");
    s += [0, 1, 2, 3]
      .map((i) => {
        let x = 18,
          out = `<rect x="14" y="${128 + i * 29}" width="372" height="23" rx="3" fill="#18233a"/>`;
        while (x < 370) {
          const w = 30 + r() * 70;
          out += `<rect x="${x}" y="${131 + i * 29}" width="${Math.min(w, 382 - x)}" height="17" rx="3" fill="${i === 3 ? "#4f7a6e" : ["#2c5aa0", "#5b86c9", "#8fb0e0"][i]}" opacity=".9"/>`;
          x += w + 4;
        }
        return out;
      })
      .join("");
    return (
      s +
      `<line x1="214" y1="122" x2="214" y2="248" stroke="#fff" stroke-width="2"/><path d="M208 120h12l-6 7z" fill="#fff"/></svg>`
    );
  }
  let s =
    svgOpen(id, grad(id, "#c9d7ea", "#9db4d8") + grad(id + "s", "#2a5ca8", N, 1)) +
    `<rect width="400" height="260" fill="url(#${id})"/><circle cx="90" cy="70" r="46" fill="#fff" opacity=".25"/><circle cx="320" cy="200" r="60" fill="#fff" opacity=".2"/>`;
  s +=
    `<rect x="146" y="8" width="108" height="246" rx="18" fill="#0b1a36"/><rect x="153" y="16" width="94" height="230" rx="12" fill="url(#${id}s)"/>` +
    person(200, 190, 1, "#f1ede4");
  s +=
    `<rect x="162" y="200" width="70" height="6" rx="3" fill="#fff"/><rect x="162" y="211" width="54" height="5" rx="2.5" fill="#fff" opacity=".7"/>` +
    [120, 142, 164].map((y) => `<circle cx="234" cy="${y}" r="6" fill="#fff" opacity=".85"/>`).join("");
  return s + `</svg>`;
}
function artFlow(v, id) {
  if (v === 0) {
    const m = id + "m";
    let s =
      svgOpen(
        id,
        `<marker id="${m}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${N}"/></marker>`,
      ) + `<rect width="400" height="260" fill="#f7f9fc"/>`;
    s += `<rect x="14" y="22" width="372" height="108" fill="#fff" stroke="#c8d3e3"/><rect x="14" y="130" width="372" height="108" fill="#fff" stroke="#c8d3e3"/><rect x="14" y="22" width="20" height="216" fill="#e6edf7"/><line x1="14" y1="130" x2="34" y2="130" stroke="#c8d3e3"/>`;
    const ln = (d) => `<path d="${d}" fill="none" stroke="${N}" stroke-width="1.6" marker-end="url(#${m})"/>`;
    const task = (x, y) =>
      `<rect x="${x}" y="${y}" width="64" height="32" rx="7" fill="#fff" stroke="${N}" stroke-width="1.6"/><rect x="${x + 12}" y="${y + 12}" width="40" height="4" rx="2" fill="${B}"/><rect x="${x + 12}" y="${y + 19}" width="26" height="3" rx="1.5" fill="#9aaac2"/>`;
    s +=
      `<circle cx="60" cy="76" r="11" fill="#fff" stroke="${N}" stroke-width="2"/>` +
      ln("M71 76h20") +
      task(92, 60) +
      ln("M156 76h22") +
      `<path d="M196 58l18 18-18 18-18-18z" fill="#fff" stroke="${N}" stroke-width="1.6"/><path d="M190 70l12 12M202 70l-12 12" stroke="${N}" stroke-width="1.4"/>` +
      ln("M214 76h22") +
      task(238, 60) +
      ln("M302 76h24") +
      `<circle cx="338" cy="76" r="11" fill="#fff" stroke="${N}" stroke-width="4"/>`;
    s +=
      ln("M196 94v74h-6") +
      task(124, 168) +
      ln("M188 184h0") +
      ln("M188 184h56") +
      task(246, 168) +
      ln("M278 168v-58");
    return s + `</svg>`;
  }
  if (v === 1) {
    const r = rnd(41);
    let s =
      svgOpen(id) +
      `<rect width="400" height="260" fill="#fff"/><rect x="0" y="0" width="400" height="26" fill="${N}"/>` +
      Array.from(
        { length: 6 },
        (_, i) =>
          `<rect x="${110 + i * 46}" y="10" width="22" height="5" rx="2.5" fill="#fff" opacity=".7"/>`,
      ).join("");
    s += Array.from(
      { length: 7 },
      (_, i) => `<line x1="${100 + i * 46}" y1="26" x2="${100 + i * 46}" y2="250" stroke="#e3e9f2"/>`,
    ).join("");
    let x0 = 104;
    s += Array.from({ length: 7 }, (_, i) => {
      const y = 40 + i * 30,
        w = 50 + r() * 70,
        x = Math.min(x0, 330 - w);
      x0 = x + w * 0.6;
      return `<rect x="16" y="${y + 5}" width="${46 + r() * 24}" height="5" rx="2.5" fill="#6c7f9f"/><rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${[N, B, "#7fa6e3"][i % 3]}"/>`;
    }).join("");
    return (
      s +
      `<line x1="262" y1="26" x2="262" y2="250" stroke="${B}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="262" cy="30" r="4" fill="${B}"/></svg>`
    );
  }
  const r = rnd(53);
  let s = svgOpen(id) + `<rect width="400" height="260" fill="#e9e4da"/>`;
  s += [20, 148, 276]
    .map(
      (x, c) =>
        `<rect x="${x}" y="18" width="104" height="226" rx="8" fill="#fff" opacity=".55"/><rect x="${x + 10}" y="28" width="${50 + c * 6}" height="7" rx="2" fill="${N}"/>` +
        Array.from({ length: 4 - (c % 2) }, (_, k) => {
          const a = (r() - 0.5) * 6;
          return `<g transform="rotate(${a.toFixed(1)} ${x + 52} ${66 + k * 46})"><rect x="${x + 10}" y="${46 + k * 46}" width="84" height="38" rx="3" fill="${["#f6ecb0", "#d5e3f5", "#fff", "#f3d9d0"][(k + c) % 4]}"/><rect x="${x + 18}" y="${55 + k * 46}" width="56" height="4" rx="2" fill="#4b5d7d"/><rect x="${x + 18}" y="${64 + k * 46}" width="40" height="3" rx="1.5" fill="#8b98ad"/></g>`;
        }).join(""),
    )
    .join("");
  return s + `</svg>`;
}
const ART = { web: artWeb, data: artData, poster: artPoster, video: artVideo, flow: artFlow };
const art = (t, v = 0) => ART[t](v, "a" + gid++);

function brush(seed, op = 1) {
  const r = rnd(seed),
    w = 600,
    h = 170,
    n = 46;
  let top = [],
    bot = [];
  for (let i = 0; i <= n; i++) {
    const x = 14 + (i * (w - 28)) / n,
      t = Math.pow(Math.sin((Math.PI * i) / n), 0.45),
      j = i === 0 || i === n ? 16 : 7;
    top.push(`${(x + (r() - 0.5) * j).toFixed(1)},${(h / 2 - h * 0.4 * t + (r() - 0.5) * j).toFixed(1)}`);
    bot.unshift(`${(x + (r() - 0.5) * j).toFixed(1)},${(h / 2 + h * 0.4 * t + (r() - 0.5) * j).toFixed(1)}`);
  }
  let bristle = "";
  for (let k = 0; k < 9; k++) {
    const y = h * 0.18 + r() * h * 0.64;
    bristle += `<path d="M${40 + r() * 60} ${y.toFixed(1)}L${520 + r() * 60} ${(y + (r() - 0.5) * 8).toFixed(1)}" stroke="#fff" stroke-opacity=".1" stroke-width="${(1 + r() * 2.5).toFixed(1)}" stroke-dasharray="${(20 + r() * 80).toFixed(0)} ${(4 + r() * 14).toFixed(0)}"/>`;
  }
  return `<div class="brushwrap" aria-hidden="true"><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="M${top.join("L")}L${bot.join("L")}Z" fill="var(--brush)" opacity="${op}"/>${bristle}</svg></div>`;
}
function torn(seed) {
  const r = rnd(seed);
  let p = "M0 18";
  for (let x = 0; x <= 1200; x += 14) {
    p += `L${x} ${(3 + r() * 12).toFixed(1)}`;
  }
  p += "L1200 18Z";
  return `<svg class="torn" viewBox="0 0 1200 18" preserveAspectRatio="none" aria-hidden="true"><path d="${p}" fill="var(--navy)"/></svg>`;
}

function sky(id, a, b) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
}
function artCampus(v, id) {
  if (v === 0) {
    let s =
      svgOpen(id, sky(id, "#cfdcef", "#f1efe9")) +
      `<rect width="400" height="260" fill="url(#${id})"/><circle cx="330" cy="54" r="22" fill="#fff" opacity=".8"/><path d="M0 214h400v46H0z" fill="#b9c8dd"/><path d="M0 222h400v38H0z" fill="#9fb3cf"/>`;
    s += `<rect x="96" y="92" width="208" height="124" fill="#fff"/><rect x="96" y="92" width="208" height="124" fill="${N}" opacity=".04"/><rect x="250" y="92" width="54" height="124" fill="${N}" opacity=".08"/><rect x="86" y="80" width="228" height="14" fill="${N}"/><rect x="170" y="56" width="60" height="26" fill="${B}"/><rect x="166" y="52" width="68" height="6" fill="${N}"/>`;
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 6; c++) {
        if (c === 2 || c === 3) {
          if (r < 2)
            s += `<rect x="${110 + c * 32}" y="${104 + r * 30}" width="20" height="18" rx="2" fill="${L}"/>`;
        } else
          s += `<rect x="${110 + c * 32}" y="${104 + r * 30}" width="20" height="18" rx="2" fill="${L}"/>`;
      }
    s += `<rect x="178" y="166" width="44" height="50" fill="${N}"/><rect x="184" y="172" width="14" height="44" fill="#24467d"/><rect x="202" y="172" width="14" height="44" fill="#24467d"/>`;
    s += [
      [52, 180, 34],
      [80, 196, 22],
      [346, 184, 30],
      [320, 200, 20],
    ]
      .map(
        ([x, y, r]) =>
          `<rect x="${x - 3}" y="${y}" width="6" height="${216 - y}" fill="#3d4a5e"/><circle cx="${x}" cy="${y - r * 0.4}" r="${r}" fill="${B}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.6}" r="${r * 0.6}" fill="#5b86c9"/>`,
      )
      .join("");
    return (
      s +
      `<line x1="200" y1="20" x2="200" y2="52" stroke="${N}" stroke-width="2"/><path d="M201 20h20l-4 6 4 6h-20z" fill="#d33"/></svg>`
    );
  }
  let s =
    svgOpen(id) +
    `<rect width="400" height="260" fill="#eef2f8"/><rect x="0" y="196" width="400" height="64" fill="#d8e1ee"/>`;
  s +=
    `<rect x="96" y="30" width="190" height="112" rx="4" fill="${N}"/><rect x="102" y="36" width="178" height="100" fill="#fff"/><rect x="114" y="48" width="80" height="8" rx="2" fill="${N}"/><rect x="114" y="62" width="110" height="4" rx="2" fill="#9aaac2"/>` +
    [0, 1, 2, 3]
      .map(
        (i) =>
          `<rect x="${120 + i * 22}" y="${126 - (18 + i * 14)}" width="14" height="${18 + i * 14}" fill="${i === 3 ? B : L}"/>`,
      )
      .join("") +
    `<path d="M216 120c14-30 30-36 52-50" stroke="${B}" stroke-width="3" fill="none"/>`;
  s +=
    person(330, 200, 1.15, N) +
    `<path d="M318 150l-22-14" stroke="#e6c4a2" stroke-width="6" stroke-linecap="round"/>`;
  s += Array.from(
    { length: 6 },
    (_, i) =>
      `<circle cx="${40 + i * 58}" cy="222" r="15" fill="#1d2233"/><rect x="${22 + i * 58}" y="232" width="36" height="30" rx="12" fill="${["#1b2f55", "#2c5aa0", "#3e5b82"][i % 3]}"/>`,
  ).join("");
  return s + `</svg>`;
}
function artShop(v, id) {
  let s = svgOpen(id, sky(id, "#e9eef6", "#d4deec")) + `<rect width="400" height="260" fill="url(#${id})"/>`;
  const r = rnd(83);
  for (let row = 0; row < 3; row++) {
    s += `<rect x="20" y="${40 + row * 48}" width="360" height="6" fill="#8a9ab3"/>`;
    let x = 26;
    while (x < 370) {
      const w = 14 + r() * 16,
        h = 18 + r() * 18;
      s += `<rect x="${x}" y="${40 + row * 48 - h}" width="${Math.min(w, 374 - x)}" height="${h}" rx="2" fill="${["#2c5aa0", "#5b86c9", "#0f2a55", "#8fb0e0", "#c9d7ea", "#e7b9a8"][Math.floor(r() * 6)]}"/>`;
      x += w + 3;
    }
  }
  s += `<path d="M0 180h400v80H0z" fill="#c3cfe0"/>` + person(250, 186, 1.2, N);
  s += `<rect x="40" y="176" width="320" height="84" rx="6" fill="${N}"/><rect x="40" y="176" width="320" height="8" fill="#24467d"/>`;
  s += `<rect x="96" y="134" width="64" height="44" rx="4" fill="#1d2233"/><rect x="101" y="139" width="54" height="32" rx="2" fill="#8fb0e0"/><rect x="106" y="146" width="30" height="4" fill="#fff"/><rect x="106" y="154" width="40" height="3" fill="#fff" opacity=".7"/><rect x="122" y="178" width="12" height="6" fill="#1d2233"/>`;
  return (
    s +
    `<rect x="300" y="160" width="40" height="18" rx="3" fill="#5b86c9"/><rect x="306" y="150" width="26" height="12" rx="2" fill="#e7b9a8"/></svg>`
  );
}
function artOffice(v, id) {
  let s =
    svgOpen(id) +
    `<rect width="400" height="260" fill="#e6ebf3"/><rect x="0" y="190" width="400" height="70" fill="#c8d3e3"/>`;
  s +=
    `<rect x="40" y="30" width="190" height="120" rx="3" fill="#1f4f96"/>` +
    Array.from(
      { length: 10 },
      (_, i) =>
        `<line x1="${40 + i * 19}" y1="30" x2="${40 + i * 19}" y2="150" stroke="#fff" stroke-opacity=".12"/>`,
    ).join("") +
    Array.from(
      { length: 6 },
      (_, i) =>
        `<line x1="40" y1="${30 + i * 20}" x2="230" y2="${30 + i * 20}" stroke="#fff" stroke-opacity=".12"/>`,
    ).join("");
  s +=
    `<path d="M58 120h154M70 120c20-40 110-40 130 0" stroke="#fff" stroke-width="2" fill="none"/>` +
    [86, 108, 130, 152, 174]
      .map(
        (x) =>
          `<line x1="${x}" y1="${120 - Math.sqrt(Math.max(0, 1600 - ((x - 135) * 0.65) ** 2)) * 0.7}" x2="${x}" y2="120" stroke="#fff" stroke-width="1.4"/>`,
      )
      .join("") +
    `<rect x="54" y="132" width="60" height="4" fill="#fff" opacity=".6"/>`;
  s +=
    `<rect x="252" y="40" width="110" height="80" rx="3" fill="#fff"/><rect x="262" y="52" width="60" height="6" fill="${N}"/>` +
    [0, 1, 2, 3]
      .map(
        (i) =>
          `<rect x="${264 + i * 22}" y="${110 - (14 + i * 10)}" width="14" height="${14 + i * 10}" fill="${i === 2 ? B : L}"/>`,
      )
      .join("");
  s += `<rect x="30" y="176" width="340" height="12" rx="3" fill="${N}"/><rect x="46" y="188" width="10" height="72" fill="${N}"/><rect x="344" y="188" width="10" height="72" fill="${N}"/>`;
  s += `<rect x="150" y="134" width="96" height="42" rx="4" fill="#1d2233"/><rect x="155" y="139" width="86" height="34" rx="2" fill="#8fb0e0"/><path d="M140 176h116l-6 -4H146z" fill="#3a4a63"/>`;
  s += `<rect x="270" y="160" width="58" height="16" fill="#fff" transform="rotate(-6 299 168)"/><rect x="276" y="156" width="58" height="16" fill="#f4f1ea" transform="rotate(4 305 164)"/><rect x="70" y="150" width="20" height="26" rx="3" fill="#5b86c9"/><circle cx="80" cy="140" r="14" fill="#3d6a5a"/>`;
  return s + `</svg>`;
}
function artTheater(v, id) {
  let s = svgOpen(id, sky(id, "#081428", "#14305e")) + `<rect width="400" height="260" fill="url(#${id})"/>`;
  s +=
    `<path d="M0 0h400v24H0z" fill="#0b1f40"/><path d="M0 0h90c-10 60-20 120-40 200H0z" fill="#1f4f96"/><path d="M400 0H310c10 60 20 120 40 200h50z" fill="#1f4f96"/>` +
    [20, 46, 70]
      .map((x) => `<path d="M${x} 0c-4 60-8 130-14 200" stroke="#0f2a55" stroke-width="3" fill="none"/>`)
      .join("") +
    [380, 354, 330]
      .map((x) => `<path d="M${x} 0c4 60 8 130 14 200" stroke="#0f2a55" stroke-width="3" fill="none"/>`)
      .join("");
  s +=
    `<path d="M160 0l-50 190h180L240 0z" fill="#fff" opacity=".07"/><path d="M60 180h280l30 30H30z" fill="#24467d"/>` +
    person(200, 186, 1.1, "#f1ede4") +
    person(150, 186, 0.95, "#5b86c9");
  s += Array.from(
    { length: 13 },
    (_, i) =>
      `<circle cx="${i * 32 + 6}" cy="236" r="15" fill="#050d1c"/><rect x="${i * 32 - 12}" y="246" width="36" height="20" rx="10" fill="#050d1c"/>`,
  ).join("");
  return (
    s + `<path d="M60 220h280" stroke="#e8d27a" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/></svg>`
  );
}
function artEvent(v, id) {
  if (v === 0) {
    let s =
      svgOpen(id, sky(id, "#1b3a6b", "#0d2145")) +
      `<rect width="400" height="260" fill="url(#${id})"/><rect x="90" y="24" width="220" height="92" rx="4" fill="#d5e0ee"/><rect x="104" y="40" width="110" height="10" rx="2" fill="${N}"/><rect x="104" y="56" width="140" height="5" rx="2" fill="#6c7f9f"/><rect x="230" y="68" width="66" height="38" fill="${B}" opacity=".6"/>` +
      person(330, 150, 0.9, "#f1ede4");
    for (let r = 0; r < 3; r++)
      s += Array.from(
        { length: 10 },
        (_, i) =>
          `<circle cx="${20 + i * 40 + (r % 2) * 20}" cy="${170 + r * 32}" r="${12 + r * 2}" fill="#1d2233"/><rect x="${20 + i * 40 + (r % 2) * 20 - 16 - r * 2}" y="${180 + r * 32}" width="${32 + r * 4}" height="30" rx="12" fill="${["#2c5aa0", "#3e5b82", "#f1ede4", "#1b2f55"][(i + r) % 4]}"/>`,
      ).join("");
    return s + `</svg>`;
  }
  if (v === 1) {
    let s =
      svgOpen(id) +
      `<rect width="400" height="260" fill="#e9edf4"/><rect x="0" y="0" width="400" height="80" fill="#dfe6f0"/><rect x="260" y="16" width="110" height="52" rx="3" fill="#fff"/><rect x="270" y="26" width="50" height="6" fill="${N}"/><rect x="270" y="38" width="80" height="4" fill="#9aaac2"/>`;
    s += [70, 145, 220, 295]
      .map((x, i) => person(x, 150, 1, ["#1b2f55", "#2c5aa0", "#f1ede4", "#3e5b82"][i]))
      .join("");
    s +=
      `<rect x="30" y="140" width="340" height="16" rx="4" fill="${N}"/><path d="M40 156h320l-10 100H50z" fill="#24467d"/>` +
      [80, 150, 220, 290]
        .map(
          (x) =>
            `<rect x="${x}" y="126" width="40" height="14" fill="#fff" transform="rotate(-3 ${x + 20} 133)"/>`,
        )
        .join("") +
      `<rect x="176" y="118" width="48" height="22" rx="2" fill="#1d2233"/>`;
    return s + `</svg>`;
  }
  let s =
    svgOpen(id, sky(id, "#2c5aa0", "#0f2a55")) +
    `<rect width="400" height="260" fill="url(#${id})"/>` +
    Array.from(
      { length: 30 },
      (_, i) =>
        `<circle cx="${(i * 67) % 400}" cy="${(i * 41) % 140}" r="${1 + (i % 3)}" fill="#fff" opacity=".35"/>`,
    ).join("");
  s += `<text x="200" y="56" text-anchor="middle" font-family="DM Serif Display,Georgia,serif" font-style="italic" font-size="30" fill="#fff" opacity=".9">Terima kasih</text>`;
  s += [60, 110, 160, 210, 260, 310, 350]
    .map((x, i) =>
      person(
        x,
        250,
        1.25 - (i % 2) * 0.1,
        ["#f1ede4", "#1b2f55", "#8fb0e0", "#f1ede4", "#1b2f55", "#5b86c9", "#f1ede4"][i],
      ),
    )
    .join("");
  return (
    s +
    `<rect x="10" y="10" width="380" height="240" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/></svg>`
  );
}
function artMap(v, id) {
  let s =
    svgOpen(id) +
    `<rect width="400" height="260" fill="#dfe7d8"/><path d="M0 40c80 20 120-10 200 10s140 30 200 0v-50H0z" fill="#b9d0e8"/>`;
  s += `<path d="M-10 170c60-30 110 20 170-10s90-60 150-40 80 30 100 20" stroke="#b9d0e8" stroke-width="12" fill="none"/>`;
  s += `<path d="M0 120h400M120 0v260M280 0v260M0 210l400-80" stroke="#fff" stroke-width="5" fill="none"/><path d="M0 120h400M120 0v260M280 0v260" stroke="#e9ece4" stroke-width="1" fill="none"/>`;
  s += [
    [40, 70, 50, 30],
    [150, 60, 90, 40],
    [300, 150, 70, 40],
    [150, 140, 100, 50],
    [30, 220, 70, 30],
  ]
    .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#cfd9c6"/>`)
    .join("");
  s += `<ellipse cx="200" cy="148" rx="18" ry="6" fill="#000" opacity=".15"/><path d="M200 146s-24-24-24-42a24 24 0 0148 0c0 18-24 42-24 42z" fill="${N}"/><circle cx="200" cy="104" r="9" fill="#fff"/>`;
  return (
    s +
    `<rect x="226" y="88" width="118" height="30" rx="15" fill="#fff"/><text x="285" y="108" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="700" fill="${N}">Serang, Banten</text></svg>`
  );
}
Object.assign(ART, {
  campus: artCampus,
  shop: artShop,
  office: artOffice,
  theater: artTheater,
  event: artEvent,
  map: artMap,
});

function tear(seed) {
  const r = rnd(seed);
  let L = [],
    W = [];
  for (let y = 0; y <= 600; y += 10) {
    const x = 60 + Math.sin(y / 80) * 22 + (r() - 0.5) * 18;
    L.push(`${x.toFixed(1)},${y}`);
    W.push(`${(x - 5 - r() * 7).toFixed(1)},${y}`);
  }
  let tex = "";
  for (let k = 0; k < 14; k++) {
    const y = r() * 600;
    tex += `<path d="M${90 + r() * 60} ${y.toFixed(0)}l${(200 + r() * 120).toFixed(0)} ${((r() - 0.5) * 40).toFixed(0)}" stroke="#fff" stroke-opacity=".05" stroke-width="${(2 + r() * 8).toFixed(1)}"/>`;
  }
  return `<div class="tear" aria-hidden="true"><svg viewBox="0 0 400 600" preserveAspectRatio="none"><path d="M${W.join("L")}L420,600L420,0Z" fill="#fff" opacity=".92"/><path d="M${L.join("L")}L420,600L420,0Z" fill="var(--navy)"/>${tex}</svg></div>`;
}
const wash = (seed, cls) =>
  brush(seed).replace('class="brushwrap"', `class="brushwrap ${cls}"`).replace("var(--brush)", "var(--wash)");

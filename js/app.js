/* =========================================================
   app.js — ikon, susunan halaman, dan interaksi
   ========================================================= */

/* ---------- ikon ---------- */
const IC = {
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  chart: "M5 20V11M11 20V5M17 20v-6M3 20h18",
  pen: "M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3",
  video: "M3 6h13v12H3zM16 10l5-3v10l-5-3",
  layers: "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6",
  cal: "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4-6 8-6s7 2 8 6",
  tool: "M15 4a5 5 0 00-5 6l-6 6 3 3 6-6a5 5 0 006-5l-3 3-3-1-1-3z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M5 3h4l2 5-3 2a11 11 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z",
  pin: "M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM12 12a2 2 0 100-4 2 2 0 000 4z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  brief: "M3 8h18v12H3zM8 8V5h8v3M3 13h18",
  users:
    "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M16 4.5a3.5 3.5 0 010 6.5M18 15c2 .6 3.4 2.2 4 5",
  github:
    "M9 19c-4 1.5-4-2-6-2.5M15 22v-3.5a3 3 0 00-.9-2.4c3-.3 6.1-1.5 6.1-6.6a5.1 5.1 0 00-1.4-3.6 4.8 4.8 0 00-.1-3.6s-1.1-.3-3.7 1.4a12.7 12.7 0 00-6.6 0C5.8 1 4.7 1.3 4.7 1.3a4.8 4.8 0 00-.1 3.6 5.1 5.1 0 00-1.4 3.6c0 5.1 3.1 6.3 6.1 6.6a3 3 0 00-.9 2.4V22",
  linkedin:
    "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 100 4 2 2 0 000-4z",
  insta:
    "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zM16 11.4A4 4 0 1112.6 8 4 4 0 0116 11.4zM17.5 6.5h.01",
  idea: "M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z",
  check: "M4 12l5 5L20 6",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5",
  flag: "M5 21V4h11l-2 4 2 4H5",
  cam: "M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 100-8 4 4 0 000 8z",
  star: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",
  doc: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  shop: "M4 7h16l-1 13H5zM9 7a3 3 0 016 0",
  clip: "M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12h8M8 16h5",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  heart: "M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z",
  table: "M3 5h18v14H3zM3 10h18M3 15h18M9 5v14",
  play: "M8 5v14l11-7z",
  ext: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  terminal: "M3 5h18v14H3zM7 10l3 2-3 2M12 15h5",
  scissors:
    "M6 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12",
  palette:
    "M12 3a9 9 0 100 18c.8 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 005-5c0-4.3-4-7.9-9-7.9zM7.5 12h.01M9.5 8h.01M14.5 8h.01M16.5 12h.01",
  shapes: "M4 4h7v7H4zM17.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM4 21l3.5-6 3.5 6zM14 14h7v7h-7z",
};
const ic = (n, c = "") =>
  `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- helper kecil ---------- */
const $ = (sel) => document.querySelector(sel);
const app = $("#app");
const tags = (list) => `<div class="project-tags">${list.map((t) => `<span>${t}</span>`).join("")}</div>`;
const bullets = (list) => (list.length ? `<ul>${list.map((p) => `<li>${p}</li>`).join("")}</ul>` : "");
const isImg = (t) => typeof t === "string" && t.includes("/");
/* gambar: "contain" = gambar tegak ditaruh utuh di atas latar blur */
const pic = (src, alt = "", contain = false, fit = false) =>
  `<span class="pic${contain ? " contain" : ""}${fit ? " fit" : ""}"${contain ? ` style="--bg:url('${new URL(src, location.href).href}')"` : ""}><img src="${src}" alt="${alt}" loading="lazy" decoding="async"></span>`;
const thumbOf = (p) =>
  p.cover ? pic(p.cover, p.title, p.shape === "portrait", p.coverFit) : art(p.art, p.v);
const MARQUEE = [
  "Web Development",
  "Graphic Design",
  "Video Editing",
  "Data Analyst",
  "Project Management",
  "Photography",
  "Administrasi",
];
const marquee = (words, cls = "") =>
  `<div class="marquee ${cls}" aria-hidden="true"><div class="marquee-inner">${[0, 1]
    .map(() => `<div class="marquee-group">${words.map((w) => `<span>${w}</span><i>✦</i>`).join("")}</div>`)
    .join("")}</div></div>`;
const FEATURED = ["sportz", "spk-toko-bintang", "hi-kopi", "sensasi", "rumah-konseling", "workshop-hmsi"];

/* =========================================================
   HALAMAN UTAMA (satu halaman panjang)
   ========================================================= */
function heroSection() {
  const stats = [
    ["3.77", "IPK dari 4.00"],
    ["7", "Semester"],
    [String(ORGS.length), "Organisasi & kepanitiaan"],
    [String(PROJECTS.length), "Project & karya"],
  ];
  return `
  <section class="hero" id="home">
    <div class="hero-bg-text" aria-hidden="true">PORTOFOLIO</div>
    <div class="hero-inner">
      <div class="hero-text">
        <span class="hero-hello">Halo, saya</span>
        <h1 class="hero-title">Fahira<br>Febriana</h1>
        <p class="hero-role"><span>Information System Student</span><span class="sep">·</span><span>Universitas Pamulang Kampus Serang</span></p>
        <p class="hero-desc">Menggabungkan analisis proses bisnis, pengembangan sistem, dan konten digital kreatif
        untuk membuat kegiatan dan sistem berjalan lebih rapi.</p>
        <div class="hero-actions">
          <a href="#project" class="btn btn-pill">Lihat Proyek ${ic("arrow")}</a>
          <a href="#contact" class="btn btn-pill btn-outline">Hubungi Saya</a>
        </div>
        <div class="hero-stats">
          ${stats.map(([n, l]) => `<div><strong data-count="${n}">${n}</strong><span>${l}</span></div>`).join("")}
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-glow" aria-hidden="true"></div>
        <img src="${IMG.home}" alt="Foto Fahira Febriana" class="hero-photo" width="499" height="647">
      </div>
    </div>
  </section>`;
}

function aboutSection() {
  return `
  <section class="about" id="about">
    <div class="about-inner">
      <div class="about-photo-card">
        <div class="about-avatar"><img src="${IMG.about}" alt="Foto Fahira Febriana" width="430" height="580"></div>
        <span class="name-badge">FAHIRA FEBRIANA</span>
        <span class="about-role">Information System Student</span>
        <span class="about-loc">${ic("pin")} Serang, Banten</span>
        <div class="about-soc">${CONTACT.filter((c) =>
          ["mail", "linkedin", "github", "insta"].includes(c.icon),
        )
          .map(
            (c) => `<a href="${c.href}" target="_blank" rel="noopener" aria-label="${c.k}">${ic(c.icon)}</a>`,
          )
          .join("")}</div>
      </div>
      <div class="about-card">
        <h2 class="section-title">Tentang Saya</h2>
        <p class="about-text">
          <strong>Mahasiswa aktif semester 7</strong> Program Studi Sistem Informasi di Universitas Pamulang
          Kampus Serang dengan IPK 3.77. <strong>Tertarik pada analisis proses bisnis, pengembangan sistem,
          media digital, dan administrasi.</strong> Aktif terlibat dalam organisasi dan kepanitiaan acara
          membuat saya terbiasa bekerja secara terstruktur, berkoordinasi dengan tim, serta mengelola kegiatan
          dari perencanaan hingga pelaksanaan. <strong>Terbuka untuk peluang magang atau proyek profesional</strong>
          untuk memberikan kontribusi nyata dan solusi yang efisien.
        </p>
        <div class="mini-edu">
          ${EDUCATION.map(
            (e) => `
            <div class="mini-edu-item">
              <div class="mini-edu-badge">${e.school[0]}</div>
              <div>
                <span class="mini-edu-date">${e.date}</span>
                <strong>${e.school.split(",")[0]}</strong>
                <span class="mini-edu-sub">${e.major}</span>
              </div>
            </div>`,
          ).join("")}
        </div>
        <div class="mini-grid">
          <div>
            <h3>Tools</h3>
            <div class="tool-icons">
              ${TOOLS.map((t) => `<span class="tool-chip">${t.img ? `<span class="tool-icon tool-logo"><img src="${t.img}" alt="Logo ${t.name}" width="30" height="30"></span>` : `<span class="tool-icon tool-logo" style="color:${t.color}">${ic(t.icon)}</span>`}<small>${t.name}</small></span>`).join("")}
            </div>
          </div>
          <div>
            <h3>Skills</h3>
            ${tags(["Desain Grafis", "Video Editing", "Photography", "Project Management", "Administrasi", "Data Analyst", "Web Development"])}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function educationSection() {
  return `
  <section class="education" id="education">
    <div class="section-head">
      <h2 class="section-title light">Education</h2>
      <p class="section-sub">Perjalanan akademik yang membentuk cara saya berpikir dan bekerja.</p>
    </div>
    <div class="timeline">
      ${EDUCATION.map(
        (e) => `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-card">
            <span class="timeline-date">${e.date}</span>
            <h3>${e.school}</h3>
            <p>${e.major} — ${e.desc}</p>
            ${bullets(e.points)}
            ${e.gpa ? `<span class="gpa-chip">${e.gpa}</span>` : ""}
          </div>
        </div>`,
      ).join("")}
    </div>
  </section>`;
}

function skillSection() {
  return `
  <section class="skill" id="skill">
    <div class="section-head">
      <h2 class="section-title light">Skill</h2>
      <p class="section-sub">Kemampuan yang terus saya asah di bidang teknologi, media digital, dan manajemen kegiatan.</p>
    </div>
    <div class="skill-grid">
      ${SKILLS.map(
        (s) => `
        <div class="skill-item">
          <span class="skill-ic">${ic(s.icon)}</span>
          <div class="skill-body">
            <div class="skill-top"><span>${s.name}</span><span class="skill-pct">${s.pct}%</span></div>
            <p class="skill-tools">${s.tools}</p>
            <div class="skill-bar"><div class="skill-fill" style="width:${s.pct}%"></div></div>
          </div>
        </div>`,
      ).join("")}
    </div>
    <div class="lang-row">
      <h3>Bahasa</h3>
      ${LANGS.map(([n, l]) => `<span class="lang-pill">${n} <span>· ${l}</span></span>`).join("")}
    </div>
  </section>`;
}

function expCard(e) {
  return `
    <article class="row-card">
      <div class="row-side">
        <span class="exp-date">${e.when}</span>
        <strong>${e.org}</strong>
        <small>${e.place}${e.type ? ` · ${e.type}` : ""}</small>
      </div>
      <div class="row-main">
        <h3>${e.role}</h3>
        ${bullets(e.points)}
        ${e.link ? `<a class="exp-link" href="#${e.link}">Lihat project ${ic("arrow")}</a>` : ""}
      </div>
    </article>`;
}

function experienceSection() {
  return `
  <section class="experience" id="experience">
    <div class="section-head">
      <h2 class="section-title light">Experience</h2>
      <p class="section-sub">Pengalaman kerja dan magang.</p>
    </div>
    <div class="row-list">${EXPERIENCE.map(expCard).join("")}</div>
  </section>`;
}

function organizationSection() {
  return `
  <section class="organization" id="organization">
    <div class="section-head">
      <h2 class="section-title light">Organization &amp; Committee</h2>
      <p class="section-sub">Pengalaman organisasi dan kepanitiaan yang melatih koordinasi tim.</p>
    </div>
    <div class="row-list">${ORGS.map(expCard).join("")}</div>
  </section>`;
}

function projectCard(p) {
  const c = CATK[p.cat];
  return `
    <a class="project-card" href="#${p.id}" data-cat="${p.cat}" data-cursor="Lihat">
      <div class="project-thumb">${thumbOf(p)}</div>
      <span class="project-cat">${c.label}</span>
      <h3>${p.title}</h3>
      <p>${p.sub}</p>
      ${tags(p.tools.length > 2 ? [...p.tools.slice(0, 2), "+" + (p.tools.length - 2)] : p.tools)}
      <span class="project-more">Lihat Detail ${ic("arrow")}</span>
    </a>`;
}

function worksStrip() {
  const list = FEATURED.map((id) => PJ[id]).filter(Boolean);
  return `
    <div class="works" id="works">
      <div class="works-track">
        <div class="works-intro">
          <span class="works-kicker">Selected Works</span>
          <h3>Karya<br>Pilihan</h3>
          <p>Geser atau scroll untuk melihat ${ic("arrow")}</p>
        </div>
        ${list
          .map(
            (p, i) => `
          <a class="work-card" href="#${p.id}" data-cursor="Buka">
            <div class="work-img">${thumbOf(p)}</div>
            <div class="work-meta">
              <span class="work-no">${String(i + 1).padStart(2, "0")}</span>
              <div><b>${p.title}</b><small>${CATK[p.cat].label} · ${p.year}</small></div>
              <span class="work-go">${ic("arrow")}</span>
            </div>
          </a>`,
          )
          .join("")}
      </div>
      <div class="works-nav">
        <button type="button" data-works="-1" aria-label="Karya sebelumnya">${ic("back")}</button>
        <span class="works-prog"><i></i></span>
        <button type="button" data-works="1" aria-label="Karya berikutnya">${ic("arrow")}</button>
      </div>
    </div>`;
}

function projectSection() {
  return `
  <section class="project" id="project">
    <div class="section-head">
      <h2 class="section-title light">Project</h2>
      <p class="section-sub">Beberapa proyek dan karya yang pernah saya kerjakan. Klik kartu untuk melihat detailnya.</p>
    </div>
    ${worksStrip()}
    <div class="section-head all-head">
      <h3 class="all-title">Semua Project</h3>
    </div>
    <div class="filter" role="group" aria-label="Filter kategori">
      <button type="button" class="on" data-filter="all">Semua</button>
      ${CATS.map((c) => `<button type="button" data-filter="${c.key}">${c.label}</button>`).join("")}
    </div>
    <div class="project-grid" id="projectGrid">${PROJECTS.map(projectCard).join("")}</div>
  </section>`;
}

function contactSection() {
  const find = (k) => CONTACT.find((c) => c.k === k);
  return `
  <section class="contact" id="contact">
    <div class="contact-inner">
      <div class="contact-info">
        <h2 class="section-title light">Contact</h2>
        <p class="section-sub">Tertarik berkolaborasi atau ingin bertanya? Silakan hubungi saya.</p>
        <ul class="contact-list">
          ${CONTACT.map((c) => `<li><span class="ci-ic">${ic(c.icon)}</span><div><span>${c.k}</span>${c.href ? `<a href="${c.href}" target="_blank" rel="noopener">${c.v}</a>` : c.v}</div></li>`).join("")}
        </ul>
      </div>
      <form class="contact-form" id="contactForm" novalidate>
        <div class="form-row">
          <input type="text" id="cName" name="name" placeholder="Nama" autocomplete="name" required>
          <input type="email" id="cEmail" name="email" placeholder="Email" autocomplete="email" required>
        </div>
        <input type="text" id="cSubject" name="subject" placeholder="Subjek">
        <textarea id="cMessage" name="message" placeholder="Pesan" rows="5" required></textarea>
        <button type="submit" class="btn btn-pill btn-solid">Kirim Pesan</button>
        <p class="form-status" id="formStatus" role="status"></p>
      </form>
    </div>
  </section>`;
}

function renderMain() {
  app.innerHTML =
    heroSection() +
    `<div class="ribbons">${marquee(MARQUEE, "m1")}${marquee(MARQUEE.slice().reverse(), "m2")}</div>` +
    aboutSection() +
    educationSection() +
    skillSection() +
    experienceSection() +
    organizationSection() +
    projectSection() +
    marquee(["Let's work together", "Mari berkolaborasi"], "m-big") +
    contactSection();
  app.dataset.view = "main";
  reveal();
}

/* =========================================================
   HALAMAN DETAIL PROJECT
   ========================================================= */
function renderDetail(p) {
  const c = CATK[p.cat];
  const i = PROJECTS.indexOf(p);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const tabs = [
    ["overview", "Overview"],
    ["problem", "Problem & Solution"],
    ["process", p.procLabel],
    ...(p.features ? [["features", p.featLabel || "Fitur"]] : []),
    ["gallery", p.galLabel],
    ...(p.videos ? [["videos", p.videoLabel]] : []),
    ...(p.docs ? [["docs", p.docLabel]] : []),
    ["result", "Result"],
  ];
  const figs = (list, shape) =>
    `<div class="gal gal-n${list.length}${shape ? " gal-" + shape : ""}">${list
      .map(([g, t, v]) =>
        isImg(t)
          ? `<figure><button type="button" class="gal-thumb gal-img" data-lightbox="${t}" data-cap="${g}" data-cursor="Zoom" aria-label="Perbesar: ${g}">${pic(t, g, v === "p" && !shape, v === "c")}</button><figcaption>${g}</figcaption></figure>`
          : `<figure><div class="gal-thumb">${art(t, v)}</div><figcaption>${g}</figcaption></figure>`,
      )
      .join("")}</div>`;
  const repoBtn = (cls) =>
    p.repo
      ? `<a class="btn btn-pill ${cls}" href="${p.repo}" target="_blank" rel="noopener">${ic("github")} Lihat Repository</a>`
      : "";
  app.innerHTML = `
  <section class="d-hero">
    <div class="d-hero-inner">
      <div>
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="#home">Home</a><span>›</span><a href="#project">Project</a><span>›</span>
          <a href="#${c.id}">${c.label}</a>
        </nav>
        <span class="d-pill">${c.label}</span>
        <h1 class="d-title">${p.title}</h1>
        <p class="d-sub">${p.sub}</p>
        <div class="d-actions">
          <a class="d-back" href="#project">${ic("back")} Kembali ke semua project</a>
          ${repoBtn("btn-solid btn-sm")}
          ${p.videos ? `<button type="button" class="btn btn-pill btn-solid btn-sm" data-go="sec-videos">${ic("play")} ${p.videoLabel}</button>` : ""}
        </div>
      </div>
      <div class="d-art${p.cover ? " has-img" : ""}${p.cat !== "web" ? " pos-c" : ""}${p.shape === "portrait" ? " tall" : ""}">${p.cover ? pic(p.cover, p.title, false, p.coverFit) : art(p.art, p.v)}</div>
    </div>
  </section>
  <section class="d-body">
    <div class="d-card">
      <nav class="d-tabs" aria-label="Bagian project">${tabs.map(([k, t]) => `<button type="button" data-go="sec-${k}">${t}</button>`).join("")}</nav>
      <div class="d-layout">
        <aside class="d-side">
          <h3>Ringkasan</h3>
          <dl>
            <div><dt>${ic("layers")} Kategori</dt><dd>${c.label}</dd></div>
            <div><dt>${ic("cal")} Tahun</dt><dd>${p.year}</dd></div>
            <div><dt>${ic("user")} Role</dt><dd>${p.role}</dd></div>
            <div><dt>${ic("tool")} Tools</dt><dd>${tags(p.tools)}</dd></div>
          </dl>
          ${repoBtn("btn-solid btn-sm d-side-btn")}
        </aside>
        <div class="d-main">
          <div class="d-sec" id="sec-overview"><h2>Overview</h2><p>${p.overview}</p></div>
          <div class="d-sec" id="sec-problem">
            <h2>Problem &amp; Solution</h2>
            <div class="ps-grid">
              <div><h3>${ic("search")} Problem</h3><p>${p.problem}</p></div>
              <div class="sol"><h3>${ic("idea")} Solution</h3><p>${p.solution}</p></div>
            </div>
          </div>
          ${
            p.features
              ? `<div class="d-sec" id="sec-features"><h2>${p.featLabel || "Fitur Utama"}</h2><ul class="feat">${p.features.map((f) => `<li>${ic("check")}<span>${f}</span></li>`).join("")}</ul></div>`
              : ""
          }
          <div class="d-sec" id="sec-process"><h2>${p.procLabel}</h2>
            <ol class="proc">${p.proc.map(([t, icon], k) => `<li class="proc-step"><span class="proc-ic">${ic(icon)}</span><small>Tahap ${k + 1}</small><b>${t}</b></li>`).join("")}</ol>
          </div>
          <div class="d-sec" id="sec-gallery"><h2>${p.galLabel}</h2>${figs(p.gal, p.shape)}</div>
          ${
            p.videos
              ? `<div class="d-sec" id="sec-videos"><h2>${p.videoLabel}</h2>
                <p>Klik salah satu untuk langsung membuka videonya di Instagram.</p>
                <div class="vids">${p.videos
                  .map(
                    (
                      u,
                      k,
                    ) => `<a class="vid-card" href="${u}" target="_blank" rel="noopener" data-cursor="Putar">
                      <span class="vid-play">${ic("play")}</span>
                      <span class="vid-txt"><b>Reels ${String(k + 1).padStart(2, "0")}</b><small>${ic("insta")} Instagram</small></span>
                      <span class="vid-ext">${ic("ext")}</span>
                    </a>`,
                  )
                  .join("")}</div></div>`
              : ""
          }
          ${p.docs ? `<div class="d-sec" id="sec-docs"><h2>${p.docLabel}</h2>${figs(p.docs)}</div>` : ""}
          <div class="d-sec" id="sec-result"><h2>Result</h2><div class="result-box">${ic("check")}<p>${p.result}</p></div></div>
        </div>
      </div>
      <div class="pn">
        <a href="#${prev.id}"><small>${ic("back")} Previous Project</small><b>${prev.title}</b></a>
        <a class="next" href="#${next.id}"><small>Next Project ${ic("arrow")}</small><b>${next.title}</b></a>
      </div>
    </div>
  </section>`;
  app.dataset.view = "detail";
  if (window.Motion && Motion.ok) Motion.top();
  else window.scrollTo(0, 0);
  reveal();
}

/* =========================================================
   INTERAKSI
   ========================================================= */
/* ---------- animasi muncul saat scroll ---------- */
let revealObserver = null;
function reveal() {
  if (window.Motion && Motion.ok) return Motion.enter(app.dataset.view);
  const sel =
    ".section-head, .about-inner, .timeline-item, .skill-item, .lang-row, .row-card, .project-card, .contact-info, .contact-form, .d-side, .d-sec, .pn";
  const items = document.querySelectorAll(sel);
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js-reveal");
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  items.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.matches(sel));
    el.style.setProperty("--d", Math.min(siblings.indexOf(el), 5) * 70 + "ms");
    el.classList.add("rv");
    revealObserver.observe(el);
  });
  // cadangan: pastikan semua tetap muncul
  setTimeout(() => items.forEach((el) => el.classList.add("in")), 2500);
}

function setFilter(key) {
  document
    .querySelectorAll(".filter button")
    .forEach((b) => b.classList.toggle("on", b.dataset.filter === key));
  document.querySelectorAll(".project-card").forEach((card) => {
    card.style.display = key === "all" || card.dataset.cat === key ? "" : "none";
  });
}

function setActiveLink() {
  const links = document.querySelectorAll(".nav-link");
  if (app.dataset.view !== "main") {
    links.forEach((l) => l.classList.toggle("active", l.dataset.sec === "project"));
    return;
  }
  let current = "home";
  document.querySelectorAll("main section[id]").forEach((s) => {
    if (window.scrollY + 120 >= s.offsetTop) current = s.id;
  });
  links.forEach((l) => l.classList.toggle("active", l.dataset.sec === current));
}

/* ---------- router: halaman utama atau detail project ---------- */
function route() {
  const hash = location.hash.slice(1);
  const from = app.dataset.view;
  const toDetail = Boolean(PJ[hash]);
  const go = () => {
    let fresh = false;
    if (toDetail) {
      renderDetail(PJ[hash]);
    } else {
      if (app.dataset.view !== "main") {
        renderMain();
        fresh = true;
      }
      let target = hash || "home";
      if (CATID[hash]) {
        setFilter(CATID[hash].key);
        target = "project";
      }
      const el = document.getElementById(target);
      if (el) {
        if (window.Motion && Motion.ok) Motion.scrollTo(el, fresh || !from);
        else el.scrollIntoView();
      }
    }
    setActiveLink();
  };
  // animasi pindah halaman (utama ⇄ detail, detail ⇄ detail)
  if (window.Motion && Motion.ok && from && (toDetail || from !== "main")) Motion.transition(go);
  else go();
}

/* ---------- menu mobile ---------- */
const burger = $("#burger");
const navMobile = $("#navMobile");
burger.addEventListener("click", () => {
  const open = navMobile.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
});
navMobile.querySelectorAll(".nav-link").forEach((link) =>
  link.addEventListener("click", () => {
    navMobile.classList.remove("open");
    burger.classList.remove("open");
  }),
);

/* ---------- klik: filter project & tab detail ---------- */
document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-filter]");
  if (f) setFilter(f.dataset.filter);
  const go = e.target.closest("[data-go]");
  if (go) {
    const el = document.getElementById(go.dataset.go);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
});

/* ---------- form kontak: menyiapkan email ---------- */
document.addEventListener("submit", (e) => {
  if (e.target.id !== "contactForm") return;
  e.preventDefault();
  const name = $("#cName").value.trim();
  const email = $("#cEmail").value.trim();
  const subject = $("#cSubject").value.trim() || "Pesan dari website portofolio";
  const message = $("#cMessage").value.trim();
  const status = $("#formStatus");
  if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    status.textContent = "Mohon lengkapi nama, email yang valid, dan pesan.";
    return;
  }
  const body = `Halo Fahira,\n\n${message}\n\nSalam,\n${name}\n${email}`;
  const href =
    "mailto:fahirafebriana0702@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
  status.textContent = "Pesan siap dikirim. ";
  const a = document.createElement("a");
  a.href = href;
  a.textContent = "Klik di sini untuk membuka aplikasi email kamu.";
  status.appendChild(a);
});

/* ---------- tombol kembali ke atas & link aktif ---------- */
const toTop = $("#toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 500);
  setActiveLink();
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Karya Pilihan: tombol panah, drag mouse, roda mouse ---------- */
const worksStep = (w) => {
  const c = w.querySelector(".work-card");
  return c ? c.offsetWidth + 28 : 400;
};
function worksProgress() {
  const w = document.getElementById("works");
  if (!w || w.classList.contains("is-pinned")) return;
  const max = w.scrollWidth - w.clientWidth;
  w.style.setProperty("--wp", max > 0 ? w.scrollLeft / max : 0);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-works]");
  if (!b) return;
  const w = document.getElementById("works");
  const step = worksStep(w) * Number(b.dataset.works);
  if (w.classList.contains("is-pinned") && window.Motion && Motion.worksBy) Motion.worksBy(step);
  else w.scrollBy({ left: step, behavior: "smooth" });
});
document.addEventListener("scroll", (e) => e.target.id === "works" && worksProgress(), true);
// mouse: tarik untuk menggeser, roda mouse ikut menggeser ke samping
let drag = null;
document.addEventListener("pointerdown", (e) => {
  const w = e.target.closest("#works");
  if (
    !w ||
    w.classList.contains("is-pinned") ||
    e.pointerType !== "mouse" ||
    e.target.closest("[data-works]")
  )
    return;
  drag = { w, x: e.clientX, left: w.scrollLeft, moved: false };
});
window.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 5) {
    drag.moved = true;
    drag.w.classList.add("dragging");
  }
  drag.w.scrollLeft = drag.left - dx;
});
window.addEventListener("pointerup", () => {
  if (!drag) return;
  const d = drag;
  drag = null;
  d.w.classList.remove("dragging");
  if (d.moved) {
    // jangan buka project jika tadi sedang menarik
    const stop = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    window.addEventListener("click", stop, { capture: true, once: true });
    setTimeout(() => window.removeEventListener("click", stop, true), 50);
  }
});
document.addEventListener(
  "wheel",
  (e) => {
    const w = e.target.closest("#works");
    if (!w || w.classList.contains("is-pinned") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const max = w.scrollWidth - w.clientWidth;
    const atEnd = (e.deltaY > 0 && w.scrollLeft >= max - 2) || (e.deltaY < 0 && w.scrollLeft <= 2);
    if (atEnd) return; // sudah di ujung: lanjut scroll halaman
    e.preventDefault();
    e.stopPropagation();
    w.scrollLeft += e.deltaY;
  },
  { passive: false, capture: true },
);

/* ---------- lightbox galeri ---------- */
const lb = document.createElement("div");
lb.className = "lightbox";
lb.setAttribute("role", "dialog");
lb.setAttribute("aria-modal", "true");
lb.innerHTML = `
  <button type="button" class="lb-close" aria-label="Tutup">&times;</button>
  <button type="button" class="lb-nav lb-prev" aria-label="Sebelumnya">&#8249;</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button type="button" class="lb-nav lb-next" aria-label="Berikutnya">&#8250;</button>
  <span class="lb-count"></span>`;
document.body.appendChild(lb);
let lbList = [];
let lbIndex = 0;
function lbShow(i) {
  lbIndex = (i + lbList.length) % lbList.length;
  const b = lbList[lbIndex];
  const img = lb.querySelector("img");
  img.classList.remove("ready");
  img.onload = () => img.classList.add("ready");
  img.src = b.dataset.lightbox;
  img.alt = b.dataset.cap;
  lb.querySelector("figcaption").textContent = b.dataset.cap;
  lb.querySelector(".lb-count").textContent = `${lbIndex + 1} / ${lbList.length}`;
  lb.classList.toggle("single", lbList.length < 2);
}
function lbOpen(btn) {
  lbList = [...(btn.closest(".d-main") || document).querySelectorAll("[data-lightbox]")];
  lbShow(lbList.indexOf(btn));
  lb.classList.add("open");
  document.documentElement.classList.add("lb-on");
  if (window.Motion) Motion.stop();
  lb.querySelector(".lb-close").focus({ preventScroll: true });
}
function lbClose() {
  lb.classList.remove("open");
  document.documentElement.classList.remove("lb-on");
  if (window.Motion) Motion.start();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-lightbox]");
  if (b) lbOpen(b);
});
lb.addEventListener("click", (e) => {
  if (e.target.closest(".lb-prev")) lbShow(lbIndex - 1);
  else if (e.target.closest(".lb-next")) lbShow(lbIndex + 1);
  else if (e.target.closest(".lb-close") || !e.target.closest("figure")) lbClose();
});
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") lbClose();
  if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
  if (e.key === "ArrowRight") lbShow(lbIndex + 1);
});
let lbX = null;
lb.addEventListener("touchstart", (e) => (lbX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => {
  if (lbX === null) return;
  const dx = e.changedTouches[0].clientX - lbX;
  if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1));
  lbX = null;
});

/* ---------- footer ---------- */
$("#socials").innerHTML = CONTACT.filter((c) => ["mail", "linkedin", "github", "insta"].includes(c.icon))
  .map((c) => `<a href="${c.href}" target="_blank" rel="noopener" aria-label="${c.k}">${ic(c.icon)}</a>`)
  .join("");
$("#year").textContent = new Date().getFullYear();

window.addEventListener("hashchange", route);
route();

/* =========================================================
   motion.js — semua animasi (GSAP + ScrollTrigger + Lenis)
   Jika library tidak termuat atau pengunjung memilih
   "kurangi animasi" di perangkatnya, website tetap tampil
   normal tanpa animasi berat.
   ========================================================= */
const Motion = (() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ok = Boolean(window.gsap && window.ScrollTrigger) && !reduce;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pre = document.getElementById("preloader");

  if (!ok) {
    if (pre) pre.remove();
    return {
      ok: false,
      stop() {},
      start() {},
      top() {},
      enter() {},
      transition: (cb) => cb(),
      scrollTo() {},
    };
  }

  gsap.registerPlugin(ScrollTrigger);
  root.classList.add("has-motion");
  gsap.defaults({ ease: "power3.out", duration: 0.9 });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const headerH = () => (document.getElementById("header") || {}).offsetHeight || 70;
  function scrollTo(el, immediate) {
    if (!lenis) return el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
    const go = () => {
      lenis.resize();
      lenis.scrollTo(el, { offset: el.id === "home" ? -200 : 0, immediate, force: true, duration: 1.4 });
    };
    go();
    // ulangi setelah ScrollTrigger menghitung ulang tinggi halaman
    if (immediate) requestAnimationFrame(() => requestAnimationFrame(go));
  }
  function top() {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }

  /* ---------- pecah teks jadi huruf / kata ---------- */
  function split(el, by = "chars") {
    if (!el) return [];
    if (el.dataset.split) return [...el.querySelectorAll(".sp-i")];
    el.dataset.split = by;
    const out = [];
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((word) => {
            if (!word) return;
            if (/^\s+$/.test(word)) return frag.appendChild(document.createTextNode(" "));
            const w = document.createElement("span");
            w.className = "sp-w";
            const parts = by === "chars" ? [...word] : [word];
            parts.forEach((c) => {
              const i = document.createElement("span");
              i.className = "sp-i";
              i.textContent = c;
              w.appendChild(i);
              out.push(i);
            });
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR" && !n.classList.contains("ico")) {
          walk(n);
        }
      });
    };
    walk(el);
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    return out;
  }

  /* ---------- angka berjalan ---------- */
  function countUp(el, delay = 0) {
    const raw = el.dataset.count;
    const end = parseFloat(raw);
    if (isNaN(end)) return;
    const dec = (raw.split(".")[1] || "").length;
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 1.6,
      delay,
      ease: "power2.out",
      onUpdate: () => (el.textContent = o.v.toFixed(dec)),
    });
  }

  /* =========================================================
     ELEMEN GLOBAL (dibuat sekali)
     ========================================================= */
  // garis progres scroll
  const bar = document.createElement("div");
  bar.className = "scroll-bar";
  document.body.appendChild(bar);
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }),
  });

  // header sembunyi saat scroll turun, muncul saat scroll naik
  const header = document.getElementById("header");
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (s) => {
      const menuOpen = document.getElementById("navMobile")?.classList.contains("open");
      header.classList.toggle("is-hidden", s.direction === 1 && s.scroll() > 240 && !menuOpen);
      header.classList.toggle("is-scrolled", s.scroll() > 20);
    },
  });

  // tirai pindah halaman
  const curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.innerHTML = `<div class="curtain-a"></div><div class="curtain-b"><span>H<em>.</em></span></div>`;
  document.body.appendChild(curtain);

  // kursor kustom + tombol magnet (hanya mouse)
  if (fine) {
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cur-dot";
    ring.className = "cur-ring";
    ring.innerHTML = "<span></span>";
    document.body.append(dot, ring);
    root.classList.add("has-cursor");
    const label = ring.querySelector("span");
    const xd = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const yd = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const xr = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yr = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
    window.addEventListener("pointermove", (e) => {
      xd(e.clientX);
      yd(e.clientY);
      xr(e.clientX);
      yr(e.clientY);
      root.classList.add("cur-on");
    });
    document.addEventListener("pointerleave", () => root.classList.remove("cur-on"));
    document.addEventListener("pointerover", (e) => {
      const lab = e.target.closest("[data-cursor]");
      const link = e.target.closest("a, button, input, textarea, label");
      ring.classList.toggle("is-label", Boolean(lab));
      ring.classList.toggle("is-link", Boolean(link) && !lab);
      label.textContent = lab ? lab.dataset.cursor : "";
    });

    // magnet
    document.addEventListener("pointermove", (e) => {
      const m = e.target.closest(".btn, .socials a, .about-soc a, .logo, .to-top");
      document.querySelectorAll(".is-magnet").forEach((el) => {
        if (el !== m) {
          el.classList.remove("is-magnet");
          gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
        }
      });
      if (!m) return;
      const r = m.getBoundingClientRect();
      m.classList.add("is-magnet");
      gsap.to(m, {
        x: (e.clientX - r.left - r.width / 2) * 0.3,
        y: (e.clientY - r.top - r.height / 2) * 0.35,
        duration: 0.4,
        ease: "power3.out",
      });
    });

    // kartu miring mengikuti mouse
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".project-card, .work-card");
      document.querySelectorAll(".is-tilt").forEach((c) => {
        if (c !== card) {
          c.classList.remove("is-tilt");
          gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.6 });
        }
      });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("is-tilt");
      card.style.setProperty("--mx", (px + 0.5) * 100 + "%");
      card.style.setProperty("--my", (py + 0.5) * 100 + "%");
      gsap.to(card, { rotateY: px * 8, rotateX: -py * 8, transformPerspective: 900, duration: 0.5 });
    });
  }

  // klik menu saat di halaman utama: scroll halus tanpa render ulang
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    const app = document.getElementById("app");
    if (!el || app.dataset.view !== "main" || !el.closest("#app")) return;
    e.preventDefault();
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    scrollTo(el);
  });

  // tinggi halaman berubah saat gambar selesai dimuat
  let rf;
  document.addEventListener(
    "load",
    (e) => {
      if (e.target.tagName !== "IMG") return;
      clearTimeout(rf);
      rf = setTimeout(() => ScrollTrigger.refresh(), 150);
    },
    true,
  );
  window.addEventListener("load", () => ScrollTrigger.refresh());

  /* =========================================================
     PRELOADER (sekali di awal)
     ========================================================= */
  let introDone = !pre;
  let pendingHero = null;
  function runPreloader() {
    if (!pre) return;
    if (lenis) lenis.stop();
    root.classList.add("is-loading");
    const num = pre.querySelector(".pl-num");
    const o = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        pre.remove();
        root.classList.remove("is-loading");
        if (lenis) lenis.start();
        introDone = true;
        if (pendingHero) pendingHero();
        pendingHero = null;
      },
    });
    tl.from(pre.querySelectorAll(".pl-name .sp-i"), { yPercent: 110, stagger: 0.03, duration: 0.7 }, 0.1)
      .to(
        o,
        { v: 100, duration: 1.3, ease: "power2.inOut", onUpdate: () => (num.textContent = Math.round(o.v)) },
        0,
      )
      .to(pre.querySelector(".pl-line i"), { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0)
      .to(
        pre.querySelectorAll(".pl-name .sp-i, .pl-count, .pl-line"),
        { yPercent: -120, opacity: 0, stagger: 0.015, duration: 0.5, ease: "power2.in" },
        1.45,
      )
      .to(pre.querySelector(".pl-b"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 1.75)
      .to(pre.querySelector(".pl-a"), { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 1.85);
  }
  if (pre) {
    split(pre.querySelector(".pl-name"));
    pre.classList.add("js");
    runPreloader();
  }

  /* =========================================================
     TIRAI PINDAH HALAMAN
     ========================================================= */
  let busy = false;
  function transition(cb) {
    if (busy) return cb();
    busy = true;
    const a = curtain.querySelector(".curtain-a");
    const b = curtain.querySelector(".curtain-b");
    const logo = b.querySelector("span");
    gsap
      .timeline({ defaults: { ease: "power4.inOut" }, onComplete: () => (busy = false) })
      .set(curtain, { visibility: "visible" })
      .set([a, b], { yPercent: 100 })
      .to(a, { yPercent: 0, duration: 0.55 })
      .to(b, { yPercent: 0, duration: 0.55 }, 0.08)
      .fromTo(
        logo,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
        0.4,
      )
      .add(() => cb())
      .to(logo, { yPercent: -60, opacity: 0, duration: 0.35, ease: "power3.in" }, "+=0.15")
      .to(b, { yPercent: -100, duration: 0.6 }, "<0.1")
      .to(a, { yPercent: -100, duration: 0.6 }, "<0.08")
      .set(curtain, { visibility: "hidden" });
  }

  /* =========================================================
     ANIMASI PER HALAMAN
     ========================================================= */
  let ctx = null;
  const st = (trigger, start = "top 85%") => ({ trigger, start, once: true });

  // judul section: huruf naik satu per satu
  function titles(scope) {
    scope.querySelectorAll(".section-title, .all-title").forEach((t) => {
      const ch = split(t);
      gsap.from(ch, { yPercent: 115, rotate: 8, duration: 0.8, stagger: 0.025, scrollTrigger: st(t) });
    });
    scope.querySelectorAll(".section-sub").forEach((t) => {
      gsap.from(t, { y: 24, opacity: 0, duration: 0.8, delay: 0.15, scrollTrigger: st(t) });
    });
  }

  // munculkan sekumpulan elemen bertahap
  function batch(sel, vars = {}) {
    const els = gsap.utils.toArray(sel);
    if (!els.length) return;
    gsap.set(els, { y: vars.y ?? 50, opacity: 0, scale: vars.scale ?? 1 });
    ScrollTrigger.batch(els, {
      start: "top 90%",
      once: true,
      onEnter: (b) =>
        gsap.to(b, {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.09,
          duration: 0.85,
          overwrite: true,
          clearProps: "transform,opacity",
        }),
    });
  }

  // gambar terbuka seperti tirai
  function clipReveal(sel, from = "inset(100% 0% 0% 0%)") {
    gsap.utils.toArray(sel).forEach((el) => {
      const img = el.querySelector("img, svg");
      gsap.fromTo(
        el,
        { clipPath: from },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: st(el, "top 88%"),
        },
      );
      if (img)
        gsap.from(img, { scale: 1.3, duration: 1.6, ease: "power3.out", scrollTrigger: st(el, "top 88%") });
    });
  }

  function marquees(scope) {
    scope.querySelectorAll(".marquee").forEach((m, i) => {
      const inner = m.querySelector(".marquee-inner");
      const rev = m.classList.contains("m2");
      const tw = gsap.fromTo(
        inner,
        { xPercent: rev ? -50 : 0 },
        {
          xPercent: rev ? 0 : -50,
          duration: m.classList.contains("m-big") ? 28 : 22,
          ease: "none",
          repeat: -1,
        },
      );
      let dir = 1;
      ScrollTrigger.create({
        trigger: m,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (s) => {
          if (s.direction !== dir) dir = s.direction;
          const v = Math.min(Math.abs(s.getVelocity()) / 400, 4);
          gsap.to(tw, { timeScale: dir * (1 + v), duration: 0.3, overwrite: true });
          gsap.to(tw, { timeScale: dir, duration: 1.2, delay: 0.3 });
        },
      });
    });
  }

  function heroIntro(scope) {
    const hero = scope.querySelector(".hero");
    if (!hero) return;
    const title = split(hero.querySelector(".hero-title"));
    const parts = hero.querySelectorAll(
      ".hero-hello, .hero-role, .hero-desc, .hero-actions > *, .hero-stats > div",
    );
    const photo = hero.querySelector(".hero-visual");
    gsap.set(title, { yPercent: 115, rotate: 10 });
    gsap.set(parts, { y: 30, opacity: 0 });
    gsap.set(photo, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(".ribbons", { opacity: 0, y: 40 });
    const play = () => {
      const tl = gsap.timeline();
      tl.to(
        photo,
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" },
        0,
      )
        .from(hero.querySelector(".hero-photo"), { scale: 1.25, duration: 1.8, ease: "power3.out" }, 0)
        .from(hero.querySelector(".hero-glow"), { scale: 0.4, opacity: 0, duration: 1.6 }, 0.2)
        .from(hero.querySelector(".hero-bg-text"), { xPercent: 12, opacity: 0, duration: 1.6 }, 0.1)
        .to(hero.querySelector(".hero-hello"), { y: 0, opacity: 1, duration: 0.7 }, 0.25)
        .to(title, { yPercent: 0, rotate: 0, duration: 0.95, stagger: 0.04, ease: "power4.out" }, 0.3)
        .to(
          [...parts].filter((p) => !p.matches(".hero-hello")),
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.07 },
          0.65,
        )
        .to(".ribbons", { opacity: 1, y: 0, duration: 1 }, 1);
      hero.querySelectorAll("[data-count]").forEach((n, i) => countUp(n, 1 + i * 0.1));
    };
    if (introDone) play();
    else pendingHero = play;

    // parallax saat scroll
    gsap.to(hero.querySelector(".hero-photo"), {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(hero.querySelector(".hero-bg-text"), {
      xPercent: -18,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(hero.querySelector(".hero-text"), {
      y: -60,
      opacity: 0.2,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "40% top", end: "bottom top", scrub: true },
    });

    // foto bergerak sedikit mengikuti mouse
    if (fine) {
      const vis = hero.querySelector(".hero-visual");
      const glow = hero.querySelector(".hero-glow");
      const mx = gsap.quickTo(vis, "x", { duration: 1 });
      const my = gsap.quickTo(vis, "y", { duration: 1 });
      const gx = gsap.quickTo(glow, "x", { duration: 1.4 });
      const gy = gsap.quickTo(glow, "y", { duration: 1.4 });
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        mx(px * 18);
        my(py * 14);
        gx(px * -40);
        gy(py * -30);
      });
    }
  }

  // Selected Works: scroll vertikal menggeser kartu ke samping (desktop)
  let worksST = null;
  function worksBy(step) {
    if (!worksST) return;
    const y = Math.min(Math.max(worksST.scroll() + step, worksST.start + 1), worksST.end);
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }
  function works(scope) {
    const wrap = scope.querySelector(".works");
    if (!wrap) return;
    const track = wrap.querySelector(".works-track");
    const mm = gsap.matchMedia();
    // digeser lewat scroll vertikal hanya di layar lebar dengan mouse/trackpad
    mm.add("(min-width: 760px) and (hover: hover) and (pointer: fine)", () => {
      wrap.classList.add("is-pinned");
      const dist = () => track.scrollWidth - wrap.clientWidth;
      const tw = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "center center",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (s) => wrap.style.setProperty("--wp", s.progress),
        },
      });
      worksST = tw.scrollTrigger;
      track.querySelectorAll(".work-card").forEach((card) => {
        const img = card.querySelector(".pic img, svg");
        if (img)
          gsap.fromTo(
            img,
            { xPercent: -8, scale: 1.18 },
            {
              xPercent: 8,
              scale: 1.18,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tw,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        gsap.from(card, {
          y: 80,
          rotate: 3,
          opacity: 0,
          duration: 1,
          scrollTrigger: { trigger: card, containerAnimation: tw, start: "left 95%", once: true },
        });
      });
      return () => {
        wrap.classList.remove("is-pinned");
        worksST = null;
      };
    });
    mm.add("not all and (min-width: 760px) and (hover: hover) and (pointer: fine)", () => {
      batch(track.querySelectorAll(".work-card"), { y: 40 });
    });
    gsap.from(wrap.querySelectorAll(".works-intro > *"), {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      scrollTrigger: st(wrap),
    });
  }

  function mainPage(scope) {
    heroIntro(scope);
    titles(scope);
    marquees(scope);

    // about
    const about = scope.querySelector(".about");
    if (about) {
      gsap.from(about.querySelector(".about-photo-card"), {
        y: 80,
        rotate: -4,
        opacity: 0,
        duration: 1.1,
        scrollTrigger: st(about, "top 75%"),
      });
      gsap.from(about.querySelector(".about-avatar"), {
        scale: 0.6,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.6)",
        delay: 0.2,
        scrollTrigger: st(about, "top 75%"),
      });
      gsap.from(about.querySelectorAll(".about-avatar ~ *"), {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        delay: 0.5,
        scrollTrigger: st(about, "top 75%"),
      });
      const words = split(about.querySelector(".about-text"), "words");
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: about.querySelector(".about-text"),
            start: "top 80%",
            end: "bottom 55%",
            scrub: true,
          },
        },
      );
      batch(about.querySelectorAll(".mini-edu-item"), { y: 30 });
      batch(about.querySelectorAll(".tool-chip, .about-card .project-tags span"), { y: 20, scale: 0.6 });
    }

    // timeline: garis tergambar mengikuti scroll
    scope.querySelectorAll(".timeline").forEach((tl) => {
      const line = document.createElement("span");
      line.className = "timeline-progress";
      tl.prepend(line);
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: tl, start: "top 75%", end: "bottom 60%", scrub: true },
        },
      );
      tl.querySelectorAll(".timeline-item").forEach((it) => {
        gsap.from(it.querySelector(".timeline-dot"), {
          scale: 0,
          duration: 0.6,
          ease: "back.out(3)",
          scrollTrigger: st(it, "top 80%"),
        });
        gsap.from(it.querySelector(".timeline-card"), {
          x: 60,
          opacity: 0,
          duration: 1,
          scrollTrigger: st(it, "top 80%"),
        });
      });
    });

    // skill: bar terisi + persen berjalan
    scope.querySelectorAll(".skill-item").forEach((s, i) => {
      const fill = s.querySelector(".skill-fill");
      const pct = s.querySelector(".skill-pct");
      gsap.set(s, { y: 50, opacity: 0 });
      ScrollTrigger.create({
        trigger: s,
        start: "top 90%",
        once: true,
        onEnter: () => {
          const d = (i % 2) * 0.12;
          gsap.to(s, { y: 0, opacity: 1, duration: 0.8, delay: d, clearProps: "transform,opacity" });
          gsap.from(fill, { width: 0, duration: 1.4, delay: d + 0.2, ease: "power3.inOut" });
          if (pct) {
            pct.dataset.count = parseInt(pct.textContent, 10);
            const o = { v: 0 };
            gsap.to(o, {
              v: +pct.dataset.count,
              duration: 1.4,
              delay: d + 0.2,
              ease: "power3.inOut",
              onUpdate: () => (pct.textContent = Math.round(o.v) + "%"),
            });
          }
          gsap.from(s.querySelector(".skill-ic"), {
            rotate: -90,
            scale: 0,
            duration: 0.8,
            delay: d,
            ease: "back.out(2)",
          });
        },
      });
    });
    batch(scope.querySelectorAll(".lang-row > *"), { y: 20 });

    // pengalaman & organisasi
    scope.querySelectorAll(".row-card").forEach((c) => {
      gsap.from(c, { y: 60, opacity: 0, duration: 0.9, scrollTrigger: st(c, "top 88%") });
      gsap.from(c.querySelectorAll(".row-main li"), {
        x: 30,
        opacity: 0,
        stagger: 0.07,
        delay: 0.25,
        scrollTrigger: st(c, "top 88%"),
      });
    });

    works(scope);
    gsap.from(scope.querySelectorAll(".filter button"), {
      y: 20,
      opacity: 0,
      stagger: 0.05,
      scrollTrigger: st(scope.querySelector(".filter")),
    });
    batch(scope.querySelectorAll(".project-card"), { y: 70 });
    clipReveal(scope.querySelectorAll(".project-thumb"));

    // kontak
    const contact = scope.querySelector(".contact");
    if (contact) {
      batch(contact.querySelectorAll(".contact-list li"), { y: 30 });
      gsap.from(contact.querySelector(".contact-form"), {
        y: 60,
        opacity: 0,
        rotate: 2,
        duration: 1,
        scrollTrigger: st(contact, "top 70%"),
      });
    }
  }

  function detailPage(scope) {
    const h = scope.querySelector(".d-hero");
    if (h) {
      const title = split(h.querySelector(".d-title"));
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(h.querySelectorAll(".crumbs, .d-pill"), { y: 20, opacity: 0, stagger: 0.08, duration: 0.6 })
        .from(title, { yPercent: 115, rotate: 8, stagger: 0.03, duration: 0.85, ease: "power4.out" }, 0.1)
        .from(
          h.querySelectorAll(".d-sub, .d-actions > *"),
          { y: 24, opacity: 0, stagger: 0.08, duration: 0.7 },
          0.4,
        )
        .fromTo(
          h.querySelector(".d-art"),
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" },
          0.1,
        )
        .from(h.querySelector(".d-art img, .d-art svg"), { scale: 1.3, duration: 1.6 }, 0.1);
      gsap.to(h.querySelector(".d-art"), {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: h, start: "top top", end: "bottom top", scrub: true },
      });
    }
    gsap.from(scope.querySelector(".d-card"), { y: 80, opacity: 0, duration: 1, delay: 0.3 });
    gsap.from(scope.querySelectorAll(".d-tabs button"), { y: 16, opacity: 0, stagger: 0.04, delay: 0.5 });
    scope.querySelectorAll(".d-sec h2").forEach((t) => {
      gsap.from(split(t), { yPercent: 115, stagger: 0.02, duration: 0.7, scrollTrigger: st(t, "top 90%") });
    });
    batch(scope.querySelectorAll(".d-sec p, .ps-grid > div, .feat li, .result-box"), { y: 30 });
    scope.querySelectorAll(".proc").forEach((p) => {
      gsap.from(p.querySelectorAll(".proc-step"), { y: 40, opacity: 0, stagger: 0.12, scrollTrigger: st(p) });
      gsap.from(p.querySelectorAll(".proc-ic"), {
        scale: 0,
        rotate: -120,
        stagger: 0.12,
        ease: "back.out(2)",
        duration: 0.8,
        scrollTrigger: st(p),
      });
    });
    clipReveal(scope.querySelectorAll(".gal-thumb"));
    batch(scope.querySelectorAll(".gal figcaption"), { y: 14 });
    batch(scope.querySelectorAll(".vid-card"), { y: 30 });
    batch(scope.querySelectorAll(".pn a"), { y: 40 });
  }

  function enter(view) {
    if (ctx) ctx.revert();
    const scope = document.getElementById("app");
    ctx = gsap.context(() => (view === "detail" ? detailPage(scope) : mainPage(scope)), scope);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  return {
    ok: true,
    enter,
    transition,
    scrollTo,
    worksBy,
    top,
    stop: () => lenis && lenis.stop(),
    start: () => lenis && lenis.start(),
  };
})();
window.Motion = Motion;

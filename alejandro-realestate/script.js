// === Perfect Web Builder — base JS ===
(function () {
  const root = document.documentElement;

  // Theme toggle (persists)
  const stored = localStorage.getItem("pwb-theme");
  if (stored) root.setAttribute("data-theme", stored);
  document.querySelectorAll("[data-theme-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("pwb-theme", next);
    });
  });

  // Sticky nav shadow
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile menu
  document.querySelectorAll("[data-menu-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => nav && nav.classList.toggle("open"));
  });
  document.querySelectorAll(".nav__links a").forEach((a) =>
    a.addEventListener("click", () => nav && nav.classList.remove("open"))
  );

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // Reveal on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  document.querySelectorAll(".reveal, .stagger").forEach((el) => observer.observe(el));

  // Lazy image fade-in
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.complete) img.classList.add("loaded");
    else img.addEventListener("load", () => img.classList.add("loaded"), { once: true });
  });

  // Cursor-tracking soft glow on cards (reduced-motion aware)
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".feature, .dish, .service, .skill, .plan, .project, .mod, .testimonial").forEach((card) => {
      card.style.position = card.style.position || "relative";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        card.style.background = `radial-gradient(220px circle at ${x}% ${y}%, color-mix(in oklab, var(--accent) 8%, var(--bg-card)), var(--bg-card))`;
      });
      card.addEventListener("pointerleave", () => { card.style.background = ""; });
    });
  }

  // Subtle parallax on hero media
  const heroMedia = document.querySelector("[data-parallax]");
  if (heroMedia && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY * 0.18, 120);
        heroMedia.style.transform = `translate3d(0, ${y}px, 0)`;
      },
      { passive: true }
    );
  }
})();
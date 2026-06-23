const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const inViewport = (el) => { const r = el.getBoundingClientRect(); return r.top < window.innerHeight * 0.94 && r.bottom > 0; };
const show = (el) => { el.style.opacity = "1"; el.style.transform = "none"; };

export function initScrollReveal() {
  const els = Array.from(document.querySelectorAll("[data-reveal]")).filter((e) => e.style.opacity !== "1");
  if (!els.length) return;
  if (reducedMotion() || !("IntersectionObserver" in window)) { els.forEach(show); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const delay = parseInt(e.target.dataset.revealDelay || "0", 10);
      setTimeout(() => show(e.target), delay);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach((el) => { if (inViewport(el)) { const d = parseInt(el.dataset.revealDelay || "0", 10); setTimeout(() => show(el), d); } else { io.observe(el); } });
  setTimeout(() => els.forEach((el) => { if (el.style.opacity !== "1") show(el); }), 1400);
}

export function initCountUp() {
  const els = Array.from(document.querySelectorAll("[data-count]:not([data-counted])"));
  if (!els.length) return;
  els.forEach((el) => el.setAttribute("data-counted", "1"));
  const fmt = (v, d) => d > 0 ? v.toFixed(d).replace(".", ",") : Math.round(v).toLocaleString("pt-BR");
  const run = (el) => {
    const target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.decimals || "0", 10), dur = 1500, start = performance.now();
    const tick = (now) => { let p = Math.min(1, (now - start) / dur); p = 1 - Math.pow(1 - p, 3); el.textContent = fmt(target * p, dec); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  if (reducedMotion() || !("IntersectionObserver" in window)) { els.forEach((el) => { el.textContent = fmt(parseFloat(el.dataset.count), parseInt(el.dataset.decimals || "0", 10)); }); return; }
  const io = new IntersectionObserver((entries) => { entries.forEach((e) => { if (!e.isIntersecting) return; run(e.target); io.unobserve(e.target); }); }, { threshold: 0.6 });
  els.forEach((el) => { if (inViewport(el)) run(el); else io.observe(el); });
}

export function animateGauge(score) {
  const marker = document.querySelector("[data-gauge-marker]");
  const scoreEl = document.querySelector("[data-result-score]");
  if (reducedMotion()) { if (marker) marker.style.left = score + "%"; if (scoreEl) scoreEl.textContent = String(score); return; }
  if (marker) setTimeout(() => { marker.style.left = score + "%"; }, 60);
  if (scoreEl) {
    const dur = 1100, start = performance.now();
    const tick = (now) => { let p = Math.min(1, (now - start) / dur); p = 1 - Math.pow(1 - p, 3); scoreEl.textContent = String(Math.round(score * p)); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    setTimeout(() => { if (!scoreEl.textContent || scoreEl.textContent === "0") scoreEl.textContent = String(score); }, 1300);
  }
}

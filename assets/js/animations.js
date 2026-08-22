export function initAnimations() {
  const elements = document.querySelectorAll("[data-reveal]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!elements.length || reducedMotion.matches || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("is-reveal-ready");

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8%", threshold: 0.08 });

  for (const element of elements) observer.observe(element);
}

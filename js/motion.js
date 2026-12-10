// Scroll effects: a progress bar, content that rises into view, a soft parallax
// and a shadow under the stats bar. All of it is skipped when the visitor asks
// their device for reduced motion.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const ROUTES = ["", "course", "quests", "shop", "progress", "certificates", "certificate", "project", "studio", "export", "privacy"];
const TARGETS = ".card, .course, .says, .stats .stat, .path li, .quest, h1, .eyebrow + h2, .chips, .badge, .drop";

export function startMotion(view) {
  if (calm.matches) return;
  document.documentElement.classList.add("motion");

  const bar = document.createElement("div");
  bar.id = "scrollbar";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);

  let waiting = false;
  const update = () => {
    waiting = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const top = scrollY;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, top / max) : 0})`;
    document.documentElement.style.setProperty("--scroll", String(Math.min(top, 400)));
    document.getElementById("status")?.classList.toggle("stuck", top > 8);
  };
  addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();

  // Anything that has scrolled into the window rises into place. Checking
  // positions directly (not with an observer) means nothing can stay hidden.
  const waiting2 = { on: false };
  const sweep = () => {
    waiting2.on = false;
    const limit = innerHeight * 0.96;
    const due = [...view.querySelectorAll(".reveal:not(.in)")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.top < limit && r.bottom > 0;
    }).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    due.forEach((el, i) => {
      el.style.setProperty("--d", `${Math.min(i, 6) * 70}ms`);
      el.classList.add("in");
      // Once it has arrived, hand the element back to its normal styles.
      setTimeout(() => el.classList.remove("reveal", "in"), 1200);
    });
  };
  const later = () => { if (!waiting2.on) { waiting2.on = true; setTimeout(sweep, 30); } };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);

  const tag = () => {
    const route = document.body.dataset.route ?? "";
    if (!ROUTES.includes(route)) return;
    view.querySelectorAll(TARGETS).forEach((el) => {
      if (el.dataset.motion) return;
      el.dataset.motion = "1";
      el.classList.add("reveal");
    });
    later();
    // Safety net: if the first pass was missed (for example in a background tab), try again.
    setTimeout(later, 400);
  };
  new MutationObserver(tag).observe(view, { childList: true, subtree: true });
  tag();
}

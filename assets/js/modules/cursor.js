/**
 * Custom cursor for fine pointers only.
 * Elements can opt in with data-cursor="view" | "drag" | "link" (optionally data-cursor-label).
 * Buttons and links with [data-magnetic] lean toward the pointer.
 */
export function initCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;

  const { gsap } = window;
  document.documentElement.classList.add("has-cursor");
  document.body.insertAdjacentHTML("beforeend", '<div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>');
  const cursor = document.querySelector(".cursor");
  const label = cursor.querySelector(".cursor__label");
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });

  window.addEventListener("pointermove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    cursor.classList.add("is-visible");
  }, { passive: true });
  document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));

  document.addEventListener("pointerover", (e) => {
    const target = e.target.closest("[data-cursor], a, button, input, textarea, select, label");
    cursor.dataset.state = "";
    label.textContent = "";
    if (!target) return;
    const mode = target.dataset.cursor;
    if (mode === "view" || mode === "drag") {
      cursor.dataset.state = "label";
      label.textContent = target.dataset.cursorLabel || (mode === "view" ? "View" : "Drag");
    } else if (/INPUT|TEXTAREA|SELECT/.test(target.tagName)) {
      cursor.dataset.state = "text";
    } else {
      cursor.dataset.state = "link";
    }
  });

  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic) || 0.3;
    const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - (r.left + r.width / 2)) * strength);
      my((e.clientY - (r.top + r.height / 2)) * strength);
    });
    el.addEventListener("pointerleave", () => { mx(0); my(0); });
  });
}

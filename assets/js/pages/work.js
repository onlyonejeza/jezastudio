/**
 * Work page: project grid with animated filtering by category.
 */
import { projects, categories } from "../data/projects.js?v=202612012132";

const { gsap, ScrollTrigger } = window;

const card = (p) => `
  <a class="card" href="project.html?p=${p.slug}" data-tags="${p.tags.join(" ")}" data-cursor="view">
    <figure class="card__media frame">
      <img src="${p.cover.src}" srcset="${p.cover.srcset}" sizes="(min-width: 768px) 50vw, 100vw" width="${p.cover.w}" height="${p.cover.h}" alt="${p.title}: ${p.summary}" loading="lazy" />
    </figure>
    <div class="card__info">
      <h2 class="card__title">${p.title}</h2>
      <p class="card__meta">${p.discipline}</p>
    </div>
  </a>`;

export function setup() {
  const filters = document.querySelector("[data-filters]");
  const keys = ["all", ...Object.keys(categories)];
  filters.innerHTML = keys
    .map((k) => {
      const n = k === "all" ? projects.length : projects.filter((p) => p.tags.includes(k)).length;
      const label = k === "all" ? "All" : categories[k];
      return `<button class="filter${k === "all" ? " is-active" : ""}" type="button" data-filter="${k}" aria-pressed="${k === "all"}">${label}<sup>${n}</sup></button>`;
    })
    .join("");

  const grid = document.querySelector("[data-work-grid]");
  grid.innerHTML = projects.map(card).join("");
  const cards = [...grid.querySelectorAll(".card")];
  cards.forEach((c) => gsap.from(c, { opacity: 0, y: 60, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 92%" } }));

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    filters.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    gsap.to(cards, {
      opacity: 0, y: 20, duration: 0.35, ease: "power2.in", stagger: 0.02,
      onComplete: () => {
        cards.forEach((c) => c.classList.toggle("is-hidden", f !== "all" && !c.dataset.tags.split(" ").includes(f)));
        ScrollTrigger.refresh();
        gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 });
      },
    });
  });
}

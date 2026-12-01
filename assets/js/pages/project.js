/**
 * Project page: renders one project from data, based on ?p=<slug>.
 * Images are shown at their natural shape and never wider than their real pixels.
 */
import { projects, findProject, categories } from "../data/projects.js?v=202612012132";
import { splitLines } from "../modules/reveal.js?v=202612012132";
import { renderFooter } from "../modules/chrome.js?v=202612012132";

const { gsap } = window;

/**
 * A gallery image at its natural shape. Large screenshots (2300px+) span the full row;
 * everything else sits in a two-column grid, so no file is shown wider than its real pixels.
 */
const shot = (img, alt) => {
  const wide = img.w >= 2300;
  const cls = `shot frame${wide ? " shot--wide" : ""}`;
  const sizes = wide ? "(min-width: 1024px) 88vw, 100vw" : "(min-width: 768px) 44vw, 100vw";
  return img.gif
    ? `<figure class="${cls}" data-clip><img src="${img.src}" width="${img.w}" height="${img.h}" alt="${alt}" loading="lazy" /></figure>`
    : `<figure class="${cls}" data-clip><img src="${img.src}" srcset="${img.srcset}" sizes="${sizes}" width="${img.w}" height="${img.h}" alt="${alt}" loading="lazy" /></figure>`;
};

export function setup() {
  const slug = new URLSearchParams(location.search).get("p");
  const p = findProject(slug) || projects[0];
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  document.title = `${p.title} — Jeza Ojeriakhi`;
  document.querySelector('meta[name="description"]').setAttribute("content", p.summary);

  const specs = [
    p.client && ["Client", p.client],
    ["Discipline", p.discipline],
    p.role && ["My role", p.role],
    p.period && ["Timeline", p.period],
  ].filter(Boolean);

  document.querySelector("[data-project]").innerHTML = `
    <header class="project-head shell">
      <a class="project-head__back link-line" href="work.html">All work</a>
      <p class="eyebrow" data-project-meta>${p.tags.map((t) => categories[t]).join(" · ")}</p>
      <h1 class="t-display" data-project-title>${p.title}</h1>
      <p class="project-head__lede t-lg" data-project-meta>${p.summary}</p>
    </header>

    <figure class="project-cover shell" data-project-cover>
      <div class="frame"><img src="${p.cover.src}" srcset="${p.cover.srcset}" sizes="(min-width: 1024px) 90vw, 100vw" width="${p.cover.w}" height="${p.cover.h}" alt="${p.title}" fetchpriority="high" /></div>
    </figure>

    <section class="section shell project-intro">
      <dl class="specs">
        ${specs.map(([k, v], i) => `<div data-reveal data-delay="${i * 0.06}"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        ${p.url ? `<div data-reveal data-delay="0.24"><dt>Live site</dt><dd><a class="link-line" href="${p.url}" target="_blank" rel="noopener">Visit website</a></dd></div>` : ""}
      </dl>
      <div class="story">
        <p class="eyebrow" data-reveal>Overview</p>
        <p class="story__intro t-xl" data-reveal>${p.intro}</p>
      </div>
    </section>

    ${p.sections ? `
    <section class="shell project-parts" aria-label="What I did">
      ${p.sections.map((s, i) => `
        <article class="part" data-reveal>
          <span class="part__num">${String(i + 1).padStart(2, "0")}</span>
          <div>
            <h2 class="t-xl">${s.h}</h2>
            <p class="muted">${s.p}</p>
            ${s.link ? `<a class="link-line" href="${s.link.href}">${s.link.label}</a>` : ""}
          </div>
        </article>`).join("")}
    </section>` : ""}

    ${p.stack ? `<section class="shell project-stack" aria-label="Tools"><p class="eyebrow">Tools &amp; stack</p><ul class="chips-list">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul></section>` : ""}

    <section class="shell gallery" aria-label="Gallery">
      ${p.images.map((img, i) => shot(img, `${p.title}, image ${i + 1}`)).join("")}
      ${p.phones.length ? `<div class="phones">${p.phones.map((img, i) => `<figure class="phone frame" data-clip><img src="${img.src}" srcset="${img.srcset}" sizes="(min-width: 768px) 340px, 80vw" width="${img.w}" height="${img.h}" alt="${p.title} on a phone, screen ${i + 1}" loading="lazy" /></figure>`).join("")}</div>` : ""}
    </section>

    <section class="shell next-project">
      <p class="eyebrow">Next project</p>
      <a href="project.html?p=${next.slug}" data-cursor="view" data-cursor-label="Next">
        <span class="next-project__title">${next.title}</span>
        <figure class="frame"><img src="${next.cover.src}" srcset="${next.cover.srcset}" sizes="(min-width: 1024px) 40vw, 100vw" width="${next.cover.w}" height="${next.cover.h}" alt="" loading="lazy" /></figure>
      </a>
    </section>

    <div data-footer></div>`;

  renderFooter();
  splitLines(document.querySelector("[data-project-title]"));
  gsap.set("[data-project-meta]", { opacity: 0, y: 20 });
  gsap.set("[data-project-cover]", { clipPath: "inset(12% 8% 0% 8% round 18px)" });
}

export function intro() {
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .to("[data-project-title] .split-line > span", { yPercent: 0, duration: 1.3, stagger: 0.08 }, 0.1)
    .to("[data-project-meta]", { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.3)
    .fromTo("[data-project-cover]", { clipPath: "inset(12% 8% 0% 8% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.6, ease: "expo.inOut" }, 0.2)
    .fromTo("[data-project-cover] img", { scale: 1.15 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.2);
}

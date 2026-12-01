/**
 * Chrome: the parts shared by every page.
 * - Side rail (desktop) and floating dock (mobile)
 * - Louvre menu overlay
 * - Footer
 * Rendering here keeps one source of truth for navigation and contact details.
 */
import { site, nav } from "../data/site.js";

const SLATS_DESKTOP = 12;
const SLATS_MOBILE = 6;

let markCount = 0;

/** The Jeza mark: a solid disc eclipsed by a ring. Each copy gets its own mask id. */
export function markSVG(className = "mark") {
  const id = `jz-mark-${++markCount}`;
  return `
  <svg class="${className}" viewBox="0 0 290 180" aria-hidden="true" focusable="false">
    <defs>
      <mask id="${id}">
        <rect width="290" height="180" fill="#fff"/>
        <circle class="mark__gap" cx="197" cy="90" r="92" fill="none" stroke="#000" stroke-width="11"/>
      </mask>
    </defs>
    <g class="mark__disc" mask="url(#${id})"><circle cx="90" cy="90" r="88"/></g>
    <circle class="mark__ring" cx="197" cy="90" r="80" fill="none" stroke-width="13"/>
  </svg>`;
}

const currentPage = () => document.body.dataset.page || "home";

function slats(count, cls) {
  return Array.from({ length: count }, (_, i) => `<span class="${cls}" style="--i:${i}"></span>`).join("");
}

function railHTML() {
  return `
  <header class="rail" aria-label="Site">
    <a class="rail__mark" href="index.html" aria-label="Jeza Studio, home">${markSVG("mark")}</a>
    <button class="rail__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="grooves" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="rail__label" data-menu-label>Menu</span>
    </button>
    <div class="rail__foot">
      <span class="rail__progress" aria-hidden="true"><i data-progress></i></span>
      <span class="rail__clock"><span>LOS</span> <time data-clock>--:--</time></span>
    </div>
  </header>

  <nav class="dock" aria-label="Quick">
    <a class="dock__mark" href="index.html" aria-label="Jeza Studio, home">${markSVG("mark mark--dock")}<span>Jeza</span></a>
    <a class="dock__cta" href="contact.html">Let's talk</a>
    <button class="dock__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle>
      <span class="grooves" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="visually-hidden" data-menu-label>Menu</span>
    </button>
  </nav>`;
}

function menuHTML() {
  const page = currentPage();
  const items = nav
    .map(
      (item, i) => `
      <li>
        <a class="menu__link${item.page === page ? " is-current" : ""}" href="${item.href}" data-index="${i}" data-blurb="${item.blurb}">
          <span class="menu__num">0${i + 1}</span>
          <span class="menu__text"><span>${item.label}</span></span>
        </a>
      </li>`
    )
    .join("");

  const count = window.matchMedia("(min-width: 768px)").matches ? SLATS_DESKTOP : SLATS_MOBILE;

  return `
  <div class="menu" id="menu" aria-hidden="true" inert>
    <div class="menu__slats" aria-hidden="true">${slats(count, "menu__slat")}</div>
    <div class="menu__inner shell">
      <ul class="menu__list">${items}</ul>
      <figure class="menu__eclipse" aria-hidden="true">
        ${markSVG("mark menu__mark")}
        <figcaption class="menu__blurb" data-menu-blurb>${nav.find((n) => n.page === page)?.blurb || nav[0].blurb}</figcaption>
      </figure>
      <div class="menu__meta">
        <div>
          <p class="muted-light">Say hello</p>
          <a href="mailto:${site.email}">${site.email}</a>
          <a href="tel:+${site.phone}">${site.phoneDisplay}</a>
        </div>
        <div>
          <p class="muted-light">Based in</p>
          <span>${site.location}</span>
          <a href="${site.cv}" download data-no-transition>Download CV</a>
        </div>
        <div>
          <p class="muted-light">Follow</p>
          ${site.socials.slice(0, 3).map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`).join("")}
        </div>
      </div>
    </div>
  </div>`;
}

function transitionHTML() {
  const count = window.matchMedia("(min-width: 768px)").matches ? SLATS_DESKTOP : SLATS_MOBILE;
  return `
  <div class="pt" aria-hidden="true">
    <div class="pt__slats">${slats(count, "pt__slat")}</div>
    <div class="pt__mark">${markSVG("mark is-looping")}</div>
  </div>`;
}

function footerHTML() {
  const year = new Date().getFullYear();
  return `
  <footer class="footer tone-dark" data-tone="dark">
    <div class="shell footer__top">
      <p class="eyebrow">Start a project</p>
      <a class="footer__cta" href="contact.html">
        <span class="t-3xl">Have a project <em>in mind?</em></span>
        <span class="footer__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11"/></svg>
        </span>
      </a>
    </div>
    <div class="shell footer__cols">
      <div>
        <p class="footer__label">Contact</p>
        <a href="mailto:${site.email}">${site.email}</a>
        <a href="tel:+${site.phone}">${site.phoneDisplay}</a>
        <p class="muted">${site.location}</p>
      </div>
      <div>
        <p class="footer__label">Explore</p>
        ${nav.filter((n) => n.page !== "home").map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
      </div>
      <div>
        <p class="footer__label">Follow</p>
        ${site.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`).join("")}
      </div>
      <div>
        <p class="footer__label">Résumé</p>
        <a href="${site.cv}" download data-no-transition>Download my CV</a>
      </div>
    </div>
    <div class="footer__word" aria-hidden="true">
      <span>jeza</span>${markSVG("mark footer__mark")}
    </div>
    <div class="shell footer__base">
      <span>© ${year} ${site.studio}</span>
      <span>${site.role} · ${site.location}</span>
      <button type="button" data-to-top>Back to top ↑</button>
    </div>
  </footer>`;
}

/* ---------- Behaviour ---------- */

function initMenu(lenis) {
  const menu = document.getElementById("menu");
  const toggles = document.querySelectorAll("[data-menu-toggle]");
  const labels = document.querySelectorAll("[data-menu-label]");
  const slatEls = menu.querySelectorAll(".menu__slat");
  const links = menu.querySelectorAll(".menu__text > span");
  const nums = menu.querySelectorAll(".menu__num");
  const meta = menu.querySelectorAll(".menu__meta > div, .menu__eclipse");
  const mark = menu.querySelector(".menu__mark");
  const blurb = menu.querySelector("[data-menu-blurb]");
  const { gsap } = window;
  let open = false;

  const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } });
  tl.set(menu, { visibility: "visible" })
    .fromTo(slatEls, { scaleY: 0 }, { scaleY: 1, duration: 0.9, stagger: { each: 0.04, from: "start" } })
    .fromTo(links, { yPercent: 140 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.06 }, "-=0.35")
    .fromTo(nums, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.06 }, "<0.2")
    .fromTo(meta, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 }, "<");

  const setOpen = (state) => {
    open = state;
    document.documentElement.classList.toggle("menu-open", open);
    toggles.forEach((t) => t.setAttribute("aria-expanded", String(open)));
    labels.forEach((l) => (l.textContent = open ? "Close" : "Menu"));
    menu.setAttribute("aria-hidden", String(!open));
    menu.toggleAttribute("inert", !open);
    if (open) {
      lenis?.stop();
      tl.timeScale(1).play();
    } else {
      lenis?.start();
      tl.timeScale(1.6).reverse();
    }
  };

  toggles.forEach((t) => t.addEventListener("click", () => setOpen(!open)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && open && setOpen(false));

  // Each link moves the ring to a new eclipse phase: Home is open, Contact is a total eclipse
  const PHASES = [0, -36, -72, -107];
  const ringParts = mark.querySelectorAll(".mark__ring, .mark__gap");
  const setPhase = (link) => {
    const i = Number(link.dataset.index) || 0;
    gsap.to(ringParts, { x: PHASES[i] ?? 0, duration: 0.9, ease: "expo.out", overwrite: true });
    if (blurb.textContent === link.dataset.blurb) return;
    gsap.timeline()
      .to(blurb, { yPercent: -60, opacity: 0, duration: 0.25, ease: "power2.in" })
      .add(() => (blurb.textContent = link.dataset.blurb))
      .fromTo(blurb, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out" });
  };
  menu.querySelectorAll(".menu__link").forEach((link) => {
    link.addEventListener("mouseenter", () => setPhase(link));
    link.addEventListener("focus", () => setPhase(link));
  });
  const current = menu.querySelector(".menu__link.is-current");
  if (current) gsap.set(ringParts, { x: PHASES[Number(current.dataset.index)] ?? 0 });

  return { close: () => open && setOpen(false), isOpen: () => open };
}

function initClock() {
  const els = document.querySelectorAll("[data-clock]");
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
  const tick = () => els.forEach((el) => (el.textContent = fmt.format(new Date())));
  tick();
  setInterval(tick, 15000);
}

/** Switch the rail/dock to light text while a dark section passes behind it. */
function initTone() {
  const { ScrollTrigger } = window;
  const root = document.documentElement;
  const update = () => {
    const mid = window.innerHeight / 2;
    const onDark = [...document.querySelectorAll('[data-tone="dark"]')].some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= mid && r.bottom >= mid;
    });
    root.classList.toggle("on-dark", onDark);
  };
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: update });
  window.addEventListener("resize", update);
  update();
}

function initProgress() {
  const bar = document.querySelector("[data-progress]");
  if (!bar) return;
  window.ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => (bar.style.transform = `scaleY(${self.progress})`),
  });
}

/** Replace a [data-footer] placeholder with the footer (pages can call this after building their DOM). */
export function renderFooter() {
  const slot = document.querySelector("[data-footer]");
  if (slot) slot.outerHTML = footerHTML();
}

export function renderChrome() {
  document.body.insertAdjacentHTML("afterbegin", railHTML() + menuHTML() + transitionHTML() + '<div class="grain" aria-hidden="true"></div>');
  renderFooter();
}

export function initChrome(lenis) {
  const menu = initMenu(lenis);
  initClock();
  initTone();
  initProgress();
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-to-top]")) return;
    lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.querySelectorAll(".rail__mark, .dock__mark").forEach((el) => {
    const mark = el.querySelector(".mark");
    el.addEventListener("mouseenter", () => {
      mark.classList.remove("is-spinning");
      void mark.getBoundingClientRect();
      mark.classList.add("is-spinning");
    });
  });
  return menu;
}

/**
 * Home page interactions.
 */
import { projects, findProject, pic } from "../data/projects.js";
import { experience, testimonials } from "../data/site.js";
import { splitLines } from "../modules/reveal.js";

const { gsap, ScrollTrigger } = window;
const mm = gsap.matchMedia();
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Hero showcase: images close to the 16:10 frame, so none are stretched */
const SHOWCASE = [["capital-placement", "cover"], ["vel", "cover"], ["ree-ai", "cover"], ["column", "cover"], ["arcadia", "01"]];
const HERO_SIZES = "(min-width: 1024px) 58vw, 100vw";

const SERVICES = [
  { title: "Brand design", text: "Research-led identities, logos and complete brand guidelines that hold together on every touchpoint.", img: pic("lawazem", "cover"), sizes: "(min-width: 1024px) 760px, 180vw" },
  { title: "Graphic design", text: "Campaigns, layouts, print and digital artwork that communicate a client's message clearly.", img: pic("arcadia", "01") },
  { title: "Illustration", text: "Illustration styles that give a brand its own voice, from fintech apps to marketplaces.", img: pic("kuda", "02") },
  { title: "UX/UI design", text: "Interfaces and prototypes shaped around how people really use a product.", img: pic("healthcare", "02") },
  { title: "Web development", text: "Responsive websites in HTML, CSS, JavaScript and WordPress, designed and built by the same person.", img: pic("vel", "01") },
  { title: "Custom functionality", text: "WordPress plugins for lead capture, booking forms, chatbots and AI-assisted search, plus care after launch.", img: pic("ree-ai", "cover") },
];

/* ---------- Hero: a framed screen that cycles through projects ---------- */
function heroShowcase() {
  const wrap = document.querySelector("[data-hero-slides]");
  const items = SHOWCASE.map(([slug, name]) => ({ p: findProject(slug), img: pic(slug, name) }));
  wrap.innerHTML = items
    .map(({ p, img }, i) => `
      <figure class="hero__slide${i === 0 ? " is-active" : ""}" data-caption="${p.title} — ${p.discipline}" data-href="project.html?p=${p.slug}">
        <img src="${img.src}" srcset="${img.srcset}" sizes="${HERO_SIZES}" alt="${p.title}: ${p.summary}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} />
      </figure>`)
    .join("");
  document.querySelector("[data-hero-total]").textContent = String(items.length).padStart(2, "0");

  const slides = [...wrap.querySelectorAll(".hero__slide")];
  const caption = document.querySelector("[data-hero-caption]");
  const num = document.querySelector("[data-hero-num]");
  const bar = document.querySelector("[data-hero-bar]");
  const HOLD = 5.5;
  let index = 0, timer, playing = false, allowed = false;

  const setCaption = (i) => {
    gsap.to(caption, {
      yPercent: -100, opacity: 0, duration: 0.4, ease: "power2.in",
      onComplete: () => {
        caption.textContent = slides[i].dataset.caption;
        caption.href = slides[i].dataset.href;
        num.textContent = String(i + 1).padStart(2, "0");
        gsap.fromTo(caption, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out" });
      },
    });
  };
  const next = () => {
    const current = slides[index];
    index = (index + 1) % slides.length;
    const incoming = slides[index];
    incoming.classList.add("is-next");
    setCaption(index);
    gsap.timeline({ onComplete: () => { current.classList.remove("is-active"); incoming.classList.replace("is-next", "is-active"); gsap.set(incoming, { clearProps: "--open" }); } })
      .fromTo(incoming, { "--open": "0%" }, { "--open": "100%", duration: 1.6, ease: "expo.inOut" })
      .fromTo(incoming.querySelector("img"), { scale: 1.08 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0);
    run();
  };
  const run = () => {
    clearTimeout(timer);
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: "none" });
    timer = setTimeout(next, HOLD * 1000);
  };
  const play = () => { if (allowed && !playing && !reduced) { playing = true; run(); } };
  const pause = () => { playing = false; clearTimeout(timer); gsap.killTweensOf(bar); };
  ScrollTrigger.create({ trigger: ".hero", start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? play() : pause()) });
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : play()));

  caption.textContent = slides[0].dataset.caption;
  caption.href = slides[0].dataset.href;
  return { start() { allowed = true; play(); } };
}

/* ---------- Services: horizontal travel on desktop, swipe on mobile ---------- */
function services() {
  const track = document.querySelector("[data-layers-track]");
  track.innerHTML =
    SERVICES.map((s, i) => `
      <article class="layer">
        <div class="layer__img frame"><img src="${s.img.src}" srcset="${s.img.srcset}" sizes="${s.sizes || "(min-width: 1024px) 760px, 180vw"}" alt="" loading="lazy" /></div>
        <span class="layer__num">${String(i + 1).padStart(2, "0")}</span>
        <h3 class="t-xl">${s.title}</h3>
        <p class="muted">${s.text}</p>
      </article>`).join("") +
    `<a class="layer layer--more" href="work.html"><span class="t-xl">See the work</span><span class="footer__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11"/></svg></span></a>`;

  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    const distance = () => track.scrollWidth - window.innerWidth + 32;
    const tween = gsap.to(track, {
      x: () => -distance(), ease: "none",
      scrollTrigger: { trigger: ".layers", start: "top top", end: () => `+=${distance()}`, pin: ".layers__pin", scrub: 0.8, invalidateOnRefresh: true },
    });
    track.querySelectorAll(".layer__img img").forEach((img) => {
      gsap.fromTo(img, { xPercent: -6, scale: 1.12 }, {
        xPercent: 6, ease: "none",
        scrollTrigger: { trigger: img.closest(".layer"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
      });
    });
  });
}

/* ---------- Selected work list ---------- */
/** Thumbnails are 16:10 and full width; a wider image is cropped to the frame height, so it renders wider. */
const thumbSizes = (img) => {
  const ratio = img.w / img.h;
  return ratio > 1.6 ? `${Math.round(62.5 * ratio)}vw` : "100vw";
};

function workRows() {
  const list = document.querySelector("[data-work-rows]");
  const featured = projects.slice(0, 6);
  list.innerHTML = featured
    .map((p, i) => `
      <li>
        <a class="row" href="project.html?p=${p.slug}" data-img="${p.cover.src}" data-cursor="view">
          <span class="row__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="row__thumb frame"><img src="${p.cover.src}" srcset="${p.cover.srcset}" sizes="${thumbSizes(p.cover)}" alt="" loading="lazy" /></span>
          <span class="row__title"><span>${p.title}</span></span>
          <span class="row__meta">${p.discipline}<br><span class="muted">${p.client || ""}${p.period ? ` · ${p.period}` : ""}</span></span>
          <span class="row__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
        </a>
      </li>`)
    .join("");

  gsap.from(list.querySelectorAll("li"), { opacity: 0, y: 40, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: list, start: "top 85%" } });

  if (!fine) return;
  const float = document.querySelector("[data-work-float]");
  const fimg = float.querySelector("img");
  const xTo = gsap.quickTo(float, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(float, "y", { duration: 0.6, ease: "power3" });
  const rTo = gsap.quickTo(float, "rotation", { duration: 0.8, ease: "power3" });
  let lastX = 0;
  list.addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.6)); lastX = e.clientX; });
  list.querySelectorAll(".row").forEach((row) => row.addEventListener("pointerenter", () => {
    fimg.src = row.dataset.img;
    gsap.to(float, { scale: 1, opacity: 1, duration: 0.6, ease: "expo.out" });
  }));
  list.addEventListener("pointerleave", () => gsap.to(float, { scale: 0.6, opacity: 0, duration: 0.5, ease: "expo.out" }));
}

/* ---------- Process dial ---------- */
function process() {
  const steps = document.querySelectorAll("[data-steps] .step");
  const dial = document.querySelector("[data-step-num]");
  steps.forEach((step, i) => ScrollTrigger.create({
    trigger: step, start: "top 60%", end: "bottom 60%",
    onToggle: (self) => {
      if (!self.isActive) return;
      steps.forEach((s) => s.classList.toggle("is-active", s === step));
      dial.textContent = String(i + 1).padStart(2, "0");
    },
  }));
}

/* ---------- Experience ---------- */
function experienceList() {
  document.querySelector("[data-experience]").innerHTML = experience
    .map((e) => `<li class="exp__row" data-reveal><span class="exp__org">${e.org}</span><span class="exp__role">${e.role}</span><span class="exp__years muted">${e.years}</span></li>`)
    .join("");
}

/* ---------- Testimonials ---------- */
function quotes() {
  const stage = document.querySelector("[data-quotes]");
  const count = document.querySelector("[data-quote-count]");
  stage.innerHTML = testimonials
    .map((t, i) => `
      <figure class="quote-card${i === 0 ? " is-active" : ""}">
        <blockquote class="t-2xl">“${t.quote}”</blockquote>
        <figcaption><span class="quote-card__avatar" aria-hidden="true">${t.name.split(" ").map((w) => w[0]).join("")}</span><span><b>${t.name}</b><br><span class="muted">${t.role}</span></span></figcaption>
      </figure>`)
    .join("");
  const cards = [...stage.children];
  let i = 0, timer;
  const show = (n) => {
    const prev = cards[i];
    i = (n + cards.length) % cards.length;
    if (prev === cards[i]) return;
    gsap.to(prev, { opacity: 0, y: -20, duration: 0.5, ease: "power2.in", onComplete: () => prev.classList.remove("is-active") });
    cards[i].classList.add("is-active");
    gsap.fromTo(cards[i], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.35, ease: "expo.out" });
    count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
    auto();
  };
  const auto = () => { clearTimeout(timer); if (!reduced) timer = setTimeout(() => show(i + 1), 9000); };
  document.querySelector("[data-quote-prev]").addEventListener("click", () => show(i - 1));
  document.querySelector("[data-quote-next]").addEventListener("click", () => show(i + 1));
  ScrollTrigger.create({ trigger: stage, start: "top 80%", once: true, onEnter: auto });
}

/* ---------- Marquee: speed follows scroll velocity ---------- */
function marquees() {
  document.querySelectorAll("[data-marquee]").forEach((el) => {
    const row = el.querySelector(".marquee__row");
    el.append(row.cloneNode(true));
    const rows = el.querySelectorAll(".marquee__row");
    const left = !el.classList.contains("marquee--reverse");
    const tween = gsap.fromTo(rows, { xPercent: left ? 0 : -100 }, { xPercent: left ? -100 : 0, duration: 40, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      trigger: el, start: "top bottom", end: "bottom top",
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
        gsap.to(tween, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
        gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.3 });
      },
    });
    if (reduced) tween.pause();
  });
}

let hero;
const HERO_ARCH = "inset(10% 22% 10% 22% round 999px 999px 18px 18px)";

export function setup() {
  hero = heroShowcase();
  services();
  workRows();
  process();
  experienceList();
  quotes();
  marquees();
  splitLines(document.querySelector(".hero__title"));
  gsap.set("[data-hero-meta]", { opacity: 0, y: 24 });
  gsap.set("[data-hero-media]", { clipPath: HERO_ARCH });
  gsap.set(".hero__slide.is-active img", { scale: 1.3 });
}

export function intro() {
  const lines = document.querySelectorAll(".hero__title .split-line > span");
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .fromTo("[data-hero-media]", { clipPath: HERO_ARCH }, { clipPath: "inset(0% 0% 0% 0% round 18px 18px 18px 18px)", duration: 1.8, ease: "expo.inOut", delay: 0.25 })
    .to(".hero__slide.is-active img", { scale: 1, duration: 2.2, ease: "expo.inOut" }, 0.25)
    .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.1 }, 0.9)
    .to("[data-hero-meta]", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.2)
    .add(() => hero.start(), 2);
}

/**
 * Jeza Studio — site entry point.
 * Loads shared chrome, smooth scrolling, cursor and transitions,
 * then the script for the current page (body[data-page]).
 */
import { renderChrome, initChrome } from "./modules/chrome.js?v=202612012124";
import { initTransitions, pageReady } from "./modules/transition.js?v=202612012124";
import { initCursor } from "./modules/cursor.js?v=202612012124";
import { initReveals } from "./modules/reveal.js?v=202612012124";

const pages = {
  home: () => import("./pages/home.js?v=202612012124"),
  about: () => import("./pages/about.js?v=202612012124"),
  work: () => import("./pages/work.js?v=202612012124"),
  project: () => import("./pages/project.js?v=202612012124"),
  contact: () => import("./pages/contact.js?v=202612012124"),
};

function initSmoothScroll() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !window.Lenis) return null;
  const lenis = new window.Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
  lenis.on("scroll", window.ScrollTrigger.update);
  window.gsap.ticker.add((time) => lenis.raf(time * 1000));
  window.gsap.ticker.lagSmoothing(0);
  // Anchor links scroll smoothly too
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -20, duration: 1.6 });
  });
  return lenis;
}

async function boot() {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  renderChrome();
  const lenis = initSmoothScroll();
  window.__lenis = lenis;
  const menu = initChrome(lenis);
  initTransitions(menu);
  initCursor();

  const page = document.body.dataset.page;
  const loadPage = pages[page] ? pages[page]() : Promise.resolve(null);

  await document.fonts?.ready;
  const mod = await loadPage;
  mod?.setup?.({ lenis });          // build DOM first
  await pageReady();                // loader or slats uncover the page
  initReveals();                    // reveals start now, so first-screen text animates in view
  mod?.intro?.({ lenis });          // page-specific entrance
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

boot();

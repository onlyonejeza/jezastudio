/**
 * Intro and page transitions.
 * - First visit in a session: a loader plays the Jeza mark animation with a counter.
 * - Between pages: louvre slats close over the page, the next page opens them again.
 * Returns a promise that resolves when the page is uncovered, so intros can start.
 */
import { markSVG } from "./chrome.js?v=202612012132";

const html = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
  del: (k) => { try { sessionStorage.removeItem(k); } catch { /* private mode */ } },
};

function runLoader() {
  const { gsap } = window;
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="loader" aria-hidden="true">
      <div class="loader__mark">${markSVG("mark is-looping")}</div>
      <p class="loader__line"><span>Jeza Studio</span><span>Creative designer &amp; web developer</span></p>
      <p class="loader__count"><span data-count>000</span></p>
    </div>`
  );
  const loader = document.querySelector(".loader");
  const count = loader.querySelector("[data-count]");
  html.classList.remove("is-loading");

  const loaded = new Promise((res) => (document.readyState === "complete" ? res() : window.addEventListener("load", res, { once: true })));
  const capped = Promise.race([loaded, new Promise((r) => setTimeout(r, 4500))]);
  const minimum = new Promise((r) => setTimeout(r, 2400));
  const state = { n: 0 };

  gsap.to(state, {
    n: 92, duration: 2.4, ease: "power2.out",
    onUpdate: () => (count.textContent = String(Math.round(state.n)).padStart(3, "0")),
  });

  return Promise.all([capped, minimum]).then(
    () =>
      new Promise((resolve) => {
        const tl = gsap.timeline({ onComplete: () => { loader.remove(); resolve(); } });
        tl.to(state, { n: 100, duration: 0.35, ease: "none", onUpdate: () => (count.textContent = String(Math.round(state.n)).padStart(3, "0")) })
          .to(".loader__line span, .loader__count", { yPercent: -120, opacity: 0, duration: 0.6, ease: "expo.in", stagger: 0.05 })
          .to(".loader__mark", { scale: 0.6, opacity: 0, duration: 0.7, ease: "expo.in" }, "<")
          .to(loader, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "-=0.2")
          .add(resolve, "-=0.45");
        store.set("jz-seen", "1");
      })
  );
}

function openSlats() {
  const { gsap } = window;
  const slats = document.querySelectorAll(".pt__slat");
  const mark = document.querySelector(".pt__mark");
  gsap.set(".pt", { visibility: "visible" });
  gsap.set(slats, { scaleY: 1, transformOrigin: "50% 0%" });
  gsap.set(mark, { opacity: 1 });
  html.classList.remove("pt-in");
  store.del("jz-pt");
  return new Promise((resolve) => {
    gsap.timeline({ onComplete: () => gsap.set(".pt", { visibility: "hidden" }) })
      .to(mark, { opacity: 0, duration: 0.3 })
      .to(slats, { scaleY: 0, duration: 0.8, ease: "expo.inOut", stagger: { each: 0.035, from: "end" } }, "<0.05")
      .add(resolve, "-=0.45");
  });
}

function closeSlats() {
  const { gsap } = window;
  const slats = document.querySelectorAll(".pt__slat");
  gsap.set(".pt", { visibility: "visible" });
  gsap.set(slats, { transformOrigin: "50% 100%" });
  return new Promise((resolve) => {
    gsap.timeline({ onComplete: resolve })
      .fromTo(slats, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "expo.inOut", stagger: { each: 0.035, from: "start" } })
      .to(".pt__mark", { opacity: 1, duration: 0.25 }, "-=0.2");
  });
}

function isInternal(a, e) {
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if (a.target && a.target !== "_self") return false;
  if (a.hasAttribute("download") || a.dataset.noTransition !== undefined) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return false;
  return /\.html$|\/$/.test(url.pathname);
}

export function initTransitions(menu) {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!isInternal(a, e)) return;
    e.preventDefault();
    const go = () => { store.set("jz-pt", "1"); location.href = a.href; };
    if (reduced) return go();
    closeSlats().then(go);
    if (menu?.isOpen()) setTimeout(() => menu.close(), 650);
  });

  // Back/forward cache: make sure the page isn't left covered
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) window.gsap.set(".pt", { visibility: "hidden" });
  });
}

export function pageReady() {
  if (reduced) {
    html.classList.remove("is-loading", "pt-in");
    store.set("jz-seen", "1");
    store.del("jz-pt");
    return Promise.resolve();
  }
  if (html.classList.contains("is-loading")) return runLoader();
  if (html.classList.contains("pt-in")) return openSlats();
  return Promise.resolve();
}

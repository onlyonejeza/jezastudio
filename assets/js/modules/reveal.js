/**
 * Scroll-driven reveals shared by all pages.
 *  [data-split]          headline lines rise into place
 *  [data-reveal]         fade + lift (data-delay in seconds)
 *  [data-clip]           image unveils from the bottom with a slow settle
 *  [data-parallax="n"]   image drifts by n * 100% of its overflow while in view
 *  [data-words]          paragraph words brighten as you scroll through it
 */

/** Wrap each visual line of an element in .split-line > span. */
export function splitLines(el) {
  if (el.dataset.splitDone) return el.querySelectorAll(".split-line > span");
  const nodes = [...el.childNodes];
  const words = [];
  el.textContent = "";

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return el.append(" ");
        const w = document.createElement("span");
        w.className = "w";
        w.textContent = part;
        el.append(w);
        words.push(w);
      });
    } else if (node.nodeName === "BR") {
      const br = document.createElement("span");
      br.className = "w br";
      el.append(br);
      words.push(br);
    } else {
      // Keep inline elements (em, a) intact as single "words"
      const w = document.createElement("span");
      w.className = "w";
      w.append(node);
      el.append(w);
      words.push(w);
      el.append(" ");
    }
  });

  // Group words by their rendered line
  const lines = [];
  let top = null;
  words.forEach((w) => {
    const t = w.offsetTop;
    if (w.classList.contains("br")) { top = null; return; }
    if (top === null || Math.abs(t - top) > 4) { lines.push([]); top = t; }
    lines[lines.length - 1].push(w);
  });

  el.textContent = "";
  lines.forEach((line) => {
    const outer = document.createElement("span");
    outer.className = "split-line";
    const inner = document.createElement("span");
    line.forEach((w, i) => {
      inner.append(...w.childNodes);
      if (i < line.length - 1) inner.append(" ");
    });
    outer.append(inner);
    el.append(outer);
  });
  el.dataset.splitDone = "1";
  const spans = el.querySelectorAll(".split-line > span");
  // Lines start below their mask; callers animate yPercent back to 0
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.gsap.set(spans, { yPercent: 135 });
  return spans;
}

/** Split a paragraph into word spans (for scrubbed highlighting). */
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const s = document.createElement("span");
          s.className = "word";
          s.textContent = part;
          frag.append(s);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.matches("img, .inline-media")) {
        walk(child);
      }
    });
  };
  walk(el);
  return el.querySelectorAll(".word, .inline-media");
}

export function initReveals(scope = document) {
  const { gsap, ScrollTrigger } = window;

  scope.querySelectorAll("[data-split]").forEach((el) => {
    const lines = splitLines(el);
    if (el.dataset.split === "manual") return; // page script animates it
    gsap.to(lines, {
      yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.08,
      delay: parseFloat(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  scope.querySelectorAll("[data-reveal]").forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease: "expo.out",
      delay: parseFloat(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  scope.querySelectorAll("[data-clip]").forEach((el) => {
    const img = el.querySelector("img, video");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
    tl.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.inOut" });
    if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, "<0.1");
  });

  scope.querySelectorAll("[data-parallax]").forEach((el) => {
    const amount = parseFloat(el.dataset.parallax) || 0.12;
    gsap.fromTo(el, { yPercent: -amount * 100 }, {
      yPercent: amount * 100, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  scope.querySelectorAll("[data-words]").forEach((el) => {
    const words = splitWords(el);
    gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
    });
  });

  ScrollTrigger.refresh();
}

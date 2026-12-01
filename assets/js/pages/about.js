/**
 * About page: experience list from shared data. Everything else is static HTML.
 */
import { experience } from "../data/site.js?v=202612012132";

export function setup() {
  const list = document.querySelector("[data-experience]");
  if (!list) return;
  list.innerHTML = experience
    .map((e) => `<li class="exp__row" data-reveal><span class="exp__org">${e.org}</span><span class="exp__role">${e.role}</span><span class="exp__years muted">${e.years}</span></li>`)
    .join("");
}

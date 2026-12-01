/**
 * Contact page: enquiry form, contact details and FAQ.
 * GitHub Pages has no server, so the form composes an email in the visitor's mail app.
 * To collect submissions instead, point it at a form service (Formspree, Basin) with fetch.
 */
import { site, faqs } from "../data/site.js?v=202612012124";

const { gsap } = window;

function details() {
  document.querySelector("[data-contact-details]").innerHTML = `
    <div data-reveal><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
    <div data-reveal><dt>Phone</dt><dd><a href="tel:+${site.phone}">${site.phoneDisplay}</a></dd></div>
    <div data-reveal><dt>Based in</dt><dd>${site.location}</dd></div>
    <div data-reveal><dt>Elsewhere</dt><dd class="contact-socials">${site.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`).join("")}</dd></div>`;
}

function form() {
  const el = document.querySelector("[data-contact-form]");
  const status = document.querySelector("[data-form-status]");
  el.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(el));
    if (!data.name?.trim() || !el.querySelector("#f-email").checkValidity() || !data.email) {
      status.textContent = "Please add your name and a valid email so I can reply.";
      el.querySelector(!data.name?.trim() ? "#f-name" : "#f-email").focus();
      return;
    }
    const body = [
      `Hi Jeza, I'm ${data.name}${data.company ? ` from ${data.company}` : ""}.`,
      `Project: ${data.type}`,
      data.timeline ? `Timeline: ${data.timeline}` : "",
      data.message ? `\n${data.message}` : "",
      `\nReply to: ${data.email}`,
    ].filter(Boolean).join("\n");
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${data.type}`)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Thank you. Your message is ready to send in your email app.";
  });
}

function faq() {
  const list = document.querySelector("[data-faq]");
  list.innerHTML = faqs
    .map((f, i) => `
      <div class="faq__item" data-reveal>
        <button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-${i}" id="faq-q-${i}">
          <span>${f.q}</span><span class="faq__icon" aria-hidden="true"></span>
        </button>
        <div class="faq__a" id="faq-${i}" role="region" aria-labelledby="faq-q-${i}"><p>${f.a}</p></div>
      </div>`)
    .join("");
  list.addEventListener("click", (e) => {
    const q = e.target.closest(".faq__q");
    if (!q) return;
    const item = q.parentElement;
    const open = !item.classList.contains("is-open");
    item.classList.toggle("is-open", open);
    q.setAttribute("aria-expanded", String(open));
    gsap.to(item.querySelector(".faq__a"), { height: open ? "auto" : 0, duration: 0.7, ease: "expo.out", onComplete: () => window.ScrollTrigger.refresh() });
  });
}

export function setup() {
  details();
  form();
  faq();
}

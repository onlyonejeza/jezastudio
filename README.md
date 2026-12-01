# Jeza Studio — Portfolio

The portfolio of **Jeza Ojeriakhi**, a creative designer and web developer in Lagos: brand identities, websites, custom WordPress plugins, chatbots and AI-assisted tools.

**Live site:** https://onlyonejeza.github.io/jezastudio/

A static site with no build step: plain HTML, CSS and JavaScript modules, hosted on GitHub Pages. It shares its design system and interaction code with the [Vel website](https://github.com/onlyonejeza/vel-website).

---

## Pages

| Page | File | Contents |
| --- | --- | --- |
| Home | `index.html` | Typographic hero, intro, selected work, services, process, experience, testimonials, clients |
| About | `about.html` | Biography, traits, skills and tools, experience, CV download |
| Work | `work.html` | All projects, filterable by Development, Design & Development, Branding, UI/UX & Web Design and Illustration |
| Project | `project.html?p=<slug>` | One template renders every project from data |
| Contact | `contact.html` | Enquiry form (opens an email), contact details, FAQ |
| 404 | `404.html` | Not-found page |

## File structure

```
jezastudio/
├── index.html · about.html · work.html · project.html · contact.html · 404.html
├── assets/
│   ├── css/
│   │   ├── base.css         Design tokens, reset, typography, utilities
│   │   ├── components.css   Logo mark, rail, dock, menu, loader, transitions, cursor, buttons, footer
│   │   └── pages.css        Section and page layouts
│   ├── js/
│   │   ├── main.js          Entry point: chrome, smooth scroll, transitions, page modules
│   │   ├── data/
│   │   │   ├── site.js      Contact details, socials, navigation, experience, testimonials, FAQ  ← edit me
│   │   │   ├── projects.js  Every project: text, tags, links                                   ← edit me
│   │   │   └── media.js     Width and height of every image (generated, see below)
│   │   ├── modules/         chrome, transition, reveal, cursor (shared with Vel)
│   │   ├── pages/           One module per page
│   │   └── vendor/          GSAP 3.12.5, ScrollTrigger, Lenis 1.1.13 (self-hosted)
│   ├── img/
│   │   ├── work/<slug>/     cover, 01, 02 … and m1, m2 for phone screenshots (full, -md 1400px, -sm 800px)
│   │   ├── me/              Illustrated portraits
│   │   └── ui/              Logo mark and favicon
│   └── files/               CV (PDF)
└── scripts/
    └── add-image.sh         Add a project image in all sizes and refresh media.js
```

## Design system

- **Type:**
  - [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for body text, kept from the original portfolio, with −0.3px letter spacing.
  - [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) for headlines.
  - [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) italic for single accent words.
- **Colour:**
  - ink `#141218` and paper `#f4f2ee`;
  - the violet accent `#6240ab` from the original portfolio, with lavender `#e5defa` as a soft tint.
- **Logo mark:** the eclipse icon is rebuilt as an exact SVG (a disc and a ring, with a masked gap). Its loading animation slides the ring across the disc and back like an eclipse.

## Interactions

- Side rail on desktop (logo, groove menu button, scroll progress, Lagos clock) and a floating dock on phones.
- Louvred menu and page transitions, and a first-visit loader with the eclipse animation.
- Menu: the links fill the left half of the screen, and the right half holds the logo in plain white. Hovering a link moves the ring to a new eclipse phase (Contact is a total eclipse) and shows a one-line description.
- Hero: text only. "I design brands and build the websites they *live on.*" set large in Inter Tight. As the cursor moves over it, nearby letters gain weight (250 to 800, using the variable font) and turn lavender, then relax. On touch screens a slow wave of weight runs through the words instead.
- Word-by-word intro, a cursor-following project preview, horizontal services, a sticky process dial, a testimonial carousel and a velocity-reactive client marquee.
- Everything respects `prefers-reduced-motion`. The custom cursor appears only with a precise pointer.

## Images and sharpness

- Every image comes in up to three sizes (`-sm` 800px, `-md` 1400px, full), and pages choose the right one per screen through `srcset`.
- Project galleries keep each image's natural shape:
  - screenshots wider than 2300px span the full width;
  - everything else sits in two columns, so no image is shown larger than its real pixels, even on Retina screens.

To add an image to a project:

```bash
scripts/add-image.sh ~/Downloads/new-shot.png vel 04
```

This writes `assets/img/work/vel/04.jpg` (plus `-md` and `-sm`) and refreshes `media.js`. The project page picks it up automatically.

## Editing content

- **Contact details, socials, experience, testimonials, FAQ:** `assets/js/data/site.js`
- **Projects:** `assets/js/data/projects.js`. Add an entry with a `slug` matching a folder in `assets/img/work/`.
- **CV:** replace `assets/files/Jeza-Ojeriakhi-CV.pdf`.

## Publishing changes

GitHub Pages tells browsers to keep files for 10 minutes, so after an update visitors can keep seeing old styles and scripts. To prevent this, every CSS file, script and module import carries a version stamp (`?v=…`). Before each commit, run:

```bash
scripts/version.sh   # stamps a new version on every reference
git add -A && git commit -m "…" && git push
```

## Run locally

```bash
cd jezastudio
python3 -m http.server 8000   # then open http://localhost:8000
```

## Notes

- The Capital Placement screenshots are of the public website. The Ree AI image is a recreation of the chat window using real conversations, because the assistant isn't public yet.
- Brand project images come from the previous portfolio.

/**
 * Portfolio data. Each entry powers the home list, the work grid and project.html?p=<slug>.
 * Images live in assets/img/work/<slug>/ (cover, 01, 02 … and m1, m2 for phone screenshots).
 */
import { media } from "./media.js?v=202612012126";

/** One image: src, srcset (800 / 1400 / full widths, as available) and its real size. */
export function pic(slug, name) {
  const [w, h, gif] = media[slug][name];
  const base = `assets/img/work/${slug}/${name}`;
  if (gif) return { src: `${base}.gif`, w, h, gif: true, srcset: "" };
  const set = [];
  if (w > 900) set.push(`${base}-sm.jpg 800w`);
  if (w > 1500) set.push(`${base}-md.jpg 1400w`);
  set.push(`${base}.jpg ${w}w`);
  return { src: w > 1500 ? `${base}-md.jpg` : `${base}.jpg`, w, h, srcset: set.join(", ") };
}

/** All gallery images for a project, desktop ones first, phone screenshots (m1, m2…) last. */
const gallery = (slug) => {
  const names = Object.keys(media[slug]).filter((n) => n !== "cover");
  const desk = names.filter((n) => !n.startsWith("m")).sort();
  const phone = names.filter((n) => n.startsWith("m")).sort();
  return { images: desk.map((n) => pic(slug, n)), phones: phone.map((n) => pic(slug, n)) };
};

export const categories = {
  development: "Development",
  "design-dev": "Design & Development",
  branding: "Branding",
  "ui-web": "UI/UX & Web Design",
  illustration: "Illustration",
};

const P = (o) => ({ ...o, cover: pic(o.slug, "cover"), ...gallery(o.slug) });

export const projects = [
  P({
    slug: "capital-placement",
    title: "Capital Placement",
    client: "Capital Placement",
    tags: ["design-dev"],
    discipline: "Design & Development",
    period: "2+ years, ongoing",
    role: "Website design, development & maintenance",
    url: "https://capital-placement.com/",
    summary: "Designing, building and looking after the website of an international internship provider: core pages, landing pages, custom plugins and an AI assistant.",
    intro: "Capital Placement places students and graduates in internships in London, New York, Singapore and remotely. I help build and run the website across its core pages, and continue to support its design, development, management and maintenance.",
    sections: [
      { h: "Website & landing pages", p: "Responsive page layouts for programs, destinations and campaigns, from the Remote Starter program to London summer internships and the employer page for hiring interns. Each page turns program information into a clear story with one obvious next step: apply or talk to an advisor." },
      { h: "Find Your Program", p: "An AI-assisted program finder. Seven quick questions about where a visitor is in their studies or career lead to a recommendation built around them, so nobody has to compare every program on their own." },
      { h: "Ree AI, the program advisor", p: "A website chatbot that recommends the right program from a short conversation, answers questions about fees, eligibility and payment in plain language, follows visitors from page to page and books a call with an advisor.", link: { label: "See the Ree AI project", href: "project.html?p=ree-ai" } },
      { h: "Custom WordPress plugins", p: "Lead capture and enquiry flows, advisor booking forms that collect the details the team needs to follow up, and central pricing so fees are updated in one place across every page." },
      { h: "Design system & page builder", p: "A documented design system (type, colour, spacing and components) with automatic checks, and a page-building workflow that lets non-technical colleagues create on-brand pages from ready-made sections and send them for review." },
      { h: "Tools for the team", p: "A program brochure editor that replaced manual design edits: the student success team changes copy and downloads print-ready PDFs themselves." },
    ],
    stack: ["WordPress", "Divi", "PHP", "JavaScript", "HTML & CSS", "Figma", "AI assistants"],
  }),
  P({
    slug: "ree-ai",
    title: "Ree AI",
    client: "Capital Placement",
    tags: ["development"],
    discipline: "Development · AI chatbot",
    period: "2026",
    role: "Conversation design & development",
    summary: "An AI program advisor that recommends the right internship in a few questions and books a call when a visitor is ready.",
    intro: "Prospective interns arrive with the same questions: which program fits me, what does it cost, can I do it from where I live? Ree AI answers them in a short, friendly conversation and hands the visitor to an advisor at the right moment.",
    sections: [
      { h: "Recommends, not just answers", p: "Instead of listing every option, Ree asks one question at a time (still studying, graduated, how much experience, how long) and names the one program that fits, with quick links to what's included and how to apply." },
      { h: "Grounded in the website", p: "Fees, eligibility, payment options and visa questions are answered from the site's own program information, in plain language. When something needs a person, such as a currency charge or an unusual schedule, Ree says so and offers an advisor." },
      { h: "With you on every page", p: "The conversation follows the visitor across the site, so a question asked on the home page carries on when they open a program." },
      { h: "Books the call", p: "When a visitor is ready, Ree collects what the advisor needs in five quick questions and offers Google Meet or a phone call." },
    ],
    stack: ["Conversation design", "WordPress plugin", "JavaScript", "AI model integration"],
  }),
  P({
    slug: "vel",
    title: "Vel",
    client: "Vel Interior Design Studio",
    tags: ["development"],
    discipline: "Web development",
    period: "2026",
    role: "Design direction & development",
    url: "https://onlyonejeza.github.io/vel-website/",
    summary: "A website for a Lagos interior design studio: warm, minimal and full of motion, from a louvred menu to rooms that open through fluted slats.",
    intro: "Vel designs homes and workplaces in Lagos and Abuja. The website had to feel like one of their rooms: calm, warm and carefully detailed, while working perfectly on the phones most clients use.",
    sections: [
      { h: "A brand you can feel", p: "Warm ivory and deep teal from the logo, tight Inter Tight headlines with serif accents, and the logo rebuilt as a precise vector whose two leaves trade places in the loading animation." },
      { h: "Motion with a reason", p: "Menu and page transitions close like fluted wall panels, hero rooms open through vertical slats with drifting window light, and sections reveal on scroll. Everything respects reduced-motion settings." },
      { h: "Built for Lagos clients", p: "A floating dock within thumb reach on phones, WhatsApp-first contact, and copy written around harmattan dust, humidity and inverter-friendly lighting." },
      { h: "Sharp on every screen", p: "Every image is served at the right size for the screen through responsive images, so pages stay crisp on Retina displays without loading more than they need." },
    ],
    stack: ["HTML & CSS", "JavaScript modules", "GSAP & ScrollTrigger", "Lenis", "GitHub Pages"],
  }),
  P({
    slug: "column",
    title: "Column",
    client: "Column Content",
    tags: ["design-dev", "branding"],
    discipline: "Brand identity, digital design & web development",
    period: "2+ years, ongoing",
    role: "Brand identity, media & digital design, website development",
    url: "https://columncontent.com/",
    summary: "Carrying one consistent visual language from Column's brand identity into its media, digital design and website.",
    intro: "Column produces research-led thought leadership and strategic content for B2B companies. I worked across the brand identity, media and digital designs, and the website, so the brand reads the same everywhere it appears.",
    sections: [
      { h: "Brand identity", p: "Developing the identity and the visual language that runs through every touchpoint." },
      { h: "Digital & media design", p: "Digital and media assets that keep campaigns and content consistent with the brand." },
      { h: "Website development", p: "Hands-on development of the website, bringing the identity online as a working, credible presence." },
    ],
    stack: ["Brand identity", "Adobe Illustrator & Photoshop", "Figma", "WordPress"],
  }),
  P({
    slug: "recruitable",
    title: "Recruitable",
    client: "Recruitable",
    tags: ["design-dev", "branding"],
    discipline: "Brand identity & web development",
    period: "Selected project",
    role: "Brand identity & website development",
    url: "https://wearerecruitable.com/",
    summary: "A brand identity and website that connect the visual identity with a functioning online presence.",
    intro: "Recruitable helps businesses hire pre-vetted young talent globally. I worked on the brand identity and the website, connecting the two into one clear presence.",
    sections: [
      { h: "Brand identity", p: "Developing the identity and its application across the brand." },
      { h: "Website experience", p: "Implementing the website so the identity carries through to a working, conversion-focused experience." },
    ],
    stack: ["Brand identity", "Web design", "Web development"],
  }),
  P({
    slug: "arcadia",
    title: "Arcadia",
    tags: ["branding", "ui-web"],
    discipline: "Graphic design · Web design",
    summary: "A brand built from the ground up to capture the culture of the district and its artisanal cuisine.",
    intro: "We built a strong set of brand guidelines for Arcadia to grow their brand-new company, focused on capturing the culture of the district and the artisanal cuisine they offer. The identity was developed from the ground up to be used across every touchpoint, including the website and social media channels.",
  }),
  P({
    slug: "healthcare",
    title: "Healthcare.com",
    tags: ["ui-web"],
    discipline: "Web design",
    summary: "A refreshed visual side for the brand: more personal, and true to a diverse audience.",
    intro: "Refreshed the visual side of the brand to create something more personal that not only reflected the diverse audience but resonated with them too.",
  }),
  P({
    slug: "montana",
    title: "Montana",
    tags: ["ui-web"],
    discipline: "Product design · UI/UX design",
    summary: "Activewear product and interface design that brings the fun back to your workout.",
    intro: "Bringing the fun back to your workout with Montana's high-quality activewear designs, made to exercise comfortably every day, in every season.",
  }),
  P({
    slug: "casper",
    title: "Casper",
    tags: ["branding", "ui-web"],
    discipline: "Branding · Web design",
    summary: "A distinctive identity for a crypto app: cutting-edge, yet accessible to users of every level.",
    intro: "For Casper, I crafted a distinctive brand identity that resonates with the cutting-edge ethos of the cryptocurrency world while staying accessible to users of all levels. Working closely with the team behind the app, the brand guidelines reflect its commitment to innovation, security and user empowerment.",
  }),
  P({
    slug: "kuda",
    title: "Kuda",
    tags: ["branding", "illustration"],
    discipline: "Branding · Illustrations",
    summary: "Illustrations for Kuda's new identity: simple, inclusive and unmistakably its own.",
    intro: "Partnering with Makers Co. on Kuda's new identity has been a major highlight. Kuda's illustrations capture its brand values of simplicity, innovation, inclusivity and user-centricity, using minimal design elements, vibrant colour and diverse representation.",
  }),
  P({
    slug: "hairlook",
    title: "Hairlook",
    tags: ["branding"],
    discipline: "Branding · Graphic design",
    summary: "A vibrant, inclusive identity that celebrates individuality through hair care.",
    intro: "A vibrant and inclusive brand identity that celebrates individuality, creativity and self-expression through hair care. Inspired by the diversity of the industry, the visual identity is modern, stylish and sophisticated.",
  }),
  P({
    slug: "lulu",
    title: "Lulu Animations",
    tags: ["branding", "ui-web"],
    discipline: "Branding · Web design",
    summary: "Chunky lettering and a vibrant palette for a brand that demands attention.",
    intro: "Partnering with another creative agency, we created a brand that immediately grabs your interest. Chunky lettering combined with a vibrant colour palette demands attention and sets Lulu apart from the crowd.",
  }),
  P({
    slug: "ablely",
    title: "Ablely",
    tags: ["branding", "ui-web", "illustration"],
    discipline: "Branding · Web design",
    summary: "An inclusive brand identity and website that helped a fresh recruitment company launch.",
    intro: "Our partnership with Ablely resulted in an inclusive brand identity and website that enabled Ablely to launch. Ablely brings a fresh face to recruitment, with founders who truly understand the needs of both candidates and recruiters.",
  }),
  P({
    slug: "gumtree",
    title: "Gumtree",
    tags: ["illustration", "branding"],
    discipline: "Branding · Illustrations",
    summary: "An illustration style that is uniquely South African, for Gumtree's revamped app and website.",
    intro: "We created an illustration style that is uniquely South African, speaking to the diverse audience of the app and the country as a whole, and tailored to Gumtree's brand identity. It is used across the revamped app and website.",
  }),
  P({
    slug: "lawazem",
    title: "Lawazem",
    tags: ["branding"],
    discipline: "Branding",
    summary: "A dependable, professional identity inspired by connected supply chains.",
    intro: "Drawing inspiration from seamless logistics and connected supply chains, the visual identity embodies professionalism and dependability. The palette pairs corporate tones with accents of vitality, reflecting Lawazem's role in helping businesses grow.",
  }),
];

export const findProject = (slug) => projects.find((p) => p.slug === slug);

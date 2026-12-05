/**
 * Everything about you that appears on the site. Edit here, not in components.
 * Strings wrapped in [SQUARE BRACKETS] are placeholders that render visibly
 * until you replace them.
 */
export const profile = {
  name: "Jishnu A P",
  shortName: "Jishnu",
  role: "Full-Stack Developer",
  location: "Ottapalam, Kerala, India",
  /** One specific sentence about what you build. Shown under your name. */
  pitch:
    "I build Next.js interfaces and the Node.js APIs behind them — at work on content and admin platforms, and on my own with Revalo, a live car-valuation product.",
  current: {
    company: "JIIXEL ARC",
    title: "Full-Stack Developer",
    since: "2026-01",
  },
  /**
   * Availability badge in the hero and nav. Off until you confirm it.
   * Set `show: true` and edit the label to publish it.
   */
  availability: {
    show: false,
    label: "Open to full-stack roles",
  },
  email: "apjishnu23@gmail.com",
  links: {
    github: "https://github.com/APJishnu",
    linkedin: "https://www.linkedin.com/in/jishnu-ap-335184308/",
  },
  resume: {
    href: "/resume/JISHNU_TECH_RESUME.pdf",
    filename: "Jishnu-AP-Resume.pdf",
  },
  photo: {
    src: "/images/jishnu-portrait.webp",
    alt: "Portrait of Jishnu A P",
  },
  about: [
    "I’m a full-stack developer from Ottapalam, Kerala. I started working professionally in 2024 at Techfriar in Kochi, building product features across the frontend and the APIs behind them — authentication, payments, live updates.",
    "Today I work at JIIXEL ARC, where I build the admin application for Okinawa Navi. In my own time I build and run Revalo, which is where I own every layer: the interface, the API, the data and the deployment.",
    "[ADD A PERSONAL LINE — what you care about in your work, or what you do outside it.]",
  ],
  /** "Focus areas" card under the hero. Each line comes from real work in experience.ts. */
  focus: [
    { title: "Product interfaces", detail: "Next.js and React screens: forms, data tables, editing flows" },
    { title: "APIs and data", detail: "REST APIs on Node.js with MongoDB and PostgreSQL" },
    { title: "Auth and payments", detail: "JWT, role-based access, Razorpay with webhooks" },
    { title: "Real-time updates", detail: "Live results over Server-Sent Events" },
  ],
  education: {
    qualification: "Diploma in Computer Engineering",
    institution: "IPT & GPTC Shoranur, Kerala",
    period: "2021 — 2024",
  },
  siteUrl: "https://jishnuap.in",
} as const;

export type Profile = typeof profile;

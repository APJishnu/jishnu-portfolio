/** Navigation and section ids, shared by the nav, palette and sitemap. */
export const sections = [
  { id: "stack", label: "Tech stack", path: "/api/stack" },
  { id: "process", label: "Process", path: "/api/process" },
  { id: "work", label: "Projects", path: "/api/projects" },
  { id: "experience", label: "Experience", path: "/api/experience" },
  { id: "about", label: "About", path: "/api/about" },
  { id: "contact", label: "Contact", path: "/api/contact" },
] as const;

/** Links in the top bar (contact is the "Let's talk" button). */
export const navSections = sections.filter((s) => s.id === "work" || s.id === "experience" || s.id === "about");

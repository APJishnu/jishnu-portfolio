/** Navigation and section ids, shared by the nav, palette and sitemap. */
export const sections = [
  { id: "work", label: "Work", path: "/api/projects" },
  { id: "experience", label: "Experience", path: "/api/experience" },
  { id: "skills", label: "Skills", path: "/api/stack" },
  { id: "about", label: "About", path: "/api/about" },
  { id: "contact", label: "Contact", path: "/api/contact" },
] as const;

/** Links in the top bar. */
export const navSections = sections;

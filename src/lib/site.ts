/** Navigation and section ids, shared by the nav, palette and sitemap. */
export const sections = [
  { id: "work", label: "Work", path: "/api/projects" },
  { id: "experience", label: "Experience", path: "/api/experience" },
  { id: "stack", label: "Stack", path: "/api/stack" },
  { id: "about", label: "About", path: "/api/about" },
  { id: "contact", label: "Contact", path: "/api/contact" },
] as const;

export const navSections = sections.filter((s) => s.id !== "stack");

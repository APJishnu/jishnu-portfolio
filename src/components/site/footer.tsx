import { profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">© {year} {profile.name}</p>
        <nav className="footer-links" aria-label="Elsewhere">
          <a className="u-link" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="u-link" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="u-link" href={profile.resume.href} download={profile.resume.filename}>Resume</a>
          <a className="u-link" href="#main">Top ↑</a>
        </nav>
      </div>
    </footer>
  );
}

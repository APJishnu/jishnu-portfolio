import { profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">© {year} {profile.name}</p>
        <p className="footer-api">
          This site is also an API: <a href="/api"><code>curl jishnuap.in/api</code></a>
        </p>
        <nav className="footer-links" aria-label="Elsewhere">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.resume.href} download={profile.resume.filename}>Resume</a>
          <a href="#main">Top ↑</a>
        </nav>
      </div>
    </footer>
  );
}

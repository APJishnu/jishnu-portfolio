import { profile } from "@/content/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="dk-footer">
      <div className="dk-container dk-footer-inner">
        <p>
          © {year} {profile.name} · Built with Next.js
        </p>
        <nav aria-label="Elsewhere">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.resume.href} download={profile.resume.filename}>Resume</a>
          <a href="#main">Top ↑</a>
        </nav>
      </div>
    </footer>
  );
}

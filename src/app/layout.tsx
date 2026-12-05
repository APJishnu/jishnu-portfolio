import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "@/app/globals.css";
import "@/app/responsive.css";
import { CommandPalette } from "@/components/site/command-palette";
import { Enhancements } from "@/components/site/enhancements";
import { SiteFooter } from "@/components/site/footer";
import { SiteNav } from "@/components/site/nav";
import { profile } from "@/content/profile";

// "optional": if Geist isn't ready within ~100ms on a slow first visit, keep the
// size-matched fallback instead of swapping late (protects LCP; cached visits get Geist).
const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "optional" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = `${profile.name} — ${profile.role}`;
const description =
  "Full-stack developer in Kerala, India. I build Next.js interfaces and the Node.js APIs behind them. See Revalo, my live car-valuation product, and my work at JIIXEL ARC and Techfriar.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.siteUrl }],
  openGraph: { type: "website", url: "/", siteName: profile.name, title, description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F11" },
  ],
  colorScheme: "light dark",
  viewportFit: "cover",
};

/** Runs before first paint: theme (dark unless you chose light, so no flash), JS flag, load-intro flag. */
const bootScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("theme");d.dataset.theme=t==="light"?"light":"dark";d.classList.add("js");d.dataset.intro=""}catch(e){document.documentElement.dataset.theme="dark"}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  image: `${profile.siteUrl}${profile.photo.src}`,
  address: { "@type": "PostalAddress", addressLocality: "Ottapalam", addressRegion: "Kerala", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: profile.current.company },
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Fastify", "MongoDB", "PostgreSQL", "REST APIs"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteNav />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <CommandPalette />
        <Enhancements />
      </body>
    </html>
  );
}

import { profile } from "@/content/profile";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${profile.name} — ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    path: "/api/jishnu",
    title: profile.name,
    subtitle: "Full-stack developer. Next.js interfaces and the Node.js APIs behind them.",
    foot: `${profile.role} · ${profile.location}`,
  });
}

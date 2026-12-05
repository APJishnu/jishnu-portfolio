import Image from "next/image";

import type { Screenshot } from "@/content/projects";

/** A screenshot, or a clearly marked placeholder box of the same size. */
export function Shot({ shot, sizes, priority = false, className = "" }: { shot: Screenshot; sizes: string; priority?: boolean; className?: string }) {
  if (!shot.src) {
    return (
      <div className={`shot-placeholder ${className}`} style={{ aspectRatio: `${shot.width} / ${shot.height}` }} role="img" aria-label={`${shot.alt} (screenshot coming soon)`}>
        <span>{shot.placeholder ?? "[ADD SCREENSHOT]"}</span>
      </div>
    );
  }
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      priority={priority}
      className={`shot ${className}`}
    />
  );
}

export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-view">{children}</div>
    </div>
  );
}

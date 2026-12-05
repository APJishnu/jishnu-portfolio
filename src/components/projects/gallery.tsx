"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

import type { Screenshot } from "@/content/projects";
import { BrowserFrame } from "@/components/ui/shot";

interface GalleryProps {
  url: string;
  shots: readonly Screenshot[];
  priority?: boolean;
}

/**
 * Screenshot tabs inside a browser frame. All shots share one box, so switching
 * never shifts layout; the active one crossfades in (opacity only).
 */
export function Gallery({ url, shots, priority = false }: GalleryProps) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + shots.length) % shots.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="gallery">
      <BrowserFrame url={url}>
        <div className="gallery-stage">
          {shots.map((shot, i) => {
            const isPhone = shot.height > shot.width;
            return (
              <div
                key={i}
                id={`${id}-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`${id}-tab-${i}`}
                aria-hidden={i !== active}
                className={`gallery-slide${i === active ? " is-active" : ""}${isPhone ? " is-phone" : ""}`}
              >
                {shot.src && (
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes={isPhone ? "(min-width: 1024px) 260px, 40vw" : "(min-width: 1200px) 1100px, 94vw"}
                    priority={priority && i === 0}
                    loading={priority && i === 0 ? undefined : "lazy"}
                    className={isPhone ? "phone-shot" : "gallery-img"}
                  />
                )}
              </div>
            );
          })}
        </div>
      </BrowserFrame>
      {shots.length > 1 && (
        <div className="gallery-tabs" role="tablist" aria-label="Screenshots">
          {shots.map((shot, i) => (
            <button
              key={i}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {shot.label ?? `Screen ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

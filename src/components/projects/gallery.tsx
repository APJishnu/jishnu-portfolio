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
 * never shifts layout; the active one slides/fades in from the side it came from.
 * On touch screens you can also swipe the frame left or right; dots show position.
 */
export function Gallery({ url, shots, priority = false }: GalleryProps) {
  const [active, setActiveState] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [touched, setTouched] = useState(false);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const start = useRef<{ x: number; y: number } | null>(null);

  const setActive = (next: number) => {
    setTouched(true);
    setDir(next >= active ? 1 : -1);
    setActiveState(next);
  };
  const step = (by: 1 | -1) => {
    const next = (active + by + shots.length) % shots.length;
    setTouched(true);
    setDir(by);
    setActiveState(next);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch" || shots.length < 2) return;
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const next = (i + by + shots.length) % shots.length;
    setTouched(true);
    setDir(by);
    setActiveState(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={`gallery${touched ? " is-touched" : ""}`} style={{ ["--dir" as string]: dir }}>
      <BrowserFrame url={url}>
        <div
          className="gallery-stage"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
        >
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
          {shots.length > 1 && (
            <span className="gallery-dots">
              {shots.map((shot, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === active ? "is-on" : undefined}
                  aria-label={`Show ${shot.label ?? `screen ${i + 1}`} screenshot`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                />
              ))}
            </span>
          )}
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

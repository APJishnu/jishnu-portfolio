"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

import { prefersReducedMotion } from "@/lib/client-actions";

type VTDocument = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };
declare global {
  interface Window {
    __vtDone?: () => void;
  }
}

/**
 * A link whose project screenshot morphs into the case-study hero (View Transitions API).
 * The clicked card's visual gets `view-transition-name: project-shot` just before the
 * navigation; the case page's hero visual has the same name. Falls back to a normal link.
 */
export function TransitionLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const doc = document as VTDocument;
    if (e.defaultPrevented || !doc.startViewTransition || prefersReducedMotion()) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const shot = e.currentTarget.closest("[data-vt-card]")?.querySelector<HTMLElement>("[data-vt-shot]");
    if (shot) shot.style.viewTransitionName = "project-shot";
    doc.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          const done = () => {
            window.__vtDone = undefined;
            resolve();
          };
          window.__vtDone = done;
          router.push(href);
          window.setTimeout(done, 1200);
        }),
    );
  };
  return <Link href={href} onClick={handle} {...rest} />;
}

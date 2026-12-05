"use client";

import { ArrowRight, Braces, Copy, Download, ExternalLink, FileText, Moon, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { copyEmail, toggleTheme } from "@/lib/client-actions";
import { sections } from "@/lib/site";

interface Item {
  id: string;
  group: "Go to" | "Projects" | "Actions" | "API";
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
}

/** Subsequence match: "rvl" matches "Revalo". Lower score = better. */
function score(query: string, text: string) {
  if (!query) return 0;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  const direct = t.indexOf(q);
  if (direct >= 0) return direct;
  let ti = 0;
  let gaps = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return -1;
    gaps += found - ti;
    ti = found + 1;
  }
  return 100 + gaps;
}

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);
  const open = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    setQuery("");
    setIndex(0);
    d.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      close();
      router.push(href);
    };
    const ext = (href: string) => () => {
      close();
      window.open(href, "_blank", "noopener,noreferrer");
    };
    return [
      ...sections.map((s) => ({ id: `go-${s.id}`, group: "Go to" as const, label: s.label, icon: <ArrowRight size={16} />, run: go(`/#${s.id}`) })),
      ...projects.map((p) => ({ id: `p-${p.slug}`, group: "Projects" as const, label: p.title, hint: p.tagline, icon: <FileText size={16} />, run: go(`/work/${p.slug}`) })),
      { id: "copy", group: "Actions", label: "Copy email address", hint: profile.email, icon: <Copy size={16} />, run: () => { close(); void copyEmail(); } },
      {
        id: "resume", group: "Actions", label: "Download resume", hint: "PDF", icon: <Download size={16} />,
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = profile.resume.href;
          a.download = profile.resume.filename;
          a.click();
        },
      },
      { id: "theme", group: "Actions", label: "Toggle theme", hint: "Light / dark", icon: <Moon size={16} />, run: () => { close(); toggleTheme(); } },
      { id: "gh", group: "Actions", label: "Open GitHub", icon: <ExternalLink size={16} />, run: ext(profile.links.github) },
      { id: "li", group: "Actions", label: "Open LinkedIn", icon: <ExternalLink size={16} />, run: ext(profile.links.linkedin) },
      { id: "api", group: "API", label: "GET /api", hint: "Endpoint index", icon: <Braces size={16} />, run: ext("/api") },
      { id: "api-me", group: "API", label: "GET /api/jishnu", hint: "Profile as JSON", icon: <Braces size={16} />, run: ext("/api/jishnu") },
    ] satisfies Item[];
  }, [close, router]);

  const results = useMemo(() => {
    return items
      .map((item) => ({ item, s: score(query, `${item.label} ${item.hint ?? ""} ${item.group}`) }))
      .filter((r) => r.s >= 0)
      .sort((a, b) => (query ? a.s - b.s : 0))
      .map((r) => r.item);
  }, [items, query]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", open);
    };
  }, [open, close]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setIndex(Math.max(0, results.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[index]?.run();
    }
  };

  let lastGroup = "";

  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Command menu"
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="palette-panel">
        <div className="palette-search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search projects, sections, actions…"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[index] ? `${listId}-${results[index].id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search the site"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" className="palette-esc" onClick={close}>
            Esc
          </button>
        </div>
        <ul id={listId} ref={listRef} role="listbox" aria-label="Results" className="palette-list">
          {results.length === 0 && <li className="palette-empty">No matches for “{query}”</li>}
          {results.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {header && <div className="palette-group" aria-hidden="true">{header}</div>}
                <div
                  id={`${listId}-${item.id}`}
                  role="option"
                  aria-selected={i === index}
                  data-index={i}
                  className="palette-item"
                  onMouseMove={() => setIndex(i)}
                  onClick={() => item.run()}
                >
                  <span className="palette-icon" aria-hidden="true">{item.icon}</span>
                  <span className="palette-label">{item.label}</span>
                  {item.hint && <span className="palette-hint">{item.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="palette-foot" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </dialog>
  );
}

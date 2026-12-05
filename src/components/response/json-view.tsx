import type { ReactNode } from "react";

type Json = string | number | boolean | null | readonly Json[] | { readonly [k: string]: Json };

interface Line {
  depth: number;
  /** Top-level key this line belongs to, used to link JSON ↔ rendered layout. */
  root?: string;
  node: ReactNode;
}

const P = ({ children }: { children: ReactNode }) => <span className="j-p">{children}</span>;

function scalar(v: string | number | boolean | null): ReactNode {
  if (typeof v === "string") {
    const href = /^(https?:|mailto:)/.test(v) ? v : undefined;
    const text = `"${v}"`;
    return <span className="j-s">{href ? <span data-url>{text}</span> : text}</span>;
  }
  if (typeof v === "number") return <span className="j-n">{v}</span>;
  return <span className="j-b">{String(v)}</span>;
}

function walk(value: Json, depth: number, lines: Line[], prefix: ReactNode, trailing: boolean, root?: string) {
  const comma = trailing ? <P>,</P> : null;
  if (value === null || typeof value !== "object") {
    lines.push({ depth, root, node: <>{prefix}{scalar(value)}{comma}</> });
    return;
  }
  const isArr = Array.isArray(value);
  const entries: [string | null, Json][] = isArr
    ? (value as readonly Json[]).map((v) => [null, v])
    : Object.entries(value as Record<string, Json>);
  const [open, close] = isArr ? ["[", "]"] : ["{", "}"];

  // Short arrays of scalars stay on one line, like most pretty-printers' compact mode.
  if (isArr && entries.every(([, v]) => v === null || typeof v !== "object") && entries.length <= 8) {
    lines.push({
      depth,
      root,
      node: (
        <>
          {prefix}
          <P>[</P>
          {entries.map(([, v], i) => (
            <span key={i}>
              {scalar(v as string)}
              {i < entries.length - 1 ? <P>, </P> : null}
            </span>
          ))}
          <P>]</P>
          {comma}
        </>
      ),
    });
    return;
  }

  lines.push({ depth, root, node: <>{prefix}<P>{open}</P></> });
  entries.forEach(([k, v], i) => {
    const childRoot = depth === 0 && k ? k : root;
    const keyNode = k ? <><span className="j-k">&quot;{k}&quot;</span><P>: </P></> : null;
    walk(v, depth + 1, lines, keyNode, i < entries.length - 1, childRoot);
  });
  lines.push({ depth, root, node: <><P>{close}</P>{comma}</> });
}

export function JsonView({ data, className = "" }: { data: unknown; className?: string }) {
  const lines: Line[] = [];
  walk(JSON.parse(JSON.stringify(data)) as Json, 0, lines, null, false);
  return (
    <pre className={`json-view ${className}`}>
      <code>
        {lines.map((l, i) => (
          <span key={i} className="j-line" data-link={l.root} style={{ ["--i" as string]: Math.min(i, 40) }}>
            {"  ".repeat(l.depth)}
            {l.node}
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}

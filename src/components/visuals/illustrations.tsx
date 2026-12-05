/**
 * Custom animated illustrations for projects whose real screens can't be shown
 * (company work) or haven't been captured yet. They explain how each product
 * works rather than pretending to be screenshots, and are labelled as such.
 *
 * Pure CSS: animations start when an ancestor gets `.is-visible` (scroll reveal),
 * play a limited number of times, and are instant under prefers-reduced-motion.
 */

const style = (vars: Record<string, string | number>) => vars as React.CSSProperties;

function Frame({ url, label, children, caption }: { url: string; label: string; children: React.ReactNode; caption: string }) {
  return (
    <figure className="illus">
      <div className="illus-bar" aria-hidden="true">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-url">{url}</span>
        <span className="illus-tag">Illustration</span>
      </div>
      <div className="illus-stage" aria-hidden="true">
        {children}
      </div>
      <figcaption className="sr-only">
        {label}. {caption}
      </figcaption>
    </figure>
  );
}

/* ─────────────── VoteFriar: votes stream in over Server-Sent Events ─────────────── */
const vfOptions = [
  { label: "Option A", to: 0.42, mid: 0.36 },
  { label: "Option B", to: 0.31, mid: 0.38 },
  { label: "Option C", to: 0.18, mid: 0.17 },
  { label: "Option D", to: 0.09, mid: 0.09 },
];

export function VoteFriarIllustration() {
  return (
    <Frame
      url="votefriar · admin / results"
      label="Illustration of VoteFriar: a live poll results screen where vote bars update as events stream in over Server-Sent Events"
      caption="Illustration — company project, screens not public."
    >
      <div className="vf">
        <div className="vf-head">
          <div>
            <p className="ill-kicker">Poll results</p>
            <p className="ill-title">Which option should we pick?</p>
          </div>
          <span className="vf-live"><i />Live · SSE</span>
        </div>
        <div className="vf-body">
          <ul className="vf-bars">
            {vfOptions.map((o, i) => (
              <li key={o.label} style={style({ "--to": o.to, "--mid": o.mid, "--i": i })}>
                <span className="vf-label">{o.label}</span>
                <span className="vf-track"><span className="vf-fill" /></span>
                <span className="vf-pct">{Math.round(o.to * 100)}%</span>
              </li>
            ))}
          </ul>
          <div className="vf-log">
            <p className="ill-kicker">Event stream</p>
            {["vote  · option A", "vote  · option B", "tally · updated", "vote  · option A"].map((e, i) => (
              <code key={i} style={style({ "--i": i })}>
                <span>event:</span> {e}
              </code>
            ))}
          </div>
        </div>
        <div className="vf-foot">
          <span><b className="vf-count" /> votes</span>
          <span className="ill-muted">Updated without refresh</span>
        </div>
      </div>
    </Frame>
  );
}

/* ─────────────── Okinawa Navi: admin table → edit drawer → upload → saved ─────────────── */
const okRows = [
  { name: "Shuri Castle", cat: "Sightseeing", status: "Published" },
  { name: "Kokusai Street", cat: "Shopping", status: "Published" },
  { name: "Churaumi Aquarium", cat: "Family", status: "Draft" },
  { name: "Cape Manzamo", cat: "Nature", status: "Published" },
  { name: "Makishi Market", cat: "Food", status: "Draft" },
];

export function OkinawaIllustration() {
  return (
    <Frame
      url="okinawa-navi · admin / spots"
      label="Illustration of the Okinawa Navi admin app: a content table, an edit drawer with form fields, an image upload progressing, and a saved confirmation"
      caption="Illustration — company project, screens not public."
    >
      <div className="ok">
        <aside className="ok-side">
          <p className="ok-brand">Navi Admin</p>
          {["Dashboard", "Spots", "Articles", "Media", "Users"].map((n) => (
            <span key={n} className={n === "Spots" ? "is-active" : undefined}>{n}</span>
          ))}
        </aside>
        <div className="ok-main">
          <div className="ok-toolbar">
            <p className="ill-title">Spots</p>
            <span className="ok-search">Search…</span>
            <span className="ok-btn">+ New</span>
          </div>
          <div className="ok-table">
            <div className="ok-row ok-th"><span>Name</span><span>Category</span><span>Status</span></div>
            {okRows.map((r, i) => (
              <div key={r.name} className={`ok-row${i === 1 ? " is-target" : ""}`} style={style({ "--i": i })}>
                <span className="ok-name"><i className="ok-thumb" />{r.name}</span>
                <span className="ill-muted">{r.cat}</span>
                <span className={`ok-chip ${r.status === "Draft" ? "is-draft" : ""}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="ok-drawer">
          <p className="ill-title">Edit spot</p>
          <label className="ok-field"><span>Name</span><b>Kokusai Street</b><i className="ok-valid">✓</i></label>
          <label className="ok-field"><span>Category</span><b>Shopping ▾</b></label>
          <div className="ok-upload">
            <span>cover.jpg</span>
            <span className="ok-progress"><span /></span>
          </div>
          <div className="ok-save">
            <span className="ok-save-idle">Save changes</span>
            <span className="ok-save-done">Saved ✓</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ─────────────── CineMagic: pick seats → pay → confirmed ─────────────── */
const ROWS = 6;
const COLS = 10;
const taken = new Set(["0-3", "0-4", "1-1", "1-8", "2-0", "2-5", "3-6", "3-7", "4-2", "5-4", "5-5", "1-4"]);
const picked = ["3-4", "3-5"];

export function CineMagicIllustration() {
  return (
    <Frame
      url="cinemagic · book seats"
      label="Illustration of CineMagic: a cinema seat map where two seats are selected, followed by a Razorpay payment and a booking confirmation"
      caption="Illustration — a screenshot can replace this later."
    >
      <div className="cm">
        <div className="cm-head">
          <div>
            <p className="ill-kicker">Evening show · 7:30 PM</p>
            <p className="ill-title">Choose your seats</p>
          </div>
          <span className="cm-legend"><i className="cm-seat" />Free <i className="cm-seat is-taken" />Taken <i className="cm-seat is-mine" />Yours</span>
        </div>
        <div className="cm-hall">
          <div className="cm-screen">Screen</div>
          <div className="cm-grid" style={style({ "--cols": COLS })}>
            {Array.from({ length: ROWS * COLS }, (_, k) => {
              const id = `${Math.floor(k / COLS)}-${k % COLS}`;
              const pick = picked.indexOf(id);
              return (
                <i
                  key={id}
                  className={`cm-seat${taken.has(id) ? " is-taken" : ""}${pick >= 0 ? " is-pick" : ""}`}
                  style={pick >= 0 ? style({ "--p": pick }) : undefined}
                />
              );
            })}
          </div>
        </div>
        <div className="cm-foot">
          <span><b>2 seats</b> · E5, E6 · ₹480</span>
          <span className="cm-pay">
            <span className="cm-pay-idle">Pay with Razorpay</span>
            <span className="cm-pay-done">Booked ✓</span>
          </span>
        </div>
      </div>
    </Frame>
  );
}

export function Illustration({ kind }: { kind: "votefriar" | "okinawa" | "cinemagic" }) {
  if (kind === "votefriar") return <VoteFriarIllustration />;
  if (kind === "okinawa") return <OkinawaIllustration />;
  return <CineMagicIllustration />;
}

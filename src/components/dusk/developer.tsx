/**
 * Original illustration: a developer in a hoodie, backpack on, sitting on a rock
 * with a laptop on his knees, back-lit by the setting sun on his left.
 * The figure is painted twice: once in rim-light orange nudged toward the sun,
 * then in body colours on top, so every sun-facing edge glows.
 */

type Part = "skin" | "skinLit" | "hair" | "hood" | "hoodDark" | "pants" | "pantsDark" | "pack" | "packDark" | "shoe";

const BODY: Record<Part, string> = {
  skin: "#3d2732",
  skinLit: "#5a3540",
  hair: "#110c1b",
  hood: "#2c2752",
  hoodDark: "#1b1736",
  pants: "#1e1b37",
  pantsDark: "#15122a",
  pack: "#4b4762",
  packDark: "#2d2942",
  shoe: "#0f0c1c",
};

function Shapes({ paint }: { paint: (p: Part) => string }) {
  return (
    <>
      {/* far leg, behind the near one */}
      <path fill={paint("pantsDark")} d="M352 398 C326 392 300 382 286 374 C274 368 266 382 276 390 L282 396 C288 414 292 436 292 452 L314 452 C314 430 310 410 306 394 Z" />
      <path fill={paint("shoe")} d="M284 448 L314 448 C320 455 320 462 314 464 L274 464 C266 464 266 455 276 452 Z" />

      {/* backpack */}
      <path fill={paint("packDark")} d="M362 270 C384 256 422 264 436 290 C448 318 446 362 438 388 C434 400 418 404 400 402 L384 400 C394 356 388 304 362 270 Z" />
      <path fill={paint("pack")} d="M376 272 C396 264 420 272 430 292 C438 316 437 356 430 380 C427 390 418 393 406 392 L396 391 C402 350 398 306 376 272 Z" />
      <path fill={paint("packDark")} d="M400 318 C414 314 432 318 436 328 L434 364 C430 372 414 374 402 370 Z" />
      <path fill="none" stroke={paint("packDark")} strokeWidth="5" strokeLinecap="round" d="M382 264 C388 252 402 252 408 262" />

      <path fill={paint("skin")} d="M312 256 L328 254 L332 274 L316 279 Z" />
      {/* torso in a hoodie, hunched toward the screen */}
      <path fill={paint("hood")} d="M318 284 C330 272 356 266 376 272 C400 286 414 330 418 372 C420 390 414 402 400 404 L346 404 C334 384 322 352 314 324 C308 306 309 293 318 284 Z" />
      <path fill={paint("hoodDark")} d="M376 272 C394 290 404 330 406 372 C407 390 404 400 396 403 L388 403 C394 360 392 310 376 272 Z" />
      {/* hood bunched at the nape */}
      <path fill={paint("hoodDark")} d="M314 272 C328 258 358 258 374 272 C362 286 336 288 320 283 Z" />

      {/* near thigh up to a raised knee, shin down to the ledge, shoe */}
      <path fill={paint("pants")} d="M396 380 C356 374 310 358 272 344 C256 338 242 352 250 366 C290 390 344 410 392 414 C402 410 404 386 396 380 Z" />
      <path fill={paint("pantsDark")} d="M246 360 C242 392 243 424 246 452 L268 452 C268 432 276 410 281 390 C285 372 278 352 262 352 Z" />
      <path fill={paint("shoe")} d="M238 448 L272 448 C279 455 278 462 272 464 L224 464 C215 464 216 455 226 452 Z" />

      {/* backpack strap over the shoulder */}
      <path fill={paint("packDark")} d="M354 274 L368 277 C360 300 350 322 343 342 L330 338 C338 316 348 296 354 274 Z" />

      {/* arm: shoulder → elbow → hands on the keys */}
      <path fill={paint("hood")} d="M334 288 C320 308 314 332 316 350 C318 362 334 362 336 350 C338 330 344 312 354 296 Z" />
      <path fill="none" stroke={paint("hoodDark")} strokeWidth="2" strokeLinecap="round" d="M336 300 C328 318 324 334 325 350" />
      <path fill={paint("hood")} d="M322 340 C306 344 292 348 280 350 C268 353 268 368 282 366 C298 364 314 360 332 357 Z" />

      {/* the head bowed to the screen: profile, ear, beard, curly hair */}
      <g transform="translate(302 242) rotate(-25)">
        <path
          fill={paint("skin")}
          d="M0 -26 C-16 -26 -22 -14 -22 -4 L-23 2 L-30 10 L-23 13 L-23 17 L-21 20 L-21 24 C-14 30 4 30 12 22 C22 14 24 -6 18 -16 C12 -25 6 -26 0 -26 Z"
        />
        <ellipse fill={paint("skinLit")} cx="7" cy="4" rx="4" ry="6.5" />
        <g fill={paint("hair")}>
          <ellipse cx="4" cy="-12" rx="20" ry="15" />
          <circle cx="-17" cy="-15" r="8" />
          <circle cx="-8" cy="-23" r="9.5" />
          <circle cx="4" cy="-26" r="10" />
          <circle cx="15" cy="-21" r="9.5" />
          <circle cx="21" cy="-10" r="8.5" />
          <circle cx="21" cy="3" r="7" />
          <circle cx="16" cy="13" r="5.5" />
          <path d="M-22 12 L-21 24 C-14 31 4 31 13 22 L15 12 C8 18 -6 19 -14 13 Z" />
        </g>
      </g>
    </>
  );
}

/** A tuft of grass blades fanning out from (x, y). */
function Tuft({ x, y, s = 1, n = 6, seed = 1 }: { x: number; y: number; s?: number; n?: number; seed?: number }) {
  let r = seed;
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const blades = Array.from({ length: n }, (_, i) => {
    const a = (-0.9 + (1.8 * i) / Math.max(1, n - 1) + (rand() - 0.5) * 0.3) * 0.75;
    const len = (34 + rand() * 30) * s;
    const bx = x + (i - n / 2) * 2.4 * s;
    const tx = bx + Math.sin(a) * len;
    const ty = y - Math.cos(a) * len;
    const cx = bx + Math.sin(a) * len * 0.35;
    const cy = y - Math.cos(a) * len * 0.7;
    const w = 2.6 * s;
    return `M${(bx - w).toFixed(1)} ${y} Q${(cx - w * 0.4).toFixed(1)} ${cy.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(cx + w * 0.6).toFixed(1)} ${cy.toFixed(1)} ${(bx + w).toFixed(1)} ${y} Z`;
  });
  return <path d={blades.join(" ")} />;
}

export function Developer({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 700" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dv-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2c5a" />
          <stop offset="0.45" stopColor="#211a3c" />
          <stop offset="1" stopColor="#0e0b20" />
        </linearGradient>
        <linearGradient id="dv-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a35f72" />
          <stop offset="0.4" stopColor="#6a4372" />
          <stop offset="1" stopColor="#2e2449" />
        </linearGradient>
        <linearGradient id="dv-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe6c0" />
          <stop offset="0.5" stopColor="#ffa95f" />
          <stop offset="1" stopColor="#ff6c30" />
        </linearGradient>
        <linearGradient id="dv-blade" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#11141c" />
          <stop offset="0.55" stopColor="#334030" />
          <stop offset="1" stopColor="#f2b264" />
        </linearGradient>
        <filter id="dv-rim" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>
        <filter id="dv-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* ── rock: a seat, and a ledge lower left for the feet ── */}
      <path fill="url(#dv-rock)" d="M20 700 L112 494 L196 464 L312 468 L340 424 L384 408 L462 402 L524 416 L572 446 L600 466 V700 Z" />
      <path fill="url(#dv-top)" opacity="0.9" d="M196 464 L312 468 L340 424 L384 408 L462 402 L524 416 L496 436 L404 436 L352 452 L318 486 L222 482 Z" />
      <g fill="#130e28" opacity="0.8">
        <path d="M222 482 L318 486 L352 452 L372 520 L330 700 L160 700 Z" />
        <path d="M404 436 L496 436 L540 490 L520 700 L392 700 L420 500 Z" />
      </g>
      <g fill="#2e2249" opacity="0.85">
        <path d="M112 494 L196 464 L222 482 L160 700 L20 700 Z" />
        <path d="M496 436 L524 416 L572 446 L600 466 V700 L580 700 L540 490 Z" />
      </g>
      <g fill="none" stroke="#0b0918" strokeWidth="1.5" opacity="0.6">
        <path d="M150 520 L178 500 M262 520 L300 506 L318 530 M440 470 L470 462 M548 500 L566 520" />
      </g>
      {/* sun-lit top edge */}
      <path d="M112 494 L196 464 L312 468 L340 424 L384 408 L462 402 L524 416" fill="none" stroke="#ffb27c" strokeWidth="2.4" strokeLinejoin="round" opacity="0.9" />
      <path d="M196 464 L222 482 L318 486 L352 452 L404 436 L496 436 L524 416" fill="none" stroke="#ffb27c" strokeWidth="1.1" opacity="0.3" />

      {/* ── screen light spilling onto him ── */}
      <ellipse className="dk-screen-glow" cx="276" cy="318" rx="62" ry="50" fill="#ff8a3d" opacity="0.55" filter="url(#dv-glow)" />

      {/* ── the developer: rim pass, then body pass ── */}
      <g filter="url(#dv-rim)" transform="translate(-2.4 -1.6)">
        <Shapes paint={() => "#ffb07a"} />
      </g>
      <Shapes paint={(p) => BODY[p]} />
      {/* screen-lit cuff */}
      <path d="M282 351 C276 354 274 362 282 365" fill="none" stroke="#ff9a5a" strokeWidth="2" opacity="0.6" />

      {/* ── laptop: the screen faces him, tilted back ── */}
      <path d="M252 358 L238 304 L286 296 L300 366 Z" fill="#1a1530" />
      <path d="M256 354 L244 309 L282 302 L294 361 Z" fill="url(#dv-screen)" />
      <g fill="none" stroke="#5c2008" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-10 269 332)">
        <path d="M260 325 L253 332 L260 339" />
        <path d="M278 325 L285 332 L278 339" />
        <path d="M273 321 L265 343" />
      </g>
      <path d="M248 358 L318 370 L322 376 L250 364 Z" fill="#cbc5e8" />
      <path d="M250 364 L322 376 L320 379 L252 367 Z" fill="#5d577e" />
      {/* hands over the keys */}
      <ellipse cx="278" cy="362" rx="7" ry="5" fill={BODY.skin} />

      {/* ── grass ── */}
      <g fill="url(#dv-blade)">
        <Tuft x={128} y={500} s={1.1} n={7} seed={3} />
        <Tuft x={176} y={478} s={0.7} n={5} seed={8} />
        <Tuft x={470} y={420} s={0.8} n={6} seed={5} />
        <Tuft x={548} y={448} s={1.2} n={8} seed={11} />
        <Tuft x={80} y={600} s={1.4} n={8} seed={2} />
        <Tuft x={536} y={560} s={1.6} n={9} seed={7} />
      </g>
    </svg>
  );
}

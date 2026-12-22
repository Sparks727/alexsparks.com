"use client"

import * as React from "react"

/**
 * Cloud Ledge Hero — a full-viewport landing hero for an independent
 * designer. The whole hero is one painted night scene, edge to edge: a grassy clifftop with a dirt path, a shed and a
 * leaning utility pole, a lone designer on the path whose laptop throws a
 * warm pool of light, and a moonlit sea of clouds beyond the rock ledge.
 *
 * The one bold device: a huge italic word set in the sky *between* the
 * layers. The cloud sea is behind it; the clifftop, the pole and its wires
 * are in front of it. The layers separate under the pointer, the clouds
 * drift, the laptop glow breathes, and the letters near the pointer lift,
 * tilt and catch the laptop's warm light. With no pointer, a slow light
 * sweep passes over the word now and then.
 *
 * Build-in, in beats of about 0.35 s: sky, clifftop (wires draw on), the
 * eyebrow, the word letter by letter, the glow ignites, the line, the
 * button, then the logo and the footer row. Everything holds still under
 * prefers-reduced-motion.
 *
 * Self-contained: React is the only import. The two painted layers live in
 * public/cloud-ledge-hero; they were generated with ChatGPT.
 *
 * Source: https://21st.dev/@kedhareswer/components/cloud-ledge-hero
 * Local changes: images are self-hosted, the CSS is injected as raw HTML, the
 * logo uses the first letter of `name`, the top padding clears the site
 * header, the word is not an <h1> because the page has its own, and the
 * word is a little smaller below 1200px so "Clearwater" clears the blurb.
 */

export interface CloudLedgeHeroProps {
  /** Small line above the word. */
  eyebrow?: string
  /** The huge italic word. One word reads best. */
  word?: string
  /** Supporting line next to the button. */
  blurb?: string
  ctaLabel?: string
  ctaHref?: string
  /** Wordmark in the footer row, beside the globe. */
  name?: string
  /** Faint centre note in the footer row (hidden on small cards). */
  note?: string
  /** Footer row, right side. */
  services?: string[]
  /** Must be a definite length: percentages collapse on a page with no height chain. */
  height?: string
  /** Where sky.webp and cliff.webp live. */
  imageBase?: string
  /** Google Fonts stylesheet, or null to bring your own Fraunces and Manrope. */
  fontHref?: string | null
  className?: string
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@1,9..144,300..500,0..100,0..1&family=Manrope:wght@400;500;600&display=swap"

const IMG_BASE = "/cloud-ledge-hero/"

/** Fixed palette: the piece never inherits colour from the host page. */
const PAL = {
  card: "#0e1526",
  ink: "#efe7d8",
  soft: "rgba(239,231,216,0.74)",
  bright: "rgba(239,231,216,0.88)",
}
const INK_RGB = [239, 231, 216]
const WARM_RGB = [255, 196, 128]

// #region layout
/** Both paintings are 1536 x 1024. */
export const ART_W = 1536
export const ART_H = 1024
/** The art overhangs the card by this much on every side, so drift and parallax never open an edge. */
export const BLEED = 28
/** Topmost land pixel (of 1024) in each of 48 equal columns of the clifftop cut-out. */
export const LAND = [
  611, 602, 584, 575, 566, 558, 521, 505, 490, 477, 476, 475, 355, 333, 340, 533, 549, 557, 578, 589, 589, 585, 573, 572,
  582, 605, 607, 625, 633, 639, 643, 638, 644, 653, 673, 743, 823, 839, 869, 958, 978, 1008, 1024, 1024, 1024, 1024, 1024,
  1024,
]
/** The laptop screen, in art pixels. */
export const LAPTOP = { x: 634, y: 686 }
/** The two wires: from a crossbar insulator, sagging off the left edge. [x1, y1, x2, y2, sag] in art pixels. */
export const WIRES = [
  [417, 357, -40, 402, 34],
  [471, 344, -40, 380, 30],
]

export function mode(w: number) {
  return w < 600 ? "phone" : w < 760 ? "compact" : "wide"
}

/** The leaning pole's columns: the one piece of land allowed to rise in front of the word. */
export const POLE_COLS = [12, 13, 14]
/** Clearance between any text and the land below it, in px. */
export const TEXT_GAP = 14

export interface TextRect {
  l: number
  r: number
  t: number
  b: number
}

/**
 * Where the art sits inside a card of w x h (CSS px). It covers the card
 * plus BLEED on every side. Wide and compact cards centre it; phones crop
 * towards the designer and the light.
 *
 * It rests on the bottom edge unless that would put land under text: then
 * the art drops (and grows, so it still covers the top) until every column
 * under each text rect is at least TEXT_GAP below that rect. Rect 0 is the
 * word, and only for it the pole may stand in front, up to the word's
 * mid-line: that is the depth device. The laptop never drops below
 * footLine (the footer row's centre line); the footer's labels sit left,
 * centre and right of the designer, never over it (the audit checks).
 */
export function artBox(w: number, h: number, text: TextRect[] = [], footLine = h) {
  const cover = Math.max((w + 2 * BLEED) / ART_W, (h + 2 * BLEED) / ART_H)
  const col = ART_W / LAND.length
  let drop = 0
  let s = cover
  let x = 0
  let y = 0
  const place = () => {
    s = Math.max(cover, (h + 2 * BLEED + drop) / ART_H)
    y = h + BLEED + drop - ART_H * s
    x = mode(w) === "phone" ? w * 0.6 - LAPTOP.x * s : (w - ART_W * s) / 2
    x = Math.min(-BLEED, Math.max(w + BLEED - ART_W * s, x))
  }
  place()
  for (let pass = 0; pass < 60; pass++) {
    let need = 0
    text.forEach((t, k) => {
      const i0 = Math.max(0, Math.floor((t.l - x) / s / col))
      const i1 = Math.min(LAND.length - 1, Math.floor((t.r - x) / s / col))
      for (let i = i0; i <= i1; i++) {
        // the pole may rise in front of the word's lower half, never higher
        const floor = k === 0 && POLE_COLS.indexOf(i) >= 0 ? t.t + (t.b - t.t) * 0.5 : t.b + TEXT_GAP
        need = Math.max(need, floor - (y + LAND[i] * s))
      }
    })
    if (need < 0.5) break
    drop += need
    place()
  }
  // keep the designer and the light above the footer row
  const maxDrop = drop - Math.max(0, y + LAPTOP.y * s - footLine)
  if (maxDrop < drop) {
    drop = Math.max(0, maxDrop)
    place()
  }
  return { s, x, y, w: ART_W * s, h: ART_H * s, drop }
}

/** Card y of the land's top edge at card x cx, for a box from artBox. */
export function landTop(b: { s: number; x: number; y: number }, cx: number) {
  const col = Math.floor((cx - b.x) / b.s / (ART_W / LAND.length))
  const i = Math.max(0, Math.min(LAND.length - 1, col))
  return b.y + LAND[i] * b.s
}

/**
 * The word's font size for a card of w x h. Wide cards aim for an ink width
 * of about 55-60% of the card; very wide, short cards shrink it so the word,
 * the pole's crossing and the designer all fit above the footer.
 */
export function wordSize(w: number, h: number) {
  const m = mode(w)
  if (m === "phone") return Math.min(0.195 * w, 0.3 * h)
  if (m === "compact") return Math.min(0.146 * w, 0.3 * h)
  return Math.min((w < 1200 ? 0.15 : 0.176) * w, 0.34 * h, (0.34 * h * 2.1 * h) / w)
}

/** How much a letter responds at distance d (in letter-heights) from the light. */
export function lift(d: number) {
  return Math.exp(-d * d * 1.6)
}

/** Frame-rate independent easing factor for a per-frame lerp. */
export function easeFor(dt: number, k: number) {
  return 1 - Math.pow(1 - k, Math.min(dt, 64) / 16.67)
}
// #endregion layout

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")"

const EASE = "cubic-bezier(.22,.61,.36,1)"

const CSS = [
  ".cle-root{container-type:size;position:relative;overflow:hidden;font-family:Manrope,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}",
  ".cle-root *{box-sizing:border-box}",
  ".cle-root img{max-width:none}",
  ".cle-card{position:absolute;inset:0;overflow:hidden;container-type:size;isolation:isolate}",
  ".cle-l{position:absolute;left:0;top:0;will-change:transform}",
  ".cle-l img{position:absolute;left:0;top:0;display:block;user-select:none;-webkit-user-drag:none}",
  ".cle-drift{position:absolute;inset:0}",
  ".cle-mist{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}",
  ".cle-mist i{position:absolute;display:block;border-radius:50%;width:70cqw;height:26cqh;left:40cqw;top:52cqh;background:radial-gradient(closest-side,rgba(170,190,230,.16),rgba(170,190,230,0))}",
  ".cle-mist i+i{width:52cqw;height:20cqh;left:58cqw;top:66cqh;background:radial-gradient(closest-side,rgba(210,215,240,.12),rgba(210,215,240,0))}",
  ".cle-wires{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}",
  ".cle-wires path{fill:none;stroke:#141110;stroke-width:1.6px;vector-effect:non-scaling-stroke;stroke-linecap:round}",
  ".cle-sway{transform-box:view-box;transform-origin:444px 350px}",
  ".cle-glow{position:absolute;border-radius:50%;pointer-events:none;mix-blend-mode:screen}",
  ".cle-glow i{position:absolute;inset:0;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,150,.5),rgba(255,178,96,.2) 42%,rgba(255,160,80,0) 78%)}",
  ".cle-glow b{position:absolute;left:50%;top:50%;width:16%;height:12%;margin:-6% 0 0 -8%;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(255,244,220,.85),rgba(255,230,190,0))}",
  ".cle-grain{position:absolute;inset:-60px;pointer-events:none;opacity:.2;mix-blend-mode:overlay;background-image:" + GRAIN + "}",
  ".cle-vig{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,rgba(7,10,20,.86),rgba(7,10,20,.6) clamp(40px,9cqh,90px),rgba(7,10,20,0) clamp(110px,24cqh,240px)),linear-gradient(to bottom,rgba(7,10,20,.25),rgba(7,10,20,0) 22%)}",
  ".cle-grid{position:absolute;inset:0;display:grid;padding:max(100px,4.4cqw) clamp(20px,3.6cqw,60px) clamp(16px,2.6cqw,38px);grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:'head logo' 'head side' '. .' 'foot foot';column-gap:clamp(20px,4cqw,72px);pointer-events:none;color:" + PAL.ink + "}",
  ".cle-ghost{visibility:hidden}",
  ".cle-head{grid-area:head;align-self:start;justify-self:start;min-width:0}",
  ".cle-eyebrow{margin:0 0 .5em;font-size:clamp(13px,1.3cqw,20px);font-weight:500;letter-spacing:-.005em;line-height:1.3;color:" + PAL.ink + "}",
  ".cle-word{margin:0;font-family:Fraunces,'Iowan Old Style',Georgia,serif;font-style:italic;font-weight:340;font-size:var(--cle-ws,min(17.6cqw,34cqh));line-height:.92;letter-spacing:-.025em;white-space:nowrap;font-variation-settings:'opsz' 144,'SOFT' 0,'WONK' 1;color:" + PAL.ink + "}",
  ".cle-ch{display:inline-block}",
  ".cle-ci{display:inline-block;will-change:transform}",
  ".cle-logo{grid-area:logo;justify-self:end;align-self:start;width:clamp(36px,3.6cqw,54px);height:clamp(36px,3.6cqw,54px);color:" + PAL.ink + "}",
  ".cle-logo svg{display:block;width:100%;height:100%}",
  ".cle-side{grid-area:side;margin-top:12px;justify-self:end;align-self:end;display:flex;flex-direction:column;align-items:flex-start;gap:clamp(12px,1.3cqw,20px);max-width:min(32ch,30cqw)}",
  ".cle-blurb{margin:0;font-size:clamp(13px,1.12cqw,16.5px);line-height:1.5;color:" + PAL.soft + "}",
  ".cle-cta{pointer-events:auto;display:inline-flex;align-items:center;gap:.6em;padding:.82em 1.15em .82em 1.3em;border-radius:999px;background:" + PAL.ink + ";color:" + PAL.card + ";font-size:clamp(13px,1.05cqw,15px);font-weight:600;letter-spacing:-.005em;text-decoration:none;line-height:1;transition:background-color .5s " + EASE + ",box-shadow .5s " + EASE + "}",
  ".cle-cta svg{width:1.05em;height:1.05em;transition:transform .5s " + EASE + "}",
  ".cle-cta:hover{background:#ffd9a6;box-shadow:0 0 0 6px rgba(255,200,130,.14),0 10px 30px -8px rgba(255,190,110,.55)}",
  ".cle-cta:hover svg{transform:translateX(3px)}",
  ".cle-cta:focus-visible{outline:2px solid #ffd9a6;outline-offset:3px}",
  ".cle-foot{grid-area:foot;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;column-gap:16px;font-size:clamp(12px,1cqw,14.5px);line-height:1.2}",
  ".cle-brand{display:inline-flex;align-items:center;gap:.8em;justify-self:start;font-weight:500;color:" + PAL.ink + "}",
  ".cle-globe{width:clamp(26px,2.4cqw,36px);height:clamp(26px,2.4cqw,36px);flex:none}",
  ".cle-globe ellipse{transform-box:fill-box;transform-origin:center}",
  ".cle-note{justify-self:center;font-size:.86em;letter-spacing:.02em;color:" + PAL.bright + "}",
  ".cle-svc{justify-self:end;display:inline-flex;align-items:center;gap:.6em;color:" + PAL.bright + ";white-space:nowrap}",
  ".cle-svc i{width:3px;height:3px;border-radius:50%;background:currentColor;opacity:.8}",
  "@container (max-width:759px){.cle-note{display:none}.cle-svc{grid-column:2;justify-self:center}.cle-side{max-width:min(26ch,31cqw)}.cle-blurb{font-size:12.5px;line-height:1.45}}",
  "@container (max-width:599px){.cle-grid{grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:'head logo' 'side side' '. .' 'foot foot'}.cle-side{justify-self:start;align-self:start;margin-top:18px;max-width:34ch}.cle-blurb{font-size:13.5px}.cle-svc{grid-column:3;justify-self:end}.cle-foot{grid-template-columns:auto 1fr auto}}",
  // landscape phones: no room for the logo above the blurb
  "@container (max-height:480px){.cle-logo{visibility:hidden}}",
  // build-in: nothing shows until the fonts, the paintings and the layout are ready
  ".cle-root:not([data-ready=true]) .cle-in{opacity:0}",
  "@keyframes cle-fade{from{opacity:0}to{opacity:1}}",
  "@keyframes cle-up{from{opacity:0;transform:translateY(var(--rise,14px))}to{opacity:1;transform:translateY(0)}}",
  "@keyframes cle-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}",
  "@keyframes cle-drift{from{transform:translateX(-15px)}to{transform:translateX(15px)}}",
  "@keyframes cle-mist{from{transform:translateX(-6cqw)}to{transform:translateX(5cqw)}}",
  "@keyframes cle-breath{from{opacity:.55}to{opacity:1}}",
  "@keyframes cle-sway{from{transform:rotate(-.35deg)}to{transform:rotate(.35deg)}}",
  "@keyframes cle-turn{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.06)}}",
  "@keyframes cle-grain{0%{transform:translate(0,0)}25%{transform:translate(-23px,17px)}50%{transform:translate(19px,-29px)}75%{transform:translate(-11px,-13px)}100%{transform:translate(0,0)}}",
  ".cle-root[data-ready=true] .cle-in{animation:cle-up 1.15s " + EASE + " var(--d,0s) both}",
  ".cle-root[data-ready=true] .cle-fade{animation-name:cle-fade;animation-duration:1.4s}",
  ".cle-root[data-ready=true] .cle-wires path{stroke-dasharray:1;animation:cle-draw 1.6s cubic-bezier(.45,.05,.25,1) .55s both}",
  ".cle-root[data-ready=true] .cle-drift{animation:cle-drift 26s ease-in-out -13s infinite alternate}",
  ".cle-root[data-ready=true] .cle-mist i{animation:cle-mist 19s ease-in-out infinite alternate}",
  ".cle-root[data-ready=true] .cle-mist i+i{animation-duration:27s;animation-direction:alternate-reverse}",
  ".cle-root[data-ready=true] .cle-glow i{animation:cle-breath 3.8s ease-in-out 2.6s infinite alternate both}",
  ".cle-root[data-ready=true] .cle-sway{animation:cle-sway 7s ease-in-out infinite alternate}",
  ".cle-root[data-ready=true] .cle-globe ellipse{animation:cle-turn 7s ease-in-out infinite}",
  ".cle-root[data-ready=true] .cle-globe ellipse+ellipse{animation-delay:-2.33s}",
  ".cle-root[data-ready=true] .cle-globe ellipse+ellipse+ellipse{animation-delay:-4.66s}",
  ".cle-root[data-ready=true] .cle-grain{animation:cle-grain 1.2s steps(4) infinite}",
  "@media (prefers-reduced-motion:reduce){.cle-root .cle-in,.cle-root .cle-drift,.cle-root .cle-mist i,.cle-root .cle-glow i,.cle-root .cle-sway,.cle-root .cle-globe ellipse,.cle-root .cle-grain,.cle-root .cle-wires path{animation:none!important;opacity:1!important;transform:none!important;stroke-dashoffset:0!important}.cle-cta,.cle-cta svg{transition:none}}",
].join("\n")

/** Build-in beats, in seconds. */
const BEAT = { sky: 0, land: 0.35, eyebrow: 0.7, word: 1.0, glow: 1.35, blurb: 1.7, cta: 2.05, chrome: 2.4 }
const LETTER_STEP = 0.06

function delay(s: number, rise?: string): React.CSSProperties {
  const st: Record<string, string> = { "--d": s.toFixed(2) + "s" }
  if (rise) st["--rise"] = rise
  return st as React.CSSProperties
}

function mix(t: number) {
  const c = INK_RGB.map((v, i) => Math.round(v + (WARM_RGB[i] - v) * t))
  return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")"
}

function LogoMark({ letter }: { letter: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.2" />
      <path d="M9 34.5h30" stroke="currentColor" strokeOpacity=".4" strokeWidth="1" />
      <path d="M19.6 34.5a4.4 4.4 0 0 1 8.8 0" stroke="#ffc98a" strokeWidth="1.3" />
      <text
        x="24.6"
        y="28.2"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "Fraunces, Georgia, serif", fontStyle: "italic", fontSize: "21px", fontWeight: 400 }}
      >
        {letter}
      </text>
    </svg>
  )
}

function Globe() {
  return (
    <svg className="cle-globe" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeOpacity=".75" strokeWidth="1.1" />
      <path d="M1.5 18h33M4.6 9.5h26.8M4.6 26.5h26.8" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
      <ellipse cx="18" cy="18" rx="7" ry="16.5" stroke="currentColor" strokeOpacity=".6" strokeWidth="1" />
      <ellipse cx="18" cy="18" rx="12.5" ry="16.5" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
      <ellipse cx="18" cy="18" rx="2.5" ry="16.5" stroke="currentColor" strokeOpacity=".45" strokeWidth="1" />
    </svg>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h9.5M8.5 3.8 12.7 8l-4.2 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function CloudLedgeHero({
  eyebrow = "Kedhareswer, designing from",
  word = "elsewhere",
  blurb = "Independent designer shaping interfaces, motion and identity for small, careful teams, usually long after dark.",
  ctaLabel = "Start a project",
  ctaHref = "mailto:kedhareswer.12110626@gmail.com",
  name = "Kedhareswer",
  note = "Booking projects for early 2027",
  services = ["interfaces", "motion", "identity"],
  height = "100svh",
  imageBase = IMG_BASE,
  fontHref = FONT_HREF,
  className = "",
}: CloudLedgeHeroProps) {
  const cardRef = React.useRef(null as HTMLDivElement | null)
  const skyRef = React.useRef(null as HTMLDivElement | null)
  const wordRef = React.useRef(null as HTMLDivElement | null)
  const landRef = React.useRef(null as HTMLDivElement | null)
  const lettersRef = React.useRef([] as (HTMLSpanElement | null)[])
  const pointer = React.useRef({ x: 0, y: 0, tx: 0, ty: 0, inside: false, last: -1e9, cx: -1e9 })

  const ghostRef = React.useRef(null as HTMLDivElement | null)
  const sideRef = React.useRef(null as HTMLDivElement | null)
  const footRef = React.useRef(null as HTMLDivElement | null)

  const [size, setSize] = React.useState({ w: 0, h: 0, text: [] as TextRect[], foot: 0 })
  const [fontsReady, setFontsReady] = React.useState(false)
  const [loaded, setLoaded] = React.useState(0)
  const [imgTimeout, setImgTimeout] = React.useState(false)

  const letters = React.useMemo(() => Array.from(word), [word])
  const box = size.w > 0 && size.text.length ? artBox(size.w, size.h, size.text, size.foot) : null
  const ready = fontsReady && (loaded >= 2 || imgTimeout) && box !== null

  // fonts: inject the stylesheet once, then wait for the actual faces
  React.useEffect(() => {
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        setFontsReady(true)
      }
    }
    const timer = window.setTimeout(finish, 2600)
    const waitFaces = () => {
      if (!document.fonts || !document.fonts.load) return finish()
      Promise.all([
        document.fonts.load("italic 340 80px Fraunces", word),
        document.fonts.load("500 16px Manrope", eyebrow),
      ]).then(finish, finish)
    }
    if (fontHref) {
      let link = document.querySelector('link[data-cle-font="' + fontHref + '"]') as HTMLLinkElement | null
      if (!link) {
        link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = fontHref
        link.setAttribute("data-cle-font", fontHref)
        link.addEventListener("load", waitFaces, { once: true })
        document.head.appendChild(link)
      } else if (link.sheet) waitFaces()
      else link.addEventListener("load", waitFaces, { once: true })
    } else waitFaces()
    return () => {
      done = true
      window.clearTimeout(timer)
    }
  }, [fontHref, word, eyebrow])

  React.useEffect(() => {
    const t = window.setTimeout(() => setImgTimeout(true), 4500)
    return () => window.clearTimeout(t)
  }, [])

  // card size, and where the copy sits (from the static chrome layer, so parallax never feeds back)
  React.useEffect(() => {
    const el = cardRef.current
    if (!el || !fontsReady) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      // size the word first (synchronously), so the rects below already include it
      el.style.setProperty("--cle-ws", wordSize(r.width, r.height).toFixed(2) + "px")
      const rel = (n: Element | null | undefined): TextRect => {
        const b = n ? n.getBoundingClientRect() : r
        return { l: b.left - r.left, r: b.right - r.left, t: b.top - r.top, b: b.bottom - r.top }
      }
      const g = ghostRef.current
      const text = [rel(g && g.querySelector(".cle-word")), rel(g && g.querySelector(".cle-eyebrow")), rel(sideRef.current)]
      const fb = footRef.current ? footRef.current.getBoundingClientRect() : null
      const foot = fb ? (fb.top + fb.bottom) / 2 - r.top : r.height
      setSize((s) => {
        const same =
          Math.abs(s.w - r.width) < 0.5 &&
          Math.abs(s.h - r.height) < 0.5 &&
          Math.abs(s.foot - foot) < 0.5 &&
          s.text.length === text.length &&
          s.text.every((t, i) => Math.abs(t.b - text[i].b) < 0.5 && Math.abs(t.l - text[i].l) < 0.5 && Math.abs(t.r - text[i].r) < 0.5)
        return same ? s : { w: r.width, h: r.height, text, foot }
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    if (sideRef.current) ro.observe(sideRef.current)
    return () => ro.disconnect()
  }, [fontsReady])

  // pointer parallax + letters that catch the light, eased every frame
  React.useEffect(() => {
    const card = cardRef.current
    if (!card || !ready) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const p = pointer.current
    let visible = true
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting))
    io.observe(card)
    const k = lettersRef.current.map(() => 0)
    let centres: number[] = []
    let wordBox = { l: 0, r: 0, cy: 0, h: 1 }
    let measuredAt = -1
    const measureLetters = () => {
      const cr = card.getBoundingClientRect()
      const ls = lettersRef.current
      centres = ls.map((el) => {
        if (!el) return -1e9
        const r = el.getBoundingClientRect()
        return r.left + r.width / 2 - cr.left
      })
      const first = ls[0]
      const last = ls[ls.length - 1]
      if (first && last) {
        const a = first.getBoundingClientRect()
        const b = last.getBoundingClientRect()
        wordBox = { l: a.left - cr.left, r: b.right - cr.left, cy: (a.top + a.bottom) / 2 - cr.top, h: a.height }
      }
    }
    const start = performance.now()
    let prev = start
    let raf = 0
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = now - prev
      prev = now
      if (!visible || document.hidden) return
      // letters are measured once the build-in has settled (their own animation moves them until then)
      if (now - start > 2800 && measuredAt < 0) {
        measureLetters()
        measuredAt = now
      }
      const e = easeFor(dt, 0.07)
      p.x += (p.tx - p.x) * e
      p.y += (p.ty - p.y) * e
      const w = card.clientWidth || 1
      const h = card.clientHeight || 1
      const nx = (p.x / w) * 2 - 1
      const ny = (p.y / h) * 2 - 1
      const ax = p.inside ? nx : 0
      const ay = p.inside ? ny : 0
      if (skyRef.current) skyRef.current.style.transform = "translate3d(" + (-ax * 6).toFixed(2) + "px," + (-ay * 4).toFixed(2) + "px,0)"
      if (wordRef.current) wordRef.current.style.transform = "translate3d(" + (-ax * 11).toFixed(2) + "px," + (-ay * 6).toFixed(2) + "px,0)"
      if (landRef.current) landRef.current.style.transform = "translate3d(" + (-ax * 20).toFixed(2) + "px," + (-ay * 11).toFixed(2) + "px,0)"
      if (measuredAt < 0) return
      // the light: the pointer, or a slow sweep across the word when nobody is pointing
      let lx = -1e9
      let strength = 0
      if (p.inside && now - p.last < 3000) {
        lx = p.x
        const dy = Math.abs(p.y - wordBox.cy) / (wordBox.h * 1.6)
        strength = Math.max(0, 1 - dy * dy)
      } else {
        const period = 9000
        const t = ((now - start - 2800) % period) / 3600
        if (t >= 0 && t <= 1) {
          const s = t * t * (3 - 2 * t)
          const span = wordBox.r - wordBox.l
          lx = wordBox.l - span * 0.15 + s * span * 1.3
          strength = 0.85 * Math.sin(Math.PI * t)
        }
      }
      const ls = lettersRef.current
      const ke = easeFor(dt, 0.09)
      for (let i = 0; i < ls.length; i++) {
        const el = ls[i]
        if (!el) continue
        const d = (centres[i] - lx) / (wordBox.h * 0.9)
        const target = lx < -1e8 ? 0 : lift(d) * strength
        k[i] += (target - k[i]) * ke
        const v = k[i] < 0.002 ? 0 : k[i]
        const dir = d > 0 ? 1 : -1
        el.style.transform = v ? "translateY(" + (-v * 0.075).toFixed(4) + "em) rotate(" + (dir * v * 3.2).toFixed(3) + "deg)" : ""
        el.style.color = v ? mix(v * 0.9) : ""
        el.style.fontVariationSettings = v ? "'opsz' 144,'SOFT' " + (v * 100).toFixed(1) + ",'WONK' 1" : ""
      }
    }
    raf = requestAnimationFrame(tick)
    const onResize = () => {
      if (measuredAt > 0) measureLetters()
    }
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener("resize", onResize)
    }
  }, [ready, size.w, size.h])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return
    const r = e.currentTarget.getBoundingClientRect()
    const p = pointer.current
    if (!p.inside) {
      p.x = r.width / 2
      p.y = r.height / 2
    }
    p.tx = e.clientX - r.left
    p.ty = e.clientY - r.top
    p.inside = true
    p.last = performance.now()
  }
  const onLeave = () => {
    const p = pointer.current
    p.inside = false
    p.tx = p.x
    p.ty = p.y
  }

  const onImg = () => setLoaded((n) => n + 1)

  const boxStyle: React.CSSProperties | undefined = box
    ? { left: box.x, top: box.y, width: box.w, height: box.h }
    : { visibility: "hidden" }
  const imgW = box ? Math.round(box.w) : ART_W
  const imgH = box ? Math.round(box.h) : ART_H
  const glowD = box ? 520 * box.s : 0

  const head = (real: boolean) => (
    <div ref={real ? undefined : ghostRef} className={"cle-head" + (real ? "" : " cle-ghost")} aria-hidden={real ? undefined : true}>
      <p className="cle-eyebrow cle-in" style={delay(BEAT.eyebrow)}>
        {eyebrow}
      </p>
      {real ? (
        <div className="cle-word" role="img" aria-label={word}>
          {letters.map((ch, i) => (
            <span key={i} className="cle-ch cle-in" aria-hidden="true" style={delay(BEAT.word + i * LETTER_STEP, "0.32em")}>
              <span
                className="cle-ci"
                ref={(el) => {
                  lettersRef.current[i] = el
                }}
              >
                {ch === " " ? " " : ch}
              </span>
            </span>
          ))}
        </div>
      ) : (
        <p className="cle-word">{word}</p>
      )}
    </div>
  )

  return (
    <section
      className={"cle-root " + className}
      data-ready={ready ? "true" : "false"}
      style={{ height, width: "100%", background: PAL.card, color: PAL.ink }}
    >
      {/* raw, because React 18 escapes quotes in <style> text and breaks hydration */}
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div ref={cardRef} className="cle-card" style={{ background: PAL.card }} onPointerMove={onMove} onPointerLeave={onLeave}>
        {/* back: sky and the cloud sea, drifting */}
        <div ref={skyRef} className="cle-l" style={boxStyle} aria-hidden="true">
          <div className="cle-drift">
            <img
              className="cle-in cle-fade"
              style={{ ...delay(BEAT.sky), width: imgW, height: imgH, maxWidth: "none" }}
              src={imageBase + "sky.webp"}
              width={imgW}
              height={imgH}
              alt=""
              draggable={false}
              decoding="async"
              onLoad={onImg}
              onError={onImg}
            />
          </div>
        </div>
        <div className="cle-mist cle-in cle-fade" aria-hidden="true" style={delay(BEAT.sky + 0.5)}>
          <i />
          <i />
        </div>

        {/* middle: the word, in the sky, behind the clifftop */}
        <div ref={wordRef} className="cle-grid cle-wordlayer">
          {head(true)}
        </div>

        {/* front: the clifftop, its wires and the laptop light */}
        <div ref={landRef} className="cle-l" style={boxStyle} aria-hidden="true">
          <div className="cle-in" style={{ ...delay(BEAT.land, "44px"), position: "absolute", inset: 0 }}>
            <img
              style={{ width: imgW, height: imgH, maxWidth: "none" }}
              src={imageBase + "cliff.webp"}
              width={imgW}
              height={imgH}
              alt=""
              draggable={false}
              decoding="async"
              onLoad={onImg}
              onError={onImg}
            />
            <svg className="cle-wires" viewBox={"0 0 " + ART_W + " " + ART_H} preserveAspectRatio="none">
              <g className="cle-sway">
                {WIRES.map(([x1, y1, x2, y2, sag], i) => (
                  <path
                    key={i}
                    pathLength={1}
                    d={"M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + ((y1 + y2) / 2 + sag * 2) + " " + x2 + " " + y2}
                  />
                ))}
              </g>
            </svg>
            {box ? (
              <div
                className="cle-glow cle-in cle-fade"
                style={{
                  ...delay(BEAT.glow),
                  left: LAPTOP.x * box.s - glowD / 2,
                  top: LAPTOP.y * box.s - glowD / 2,
                  width: glowD,
                  height: glowD,
                }}
              >
                <i />
                <b />
              </div>
            ) : null}
          </div>
        </div>

        <div className="cle-grain" aria-hidden="true" />
        <div className="cle-vig" aria-hidden="true" />

        {/* front-most: the chrome */}
        <div className="cle-grid cle-ui">
          {head(false)}
          <span className="cle-logo cle-in" role="img" aria-label={name} style={delay(BEAT.chrome)}>
            <LogoMark letter={name.charAt(0)} />
          </span>
          <div ref={sideRef} className="cle-side">
            <p className="cle-blurb cle-in" style={delay(BEAT.blurb)}>
              {blurb}
            </p>
            <a className="cle-cta cle-in" href={ctaHref} style={delay(BEAT.cta)}>
              {ctaLabel}
              <Arrow />
            </a>
          </div>
          <div ref={footRef} className="cle-foot">
            <span className="cle-brand cle-in" style={delay(BEAT.chrome + 0.1)}>
              <Globe />
              {name}
            </span>
            <span className="cle-note cle-in" style={delay(BEAT.chrome + 0.2)}>
              {note}
            </span>
            <span className="cle-svc cle-in" style={delay(BEAT.chrome + 0.3)}>
              {services.map((s, i) => (
                <React.Fragment key={s}>
                  {i ? <i aria-hidden="true" /> : null}
                  {s}
                </React.Fragment>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
// Timelines follow wall-clock time even after a throttled or backgrounded tab.
gsap.ticker.lagSmoothing(0);

/** One exposure-sheet row in px. Keep in sync with --row in index.css. */
export const ROW = 28;
/** Sticky header height in rows. */
export const HEAD_ROWS = 2;
export const FPS = 24;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const easeFn = (name: string) => gsap.parseEase(name) as (t: number) => number;

/** Sample an ease into an SVG path inside a w x h box with padding. */
export function curvePath(name: string, w: number, h: number, pad = 4, samples = 48) {
  const f = easeFn(name);
  const iw = w - pad * 2;
  const ih = h - pad * 2;
  let d = "";
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = pad + t * iw;
    const y = pad + ih - f(t) * ih;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

export { gsap, ScrollTrigger };

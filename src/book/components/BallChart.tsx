import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger, easeFn, gsap, prefersReducedMotion } from "../../motion";

const TOP = 44;
const FLOOR = 318;
const FRAMES = 12; // drawings per fall, timed on twos (12 fps)
const falls = easeFn("power2.in");
const rises = easeFn("power2.out");

const downTicks = Array.from({ length: FRAMES + 1 }, (_, i) => TOP + (FLOOR - TOP) * falls(i / FRAMES));
const upTicks = Array.from({ length: FRAMES + 1 }, (_, i) => FLOOR - (FLOOR - TOP) * rises(i / FRAMES));

/** Classic animator's spacing chart, driven by the same eases it plots. */
export function BallChart() {
  const svg = useRef<SVGSVGElement>(null);
  const ball = useRef<SVGGElement>(null);
  const body = useRef<SVGEllipseElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ball.current || !body.current) return;
    const ctx = gsap.context(() => {
      const drop = FLOOR - TOP;
      const tl = gsap.timeline({ repeat: -1, paused: true });
      tl.fromTo(ball.current, { y: 0 }, { y: drop, duration: 1, ease: "power2.in" })
        .to(body.current, { scaleY: 0.6, scaleX: 1.34, duration: 0.07, ease: "power2.out" })
        .to(body.current, { scaleY: 1, scaleX: 1, duration: 0.12, ease: "back.out(2)" }, ">")
        .to(ball.current, { y: 0, duration: 1, ease: "power2.out" }, "<0.02");
      ScrollTrigger.create({
        trigger: svg.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
    }, svg);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={svg} className="ball-chart" viewBox="0 0 220 380" role="img" aria-label="Spacing chart of a bouncing ball: tight spacing at the top and wide spacing near the floor on the way down, mirrored on the way up">
      <line className="bc-axis" x1="110" y1={TOP - 20} x2="110" y2={FLOOR + 18} />
      {downTicks.map((y, i) => (
        <line key={`d${i}`} className="bc-tick bc-down" x1="64" x2="98" y1={y} y2={y} />
      ))}
      {upTicks.map((y, i) => (
        <line key={`u${i}`} className="bc-tick bc-up" x1="122" x2="156" y1={y} y2={y} />
      ))}
      <line className="bc-floor" x1="28" y1={FLOOR + 18} x2="192" y2={FLOOR + 18} />
      <g ref={ball} transform={`translate(110 ${TOP})`}>
        <ellipse ref={body} className="bc-ball" rx="17" ry="17" />
      </g>
      <text className="bc-note" x="8" y="26">slow in</text>
      <text className="bc-note" x="150" y="364">slow out</text>
    </svg>
  );
}

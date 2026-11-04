import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../motion";
import { profile } from "../../data";
import { BallChart } from "./BallChart";

const LINES = ["PEDRO", "GONTIJO"];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".cols i", { scaleY: 0, transformOrigin: "50% 0", duration: 0.8, ease: "steps(12)", stagger: 0.1 }, 0);

      // Letters travel on twos, overshoot, settle. Two onion-skin ghosts trail each one.
      gsap.utils.toArray<HTMLElement>(".ltr").forEach((ltr, i) => {
        const at = 0.3 + i * 0.05;
        const travel = { yPercent: -8, duration: 0.42, ease: "steps(5)" };
        const settle = { yPercent: 0, duration: 0.2, ease: "power3.out" };
        tl.fromTo(ltr.querySelector(".main"), { yPercent: 118 }, travel, at).to(ltr.querySelector(".main"), settle, at + 0.42);
        (["g1", "g2"] as const).forEach((cls, k) => {
          const g = ltr.querySelector(`.${cls}`);
          const d = (k + 1) * 0.09;
          tl.fromTo(g, { yPercent: 118, opacity: 1 }, travel, at + d)
            .to(g, settle, at + d + 0.42)
            .to(g, { opacity: 0, duration: 0.15 }, at + d + 0.62);
        });
      });

      tl.from(".hero .lede, .hero .ball-chart", { opacity: 0, y: 12, duration: 0.5, ease: "power3.out", stagger: 0.12 }, 1.0);
      tl.from(".hero .note", { autoAlpha: 0, duration: 0.01, stagger: 0.25 }, 1.15);
      tl.fromTo(".hero .note path, .mail path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "steps(8)", stagger: 0.2 }, 1.15);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="scene hero" ref={root}>
      <div className="row">
        <div className="action">
          <h1 className="name" aria-label={profile.name}>
            {LINES.map((line) => (
              <span className="name-line" aria-hidden="true" key={line}>
                {[...line].map((ch, i) => (
                  <span className="ltr" key={i}>
                    <span className="ghost g2">{ch}</span>
                    <span className="ghost g1">{ch}</span>
                    <span className="main">{ch}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="lede">
            {profile.role} building fast, animated interfaces in React and TypeScript, with Node and .NET behind them.
          </p>
          <p className="note note-from">
            Belo Horizonte, Brazil
            <svg viewBox="0 0 70 30" aria-hidden="true">
              <path pathLength="1" className="draw" d="M2 6 C 22 2, 48 6, 62 22 M62 22 L 52 20 M62 22 L 60 12" />
            </svg>
          </p>
          <p className="note note-play">The red line is a playhead. Scroll to scrub through the sheet.</p>
        </div>
        <div className="layers">
          <BallChart />
        </div>
        <div className="timing">
          <p className="note note-open">
            open to remote roles, paid in USD
            <svg viewBox="0 0 150 56" aria-hidden="true" preserveAspectRatio="none">
              <path pathLength="1" className="draw" d="M10 30 C 6 10, 60 3, 100 5 S 146 16, 142 32 S 90 54, 60 52 S 6 48, 10 30" />
            </svg>
          </p>
          <p className="note note-van">two years studying and working in Vancouver, BC</p>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, curvePath, easeFn, gsap, prefersReducedMotion } from "../../motion";
import { easeLab, stack } from "../../data";

const GW = 200;
const GH = 140;
const GP = 10;

export function EaseLab() {
  const [active, setActive] = useState(0);
  const ball = useRef<HTMLSpanElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const lab = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const seen = useRef(false);

  const place = (p: number, t: number) => {
    if (ball.current) ball.current.style.left = `calc(${p} * (100% - 28px))`;
    dot.current?.setAttribute("cx", (GP + t * (GW - GP * 2)).toFixed(2));
    dot.current?.setAttribute("cy", (GP + (GH - GP * 2) - p * (GH - GP * 2)).toFixed(2));
  };

  const play = (idx: number) => {
    tween.current?.kill();
    const f = easeFn(easeLab[idx].ease);
    if (prefersReducedMotion()) {
      place(1, 1);
      return;
    }
    const proxy = { t: 0 };
    place(0, 0);
    tween.current = gsap.to(proxy, {
      t: 1,
      duration: 1.6,
      ease: "none",
      onUpdate: () => place(f(proxy.t), proxy.t),
    });
  };

  // First run when the lab scrolls into view.
  useEffect(() => {
    place(0, 0);
    const st = ScrollTrigger.create({
      trigger: lab.current,
      start: "top 75%",
      once: true,
      onEnter: () => {
        seen.current = true;
        play(0);
      },
    });
    return () => {
      st.kill();
      tween.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (i: number) => {
    setActive(i);
    play(i);
  };

  return (
    <div className="lab" ref={lab}>
      <div className="lab-controls" role="radiogroup" aria-label="Easing curve">
        {easeLab.map((e, i) => (
          <button
            key={e.label}
            type="button"
            role="radio"
            aria-checked={i === active}
            className="lab-btn"
            onClick={() => choose(i)}
          >
            {e.label}
          </button>
        ))}
        <button type="button" className="lab-play" onClick={() => play(active)}>
          Replay
        </button>
      </div>
      <div className="lab-stage">
        <svg className="lab-graph" viewBox={`0 0 ${GW} ${GH}`} role="img" aria-label={`Curve for ${easeLab[active].label}`}>
          <rect x={GP} y={GP} width={GW - GP * 2} height={GH - GP * 2} className="lab-box" />
          <path d={curvePath(easeLab[active].ease, GW, GH, GP, 80)} className="lab-curve" />
          <circle ref={dot} r="4.5" className="lab-dot" />
        </svg>
        <div className="lab-track" aria-hidden="true">
          <span className="lab-ball" ref={ball} />
        </div>
      </div>
      <p className="lab-code">
        <code>gsap.to(ball, {"{"} x: 1, ease: "{easeLab[active].ease}" {"}"})</code>
      </p>
    </div>
  );
}

export function Stack() {
  return (
    <section id="stack" className="scene stack">
      <div className="row">
        <div className="action">
          <h2 className="h2">Stack</h2>
          <p className="lede">
            Motion is part of how I build, not a layer on top. Pick an easing and watch the same curve drive the
            ball and the graph.
          </p>
          <EaseLab />
        </div>
        <div className="layers" />
        <div className="timing" />
      </div>
      <div className="row">
        <div className="action">
          <dl className="groups">
            {stack.map((g) => (
              <div className="group" key={g.group}>
                <dt>{g.group}</dt>
                <dd>
                  {g.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="layers" />
        <div className="timing" />
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef } from "react";
import { FPS, ROW, ScrollTrigger, gsap, prefersReducedMotion } from "../../motion";
import { shots, type Shot } from "../../data";

const pad = (n: number) => String(n).padStart(3, "0");

function ShotRow({ shot }: { shot: Shot }) {
  const root = useRef<HTMLElement>(null);
  const range = useRef<HTMLSpanElement>(null);

  // Real frame range of this scene on the sheet, measured from layout.
  useLayoutEffect(() => {
    const measure = () => {
      if (!root.current || !range.current) return;
      const top = root.current.getBoundingClientRect().top + window.scrollY;
      const a = Math.floor(top / ROW) + 1;
      const b = Math.floor((top + root.current.offsetHeight) / ROW);
      range.current.textContent = `FR ${pad(a)}–${pad(b)} · ${((b - a + 1) / FPS).toFixed(1)}s`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".cel-img", {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.7,
        ease: "steps(9)",
        scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
      });
      gsap.from(".shot-copy > *", {
        opacity: 0,
        y: 14,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <article className="row shot" ref={root} aria-labelledby={`${shot.id}-t`}>
      <div className="action">
        <div className="shot-copy">
          <h3 id={`${shot.id}-t`} className="h3">
            {shot.title}
          </h3>
          <p>{shot.blurb}</p>
        </div>
        <a className="cel" href={shot.href} target="_blank" rel="noreferrer">
          <span className="reg reg-tl" aria-hidden="true" />
          <span className="reg reg-br" aria-hidden="true" />
          <img className="cel-img" src={shot.img} alt={shot.alt} width={1440} height={720} loading="lazy" />
          <span className="cel-cta">
            Open live site<span className="sr-only"> (new tab)</span>
          </span>
        </a>
      </div>
      <div className="layers">
        <ul className="layer-list">
          {shot.layers.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
      <div className="timing">
        <div className="hold" aria-hidden="true">
          <span className="hold-bar" />
          <span className="note hold-note">hold</span>
        </div>
        <span className="range" ref={range} aria-hidden="true" />
      </div>
    </article>
  );
}

export function Work() {
  useLayoutEffect(() => {
    // Late-loading images change layout; refresh trigger positions once they land.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <section id="work" className="scene work">
      <div className="row head-row-s">
        <div className="action">
          <h2 className="h2">Selected work</h2>
          <p className="lede">Three live builds. Each one opens in a new tab.</p>
        </div>
        <div className="layers" />
        <div className="timing" />
      </div>
      {shots.map((s) => (
        <ShotRow key={s.id} shot={s} />
      ))}
    </section>
  );
}

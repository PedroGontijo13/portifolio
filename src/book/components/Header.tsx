import { useRef } from "react";
import { HEAD_ROWS, ROW, curvePath, easeFn, gsap, prefersReducedMotion } from "../../motion";
import { profile } from "../../data";

const NAV = [
  { id: "work", label: "Work", ease: "power4.out" },
  { id: "stack", label: "Stack", ease: "back.out(1.4)" },
  { id: "path", label: "Path", ease: "sine.inOut" },
  { id: "contact", label: "Contact", ease: "elastic.out(1, 0.6)" },
];

const W = 36;
const H = 20;
const PAD = 3;

function NavItem({ id, label, ease }: (typeof NAV)[number]) {
  const dot = useRef<SVGCircleElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const f = easeFn(ease);

  const run = () => {
    if (prefersReducedMotion() || !dot.current) return;
    tween.current?.kill();
    const proxy = { t: 0 };
    tween.current = gsap.to(proxy, {
      t: 1,
      duration: 0.9,
      ease: "none",
      onUpdate: () => {
        const x = PAD + proxy.t * (W - PAD * 2);
        const y = PAD + (H - PAD * 2) - f(proxy.t) * (H - PAD * 2);
        dot.current?.setAttribute("cx", x.toFixed(2));
        dot.current?.setAttribute("cy", y.toFixed(2));
      },
    });
  };

  const go = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    history.replaceState(null, "", `#${id}`);
    if (prefersReducedMotion()) {
      window.scrollTo(0, target.offsetTop - ROW * HEAD_ROWS);
      return;
    }
    gsap.to(window, {
      scrollTo: { y: target, offsetY: ROW * HEAD_ROWS, autoKill: true },
      duration: 1.3,
      ease: ease,
    });
  };

  return (
    <a href={`#${id}`} className="nav-item" onClick={go} onMouseEnter={run} onFocus={run}>
      <svg className="nav-curve" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
        <path d={curvePath(ease, W, H, PAD, 28)} />
        <circle ref={dot} r="2.4" cx={PAD} cy={H - PAD} />
      </svg>
      <span>{label}</span>
    </a>
  );
}

export function Header() {
  return (
    <header className="head">
      <div className="head-cell head-ruler">
        <small>FR</small>
      </div>
      <div className="head-cell head-action">
        <small>Action</small>
        <div className="head-row">
          <a className="wordmark" href="#top">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            {NAV.map((n) => (
              <NavItem key={n.id} {...n} />
            ))}
          </nav>
        </div>
      </div>
      <div className="head-cell head-layers">
        <small>Layers</small>
        <span className="head-loc">{profile.location}</span>
      </div>
      <div className="head-cell head-timing">
        <small>Timing</small>
        <a className="mail" href={`mailto:${profile.email}`}>
          <svg viewBox="0 0 120 30" aria-hidden="true" preserveAspectRatio="none">
            <path pathLength="1" d="M8 16 C 6 5, 40 1, 62 2 S 117 6, 114 16 S 80 29, 56 28 S 5 26, 8 16 C 9 12, 14 10, 20 9" />
          </svg>
          <span>Email me</span>
        </a>
      </div>
    </header>
  );
}

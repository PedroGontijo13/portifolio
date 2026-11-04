import { useLayoutEffect, useRef } from "react";
import "@fontsource/big-shoulders-stencil-display/800";
import "@fontsource/dela-gothic-one/400.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "@fontsource/martian-mono/400.css";
import "./neon.css";
import { ScrollTrigger, gsap, prefersReducedMotion } from "../motion";
import { path, profile, shots, stack, type Shot } from "../data";
import { EaseLab } from "../book/components/Stack";
import { Rain } from "./Rain";

const NAV = [
  { id: "work", label: "Work", ja: "仕事" },
  { id: "stack", label: "Stack", ja: "技術" },
  { id: "path", label: "Path", ja: "経歴" },
  { id: "contact", label: "Contact", ja: "連絡" },
];

const NAME = ["PEDRO", "GONTIJO"];

/** Neon tube flicker: dormant to lit in a few stuttering steps. */
function ignite(el: Element | Element[] | null, delay = 0) {
  if (!el) return;
  gsap.to(el, {
    delay,
    keyframes: [
      { "--lit": 1, duration: 0.05 },
      { "--lit": 0.15, duration: 0.07 },
      { "--lit": 0.95, duration: 0.05 },
      { "--lit": 0.3, duration: 0.09 },
      { "--lit": 1, duration: 0.06 },
    ],
  });
}

function Kanji({ text, hue }: { text: string; hue: "mag" | "cyan" }) {
  return (
    <div className="kanji" data-hue={hue} lang="ja" aria-hidden="true">
      <span>{text}</span>
    </div>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true">
      <path d="M1 6h16M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sign({ shot, hue }: { shot: Shot; hue: "mag" | "cyan" }) {
  return (
    <article className="sign" data-hue={hue} aria-labelledby={`${shot.id}-t`}>
      <a className="sign-shot" href={shot.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <img src={shot.img} alt="" width={1440} height={720} loading="lazy" />
      </a>
      <div className="sign-body">
        <h3 id={`${shot.id}-t`}>{shot.title}</h3>
        <p>{shot.blurb}</p>
        <ul className="tubes">
          {shot.layers.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <a className="sign-link" href={shot.href} target="_blank" rel="noreferrer">
          Open live site <Arrow />
          <span className="sr-only"> (new tab)</span>
        </a>
        <span className="sr-only">{shot.alt}</span>
      </div>
    </article>
  );
}

export default function Neon() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".kanji, .sign, .h2, .ltr", { "--lit": 1 });
        return;
      }

      // Hero: tubes catch one after another.
      ignite(gsap.utils.toArray(".hero .kanji"), 0.2);
      gsap.utils.toArray<HTMLElement>(".ltr").forEach((el, i) => ignite(el, 0.35 + i * 0.07));
      gsap.from(".hero .lede, .hero .hero-actions, .hero .status", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.12,
        delay: 1.0,
      });

      // Each district sign lights as it enters.
      gsap.utils.toArray<HTMLElement>(".district:not(.hero) .kanji, .sign, .h2").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 82%", once: true, onEnter: () => ignite(el) });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    history.replaceState(null, "", `#${id}`);
    if (prefersReducedMotion()) {
      window.scrollTo(0, target.offsetTop - 72);
      return;
    }
    gsap.to(window, { scrollTo: { y: target, offsetY: 72, autoKill: true }, duration: 1.2, ease: "power4.out" });
  };

  return (
    <div className="home" ref={root}>
      <Rain />
      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="bar">
        <a className="mark" href="#top" aria-label="Pedro Gontijo, top of page">
          PG
        </a>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>
              {n.label}
              <span lang="ja" aria-hidden="true">
                {n.ja}
              </span>
            </a>
          ))}
        </nav>
        <a className="bar-mail" href={`mailto:${profile.email}`}>
          Email
        </a>
      </header>

      <main>
        <section id="top" className="district hero">
          <Kanji text="開発者" hue="mag" />
          <div className="district-body">
            <h1 className="name" aria-label={profile.name}>
              {NAME.map((line) => (
                <span className="name-line" aria-hidden="true" key={line}>
                  {[...line].map((ch, i) => (
                    <span className="ltr" key={i}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="lede">
              {profile.role} building fast, animated interfaces in React and TypeScript, with Node and .NET behind them.
            </p>
            <p className="status">
              <i aria-hidden="true" />
              Open to remote roles, paid in USD. {profile.location}, with two years in Vancouver.
            </p>
            <div className="hero-actions">
              <a className="cta" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="quiet" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="quiet" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="district">
          <Kanji text="仕事" hue="cyan" />
          <div className="district-body">
            <h2 className="h2 tube-title" data-hue="cyan">
              Selected work
            </h2>
            <p className="sub">Three live builds. Each one opens in a new tab.</p>
            <div className="signs">
              {shots.map((s, i) => (
                <Sign key={s.id} shot={s} hue={i % 2 ? "mag" : "cyan"} />
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="district">
          <Kanji text="技術" hue="mag" />
          <div className="district-body">
            <h2 className="h2 tube-title" data-hue="mag">
              Stack
            </h2>
            <p className="sub">
              Motion is part of how I build, not a layer on top. Pick an easing and watch the same curve drive the ball
              and the graph.
            </p>
            <EaseLab />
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
        </section>

        <section id="path" className="district">
          <Kanji text="経歴" hue="cyan" />
          <div className="district-body">
            <h2 className="h2 tube-title" data-hue="cyan">
              Path
            </h2>
            <p className="sub">
              From assembling computers in Belo Horizonte to co-founding a studio, with two years in Vancouver in between.
            </p>
            <ol className="floors">
              {path.map((p) => (
                <li key={`${p.where}-${p.what}`}>
                  <span className="when">{p.when}</span>
                  <h3>{p.what}</h3>
                  <p className="where">{p.where}</p>
                  <p>{p.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="district contact">
          <Kanji text="連絡" hue="mag" />
          <div className="district-body">
            <h2 className="h2 tube-title" data-hue="mag">
              Let's work together
            </h2>
            <p className="sub">I'm looking for a remote full stack or front-end role. The fastest way to reach me is email.</p>
            <a className="big-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <ul className="langs">
              {profile.languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

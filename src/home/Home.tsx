import { useLayoutEffect, useRef } from "react";
import "./home.css";
import { ScrollTrigger, gsap, prefersReducedMotion } from "../motion";
import { path, profile, shots, stack, systems, type Shot, type System } from "../data";
import { EaseLab } from "../book/components/Stack";

const NAV = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "path", label: "Path" },
  { id: "contact", label: "Contact" },
];

const NAME = ["PEDRO", "GONTIJO"];

const facts = [
  { k: "Role", v: profile.role },
  { k: "Based in", v: profile.location },
  { k: "Abroad", v: "2 years in Vancouver, Canada" },
  { k: "Languages", v: profile.languages.map((l) => l.split(" (")[0]).join(", ") },
];

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true" focusable="false">
      <path d="M1 6h16M12 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

function Record({ shot }: { shot: Shot | System }) {
  const href = "href" in shot ? shot.href : undefined;
  return (
    <article className={`record${shot.img ? "" : " no-shot"}`} aria-labelledby={`${shot.id}-t`}>
      {shot.img && (
        href ? (
          <a className="rec-shot" href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
            <img src={shot.img} alt="" width={1440} height={720} loading="lazy" />
          </a>
        ) : (
          <div className="rec-shot" aria-hidden="true">
            <img src={shot.img} alt="" width={1440} height={720} loading="lazy" />
          </div>
        )
      )}
      <div className="rec-id">
        <h3 id={`${shot.id}-t`}>{shot.title}</h3>
        <p>{shot.blurb}</p>
        {shot.alt && <span className="sr-only">{shot.alt}</span>}
      </div>
      <div className="rec-terms">
        <ul className="layers">
          {shot.layers.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        {href ? (
          <a className="rec-link" href={href} target="_blank" rel="noreferrer">
            Open live site <Arrow />
            <span className="sr-only"> (new tab)</span>
          </a>
        ) : (
          <p className="rec-note">{"note" in shot ? shot.note : ""}</p>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const reduce = prefersReducedMotion();
    const markers = gsap.utils.toArray<HTMLElement>(".marker");
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".rail-fill", { scaleY: 1 });
        markers.forEach((m) => m.classList.add("is-live"));
        return;
      }

      // Rail fills with scroll progress; markers go live as their section arrives.
      gsap.fromTo(
        ".rail-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "main", start: "top top", end: "bottom bottom", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>("main .sec").forEach((sec) => {
        const m = sec.querySelector(".marker");
        if (!m) return;
        ScrollTrigger.create({
          trigger: sec,
          start: "top 70%",
          once: true,
          onEnter: () => m.classList.add("is-live"),
        });
      });

      // Hero: name locks in letter by letter, then the rest follows.
      gsap.from(".ltr", { opacity: 0, duration: 0.4, ease: "power2.out", stagger: 0.04, delay: 0.15 });
      gsap.from(".hero .portrait, .hero .lede, .hero .status, .hero .hero-actions, .hero .facts", {
        opacity: 0,
        y: 12,
        duration: 0.55,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.7,
      });

      // Work records arrive once, as they scroll in.
      gsap.utils.toArray<HTMLElement>(".record").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 14,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, root);
    return () => {
      ctx.revert();
      markers.forEach((m) => m.classList.remove("is-live"));
    };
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
            </a>
          ))}
        </nav>
        <a className="bar-mail" href={`mailto:${profile.email}`}>
          Email
        </a>
      </header>

      <main>
        <div className="rail" aria-hidden="true">
          <i className="rail-fill" />
        </div>

        <section id="top" className="sec hero">
          <span className="marker" aria-hidden="true" />
          <div className="hero-top">
            <div className="hero-copy">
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
                Open to remote roles, paid in USD.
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
            <figure className="portrait">
              <div className="portrait-frame">
              <div className="portrait-img">
                <img src="/pedro.jpg" alt="Portrait of Pedro Gontijo in a dark techwear jacket against a night skyline" width={825} height={1024} fetchPriority="high" />
              </div>
              </div>
              <figcaption>AI-generated portrait</figcaption>
            </figure>
          </div>
          <dl className="facts">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="sec">
          <span className="marker" aria-hidden="true" />
          <div className="sec-intro">
            <h2 className="h2">Selected work</h2>
            <p className="sub">Three live builds and one private system. Live builds open in a new tab.</p>
          </div>
          <div className="sec-body records">
            {shots.map((s) => (
              <Record key={s.id} shot={s} />
            ))}
            {systems.map((s) => (
              <Record key={s.id} shot={s} />
            ))}
          </div>
        </section>

        <section id="stack" className="sec">
          <span className="marker" aria-hidden="true" />
          <div className="sec-intro">
            <h2 className="h2">Stack</h2>
            <p className="sub">
              Motion is part of how I build, not a layer on top. Pick an easing and watch the same curve drive the ball
              and the graph.
            </p>
          </div>
          <div className="sec-body">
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

        <section id="path" className="sec">
          <span className="marker" aria-hidden="true" />
          <div className="sec-intro">
            <h2 className="h2">Path</h2>
            <p className="sub">
              Two years studying in Vancouver, then front-end at DTI Digital, healthcare systems at MedSênior, and now co-founder of TVTech, my own web company.
            </p>
          </div>
          <ol className="sec-body floors">
            {path.map((p) => (
              <li key={`${p.where}-${p.what}`}>
                <span className="when">{p.when}</span>
                <h3>{p.what}</h3>
                <p className="where">{p.where}</p>
                <p>{p.note}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="sec contact">
          <span className="marker" aria-hidden="true" />
          <h2 className="h2 statement">Let's work together</h2>
          <div className="sec-intro">
            <p className="sub">I'm looking for a remote full stack or front-end role. The fastest way to reach me is email.</p>
          </div>
          <div className="sec-body">
            <a className="big-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="hero-actions">
              <a className="cta" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
            <ul className="langs">
              {profile.languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="dir">
        <div className="dir-grid">
          <div>
            <h2 className="dir-h">Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${profile.email}`}>Email</a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="dir-h">Sections</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={go(n.id)}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="dir-h">Based in</h2>
            <p>{profile.location}</p>
          </div>
          <div>
            <h2 className="dir-h">Languages</h2>
            <ul>
              {profile.languages.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

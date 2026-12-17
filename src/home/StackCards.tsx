import { useEffect, useRef, useState } from "react";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger, gsap, prefersReducedMotion } from "../motion";
import { stack } from "../data";

gsap.registerPlugin(ScrambleTextPlugin);

const SLATS = 6;
const LINE = "#304c3b";
const PLATE = "#090e0b";
const CLEAR = "rgba(0, 0, 0, 0)";

type Parts = {
  cards: HTMLElement[];
  inner: (c: HTMLElement) => HTMLElement;
  title: (c: HTMLElement) => HTMLElement;
  items: (c: HTMLElement) => HTMLElement[];
  edges: (c: HTMLElement) => HTMLElement[];
  slats: (c: HTMLElement) => HTMLElement[];
  scan: (c: HTMLElement) => HTMLElement;
};

/** Each entrance builds one timeline over the same six cards. */
const ENTRANCES: { id: string; label: string; code: string; build: (tl: gsap.core.Timeline, p: Parts) => void }[] = [
  {
    id: "deal",
    label: "Deal",
    code: 'tl.to(cards, { x: 0, y: 0, rotationY: 0, ease: "power4.out", stagger: { each: 0.11, from: "end" } })',
    build(tl, { cards }) {
      // Face-down deck on the first slot, then each card flies to its own slot and turns over.
      const home = cards[0].getBoundingClientRect();
      const offs = cards.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: home.left - r.left, y: home.top - r.top };
      });
      tl.set(cards, { transformPerspective: 1100, zIndex: (i) => i + 1 });
      tl.fromTo(
        cards,
        {
          x: (i) => offs[i].x + i * 3,
          y: (i) => offs[i].y - 40 - i * 3,
          rotationY: 180,
          rotation: (i) => (i - 2.5) * 2.2,
          scale: 0.94,
          autoAlpha: 0,
        },
        { y: (i) => offs[i].y - i * 3, autoAlpha: 1, duration: 0.32, ease: "power2.out", stagger: 0.045 },
      );
      tl.to(
        cards,
        { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.85, ease: "power4.out", stagger: { each: 0.11, from: "end" } },
        ">-0.05",
      );
      tl.to(cards, { rotationY: 0, duration: 0.7, ease: "back.out(1.5)", stagger: { each: 0.11, from: "end" } }, "<0.12");
    },
  },
  {
    id: "unfold",
    label: "Unfold",
    code: 'tl.from(cards, { rotationX: -104, transformOrigin: "50% 0%", ease: "back.out(1.7)", stagger: { grid: "auto", from: "center" } })',
    build(tl, { cards, items, title }) {
      // Panels hinge down from their top edge, centre first; rows hinge after them.
      const order = { each: 0.11, grid: "auto" as const, from: "center" as const };
      tl.set(cards, { transformPerspective: 900, transformOrigin: "50% 0%" });
      tl.from(cards, { autoAlpha: 0, duration: 0.18, stagger: order }, 0);
      tl.from(cards, { rotationX: -104, duration: 1, ease: "back.out(1.7)", stagger: order }, 0);
      cards.forEach((c, i) => {
        const rows = [title(c), ...items(c)];
        gsap.set(rows, { transformPerspective: 500, transformOrigin: "50% 0%" });
        tl.from(rows, { rotationX: 92, autoAlpha: 0, duration: 0.42, ease: "power3.out", stagger: 0.04 }, 0.28 + (i % 3) * 0.07);
      });
    },
  },
  {
    id: "scan",
    label: "Scan",
    code: 'tl.to(edges, { scale: 1, stagger: 0.14 }).to(inner, { clipPath: "inset(0 0 0% 0)" }).to(title, { scrambleText: name })',
    build(tl, { cards, inner, title, edges, scan }) {
      // The outline is traced edge by edge, then a line sweeps down and prints the content.
      tl.set(cards, { borderColor: CLEAR, backgroundColor: CLEAR });
      cards.forEach((c, i) => {
        const at = i * 0.13;
        const [t, r, b, l] = edges(c);
        const h = c.offsetHeight;
        gsap.set(inner(c), { clipPath: "inset(0 0 100% 0)" });
        tl.set([t, r, b, l], { autoAlpha: 1 }, at);
        tl.fromTo(t, { scaleX: 0 }, { scaleX: 1, duration: 0.15, ease: "none" }, at);
        tl.fromTo(r, { scaleY: 0 }, { scaleY: 1, duration: 0.15, ease: "none" }, at + 0.15);
        tl.fromTo(b, { scaleX: 0 }, { scaleX: 1, duration: 0.15, ease: "none" }, at + 0.3);
        tl.fromTo(l, { scaleY: 0 }, { scaleY: 1, duration: 0.15, ease: "none" }, at + 0.45);
        tl.to(c, { backgroundColor: PLATE, duration: 0.2 }, at + 0.6);
        tl.set(scan(c), { autoAlpha: 1 }, at + 0.6);
        tl.fromTo(scan(c), { y: 0 }, { y: h, duration: 0.7, ease: "power2.inOut" }, at + 0.6);
        tl.to(inner(c), { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power2.inOut" }, at + 0.6);
        tl.to(
          title(c),
          { duration: 0.75, ease: "none", scrambleText: { text: title(c).dataset.t ?? "", chars: "01<>/_#", speed: 0.5 } },
          at + 0.62,
        );
        tl.to(scan(c), { autoAlpha: 0, duration: 0.12 }, at + 1.3);
        tl.to([t, r, b, l], { autoAlpha: 0, duration: 0.3 }, at + 1.3);
        tl.to(c, { borderColor: LINE, duration: 0.3 }, at + 1.3);
      });
    },
  },
  {
    id: "shutter",
    label: "Shutter",
    code: 'tl.to(slats, { scaleX: 1, ease: "power3.in", stagger: 0.04 }).to(slats, { scaleX: 0, transformOrigin: "100% 50%" })',
    build(tl, { cards, inner, slats }) {
      // Slats close from alternating sides, the card appears behind them, and they open the other way.
      tl.set(cards, { borderColor: CLEAR, backgroundColor: CLEAR });
      tl.set(cards.map(inner), { autoAlpha: 0 });
      const starts = gsap.utils.distribute({ base: 0, amount: 0.5, grid: "auto", from: "edges" });
      cards.forEach((c, i) => {
        const at = starts(i, c, cards);
        const s = slats(c);
        tl.fromTo(
          s,
          { scaleX: 0, transformOrigin: (j) => (j % 2 ? "100% 50%" : "0% 50%") },
          { scaleX: 1, duration: 0.34, ease: "power3.in", stagger: 0.04 },
          at,
        );
        const open = at + 0.34 + 0.04 * (SLATS - 1);
        tl.set(c, { borderColor: LINE, backgroundColor: PLATE }, open);
        tl.set(inner(c), { autoAlpha: 1 }, open);
        tl.set(s, { transformOrigin: (j) => (j % 2 ? "0% 50%" : "100% 50%") }, open);
        tl.to(s, { scaleX: 0, duration: 0.5, ease: "power3.out", stagger: 0.04 }, open + 0.04);
      });
    },
  },
  {
    id: "assemble",
    label: "Assemble",
    code: 'tl.from(rows, { x: "random(-150, 150)", y: "random(-110, 110)", rotation: "random(-50, 50)", ease: "expo.out", stagger: { from: "random" } })',
    build(tl, { cards, title, items }) {
      // Frames open from a single line, then every row flies in from a scattered position.
      const order = { each: 0.07, grid: "auto" as const, from: "center" as const };
      const rows = cards.flatMap((c) => [title(c), ...items(c)]);
      tl.set(rows, { autoAlpha: 0 });
      tl.fromTo(cards, { scaleX: 0, scaleY: 0.012 }, { scaleX: 1, duration: 0.4, ease: "power3.inOut", stagger: order }, 0);
      tl.to(cards, { scaleY: 1, duration: 0.45, ease: "expo.out", stagger: order }, 0.36);
      tl.fromTo(
        rows,
        {
          x: () => gsap.utils.random(-150, 150),
          y: () => gsap.utils.random(-110, 110),
          rotation: () => gsap.utils.random(-50, 50),
          scale: 0.6,
          autoAlpha: 0,
        },
        { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1, ease: "expo.out", stagger: { each: 0.022, from: "random" } },
        0.7,
      );
    },
  },
];

export function StackCards() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  const parts = (): Parts & { all: HTMLElement[] } => {
    const cards = gsap.utils.toArray<HTMLElement>(".scard", root.current);
    const one = (c: HTMLElement, sel: string) => c.querySelector<HTMLElement>(sel)!;
    const many = (c: HTMLElement, sel: string) => Array.from(c.querySelectorAll<HTMLElement>(sel));
    return {
      cards,
      inner: (c) => one(c, ".scard-in"),
      title: (c) => one(c, "h3"),
      items: (c) => many(c, "li"),
      edges: (c) => many(c, ".scard-edge"),
      slats: (c) => many(c, ".scard-slats i"),
      scan: (c) => one(c, ".scard-scan"),
      all: gsap.utils.toArray<HTMLElement>(".scard, .scard *", root.current),
    };
  };

  /** Back to the stylesheet state: no inline styles, titles restored. */
  const reset = () => {
    tl.current?.kill();
    tl.current = null;
    const p = parts();
    gsap.set(p.all, { clearProps: "all" });
    p.cards.forEach((c) => {
      const t = p.title(c);
      if (t.textContent !== t.dataset.t) t.textContent = t.dataset.t ?? "";
    });
    return p;
  };

  const play = (idx: number) => {
    const p = reset();
    if (prefersReducedMotion()) return;
    const timeline = gsap.timeline({ onComplete: () => void reset() });
    ENTRANCES[idx].build(timeline, p);
    tl.current = timeline;
  };

  // Cards stay hidden until the section arrives, then the first entrance runs once.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.set(parts().cards, { autoAlpha: 0 });
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top 72%",
      once: true,
      onEnter: () => play(0),
    });
    return () => {
      st.kill();
      reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (i: number) => {
    setActive(i);
    play(i);
  };

  return (
    <div className="cardlab" ref={root}>
      <div className="lab-controls" role="radiogroup" aria-label="Card entrance">
        {ENTRANCES.map((e, i) => (
          <button
            key={e.id}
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
      <ul className="scards">
        {stack.map((g) => (
          <li className="scard" key={g.group}>
            <span className="scard-edge" data-e="t" aria-hidden="true" />
            <span className="scard-edge" data-e="r" aria-hidden="true" />
            <span className="scard-edge" data-e="b" aria-hidden="true" />
            <span className="scard-edge" data-e="l" aria-hidden="true" />
            <span className="scard-scan" aria-hidden="true" />
            <div className="scard-in">
              <h3 data-t={g.group}>{g.group}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
            <span className="scard-slats" aria-hidden="true">
              {Array.from({ length: SLATS }, (_, j) => (
                <i key={j} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className="lab-code">
        <code>{ENTRANCES[active].code}</code>
      </p>
    </div>
  );
}

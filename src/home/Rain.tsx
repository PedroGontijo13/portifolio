import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../motion";

type Drop = { x: number; y: number; l: number; v: number };
type Car = { x: number; y0: number; y1: number; v: number; tail: boolean; r: number };

/** Street lights run only at the foot of the page, in the contact section. Everywhere else is rain. */
const LIGHT_SECTIONS = new Set(["contact"]);

/** Fixed night backdrop: rain, plus headlights and taillights that smear with scroll speed. */
export function Rain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = prefersReducedMotion();

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    let vel = 0;
    let lastY = window.scrollY;
    let lastT = last;
    let drops: Drop[] = [];
    let cars: Car[] = [];
    let alpha = 0;
    let pin = 0;
    let targetAlpha = 1;
    let targetPin = 0;

    const seed = () => {
      const n = Math.round(Math.min(170, (w * h) / 9000));
      drops = Array.from({ length: n }, () => ({
        x: Math.random() * w * 1.2,
        y: Math.random() * h,
        l: 10 + Math.random() * 18,
        v: 700 + Math.random() * 700,
      }));
      cars = Array.from({ length: 8 }, (_, i) => ({
        x: Math.random() * w,
        y0: h * (0.78 + Math.random() * 0.17),
        y1: h * (0.9 + (i % 4) * 0.022),
        v: (i % 2 ? 1 : -1) * (130 + Math.random() * 230),
        tail: i % 2 === 1,
        r: 1.6 + Math.random() * 1.4,
      }));
    };

    // Which section sits under the middle of the screen decides if the lights run.
    const pickSection = () => {
      const mid = window.innerHeight * 0.5;
      let id = "";
      document.querySelectorAll<HTMLElement>("section.district").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) id = el.id;
      });
      targetAlpha = LIGHT_SECTIONS.has(id) ? 1 : 0;
      targetPin = id === "contact" ? 1 : 0;
      if (reduce) {
        alpha = targetAlpha;
        pin = targetPin;
        draw(0);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      pickSection();
      // First paint starts in the right state instead of fading into it.
      alpha = targetAlpha;
      pin = targetPin;
      draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(160, 215, 255, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const d of drops) {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.l * 0.2, d.y + d.l);
        d.y += d.v * dt;
        d.x -= d.v * dt * 0.2;
        if (d.y > h) {
          d.y = -d.l;
          d.x = Math.random() * w * 1.2;
        }
      }
      ctx.stroke();

      const ease = 1 - Math.pow(0.002, dt);
      alpha += (targetAlpha - alpha) * ease;
      pin += (targetPin - pin) * ease;
      if (alpha < 0.01) return;

      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = alpha;
      const boost = 1 + Math.min(Math.abs(vel) / 900, 3);
      for (const c of cars) {
        const y = c.y0 + (c.y1 - c.y0) * pin;
        c.x += c.v * boost * dt;
        const tail = 70 + Math.min(Math.abs(vel) * 0.7, 520);
        const dir = c.v > 0 ? -1 : 1;
        const x2 = c.x + dir * tail;
        const g = ctx.createLinearGradient(c.x, 0, x2, 0);
        const head = c.tail ? "255, 42, 42" : "170, 240, 255";
        g.addColorStop(0, `rgba(${head}, 0.75)`);
        g.addColorStop(1, `rgba(${head}, 0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = c.r * 2;
        ctx.beginPath();
        ctx.moveTo(c.x, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
        if (c.x > w + tail) c.x = -tail;
        if (c.x < -tail) c.x = w + tail;
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      vel *= Math.pow(0.04, dt);
      draw(dt);
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      pickSection();
      const now = performance.now();
      const dy = window.scrollY - lastY;
      const dts = Math.max((now - lastT) / 1000, 0.001);
      vel = vel * 0.6 + (dy / dts) * 0.4;
      lastY = window.scrollY;
      lastT = now;
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}

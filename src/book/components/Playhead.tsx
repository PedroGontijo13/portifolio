import { useEffect, useRef, useState } from "react";
import { FPS, ROW } from "../../motion";

/** Fixed red playhead. Reads the frame under it from scroll position. */
export function Playhead() {
  const root = useRef<HTMLDivElement>(null);
  const frameEl = useRef<HTMLSpanElement>(null);
  const timeEl = useRef<HTMLSpanElement>(null);
  const [off, setOff] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      if (!root.current || !frameEl.current || !timeEl.current) return;
      const y = window.scrollY + root.current.getBoundingClientRect().top;
      const frame = Math.floor(y / ROW) + 1;
      const sec = Math.floor(frame / FPS);
      const fr = frame % FPS;
      frameEl.current.textContent = `FR ${String(frame).padStart(4, "0")}`;
      timeEl.current.textContent = `${String(sec).padStart(2, "0")}+${String(fr).padStart(2, "0")}`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="playhead" ref={root} data-off={off ? "" : undefined}>
      <button
        type="button"
        className="playhead-tag"
        aria-pressed={!off}
        aria-label="Playhead: shows the sheet frame under the red line. Toggle the line."
        title={off ? "Show the red playhead line" : "Hide the red playhead line"}
        onClick={() => setOff((v) => !v)}
      >
        <span className="playhead-label">{off ? "Playhead off" : "Playhead"}</span>
        <span ref={frameEl} />
        <span className="playhead-time" ref={timeEl} />
      </button>
    </div>
  );
}

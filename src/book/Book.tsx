import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/martian-mono/400.css";
import "@fontsource/martian-mono/500.css";
import "@fontsource/reenie-beanie/400.css";
import "./book.css";
import { useEffect, useRef, useState } from "react";
import { HEAD_ROWS, ROW } from "../motion";
import { Header } from "./components/Header";
import { Ruler } from "./components/Ruler";
import { Playhead } from "./components/Playhead";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { Stack } from "./components/Stack";
import { Path } from "./components/Path";
import { Contact } from "./components/Contact";

export default function Book() {
  const main = useRef<HTMLElement>(null);
  const [rows, setRows] = useState(120);

  useEffect(() => {
    const el = main.current;
    if (!el) return;
    const measure = () => setRows(Math.ceil(el.offsetHeight / ROW) + HEAD_ROWS);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="sheet">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <Ruler rows={rows} />
      <div className="cols" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <Playhead />
      <main ref={main}>
        <Hero />
        <Work />
        <Stack />
        <Path />
        <Contact frames={rows} />
      </main>
    </div>
  );
}

import { FPS } from "../../motion";
import { profile } from "../../data";

export function Contact({ frames }: { frames: number }) {
  return (
    <section id="contact" className="scene contact">
      <div className="row">
        <div className="action">
          <h2 className="h2">Let's work together</h2>
          <p className="lede">I'm looking for a remote full stack or front-end role. The fastest way to reach me is email.</p>
          <a className="big-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="links">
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
        <div className="layers">
          <ul className="layer-list">
            {profile.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="timing">
          <p className="slate">
            <span>End of sheet</span>
            <span className="slate-n">{frames} frames</span>
            <span>{(frames / FPS).toFixed(1)} s at {FPS} fps</span>
          </p>
        </div>
      </div>
    </section>
  );
}

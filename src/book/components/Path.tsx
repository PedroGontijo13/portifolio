import { path } from "../../data";

export function Path() {
  return (
    <section id="path" className="scene path">
      <div className="row">
        <div className="action">
          <h2 className="h2">Path</h2>
          <p className="lede">From assembling computers in Belo Horizonte to co-founding a studio, with two years in Vancouver in between.</p>
        </div>
        <div className="layers" />
        <div className="timing" />
      </div>
      <ol className="steps">
        {path.map((p) => (
          <li className="row step" key={`${p.where}-${p.what}`}>
            <div className="action">
              <h3 className="h4">{p.what}</h3>
              <p>{p.note}</p>
            </div>
            <div className="layers">
              <p className="where">{p.where}</p>
            </div>
            <div className="timing">
              <p className="when">{p.when}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { certifications, experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section wrap">
      <Reveal><h2>Experience &amp; education</h2></Reveal>
      <div className="timeline">
        {experience.map((e) => (
          <Reveal key={e.title}>
            <article>
              <span className="when">{e.when}</span>
              <h3>{e.title}</h3>
              <p className="org">{e.org}</p>
              {e.points.length > 0 && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <h3 className="sub-h">Certifications</h3>
        <ul className="certs">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
      </Reveal>
    </section>
  );
}

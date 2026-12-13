import { skills } from "@/lib/data";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

export default function Skills() {
  return (
    <section id="skills" className="section wrap">
      <Reveal><h2>Skills</h2></Reveal>
      <div className="grid3">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 100}>
            <Tilt className="full"><div className="panel">
              <h3>{g.title}</h3>
              <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div></Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

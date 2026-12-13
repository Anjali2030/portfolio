import { experience } from "@/lib/data";
import Reveal from "./Reveal";

const tech = ["PHP", "Python", "Django", "React", "JavaScript", "MySQL", "Bootstrap"];

export default function CurrentRole() {
  const job = experience[0]; // your current job is the first entry in lib/data.ts

  return (
    <section id="current" className="section wrap">
      <Reveal>
        <h2>Currently working</h2>
        <div className="panel">
          <p className="pill"><b className="dot" /> {job.when}</p>
          <h3>{job.title}</h3>
          <p className="org" style={{ fontSize: 20, fontWeight: 600 }}>{job.org}</p>
          <ul style={{ listStyle: "disc", paddingLeft: 20, margin: "0 0 24px", color: "var(--mute)" }}>
            {job.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="tags">{tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </Reveal>
    </section>
  );
}
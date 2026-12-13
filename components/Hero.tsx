import fs from "node:fs";
import path from "node:path";
import { profile, stats } from "@/lib/data";
import Typing from "./Typing";
import Particles from "./Particles";
import Tilt from "./Tilt";

// Save your photo in public/images as anjali.png, anjali.jpg or anjali.webp
function findPhoto() {
  return ["png", "jpg", "jpeg", "webp"]
    .map((ext) => `/images/anjali.${ext}`)
    .find((file) => fs.existsSync(path.join(process.cwd(), "public", file)));
}

const marquee = [
  "PHP",
  "Python",
  "Django",
  "React",
  "JavaScript",
  "MySQL",
  "Bootstrap",
  "Java",
  "Git",
  "React Native",
  "SEO",
];

export default function Hero() {
  const photo = findPhoto();

  return (
    <section id="top" className="hero wrap">
      <Particles />
      <div className="hero-text">
        <p className="pill">
          <b className="dot" /> Available for new projects
        </p>
        <h1>
          Hi, I’m <em>{profile.name}</em>.<br />I build for the web.
        </h1>
        <p className="role">
          {profile.role} · <Typing words={profile.typed} />
        </p>
        <p className="lead">{profile.tagline}</p>
        <div className="row">
          <a className="btn" href="#projects">
            View my work
          </a>
          <a className="btn ghost" href="#contact">
            Contact me
          </a>
        </div>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Tilt className={photo ? "stage has-photo" : "stage"} max={24}>
          <div className="ring r1" />
          <div className="ring r2" />
          <div className="ring r3" />
          <div className="coin">
            {photo ? <img src={photo} alt="" /> : <span>AP</span>}
          </div>
          <div className="float f1">&lt;/&gt;</div>
          <div className="float f2">PHP</div>
          <div className="float f3">React</div>
          <div className="float f4">SQL</div>
        </Tilt>
        <div className="floor" />
      </div>
      <div className="marquee" aria-hidden="true">
        <div>
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

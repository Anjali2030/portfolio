import fs from "node:fs";
import path from "node:path";
import { moreSites, projects } from "@/lib/data";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

const covers = [1, 2, 3, 4].map((n) => `/images/cover-${n}.svg`);

// Save screenshots in public/images, named after the project:
// conferencegate.jpg, gvm-institute.jpg, codeword.jpg, indus-global.jpg (.png or .webp also work)
function screenshot(title: string) {
  const name = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return ["jpg", "jpeg", "png", "webp"]
    .map((ext) => `/images/${name}.${ext}`)
    .find((file) => fs.existsSync(path.join(process.cwd(), "public", file)));
}

export default function Projects() {
  return (
    <section id="projects" className="section wrap">
      <Reveal>
        <h2>Selected projects</h2>
      </Reveal>
      <div className="grid2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100}>
            <Tilt className="full">
              <a
                className="project"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="cover">
                  <img
                    src={screenshot(p.title) ?? covers[i % covers.length]}
                    alt={`${p.title} website`}
                    loading="lazy"
                    style={{ objectPosition: "top" }}
                  />
                  <span>{p.title}</span>
                </div>
                <div className="project-body">
                  <h3>{p.kind}</h3>
                  <p>{p.desc}</p>
                  <ul className="tags small">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <span className="visit">Visit site ↗</span>
                </div>
              </a>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <h3 className="sub-h">More live sites</h3>
        <div className="chips">
          {moreSites.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

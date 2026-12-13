import fs from "node:fs";
import path from "node:path";
import { moreSites, projects } from "@/lib/data";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import CaseStudy from "./CaseStudy";
import { caseStudies } from "@/lib/caseStudies";
import "@/app/projects.css";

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
        {projects.map((p, i) => {
          const image = screenshot(p.title) ?? covers[i % covers.length];
          const study = caseStudies[p.title];

          return (
            <Reveal key={p.title} delay={(i % 2) * 100}>
              <Tilt className="full">
                <article className="project detailed">
                  <div className="cover">
                    <img
                      src={image}
                      alt={`${p.title} website`}
                      loading="lazy"
                      style={{ objectPosition: "top" }}
                    />
                    <span>{p.title}</span>
                  </div>
                  <div className="project-body">
                    <h3>{p.kind}</h3>
                    <p>{p.desc}</p>
                    {study && (
                      <>
                        <p className="my-role">
                          <b>My role:</b> {study.role}
                        </p>
                        <ul className="features">
                          {study.features.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      </>
                    )}
                    <ul className="tags small">
                      {p.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <div className="project-actions">
                      {study && (
                        <CaseStudy
                          title={p.title}
                          kind={p.kind}
                          url={p.url}
                          image={image}
                          tech={p.tech}
                          study={study}
                        />
                      )}
                      <a
                        className="visit"
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit site ↗
                      </a>
                    </div>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          );
        })}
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

import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { profile, qualities } from "@/lib/data";
import Reveal from "./Reveal";

// Save your photo as public/images/anjali.jpg. The illustration shows until you do.
const PHOTO = "/images/anjali.jpg";

// Papers shown in the "Research presented" panel.
// TODO: replace the first entry's title with the exact title and add the year.
const research = [
  {
    type: "Abstract paper",
    title: "Machine learning",
    venue: "International conference, GVMITM, Sonipat",
  },
  {
    type: "Full paper",
    title:
      "Novel Features for Inclusive and Integrated Conference Management in Resource-Constrained Academic Institutions",
    venue:
      "ICSTSMR 2026, Delhi Institute of Technology and Management, Ganaur",
  },
];

export default function About() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));

  return (
    <section id="about" className="section wrap">
      <Reveal>
        <h2>About me</h2>
        <div className="about">
          <div>
            {hasPhoto ? (
              <img className="art" src={PHOTO} alt={profile.name} style={{ maxWidth: 420, aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "top" }} />
            ) : (
              <img className="art" src="/images/workspace.svg" alt="Illustration of a code editor" width={800} height={500} />
            )}
            {profile.about.map((p) => <p key={p}>{p}</p>)}
          </div>

          <div className="about-side">
            <div className="panel">
              <h3>What I bring</h3>
              <ul className="tags">{qualities.map((q) => <li key={q}>{q}</li>)}</ul>
            </div>

            <div className="panel">
              <h3>Research presented</h3>
              <ul className="papers">
                {research.map((paper) => (
                  <li key={paper.title}>
                    <span className="paper-type">{paper.type}</span>
                    <p className="paper-title">{paper.title}</p>
                    <p className="paper-venue">{paper.venue}</p>
                  </li>
                ))}
              </ul>
              <Link href="/research" className="visit">
                See my research ↗
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

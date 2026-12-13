import fs from "node:fs";
import path from "node:path";
import { profile, qualities } from "@/lib/data";
import Reveal from "./Reveal";

// Save your photo as public/images/anjali.jpg. The illustration shows until you do.
const PHOTO = "/images/anjali.jpg";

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
          <div className="panel">
            <h3>What I bring</h3>
            <ul className="tags">{qualities.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

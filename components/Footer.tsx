import Link from "next/link";
import { profile } from "@/lib/data";

// A fixed year: reading new Date() here fails when Next.js "cacheComponents" is on.
const YEAR = 2026;

// Internal links use "/#id" so they also work from the /research page.
const explore = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

const liveWork = [
  { href: "https://conferencegate.in/", label: "ConferenceGate" },
  { href: "https://www.gvmitm.edu.in/", label: "GVM Institute" },
  { href: "https://codeword.in/", label: "CodeWord" },
  { href: "https://indusglobal.co.in/", label: "Indus Global" },
  { href: "https://www.ditmcollege.org/", label: "DITM College" },
  { href: "https://www.codepreneur.in/", label: "Codepreneur" },
];

const paperUrl =
  "https://conferencegate.in/doi/10.2026/conferencegate.ICSTSMR2026.PUB_139";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2>Have an idea? Let’s build it.</h2>
            <p>Open to projects, internships and jobs.</p>
          </div>
          <Link className="btn" href="/#contact">Start a conversation</Link>
        </div>

        <div className="footer-in">
          <div className="fbrand">
            <Link href="/#top" className="brand">
              <b>AP</b>
              <span>{profile.name}</span>
            </Link>
            <p>
              {profile.role} from Haryana, India. I build responsive websites,
              secure admin panels and database-driven web applications.
            </p>
            <span className="status">
              <i className="dot" /> Available for new projects
            </span>
            <a className="fmail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>

          <nav className="fcol" aria-label="Footer">
            <h4>Explore</h4>
            {explore.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="fcol">
            <h4>Live work</h4>
            {liveWork.map((site) => (
              <a
                key={site.href}
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.label} ↗
              </a>
            ))}
          </div>

          <div className="fcol">
            <h4>Connect</h4>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href="/Anjali_Pawar_Resume.pdf" download>Resume (PDF)</a>
            <a href={paperUrl} target="_blank" rel="noopener noreferrer">
              Published paper ↗
            </a>
          </div>
        </div>

        <div className="copy">
          <span>© {YEAR} {profile.name}. Built with Next.js &amp; TypeScript.</span>
          <a href="#top" className="totop">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

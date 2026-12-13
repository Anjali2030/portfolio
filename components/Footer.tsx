import { profile } from "@/lib/data";

// A fixed year: reading new Date() here fails when Next.js "cacheComponents" is on.
const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2>Have an idea? Let’s build it.</h2>
            <p>Open to projects, internships and jobs.</p>
          </div>
          <a className="btn" href="#contact">Start a conversation</a>
        </div>
        <div className="footer-in">
          <div>
            <a href="#top" className="brand"><b>AP</b><span>{profile.name}</span></a>
            <p>{profile.role} from Haryana, India.</p>
          </div>
          <nav aria-label="Footer">
            <h4>Explore</h4>
            <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a>
          </nav>
          <div className="social">
            <h4>Connect</h4>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href="/Anjali_Pawar_Resume.pdf" download>Resume</a>
          </div>
        </div>
        <div className="copy">
          <span>© {YEAR} {profile.name}. Built with Next.js &amp; TypeScript.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

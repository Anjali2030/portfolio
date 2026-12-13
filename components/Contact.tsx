import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="section wrap">
      <Reveal>
        <h2>Let’s work together</h2>
        <div className="contact" style={{ gridTemplateColumns: "minmax(0, 720px)", justifyContent: "center" }}>
          <div className="panel">
            <h3> Get in touch</h3>
            <p>Have a project, an internship or a job in mind? Email or call me and I’ll reply soon.</p>
            <ul className="info">
              <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><span>Phone</span><a href="tel:+918950306642">{profile.phone}</a></li>
              <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">anjalipawar</a></li>
              <li><span>Location</span>{profile.location}</li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

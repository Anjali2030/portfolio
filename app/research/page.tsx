import type { Metadata } from "next";
import Link from "next/link";
import "./research.css";

export const metadata: Metadata = {
  title: "Research & Publications | Anjali Pawar",
  description:
    "Anjali Pawar's research interests in artificial intelligence, web technologies and database systems, her approach to research, and her publications.",
  keywords: [
    "Anjali Pawar",
    "Research",
    "Research Publications",
    "Technology Research",
    "Full Stack Development",
    "Artificial Intelligence",
  ],
};

const topics = [
  {
    title: "Artificial intelligence",
    description:
      "How machine learning and automation can be put to practical use inside everyday software, and where they fall short.",
    related: ["AI", "machine learning", "automation"],
  },
  {
    title: "Web technologies",
    description:
      "Modern web architecture, full-stack development, and building responsive applications that keep working as they grow.",
    related: ["Next.js", "React", "web development"],
  },
  {
    title: "Database and data systems",
    description:
      "Database design, data management, and how information systems stay efficient as the data behind them grows.",
    related: ["SQL", "PostgreSQL", "data management"],
  },
];

const papers = [
  {
    title:
      "Novel Features for Inclusive and Integrated Conference Management in Resource-Constrained Academic Institutions",
    authors: "Anjali Pawar and Rakesh Kumar Mittal",
    venue:
      "International Conference on Smart Technologies, Sustainability and Multidisciplinary Research (ICSTSMR 2026)",
    host: "Delhi Institute of Technology and Management, Ganaur",
    department:
      "Department of Computer Science & Engineering, DCRUST, Murthal",
    url: "https://conferencegate.in/admin/publication/staticpaper/novel-features-for-inclusive-and-integrated-conference-management-in-resource-constrained-academic-institutions.html",
    doi: "10.2026/conferencegate.ICSTSMR2026.PUB_139",
    doiUrl:
      "https://conferencegate.in/doi/10.2026/conferencegate.ICSTSMR2026.PUB_139",
    keywords: [
      "conference management system",
      "paperless workflow",
      "plagiarism detection",
      "payment management",
      "visitor analytics",
      "direct paper submission",
      "peer review",
      "online proceedings",
      "role-based access control",
      "PHP",
      "MariaDB",
      "shared hosting",
    ],
  },
];

const steps = [
  {
    title: "Define the problem",
    description:
      "Understand the topic, name the challenges, and write the question down in one clear statement.",
  },
  {
    title: "Read what already exists",
    description:
      "Study published work, note what has been tried, and find the gaps worth looking into.",
  },
  {
    title: "Build and test",
    description:
      "Try possible approaches, develop a solution, and run practical investigations to see what holds up.",
  },
  {
    title: "Analyze and write up",
    description:
      "Evaluate the results, record what was learned, and state conclusions the evidence supports.",
  },
];

const index = [
  { id: "interests", label: "Interests" },
  { id: "publications", label: "Publications" },
  { id: "method", label: "How I work" },
  { id: "connect", label: "Get in touch" },
];

export default function ResearchPage() {
  return (
    <div className="rs">
      <section className="rs-hero">
        <div className="wrap">
          <h1>Understanding how good software gets built.</h1>

          <p className="rs-lede">
            This page collects my academic interests, the way I approach a
            question and my published work. I focus on three
            areas: artificial intelligence, web technologies and databases.
          </p>

          <dl className="rs-facts">
            <div>
              <dt>Areas</dt>
              <dd>AI, web technologies, data systems</dd>
            </div>
            <div>
              <dt>Publications</dt>
              <dd>1 conference paper, 2026</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <Link href="/#contact" className="rs-link">
                  Send me a message
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="wrap rs-layout">
        <nav className="rs-index" aria-label="On this page">
          <p>On this page</p>
          <ul>
            {index.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rs-body">
          <section className="rs-section" id="interests">
            <h2>What I&rsquo;m interested in</h2>

            <p className="rs-prose">
              Research is how I get from using a technology to understanding
              it. Working through problems carefully helps me build better
              digital solutions, and these are the areas I keep returning to.
            </p>

            <ul className="rs-topics">
              {topics.map((topic) => (
                <li className="rs-topic" key={topic.title}>
                  <h3>{topic.title}</h3>
                  <div>
                    <p>{topic.description}</p>
                    <p className="rs-related">
                      Related: {topic.related.join(", ")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rs-section" id="publications">
            <h2>Publications</h2>

            <p className="rs-prose">
              My published work. Each entry links to the full paper and its
              DOI.
            </p>

            <div className="rs-papers">
              {papers.map((paper) => (
                <article className="rs-paper" key={paper.doi}>
                  <h3>
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {paper.title}
                    </a>
                  </h3>

                  <p className="rs-paper-authors">{paper.authors}</p>
                  <p>
                    {paper.venue}, hosted by {paper.host}
                  </p>
                  <p>{paper.department}</p>

                  <p className="rs-paper-keywords">
                    Keywords: {paper.keywords.join(", ")}
                  </p>

                  <div className="rs-paper-links">
                    <a
                      className="rs-link"
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read the paper
                    </a>
                    <a
                      className="rs-link"
                      href={paper.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      DOI: {paper.doi}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rs-section" id="method">
            <h2>How I work through a question</h2>

            <p className="rs-prose">
              Every investigation follows the same four steps, whether it is a
              small experiment or a longer study.
            </p>

            <ol className="rs-steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rs-section rs-closing" id="connect">
            <h2>Working on something similar?</h2>

            <p className="rs-prose">
              I&rsquo;m happy to compare notes on AI, web development or
              databases, or to talk through a research idea.
            </p>

            <div className="rs-actions">
              <Link href="/#contact" className="btn">
                Get in touch
              </Link>
              <Link href="/#projects" className="rs-link">
                See my projects
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

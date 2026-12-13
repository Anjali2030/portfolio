// Case study text, matched to projects in data.ts by title.
// Check every line. Leave a list empty ([]) or text "" to hide that section.

export type CaseStudyContent = {
  role: string;
  features: string[];      // shown on the card
  problem: string;
  contribution: string[];
  architecture: string[];  // shown as a top-to-bottom flow
  results: string[];
};

export const caseStudies: Record<string, CaseStudyContent> = {
  ConferenceGate: {
    role: "Built the platform and its modules",
    features: ["Registration and payments", "Paper submission and reviewer workflow", "Certificate generation"],
    problem:
      "National and international conferences involve many connected tasks: registering participants, collecting and reviewing papers, taking payments, issuing certificates and publishing proceedings. These need to work together in one system.",
    contribution: [
      "Built the conference registration and paper submission modules.",
      "Built publication management and the reviewer workflow.",
      "Added certificate generation and payment integration.",
      "Built paper proceedings and book publication features.",
    ],
    architecture: [
      "Web browser: HTML, CSS and JavaScript pages",
      "PHP application: registration, submissions, review, payments, certificates, publications",
      "MySQL database",
    ],
    results: ["A complete conference management platform, built from scratch.", "Live at conferencegate.in."],
  },
  "GVM Institute": {
    role: "Design and maintenance",
    features: ["Institutional web pages", "Dynamic content management", "Responsive layouts"],
    problem:
      "An institute has to keep academic and administrative information current and easy to use on different screen sizes.",
    contribution: [
      "Designed and maintain the institutional web pages.",
      "Developed dynamic content management for academic and administrative information.",
      "Ensured responsive layouts and improved usability.",
    ],
    architecture: [
      "Web browser: HTML, CSS, Bootstrap, jQuery and JavaScript",
      "PHP pages with dynamic content management",
      "MySQL database",
    ],
    results: ["Responsive institutional website with content that can be updated.", "Live at gvmitm.edu.in."],
  },
  CodeWord: {
    role: "Development and maintenance",
    features: ["Technical blogs and study material", "Discussion forums", "Hackathon management"],
    problem:
      "Learners benefit from having study material, coding resources, discussion and hackathons in one place.",
    contribution: [
      "Developed and maintained the platform.",
      "Worked on technical blogs, study materials and coding resources.",
      "Worked on discussion forums and hackathon management.",
    ],
    architecture: [
      "Web browser: HTML, CSS, Bootstrap, jQuery and JavaScript",
      "PHP application: blogs, resources, forums, hackathons",
      "MySQL database",
    ],
    results: ["An educational and coding platform supporting collaborative learning.", "Live at codeword.in."],
  },
  "Indus Global": {
    role: "Website project",
    features: ["Immigration consultancy", "Overseas education consultancy"],
    problem: "An immigration and overseas education consultancy needs to present its services online.",
    contribution: [],
    architecture: [],
    results: ["Live at indusglobal.co.in."],
  },
};

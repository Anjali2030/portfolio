// All website text lives here.

export const profile = {
  name: "Anjali Pawar",
  role: "Software Developer",
  tagline: "I design, build and maintain responsive websites and web applications with PHP, Python, Django, React and MySQL.",
  typed: ["PHP & MySQL", "Python & Django", "React & JavaScript"],
  about: [
    "I’m a software developer at CreativePath Techno Solution, where I build and maintain scalable web applications, secure admin panels and database-driven websites, from design through to deployment.",
    "I hold a Master of Computer Applications and have presented a research paper on machine learning at an international conference at GVMITM, Sonipat. I’m keen to work with artificial intelligence, data science and other emerging technologies.",
  ],
  email: "anjalipawar2030@gmail.com",
  phone: "+91 89503 06642",
  linkedin: "https://www.linkedin.com/in/anjalipawar-a547b4238",
  location: "Sonipat, Haryana, India",
};

export const stats = [
  { value: "10+", label: "Live websites" },
  { value: "11", label: "Certifications" },
  { value: "MCA", label: "Postgraduate" },
];

export const qualities = ["Problem Solving", "Team Collaboration", "Communication", "Leadership", "Time Management", "Quick Learner", "Adaptability"];

export const skills = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "React Native", "Bootstrap", "jQuery"] },
  { title: "Backend & Database", items: ["PHP", "Python", "Django", "Java", "MySQL"] },
  { title: "Tools & Concepts", items: ["Git", "GitHub", "VS Code", "XAMPP", "Database Design", "OOP", "Responsive Design", "MVC / MVT"] },
];

// Add image: "/images/name.jpg" to a project to show a real screenshot.
export const projects = [
  {
    title: "ConferenceGate",
    kind: "Conference management platform",
    desc: "Platform for national and international conferences: registration, paper submission, reviewer workflow, certificates, payments, proceedings and book publication.",
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    url: "https://conferencegate.in/",
    from: "#000000",
    to: "#111111",
  },
  {
    title: "GVM Institute",
    kind: "Institute of Technology & Management website",
    desc: "Designed and maintain institutional pages, with dynamic content management for academic and administrative information and responsive layouts.",
    tech: ["PHP", "MySQL", "Bootstrap", "jQuery", "JavaScript"],
    url: "https://www.gvmitm.edu.in/",
    from: "#000000",
    to: "#111111",
  },
  {
    title: "CodeWord",
    kind: "Educational and coding platform",
    desc: "Technical blogs, study materials, coding resources, discussion forums and hackathon management for collaborative learning.",
    tech: ["PHP", "MySQL", "Bootstrap", "jQuery", "JavaScript"],
    url: "https://codeword.in/",
    from: "#000000",
    to: "#111111",
  },
  {
    title: "Indus Global",
    kind: "Immigration & overseas education",
    desc: "Website for an immigration and overseas education consultancy.",
    tech: [] as string[],
    url: "https://indusglobal.co.in/",
    from: "#000000",
    to: "#111111",
  },
];

export const moreSites = [
  { label: "DITM College", url: "https://www.ditmcollege.org/" },
  { label: "Codepreneur", url: "https://www.codepreneur.in/" },
  { label: "PM SHRI GSSS Akbarpur Barota", url: "https://www.pmshrigsssakbarpurbarota.in/" },
  { label: "Indus Global Australia", url: "https://indusglobal.com.au/" },
  { label: "MDR Consultants", url: "https://mdrconsultants.in/" },
  { label: "Murthal", url: "https://murthal.in/" },
  { label: "TechHybr", url: "https://www.techhybr.com/" },
];

export const experience = [
  {
    when: "October 2025 – Present",
    title: "Software Developer",
    org: "CreativePath Techno Solution",
    points: [
      "Develop and maintain web applications using PHP, Python, Django, MySQL, React, JavaScript, Bootstrap, Ajax and JSON.",
      "Design responsive websites and enterprise web applications.",
      "Build secure admin panels, authentication modules and role-based access.",
      "Optimise performance, security and SEO for production.",
      "Design and manage MySQL databases, including query optimisation.",
      "Work with designers, clients and team members to debug, test, deploy and maintain live applications.",
    ],
  },
  { when: "2023", title: "Master of Computer Applications (MCA)", org: "GVM Institute of Technology & Management (DCRUST University)", points: [] as string[] },
  { when: "2021", title: "Bachelor of Computer Applications (BCA)", org: "Hindu Girls College, MDU", points: [] as string[] },
];

export const certifications = [
  "Live software project training, CreativePath Techno Solution",
  "Digital Forensics, NPTEL",
  "Deep Learning workshop, NIT Kurukshetra",
  "HTML & CSS certification, LinkedIn Learning",
  "Java Developer training, NASSCOM FUEL",
  "Python training, ICT Academy",
  "Cloud Computing, Magic Bus Organization",
  "Data Analytics, ICT Academy",
  "Big Data training, BCITM",
  "Certified Python, Edfoal",
  "Certified Java, Great Learning",
];

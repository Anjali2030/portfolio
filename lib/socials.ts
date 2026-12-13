import { profile } from "@/lib/data";

type Social = {
  label: string; // shown as a tooltip and read by screen readers
  short: string; // the badge text shown in the header
  href: string;
};

// Paste your profile URLs below.
// Any entry with an empty href is hidden automatically, so nothing broken shows.
const all: Social[] = [
  { label: "GitHub", short: "GH", href: "https://github.com/Anjali2030" }, // e.g. https://github.com/your-username
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com/in/anjali-pawar-a547b4238/" },
  { label: "ORCID", short: "iD", href: "https://orcid.org/0009-0009-1898-286X" }, // e.g. https://orcid.org/0000-0000-0000-0000
  //{ label: "Google Scholar", short: "GS", href: "" }, // e.g. https://scholar.google.com/citations?user=XXXX
 // { label: "ResearchGate", short: "RG", href: "" }, // e.g. https://www.researchgate.net/profile/Your-Name
];

export const socials = all.filter((s) => s.href);

/*
 * Canonical site URL for OpenGraph/metadata. Primary live URL is the user
 * Pages root. Override with NEXT_PUBLIC_SITE_URL for a custom domain.
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anshpethani.github.io";

export const site = {
  name: "Ansh Pethani",
  monogram: "AP",
  role: "MS Computer Science, NC State University",
  tagline: "AI/ML research and full-stack engineering",
  description:
    "Ansh Pethani is a Master of Computer Science student at NC State University and a Research Associate at the iEXCEL Lab. He works on machine learning research and the software around it, from LLM and agentic tools and computer vision to performance engineering and full stack apps.",
  url: SITE_URL,
} as const;

export const navItems: { label: string; href: string }[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Publications", href: "#publications" },
  { label: "Contact", href: "#contact" },
];

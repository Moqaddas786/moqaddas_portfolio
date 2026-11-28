import type { NavItem } from "@/types/portfolio";

export const navItems: NavItem[] = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "About", href: "/about", sectionId: "about" },
  { label: "Projects", href: "/projects", sectionId: "projects" },
  { label: "Experience", href: "/experience", sectionId: "experience" },
  { label: "Skills", href: "/skills", sectionId: "skills" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
];

export const footerSecondaryLinks: NavItem[] = [
  { label: "Certifications", href: "/certifications" },
  { label: "Privacy Policy", href: "/privacy" },
];

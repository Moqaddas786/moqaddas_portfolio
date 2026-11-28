export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email" | "x" | "website";
  handle: string;
  isPlaceholder: boolean;
}

export interface PersonalInfo {
  name: string;
  monogram: string;
  role: string;
  heroHeading: string;
  heroSubheading: string;
  heroDescription: string;
  availabilityStatus: string;
  isOpenToWork: boolean;
  profileImage: string;
  location: string;
  locationIsPlaceholder: boolean;
  email: string;
  emailIsPlaceholder: boolean;
  resumePath: string;
  resumeDownloadName: string;
  resumeIsPlaceholder: boolean;
  about: {
    headline: string;
    paragraphs: string[];
    philosophyTitle: string;
    philosophyPoints: {
      title: string;
      description: string;
    }[];
  };
  socials: SocialLink[];
}

export interface SkillDomain {
  id: string;
  name: string;
  iconName:
    | "code"
    | "brain"
    | "sparkles"
    | "shield"
    | "cloud"
    | "layers";
  accent: "violet" | "cyan";
  badgeLabel: string;
  description: string;
  technologies: string[];
  focusAreas: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  status: "Completed" | "Currently Pursuing";
  institution: string;
  specialization: string;
  dates: string;
  isPlaceholderDetails: boolean;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialType: "Certificate" | "Achievement" | "Badge";
  imagePath: string;
  verificationUrl: string | null;
  isPlaceholder: boolean;
  notes: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

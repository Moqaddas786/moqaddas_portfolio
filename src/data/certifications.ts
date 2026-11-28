import type { CertificationItem } from "@/types/portfolio";

/**
 * Verified Certifications from Moqaddas_Akmal_Resume.pdf.
 */
export const certifications: CertificationItem[] = [
  {
    id: "guvi-100-days-c",
    title: "100 Days of C Programming",
    issuer: "HCL GUVI",
    issueDate: "Completed",
    credentialType: "Certificate",
    imagePath: "/images/certificates/certificate-placeholder.svg",
    verificationUrl: null,
    isPlaceholder: false,
    notes:
      "Completed structured C programming practice covering syntax, functions, loops, arrays, strings, and core problem-solving logic.",
  },
  {
    id: "guvi-computational-thinking",
    title: "Computational Thinking",
    issuer: "HCL GUVI",
    issueDate: "Completed",
    credentialType: "Certificate",
    imagePath: "/images/certificates/certificate-placeholder.svg",
    verificationUrl: null,
    isPlaceholder: false,
    notes:
      "Focused on breaking down problems systematically, algorithmic reasoning, and structured program design.",
  },
];

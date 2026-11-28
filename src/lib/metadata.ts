import type { Metadata } from "next";
import { personalInfo } from "@/data/personal";
import { getSiteUrl } from "@/lib/utils";

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
}

export function buildMetadata({
  title,
  description,
  path = "/",
}: BuildMetadataOptions = {}): Metadata {
  const siteUrl = getSiteUrl();
  const fullTitle = title
    ? `${title} | ${personalInfo.name}`
    : `${personalInfo.name} — ${personalInfo.role}`;
  const metaDescription =
    description ??
    `${personalInfo.name} is a B.Tech Computer Science and Engineering graduate (2026) from Galgotias University skilled in C, Python, and programming fundamentals, exploring Software Development, Machine Learning, Generative AI, Cybersecurity, and Cloud Computing.`;

  const canonicalUrl = `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title: fullTitle,
    description: metaDescription,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    keywords: [
      "Moqaddas Akmal",
      "Computer Science and Engineering",
      "Software Developer",
      "Galgotias University",
      "C Programming",
      "Python",
      "Machine Learning",
      "Generative AI",
      "Cybersecurity",
      "Cloud Computing",
      "Portfolio",
    ],
    authors: [{ name: personalInfo.name }],
    creator: personalInfo.name,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      title: fullTitle,
      description: metaDescription,
      siteName: `${personalInfo.name} Portfolio`,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

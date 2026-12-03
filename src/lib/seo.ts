import type { Metadata } from "next";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "./contact";
import { getSiteUrl } from "./site";

/** The one spelling used everywhere on the site. */
export const PERSON_NAME = "Priyanshu Chavda";

/**
 * Other spellings people search for. Never shown as a heading; they go into
 * structured data (alternateName) and metadata so search engines tie them to
 * the same person.
 */
export const ALT_NAMES = ["Priyansu Chavda", "Priyanshu", "Priyansu"];

export const JOB_TITLE = "Software Engineer — Mobile & Web";

export const SITE_KEYWORDS = [
  PERSON_NAME,
  "Priyansu Chavda",
  "Software Engineer",
  "Flutter Developer",
  "Django Developer",
  "React Developer",
  "Full Stack Developer",
  "Mobile App Developer",
  "Flutter Django developer for hire",
  "Remote Flutter developer India",
];

type PageMetaInput = {
  /** Short page name; the root layout template adds " | Priyanshu Chavda". */
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/work". */
  path: string;
};

/** Per-page metadata: own canonical URL and own share preview. */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${PERSON_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: PERSON_NAME,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/** schema.org graph: who this site is about and the site itself. */
export function siteJsonLd() {
  const url = getSiteUrl();
  const personId = `${url}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON_NAME,
        alternateName: ALT_NAMES,
        givenName: "Priyanshu",
        familyName: "Chavda",
        jobTitle: JOB_TITLE,
        description:
          "Software engineer for mobile & web with 2.5+ years shipping Flutter apps, Django REST APIs, React admin panels and AWS deployments.",
        url,
        image: `${url}/me.jpg`,
        email: `mailto:${CONTACT_EMAIL}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: "16Arena Labs" },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Silver Oak University" },
          { "@type": "EducationalOrganization", name: "Government Polytechnic, Ahmedabad" },
        ],
        knowsAbout: [
          "Flutter",
          "Dart",
          "Django",
          "Django REST Framework",
          "React",
          "Next.js",
          "PostgreSQL",
          "AWS",
          "Mobile app development",
          "Full-stack web development",
        ],
        sameAs: [GITHUB_URL, LINKEDIN_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: PERSON_NAME,
        alternateName: ALT_NAMES[0],
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}/#profile`,
        url,
        name: `${PERSON_NAME} — ${JOB_TITLE}`,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": `${url}/#website` },
      },
    ],
  };
}

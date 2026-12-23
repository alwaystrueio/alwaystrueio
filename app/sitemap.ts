import type { MetadataRoute } from "next";
import { CASE_STUDIES, caseStudyPath } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";
import { TERMS_DOCUMENTS, termsPath } from "@/lib/terms";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/hackathon`, priority: 0.9 },
    { url: `${SITE_URL}/hackathon/results`, priority: 0.9 },
    ...CASE_STUDIES.map((study) => ({
      url: `${SITE_URL}${caseStudyPath(study)}`,
      priority: 0.8,
    })),
    ...TERMS_DOCUMENTS.filter((doc) => doc.published).map((doc) => ({
      url: `${SITE_URL}${termsPath(doc)}`,
      priority: 0.3,
    })),
  ];
}

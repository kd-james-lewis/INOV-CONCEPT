import type { Metadata } from "next";
import { SITE } from "./constants";

interface PageMetadataOptions {
  title: string;
  description?: string;
  path?: string;
}

export function createPageMetadata({
  title,
  description = SITE.description,
  path = "",
}: PageMetadataOptions): Metadata {
  const url = `${SITE.url}${path}`;

  return {
    // The home page shares the root layout segment, so the title template does not apply there
    title: path === "/" ? { absolute: `${SITE.name} — ${SITE.tagline}` } : title,
    description,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

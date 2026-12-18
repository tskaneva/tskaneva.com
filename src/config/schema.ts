import { profileLinks, site } from "./site";
import type { Locale } from "../i18n";
import { alternateLocale, ui } from "../i18n";

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

const languageTags: Record<Locale, string> = { en: "en", bg: "bg" };

/** The single Person entity referenced (by @id) from every page's structured data. */
export function personSchema(locale: Locale, imageUrl: string) {
  const identity = ui[locale].identity;
  const otherIdentity = ui[alternateLocale(locale)].identity;
  return {
    "@type": "Person",
    "@id": personId,
    name: identity.brandName,
    alternateName: otherIdentity.brandName,
    honorificSuffix: "PhD",
    url: `${site.url}/`,
    image: imageUrl,
    email: `mailto:${site.email}`,
    jobTitle: identity.position,
    worksFor: {
      "@type": "CollegeOrUniversity",
      name: identity.institution,
      url: site.institutionUrl,
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: site.social.orcid.replace("https://orcid.org/", ""),
    },
    knowsAbout: ui[locale].seo.keywords.slice(1),
    sameAs: profileLinks.map((link) => link.href),
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/`,
    name: ui[locale].identity.brandName,
    inLanguage: languageTags[locale],
    publisher: { "@id": personId },
  };
}

interface PageSchemaOptions {
  locale: Locale;
  url: string;
  name: string;
  description: string;
  imageUrl: string;
  pageType?: "WebPage" | "ProfilePage" | "CollectionPage" | "ContactPage";
  extra?: Record<string, unknown>[];
}

/** Builds a JSON-LD @graph: the page, the website and the person. */
export function pageSchema({ locale, url, name, description, imageUrl, pageType = "WebPage", extra = [] }: PageSchemaOptions) {
  const page: Record<string, unknown> = {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: languageTags[locale],
    isPartOf: { "@id": websiteId },
  };
  if (pageType === "ProfilePage") page.mainEntity = { "@id": personId };
  else page.about = { "@id": personId };

  return {
    "@context": "https://schema.org",
    "@graph": [page, websiteSchema(locale), personSchema(locale, imageUrl), ...extra],
  };
}

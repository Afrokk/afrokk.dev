import Head from "next/head";

const SITE_URL = "https://afrokk.dev";

export const site = {
  url: SITE_URL,
  name: "afrokk.dev",
  title: "Afrokk Khan · Software Engineer",
  description:
    "Engineer at McGill, CTO at Seed Jamaica, founder of afrokk.studio. I take ideas from napkin sketch to production and run a 1.7M-sub tech channel on the side.",
  ogImage: {
    url: `${SITE_URL}/og-image.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Afrokk Khan: software engineer at McGill University, CTO at Seed Jamaica and founder of afrokk.studio",
  },
};

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Afrokk Khan",
  alternateName: ["Afrokk", "Afrasiyab Khan"],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/static/img/nav-me.jpg`,
  email: "mailto:hi@afrokk.dev",
  jobTitle: ["Software Engineer", "Chief Technology Officer"],
  description:
    "Software engineer at McGill University, CTO at Seed Jamaica and founder of afrokk.studio. Builds products end to end, from napkin sketch to production, and runs a 1.7M-subscriber tech YouTube channel.",
  worksFor: [
    {
      "@type": "CollegeOrUniversity",
      name: "McGill University",
      url: "https://www.mcgill.ca/",
    },
    {
      "@type": "Organization",
      name: "Seed Jamaica",
      url: "https://www.seedja.com/",
    },
    {
      "@type": "Organization",
      name: "afrokk.studio",
      url: "https://afrokk.studio/",
    },
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Windsor",
    url: "https://www.uwindsor.ca/",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montreal",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  knowsAbout: [
    "Full-stack development",
    "Infrastructure engineering",
    "Kubernetes",
    "Docker",
    "Python",
    "Next.js",
    "React",
    "PostgreSQL",
    "Fintech",
    "LLM applications",
    "Retrieval-augmented generation",
    "Scientific computing",
    "UI/UX design",
  ],
  sameAs: [
    "https://github.com/Afrokk",
    "https://www.linkedin.com/in/afrasiyab-k/",
    "https://orcid.org/0009-0004-4176-0062",
    "https://500px.com/p/Afrokk",
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: site.title,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: site.ogImage.url,
        width: site.ogImage.width,
        height: site.ogImage.height,
      },
    },
    person,
  ],
};

const SEO = ({
  title = site.title,
  description = site.description,
  path = "/",
}) => {
  const url = `${SITE_URL}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Afrokk Khan" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1"
      />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={site.ogImage.url} />
      <meta property="og:image:type" content={site.ogImage.type} />
      <meta property="og:image:width" content={String(site.ogImage.width)} />
      <meta property="og:image:height" content={String(site.ogImage.height)} />
      <meta property="og:image:alt" content={site.ogImage.alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={site.ogImage.url} />
      <meta name="twitter:image:alt" content={site.ogImage.alt} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
};

export default SEO;

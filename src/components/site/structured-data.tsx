import { publicEnvironment } from "@/lib/env";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "MAVARI Creative Studio",
    url: publicEnvironment.NEXT_PUBLIC_SITE_URL,
    description:
      "A husband-and-wife creative studio for brand identity, websites, creative marketing and automation.",
    founder: [
      { "@type": "Person", name: "Jayvee Basnillo" },
      { "@type": "Person", name: "Pamela Basnillo" },
    ],
    sameAs: ["https://www.instagram.com/jaiivii/", "https://www.instagram.com/pamsiepixie3o/"],
    knowsAbout: [
      "Website design",
      "Web development",
      "Brand identity",
      "Creative marketing",
      "Social media management",
      "Sanity CMS",
      "GoHighLevel automation",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll("<", "\\u003c") }}
    />
  );
}

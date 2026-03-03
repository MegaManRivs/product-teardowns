import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateMetadata(): Metadata {
  const ogTitle = "Product Teardowns — Deep-dive analyses of the best crypto products";
  const ogImage = `${SITE_URL}/og?appName=Product%20Teardowns&score=Research&tags=UX,Onboarding,Design,DeFi`;

  return {
    title: {
      absolute: ogTitle,
    },
    description: SITE_DESCRIPTION,
    openGraph: {
      title: ogTitle,
      description: SITE_DESCRIPTION,
      type: "website",
      siteName: SITE_NAME,
      url: SITE_URL,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: SITE_DESCRIPTION,
      images: [ogImage],
    },
  };
}

export default function HomePage() {
  return <HomePageClient />;
}

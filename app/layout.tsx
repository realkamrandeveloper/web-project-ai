import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rozanama.news"),
  title: {
    default: "Rozanama News | Independent journalism for a restless world",
    template: "%s | Rozanama News",
  },
  description: "Premium reporting across politics, technology, sports, world affairs, business, and culture.",
  openGraph: {
    title: "Rozanama News",
    description: "Independent journalism for a restless world.",
    url: "https://rozanama.news",
    siteName: "Rozanama News",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080b12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "Rozanama News",
    url: "https://rozanama.news",
  };

  return (
    <html lang="en" className="dark">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
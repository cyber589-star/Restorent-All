import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

const baseUrl = "https://bhoookrestaurant.com";

export const metadata: Metadata = {
  title: "Bhoook Restaurant | Taste That Ends Your Bhook",
  description:
    "Authentic Pakistani cuisine made with fresh ingredients. From sizzling BBQ to rich Karahi, every bite tells a story.",
  keywords: [
    "Bhoook",
    "Restaurant",
    "Pakistani Food",
    "BBQ",
    "Karahi",
    "Biryani",
    "Lahore Food",
  ],
  openGraph: {
    title: "Bhoook Restaurant | Taste That Ends Your Bhook",
    description:
      "Authentic Pakistani cuisine made with fresh ingredients. From sizzling BBQ to rich Karahi, every bite tells a story.",
    url: baseUrl,
    siteName: "Bhoook Restaurant",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhoook Restaurant | Taste That Ends Your Bhook",
    description:
      "Authentic Pakistani cuisine made with fresh ingredients.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Bhoook Restaurant",
              image: `${baseUrl}/images/hero.jpg`,
              url: baseUrl,
              telephone: "+923064895566",
              servesCuisine: "Pakistani",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Lahore",
                addressLocality: "Lahore",
                addressCountry: "PK",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                bestRating: "5",
                ratingCount: "150",
              },
              priceRange: "$$",
            }).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-black antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

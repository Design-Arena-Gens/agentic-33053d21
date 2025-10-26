import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DesignHub Studio - AI-Powered Web Design & Digital Marketing Agency",
  description: "We help startups and businesses build AI-driven websites and digital marketing campaigns that convert 3× faster. Based in Warangal, serving clients globally.",
  keywords: "AI web design agency, digital marketing agency Warangal, AI-powered marketing company India, ai website design india, responsive web design, brand design warangal",
  openGraph: {
    title: "DesignHub Studio - AI-Powered Web Design & Digital Marketing",
    description: "Transform your business with AI-powered web design and digital marketing solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "DesignHub Studio",
              "description": "AI-Powered Web Design & Digital Marketing Agency",
              "url": "https://agentic-33053d21.vercel.app",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Warangal",
                "addressCountry": "India"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "hello@designhubstudio.in",
                "contactType": "Customer Service"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}

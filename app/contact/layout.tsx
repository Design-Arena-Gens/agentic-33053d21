import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Web Design Agency Warangal | DesignHub Studio",
  description: "Contact our web design agency in Warangal for AI-powered digital marketing solutions. Get a free consultation and audit report.",
  keywords: "contact web design agency warangal, digital marketing contact, ai agency india",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

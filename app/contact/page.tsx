import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ContactSection } from "@/components/site/ContactSection";
import { ContactFaq } from "@/components/site/ContactFaq";
import { siteContent } from "@/content/placeholder";

export const metadata: Metadata = {
  title: "Contact",
  description: siteContent.contactPage.metaDescription,
};

export default function ContactPage() {
  const { contactPage } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow={contactPage.eyebrow}
        heading={contactPage.heading}
        subcopy={contactPage.subcopy}
        primaryCta={{ label: "Call us", href: `tel:${siteContent.brand.phone.replace(/\s/g, "")}` }}
        secondaryCta={{ label: "Email us", href: `mailto:${siteContent.brand.email}` }}
      />
      <ContactSection />
      <ContactFaq />
    </main>
  );
}

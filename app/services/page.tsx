import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ServicesChecklist } from "@/components/site/ServicesChecklist";
import { ServicesCatalogue } from "@/components/site/ServicesCatalogue";
import { TechPartners } from "@/components/site/TechPartners";
import { ServicesConsultation } from "@/components/site/ServicesConsultation";
import { siteContent } from "@/content/placeholder";

export const metadata: Metadata = {
  title: "Our Services",
  description: siteContent.servicesPage.metaDescription,
};

export default function ServicesPage() {
  const { servicesPage } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow={servicesPage.eyebrow}
        heading={servicesPage.heading}
        subcopy={servicesPage.subcopy}
        primaryCta={{ label: servicesPage.primaryCta, href: "/contact" }}
        secondaryCta={{ label: servicesPage.secondaryCta, href: "/services#all-services" }}
      />
      <ServicesChecklist />
      <ServicesCatalogue />
      <TechPartners />
      <ServicesConsultation />
    </main>
  );
}

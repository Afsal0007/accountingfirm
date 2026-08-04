import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { About } from "@/components/site/About";
import { AboutStory } from "@/components/site/AboutStory";
import { AboutValues } from "@/components/site/AboutValues";
import { WhyChoose } from "@/components/site/WhyChoose";
import { siteContent } from "@/content/placeholder";

export const metadata: Metadata = {
  title: "About Us",
  description: siteContent.aboutPage.subcopy,
};

export default function AboutPage() {
  const { aboutPage } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow={aboutPage.eyebrow}
        heading={aboutPage.heading}
        subcopy={aboutPage.subcopy}
        primaryCta={{ label: "Make an appointment", href: "/contact" }}
        secondaryCta={{ label: "Our services", href: "/services" }}
      />
      <About variant="page" />
      <AboutStory />
      <AboutValues />
      <WhyChoose />
    </main>
  );
}

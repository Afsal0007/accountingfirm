import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { partnerLogos } from "@/components/site/PartnerLogos";
import { siteContent } from "@/content/placeholder";

export function TechPartners() {
  const { servicesPage } = siteContent;

  return (
    <section id="partners" className="border-t border-border/60 py-20 lg:py-28">
      <ScrollAnimate className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          {servicesPage.partnersEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {servicesPage.partnersHeading}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{servicesPage.partnersBody}</p>
      </ScrollAnimate>

      <div className="mx-auto mt-14 grid w-full max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        {servicesPage.partners.map((partner, index) => {
          const Logo = partnerLogos[partner.name as keyof typeof partnerLogos];
          return (
            <ScrollAnimate key={partner.name} delay={index * 0.08} y={24}>
              <article className="group flex h-full flex-col justify-between rounded-[2rem] border border-border/60 bg-card p-6 shadow-soft transition-transform duration-300 ease-out hover:-translate-y-1.5 sm:p-8">
                <div className="w-full">
                  <div className="mb-6 flex h-16 w-full items-center justify-start select-none">
                    {Logo ? <Logo /> : null}
                  </div>
                  <h3 className="font-display text-lg font-semibold">{partner.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {partner.description}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-all hover:gap-2.5"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </ScrollAnimate>
          );
        })}
      </div>
    </section>
  );
}

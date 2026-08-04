import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Parallax } from "@/components/motion/Parallax";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { MotionLink } from "@/components/motion/MotionLink";
import { ServicesConsultation } from "@/components/site/ServicesConsultation";
import { siteContent } from "@/content/placeholder";

type Params = { slug: string };

export function generateStaticParams() {
  return siteContent.servicesPage.coreServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteContent.servicesPage.coreServices.find((item) => item.slug === slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { coreServices, checklist } = siteContent.servicesPage;
  const index = coreServices.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const service = coreServices[index];
  const prev = coreServices[(index - 1 + coreServices.length) % coreServices.length];
  const next = coreServices[(index + 1) % coreServices.length];
  const relatedChecklist = checklist.filter((item) =>
    item.toLowerCase().includes(service.title.split(" ")[0].toLowerCase()) ||
    service.title.toLowerCase().split(/\s|&/).some((word) => word.length > 3 && item.toLowerCase().includes(word.toLowerCase())),
  );

  return (
    <main>
      <PageHero
        eyebrow="Core Service"
        heading={service.title}
        subcopy={service.description}
        primaryCta={{ label: "Book Consultation", href: "/contact" }}
        secondaryCta={{ label: "All services", href: "/services" }}
      />

      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <ScrollAnimate>
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-soft">
              <Parallax offset={60} direction="up">
                <img
                  src={service.image}
                  alt={service.title}
                  width={1200}
                  height={900}
                  className="h-[320px] w-full scale-125 object-cover sm:h-[420px]"
                />
              </Parallax>
            </div>
          </ScrollAnimate>

          <ScrollAnimate delay={0.12}>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
              Service {String(index + 1).padStart(2, "0")} of {coreServices.length}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {service.title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {service.description}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              As ICAEW chartered accountants, Alpha Digi AI delivers this service with cloud-first
              tooling, clear communication, and proactive advice — so you stay compliant and
              confident as your organisation grows.
            </p>
            {(relatedChecklist.length > 0 ? relatedChecklist : checklist.slice(0, 3)).length > 0 ? (
              <ul className="mt-6 space-y-3">
                {(relatedChecklist.length > 0 ? relatedChecklist : checklist.slice(0, 3)).map(
                  (item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <MotionLink href="/contact">Enquire about this service</MotionLink>
              <MotionLink href="/services" variant="ghost">
                Back to services
              </MotionLink>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/30 py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <Link
            href={`/services/${prev.slug}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {prev.title}
          </Link>
          <Link
            href={`/services/${next.slug}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:ml-auto"
          >
            {next.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <ServicesConsultation />
    </main>
  );
}

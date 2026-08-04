import Link from "next/link";
import {
  Building2,
  Wallet,
  FileText,
  Receipt,
  ShieldCheck,
  Search,
  LineChart,
  HeartHandshake,
  Landmark,
  Globe2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

const iconMap: Record<string, LucideIcon> = {
  building: Building2,
  wallet: Wallet,
  file: FileText,
  receipt: Receipt,
  shield: ShieldCheck,
  search: Search,
  chart: LineChart,
  heart: HeartHandshake,
  landmark: Landmark,
  globe: Globe2,
};

export function ServicesCatalogue() {
  const { servicesPage } = siteContent;

  return (
    <section id="all-services" className="py-20 lg:py-28">
      <ScrollAnimate className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          {servicesPage.catalogueEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {servicesPage.catalogueHeading}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{servicesPage.catalogueBody}</p>
      </ScrollAnimate>

      <div className="mx-auto mt-14 grid w-full max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-12">
        {servicesPage.coreServices.map((service, index) => {
          const Icon = iconMap[service.icon] ?? Building2;
          return (
            <ScrollAnimate key={service.slug} delay={(index % 3) * 0.08} y={28}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-border/60 bg-card p-6 shadow-soft transition-transform duration-300 ease-out hover:-translate-y-1.5 sm:p-8">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-tight leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <Link
                  href={`/services/${service.slug}`}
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

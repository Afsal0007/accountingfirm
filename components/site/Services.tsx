import { MotionLink } from "@/components/motion/MotionLink";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { StaggerCards } from "@/components/motion/StaggerCards";
import { siteContent } from "@/content/placeholder";

export interface ServicesProps {
  showViewAll?: boolean;
}

export function Services({ showViewAll = false }: ServicesProps) {
  const { services } = siteContent;

  return (
    <section className="py-20">
      <ScrollAnimate className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{services.eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {services.heading}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{services.body}</p>
        {showViewAll ? (
          <div className="mt-6">
            <MotionLink href="/services" variant="outline" size="sm">
              View all services
            </MotionLink>
          </div>
        ) : null}
      </ScrollAnimate>

      <div className="mt-12">
        <StaggerCards items={services.items} />
      </div>
    </section>
  );
}

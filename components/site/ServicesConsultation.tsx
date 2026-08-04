import { MotionLink } from "@/components/motion/MotionLink";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function ServicesConsultation() {
  const { servicesPage, brand } = siteContent;

  return (
    <section id="consultation" className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
      <ScrollAnimate>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center shadow-soft sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-surface sm:text-4xl lg:text-5xl">
              {servicesPage.consultationHeading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-surface/70">
              {servicesPage.consultationBody}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <MotionLink href="/contact" size="lg">
                {servicesPage.consultationPrimary}
              </MotionLink>
              <a
                href={`tel:${brand.phone.replace(/\s/g, "")}`}
                className="inline-flex h-13 items-center justify-center rounded-full border border-white/20 px-8 text-base font-medium text-surface transition-colors hover:bg-white/10"
              >
                {servicesPage.consultationCall}
              </a>
            </div>
          </div>
        </div>
      </ScrollAnimate>
    </section>
  );
}

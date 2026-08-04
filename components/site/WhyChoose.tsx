import { Award, HeartHandshake, LineChart, type LucideIcon } from "lucide-react";
import { MotionLink } from "@/components/motion/MotionLink";
import { Parallax } from "@/components/motion/Parallax";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

const iconMap: Record<string, LucideIcon> = {
  chart: LineChart,
  award: Award,
  handshake: HeartHandshake,
};

export function WhyChoose() {
  const { whyChoose } = siteContent;

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12">
      <Parallax offset={28}>
        <ScrollAnimate>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 shadow-soft sm:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                {whyChoose.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-surface sm:text-4xl">
                {whyChoose.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-surface/70">{whyChoose.body}</p>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {whyChoose.features.map((feature, index) => {
                const Icon = iconMap[feature.icon];
                return (
                  <ScrollAnimate
                    key={feature.title}
                    delay={index * 0.15}
                    y={32}
                    className={index === 1 ? "md:mt-8" : index === 2 ? "md:mt-16" : undefined}
                  >
                    <Icon className="h-8 w-8 text-brand" strokeWidth={1.5} />
                    <h3 className="mt-4 font-display text-base font-semibold text-surface">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-surface/65">{feature.body}</p>
                  </ScrollAnimate>
                );
              })}
            </div>

            <ScrollAnimate delay={0.2} className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
              <MotionLink href="/contact">{whyChoose.cta}</MotionLink>
              <p className="text-sm text-surface/60">{whyChoose.ctaNote}</p>
            </ScrollAnimate>
          </div>
        </ScrollAnimate>
      </Parallax>
    </section>
  );
}

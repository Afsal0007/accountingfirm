import { MotionButton } from "@/components/motion/MotionButton";
import { Parallax } from "@/components/motion/Parallax";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <ScrollAnimate>
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-soft">
            <Parallax offset={30}>
              <img
                src="https://placehold.co/1200x900/1a1712/d4a94a?text=About+Image"
                alt={about.imageAlt}
                width={1200}
                height={900}
                loading="lazy"
                className="h-[320px] w-full scale-110 object-cover sm:h-[420px]"
              />
            </Parallax>
            <div className="pointer-events-none absolute bottom-5 left-5 rounded-3xl border border-white/20 bg-ink/70 px-5 py-3 backdrop-blur-md">
              <p className="font-display text-3xl font-semibold text-brand">{about.statNumber}</p>
              <p className="text-xs text-surface/70">{about.statLabel}</p>
            </div>
          </div>
        </ScrollAnimate>

        <ScrollAnimate delay={0.15}>
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{about.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {about.heading}
          </h2>
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="mt-4 text-sm leading-relaxed text-muted-foreground first:mt-5">
              {paragraph}
            </p>
          ))}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <MotionButton>{about.primaryCta}</MotionButton>
            <MotionButton variant="ghost">{about.secondaryCta}</MotionButton>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}

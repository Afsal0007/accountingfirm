import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

/** Extended story copy for the dedicated About page. */
export function AboutStory() {
  const { aboutPage } = siteContent;

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <ScrollAnimate y={28}>
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            {aboutPage.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {aboutPage.storyHeading}
          </h2>
        </ScrollAnimate>

        <div className="space-y-5">
          {aboutPage.storyParagraphs.map((paragraph, index) => (
            <ScrollAnimate key={index} delay={index * 0.1} y={24}>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{paragraph}</p>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
}

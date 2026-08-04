import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

/** Values / principles grid used on the About page. */
export function AboutValues() {
  const { aboutPage } = siteContent;

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12">
      <ScrollAnimate className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          {aboutPage.valuesEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {aboutPage.valuesHeading}
        </h2>
      </ScrollAnimate>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {aboutPage.values.map((value, index) => (
          <ScrollAnimate key={value.title} delay={index * 0.12} y={32}>
            <div className="h-full rounded-[2rem] border border-border/60 bg-card p-7 shadow-soft">
              <span className="font-display text-sm font-semibold text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
            </div>
          </ScrollAnimate>
        ))}
      </div>
    </section>
  );
}

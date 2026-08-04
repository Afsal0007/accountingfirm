import { Check } from "lucide-react";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function ServicesChecklist() {
  const { servicesPage } = siteContent;

  return (
    <section id="overview" className="border-y border-border/60 bg-secondary/40 py-16 lg:py-20">
      <div className="mx-auto w-full max-w-4xl px-6 lg:px-12">
        <ScrollAnimate>
          <div className="overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-soft">
            <div className="border-b border-border/60 p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-6 w-1.5 shrink-0 rounded-full bg-brand" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                    {servicesPage.checklistEyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {servicesPage.checklistHeading}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{servicesPage.checklistBody}</p>
                </div>
              </div>
            </div>

            <ul className="grid gap-4 p-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4 sm:p-8">
              {servicesPage.checklist.map((item, index) => (
                <ScrollAnimate key={item} delay={index * 0.04} y={16}>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={2.25} />
                    <span className="text-sm font-medium leading-relaxed text-foreground">{item}</span>
                  </li>
                </ScrollAnimate>
              ))}
            </ul>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}

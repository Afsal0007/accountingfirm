import { Clock3, Mail, Phone } from "lucide-react";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { ContactForm } from "@/components/site/ContactForm";
import { siteContent } from "@/content/placeholder";

export function ContactSection() {
  const { contactPage, brand } = siteContent;

  const cards = [
    {
      label: "Phone",
      value: brand.phone,
      href: `tel:${brand.phone.replace(/\s/g, "")}`,
      icon: Phone,
    },
    {
      label: "Email",
      value: brand.email,
      href: `mailto:${brand.email}`,
      icon: Mail,
    },
    {
      label: "Opening hours",
      value: brand.hours,
      href: undefined,
      icon: Clock3,
    },
  ] as const;

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollAnimate y={28}>
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {contactPage.infoHeading}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            {contactPage.infoBody}
          </p>

          <div className="mt-8 space-y-4">
            {cards.map((card) => {
              const Icon = card.icon;
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand text-brand-foreground">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wider text-muted-foreground uppercase">
                      {card.label}
                    </span>
                    <span className="mt-0.5 block font-semibold text-foreground">{card.value}</span>
                  </span>
                </>
              );

              return card.href ? (
                <a
                  key={card.label}
                  href={card.href}
                  className="flex items-center gap-4 rounded-[1.5rem] border border-border/60 bg-card p-4 shadow-soft transition-colors hover:border-brand/50"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={card.label}
                  className="flex items-center gap-4 rounded-[1.5rem] border border-border/60 bg-card p-4 shadow-soft"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </ScrollAnimate>

        <ScrollAnimate delay={0.1} y={28}>
          <ContactForm />
        </ScrollAnimate>
      </div>
    </section>
  );
}

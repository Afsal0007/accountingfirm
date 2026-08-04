import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { StaggerCards } from "@/components/motion/StaggerCards";

const services = [
  {
    id: "accountancy",
    label: "Chartered Accountancy",
    image: "/images/acc-accountancy.jpg",
    caption: "Annual accounts that tell your story",
  },
  {
    id: "tax",
    label: "Taxation Services",
    image: "/images/acc-tax.jpg",
    caption: "Minimise tax, stay compliant",
  },
  {
    id: "startup",
    label: "Business Start Up",
    image: "/images/acc-startup.jpg",
    caption: "The right structure from day one",
  },
  {
    id: "other",
    label: "Other Services",
    image: "/images/acc-other.jpg",
    caption: "Payroll, VAT & cloud bookkeeping",
  },
  {
    id: "advisory",
    label: "Business Advisory",
    image: "/images/acc-bridge.jpg",
    caption: "Personal & corporate tax planning",
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20">
      <ScrollAnimate className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">Our Services</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Everything you need to run <span className="text-brand">smarter finances</span>.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          From annual accounts and tax planning to payroll bureau, auto-enrolment, VAT, cloud
          bookkeeping and specialist work such as R&amp;D tax — we cover every stage of your
          financial year.
        </p>
      </ScrollAnimate>

      <div className="mt-12">
        <StaggerCards items={services} />
      </div>
    </section>
  );
}

import { MotionLink } from "@/components/motion/MotionLink";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function SiteFooter() {
  const { footer, brand, nav } = siteContent;

  return (
    <footer className="border-t border-border/60 bg-ink">
      <ScrollAnimate className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-surface">{footer.heading}</p>
            <p className="mt-2 max-w-md text-sm text-surface/60">{footer.body}</p>
            <div className="mt-5 flex flex-col gap-1 text-sm text-surface/70">
              <a href={`tel:${brand.phone}`} className="transition-colors hover:text-brand">
                {brand.phone}
              </a>
              <a href={`mailto:${brand.email}`} className="transition-colors hover:text-brand">
                {brand.email}
              </a>
              <span>{brand.hours}</span>
            </div>
          </div>
          <MotionLink href="/contact" size="lg">
            {footer.cta}
          </MotionLink>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-surface/50 transition-colors hover:text-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-surface/40">
            © {new Date().getFullYear()} {footer.legal}
          </p>
        </div>
      </ScrollAnimate>
    </footer>
  );
}

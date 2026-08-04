import { MotionButton } from "@/components/motion/MotionButton";
import { ScrollAnimate } from "@/components/motion/ScrollAnimate";
import { siteContent } from "@/content/placeholder";

export function SiteFooter() {
  const { footer } = siteContent;

  return (
    <footer id="contact" className="border-t border-border/60 bg-ink">
      <ScrollAnimate className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-surface">{footer.heading}</p>
            <p className="mt-2 max-w-md text-sm text-surface/60">{footer.body}</p>
          </div>
          <MotionButton size="lg">{footer.cta}</MotionButton>
        </div>
        <p className="mt-12 text-xs text-surface/40">
          © {new Date().getFullYear()} {footer.legal}
        </p>
      </ScrollAnimate>
    </footer>
  );
}

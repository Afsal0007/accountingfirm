"use client";

import { type FormEvent, useState } from "react";
import { MotionButton } from "@/components/motion/MotionButton";
import { siteContent } from "@/content/placeholder";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition-shadow focus:border-brand focus:ring-2 focus:ring-brand/25";

export function ContactForm() {
  const { form } = siteContent.contactPage;
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Frontend only for now — Resend / API wiring comes later.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[2rem] border border-border/60 bg-card p-8 shadow-soft sm:p-10">
        <p className="font-display text-2xl font-semibold tracking-tight">{form.successTitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{form.successBody}</p>
        <MotionButton className="mt-6" type="button" onClick={() => setSubmitted(false)}>
          Send another message
        </MotionButton>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-[2rem] border border-border/60 bg-card p-6 shadow-soft sm:p-8"
      noValidate={false}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium">{form.nameLabel}</span>
          <input required name="name" autoComplete="name" placeholder={form.namePlaceholder} className={fieldClass} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">{form.emailLabel}</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder={form.emailPlaceholder}
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium">{form.phoneLabel}</span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder={form.phonePlaceholder}
          className={fieldClass}
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium">{form.messageLabel}</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder={form.messagePlaceholder}
          className={cn(fieldClass, "resize-y min-h-[140px]")}
        />
      </label>

      <MotionButton type="submit" size="lg" className="w-full sm:w-auto">
        {form.submit}
      </MotionButton>
    </form>
  );
}

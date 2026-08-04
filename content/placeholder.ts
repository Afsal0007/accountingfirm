/**
 * All site copy lives here for now as neutral placeholders.
 * Swap these values for the real client's content — no component
 * files need to change. Later, this can be replaced by a fetch
 * from Supabase once the admin panel is wired up.
 */
export const siteContent = {
  brand: {
    name: "[Business Name]",
    phone: "[Phone Number]",
    email: "[email@business.com]",
    hours: "[Mon – Fri, 9AM – 5PM]",
  },
  nav: [
    { label: "Home", href: "#top" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Based in [City], we are a [industry] practice built for [audience].",
    headingPrefix: "[Headline Word]",
    headingMid: "for",
    headingSuffix: "[Audience Segment]",
    subcopy: "Welcome to [Business Name] — [one-line value proposition].",
    primaryCta: "See Our Services",
    secondaryCta: "Contact Us",
    badgeYears: "[XX] Years of expertise",
    badgeCredential: "[Credential / Membership]",
    imageAlt: "[Hero image description]",
  },
  about: {
    eyebrow: "We are [Business Name]",
    heading: "A [company description] led by [founder credential].",
    paragraphs: [
      "[Paragraph 1 — background, experience, who the business serves.]",
      "[Paragraph 2 — the mission statement / emotional hook.]",
    ],
    primaryCta: "More about us",
    secondaryCta: "Make an appointment",
    statNumber: "[XX]",
    statLabel: "Years of expertise",
    imageAlt: "[About image description]",
  },
  services: {
    eyebrow: "Our Services",
    heading: "Everything you need for [desired outcome].",
    body: "[One paragraph summarizing the range of services offered.]",
    items: [
      {
        id: "s1",
        label: "[Service 1]",
        caption: "[Short benefit]",
        image: "https://placehold.co/900x1200/2a2620/d4a94a?text=Service+1",
      },
      {
        id: "s2",
        label: "[Service 2]",
        caption: "[Short benefit]",
        image: "https://placehold.co/900x1200/2a2620/d4a94a?text=Service+2",
      },
      {
        id: "s3",
        label: "[Service 3]",
        caption: "[Short benefit]",
        image: "https://placehold.co/900x1200/2a2620/d4a94a?text=Service+3",
      },
      {
        id: "s4",
        label: "[Service 4]",
        caption: "[Short benefit]",
        image: "https://placehold.co/900x1200/2a2620/d4a94a?text=Service+4",
      },
      {
        id: "s5",
        label: "[Service 5]",
        caption: "[Short benefit]",
        image: "https://placehold.co/900x1200/2a2620/d4a94a?text=Service+5",
      },
    ],
  },
  whyChoose: {
    eyebrow: "What Makes Us Different?",
    heading: "Expertise you can trust, [differentiator] you'll love.",
    body: "[One paragraph about the client relationship philosophy.]",
    features: [
      { icon: "chart", title: "[Feature 1 Title]", body: "[Feature 1 description.]" },
      { icon: "award", title: "[Feature 2 Title]", body: "[Feature 2 description.]" },
      { icon: "handshake", title: "[Feature 3 Title]", body: "[Feature 3 description.]" },
    ],
    cta: "Speak to our team today",
    ctaNote: "Call us now on [Phone Number] — [Hours].",
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "What our clients say.",
    items: [
      { id: "t1", quote: "[Testimonial quote 1.]", name: "[Client Name]" },
      { id: "t2", quote: "[Testimonial quote 2.]", name: "[Client Name]", role: "[Role / Company]" },
      { id: "t3", quote: "[Testimonial quote 3.]", name: "[Client Name]", role: "[Role / Company]" },
    ],
    note: "[Membership / credential trust line.]",
    cta: "Get a free consultation",
  },
  footer: {
    heading: "Looking to [desired outcome]?",
    body: "Get a free consultation today. Call [Phone Number] or email [email@business.com] — [Hours].",
    cta: "Contact Us",
    legal: "[Business Name]. [Credential line].",
  },
};

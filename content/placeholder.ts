/**
 * Site copy sourced from https://alpha-digi-sparkle.vercel.app/
 * Later this can be replaced by a fetch from Supabase once the admin panel is wired up.
 */
export const siteContent = {
  brand: {
    name: "Alpha Digi AI Accountants",
    phone: "020 3916 5680",
    email: "info@adaaccountants.uk",
    hours: "Mon – Fri, 9AM – 5PM",
  },
  nav: [
    { label: "Home", href: "/#top" },
    { label: "Services", href: "/#services" },
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    eyebrow:
      "Based in London, we are a chartered accountancy practice built for individuals and business owners.",
    headingPrefix: "Chartered Accountants",
    headingMid: "for",
    headingSuffix: "Individuals and Business Owners.",
    subcopy:
      "Welcome to Alpha Digi AI Accountants — combining chartered expertise with AI-driven insight so you can make smarter financial decisions every day.",
    primaryCta: "See Our Services",
    secondaryCta: "Contact Us",
    badgeYears: "12 Years of expertise",
    badgeCredential: "ICAEW Chartered Accountants",
    imageAlt: "London city skyline at sunset",
  },
  about: {
    eyebrow: "We are Alpha Digi AI",
    heading:
      "New firm with 12 years of Big 4 experience — ICAEW member handling listed, non-listed and charity clients.",
    paragraphs: [
      "Looking for a reliable, forward-thinking accountant? As experienced chartered accountants, we've proudly started supporting new businesses, new charity trusts and individuals to deal with ongoing changes. Whether you're launching a new venture or managing an established company, our expert team is here to guide you every step of the way.",
      "We take pride in building strong relationships with every client. By truly understanding your business and goals, we offer tailored support and proactive advice that helps you succeed. It's not just about numbers — it's about knowing your business inside out and helping it grow.",
    ],
    primaryCta: "More about us",
    secondaryCta: "Make an appointment",
    statNumber: "12",
    statLabel: "Years of expertise",
    imageAlt: "Tower Bridge over the Thames at dusk",
  },
  aboutPage: {
    eyebrow: "About Us",
    heading: "Chartered expertise, AI-driven insight, lasting client partnerships.",
    subcopy:
      "Learn who we are, how we work, and why individuals and business owners choose Alpha Digi AI Accountants.",
    storyHeading: "Our story",
    storyParagraphs: [
      "Alpha Digi AI is a new firm built on 12 years of Big 4 experience. As ICAEW members, we bring deep technical knowledge across listed, non-listed and charity clients.",
      "Looking for a reliable, forward-thinking accountant? We've proudly started supporting new businesses, new charity trusts and individuals to deal with ongoing changes — whether you're launching a venture or running an established company.",
      "We take pride in building strong relationships with every client. By truly understanding your business and goals, we offer tailored support and proactive advice that helps you succeed. It's not just about numbers — it's about knowing your business inside out and helping it grow.",
    ],
    valuesEyebrow: "What Makes Us Different?",
    valuesHeading: "Expertise you can trust, technology you'll love.",
    values: [
      {
        title: "Bringing The Numbers To Life",
        body: "Every annual account tells a story of your business. We explain your business journey and help you plan the next steps to achieve your goals.",
      },
      {
        title: "Expertise",
        body: "Decades of experience, knowledge and expertise across the UK — a trusted chartered accountancy firm you can rely on.",
      },
      {
        title: "Personable Service",
        body: "Friendly, dedicated advisors who take the time to know your business — nurturing client relationships is at the heart of how we work.",
      },
    ],
  },
  services: {
    eyebrow: "Our Services",
    heading: "Everything you need to run smarter finances.",
    body: "From annual accounts to tax, startups and specialist advisory — practical chartered support for every stage of your financial life.",
    items: [
      {
        id: "s1",
        label: "Chartered Accountancy",
        caption: "Annual accounts that tell your story",
        image: "/images/service-1.png",
        href: "/services",
      },
      {
        id: "s2",
        label: "Taxation Services",
        caption: "Minimise tax, maximise clarity",
        image: "/images/service-2.png",
        href: "/services/tax-returns",
      },
      {
        id: "s3",
        label: "Business Start Up",
        caption: "Structure, advice and tax efficiency",
        image: "/images/service-3.png",
        href: "/services/listed-non-listed-companies",
      },
      {
        id: "s4",
        label: "Other Services",
        caption: "Payroll, VAT, advisory and more",
        image: "/images/service-4.png",
        href: "/services",
      },
    ],
  },
  servicesPage: {
    eyebrow: "Our Services",
    heading: "Digital-First Cloud Accounting & Bookkeeping",
    subcopy:
      "We help businesses, charities and individuals simplify accounting through cloud-based bookkeeping, taxation, payroll, governance and advisory services.",
    primaryCta: "Get in Touch",
    secondaryCta: "Explore 10 Core Services",
    metaDescription:
      "Digital-first cloud accounting, bookkeeping, taxation, payroll, and corporate governance for businesses, charities, and individuals in the UK.",
    checklistEyebrow: "Key Checklist",
    checklistHeading: "Digital-First Cloud Accounting & Bookkeeping",
    checklistBody:
      "Cloud accounting and bookkeeping services designed for businesses, charities, trusts and individuals.",
    checklist: [
      "Listed and Non-Listed Company: Setup, Accounting & Governance",
      "Payroll & Payments",
      "Tax Return for Company and Individual",
      "VAT Return Filing",
      "Corporate Secretarial and Governance",
      "Non-Statutory Audit",
      "Management Accounts",
      "Independent Examination of Charity Accounts",
      "Trust / Charity Account: Setup, Accounting and Governance",
      "Outsourcing Accounts and Bookkeeping to India",
    ],
    catalogueEyebrow: "Our Service Catalogue",
    catalogueHeading: "Comprehensive Cloud Accounting Services",
    catalogueBody:
      "We leverage modern technology, certified ICAEW accountants, and cloud intelligence to provide robust, reliable, and compliant accounting operations for you.",
    coreServices: [
      {
        slug: "listed-non-listed-companies",
        title: "Listed & Non-Listed Companies",
        description:
          "Company formation, bookkeeping, accounting, compliance and governance services.",
        icon: "building",
        image: "/images/service-1.png",
      },
      {
        slug: "payroll-payments",
        title: "Payroll & Payments",
        description:
          "Payroll processing, employee payments, pension management and payroll compliance.",
        icon: "wallet",
        image: "/images/service-2.png",
      },
      {
        slug: "tax-returns",
        title: "Tax Returns",
        description: "Preparation and submission of company and personal tax returns.",
        icon: "file",
        image: "/images/service-3.png",
      },
      {
        slug: "vat-return-filing",
        title: "VAT Return Filing",
        description: "Preparation, review and submission of VAT returns with full compliance.",
        icon: "receipt",
        image: "/images/service-4.png",
      },
      {
        slug: "corporate-secretarial-governance",
        title: "Corporate Secretarial & Governance",
        description:
          "Companies House filings, statutory records, governance and compliance support.",
        icon: "shield",
        image: "/images/service-1.png",
      },
      {
        slug: "non-statutory-audit",
        title: "Non-Statutory Audit",
        description:
          "Independent financial review and reporting for organizations requiring non-statutory audits.",
        icon: "search",
        image: "/images/service-2.png",
      },
      {
        slug: "management-accounts",
        title: "Management Accounts",
        description:
          "Monthly and quarterly financial reporting to support informed business decisions.",
        icon: "chart",
        image: "/images/service-3.png",
      },
      {
        slug: "independent-examination-charity-accounts",
        title: "Independent Examination of Charity Accounts",
        description:
          "Professional examination and reporting of charity accounts in line with regulations.",
        icon: "heart",
        image: "/images/service-4.png",
      },
      {
        slug: "trust-charity-accounting",
        title: "Trust & Charity Accounting",
        description:
          "Accounting, bookkeeping and governance support for trusts and charitable organizations.",
        icon: "landmark",
        image: "/images/service-1.png",
      },
      {
        slug: "outsourcing-accounts-bookkeeping-india",
        title: "Outsourcing Accounts & Bookkeeping to India",
        description:
          "Secure, cloud-based accounting outsourcing that reduces costs while maintaining quality and compliance.",
        icon: "globe",
        image: "/images/service-2.png",
      },
    ],
    partnersEyebrow: "Integrations",
    partnersHeading: "Accounting Technology Partners",
    partnersBody:
      "We work with trusted cloud accounting and compliance platforms to deliver secure, efficient, and digital-first accounting services for businesses, charities, and individuals.",
    partners: [
      {
        name: "Xero",
        description:
          "Cloud accounting software that simplifies bookkeeping, invoicing, bank reconciliation, reporting, and financial management.",
      },
      {
        name: "SmartSearch",
        description:
          "Digital identity verification, AML compliance, and Know Your Customer (KYC) solutions for secure client onboarding.",
      },
      {
        name: "AccountsIQ",
        description:
          "Advanced cloud financial management software providing automation, reporting, consolidation, and business insights.",
      },
      {
        name: "Sage",
        description:
          "Business accounting, payroll, and financial management software designed for growing businesses.",
      },
    ],
    consultationHeading: "Make the Smart Financial Leap Today",
    consultationBody:
      "Let's discuss how our cloud accounting and customized AI-assisted workflows can save you time, reduce your tax bill, and streamline business management.",
    consultationPrimary: "Book Consultation",
    consultationCall: "Call 020 3916 5680",
  },
  whyChoose: {
    eyebrow: "What Makes Us Different?",
    heading: "Expertise you can trust, technology you'll love.",
    body: "Friendly, dedicated advisors who combine chartered expertise with modern tools — so you get clarity, confidence and a partner who knows your business.",
    features: [
      {
        icon: "chart",
        title: "Bringing The Numbers To Life",
        body: "Every annual account tells a story of your business. We explain your business journey and help you plan the next steps to achieve your goals.",
      },
      {
        icon: "award",
        title: "Expertise",
        body: "Decades of experience, knowledge and expertise across the UK — a well-established, trusted chartered accountancy firm you can rely on.",
      },
      {
        icon: "handshake",
        title: "Personable Service",
        body: "Friendly, dedicated advisors who take the time to know your business — nurturing client relationships is at the heart of how we work.",
      },
    ],
    cta: "Speak to our team today",
    ctaNote: "Call us now on 020 3916 5680 — Mon – Fri, 9AM – 5PM.",
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "What our clients say.",
    items: [
      {
        id: "t1",
        quote:
          "The team are brilliant. So welcoming and helpful, and they really took the time to understand what I needed. Everything was explained clearly.",
        name: "Louise N.",
      },
      {
        id: "t2",
        quote:
          "Their knowledge around arts and construction based industries has been an asset — along with brilliant tax and VAT advice.",
        name: "Antonia S.",
        role: "Artist, Curator and Facilitator",
      },
      {
        id: "t3",
        quote:
          "A safe pair of hands for all my statutory needs. Professional with a personal touch that makes them a pleasure to deal with.",
        name: "Phillip R.",
        role: "Databoss Ltd",
      },
    ],
    note: "We are ICAEW members which means we have access to world-leading information resources, technical guidance, advisory services and local member networks.",
    cta: "Get a free consultation",
  },
  footer: {
    heading: "Are you looking to help your business grow?",
    body: "Get a free consultation today. Call 020 3916 5680 or email info@adaaccountants.uk — Mon – Fri, 9AM – 5PM.",
    cta: "Contact Us",
    legal: "Alpha Digi AI Accountants. ICAEW Chartered Accountants.",
  },
  contactPage: {
    eyebrow: "Contact",
    heading: "Any questions? Let's talk.",
    subcopy:
      "We're ICAEW members with access to world-leading resources, technical guidance and advisory services to help your business grow.",
    metaDescription:
      "Get in touch with Alpha Digi AI Accountants. Call 020 3916 5680 or send us a message — we typically respond within one working day.",
    infoHeading: "Get in touch",
    infoBody:
      "Prefer to talk? Call us during office hours or drop us an email — we'll come back to you within one working day.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      phoneLabel: "Phone",
      phonePlaceholder: "Optional",
      messageLabel: "How can we help?",
      messagePlaceholder: "Tell us about your business.",
      submit: "Send message",
      successTitle: "Message ready",
      successBody:
        "Thanks for getting in touch. Backend submission will be wired next — for now, please call or email us directly.",
    },
    faqsEyebrow: "FAQs",
    faqsHeading: "Frequently asked questions.",
    faqs: [
      {
        q: "How frequently should I meet with my accountant?",
        a: "We recommend meeting quarterly for general reviews and at least annually for tax planning and financial reporting. This can vary based on your specific requirements as a business owner.",
      },
      {
        q: "What accounting services do you offer?",
        a: "A comprehensive range including tax preparation, bookkeeping, payroll, financial planning, audit & assurance, VAT management and business advisory — all enhanced with AI-driven analysis.",
      },
      {
        q: "Can you help me with tax planning and compliance?",
        a: "Absolutely. Our experts specialise in tax planning, filing and ensuring compliance with all relevant regulations to optimise your tax position.",
      },
      {
        q: "How can I switch from another provider?",
        a: "Switching is straightforward. Contact us and we'll guide you through the whole process, liaising directly with your previous accountant for a seamless transition.",
      },
    ],
  },
};

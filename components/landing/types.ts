export type HeroMetric = {
  label: string;
  value: string;
};

export type ProgramIdentityItem = {
  label: string;
  value: string;
};

export type ModuleItem = {
  title: string;
  body: string;
};

export type TestimonialItem = {
  quote: string;
  author: string;
};

export type ProgramPageContent = {
  slug: "ux-101" | "ux-201";
  level: string;
  title: string;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  heroMetrics: HeroMetric[];
  heroQuote: TestimonialItem;
  identity: ProgramIdentityItem[];
  fitFor: string[];
  notFor: string[];
  learnings: ModuleItem[];
  outcomes: string[];
  outcomeSummary: {
    stat: string;
    label: string;
    body: string;
  }[];
  testimonials: TestimonialItem[];
  cta: {
    title: string;
    body: string;
    schedule: string;
    price: string;
    location: string;
    note: string;
    buttonLabel: string;
    buttonHref: string;
  };
};

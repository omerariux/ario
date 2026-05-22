import Link from "next/link";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramHeroProps = {
  content: ProgramPageContent;
};

export function ProgramHero({ content }: ProgramHeroProps) {
  return (
    <section className="hero">
      <div className="hero__frame">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__headline">
              <span className="eyebrow">{content.level}</span>
              <h1>{content.title}</h1>
              <p>{content.subtitle}</p>
            </div>
            <div className="hero__actions">
              <Link className="button button--primary" href={content.primaryCta.href}>
                {content.primaryCta.label}
              </Link>
              <Link className="button button--secondary" href={content.secondaryCta.href}>
                {content.secondaryCta.label}
              </Link>
            </div>
          </div>

          <aside className="hero__panel" aria-label={`${content.level} özet paneli`}>
            <div className="hero__metric">
              {content.heroMetrics.map((metric) => (
                <div className="hero__metric-card" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
              ))}
            </div>

            <blockquote className="hero__quote">
              {content.heroQuote.quote}
              <strong>{content.heroQuote.author}</strong>
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramCtaProps = {
  content: ProgramPageContent;
};

export function ProgramCta({ content }: ProgramCtaProps) {
  return (
    <section className="section" id="cta">
      <div className="container">
        <div className="cta-grid">
          <article className="cta-card cta-card--accent">
            <h3>{content.cta.title}</h3>
            <p>{content.cta.body}</p>
            <div className="hero__actions">
              <Link className="button button--secondary" href={content.cta.buttonHref}>
                {content.cta.buttonLabel}
              </Link>
            </div>
          </article>

          <article className="cta-card">
            <span className="card__eyebrow">Kayıt detayları</span>
            <div className="cta-meta">
              <div>
                <strong>Tarih / Saat</strong>
                <p className="meta-copy">{content.cta.schedule}</p>
              </div>
              <div>
                <strong>Ücret</strong>
                <p className="meta-copy">{content.cta.price}</p>
              </div>
              <div>
                <strong>Konum</strong>
                <p className="meta-copy">{content.cta.location}</p>
              </div>
            </div>
            <div className="divider" />
            <p className="meta-copy">{content.cta.note}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

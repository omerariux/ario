import { SectionHeading } from "@/components/landing/section-heading";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramOutcomesProps = {
  content: ProgramPageContent;
};

export function ProgramOutcomes({ content }: ProgramOutcomesProps) {
  return (
    <section className="section" id="ne-kazanirsin">
      <div className="container">
        <SectionHeading
          eyebrow="Çıkış"
          title="Program sonunda ne kazanırsın?"
          description="Kazanımlar, genel vaatler olarak değil, eğitim bittiğinde gerçekten yapabilir halde olman beklenen çıktılar olarak yazıldı."
        />
        <div className="outcome-grid">
          <article className="stack-card">
            <h3>Programı tamamlayan biri şunları yapabilir</h3>
            <ul className="bullet-list">
              {content.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </article>

          <div className="stack-list">
            {content.outcomeSummary.map((item) => (
              <article className="stat-card" key={item.label}>
                <strong>{item.stat}</strong>
                <h3>{item.label}</h3>
                <p className="body-copy">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

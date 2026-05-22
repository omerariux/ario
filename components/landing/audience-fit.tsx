import { SectionHeading } from "@/components/landing/section-heading";
import { ProgramPageContent } from "@/components/landing/types";

type AudienceFitProps = {
  content: ProgramPageContent;
};

export function AudienceFit({ content }: AudienceFitProps) {
  return (
    <section className="section" id="kime-gore">
      <div className="container">
        <SectionHeading
          eyebrow="Uyum"
          title="Kime göre, kime göre değil?"
          description="İki yönde de netlik veriyoruz; doğru kişiyi içeri almak, yanlış beklentiyi başta elemek kadar önemli."
        />
        <div className="audience-grid">
          <article className="list-card">
            <h3>Bu program senin için doğruysa</h3>
            <ul className="bullet-list">
              {content.fitFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="list-card">
            <h3>Şu durumda daha uygun olmayabilir</h3>
            <ul className="bullet-list">
              {content.notFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

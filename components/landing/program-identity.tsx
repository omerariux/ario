import { SectionHeading } from "@/components/landing/section-heading";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramIdentityProps = {
  content: ProgramPageContent;
};

export function ProgramIdentity({ content }: ProgramIdentityProps) {
  return (
    <section className="section" id="program-kimlik">
      <div className="container">
        <SectionHeading
          eyebrow="Program kimliği"
          title="Karar vermeni kolaylaştıran net çerçeve"
          description="Süre, format, grup dinamiği ve vaka yapısı ilk bakışta okunabilir olsun diye sade bir bilgi bloğunda toplandı."
        />
        <div className="identity-grid">
          {content.identity.map((item) => (
            <article className="card" key={item.label}>
              <span className="card__eyebrow">{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

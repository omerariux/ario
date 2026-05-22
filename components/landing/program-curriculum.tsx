import { SectionHeading } from "@/components/landing/section-heading";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramCurriculumProps = {
  content: ProgramPageContent;
};

export function ProgramCurriculum({ content }: ProgramCurriculumProps) {
  return (
    <section className="section" id="ne-ogrenirsin">
      <div className="container">
        <SectionHeading
          eyebrow="İçerik"
          title="Programda ne öğrenirsin?"
          description="Her oturum tek bir zihinsel kas üzerine kurulu; isim ezberlemek yerine okuma, yorumlama ve karar dili geliştiren bir akış var."
        />
        <div className="module-list">
          {content.learnings.map((module, index) => (
            <article className="module-card" key={module.title}>
              <span className="module-card__index">Oturum {index + 1}</span>
              <h3>{module.title}</h3>
              <p>{module.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

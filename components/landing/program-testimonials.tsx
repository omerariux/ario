import { SectionHeading } from "@/components/landing/section-heading";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramTestimonialsProps = {
  content: ProgramPageContent;
};

export function ProgramTestimonials({ content }: ProgramTestimonialsProps) {
  return (
    <section className="section" id="referanslar">
      <div className="container">
        <SectionHeading
          eyebrow="Referans"
          title="Guven olusturan sosyal kanit alani"
          description="Bu ilk surumde, testimonial sistemi baglanana kadar yapinin ve gorunurlugun nasil calisacagini gosteren placeholder kartlar kullaniyoruz."
        />
        <div className="testimonial-grid">
          {content.testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.author}>
              <h3>Katilimci notu</h3>
              <blockquote>{testimonial.quote}</blockquote>
              <footer>{testimonial.author}</footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

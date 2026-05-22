import type { ReactNode } from "react";
import { AudienceFit } from "@/components/landing/audience-fit";
import { ProgramCta } from "@/components/landing/program-cta";
import { ProgramCurriculum } from "@/components/landing/program-curriculum";
import { ProgramHero } from "@/components/landing/program-hero";
import { ProgramIdentity } from "@/components/landing/program-identity";
import { ProgramOutcomes } from "@/components/landing/program-outcomes";
import { ProgramTestimonials } from "@/components/landing/program-testimonials";
import { SiteHeader } from "@/components/landing/site-header";
import { ProgramPageContent } from "@/components/landing/types";

type ProgramPageProps = {
  content: ProgramPageContent;
  extraSection?: ReactNode;
};

export function ProgramPage({ content, extraSection }: ProgramPageProps) {
  return (
    <main className={`page page--${content.slug}`}>
      <div className="container">
        <SiteHeader />
      </div>
      <ProgramHero content={content} />
      <ProgramIdentity content={content} />
      {extraSection}
      <AudienceFit content={content} />
      <ProgramCurriculum content={content} />
      <ProgramOutcomes content={content} />
      <ProgramTestimonials content={content} />
      <ProgramCta content={content} />
    </main>
  );
}

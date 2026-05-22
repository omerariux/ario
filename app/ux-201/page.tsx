import { ProgramPage } from "@/components/landing/program-page";
import { UX201EligibilityFilter } from "@/components/landing/ux201-eligibility-filter";
import { ux201Content } from "@/lib/program-content";

export default function UX201Page() {
  return <ProgramPage content={ux201Content} extraSection={<UX201EligibilityFilter />} />;
}

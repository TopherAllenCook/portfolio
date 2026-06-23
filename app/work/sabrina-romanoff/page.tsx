import CaseLayout from "@/components/CaseLayout";
import RomanoffPitchBody from "@/components/RomanoffPitchBody";
import { works } from "@/lib/works";

const SLUG = "sabrina-romanoff";

export async function generateMetadata() {
  const work = works.find((w) => w.slug === SLUG);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default function SabrinaRomanoffCaseStudy() {
  return (
    <CaseLayout slug={SLUG} showImage={false}>
      <RomanoffPitchBody />
    </CaseLayout>
  );
}

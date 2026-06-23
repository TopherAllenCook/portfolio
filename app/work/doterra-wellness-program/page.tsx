import CaseLayout from "@/components/CaseLayout";
import WellnessKitCaseBody from "@/components/WellnessKitCaseBody";
import { works } from "@/lib/works";

const SLUG = "doterra-wellness-program";

export async function generateMetadata() {
  const work = works.find((w) => w.slug === SLUG);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default function WellnessKitCaseStudy() {
  return (
    <CaseLayout
      slug={SLUG}
      imageAlt="doTERRA Wellness Program customer research"
    >
      <WellnessKitCaseBody />
    </CaseLayout>
  );
}

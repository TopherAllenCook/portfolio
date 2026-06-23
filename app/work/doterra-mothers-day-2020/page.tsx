import CaseLayout from "@/components/CaseLayout";
import MothersDayCaseBody from "@/components/MothersDayCaseBody";
import { works } from "@/lib/works";

const SLUG = "doterra-mothers-day-2020";

export async function generateMetadata() {
  const work = works.find((w) => w.slug === SLUG);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default function MothersDayCaseStudy() {
  return (
    <CaseLayout
      slug={SLUG}
      imageAlt="doTERRA Precious Florals Mother's Day 2020 campaign"
    >
      <MothersDayCaseBody />
    </CaseLayout>
  );
}

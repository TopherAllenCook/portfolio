import CaseLayout from "@/components/CaseLayout";
import NexusPitchBody from "@/components/NexusPitchBody";
import { works } from "@/lib/works";

const SLUG = "nexus-marketing-engineer";

export async function generateMetadata() {
  const work = works.find((w) => w.slug === SLUG);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default function NexusMarketingEngineerCaseStudy() {
  return (
    <CaseLayout slug={SLUG} showImage={false}>
      <NexusPitchBody />
    </CaseLayout>
  );
}

import CaseLayout from "@/components/CaseLayout";
import JackCarrCaseBody from "@/components/JackCarrCaseBody";
import { works } from "@/lib/works";

const SLUG = "jack-carr-official";

export async function generateMetadata() {
  const work = works.find((w) => w.slug === SLUG);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default function JackCarrCaseStudy() {
  return (
    <CaseLayout slug={SLUG} imageAlt="officialjackcarr.com, rebuilt">
      <JackCarrCaseBody />
    </CaseLayout>
  );
}

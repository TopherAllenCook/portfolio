import CaseLayout from "@/components/CaseLayout";
import AmaviCaseBody from "@/components/AmaviCaseBody";
import { works } from "@/lib/works";

const SLUG = "amavi";

export async function generateMetadata() {
  const work = works.find((w) => w.slug === SLUG);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default function AmaviCaseStudy() {
  return (
    <CaseLayout
      slug={SLUG}
      imageAlt="Amāvī — men's essential-oil fragrance concept for doTERRA"
    >
      <AmaviCaseBody />
    </CaseLayout>
  );
}

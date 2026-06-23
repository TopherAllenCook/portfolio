import CaseLayout from "@/components/CaseLayout";
import { works } from "@/lib/works";

// Exclude slugs that have their own dedicated page directory (static segments
// take precedence over this catch-all dynamic route).
const DEDICATED_PAGES = new Set([
  "nexus-marketing-engineer",
  "sabrina-romanoff",
  "amavi",
  "doterra-wellness-program",
  "doterra-mothers-day-2020",
  "jack-carr-official",
]);

export function generateStaticParams() {
  return works
    .filter((w) => !DEDICATED_PAGES.has(w.slug))
    .map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.client} · Chris Cook`,
    description: work.headline,
  };
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseLayout slug={slug} />;
}

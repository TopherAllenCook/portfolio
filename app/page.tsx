import ClipNav from "@/components/clipzy/ClipNav";
import ClipHero from "@/components/clipzy/ClipHero";
import ClipProcess from "@/components/clipzy/ClipProcess";
import ClipWorks from "@/components/clipzy/ClipWorks";
import ClipStory from "@/components/clipzy/ClipStory";
import ClipServices from "@/components/clipzy/ClipServices";
import ClipResults from "@/components/clipzy/ClipResults";
import ClipEngagement from "@/components/clipzy/ClipEngagement";
import ClipFaq from "@/components/clipzy/ClipFaq";
import ClipCta from "@/components/clipzy/ClipCta";
import ClipFooter from "@/components/clipzy/ClipFooter";

export default function Home() {
  return (
    <div className="clipzy">
      <ClipNav />
      <main>
        <ClipHero />
        <ClipProcess />
        <ClipWorks />
        <ClipStory />
        <ClipServices />
        <ClipResults />
        <ClipEngagement />
        <ClipFaq />
        <ClipCta />
      </main>
      <ClipFooter />
    </div>
  );
}

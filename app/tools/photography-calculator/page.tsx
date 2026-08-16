import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhotographyCalculator from "@/components/PhotographyCalculator";

export const metadata: Metadata = {
  title: "Wedding Photography Business Calculator",
  description:
    "Model revenue, associate costs, overhead, and profit for a wedding photography studio — and compare LLC default taxation against an S-corp election.",
  // A private planning tool, not portfolio work. Keep it out of search results.
  robots: { index: false, follow: false },
};

export default function PhotographyCalculatorPage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <div className="pt-32 md:pt-40 pb-24 md:pb-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="bracket mb-4">Internal tool</p>
            <h1 className="font-display text-4xl md:text-6xl tracking-tight leading-[1.02] max-w-4xl">
              Wedding photography business calculator
            </h1>
            <p className="mt-5 text-[color:var(--ink-2)] max-w-2xl">
              Model the studio with associate shooters: what each package actually contributes, what overhead
              eats, and what you keep after tax as an LLC versus with an S-corp election. Every number is an
              input — change anything and the whole model re-runs.
            </p>

            <div className="mt-12">
              <PhotographyCalculator />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

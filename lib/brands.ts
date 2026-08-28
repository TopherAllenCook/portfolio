// Brand configs powering BrainExplorer + LiveDemo + the pitch case studies.
// Add a new client by appending one config object here.
// Add a new automation by appending a Workflow to the brand's workflows array.

export type BrandFile = {
  slug: string;
  title: string;
  tagline: string;
  emoji: string;
};

export type WorkflowFieldType = "text" | "textarea" | "select" | "number";

export type WorkflowField = {
  name: string;
  label: string;
  type: WorkflowFieldType;
  placeholder?: string;
  defaultValue?: string;
  options?: { value: string; label: string }[];
};

export type WorkflowPreset = {
  label: string;
  values: Record<string, string>;
};

// "renderer" tells the LiveDemo component which result-rendering component
// to use for the response from this workflow.
export type RendererKind =
  | "tbf_four_surfaces"
  | "tbf_full_stack"
  | "press_quotes"
  | "aeo_page"
  | "sample_triage"
  | "blog_splinter";

export type Workflow = {
  id: string;
  label: string;
  /** The display name of the underlying n8n workflow (surfaced in the demo metadata). */
  n8nName: string;
  badge: string;
  description: string;
  webhook: string;
  expectedSeconds: number;
  inputFields: WorkflowField[];
  presets: WorkflowPreset[];
  renderer: RendererKind;
};

export type Brand = {
  slug: string;
  client: string;
  shortName: string;
  accent: string;
  category: string;
  brainBase: string;
  brainFiles: BrandFile[];
  workflows: Workflow[];
};

const N8N = "https://financiallyfitphotographe.app.n8n.cloud/webhook";

export const BRANDS: Brand[] = [
  {
    slug: "tbf",
    client: "Nexus Agriscience / Terpene Belt Farms",
    shortName: "Terpene Belt Farms",
    accent: "#4F7A3C",
    category: "B2B / cannabis terpene supplier",
    brainBase: "/brain",
    brainFiles: [
      { slug: "voice-manual", title: "voice-manual.md", tagline: "9-axis stylometric profile. The system prompt for every agent.", emoji: "🎙️" },
      { slug: "brand-canon", title: "brand-canon.md", tagline: "Verbatim one-liners and trademarked phrasings.", emoji: "📜" },
      { slug: "product-catalog", title: "product-catalog.md", tagline: "Every SKU by aroma family. Real names, real numbers.", emoji: "📦" },
      { slug: "formulator-personas", title: "formulator-personas.md", tagline: "Four B2B reader profiles with vocabulary keys.", emoji: "👥" },
      { slug: "seo-keywords", title: "seo-keywords.md", tagline: "Keyword universe + on-page schema requirements.", emoji: "🔍" },
      { slug: "aeo-questions", title: "aeo-questions.md", tagline: "20 questions formulators ask AI engines.", emoji: "💬" },
      { slug: "geo-snippets", title: "geo-snippets.md", tagline: "Quote-ready definitions, comparisons, statistics.", emoji: "✂️" },
      { slug: "harvest-vintages", title: "harvest-vintages.md", tagline: "Vintage timeline 2003-2025 with operational facts.", emoji: "🌱" },
      { slug: "research-corpus", title: "research-corpus.md", tagline: "The peer-reviewed citation backbone.", emoji: "📚" },
      { slug: "automation-stack", title: "automation-stack.md", tagline: "Live workflows + the queued roadmap.", emoji: "⚙️" },
    ],
    workflows: [
      {
        id: "tbf_four_surfaces",
        n8nName: "Nexus Agriscience — TBF: Content Repurposer",
        label: "Content Repurposer",
        badge: "Social drop · ~30s",
        description: "Single topic in, four polished social surfaces out (Instagram, LinkedIn, cold email, blog opener). The simplest demonstration of voice-manual-driven generation.",
        webhook: `${N8N}/tbf-content-demo`,
        expectedSeconds: 30,
        renderer: "tbf_four_surfaces",
        inputFields: [
          { name: "topic", label: "Topic", type: "textarea", placeholder: "News event, vintage update, technical hook..." },
        ],
        presets: [
          { label: "UCLA research grant", values: { topic: "Nexus Agriscience selected for UCLA-led, California state-funded cannabis research grant. TBF terpene oils will be the input dataset." } },
          { label: "Pine-129 vintage release", values: { topic: "TBF just released the 2025 Pine-129 vintage at 8.2% caryophyllene by GC-MS, the highest concentration recorded for this cultivar." } },
          { label: "Vape thermal stability", values: { topic: "New internal GC-MS data shows TBF Gas-707 holds flavor integrity at 230°C, where most monoterpene-dominant blends drop off above 180°C." } },
        ],
      },
      {
        id: "tbf_full_stack",
        n8nName: "Nexus Agriscience — TBF: Full Content Stack",
        label: "Full Content Stack",
        badge: "Social + SEO + AEO + GEO · ~60s",
        description: "The flagship workflow. Topic + audience in, full multi-surface content stack out: 6 social surfaces plus a complete SEO bundle, AEO Q&A pack with FAQPage schema, and 3 GEO quote-ready snippets.",
        webhook: `${N8N}/tbf-content-stack`,
        expectedSeconds: 60,
        renderer: "tbf_full_stack",
        inputFields: [
          { name: "topic", label: "Topic", type: "textarea", placeholder: "News event, harvest update, technical claim..." },
          {
            name: "audience",
            label: "Audience",
            type: "select",
            defaultValue: "vape",
            options: [
              { value: "vape", label: "Vape R&D" },
              { value: "beverage", label: "Beverage formulator" },
              { value: "edible", label: "Edible formulator" },
              { value: "distributor", label: "Distributor / procurement" },
            ],
          },
        ],
        presets: [
          { label: "UCLA research grant", values: { topic: "Nexus Agriscience selected for UCLA-led, California state-funded cannabis research grant. TBF terpene oils will be the input dataset.", audience: "vape" } },
          { label: "Pine-129 vintage release", values: { topic: "TBF just released the 2025 Pine-129 vintage at 8.2% caryophyllene by GC-MS, the highest concentration recorded for this cultivar.", audience: "vape" } },
          { label: "Beverage solubility", values: { topic: "New emulsification protocol allows TBF Citrus-78 to dose at 0.03% in carbonated beverages without phase separation across the 90-day shelf life.", audience: "beverage" } },
        ],
      },
      {
        id: "tbf_sample_pack_triage",
        n8nName: "Nexus Agriscience — TBF: Sample-Pack Triage",
        label: "Sample-Pack Triage Agent",
        badge: "Inbound lead → classified + personalized · ~25s",
        description: "Every sample-pack request is a pipeline event. This workflow takes the prospect's company info, classifies them into the right formulator category, scores fit, picks the right sample pack, and drafts a personalized technical follow-up email in TBF voice.",
        webhook: `${N8N}/tbf-sample-pack-triage`,
        expectedSeconds: 25,
        renderer: "sample_triage",
        inputFields: [
          { name: "company_name", label: "Company name", type: "text", placeholder: "e.g. Stiiizy" },
          { name: "website", label: "Website (domain)", type: "text", placeholder: "e.g. stiiizy.com" },
          { name: "product_description", label: "Product line / description", type: "textarea", placeholder: "What they make, who they sell to, scale..." },
          { name: "requester_title", label: "Requester title", type: "text", placeholder: "e.g. Director of R&D" },
        ],
        presets: [
          { label: "Premium vape (Stiiizy)", values: { company_name: "Stiiizy", website: "stiiizy.com", product_description: "Premium 510-thread vape cartridges and proprietary battery system; mass-market cannabis brand active across California and Nevada", requester_title: "Director of Product Innovation" } },
          { label: "RTD beverage startup", values: { company_name: "Cann", website: "drinkcann.com", product_description: "Low-dose, CBD + THC sparkling social tonics. RTD beverages, currently in-market in California and select states.", requester_title: "Beverage Formulation Lead" } },
          { label: "Solventless extractor", values: { company_name: "710 Labs", website: "710labs.com", product_description: "Solventless concentrate brand. Live rosin badder, hash, and infused pre-rolls. Premium positioning.", requester_title: "Head of R&D" } },
        ],
      },
      {
        id: "tbf_blog_splinter",
        n8nName: "Nexus Agriscience — TBF: Blog Splinter",
        label: "Blog Splinter",
        badge: "1 blog → 14+ on-brand assets · ~75s",
        description: "Paste a TBF long-form blog. The agent splinters it into a multi-platform pack: 3 LinkedIn carousels (slide-by-slide), 2 X threads (hook + follow tweets), 5 IG captions, 3 pull-quote tweets, and a cold-email pitch. All in TBF voice.",
        webhook: `${N8N}/tbf-blog-splinter`,
        expectedSeconds: 75,
        renderer: "blog_splinter",
        inputFields: [
          { name: "title", label: "Blog title", type: "text", placeholder: "Long-form blog headline" },
          { name: "content", label: "Blog content (paste body or excerpt)", type: "textarea", placeholder: "Paste the blog content here..." },
        ],
        presets: [
          {
            label: "Caryophyllene concentration blog",
            values: {
              title: "Why Caryophyllene Concentration Is the Metric Your Sesquiterpene Supplier Has Been Avoiding",
              content: "The conventional wisdom in terpene formulation holds that a complex profile is automatically a better profile. More compounds, the thinking goes, means a richer entourage effect and a more defensible product story. That assumption deserves scrutiny, because complexity without concentration data is just noise on a GC-MS readout. Caryophyllene is the clearest counterexample. As a bicyclic sesquiterpene with a 15-carbon backbone, it occupies a chemically distinct tier from the linalools and myrcenes that dominate most commodity blends. Its molecular architecture resists oxidative degradation at elevated temperatures, it survives the viscosity and flash-point demands of distillate-carrier systems, and its concentration, measured in precise percentage points, is a direct predictor of how a profile will perform after 90 days of accelerated aging. The 2025 Pine-129 vintage from our fields in The California Terpene Belt registers 8.2% caryophyllene on GC×GC analysis, a number that reflects both cultivar genetics and the environmental specificity of the season.",
            },
          },
          {
            label: "Terpene vintage primer",
            values: {
              title: "Seasonal Terpene Vintage Reports: How Harvest Month Changes Profile Chemistry",
              content: "In cannabis terpene production, timing is everything. Environmental variables like temperature, light intensity, and humidity during late flowering significantly impact terpene biosynthesis. Early-season harvests favor monoterpenes (limonene, terpinolene) producing light, citrusy profiles ideal for vapes and beverages. Mid-season hits the optimal balance with the highest total terpene content. Late-season produces sesquiterpene-rich extracts (caryophyllene, humulene) with deeper, spicier characteristics suited for premium concentrates. These natural vintages, similar to wine, create both formulation challenges (consistency) and brand opportunities (limited-edition vintage releases). Our year-on-year GC×GC data on the same cultivars shows seasonal myrcene variation of up to 18%, requiring blending protocols for year-round consistency.",
            },
          },
        ],
      },
    ],
  },
];

export function getBrand(slug: string): Brand {
  const b = BRANDS.find((x) => x.slug === slug);
  if (!b) throw new Error(`Unknown brand: ${slug}`);
  return b;
}

export function getWorkflow(brandSlug: string, workflowId: string): Workflow {
  const brand = getBrand(brandSlug);
  const w = brand.workflows.find((x) => x.id === workflowId);
  if (!w) throw new Error(`Unknown workflow: ${workflowId} on brand ${brandSlug}`);
  return w;
}

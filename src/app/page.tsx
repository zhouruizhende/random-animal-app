import type { Metadata } from "next";

import { AnimalGenerator } from "@/components/animal-generator";
import { CategoryShowcase } from "@/components/category-showcase";
import { FAQSection, faqSchemaData } from "@/components/faq-section";
import { SeoContent } from "@/components/seo-content";
import { SiteHeader } from "@/components/site-header";
import { ToolStrip } from "@/components/tool-strip";
import { animals } from "@/data/animals";

export const metadata: Metadata = {
  title: "Random Animal Generator - Generate Random Animals with Pictures",
  description:
    "Use this free random animal generator to discover random animals with pictures, facts, categories, and fun ideas for drawing, games, classrooms, and learning.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqSchemaData,
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Random Animal Generator",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <SiteHeader />
      <main className="px-4 pb-16 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <AnimalGenerator animals={animals} />
          <ToolStrip />
          <CategoryShowcase />
          <SeoContent />
          <FAQSection />
          <footer className="rounded-[28px] border-[3px] border-border bg-white px-6 py-8 shadow-soft">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h2 className="font-[var(--font-fredoka)] text-2xl text-primary-dark">Random Animal Generator</h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-muted">
                  A playful random tool homepage designed to expand into more generators without losing focus on the main animal discovery experience.
                </p>
              </div>
              <div className="grid gap-3 text-sm font-bold text-primary-dark">
                <a href="#generator" className="transition-colors duration-200 hover:text-primary">Random Animal Generator</a>
                <a href="#tool-strip" className="transition-colors duration-200 hover:text-primary">Random Animal Wheel</a>
                <a href="#tool-strip" className="transition-colors duration-200 hover:text-primary">Random Animal Drawing Prompt</a>
                <a href="#tool-strip" className="transition-colors duration-200 hover:text-primary">Random Pet Generator</a>
                <a href="#tool-strip" className="transition-colors duration-200 hover:text-primary">Random Sea Animal Generator</a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}

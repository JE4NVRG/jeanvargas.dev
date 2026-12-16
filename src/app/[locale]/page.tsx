import { Hero } from "@/components/sections/hero";
import { MilestoneBench } from "@/components/sections/milestone-bench";
import { Showcase } from "@/components/sections/showcase";
import { McpProducts } from "@/components/sections/mcp-products";
import { ProjectUniverse } from "@/components/sections/project-universe";
import { Partners } from "@/components/sections/partners";
import { Services } from "@/components/sections/services";
import { Pricing } from "@/components/sections/pricing";
import { Process } from "@/components/sections/process";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import type { Locale } from "@/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: Locale = locale === "pt" ? "pt" : "en";

  return (
    <main>
      <Hero />
      <MilestoneBench />
      <Showcase />
      <McpProducts locale={resolvedLocale} />
      <ProjectUniverse />
      <Partners />
      <Services />
      <Pricing />
      <Process />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}

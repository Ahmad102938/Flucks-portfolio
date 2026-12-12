import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { PROCESS } from "@/constants/guides";
import { SERVICE_PAGES } from "@/constants/service-pages";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { CardGrid, FaqSection, LinkRows, PageOpening, ProseSection, StepsBand } from "@/components/services/page-sections";

const PATH = "/process";

export const metadata: Metadata = pageMetadata({
    title: PROCESS.metaTitle,
    description: PROCESS.metaDescription,
    path: PATH,
});

const TRAIL = [
    { name: "Home", path: "/" },
    { name: "Process", path: PATH },
];

export default function ProcessPage() {
    return (
        <main className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30">
            <JsonLd data={[faqSchema(PROCESS.faqs), breadcrumbSchema(TRAIL)]} />
            <SiteHeader />

            <div className="pt-32 pb-12">
                <PageOpening trail={TRAIL} eyebrow={PROCESS.eyebrow} headline={PROCESS.headline} intro={PROCESS.intro} />
                <StepsBand heading="Four stages, every project" steps={PROCESS.steps} />
                <CardGrid
                    heading="What you can count on"
                    aside="The habits behind every project, whatever we're building."
                    items={PROCESS.principles}
                />
                <ProseSection heading={PROCESS.overview.heading} paragraphs={PROCESS.overview.paragraphs} />
                <FaqSection faqs={PROCESS.faqs} />
                <LinkRows
                    label="Our services"
                    links={SERVICE_PAGES.map((page) => ({ href: `/services/${page.slug}`, name: page.name }))}
                />
                <ServicesCTA />
            </div>

            <SiteFooter />
        </main>
    );
}

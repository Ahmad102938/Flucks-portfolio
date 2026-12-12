import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { MVP_COST } from "@/constants/guides";
import { MVP_COST_NOTE, MVP_COST_TIERS } from "@/content/owner-data";
import { getServicePage } from "@/constants/service-pages";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { Reveal, StaggerItem, StaggerList } from "@/components/services/service-motion";
import { CardGrid, FaqSection, LinkRows, PageOpening, ProseSection, StepsBand } from "@/components/services/page-sections";

const PATH = "/mvp-development-cost";

export const metadata: Metadata = pageMetadata({
    title: MVP_COST.metaTitle,
    description: MVP_COST.metaDescription,
    path: PATH,
});

const TRAIL = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "MVP Development", path: "/services/mvp-development" },
    { name: "Cost guide", path: PATH },
];

/** Price bands from content/owner-data.ts; renders nothing until the owner adds real numbers */
const PriceBands = () => {
    if (MVP_COST_TIERS.length === 0) return null;
    return (
        <section className="container mx-auto px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
            <Reveal className="mb-12 md:mb-16">
                <h2 className="font-serif text-4xl leading-tight md:text-6xl">Typical budgets</h2>
            </Reveal>
            <StaggerList className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
                {MVP_COST_TIERS.map((tier) => (
                    <StaggerItem key={tier.name} className="flex flex-col gap-4 bg-black p-8 md:p-10">
                        <h3 className="font-serif text-2xl text-white md:text-3xl">{tier.name}</h3>
                        <p className="leading-relaxed text-zinc-400">{tier.description}</p>
                        <p className="mt-2 text-3xl font-light text-white">{tier.price}</p>
                        <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">{tier.timeline}</p>
                        <ul className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-5">
                            {tier.includes.map((item) => (
                                <li key={item} className="flex gap-3 text-zinc-300">
                                    <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-white/30" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </StaggerItem>
                ))}
            </StaggerList>
            {MVP_COST_NOTE && <p className="mt-6 text-sm text-zinc-500">{MVP_COST_NOTE}</p>}
        </section>
    );
};

export default function MvpCostPage() {
    const related = ["mvp-development", "web-development", "mobile-app-development", "ai-automation"]
        .map(getServicePage)
        .filter((page) => page !== null);

    return (
        <main className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30">
            <JsonLd data={[faqSchema(MVP_COST.faqs), breadcrumbSchema(TRAIL)]} />
            <SiteHeader />

            <div className="pt-32 pb-12">
                <PageOpening trail={TRAIL} aside="Guide" eyebrow={MVP_COST.eyebrow} headline={MVP_COST.headline} intro={MVP_COST.intro} />
                <CardGrid
                    heading="What drives the cost"
                    aside="Six decisions set the price of an MVP. Get these right and the budget follows."
                    items={MVP_COST.drivers}
                />
                <PriceBands />
                <StepsBand heading="How we estimate" steps={MVP_COST.estimateSteps} />
                <ProseSection heading={MVP_COST.overview.heading} paragraphs={MVP_COST.overview.paragraphs} />
                <FaqSection faqs={MVP_COST.faqs} />
                <LinkRows
                    label="Related services"
                    links={related.map((page) => ({ href: `/services/${page.slug}`, name: page.name }))}
                />
                <ServicesCTA />
            </div>

            <SiteFooter />
        </main>
    );
}

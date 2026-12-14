import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/structured-data";
import { getWorks } from "@/lib/works";
import { ALL_SERVICE_PAGES, SERVICE_PAGES, getServicePage, relatedServicePages } from "@/constants/service-pages";
import { isIndexable } from "@/constants/projects";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { Reveal, StaggerItem, StaggerList } from "@/components/services/service-motion";
import {
    CardGrid,
    FaqSection,
    LinkRows,
    PageOpening,
    ProseSection,
    StepsBand,
    pad,
} from "@/components/services/page-sections";

// Related case studies come from Cloudinary, refreshed hourly like /works
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
    return ALL_SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const page = getServicePage((await params).slug);
    if (!page) return {};
    return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/services/${page.slug}` });
}

export default async function ServiceLandingPage({ params }: { params: Promise<{ slug: string }> }) {
    const page = getServicePage((await params).slug);
    if (!page) notFound();

    const index = SERVICE_PAGES.indexOf(page);
    const parent = page.parent ? getServicePage(page.parent) : null;
    const works = await getWorks();
    const related = page.relatedProjects
        .map((slug) => works.find((work) => work.slug === slug))
        .filter((work): work is NonNullable<typeof work> => !!work && isIndexable(work.slug));
    const otherServices = relatedServicePages(page);
    const path = `/services/${page.slug}`;

    return (
        <main className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30">
            <JsonLd
                data={[
                    serviceSchema(page),
                    faqSchema(page.faqs),
                    breadcrumbSchema([
                        { name: "Home", path: "/" },
                        { name: "Services", path: "/services" },
                        ...(parent ? [{ name: parent.name, path: `/services/${parent.slug}` }] : []),
                        { name: page.name, path },
                    ]),
                ]}
            />
            <SiteHeader />

            <div className="pt-32 pb-12">
                {/* 1. Opening */}
                <PageOpening
                    trail={[
                        { name: "Home", path: "/" },
                        { name: "Services", path: "/services" },
                        ...(parent ? [{ name: parent.name, path: `/services/${parent.slug}` }] : []),
                        { name: page.name, path },
                    ]}
                    aside={
                        parent ? (
                            "Specialist service"
                        ) : (
                            <>
                                Service <span className="text-white">{pad(index + 1)}</span>
                                <span className="text-zinc-700"> / {pad(SERVICE_PAGES.length)}</span>
                            </>
                        )
                    }
                    eyebrow={page.name}
                    headline={page.headline}
                    intro={page.intro}
                />

                {/* 2. What we do */}
                <CardGrid
                    heading="What we do"
                    aside="One team of designers and engineers, from first idea to long-term support."
                    items={page.offerings}
                />

                {/* 3. How we work */}
                <StepsBand heading="How we work" steps={page.process} tools={page.stack} />

                {/* 4. Proof: related case studies */}
                {related.length > 0 && (
                    <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
                        <Reveal className="mb-12 flex items-end justify-between gap-6 md:mb-16">
                            <h2 className="font-serif text-4xl leading-tight md:text-6xl">Selected work</h2>
                            <Link href="/works" className="whitespace-nowrap text-sm text-zinc-400 transition-colors hover:text-white">
                                All case studies →
                            </Link>
                        </Reveal>
                        <StaggerList className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {related.map((work) => (
                                <StaggerItem key={work.slug}>
                                    <Link href={`/works/${work.slug}`} data-cursor="View" className="group block">
                                        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-zinc-900 ring-1 ring-white/10 transition-[box-shadow] duration-500 group-hover:ring-white/25">
                                            <Image
                                                src={work.image}
                                                alt={`${work.title}: ${work.category} by Flucks`}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="mt-5 flex items-start justify-between gap-4 px-1">
                                            <div>
                                                <h3 className="text-xl font-medium text-white">{work.title}</h3>
                                                <p className="mt-1 text-sm text-zinc-500">{work.category}</p>
                                            </div>
                                            <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
                                        </div>
                                    </Link>
                                </StaggerItem>
                            ))}
                        </StaggerList>
                    </section>
                )}

                {/* 5. The longer story behind the service, laid out like the FAQ section below */}
                <ProseSection heading={page.overview.heading} paragraphs={page.overview.paragraphs} />

                {/* 6. Questions people ask (also marked up as FAQ data for search engines) */}
                <FaqSection faqs={page.faqs} />

                {/* 7. Related services */}
                <LinkRows
                    label="Related services"
                    links={otherServices.map((other) => ({ href: `/services/${other.slug}`, name: other.name }))}
                />

                <ServicesCTA bookCall />
            </div>

            <SiteFooter />
        </main>
    );
}

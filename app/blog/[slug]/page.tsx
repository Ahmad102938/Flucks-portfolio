import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/structured-data";
import { formatDate, getPost, getPosts, readingMinutes } from "@/content/blog";
import { getServicePage } from "@/constants/service-pages";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { LegalToc } from "@/components/legal-toc";
import { RichText } from "@/components/blog/rich-text";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { Reveal } from "@/components/services/service-motion";
import { LinkRows, PageOpening } from "@/components/services/page-sections";

export const dynamicParams = false;

export function generateStaticParams() {
    return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const post = getPost((await params).slug);
    if (!post) return {};
    const meta = pageMetadata({ title: post.metaTitle, description: post.metaDescription, path: `/blog/${post.slug}` });
    return {
        ...meta,
        openGraph: { ...meta.openGraph, type: "article", publishedTime: post.publishedAt, modifiedTime: post.updatedAt },
        ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const post = getPost((await params).slug);
    if (!post) notFound();

    const path = `/blog/${post.slug}`;
    const trail = [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path },
    ];
    const related = post.relatedServices.map(getServicePage).filter((page) => page !== null);

    return (
        <main className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30">
            <JsonLd
                data={[
                    blogPostingSchema({
                        title: post.title,
                        description: post.metaDescription,
                        path,
                        publishedAt: post.publishedAt,
                        updatedAt: post.updatedAt,
                    }),
                    breadcrumbSchema(trail),
                ]}
            />
            <SiteHeader />

            <div className="pt-32 pb-12">
                <PageOpening
                    trail={trail}
                    aside={post.draft ? <span className="text-amber-400/80">Draft preview</span> : `${readingMinutes(post)} min read`}
                    eyebrow={post.category}
                    headline={post.title}
                    intro={post.excerpt}
                    actions={
                        <p className="text-sm text-zinc-500">
                            Published
                            <time dateTime={post.publishedAt} className="mt-1 block text-zinc-300">
                                {formatDate(post.publishedAt)}
                            </time>
                        </p>
                    }
                />

                {/* Body: the legal pages' reading layout, with a contents list that follows along */}
                <section className="container mx-auto px-4 py-16 sm:px-6 md:py-24 lg:px-8">
                    <div className="grid gap-12 md:grid-cols-[240px_1fr] lg:gap-24">
                        <aside className="hidden md:block">
                            <div className="sticky top-32">
                                <LegalToc items={post.sections.map(({ id, heading }) => ({ id, heading }))} />
                            </div>
                        </aside>

                        <article className="flex flex-col">
                            {post.sections.map((section, idx) => (
                                <Reveal
                                    key={section.id}
                                    className="border-t border-white/10 py-10 first:border-t-0 first:pt-0 md:py-12"
                                >
                                    <section id={section.id} className="scroll-mt-32">
                                        <div className="mb-5 flex items-baseline gap-4">
                                            <span className="font-mono text-xs text-zinc-600">{String(idx + 1).padStart(2, "0")}</span>
                                            <h2 className="text-2xl font-normal tracking-tight text-white md:text-3xl">{section.heading}</h2>
                                        </div>
                                        <div className="flex max-w-2xl flex-col gap-4 pl-0 md:pl-9">
                                            {section.blocks.map((block, i) =>
                                                typeof block === "string" ? (
                                                    <p key={i} className="text-base leading-relaxed text-zinc-400 md:text-lg">
                                                        <RichText text={block} />
                                                    </p>
                                                ) : (
                                                    <ul key={i} className="flex flex-col gap-3">
                                                        {block.map((item, j) => (
                                                            <li key={j} className="flex gap-3 text-base leading-relaxed text-zinc-400 md:text-lg">
                                                                <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-white/30" />
                                                                <span>
                                                                    <RichText text={item} />
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ),
                                            )}
                                        </div>
                                    </section>
                                </Reveal>
                            ))}
                        </article>
                    </div>
                </section>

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

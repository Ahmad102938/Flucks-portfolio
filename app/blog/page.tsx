import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { formatDate, getPosts, getPublishedPosts, readingMinutes } from "@/content/blog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { StaggerItem, StaggerList } from "@/components/services/service-motion";
import { PageOpening } from "@/components/services/page-sections";

const PATH = "/blog";
const TRAIL = [
    { name: "Home", path: "/" },
    { name: "Blog", path: PATH },
];

export const metadata: Metadata = {
    ...pageMetadata({
        title: "Blog: Web, App, MVP & AI Development Insights",
        description:
            "Practical guides from the Flucks team on MVP development, web and mobile apps, AI chatbots, RAG and workflow automation, written from real projects. Read now.",
        path: PATH,
    }),
    // A preview build with only drafts must never be indexed
    ...(getPublishedPosts().length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function BlogIndexPage() {
    const posts = getPosts();
    if (posts.length === 0) notFound();

    return (
        <main className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30">
            <JsonLd data={breadcrumbSchema(TRAIL)} />
            <SiteHeader />

            <div className="pt-32 pb-12">
                <PageOpening
                    trail={TRAIL}
                    aside={`${posts.length} ${posts.length === 1 ? "article" : "articles"}`}
                    eyebrow="Blog"
                    headline="Notes on building web, app and AI products."
                    intro="Practical guides from our designers and engineers: how to scope an MVP, when to use RAG, how to automate the busywork and more."
                    actions={null}
                />

                <section className="container mx-auto px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
                    <StaggerList className="divide-y divide-white/10 border-b border-white/10">
                        {posts.map((post) => (
                            <StaggerItem key={post.slug}>
                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="group grid gap-4 py-10 md:grid-cols-[200px_minmax(0,1fr)_auto] md:gap-10 md:py-12"
                                >
                                    <div className="flex flex-col gap-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
                                        <span>{post.category}</span>
                                        <time dateTime={post.publishedAt} className="text-zinc-600">
                                            {formatDate(post.publishedAt)}
                                        </time>
                                        <span className="text-zinc-600">{readingMinutes(post)} min read</span>
                                        {post.draft && <span className="text-amber-400/80">Draft</span>}
                                    </div>
                                    <div>
                                        <h2 className="font-serif text-3xl leading-tight text-zinc-200 transition-all duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-white md:text-5xl">
                                            {post.title}
                                        </h2>
                                        <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{post.excerpt}</p>
                                    </div>
                                    <ArrowUpRight className="hidden h-6 w-6 shrink-0 text-zinc-600 transition-all duration-500 group-hover:rotate-45 group-hover:text-white md:block" />
                                </Link>
                            </StaggerItem>
                        ))}
                    </StaggerList>
                </section>

                <ServicesCTA />
            </div>

            <SiteFooter />
        </main>
    );
}

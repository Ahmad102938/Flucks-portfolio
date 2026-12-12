// The building blocks of the service landing pages, shared with the other long-form pages
// (process, cost guide, blog) so every page has the same layout, type and motion.
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/case-study/case-study-motion";
import { ContactButton } from "@/components/services/contact-button";
import { DrawLine, FaqAccordion, HeadlineReveal, Reveal, StaggerItem, StaggerList } from "@/components/services/service-motion";

export const pad = (n: number) => String(n).padStart(2, "0");

export type Crumb = { name: string; path: string };

/** Breadcrumb trail in the top bar; the current page (last item) hides on small screens */
export const BreadcrumbBar = ({ trail, aside }: { trail: Crumb[]; aside?: React.ReactNode }) => (
    <FadeUp className="flex items-center justify-between gap-4 border-b border-white/10 pb-5 text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
        <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
                {trail.map((crumb, i) => {
                    const last = i === trail.length - 1;
                    // Middle crumbs beyond the second collapse on small screens, like the service pages
                    const middle = i >= 2 && !last;
                    return (
                        <li key={crumb.path} className="contents">
                            {i > 0 && (
                                <span
                                    aria-hidden
                                    className={`text-zinc-700 ${last ? "hidden sm:block" : middle ? "hidden md:block" : ""}`}
                                >
                                    /
                                </span>
                            )}
                            {last ? (
                                <span aria-current="page" className="hidden text-white sm:block">
                                    {crumb.name}
                                </span>
                            ) : (
                                <Link
                                    href={crumb.path}
                                    className={`transition-colors hover:text-white ${middle ? "hidden md:block" : ""}`}
                                >
                                    {crumb.name}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
        {aside && <span className="whitespace-nowrap">{aside}</span>}
    </FadeUp>
);

/** Eyebrow, serif headline, intro and the two calls to action */
export const PageOpening = ({
    trail,
    aside,
    eyebrow,
    headline,
    intro,
    actions,
}: {
    trail: Crumb[];
    aside?: React.ReactNode;
    eyebrow: string;
    headline: string;
    intro: React.ReactNode;
    /** Defaults to "Start a project" and "See our work"; pass null for none */
    actions?: React.ReactNode | null;
}) => (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BreadcrumbBar trail={trail} aside={aside} />
        <FadeUp delay={0.1}>
            <p className="mt-10 text-xs uppercase tracking-[0.25em] text-zinc-500 md:mt-14">{eyebrow}</p>
        </FadeUp>
        <HeadlineReveal
            text={headline}
            className="mt-5 max-w-5xl font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
        />
        <div className="mt-12 grid grid-cols-1 items-end gap-10 border-b border-white/10 pb-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:mt-16 md:pb-24">
            <FadeUp delay={0.35}>
                <p className="max-w-2xl text-xl font-light leading-relaxed text-zinc-300 md:text-2xl">{intro}</p>
            </FadeUp>
            {actions !== null && (
            <FadeUp delay={0.5} className="flex flex-wrap gap-4 lg:justify-end">
                {actions ?? (
                    <>
                        <ContactButton />
                        <Link
                            href="/works"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
                        >
                            See our work
                        </Link>
                    </>
                )}
            </FadeUp>
            )}
        </div>
    </section>
);

/** Numbered cards in a hairline grid ("What we do") */
export const CardGrid = ({
    heading,
    aside,
    items,
}: {
    heading: string;
    aside?: string;
    items: { title: string; description: string }[];
}) => (
    <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <Reveal className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">{heading}</h2>
            {aside && <p className="max-w-md text-zinc-400">{aside}</p>}
        </Reveal>
        <StaggerList className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
                <StaggerItem key={item.title} className="group relative flex flex-col gap-4 bg-black p-8 transition-colors duration-700 hover:bg-zinc-950 md:p-10">
                    {/* Soft light that gathers in the corner on hover */}
                    <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/[0.06] opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="font-mono text-xs text-zinc-600 transition-colors duration-500 group-hover:text-zinc-400">{pad(i + 1)}</span>
                    <h3 className="font-serif text-2xl text-white transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 md:text-3xl">
                        {item.title}
                    </h3>
                    <p className="leading-relaxed text-zinc-400">{item.description}</p>
                </StaggerItem>
            ))}
        </StaggerList>
    </section>
);

/** Numbered steps on a tinted band ("How we work"), with optional tool chips */
export const StepsBand = ({
    heading,
    steps,
    tools,
}: {
    heading: string;
    steps: { title: string; description: string }[];
    tools?: string[];
}) => (
    <section className="border-y border-white/10 bg-zinc-950/40">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <Reveal as="h2" className="mb-12 font-serif text-4xl leading-tight md:mb-16 md:text-6xl">{heading}</Reveal>
            <StaggerList as="ol" className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {steps.map((step, i) => (
                    <StaggerItem key={step.title} className="flex flex-col gap-4">
                        <DrawLine delay={0.15 + i * 0.12} className="mb-2" />
                        <span
                            aria-hidden
                            className="font-serif text-6xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)]"
                        >
                            {pad(i + 1)}
                        </span>
                        <h3 className="text-xl font-medium text-white">{step.title}</h3>
                        <p className="leading-relaxed text-zinc-400">{step.description}</p>
                    </StaggerItem>
                ))}
            </StaggerList>
            {tools && tools.length > 0 && (
                <Reveal className="mt-16 flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
                    <h3 className="shrink-0 text-xs uppercase tracking-widest text-zinc-500">Tools we use</h3>
                    <ul className="flex flex-wrap gap-2">
                        {tools.map((tool) => (
                            <li key={tool} className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-sm text-zinc-200">
                                {tool}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            )}
        </div>
    </section>
);

/** Sticky serif heading on the left, content on the right (overview and FAQ layout) */
export const SplitSection = ({ heading, children }: { heading: string; children: React.ReactNode }) => (
    <section className="container mx-auto px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20">
            <Reveal as="h2" className="font-serif text-4xl leading-tight md:text-6xl lg:sticky lg:top-32 lg:self-start">
                {heading}
            </Reveal>
            {children}
        </div>
    </section>
);

export const ProseSection = ({ heading, paragraphs }: { heading: string; paragraphs: string[] }) => (
    <SplitSection heading={heading}>
        <Reveal className="flex flex-col gap-6">
            {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-zinc-400">
                    {paragraph}
                </p>
            ))}
        </Reveal>
    </SplitSection>
);

export const FaqSection = ({ faqs }: { faqs: { question: string; answer: string }[] }) => (
    <SplitSection heading="Questions, answered">
        <FaqAccordion faqs={faqs} />
    </SplitSection>
);

/** Large serif link rows ("Related services") */
export const LinkRows = ({ label, links }: { label: string; links: { href: string; name: string }[] }) => (
    <section className="border-t border-white/10">
        <div className="container mx-auto px-4 py-20 sm:px-6 md:py-24 lg:px-8">
            <Reveal as="h2" className="mb-10 text-xs uppercase tracking-[0.25em] text-zinc-500">{label}</Reveal>
            <StaggerList className="divide-y divide-white/10 border-y border-white/10">
                {links.map((link) => (
                    <StaggerItem key={link.href}>
                        <Link href={link.href} className="group flex items-center justify-between gap-6 py-6 md:py-8">
                            <span className="font-serif text-3xl text-zinc-300 transition-all duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-white md:text-5xl">
                                {link.name}
                            </span>
                            <ArrowUpRight className="h-6 w-6 shrink-0 text-zinc-600 transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
                        </Link>
                    </StaggerItem>
                ))}
            </StaggerList>
        </div>
    </section>
);

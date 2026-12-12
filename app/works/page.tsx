import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Testimonials } from "@/components/testimonials";
import { ClientLogos } from "@/components/works/client-logos";
import { ReviewsShowcase } from "@/components/reviews-showcase";
import { WorksGrid, WorksHeading } from "@/components/works/works-grid";
import { getWorks } from "@/lib/works";
import { isInProgress, liveUrlFor } from "@/constants/projects";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
    title: "Case Studies: Web, App & AI Development Portfolio",
    description: "Case studies from Flucks: websites, web apps, mobile apps, MVPs and AI automation we designed and built for startups and businesses. See what we can build.",
    path: "/works",
});

// "Loved by Builders" (video + text testimonials, desktop and mobile layouts) is parked for
// now, not deleted. Flip this to true to bring it back; ReviewsShowcase replaces it meanwhile.
const SHOW_LOVED_BY_BUILDERS = false;

export default async function WorksPage() {
    const works = await getWorks();

    return (
        <div className="min-h-screen bg-black pt-32 text-white sm:pt-40">
            <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Works", path: "/works" }])} />
            <SiteHeader />
            <div className="container mx-auto px-4 mb-24 sm:px-6 md:mb-32 lg:px-8 lg:mb-40">
                {/* Header Section */}
                <WorksHeading />

                {/* Works Grid */}
                <WorksGrid
                    works={works.map((work) => ({ ...work, liveUrl: liveUrlFor(work.slug, work.link), inProgress: isInProgress(work.slug) }))}
                />
            </div>

            {/* Client logos: nothing until CLIENT_LOGOS in content/owner-data.ts is filled */}
            <ClientLogos />

            {/* Testimonials Section */}
            {SHOW_LOVED_BY_BUILDERS ? <Testimonials /> : <ReviewsShowcase />}

            {/* Footer */}
            <SiteFooter />
        </div>
    );
}

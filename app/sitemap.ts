import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";
import { getWorks } from "@/lib/works";
import { LEGAL_DOCUMENTS, LEGAL_UPDATED_AT } from "@/constants/legal";
import { ALL_SERVICE_PAGES } from "@/constants/service-pages";
import { isIndexable, projectUpdatedAt } from "@/constants/projects";
import { PAGE_UPDATED_AT } from "@/constants/page-dates";
import { GUIDES_UPDATED_AT } from "@/constants/guides";
import { getPublishedPosts } from "@/content/blog";

// Only canonical, indexable URLs, each dated by its own last content change (never the build time)
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const entry = (path: string, updatedAt: string) => ({
        url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
        lastModified: new Date(`${updatedAt}T00:00:00Z`),
    });
    const latest = (...dates: string[]) => dates.reduce((a, b) => (b > a ? b : a));

    const works = (await getWorks()).filter((work) => isIndexable(work.slug));
    const workDates = works.map((work) => projectUpdatedAt(work.slug) ?? PAGE_UPDATED_AT.works);
    const serviceDates = ALL_SERVICE_PAGES.map((page) => page.updatedAt);
    // Drafts never appear here, so /blog joins the sitemap with the first published post
    const posts = getPublishedPosts();

    return [
        entry("/", PAGE_UPDATED_AT.home),
        // Index pages change when anything they list changes
        entry("/services", latest(PAGE_UPDATED_AT.services, ...serviceDates)),
        ...ALL_SERVICE_PAGES.map((page) => entry(`/services/${page.slug}`, page.updatedAt)),
        entry("/works", latest(PAGE_UPDATED_AT.works, ...workDates)),
        ...works.map((work, i) => entry(`/works/${work.slug}`, workDates[i])),
        entry("/process", GUIDES_UPDATED_AT.process),
        entry("/mvp-development-cost", GUIDES_UPDATED_AT.cost),
        ...(posts.length > 0 ? [entry("/blog", latest(...posts.map((post) => post.updatedAt)))] : []),
        ...posts.map((post) => entry(`/blog/${post.slug}`, post.updatedAt)),
        entry("/about", PAGE_UPDATED_AT.about),
        ...LEGAL_DOCUMENTS.map((doc) => entry(`/${doc.slug}`, LEGAL_UPDATED_AT[doc.slug])),
    ];
}

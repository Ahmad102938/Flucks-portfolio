import { PROJECT_STATUS, PROJECTS, isIndexable } from "@/constants/projects";
import { truncate } from "./format";

export type RelatedWork = { title: string; summary: string; url: string };

const UTM = "utm_source=email&utm_medium=transactional&utm_campaign=contact_confirmation";

// Project type picked in the form → which case-study categories count as relevant
const MATCHERS: [RegExp, RegExp][] = [
    [/^AI /, /\bAI\b/],
    [/^App /, /\b(app|ios|android|mobile)\b/i],
    [/^Web /, /\bweb(site)?\b/i],
];

/**
 * Two published case studies for the "While you wait" section: the ones matching the visitor's
 * project type, else the first two published projects. Empty when nothing is published.
 */
export const relatedWork = (projectType: string, siteUrl: string): RelatedWork[] => {
    const published = Object.keys(PROJECT_STATUS)
        .filter((slug) => isIndexable(slug) && PROJECTS[slug]?.title)
        .map((slug) => ({ slug, ...PROJECTS[slug] }));

    const categoryMatcher = MATCHERS.find(([type]) => type.test(projectType))?.[1];
    const matched = categoryMatcher ? published.filter((p) => categoryMatcher.test(p.category ?? "")) : [];
    const picks = (matched.length >= 2 ? matched : published).slice(0, 2);

    return picks.map((p) => ({
        title: p.title as string,
        summary: truncate(p.summary.split(/(?<=[.!?])\s/)[0], 120),
        url: `${siteUrl}/works/${p.slug}?${UTM}`,
    }));
};

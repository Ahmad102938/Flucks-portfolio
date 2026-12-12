import type { BlogPost } from "./types";
import { howToScopeAnMvp } from "./how-to-scope-an-mvp";
import { ragVsFineTuning } from "./rag-vs-fine-tuning";
import { n8nVsZapierVsMake } from "./n8n-vs-zapier-vs-make";
import { hiringDevelopmentCompanyIndia } from "./hiring-a-development-company-in-india";
import { websiteRedesignSeo } from "./website-redesign-without-losing-seo";
import { aiChatbotCustomerSupport } from "./ai-chatbot-for-customer-support";

export type { BlogPost, BlogBlock } from "./types";

const ALL_POSTS: BlogPost[] = [
    howToScopeAnMvp,
    ragVsFineTuning,
    n8nVsZapierVsMake,
    hiringDevelopmentCompanyIndia,
    websiteRedesignSeo,
    aiChatbotCustomerSupport,
];

/** Drafts are visible in development, or when the build sets BLOG_SHOW_DRAFTS=1 for a preview */
export const SHOW_DRAFTS = process.env.NODE_ENV !== "production" || process.env.BLOG_SHOW_DRAFTS === "1";

/** Posts the current build may show, newest first */
export const getPosts = () =>
    ALL_POSTS.filter((post) => SHOW_DRAFTS || !post.draft).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

/** Published posts only: what the sitemap and search engines see */
export const getPublishedPosts = () => getPosts().filter((post) => !post.draft);

export const getPost = (slug: string) => getPosts().find((post) => post.slug === slug) ?? null;

/** Rough reading time at 220 words a minute */
export const readingMinutes = (post: BlogPost) => {
    const words = post.sections
        .flatMap((section) => [section.heading, ...section.blocks.flat()])
        .join(" ")
        .split(/\s+/).length;
    return Math.max(1, Math.round(words / 220));
};

export const formatDate = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

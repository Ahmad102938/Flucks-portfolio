/** A paragraph, or a bulleted list. Text can contain links written as [label](/path). */
export type BlogBlock = string | string[];

export interface BlogPost {
    slug: string;
    /** The post's main heading */
    title: string;
    /** Browser tab and Google result title (the layout adds " · Flucks"). Aim for 50 to 60 characters. */
    metaTitle: string;
    /** Google result snippet. Aim for 140 to 160 characters. */
    metaDescription: string;
    /** One or two sentences shown on the blog index and under the title */
    excerpt: string;
    category: string;
    /** YYYY-MM-DD. Set it to the real date when you publish. */
    publishedAt: string;
    /** YYYY-MM-DD, bump when you edit a published post */
    updatedAt: string;
    /**
     * Drafts never appear in a production build: no page, no sitemap entry, no link.
     * Run `npm run dev` (or build with BLOG_SHOW_DRAFTS=1) to preview them.
     */
    draft: boolean;
    sections: { id: string; heading: string; blocks: BlogBlock[] }[];
    /** Service page slugs to suggest at the end of the post */
    relatedServices: string[];
}

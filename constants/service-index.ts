// Every service page's URL slug and short name (used in links, breadcrumbs and the footer).
// Kept apart from constants/service-pages.ts so the footer, which runs in the browser, doesn't
// ship every page's full copy in its JavaScript. Order: the five core services, then the
// specialist pages. To add a page, add it here and in constants/service-pages.ts.

export const SERVICE_INDEX = [
    { slug: "web-development", name: "Web Development" },
    { slug: "mobile-app-development", name: "App Development" },
    { slug: "mvp-development", name: "MVP & Product Development" },
    { slug: "ai-automation", name: "AI Automation & Integration" },
    { slug: "product-design", name: "UI/UX & Product Design" },
    { slug: "ai-chatbot-development", name: "AI Chatbot Development" },
    { slug: "rag-development", name: "RAG Pipeline Development" },
    { slug: "workflow-automation", name: "Workflow Automation" },
    { slug: "website-redesign", name: "Website Redesign" },
    { slug: "website-maintenance", name: "Website Maintenance" },
    { slug: "web-development-company-india", name: "Development Company in India" },
    { slug: "web-app-development-dubai", name: "Web & App Development for Dubai" },
    { slug: "software-development-europe", name: "Software Development for Europe & UK" },
    { slug: "hire-developers-india", name: "Hire Developers in India" },
] as const;

export type ServiceSlug = (typeof SERVICE_INDEX)[number]["slug"];

export const serviceLink = (slug: ServiceSlug) => {
    const entry = SERVICE_INDEX.find((service) => service.slug === slug);
    if (!entry) throw new Error(`Unknown service: ${slug}`);
    return { slug: entry.slug as string, name: entry.name as string };
};

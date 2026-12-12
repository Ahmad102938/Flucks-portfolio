export type TextTestimonial = {
    type: "text";
    quote: string;
    author: string;
    role: string;
    rating: number;
};

export type VideoTestimonial = {
    type: "video";
    videoSrc: string;
    videoThumbnail?: string;
    author: string;
    role: string;
};

export type TestimonialItem = TextTestimonial | VideoTestimonial;

export type ServiceItem = {
    title: string;
    description: string;
    subServices: string[];
    iconType: "web" | "app" | "ai" | "automation";
    imageSrc: string;
    /** Landing page with the full details, /services/<slug> (see constants/service-pages.ts) */
    slug: string;
};

export const SERVICES_CONTENT = {
    hero: {
        title: "Our Services",
        subtitle: "Web, app, MVP and AI development for startups and businesses in India and worldwide",
        description: "We're a web, app & AI agency in India, not freelancers. We build full-stack websites and apps from scratch, redesign and extend existing products, and automate work with AI chatbots, RAG pipelines and custom workflows, then keep everything running with ongoing maintenance."
    },
    services: [
        {
            title: "App Design & Development",
            description: "Native-quality mobile experiences for iOS and Android. We build responsive, intuitive applications that users love to touch and interact with.",
            iconType: "app",
            imageSrc: "/assets/services/appdesign.jpg",
            slug: "mobile-app-development",
            subServices: [
                "Mobile UI/UX Design",
                "Cross-platform Development (React Native/Flutter)",
                "Native Integrations",
                "App Store Deployment",
                "Post-launch Support"
            ]
        },
        {
            title: "Web Design & Development",
            description: "We craft immersive, high-performance websites that captivate audiences and convert visitors. Our web solutions are built on modern stacks for speed, SEO, and scalability.",
            iconType: "web",
            imageSrc: "/assets/services/aset2.webp",
            slug: "web-development",
            subServices: [
                "Web UI/UX Design",
                "Frontend Development (Next.js/React)",
                "Backend Development (APIs, Auth)",
                "Performance & SEO Optimization",
                "Deployment & Maintenance"
            ]
        },
        {
            title: "AI Integration",
            description: "Future-proof your business with cutting-edge Artificial Intelligence. We integrate smart agents and workflows that automate tasks and provide actionable insights.",
            iconType: "ai",
            imageSrc: "/assets/services/aiautomation.webp",
            slug: "ai-automation",
            subServices: [
                "RAG + Knowledge Base Chatbots",
                "AI Assistants for internal tools",
                "LLM API Integration (OpenAI/Gemini)",
                "AI workflows for business tasks",
                "Monitoring + Cost Optimization"
            ]
        },
        {
            title: "Workflow Automation",
            description: "Streamline operations and reduce manual error. We build custom automation pipelines that connect your favorite tools and save you countless hours.",
            iconType: "automation",
            imageSrc: "/assets/services/aiworkflow.png",
            slug: "ai-automation",
            subServices: [
                "Automation pipelines (Zapier/n8n/custom)",
                "CRM + Email automation",
                "Scraping + Data pipelines",
                "Notification + reporting automation",
                "Internal admin dashboards"
            ]
        }
    ] as ServiceItem[],
    cta: {
        title: "Let's Create Something Amazing Together!",
        button: "Start a Project"
    }
};

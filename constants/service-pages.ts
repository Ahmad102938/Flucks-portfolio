// Content for the service landing pages (/services/<slug>): five core services, plus focused pages
// for narrower searches (e.g. "RAG pipeline development") that each sit under one core service.
//
// Each page targets the searches a client makes when they need that service, so the title,
// description, headline and FAQs all use the words people actually search for. Edit freely; the
// page layout reads everything from here. `relatedProjects` are Cloudinary slugs from /works, and
// a case study links back to every service that lists it.

export interface ServicePage {
    slug: string;
    /** Short name used in links, breadcrumbs and the footer, e.g. "Web Development" */
    name: string;
    /** Browser tab and Google result title (the layout adds " · Flucks"). Aim for under 55 characters. */
    metaTitle: string;
    /** Google result snippet. Aim for 140 to 160 characters. */
    metaDescription: string;
    /** The page's main heading */
    headline: string;
    intro: string;
    /** A longer explanation under its own heading (rendered before the FAQs). Uses the page's
        main search phrase naturally; keep it specific to what Flucks actually does. */
    overview: { heading: string; paragraphs: string[] };
    offerings: { title: string; description: string }[];
    process: { title: string; description: string }[];
    stack: string[];
    faqs: { question: string; answer: string }[];
    relatedProjects: string[];
    /** Last content change (YYYY-MM-DD), used as the sitemap's lastmod. Bump it when you edit the page. */
    updatedAt: string;
    /** Focused pages only: the core service this page belongs to */
    parent?: string;
}

// Shared promise behind every service: a team of engineers, not a single freelancer
const TEAM_FAQ = {
    question: "Are you a freelancer or an agency?",
    answer:
        "Flucks is a team of designers and engineers, not a solo freelancer. Every project gets design, frontend, backend and QA covered by people who work together daily, with one point of contact, written scope and regular demos, so nothing depends on one person being available.",
};

const LOCATION_FAQ = {
    question: "Do you work with clients outside India?",
    answer:
        "Yes. We're based in India and work remotely, so we take on projects from the US, UK, Europe and the Middle East as well as India. We plan overlap hours with your time zone and keep everything documented, so distance never slows the work down.",
};

export const SERVICE_PAGES: ServicePage[] = [
    {
        slug: "web-development",
        updatedAt: "2026-12-12",
        name: "Web Development",
        metaTitle: "Custom Web Development Services · Next.js Experts",
        metaDescription:
            "Custom web development services by Flucks: fast websites and full-stack web apps built from scratch in Next.js and React. Tell us what you need built.",
        headline: "Custom web development, engineered from scratch.",
        intro:
            "Flucks provides custom web development services: fast, search-friendly websites and full-stack web applications, from a first marketing site to a platform with dashboards, payments and integrations. Already live? We redesign, modernise and extend existing sites without starting over.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "Web development services, built around your business",
            paragraphs: [
                "Most templates and page builders get you a website quickly, then get in the way. As a web development agency, we write the code ourselves, so the site or web app does exactly what your business needs: the pages, the flows, the admin tools and the integrations, without workarounds or plugins fighting each other.",
                "For marketing and company websites, that means pages that load fast, are structured for search engines from day one and are easy for your team to update through a CMS. For web applications, it means a full stack built end to end: a React and Next.js frontend, a Node.js or Python backend, a PostgreSQL or Supabase database, authentication, roles and permissions, and the APIs that connect it to the tools you already use.",
                "Every project starts with discovery: what the site or app needs to achieve, who uses it and what it has to connect to. We turn that into a written scope and a timeline before any code is written. During the build you see working software every week, not a big reveal at the end, and you can change priorities as you learn. A focused marketing site usually takes 3 to 5 weeks; a custom web application typically takes 2 to 4 months.",
                "Design and engineering sit in the same team, so what you approve in the design is what ships. Performance, accessibility and technical SEO are part of the build rather than an afterthought, and when we hand over you get the source code, documentation and access to everything. If you'd rather not run it yourself, we keep it maintained and keep adding features as your business grows.",
                "We've built web platforms such as Urban Guest, a PG and hostel discovery site with search, filters and enquiries, and Flenzo, an AI-assisted maintenance dispatch system with separate workspaces for every role. If you work with us from outside India, our page on hiring a web development company in India covers time zones, contracts and code ownership.",
            ],
        },
        offerings: [
            {
                title: "Full-stack web apps",
                description:
                    "Custom platforms built end to end: frontend, backend, database, authentication, admin panels and APIs, shaped around how your business actually works.",
            },
            {
                title: "Business & marketing websites",
                description:
                    "High-performance company sites, landing pages and microsites that load fast, rank well and turn visitors into enquiries.",
            },
            {
                title: "Redesign & visual transformation",
                description:
                    "A fresh look and a better experience for an existing site, keeping your content, SEO and URLs intact while everything else improves.",
            },
            {
                title: "Feature integration",
                description:
                    "New features added to the product you already have: payments, bookings, search, dashboards, third-party APIs and AI features.",
            },
            {
                title: "eCommerce & CMS",
                description:
                    "Online stores and content-managed sites your team can update on its own, built on headless CMS or custom setups.",
            },
            {
                title: "Maintenance & support",
                description:
                    "Ongoing updates, monitoring, security patches, performance tuning and small improvements, so your site keeps working long after launch.",
            },
        ],
        process: [
            { title: "Discover", description: "We map your goals, users and requirements into a clear written scope and plan." },
            { title: "Design", description: "Wireframes and visual design you review and approve before any code is written." },
            { title: "Build", description: "Engineering in short cycles with regular demos, so you see progress every week." },
            { title: "Launch & grow", description: "Testing, deployment, SEO setup and handover, then support as you grow." },
        ],
        stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Tailwind CSS", "Vercel", "AWS"],
        faqs: [
            {
                question: "Can you build a full website or web app from scratch?",
                answer:
                    "Yes. We handle the whole build: planning, UI/UX design, frontend, backend, database, hosting and launch. You get a production-ready product and the source code, not a template.",
            },
            {
                question: "Can you redesign or improve our existing website?",
                answer:
                    "Yes. We redesign the look and experience, speed up slow pages, fix technical SEO and add new features to your current codebase, keeping your URLs and search rankings intact.",
            },
            {
                question: "How long does it take to build a website?",
                answer:
                    "A focused marketing site usually takes 3 to 5 weeks. A custom web application typically takes 2 to 4 months, depending on features and integrations. You get a clear timeline in the proposal before we start.",
            },
            {
                question: "Do you provide website maintenance after launch?",
                answer:
                    "Yes. We offer ongoing maintenance covering updates, monitoring, backups, security fixes, performance tuning and new features as your needs change.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["urban-guest", "flenzo", "registration"],
    },
    {
        slug: "mobile-app-development",
        updatedAt: "2026-12-12",
        name: "App Development",
        metaTitle: "iOS & Android App Development Company in India",
        metaDescription:
            "Flucks is a mobile app development company in India building iOS, Android, Flutter and React Native apps from first prototype to store launch. Get a plan.",
        headline: "Mobile app development for apps people come back to.",
        intro:
            "Flucks is a mobile app development company in India designing and building iOS, Android and cross-platform apps, from the first prototype to App Store and Play Store launch. Have an app already? We redesign it, add features, connect it to new services and keep it running smoothly.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "A mobile app development company that ships to both stores",
            paragraphs: [
                "A good app is more than screens. It needs a backend that keeps data in sync, notifications that arrive at the right time, offline behaviour that doesn't lose people's work and a release process that gets through App Store and Play Store review. We handle all of it as one team: UX and interface design, app development, the backend and APIs, and the store launch.",
                "Most apps we build are cross-platform, with Flutter or React Native, so a single codebase ships to iOS and Android and every feature lands on both at once. When a product depends on deep device features, background audio, heavy offline use or the last bit of performance, we build natively instead. We'll recommend one or the other after looking at what your app actually needs, not out of habit.",
                "We work in phases. First we agree the core flows and a clickable prototype, so you can test the idea before development starts. Then we build in short cycles, with test builds on your own phone every week. A focused first version typically takes 2 to 4 months, depending on features, integrations and the backend required, and you get a phased plan with milestones before we begin.",
                "Launch isn't the end. We prepare the store listings, handle review requirements and manage releases, then stay on for OS updates, crash fixes, analytics and the next round of features. You own the source code and the store accounts, so you're never locked in.",
                "Our app work includes Dreamblend, an iOS sleep and relaxation app with guided sleep experiences, ambient soundscapes and full offline playback, and a social music and nightlife app with live venue discovery, song requests and DJ gifting. If you're validating a new idea, see our MVP development service for how we scope a first release.",
            ],
        },
        offerings: [
            {
                title: "Apps from scratch",
                description:
                    "Complete mobile products: UX, interface design, app development, backend, APIs and store launch, handled by one team.",
            },
            {
                title: "Cross-platform apps",
                description:
                    "One codebase for iOS and Android with React Native or Flutter, so you launch on both stores faster without compromising feel.",
            },
            {
                title: "Native iOS & Android",
                description:
                    "Native builds when you need deep device features, offline support, audio, background tasks or the best possible performance.",
            },
            {
                title: "App redesign",
                description:
                    "A modern interface and smoother experience for an existing app, driven by how your users actually use it.",
            },
            {
                title: "Feature integration",
                description:
                    "Payments, maps, chat, notifications, in-app purchases, analytics and AI features added to your current app.",
            },
            {
                title: "Maintenance & updates",
                description:
                    "OS updates, crash fixes, performance work and store releases, so your app stays healthy and well rated.",
            },
        ],
        process: [
            { title: "Discover", description: "We define the core user journeys, features and platform choice with you." },
            { title: "Prototype", description: "Clickable designs you can test on your phone before development starts." },
            { title: "Build", description: "Development in short cycles with test builds shared every week." },
            { title: "Launch & support", description: "Store submission, launch, monitoring and ongoing releases." },
        ],
        stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "Firebase", "Supabase", "Node.js"],
        faqs: [
            {
                question: "Do you build apps for both iOS and Android?",
                answer:
                    "Yes. We usually build cross-platform with React Native or Flutter so one codebase ships to both stores, and build natively when a project needs it.",
            },
            {
                question: "How long does it take to develop a mobile app?",
                answer:
                    "A focused first version typically takes 2 to 4 months, depending on features, integrations and the backend required. You get a phased plan with milestones before we begin.",
            },
            {
                question: "Can you take over or improve an existing app?",
                answer:
                    "Yes. We audit the current code, fix what's holding it back, redesign the experience and keep shipping new features on top of what you already have.",
            },
            {
                question: "Do you handle App Store and Play Store submission?",
                answer:
                    "Yes. We prepare store listings, handle review requirements and manage releases, and stay on for updates after launch.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["dreamblend", "music-streaming"],
    },
    {
        slug: "mvp-development",
        updatedAt: "2026-12-12",
        name: "MVP & Product Development",
        metaTitle: "MVP Development Company in India for Startups",
        metaDescription:
            "Flucks is an MVP development company in India: we scope, design and build launch-ready web, mobile and AI MVPs for startups in 6 to 16 weeks. Talk to us.",
        headline: "MVP development for startups, from idea to launch.",
        intro:
            "Flucks is an MVP development company for founders and startup teams. We scope the smallest version of your product worth launching, design it, build it properly and get it in front of real users fast, then keep iterating with you as the product grows.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "How our MVP development agency works with founders",
            paragraphs: [
                "An MVP has one job: to find out, quickly and cheaply, whether real people want what you're building. That means the hard part isn't writing code, it's deciding what to leave out. As an MVP development agency we start every project with scoping workshops: who the first users are, the one problem the product must solve for them and the smallest set of features that proves it. You leave with a focused feature list, user flows and a realistic plan.",
                "Next comes design, validated with a clickable prototype you can put in front of users or investors before committing to the full build. Then we build in weekly releases you can try yourself, adjusting priorities as we learn. Most MVPs we build take 6 to 16 weeks, depending on the platform and features, and we agree the scope and timeline in writing before we start.",
                "An MVP is not a throwaway prototype. We build on proven foundations, such as Next.js, React Native or Flutter, Node.js and PostgreSQL or Supabase, so version one can grow into version two without a rewrite. If your product is built around AI, we design for it from day one: assistants, smart automation, recommendations and LLM features, with costs and accuracy you can measure.",
                "You don't need a technical co-founder to start. Many of our projects begin with just an idea, and we act as your product team: product thinking, design, engineering and QA covered by people who work together daily, with one point of contact. After launch we stay on as your product partner, with analytics, feedback loops and regular releases.",
                "We've taken products from idea to launch such as Flenzo, an AI-powered maintenance dispatch platform, Dreamblend, an iOS sleep app now on the App Store, and a social music app for live venues. As an MVP development company in India set up to work with founders anywhere, we plan overlap hours with your time zone and keep every decision documented.",
            ],
        },
        offerings: [
            {
                title: "Product discovery & scoping",
                description:
                    "We turn your idea into a focused feature list, user flows and a realistic plan, so you build what matters first.",
            },
            {
                title: "MVP design & development",
                description:
                    "A real, production-quality first version of your web app, mobile app or AI product, not a throwaway prototype.",
            },
            {
                title: "Clickable prototypes",
                description:
                    "Interactive prototypes to validate the idea with users and investors before committing to a full build.",
            },
            {
                title: "Scalable architecture",
                description:
                    "Foundations chosen to grow with you, so your MVP becomes version two without a rewrite.",
            },
            {
                title: "AI-powered products",
                description:
                    "MVPs built around AI from day one: assistants, smart automation, recommendations and LLM features.",
            },
            {
                title: "Post-launch iteration",
                description:
                    "Analytics, feedback loops and regular releases after launch, as your product partner rather than a one-off vendor.",
            },
        ],
        process: [
            { title: "Scope", description: "Workshops to define the problem, the users and the smallest valuable product." },
            { title: "Design", description: "User flows and interface design, validated with a clickable prototype." },
            { title: "Build", description: "Weekly releases you can try, with priorities adjusted as we learn." },
            { title: "Launch & iterate", description: "Go live, measure what users do, and plan the next version together." },
        ],
        stack: ["Next.js", "React Native", "Flutter", "Node.js", "Supabase", "PostgreSQL", "OpenAI", "Vercel"],
        faqs: [
            {
                question: "What is an MVP and why build one?",
                answer:
                    "A minimum viable product is the smallest version of your product that real users can use and pay for. It lets you validate the idea, attract users or investors and learn what to build next, without spending months on features nobody needs.",
            },
            {
                question: "How long does it take to build an MVP?",
                answer:
                    "Most MVPs we build take 6 to 16 weeks, depending on the platform and features. We agree the scope and timeline in writing before we start.",
            },
            {
                question: "Can you help if I only have an idea?",
                answer:
                    "Yes. Many projects start with just an idea. We help you shape it into a clear scope, design the experience and build it, so you don't need a technical co-founder to get started.",
            },
            {
                question: "Will the MVP be able to scale later?",
                answer:
                    "Yes. We build on proven, scalable foundations, so your MVP can grow into a full product without being rebuilt from scratch.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["flenzo", "music-streaming", "dreamblend"],
    },
    {
        slug: "ai-automation",
        updatedAt: "2026-12-12",
        name: "AI Automation & Integration",
        metaTitle: "AI Integration & Automation Agency for Businesses",
        metaDescription:
            "Flucks is an AI integration and automation agency: chatbots, RAG pipelines, AI agents and workflow automation built into how your team works. Book a call.",
        headline: "AI integration and automation that does the work.",
        intro:
            "Flucks is an AI integration and automation agency. We build AI into your products and operations: chatbots that answer from your own knowledge, RAG pipelines, AI agents and automated workflows that remove repetitive work, then keep them accurate and reliable.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "AI integration that fits the way your business already runs",
            paragraphs: [
                "Most businesses don't need an AI strategy deck, they need a few processes that stop eating their team's week. We start by mapping how work actually flows today: where people copy data between tools, answer the same questions, read documents to pull out a few fields or route requests by hand. Each step is ranked by time saved, so the first thing we automate is the one that pays back fastest.",
                "From there we build what fits. Sometimes that's an AI chatbot or internal assistant that answers from your own documents. Sometimes it's a retrieval-augmented generation (RAG) pipeline over your files and databases, an AI agent that classifies and routes work, or a workflow in n8n, Make or custom code that connects your CRM, email, spreadsheets and internal tools. Often it's AI features added directly to your existing web or mobile app: smart search, summaries, generation, voice and recommendations.",
                "AI only helps if it's dependable, so reliability is part of the build. We set up evaluation so you can see accuracy, add human approval for the steps that matter, handle errors and retries, and monitor cost as usage grows. For privacy we use access controls, data minimisation, providers that don't train on your data and self-hosted options when needed.",
                "Already running automations that break or cost too much? We audit existing workflows, fix failures, cut running costs and extend them with new steps or AI capabilities rather than starting again.",
                "Our AI work includes Flenzo, where an AI classification workflow reads maintenance reports, sets category and priority, starts SLA tracking and matches the right technician, and VideoLab, an AI content platform that generates multi-speaker podcasts with synthetic voices. For specific needs, see our AI chatbot development, RAG development and workflow automation services.",
            ],
        },
        offerings: [
            {
                title: "AI chatbots & assistants",
                description:
                    "Customer support and internal assistants that answer accurately from your documents, data and policies.",
            },
            {
                title: "RAG pipelines & knowledge bases",
                description:
                    "Retrieval-augmented generation over your files, wikis and databases, with sources, permissions and evaluation built in.",
            },
            {
                title: "Workflow automation",
                description:
                    "Repetitive tasks across your tools automated end to end: data entry, routing, approvals, reports and notifications.",
            },
            {
                title: "AI agents",
                description:
                    "Multi-step agents that classify, decide, call your systems and hand off to people when needed.",
            },
            {
                title: "AI features in your product",
                description:
                    "LLM features added to your existing web or mobile app: smart search, summaries, generation, voice and recommendations.",
            },
            {
                title: "Workflow redesign & monitoring",
                description:
                    "We modify and improve existing automations, then monitor accuracy, cost and reliability as usage grows.",
            },
        ],
        process: [
            { title: "Map", description: "We study the process or product and find where AI saves the most time." },
            { title: "Prototype", description: "A working proof of concept on your real data, measured for accuracy." },
            { title: "Integrate", description: "Production build connected to your tools, with guardrails and fallbacks." },
            { title: "Monitor & improve", description: "Tracking quality and cost, and improving prompts, data and flows." },
        ],
        stack: ["OpenAI", "Gemini", "Claude", "LangChain", "LangGraph", "n8n", "Vector databases", "Python", "Node.js"],
        faqs: [
            {
                question: "What business processes can be automated with AI?",
                answer:
                    "Most repetitive, rules-based or text-heavy work: customer support, lead qualification, document processing, data entry, ticket routing, reporting, content generation and internal Q&A. We start by mapping your process to find where automation saves the most time.",
            },
            {
                question: "What is a RAG chatbot?",
                answer:
                    "A retrieval-augmented generation (RAG) chatbot looks up answers in your own documents and data before replying, so it gives accurate, source-backed answers about your business instead of generic ones.",
            },
            {
                question: "Can you add AI to our existing website, app or tools?",
                answer:
                    "Yes. We integrate AI features and automations into the products and tools you already use, through APIs, n8n or custom services, without rebuilding everything.",
            },
            {
                question: "Can you improve or fix an automation we already have?",
                answer:
                    "Yes. We audit existing workflows and automations, fix failures, reduce cost and extend them with new steps or AI capabilities.",
            },
            {
                question: "Is our data safe when using AI?",
                answer:
                    "We design for privacy from the start: access controls, data minimisation, providers that don't train on your data, and self-hosted options when needed.",
            },
            TEAM_FAQ,
        ],
        relatedProjects: ["flenzo", "videolab"],
    },
    {
        slug: "product-design",
        updatedAt: "2026-12-12",
        name: "UI/UX & Product Design",
        metaTitle: "UI/UX Design Agency in India for Web & Mobile Apps",
        metaDescription:
            "Flucks is a UI/UX design agency in India: research, wireframes, interface design, prototypes and design systems for websites, apps and SaaS. See our work.",
        headline: "UI/UX design that makes products feel effortless.",
        intro:
            "Flucks is a UI/UX and product design agency designing websites, apps and software products that are clear, beautiful and easy to use, from research and user flows to polished interfaces and design systems. Because our designers work alongside our engineers, every design is built to be built.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "UI/UX design from a team that also ships the product",
            paragraphs: [
                "Good design starts before anyone opens Figma. We begin by understanding your users, your market and the problem the product has to solve, then map the journeys people take and where they get stuck. That research turns into user flows and wireframes that make every path simple, and only then into high-fidelity interfaces, motion and interactive prototypes you can click through and test.",
                "Because Flucks is a design and engineering team, our designers work next to the developers who will build what they draw. Designs are checked for feasibility as they're made, components map cleanly onto code and nothing gets lost in a hand-off between two companies. If you have your own developers, you get developer-ready Figma files and a design system or style guide; if you'd rather, our engineers build it.",
                "For existing products we run UX audits: we review the website or app, find where users struggle or drop off, and redesign those parts while keeping what already works. That's usually faster and safer than a full redesign, and the improvements show up in the numbers sooner.",
                "We design for the web and for mobile, across marketing sites, SaaS dashboards, consumer apps and internal tools. Examples include the calm, low-stimulation interface of Dreamblend, an iOS sleep app, the illustration-led audition platform for a campus organisation, and Urban Guest's property listings, built to make comparing stays easy.",
                "When the design is ready to become a product, our web development and mobile app development teams take it from Figma to launch.",
            ],
        },
        offerings: [
            {
                title: "UX research & strategy",
                description: "Understanding your users and goals to shape flows that make sense from the first screen.",
            },
            {
                title: "Wireframes & user flows",
                description: "The structure of every screen and journey, agreed before visual design begins.",
            },
            {
                title: "UI design",
                description: "Distinctive, polished interfaces for web and mobile that feel premium and on-brand.",
            },
            {
                title: "Interactive prototypes",
                description: "Clickable prototypes for testing with users, stakeholders and investors.",
            },
            {
                title: "Design systems",
                description: "Reusable components and guidelines that keep your product consistent as it grows.",
            },
            {
                title: "UX audits & redesign",
                description: "A review of your current product's usability, with a redesign that fixes what's costing you users.",
            },
        ],
        process: [
            { title: "Understand", description: "Research into your users, market and the problem we're solving." },
            { title: "Structure", description: "User flows and wireframes that make every journey simple." },
            { title: "Design", description: "High-fidelity interfaces, motion and interactive prototypes." },
            { title: "Hand off & build", description: "Developer-ready files and, if you like, our engineers build it." },
        ],
        stack: ["Figma", "FigJam", "Framer", "Adobe Illustrator", "Design systems", "Prototyping"],
        faqs: [
            {
                question: "What's included in your UI/UX design service?",
                answer:
                    "Research, user flows, wireframes, visual interface design, interactive prototypes and a design system or style guide, delivered in Figma and ready for development.",
            },
            {
                question: "Can you redesign our existing product?",
                answer:
                    "Yes. We audit your current website or app, find where users struggle, and redesign the experience while keeping what already works.",
            },
            {
                question: "Do you also develop the designs?",
                answer:
                    "Yes. Our designers and engineers work as one team, so we can take your product from design all the way to a launched website or app.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["dreamblend", "registration", "urban-guest"],
    },
];

// Focused pages: each targets one specific search and links back to its core service
const FOCUS_PAGES: ServicePage[] = [
    {
        slug: "ai-chatbot-development",
        updatedAt: "2026-12-12",
        parent: "ai-automation",
        name: "AI Chatbot Development",
        metaTitle: "AI Chatbot Development Company: Custom GPT Chatbots",
        metaDescription:
            "Flucks is an AI chatbot development company building custom GPT chatbots that answer from your own data, on your website, app, WhatsApp or Slack. Start now.",
        headline: "Custom AI chatbots that actually know your business.",
        intro:
            "As an AI chatbot development company, Flucks builds custom AI chatbots and assistants that answer from your own documents, products and policies, not from generic internet knowledge. Put one on your website, inside your app, on WhatsApp or in Slack, and hand conversations to a person whenever it should.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "What custom AI chatbot development involves",
            paragraphs: [
                "A generic chatbot can hold a conversation; a useful one knows your business. The difference is the data behind it. We connect the chatbot to your own content, such as help articles, product catalogues, policies, documents and databases, through a retrieval pipeline, so every answer comes from your material and can cite where it came from. When a question falls outside what it knows, it says so or hands the conversation to a person instead of guessing.",
                "We start by defining the chatbot's job: answering support questions, qualifying leads, helping staff find internal knowledge or guiding customers through a process. Then we connect your data, design the conversation and hand-off rules, and build and test it against real questions before anyone outside your team sees it. A focused chatbot on your existing content usually takes 3 to 6 weeks, including testing; bots connected to several internal systems take longer.",
                "One chatbot can run across your website widget, mobile app, WhatsApp Business, Slack, Teams or email, and can work in English, Hindi and other languages, by text or by voice. We choose the language model for your needs, whether OpenAI GPT models, other providers or open-source models, and keep your data private with providers that don't train on it or self-hosted options.",
                "After launch we watch real conversations, measure where answers fall short and keep tuning the content, retrieval and prompts. You get analytics on what people ask, which helps you improve your product and documentation too.",
                "Chatbots sit within our wider AI integration and automation work. If your main need is accurate answers over a large document collection, see our RAG development service.",
            ],
        },
        offerings: [
            {
                title: "Customer support chatbots",
                description:
                    "Bots that resolve common questions around the clock, look up orders and bookings, and pass complex cases to your team with full context.",
            },
            {
                title: "Sales & lead qualification",
                description:
                    "Assistants that answer product questions, recommend the right plan, capture lead details and book calls straight into your calendar.",
            },
            {
                title: "Internal knowledge assistants",
                description:
                    "A private assistant for your team that answers from handbooks, SOPs, wikis and past tickets, with links to the source.",
            },
            {
                title: "WhatsApp, Slack & multichannel",
                description:
                    "One chatbot brain deployed across your website widget, mobile app, WhatsApp Business, Slack, Teams or email.",
            },
            {
                title: "Voice & multilingual bots",
                description:
                    "Assistants that speak and understand English, Hindi and other languages, by text or by voice.",
            },
            {
                title: "Analytics & continuous tuning",
                description:
                    "Dashboards showing what people ask, where the bot struggles and what it resolves, so answers keep getting better.",
            },
        ],
        process: [
            { title: "Define", description: "We agree what the chatbot should handle, what it must never do, and when it hands off." },
            { title: "Connect your data", description: "Your documents, FAQs, product data and systems become its knowledge base." },
            { title: "Build & test", description: "We test it against real questions and measure accuracy before anyone sees it." },
            { title: "Launch & tune", description: "Go live on your channels, then review conversations and improve it every month." },
        ],
        stack: ["OpenAI", "Claude", "Gemini", "LangChain", "Vector databases", "WhatsApp Business API", "Next.js", "Node.js", "Python"],
        faqs: [
            {
                question: "How is a custom AI chatbot different from a regular chatbot?",
                answer:
                    "Older chatbots follow fixed scripts and break when a question is phrased differently. A custom AI chatbot understands natural language and answers from your own content, so it handles far more questions accurately and sounds like your brand.",
            },
            {
                question: "Will the chatbot make things up?",
                answer:
                    "We ground every answer in your own data using retrieval (RAG), show sources where useful, and set clear rules for what it shouldn't answer. When it isn't confident, it says so and hands over to a person.",
            },
            {
                question: "Can the chatbot work on WhatsApp and our website?",
                answer:
                    "Yes. The same chatbot can run on your website, inside your mobile app, on WhatsApp Business, Slack, Teams or email, so customers get consistent answers everywhere.",
            },
            {
                question: "How long does it take to build an AI chatbot?",
                answer:
                    "A focused chatbot on your existing content usually takes 3 to 6 weeks, including testing. Bots connected to several internal systems take longer, and you get a clear timeline before we start.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["flenzo", "videolab"],
    },
    {
        slug: "rag-development",
        updatedAt: "2026-12-12",
        parent: "ai-automation",
        name: "RAG Pipeline Development",
        metaTitle: "RAG Development Services: Chat With Your Data",
        metaDescription:
            "RAG development services from Flucks: retrieval-augmented generation pipelines that let AI answer accurately, with sources, from your documents and data.",
        headline: "RAG development: AI that answers from your own data.",
        intro:
            "Our RAG development services give AI models accurate answers from your own documents and data. Retrieval-augmented generation lets a model look things up before it answers, and we engineer the whole pipeline: ingestion, chunking, embeddings, search, permissions and evaluation, so answers are accurate, cited and safe to put in front of customers or staff.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "RAG development vs fine-tuning: why retrieval usually wins",
            paragraphs: [
                "When companies want AI to answer from their own knowledge, the first idea is often to fine-tune a model. For most question-answering use cases, retrieval-augmented generation is the better fit: the model stays general, and at question time it is given the most relevant passages from your documents to answer from. Your knowledge stays up to date the moment a document changes, answers can cite their source, and access permissions can be enforced per user. Fine-tuning still has its place for tone or specialised formats, and the two can be combined.",
                "Building a demo RAG system takes an afternoon; building one that's reliable takes engineering. The quality of the answers depends far more on retrieval than on the model: how documents are cleaned and split, how they're embedded, whether keyword and vector search are combined, and how results are re-ranked. We tune each of these to your content, whether that's PDFs, Word files, websites, Notion, Google Drive, Confluence or databases, and keep the index in sync automatically.",
                "We measure before we trust. Every pipeline we build comes with an evaluation set of real questions and expected answers, so accuracy is a number you can track, not a feeling. Permission-aware search makes sure people only get answers from documents they're allowed to see, and responses cite the exact document and section so they can be checked.",
                "Already have a RAG system that gives wrong or vague answers? Usually the fix is in retrieval, not the model. We measure where it fails and fix retrieval first, then prompts and the model. For privacy, we can use providers that don't train on your data, deploy in your own cloud account or run open-source models fully self-hosted.",
                "RAG often powers our AI chatbot development work and is part of our broader AI integration and automation services.",
            ],
        },
        offerings: [
            {
                title: "Document ingestion",
                description:
                    "PDFs, Word files, websites, Notion, Google Drive, Confluence and databases, cleaned, parsed and kept in sync automatically.",
            },
            {
                title: "Retrieval engineering",
                description:
                    "Chunking, embeddings, hybrid keyword and vector search, and re-ranking tuned to your content, so the right passage is found first.",
            },
            {
                title: "Permission-aware search",
                description:
                    "Users only get answers from documents they're allowed to see, matching the access rules you already have.",
            },
            {
                title: "Answers with sources",
                description:
                    "Responses that cite the exact document and section, so people can check them and trust them.",
            },
            {
                title: "Evaluation & accuracy testing",
                description:
                    "Test sets built from real questions that measure retrieval and answer quality before and after every change.",
            },
            {
                title: "Fixing an existing RAG system",
                description:
                    "Already have a RAG prototype that gives poor answers? We diagnose where retrieval fails and rebuild what's needed.",
            },
        ],
        process: [
            { title: "Audit your data", description: "We review your sources, formats, update frequency and access rules." },
            { title: "Prototype", description: "A working pipeline on a sample of your data, with accuracy measured." },
            { title: "Harden", description: "Scaling, permissions, monitoring, cost controls and automatic re-indexing." },
            { title: "Evaluate & improve", description: "Ongoing evaluation as your content and questions change." },
        ],
        stack: ["LangChain", "LlamaIndex", "OpenAI", "Claude", "pgvector", "Pinecone", "Qdrant", "Elasticsearch", "Python"],
        faqs: [
            {
                question: "What is RAG (retrieval-augmented generation)?",
                answer:
                    "RAG is a technique where an AI model first searches your own documents and data for relevant information, then uses what it found to write its answer. It makes AI accurate about your business without retraining a model.",
            },
            {
                question: "RAG or fine-tuning: which do we need?",
                answer:
                    "For answering questions from your documents, RAG is usually the better choice: it's cheaper, stays up to date as content changes and can cite sources. Fine-tuning suits changing a model's style or format. We'll recommend the right mix for your case.",
            },
            {
                question: "Our RAG chatbot gives wrong answers. Can you fix it?",
                answer:
                    "Usually, yes. Most problems come from how documents are split, searched or ranked rather than the model itself. We measure where it fails and fix retrieval first, then prompts and the model.",
            },
            {
                question: "Can the data stay private or on our own servers?",
                answer:
                    "Yes. We can use providers that don't train on your data, deploy in your own cloud account, or run open-source models fully self-hosted when needed.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["flenzo", "videolab"],
    },
    {
        slug: "workflow-automation",
        updatedAt: "2026-12-12",
        parent: "ai-automation",
        name: "Workflow Automation",
        metaTitle: "n8n Workflow Automation Agency: AI Automations",
        metaDescription:
            "Flucks is an n8n workflow automation agency: we automate data entry, approvals, reports and follow-ups across your tools with n8n, Make, Zapier and AI.",
        headline: "n8n and AI workflow automation for busy teams.",
        intro:
            "As a workflow automation agency, Flucks finds the repetitive, manual steps slowing your business down and automates them end to end with n8n, Make, Zapier or custom code, connecting your CRM, email, spreadsheets, databases and internal tools, with AI handling the parts that need judgement.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "n8n, Make, Zapier or custom code: choosing the right automation",
            paragraphs: [
                "The best automation tool depends on the job. No-code platforms like n8n, Make and Zapier are quick to build with and easy to change, which makes them ideal for most business workflows. n8n is a strong choice when you want more control: it can be self-hosted, handles complex branching and custom code steps, and keeps running costs predictable at higher volumes. Custom code suits very high volumes, complex logic or strict data rules, and many projects combine both.",
                "We start by mapping how work actually flows today and measuring the time each step takes, so you know the payoff in advance and automate the highest-value work first. Typical candidates are tasks that repeat often, follow clear rules or involve moving information between tools: data entry, lead routing, invoice processing, onboarding, reporting and follow-ups.",
                "AI makes automation useful for work that used to need a person to read something. Invoices, forms, contracts, emails and resumes can be read, classified and turned into structured data automatically. AI agents can research, draft and decide across your systems, with a person approving the steps that matter. Daily summaries, alerts and reports can be assembled from your tools and delivered to email, Slack or WhatsApp.",
                "Automations are only worth it if they keep running. We build in error handling, retries and alerts, document every workflow and monitor it after launch. Already running workflows that break? We audit them, repair the fragile parts, cut their running costs and add new steps or AI capabilities to what you already have.",
                "Workflow automation is part of our AI integration and automation services. In VideoLab, for example, we automated multi-speaker podcast production with synthetic voices, removing the need for manual voice recording.",
            ],
        },
        offerings: [
            {
                title: "Process mapping",
                description:
                    "We map how work actually flows today and rank each step by time saved, so you automate the highest-value work first.",
            },
            {
                title: "Custom automations",
                description:
                    "Workflows built in n8n, Make, Zapier or custom code, depending on scale, cost and how much control you need.",
            },
            {
                title: "AI document processing",
                description:
                    "Invoices, forms, contracts, emails and resumes read, classified and turned into structured data automatically.",
            },
            {
                title: "AI agents",
                description:
                    "Agents that research, draft, decide and act across your systems, with a person approving the steps that matter.",
            },
            {
                title: "Reports & notifications",
                description:
                    "Daily summaries, alerts and reports assembled from your tools and delivered to email, Slack or WhatsApp.",
            },
            {
                title: "Fixing & extending automations",
                description:
                    "We repair fragile workflows, cut their running costs and add new steps or AI capabilities to what you already run.",
            },
        ],
        process: [
            { title: "Map", description: "Shadow the process, measure the time it takes and find what to automate." },
            { title: "Design", description: "A clear workflow diagram with every tool, rule and hand-off agreed." },
            { title: "Automate", description: "Build, test on real cases and roll out with logging and error alerts." },
            { title: "Monitor", description: "Track runs, failures and savings, and extend the workflow over time." },
        ],
        stack: ["n8n", "Make", "Zapier", "OpenAI", "Claude", "LangGraph", "Python", "Node.js", "Google Workspace APIs"],
        faqs: [
            {
                question: "Which workflows are worth automating?",
                answer:
                    "Tasks that repeat often, follow clear rules or involve moving information between tools: data entry, lead routing, invoice processing, onboarding, reporting and follow-ups. We start by measuring time spent, so you know the payoff in advance.",
            },
            {
                question: "Do you use n8n, Zapier or custom code?",
                answer:
                    "Whichever fits. No-code tools like n8n, Make and Zapier are quick and easy to change; custom code suits high volumes, complex logic or strict data rules. Many projects combine both.",
            },
            {
                question: "Can you fix an automation that keeps breaking?",
                answer:
                    "Yes. We audit existing workflows, add error handling, retries and alerts, and rebuild the fragile parts so they run reliably.",
            },
            {
                question: "Will automation replace our team?",
                answer:
                    "It removes repetitive work so your team can focus on decisions, customers and growth. Important steps keep a person in the loop for approval.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["videolab", "flenzo"],
    },
    {
        slug: "website-redesign",
        updatedAt: "2026-12-12",
        parent: "web-development",
        name: "Website Redesign",
        metaTitle: "Website Redesign Services That Keep Your SEO",
        metaDescription:
            "Website redesign services from Flucks: a faster, modern site that converts better, with URLs, redirects and SEO protected so rankings stay. Request an audit.",
        headline: "Website redesign without losing what already works.",
        intro:
            "Our website redesign services turn outdated, slow or hard-to-update websites into fast, modern ones that convert better, while protecting your content, URLs and search rankings. Whether you need a visual refresh, a rebuild on a modern stack or both, we plan the move so nothing important is lost.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "Website redesign without losing your search rankings",
            paragraphs: [
                "The biggest risk in a redesign isn't the design, it's the move. Change URLs without redirects, drop page titles or lose structured data, and traffic can fall for months. So every redesign we run starts with an audit of the current site: design, speed, SEO, analytics and user behaviour, plus a full inventory of the pages that bring in visitors and enquiries.",
                "From there we decide what the project actually needs. If the code and platform are sound, a visual redesign with clearer structure and messaging is enough. If the site is slow, hard to edit or built on an outdated template or page builder, rebuilding on a modern stack such as Next.js with a headless CMS usually costs less over time. We'll recommend one after the audit, and explain why.",
                "During the rebuild we map every old URL to its new one, set up redirects and carry over metadata and structured data. Images, code and hosting are optimised so pages load fast and pass Google's Core Web Vitals. Messaging, calls to action and forms are reworked so more visitors turn into enquiries and sales. After launch we monitor Search Console and fix anything that slips.",
                "Most redesigns take 4 to 10 weeks, depending on the number of pages, content migration and new features. We migrate your existing content and can add features during the redesign, such as bookings, payments, a blog or a client portal.",
                "Website redesign is part of our web development services, and once the new site is live our website maintenance plans keep it fast and secure.",
            ],
        },
        offerings: [
            {
                title: "Website & UX audit",
                description:
                    "We review design, speed, SEO, analytics and user behaviour to find what's costing you visitors and enquiries.",
            },
            {
                title: "Visual redesign",
                description:
                    "A distinctive new look and clearer structure that reflects where your business is today.",
            },
            {
                title: "Rebuild on a modern stack",
                description:
                    "Move from slow templates, page builders or legacy code to a fast, maintainable stack like Next.js with a headless CMS.",
            },
            {
                title: "SEO-safe migration",
                description:
                    "URL mapping, redirects, metadata and structured data carried over, so you keep your rankings after launch.",
            },
            {
                title: "Speed & Core Web Vitals",
                description:
                    "Optimised images, code and hosting so pages load fast and pass Google's Core Web Vitals.",
            },
            {
                title: "Conversion improvements",
                description:
                    "Clearer messaging, calls to action and forms that turn more of your visitors into enquiries and sales.",
            },
        ],
        process: [
            { title: "Audit", description: "Analytics, SEO and UX review of your current site, with clear priorities." },
            { title: "Redesign", description: "New structure and visual design, reviewed and approved page by page." },
            { title: "Rebuild & migrate", description: "Development, content migration and redirects for every old URL." },
            { title: "Launch & measure", description: "Careful launch, search monitoring and before-and-after results." },
        ],
        stack: ["Next.js", "React", "TypeScript", "Headless CMS", "Tailwind CSS", "Figma", "Vercel", "Google Search Console"],
        faqs: [
            {
                question: "Will a redesign hurt our Google rankings?",
                answer:
                    "Not when it's done carefully. We map every old URL to its new one, set up redirects, keep metadata and structured data, and monitor Search Console after launch. Most sites gain traffic because the new one is faster and clearer.",
            },
            {
                question: "Do we need a full rebuild or just a new design?",
                answer:
                    "It depends on your current site. If the code and platform are sound, a visual redesign is enough. If it's slow, hard to edit or built on an outdated platform, rebuilding usually costs less over time. We'll recommend one after the audit.",
            },
            {
                question: "How long does a website redesign take?",
                answer:
                    "Most redesigns take 4 to 10 weeks, depending on the number of pages, content migration and features. You get a timeline with the proposal.",
            },
            {
                question: "Can you keep our content and add new features?",
                answer:
                    "Yes. We migrate your existing content and can add new features during the redesign, such as bookings, payments, a blog or a client portal.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["urban-guest", "registration", "dreamblend"],
    },
    {
        slug: "website-maintenance",
        updatedAt: "2026-12-12",
        parent: "web-development",
        name: "Website Maintenance",
        metaTitle: "Website Maintenance Services & App Support Plans",
        metaDescription:
            "Website maintenance services and app support from Flucks: updates, security patches, backups, monitoring, speed fixes and new features every month. Get started.",
        headline: "Website maintenance that keeps your product at its best.",
        intro:
            "Our website maintenance services look after websites, web apps and mobile apps after go-live, keeping them secure, fast and up to date, fixing issues before your users notice and shipping improvements every month. That includes products we didn't build.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "What a website maintenance plan covers",
            paragraphs: [
                "Websites and apps don't stay healthy on their own. Frameworks and plugins release security fixes, hosting changes, third-party APIs update, and small issues pile up until something breaks at the worst moment. A maintenance plan means engineers who know your codebase are watching it and fixing problems early.",
                "Every plan covers the essentials: software, framework and dependency updates with security fixes applied quickly and safely; uptime, error and performance monitoring with alerts; and regular, tested backups of code, content and databases with a clear plan to restore. On top of that come ongoing speed tuning, broken-link checks and technical SEO fixes to protect your search visibility, plus content updates, layout fixes and small improvements.",
                "Plans can also include monthly development time for new pages, integrations and features, so the product keeps improving instead of slowly ageing. Response times are agreed in your plan, and critical problems like a site being down are treated as top priority. Often monitoring lets us fix them before you notice.",
                "We maintain sites and apps we didn't build, too. We start with an audit of the code, hosting and security, fix anything urgent, then take over regular maintenance. For mobile apps we handle OS and library updates, crash fixes, store releases and new features for iOS and Android.",
                "Website maintenance sits within our web development services. If your site needs more than upkeep, see our website redesign service.",
            ],
        },
        offerings: [
            {
                title: "Updates & security patches",
                description:
                    "Frameworks, plugins and dependencies kept current, with security fixes applied quickly and safely.",
            },
            {
                title: "Monitoring & uptime",
                description:
                    "Uptime, error and performance monitoring with alerts, so problems are caught and fixed early.",
            },
            {
                title: "Backups & recovery",
                description:
                    "Regular, tested backups of code, content and databases, with a clear plan to restore quickly if anything goes wrong.",
            },
            {
                title: "Speed & SEO health",
                description:
                    "Ongoing performance tuning, broken-link checks and technical SEO fixes to protect your search visibility.",
            },
            {
                title: "Bug fixes & small changes",
                description:
                    "Content updates, layout fixes and small improvements handled by engineers who already know your codebase.",
            },
            {
                title: "New features",
                description:
                    "Monthly development time for new pages, integrations and features as your business grows.",
            },
        ],
        process: [
            { title: "Onboard", description: "Code, hosting and access review, plus a health report of what needs attention." },
            { title: "Stabilise", description: "Urgent fixes, monitoring, backups and security hardening put in place." },
            { title: "Maintain", description: "Regular updates, checks and requested changes on an agreed schedule." },
            { title: "Report & improve", description: "Monthly reports on uptime, speed and work done, with suggested next steps." },
        ],
        stack: ["Next.js", "React", "WordPress", "Node.js", "React Native", "Vercel", "AWS", "Sentry", "Cloudflare"],
        faqs: [
            {
                question: "Do you maintain websites you didn't build?",
                answer:
                    "Yes. We start with an audit of the code, hosting and security, fix anything urgent, then take over regular maintenance and improvements.",
            },
            {
                question: "What's included in website maintenance?",
                answer:
                    "Software and security updates, uptime and error monitoring, backups, speed and SEO checks, bug fixes, content changes and development time for improvements, depending on your plan.",
            },
            {
                question: "Do you also maintain mobile apps?",
                answer:
                    "Yes. We handle OS and library updates, crash fixes, store releases and new features for iOS and Android apps.",
            },
            {
                question: "How quickly do you respond to issues?",
                answer:
                    "Response times are agreed in your plan. Critical problems like a site being down are treated as top priority, and monitoring often lets us fix them before you notice.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["urban-guest", "registration"],
    },
    {
        slug: "web-development-company-india",
        updatedAt: "2026-12-12",
        parent: "web-development",
        name: "Development Company in India",
        metaTitle: "Offshore Web & App Development Company in India",
        metaDescription:
            "Hiring a web development company in India? Flucks gives teams in the US, UK, Europe and the Gulf overlap hours, clear contracts and full code ownership.",
        headline: "A web and app development company in India for global teams.",
        intro:
            "Flucks is a web and app development company in India, set up to work with startups and businesses anywhere in the world. You get a dedicated team of designers and engineers, clear communication with overlap in your time zone and the quality bar of a top product studio, at India's cost advantage.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "Why hire a web development company in India, and how to do it well",
            paragraphs: [
                "India has one of the world's deepest pools of software engineers, and costs are lower than in the US or Europe. That advantage only holds if the work is reliable, which is why the way you hire matters more than the country. Individual freelancers can be excellent, but a project then depends on one person's availability. Working with a structured studio gives you India's cost advantage with the process, accountability and continuity of a proper team.",
                "Distance is mostly a communication problem, and it's solved with routine. Before a project starts we agree overlap hours with your team, whether you're in the UK, Europe, the US or the Middle East, plus a cadence of calls and demos. Progress, decisions and documentation live in shared tools, so you always know where things stand without chasing anyone, and you see working software every week.",
                "Contracts should be boring and clear. You get a written scope and estimate before committing, either as a fixed-scope proposal or a monthly team estimate. Once the project is paid for, you own the source code, designs and all project assets, and we're happy to sign an NDA before we start. At handover you get the code, documentation and access to every account.",
                "We cover the full range of work a growing product needs: custom web development, mobile app development for iOS and Android, MVP development for new products, AI chatbots, RAG pipelines and workflow automation, and UI/UX design. Our projects include Urban Guest, Flenzo, Dreamblend and a social music app, each designed and built end to end by the same team.",
                "If you're comparing development partners in India, ask each one how they handle time zones, who owns the code and what happens if a key person leaves. We're glad to answer all three on a first call.",
            ],
        },
        offerings: [
            {
                title: "Dedicated team",
                description:
                    "Designers, frontend and backend engineers and QA who work together daily, with one point of contact, not a chain of freelancers.",
            },
            {
                title: "Fixed scope or monthly team",
                description:
                    "A fixed-scope proposal for well-defined projects, or a monthly team for ongoing product work, so you know the cost before committing.",
            },
            {
                title: "Time-zone overlap",
                description:
                    "Overlap hours agreed with your team, regular video calls and demos, and progress you can check in shared tools at any time.",
            },
            {
                title: "You own the code",
                description:
                    "Once the project is paid for, the source code, designs and all project assets are yours, and we can sign an NDA before we start.",
            },
            {
                title: "Written scope & documentation",
                description:
                    "Scope, milestones, decisions and handover documentation kept in writing, so nothing depends on memory or one person.",
            },
            {
                title: "Long-term support",
                description:
                    "Maintenance, new features and scaling after launch, with the same people who built it.",
            },
        ],
        process: [
            { title: "Talk", description: "A call to understand your goals, followed by a written scope and estimate." },
            { title: "Plan", description: "Milestones, team, communication cadence and time-zone overlap agreed upfront." },
            { title: "Build", description: "Weekly demos, shared progress boards and direct access to the team." },
            { title: "Launch & support", description: "Release, handover with documentation, and ongoing support." },
        ],
        stack: ["Next.js", "React", "React Native", "Flutter", "Node.js", "Python", "PostgreSQL", "OpenAI", "AWS"],
        faqs: [
            {
                question: "Why hire a development company in India?",
                answer:
                    "India has a deep pool of strong engineers and lower costs than the US or Europe. Working with a structured studio rather than individual freelancers gives you that advantage with the reliability, process and accountability of a proper team.",
            },
            {
                question: "How do you work with clients in other time zones?",
                answer:
                    "We agree overlap hours with your team, hold regular video calls and demos, and keep progress, decisions and documentation in shared tools, so you always know where things stand.",
            },
            {
                question: "Who owns the code and designs?",
                answer:
                    "You do. Once the project is paid for, you own the source code, designs and all project assets, and we can sign an NDA before we start.",
            },
            {
                question: "What does a project with Flucks cost?",
                answer:
                    "It depends on scope. After a short discovery call we send a fixed-scope proposal or a monthly team estimate, so you know the cost before committing.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["urban-guest", "flenzo", "dreamblend", "music-streaming"],
    },
    {
        slug: "web-app-development-dubai",
        updatedAt: "2026-12-12",
        parent: "web-development",
        name: "Web & App Development for Dubai",
        metaTitle: "Web & App Development for Dubai and UAE Businesses",
        metaDescription:
            "Web and app development for Dubai and UAE businesses: English and Arabic (RTL) websites, mobile apps and AI chatbots, built by Flucks in India. Get a quote.",
        headline: "Web and app development for businesses in Dubai and the UAE.",
        intro:
            "Flucks designs and builds websites, mobile apps and AI chatbots for businesses in Dubai and across the UAE, in English and Arabic. We're an India-based team just 90 minutes ahead of Dubai, so we share almost your whole working day.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate
        overview: {
            heading: "Working with a web development company outside Dubai",
            paragraphs: [
                "We're not a Dubai agency with a local office, and we won't pretend to be. Flucks is a team of designers and engineers in India, and that's a practical advantage for UAE businesses: India is only 90 minutes ahead of Dubai, so our working days overlap almost entirely, and the cost of a full team is lower than hiring the same people locally.",
                "Bilingual products are part of the job in the UAE. We build websites and apps in English and Arabic with proper right-to-left (RTL) layouts: mirrored navigation, Arabic typography that's readable on every screen, and content structures that keep both languages in step, so the Arabic version is never an afterthought.",
                "The work itself is the same we do for every client: custom web development in Next.js and React, mobile apps for iOS and Android, MVPs for new products, and AI chatbots and automations that answer customers and move data between your tools. Projects such as Urban Guest, a property discovery platform, and Flenzo, an AI maintenance dispatch system, show the kind of platforms we build.",
                "Working remotely only works with routine. Before we start, we agree a scope, a timeline and a cadence of calls and demos with your team. Progress, decisions and documentation live in shared tools, and you see working software every week, so you always know where the project stands.",
                "You own everything we build for you: the source code, designs and accounts, handed over with documentation at the end of the project. If you're comparing web development companies for a project in Dubai, we're happy to talk it through on a short call.",
            ],
        },
        offerings: [
            {
                title: "Bilingual websites (English & Arabic)",
                description:
                    "Marketing sites and web platforms with full right-to-left Arabic layouts, built in Next.js and fast on every device.",
            },
            {
                title: "Mobile apps",
                description:
                    "iOS and Android apps in React Native or Flutter, with Arabic support, push notifications, payments and analytics.",
            },
            {
                title: "AI chatbots",
                description:
                    "Chatbots that answer customers on your website or WhatsApp in English and Arabic, trained on your own content.",
            },
            {
                title: "MVPs for new ventures",
                description:
                    "A focused first version of your product, designed and built to launch and learn quickly, then grow without a rewrite.",
            },
            {
                title: "Workflow automation",
                description:
                    "Automations that connect your CRM, forms, sheets and messaging tools, so enquiries and bookings flow without manual work.",
            },
            {
                title: "Support after launch",
                description:
                    "Maintenance, updates and new features from the same team that built your product.",
            },
        ],
        process: [
            { title: "Talk", description: "A call to understand your business and goals, then a written scope and estimate." },
            { title: "Design", description: "Interfaces in English and Arabic, reviewed together before we build." },
            { title: "Build", description: "Weekly demos during your working hours, with progress you can follow any time." },
            { title: "Launch & support", description: "Release, handover with documentation, and ongoing support." },
        ],
        stack: ["Next.js", "React", "React Native", "Flutter", "Node.js", "PostgreSQL", "OpenAI", "n8n"],
        faqs: [
            {
                question: "Do you have an office in Dubai?",
                answer:
                    "No. Flucks is based in India and works with UAE businesses remotely. India is only 90 minutes ahead of Dubai, so we share almost the whole working day, and we hold regular video calls and demos throughout the project.",
            },
            {
                question: "Can you build Arabic and right-to-left websites?",
                answer:
                    "Yes. We build websites and apps in English and Arabic with full right-to-left layouts, Arabic typography and a content structure that keeps both languages in step.",
            },
            {
                question: "Can you build an AI chatbot that speaks Arabic?",
                answer:
                    "Yes. Modern language models handle Arabic well, so we can build chatbots that answer in English and Arabic from your own content, on your website or connected to messaging channels.",
            },
            {
                question: "How do payments and contracts work?",
                answer:
                    "You get a written scope and estimate before committing, as a fixed-scope proposal or a monthly team. Once the project is paid for, you own the source code, designs and all project assets, and we can sign an NDA before we start.",
            },
            TEAM_FAQ,
        ],
        relatedProjects: ["urban-guest", "flenzo", "dreamblend"],
    },
    {
        slug: "software-development-europe",
        updatedAt: "2026-12-12",
        parent: "web-development",
        name: "Software Development for Europe & UK",
        metaTitle: "Software Development Partner for UK & European Teams",
        metaDescription:
            "A software development partner for UK and European teams: web apps, mobile apps and AI built with GDPR in mind, by a team in India. Book a call with Flucks.",
        headline: "A software development partner for teams in the UK and Europe.",
        intro:
            "Flucks is a design and engineering team in India building web apps, mobile apps and AI products for startups and businesses in the UK and Europe. Our afternoons are your mornings, and every project is run with clear scope, weekly demos and GDPR in mind.",
        // TODO(owner-review): overview copy drafted for SEO; check every sentence is accurate, especially the GDPR and DPA commitments
        overview: {
            heading: "Nearshore quality, offshore cost: outsourcing software development to India",
            paragraphs: [
                "European teams usually look offshore for one reason: senior engineering talent at a cost that a local hire can't match. The risk is everything around the code, from communication and time zones to data protection and who owns the result. Flucks is set up to remove those risks, so you get the cost advantage of a team in India with the working habits of a nearby partner.",
                "India is 3.5 to 5.5 hours ahead of the UK and continental Europe, depending on the season, so your morning overlaps with our afternoon every working day. We use that window for calls, reviews and decisions, and keep progress, documentation and demos in shared tools so the rest of the day is never a black box.",
                "Data protection is part of the build, not a checklist at the end. We design with GDPR principles in mind, collecting only the data a feature needs, adding clear consent where it's required and hosting in EU regions when you need data to stay in Europe. We're happy to sign your data processing agreement and NDA before we start.",
                "The work covers the full product: custom web development in Next.js and React, mobile apps for iOS and Android, MVP development for new products, and AI features such as chatbots, RAG pipelines and workflow automation. Multilingual sites for several European markets are built in from the start rather than bolted on later.",
                "Every engagement starts with a written scope and estimate, either fixed-scope or as a monthly team, and ends with a clean handover: source code, designs, documentation and access to every account, all owned by you.",
            ],
        },
        offerings: [
            {
                title: "Web apps & platforms",
                description:
                    "Custom web applications, SaaS products and dashboards in Next.js and Node.js, built to scale and easy to hand over.",
            },
            {
                title: "Mobile apps",
                description:
                    "iOS and Android apps in React Native or Flutter, from first release to ongoing updates in the app stores.",
            },
            {
                title: "AI features & automation",
                description:
                    "Chatbots, RAG pipelines and workflow automations, with data handling designed around your privacy requirements.",
            },
            {
                title: "Multilingual websites",
                description:
                    "Sites in several European languages with clean URLs per language, translated content workflows and fast pages in every market.",
            },
            {
                title: "Privacy by design",
                description:
                    "Data minimisation, consent where it's needed and EU hosting when required, with a DPA and NDA signed before we start.",
            },
            {
                title: "Long-term team",
                description:
                    "A stable team that keeps building with you after launch, as a monthly engagement or project by project.",
            },
        ],
        process: [
            { title: "Talk", description: "A call in your morning to understand the goals, then a written scope and estimate." },
            { title: "Plan", description: "Milestones, team and a fixed daily overlap window agreed upfront." },
            { title: "Build", description: "Weekly demos, shared progress boards and direct access to the engineers." },
            { title: "Launch & support", description: "Release, handover with documentation, and ongoing support." },
        ],
        stack: ["Next.js", "React", "React Native", "Flutter", "Node.js", "Python", "PostgreSQL", "AWS", "OpenAI"],
        faqs: [
            {
                question: "How much time-zone overlap will we have?",
                answer:
                    "India is 3.5 to 5.5 hours ahead of the UK and continental Europe, depending on the season. Your morning overlaps with our afternoon every working day, and we schedule calls, reviews and demos in that window.",
            },
            {
                question: "Do you work to GDPR requirements?",
                answer:
                    "Yes. We design with GDPR principles in mind: collecting only the data a feature needs, adding consent where it's required and hosting in EU regions when your data must stay in Europe. We can sign your data processing agreement before we start.",
            },
            {
                question: "Can you build a multilingual website?",
                answer:
                    "Yes. We build multilingual sites with a clean URL for each language, correct language tags for search engines and a content workflow that keeps every language up to date.",
            },
            {
                question: "Who owns the code?",
                answer:
                    "You do. Once the project is paid for, you own the source code, designs and all project assets, and we can sign an NDA before we start.",
            },
            TEAM_FAQ,
        ],
        relatedProjects: ["flenzo", "videolab", "dreamblend"],
    },
    {
        slug: "hire-developers-india",
        updatedAt: "2026-12-12",
        parent: "web-development",
        name: "Hire Developers in India",
        metaTitle: "Hire Dedicated Developers in India: Web, App & AI",
        metaDescription:
            "Hire dedicated developers in India from Flucks: Next.js, React Native, Node.js and AI engineers who join your team, backed by a studio. Tell us who you need.",
        headline: "Hire dedicated developers in India, backed by a whole studio.",
        intro:
            "Need more engineering capacity without a long hiring process? Flucks gives you dedicated web, mobile and AI developers in India who work inside your team, your tools and your sprints, with designers, QA and senior engineers from our studio behind them.",
        // TODO(owner-review): overview copy drafted for SEO; confirm the engagement models (dedicated, part-time, team extension) are ones you offer
        overview: {
            heading: "How to hire developers in India without the usual risks",
            paragraphs: [
                "Hiring developers in India can give you excellent engineers at a fraction of local salaries, but the usual routes each carry a risk. Freelance marketplaces depend on one person's availability, and large outsourcing firms often rotate people between projects. Hiring dedicated developers through a studio sits in between: the developer is yours full-time, and a team stands behind them.",
                "Our developers join your workflow rather than asking you to adopt ours. They work in your repository, your project tracker and your chat, attend your stand-ups in an agreed overlap window, and follow your code review process. You direct the work day to day, while we handle everything around it, from equipment and payroll to continuity if someone is away.",
                "We work across the stack our own projects run on: Next.js and React for the web, React Native and Flutter for mobile apps, Node.js and Python on the backend, and AI engineering with language models, RAG pipelines and tools such as n8n. When a task needs design or QA, our designers and testers can join for as long as it takes.",
                "You can start with one developer and grow into a small team, or bring us in for a fixed period to clear a backlog or ship a release. Every engagement has a written agreement covering hours, notice and code ownership, and everything the developer writes for you belongs to you.",
                "If you're not sure whether you need a dedicated developer or a full project team, tell us what you're building. We'll recommend the setup that fits, even if it's smaller than you expected.",
            ],
        },
        offerings: [
            {
                title: "Web developers",
                description:
                    "Next.js, React and TypeScript developers for marketing sites, web apps, dashboards and SaaS products.",
            },
            {
                title: "Mobile app developers",
                description:
                    "React Native and Flutter developers for iOS and Android apps, from new features to app store releases.",
            },
            {
                title: "Backend developers",
                description:
                    "Node.js and Python engineers for APIs, databases, integrations and the infrastructure behind your product.",
            },
            {
                title: "AI engineers",
                description:
                    "Engineers who build chatbots, RAG pipelines and LLM features, and automate workflows with n8n and custom code.",
            },
            {
                title: "Designers & QA on demand",
                description:
                    "UI/UX designers and testers from our studio who join when the work needs them, without a separate hire.",
            },
            {
                title: "Team extension",
                description:
                    "Start with one developer and grow into a small cross-functional team as your roadmap expands.",
            },
        ],
        process: [
            { title: "Brief", description: "Tell us the role, the stack and how you work; we confirm fit and availability." },
            { title: "Match", description: "We propose developers from our team and you meet them before deciding." },
            { title: "Onboard", description: "Access to your tools, an agreed overlap window and a first task in week one." },
            { title: "Scale", description: "Add people, change roles or move to a project team as your needs change." },
        ],
        stack: ["Next.js", "React", "TypeScript", "React Native", "Flutter", "Node.js", "Python", "PostgreSQL", "OpenAI", "n8n"],
        faqs: [
            {
                question: "Will the developer work only on my project?",
                answer:
                    "Yes. A dedicated developer works on your project for the agreed hours, inside your tools and process, rather than being shared across several clients.",
            },
            {
                question: "Can I interview the developer first?",
                answer:
                    "Yes. We propose developers from our team and you meet them before deciding, so you know who you're working with from day one.",
            },
            {
                question: "What if the developer is away or leaves?",
                answer:
                    "You're hiring through a studio, not an individual. Our team knows the stack and the work, so we can cover absences and hand over properly if anything changes.",
            },
            {
                question: "Who owns the code the developer writes?",
                answer:
                    "You do. Everything written for your project belongs to you, and the agreement says so. We can sign an NDA before we start.",
            },
            TEAM_FAQ,
            LOCATION_FAQ,
        ],
        relatedProjects: ["flenzo", "music-streaming", "videolab"],
    },
];

export const ALL_SERVICE_PAGES: ServicePage[] = [...SERVICE_PAGES, ...FOCUS_PAGES];

export const getServicePage = (slug: string) => ALL_SERVICE_PAGES.find((page) => page.slug === slug) ?? null;

/** Focused pages that sit under a core service */
export const focusPagesOf = (slug: string) => FOCUS_PAGES.filter((page) => page.parent === slug);

/**
 * Where to go next from a service page: a core page lists its focused pages, then the other core
 * services; a focused page lists its parent, its siblings, then the other core services.
 */
export const relatedServicePages = (page: ServicePage): ServicePage[] => {
    const parent = page.parent ? getServicePage(page.parent) : null;
    const family = parent
        ? [parent, ...focusPagesOf(parent.slug).filter((other) => other.slug !== page.slug)]
        : focusPagesOf(page.slug);
    const otherCore = SERVICE_PAGES.filter((other) => other.slug !== page.slug && other.slug !== parent?.slug);
    return [...family, ...otherCore];
};

/** The service pages a case study belongs to, for links from /works/<slug> */
export const servicesForProject = (projectSlug: string) =>
    SERVICE_PAGES.filter((page) => page.relatedProjects.includes(projectSlug));

// Content for the two guide pages: the MVP cost guide (/mvp-development-cost) and our process
// (/process). They use the same section layout as the service pages.
// TODO(owner-review): both pages were drafted for SEO from facts already on the site; check every sentence.

export const GUIDES_UPDATED_AT = { cost: "2026-12-12", process: "2026-12-12" };

export const MVP_COST = {
    metaTitle: "MVP Development Cost: What Drives the Price of an MVP",
    metaDescription:
        "How much does MVP development cost? See what drives the price of an MVP, how long it takes and how to spend less without cutting corners. Get an estimate.",
    eyebrow: "MVP cost guide",
    headline: "What does MVP development really cost?",
    intro:
        "The honest answer is that it depends on what you build, but not in a mysterious way. A handful of decisions set the price of an MVP, and once you know them you can control the budget instead of guessing at it.",
    drivers: [
        {
            title: "Scope",
            description:
                "The number of user journeys, roles and screens is the biggest cost driver. A focused MVP solves one problem for one kind of user, and costs a fraction of a feature-complete product.",
        },
        {
            title: "Platforms",
            description:
                "A web app, an iOS and Android app, or both. Cross-platform tools such as React Native and Flutter keep mobile costs down, but every extra platform still adds work.",
        },
        {
            title: "Integrations",
            description:
                "Payments, maps, calendars, CRMs and third-party APIs each add build and testing time, especially when the other side's documentation is thin.",
        },
        {
            title: "AI features",
            description:
                "Chatbots, RAG over your documents and LLM-powered features add design, evaluation and ongoing usage costs, so they're worth scoping carefully.",
        },
        {
            title: "Design depth",
            description:
                "A clean interface built on a solid design system costs less than a fully custom brand experience with bespoke illustration and motion.",
        },
        {
            title: "Admin & operations",
            description:
                "Dashboards, roles, moderation and reporting for your own team are easy to forget and can be a large share of the work.",
        },
    ],
    estimateSteps: [
        { title: "Discovery call", description: "We learn the problem, the users and the outcome you need from version one." },
        { title: "Scoping workshop", description: "Together we cut the feature list to the smallest product that proves the idea." },
        { title: "Written estimate", description: "A fixed-scope proposal with milestones, timeline and cost, before you commit." },
        { title: "Build & review", description: "Weekly releases you can try, so the budget is spent on what users need." },
    ],
    overview: {
        heading: "How to spend less on an MVP without cutting corners",
        paragraphs: [
            "Most MVP budgets are spent on features nobody needed yet. The cheapest line of code is the one you never write, so the most valuable work happens before development starts: agreeing who the first users are, which single problem the product must solve for them, and the smallest set of features that proves it. Everything else goes on a list for version two.",
            "Timeline and cost move together. Most MVPs we build take 6 to 16 weeks, depending on the platform and features, and the scope and timeline are agreed in writing before we start. A focused web MVP sits at the short end; a product with mobile apps, several user roles and AI features sits at the long end.",
            "Cheap can be expensive. An MVP built as a throwaway prototype often has to be rebuilt from scratch once it finds users, which costs more than building it properly the first time. We build on proven foundations such as Next.js, React Native and PostgreSQL, so version one can grow into version two without a rewrite.",
            "Plan for the running costs too. Hosting, app store accounts, third-party services and AI usage are small at launch but grow with your users. We list them in every estimate so there are no surprises after launch.",
            "The fastest way to a real number is a short conversation about your idea. After a discovery call we send a written, fixed-scope estimate, so you know the cost before committing.",
        ],
    },
    faqs: [
        {
            question: "How long does it take to build an MVP?",
            answer:
                "Most MVPs we build take 6 to 16 weeks, depending on the platform and features. We agree the scope and timeline in writing before we start.",
        },
        {
            question: "Is it cheaper to build an MVP in India?",
            answer:
                "Usually, yes. Engineering costs in India are lower than in the US or Europe. What matters is getting that advantage with a reliable team, written scope and code you own, rather than relying on a single freelancer.",
        },
        {
            question: "Do you offer fixed-price MVP development?",
            answer:
                "Yes. After a discovery call and scoping we send a fixed-scope proposal with milestones, timeline and cost, so you know the price before committing.",
        },
        {
            question: "What costs come after launch?",
            answer:
                "Hosting, app store accounts, third-party services and AI usage, plus any new features you decide to build. We list the running costs in every estimate so there are no surprises.",
        },
    ],
};

export const PROCESS = {
    metaTitle: "Our Process: How We Design, Build and Launch Products",
    metaDescription:
        "How Flucks works, from discovery and design to weekly builds, launch and support: written scope, demos every week and code you own. See how a project runs.",
    eyebrow: "How we work",
    headline: "A clear process, from first call to long after launch.",
    intro:
        "Every Flucks project follows the same rhythm, whether it's a website, a mobile app, an MVP or an AI automation. You always know what we're working on, what comes next and what it costs.",
    steps: [
        {
            title: "Discover",
            description:
                "We map your goals, users and requirements into a clear written scope and plan, with a fixed-scope proposal or a monthly team estimate.",
        },
        {
            title: "Design",
            description:
                "Wireframes, visual design and a clickable prototype you review and approve before any code is written.",
        },
        {
            title: "Build",
            description:
                "Engineering in short cycles with demos every week, so you see working software and can adjust priorities as you learn.",
        },
        {
            title: "Launch & grow",
            description:
                "Testing, deployment, handover with documentation, then support, improvements and new features as you grow.",
        },
    ],
    principles: [
        {
            title: "Written scope first",
            description:
                "Before any work starts you get a written scope, timeline and estimate, so you know exactly what you're paying for.",
        },
        {
            title: "Weekly demos",
            description:
                "You see working software every week, not a big reveal at the end, and can change course while it's still cheap.",
        },
        {
            title: "One point of contact",
            description:
                "Designers, engineers and QA work together daily, with one person who keeps you updated and answers your questions.",
        },
        {
            title: "Shared tools",
            description:
                "Progress, decisions and documentation live in shared tools you can check at any time, from any time zone.",
        },
        {
            title: "You own the code",
            description:
                "Once the project is paid for, the source code, designs and all project assets are yours, with an NDA if you need one.",
        },
        {
            title: "Support after launch",
            description:
                "The team that built your product keeps it secure, fast and up to date, and builds what comes next.",
        },
    ],
    overview: {
        heading: "Why process matters more than the tech stack",
        paragraphs: [
            "Most software projects that go wrong don't fail because of the technology. They fail because the scope was unclear, feedback came too late or nobody knew who was responsible for what. A good process makes those problems visible early, while they're still cheap to fix.",
            "That's why we start every project in writing. Discovery turns your goals into a scope, a set of user journeys and a plan, and design turns that plan into screens you can click through before development starts. By the time we write code, everyone agrees on what we're building.",
            "During the build you see progress every week. Short cycles and regular demos mean you're never waiting months to find out whether the product works, and priorities can shift as you learn from real users. Quality assurance runs alongside development rather than at the end.",
            "Launch isn't the finish line. After release we hand over the code, documentation and access to every account, then stay on to monitor, fix, improve and build the next version with you, as the same team that built the first one.",
        ],
    },
    faqs: [
        {
            question: "How involved do I need to be during the project?",
            answer:
                "We need your input at key checkpoints, such as scope, design approval and weekly demos, but we handle the heavy lifting in between.",
        },
        {
            question: "How do you keep me updated?",
            answer:
                "Through weekly demos, a shared progress board and one point of contact who answers your questions, so you always know where the project stands.",
        },
        {
            question: "Can priorities change during the project?",
            answer:
                "Yes. Building in short cycles means we can adjust priorities as you learn. If a change affects the scope or budget, we agree it with you in writing first.",
        },
        {
            question: "What happens after launch?",
            answer:
                "We hand over the code, documentation and access to every account, then offer ongoing support, maintenance and new features from the same team.",
        },
    ],
};

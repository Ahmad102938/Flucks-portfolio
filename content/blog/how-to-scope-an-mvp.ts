import type { BlogPost } from "./types";

// TODO(owner-review): draft written for SEO; check every claim, then set draft: false and the real publishedAt
export const howToScopeAnMvp: BlogPost = {
    slug: "how-to-scope-an-mvp",
    draft: true,
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    category: "MVP development",
    title: "How to scope an MVP: what to build first, and what to leave out",
    metaTitle: "How to Scope an MVP: What to Build First (and Cut)",
    metaDescription:
        "A practical guide to scoping an MVP: find your first users, pick the one problem to solve and cut features without cutting quality. Read the step-by-step guide.",
    excerpt:
        "Most MVPs run over budget before a line of code is written, because the scope was never really decided. Here's how to decide it.",
    relatedServices: ["mvp-development", "product-design", "web-development"],
    sections: [
        {
            id: "why-scope-matters",
            heading: "Why scope decides everything",
            blocks: [
                "A minimum viable product has one job: to find out, quickly and cheaply, whether real people want what you're building. Every feature you add makes that answer slower and more expensive to get, and makes the result harder to read, because you no longer know which part of the product people actually responded to.",
                "That's why scoping is the most valuable work in an MVP project. The cheapest line of code is the one you never write, and the decisions you make in the first week set the budget, the timeline and how much you'll learn from launch. Our [MVP cost guide](/mvp-development-cost) shows how directly scope drives the price.",
            ],
        },
        {
            id: "start-with-users",
            heading: "Start with one kind of user",
            blocks: [
                "Most products eventually serve several kinds of people: customers and admins, buyers and sellers, patients and clinics. An MVP should pick the one whose problem matters most and design for them alone. The others get the simplest workable tool, which is often a spreadsheet, an email or a manual process you run yourself.",
                "Write down who that first user is in a sentence or two: what they're trying to do, what they use today and why it frustrates them. If you can't name real people who fit that description, talk to some before you build anything.",
            ],
        },
        {
            id: "one-problem",
            heading: "Pick the one problem the product must solve",
            blocks: [
                "Now describe the single outcome your first user needs. Not a list of features, but a change in their day: they find a room in minutes instead of days, or a maintenance request reaches the right technician without three phone calls. That outcome is your MVP's definition of success.",
                "Then map the shortest journey that delivers it, screen by screen. Anything that isn't on that path goes on a list for later. Settings pages, social features, detailed analytics and edge-case flows almost always belong on the later list.",
            ],
        },
        {
            id: "cutting-features",
            heading: "How to cut features without cutting quality",
            blocks: [
                "Cutting scope doesn't mean building badly. An MVP should be small, not fragile. A few rules of thumb help you cut in the right places:",
                [
                    "Replace features with manual work. If you can handle something by hand for your first hundred users, do that and automate it later.",
                    "Use proven services for solved problems: authentication, payments, email and maps don't need to be built from scratch.",
                    "Support one platform first. A responsive web app or a single cross-platform mobile app is usually enough to learn from.",
                    "Keep the admin side simple. A basic internal dashboard beats a polished one nobody outside your team will see.",
                    "Don't cut the foundations. A sensible data model, security basics and a maintainable codebase are what let version one grow into version two without a rewrite.",
                ],
            ],
        },
        {
            id: "write-it-down",
            heading: "Write the scope down",
            blocks: [
                "A scope only works if everyone reads it the same way. Before development starts, you should have a written document with the target user, the core journey, the features in and out of version one, the platforms, the integrations and how you'll measure success. Clickable designs of the core journey make it concrete, and are far cheaper to change than code.",
                "With that in place, a development team can give you a fixed-scope estimate and a realistic timeline. Most MVPs we build take 6 to 16 weeks, depending on platform and features.",
            ],
        },
        {
            id: "after-launch",
            heading: "Plan what happens after launch",
            blocks: [
                "Launch is where the learning starts. Decide in advance what you'll measure, how you'll talk to early users and how often you'll release improvements. The features you cut will compete with what users actually ask for, and the second list is usually the better one.",
                "If you'd like help turning an idea into a scope you can build, our [MVP development](/services/mvp-development) team starts every project with exactly this kind of workshop.",
            ],
        },
    ],
};

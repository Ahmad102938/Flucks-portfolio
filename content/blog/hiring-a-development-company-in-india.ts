import type { BlogPost } from "./types";

// TODO(owner-review): draft written for SEO; check every claim, then set draft: false and the real publishedAt
export const hiringDevelopmentCompanyIndia: BlogPost = {
    slug: "hiring-a-development-company-in-india",
    draft: true,
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    category: "Working with us",
    title: "Hiring a development company in India: a checklist for teams abroad",
    metaTitle: "Hiring a Development Company in India: A Checklist",
    metaDescription:
        "Planning to hire a web or app development company in India? Use this checklist on time zones, contracts, code ownership and quality to choose the right partner.",
    excerpt:
        "India has a deep pool of strong engineers. Whether outsourcing works for you depends less on the country than on the questions you ask before you sign.",
    relatedServices: ["web-development-company-india", "hire-developers-india", "software-development-europe"],
    sections: [
        {
            id: "why-india",
            heading: "Why teams hire developers in India",
            blocks: [
                "India has one of the largest pools of software engineers in the world, strong English across the industry and costs well below those in the US, the UK or Europe. For startups and growing businesses, that can mean a full product team for the cost of one or two local hires.",
                "The risks are real too: communication gaps, unclear contracts, quality that varies between people and projects that depend on one person. A good partner is set up to remove those risks. This checklist helps you tell the difference.",
            ],
        },
        {
            id: "work",
            heading: "1. Look at real work",
            blocks: [
                "Ask for case studies of products they designed and built, not just screenshots. Look for live products you can use, clear explanations of the problem and the approach, and work close to what you need, whether that's a web app, a mobile app or an AI feature.",
            ],
        },
        {
            id: "team",
            heading: "2. Understand who will do the work",
            blocks: [
                "Ask who will be on your project and whether they work together day to day. A studio with designers, engineers and QA in one team is more reliable than a chain of freelancers, because the project doesn't stop when one person is away. Ask how they handle absences and handovers.",
            ],
        },
        {
            id: "time-zones",
            heading: "3. Agree how you'll communicate",
            blocks: [
                "India is about 1.5 hours ahead of the UAE, 3.5 to 5.5 hours ahead of the UK and Europe and 9.5 to 13.5 hours ahead of the US, depending on location and season. Distance is manageable with routine:",
                [
                    "Fixed overlap hours for calls and quick decisions.",
                    "A weekly demo of working software, not just status reports.",
                    "Shared tools for tasks, decisions and documentation you can check at any time.",
                    "One point of contact who is accountable for answers.",
                ],
            ],
        },
        {
            id: "contracts",
            heading: "4. Get the contract right",
            blocks: [
                "Before you commit, you should have a written scope and estimate, either as a fixed-scope proposal or a monthly team. Check that the contract states clearly that you own the source code, designs and project assets once paid, and sign an NDA if your idea needs one. Agree how changes in scope are priced and approved.",
            ],
        },
        {
            id: "quality",
            heading: "5. Ask how quality is protected",
            blocks: [
                "Ask about code reviews, testing, how releases are deployed and what documentation you'll receive at handover. A partner who can explain these clearly usually practises them. Ask what happens after launch, too: who fixes bugs, who keeps dependencies up to date and how new features are planned.",
            ],
        },
        {
            id: "next-steps",
            heading: "Choosing a partner",
            blocks: [
                "Talk to two or three companies, ask them all the same questions and compare the answers in writing. The right partner will be happy to answer every one. If you're looking for a team, our pages on working with a [development company in India](/services/web-development-company-india) and [hiring dedicated developers](/services/hire-developers-india) explain how we work.",
            ],
        },
    ],
};

import type { BlogPost } from "./types";

// TODO(owner-review): draft written for SEO; check every claim, then set draft: false and the real publishedAt
export const aiChatbotCustomerSupport: BlogPost = {
    slug: "ai-chatbot-for-customer-support",
    draft: true,
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    category: "AI development",
    title: "Building an AI chatbot for customer support: a practical guide",
    metaTitle: "How to Build an AI Chatbot for Customer Support",
    metaDescription:
        "How to build an AI chatbot for customer support that gives accurate answers: knowledge sources, handover to humans, testing and costs. Read the practical guide.",
    excerpt:
        "A good support chatbot answers the common questions instantly and hands the rest to a person. A bad one makes customers angrier. Here's how to build the good kind.",
    relatedServices: ["ai-chatbot-development", "rag-development", "workflow-automation"],
    sections: [
        {
            id: "what-good-looks-like",
            heading: "What a good support chatbot does",
            blocks: [
                "Modern AI chatbots can understand questions written in everyday language and answer in full sentences. Used well, they resolve routine questions at any hour, such as order status, policies, how-to steps and account basics, and leave your team free for the conversations that need a person.",
                "A good support bot has three qualities: its answers come from your own, current information; it admits when it doesn't know; and it hands the conversation to a human smoothly, with the context attached.",
            ],
        },
        {
            id: "knowledge",
            heading: "Ground it in your own knowledge",
            blocks: [
                "The model behind the chatbot doesn't know your products or policies. The reliable way to teach it is retrieval-augmented generation (RAG): your help centre, documentation and policies are indexed, and the bot answers each question from the most relevant passages. When the documents change, the answers change too. Our article on [RAG vs fine-tuning](/blog/rag-vs-fine-tuning) explains why this beats retraining a model.",
                "Start by auditing your content. Outdated or contradictory articles will produce outdated or contradictory answers, so fixing the knowledge base is often the first, and most valuable, step.",
            ],
        },
        {
            id: "actions",
            heading: "Connect it to your systems",
            blocks: [
                "Answering questions is only half of support. Connected to your order system, CRM or booking tool through their APIs, a chatbot can check an order, update an address or book an appointment. Each action should be narrow, logged and, for anything sensitive, confirmed by the customer first.",
            ],
        },
        {
            id: "handover",
            heading: "Design the handover to humans",
            blocks: [
                [
                    "Let customers ask for a person at any time, in plain words.",
                    "Hand over automatically when the bot isn't confident or the customer is frustrated.",
                    "Pass the full conversation to the agent, so the customer never repeats themselves.",
                    "Be clear about when a human will reply outside working hours.",
                ],
            ],
        },
        {
            id: "testing",
            heading: "Test it before customers do",
            blocks: [
                "Collect a few hundred real questions from your support history and use them as a test set. Check answers for accuracy, tone and when the bot should have handed over. Re-run the set after every change to the prompt, the content or the model, and review real conversations regularly after launch.",
            ],
        },
        {
            id: "costs",
            heading: "What it costs to run",
            blocks: [
                "Beyond the build, running costs include the language model's usage, which grows with conversation volume, plus hosting and any chat platform fees. A well-scoped bot that answers from short, relevant passages keeps usage costs down.",
                "If you're planning a support chatbot, our [AI chatbot development](/services/ai-chatbot-development) team builds them end to end, from the knowledge base to the handover flow.",
            ],
        },
    ],
};

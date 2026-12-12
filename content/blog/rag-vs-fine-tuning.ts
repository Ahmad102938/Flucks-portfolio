import type { BlogPost } from "./types";

// TODO(owner-review): draft written for SEO; check every claim, then set draft: false and the real publishedAt
export const ragVsFineTuning: BlogPost = {
    slug: "rag-vs-fine-tuning",
    draft: true,
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    category: "AI development",
    title: "RAG vs fine-tuning: which does your AI product need?",
    metaTitle: "RAG vs Fine-Tuning: Which Does Your AI Product Need?",
    metaDescription:
        "RAG or fine-tuning? Learn how each one works, what each is good at and why retrieval is usually the right first step for AI built on your own data. Read more.",
    excerpt:
        "Teams who want an AI that knows their business usually hear two options: retrieval-augmented generation or fine-tuning. They solve different problems.",
    relatedServices: ["rag-development", "ai-chatbot-development", "ai-automation"],
    sections: [
        {
            id: "the-problem",
            heading: "The problem both approaches try to solve",
            blocks: [
                "General-purpose language models know a lot about the world, but nothing about your business: your products, policies, contracts or support history. To build an assistant that answers questions about your own information, you have to give the model that knowledge somehow. Retrieval-augmented generation (RAG) and fine-tuning are the two common ways to do it.",
            ],
        },
        {
            id: "how-rag-works",
            heading: "How RAG works",
            blocks: [
                "RAG leaves the model unchanged. Instead, your documents are split into passages and indexed, usually as vector embeddings in a search index. When someone asks a question, the system retrieves the most relevant passages and passes them to the model along with the question, and the model writes its answer from that material.",
                "Because answers are built from retrieved text, a RAG system can cite its sources, and updating its knowledge is as simple as updating the documents. Access rules can be applied at retrieval time, so people only get answers from content they're allowed to see.",
            ],
        },
        {
            id: "how-fine-tuning-works",
            heading: "How fine-tuning works",
            blocks: [
                "Fine-tuning continues training a model on your own examples, adjusting its weights so it behaves differently. It's very good at teaching a model a style, a format or a narrow task: answering in your brand's tone, producing a specific structured output or classifying text into your own categories.",
                "It's a poor way to teach a model facts that change. Knowledge learned in training can't be cited, is hard to remove and goes stale as soon as your information changes, so you'd need to retrain to keep up.",
            ],
        },
        {
            id: "comparison",
            heading: "RAG vs fine-tuning at a glance",
            blocks: [
                [
                    "Up-to-date knowledge: RAG reflects document changes immediately; fine-tuning needs retraining.",
                    "Sources: RAG can show where an answer came from; a fine-tuned model can't.",
                    "Access control: RAG can filter by user permissions; fine-tuned knowledge is available to everyone who uses the model.",
                    "Style and format: fine-tuning excels; RAG relies on instructions in the prompt.",
                    "Cost to start: RAG usually needs less data and less upfront work; fine-tuning needs a good set of training examples.",
                ],
            ],
        },
        {
            id: "which-to-choose",
            heading: "Which should you choose?",
            blocks: [
                "If the goal is an assistant that answers questions from your documents, knowledge base or product data, start with RAG. It's cheaper to build, easier to keep current and easier to trust, because people can check the sources.",
                "Consider fine-tuning when the problem is behaviour rather than knowledge: a consistent output format, a specialised writing style or a high-volume classification task where a smaller tuned model is faster and cheaper. The two also combine well, with a fine-tuned model answering from retrieved context.",
            ],
        },
        {
            id: "doing-rag-well",
            heading: "What makes a RAG system good",
            blocks: [
                "Most of the quality in a RAG system comes from the unglamorous parts: cleaning and chunking documents sensibly, choosing the right embedding and search approach, re-ranking results and testing answers against real questions. An evaluation set of real questions with known good answers is the best way to measure whether changes make it better or worse.",
                "If you're planning an assistant over your own data, our [RAG development](/services/rag-development) work covers the full pipeline, from document ingestion to evaluation, and our [AI chatbot development](/services/ai-chatbot-development) puts it in front of your customers or team.",
            ],
        },
    ],
};

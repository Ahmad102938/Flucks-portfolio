// The contact form's fixed choices. The form renders these lists, and the confirmation email only
// repeats a visitor's answer when it is one of them, so free text never reaches a stranger's inbox.

export const PROJECT_TYPES = [
    "Web Design & Development",
    "App Design & Development",
    "AI Automation",
    "AI Integration",
    "AI Workflow",
] as const;

export const PAGE_COUNTS = ["1-5", "5-10", "10-20", "20+"] as const;

export const BUDGETS = ["< $1k", "$1k - $3k", "$3k - $5k", "$5k - $10k", "$10k+"] as const;

export const TIMELINES = ["ASAP", "Within 1 month", "1–3 months", "3–6 months", "Flexible"] as const;

/** The value if it's one of the list's options, else null */
export const fromList = <T extends string>(list: readonly T[], value: string): T | null =>
    (list as readonly string[]).includes(value) ? (value as T) : null;

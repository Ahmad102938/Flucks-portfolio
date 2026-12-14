import { randomInt } from "node:crypto";

/**
 * A plain first name, or null when the name field doesn't look like one. Emails go to whatever
 * address was typed in, so nothing that could carry a message (URLs, markup, slogans) is echoed.
 */
export const firstNameOf = (name: string): string | null => {
    const first = name.trim().split(/\s+/)[0] ?? "";
    return /^\p{L}[\p{L}'’-]{0,23}$/u.test(first) ? first : null;
};

const istDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
});

/** Reference like FLK-261214-7Q2K: the IST date plus four random base36 characters */
export const makeRefId = (now: Date, random: (max: number) => number = randomInt) => {
    const [dd, mm, yy] = istDate.format(now).split("/");
    const suffix = Array.from({ length: 4 }, () => random(36).toString(36)).join("").toUpperCase();
    return `FLK-${yy}${mm}${dd}-${suffix}`;
};

/** Shortens to at most `max` characters plus "…", at a word boundary when one is close by */
export const truncate = (text: string, max: number) => {
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    const space = cut.lastIndexOf(" ");
    return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.-]+$/, "")}…`;
};

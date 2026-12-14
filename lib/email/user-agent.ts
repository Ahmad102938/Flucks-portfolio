import { truncate } from "./format";

// Order matters: Edge and Opera also say "Chrome", Chrome also says "Safari"
const BROWSERS: [string, RegExp][] = [
    ["Edge", /Edg(?:e|A|iOS)?\/(\d+)/],
    ["Opera", /OPR\/(\d+)/],
    ["Samsung Internet", /SamsungBrowser\/(\d+)/],
    ["Firefox", /(?:Firefox|FxiOS)\/(\d+)/],
    ["Chrome", /(?:Chrome|CriOS)\/(\d+)/],
    ["Safari", /Version\/(\d+).*Safari/],
];

const SYSTEMS: [string, RegExp][] = [
    ["iOS", /iPhone|iPad|iPod/],
    ["Android", /Android/],
    ["Windows", /Windows/],
    ["macOS", /Mac OS X|Macintosh/],
    ["ChromeOS", /CrOS/],
    ["Linux", /Linux/],
];

/** "Chrome 131 · macOS · Desktop", or the raw header (shortened) when it isn't a browser */
export const summarizeUserAgent = (ua: string | null): string => {
    if (!ua) return "";
    const browser = BROWSERS.map(([name, re]) => [name, ua.match(re)?.[1]] as const).find(([, v]) => v);
    const system = SYSTEMS.find(([, re]) => re.test(ua))?.[0];
    if (!browser || !system) return truncate(ua.replace(/[\r\n]+/g, " ").trim(), 80);
    const device = /Mobi|iPhone|iPod|Android.+Mobile/.test(ua) ? "Mobile" : /iPad|Tablet/.test(ua) ? "Tablet" : "Desktop";
    return `${browser[0]} ${browser[1]} · ${system} · ${device}`;
};

// Renders every email variant to HTML and screenshots it at phone and desktop widths.
//
//   npm run email:previews
//
// Output: docs/email-previews/<variant>.html and <variant>-<width>.png. Needs Google Chrome.
// Runs through vitest (see vitest.previews.config.ts) so the templates' TS/JSX and "@/" imports
// work without another tool; it is not part of `npm test`.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { render } from "@react-email/components";
import sharp from "sharp";
import { it } from "vitest";
import ContactConfirmation from "@/emails/contact-confirmation";
import LeadNotification from "@/emails/lead-notification";
import {
    emptyTracking,
    fullConfig,
    minimalConfig,
    minimalLead,
    sampleLead,
    sampleRefId,
    sampleRelated,
    sampleSubmittedAt,
    sampleTracking,
} from "@/emails/components/sample-data";
import type { EmailConfig } from "@/lib/email/config";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = resolve("docs/email-previews");
const WIDTHS = [320, 375, 414, 600, 900];
const PUBLIC = pathToFileURL(resolve("public")).href;

/** Point images at the local public/ folder so screenshots show the real logo and photo */
const local = (config: EmailConfig): EmailConfig => ({
    ...config,
    assetBaseUrl: PUBLIC,
    founder: { ...config.founder, photoUrl: config.founder.photoUrl ? `${PUBLIC}/assets/team/masum.jpeg` : null },
});

const variants = {
    "confirmation-full": <ContactConfirmation lead={sampleLead} refId={sampleRefId} config={local(fullConfig)} related={sampleRelated} />,
    "confirmation-minimal": <ContactConfirmation lead={minimalLead} refId={sampleRefId} config={local(minimalConfig)} related={[]} />,
    "lead-full": (
        <LeadNotification
            lead={sampleLead}
            refId={sampleRefId}
            submittedAt={sampleSubmittedAt}
            config={local(fullConfig)}
            meta={{ tracking: sampleTracking, ipCountry: "GB", device: "Chrome 131 · macOS · Desktop" }}
        />
    ),
    "lead-minimal": (
        <LeadNotification
            lead={minimalLead}
            refId={sampleRefId}
            submittedAt={sampleSubmittedAt}
            config={local(minimalConfig)}
            meta={{ tracking: emptyTracking, ipCountry: "", device: "" }}
        />
    ),
};

/** Crops the tall screenshot to where the content ends (plus a margin) */
const cropToContent = async (file: string) => {
    const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
    const bg = [data[0], data[1], data[2]];
    let last = 0;
    for (let y = info.height - 1; y >= 0 && !last; y--) {
        for (let x = 0; x < info.width; x++) {
            const i = (y * info.width + x) * info.channels;
            if (Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2]) > 24) {
                last = y;
                break;
            }
        }
    }
    const height = Math.min(info.height, last + 40);
    const cropped = await sharp(file).extract({ left: 0, top: 0, width: info.width, height }).png().toBuffer();
    writeFileSync(file, cropped);
};

it("renders email previews", { timeout: 180_000 }, async () => {
    mkdirSync(OUT, { recursive: true });
    for (const [name, element] of Object.entries(variants)) {
        const htmlFile = join(OUT, `${name}.html`);
        writeFileSync(htmlFile, await render(element, { pretty: true }));
        for (const width of WIDTHS) {
            const png = join(OUT, `${name}-${width}.png`);
            // Desktop Chrome won't shrink a window below ~500px, so phones are an iframe of the exact width
            const frame = join(OUT, `.frame-${name}-${width}.html`);
            writeFileSync(
                frame,
                `<!doctype html><body style="margin:0;background:#0c0a09"><iframe src="${pathToFileURL(htmlFile).href}" style="display:block;width:${width}px;height:3200px;border:0"></iframe></body>`,
            );
            execFileSync(CHROME, [
                "--headless=new",
                "--disable-gpu",
                "--hide-scrollbars",
                "--force-device-scale-factor=1",
                // Screenshot the finished state, not the entrance animation mid-way
                "--force-prefers-reduced-motion",
                "--allow-file-access-from-files",
                `--window-size=${Math.max(width, 960)},3200`,
                `--screenshot=${png}`,
                pathToFileURL(frame).href,
            ], { stdio: "ignore" });
            rmSync(frame);
            const cropped = await sharp(png).extract({ left: 0, top: 0, width, height: 3200 }).png().toBuffer();
            writeFileSync(png, cropped);
            await cropToContent(png);
        }
    }
});

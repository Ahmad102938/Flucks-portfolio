import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { JsonLd } from "./json-ld";

const blocks = (html: string) =>
    [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

describe("JsonLd", () => {
    it("writes a list as one object per script, never a top-level array", () => {
        const html = renderToStaticMarkup(
            <JsonLd
                data={[
                    { "@context": "https://schema.org", "@type": "ProfessionalService" },
                    { "@context": "https://schema.org", "@type": "WebSite" },
                ]}
            />,
        );
        const parsed = blocks(html);
        expect(parsed).toEqual([
            { "@context": "https://schema.org", "@type": "ProfessionalService" },
            { "@context": "https://schema.org", "@type": "WebSite" },
        ]);
    });

    it("escapes < so content can't close the tag", () => {
        const html = renderToStaticMarkup(<JsonLd data={{ "@type": "Thing", name: "</script><b>" }} />);
        expect(html).not.toContain("</script><b>");
        expect(blocks(html)[0].name).toBe("</script><b>");
    });
});

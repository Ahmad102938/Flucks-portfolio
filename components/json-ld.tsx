/**
 * Renders schema.org data for search engines. `<` is escaped so content can't close the tag.
 * A list becomes one script per item: a top-level JSON array is valid JSON-LD, but some tools
 * (browser SEO extensions among them) expect an object and crash on it.
 */
export function JsonLd({ data }: { data: object | object[] }) {
    const items = Array.isArray(data) ? data : [data];
    return (
        <>
            {items.map((item, i) => (
                <script
                    key={i}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
                />
            ))}
        </>
    );
}

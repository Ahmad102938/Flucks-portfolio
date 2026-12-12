import Link from "next/link";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renders blog text, turning [label](/path) into links styled like the legal pages' inline links */
export const RichText = ({ text }: { text: string }) => {
    const parts: React.ReactNode[] = [];
    let last = 0;
    for (const match of text.matchAll(LINK)) {
        const [whole, label, href] = match;
        const at = match.index ?? 0;
        if (at > last) parts.push(text.slice(last, at));
        const className =
            "text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white";
        parts.push(
            href.startsWith("/") ? (
                <Link key={at} href={href} className={className}>
                    {label}
                </Link>
            ) : (
                <a key={at} href={href} className={className} target="_blank" rel="noopener noreferrer">
                    {label}
                </a>
            ),
        );
        last = at + whole.length;
    }
    if (last < text.length) parts.push(text.slice(last));
    return <>{parts}</>;
};

/** Plain text of a block, for excerpts and word counts */
export const stripLinks = (text: string) => text.replace(LINK, "$1");

import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { NotFoundHero } from "@/components/not-found-hero";

export const metadata: Metadata = {
    title: "Page not found",
    description: "This page doesn't exist. Explore Flucks' web, app, MVP and AI services or see our case studies.",
    robots: { index: false, follow: true },
    // Don't inherit the home page's canonical and sharing URL
    alternates: { canonical: null },
    openGraph: null,
};

export default function NotFound() {
    return (
        <main className="relative min-h-screen bg-black text-slate-100 selection:bg-cyan-500/30">
            <SiteHeader />
            <NotFoundHero />
        </main>
    );
}

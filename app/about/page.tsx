import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BackgroundLines } from "@/components/ui/background-lines";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";

// About Page Components
import { Hero } from "@/components/about/Hero";
import { Mission } from "@/components/about/Mission";
import { ServicesGrid } from "@/components/about/ServicesGrid";
import { Metrics } from "@/components/about/Metrics";
import { Awards } from "@/components/about/Awards";
import { Testimonial } from "@/components/about/Testimonial";
import { ProjectCTA } from "@/components/about/ProjectCTA";
// import { TeamSection } from "@/components/about/TeamSection"; // Hidden for now

export const metadata: Metadata = pageMetadata({
    title: "About Us: Design & Engineering Agency in India",
    description: "Meet Flucks, a design and engineering agency in India building websites, apps, MVPs and AI automation for clients worldwide. Engineers, not freelancers.",
    path: "/about",
});

export default function AboutPage() {
    return (
        <main className="relative min-h-screen bg-black text-slate-100 selection:bg-cyan-500/30">
            <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
            {/* Navigation */}
            <SiteHeader />

            {/* Page Content */}
            <div className="pt-0">
                <Hero />
                <Mission />
                <Metrics />
                <ServicesGrid />
                <Awards />
                <Testimonial />
                <ProjectCTA />

                {/* Team Section is ready but hidden as requested */}
                {/* <TeamSection /> */}
            </div>

            <SiteFooter />
        </main>
    );
}

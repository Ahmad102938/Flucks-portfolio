import Image from "next/image";
import Link from "next/link";
import { CLIENT_LOGOS } from "@/content/owner-data";
import { Reveal, StaggerItem, StaggerList } from "@/components/services/service-motion";

/** Logos of clients who agreed to be listed (content/owner-data.ts). Renders nothing while empty. */
export const ClientLogos = () => {
    if (CLIENT_LOGOS.length === 0) return null;
    return (
        <section className="container mx-auto px-4 pb-24 sm:px-6 md:pb-32 lg:px-8">
            <Reveal as="h2" className="mb-10 text-center text-xs uppercase tracking-[0.25em] text-zinc-500">
                Trusted by
            </Reveal>
            <StaggerList className="flex flex-wrap items-center justify-center gap-x-14 gap-y-10">
                {CLIENT_LOGOS.map((logo) => {
                    const image = (
                        <Image
                            src={logo.src}
                            alt={logo.name}
                            width={140}
                            height={48}
                            className="h-8 w-auto opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:h-10"
                        />
                    );
                    return (
                        <StaggerItem key={logo.name}>
                            {logo.href ? (
                                <Link href={logo.href} aria-label={`${logo.name} case study`}>
                                    {image}
                                </Link>
                            ) : (
                                image
                            )}
                        </StaggerItem>
                    );
                })}
            </StaggerList>
        </section>
    );
};

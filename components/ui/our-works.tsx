"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import Image from "next/image";

export const OurWorks = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const textY = useTransform(scrollYProgress, [0.1, 0.5], [150, 0]);
    const textOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

    // Restoring image parallax transforms
    const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
    const imageOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
    const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);

    return (
        <section ref={containerRef} className="relative w-full py-32 bg-black overflow-hidden z-40">
            {/* Header */}
            <div className="container mx-auto px-4 mb-20 relative z-10 flex justify-center items-center mt-20">
                <motion.h2
                    style={{ y: textY, opacity: textOpacity }}
                    className="text-4xl md:text-8xl lg:text-9xl text-white tracking-tighter text-center flex flex-wrap justify-center items-center gap-2 md:gap-4"
                >
                    <span className="font-sans font-light">Our</span>{" "}
                    <span className="font-playfair italic font-normal">Works</span>
                </motion.h2>
            </div>

            {/* Parallax Image Section */}
            <div className="w-full max-w-[90vw] mx-auto relative group" data-cursor="View Project">
                <motion.div
                    style={{ scale, opacity: imageOpacity }}
                    className="relative aspect-video w-full overflow-hidden rounded-2xl"
                >
                    <Link href="/works/dreamblend" className="block w-full h-full relative">
                        <motion.div style={{ y: imageY }} className="w-full h-[120%] -y-[10%] relative">
                            <Image
                                src="/assets/works/dreamblend.webp"
                                alt="Dreamblend iOS sleep and relaxation app screens, designed and built by Flucks"
                                fill
                                sizes="90vw"
                                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                            />
                        </motion.div>

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full z-20">
                            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                                <div>
                                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-2">Dreamblend</h3>
                                    <p className="text-slate-300 text-lg">iOS Sleep App Development</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                </motion.div>
            </div>

            <div className="container mx-auto px-4 mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
                <WorkItem
                    title="VideoLab"
                    subtitle="AI Podcast & Video Automation"
                    image="/assets/works/videoLab.webp"
                    href="/works/videolab"
                    alt="VideoLab AI podcast and video creation platform by Flucks"
                    index={1}
                />
                <WorkItem
                    title="Music Streaming"
                    subtitle="Live Music & Song Request App"
                    image="/assets/works/tringbox.webp"
                    href="/works/music-streaming"
                    alt="Music streaming app screens: live music discovery, song requests and shout-outs"
                    index={2}
                />
            </div>
        </section>
    );
};

const WorkItem = ({ title, subtitle, image, href, alt, index }: { title: string, subtitle: string, image: string, href: string, alt: string, index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer"
        >
            <Link href={href} data-cursor="View" className="block w-full h-full relative">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors z-10" />
                <Image
                    src={image}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                    alt={alt}
                />
                {/* With the custom cursor on, the cursor carries the "View" label instead */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 [[data-custom-cursor]_a:hover_&]:hidden">
                    <div className="font-playfair text-4xl italic text-white">View</div>
                </div>
                <div className="absolute bottom-6 left-6 z-20">
                    <h4 className="text-2xl font-bold text-white">{title}</h4>
                    <p className="text-slate-200 text-sm">{subtitle}</p>
                </div>
            </Link>
        </motion.div>
    )
}

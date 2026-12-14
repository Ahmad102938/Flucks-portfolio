"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowUpRight, IconRefresh } from "@tabler/icons-react";
import { BookCallButton } from "@/components/booking/book-call-button";

export type ContactSubmission = {
    name: string;
    email: string;
    refId?: string;
    responseTime?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** First word of the name, only when it looks like a plain name */
const firstName = (name: string) => {
    const first = name.trim().split(/\s+/)[0] ?? "";
    return /^\p{L}[\p{L}'’-]{0,23}$/u.test(first) ? first : null;
};

/**
 * Shown in place of the form once an enquiry is sent: an animated check, who we'll reply to and
 * when, the reference, and a prefilled "book a call" shortcut. `minHeight` (the form's height)
 * keeps the card from shrinking on desktop, so nothing below it jumps.
 */
export function ContactSuccess({
    submission,
    minHeight,
    onReset,
}: {
    submission: ContactSubmission;
    minHeight?: number;
    onReset: () => void;
}) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const first = firstName(submission.name);

    // Move focus here so screen readers announce it and keyboard users don't lose their place
    useEffect(() => {
        ref.current?.focus({ preventScroll: true });
    }, []);

    const rise = (delay: number) =>
        reduce
            ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
            : {
                  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
                  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                  transition: { duration: 0.7, ease: EASE, delay },
              };

    return (
        <motion.div
            ref={ref}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            // Desktop keeps the form's height so the card doesn't shrink; on phones the form is
            // very tall, so the panel just sits at the top instead of floating in empty space
            style={minHeight ? ({ "--form-h": `${minHeight}px` } as React.CSSProperties) : undefined}
            className="flex flex-col items-center justify-center py-10 text-center outline-none lg:min-h-[var(--form-h)]"
        >
            {/* Check mark: a glass ring that settles, then the tick draws itself */}
            <div className="relative mb-8 h-20 w-20">
                {!reduce && (
                    <motion.span
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-white/20"
                        initial={{ scale: 0.6, opacity: 0.6 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ duration: 1.4, ease: "easeOut", delay: 0.35 }}
                    />
                )}
                <motion.div
                    className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] shadow-[0_0_50px_-10px_rgba(255,255,255,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]"
                    initial={reduce ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={reduce ? { duration: 0.2 } : { type: "spring", stiffness: 260, damping: 18 }}
                >
                    <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" aria-hidden>
                        <motion.path
                            d="M5 12.5l4.5 4.5L19 7.5"
                            stroke="white"
                            strokeWidth={2.2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: reduce ? 1 : 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.55, ease: EASE, delay: 0.25 }}
                        />
                    </svg>
                </motion.div>
            </div>

            <motion.p {...rise(0.3)} className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                Message sent
            </motion.p>
            <motion.h3 {...rise(0.38)} className="mb-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {first ? `Thanks, ${first}.` : "Thanks for reaching out."}
                <br />
                <span className="text-zinc-400">We&apos;ve got your brief.</span>
            </motion.h3>
            <motion.p {...rise(0.46)} className="max-w-md text-base leading-relaxed text-zinc-400">
                A real person on our team will read it and reply
                {submission.responseTime ? <> within <span className="whitespace-nowrap text-white">{submission.responseTime}</span></> : " soon"}.
                {submission.email && (
                    <>
                        {" "}A confirmation is on its way to <span className="text-white [overflow-wrap:anywhere]">{submission.email}</span>.
                    </>
                )}
            </motion.p>

            {submission.refId && (
                <motion.p
                    {...rise(0.54)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-400"
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Ref {submission.refId}
                </motion.p>
            )}

            <motion.div {...rise(0.62)} className="mt-10 w-full max-w-md border-t border-white/10 pt-8">
                <p className="mb-4 text-sm text-zinc-400">
                    Want to skip the wait? <span className="text-white">Pick a time now.</span>
                </p>
                <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <BookCallButton
                        source="contact-success"
                        prefill={{
                            name: submission.name,
                            email: submission.email,
                            notes: submission.refId ? `Ref ${submission.refId}` : undefined,
                        }}
                        className="submit-sheen group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_10px_40px_-12px_rgba(255,255,255,0.45)] transition-shadow duration-500 hover:shadow-[0_14px_50px_-10px_rgba(255,255,255,0.6)] sm:w-auto"
                    >
                        Book a 30-min call
                        <IconArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                    </BookCallButton>
                    <button
                        type="button"
                        onClick={onReset}
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white sm:w-auto"
                    >
                        <IconRefresh size={15} className="transition-transform duration-500 group-hover:-rotate-180" />
                        Send another
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

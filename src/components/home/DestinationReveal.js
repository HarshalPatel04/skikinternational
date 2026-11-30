"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DestinationReveal({ children }) {
    const wrapperRef = useRef(null);
    const overlayRef = useRef(null);
    const textRef = useRef(null);
    const contentRef = useRef(null);

    useLayoutEffect(() => {
        const wrapper = wrapperRef.current;
        const text = textRef.current;

        if (!wrapper || !text) return;

        const ctx = gsap.context(() => {
            const length = text.getComputedTextLength();

            gsap.set(text, {
                strokeDasharray: length,
                strokeDashoffset: length,
            });

            gsap.set(contentRef.current, {
                opacity: 0,
                y: 35,
            });

            const animation = gsap.timeline({
                paused: true,
                onComplete: () => {
                    // Allow normal scrolling after the reveal.
                    gsap.set(overlayRef.current, {
                        display: "none",
                    });
                },
            });

            // 1. Draw SKIK automatically
            animation.to(text, {
                strokeDashoffset: 0,
                duration: 3.6,
                ease: "power2.inOut",
            });

            // 2. Hold the completed logo
            animation.to({}, {
                duration: 0.4,
            });

            // 3. Fade out the black intro
            animation.to(overlayRef.current, {
                opacity: 0,
                duration: 0.7,
                ease: "power2.inOut",
            });

            // 4. Reveal destination section
            animation.to(contentRef.current, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power2.out",
            }, "<0.3");

            // Trigger once when user reaches section
            ScrollTrigger.create({
                trigger: wrapper,
                start: "top 75%",
                once: true,
                onEnter: () => animation.play(),
            });

        }, wrapper);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={wrapperRef} className="relative">

            {/* SKIK INTRO */}
            <div
                ref={overlayRef}
                className="sticky top-0 z-30 -mb-[100vh] flex h-screen w-full items-center justify-center overflow-hidden bg-black"
            >
                <svg
                    viewBox="0 0 1600 700"
                    preserveAspectRatio="xMidYMid meet"
                    className="h-full w-full"
                >
                    <text
                        ref={textRef}
                        x="50%"
                        y="53%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="none"
                        stroke="#86C33C"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fontSize="460"
                        fontWeight="300"
                        letterSpacing="12"
                        fontFamily="Arial, sans-serif"
                    >
                        SKIK
                    </text>
                </svg>
            </div>

            {/* DESTINATIONS */}
            <div
                ref={contentRef}
            >
                {children}
            </div>
        </div>
    );
}
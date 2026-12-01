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
        const overlay = overlayRef.current;
        const text = textRef.current;
        const content = contentRef.current;

        if (!wrapper || !overlay || !text || !content) return;

        const ctx = gsap.context(() => {
            const length = text.getComputedTextLength();

            const resetAnimation = () => {
                gsap.set(overlay, {
                    display: "flex",
                    opacity: 1,
                });

                gsap.set(text, {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                });

                gsap.set(content, {
                    opacity: 0,
                    y: 35,
                });
            };

            const animation = gsap.timeline({
                paused: true,
                onComplete: () => {
                    gsap.set(overlay, {
                        display: "none",
                    });
                },
            });

            animation.to(text, {
                strokeDashoffset: 0,
                duration: 3.6,
                ease: "power2.inOut",
            });

            animation.to({}, {
                duration: 0.4,
            });

            animation.to(overlay, {
                opacity: 0,
                duration: 0.7,
                ease: "power2.inOut",
            });

            animation.to(content, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power2.out",
            }, "<0.3");

            const playAnimation = () => {
                resetAnimation();
                animation.restart();
            };

            ScrollTrigger.create({
                trigger: wrapper,
                start: "top 75%",
                end: "bottom 25%",

                onEnter: playAnimation,
                onEnterBack: playAnimation,

                onLeave: () => {
                    animation.pause();
                },

                onLeaveBack: () => {
                    animation.pause(0);
                    resetAnimation();
                },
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
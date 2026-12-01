
"use client";

import { useEffect, useState } from "react";

const words = [
    "SKIK",
    "YOUR DREAMS",
    "YOUR NEXT CHAPTER",
    "YOUR AMBITIONS",
    "YOUR SUCCESS",
    "YOUR FUTURE",
];

export default function HomeHero() {
    const [phase, setPhase] = useState(0);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timers = [
            setTimeout(() => setPhase(1), 1100),
            setTimeout(() => {
                setPhase(2);
                setActiveIndex(1);
            }, 2200),
            setTimeout(() => {
                setPhase(3);
                setActiveIndex(2);
            }, 3300),
            setTimeout(() => {
                setPhase(4);
                setActiveIndex(3);
            }, 4400),
            setTimeout(() => {
                setPhase(5);
                setActiveIndex(4);
            }, 5500),
            setTimeout(() => {
                setPhase(6);
                setActiveIndex(5);
            }, 6600),
        ];

        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <section className="relative flex min-h-[calc(100svh-86px)] w-full items-center justify-center overflow-hidden bg-[#0B1D36] text-white">

            {/* Background video */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/home.png"
                className="absolute inset-0 h-full w-full object-cover"
            >
                <source src="/videos/skik-hero.mp4" type="video/mp4" />
            </video>

            {/* Dark overlay */}
            {/* <div className="absolute inset-0 bg-[#07182F]/46" /> */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#07182F]/40 via-[#07182F]/35 to-[#07182F]/74" />


            {/* Animated typography */}
            <div className="relative z-10 flex w-full items-center justify-center px-4">

                <div className="flex flex-col items-center justify-center gap-2 whitespace-nowrap font-mono text-[clamp(2.5rem,7vw,7rem)] font-light leading-none tracking-tighter sm:flex-row sm:gap-x-4">

                    {/* Fixed text */}
                    <span className="shrink-0">
                        We are
                    </span>

                    {/* Moving words */}
                    <span
                        className={`relative inline-block h-[1.15em] shrink-0 overflow-hidden text-center transition-all duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${phase >= 1
                            ? "translate-x-2 sm:translate-x-5"
                            : "translate-x-0"
                            }`}
                        style={{
                            width: phase >= 2
                                ? "min(9.5em, 90vw)"
                                : "3.8em",
                        }}
                    >
                        <span
                            className="absolute left-0 top-0 flex w-full flex-col items-center transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] sm:items-start"
                            style={{
                                transform: `translateY(-${activeIndex * 1.15}em)`,
                            }}
                        >
                            {words.map((word, index) => (
                                <span
                                    key={word}
                                    className={`flex h-[1.15em] w-full shrink-0 items-center justify-center whitespace-nowrap font-mono font-extralight transition-colors duration-1000 sm:justify-start ${phase === 2 && index === 1
                                        ? "text-[#86C33C]"
                                        : "text-[#3C67A0]"
                                        }
                                        ${phase === 4 && index === 3
                                        ? "text-[#86C33C]"
                                        : "text-[#3C67A0]"
                                        }
                                        ${phase === 6 && index === 5
                                        ? "text-[#86C33C]"
                                        : "text-[#3C67A0]"
                                        }`}
                                >
                                    [{word}]
                                </span>
                            ))}
                        </span>

                    </span>
                </div>
            </div>

        </section>
    );
}

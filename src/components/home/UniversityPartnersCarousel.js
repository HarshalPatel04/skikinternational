
"use client";

import { useMemo } from "react";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function UniversityPartnersCarousel({
    universities = [],
    country = "",
    countryName = "",
}) {
    const rows = useMemo(() => {
        const first = universities.filter((_, i) => i % 2 === 0);
        const second = universities.filter((_, i) => i % 2 !== 0);

        return [
            first.length ? first : universities,
            second.length ? second : universities,
        ];
    }, [universities]);

    if (!universities.length) return null;

    return (
        <section className="relative w-full overflow-hidden bg-transparent pt-12 sm:pt-16">

            {/* HEADING */}
            <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-brand-blue">
                            <span className="h-px w-8 bg-[#86C33C]" />
                            OUR UNIVERSITY NETWORK
                        </p>

                        <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl">
                            Explore our university
                            <br />
                            <span className="text-brand-blue">
                                partners and institutions.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-7 text-muted">
                        Discover institutions across {countryName} and
                        explore opportunities for your international
                        education journey.
                    </p>
                </div>
            </div>

            {/* TWO OPPOSING SLIDES */}
            <div className="university-marquee space-y-5">

                {rows.map((row, rowIndex) => {
                    const repeated = [...row, ...row, ...row, ...row];

                    return (
                        <div
                            key={rowIndex}
                            className={`university-track ${rowIndex === 0
                                    ? "university-track-left"
                                    : "university-track-right"
                                }`}
                        >
                            {repeated.map((university, index) => (
                                <Link
                                    key={`${university}-${index}`}
                                    href={`/contact?destination=${country}&university=${encodeURIComponent(university)}`}
                                    className="university-partner-card group"
                                >
                                    <div className="flex h-full items-center gap-5 bg-white rounded-2xl p-6">

                                        {/* ICON */}
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#86C33C]/10 text-brand-blue transition duration-300 group-hover:bg-[#86C33C] group-hover:text-navy">
                                            <GraduationCap size={28} />
                                        </div>

                                        {/* UNIVERSITY DETAILS */}
                                        <div className="min-w-0 flex-1">
                                            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                                                UNIVERSITY PARTNER
                                            </p>

                                            <h3 className="mt-2 line-clamp-2 font-heading text-base font-bold leading-snug text-navy transition-colors group-hover:text-brand-blue sm:text-lg">
                                                {university}
                                            </h3>

                                            <p className="mt-2 text-xs text-muted">
                                                {countryName}
                                            </p>
                                        </div>

                                        {/* ARROW */}
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-navy transition duration-300 group-hover:border-[#86C33C] group-hover:bg-[#86C33C]">
                                            <ArrowUpRight size={17} />
                                        </div>

                                    </div>
                                </Link>
                            ))}
                        </div>
                    );
                })}

            </div>

            {/* FOOTNOTE */}
            <div className="mx-auto mt-9 max-w-7xl px-5 text-center">
                <p className="text-xs leading-6 text-muted">
                    Explore university opportunities with personalised
                    guidance from SKIK International.
                </p>
            </div>

            <style jsx>{`
                .university-marquee {
                    width: 100%;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                    mask-image: linear-gradient(
                        to right,
                        transparent,
                        black 5%,
                        black 95%,
                        transparent
                    );
                }

                .university-track {
                    display: flex;
                    width: max-content;
                    gap: 18px;
                    will-change: transform;
                }

                .university-track-left {
                    animation: slideLeft 65s linear infinite;
                }

                .university-track-right {
                    animation: slideRight 65s linear infinite;
                }

                .university-marquee:hover .university-track {
                    animation-play-state: paused;
                }

                .university-partner-card {
                    display: block;
                    width: 350px;
                    height: 145px;
                    flex-shrink: 0;
                    padding: 22px;
                    border: 1px solid rgba(15, 42, 68, 0.13);
                    border-radius: 12px;
                    background: rgba(255, 255, 255, 0.78);
                    transition:
                        border-color 300ms ease,
                        box-shadow 300ms ease,
                        transform 300ms ease;
                }

                .university-partner-card:hover {
                    border-color: #86c33c;
                    box-shadow: 0 12px 30px rgba(15, 42, 68, 0.10);
                    transform: translateY(-3px);
                }

                @keyframes slideLeft {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-25%);
                    }
                }

                @keyframes slideRight {
                    from {
                        transform: translateX(-25%);
                    }
                    to {
                        transform: translateX(0);
                    }
                }

                @media (max-width: 640px) {
                    .university-partner-card {
                        width: 285px;
                        height: 125px;
                        padding: 17px;
                    }

                    .university-track {
                        gap: 12px;
                    }

                    .university-track-left {
                        animation-duration: 45s;
                    }

                    .university-track-right {
                        animation-duration: 45s;
                    }

                    .university-marquee {
                        gap: 13px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .university-track {
                        animation: none;
                    }
                }
            `}</style>
        </section>
    );
}

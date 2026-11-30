
"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe2, ArrowRight } from "lucide-react";

export default function UniversityCards({
    universities = [],
    country = "",
    shortName = "",
}) {
    const [showAll, setShowAll] = useState(false);

    const visibleUniversities = showAll
        ? universities
        : universities.slice(0, 3);

    return (
        <>
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleUniversities.map((university, index) => {
                    const initials = university
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 3)
                        .toUpperCase();

                    return (
                        <article
                            key={`${university}-${index}`}
                            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#86C33C]/70 hover:shadow-xl"
                        >
                            <div className="h-1.5 w-full bg-gradient-to-r from-navy via-brand-blue to-[#86C33C]" />

                            <div className="flex flex-1 flex-col p-7 sm:p-8">
                                <div className="flex items-start justify-between gap-4">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy font-heading text-lg font-bold text-[#86C33C]">
                                        {initials}
                                    </span>

                                    <span className="rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-slate-600">
                                        {shortName}
                                    </span>
                                </div>

                                <p className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                                    <Globe2 size={14} />
                                    Study destination
                                </p>

                                <h3 className="mt-3 text-xl font-bold leading-snug text-navy sm:text-2xl">
                                    {university}
                                </h3>

                                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                                    Explore available courses, admission requirements,
                                    and study opportunities at {university}.
                                </p>

                                <div className="mt-7 border-t border-slate-100 pt-5">
                                    <Link
                                        href={`/contact?destination=${country}&university=${encodeURIComponent(university)}`}
                                        className="inline-flex items-center gap-2 font-semibold text-brand-blue transition hover:text-navy"
                                    >
                                        Enquire about this university
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {universities.length > 3 && (
                <div className="mt-10 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className="group inline-flex items-center gap-3 rounded-full border border-navy bg-navy px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-[#86C33C] hover:bg-[#86C33C] hover:text-navy"
                    >
                        {showAll
                            ? "Show less"
                            : `Show all ${universities.length} universities`}

                        <ArrowRight
                            size={17}
                            className={`transition-transform duration-300 ${showAll ? "-rotate-90" : "group-hover:translate-x-1"
                                }`}
                        />
                    </button>
                </div>
            )}
        </>
    );
}

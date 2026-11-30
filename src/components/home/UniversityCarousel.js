
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";

const universityGroups = [
    {
        country: "Canada",
        flag: "🇨🇦",
        universities: [
            {
                name: "Ontario Tech University",
                country: "Canada",
                flag: "🇨🇦",
                flagImage: "https://flagcdn.com/w160/ca.png",
                initials: "OT",
                city: "Oshawa, Ontario",
            },
            {
                name: "University of Waterloo",
                country: "Canada",
                flag: "🇨🇦",
                flagImage: "https://flagcdn.com/w160/ca.png",
                initials: "UW",
                city: "Waterloo, Ontario",
            },
            {
                name: "University of Guelph",
                country: "Canada",
                flag: "🇨🇦",
                flagImage: "https://flagcdn.com/w160/ca.png",
                initials: "UG",
                city: "Guelph, Ontario",
            },
            {
                name: "Northern Alberta Institute of Technology",
                country: "Canada",
                flag: "🇨🇦",
                flagImage: "https://flagcdn.com/w160/ca.png",
                initials: "NAIT",
                city: "Edmonton, Alberta",
            },
            {
                name: "Concordia University of Edmonton",
                country: "Canada",
                flag: "🇨🇦",
                flagImage: "https://flagcdn.com/w160/ca.png",
                initials: "CUE",
                city: "Edmonton, Alberta",
            },
        ],
    },
    {
        country: "USA",
        flag: "🇺🇸",
        universities: [
            {
                name: "Northeastern University",
                country: "USA",
                flag: "🇺🇸",
                flagImage: "https://flagcdn.com/w160/us.png",
                initials: "NU",
                city: "Boston, Massachusetts",
            },
            {
                name: "University of California",
                country: "USA",
                flag: "🇺🇸",
                flagImage: "https://flagcdn.com/w160/us.png",
                initials: "UC",
                city: "California",
            },
            {
                name: "New Jersey Institute of Technology",
                country: "USA",
                flag: "🇺🇸",
                flagImage: "https://flagcdn.com/w160/us.png",
                initials: "NJIT",
                city: "Newark, New Jersey",
            },
            {
                name: "Arizona State University",
                country: "USA",
                flag: "🇺🇸",
                flagImage: "https://flagcdn.com/w160/us.png",
                initials: "ASU",
                city: "Tempe, Arizona",
            },
            {
                name: "Florida Institute of Technology",
                country: "USA",
                flag: "🇺🇸",
                flagImage: "https://flagcdn.com/w160/us.png",
                initials: "FIT",
                city: "Melbourne, Florida",
            },
        ],
    },
    {
        country: "United Kingdom",
        flag: "🇬🇧",
        universities: [
            {
                name: "University of Leeds",
                country: "United Kingdom",
                flag: "🇬🇧",
                flagImage: "https://flagcdn.com/w160/gb.png",
                initials: "UL",
                city: "Leeds, England",
            },
            {
                name: "Newcastle University",
                country: "United Kingdom",
                flag: "🇬🇧",
                flagImage: "https://flagcdn.com/w160/gb.png",
                initials: "NU",
                city: "Newcastle, England",
            },
            {
                name: "University of Leicester",
                country: "United Kingdom",
                flag: "🇬🇧",
                flagImage: "https://flagcdn.com/w160/gb.png",
                initials: "UL",
                city: "Leicester, England",
            },
            {
                name: "University of Worcester",
                country: "United Kingdom",
                flag: "🇬🇧",
                flagImage: "https://flagcdn.com/w160/gb.png",
                initials: "UW",
                city: "Worcester, England",
            },
            {
                name: "University of Winchester",
                country: "United Kingdom",
                flag: "🇬🇧",
                flagImage: "https://flagcdn.com/w160/gb.png",
                initials: "UW",
                city: "Winchester, England",
            },
        ],
    },
    {
        country: "Australia",
        flag: "🇦🇺",
        universities: [
            {
                name: "Adelaide University",
                country: "Australia",
                flag: "🇦🇺",
                flagImage: "https://flagcdn.com/w160/au.png",
                initials: "AU",
                city: "Adelaide, South Australia",
            },
            {
                name: "Australian National University",
                country: "Australia",
                flag: "🇦🇺",
                flagImage: "https://flagcdn.com/w160/au.png",
                initials: "ANU",
                city: "Canberra",
            },
            {
                name: "Monash University",
                country: "Australia",
                flag: "🇦🇺",
                flagImage: "https://flagcdn.com/w160/au.png",
                initials: "MU",
                city: "Melbourne, Victoria",
            },
            {
                name: "University of New South Wales",
                country: "Australia",
                flag: "🇦🇺",
                flagImage: "https://flagcdn.com/w160/au.png",
                initials: "UNSW",
                city: "Sydney, New South Wales",
            },
            {
                name: "University of Queensland",
                country: "Australia",
                flag: "🇦🇺",
                flagImage: "https://flagcdn.com/w160/au.png",
                initials: "UQ",
                city: "Brisbane, Queensland",
            },
        ],
    },
    {
        country: "New Zealand",
        flag: "🇳🇿",
        universities: [
            {
                name: "Auckland University of Technology",
                country: "New Zealand",
                flag: "🇳🇿",
                flagImage: "https://flagcdn.com/w160/nz.png",
                initials: "AUT",
                city: "Auckland",
            },
            {
                name: "University of Auckland",
                country: "New Zealand",
                flag: "🇳🇿",
                flagImage: "https://flagcdn.com/w160/nz.png",
                initials: "UOA",
                city: "Auckland",
            },
            {
                name: "University of Canterbury",
                country: "New Zealand",
                flag: "🇳🇿",
                flagImage: "https://flagcdn.com/w160/nz.png",
                initials: "UC",
                city: "Christchurch",
            },
            {
                name: "Massey University",
                country: "New Zealand",
                flag: "🇳🇿",
                flagImage: "https://flagcdn.com/w160/nz.png",
                initials: "MU",
                city: "Palmerston North",
            },
            {
                name: "Southern Institute of Technology",
                country: "New Zealand",
                flag: "🇳🇿",
                flagImage: "https://flagcdn.com/w160/nz.png",
                initials: "SIT",
                city: "Invercargill",
            },
        ],
    },
    {
        country: "Dubai",
        flag: "🇦🇪",
        universities: [
            {
                name: "University of Birmingham - Dubai",
                country: "United Arab Emirates",
                flag: "🇦🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "UB",
                city: "Dubai",
            },
            {
                name: "Abu Dhabi University",
                country: "United Arab Emirates",
                flag: "🇦🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "ADU",
                city: "Abu Dhabi",
            },
            {
                name: "American University in Dubai",
                country: "United Arab Emirates",
                flag: "🇦🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "AUD",
                city: "Dubai",
            },
            {
                name: "Brookstone Institute of Global Studies",
                country: "United Arab Emirates",
                flag: "🇦🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "BIGS",
                city: "Dubai",
            },
            {
                name: "The British University in Dubai",
                country: "United Arab Emirates",
                flag: "🇦🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "BU",
                city: "Dubai",
            },
        ],
    },
    {
        country: "Europe",
        flag: "🇪🇺",
        universities: [
            {
                name: "Dublin City University",
                country: "Ireland",
                flag: "🇮🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "DCU",
                city: "Dublin, Ireland",
            },
            {
                name: "Munster Technological University",
                country: "Ireland",
                flag: "🇮🇪",
                flagImage: "https://flagcdn.com/w160/ae.png",
                initials: "MTU",
                city: "Cork, Ireland",
            },
            {
                name: "Paris School of Business",
                country: "France",
                flag: "🇫🇷",
                flagImage: "https://flagcdn.com/w160/fr.png",
                initials: "PSB",
                city: "Paris, France",
            },
            {
                name: "Halmstad University",
                country: "Sweden",
                flag: "🇸🇪",
                flagImage: "https://flagcdn.com/w160/se.png",
                initials: "HU",
                city: "Halmstad, Sweden",
            },
            {
                name: "Kristianstad University",
                country: "Sweden",
                flag: "🇸🇪",
                flagImage: "https://flagcdn.com/w160/se.png",
                initials: "KU",
                city: "Kristianstad, Sweden",
            },
        ],
    },
];

const cardThemes = [
    "from-[#102b50] via-[#16466d] to-[#0b203d]",
    "from-[#172b3e] via-[#24556a] to-[#102638]",
    "from-[#102c4f] via-[#24518a] to-[#0a1e38]",
    "from-[#253a4b] via-[#3b6172] to-[#172c3d]",
    "from-[#132a45] via-[#305b72] to-[#0b2038]",
];

export default function UniversityCarousel() {
    const [countryIndex, setCountryIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const currentGroup = universityGroups[countryIndex];

    const nextCountry = () => {
        setCountryIndex((prev) => (prev + 1) % universityGroups.length);
        setHoveredIndex(null);
    };

    const previousCountry = () => {
        setCountryIndex(
            (prev) => (prev - 1 + universityGroups.length) % universityGroups.length
        );
        setHoveredIndex(null);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCountryIndex((prev) => (prev + 1) % universityGroups.length);
            setHoveredIndex(null);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#050b14] py-20 sm:py-28">

            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-0 h-[450px] w-[800px] -translate-x-1/2 rounded-full bg-[#123b68]/20 blur-[130px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,78,115,0.12),transparent_65%)]" />
            </div>

            <div className="relative z-10 mx-auto max-w-[1500px]">

                {/* HEADER */}
                <div className="px-5 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#86c33c]">
                        Global Education Opportunities
                    </p>

                    <h2 className="mt-5 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                        Discover universities.
                        <br />
                        <span className="text-[#86c33c]">
                            Explore your future.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
                        Explore internationally recognised institutions
                        across our study destinations.
                    </p>
                </div>

                {/* COUNTRY INDICATOR */}
                <div className="mt-10 flex items-center justify-center gap-3">
                    <span className="text-2xl">
                        {currentGroup.flag}
                    </span>

                    <div className="text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                            Explore universities in
                        </p>
                        <h3
                            key={currentGroup.country}
                            className="mt-1 text-lg font-bold text-white animate-[universityFade_.4s_ease]"
                        >
                            {currentGroup.country}
                        </h3>
                    </div>
                </div>


                {/* CONNECTED UNIVERSITY CAROUSEL */}
                <div className="relative mx-auto mt-12 w-full max-w-[1600px]">

                    <div className="relative h-[350px] overflow-hidden sm:h-[510px]">

                        <div
                            key={countryIndex}
                            className="university-chain relative mx-auto h-full w-full"
                        >
                            {currentGroup.universities.map((university, index) => {
                                const offset = index - 2;
                                const distance = Math.abs(offset);
                                const isCenter = offset === 0;
                                const isHovered = hoveredIndex === index;

                                const heights = [
                                    94, 84, 76, 84, 94
                                ];

                                const topPositions = [
                                    3, 9, 14, 9, 3
                                ];

                                return (
                                    <article
                                        key={university.name}
                                        data-index={index}
                                        data-center={isCenter ? "true" : "false"}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        className={`university-chain-card absolute flex flex-col overflow-hidden border border-white/10 ${isCenter ? "z-20" : "z-10"
                                            }`}
                                        style={{
                                            left: `${index * 19}%`,
                                            width: "20%",
                                            height: `${heights[index]}%`,
                                            top: `${topPositions[index]}%`,

                                            clipPath: `polygon(
                                0 0,
                                100% 0,
                                100% 100%,
                                0 100%
                            )`,

                                            transform: `
                                perspective(1000px)
                                rotateY(${offset * -8}deg)
                                scale(${isHovered ? 1.035 : 1})
                            `,

                                            background: isCenter
                                                ? "#174c79"
                                                : "#102a44",

                                            filter:
                                                hoveredIndex === null
                                                    ? isCenter
                                                        ? "brightness(1)"
                                                        : "brightness(.58)"
                                                    : isHovered
                                                        ? "brightness(1.15)"
                                                        : "brightness(.45)",

                                            transition:
                                                "all 650ms cubic-bezier(.22,.75,.25,1)",

                                            transformOrigin: "center center",
                                        }}
                                    >
                                        {/* BACKGROUND ART */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#1c527e] via-[#102e4c] to-[#08192d]" />

                                        {/* Decorative university emblem */}
                                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                            <div className="absolute h-[75%] aspect-square rounded-full border border-white/10" />
                                            <div className="absolute h-[58%] aspect-square rotate-45 border border-white/10" />

                                            <img
                                                src={university.flagImage}
                                                alt={`${university.country} flag`}
                                                className="h-24 w-36 object-contain opacity-25 sm:h-36 sm:w-52"
                                                loading="lazy"
                                            />
                                        </div>

                                        {/* DARK OVERLAY */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black/75" />

                                        {/* UNIVERSITY NAME */}
                                        <div className="university-card-content absolute inset-x-2 top-1/2 -translate-y-1/2 px-2 text-center sm:px-5">
                                            <p className="mb-3 text-[8px] font-bold uppercase tracking-[0.2em] text-white/45 sm:text-[10px]">
                                                University
                                            </p>

                                            <h3 className={`font-heading font-semibold leading-snug text-white ${isCenter
                                                ? "text-base sm:text-2xl"
                                                : "text-sm sm:text-xl"
                                                }`}>
                                                {university.name}
                                            </h3>

                                            <p className="mt-3 text-[10px] text-white/55 sm:text-xs">
                                                {university.city}
                                            </p>
                                        </div>

                                        {/* GREEN ACCENT */}
                                        <div
                                            className={`absolute bottom-0 left-0 h-1 bg-[#86c33c] transition-all duration-500 ${isCenter || isHovered
                                                ? "w-full"
                                                : "w-0"
                                                }`}
                                        />
                                    </article>
                                );
                            })}
                        </div>
                    </div>

                    {/* COUNTRY INFORMATION — OUTSIDE CARDS */}
                    <div
                        key={`country-${countryIndex}`}
                        className="mt-5 flex items-center justify-center gap-4 animate-[universityFade_.5s_ease]"
                    >
                        <img
                            src={currentGroup.universities[0].flagImage}
                            alt={`${currentGroup.country} flag`}
                            className="h-7 w-10 rounded-sm object-cover shadow-sm"
                        />

                        <div>
                            <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                                {currentGroup.country}
                            </h3>
                        </div>
                    </div>

                </div>

                {/* CONTROLS */}
                <div className="relative z-30 mt-5 flex items-center justify-center gap-3 sm:mt-2 sm:gap-7">

                    <button
                        type="button"
                        onClick={previousCountry}
                        aria-label="Previous country"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#86c33c] hover:bg-[#86c33c] hover:text-[#102b50]"
                    >
                        <ChevronLeft size={22} />
                    </button>

                    <div className="flex items-center gap-2">
                        {universityGroups.map((group, index) => (
                            <button
                                key={group.country}
                                type="button"
                                onClick={() => {
                                    setCountryIndex(index);
                                    setHoveredIndex(null);
                                }}
                                aria-label={`Show ${group.country} universities`}
                                className={`h-2 rounded-full transition-all duration-300 ${countryIndex === index
                                    ? "w-8 bg-[#86c33c]"
                                    : "w-2 bg-white/25 hover:bg-white/60"
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={nextCountry}
                        aria-label="Next country"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#86c33c] hover:bg-[#86c33c] hover:text-[#102b50]"
                    >
                        <ChevronRight size={22} />
                    </button>
                </div>

                {/* FOOTNOTE */}
                <p className="mt-7 text-center text-[11px] tracking-wide text-white/35">
                    Explore your opportunities across international study destinations
                </p>
            </div>

            <style jsx>{`
                @keyframes universityFade {
                    from {
                        opacity: 0;
                        transform: translateY(8px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
}


"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";

// Official university website domains
const universityDomains = {
    // CANADA
    "Ontario Tech University": "ontariotechu.ca",
    "University of Waterloo": "uwaterloo.ca",
    "University of Guelph": "uoguelph.ca",
    "Northern Alberta Institute of Technology": "nait.ca",
    "Concordia University of Edmonton": "concordia.ab.ca",
    "Durham College": "durhamcollege.ca",
    "Fanshawe College": "fanshawec.ca",
    "Conestoga College": "conestogac.on.ca",
    "Sheridan College": "sheridancollege.ca",
    "Saskatchewan Polytechnic": "saskpolytech.ca",
    "Trinity Western University": "twu.ca",
    "Cape Breton University": "cbu.ca",
    "Thompson Rivers University": "tru.ca",
    "University of Winnipeg": "uwinnipeg.ca",
    "Lakehead University": "lakeheadu.ca",
    "Seneca Polytechnic": "senecapolytechnic.ca",

    // USA
    "Northeastern University": "northeastern.edu",
    "University of California": "universityofcalifornia.edu",
    "New Jersey Institute of Technology": "njit.edu",
    "Arizona State University": "asu.edu",
    "Florida Institute of Technology": "fit.edu",
    "Kent State University": "kent.edu",
    "New York Institute of Technology": "nyit.edu",
    "University of Cincinnati": "uc.edu",
    "San Francisco State University": "sfsu.edu",
    "University of North Alabama": "una.edu",
    "University of Western States": "uws.edu",
    "Missouri Southern State University": "mssu.edu",
    "University of North Texas": "unt.edu",

    // UNITED KINGDOM
    "University of Leeds": "leeds.ac.uk",
    "Newcastle University": "ncl.ac.uk",
    "University of Leicester": "le.ac.uk",
    "University of Worcester": "worcester.ac.uk",
    "University of Winchester": "winchester.ac.uk",
    "Leeds Trinity University": "leedstrinity.ac.uk",
    "University of West London": "uwl.ac.uk",
    "University of Law": "law.ac.uk",
    "University of the West of Scotland": "uws.ac.uk",
    "Anglia Ruskin University": "aru.ac.uk",
    "London Metropolitan University": "londonmet.ac.uk",
    "Leeds Beckett University": "leedsbeckett.ac.uk",
    "De Montfort University": "dmu.ac.uk",
    "University of Hull": "hull.ac.uk",
    "University of East Anglia": "uea.ac.uk",

    // AUSTRALIA
    "Adelaide University": "adelaide.edu.au",
    "Australian National University": "anu.edu.au",
    "Monash University": "monash.edu",
    "University of New South Wales": "unsw.edu.au",
    "University of Queensland": "uq.edu.au",
    "University of Sydney": "sydney.edu.au",
    "University of Western Australia": "uwa.edu.au",
    "University of Technology Sydney": "uts.edu.au",
    "The University of Newcastle": "newcastle.edu.au",
    "Deakin University": "deakin.edu.au",
    "Swinburne University of Technology": "swinburne.edu.au",
    "Queensland University of Technology": "qut.edu.au",
    "Macquarie University": "mq.edu.au",
    "Victoria University": "vu.edu.au",
    "University of the Sunshine": "usc.edu.au",

    // NEW ZEALAND
    "Auckland University of Technology": "aut.ac.nz",
    "University of Auckland": "auckland.ac.nz",
    "University of Canterbury": "canterbury.ac.nz",
    "Massey University": "massey.ac.nz",
    "Southern Institute of Technology": "sit.ac.nz",
    "Whitireia New Zealand": "whitireiaweltec.ac.nz",
    "Auckland Institute of Studies": "ais.ac.nz",
    "Unitec Institute of Technology": "unitec.ac.nz",
    "Lincoln University": "lincoln.ac.nz",

    // DUBAI / UAE
    "University of Birmingham - Dubai": "birmingham.ac.uk",
    "Abu Dhabi University": "adu.ac.ae",
    "American University in Dubai": "aud.edu",
    "Brookstone Institute of Global Studies": "brookstone.edu",
    "The British University in Dubai": "buid.ac.ae",
    "Royal Roads University": "royalroads.ca",

    // EUROPE
    "Dublin City University": "dcu.ie",
    "Munster Technological University": "mtu.ie",
    "Paris School of Business": "psbedu.paris",
    "Halmstad University": "hh.se",
    "Kristianstad University": "hkr.se",
    "University of Groningen": "rug.nl",
    "Aalto University": "aalto.fi",
    "Tampere University": "tuni.fi",
    "Schiller International University": "schiller.edu",
    "Swiss Business School": "sbs.edu",
};

const universityGroups = [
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
        country: "Europe",
        flag: "🇪🇺",
        universities: [
            {
                name: "Dublin City University",
                country: "Ireland",
                flag: "🇮🇪",
                flagImage: "https://flagcdn.com/w160/eu.png",
                initials: "DCU",
                city: "Dublin, Ireland",
            },
            {
                name: "Munster Technological University",
                country: "Ireland",
                flag: "🇮🇪",
                flagImage: "https://flagcdn.com/w160/eu.png",
                initials: "MTU",
                city: "Cork, Ireland",
            },
            {
                name: "Paris School of Business",
                country: "France",
                flag: "🇫🇷",
                flagImage: "https://flagcdn.com/w160/eu.png",
                initials: "PSB",
                city: "Paris, France",
            },
            {
                name: "Halmstad University",
                country: "Sweden",
                flag: "🇸🇪",
                flagImage: "https://flagcdn.com/w160/eu.png",
                initials: "HU",
                city: "Halmstad, Sweden",
            },
            {
                name: "Kristianstad University",
                country: "Sweden",
                flag: "🇸🇪",
                flagImage: "https://flagcdn.com/w160/eu.png",
                initials: "KU",
                city: "Kristianstad, Sweden",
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
        <section className="relative overflow-hidden bg-[#f5f8fb] py-16 sm:py-24">

            {/* SUBTLE BACKGROUND */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-[120px]" />
                <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#86c33c]/10 blur-[100px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-[1500px]">

                {/* HEADER */}
                <div className="px-5 text-center">
                    <p className="inline-flex items-center gap-2 rounded-full border border-[#86c33c]/30 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-blue shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-[#86c33c]" />
                        Global University Network
                    </p>

                    <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
                        Discover universities.
                        <br />
                        <span className="text-brand-blue">
                            Build your future.
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                        Explore leading institutions across our international
                        study destinations and find the right place for your
                        academic journey.
                    </p>
                </div>

                {/* COUNTRY LABEL */}
                <div
                    key={`heading-${countryIndex}`}
                    className="mt-12 flex items-center justify-center gap-3"
                >
                    <img
                        src={currentGroup.universities[0].flagImage}
                        alt={`${currentGroup.country} flag`}
                        className="h-7 w-10 rounded object-cover shadow-sm"
                    />

                    <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                            Explore institutions in
                        </p>
                        <h3 className="font-heading text-lg font-bold text-navy sm:text-xl">
                            {currentGroup.country}
                        </h3>
                    </div>
                </div>

                {/* FIVE UNIVERSITY CARDS */}
                <div className="relative mx-auto md:mx-9 mt-8 w-full">

                    <div className="relative h-[350px] overflow-hidden sm:h-[460px] lg:h-[390px]">

                        <div
                            key={countryIndex}
                            className="university-chain relative mx-auto h-full w-full"
                        >
                            {currentGroup.universities.map((university, index) => {
                                const offset = index - 2;
                                const isCenter = offset === 0;
                                const isHovered = hoveredIndex === index;

                                const domain = universityDomains[university.name];

                                const logoUrl = domain
                                    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
                                    : null;

                                const heights = [84, 91, 100, 91, 84];
                                const topPositions = [8, 4.5, 0, 4.5, 8];

                                return (
                                    <article
                                        key={university.name}
                                        data-index={index}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        className={`university-chain-card absolute flex flex-col overflow-hidden rounded-2xl border ${isCenter
                                            ? "z-20 border-[#86c33c] bg-green-50"
                                            : "z-10 border-slate-200"
                                            }`}
                                        style={{
                                            left: `${index * 19}%`,
                                            width: "20%",
                                            height: `${heights[index]}%`,
                                            top: `${topPositions[index]}%`,
                                            transform: `
                                            perspective(1000px)
                                            rotateY(${offset * -5}deg)
                                            scale(${isHovered ? 1.025 : 1})
                                        `,
                                            filter: isHovered
                                                ? "brightness(1)"
                                                : isCenter
                                                    ? "brightness(1)"
                                                    : "brightness(.96)",
                                            transition:
                                                "all 500ms cubic-bezier(.22,.75,.25,1)",
                                            transformOrigin: "center center",
                                        }}
                                    >
                                        {/* TOP ACCENT */}
                                        <div
                                            className={`h-1 w-full shrink-0 ${isCenter
                                                ? "bg-[#86c33c]"
                                                : "bg-slate-100"
                                                }`}
                                        />

                                        {/* CARD CONTENT */}
                                        <div className="flex flex-1 flex-col items-center justify-center px-2 py-4 text-center sm:px-4 sm:py-6">

                                            {/* UNIVERSITY LOGO */}
                                            <div
                                                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white p-2 sm:h-[76px] sm:w-[76px] ${isCenter
                                                    ? "shadow-md"
                                                    : "shadow-sm"
                                                    }`}
                                            >
                                                {logoUrl ? (
                                                    <img
                                                        src={logoUrl}
                                                        alt={`${university.name} logo`}
                                                        className="h-full w-full object-contain"
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = "none";
                                                            e.currentTarget.nextElementSibling.style.display = "flex";
                                                        }}
                                                    />
                                                ) : null}

                                                <div
                                                    className="h-full w-full items-center justify-center rounded-lg bg-[#f0f5fa] font-heading text-sm font-bold text-brand-blue"
                                                    style={{
                                                        display: logoUrl ? "none" : "flex",
                                                    }}
                                                >
                                                    {university.initials}
                                                </div>
                                            </div>

                                            {/* UNIVERSITY LABEL */}
                                            <p className="mt-4 text-[8px] font-bold uppercase tracking-[0.16em] text-[#86a0b4] sm:text-[9px]">
                                                University
                                            </p>

                                            {/* NAME */}
                                            <h3
                                                className={`mt-2 max-w-full font-heading font-bold leading-snug text-navy ${isCenter
                                                    ? "text-sm sm:text-xl lg:text-2xl"
                                                    : "text-[11px] sm:text-base lg:text-lg"
                                                    }`}
                                            >
                                                {university.name}
                                            </h3>

                                            {/* CITY */}
                                            <p className="mt-2 text-[9px] leading-relaxed text-slate-500 sm:text-xs">
                                                {university.city}
                                            </p>
                                        </div>

                                        {/* BOTTOM ACCENT */}
                                        <div
                                            className={`h-1 shrink-0 transition-all duration-300 ${isCenter || isHovered
                                                ? "bg-[#86c33c]"
                                                : "bg-transparent"
                                                }`}
                                        />
                                    </article>
                                );
                            })}
                        </div>
                    </div>

                </div>

                {/* CONTROLS */}
                <div className="relative z-30 mt-9 flex items-center justify-center gap-5">

                    <button
                        type="button"
                        onClick={previousCountry}
                        aria-label="Previous country"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition hover:border-[#86c33c] hover:bg-[#86c33c] hover:text-navy"
                    >
                        <ChevronLeft size={21} />
                    </button>

                    <div className="flex items-center gap-2.5">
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
                                    : "w-2 bg-slate-300 hover:bg-brand-blue"
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={nextCountry}
                        aria-label="Next country"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-sm transition hover:border-[#86c33c] hover:bg-[#86c33c] hover:text-navy"
                    >
                        <ChevronRight size={21} />
                    </button>
                </div>

                {/* FOOTNOTE */}
                <p className="mt-7 text-center text-xs text-slate-400">
                    Your international education journey starts with the right choice.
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

            @media (max-width: 640px) {
                .university-chain-card {
                    border-radius: 12px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .university-chain-card {
                    transition: none !important;
                }
            }
        `}</style>
        </section>
    );

}

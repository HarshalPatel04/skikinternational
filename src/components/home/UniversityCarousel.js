"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";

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

const cardThemes = [
    "from-[#102b50] via-[#16466d] to-[#0b203d]",
    "from-[#172b3e] via-[#24556a] to-[#102638]",
    "from-[#102c4f] via-[#24518a] to-[#0a1e38]",
    "from-[#253a4b] via-[#3b6172] to-[#172c3d]",
    "from-[#132a45] via-[#305b72] to-[#0b2038]",
];

function getChainClipPath(index, total = 5) {
    const points = 60;

    // Strong, continuous curve across the entire chain.
    const topY = (x) =>
        19 * (1 - Math.pow(2 * x - 1, 2));

    const bottomY = (x) => 100 - topY(x);

    const coordinates = [];

    // Shared top curve
    for (let i = 0; i <= points; i++) {
        const localX = i / points;
        const globalX = (index + localX) / total;

        coordinates.push(
            `${(localX * 100).toFixed(3)}% ${topY(globalX).toFixed(3)}%`
        );
    }

    // Shared bottom curve
    for (let i = points; i >= 0; i--) {
        const localX = i / points;
        const globalX = (index + localX) / total;

        coordinates.push(
            `${(localX * 100).toFixed(3)}% ${bottomY(globalX).toFixed(3)}%`
        );
    }

    return `polygon(${coordinates.join(", ")})`;
}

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

    const sectionRef = useRef(null);
    const [hasEntered, setHasEntered] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section || hasEntered) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasEntered(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.046,
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, [hasEntered]);

    function getUniversitySlug(name) {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    function UniversityLogo({ university, domain, className = "", alt = "" }) {
        const localLogo = `/university/${getUniversitySlug(university.name)}.png`;

        const favicon = domain
            ? `https://www.google.com/s2/favicons?domain=${domain}&sz=256`
            : null;

        const [logoSrc, setLogoSrc] = useState(localLogo);
        const [failed, setFailed] = useState(false);

        return (
            <>
                {!failed && (
                    <img
                        src={logoSrc}
                        alt={alt}
                        className={className}
                        onError={() => {
                            if (logoSrc !== favicon && favicon) {
                                setLogoSrc(favicon);
                            } else {
                                setFailed(true);
                            }
                        }}
                    />
                )}
            </>
        );
    }

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-[#050b14] py-20 sm:py-28"
        >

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
                <div className="relative left-1/2 mt-12 w-screen -translate-x-1/2">

                    <div className="relative h-[390px] w-full overflow-hidden sm:h-[510px]">

                        <div
                            key={countryIndex}
                            className="university-chain relative mx-auto h-full w-full"
                        >
                            {currentGroup.universities.slice(0, 5).map((university, index) => {
                                const isCenter = index === 2;
                                const isHovered = hoveredIndex === index;

                                const domain = universityDomains[university.name];

                                return (
                                    <article
                                        key={university.name}
                                        data-index={index}
                                        data-center={isCenter ? "true" : "false"}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        className={`university-chain-card absolute inset-y-0 flex flex-col overflow-hidden ${isCenter ? "z-20" : "z-10"
                                            }`}
                                        style={{
                                            left: `${index * 20}%`,
                                            width: "20%",
                                            clipPath: getChainClipPath(index),

                                            background: isCenter
                                                ? "#174c79"
                                                : "#102a44",

                                            filter:
                                                hoveredIndex === null
                                                    ? isCenter
                                                        ? "brightness(1)"
                                                        : "brightness(.64)"
                                                    : isHovered
                                                        ? "brightness(1.64)"
                                                        : "brightness(.64)",

                                            transition: "filter 500ms ease",

                                            // Entrance animation: rightmost card enters first
                                            animation: hasEntered
                                                ? "universityCardEnter 1200ms cubic-bezier(0.22, 1, 0.36, 1) both"
                                                : "none",

                                            animationDelay: hasEntered
                                                ? `${(4 - index) * 120}ms`
                                                : "0ms",
                                        }}
                                    >
                                        {/* UNIVERSITY BACKGROUND LOGO */}
                                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                            <UniversityLogo
                                                university={university}
                                                domain={domain}
                                                alt=""
                                                className="h-[75%] w-[75%] object-contain opacity-[0.12]"
                                            />
                                        </div>

                                        {/* DARK OVERLAY */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-[#102b43]/65 via-transparent to-[#061522]/90" />

                                        {/* UNIVERSITY CONTENT */}
                                        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-2 text-center sm:px-5">

                                            {/* UNIVERSITY LOGO */}
                                            <div className="mb-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-4 border-green-500 bg-white p-2 shadow-lg sm:h-14 sm:w-14">
                                                <UniversityLogo
                                                    university={university}
                                                    domain={domain}
                                                    alt={`${university.name} logo`}
                                                    className="h-full w-full object-contain"
                                                />
                                            </div>

                                            <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-[#86C33C] sm:text-[9px]">
                                                UNIVERSITY
                                            </p>

                                            <h3 className="mt-2 max-w-full break-words font-heading text-xs font-bold leading-snug text-white sm:text-lg">
                                                {university.name}
                                            </h3>

                                            <p className="mt-2 text-[8px] text-white/65 sm:text-xs">
                                                {university.city}
                                            </p>
                                        </div>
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
                        transform: translateY(6px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

               @keyframes universityCardEnter {
    from {
        opacity: 0;
        transform: translateX(110vw);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}
            `}</style>
        </section>
    );
}
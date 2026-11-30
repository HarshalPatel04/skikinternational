
"use client";

import { useMemo } from "react";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import Link from "next/link";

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
                            {repeated.map((university, index) => {
                                const domain = universityDomains[university];

                                const logoUrl = domain
                                    ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
                                    : null;

                                return (
                                    <Link
                                        key={`${university}-${index}`}
                                        href={`/contact?destination=${country}&university=${encodeURIComponent(university)}`}
                                        className="university-partner-card group"
                                    >
                                        <div className="flex h-full items-center gap-5 bg-white rounded-2xl p-6">

                                            {/* UNIVERSITY LOGO */}
                                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-2 transition duration-300 group-hover:border-[#86C33C]">
                                                {logoUrl ? (
                                                    <img
                                                        src={logoUrl}
                                                        alt={`${university} logo`}
                                                        className="h-full w-full object-contain"
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = "none";
                                                            e.currentTarget.nextElementSibling.style.display = "flex";
                                                        }}
                                                    />
                                                ) : null}

                                                <div
                                                    className="h-full w-full items-center justify-center text-brand-blue"
                                                    style={{ display: logoUrl ? "none" : "flex" }}
                                                >
                                                    <GraduationCap size={28} />
                                                </div>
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
                                );
                            })}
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

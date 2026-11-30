
"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe2, ArrowRight, ExternalLink } from "lucide-react";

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
                    const domain = universityDomains[university];

                    const logoUrl = domain
                        ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
                        : null;

                    const websiteUrl = domain
                        ? `https://${domain}`
                        : null;

                    return (
                        <article
                            key={`${university}-${index}`}
                            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#86C33C]/70 hover:shadow-xl"
                        >
                            <div className="h-1.5 w-full bg-gradient-to-r from-navy via-brand-blue to-[#86C33C]" />

                            <div className="flex flex-1 flex-col p-7 sm:p-8">

                                {/* UNIVERSITY LOGO + COUNTRY */}
                                <div className="flex items-start justify-between gap-4">
                                    <a
                                        href={websiteUrl || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${university} official website`}
                                        className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-2 transition group-hover:border-[#86C33C]/50"
                                        onClick={(e) => {
                                            if (!websiteUrl) e.preventDefault();
                                        }}
                                    >
                                        {logoUrl ? (
                                            <img
                                                src={logoUrl}
                                                alt={`${university} logo`}
                                                className="h-full w-full object-contain"
                                                loading="lazy"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = "none";
                                                }}
                                            />
                                        ) : (
                                            <Globe2
                                                size={28}
                                                className="text-brand-blue"
                                            />
                                        )}
                                    </a>

                                    <span className="rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-slate-600">
                                        {shortName}
                                    </span>
                                </div>

                                {/* UNIVERSITY NAME */}
                                <p className="mt-7 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                                    <Globe2 size={14} />
                                    Study destination
                                </p>

                                {websiteUrl ? (
                                    <a
                                        href={websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-3 inline-flex items-start gap-2 text-xl font-bold leading-snug text-navy transition hover:text-brand-blue sm:text-2xl"
                                    >
                                        {university}
                                        <ExternalLink
                                            size={16}
                                            className="mt-1 shrink-0 opacity-0 transition group-hover:opacity-100"
                                        />
                                    </a>
                                ) : (
                                    <h3 className="mt-3 text-xl font-bold leading-snug text-navy sm:text-2xl">
                                        {university}
                                    </h3>
                                )}

                                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                                    Explore available courses, admission requirements,
                                    and study opportunities at {university}.
                                </p>

                                {/* ACTIONS */}
                                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                                    <Link
                                        href={`/contact?destination=${country}&university=${encodeURIComponent(university)}`}
                                        className="inline-flex items-center gap-2 font-semibold text-brand-blue transition hover:text-navy"
                                    >
                                        Enquire
                                        <ArrowRight size={16} />
                                    </Link>

                                    {websiteUrl && (
                                        <a
                                            href={websiteUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-brand-blue"
                                        >
                                            Official website
                                            <ExternalLink size={14} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* SHOW MORE / LESS */}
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
                            className={`transition-transform duration-300 ${showAll
                                    ? "-rotate-90"
                                    : "group-hover:translate-x-1"
                                }`}
                        />
                    </button>
                </div>
            )}
        </>
    );
}


import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Globe2,
  BookOpen,
  FileCheck2,
  CheckCircle2,
  MessageCircle,
  Star,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import PostsCarousel from "@/components/home/PostsCarousel";
import { AnimatedStat } from "@/components/home/HomeAnimations";
import { HeroTypingHeading } from "@/components/home/HomeAnimations";
import Testimonials from "@/components/home/Testimonials";
import ProcessJourney from "@/components/JourneyProcess";
import JourneyProcess from "@/components/JourneyProcess";
import HomeHero from "@/components/home/HomeHero";
import DestinationReveal from "@/components/home/DestinationReveal";
import UniversityCarousel from "@/components/home/UniversityCarousel";

const destinations = [
  {
    name: "United States",
    detail: "Discover global opportunities",
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85",
    code: "usa",
  },
  {
    name: "Canada",
    detail: "Education and new beginnings",
    image:
      "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=900&q=85",
    code: "ca",
  },
  {
    name: "Australia",
    detail: "Study, explore, and grow",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=900&q=85",
    code: "au",
  },
  {
    name: "United Kingdom",
    detail: "World-renowned universities",
    image:
      "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=900&q=85",
    code: "uk",
  },
  {
    name: "New Zealand",
    detail: "Quality education and beautiful surroundings",
    image:
      "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=85",
    code: "nz",
  },
  {
    name: "Europe",
    detail: "Explore diverse study destinations",
    image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85",
    code: "europe",
},
];

const services = [
  {
    number: "01",
    title: "Visa & Immigration",
    description:
      "Get guidance for study, spouse, and visitor visas to explore opportunities and travel abroad.",
    icon: GraduationCap,
    href: "/services",
  },
  {
    icon: FileCheck2,
    number: "02",
    title: "Visa Guidance",
    description:
      "Get guidance with student, spouse, and visitor visa applications and documentation.",
  },
  {
    icon: BookOpen,
    number: "03",
    title: "IELTS & PTE Coaching",
    description:
      "Prepare for your English language tests with structured learning and practice.",
  },
  {
    icon: Globe2,
    number: "04",
    title: "Spoken English",
    description:
      "Build your communication skills and confidence for your international journey.",
  },
];

const stats = [
  { value: "8+", label: "Years of Experience" },
  { value: "1,000+", label: "Visa Approvals* " },
  { value: "5+", label: "Study Destinations" },
];

export default function Home() {
  return (
    <main>

      <HomeHero />

      {/* STATISTICS */}
      <section className="border-b border-border bg-green-50">
        <div className="container-width pt-3 grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-5 py-7 text-center">
              <AnimatedStat value={stat.value} />
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="container-width pb-3 text-right text-[10px] text-muted">
          *Visa approval figure supplied in countries page; confirm with team.
        </p>
      </section>

      <DestinationReveal>

        {/* DESTINATIONS */}
        <section className="section-padding bg-surface">
          <div className="container-width">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <span className="section-label">Explore the world</span>
                <h2 className="mt-4 max-w-xl font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
                  Find your destination.
                  <br />
                  <span className="text-brand-blue">Shape your future.</span>
                </h2>
              </div>
              <Link
                href="/countries"
                className="inline-flex items-center gap-2 self-start font-bold text-navy transition hover:text-brand-blue sm:self-auto"
              >
                View all destinations
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((destination) => (
                <Link
                  key={destination.code}
                  href={`/countries/${destination.code}`}
                  className="group overflow-hidden rounded-xl border border-border bg-green-50 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 font-heading text-xl font-bold text-white">
                      {destination.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <span className="text-sm text-muted">{destination.detail}</span>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-brand-blue transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </DestinationReveal>

      {/* POSTS CAROUSEL */}
      <PostsCarousel />

      <Testimonials />

      <JourneyProcess />

      <UniversityCarousel />

      {/* SERVICES */}
      <section className="section-padding bg-surface">
        <div className="container-width">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">How we help</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
              Guidance for every step
              <br className="hidden sm:block" /> of your journey.
            </h2>
            <p className="mt-4 leading-7 text-muted">
              From choosing a destination to preparing your application, get
              support at every important stage.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="group rounded-xl border border-border bg-green-50 p-6 transition duration-300 hover:border-navy/20 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-brand-blue transition group-hover:bg-navy group-hover:text-white">
                      <Icon size={24} />
                    </div>
                    <span className="font-heading text-sm font-bold text-slate-300">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 min-h-[84px] text-sm leading-6 text-muted">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy transition group-hover:text-brand-blue"
                  >
                    Learn more <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY SKIK */}
      <section className="section-padding overflow-hidden bg-navy text-white">
        <div className="container-width grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="section-label !text-[#86C33C]">
              The Skik difference
            </span>
            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
              Your ambitions deserve
              <br />
              <span className="text-[#86C33C]">the right guidance.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-slate-300">
              Every student's journey is different. We help you understand
              your options, prepare your documents, and take informed steps
              towards your international education goals.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: Users,
                  title: "Personalized Support",
                  text: "Guidance tailored to your goals.",
                },
                {
                  icon: ShieldCheck,
                  title: "Application Guidance",
                  text: "Help understanding documentation and processes.",
                },
                {
                  icon: GraduationCap,
                  title: "Education Planning",
                  text: "Explore suitable courses and destinations.",
                },
                {
                  icon: MessageCircle,
                  title: "Friendly Assistance",
                  text: "Get answers to your questions along the way.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50/10 text-[#86C33C]">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-300">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-2 font-bold text-[#86C33C] hover:text-white"
            >
              More about Skik International <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-brand-blue/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <div className="relative h-[430px]">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
                  alt="Students collaborating on their education goals"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/15 bg-navy/70 p-5 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <Plane size={26} className="text-[#86C33C]" />
                    <div>
                      <p className="font-heading text-lg font-bold">
                        Your future has no borders.
                      </p>
                      <p className="mt-1 text-sm text-slate-300">
                        Start planning your next chapter today.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-surface">
        <div className="container-width">
          <div className="relative overflow-hidden rounded-2xl bg-green-50 px-6 py-12 shadow-sm sm:px-12 sm:py-14 lg:px-16">
            <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-blue-100/60 blur-3xl" />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="section-label">Your next step starts here</span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
                  Let's turn your global
                  <br className="hidden sm:block" /> ambitions into a plan.
                </h2>
                <p className="mt-4 leading-7 text-muted">
                  Talk to our team about your education goals, visa guidance,
                  or English language preparation.
                </p>
              </div>
              <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">

                <Link
                  href="/contact"
                  style={{ color: "#ffffff" }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-4 font-bold transition hover:bg-brand-blue"
                >
                  Book a Consultation
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="https://wa.me/918000576969"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-4 font-bold text-navy transition bg-green-400 hover:bg-surface"
                >
                  <MessageCircle size={18} /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main >
  );
}

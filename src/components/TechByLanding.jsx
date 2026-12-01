
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  BriefcaseBusiness,
  Users,
  Building2,
  Handshake,
  CheckCircle2,
  Globe2,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  FileText,
  Newspaper,
  Laptop,
  Target,
  ChevronDown,
  Sparkles,
  UserCheck,
  Network,
  Layers3,
  Mail,
  MapPin,
} from "lucide-react";
import RecruiterAllJobs from "./RecruiterAllJobs";
import RecentRecruiterJobs from "./RecentRecruiterJobs";
import Footer from "./Footer";

const services = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Job Opportunities",
    description:
      "Discover career opportunities across IT, non-IT, BPO, customer support, sales, and other industries.",
    link: "/jobs",
    action: "Explore opportunities",
  },
  {
    number: "02",
    icon: Building2,
    title: "Recruitment Solutions",
    description:
      "A dedicated platform for recruiters to publish requirements, connect with talent, and manage recruitment activities.",
    link: "/recruiter-auth",
    action: "Recruiter access",
  },
  {
    number: "03",
    icon: Network,
    title: "Vendor Network",
    description:
      "Support recruitment partnerships through job visibility, candidate submissions, and submission tracking.",
    link: "/vendor-tracker",
    action: "Explore vendor tracker",
  },
  {
    number: "04",
    icon: Newspaper,
    title: "Employment Updates",
    description:
      "Access employment news, government recruitment information, exam updates, and career-related resources.",
    link: "/news",
    action: "View latest updates",
  },
  {
    number: "05",
    icon: GraduationCap,
    title: "Interview Preparation",
    description:
      "Explore interview guidance and useful resources to prepare for your next career opportunity.",
    link: "/interview-preparation",
    action: "Prepare for interviews",
  },
  {
    number: "06",
    icon: TrendingUp,
    title: "Career Development",
    description:
      "Find useful information and resources to support professional development and career growth.",
    link: "/career-resources",
    action: "Explore resources",
  },
];

const audiences = [
  {
    icon: UserCheck,
    label: "01 / CANDIDATES",
    title: "Find opportunities that move your career forward.",
    description:
      "Explore job openings across different industries and access resources that support your professional journey.",
    features: [
      "Browse jobs across multiple industries",
      "Apply without candidate application charges",
      "Explore employment and government updates",
      "Access interview preparation resources",
    ],
    button: "Explore Jobs",
    link: "/jobs",
  },
  {
    icon: Building2,
    label: "02 / RECRUITERS",
    title: "Make recruitment more organized and connected.",
    description:
      "Access recruitment tools to publish job requirements, connect with candidates, and collaborate with recruitment partners.",
    features: [
      "Publish job requirements",
      "Connect with potential candidates",
      "Work with recruitment vendors",
      "Manage recruitment activities",
    ],
    button: "Recruiter Access",
    link: "/recruiter-auth",
  },
  {
    icon: Handshake,
    label: "03 / VENDORS",
    title: "Build stronger recruitment partnerships.",
    description:
      "Connect with recruiters, participate in shared opportunities, and follow the progress of candidate submissions.",
    features: [
      "Explore recruiter-shared openings",
      "Submit candidate profiles",
      "Track submission progress",
      "View vendor-visible status updates",
    ],
    button: "Open Vendor Tracker",
    link: "/vendor-tracker",
  },
];

const faqs = [
  {
    question: "What is TechBy?",
    answer:
      "TechBy is a career and recruitment platform that brings job seekers, recruiters, and recruitment vendors together. It also provides employment updates and career resources.",
  },
  {
    question: "Is TechBy free for job seekers?",
    answer:
      "Yes. Candidates can browse available job opportunities and apply without paying a candidate application fee.",
  },
  {
    question: "Can companies and recruiters publish jobs?",
    answer:
      "Recruiters can access the dedicated recruiter platform to manage recruitment activities and publish available job requirements.",
  },
  {
    question: "What is the Vendor Tracker?",
    answer:
      "Vendor Tracker allows vendors to look up their submissions using their vendor email and the relevant TechBy recruiter name. It displays vendor-visible submission statuses and approved updates.",
  },
  {
    question: "Does TechBy guarantee employment?",
    answer:
      "No. TechBy provides access to opportunities and recruitment workflows. Hiring decisions, interviews, and final selections are made by employers and their recruitment teams.",
  },
  {
    question: "Does TechBy provide government job information?",
    answer:
      "TechBy provides employment news and government recruitment information. Candidates should verify eligibility, deadlines, and official notifications on the relevant government website.",
  },
];

const principles = [
  {
    icon: Target,
    title: "Opportunity focused",
    description:
      "Making career opportunities easier to discover and access.",
  },
  {
    icon: Network,
    title: "Connected ecosystem",
    description:
      "Bringing candidates, recruiters, and vendors together.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent workflows",
    description:
      "Providing clear job information and vendor-visible updates.",
  },
  {
    icon: Layers3,
    title: "One platform",
    description:
      "Combining job discovery, recruitment, and career resources.",
  },
];

function SectionLabel({ children, light = false }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-8 bg-emerald-500" />
      <span
        className={`text-xs font-bold uppercase tracking-[0.2em] ${
          light ? "text-emerald-400" : "text-emerald-700"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function PrimaryButton({ to, children, light = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-bold transition duration-300 ${
        light
          ? "bg-white text-slate-950 hover:bg-emerald-50"
          : "bg-emerald-600 text-white shadow-lg shadow-emerald-600/15 hover:-translate-y-0.5 hover:bg-emerald-700"
      }`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export default function TechByLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white font-sans text-slate-900">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B18]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(16,185,129,0.19),transparent_42%)]" />
        <div className="absolute -right-40 bottom-0 -z-10 h-[550px] w-[550px] rounded-full border border-emerald-400/10" />
        <div className="absolute -right-24 bottom-16 -z-10 h-[380px] w-[380px] rounded-full border border-emerald-400/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
          <div>
            <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-semibold tracking-wide text-emerald-200">
                A CONNECTED CAREER & RECRUITMENT PLATFORM
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[68px]">
               Simplifying Hiring,
              <span className="mt-2 block text-emerald-400">
                 Empowering Careers.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Discover opportunities, connect with recruitment
              professionals, and access career resources through one
              integrated platform built around the world of work.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <PrimaryButton to="all-jobs">
                Explore Opportunities
              </PrimaryButton>

              <Link
                to="/recruiter-login"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-emerald-400/60 hover:bg-white/5"
              >
                Recruiter Access
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                No candidate application fee
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Multiple industries
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative hidden md:block mx-auto w-full max-w-lg">
            <div className="absolute inset-5 rounded-full bg-emerald-500/15 blur-[90px]" />

            <div className="relative rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="text-lg font-bold text-white">
                    The TechBy Ecosystem
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    One platform. Multiple possibilities.
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-400/15 p-3">
                  <Globe2 className="h-6 w-6 text-emerald-400" />
                </div>
              </div>

              <div className="relative my-8 flex items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-dashed border-emerald-400/20" />
                <div className="absolute h-44 w-44 rounded-full border border-emerald-400/20" />

                <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-3xl border border-emerald-300/30 bg-emerald-600 shadow-2xl shadow-emerald-500/20">
                  <span className="text-3xl font-black text-white">
                    TechBy
                  </span>
                  <span className="mt-1 text-[9px] font-semibold tracking-[2px] text-emerald-100">
                    CONNECTED
                  </span>
                </div>

                <div className="absolute left-0 top-5 flex items-center gap-2 rounded-xl border border-white/10 bg-[#102B25] p-3 shadow-xl">
                  <Users className="h-5 w-5 text-emerald-400" />
                  <span className="text-xs font-semibold text-white">
                    Candidates
                  </span>
                </div>

                <div className="absolute right-0 top-5 flex items-center gap-2 rounded-xl border border-white/10 bg-[#102B25] p-3 shadow-xl">
                  <Building2 className="h-5 w-5 text-blue-300" />
                  <span className="text-xs font-semibold text-white">
                    Recruiters
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 flex items-center gap-2 rounded-xl border border-white/10 bg-[#102B25] p-3 shadow-xl">
                  <Handshake className="h-5 w-5 text-purple-300" />
                  <span className="text-xs font-semibold text-white">
                    Vendors
                  </span>
                </div>

                <div className="absolute bottom-0 right-0 flex items-center gap-2 rounded-xl border border-white/10 bg-[#102B25] p-3 shadow-xl">
                  <GraduationCap className="h-5 w-5 text-amber-300" />
                  <span className="text-xs font-semibold text-white">
                    Careers
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">
                <p className="text-sm font-bold text-white">
                  Connecting the recruitment journey
                </p>
                <p className="mt-2 text-xs leading-6 text-emerald-100/70">
                  From discovering a job to managing recruitment
                  partnerships, everything starts with a connection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* <RecruiterAllJobs /> */}
<RecentRecruiterJobs
  viewAllPath="/all-jobs"
  limit={6}
/>
      {/* PLATFORM INTRODUCTION */}
      {/* <section className="border-b border-slate-100 bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <SectionLabel>THE PLATFORM</SectionLabel>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              More than a job portal.
              <span className="block text-emerald-600">
                A connected ecosystem.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              TechBy brings together the different sides of the employment
              ecosystem. Candidates can discover opportunities, recruiters
              can manage hiring activities, and vendors can participate in
              recruitment partnerships.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-500">
              Our goal is to make career discovery and recruitment
              collaboration more accessible, organized, and straightforward.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 px-5 sm:px-8 lg:grid-cols-4">
          {[
            { icon: Users, title: "Job Seekers", subtitle: "Discover opportunities" },
            { icon: Building2, title: "Recruiters", subtitle: "Manage hiring" },
            { icon: Handshake, title: "Vendors", subtitle: "Build partnerships" },
            { icon: GraduationCap, title: "Professionals", subtitle: "Grow careers" },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="border-l-2 border-emerald-500 px-5 py-3"
              >
                <Icon className="mb-5 h-6 w-6 text-emerald-600" />
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </section> */}

     
{/* SERVICES */}
<section className="bg-[#071B18] py-24">
  <div className="mx-auto max-w-7xl px-5 sm:px-8">
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <SectionLabel>OUR SERVICES</SectionLabel>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Everything you need.
          <span className="block text-emerald-400">
            Connected in one place.
          </span>
        </h2>
      </div>

      <p className="max-w-md text-sm leading-7 text-slate-300">
        Explore the services and resources available across the
        TechBy platform.
      </p>
    </div>

    <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.number}
            className="group rounded-2xl border border-emerald-900/80 bg-[#0B2722] p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-[#10332B] hover:shadow-xl hover:shadow-emerald-950/40"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl border border-emerald-800/70 bg-emerald-500/10 p-3 text-emerald-400 transition duration-300 group-hover:border-emerald-400 group-hover:bg-emerald-500 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>

              <span className="text-sm font-bold tracking-widest text-emerald-800 transition group-hover:text-emerald-400">
                {item.number}
              </span>
            </div>

            <h3 className="mt-7 text-xl font-bold text-white transition group-hover:text-emerald-300">
              {item.title}
            </h3>

            <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-300">
              {item.description}
            </p>

            <Link
              to={item.link}
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-400 transition hover:text-emerald-300"
            >
              {item.action}
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        );
      })}
    </div>
  </div>
</section>


      {/* WHO WE SERVE */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>WHO WE SERVE</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Designed around the people behind every opportunity.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500">
              Different users. Different goals. One connected platform.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            {audiences.map((item, index) => {
              const Icon = item.icon;
              const reversed = index % 2 === 1;

              return (
                <div
                  key={item.label}
                  className={`grid overflow-hidden rounded-3xl border border-slate-200 lg:grid-cols-2 ${
                    reversed ? "bg-[#F8FAF9]" : "bg-white"
                  }`}
                >
                  <div
                    className={`flex flex-col justify-center p-8 sm:p-12 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <span className="text-xs font-bold tracking-[0.18em] text-emerald-700">
                      {item.label}
                    </span>

                    <div className="mt-5 inline-flex w-fit rounded-2xl bg-emerald-50 p-4 text-emerald-700">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="mt-7 max-w-lg text-3xl font-bold leading-tight tracking-tight text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-8">
                      <PrimaryButton to={item.link}>
                        {item.button}
                      </PrimaryButton>
                    </div>
                  </div>

                  <div
                    className={`flex items-center bg-[#F4F8F6] p-8 sm:p-12 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="w-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                      <p className="text-sm font-bold text-slate-900">
                        What you can do with TechBy
                      </p>

                      <div className="mt-7 space-y-5">
                        {item.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                            <span className="text-sm leading-6 text-slate-600">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY TECHBY + HOW IT WORKS */}
      <section className="bg-[#071B18] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <SectionLabel light>WHY TECHBY</SectionLabel>

              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Built around a better way to connect with opportunities.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                We focus on making job discovery, recruitment collaboration,
                and career resources easier to access through one platform.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {principles.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="border-t border-emerald-400/30 pt-6"
                    >
                      <Icon className="h-7 w-7 text-emerald-400" />
                      <h3 className="mt-5 font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
              <SectionLabel light>HOW IT WORKS</SectionLabel>

              <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                From discovery to connection.
                <span className="block text-emerald-400">
                  A simpler journey.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                Whether you are a candidate, recruiter, or vendor,
                TechBy provides dedicated ways to access the platform
                based on your goals.
              </p>

              <div className="mt-9 space-y-7">
                {[
                  {
                    n: "01",
                    title: "Discover",
                    text: "Explore job opportunities, recruitment requirements, and career resources.",
                  },
                  {
                    n: "02",
                    title: "Connect",
                    text: "Access the relevant platform and connect with the right people.",
                  },
                  {
                    n: "03",
                    title: "Take Action",
                    text: "Apply for opportunities or participate in recruitment workflows.",
                  },
                  {
                    n: "04",
                    title: "Follow Progress",
                    text: "Use available tracking and updates to stay informed.",
                  },
                ].map((step) => (
                  <div
                    key={step.n}
                    className="flex gap-5 border-b border-white/10 pb-6 last:border-0 last:pb-0"
                  >
                    <span className="text-xl font-bold text-emerald-400">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel>COMMON QUESTIONS</SectionLabel>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to know about TechBy.
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Have another question? Our team can help you understand
              the platform and its services.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
            >
              Contact our team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="rounded-xl border border-slate-200 bg-white"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-sm font-bold text-slate-800">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-600 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-slate-100 px-5 py-5 text-sm leading-7 text-slate-500 sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer/>
    </main>
  );
}

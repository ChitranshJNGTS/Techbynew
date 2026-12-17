
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  Handshake,
  Target,
  Globe2,
  Search,
  UserCheck,
  BookOpen,
  ShieldCheck,
  Zap,
  HeartHandshake,
  TrendingUp,
  CheckCircle2,
  Mail,
  MessageCircle,
  Building2,
  Sparkles,
  Lightbulb,
  Network,
} from "lucide-react";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

// ==========================================
// PLATFORM FEATURES
// ==========================================

const platformFeatures = [
  {
    icon: BriefcaseBusiness,
    title: "Job Opportunities",
    description:
      "Explore job openings across different roles, industries, experience levels, and work arrangements. Discover opportunities that align with your professional goals.",
  },
  {
    icon: Users,
    title: "Recruiter Network",
    description:
      "A platform for recruiters to publish hiring requirements, share opportunities, and connect with recruitment professionals.",
  },
  {
    icon: Handshake,
    title: "Vendor Collaboration",
    description:
      "Discover relevant hiring requirements, collaborate with recruitment partners, and coordinate candidate submissions.",
  },
  {
    icon: UserCheck,
    title: "Candidate Submissions",
    description:
      "Explore suitable requirements and submit candidate profiles through the available recruitment submission process.",
  },
  {
    icon: BookOpen,
    title: "Career Resources",
    description:
      "Access interview preparation materials, career guidance, and useful resources to support your professional development.",
  },
  {
    icon: Search,
    title: "Opportunity Discovery",
    description:
      "Find relevant opportunities through an organized platform designed to make job discovery and recruitment coordination easier.",
  },
];

// ==========================================
// AUDIENCES
// ==========================================

const audiences = [
  {
    icon: BriefcaseBusiness,
    title: "Job Seekers",
    description:
      "Discover career opportunities, explore hiring requirements, and access career resources to support your next professional move.",
    points: [
      "Browse job opportunities for free",
      "Explore different roles and work modes",
      "Access interview preparation resources",
    ],
  },
  {
    icon: Building2,
    title: "Recruiters",
    description:
      "Share hiring requirements, manage recruitment opportunities, and connect with professionals who can support your hiring needs.",
    points: [
      "Publish hiring requirements",
      "Manage recruitment opportunities",
      "Connect with recruitment professionals",
    ],
  },
  {
    icon: Network,
    title: "Vendors & Staffing Professionals",
    description:
      "Discover relevant requirements, identify potential opportunities, and coordinate candidate submissions through the platform.",
    points: [
      "Explore available job requirements",
      "Find relevant client opportunities",
      "Coordinate candidate submissions",
    ],
  },
];

// ==========================================
// CORE VALUES
// ==========================================

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "We believe recruitment information should be presented clearly so professionals can make informed decisions.",
  },
  {
    icon: HeartHandshake,
    title: "Collaboration",
    description:
      "We encourage meaningful connections between recruiters, vendors, and job seekers.",
  },
  {
    icon: Zap,
    title: "Simplicity",
    description:
      "We aim to make discovering opportunities and coordinating recruitment activities straightforward.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    description:
      "We continuously aim to improve our platform and create a better experience for our community.",
  },
];

// ==========================================
// SECTION HEADING
// ==========================================

const SectionHeading = ({
  eyebrow,
  title,
  description,
  center = false,
  dark = false,
}) => (
  <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
    <p
      className={`text-xs font-extrabold uppercase tracking-[0.2em] ${
        dark ? "text-emerald-400" : "text-emerald-600"
      }`}
    >
      {eyebrow}
    </p>

    <h2
      className={`mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
        dark ? "text-white" : "text-slate-900"
      }`}
    >
      {title}
    </h2>

    {description && (
      <p
        className={`mt-5 text-sm leading-7 sm:text-base sm:leading-8 ${
          dark ? "text-slate-300" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    )}
  </div>
);

// ==========================================
// FEATURE CARD
// ==========================================

const FeatureCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 sm:p-7">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white">
        <Icon size={22} />
      </div>

      <h3 className="mt-6 text-lg font-extrabold text-slate-900">
        {item.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {item.description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-xs font-bold text-emerald-700">
        <span>Explore TechBy</span>
        <ArrowUpRight size={15} />
      </div>
    </div>
  );
};

// ==========================================
// AUDIENCE CARD
// ==========================================

const AudienceCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl sm:p-7">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Icon size={26} />
      </div>

      <h3 className="mt-6 text-xl font-extrabold text-slate-900">
        {item.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {item.description}
      </p>

      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
        {item.points.map((point, index) => (
          <div key={index} className="flex items-start gap-3">
            <CheckCircle2
              size={17}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <span className="text-xs font-semibold leading-6 text-slate-600">
              {point}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// VALUE CARD
// ==========================================

const ValueCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:bg-white/[0.07] sm:p-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
        <Icon size={21} />
      </div>

      <div>
        <h3 className="text-base font-extrabold text-white">
          {item.title}
        </h3>

        <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
          {item.description}
        </p>
      </div>
    </div>
  );
};

// ==========================================
// ABOUT PAGE
// ==========================================

export default function About() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-800">
      <Navbar />
    <SEO
  title="About TechBy | Jobs & Recruitment Platform"
  description="Learn about TechBy, a career and recruitment platform connecting job seekers, recruiters, staffing vendors and employers through job opportunities and career resources."
  path="/about-us"
/>
      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#081B17] pt-32 pb-20 text-white sm:pt-36 sm:pb-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-20 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[100px]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.045]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-300">
              <Sparkles size={14} />
              ABOUT TECHBY
            </div>

            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              Connecting Talent,
              <span className="block text-emerald-400">
                Recruiters & Opportunities.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
              TechBy is a recruitment and career platform built
              to simplify how opportunities, recruiters, vendors,
              and job seekers connect. We bring job opportunities,
              recruitment collaboration, and career resources
              together in one place.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/all-jobs"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400"
              >
                Explore Opportunities
                <ArrowRight size={17} />
              </Link>

              <a
                href="mailto:support@techby.in"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Our Team
                <Mail size={17} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-7 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                Free job browsing
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                Recruitment collaboration
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400" />
                Career resources
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="relative rounded-[30px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    The TechBy Ecosystem
                  </p>

                  <p className="mt-1 text-sm font-semibold text-white">
                    One connected platform
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Network size={23} />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  { icon: BriefcaseBusiness, label: "Job Seekers" },
                  { icon: Building2, label: "Recruiters" },
                  { icon: Handshake, label: "Vendors" },
                  { icon: BookOpen, label: "Resources" },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition hover:border-emerald-400/40 hover:bg-emerald-400/5"
                    >
                      <Icon size={25} className="text-emerald-400" />

                      <p className="mt-5 text-sm font-bold text-white">
                        {item.label}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        Part of the ecosystem
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <HeartHandshake size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-white">
                      Better Connections
                    </p>

                    <p className="mt-1 text-xs text-emerald-200/70">
                      Opportunities meet collaboration.
                    </p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="ml-auto text-emerald-400"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-[#102B23] p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Target size={21} />
                </div>

                <div>
                  <p className="text-xs font-extrabold text-white">
                    Our Focus
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Simplifying recruitment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="More than a job platform."
              description="TechBy brings different parts of the recruitment ecosystem together. Our goal is to make job discovery, hiring requirement sharing, and professional collaboration easier through one connected platform."
            />

            <p className="mt-5 text-sm leading-8 text-slate-500">
              We understand that recruitment involves more than
              finding a job or filling a vacancy. It requires
              communication, coordination, relevant opportunities,
              and connections between people and organizations.
              TechBy is designed to support these activities in
              a more organized way.
            </p>

            <Link
              to="/all-jobs"
              className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-700 transition hover:gap-3"
            >
              Discover opportunities
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-[#081B17] p-6 text-white sm:p-8">
              <Target size={29} className="text-emerald-400" />

              <h3 className="mt-6 text-lg font-extrabold">
                Our Mission
              </h3>

              <p className="mt-3 text-xs leading-7 text-slate-400 sm:text-sm">
                Simplify recruitment by making opportunities
                easier to discover and professional collaboration
                easier to build.
              </p>
            </div>

            <div className="mt-8 rounded-3xl border border-emerald-100 bg-emerald-50 p-6 sm:p-8">
              <Globe2 size={29} className="text-emerald-700" />

              <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-3 text-xs leading-7 text-slate-600 sm:text-sm">
                Build a connected recruitment ecosystem where
                professional opportunities are more accessible.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <Lightbulb size={29} className="text-amber-500" />

              <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                Our Approach
              </h3>

              <p className="mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
                Practical tools, clear information, and
                recruitment-focused workflows.
              </p>
            </div>

            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <Users size={29} className="text-blue-600" />

              <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                Our Community
              </h3>

              <p className="mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
                Job seekers, recruiters, vendors, and staffing
                professionals working towards shared goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="What We Do"
            title="Everything connected to opportunities."
            description="TechBy brings together essential recruitment and career services to support job seekers and recruitment professionals."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {platformFeatures.map((item, index) => (
              <FeatureCard key={index} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for every side of recruitment."
            description="Different professionals have different recruitment needs. TechBy aims to provide a connected environment that supports each of them."
            center
          />

          <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
            {audiences.map((item, index) => (
              <AudienceCard key={index} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY TECHBY */}

      <section className="relative overflow-hidden bg-[#081B17] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            {/* FIX: dark is passed here */}

            <SectionHeading
              dark
              eyebrow="Why TechBy"
              title="Built around real recruitment needs."
              description="We believe recruitment works better when people have access to relevant information, useful tools, and opportunities to collaborate."
            />

            <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-xs font-bold text-emerald-300">
              <Sparkles size={16} />
              Connecting careers. Empowering recruitment.
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((item, index) => (
              <ValueCard key={index} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <ShieldCheck size={27} />
          </div>

          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-600">
            Our Commitment
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Building trust through meaningful connections.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-slate-500 sm:text-base">
            We are committed to creating a useful and accessible
            platform for the recruitment community. We aim to
            present opportunities clearly, support professional
            collaboration, and continuously improve the way people
            connect through TechBy.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-xs leading-7 text-slate-400">
            Job listings and candidate information are provided
            through platform participants. Users should independently
            evaluate opportunities and verify relevant details
            before proceeding.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-emerald-600 px-6 py-14 text-center shadow-2xl shadow-emerald-900/10 sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-emerald-950/20 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <MessageCircle size={26} />
            </div>

            <h2 className="mt-7 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let's build better connections together.
            </h2>

            <p className="mt-5 text-sm leading-7 text-emerald-50 sm:text-base sm:leading-8">
              Explore opportunities, connect with recruitment
              professionals, and become part of a growing recruitment
              ecosystem with TechBy.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/all-jobs"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-emerald-800 transition hover:bg-emerald-50"
              >
                Explore Jobs
                <ArrowRight size={17} />
              </Link>

              <a
                href="mailto:support@techby.in"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Get in Touch
                <Mail size={17} />
              </a>
            </div>

            <p className="mt-8 text-xs font-semibold tracking-wide text-emerald-100">
              TECHBY — CONNECTING CAREERS. EMPOWERING RECRUITMENT.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

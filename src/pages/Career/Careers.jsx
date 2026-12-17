
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Code2,
  Mail,
  MapPin,
  Palette,
  Search,
  Users,
  TrendingUp,
  Rocket,
  X,
  Building2,
  GraduationCap,
} from "lucide-react";

import { careersContent as content } from "../../data/careersData";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const iconMap = {
  BriefcaseBusiness,
  TrendingUp,
  Users,
  Rocket,
};

const categoryIcons = {
  Development: Code2,
  "Human Resources": Users,
  Business: TrendingUp,
  Design: Palette,
};

const getApplicationLink = (job) => {
  const subject = `${content.application.subjectPrefix} ${job.title} - TechBy`;

  const body = [
    `Hello TechBy HR Team,`,
    "",
    `I am interested in applying for the position of ${job.title}.`,
    "",
    "Please find my details below:",
    "Full Name:",
    "Phone Number:",
    "Email:",
    "LinkedIn Profile:",
    "Portfolio / GitHub:",
    "",
    "I have attached my updated resume for your consideration.",
    "",
    "Thank you.",
  ].join("\n");

  return `mailto:${content.application.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
};

function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function JobCard({ job, onViewDetails }) {
  const CategoryIcon = categoryIcons[job.category] || BriefcaseBusiness;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <CategoryIcon size={23} />
        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          {job.type}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {job.category}
        </p>

        <h3 className="mt-2 text-xl font-bold text-slate-900 transition group-hover:text-emerald-700">
          {job.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
          {job.description}
        </p>
      </div>

      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <GraduationCap size={16} className="text-emerald-600" />
          <span>{job.experience}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin size={16} className="text-emerald-600" />
          <span>{job.workMode}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Clock3 size={16} className="text-emerald-600" />
          <span>{job.duration}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 3 && (
          <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-500">
            +{job.skills.length - 3} more
          </span>
        )}
      </div>

      <div className="mt-auto flex gap-3 pt-7">
        <button
          onClick={() => onViewDetails(job)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
        >
          View Details
          <ArrowUpRight size={16} />
        </button>

        <a
          href={getApplicationLink(job)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          Apply
          <ArrowRight size={16} />
        </a>
      </div>
    </article>
  );
}

function JobDetailsModal({ job, onClose }) {
  if (!job) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-job-title"
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-5 backdrop-blur sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              {job.category} · {job.type}
            </p>
            <h2
              id="career-job-title"
              className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl"
            >
              {job.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close job details"
            className="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-7 px-6 py-7 sm:px-8">
          <p className="leading-7 text-slate-600">{job.description}</p>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Experience", job.experience],
              ["Work Mode", job.workMode],
              ["Duration", job.duration],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-400">
                  {label}
                </p>
                <p className="mt-2 font-bold text-slate-800">{value}</p>
              </div>
            ))}
          </div>

          <section>
            <h3 className="mb-4 text-lg font-bold text-slate-900">
              Key Responsibilities
            </h3>
            <ul className="space-y-3">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-4 text-lg font-bold text-slate-900">
              Requirements
            </h3>
            <ul className="space-y-3">
              {job.requirements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              Required Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="font-bold text-slate-900">How to Apply</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Send your updated resume to{" "}
              <a
                href={`mailto:${content.application.email}`}
                className="font-bold text-emerald-700 underline"
              >
                {content.application.email}
              </a>{" "}
              with the job title in the subject line.
            </p>
          </div>

          <a
            href={getApplicationLink(job)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white transition hover:bg-emerald-700"
          >
            <Mail size={18} />
            Apply for This Position
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Careers() {
  const [activeCategory, setActiveCategory] = useState("All Positions");
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    document.title = content.seo.title;

    let description = document.querySelector('meta[name="description"]');

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.setAttribute("content", content.seo.description);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = content.seo.canonical;
  }, []);

  useEffect(() => {
    if (!selectedJob) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedJob(null);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedJob]);

  const filteredJobs = useMemo(() => {
    const term = search.trim().toLowerCase();

    return content.jobs.filter((job) => {
      const matchesCategory =
        activeCategory === "All Positions" ||
        job.category === activeCategory;

      const searchableText = [
        job.title,
        job.category,
        job.type,
        job.experience,
        job.description,
        ...job.skills,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!term || searchableText.includes(term));
    });
  }, [activeCategory, search]);

  return (
    <>
    <Navbar/>
    <SEO
  title="Careers at TechBy | Explore Opportunities"
  description="Explore career opportunities at TechBy and learn about working with our recruitment and technology platform. Discover available positions and application details."
  path="/careers"
/>
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {content.hero.badge}
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {content.hero.title}{" "}
              <span className="text-emerald-400">
                {content.hero.highlight}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              {content.hero.description}
            </p>

            <a
              href="#open-positions"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-7 py-4 font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              Explore Open Positions
              <ArrowRight size={19} />
            </a>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400" />
                Remote Opportunities
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400" />
                Internship & Experienced Roles
              </span>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    Your next opportunity
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">
                    Starts Here.
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-400">
                  <Rocket size={28} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {content.jobs.slice(0, 3).map((job, index) => (
                  <div
                    key={job.id}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 font-bold text-emerald-400">
                      0{index + 1}
                    </div>
                    <div>
                      <p className="font-bold text-white">{job.title}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {job.type} · {job.workMode}
                      </p>
                    </div>
                    <ArrowUpRight className="ml-auto text-slate-400" size={18} />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-300">
                New opportunities. New skills. A stronger future.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          {...content.introduction}
          center
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon] || Rocket;

            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={23} />
                </div>
                <h3 className="mt-5 font-bold text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Jobs */}
      <section
        id="open-positions"
        className="scroll-mt-24 bg-slate-50 py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading {...content.jobSection} />

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={content.jobSection.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <p className="text-sm font-semibold text-slate-500">
              Showing {filteredJobs.length} of {content.jobs.length} positions
            </p>
          </div>

          <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
            {content.categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  activeCategory === category
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredJobs.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onViewDetails={setSelectedJob}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Search className="mx-auto text-slate-300" size={36} />
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {content.jobSection.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {content.jobSection.emptyDescription}
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Positions");
                }}
                className="mt-5 font-bold text-emerald-700 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Application CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 sm:px-12 lg:px-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">
                {content.application.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
                {content.application.title}
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                {content.application.description}
              </p>
              <p className="mt-5 text-sm text-slate-400">
                {content.application.note}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${content.application.email}?subject=${encodeURIComponent(
                  "Career Opportunity Application - TechBy"
                )}`}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-500 px-7 py-4 font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <Mail size={19} />
                {content.application.buttonText}
                <ArrowUpRight size={18} />
              </a>
              <a
                href={`mailto:${content.application.email}`}
                className="text-center text-sm font-semibold text-emerald-300 hover:text-white"
              >
                {content.application.email}
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm leading-6 text-slate-500">
          {content.footerNote}
        </p>
      </section>

      <JobDetailsModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </main>
    <Footer/>
    </>
  );
}

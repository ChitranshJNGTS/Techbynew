
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Ads from "./Ads"; // Update this path if Ads.jsx is in a different folder.
import {
  ArrowRight,
  MapPin,
  BriefcaseBusiness,
  Building2,
  Clock,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  Flame,
  Zap,
  ShieldCheck,
  Users,
  Gift,
  TrendingUp,
  BadgeCheck,
  UserRoundCheck,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5050";

const API_URL = `${API_BASE_URL}/recruiter/jobs`;

const formatDate = (date) => {
  if (!date) return "Recently posted";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Recently posted";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year:
      parsed.getFullYear() !== new Date().getFullYear()
        ? "numeric"
        : undefined,
  });
};

const isFreshJob = (date) => {
  if (!date) return false;

  const posted = new Date(date);
  const today = new Date();

  if (Number.isNaN(posted.getTime())) return false;

  return (
    posted.getDate() === today.getDate() &&
    posted.getMonth() === today.getMonth() &&
    posted.getFullYear() === today.getFullYear()
  );
};

const isHotJob = (job) => {
  const rate = Number(job.payRate);
  return Number.isFinite(rate) && rate >= 60;
};

const getExperience = (job) => {
  const min = Number(job.experienceMin || 0);
  const max = Number(job.experienceMax || 0);

  return min === max ? `${min}+ Years` : `${min}-${max} Years`;
};

const getRate = (job) => {
  if (
    job.payRate === null ||
    job.payRate === undefined ||
    job.payRate === ""
  ) {
    return "Rate not disclosed";
  }

  return `${job.currency || "USD"} ${job.payRate} / ${
    job.rateType || "Hourly"
  }`;
};

const getSkills = (job) => {
  if (Array.isArray(job.requiredSkills)) {
    return job.requiredSkills;
  }

  if (typeof job.requiredSkills === "string") {
    return job.requiredSkills
      .split(/[,;\n]/)
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return [];
};

// JOB CARD

const RecentJobCard = ({ job, onClick }) => {
  const skills = getSkills(job);
  const fresh = isFreshJob(job.createdAt);
  const hot = isHotJob(job);

  const cardStyle = hot
    ? "border-orange-200 hover:border-orange-400 hover:shadow-orange-100"
    : fresh
    ? "border-emerald-200 hover:border-emerald-400 hover:shadow-emerald-100"
    : "border-slate-200 hover:border-emerald-300 hover:shadow-emerald-100";

  const accentStyle = hot
    ? "from-orange-500 via-amber-400 to-orange-200"
    : "from-emerald-500 via-green-400 to-emerald-200";

  return (
    <article
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View ${job.jobTitle || "job"} details`}
      className={`group relative cursor-pointer overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:rounded-2xl ${cardStyle}`}
    >
      {/* LEFT ACCENT */}
      <div
        className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${accentStyle}`}
      />

      <div className="p-3.5 pl-5 sm:p-5 sm:pl-6 lg:p-6 lg:pl-7">
        {/* MOBILE HEADER */}
        <div className="flex items-start justify-between gap-2 lg:hidden">
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-[15px] font-extrabold leading-snug text-slate-900 group-hover:text-emerald-700">
              {job.jobTitle || "Untitled Position"}
            </h3>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1 text-[9px] font-extrabold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            ACTIVE
          </span>
        </div>

        {/* MOBILE COMPANY */}
        {job.clientName && (
          <p className="mt-1.5 flex items-center gap-1.5 truncate text-xs font-medium text-slate-500 lg:hidden">
            <Building2 size={12} className="shrink-0 text-emerald-600" />
            <span className="truncate">{job.clientName}</span>
          </p>
        )}

        {/* MOBILE JOB DETAILS */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-slate-600 lg:hidden">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin size={12} className="shrink-0 text-emerald-600" />
            <span className="line-clamp-1">
              {job.location || "Location not specified"}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <BriefcaseBusiness size={12} className="shrink-0 text-emerald-600" />
            {job.workMode || "Onsite"}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} className="shrink-0 text-emerald-600" />
            {getExperience(job)}
          </span>
        </div>

        {/* MOBILE SKILLS - ONLY 2 */}
        {skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 lg:hidden">
            {skills.slice(0, 2).map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="max-w-[125px] truncate rounded-md border border-slate-100 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600"
              >
                {skill}
              </span>
            ))}

            {skills.length > 2 && (
              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                +{skills.length - 2}
              </span>
            )}
          </div>
        )}

        {/* MOBILE FOOTER */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 lg:hidden">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Pay Rate
            </p>

            <p
              className={`mt-0.5 truncate text-xs font-extrabold ${
                hot ? "text-orange-700" : "text-slate-800"
              }`}
            >
              {getRate(job)}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-[10px] font-medium text-slate-400">
              {formatDate(job.createdAt)}
            </span>

            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
              View Details
              <ArrowRight size={12} />
            </span>
          </div>
        </div>

        {/* DESKTOP LAYOUT - UNCHANGED */}
        <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-5">
          <div className="min-w-0 flex-1">
            {(fresh || hot) && (
              <div className="mb-3 flex flex-wrap gap-2">
                {fresh && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold tracking-wide text-emerald-700">
                    <Zap size={12} />
                    FRESH REQUIREMENT
                  </span>
                )}

                {hot && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[10px] font-extrabold tracking-wide text-orange-700">
                    <Flame size={12} />
                    HOT REQUIREMENT
                  </span>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-lg font-extrabold text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-xl">
                {job.jobTitle || "Untitled Position"}
              </h3>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                ACTIVE
              </span>
            </div>

            {job.clientName && (
              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-500">
                <Building2 size={15} className="shrink-0 text-emerald-600" />
                {job.clientName}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="shrink-0 text-emerald-600" />
                {job.location || "Location not specified"}
              </span>

              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness size={15} className="shrink-0 text-emerald-600" />
                {job.employmentType || "Contract"} · {job.workMode || "Onsite"}
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="shrink-0 text-emerald-600" />
                {getExperience(job)}
              </span>
            </div>

            {skills.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.slice(0, 5).map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 group-hover:border-emerald-100 group-hover:bg-emerald-50/60"
                  >
                    {skill}
                  </span>
                ))}

                {skills.length > 5 && (
                  <span className="rounded-lg border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700">
                    +{skills.length - 5} more
                  </span>
                )}
              </div>
            )}
          </div>

          {/* DESKTOP PAY RATE */}
          <div className="flex shrink-0 flex-col gap-3 border-l border-slate-100 pl-5 lg:w-48 lg:items-end">
            <div
              className={`w-full rounded-xl border p-3 lg:text-right ${
                hot
                  ? "border-orange-200 bg-orange-50"
                  : "border-slate-100 bg-slate-50"
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Pay Rate
              </p>

              <p
                className={`mt-1 text-sm font-extrabold ${
                  hot ? "text-orange-700" : "text-slate-800"
                }`}
              >
                {getRate(job)}
              </p>

              {hot && (
                <p className="mt-1 text-[10px] font-bold text-orange-600">
                  High-paying opportunity
                </p>
              )}
            </div>

            <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <CalendarDays size={13} />
              {formatDate(job.createdAt)}
            </p>

            <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#071B18] px-4 py-3 text-xs font-bold text-white transition-all group-hover:bg-emerald-600">
              View Job Details
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};


// RIGHT SIDEBAR
const JobsSidebar = ({ jobs, onOpenJob, onViewAll }) => {
  const featuredJob =
    jobs.find((job) => isHotJob(job)) ||
    jobs.find((job) => isFreshJob(job.createdAt)) ||
    jobs[0];

  return (
    <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
      {/* FEATURED JOB */}
      <div className="relative overflow-hidden rounded-2xl bg-[#071B18] p-5 text-white shadow-xl">
        <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-emerald-300">
              <Sparkles size={12} />
              FEATURED OPPORTUNITY
            </span>
          </div>

          {featuredJob ? (
            <>
              <div className="mb-3 flex flex-wrap gap-2">
                {isHotJob(featuredJob) && (
                  <span className="rounded-full bg-orange-500/15 px-2.5 py-1 text-[10px] font-bold text-orange-300">
                    <Flame size={11} className="mr-1 inline" />
                    HOT JOB
                  </span>
                )}

                {isFreshJob(featuredJob.createdAt) && (
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                    <Zap size={11} className="mr-1 inline" />
                    FRESH
                  </span>
                )}
              </div>

              <h3 className="text-xl font-extrabold leading-snug">
                {featuredJob.jobTitle || "Featured Position"}
              </h3>

              <p className="mt-2 flex items-center gap-2 text-xs text-slate-300">
                <Building2 size={14} />
                {featuredJob.clientName || "Recruiter Opportunity"}
              </p>

              <div className="mt-4 space-y-2 text-xs text-slate-300">
                <p className="flex items-center gap-2">
                  <MapPin size={14} className="text-emerald-400" />
                  {featuredJob.location || "Location not specified"}
                </p>

                <p className="flex items-center gap-2">
                  <BriefcaseBusiness size={14} className="text-emerald-400" />
                  {featuredJob.workMode || "Work mode not specified"}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Pay Rate
                </p>
                <p className="mt-1 text-lg font-extrabold text-emerald-300">
                  {getRate(featuredJob)}
                </p>
              </div>

              <button
                onClick={() => onOpenJob(featuredJob)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-extrabold text-white transition hover:bg-emerald-400"
              >
                Explore This Job
                <ArrowRight size={15} />
              </button>
            </>
          ) : (
            <p className="text-sm leading-6 text-slate-300">
              New featured opportunities will appear here as recruiters post
              their requirements.
            </p>
          )}
        </div>
      </div>

      {/* ADVERTISEMENT - 300x250 */}
      <div className="flex justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-2">
        <div className="w-[300px] min-h-[250px]">
          <Ads type="300x250" />
        </div>
      </div>

      {/* TECHBY BENEFITS */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">
            WHY TECHBY
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-slate-900">
            Your Career, Our Priority.
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            A simpler way to discover opportunities and connect with recruiters.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Gift size={19} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                Free Job Access
              </h4>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Explore job opportunities without candidate access fees.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ShieldCheck size={19} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                Recruiter Accounts
              </h4>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Candidate submissions are displayed from registered recruiter
                accounts.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <TrendingUp size={19} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                Latest Opportunities
              </h4>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Discover fresh requirements and high-paying openings.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
              <Users size={19} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                Multiple Opportunities
              </h4>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Explore openings across different roles and locations.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <button
            onClick={onViewAll}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-600 hover:text-white"
          >
            Explore All Opportunities
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* ADVERTISEMENT - 468x60
          The original 468px ad is scaled to fit the 320px sidebar.
      */}
      <div className="relative flex h-[41px] w-full items-start justify-center overflow-hidden rounded-xl border border-slate-100 bg-white">
        <div
          className="absolute left-1/2 top-0 h-[60px] w-[468px]"
          style={{
            transform: "translateX(-50%) scale(0.68)",
            transformOrigin: "top center",
          }}
        >
          <Ads type="468x60" />
        </div>
      </div>

      {/* RECRUITER INFORMATION */}
      <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
          <UserRoundCheck size={21} />
        </div>

        <h3 className="mt-4 text-base font-extrabold text-slate-900">
          Are You a Recruiter?
        </h3>

        <p className="mt-2 text-xs leading-6 text-slate-600">
          Join TechBy to share job requirements and manage candidate
          submissions through your recruiter account.
        </p>

        <div className="mt-4 flex items-center gap-2 text-[11px] font-bold text-emerald-700">
          <BadgeCheck size={15} />
          Free platform access
        </div>

        <div className="mt-3 rounded-xl border border-emerald-100 bg-white/80 p-3">
          <p className="text-[11px] leading-5 text-slate-500">
            Recruiter login is required to access candidate submissions.
            Job seekers and vendors can explore the website without paying
            access fees.
          </p>
        </div>
      </div>

      {/* TRUST MESSAGE */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-600" />
        <div>
          <h4 className="text-xs font-extrabold text-slate-800">
            Keeping TechBy Accessible
          </h4>
          <p className="mt-1 text-[11px] leading-5 text-slate-500">
            Our goal is to make job discovery and recruitment easier for
            everyone.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default function RecentRecruiterJobs({
  viewAllPath = "/all-jobs",
  limit = 10,
}) {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/public?page=1&limit=${limit}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load recent jobs.");
      }

      const recentJobs = (data.jobs || [])
        .filter(
          (job) =>
            job.status === "Active" &&
            job.vendorVisible !== false
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        )
        .slice(0, limit);

      setJobs(recentJobs);
    } catch (err) {
      console.error("Recent jobs error:", err);
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

// const openJob = (job) => {
//   if (!job?._id) return;

//   navigate(`/job-details/${job._id}`, {
//     state: { job },
//   });
// };

const openJob = (job) => {
  if (!job?._id) return;

  const slug =
    job.slug ||
    job.jobTitle
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") ||
    "job";

  const jobUrl = job.urlSlug || `${slug}-${job._id}`;

  navigate(`/job-details/${jobUrl}`, {
    state: { job },
  });
};

  const viewAll = () => navigate(viewAllPath);

  return (
    <section className="relative overflow-hidden bg-[#f5f7f5] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-green-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* PAGE HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3.5 py-2 text-[11px] font-extrabold tracking-wider text-emerald-700 shadow-sm">
              <Sparkles size={14} />
              LATEST OPPORTUNITIES
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Recent Recruiter Jobs
              <span className="text-emerald-600">.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore the latest job openings shared by recruiters.
              Find your next opportunity through TechBy.
            </p>
          </div>

          <button
            onClick={viewAll}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[#071B18] px-5 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-emerald-700"
          >
            View All Jobs
            <ArrowRight size={16} />
          </button>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
          {/* LEFT: MAJORITY WIDTH */}
          <div className="min-w-0">
            {loading ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                <LoaderCircle
                  size={30}
                  className="animate-spin text-emerald-600"
                />
                <p className="mt-4 text-sm font-semibold text-slate-600">
                  Loading latest opportunities...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-100 bg-white px-5 py-12 text-center shadow-sm">
                <AlertCircle size={28} className="mx-auto text-red-500" />

                <h3 className="mt-4 text-base font-extrabold text-slate-800">
                  Unable to load recent jobs
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                  {error}
                </p>

                <button
                  onClick={fetchJobs}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  <RefreshCw size={14} />
                  Try Again
                </button>
              </div>
            ) : jobs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
                <BriefcaseBusiness
                  size={32}
                  className="mx-auto text-emerald-600"
                />

                <h3 className="mt-5 text-lg font-extrabold text-slate-800">
                  No recent jobs available
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  New opportunities will appear here when recruiters share
                  them. Check back soon for the latest openings.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-500">
                    Showing {jobs.length} recent opportunities
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    LIVE JOB LISTINGS
                  </span>
                </div>

                <div className="space-y-4">
                  {jobs.map((job) => (
                    <RecentJobCard
                      key={job._id}
                      job={job}
                      onClick={() => openJob(job)}
                    />
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-center rounded-2xl border border-emerald-100 bg-white px-5 py-7 text-center">
                  <p className="text-xs font-medium text-slate-400">
                    Looking for more career opportunities?
                  </p>

                  <button
                    onClick={viewAll}
                    className="group mt-3 inline-flex items-center gap-2 rounded-xl bg-[#071B18] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-emerald-600"
                  >
                    Explore All Jobs
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <div className="mt-4 flex items-center gap-2 text-[11px] font-medium text-slate-400">
                    <CheckCircle2
                      size={13}
                      className="text-emerald-500"
                    />
                    Updated opportunities from TechBy recruiters
                  </div>
                </div>
              </>
            )}
          </div>

          {/* RIGHT: SIDEBAR */}
          {!loading && !error && (
            <JobsSidebar
              jobs={jobs}
              onOpenJob={openJob}
              onViewAll={viewAll}
            />
          )}

          {loading && (
            <div className="hidden space-y-5 lg:block">
              <div className="h-[390px] animate-pulse rounded-2xl bg-slate-200" />
              <div className="h-[350px] animate-pulse rounded-2xl bg-slate-200" />
              <div className="h-[210px] animate-pulse rounded-2xl bg-slate-200" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

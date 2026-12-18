
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useNavigate, useLocation } from "react-router-dom";

import {
  Search,
  Filter,
  MapPin,
  BriefcaseBusiness,
  Building2,
  RefreshCw,
  ChevronDown,
  X,
  AlertCircle,
  LoaderCircle,
  ArrowRight,
  SlidersHorizontal,
  Flame,
  Zap,
} from "lucide-react";

import Footer from "./Footer";
import Navbar from "./Navbar";
import AnnouncementBar from "./AnnouncementBar";
import SEO from "./SEO";
import Ads from "./Ads";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const API_URL = `${API_BASE_URL}/recruiter/jobs`;

const JOBS_PER_LOAD = 5;

// FORMAT DATE
const formatDate = (date) => {
  if (!date) return "Recently posted";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Recently posted";
  }

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// FRESH REQUIREMENT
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

// HOT REQUIREMENT
const isHotJob = (job) => {
  const rate = Number(job.payRate);
  return Number.isFinite(rate) && rate >= 60;
};

// EXPERIENCE
const getExperience = (job) => {
  const min = Number(job.experienceMin || 0);
  const max = Number(job.experienceMax || 0);

  if (min === max) return `${min}+ YRS`;

  return `${min} - ${max} YRS`;
};

// RATE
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

// SKILLS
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

// SELECT FIELD
const SelectField = ({
  label,
  value,
  onChange,
  options,
  disabled,
}) => (
  <div className="min-w-0">
    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
      {label}
    </label>

    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className="w-full min-w-0 appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 pr-9 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  </div>
);

// JOB CARD
const JobCard = ({ job, onClick }) => {
  const skills = getSkills(job);

  const fresh = isFreshJob(job.createdAt);
  const hot = isHotJob(job);

  const cardStyle = hot
    ? "border-orange-200 hover:border-orange-400 hover:shadow-orange-100"
    : fresh
    ? "border-emerald-200 hover:border-emerald-400 hover:shadow-emerald-100"
    : "border-slate-200 hover:border-emerald-200 hover:shadow-md";

  const accentStyle = hot
    ? "from-orange-800 via-amber-600 to-orange-200"
    : "from-emerald-600 via-green-700 to-emerald-200";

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
      className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-xl border bg-white p-3.5 shadow-sm transition duration-200 hover:-translate-y-0.5 sm:p-4 ${cardStyle}`}
    >
      <div
        className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${accentStyle}`}
      />

      <div className="flex min-w-0 flex-col gap-3 pl-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          {(fresh || hot) && (
            <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
              {fresh && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-emerald-700">
                  <Zap size={11} />
                  FRESH REQUIREMENT
                </span>
              )}

              {hot && (
                <span className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-[9px] font-extrabold tracking-wide text-orange-700">
                  <Flame size={11} />
                  HOT REQUIREMENT
                </span>
              )}
            </div>
          )}

          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            <h2 className="max-w-full break-words text-[15px] font-bold text-slate-900 transition group-hover:text-emerald-700 sm:text-base">
              {job.jobTitle || "Untitled Position"}
            </h2>

            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-bold text-slate-700">
              {job.employmentType || "ALL"}
            </span>

            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-bold uppercase text-slate-700">
              {job.workMode || "Not specified"}
            </span>

            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-bold text-slate-700">
              {getExperience(job)}
            </span>
          </div>

          <div className="mt-2.5 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <span className="flex min-w-0 items-start gap-1.5 break-words">
              <MapPin size={14} className="mt-0.5 shrink-0 text-emerald-600" />
              <span>{job.location || "Location not specified"}</span>
            </span>

            {job.clientName && (
              <span className="flex min-w-0 items-start gap-1.5 break-words">
                <Building2 size={14} className="mt-0.5 shrink-0 text-emerald-600" />
                <span>{job.clientName}</span>
              </span>
            )}
          </div>

          <div
            className={`mt-2.5 flex min-w-0 flex-wrap items-center gap-2 text-xs font-semibold ${
              hot ? "text-orange-700" : "text-slate-600"
            }`}
          >
            <BriefcaseBusiness
              size={14}
              className={`shrink-0 ${
                hot ? "text-orange-600" : "text-emerald-600"
              }`}
            />

            <span>{getRate(job)}</span>

            {hot && (
              <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[9px] font-extrabold uppercase text-orange-700">
                High Paying
              </span>
            )}
          </div>

          {skills.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {skills.slice(0, 5).map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="max-w-full break-words rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-800"
                >
                  {skill}
                </span>
              ))}

              {skills.length > 5 && (
                <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                  +{skills.length - 5} more
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-row flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-2.5 sm:w-36 sm:shrink-0 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          <p className="max-w-full break-words text-[11px] font-semibold text-slate-500 sm:text-right">
            Job ID:{" "}
            <span className="break-all font-bold text-emerald-700">
              {job.jobId || job.jobCode || job._id}
            </span>
          </p>

          <div className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
            ACTIVE
          </div>

          <p className="text-[11px] text-slate-500">
            Posted: {formatDate(job.createdAt)}
          </p>

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 transition group-hover:gap-2">
            View Details
            <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </article>
  );
};

// MAIN PAGE
export default function RecruiterAllJobs() {
  const navigate = useNavigate();
  const location = useLocation();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(() => {
    return new URLSearchParams(location.search).get("keyword") || "";
  });

  const [posted, setPosted] = useState("All");
  const [state, setState] = useState("All");
  const [city, setCity] = useState("All");
  const [workMode, setWorkMode] = useState("All");
  const [experience, setExperience] = useState("");

  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [visibleJobsCount, setVisibleJobsCount] = useState(JOBS_PER_LOAD);

  const loadMoreRef = useRef(null);

  // SYNC SEARCH WITH URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearch(params.get("keyword") || "");
  }, [location.search]);

  // FETCH JOBS
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const firstResponse = await fetch(
        `${API_URL}/public?page=1&limit=100`
      );

      const firstData = await firstResponse.json();

      if (!firstResponse.ok || !firstData.success) {
        throw new Error(firstData.message || "Unable to load jobs.");
      }

      let allJobs = firstData.jobs || [];
      const totalPages = firstData.pagination?.pages || 1;

      if (totalPages > 1) {
        const remainingPages = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, index) =>
            fetch(`${API_URL}/public?page=${index + 2}&limit=100`).then(
              async (response) => {
                const data = await response.json();

                if (!response.ok || !data.success) {
                  throw new Error(data.message || "Unable to load jobs.");
                }

                return data.jobs || [];
              }
            )
          )
        );

        allJobs = [...allJobs, ...remainingPages.flat()];
      }

      setJobs(allJobs);
      setVisibleJobsCount(JOBS_PER_LOAD);
    } catch (err) {
      console.error("Fetch jobs error:", err);
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // GET STATES
  const states = useMemo(() => {
    const unique = new Set();

    jobs.forEach((job) => {
      const parts = (job.location || "").split(",");

      if (parts.length > 1) {
        unique.add(parts[parts.length - 1].trim());
      }
    });

    return [...unique].sort();
  }, [jobs]);

  // GET CITIES
  const cities = useMemo(() => {
    const unique = new Set();

    jobs.forEach((job) => {
      const parts = (job.location || "").split(",");
      const jobState = parts[parts.length - 1]?.trim();

      if (state === "All" || jobState === state) {
        if (parts[0]) unique.add(parts[0].trim());
      }
    });

    return [...unique].sort();
  }, [jobs, state]);

  // FILTER JOBS
  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const searchable = [
        job._id,
        job.jobId,
        job.jobCode,
        job.jobTitle,
        job.clientName,
        job.location,
        job.employmentType,
        job.workMode,
        ...getSkills(job),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      if (query && !searchable.includes(query)) return false;

      const locationParts = (job.location || "").split(",");
      const jobCity = locationParts[0]?.trim() || "";
      const jobState = locationParts[locationParts.length - 1]?.trim() || "";

      if (state !== "All" && jobState !== state) return false;
      if (city !== "All" && jobCity !== city) return false;
      if (workMode !== "All" && job.workMode !== workMode) return false;

      if (experience !== "") {
        const required = Number(experience);
        const min = Number(job.experienceMin || 0);
        const max = Number(job.experienceMax || 0);

        if (required < min || required > max) return false;
      }

      if (posted !== "All") {
        const created = new Date(job.createdAt).getTime();
        const days = Number(posted);
        const age = (Date.now() - created) / (1000 * 60 * 60 * 24);

        if (!Number.isFinite(created) || age > days) return false;
      }

      return true;
    });
  }, [jobs, search, state, city, workMode, experience, posted]);

  // SHOW JOBS IN BATCHES OF 5
  const paginatedJobs = useMemo(() => {
    return filteredJobs.slice(0, visibleJobsCount);
  }, [filteredJobs, visibleJobsCount]);

  const startJob = filteredJobs.length > 0 ? 1 : 0;
  const endJob = Math.min(visibleJobsCount, filteredJobs.length);

  // RESET VISIBLE JOBS WHEN SEARCH OR FILTERS CHANGE
  useEffect(() => {
    setVisibleJobsCount(JOBS_PER_LOAD);
  }, [search, posted, state, city, workMode, experience]);

  // INFINITE SCROLL
  useEffect(() => {
    const target = loadMoreRef.current;

    if (
      !target ||
      loading ||
      error ||
      visibleJobsCount >= filteredJobs.length
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleJobsCount((currentCount) =>
            Math.min(currentCount + JOBS_PER_LOAD, filteredJobs.length)
          );
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [loading, error, visibleJobsCount, filteredJobs.length]);

  // SEARCH SUBMIT
  const handleSearch = (event) => {
    event.preventDefault();

    const keyword = search.trim();
    const params = new URLSearchParams();

    if (keyword) params.set("keyword", keyword);

    navigate(
      params.toString()
        ? `/all-jobs?${params.toString()}`
        : "/all-jobs"
    );
  };

  // OPEN JOB DETAILS
  // const openJob = (job) => {
  //   if (!job?._id) return;

  //   navigate(`/job-details/${job._id}`, {
  //     state: { job },
  //   });
  // };

  // OPEN JOB DETAILS WITH SEO-FRIENDLY SLUG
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
  // CLEAR FILTERS
  const clearFilters = () => {
    setPosted("All");
    setState("All");
    setCity("All");
    setWorkMode("All");
    setExperience("");
    setSearch("");
    setVisibleJobsCount(JOBS_PER_LOAD);
    setShowMobileFilters(false);

    navigate("/all-jobs");
  };

  // FILTER CONTENT
  const filterContent = (
    <>
      <SelectField
        label="Posted"
        value={posted}
        onChange={setPosted}
        options={[
          { value: "All", label: "Any time" },
          { value: "1", label: "Last 24 hours" },
          { value: "7", label: "Last 7 days" },
          { value: "30", label: "Last 30 days" },
        ]}
      />

      <SelectField
        label="State"
        value={state}
        onChange={(value) => {
          setState(value);
          setCity("All");
        }}
        options={[
          { value: "All", label: "Any State" },
          ...states.map((item) => ({
            value: item,
            label: item,
          })),
        ]}
      />

      <SelectField
        label="City"
        value={city}
        onChange={setCity}
        disabled={state === "All" && cities.length === 0}
        options={[
          { value: "All", label: "Any City" },
          ...cities.map((item) => ({
            value: item,
            label: item,
          })),
        ]}
      />

      <SelectField
        label="Work Preference"
        value={workMode}
        onChange={setWorkMode}
        options={[
          { value: "All", label: "Any" },
          { value: "Remote", label: "Remote" },
          { value: "Hybrid", label: "Hybrid" },
          { value: "Onsite", label: "Onsite" },
        ]}
      />

      <div className="min-w-0">
        <label className="mb-1.5 block text-xs font-semibold text-slate-600">
          Experience (years)
        </label>

        <input
          type="number"
          min="0"
          value={experience}
          onChange={(event) => setExperience(event.target.value)}
          placeholder="e.g. 5"
          className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
      >
        Clear Filters
      </button>
    </>
  );

  return (
    // IMPORTANT: overflow-x-clip instead of overflow-x-hidden
    <div className="min-h-screen overflow-x-clip bg-[#f5f7fb] text-slate-800">
      <Navbar />
      <AnnouncementBar />
      <SEO
  title="Latest IT Jobs & Remote Opportunities | TechBy"
  description="Explore the latest IT job openings, remote jobs, contract positions and full-time opportunities. Find relevant jobs and connect with recruiters through TechBy."
  path="/all-jobs"
/>

      <main className="mx-auto w-full max-w-7xl px-3 pb-10 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        {/* HERO */}
        <section className="relative min-w-0 overflow-hidden rounded-2xl bg-slate-950/95 px-4 py-5 shadow-lg backdrop-blur-xl sm:px-7 sm:py-6 lg:px-8">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="relative grid min-w-0 items-center gap-5 lg:grid-cols-[1fr_1fr]">
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-emerald-400">
                All Jobs
              </p>

              <h1 className="mt-2.5 break-words text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
                Find Your Next Opportunity with TechBy
              </h1>

              <p className="mt-2.5 text-xs leading-5 text-slate-300 sm:text-sm">
                Explore the latest job openings, connect with recruiters,
                and apply for opportunities — completely free.
              </p>

             
            </div>

            <div className="min-w-0 space-y-2.5">
              {/* GENERAL JOB SEARCH */}
              <form
                onSubmit={handleSearch}
                className="flex min-w-0 items-center gap-1 rounded-xl bg-white p-1.5 shadow-lg"
              >
                <Search
                  className="ml-1 shrink-0 text-slate-400"
                  size={18}
                />

                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search title, skills, client, location..."
                  aria-label="Search jobs"
                  className="min-w-0 flex-1 bg-transparent px-1.5 py-2.5 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
                />

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearch("");
                      setVisibleJobsCount(JOBS_PER_LOAD);
                      navigate("/all-jobs");
                    }}
                    className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={15} />
                  </button>
                )}

                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-emerald-600 px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:px-4 sm:text-xs"
                >
                  Search
                </button>
              </form>

              {/* JOB ID SEARCH */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();

                  const formData = new FormData(event.currentTarget);
                  const jobId = String(formData.get("jobId") || "").trim();

                  if (!jobId) return;

                  setSearch(jobId);
                  setVisibleJobsCount(JOBS_PER_LOAD);

                  navigate(
                    `/all-jobs?keyword=${encodeURIComponent(jobId)}`
                  );
                }}
                className="flex min-w-0 items-center gap-1 rounded-xl border border-emerald-500/30 bg-white p-1.5 shadow-lg"
              >
                <BriefcaseBusiness
                  className="ml-1 shrink-0 text-emerald-600"
                  size={17}
                />

                <input
                  name="jobId"
                  placeholder="Enter Job ID (e.g. TECHBY-10025)"
                  aria-label="Search by Job ID"
                  className="min-w-0 flex-1 bg-transparent px-1.5 py-2.5 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
                />

                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-slate-900 px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-slate-800 sm:px-4 sm:text-xs"
                >
                  Find Job
                </button>
              </form>

              <p className="px-2 text-[10px] text-slate-400">
                Search by keywords or enter an exact Job ID.
              </p>
            </div>
          </div>
        </section>

        {/* MOBILE FILTER BUTTON */}
        <div className="mt-4 flex items-center justify-between gap-3 lg:hidden">
          <p className="min-w-0 text-xs font-bold text-slate-700">
            {filteredJobs.length} jobs found
          </p>

          <button
            type="button"
            onClick={() => setShowMobileFilters(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700"
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>
        </div>

        {/* MAIN CONTENT */}
        <div className="mt-5 grid min-w-0 items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* DESKTOP STICKY FILTER SIDEBAR */}
      {/* DESKTOP LEFT SIDEBAR */}
<aside className="sticky top-28 hidden min-w-0 self-start space-y-4 lg:block">

  {/* FILTERS */}
  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div className="flex items-center gap-2 rounded-t-xl bg-slate-950/95 px-4 py-3 text-xs font-bold text-white">
      <Filter size={15} className="text-emerald-400" />
      Filters
    </div>

    <div className="space-y-4 p-3.5">
      {filterContent}
    </div>
  </div>

  {/* ADVERTISEMENT 1 - 300x250 */}
  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
    <p className="mb-1 text-center text-[9px] font-medium uppercase tracking-wider text-slate-400">
      Advertisement
    </p>

    <div className="flex justify-center overflow-hidden">
      <div
        className="h-[200px] w-[240px] overflow-hidden"
        style={{ opacity: 0.85 }}
      >
        <div
          className="h-[250px] w-[300px]"
          style={{
            transform: "scale(0.8)",
            transformOrigin: "top left",
          }}
        >
          <Ads type="300x250" />
        </div>
      </div>
    </div>
  </div>

  {/* ADVERTISEMENT 2 - 468x60 */}
  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
    <p className="mb-1 text-center text-[9px] font-medium uppercase tracking-wider text-slate-400">
      Advertisement
    </p>

    <div className="flex justify-center overflow-hidden">
      <div
        className="h-[31px] w-[234px] overflow-hidden"
        style={{ opacity: 0.85 }}
      >
        <div
          className="h-[60px] w-[468px]"
          style={{
            transform: "scale(0.5)",
            transformOrigin: "top left",
          }}
        >
          <Ads type="468x60" />
        </div>
      </div>
    </div>
  </div>

</aside>

          {/* JOB LIST */}
          <section className="min-w-0">
            {/* RESULTS HEADER */}
            <div className="mb-4 flex min-w-0 flex-col items-start justify-between gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm sm:flex-row sm:items-center">
             <div className="min-w-0">
  <h2 className="text-sm font-extrabold text-slate-900">
    Explore Career Opportunities
  </h2>

  <p className="mt-1 text-[11px] leading-5 text-slate-500">
    Discover the latest openings and find opportunities that match your skills.
  </p>

  {search.trim() && (
    <p className="mt-1.5 break-words text-[11px] font-semibold text-emerald-700">
      Search results for: "{search}"
    </p>
  )}
</div>

              <button
                type="button"
                onClick={fetchJobs}
                disabled={loading}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <RefreshCw
                  size={13}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            {/* LOADING / ERROR / RESULTS */}
            {loading ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white">
                <LoaderCircle
                  size={30}
                  className="animate-spin text-emerald-600"
                />

                <p className="mt-3 text-xs font-semibold text-slate-500">
                  Loading available jobs...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-200 bg-white p-6 text-center">
                <AlertCircle
                  size={30}
                  className="mx-auto text-red-500"
                />

                <h3 className="mt-3 text-sm font-bold text-slate-900">
                  Unable to load jobs
                </h3>

                <p className="mt-2 break-words text-xs text-slate-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchJobs}
                  className="mt-4 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white"
                >
                  Try Again
                </button>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white px-5 py-12 text-center">
                <BriefcaseBusiness
                  size={36}
                  className="mx-auto text-slate-300"
                />

                <h3 className="mt-3 text-base font-extrabold text-slate-800">
                  No jobs found
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="min-w-0 space-y-3 rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5">
                  {paginatedJobs.map((job) => (
                    <JobCard
                      key={job._id}
                      job={job}
                      onClick={() => openJob(job)}
                    />
                  ))}
                </div>

                {/* INFINITE SCROLL */}
                <div
                  ref={loadMoreRef}
                  className="flex min-h-[64px] items-center justify-center py-5"
                  aria-live="polite"
                >
                  {visibleJobsCount < filteredJobs.length ? (
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <LoaderCircle
                        size={17}
                        className="animate-spin text-emerald-600"
                      />
                      Loading more opportunities...
                    </div>
                  ) : (
                    <p className="text-xs font-medium text-slate-400">
                      You've viewed all {filteredJobs.length} opportunities.
                    </p>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      {/* MOBILE FILTER DRAWER */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setShowMobileFilters(false)}
            className="absolute inset-0 bg-slate-950/50"
          />

          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">
                Filter Jobs
              </h2>

              <button
                type="button"
                onClick={() => setShowMobileFilters(false)}
                className="rounded-lg bg-slate-100 p-2 text-slate-600"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-4">
              {filterContent}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileFilters(false)}
              className="mt-5 w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
            >
              Show {filteredJobs.length} Jobs
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}




























// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import { useNavigate, useLocation } from "react-router-dom";

// import {
//   Search,
//   Filter,
//   MapPin,
//   BriefcaseBusiness,
//   Building2,
//   RefreshCw,
//   ChevronDown,
//   X,
//   AlertCircle,
//   LoaderCircle,
//   ArrowRight,
//   SlidersHorizontal,
// } from "lucide-react";

// import Footer from "./Footer";
// import Navbar from "./Navbar";
// import AnnouncementBar from "./AnnouncementBar";

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || "http://localhost:5050/api"
// ).replace(/\/+$/, "");

// const API_ROOT = API_BASE_URL.endsWith("/api")
//   ? API_BASE_URL
//   : `${API_BASE_URL}/api`;

// const API_URL = `${API_ROOT}/recruiter/jobs`;

// const JOBS_PER_LOAD = 5;

// // FORMAT DATE
// const formatDate = (date) => {
//   if (!date) return "Recently posted";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) {
//     return "Recently posted";
//   }

//   return parsed.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });
// };

// // EXPERIENCE
// const getExperience = (job) => {
//   const min = Number(job.experienceMin || 0);
//   const max = Number(job.experienceMax || 0);

//   if (min === max) return `${min}+ YRS`;

//   return `${min} - ${max} YRS`;
// };

// // RATE
// const getRate = (job) => {
//   if (
//     job.payRate === null ||
//     job.payRate === undefined ||
//     job.payRate === ""
//   ) {
//     return "Rate not disclosed";
//   }

//   return `${job.currency || "USD"} ${job.payRate} / ${
//     job.rateType || "Hourly"
//   }`;
// };

// // SKILLS
// const getSkills = (job) => {
//   if (Array.isArray(job.requiredSkills)) {
//     return job.requiredSkills;
//   }

//   if (typeof job.requiredSkills === "string") {
//     return job.requiredSkills
//       .split(/[,;\n]/)
//       .map((skill) => skill.trim())
//       .filter(Boolean);
//   }

//   return [];
// };

// // SELECT FIELD
// const SelectField = ({
//   label,
//   value,
//   onChange,
//   options,
//   disabled,
// }) => (
//   <div className="min-w-0">
//     <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//       {label}
//     </label>

//     <div className="relative">
//       <select
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         disabled={disabled}
//         className="w-full min-w-0 appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 pr-9 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50"
//       >
//         {options.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>

//       <ChevronDown
//         size={14}
//         className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//       />
//     </div>
//   </div>
// );

// // NORMAL JOB CARD
// const JobCard = ({ job, onClick }) => {
//   const skills = getSkills(job);

//   return (
//     <article className="group min-w-0 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition duration-200 hover:border-emerald-300 hover:shadow-md sm:p-4">
//       <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

//         {/* JOB INFORMATION */}
//         <div className="min-w-0 flex-1">
//           <div className="flex min-w-0 flex-wrap items-center gap-2">
//             <h2 className="max-w-full break-words text-[15px] font-bold text-slate-900 transition group-hover:text-emerald-700 sm:text-base">
//               {job.jobTitle || "Untitled Position"}
//             </h2>

//             <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-bold text-slate-600">
//               {job.employmentType || "ALL"}
//             </span>

//             <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-bold uppercase text-slate-600">
//               {job.workMode || "Not specified"}
//             </span>
//           </div>

//           {/* LOCATION AND CLIENT */}
//           <div className="mt-2.5 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
//             <span className="flex min-w-0 items-start gap-1.5 break-words">
//               <MapPin
//                 size={14}
//                 className="mt-0.5 shrink-0 text-emerald-600"
//               />
//               <span>{job.location || "Location not specified"}</span>
//             </span>

//             {job.clientName && (
//               <span className="flex min-w-0 items-start gap-1.5 break-words">
//                 <Building2
//                   size={14}
//                   className="mt-0.5 shrink-0 text-emerald-600"
//                 />
//                 <span>{job.clientName}</span>
//               </span>
//             )}
//           </div>

//           {/* JOB DETAILS */}
//           <div className="mt-2.5 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
//             <span className="inline-flex items-center gap-1.5">
//               <BriefcaseBusiness
//                 size={14}
//                 className="shrink-0 text-emerald-600"
//               />
//               {getExperience(job)}
//             </span>

//             <span className="font-semibold text-slate-700">
//               {getRate(job)}
//             </span>
//           </div>

//           {/* SKILLS */}
//           {skills.length > 0 && (
//             <div className="mt-3 flex flex-wrap gap-1.5">
//               {skills.slice(0, 5).map((skill, index) => (
//                 <span
//                   key={`${skill}-${index}`}
//                   className="max-w-full break-words rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-800"
//                 >
//                   {skill}
//                 </span>
//               ))}

//               {skills.length > 5 && (
//                 <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
//                   +{skills.length - 5} more
//                 </span>
//               )}
//             </div>
//           )}
//         </div>

//         {/* JOB ID, POSTED DATE AND VIEW DETAILS */}
//         <div className="flex min-w-0 flex-row flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:w-40 sm:shrink-0 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
//           <div className="min-w-0 sm:text-right">
//             <p className="break-words text-[10px] font-semibold text-slate-400">
//               JOB ID
//             </p>

//             <p className="break-all text-[11px] font-bold text-slate-700">
//               {job.jobId || job.jobCode || job._id}
//             </p>

//             <p className="mt-1 text-[10px] text-slate-500">
//               Posted: {formatDate(job.createdAt)}
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={onClick}
//             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
//           >
//             View Details
//             <ArrowRight size={14} />
//           </button>
//         </div>
//       </div>
//     </article>
//   );
// };

// // MAIN PAGE
// export default function RecruiterAllJobs() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState(() => {
//     return new URLSearchParams(location.search).get("keyword") || "";
//   });

//   const [posted, setPosted] = useState("All");
//   const [state, setState] = useState("All");
//   const [city, setCity] = useState("All");
//   const [workMode, setWorkMode] = useState("All");
//   const [experience, setExperience] = useState("");

//   const [showMobileFilters, setShowMobileFilters] = useState(false);
//   const [visibleJobsCount, setVisibleJobsCount] = useState(JOBS_PER_LOAD);

//   const loadMoreRef = useRef(null);

//   // SYNC SEARCH WITH URL
//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const keyword = params.get("keyword") || "";
//     setSearch(keyword);
//   }, [location.search]);

//   // FETCH JOBS
//   const fetchJobs = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const firstResponse = await fetch(
//         `${API_URL}/public?page=1&limit=100`
//       );

//       const firstData = await firstResponse.json();

//       if (!firstResponse.ok || !firstData.success) {
//         throw new Error(firstData.message || "Unable to load jobs.");
//       }

//       let allJobs = firstData.jobs || [];
//       const totalPages = firstData.pagination?.pages || 1;

//       if (totalPages > 1) {
//         const remainingPages = await Promise.all(
//           Array.from({ length: totalPages - 1 }, (_, index) =>
//             fetch(
//               `${API_URL}/public?page=${index + 2}&limit=100`
//             ).then(async (response) => {
//               const data = await response.json();

//               if (!response.ok || !data.success) {
//                 throw new Error(data.message || "Unable to load jobs.");
//               }

//               return data.jobs || [];
//             })
//           )
//         );

//         allJobs = [...allJobs, ...remainingPages.flat()];
//       }

//       setJobs(allJobs);
//       setVisibleJobsCount(JOBS_PER_LOAD);
//     } catch (err) {
//       console.error("Fetch jobs error:", err);
//       setError(err.message || "Unable to connect to the server.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchJobs();
//   }, [fetchJobs]);

//   // GET STATES
//   const states = useMemo(() => {
//     const unique = new Set();

//     jobs.forEach((job) => {
//       const parts = (job.location || "").split(",");

//       if (parts.length > 1) {
//         unique.add(parts[parts.length - 1].trim());
//       }
//     });

//     return [...unique].sort();
//   }, [jobs]);

//   // GET CITIES
//   const cities = useMemo(() => {
//     const unique = new Set();

//     jobs.forEach((job) => {
//       const parts = (job.location || "").split(",");
//       const jobState = parts[parts.length - 1]?.trim();

//       if (state === "All" || jobState === state) {
//         if (parts[0]) unique.add(parts[0].trim());
//       }
//     });

//     return [...unique].sort();
//   }, [jobs, state]);

//   // FILTER JOBS
//   const filteredJobs = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return jobs.filter((job) => {
//       const searchable = [
//         job._id,
//         job.jobId,
//         job.jobCode,
//         job.jobTitle,
//         job.clientName,
//         job.location,
//         job.employmentType,
//         job.workMode,
//         ...getSkills(job),
//       ]
//         .filter(Boolean)
//         .join(" ")
//         .toLowerCase();

//       if (query && !searchable.includes(query)) return false;

//       const locationParts = (job.location || "").split(",");
//       const jobCity = locationParts[0]?.trim() || "";
//       const jobState =
//         locationParts[locationParts.length - 1]?.trim() || "";

//       if (state !== "All" && jobState !== state) return false;
//       if (city !== "All" && jobCity !== city) return false;
//       if (workMode !== "All" && job.workMode !== workMode) return false;

//       if (experience !== "") {
//         const required = Number(experience);
//         const min = Number(job.experienceMin || 0);
//         const max = Number(job.experienceMax || 0);

//         if (required < min || required > max) return false;
//       }

//       if (posted !== "All") {
//         const created = new Date(job.createdAt).getTime();
//         const days = Number(posted);
//         const age = (Date.now() - created) / (1000 * 60 * 60 * 24);

//         if (!Number.isFinite(created) || age > days) return false;
//       }

//       return true;
//     });
//   }, [jobs, search, state, city, workMode, experience, posted]);

//   // SHOW JOBS IN BATCHES OF 5
//   const paginatedJobs = useMemo(() => {
//     return filteredJobs.slice(0, visibleJobsCount);
//   }, [filteredJobs, visibleJobsCount]);

//   const startJob = filteredJobs.length > 0 ? 1 : 0;
//   const endJob = Math.min(visibleJobsCount, filteredJobs.length);

//   // RESET VISIBLE JOBS WHEN SEARCH OR FILTERS CHANGE
//   useEffect(() => {
//     setVisibleJobsCount(JOBS_PER_LOAD);
//   }, [search, posted, state, city, workMode, experience]);

//   // AUTOMATIC INFINITE SCROLL
//   useEffect(() => {
//     const target = loadMoreRef.current;

//     if (
//       !target ||
//       loading ||
//       error ||
//       visibleJobsCount >= filteredJobs.length
//     ) {
//       return;
//     }

//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0]?.isIntersecting) {
//           setVisibleJobsCount((currentCount) =>
//             Math.min(
//               currentCount + JOBS_PER_LOAD,
//               filteredJobs.length
//             )
//           );
//         }
//       },
//       {
//         root: null,
//         rootMargin: "200px",
//         threshold: 0,
//       }
//     );

//     observer.observe(target);

//     return () => observer.disconnect();
//   }, [loading, error, visibleJobsCount, filteredJobs.length]);

//   // SEARCH SUBMIT
//   const handleSearch = (event) => {
//     event.preventDefault();

//     const keyword = search.trim();
//     const params = new URLSearchParams();

//     if (keyword) params.set("keyword", keyword);

//     navigate(
//       params.toString()
//         ? `/all-jobs?${params.toString()}`
//         : "/all-jobs"
//     );
//   };

//   // OPEN JOB DETAILS
//   const openJob = (job) => {
//     if (!job?._id) return;

//     navigate(`/job-details/${job._id}`, {
//       state: { job },
//     });
//   };

//   // CLEAR FILTERS
//   const clearFilters = () => {
//     setPosted("All");
//     setState("All");
//     setCity("All");
//     setWorkMode("All");
//     setExperience("");
//     setSearch("");
//     setVisibleJobsCount(JOBS_PER_LOAD);
//     setShowMobileFilters(false);

//     navigate("/all-jobs");
//   };

//   // FILTER CONTENT
//   const filterContent = (
//     <>
//       <SelectField
//         label="Posted"
//         value={posted}
//         onChange={setPosted}
//         options={[
//           { value: "All", label: "Any time" },
//           { value: "1", label: "Last 24 hours" },
//           { value: "7", label: "Last 7 days" },
//           { value: "30", label: "Last 30 days" },
//         ]}
//       />

//       <SelectField
//         label="State"
//         value={state}
//         onChange={(value) => {
//           setState(value);
//           setCity("All");
//         }}
//         options={[
//           { value: "All", label: "Any State" },
//           ...states.map((item) => ({
//             value: item,
//             label: item,
//           })),
//         ]}
//       />

//       <SelectField
//         label="City"
//         value={city}
//         onChange={setCity}
//         disabled={state === "All" && cities.length === 0}
//         options={[
//           { value: "All", label: "Any City" },
//           ...cities.map((item) => ({
//             value: item,
//             label: item,
//           })),
//         ]}
//       />

//       <SelectField
//         label="Work Preference"
//         value={workMode}
//         onChange={setWorkMode}
//         options={[
//           { value: "All", label: "Any" },
//           { value: "Remote", label: "Remote" },
//           { value: "Hybrid", label: "Hybrid" },
//           { value: "Onsite", label: "Onsite" },
//         ]}
//       />

//       <div className="min-w-0">
//         <label className="mb-1.5 block text-xs font-semibold text-slate-600">
//           Experience (years)
//         </label>

//         <input
//           type="number"
//           min="0"
//           value={experience}
//           onChange={(event) => setExperience(event.target.value)}
//           placeholder="e.g. 5"
//           className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
//         />
//       </div>

//       <button
//         type="button"
//         onClick={clearFilters}
//         className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
//       >
//         Clear Filters
//       </button>
//     </>
//   );

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-800">
//       <Navbar />
//       <AnnouncementBar />

//       <main className="mx-auto w-full max-w-7xl px-3 pb-10 pt-4 sm:px-6 sm:pt-5 lg:px-8">

//         {/* HERO */}
//         <section className="relative min-w-0 overflow-hidden rounded-2xl bg-slate-950 px-4 py-5 shadow-sm sm:px-7 sm:py-6 lg:px-8">
//           <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

//           <div className="relative grid min-w-0 items-center gap-5 lg:grid-cols-2">
//             <div className="min-w-0">
//               <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-emerald-400">
//                 All Jobs
//               </p>

//               <h1 className="mt-2.5 break-words text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
//                 Find Your Next Opportunity with TechBy
//               </h1>

//               <p className="mt-2.5 text-xs leading-5 text-slate-300 sm:text-sm">
//                 Explore the latest job openings, connect with recruiters,
//                 and apply for opportunities — completely free.
//               </p>

//               <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
//                 <BriefcaseBusiness
//                   size={13}
//                   className="shrink-0 text-emerald-400"
//                 />
//                 {jobs.length} active opportunities
//               </div>
//             </div>

//             <div className="min-w-0 space-y-2.5">

//               {/* GENERAL JOB SEARCH */}
//               <form
//                 onSubmit={handleSearch}
//                 className="flex min-w-0 items-center gap-1 rounded-xl bg-white p-1.5 shadow-lg"
//               >
//                 <Search
//                   className="ml-1 shrink-0 text-slate-400"
//                   size={18}
//                 />

//                 <input
//                   value={search}
//                   onChange={(event) => setSearch(event.target.value)}
//                   placeholder="Search title, skills, client, location..."
//                   aria-label="Search jobs"
//                   className="min-w-0 flex-1 bg-transparent px-1.5 py-2.5 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
//                 />

//                 {search && (
//                   <button
//                     type="button"
//                     aria-label="Clear search"
//                     onClick={() => {
//                       setSearch("");
//                       setVisibleJobsCount(JOBS_PER_LOAD);
//                       navigate("/all-jobs");
//                     }}
//                     className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//                   >
//                     <X size={15} />
//                   </button>
//                 )}

//                 <button
//                   type="submit"
//                   className="shrink-0 rounded-lg bg-emerald-600 px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:px-4 sm:text-xs"
//                 >
//                   Search
//                 </button>
//               </form>

//               {/* JOB ID SEARCH */}
//               <form
//                 onSubmit={(event) => {
//                   event.preventDefault();

//                   const formData = new FormData(event.currentTarget);
//                   const jobId = String(
//                     formData.get("jobId") || ""
//                   ).trim();

//                   if (!jobId) return;

//                   setSearch(jobId);
//                   setVisibleJobsCount(JOBS_PER_LOAD);

//                   navigate(
//                     `/all-jobs?keyword=${encodeURIComponent(jobId)}`
//                   );
//                 }}
//                 className="flex min-w-0 items-center gap-1 rounded-xl border border-emerald-500/30 bg-white p-1.5 shadow-lg"
//               >
//                 <BriefcaseBusiness
//                   className="ml-1 shrink-0 text-emerald-600"
//                   size={17}
//                 />

//                 <input
//                   name="jobId"
//                   placeholder="Enter Job ID (e.g. TECHBY-10025)"
//                   aria-label="Search by Job ID"
//                   className="min-w-0 flex-1 bg-transparent px-1.5 py-2.5 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:text-sm"
//                 />

//                 <button
//                   type="submit"
//                   className="shrink-0 rounded-lg bg-slate-900 px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-slate-800 sm:px-4 sm:text-xs"
//                 >
//                   Find Job
//                 </button>
//               </form>

//               <p className="px-2 text-[10px] text-slate-400">
//                 Search by keywords or enter an exact Job ID.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* MOBILE FILTER BUTTON */}
//         <div className="mt-4 flex items-center justify-between gap-3 lg:hidden">
//           <p className="min-w-0 text-xs font-bold text-slate-700">
//             {filteredJobs.length} jobs found
//           </p>

//           <button
//             type="button"
//             onClick={() => setShowMobileFilters(true)}
//             className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700"
//           >
//             <SlidersHorizontal size={14} />
//             Filters
//           </button>
//         </div>

//         {/* MAIN CONTENT */}
//         <div className="mt-5 grid min-w-0 items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">

//           {/* STICKY DESKTOP FILTER SIDEBAR */}
//           <aside className="hidden min-w-0 lg:sticky lg:top-24 lg:block">
//             <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

//               {/* FILTER HEADER */}
//               <div className="flex items-center gap-2 bg-slate-950 px-4 py-3 text-xs font-bold text-white">
//                 <Filter size={15} className="text-emerald-400" />
//                 Filters
//               </div>

//               {/* SCROLLABLE FILTER CONTENT */}
//               <div className="max-h-[calc(100vh-130px)] space-y-4 overflow-y-auto p-3.5">
//                 {filterContent}
//               </div>
//             </div>
//           </aside>

//           {/* JOB LIST */}
//           <section className="min-w-0">

//             {/* RESULTS HEADER */}
//             <div className="mb-4 flex min-w-0 flex-col items-start justify-between gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm sm:flex-row sm:items-center">
//               <div className="min-w-0">
//                 <h2 className="text-sm font-extrabold text-slate-900">
//                   Available Opportunities
//                 </h2>

//                 <p className="mt-1 text-[11px] text-slate-500">
//                   Showing {startJob}-{endJob} of {filteredJobs.length} jobs
//                 </p>

//                 {search.trim() && (
//                   <p className="mt-1.5 break-words text-[11px] font-semibold text-emerald-700">
//                     Search results for: "{search}"
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={fetchJobs}
//                 disabled={loading}
//                 className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
//               >
//                 <RefreshCw
//                   size={13}
//                   className={loading ? "animate-spin" : ""}
//                 />
//                 Refresh
//               </button>
//             </div>

//             {/* LOADING */}
//             {loading ? (
//               <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white">
//                 <LoaderCircle
//                   size={30}
//                   className="animate-spin text-emerald-600"
//                 />

//                 <p className="mt-3 text-xs font-semibold text-slate-500">
//                   Loading available jobs...
//                 </p>
//               </div>
//             ) : error ? (
//               <div className="rounded-xl border border-red-200 bg-white p-6 text-center">
//                 <AlertCircle
//                   size={30}
//                   className="mx-auto text-red-500"
//                 />

//                 <h3 className="mt-3 text-sm font-bold text-slate-900">
//                   Unable to load jobs
//                 </h3>

//                 <p className="mt-2 break-words text-xs text-slate-500">
//                   {error}
//                 </p>

//                 <button
//                   type="button"
//                   onClick={fetchJobs}
//                   className="mt-4 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white"
//                 >
//                   Try Again
//                 </button>
//               </div>
//             ) : filteredJobs.length === 0 ? (
//               <div className="rounded-xl border border-slate-200 bg-white px-5 py-12 text-center">
//                 <BriefcaseBusiness
//                   size={36}
//                   className="mx-auto text-slate-300"
//                 />

//                 <h3 className="mt-3 text-base font-extrabold text-slate-800">
//                   No jobs found
//                 </h3>

//                 <p className="mt-2 text-xs text-slate-500">
//                   Try changing your search or filters.
//                 </p>

//                 <button
//                   type="button"
//                   onClick={clearFilters}
//                   className="mt-4 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white"
//                 >
//                   Clear Filters
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <div className="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3.5">
//                   {paginatedJobs.map((job) => (
//                     <JobCard
//                       key={job._id}
//                       job={job}
//                       onClick={() => openJob(job)}
//                     />
//                   ))}
//                 </div>

//                 {/* INFINITE SCROLL */}
//                 <div
//                   ref={loadMoreRef}
//                   className="flex min-h-[64px] items-center justify-center py-5"
//                   aria-live="polite"
//                 >
//                   {visibleJobsCount < filteredJobs.length ? (
//                     <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
//                       <LoaderCircle
//                         size={17}
//                         className="animate-spin text-emerald-600"
//                       />
//                       Loading more opportunities...
//                     </div>
//                   ) : (
//                     <p className="text-xs font-medium text-slate-400">
//                       You've viewed all {filteredJobs.length} opportunities.
//                     </p>
//                   )}
//                 </div>
//               </>
//             )}
//           </section>
//         </div>
//       </main>

//       {/* MOBILE FILTER DRAWER */}
//       {showMobileFilters && (
//         <div className="fixed inset-0 z-[100] lg:hidden">
//           <button
//             type="button"
//             aria-label="Close filters"
//             onClick={() => setShowMobileFilters(false)}
//             className="absolute inset-0 bg-slate-950/50"
//           />

//           <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl sm:p-5">
//             <div className="mb-4 flex items-center justify-between">
//               <h2 className="text-base font-extrabold text-slate-900">
//                 Filter Jobs
//               </h2>

//               <button
//                 type="button"
//                 onClick={() => setShowMobileFilters(false)}
//                 className="rounded-lg bg-slate-100 p-2 text-slate-600"
//               >
//                 <X size={17} />
//               </button>
//             </div>

//             <div className="space-y-4">
//               {filterContent}
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowMobileFilters(false)}
//               className="mt-5 w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
//             >
//               Show {filteredJobs.length} Jobs
//             </button>
//           </div>
//         </div>
//       )}

//       <Footer />
//     </div>
//   );
// }

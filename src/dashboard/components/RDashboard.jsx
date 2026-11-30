
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BriefcaseBusiness,
  Users,
  FileText,
  CalendarDays,
  ArrowUpRight,
  ArrowRight,
  Plus,
  MapPin,
  Building2,
  UserRound,
  TrendingUp,
  Clock3,
  ChevronRight,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
  LayoutDashboard,
  CheckCircle2,
  Activity,
} from "lucide-react";

import { Link } from "react-router-dom";
import { auth } from "../../../firebase";
import { onAuthStateChanged } from "firebase/auth";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// --------------------------------------------------
// FIREBASE AUTH
// --------------------------------------------------

const getFirebaseUser = () =>
  new Promise((resolve, reject) => {
    if (auth.currentUser) {
      resolve(auth.currentUser);
      return;
    }

    let unsubscribe = () => {};

    unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        unsubscribe();

        if (user) {
          resolve(user);
        } else {
          reject(
            new Error("Your session has expired. Please log in again.")
          );
        }
      },
      (error) => {
        unsubscribe();
        reject(error);
      }
    );
  });

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getArray = (data, key) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

const getSubmissionStatus = (submission) =>
  submission?.status || submission?.currentStatus || "Submitted";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "NA";

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getCandidateName = (submission) => {
  const candidate =
    submission?.candidateId &&
    typeof submission.candidateId === "object"
      ? submission.candidateId
      : {};

  return (
    submission?.candidateName ||
    candidate.name ||
    candidate.candidateName ||
    "Unknown Candidate"
  );
};

const getJobDetails = (submission) => {
  const job =
    submission?.jobId && typeof submission.jobId === "object"
      ? submission.jobId
      : {};

  return {
    role:
      submission?.jobTitle ||
      submission?.role ||
      job.jobTitle ||
      job.title ||
      "Role not specified",

    client:
      submission?.clientName ||
      submission?.client ||
      job.clientName ||
      "Confidential Client",
  };
};

const getDateValue = (item) => {
  const value = item?.createdAt || item?.submittedAt || item?.updatedAt;
  const date = new Date(value || 0).getTime();

  return Number.isNaN(date) ? 0 : date;
};

// --------------------------------------------------
// STATUS STYLES
// --------------------------------------------------

const statusStyles = {
  Submitted: "bg-blue-50 text-blue-700 ring-blue-600/15",
  "Under Review": "bg-amber-50 text-amber-700 ring-amber-600/15",
  "Submitted to Client": "bg-violet-50 text-violet-700 ring-violet-600/15",
  "Interview Scheduled": "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Selected: "bg-teal-50 text-teal-700 ring-teal-600/15",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-600/15",
  Backup: "bg-orange-50 text-orange-700 ring-orange-600/15",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Urgent: "bg-rose-50 text-rose-700 ring-rose-600/15",
  "On Hold": "bg-amber-50 text-amber-700 ring-amber-600/15",
  Closed: "bg-slate-100 text-slate-600 ring-slate-200",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${
        statusStyles[status] ||
        "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status || "Submitted"}
    </span>
  );
}

// --------------------------------------------------
// STAT CARD
// --------------------------------------------------

function StatCard({ item }) {
  const Icon = item.icon;

  const iconColors = {
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {item.label}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {item.value}
          </h3>
        </div>

        <div
          className={`rounded-xl p-3 ${iconColors[item.color]}`}
        >
          <Icon size={21} strokeWidth={1.9} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
        <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
          <TrendingUp size={13} />
          {item.change}
        </span>
      </div>
    </div>
  );
}

// --------------------------------------------------
// SECTION HEADING
// --------------------------------------------------

function SectionHeading({
  title,
  description,
  action,
  to,
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-bold tracking-tight text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
            {description}
          </p>
        )}
      </div>

      {action && to && (
        <Link
          to={to}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 transition hover:text-emerald-800 sm:text-sm"
        >
          {action}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

// --------------------------------------------------
// EMPTY STATE
// --------------------------------------------------

function EmptyState({ icon: Icon, title, description, to, action }) {
  return (
    <div className="flex min-h-[190px] flex-col items-center justify-center px-4 py-8 text-center">
      <div className="mb-3 rounded-2xl bg-slate-100 p-4 text-slate-400">
        <Icon size={25} strokeWidth={1.7} />
      </div>

      <p className="text-sm font-semibold text-slate-700">
        {title}
      </p>

      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
        {description}
      </p>

      {to && action && (
        <Link
          to={to}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
        >
          {action}
          <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

// --------------------------------------------------
// MAIN DASHBOARD
// --------------------------------------------------

export default function RDashboard() {
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const recruiterName =
    auth.currentUser?.displayName?.split(" ")[0] || "Recruiter";

  // ------------------------------------------------
  // API REQUEST
  // ------------------------------------------------

  const apiRequest = useCallback(async (endpoint) => {
    if (!API_URL) {
      throw new Error("VITE_API_URL is not configured.");
    }

    const user = await getFirebaseUser();
    const token = await user.getIdToken();

    const response = await fetch(
      `${API_URL}/recruiter${endpoint}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const requestError = new Error(
        data.message ||
          data.error ||
          `Request failed with status ${response.status}.`
      );

      requestError.status = response.status;
      requestError.code = data.code;

      throw requestError;
    }

    return data;
  }, []);

  // ------------------------------------------------
  // LOAD DASHBOARD DATA
  // ------------------------------------------------

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [jobsData, candidatesData, submissionsData] =
        await Promise.all([
          apiRequest("/jobs?limit=100"),
          apiRequest("/candidates?limit=100"),
          apiRequest("/submissions?limit=100"),
        ]);

      setJobs(getArray(jobsData, "jobs"));
      setCandidates(getArray(candidatesData, "candidates"));
      setSubmissions(getArray(submissionsData, "submissions"));
    } catch (err) {
      console.error("Dashboard loading error:", err);

      setError(
        err.message || "Unable to load your recruitment dashboard."
      );
    } finally {
      setLoading(false);
    }
  }, [apiRequest]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // ------------------------------------------------
  // STATISTICS
  // ------------------------------------------------

  const activeCount = jobs.filter(
    (job) => job.status === "Active"
  ).length;

  const interviewCount = submissions.filter(
    (item) =>
      getSubmissionStatus(item) === "Interview Scheduled"
  ).length;

  const stats = [
    {
      label: "Active Requirements",
      value: activeCount,
      change: `${jobs.length} total requirements`,
      icon: BriefcaseBusiness,
      color: "emerald",
    },
    {
      label: "Total Candidates",
      value: candidates.length,
      change: "Your candidate database",
      icon: Users,
      color: "blue",
    },
    {
      label: "Total Submissions",
      value: submissions.length,
      change: "Your submission records",
      icon: FileText,
      color: "violet",
    },
    {
      label: "Interviews Scheduled",
      value: interviewCount,
      change: "Current interview pipeline",
      icon: CalendarDays,
      color: "amber",
    },
  ];

  // ------------------------------------------------
  // RECENT SUBMISSIONS
  // ------------------------------------------------

  const recentSubmissions = useMemo(() => {
    return [...submissions]
      .sort((a, b) => getDateValue(b) - getDateValue(a))
      .slice(0, 5)
      .map((item) => {
        const details = getJobDetails(item);
        const candidateName = getCandidateName(item);

        return {
          id: item._id || item.id,
          candidate: candidateName,
          initials: getInitials(candidateName),
          role: details.role,
          client: details.client,
          date: formatDate(
            item.submittedAt || item.createdAt || item.updatedAt
          ),
          status: getSubmissionStatus(item),
        };
      });
  }, [submissions]);

  // ------------------------------------------------
  // ACTIVE REQUIREMENTS
  // ------------------------------------------------

  const activeRequirements = useMemo(() => {
    return jobs
      .filter((job) => job.status === "Active")
      .slice(0, 3)
      .map((job) => ({
        id: job._id || job.id,
        title: job.jobTitle || job.title || "Untitled Requirement",
        client: job.clientName || "Confidential Client",
        location: job.location || "Location not specified",

        experience:
          job.experienceMin != null && job.experienceMax != null
            ? `${job.experienceMin}-${job.experienceMax} Years`
            : job.experienceMin != null
              ? `${job.experienceMin}+ Years`
              : "Not specified",

        submissions: job.submissionCount || 0,
        priority:
          job.priority === "Urgent" ? "Urgent" : "Active",
      }));
  }, [jobs]);

  // ------------------------------------------------
  // SUBMISSION PIPELINE
  // ------------------------------------------------

  const pipelineStatuses = [
    { label: "Submitted", color: "bg-blue-500" },
    { label: "Under Review", color: "bg-amber-500" },
    { label: "Submitted to Client", color: "bg-violet-500" },
    { label: "Interview Scheduled", color: "bg-emerald-500" },
    { label: "Backup", color: "bg-orange-500" },
    { label: "Selected", color: "bg-teal-500" },
    { label: "Rejected", color: "bg-rose-500" },
  ];

  const pipeline = pipelineStatuses.map((item) => ({
    ...item,
    value: submissions.filter(
      (submission) =>
        getSubmissionStatus(submission) === item.label
    ).length,
  }));

  const totalPipeline = submissions.length;

  // ------------------------------------------------
  // QUICK ACTIONS
  // ------------------------------------------------

  const quickActions = [
    {
      title: "Create Requirement",
      description: "Add a new job opening",
      icon: Plus,
      to: "/recruiter/jobs",
      color: "emerald",
    },
    {
      title: "Add Candidate",
      description: "Manage your talent pool",
      icon: Users,
      to: "/recruiter/candidates",
      color: "blue",
    },
    {
      title: "Track Submissions",
      description: "Check candidate progress",
      icon: FileText,
      to: "/recruiter/submissions",
      color: "violet",
    },
    {
      title: "Manage Vendors",
      description: "View vendor directory",
      icon: Building2,
      to: "/recruiter/vendors",
      color: "amber",
    },
  ];

  const actionColors = {
    emerald: {
      icon: "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100",
      hover: "hover:border-emerald-200 hover:bg-emerald-50/30",
    },
    blue: {
      icon: "bg-blue-50 text-blue-700 group-hover:bg-blue-100",
      hover: "hover:border-blue-200 hover:bg-blue-50/30",
    },
    violet: {
      icon: "bg-violet-50 text-violet-700 group-hover:bg-violet-100",
      hover: "hover:border-violet-200 hover:bg-violet-50/30",
    },
    amber: {
      icon: "bg-amber-50 text-amber-700 group-hover:bg-amber-100",
      hover: "hover:border-amber-200 hover:bg-amber-50/30",
    },
  };

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <div className="min-h-full space-y-6 pb-8">

      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <LayoutDashboard size={14} />
            Recruiter Overview
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Welcome back, {recruiterName}. Here's your recruitment overview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-500 sm:flex">
            <CalendarDays size={15} className="text-slate-400" />
            {today}
          </div>

          <button
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link
            to="/recruiter/jobs"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <Plus size={17} />
            New Requirement
          </Link>
        </div>
      </div>

      {/* WELCOME BANNER */}

      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-6 text-white shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
        <div className="pointer-events-none absolute -bottom-36 right-40 h-72 w-72 rounded-full border-[35px] border-emerald-300/[0.06]" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Recruiter Workspace
            </div>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, {recruiterName}!
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
              Manage job requirements, build your candidate pipeline, and
              stay updated on every submission from one workspace.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <Activity size={15} className="text-emerald-400" />
              Your recruitment activity at a glance
            </div>
          </div>

          <div className="relative flex flex-wrap gap-3">
            <Link
              to="/recruiter/jobs"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-400"
            >
              <Plus size={17} />
              Create Requirement
            </Link>

            <Link
              to="/recruiter/candidates"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              <Users size={17} />
              Candidates
            </Link>
          </div>
        </div>
      </section>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>

          <button
            type="button"
            onClick={fetchDashboard}
            disabled={loading}
            className="inline-flex shrink-0 items-center gap-2 font-semibold hover:underline disabled:opacity-50"
          >
            <RefreshCw size={14} />
            Try again
          </button>
        </div>
      )}

      {/* LOADING INDICATOR */}

      {loading && (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
          <LoaderCircle
            size={17}
            className="animate-spin text-emerald-600"
          />
          Updating your recruitment data...
        </div>
      )}

      {/* KPI CARDS */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Recruitment Summary
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Your current workspace performance
            </p>
          </div>

          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Overview
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.label} item={item} />
          ))}
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* RECENT SUBMISSIONS */}

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm xl:col-span-2">
          <div className="p-5 sm:p-6">
            <SectionHeading
              title="Recent Submissions"
              description="Your latest candidate submissions and their progress."
              action="View all"
              to="/recruiter/submissions"
            />

            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="border-y border-slate-100 bg-slate-50/70 text-[10px] uppercase tracking-wider text-slate-400">
                    <th className="py-3 pl-3 pr-4 font-semibold">
                      Candidate
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      Client
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      Submitted
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="py-10 text-center text-sm text-slate-400"
                      >
                        Loading submissions...
                      </td>
                    </tr>
                  ) : recentSubmissions.length > 0 ? (
                    recentSubmissions.map((item) => (
                      <tr
                        key={item.id}
                        className="transition hover:bg-slate-50/70"
                      >
                        <td className="py-4 pl-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xs font-bold text-emerald-700">
                              {item.initials}
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-[180px] truncate text-sm font-semibold text-slate-800">
                                {item.candidate}
                              </p>

                              <p className="mt-0.5 max-w-[180px] truncate text-xs text-slate-400">
                                {item.role}
                              </p>

                              <p className="mt-1 text-[10px] text-slate-400">
                                ID: {String(item.id || "").slice(-8).toUpperCase()}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="block max-w-[150px] truncate text-sm font-medium text-slate-600">
                            {item.client}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                          {item.date}
                        </td>

                        <td className="px-4 py-4">
                          <StatusBadge status={item.status} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">
                        <EmptyState
                          icon={FileText}
                          title="No submissions yet"
                          description="Your candidate submissions will appear here once you start submitting profiles."
                          to="/recruiter/submissions"
                          action="Go to submissions"
                        />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SUBMISSION PIPELINE */}

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            title="Submission Pipeline"
            description="Current distribution of your submissions."
          />

          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
            <p className="text-xs font-medium text-slate-500">
              Total submissions
            </p>

            <div className="mt-1 flex items-end justify-between">
              <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                {totalPipeline}
              </h3>

              <span className="mb-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <TrendingUp size={13} />
                All time
              </span>
            </div>

            <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-slate-200">
              {pipeline.map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} transition-all duration-500`}
                  style={{
                    width:
                      totalPipeline > 0
                        ? `${(item.value / totalPipeline) * 100}%`
                        : "0%",
                  }}
                  title={`${item.label}: ${item.value}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {pipeline.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${item.color}`}
                    />

                    <span className="truncate text-xs font-medium text-slate-600">
                      {item.label}
                    </span>
                  </div>

                  <span className="text-xs font-bold tabular-nums text-slate-800">
                    {item.value}
                  </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-500`}
                    style={{
                      width:
                        totalPipeline > 0
                          ? `${(item.value / totalPipeline) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE REQUIREMENTS */}

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeading
          title="Active Job Requirements"
          description="Your currently active openings and hiring needs."
          action="Manage requirements"
          to="/recruiter/jobs"
        />

        {loading ? (
          <div className="flex items-center gap-2 py-10 text-sm text-slate-400">
            <LoaderCircle size={16} className="animate-spin" />
            Loading requirements...
          </div>
        ) : activeRequirements.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {activeRequirements.map((job) => (
              <div
                key={job.id}
                className="group rounded-xl border border-slate-200 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      REQ-{String(job.id || "").slice(-8).toUpperCase()}
                    </span>

                    <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-slate-900">
                      {job.title}
                    </h3>
                  </div>

                  <StatusBadge status={job.priority} />
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <Building2
                      size={15}
                      className="shrink-0 text-slate-400"
                    />
                    <span className="truncate">{job.client}</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <MapPin
                      size={15}
                      className="shrink-0 text-slate-400"
                    />
                    <span className="truncate">{job.location}</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <UserRound
                      size={15}
                      className="shrink-0 text-slate-400"
                    />
                    <span>{job.experience}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">
                    <span className="font-bold text-slate-800">
                      {job.submissions}
                    </span>{" "}
                    submissions
                  </span>

                  <Link
                    to="/recruiter/jobs"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 transition hover:text-emerald-800"
                  >
                    View details
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BriefcaseBusiness}
            title="No active requirements"
            description="Create your first job requirement to start building your recruitment pipeline."
            to="/recruiter/jobs"
            action="Create requirement"
          />
        )}
      </section>

      {/* QUICK ACTIONS */}

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <SectionHeading
          title="Quick Actions"
          description="Access your most frequently used recruiter tools."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const colors = actionColors[action.color];

            return (
              <Link
                key={action.title}
                to={action.to}
                className={`group flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition duration-200 ${colors.hover}`}
              >
                <div
                  className={`rounded-xl p-3 transition ${colors.icon}`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {action.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-700"
                />
              </Link>
            );
          })}
        </div>

        {/* REMINDER */}

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="rounded-lg bg-white p-2.5 text-slate-500 shadow-sm">
            <Clock3 size={17} />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800">
              Keep your recruitment pipeline moving
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Review pending profiles, track candidate progress, and follow
              up on client feedback to keep your hiring activities organized.
            </p>

            <Link
              to="/recruiter/submissions"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 transition hover:text-emerald-800"
            >
              Review submissions
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER NOTE */}

      <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-[11px] text-slate-400 sm:flex-row">
        <span>Recruiter Workspace</span>

        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={12} className="text-emerald-500" />
          Dashboard overview
        </span>
      </div>
    </div>
  );
}

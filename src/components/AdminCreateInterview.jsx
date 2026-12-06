
import React, { useCallback, useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  Search,
  Trash2,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  CalendarDays,
  X,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5050"
).replace(/\/$/, "");

export default function AdminAllJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 1,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const getAdminToken = () => {
    // Change this key if your admin login stores the token under another name.
    return localStorage.getItem("adminToken");
  };
  const token = localStorage.getItem("adminToken");
console.log("Admin token exists:", !!token);

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = getAdminToken();

      if (!token) {
        setError("Admin authentication token not found. Please log in again.");
        setJobs([]);
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/recruiter/jobs?page=${page}&limit=20&search=${encodeURIComponent(search)}`,
        {
          headers: {
            "x-admin-token": token,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load jobs.");
      }

      setJobs(data.jobs || []);
      setPagination({
        total: data.pagination?.total || 0,
        pages: data.pagination?.pages || 1,
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs();
    }, 300);

    return () => clearTimeout(timer);
  }, [fetchJobs]);

  const handleDelete = async (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${job.jobTitle}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(job._id);
      setError("");
      setSuccess("");

      const token = getAdminToken();

      if (!token) {
        throw new Error("Admin token not found. Please log in again.");
      }

      const response = await fetch(
        `${API_BASE_URL}/recruiter/jobs/${job._id}`,
        {
          method: "DELETE",
          headers: {
            "x-admin-token": token,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete job.");
      }

      setJobs((previousJobs) =>
        previousJobs.filter((item) => item._id !== job._id)
      );

      setPagination((previous) => ({
        ...previous,
        total: Math.max(0, previous.total - 1),
      }));

      setSelectedJob(null);
      setSuccess("Job deleted successfully.");

      // Refresh current page to keep pagination accurate.
      await fetchJobs();
    } catch (err) {
      setError(err.message || "Unable to delete job.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <BriefcaseBusiness size={17} />
              Admin Dashboard
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Manage All Jobs
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View and manage job requirements posted by all recruiters.
            </p>
          </div>

          <button
            onClick={fetchJobs}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* STATS */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Total Jobs
            </p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {pagination.total}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Jobs on Current Page
            </p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-700">
              {jobs.length}
            </h2>
          </div>
        </div>

        {/* ALERTS */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="ml-auto"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle2 size={18} />
            {success}
          </div>
        )}

        {/* SEARCH */}
        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by job title, client or location..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-sm text-gray-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
            />
          </div>
        </div>

        {/* JOB LIST */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <h2 className="font-bold text-gray-900">
              All Job Requirements
            </h2>

            <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
              {pagination.total} Jobs
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3">
              <Loader2 size={30} className="animate-spin text-emerald-600" />
              <p className="text-sm text-gray-500">Loading jobs...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <BriefcaseBusiness size={35} className="mb-3 text-gray-300" />
              <h3 className="font-semibold text-gray-800">
                No jobs found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try another search or refresh the page.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-gray-900">
                        {job.jobTitle}
                      </h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          job.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : job.status === "Closed"
                              ? "bg-gray-100 text-gray-600"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {job.status || "Unknown"}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 size={15} />
                        {job.clientName || "Client not specified"}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} />
                        {job.location || "Location not specified"}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={15} />
                        {formatDate(job.createdAt)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {job.workMode && (
                        <span className="rounded-md bg-gray-100 px-2.5 py-1 text-gray-600">
                          {job.workMode}
                        </span>
                      )}

                      {job.employmentType && (
                        <span className="rounded-md bg-gray-100 px-2.5 py-1 text-gray-600">
                          {job.employmentType}
                        </span>
                      )}

                      {job.recruiterName && (
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 text-blue-700">
                          Recruiter: {job.recruiterName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => handleDelete(job)}
                      disabled={deletingId === job._id}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deletingId === job._id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {!loading && pagination.pages > 1 && (
            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row">
              <p className="text-sm text-gray-500">
                Page {page} of {pagination.pages}
              </p>

              <div className="flex gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((previous) => previous - 1)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  disabled={page >= pagination.pages}
                  onClick={() => setPage((previous) => previous + 1)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* JOB DETAILS MODAL */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
              <h2 className="font-bold text-gray-900">Job Details</h2>

              <button
                onClick={() => setSelectedJob(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedJob.jobTitle}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedJob.clientName || "Client not specified"}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Location", selectedJob.location],
                  ["Work Mode", selectedJob.workMode],
                  ["Employment Type", selectedJob.employmentType],
                  ["Experience", `${selectedJob.experienceMin ?? 0} - ${selectedJob.experienceMax ?? 0} years`],
                  ["Pay Rate", selectedJob.payRate ? `${selectedJob.currency || ""} ${selectedJob.payRate} ${selectedJob.rateType || ""}` : "Not specified"],
                  ["Openings", selectedJob.openings],
                  ["Priority", selectedJob.priority],
                  ["Status", selectedJob.status],
                  ["Recruiter", selectedJob.recruiterName],
                  ["Created", formatDate(selectedJob.createdAt)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {value || "Not specified"}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="mb-2 text-sm font-bold text-gray-900">
                  Required Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(selectedJob.requiredSkills || []).map((skill, index) => (
                    <span
                      key={index}
                      className="rounded-md bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700"
                    >
                      {skill}
                    </span>
                  ))}
                  {(!selectedJob.requiredSkills ||
                    selectedJob.requiredSkills.length === 0) && (
                    <span className="text-sm text-gray-500">Not specified</span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-bold text-gray-900">
                  Job Description
                </h4>
                <div className="whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-600">
                  {selectedJob.jobDescription || "No description available."}
                </div>
              </div>

              <button
                onClick={() => handleDelete(selectedJob)}
                disabled={deletingId === selectedJob._id}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                <Trash2 size={17} />
                {deletingId === selectedJob._id ? "Deleting..." : "Delete This Job"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

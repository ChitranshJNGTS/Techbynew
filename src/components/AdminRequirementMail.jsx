
import React, { useCallback, useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Mail,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Users,
  X,
  Send,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Building2,
  DollarSign,
  FileText,
  Filter,
  Eye,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5050"
).replace(/\/+$/, "");

const JOBS_API = `${API_BASE_URL}/admin/requirement-mail/jobs`;
const SEND_API = `${API_BASE_URL}/admin/requirement-mail/send`;

const getAdminHeaders = () => ({
  "Content-Type": "application/json",
  "x-admin-token": localStorage.getItem("adminToken") || "",
});

const formatExperience = (job) => {
  const min = Number(job.experienceMin || 0);
  const max = Number(job.experienceMax || 0);

  if (min && max) return `${min} - ${max} Years`;
  if (min) return `${min}+ Years`;
  if (max) return `Up to ${max} Years`;
  return "Not specified";
};

const formatRate = (job) => {
  if (job.payRate === null || job.payRate === undefined || job.payRate === "") {
    return "Not disclosed";
  }

  return `${job.currency || "USD"} ${job.payRate} / ${
    job.rateType === "Annual"
      ? "Year"
      : job.rateType === "Monthly"
      ? "Month"
      : "Hour"
  }`;
};

const getDefaultSubject = (job) =>
  `New Job Requirement - ${job.jobTitle || "Open Position"} - ${
    job.location || "Location"
  }`;

const getDefaultMessage = (job) => {
  const skills = Array.isArray(job.requiredSkills)
    ? job.requiredSkills.join(", ")
    : "";

  const visa = Array.isArray(job.visaType)
    ? job.visaType.join(", ")
    : "";

  const tax = Array.isArray(job.taxTerm)
    ? job.taxTerm.join(", ")
    : "";

  return `Hello,

We are currently hiring for the following requirement. Please review the details and share suitable candidate profiles.

JOB DETAILS

Position: ${job.jobTitle || "Not specified"}
Client: ${job.clientName || "Not specified"}
Location: ${job.location || "Not specified"}
Work Mode: ${job.workMode || "Not specified"}
Employment Type: ${job.employmentType || "Not specified"}
Experience: ${formatExperience(job)}
Required Skills: ${skills || "Not specified"}
Visa Requirements: ${visa || "Not specified"}
Tax Terms: ${tax || "Not specified"}
Pay Rate: ${formatRate(job)}
Openings: ${job.openings || 1}

JOB DESCRIPTION

${job.jobDescription || "Please contact us for the complete job description."}

Please share suitable candidate profiles with an updated resume, current location, visa status, expected rate, LinkedIn profile and availability.

Looking forward to your response.

Best Regards,
TechBy Consultancy Services`;
};

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "On Hold": "bg-amber-50 text-amber-700 border-amber-200",
  Closed: "bg-slate-100 text-slate-600 border-slate-200",
};

const AdminRequirementMail = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 1,
    limit: 10,
  });

  const [selectedJob, setSelectedJob] = useState(null);
  const [showMailModal, setShowMailModal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [recipients, setRecipients] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [mailError, setMailError] = useState("");
  const [mailSuccess, setMailSuccess] = useState("");

  const fetchJobs = useCallback(async (showRefresh = false) => {
    try {
      setError("");

      if (showRefresh) setRefreshing(true);
      else setLoading(true);

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
        search: search.trim(),
        status,
      });

      const response = await fetch(`${JOBS_API}?${params.toString()}`, {
        method: "GET",
        headers: getAdminHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load job requirements.");
      }

      setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      setPagination(
        data.pagination || { total: 0, pages: 1, limit: 10 }
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setJobs([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs();
    }, 300);

    return () => clearTimeout(timer);
  }, [fetchJobs]);

  const openMailModal = (job) => {
    setSelectedJob(job);
    setRecipients("");
    setCc("");
    setSubject(getDefaultSubject(job));
    setMessage(getDefaultMessage(job));
    setMailError("");
    setMailSuccess("");
    setShowPreview(false);
    setShowMailModal(true);
  };

  const closeMailModal = () => {
    if (sending) return;

    setShowMailModal(false);
    setSelectedJob(null);
    setShowPreview(false);
  };

  const handleSendMail = async (event) => {
    event.preventDefault();

    const recipientList = recipients
      .split(/[,\n;]/)
      .map((email) => email.trim())
      .filter(Boolean);

    const ccList = cc
      .split(/[,\n;]/)
      .map((email) => email.trim())
      .filter(Boolean);

    if (!recipientList.length) {
      setMailError("Please enter at least one recipient email.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalidEmails = [...recipientList, ...ccList].filter(
      (email) => !emailPattern.test(email)
    );

    if (invalidEmails.length) {
      setMailError(`Invalid email address: ${invalidEmails.join(", ")}`);
      return;
    }

    if (!subject.trim() || !message.trim()) {
      setMailError("Subject and message are required.");
      return;
    }

    try {
      setSending(true);
      setMailError("");
      setMailSuccess("");

      const response = await fetch(SEND_API, {
        method: "POST",
        headers: getAdminHeaders(),
        body: JSON.stringify({
          jobId: selectedJob._id,
          recipients: recipientList,
          cc: ccList,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send requirement email.");
      }

      setMailSuccess(data.message || "Requirement email sent successfully.");
    } catch (err) {
      setMailError(err.message || "Unable to send email.");
    } finally {
      setSending(false);
    }
  };

  const totalJobs = pagination.total || 0;

  return (
    <div className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* PAGE HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <Mail size={16} />
              ADMIN EMAIL MANAGEMENT
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Requirement Mail
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Distribute job requirements to vendors and bench sales contacts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchJobs(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh Jobs
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Total Jobs</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {totalJobs}
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <BriefcaseBusiness size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Jobs on This Page
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {jobs.length}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <FileText size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Current Page
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {page} <span className="text-lg text-slate-400">/ {pagination.pages || 1}</span>
                </p>
              </div>
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <Users size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search job title, client, location or skills..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50"
              />
            </div>

            <div className="relative md:w-52">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value);
                  setPage(1);
                }}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-9 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
              >
                <option value="All">All Job Statuses</option>
                <option value="Active">Active</option>
                <option value="On Hold">On Hold</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Unable to load requirements</p>
              <p className="mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* JOB LIST */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="font-bold text-slate-900">All Job Requirements</h3>
              <p className="mt-1 text-xs text-slate-500">
                Select a job to prepare its requirement email.
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {totalJobs} Jobs
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-slate-500">
              <LoaderCircle className="animate-spin text-emerald-600" size={22} />
              Loading job requirements...
            </div>
          ) : jobs.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="rounded-2xl bg-slate-100 p-4 text-slate-400">
                <BriefcaseBusiness size={30} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                No job requirements found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or status filter.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="p-5 transition hover:bg-slate-50/70"
                >
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {job.jobTitle}
                        </h3>

                        <span
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                            statusStyles[job.status] ||
                            "border-slate-200 bg-slate-100 text-slate-600"
                          }`}
                        >
                          {job.status || "Unknown"}
                        </span>

                        {job.priority && (
                          <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
                            {job.priority} Priority
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 size={15} />
                          {job.clientName || "Client not specified"}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={15} />
                          {job.location}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <BriefcaseBusiness size={15} />
                          {job.workMode || "Remote"} · {job.employmentType || "Contract"}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 size={15} />
                          {formatExperience(job)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {(job.requiredSkills || []).slice(0, 6).map((skill, index) => (
                          <span
                            key={`${skill}-${index}`}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}

                        {(job.requiredSkills || []).length > 6 && (
                          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                            +{job.requiredSkills.length - 6} more
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                        <span>
                          Visa: {(job.visaType || []).join(", ") || "Not specified"}
                        </span>
                        <span>
                          Tax: {(job.taxTerm || []).join(", ") || "Not specified"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <DollarSign size={13} />
                          {formatRate(job)}
                        </span>
                        <span>
                          Openings: {job.openings || 1}
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                        {job.jobDescription || "No job description provided."}
                      </p>

                      <p className="mt-2 text-[11px] text-slate-400">
                        Job ID: {job._id}
                        {job.createdAt
                          ? ` · Created ${new Date(job.createdAt).toLocaleDateString()}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row xl:flex-col">
                      <button
                        type="button"
                        onClick={() => openMailModal(job)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-100"
                      >
                        <Mail size={17} />
                        Send Requirement
                      </button>

                      <button
                        type="button"
                        onClick={() => openMailModal(job)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                      >
                        <Eye size={16} />
                        Preview Email
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {!loading && jobs.length > 0 && (
            <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Page {page} of {pagination.pages || 1} · {totalJobs} total jobs
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={page >= (pagination.pages || 1)}
                  onClick={() =>
                    setPage((current) =>
                      Math.min(pagination.pages || 1, current + 1)
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* REQUIREMENT MAIL MODAL */}
      {showMailModal && selectedJob && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeMailModal();
          }}
        >
          <div className="my-auto flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
                  <Mail size={21} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">
                    Send Requirement Email
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {selectedJob.jobTitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeMailModal}
                disabled={sending}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-800 disabled:opacity-40"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSendMail}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">

                {/* SELECTED JOB */}
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Selected Requirement
                    </p>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                      {selectedJob.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-bold text-slate-900">
                    {selectedJob.jobTitle}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    {selectedJob.clientName || "Client not specified"} ·{" "}
                    {selectedJob.location}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {formatExperience(selectedJob)} · {selectedJob.workMode} ·{" "}
                    {selectedJob.employmentType}
                  </p>
                </div>

                {/* RECIPIENTS */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-900">
                    Recipient Email Addresses <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    required
                    rows={3}
                    value={recipients}
                    onChange={(event) => setRecipients(event.target.value)}
                    placeholder={"vendor1@example.com\nvendor2@example.com"}
                    className="w-full rounded-xl border text-slate-900 border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                  />

                  <p className="mt-1.5 text-xs text-slate-400">
                    Add multiple email addresses separated by commas, semicolons or new lines. Recipients should not see one another's addresses.
                  </p>
                </div>

                {/* CC */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    CC <span className="font-normal text-slate-400">(Optional)</span>
                  </label>

                  <input
                    type="text"
                    value={cc}
                    onChange={(event) => setCc(event.target.value)}
                    placeholder="manager@example.com"
                    className="w-full rounded-xl text-slate-900 border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                  />
                </div>

                {/* SUBJECT */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Subject <span className="text-red-500">*</span>
                  </label>

                  <input
                    required
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className="w-full rounded-xl text-slate-900 border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label className="block text-sm font-semibold text-slate-700">
                      Email Message <span className="text-red-500">*</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => setShowPreview((value) => !value)}
                      className="inline-flex items-center text-slate-900 gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      <Eye size={14} />
                      {showPreview ? "Edit Message" : "Preview"}
                    </button>
                  </div>

                  {showPreview ? (
                    <div className="max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                      {message}
                    </div>
                  ) : (
                    <textarea
                      required
                      rows={14}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      className="w-full rounded-xl text-slate-900 border border-slate-200 px-4 py-3 text-sm leading-6 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                    />
                  )}
                </div>

                {mailError && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                    {mailError}
                  </div>
                )}

                {mailSuccess && (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    {mailSuccess}
                  </div>
                )}
              </div>

              {/* MODAL FOOTER */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-xs text-slate-400">
                  Job details are populated from the selected requirement.
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={closeMailModal}
                    disabled={sending}
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 sm:flex-none"
                  >
                    Close
                  </button>

                  <button
                    type="submit"
                    disabled={sending || Boolean(mailSuccess)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                  >
                    {sending ? (
                      <>
                        <LoaderCircle size={17} className="animate-spin" />
                        Sending...
                      </>
                    ) : mailSuccess ? (
                      <>
                        <CheckCircle2 size={17} />
                        Sent
                      </>
                    ) : (
                      <>
                        <Send size={17} />
                        Send Email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRequirementMail;

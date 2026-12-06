
import React, { useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  User,
  Mail,
  DollarSign,
  Code,
  FileText,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5050"
).replace(/\/$/, "");

const initialForm = {
  jobTitle: "",
  clientName: "",
  vendorName: "",
  recruiterName: "",
  recruiterEmail: "",
  location: "",
  workMode: "Remote",
  employmentType: "Contract",
  experienceMin: 0,
  experienceMax: 0,
  requiredSkills: "",
  visaType: "",
  taxTerm: "",
  jobDescription: "",
  payRate: "",
  rateType: "Hourly",
  currency: "USD",
  openings: 1,
  priority: "Medium",
  status: "Active",
  vendorVisible: true,
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700";

const splitValues = (value) =>
  String(value || "")
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

const IndependentJobPosting = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [createdJob, setCreatedJob] = useState(null);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm({ ...initialForm });
    setError("");
    setSuccess("");
    setCreatedJob(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setCreatedJob(null);

    const jobTitle = form.jobTitle.trim();
    const location = form.location.trim();
    const jobDescription = form.jobDescription.trim();
    const recruiterName = form.recruiterName.trim();
    const recruiterEmail = form.recruiterEmail
      .trim()
      .toLowerCase();

    if (!jobTitle || !location || !jobDescription) {
      setError(
        "Job title, location and job description are required."
      );
      return;
    }

    if (!recruiterEmail) {
      setError("Recruiter work email is required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(recruiterEmail)) {
      setError("Please enter a valid recruiter work email.");
      return;
    }

    const minExp = Number(form.experienceMin);
    const maxExp = Number(form.experienceMax);
    const openings = Number(form.openings);

    const payRate =
      form.payRate === "" ? 0 : Number(form.payRate);

    if (
      !Number.isFinite(minExp) ||
      !Number.isFinite(maxExp) ||
      minExp < 0 ||
      maxExp < minExp
    ) {
      setError("Please enter a valid experience range.");
      return;
    }

    if (!Number.isInteger(openings) || openings < 1) {
      setError("Openings must be at least 1.");
      return;
    }

    if (!Number.isFinite(payRate) || payRate < 0) {
      setError("Please enter a valid pay rate.");
      return;
    }

    const payload = {
      jobTitle,
      clientName: form.clientName.trim(),
      vendorName: form.vendorName.trim(),

      recruiterName,
      recruiterEmail,

      location,
      workMode: form.workMode,
      employmentType: form.employmentType,

      experienceMin: minExp,
      experienceMax: maxExp,

      requiredSkills: splitValues(form.requiredSkills),
      visaType: splitValues(form.visaType),
      taxTerm: splitValues(form.taxTerm),

      jobDescription,

      payRate,
      rateType: form.rateType,
      currency: form.currency,
      openings,

      priority: form.priority,
      status: form.status,
      vendorVisible: form.vendorVisible,
    };

    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/public-job-requirements`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            `Unable to create job. Server returned ${response.status}.`
        );
      }

      const job = data.job || data.data?.job;

      if (!job) {
        throw new Error(
          "Job was created, but the server did not return job details."
        );
      }

      setCreatedJob(job);
      setSuccess("Job requirement created successfully!");
      setForm({ ...initialForm });
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyJobId = async () => {
    if (!createdJob?._id) return;

    try {
      await navigator.clipboard.writeText(createdJob._id);
      setSuccess("Job ID copied successfully!");
      setError("");
    } catch {
      setError("Unable to copy Job ID.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <BriefcaseBusiness size={17} />
              TECHBY RECRUITMENT
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Independent Job Posting
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Create job requirements without API key or recruiter login.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={18} />
            Public Job API
          </div>
        </div>

        {/* ALERTS */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            {success}
          </div>
        )}

        {/* CREATED JOB */}
        {createdJob && (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-bold text-slate-900">
                Created Job Details
              </h2>

              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                Created
              </span>
            </div>

            <p className="font-semibold text-slate-800">
              {createdJob.title || createdJob.jobTitle}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <code className="break-all rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">
                {createdJob._id}
              </code>

              <button
                type="button"
                onClick={copyJobId}
                className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                <Copy size={14} />
                Copy ID
              </button>
            </div>

            <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
              <div>
                <span className="text-slate-500">Recruiter Email</span>
                <p className="font-semibold text-slate-800">
                  {createdJob.recruiterEmail || "Not returned"}
                </p>
              </div>

              <div>
                <span className="text-slate-500">Work Email</span>
                <p className="font-semibold text-slate-800">
                  {createdJob.workEmail || "Not returned"}
                </p>
              </div>

              <div>
                <span className="text-slate-500">Recruiter Work Email</span>
                <p className="font-semibold text-slate-800">
                  {createdJob.recruiterWorkEmail || "Not returned"}
                </p>
              </div>
            </div>

            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-semibold text-emerald-700">
                View API response
              </summary>

              <pre className="mt-3 max-h-96 overflow-auto rounded-xl bg-slate-950 p-4 text-xs text-emerald-300">
                {JSON.stringify(
                  { success: true, job: createdJob },
                  null,
                  2
                )}
              </pre>
            </details>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* JOB INFORMATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <BriefcaseBusiness size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Job Information
                </h2>
                <p className="text-xs text-slate-500">
                  Basic job requirement details.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelClass}>Job Title *</label>
                <input
                  value={form.jobTitle}
                  onChange={(e) =>
                    updateField("jobTitle", e.target.value)
                  }
                  placeholder="e.g. Senior Java Developer"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Client Name</label>
                <input
                  value={form.clientName}
                  onChange={(e) =>
                    updateField("clientName", e.target.value)
                  }
                  placeholder="e.g. Infosys"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Vendor Name</label>
                <input
                  value={form.vendorName}
                  onChange={(e) =>
                    updateField("vendorName", e.target.value)
                  }
                  placeholder="Vendor company"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Location *</label>
                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />
                  <input
                    value={form.location}
                    onChange={(e) =>
                      updateField("location", e.target.value)
                    }
                    placeholder="Boston, MA"
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Work Mode</label>
                <select
                  value={form.workMode}
                  onChange={(e) =>
                    updateField("workMode", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Employment Type</label>
                <select
                  value={form.employmentType}
                  onChange={(e) =>
                    updateField("employmentType", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Contract">Contract</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract-to-Hire">
                    Contract-to-Hire
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Minimum Experience</label>
                <input
                  type="number"
                  min="0"
                  value={form.experienceMin}
                  onChange={(e) =>
                    updateField("experienceMin", e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Maximum Experience</label>
                <input
                  type="number"
                  min="0"
                  value={form.experienceMax}
                  onChange={(e) =>
                    updateField("experienceMax", e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Number of Openings</label>
                <input
                  type="number"
                  min="1"
                  value={form.openings}
                  onChange={(e) =>
                    updateField("openings", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* RECRUITER INFORMATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <User size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Recruiter Information
                </h2>
                <p className="text-xs text-slate-500">
                  Contact details associated with this job.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Recruiter Name</label>
                <input
                  value={form.recruiterName}
                  onChange={(e) =>
                    updateField("recruiterName", e.target.value)
                  }
                  placeholder="Recruiter name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Recruiter Work Email *
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />
                  <input
                    type="email"
                    value={form.recruiterEmail}
                    onChange={(e) =>
                      updateField("recruiterEmail", e.target.value)
                    }
                    placeholder="recruiter@company.com"
                    required
                    autoComplete="email"
                    className={`${inputClass} pl-10`}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  This email will be returned as recruiterEmail,
                  recruiterWorkEmail and workEmail.
                </p>
              </div>
            </div>
          </section>

          {/* VISA AND TAX TERMS */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <FileText size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Visa & Tax Terms
                </h2>
                <p className="text-xs text-slate-500">
                  Specify eligible visa statuses and employment tax terms.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Visa Type</label>
                <textarea
                  rows="3"
                  value={form.visaType}
                  onChange={(e) =>
                    updateField("visaType", e.target.value)
                  }
                  placeholder="USC, GC, H1B, H4 EAD, L2 EAD, OPT, CPT"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-400">
                  Separate multiple visa types with commas or new lines.
                </p>
              </div>

              <div>
                <label className={labelClass}>Tax Term</label>
                <textarea
                  rows="3"
                  value={form.taxTerm}
                  onChange={(e) =>
                    updateField("taxTerm", e.target.value)
                  }
                  placeholder="W2, C2C, 1099"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-400">
                  Separate multiple tax terms with commas or new lines.
                </p>
              </div>
            </div>
          </section>

          {/* COMPENSATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <DollarSign size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Compensation Details
                </h2>
                <p className="text-xs text-slate-500">
                  Job pay rate and currency.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <label className={labelClass}>Pay Rate</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.payRate}
                  onChange={(e) =>
                    updateField("payRate", e.target.value)
                  }
                  placeholder="54"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Currency</label>
                <select
                  value={form.currency}
                  onChange={(e) =>
                    updateField("currency", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="USD">USD</option>
                  <option value="INR">INR</option>
                  <option value="CAD">CAD</option>
                  <option value="GBP">GBP</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Rate Type</label>
                <select
                  value={form.rateType}
                  onChange={(e) =>
                    updateField("rateType", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Hourly">Hourly</option>
                  <option value="Annual">Annual</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <Code size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Required Skills
                </h2>
                <p className="text-xs text-slate-500">
                  Enter skills separated by commas or new lines.
                </p>
              </div>
            </div>

            <textarea
              rows="3"
              value={form.requiredSkills}
              onChange={(e) =>
                updateField("requiredSkills", e.target.value)
              }
              placeholder="Java, Spring Boot, Microservices, AWS"
              className={inputClass}
            />
          </section>

          {/* JOB DESCRIPTION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <FileText size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Job Description
                </h2>
                <p className="text-xs text-slate-500">
                  Describe the job and candidate requirements.
                </p>
              </div>
            </div>

            <label className={labelClass}>Job Description *</label>
            <textarea
              rows="7"
              required
              value={form.jobDescription}
              onChange={(e) =>
                updateField("jobDescription", e.target.value)
              }
              placeholder="Enter complete job description..."
              className={inputClass}
            />
          </section>

          {/* PUBLISHING SETTINGS */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <Building2 size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Publishing Settings
                </h2>
                <p className="text-xs text-slate-500">
                  Configure visibility and job status.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Job Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    updateField("status", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Active">Active</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Priority</label>
                <select
                  value={form.priority}
                  onChange={(e) =>
                    updateField("priority", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={form.vendorVisible}
                    onChange={(e) =>
                      updateField("vendorVisible", e.target.checked)
                    }
                    className="h-4 w-4 accent-emerald-600"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    Visible to Vendors
                  </span>
                </label>
              </div>
            </div>
          </section>

          {/* ACTIONS */}
          <div className="flex flex-col-reverse justify-end gap-3 pb-8 sm:flex-row">
            <button
              type="button"
              onClick={resetForm}
              disabled={loading}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
            >
              Reset Form
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Job...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Create Job Requirement
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IndependentJobPosting;

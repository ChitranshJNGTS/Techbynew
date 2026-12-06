
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Upload,
  FileText,
  User,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Send,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5050"
).replace(/\/+$/, "");

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  currentLocation: "",
  visaStatus: "",
  experience: "",
};

export default function ApplyNowButton({
  jobId,
  jobTitle = "this position",
  recruiterEmail,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const fileInputRef = useRef(null);

  const hasRecruiterEmail = Boolean(
    String(recruiterEmail || "").trim()
  );

  // Lock background scrolling while modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape" && !loading) {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, loading]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setError("");

    if (!file) {
      setResume(null);
      return;
    }

    const allowedExtensions = /\.(pdf|doc|docx)$/i;

    if (!allowedExtensions.test(file.name)) {
      setError("Please upload a PDF, DOC, or DOCX file.");
      event.target.value = "";
      setResume(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Resume size must not exceed 5 MB.");
      event.target.value = "";
      setResume(null);
      return;
    }

    setResume(file);
  };

  const closeModal = () => {
    if (loading) return;

    setIsOpen(false);
    setError("");
  };

  const resetForm = () => {
    setForm(initialForm);
    setResume(null);
    setError("");
    setSuccess(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!jobId) {
      setError("Invalid job reference. Please refresh the page.");
      return;
    }

    if (!hasRecruiterEmail) {
      setError(
        "Applications are currently unavailable because the recruiter email is missing."
      );
      return;
    }

    if (!resume) {
      setError("Please upload the candidate's resume.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("jobId", jobId);
      formData.append("fullName", form.fullName.trim());
      formData.append("email", form.email.trim());
      formData.append("phone", form.phone.trim());
      formData.append(
        "currentLocation",
        form.currentLocation.trim()
      );
      formData.append("visaStatus", form.visaStatus);
      formData.append("experience", form.experience.trim());
      formData.append("resume", resume);

      const response = await fetch(
        `${API_BASE_URL}/email-applications/apply`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit application."
        );
      }

      setSuccess(true);
    } catch (err) {
      console.error("Application submission error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const modal = (
    // BACKGROUND OVERLAY
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >
      {/* CENTERED MODAL */}
      <div className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl shadow-black/30 sm:rounded-3xl">

        {/* HEADER */}
        <header className="relative z-20 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#081B17] px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <BriefcaseBusiness size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-lg font-extrabold tracking-tight text-white">
                Tech<span className="text-emerald-400">By</span>
              </p>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Recruitment Application
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            disabled={loading}
            aria-label="Close application"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </header>

        {/* SCROLLABLE MODAL CONTENT */}
        <main className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col overflow-y-auto px-4 py-5 sm:px-6 sm:py-7 lg:px-8">

          {success ? (
            /* SUCCESS SCREEN */
            <div className="my-auto flex flex-1 items-center justify-center py-8">
              <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white p-7 text-center shadow-2xl sm:p-12">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={43} />
                </div>

                <h1 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Application Submitted!
                </h1>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  The candidate's details and resume have been
                  successfully submitted to the recruiter for
                  <strong className="text-slate-800">
                    {" "}{jobTitle}
                  </strong>.
                </p>

                <div className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-left">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      size={20}
                      className="mt-0.5 shrink-0 text-emerald-700"
                    />

                    <div>
                      <p className="text-sm font-bold text-emerald-900">
                        Submission completed
                      </p>

                      <p className="mt-1 text-xs leading-5 text-emerald-800">
                        The recruiter can now review the candidate
                        profile and attached resume.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    resetForm();
                  }}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  <CheckCircle2 size={18} />
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* PAGE INTRO */}
              <div className="mb-6">
          

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    <Sparkles size={13} />
                    Apply Through TechBy
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-400">
                    JOB ID: {String(jobId).slice(-8).toUpperCase()}
                  </span>
                </div>

                <h1
                  id="application-title"
                  className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl"
                >
                  Submit Candidate Application
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  Complete the candidate information below and
                  upload their latest resume.
                </p>
              </div>

              <div className="grid flex-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-7">

                {/* APPLICATION FORM */}
                <form
                  onSubmit={handleSubmit}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                >
                  <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                        <User size={20} />
                      </div>

                      <div>
                        <h2 className="text-base font-extrabold text-slate-900">
                          Candidate Information
                        </h2>

                        <p className="mt-1 text-xs text-slate-400">
                          Enter accurate candidate details
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5 p-5 sm:p-7">

                    {/* JOB TITLE */}
                    <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Applying For
                      </p>

                      <p className="mt-1 break-words text-sm font-extrabold text-slate-900">
                        {jobTitle}
                      </p>
                    </div>

                    {/* NAME AND EMAIL */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-bold text-slate-700">
                          Candidate Full Name *
                        </label>

                        <div className="relative">
                          <User
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="text"
                            name="fullName"
                            value={form.fullName}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            placeholder="Enter full name"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-bold text-slate-700">
                          Email Address *
                        </label>

                        <div className="relative">
                          <Mail
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            maxLength={254}
                            placeholder="candidate@example.com"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                          />
                        </div>
                      </div>
                    </div>

                    {/* PHONE AND LOCATION */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-bold text-slate-700">
                          Contact Number *
                        </label>

                        <div className="relative">
                          <Phone
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            maxLength={25}
                            placeholder="Enter phone number"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-bold text-slate-700">
                          Current Location *
                        </label>

                        <div className="relative">
                          <MapPin
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="text"
                            name="currentLocation"
                            value={form.currentLocation}
                            onChange={handleChange}
                            required
                            maxLength={150}
                            placeholder="City, State, Country"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                          />
                        </div>
                      </div>
                    </div>

                    {/* VISA AND EXPERIENCE */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-bold text-slate-700">
                          Work Authorization / Visa *
                        </label>

                        <div className="relative">
                          <ShieldCheck
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <select
                            name="visaStatus"
                            value={form.visaStatus}
                            onChange={handleChange}
                            required
                            className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                          >
                            <option value="">Select visa status</option>
                            <option value="US Citizen">US Citizen</option>
                            <option value="Green Card">Green Card</option>
                            <option value="H1B">H1B</option>
                            <option value="H4 EAD">H4 EAD</option>
                            <option value="L2 EAD">L2 EAD</option>
                            <option value="OPT">OPT</option>
                            <option value="CPT">CPT</option>
                            <option value="Other">Other</option>
                            <option value="Not Specified">Not Specified</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="mb-2 block text-xs font-bold text-slate-700">
                          Total Experience *
                        </label>

                        <div className="relative">
                          <BriefcaseBusiness
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="text"
                            name="experience"
                            value={form.experience}
                            onChange={handleChange}
                            required
                            maxLength={50}
                            placeholder="e.g. 5 Years"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                          />
                        </div>
                      </div>
                    </div>

                    {/* RESUME UPLOAD */}
                    <div>
                      <label className="mb-2 block text-xs font-bold text-slate-700">
                        Upload Candidate Resume *
                      </label>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-7 text-center transition ${
                          resume
                            ? "border-emerald-400 bg-emerald-50"
                            : "border-slate-200 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50/50"
                        }`}
                      >
                        {resume ? (
                          <>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                              <FileText size={25} />
                            </div>

                            <p className="mt-3 max-w-full break-all text-sm font-bold text-emerald-800">
                              {resume.name}
                            </p>

                            <p className="mt-1 text-xs text-emerald-600">
                              {(resume.size / 1024 / 1024).toFixed(2)} MB
                              {" · "}Click to change file
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                              <Upload size={24} />
                            </div>

                            <p className="mt-3 text-sm font-bold text-slate-800">
                              Click to upload resume
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              PDF, DOC or DOCX · Maximum 5 MB
                            </p>
                          </>
                        )}
                      </button>
                    </div>

                    {/* ERROR MESSAGE */}
                    {error && (
                      <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                        <AlertCircle
                          size={18}
                          className="mt-0.5 shrink-0 text-red-600"
                        />

                        <p className="text-xs font-semibold leading-5 text-red-700">
                          {error}
                        </p>
                      </div>
                    )}

                    {/* SUBMIT BUTTON */}
                    <div className="border-t border-slate-100 pt-5">
                      <button
                        type="submit"
                        disabled={loading || !hasRecruiterEmail}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <LoaderCircle
                              size={19}
                              className="animate-spin"
                            />
                            Submitting Application...
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            Submit Candidate Application
                          </>
                        )}
                      </button>

                      <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">
                        By submitting, you confirm that you are authorized
                        to share the candidate's information and resume.
                      </p>
                    </div>
                  </div>
                </form>

                {/* RIGHT INFORMATION PANEL */}
                <aside className="space-y-5 lg:sticky lg:top-0">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#102820] p-5 text-white sm:p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <BriefcaseBusiness size={24} />
                    </div>

                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400">
                      Job Requirement
                    </p>

                    <h2 className="mt-2 break-words text-xl font-extrabold leading-snug">
                      {jobTitle}
                    </h2>

                    <p className="mt-3 text-xs leading-6 text-slate-400">
                      Your candidate profile will be submitted for this
                      specific job requirement.
                    </p>

                    <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Job Reference
                      </p>

                      <p className="mt-1 break-all text-xs font-bold text-slate-200">
                        {jobId}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Submission Process
                    </h3>

                    <div className="mt-5 space-y-5">
                      {[
                        {
                          number: "01",
                          title: "Enter candidate details",
                          description:
                            "Provide accurate contact and professional information.",
                        },
                        {
                          number: "02",
                          title: "Upload resume",
                          description:
                            "Attach the latest candidate resume in PDF, DOC or DOCX format.",
                        },
                        {
                          number: "03",
                          title: "Submit application",
                          description:
                            "TechBy forwards the application to the job's official recruiter email.",
                        },
                      ].map((step) => (
                        <div key={step.number} className="flex gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xs font-extrabold text-emerald-700">
                            {step.number}
                          </div>

                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {step.title}
                            </p>

                            <p className="mt-1 text-[11px] leading-5 text-slate-500">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <ShieldCheck size={19} />

                      <h3 className="text-sm font-extrabold">
                        Your Submission
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-6 text-emerald-800">
                      Your resume is attached to the application email
                      sent through TechBy. The application form does not
                      create a candidate account.
                    </p>
                  </div>
                </aside>
              </div>
            </>
          )}
        </main>

        {/* FOOTER */}
        <footer className="shrink-0 border-t border-white/10 bg-[#081B17] px-4 py-3 text-center">
          <p className="text-[10px] font-medium text-slate-500">
            © {new Date().getFullYear()} TechBy. Recruitment made simpler.
          </p>
        </footer>
      </div>
    </div>
  );

  return (
    <>
      {/* APPLY NOW BUTTON */}
      <button
        type="button"
        disabled={!hasRecruiterEmail || !jobId}
        onClick={() => {
          resetForm();
          setIsOpen(true);
        }}
        className={`
          group relative inline-flex items-center justify-center
          gap-2 overflow-hidden rounded-xl
          bg-emerald-600 px-6 py-3.5
          text-sm font-extrabold text-white
          shadow-lg shadow-emerald-900/10
          transition-all duration-300
          hover:-translate-y-0.5 hover:bg-emerald-700
          hover:shadow-xl hover:shadow-emerald-900/20
          active:translate-y-0
          disabled:cursor-not-allowed disabled:bg-slate-300
          disabled:text-slate-500 disabled:shadow-none
          ${className}
        `}
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

        <Send size={17} className="relative" />

        <span className="relative">
          {hasRecruiterEmail ? "Apply Now" : "Applications Unavailable"}
        </span>

        <span className="relative text-emerald-100 transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </button>

      {/* RENDER MODAL OUTSIDE PARENT CONTAINERS */}
      {isOpen && createPortal(modal, document.body)}
    </>
  );
}

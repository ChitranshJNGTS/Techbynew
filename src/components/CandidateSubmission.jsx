
import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  ShieldCheck,
  Mail,
  UserRound,
  Building2,
  BriefcaseBusiness,
  Clock,
  FileCheck,
  LockKeyhole,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Trash2,
  Plus,
  X,
  Info,
  KeyRound,
  Send,
  LoaderCircle,
  LogOut,
} from "lucide-react";

import Navbar from "./Navbar";
import AnnouncementBar from "./AnnouncementBar";
import Footer from "./Footer";
import SEO from "./SEO";

// =====================================================
// CONFIGURATION
// =====================================================

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/candidate-submissions`;

const VISA_OPTIONS = [
  "US Citizen",
  "Green Card",
  "H1B",
  "H4 EAD",
  "L2 EAD",
  "OPT",
  "CPT",
  "Other",
];

const AVAILABILITY_OPTIONS = [
  "Immediate",
  "Within 2 Weeks",
  "Within 30 Days",
];

const WORK_MODE_OPTIONS = [
  "Remote",
  "Hybrid",
  "Onsite",
  "Open to All",
];

const EMPTY_FORM = {
  name: "",
  title: "",
  experience: "",
  visa: "",
  location: "",
  availability: "Immediate",
  workMode: "Remote",
  skills: "",
  vendorName: "",
  vendorEmail: "",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 disabled:bg-slate-100 disabled:cursor-not-allowed";

const selectClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 disabled:bg-slate-100";

const formatDate = (date) => {
  if (!date) return "Recently";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Recently";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getErrorMessage = (data, fallback) => {
  return data?.message || data?.error || fallback;
};

// =====================================================
// API HELPER
// =====================================================

const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,

    credentials: "include",

    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.success === false) {
    throw new Error(
      getErrorMessage(data, "Something went wrong. Please try again.")
    );
  }

  return data;
};

// =====================================================
// NORMALIZE BACKEND LISTING
// =====================================================

const normalizeListing = (item) => ({
  id: item._id || item.id,
  name: item.candidateName || item.name || "",
  title: item.jobTitle || item.title || "",
  experience: item.experience ?? 0,
  visa: item.visaStatus || item.visa || "",
  location: item.location || "",
  availability: item.availability || "",
  workMode: item.workMode || "",
  skills: Array.isArray(item.skills)
    ? item.skills.join(", ")
    : item.skills || "",
  vendorName: item.vendorCompanyName || item.vendorName || "",
  vendorEmail: item.vendorEmail || "",
  createdAt: item.createdAt,
  status: item.status || "Active",
  expiresAt: item.expiresAt,
});

// =====================================================
// COMPONENT
// =====================================================

const CandidateSubmission = () => {
  const [activeTab, setActiveTab] = useState("submit");

  const [form, setForm] = useState(EMPTY_FORM);

  // ---------------------------------------------------
  // SUBMISSION SESSION
  // ---------------------------------------------------

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [submissionSessionLoading, setSubmissionSessionLoading] =
    useState(true);

  const [submissionSessionExpiry, setSubmissionSessionExpiry] =
    useState(null);

  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  // ---------------------------------------------------
  // DELETION SESSION
  // ---------------------------------------------------

  const [deleteEmail, setDeleteEmail] = useState("");
  const [deleteOtp, setDeleteOtp] = useState("");

  const [deleteOtpSent, setDeleteOtpSent] = useState(false);
  const [deleteOtpVerified, setDeleteOtpVerified] = useState(false);

  const [deleteSessionExpiry, setDeleteSessionExpiry] =
    useState(null);

  const [deleteStep, setDeleteStep] = useState("email");

  const [sendingDeleteOtp, setSendingDeleteOtp] = useState(false);
  const [verifyingDeleteOtp, setVerifyingDeleteOtp] =
    useState(false);

  const [listingToDelete, setListingToDelete] = useState(null);
  const [deletingListing, setDeletingListing] = useState(false);

  // ---------------------------------------------------
  // LISTINGS
  // ---------------------------------------------------

  const [listings, setListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(false);

  // ---------------------------------------------------
  // FORM DECLARATIONS
  // ---------------------------------------------------

  const [consent, setConsent] = useState(false);
  const [authorization, setAuthorization] = useState(false);
  const [policyAccepted, setPolicyAccepted] = useState(false);

  // ---------------------------------------------------
  // GENERAL UI
  // ---------------------------------------------------

  const [notice, setNotice] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ===================================================
  // NOTICE
  // ===================================================

  const showNotice = (type, message) => {
    setNotice({ type, message });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ===================================================
  // RESTORE SUBMISSION SESSION AFTER PAGE REFRESH
  // ===================================================

  const restoreSubmissionSession = useCallback(async () => {
    setSubmissionSessionLoading(true);

    try {
      const data = await apiRequest("/session");

      const session = data.session || data;

      const email =
        session.email ||
        session.vendorEmail ||
        data.email ||
        "";

      setOtpVerified(true);
      setOtpSent(true);

      setForm((previous) => ({
        ...previous,
        vendorEmail: email || previous.vendorEmail,
      }));

      setSubmissionSessionExpiry(
        session.expiresAt || data.expiresAt || null
      );
    } catch {
      setOtpVerified(false);
      setOtpSent(false);
      setSubmissionSessionExpiry(null);
    } finally {
      setSubmissionSessionLoading(false);
    }
  }, []);

  useEffect(() => {
    restoreSubmissionSession();
  }, [restoreSubmissionSession]);

  // ===================================================
  // FORM FIELD UPDATE
  // ===================================================

  const updateField = (field, value) => {
    if (field === "vendorEmail" && otpVerified) {
      showNotice(
        "error",
        "Your email is already verified for this session. End the session before changing it."
      );
      return;
    }

    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ===================================================
  // SUBMISSION OTP - SEND
  // POST /send-otp
  // ===================================================

  const sendSubmissionOtp = async () => {
    const email = form.vendorEmail.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNotice("error", "Please enter a valid business email.");
      return;
    }

    try {
      setSendingOtp(true);

      await apiRequest("/send-otp", {
        method: "POST",
        body: JSON.stringify({ email }),
      });

      setOtp("");
      setOtpSent(true);
      setOtpVerified(false);

      showNotice(
        "success",
        `Verification OTP sent to ${email}. Please check your inbox.`
      );
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setSendingOtp(false);
    }
  };

  // ===================================================
  // SUBMISSION OTP - VERIFY
  // POST /verify-otp
  // ===================================================

  const verifySubmissionOtp = async () => {
    if (otp.length !== 6) {
      showNotice("error", "Enter the complete 6-digit OTP.");
      return;
    }

    try {
      setVerifyingOtp(true);

      const data = await apiRequest("/verify-otp", {
        method: "POST",
        body: JSON.stringify({
          email: form.vendorEmail.trim().toLowerCase(),
          otp: otp.trim(),
        }),
      });

      setOtpVerified(true);
      setOtpSent(true);

      const session = data.session || data;

      setSubmissionSessionExpiry(
        session.expiresAt || data.expiresAt || null
      );

      showNotice(
        "success",
        "Business email verified. You can now submit multiple candidates during your 30-minute session."
      );
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setVerifyingOtp(false);
    }
  };

  // ===================================================
  // END SUBMISSION SESSION
  // POST /session/end
  // ===================================================

  const endSubmissionSession = async () => {
    try {
      await apiRequest("/session/end", {
        method: "POST",
      });
    } catch {
      // Local state is cleared even if the session already expired.
    }

    setOtp("");
    setOtpSent(false);
    setOtpVerified(false);
    setSubmissionSessionExpiry(null);

    setForm((previous) => ({
      ...previous,
      vendorEmail: "",
    }));

    showNotice("success", "Submission session ended.");
  };

  // ===================================================
  // SUBMIT CANDIDATE
  // POST /create
  // ===================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!otpVerified) {
      showNotice(
        "error",
        "Please verify your business email before submitting."
      );
      return;
    }

    if (!consent || !authorization || !policyAccepted) {
      showNotice("error", "Please accept all required declarations.");
      return;
    }

    if (!form.vendorName.trim()) {
      showNotice("error", "Please enter your company name.");
      return;
    }

    if (!form.experience || Number(form.experience) < 0) {
      showNotice("error", "Please enter valid candidate experience.");
      return;
    }

    const payload = {
      candidateName: form.name.trim(),
      jobTitle: form.title.trim(),
      experience: Number(form.experience),
      visaStatus: form.visa,
      location: form.location.trim(),
      availability: form.availability,
      workMode: form.workMode,

      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),

      vendorCompanyName: form.vendorName.trim(),

      candidateAuthorized: consent,
      vendorDeclarationAccepted: authorization,
      policyAccepted,
    };

    try {
      setSubmitting(true);

      const data = await apiRequest("/create", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setSubmitted(true);

      // Preserve the verified vendor email and session.
      // This allows multiple submissions without another OTP.
      setForm((previous) => ({
        ...EMPTY_FORM,
        vendorEmail: previous.vendorEmail,
        vendorName: previous.vendorName,
      }));

      setConsent(false);
      setAuthorization(false);
      setPolicyAccepted(false);

      showNotice(
        "success",
        data.message || "Candidate submitted successfully."
      );
    } catch (error) {
      showNotice("error", error.message);

      if (
        error.message.toLowerCase().includes("session") ||
        error.message.toLowerCase().includes("expired")
      ) {
        setOtpVerified(false);
        setOtpSent(false);
        setSubmissionSessionExpiry(null);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ===================================================
  // RESET SUBMISSION FORM
  // ===================================================

  const resetSubmission = () => {
    setForm((previous) => ({
      ...EMPTY_FORM,
      vendorEmail: previous.vendorEmail,
      vendorName: previous.vendorName,
    }));

    setConsent(false);
    setAuthorization(false);
    setPolicyAccepted(false);
    setSubmitted(false);
    setNotice(null);
  };

  // ===================================================
  // DELETION OTP - SEND
  // POST /delete/send-otp
  // ===================================================

  const sendDeleteOtp = async () => {
    const email = deleteEmail.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNotice("error", "Enter a valid registered business email.");
      return;
    }

    try {
      setSendingDeleteOtp(true);

      await apiRequest("/delete/send-otp", {
        method: "POST",
        body: JSON.stringify({ email }),
      });

      setDeleteOtp("");
      setDeleteOtpSent(true);
      setDeleteOtpVerified(false);
      setDeleteStep("otp");

      showNotice(
        "success",
        `Deletion verification OTP sent to ${email}.`
      );
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setSendingDeleteOtp(false);
    }
  };

  // ===================================================
  // DELETION OTP - VERIFY
  // POST /delete/verify-otp
  // ===================================================

  const verifyDeleteOtp = async () => {
    if (deleteOtp.length !== 6) {
      showNotice("error", "Enter the complete 6-digit OTP.");
      return;
    }

    try {
      setVerifyingDeleteOtp(true);

      const data = await apiRequest("/delete/verify-otp", {
        method: "POST",
        body: JSON.stringify({
          email: deleteEmail.trim().toLowerCase(),
          otp: deleteOtp.trim(),
        }),
      });

      setDeleteOtpVerified(true);
      setDeleteStep("listings");

      const session = data.session || data;

      setDeleteSessionExpiry(
        session.expiresAt || data.expiresAt || null
      );

      await fetchVendorListings();

      showNotice(
        "success",
        "Email verified. Your candidate listings are now available."
      );
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setVerifyingDeleteOtp(false);
    }
  };

  // ===================================================
  // FETCH VENDOR LISTINGS
  // GET /my-listings
  // ===================================================

  const fetchVendorListings = useCallback(async () => {
    try {
      setLoadingListings(true);

      const data = await apiRequest("/my-listings");

      const records = Array.isArray(data.listings)
        ? data.listings
        : [];

      setListings(records.map(normalizeListing));

      return records;
    } catch (error) {
      setListings([]);
      throw error;
    } finally {
      setLoadingListings(false);
    }
  }, []);

  // ===================================================
  // DELETE CANDIDATE
  // DELETE /:id
  // ===================================================

  const deleteListing = async () => {
    if (!deleteOtpVerified || !listingToDelete) {
      showNotice("error", "Please verify your email first.");
      return;
    }

    try {
      setDeletingListing(true);

      const data = await apiRequest(
        `/${encodeURIComponent(listingToDelete.id)}`,
        {
          method: "DELETE",
        }
      );

      setListings((previous) =>
        previous.filter((item) => item.id !== listingToDelete.id)
      );

      setListingToDelete(null);

      showNotice(
        "success",
        data.message || "Candidate listing deleted successfully."
      );
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setDeletingListing(false);
    }
  };

  // ===================================================
  // END DELETION SESSION
  // POST /delete/session/end
  // ===================================================

  const resetDeleteFlow = async () => {
    try {
      await apiRequest("/delete/session/end", {
        method: "POST",
      });
    } catch {
      // Session may already have expired.
    }

    setDeleteEmail("");
    setDeleteOtp("");
    setDeleteOtpSent(false);
    setDeleteOtpVerified(false);
    setDeleteSessionExpiry(null);
    setDeleteStep("email");
    setListingToDelete(null);
    setListings([]);
  };

  // ===================================================
  // DERIVED DATA
  // ===================================================

  const vendorListings = useMemo(() => {
    return listings;
  }, [listings]);

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <SEO
  title="Candidate Submission | TechBy"
  description="Submit candidate information for relevant recruitment opportunities through TechBy."
  path="/vendor/candidate-submission"
  noIndex={true}
/>
      <AnnouncementBar />

      <main className="mx-auto w-full max-w-7xl px-3 pb-12 pt-5 sm:px-6 lg:px-8">

        {/* HERO */}

        <section className="relative overflow-hidden rounded-2xl bg-slate-950 px-5 py-7 shadow-sm sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold tracking-wide text-emerald-300">
              <ShieldCheck size={13} />
              TECHBY VENDOR PORTAL
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Candidate Submission Portal
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-300 sm:text-sm">
              Share available professionals with recruiters across the
              TechBy network. Verify your business email before submitting
              or deleting candidate listings.
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <LockKeyhole size={14} className="text-emerald-400" />
                Email verification
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-emerald-400" />
                60-day listing validity
              </span>

              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" />
                Vendor responsibility policy
              </span>
            </div>
          </div>
        </section>

        {/* NOTICE */}

        {notice && (
          <div
            className={`mt-4 flex items-start gap-3 rounded-xl border p-4 ${
              notice.type === "error"
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {notice.type === "error" ? (
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
            )}

            <p className="min-w-0 flex-1 text-xs font-semibold leading-5">
              {notice.message}
            </p>

            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 text-current opacity-60 hover:opacity-100"
            >
              <X size={15} />
            </button>
          </div>
        )}

        {/* TABS */}

        <div className="mt-6 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          <button
            type="button"
            onClick={() => {
              setActiveTab("submit");
              setNotice(null);
            }}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold transition sm:flex-none ${
              activeTab === "submit"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Plus size={15} />
            Submit Candidate
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("manage");
              setNotice(null);
            }}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold transition sm:flex-none ${
              activeTab === "manage"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Trash2 size={15} />
            Manage / Delete Listings
          </button>
        </div>

        {/* =================================================
            SUBMISSION TAB
        ================================================= */}

        {activeTab === "submit" && (
          <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
              <h2 className="text-base font-bold text-slate-900">
                Candidate Information
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Enter accurate professional information. Fields marked *
                are required.
              </p>
            </div>

            {/* SESSION STATUS */}

            {otpVerified && (
              <div className="mx-5 mt-5 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:mx-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 text-emerald-700"
                  />

                  <div>
                    <p className="text-xs font-bold text-emerald-900">
                      Verified submission session
                    </p>

                    <p className="mt-1 break-all text-[11px] text-emerald-800">
                      {form.vendorEmail}
                    </p>

                    {submissionSessionExpiry && (
                      <p className="mt-1 text-[10px] text-emerald-700">
                        Session expiry:{" "}
                        {new Date(submissionSessionExpiry).toLocaleString()}
                      </p>
                    )}

                    <p className="mt-1 text-[10px] text-emerald-700">
                      You can submit multiple candidates without another OTP
                      while this session is active.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={endSubmissionSession}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <LogOut size={13} />
                  End Session
                </button>
              </div>
            )}

            {submitted && (
              <div className="m-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 text-emerald-700"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-emerald-900">
                      Candidate submitted successfully
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-emerald-800">
                      Your candidate profile has been saved. You can submit
                      another candidate using your existing verified session.
                    </p>

                    <button
                      type="button"
                      onClick={resetSubmission}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:underline"
                    >
                      <Plus size={14} />
                      Submit another candidate
                    </button>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-6">

              {/* CANDIDATE DETAILS */}

              <div>
                <div className="mb-4 flex items-center gap-2">
                  <UserRound size={17} className="text-emerald-600" />

                  <h3 className="text-sm font-bold text-slate-800">
                    Candidate Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Candidate Full Name *
                    </label>

                    <input
                      required
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="Enter candidate name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Professional Title *
                    </label>

                    <input
                      required
                      value={form.title}
                      onChange={(e) => updateField("title", e.target.value)}
                      placeholder="e.g. Senior React Developer"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Experience (Years) *
                    </label>

                    <input
                      required
                      type="number"
                      min="0"
                      max="50"
                      step="0.5"
                      value={form.experience}
                      onChange={(e) =>
                        updateField("experience", e.target.value)
                      }
                      placeholder="e.g. 6"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Visa Status *
                    </label>

                    <select
                      required
                      value={form.visa}
                      onChange={(e) => updateField("visa", e.target.value)}
                      className={selectClass}
                    >
                      <option value="">Select visa status</option>

                      {VISA_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Current Location *
                    </label>

                    <input
                      required
                      value={form.location}
                      onChange={(e) =>
                        updateField("location", e.target.value)
                      }
                      placeholder="e.g. New Jersey, NJ"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Availability *
                    </label>

                    <select
                      required
                      value={form.availability}
                      onChange={(e) =>
                        updateField("availability", e.target.value)
                      }
                      className={selectClass}
                    >
                      {AVAILABILITY_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Work Mode *
                    </label>

                    <select
                      required
                      value={form.workMode}
                      onChange={(e) =>
                        updateField("workMode", e.target.value)
                      }
                      className={selectClass}
                    >
                      {WORK_MODE_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Key Skills *
                    </label>

                    <input
                      required
                      value={form.skills}
                      onChange={(e) =>
                        updateField("skills", e.target.value)
                      }
                      placeholder="React, JavaScript, Redux"
                      className={inputClass}
                    />

                    <p className="mt-1 text-[10px] text-slate-400">
                      Separate skills using commas.
                    </p>
                  </div>
                </div>
              </div>

              {/* VENDOR DETAILS */}

              <div className="border-t border-slate-100 pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <Building2 size={17} className="text-emerald-600" />

                  <h3 className="text-sm font-bold text-slate-800">
                    Vendor / Company Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Vendor / Company Name *
                    </label>

                    <input
                      required
                      value={form.vendorName}
                      onChange={(e) =>
                        updateField("vendorName", e.target.value)
                      }
                      placeholder="Enter company name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Business Email *
                    </label>

                    <input
                      required
                      type="email"
                      value={form.vendorEmail}
                      disabled={otpVerified || submissionSessionLoading}
                      onChange={(e) =>
                        updateField("vendorEmail", e.target.value)
                      }
                      placeholder="vendor@company.com"
                      className={inputClass}
                    />

                    <p className="mt-1 text-[10px] text-slate-400">
                      This email is linked to your candidate listings.
                    </p>
                  </div>
                </div>
              </div>

              {/* SUBMISSION OTP */}

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Mail size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      Verify Your Business Email
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      One verification gives you a 30-minute session to
                      submit multiple candidate profiles.
                    </p>

                    {submissionSessionLoading ? (
                      <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
                        <LoaderCircle size={15} className="animate-spin" />
                        Checking your existing session...
                      </div>
                    ) : otpVerified ? (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-700">
                        <CheckCircle2 size={15} />
                        Business email verified
                      </div>
                    ) : (
                      <>
                        {!otpSent ? (
                          <button
                            type="button"
                            onClick={sendSubmissionOtp}
                            disabled={
                              !form.vendorEmail.trim() || sendingOtp
                            }
                            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {sendingOtp ? (
                              <LoaderCircle
                                size={14}
                                className="animate-spin"
                              />
                            ) : (
                              <Send size={14} />
                            )}

                            {sendingOtp ? "Sending..." : "Send Verification OTP"}
                          </button>
                        ) : (
                          <div className="mt-3 space-y-3">
                            <div className="flex flex-col gap-2 sm:flex-row">
                              <input
                                value={otp}
                                onChange={(e) =>
                                  setOtp(
                                    e.target.value
                                      .replace(/\D/g, "")
                                      .slice(0, 6)
                                  )
                                }
                                maxLength={6}
                                inputMode="numeric"
                                placeholder="Enter 6-digit OTP"
                                className={`${inputClass} sm:max-w-[220px]`}
                              />

                              <button
                                type="button"
                                onClick={verifySubmissionOtp}
                                disabled={
                                  otp.length !== 6 || verifyingOtp
                                }
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                              >
                                {verifyingOtp ? (
                                  <LoaderCircle
                                    size={14}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <KeyRound size={14} />
                                )}

                                {verifyingOtp ? "Verifying..." : "Verify OTP"}
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={sendSubmissionOtp}
                              disabled={sendingOtp}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline disabled:opacity-50"
                            >
                              <RefreshCw size={12} />
                              Resend OTP
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* POLICIES */}

              <div className="border-t border-slate-100 pt-5">
                <div className="mb-3 flex items-center gap-2">
                  <FileCheck size={17} className="text-emerald-600" />

                  <h3 className="text-sm font-bold text-slate-800">
                    Platform Policies & Declarations
                  </h3>
                </div>

                <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">

                  <div className="flex items-start gap-2">
                    <ShieldCheck
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-700"
                    />

                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        TechBy is a connection platform
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-slate-600">
                        TechBy provides a platform for vendors to share
                        professional listings and for recruiters to discover
                        and contact vendors. TechBy does not independently
                        verify candidate identity, qualifications, visa
                        status or availability.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Info
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-700"
                    />

                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Vendor responsibility
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-slate-600">
                        The submitting vendor is responsible for the accuracy
                        and lawfulness of the information and obtaining
                        necessary candidate authorization.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Clock
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-700"
                    />

                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Listing expiry and removal
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-slate-600">
                        Candidate listings are intended to remain active for
                        up to 60 days. Expired listings may be hidden or
                        deleted under TechBy's retention policy.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3">

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-700">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
                    />

                    <span>
                      I confirm that the candidate has authorized the sharing
                      of their professional information on TechBy, where
                      required.
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-700">
                    <input
                      type="checkbox"
                      checked={authorization}
                      onChange={(e) => setAuthorization(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
                    />

                    <span>
                      I confirm that I am authorized to represent this
                      candidate and that the submitted information is
                      accurate to the best of my knowledge.
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-700">
                    <input
                      type="checkbox"
                      checked={policyAccepted}
                      onChange={(e) => setPolicyAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
                    />

                    <span>
                      I have read and agree to TechBy's platform policies,
                      privacy policy, listing expiry and removal rules.
                    </span>
                  </label>
                </div>
              </div>

              {/* SUBMIT BUTTON */}

              <div className="border-t border-slate-100 pt-5">
                <div className="mb-3 flex items-start gap-2 text-[11px] leading-5 text-slate-500">
                  <LockKeyhole
                    size={14}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />

                  Submission requires an active verified session and
                  acceptance of all required declarations.
                </div>

                <button
                  type="submit"
                  disabled={
                    !otpVerified ||
                    !consent ||
                    !authorization ||
                    !policyAccepted ||
                    submitting
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle size={16} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Candidate Listing
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* =================================================
            MANAGE LISTINGS TAB
        ================================================= */}

        {activeTab === "manage" && (
          <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
              <h2 className="text-base font-bold text-slate-900">
                Manage Your Candidate Listings
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Verify your registered business email to view and delete
                listings submitted through that email.
              </p>
            </div>

            <div className="space-y-5 p-5 sm:p-6">

              {/* EMAIL */}

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                    1
                  </span>

                  <h3 className="text-sm font-bold text-slate-800">
                    Enter Registered Business Email
                  </h3>
                </div>

                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Business Email
                </label>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    value={deleteEmail}
                    disabled={deleteOtpVerified}
                    onChange={(e) => {
                      setDeleteEmail(e.target.value);
                      setDeleteOtp("");
                      setDeleteOtpSent(false);
                      setDeleteOtpVerified(false);
                      setDeleteStep("email");
                    }}
                    placeholder="vendor@company.com"
                    className={`${inputClass} flex-1`}
                  />

                  {!deleteOtpVerified ? (
                    <button
                      type="button"
                      onClick={sendDeleteOtp}
                      disabled={!deleteEmail.trim() || sendingDeleteOtp}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {sendingDeleteOtp ? (
                        <LoaderCircle
                          size={14}
                          className="animate-spin"
                        />
                      ) : (
                        <Mail size={14} />
                      )}

                      {sendingDeleteOtp ? "Sending..." : "Send OTP"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={resetDeleteFlow}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50"
                    >
                      Change Email
                    </button>
                  )}
                </div>
              </div>

              {/* OTP */}

              {deleteOtpSent && !deleteOtpVerified && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                      2
                    </span>

                    <h3 className="text-sm font-bold text-slate-800">
                      Verify Email OTP
                    </h3>
                  </div>

                  <p className="mb-3 text-xs text-slate-600">
                    Enter the verification code sent to {deleteEmail}.
                  </p>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={deleteOtp}
                      onChange={(e) =>
                        setDeleteOtp(
                          e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 6)
                        )
                      }
                      maxLength={6}
                      inputMode="numeric"
                      placeholder="Enter 6-digit OTP"
                      className={`${inputClass} sm:max-w-[220px]`}
                    />

                    <button
                      type="button"
                      onClick={verifyDeleteOtp}
                      disabled={
                        deleteOtp.length !== 6 || verifyingDeleteOtp
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {verifyingDeleteOtp ? (
                        <LoaderCircle
                          size={14}
                          className="animate-spin"
                        />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}

                      {verifyingDeleteOtp ? "Verifying..." : "Verify Email"}
                    </button>
                  </div>
                </div>
              )}

              {/* VERIFIED LISTINGS */}

              {deleteOtpVerified && (
                <div className="space-y-3">

                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          size={17}
                          className="text-emerald-600"
                        />

                        <h3 className="text-sm font-bold text-slate-900">
                          Your Listings
                        </h3>
                      </div>

                      <p className="mt-1 text-xs text-slate-500">
                        Listings linked to {deleteEmail}
                      </p>

                      {deleteSessionExpiry && (
                        <p className="mt-1 text-[10px] text-slate-400">
                          Deletion session expires:{" "}
                          {new Date(deleteSessionExpiry).toLocaleString()}
                        </p>
                      )}
                    </div>

                    <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">
                      {vendorListings.length} Listings
                    </span>
                  </div>

                  {loadingListings ? (
                    <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-12 text-xs text-slate-500">
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                      Loading your listings...
                    </div>
                  ) : vendorListings.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center">
                      <BriefcaseBusiness
                        size={28}
                        className="mx-auto text-slate-300"
                      />

                      <h4 className="mt-3 text-sm font-bold text-slate-800">
                        No listings found
                      </h4>

                      <p className="mt-1 text-xs text-slate-500">
                        No candidate listings are associated with this
                        verified business email.
                      </p>
                    </div>
                  ) : (
                    vendorListings.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <h4 className="break-words text-sm font-bold text-slate-900">
                            {item.name}
                          </h4>

                          <p className="mt-1 text-xs text-slate-500">
                            {item.title} · {item.experience} years
                          </p>

                          <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-slate-500">
                            <span>{item.id}</span>
                            <span>·</span>
                            <span>{item.visa}</span>
                            <span>·</span>
                            <span>Added {formatDate(item.createdAt)}</span>
                          </div>

                          <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                            {item.status}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setListingToDelete(item)}
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3.5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 size={14} />
                          Delete Listing
                        </button>
                      </div>
                    ))
                  )}

                  <button
                    type="button"
                    onClick={fetchVendorListings}
                    disabled={loadingListings}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                  >
                    <RefreshCw size={13} />
                    Refresh Listings
                  </button>
                </div>
              )}

              {/* INFO */}

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-start gap-2.5">
                  <Info
                    size={17}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />

                  <div>
                    <h4 className="text-xs font-bold text-amber-900">
                      Important
                    </h4>

                    <p className="mt-1 text-[11px] leading-5 text-amber-800">
                      Only listings associated with the verified business
                      email can be managed here. If you no longer have access
                      to that email, contact TechBy support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BOTTOM POLICY */}

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={19}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Responsible Candidate Sharing
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Do not submit candidate resumes, personal phone numbers or
                personal email addresses through this form. Share only
                professional information you are authorized to disclose.
                Candidate information may be removed upon a valid request
                or under TechBy's policies.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* DELETE CONFIRMATION MODAL */}

      {listingToDelete && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={20} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Delete Candidate Listing?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              You are about to delete{" "}
              <strong>{listingToDelete.name}</strong> from your listings.
              This action cannot be undone.
            </p>

            <div className="mt-4 rounded-lg bg-slate-50 p-3">
              <p className="text-xs font-bold text-slate-800">
                {listingToDelete.title}
              </p>

              <p className="mt-1 text-[10px] text-slate-500">
                Listing ID: {listingToDelete.id}
              </p>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setListingToDelete(null)}
                disabled={deletingListing}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={deleteListing}
                disabled={deletingListing}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deletingListing ? (
                  <>
                    <LoaderCircle size={14} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={14} />
                    Confirm Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CandidateSubmission;

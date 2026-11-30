
import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Camera,
  Save,
  LockKeyhole,
  Loader2,
  ShieldCheck,
  Building2,
  Phone,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  // Linkedin,
  ArrowUpRight,
  Clock3,
  BadgeCheck,
  Image as ImageIcon,
} from "lucide-react";

import {
  updateProfile,
  sendPasswordResetEmail,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../../../firebase";
import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const RecruiterSettings = ({ onProfileUpdate }) => {
  const [user, setUser] = useState(null);

  // Profile fields
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [photoURL, setPhotoURL] = useState("");

  // Account information
  const [status, setStatus] = useState("active");
  const [lastLoginAt, setLastLoginAt] = useState("");

  // Loading states
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);

  // Feedback
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  // ==========================================
  // FETCH RECRUITER PROFILE
  // ==========================================
  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!isMounted) return;

      if (!currentUser) {
        setUser(null);
        setLoadingProfile(false);
        return;
      }

      try {
        setUser(currentUser);

        const token = await currentUser.getIdToken();

        const response = await axios.get(
          `${API_URL}/recruiters/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!isMounted) return;

        const recruiter = response.data?.recruiter;

        if (!recruiter) {
          throw new Error("Recruiter profile not found.");
        }

        setName(recruiter.name || currentUser.displayName || "");
        setWorkEmail(recruiter.workEmail || "");
        setCompanyName(recruiter.companyName || "");
        setPhone(recruiter.phone || "");
        setJobTitle(recruiter.jobTitle || "");
        setLinkedinUrl(recruiter.linkedinUrl || "");
        setStatus(recruiter.status || "active");
        setLastLoginAt(recruiter.lastLoginAt || "");
        setPhotoURL(currentUser.photoURL || "");
      } catch (error) {
        console.error(
          "Fetch recruiter profile error:",
          error.response?.data || error
        );

        if (isMounted) {
          setMessage({
            type: "error",
            text:
              error.response?.data?.message ||
              error.message ||
              "Unable to load recruiter profile.",
          });
        }
      } finally {
        if (isMounted) {
          setLoadingProfile(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // ==========================================
  // SAVE PROFILE
  // ==========================================
  const handleSave = async (e) => {
    e.preventDefault();

    setMessage({ type: "", text: "" });

    const currentUser = auth.currentUser;

    if (!currentUser) {
      setMessage({
        type: "error",
        text: "Your session has expired. Please log in again.",
      });
      return;
    }

    const updatedName = name.trim();
    const updatedWorkEmail = workEmail.trim().toLowerCase();
    const updatedCompany = companyName.trim();
    const updatedPhone = phone.trim();
    const updatedJobTitle = jobTitle.trim();
    const updatedLinkedin = linkedinUrl.trim();
    const updatedPhotoURL = photoURL.trim();

    if (updatedName.length < 2 || updatedName.length > 100) {
      setMessage({
        type: "error",
        text: "Name must contain between 2 and 100 characters.",
      });
      return;
    }

    if (!updatedCompany || updatedCompany.length > 150) {
      setMessage({
        type: "error",
        text: "Please enter a valid company name.",
      });
      return;
    }

    if (
      updatedWorkEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedWorkEmail)
    ) {
      setMessage({
        type: "error",
        text: "Please enter a valid work email address.",
      });
      return;
    }

    if (
      updatedPhone &&
      !/^[+()\d\s.-]{7,20}$/.test(updatedPhone)
    ) {
      setMessage({
        type: "error",
        text: "Please enter a valid phone number.",
      });
      return;
    }

    if (updatedLinkedin) {
      try {
        const url = new URL(updatedLinkedin);

        if (
          !["linkedin.com", "www.linkedin.com"].includes(
            url.hostname
          )
        ) {
          throw new Error();
        }
      } catch {
        setMessage({
          type: "error",
          text: "Please enter a valid LinkedIn profile URL.",
        });
        return;
      }
    }

    if (updatedPhotoURL) {
      try {
        const url = new URL(updatedPhotoURL);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error();
        }
      } catch {
        setMessage({
          type: "error",
          text: "Please enter a valid profile image URL.",
        });
        return;
      }
    }

    try {
      setSaving(true);

      const token = await currentUser.getIdToken();

      // Update MongoDB recruiter profile
      const response = await axios.patch(
        `${API_URL}/recruiters/profile`,
        {
          name: updatedName,
          workEmail: updatedWorkEmail,
          companyName: updatedCompany,
          phone: updatedPhone,
          jobTitle: updatedJobTitle,
          linkedinUrl: updatedLinkedin,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.data?.success) {
        throw new Error(
          response.data?.message ||
            "Failed to update recruiter profile."
        );
      }

      // Update Firebase display name and photo
      await updateProfile(currentUser, {
        displayName: updatedName,
        photoURL: updatedPhotoURL || null,
      });

      await currentUser.reload();

      const updatedUser = auth.currentUser;

      setUser(updatedUser);
      setName(updatedUser.displayName || updatedName);
      setWorkEmail(
        response.data?.recruiter?.workEmail ?? updatedWorkEmail
      );
      setPhotoURL(updatedUser.photoURL || "");

      // Update parent dashboard
      onProfileUpdate?.({
        name: updatedUser.displayName || updatedName,
        avatar: updatedUser.photoURL || null,
      });

      setMessage({
        type: "success",
        text: "Your recruiter profile has been updated successfully.",
      });
    } catch (error) {
      console.error(
        "Profile update error:",
        error.response?.data || error
      );

      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Unable to update your profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // PASSWORD RESET
  // ==========================================
  const handlePasswordReset = async () => {
    const email = auth.currentUser?.email;

    if (!email) {
      setMessage({
        type: "error",
        text: "No personal email address is linked to this account.",
      });
      return;
    }

    try {
      setSendingReset(true);
      setMessage({ type: "", text: "" });

      await sendPasswordResetEmail(auth, email);

      setMessage({
        type: "success",
        text: `Password reset link sent to ${email}. Please check your inbox.`,
      });
    } catch (error) {
      console.error("Password reset error:", error);

      setMessage({
        type: "error",
        text:
          error.message || "Unable to send password reset email.",
      });
    } finally {
      setSendingReset(false);
    }
  };

  // ==========================================
  // AVATAR
  // ==========================================
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name || "Recruiter"
  )}&background=047857&color=fff&bold=true`;

  const avatar = photoURL || fallbackAvatar;

  // ==========================================
  // SHARED STYLES
  // ==========================================
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const sectionClass =
    "rounded-2xl border border-slate-200/80 bg-white shadow-sm";

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // ==========================================
  // LOADING SCREEN
  // ==========================================
  if (loadingProfile) {
    return (
      <div className="flex min-h-[450px] flex-col items-center justify-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
          <Loader2
            className="animate-spin text-emerald-600"
            size={27}
          />
        </div>

        <div className="text-center">
          <p className="font-semibold text-slate-800">
            Loading account settings
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Please wait while we retrieve your profile.
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // NOT LOGGED IN
  // ==========================================
  if (!user) {
    return (
      <div className="flex min-h-[350px] items-center justify-center p-5">
        <div className="max-w-sm rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <LockKeyhole size={25} />
          </div>

          <h3 className="mt-4 text-lg font-bold text-slate-900">
            Authentication Required
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Please log in to access your recruiter account settings.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">

      {/* ==========================================
          PAGE HEADER
      ========================================== */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Workspace
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Account Settings
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Manage your professional profile, account information,
            and security preferences.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
          <ShieldCheck size={15} />
          Secure Recruiter Account
        </div>
      </div>

      {/* ==========================================
          PROFILE OVERVIEW
      ========================================== */}
      <div className={`${sectionClass} overflow-hidden`}>
        <div className="relative h-36 overflow-hidden bg-gradient-to-r from-emerald-950 via-emerald-800 to-teal-700">
          <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-16 h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-black/10 to-transparent" />

          <div className="absolute bottom-5 left-6 text-white/80 sm:left-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              Recruiter Profile
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:px-8">
          <div className="-mt-12 shrink-0">
            <div className="relative">
              <img
                src={avatar}
                alt="Recruiter profile"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = fallbackAvatar;
                }}
                className="h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-lg"
              />

              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white">
                <CheckCircle2 size={15} />
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 sm:pb-1">
            <h2 className="truncate text-xl font-bold text-slate-900">
              {name || "Recruiter"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {jobTitle || "US IT Recruiter"}
              {companyName ? ` · ${companyName}` : ""}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Mail size={13} />
                {user.email}
              </span>

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                >
                  {/* <Linkedin size={13} /> */}
                  LinkedIn Profile
                  <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>

          <div className="sm:pb-1">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold capitalize ${
                status === "active"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  status === "active"
                    ? "bg-emerald-500"
                    : "bg-red-500"
                }`}
              />
              {status || "Unknown"}
            </span>
          </div>
        </div>
      </div>

      {/* ==========================================
          ALERT MESSAGE
      ========================================== */}
      {message.text && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm ${
            message.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2
              size={19}
              className="mt-0.5 shrink-0"
            />
          ) : (
            <AlertCircle
              size={19}
              className="mt-0.5 shrink-0"
            />
          )}

          <p className="leading-6">{message.text}</p>
        </div>
      )}

      {/* ==========================================
          PERSONAL INFORMATION
      ========================================== */}
      <form onSubmit={handleSave}>
        <div className={`${sectionClass} p-5 sm:p-8`}>
          <div className="mb-7 flex flex-col justify-between gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <User size={21} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Your personal and professional details.
                </p>
              </div>
            </div>

            <span className="w-fit rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
              Profile Details
            </span>
          </div>

          {/* Profile Photo */}
          <div className="mb-8 flex flex-col gap-5 rounded-xl border border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:items-center">
            <div className="relative shrink-0">
              <img
                src={avatar}
                alt="Profile preview"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = fallbackAvatar;
                }}
                className="h-20 w-20 rounded-2xl border border-slate-200 bg-white object-cover"
              />

              <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-white">
                <Camera size={14} />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-slate-800">
                Profile Photo
              </h4>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Add a publicly accessible image URL to personalize
                your recruiter profile.
              </p>

              <div className="relative mt-3 max-w-xl">
                <ImageIcon
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="https://example.com/profile.jpg"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">

            {/* Full Name */}
            <div>
              <label className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <User
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={inputClass}
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>
            </div>

            {/* Personal Email */}
            <div>
              <label className={labelClass}>
                Registered Email
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={user.email || ""}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-500`}
                />

                <BadgeCheck
                  size={16}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-600"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Your registered login email. This cannot be changed here.
              </p>
            </div>

            {/* Work Email */}
            <div>
              <label className={labelClass}>
                Work Email
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@company.com"
                  className={inputClass}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Your official company email address.
              </p>
            </div>

            {/* Company */}
            <div>
              <label className={labelClass}>
                Company Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Building2
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter your company name"
                  className={inputClass}
                  maxLength={150}
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className={labelClass}>
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your contact number"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Job Title */}
            <div>
              <label className={labelClass}>
                Job Title
              </label>

              <div className="relative">
                <BriefcaseBusiness
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. US IT Recruiter"
                  className={inputClass}
                />
              </div>
            </div>

            {/* LinkedIn */}
            <div className="sm:col-span-2">
              <label className={labelClass}>
                LinkedIn Profile
              </label>

              <div className="relative">
                {/* <Linkedin
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                /> */}

                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://www.linkedin.com/in/username"
                  className={inputClass}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Add your professional LinkedIn profile.
              </p>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-9 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400">
              Make sure your information is accurate before saving.
            </p>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {saving ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>

      {/* ==========================================
          ACCOUNT INFORMATION
      ========================================== */}
      <div className={`${sectionClass} p-5 sm:p-8`}>
        <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Account Information
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Overview of your account status and activity.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Account Status */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <ShieldCheck size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  Account Status
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status === "active"
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    }`}
                  />

                  <p className="text-sm font-bold capitalize text-slate-800">
                    {status || "Not available"}
                  </p>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Current account standing
                </p>
              </div>
            </div>
          </div>

          {/* Last Login */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Clock3 size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  Last Login
                </p>

                <p className="mt-2 break-words text-sm font-bold text-slate-800">
                  {formatDate(lastLoginAt)}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  Most recent recorded account activity
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
          ACCOUNT SECURITY
      ========================================== */}
      <div className={`${sectionClass} overflow-hidden`}>
        <div className="p-5 sm:p-8">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <LockKeyhole size={21} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Account Security
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Manage your password and protect your account.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-slate-700 shadow-sm">
                <LockKeyhole size={21} />
              </div>

              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-800">
                  Password Management
                </h4>

                <p className="mt-1 break-all text-xs leading-5 text-slate-500">
                  Request a secure password reset link for your registered
                  email address: {user.email}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <ShieldCheck size={14} />
                  Password reset powered by Firebase Authentication
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePasswordReset}
              disabled={sendingReset}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sendingReset ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}

              {sendingReset ? "Sending Request..." : "Reset Password"}
            </button>
          </div>
        </div>

        <div className="flex items-start gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs leading-5 text-slate-500 sm:px-8">
          <ShieldCheck
            size={15}
            className="mt-0.5 shrink-0 text-emerald-600"
          />
          Your account credentials are protected through Firebase
          Authentication. Never share your password or reset link with anyone.
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col justify-between gap-2 px-1 text-xs text-slate-400 sm:flex-row sm:items-center">
        <p>TechBy Recruiter Workspace</p>
        <p>Manage your professional account securely.</p>
      </div>
    </div>
  );
};

export default RecruiterSettings;


import React, { useState } from "react";
import {
  UserPlus,
  User,
  BriefcaseBusiness,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  Code2,
  FileText,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5050"
).replace(/\/+$/, "");

const API_ROOT = API_BASE_URL.endsWith("/api")
  ? API_BASE_URL
  : `${API_BASE_URL}/api`;

const INITIAL_FORM = {
  candidateName: "",
  jobTitle: "",
  experience: "",
  visaStatus: "",
  location: "",
  availability: "Immediate",
  workMode: "Any",
  skills: "",
  summary: "",
  vendorCompanyName: "TechBy Admin",
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-gray-700";

const AdminCreateCandidate = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("adminToken");

    if (!token) {
      setError("Admin session expired. Please login again.");
      return;
    }

    if (!form.candidateName.trim()) {
      setError("Please enter candidate name.");
      return;
    }

    if (!form.jobTitle.trim()) {
      setError("Please enter job title.");
      return;
    }

    if (
      form.experience === "" ||
      !Number.isFinite(Number(form.experience)) ||
      Number(form.experience) < 0 ||
      Number(form.experience) > 60
    ) {
      setError("Experience must be between 0 and 60 years.");
      return;
    }

    if (!form.visaStatus.trim()) {
      setError("Please select or enter visa status.");
      return;
    }

    if (!form.location.trim()) {
      setError("Please enter candidate location.");
      return;
    }

    if (!form.availability.trim()) {
      setError("Please enter candidate availability.");
      return;
    }

    const skillsArray = form.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    if (skillsArray.length > 40) {
      setError("A maximum of 40 skills is allowed.");
      return;
    }

    const payload = {
      ...form,
      candidateName: form.candidateName.trim(),
      jobTitle: form.jobTitle.trim(),
      experience: Number(form.experience),
      visaStatus: form.visaStatus.trim(),
      location: form.location.trim(),
      availability: form.availability.trim(),
      skills: skillsArray,
      summary: form.summary.trim(),
      vendorCompanyName:
        form.vendorCompanyName.trim() || "TechBy Admin",
    };

    try {
      setLoading(true);

      const response = await fetch(
        `${API_ROOT}/candidate-submissions/admin/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-token": token,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error(
            "Admin authentication failed. Please login again."
          );
        }

        throw new Error(
          data.message || "Unable to create candidate."
        );
      }

      setSuccess(
        data.message || "Candidate created successfully!"
      );

      setForm(INITIAL_FORM);
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <UserPlus size={17} />
              Admin Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Create Candidate
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Add a candidate directly to the TechBy public candidate
              directory.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
            <ShieldCheck size={16} />
            Admin Access
          </div>
        </div>

        {/* Status messages */}
        {success && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0"
            />
            <div>
              <p className="font-semibold">Candidate created</p>
              <p className="mt-1">{success}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle
              size={20}
              className="mt-0.5 shrink-0"
            />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Candidate information */}
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                  <User size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Candidate Information
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Basic details of the candidate.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">

              <div>
                <label className={labelClass}>
                  Candidate Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="candidateName"
                  value={form.candidateName}
                  onChange={handleChange}
                  placeholder="Enter candidate full name"
                  maxLength={120}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Job Title <span className="text-red-500">*</span>
                </label>
                <input
                  name="jobTitle"
                  value={form.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Senior React Developer"
                  maxLength={160}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Experience (Years) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  placeholder="e.g. 7"
                  min="0"
                  max="60"
                  step="0.1"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Visa Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="visaStatus"
                  value={form.visaStatus}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select visa status</option>
                  <option value="US Citizen">US Citizen</option>
                  <option value="Green Card">Green Card</option>
                  <option value="H1B">H1B</option>
                  <option value="H4 EAD">H4 EAD</option>
                  <option value="L2 EAD">L2 EAD</option>
                  <option value="GC EAD">GC EAD</option>
                  <option value="OPT">OPT</option>
                  <option value="CPT">CPT</option>
                  <option value="Other">Other</option>
                  <option value="Not Specified">Not Specified</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. New Jersey, USA"
                    maxLength={160}
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Availability <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Clock
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    name="availability"
                    value={form.availability}
                    onChange={handleChange}
                    placeholder="e.g. Immediate / 2 Weeks"
                    maxLength={80}
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Work Mode</label>
                <select
                  name="workMode"
                  value={form.workMode}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="Any">Any</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>

            </div>
          </section>

          {/* Skills and summary */}
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                  <Code2 size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Skills & Professional Summary
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Add technical skills and candidate details.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div>
                <label className={labelClass}>
                  Technical Skills
                </label>

                <input
                  name="skills"
                  value={form.skills}
                  onChange={handleChange}
                  placeholder="React, JavaScript, Node.js, MongoDB"
                  className={inputClass}
                />

                <p className="mt-2 text-xs text-gray-400">
                  Separate skills using commas. Maximum 40 skills.
                </p>
              </div>

              <div>
                <label className={labelClass}>
                  Professional Summary
                </label>

                <div className="relative">
                  <FileText
                    size={17}
                    className="absolute left-4 top-4 text-gray-400"
                  />
                  <textarea
                    name="summary"
                    value={form.summary}
                    onChange={handleChange}
                    placeholder="Write a brief professional summary..."
                    rows={5}
                    maxLength={2000}
                    className={`${inputClass} resize-y pl-11`}
                  />
                </div>

                <p className="mt-2 text-right text-xs text-gray-400">
                  {form.summary.length}/2000 characters
                </p>
              </div>
            </div>
          </section>

          {/* Listing information */}
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                  <Building2 size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Listing Information
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Admin listing ownership details.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <label className={labelClass}>
                Company / Vendor Name
              </label>

              <input
                name="vendorCompanyName"
                value={form.vendorCompanyName}
                onChange={handleChange}
                placeholder="TechBy Admin"
                maxLength={160}
                className={inputClass}
              />

              <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
                <div className="flex items-start gap-2">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0" />
                  <p>
                    This listing will be created using your authenticated
                    admin account. No candidate OTP or vendor session
                    is required.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <RotateCcw size={17} />
              Reset Form
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Creating Candidate...
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  Create Candidate
                </>
              )}
            </button>
          </div>

        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          TechBy Admin Panel · Candidate Management
        </p>
      </div>
    </div>
  );
};

export default AdminCreateCandidate;

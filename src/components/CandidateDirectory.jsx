
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Search,
  Users,
  X,
  Eye,
  Mail,
  CheckCircle,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Plus,
  UserPlus,
} from "lucide-react";

import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/AnnouncementBar";
import Footer from "../components/Footer";
import SEO from "./SEO";

// ================= API CONFIG =================

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "https://techbybackend.onrender.com/api"
).replace(/\/+$/, "");

const PUBLIC_CANDIDATES_URL =
  `${API_BASE_URL}/candidate-submissions/public`;

// ================= CONSTANTS =================

const VISA_OPTIONS = [
  "All Visa Types",
  "US Citizen",
  "Green Card",
  "GC EAD",
  "H1B",
  "H4 EAD",
  "L2 EAD",
  "OPT",
  "CPT",
  "Other",
];

const AVAILABILITY_OPTIONS = [
  "All Availability",
  "Immediate",
  "1 Week",
  "2 Weeks",
  "1 Month",
];

const EXPERIENCE_OPTIONS = [
  "All Experience",
  "0-2 Years",
  "2-5 Years",
  "5-8 Years",
  "8-12 Years",
  "12+ Years",
];

// ================= HELPERS =================

const normalizeCandidate = (candidate) => ({
  id: candidate._id || candidate.id,
  name: candidate.candidateName || "Candidate",
  title: candidate.jobTitle || "IT Professional",
  experience: Number(candidate.experience || 0),
  visa: candidate.visaStatus || "Not Specified",
  location: candidate.location || "Not Specified",
  availability: candidate.availability || "Not Specified",
  workMode:
    candidate.workMode === "Any"
      ? "Open to All"
      : candidate.workMode || "Not Specified",
  skills: Array.isArray(candidate.skills)
    ? candidate.skills
    : typeof candidate.skills === "string"
      ? candidate.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      : [],
  summary: candidate.summary || "",
  vendorName: candidate.vendorCompanyName || "Verified Vendor",
  vendorEmail: candidate.vendorEmail || "",
  createdAt: candidate.createdAt,
  expiresAt: candidate.expiresAt,
  status: candidate.status || "Active",
});

const formatDate = (date) => {
  if (!date) return "Recently added";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Recently added";
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getDaysRemaining = (expiresAt) => {
  if (!expiresAt) return null;

  const remaining =
    new Date(expiresAt).getTime() - Date.now();

  if (Number.isNaN(remaining)) return null;

  return Math.max(
    0,
    Math.ceil(remaining / (1000 * 60 * 60 * 24))
  );
};

const getExperienceRange = (experience) => {
  if (experience <= 2) return "0-2 Years";
  if (experience <= 5) return "2-5 Years";
  if (experience <= 8) return "5-8 Years";
  if (experience <= 12) return "8-12 Years";
  return "12+ Years";
};

const isCandidateActive = (candidate) => {
  if (candidate.status !== "Active") return false;

  if (!candidate.expiresAt) return true;

  return (
    new Date(candidate.expiresAt).getTime() > Date.now()
  );
};

// ================= MAIN COMPONENT =================

const CandidateDirectory = () => {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVisa, setSelectedVisa] =
    useState("All Visa Types");
  const [selectedAvailability, setSelectedAvailability] =
    useState("All Availability");
  const [selectedExperience, setSelectedExperience] =
    useState("All Experience");
  const [sortBy, setSortBy] = useState("recent");

  const [selectedCandidate, setSelectedCandidate] =
    useState(null);

  // ================= FETCH CANDIDATES =================

  const fetchCandidates = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(PUBLIC_CANDIDATES_URL, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(
          `Unable to load candidates (${response.status}).`
        );
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(
          data.message || "Unable to load candidates."
        );
      }

      const normalizedCandidates = (
        data.candidates || []
      )
        .map(normalizeCandidate)
        .filter(isCandidateActive);

      setCandidates(normalizedCandidates);
    } catch (err) {
      console.error("Candidate directory error:", err);

      setError(
        err.message ||
          "Something went wrong while loading candidates."
      );

      setCandidates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  // ================= FILTER AND SEARCH =================

  const filteredCandidates = useMemo(() => {
    let result = [...candidates];

    if (searchTerm.trim()) {
      const keyword = searchTerm.toLowerCase().trim();

      result = result.filter((candidate) => {
        const searchableText = [
          candidate.name,
          candidate.title,
          candidate.location,
          candidate.visa,
          candidate.vendorName,
          candidate.summary,
          candidate.availability,
          candidate.workMode,
          ...candidate.skills,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(keyword);
      });
    }

    if (selectedVisa !== "All Visa Types") {
      result = result.filter(
        (candidate) => candidate.visa === selectedVisa
      );
    }

    if (selectedAvailability !== "All Availability") {
      result = result.filter(
        (candidate) =>
          candidate.availability === selectedAvailability
      );
    }

    if (selectedExperience !== "All Experience") {
      result = result.filter(
        (candidate) =>
          getExperienceRange(candidate.experience) ===
          selectedExperience
      );
    }

    if (sortBy === "recent") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    } else if (sortBy === "experience-high") {
      result.sort(
        (a, b) => b.experience - a.experience
      );
    } else if (sortBy === "experience-low") {
      result.sort(
        (a, b) => a.experience - b.experience
      );
    }

    return result;
  }, [
    candidates,
    searchTerm,
    selectedVisa,
    selectedAvailability,
    selectedExperience,
    sortBy,
  ]);

  // ================= RESET FILTERS =================

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedVisa("All Visa Types");
    setSelectedAvailability("All Availability");
    setSelectedExperience("All Experience");
    setSortBy("recent");
  };

  const hasActiveFilters =
    searchTerm ||
    selectedVisa !== "All Visa Types" ||
    selectedAvailability !== "All Availability" ||
    selectedExperience !== "All Experience" ||
    sortBy !== "recent";

  // ================= ADD CANDIDATE =================

  const handleAddCandidate = () => {
    navigate("/vendor/candidate-submission");
  };

  // ================= RENDER =================

  return (
    <div className="min-h-screen bg-slate-50">
      <AnnouncementBar />
      <Navbar />
      <SEO
  title="Candidate Directory | TechBy"
  description="Explore professional candidate profiles and recruitment information through TechBy, subject to applicable access and privacy permissions."
  path="/candidates"
  noIndex={true}
/>
      <main
        id="candidate-list"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      >
        {/* PAGE HEADER */}

        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Talent Marketplace
            </p>

            <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
              Available Consultants
            </h2>

            <p className="mt-1.5 text-sm text-slate-500">
              Browse active candidate profiles shared by vendors.
            </p>
          </div>

          <button
            onClick={fetchCandidates}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">

          {/* ================= LEFT FILTER SIDEBAR ================= */}

          <aside className="lg:sticky lg:top-24">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Search
                    size={17}
                    className="text-emerald-600"
                  />

                  <h3 className="text-sm font-bold text-slate-900">
                    Filters
                  </h3>
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* SEARCH FILTER */}

              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Search candidates
                </label>

                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) =>
                      setSearchTerm(e.target.value)
                    }
                    placeholder="Skills, title, location..."
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              {/* VISA FILTER */}

              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Visa Status
                </label>

                <select
                  value={selectedVisa}
                  onChange={(e) =>
                    setSelectedVisa(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
                >
                  {VISA_OPTIONS.map((visa) => (
                    <option key={visa} value={visa}>
                      {visa}
                    </option>
                  ))}
                </select>
              </div>

              {/* AVAILABILITY FILTER */}

              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Availability
                </label>

                <select
                  value={selectedAvailability}
                  onChange={(e) =>
                    setSelectedAvailability(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
                >
                  {AVAILABILITY_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* EXPERIENCE FILTER */}

              <div className="mb-4">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Experience
                </label>

                <select
                  value={selectedExperience}
                  onChange={(e) =>
                    setSelectedExperience(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
                >
                  {EXPERIENCE_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* SORT FILTER */}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Sort by
                </label>

                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
                >
                  <option value="recent">Most Recent</option>

                  <option value="experience-high">
                    Highest Experience
                  </option>

                  <option value="experience-low">
                    Lowest Experience
                  </option>
                </select>
              </div>
            </div>
          </aside>

          {/* ================= RIGHT CANDIDATE SECTION ================= */}

          <section className="min-w-0">

            {/* TOP SEARCH + ADD CANDIDATE BAR */}

            <div className="mb-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">

              {/* SEARCH BAR */}

              <div className="relative w-full flex-1">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  placeholder="Search by name, skills, job title or location..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-xs outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* ADD CANDIDATE BUTTON */}

              <button
                type="button"
                onClick={handleAddCandidate}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Plus size={17} />
                Add Candidate
              </button>
            </div>

            {/* RESULTS HEADER */}

            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs text-slate-600">
                Showing{" "}
                <strong className="text-slate-900">
                  {loading ? "..." : filteredCandidates.length}
                </strong>{" "}
                candidates
              </p>

              <span className="text-[11px] text-slate-400">
                Verified vendor profiles
              </span>
            </div>

            {/* ERROR */}

            {error && !loading && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-800">
                  Unable to load candidates
                </p>

                <p className="mt-1 text-xs text-red-700">
                  {error}
                </p>

                <button
                  onClick={fetchCandidates}
                  className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* LOADING */}

            {loading && (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="mb-3 h-4 w-1/3 rounded bg-slate-200" />
                    <div className="mb-2 h-3 w-2/3 rounded bg-slate-100" />
                    <div className="h-3 w-1/2 rounded bg-slate-100" />
                  </div>
                ))}
              </div>
            )}

            {/* CANDIDATE CARDS */}

            {!loading &&
              !error &&
              filteredCandidates.length > 0 && (
                <div className="space-y-3">
                  {filteredCandidates.map((candidate) => {
                    const daysRemaining =
                      getDaysRemaining(candidate.expiresAt);

                    return (
                      <article
                        key={candidate.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row">

                          {/* CANDIDATE PROFILE */}

                          <div className="flex min-w-0 flex-1 gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                              <UserRound size={22} />
                            </div>

                            <div className="min-w-0 flex-1">

                              {/* NAME */}

                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-base font-bold text-slate-900">
                                  {candidate.name}
                                </h3>

                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                                  <CheckCircle size={11} />
                                  Active
                                </span>
                              </div>

                              <p className="mt-0.5 text-xs font-medium text-slate-600">
                                {candidate.title}
                              </p>

                              {/* INFORMATION GRID */}

                              <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-4">
                                <div>
                                  <p className="text-[10px] text-slate-400">
                                    Experience
                                  </p>

                                  <p className="mt-0.5 text-xs font-semibold text-slate-800">
                                    {candidate.experience} Years
                                  </p>
                                </div>

                                <div>
                                  <p className="text-[10px] text-slate-400">
                                    Location
                                  </p>

                                  <p className="mt-0.5 break-words text-xs font-semibold text-slate-800">
                                    {candidate.location}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-[10px] text-slate-400">
                                    Visa Status
                                  </p>

                                  <p className="mt-0.5 text-xs font-semibold text-slate-800">
                                    {candidate.visa}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-[10px] text-slate-400">
                                    Availability
                                  </p>

                                  <p className="mt-0.5 text-xs font-semibold text-slate-800">
                                    {candidate.availability}
                                  </p>
                                </div>
                              </div>

                              {/* SKILLS */}

                              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                                <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-medium text-slate-600">
                                  {candidate.workMode}
                                </span>

                                {candidate.skills
                                  .slice(0, 5)
                                  .map((skill, index) => (
                                    <span
                                      key={`${skill}-${index}`}
                                      className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-medium text-emerald-700"
                                    >
                                      {skill}
                                    </span>
                                  ))}

                                {candidate.skills.length > 5 && (
                                  <span className="text-[10px] text-slate-500">
                                    +{candidate.skills.length - 5} more
                                  </span>
                                )}
                              </div>

                              {/* VENDOR DETAILS */}

                              <div className="mt-3 border-t border-slate-100 pt-2">
                                <div className="flex flex-wrap items-center justify-between gap-1">
                                  <div>
                                    <p className="text-[10px] text-slate-400">
                                      Shared by
                                    </p>

                                    <p className="mt-0.5 text-xs font-semibold text-slate-700">
                                      {candidate.vendorName}
                                    </p>
                                  </div>

                                  <p className="text-[10px] text-slate-400">
                                    Added {formatDate(candidate.createdAt)}
                                    {daysRemaining !== null &&
                                      ` · ${daysRemaining} days remaining`}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* VIEW DETAILS BUTTON */}

                          <div className="flex shrink-0 items-center sm:pl-2">
                            <button
                              onClick={() =>
                                setSelectedCandidate(candidate)
                              }
                              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-600 sm:w-auto"
                            >
                              <Eye size={14} />
                              View Details
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

            {/* EMPTY STATE */}

            {!loading &&
              !error &&
              filteredCandidates.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
                  <Users
                    size={27}
                    className="mx-auto text-slate-400"
                  />

                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    No Candidates Found
                  </h3>

                  <p className="mt-1.5 text-xs text-slate-500">
                    Try changing your search criteria.
                  </p>

                  <button
                    onClick={resetFilters}
                    className="mt-4 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
          </section>
        </div>

        {/* PRIVACY NOTICE */}

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3.5">
          <ShieldCheck
            size={19}
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <div>
            <h4 className="text-xs font-semibold text-blue-900">
              Candidate Privacy
            </h4>

            <p className="mt-1 text-xs leading-5 text-blue-800">
              Candidate profiles are shared by vendors. Personal
              contact information and resumes are not publicly
              displayed. Please contact the listed vendor for
              further details.
            </p>
          </div>
        </div>
      </main>

      {/* ================= CANDIDATE DETAILS MODAL ================= */}

      {selectedCandidate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}

            <div className="relative bg-gradient-to-r from-slate-950 to-emerald-950 px-6 py-6 sm:px-8">
              <button
                onClick={() => setSelectedCandidate(null)}
                className="absolute right-4 top-4 rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close candidate details"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                  <UserRound size={25} />
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-white sm:text-xl">
                    {selectedCandidate.name}
                  </h2>

                  <p className="mt-1 text-xs text-slate-300">
                    {selectedCandidate.title}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  Active Listing
                </span>

                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white">
                  {selectedCandidate.experience} Years Experience
                </span>
              </div>
            </div>

            {/* MODAL CONTENT */}

            <div className="space-y-5 p-5 sm:p-7">

              {/* CANDIDATE INFORMATION */}

              <section>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Candidate Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-400">
                      Experience
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCandidate.experience} Years
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Visa Status
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCandidate.visa}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCandidate.location}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Availability
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCandidate.availability}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Work Mode
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCandidate.workMode}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Date Added
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {formatDate(selectedCandidate.createdAt)}
                    </p>
                  </div>
                </div>
              </section>

              {/* TECHNICAL SKILLS */}

              <section>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Technical Skills
                </h3>

                {selectedCandidate.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skills.map(
                      (skill, index) => (
                        <span
                          key={`${skill}-${index}`}
                          className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    No skills listed.
                  </p>
                )}
              </section>

              {/* PROFESSIONAL SUMMARY */}

              {selectedCandidate.summary && (
                <section>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Professional Summary
                  </h3>

                  <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
                    {selectedCandidate.summary}
                  </p>
                </section>
              )}

              {/* VENDOR INFORMATION */}

              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    size={18}
                    className="text-emerald-600"
                  />

                  <h3 className="text-sm font-bold text-slate-900">
                    Vendor Information
                  </h3>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  Candidate shared by
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {selectedCandidate.vendorName}
                </p>

                {selectedCandidate.vendorEmail ? (
                  <a
                    href={`mailto:${selectedCandidate.vendorEmail}`}
                    className="mt-3 inline-flex items-center gap-2 break-all text-xs font-semibold text-emerald-700 transition hover:text-emerald-800"
                  >
                    <Mail size={15} />
                    {selectedCandidate.vendorEmail}
                  </a>
                ) : (
                  <p className="mt-3 text-xs text-slate-500">
                    Vendor contact information is unavailable.
                  </p>
                )}
              </section>

              {/* PRIVACY NOTICE */}

              <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-blue-600"
                />

                <p className="text-xs leading-5 text-blue-800">
                  Candidate contact details and resumes are kept
                  private. Please contact the vendor directly for
                  the resume and further coordination.
                </p>
              </div>

              {/* MODAL FOOTER */}

              <div className="flex justify-end border-t border-slate-100 pt-3">
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="rounded-lg border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CandidateDirectory;

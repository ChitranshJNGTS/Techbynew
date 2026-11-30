
import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaSearch,
  FaArrowRight,
  FaCheckCircle,
  FaRocket,
  FaClipboardList,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());

    navigate(`/all-jobs?${params.toString()}`);
  };

  const handlePopularSearch = (value) => {
    setKeyword(value);

    const params = new URLSearchParams();
    params.set("keyword", value);

    if (location.trim()) params.set("location", location.trim());

    navigate(`/all-jobs?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24 lg:py-28">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-y-0 right-0 w-full bg-cover bg-center opacity-30 md:w-[65%]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
      </div>

      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

          {/* LEFT CONTENT */}
          <div className="max-w-4xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300 sm:text-sm">
              <FaRocket className="text-emerald-400" />
              Your next opportunity starts here
              <FaCheckCircle className="text-emerald-400" />
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find Your{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">
                Dream Job
              </span>
              <br />
              Build Your Future.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Discover exciting opportunities, connect with employers, and
              take the next step in your career.
            </p>

            {/* SEARCH BOX */}
            <div className="mt-7 max-w-5xl rounded-2xl border border-white/10 bg-slate-900/80 p-2 shadow-2xl backdrop-blur-xl">

              <div className="flex flex-col md:flex-row md:items-center">

                {/* KEYWORD */}
                <div className="flex-1 px-4 py-3">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-400">
                    Job title or skill
                  </label>

                  <div className="flex items-center gap-3">
                    <FaSearch className="shrink-0 text-emerald-400" />
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                      }}
                      placeholder="Search jobs or keywords"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="hidden h-12 w-px bg-white/10 md:block" />

                {/* LOCATION */}
                <div className="flex-1 px-4 py-3">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-400">
                    Location
                  </label>

                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="shrink-0 text-emerald-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                      }}
                      placeholder="City or Remote"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSearch}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400 md:rounded-2xl"
                >
                  <FaSearch />
                  Search Jobs
                </button>

              </div>
            </div>

            {/* POPULAR SEARCHES */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-slate-400">
                Popular:
              </span>

              {[
                "React Developer",
                "Java Developer",
                "Frontend Developer",
                "Sales Executive",
                "Customer Support",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => handlePopularSearch(item)}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-300 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* TRUST POINTS */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-400 sm:text-sm">
              {["Verified Opportunities", "Fresh Job Updates", "Free to Apply"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <FaCheckCircle className="text-emerald-400" />
                    {item}
                  </div>
                )
              )}
            </div>

          </div>

          {/* RIGHT SIDE - VENDOR TRACKER */}
          <div className="w-full lg:w-64">
            <div className="rounded-2xl border border-emerald-400/20 bg-slate-900/80 p-5 shadow-2xl backdrop-blur-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10">
                <FaClipboardList className="text-xl text-emerald-400" />
              </div>

              <h2 className="text-lg font-bold text-white">
                Vendor Tracker
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Track your candidate submissions and check the latest status updates.
              </p>

              <button
                onClick={() => navigate("/vendor-tracker")}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-400"
              >
                Track Submission
                <FaArrowRight />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
  
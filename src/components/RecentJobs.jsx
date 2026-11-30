import { useEffect, useState } from "react";
import {
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import API from "../Api/JobApi";
import JobBanner from "./JobBanner";
import Ads from "./Ads";

export default function RecentJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecentJobs();
  }, []);

  const getRecentJobs = async () => {
    try {
      const { data } = await API.get("/jobs");

      if (data.success) {
        const sortedJobs = [...(data.jobs || [])]
          .sort(
            (a, b) =>
              new Date(b.createdAt || 0) -
              new Date(a.createdAt || 0)
          )
          .slice(0, 6);

        setJobs(sortedJobs);
      }
    } catch (error) {
      console.log("Recent Jobs Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // EXPERIENCE BADGE
  // ==========================

  const getExperienceBadge = (job) => {
    const experience =
      job.experience?.toLowerCase() || "";

    if (
      experience.includes("fresher") ||
      experience.includes("trainee") ||
      experience.includes("0")
    ) {
      return "FRESHERS";
    }

    return "EXPERIENCED";
  };

  // ==========================
  // DATE
  // ==========================

  const formatDate = (date) => {
    if (!date) return "Recently";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  // ==========================
  // LOADING
  // ==========================

  if (loading) {
    return (
      <section className="bg-slate-50 py-16">

        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          <div className="flex justify-center py-20">

            <div className="w-10 h-10 border-4 border-slate-200 border-t-emerald-600 rounded-full animate-spin" />

          </div>

        </div>

      </section>
    );
  }

  // ==========================
  // NO JOBS
  // ==========================

  if (jobs.length === 0) {
    return (
      <section className="bg-slate-50 py-16">

        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          <div className="bg-white border border-slate-200 rounded-2xl text-center py-16 shadow-sm">

            <h2 className="text-2xl font-bold text-slate-900">
              No Jobs Available
            </h2>

            <p className="text-slate-500 mt-3">
              Check back soon for new opportunities.
            </p>

            <Link
              to="/all-jobs"
              className="inline-flex items-center gap-2 mt-7 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition shadow-sm"
            >
              Browse Jobs
              <FaArrowRight />
            </Link>

          </div>

        </div>

      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-12 sm:py-16">

      {/* ==========================
          ADVERTISEMENT
      ========================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">



      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ==========================
            HEADER
        ========================== */}

        <div className="flex items-center justify-between mb-7">

          <div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Recent Jobs
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Latest job opportunities from verified companies
            </p>

          </div>

          <Link
            to="/all-jobs"
            className="hidden sm:flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition"
          >
            View All
            <FaArrowRight className="text-xs" />
          </Link>

        </div>

        {/* ==========================
            JOB LIST
        ========================== */}

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">

          {jobs.map((job) => (

            <Link
              key={job._id}
              to={`/jobs/${job.slug || job._id}`}
              className="group block border-b last:border-b-0 border-slate-200 px-4 sm:px-6 py-6 sm:py-7 hover:bg-slate-50 transition-colors duration-200"
            >

              <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] lg:grid-cols-[440px_1fr] gap-5 md:gap-8 items-center">

                {/* ==========================
                    LEFT IMAGE
                ========================== */}

                <div className="flex items-center gap-4 min-w-0">

                  {/* JOB BANNER */}

                  <div className="w-32 h-24 sm:w-40 sm:h-28 lg:w-104 lg:h-62 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">

                    <JobBanner job={job} />

                  </div>

                  {/* MOBILE COMPANY */}

                  <div className="md:hidden min-w-0">

                    <h3 className="text-lg font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-600 transition">
                      {job.jobTitle}
                    </h3>

                    <p className="text-emerald-600 text-sm font-medium mt-1 truncate">
                      {job.companyName}
                    </p>

                  </div>

                </div>

                {/* ==========================
                    RIGHT CONTENT
                ========================== */}

                <div className="min-w-0">

                  {/* BADGES */}

                  <div className="flex flex-wrap gap-2 mb-2.5">

                    <span className="bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] sm:text-[11px] px-2.5 py-1 font-bold rounded-md tracking-wide">
                      {getExperienceBadge(job)}
                    </span>

                    {job.employmentType && (
                      <span className="bg-slate-100 border border-slate-200 text-slate-600 text-[10px] sm:text-[11px] px-2.5 py-1 font-bold rounded-md tracking-wide">
                        {job.employmentType.toUpperCase()}
                      </span>
                    )}

                  </div>

                  {/* TITLE */}

                  <h3 className="hidden md:block text-xl lg:text-2xl font-bold text-slate-900 leading-snug group-hover:text-emerald-600 transition">

                    {job.jobTitle}

                  </h3>

                  {/* DESCRIPTION */}

                  <p className="text-slate-600 text-sm sm:text-[15px] leading-6 mt-2 line-clamp-2">

                    {job.jobSummary ||
                      job.description?.replace(/<[^>]*>/g, "") ||
                      "Explore this opportunity and discover more details about the role, requirements and application process."}

                  </p>

                  {/* AUTHOR + DATE */}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 text-xs sm:text-sm">

                    <span className="flex items-center gap-1.5 text-slate-700 font-medium">

                      <FaCheckCircle className="text-emerald-500 text-xs" />

                      {job.recruiterName ||
                        job.postedByName ||
                        "TechBy"}

                    </span>

                    <span className="text-slate-300">
                      |
                    </span>

                    <span className="flex items-center gap-1.5 text-slate-500">

                      <FaClock />

                      {formatDate(job.createdAt)}

                    </span>

                  </div>

                  {/* EXTRA INFORMATION */}

                  <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-xs sm:text-sm text-slate-500">

                    {(job.city || job.state) && (
                      <span className="flex items-center gap-1.5">

                        <FaMapMarkerAlt className="text-slate-400" />

                        {job.city || "Location"}

                        {job.state
                          ? `, ${job.state}`
                          : ""}

                      </span>
                    )}

                    {job.workMode && (
                      <span className="text-emerald-600 font-medium">
                        {job.workMode}
                      </span>
                    )}

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* ==========================
            VIEW ALL
        ========================== */}

        <div className="flex justify-center mt-9">

          <Link
            to="/all-jobs"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3 rounded-xl font-semibold transition shadow-sm"
          >
            Browse All Jobs

            <FaArrowRight className="text-sm" />

          </Link>

        </div>

      </div>

    </section>
  );
} 





// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   BriefcaseBusiness,
//   MapPin,
//   Clock,
//   Building2,
//   CalendarDays,
//   Search,
//   RefreshCw,
//   AlertCircle,
// } from "lucide-react";

// import API from "../Api/JobApi";

// const RecentJobs = () => {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchRecentJobs = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await API.get("/jobs");
//       const data = response.data;

//       const jobList = Array.isArray(data)
//         ? data
//         : data?.jobs ||
//           data?.data?.jobs ||
//           data?.data ||
//           [];

//       const activeJobs = jobList.filter((job) => {
//         const status = String(job.status || "active").toLowerCase();
//         return ["active", "open", "published"].includes(status);
//       });

//       const sortedJobs = [...activeJobs].sort(
//         (a, b) =>
//           new Date(b.createdAt || b.postedAt || 0) -
//           new Date(a.createdAt || a.postedAt || 0)
//       );

//       setJobs(sortedJobs.slice(0, 10));
//     } catch (err) {
//       console.error("Recent jobs error:", err);
//       setError("Unable to load recent jobs. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchRecentJobs();
//   }, []);

//   const getJobId = (job) => String(job._id || job.id || "");

//   const getJobTitle = (job) =>
//     job.jobTitle || job.title || "Untitled Position";

//   const getJobCompany = (job) =>
//     job.clientName ||
//     job.client ||
//     job.companyName ||
//     job.company ||
//     "Company not specified";

//   const getJobLocation = (job) =>
//     job.location || job.city || "Location not specified";

//   const getJobType = (job) =>
//     job.employmentType ||
//     job.employment ||
//     job.jobType ||
//     "Not specified";

//   const getJobMode = (job) =>
//     job.workMode ||
//     job.workType ||
//     job.locationType ||
//     "Not specified";

//   const getJobRate = (job) =>
//     job.rate ||
//     job.payRate ||
//     job.salary ||
//     "";

//   const formatDate = (date) => {
//     if (!date) return "Recently posted";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return "Recently posted";
//     }

//     return parsedDate.toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // Normalize the job fields for VendorJobDetails.
//   const prepareJob = (job) => ({
//     ...job,
//     id: getJobId(job),
//     title: getJobTitle(job),
//     client: getJobCompany(job),
//     location: getJobLocation(job),
//     rate: getJobRate(job),
//     workMode: getJobMode(job),
//     employment: getJobType(job),
//     posted: job.posted || job.createdAt || job.postedAt,
//     workEmail: job.workEmail || job.recruiterWorkEmail || "",
//     recruiterWorkEmail:
//       job.recruiterWorkEmail || job.workEmail || "",
//   });

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* HERO */}
//       <section className="relative overflow-hidden bg-[#073b32] px-5 py-16 text-white sm:py-20">
//         <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
//         <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-300/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl">
//           <div className="max-w-3xl">
//             <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2 text-xs font-semibold text-emerald-200">
//               <BriefcaseBusiness size={15} />
//               TECHBY CAREER OPPORTUNITIES
//             </span>

//             <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
//               Explore Our
//               <span className="block text-emerald-300">
//                 Recent Jobs
//               </span>
//             </h1>

//             <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-50/80 sm:text-lg">
//               Discover the latest job opportunities shared on TechBy.
//               Explore new openings and connect with the right opportunities
//               for your career.
//             </p>

//             <a
//               href="#recent-jobs"
//               className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#073b32] transition hover:bg-emerald-50"
//             >
//               Explore Jobs
//               <ArrowRight size={18} />
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* JOB LIST */}
//       <section
//         id="recent-jobs"
//         className="mx-auto max-w-7xl px-5 py-14 sm:py-16"
//       >
//         <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//           <div>
//             <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
//               Latest Opportunities
//             </p>

//             <h2 className="mt-2 text-3xl font-bold text-slate-900">
//               Recently Posted Jobs
//             </h2>

//             <p className="mt-2 text-sm text-slate-500">
//               Showing the 10 most recently posted active jobs.
//             </p>
//           </div>

//           <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
//             <BriefcaseBusiness size={16} className="text-emerald-700" />
//             {loading ? "Loading..." : `${jobs.length} Recent Jobs`}
//           </div>
//         </div>

//         {loading && (
//           <div className="grid gap-5 md:grid-cols-2">
//             {Array.from({ length: 4 }).map((_, index) => (
//               <div
//                 key={index}
//                 className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
//               >
//                 <div className="h-5 w-2/3 rounded bg-slate-200" />
//                 <div className="mt-4 h-4 w-1/2 rounded bg-slate-100" />
//                 <div className="mt-7 h-4 w-full rounded bg-slate-100" />
//                 <div className="mt-3 h-4 w-3/4 rounded bg-slate-100" />
//               </div>
//             ))}
//           </div>
//         )}

//         {!loading && error && (
//           <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
//             <AlertCircle className="mx-auto text-red-500" size={32} />
//             <p className="mt-3 font-semibold text-red-700">{error}</p>

//             <button
//               onClick={fetchRecentJobs}
//               className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
//             >
//               <RefreshCw size={16} />
//               Try Again
//             </button>
//           </div>
//         )}

//         {!loading && !error && jobs.length === 0 && (
//           <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
//             <Search size={38} className="mx-auto text-slate-300" />
//             <h3 className="mt-4 text-xl font-bold text-slate-800">
//               No Recent Jobs Available
//             </h3>
//             <p className="mt-2 text-sm text-slate-500">
//               Please check back later for new opportunities.
//             </p>
//           </div>
//         )}

//         {!loading && !error && jobs.length > 0 && (
//           <div className="grid gap-5 md:grid-cols-2">
//             {jobs.map((job) => {
//               const normalizedJob = prepareJob(job);
//               const jobId = normalizedJob.id;

//               return (
//                 <article
//                   key={jobId}
//                   className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
//                 >
//                   <div className="flex items-start gap-3">
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//                       <Building2 size={23} />
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <h3 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-emerald-700">
//                         {normalizedJob.title}
//                       </h3>

//                       <p className="mt-1 truncate text-sm font-medium text-slate-500">
//                         {normalizedJob.client}
//                       </p>
//                     </div>

//                     <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
//                       Active
//                     </span>
//                   </div>

//                   <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
//                     <span className="inline-flex items-center gap-2">
//                       <MapPin size={16} className="text-emerald-600" />
//                       {normalizedJob.location}
//                     </span>

//                     <span className="inline-flex items-center gap-2">
//                       <BriefcaseBusiness
//                         size={16}
//                         className="text-emerald-600"
//                       />
//                       {normalizedJob.employment}
//                     </span>

//                     <span className="inline-flex items-center gap-2">
//                       <Clock size={16} className="text-emerald-600" />
//                       {normalizedJob.workMode}
//                     </span>
//                   </div>

//                   {normalizedJob.rate && (
//                     <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3">
//                       <p className="text-xs font-medium text-slate-500">
//                         Pay Rate / Salary
//                       </p>
//                       <p className="mt-1 font-bold text-slate-800">
//                         {normalizedJob.rate}
//                       </p>
//                     </div>
//                   )}

//                   <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 mt-6">
//                     <span className="inline-flex items-center gap-2 text-xs text-slate-400">
//                       <CalendarDays size={14} />
//                       {formatDate(normalizedJob.posted)}
//                     </span>

//                     <Link
//                       to={`/vendor-job/${encodeURIComponent(jobId)}`}
//                       state={{ job: normalizedJob }}
//                       className="inline-flex items-center gap-2 rounded-lg bg-[#08745d] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#065c4b]"
//                     >
//                       View Details
//                       <ArrowRight size={16} />
//                     </Link>
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         )}
//       </section>

//       {/* VENDOR TRACKER CTA */}
//       <section className="px-5 pb-16">
//         <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#073b32] p-7 text-white sm:p-10 lg:p-12">
//           <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
//             <div className="max-w-2xl">
//               <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
//                 <BriefcaseBusiness size={15} />
//                 FOR VENDORS & RECRUITMENT PARTNERS
//               </span>

//               <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
//                 Looking for More Job Opportunities?
//               </h2>

//               <p className="mt-4 leading-7 text-emerald-50/80">
//                 This page displays only the 10 most recent jobs.
//                 To explore additional vendor-visible opportunities,
//                 visit our Vendor Tracker and enter your registered
//                 vendor email address and the TechBy recruiter name.
//               </p>
//             </div>

//             <div>
//               <Link
//                 to="/vendor-tracker"
//                 className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-[#073b32] shadow-lg transition hover:bg-emerald-50 sm:w-auto"
//               >
//                 Open Vendor Tracker
//                 <ArrowRight size={19} />
//               </Link>

//               <p className="mt-3 text-center text-xs text-emerald-100/60">
//                 Access additional vendor-visible jobs
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default RecentJobs;

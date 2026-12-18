// import React, { useEffect, useState } from "react";
// import {
//   Link,
//   useLocation,
//   useNavigate,
//   useParams,
// } from "react-router-dom";

// import {
//   ArrowLeft,
//   Building2,
//   MapPin,
//   BriefcaseBusiness,
//   CalendarDays,
//   DollarSign,
//   Clock,
//   CheckCircle2,
//   Mail,
//   Users,
//   ShieldCheck,
//   FileText,
//   Sparkles,
//   BadgeCheck,
//   CircleDollarSign,
//   CalendarCheck,
//   ChevronRight,
//   LoaderCircle,
//   AlertCircle,
//   RefreshCw,
// } from "lucide-react";

// import Footer from "../../components/Footer";
// import Navbar from "../../components/Navbar";
// import ApplyNowButton from "../../components/ApplyNowButton";
// import SEO from "../../components/SEO";

// // ==========================================
// // HELPERS
// // ==========================================

// const displayValue = (value, fallback = "Not specified") => {
//   if (value === null || value === undefined || value === "") {
//     return fallback;
//   }

//   if (Array.isArray(value)) {
//     return value.length ? value.join(", ") : fallback;
//   }

//   return String(value);
// };

// const getJobId = (job) => {
//   return job?._id || job?.id || "";
// };

// // Supports both:
// // /job-details/67a123456789abcdef123456
// // /job-details/senior-react-developer-67a123456789abcdef123456
// const extractJobId = (value) => {
//   const match = String(value || "").match(/([a-f\d]{24})$/i);
//   return match ? match[1] : "";
// };

// const getJobTitle = (job) => {
//   return job?.jobTitle || job?.title || "Untitled Position";
// };

// const getClientName = (job) => {
//   return job?.clientName || job?.client || job?.vendorName || "";
// };

// const getRecruiterEmail = (job) => {
//   const email =
//     job?.workEmail ||
//     job?.recruiterWorkEmail ||
//     job?.recruiterEmail ||
//     "";

//   return String(email).trim().toLowerCase();
// };

// const getSkills = (job) => {
//   const skills = job?.requiredSkills || job?.skills || [];

//   if (Array.isArray(skills)) {
//     return skills.filter(Boolean);
//   }

//   if (typeof skills === "string") {
//     return skills
//       .split(/[,;\n]/)
//       .map((skill) => skill.trim())
//       .filter(Boolean);
//   }

//   return [];
// };

// const getVisaTypes = (job) => {
//   const value = job?.visaType || job?.visaTypes || [];

//   if (Array.isArray(value)) {
//     return value.filter(Boolean);
//   }

//   if (typeof value === "string") {
//     return value
//       .split(/[,;\n]/)
//       .map((item) => item.trim())
//       .filter(Boolean);
//   }

//   return [];
// };

// const getTaxTerms = (job) => {
//   const value = job?.taxTerm || job?.taxTerms || [];

//   if (Array.isArray(value)) {
//     return value.filter(Boolean);
//   }

//   if (typeof value === "string") {
//     return value
//       .split(/[,;\n]/)
//       .map((item) => item.trim())
//       .filter(Boolean);
//   }

//   return [];
// };

// const formatContent = (value) => {
//   if (Array.isArray(value)) {
//     return value
//       .map((item) => {
//         if (typeof item === "string") return item;
//         return item?.description || item?.title || "";
//       })
//       .filter(Boolean)
//       .join("\n");
//   }

//   return typeof value === "string" ? value : "";
// };

// const getExperience = (job) => {
//   if (
//     job?.experience ||
//     job?.experienceRequired ||
//     job?.experienceLevel
//   ) {
//     return (
//       job.experience ||
//       job.experienceRequired ||
//       job.experienceLevel
//     );
//   }

//   const min = Number(job?.experienceMin || 0);
//   const max = Number(job?.experienceMax || 0);

//   if (min === 0 && max === 0) return "Not specified";
//   if (min === max) return `${min}+ Years`;

//   return `${min} - ${max} Years`;
// };

// const getRate = (job) => {
//   const rate = job?.rate ?? job?.payRate;

//   if (
//     rate === null ||
//     rate === undefined ||
//     String(rate).trim() === "" ||
//     Number(rate) === 0 ||
//     !Number.isFinite(Number(rate))
//   ) {
//     return "Rate not disclosed";
//   }

//   if (job?.rate && Number.isNaN(Number(job.rate))) {
//     return job.rate;
//   }

//   const currency = job?.currency || "USD";
//   const rateType = job?.rateType || "Hourly";

//   return `${currency} ${rate} / ${rateType}`;
// };

// const formatDate = (date) => {
//   if (!date) return "Recently posted";

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) {
//     return "Recently posted";
//   }

//   return parsed.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });
// };

// // ==========================================
// // REUSABLE COMPONENTS
// // ==========================================

// const SectionCard = ({ icon: Icon, title, subtitle, children }) => (
//   <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
//     <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//         <Icon size={19} />
//       </div>

//       <div className="min-w-0">
//         <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
//           {title}
//         </h2>

//         {subtitle && (
//           <p className="mt-1 text-xs leading-5 text-slate-400">
//             {subtitle}
//           </p>
//         )}
//       </div>
//     </div>

//     <div className="p-5 sm:p-6">{children}</div>
//   </section>
// );

// const DetailRow = ({ icon: Icon, label, value, fallback }) => (
//   <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-emerald-100 hover:bg-emerald-50/40">
//     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
//       <Icon size={16} />
//     </div>

//     <div className="min-w-0 flex-1">
//       <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//         {label}
//       </p>

//       <p className="mt-1 break-words text-sm font-bold leading-5 text-slate-800">
//         {displayValue(value, fallback || "Not specified")}
//       </p>
//     </div>
//   </div>
// );

// const TextContent = ({ children }) => {
//   const content = formatContent(children);

//   if (!content.trim()) return null;

//   return (
//     <div className="whitespace-pre-line break-words text-sm font-medium leading-7 text-slate-900">
//       {content}
//     </div>
//   );
// };

// const HighlightCard = ({ icon: Icon, label, value }) => (
//   <div className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
//     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
//       <Icon size={20} />
//     </div>

//     <div className="min-w-0">
//       <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//         {label}
//       </p>

//       <p className="mt-1 break-words text-sm font-bold text-slate-800">
//         {displayValue(value)}
//       </p>
//     </div>
//   </div>
// );

// // ==========================================
// // MAIN PAGE
// // ==========================================

// export default function JobDetails() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { jobId } = useParams();

//   // Extract the real MongoDB ID from the URL.
//   const actualJobId = extractJobId(jobId);

//   // Job passed from the listing page.
//   const passedJob = location.state?.job;

//   const hasMatchingPassedJob =
//     passedJob &&
//     String(getJobId(passedJob)).toLowerCase() ===
//       actualJobId.toLowerCase();

//   const [job, setJob] = useState(
//     hasMatchingPassedJob ? passedJob : null
//   );

//   const [jobLoading, setJobLoading] = useState(true);
//   const [jobError, setJobError] = useState("");

//   // ==========================================
//   // FETCH JOB DETAILS
//   // ==========================================

//   useEffect(() => {
//     let isMounted = true;

//     const fetchJobDetails = async () => {
//       if (!actualJobId) {
//         setJob(null);
//         setJobError("Invalid job URL.");
//         setJobLoading(false);
//         return;
//       }

//       try {
//         setJobLoading(true);
//         setJobError("");

//         const API_BASE_URL = (
//           import.meta.env.VITE_API_URL ||
//           "http://localhost:5050"
//         ).replace(/\/+$/, "");

//         const API_URL = `${API_BASE_URL}/recruiter/jobs/public`;

//         const firstResponse = await fetch(
//           `${API_URL}?page=1&limit=100`
//         );

//         if (!firstResponse.ok) {
//           throw new Error("Unable to connect to the jobs server.");
//         }

//         const firstData = await firstResponse.json();

//         if (!firstData.success) {
//           throw new Error(
//             firstData.message || "Unable to fetch jobs."
//           );
//         }

//         let allJobs = firstData.jobs || [];

//         const findMatchingJob = (jobs) => {
//           return jobs.find(
//             (item) =>
//               String(item._id || item.id).toLowerCase() ===
//               actualJobId.toLowerCase()
//           );
//         };

//         let foundJob = findMatchingJob(allJobs);

//         const totalPages = Math.max(
//           1,
//           Number(firstData.pagination?.pages) || 1
//         );

//         // Fetch remaining pages if the job is not on page one.
//         if (!foundJob && totalPages > 1) {
//           for (let page = 2; page <= totalPages; page++) {
//             if (!isMounted) return;

//             const response = await fetch(
//               `${API_URL}?page=${page}&limit=100`
//             );

//             if (!response.ok) {
//               throw new Error("Unable to fetch remaining jobs.");
//             }

//             const data = await response.json();

//             if (!data.success) {
//               throw new Error(
//                 data.message || "Unable to fetch remaining jobs."
//               );
//             }

//             const pageJobs = data.jobs || [];

//             allJobs = [...allJobs, ...pageJobs];

//             foundJob = findMatchingJob(allJobs);

//             if (foundJob) break;
//           }
//         }

//         if (!foundJob) {
//           throw new Error(
//             "This job may have been removed, closed, hidden, or is no longer available."
//           );
//         }

//         if (isMounted) {
//           setJob(foundJob);
//           setJobError("");
//         }
//       } catch (error) {
//         console.error("Job details error:", error);

//         if (isMounted) {
//           // Preserve a valid job passed from the listing page.
//           if (hasMatchingPassedJob) {
//             setJob(passedJob);
//             setJobError("");
//           } else {
//             setJob(null);
//             setJobError(
//               error.message || "Unable to load job details."
//             );
//           }
//         }
//       } finally {
//         if (isMounted) {
//           setJobLoading(false);
//         }
//       }
//     };

//     fetchJobDetails();

//     return () => {
//       isMounted = false;
//     };
//   }, [actualJobId]);

//   // ==========================================
//   // LOADING SCREEN
//   // ==========================================

//   if (jobLoading && !job) {
//     return (
//       <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
//         <Navbar />

//         <main className="flex flex-1 items-center justify-center px-5 py-20">
//           <div className="text-center">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
//               <LoaderCircle
//                 size={32}
//                 className="animate-spin text-emerald-600"
//               />
//             </div>

//             <h1 className="mt-5 text-xl font-extrabold text-slate-900">
//               Loading Job Details
//             </h1>

//             <p className="mt-2 text-sm text-slate-500">
//               Please wait while we retrieve the job information.
//             </p>
//           </div>
//         </main>

//         <Footer />
//       </div>
//     );
//   }

//   // ==========================================
//   // JOB NOT FOUND / ERROR
//   // ==========================================

//   if (
//     !job ||
//     String(getJobId(job)).toLowerCase() !==
//       actualJobId.toLowerCase()
//   ) {
//     return (
//       <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
//         <Navbar />

//         <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-16 text-center">
//           <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100">
//             {jobError ? (
//               <AlertCircle
//                 size={38}
//                 className="text-slate-400"
//               />
//             ) : (
//               <BriefcaseBusiness
//                 size={38}
//                 className="text-slate-400"
//               />
//             )}
//           </div>

//           <h1 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
//             Job Details Unavailable
//           </h1>

//           <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
//             {jobError ||
//               "This job could not be found. It may have been removed or is no longer available."}
//           </p>

//           <div className="mt-7 flex flex-wrap justify-center gap-3">
//             <button
//               onClick={() => navigate("/all-jobs")}
//               className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
//             >
//               <ArrowLeft size={17} />
//               Back to Jobs
//             </button>

//             <button
//               onClick={() => window.location.reload()}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
//             >
//               <RefreshCw size={16} />
//               Try Again
//             </button>
//           </div>
//         </main>

//         <Footer />
//       </div>
//     );
//   }

//   // ==========================================
//   // NORMALIZED JOB DATA
//   // ==========================================

//   const currentJobId = getJobId(job);

//   const title = getJobTitle(job);
//   const client = getClientName(job);
//   const recruiterEmail = getRecruiterEmail(job);
//   const skills = getSkills(job);
//   const visaTypes = getVisaTypes(job);
//   const taxTerms = getTaxTerms(job);
//   const rate = getRate(job);

//   const description =
//     job.jobDescription ||
//     job.description ||
//     "No job description has been provided.";

//   const experience = getExperience(job);

//   const openings = job.openings || job.vacancies || 1;

//   const responsibilities = job.responsibilities;

//   const requirements =
//     job.requirements || job.requiredQualifications;

//   const qualifications = job.qualifications;
//   const benefits = job.benefits;

//   const employment =
//     job.employmentType ||
//     job.employment ||
//     job.jobType;

//   const postedDate = formatDate(
//     job.postedAt || job.createdAt || job.posted
//   );

//   // ==========================================
//   // RENDER
//   // ==========================================

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-[#f5f7fb] text-slate-800">
//       <Navbar />
//       <SEO
//   title={
//     job?.jobTitle
//       ? `${job.jobTitle} | TechBy Jobs`
//       : "Job Details | TechBy"
//   }
//   description={
//     job?.description
//       ? job.description.replace(/<[^>]*>/g, "").slice(0, 155)
//       : "Explore job details, requirements, location and application information on TechBy."
//   }
//   path={`/job-details/${jobId}`}
// />

//       {/* BREADCRUMB */}

//       <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:mt-24 lg:px-8">
//         <nav
//           aria-label="Breadcrumb"
//           className="flex flex-wrap items-center gap-2 text-xs sm:text-sm"
//         >
//           <Link
//             to="/"
//             className="font-medium text-slate-800 transition hover:text-emerald-600"
//           >
//             Home
//           </Link>

//           <ChevronRight size={15} className="text-slate-600" />

//           <Link
//             to="/all-jobs"
//             className="font-medium text-slate-800 transition hover:text-emerald-600"
//           >
//             Active Hiring
//           </Link>

//           <ChevronRight size={15} className="text-slate-600" />

//           <span className="max-w-[220px] truncate font-semibold text-emerald-900 sm:max-w-md">
//             {title}
//           </span>
//         </nav>
//       </div>

//       {/* HERO SECTION */}

//       <section className="relative mt-[20px] overflow-hidden px-3 sm:mt-[20px] sm:px-5 lg:px-6">
//         <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

//         <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

//         <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
//           <div
//             className="h-full w-full"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
//               backgroundSize: "38px 38px",
//             }}
//           />
//         </div>

//         <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[8px] bg-[#081B17] shadow-2xl sm:rounded-[36px] lg:rounded-[48px]">
//           <div className="relative px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
//             <div className="mt-0 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_290px]">
//               {/* JOB TITLE */}

//               <div className="min-w-0">
//                 <div className="mb-5 flex flex-wrap items-center gap-2">
//                   <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
//                     <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
//                     Actively Hiring
//                   </span>

//                   <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
//                     JOB ID: {String(currentJobId).slice(-8).toUpperCase()}
//                   </span>
//                 </div>

//                 <h1 className="max-w-4xl break-words text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
//                   {title}
//                 </h1>

//                 <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
//                   <span className="flex min-w-0 items-center gap-2">
//                     <Building2
//                       size={17}
//                       className="shrink-0 text-emerald-400"
//                     />
//                     <span className="break-words">
//                       {displayValue(client)}
//                     </span>
//                   </span>

//                   <span className="flex min-w-0 items-center gap-2">
//                     <MapPin
//                       size={17}
//                       className="shrink-0 text-emerald-400"
//                     />
//                     <span className="break-words">
//                       {displayValue(job.location)}
//                     </span>
//                   </span>

//                   <span className="flex min-w-0 items-center gap-2">
//                     <BriefcaseBusiness
//                       size={17}
//                       className="shrink-0 text-emerald-400"
//                     />
//                     <span className="break-words">
//                       {displayValue(job.workMode)}
//                     </span>
//                   </span>

//                   {visaTypes.length > 0 && (
//                     <span className="flex min-w-0 items-center gap-2">
//                       <ShieldCheck
//                         size={17}
//                         className="shrink-0 text-emerald-400"
//                       />
//                       <span className="break-words">
//                         Visa: {visaTypes.join(", ")}
//                       </span>
//                     </span>
//                   )}

//                   {taxTerms.length > 0 && (
//                     <span className="flex min-w-0 items-center gap-2">
//                       <FileText
//                         size={17}
//                         className="shrink-0 text-emerald-400"
//                       />
//                       <span className="break-words">
//                         Tax Term: {taxTerms.join(", ")}
//                       </span>
//                     </span>
//                   )}
//                 </div>

//                 <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
//                   <BadgeCheck
//                     size={16}
//                     className="text-emerald-400"
//                   />
//                   <span>
//                     Recruitment opportunity powered by TechBy
//                   </span>
//                 </div>
//               </div>

//               {/* RATE AND CONTACT */}

//               <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur-md sm:p-6">
//                 <div className="flex items-center gap-2 text-slate-400">
//                   <CircleDollarSign
//                     size={17}
//                     className="text-emerald-400"
//                   />

//                   <p className="text-[11px] font-bold uppercase tracking-[0.15em]">
//                     Pay Rate
//                   </p>
//                 </div>

//                 <p className="mt-3 break-words text-2xl font-extrabold text-emerald-400 sm:text-3xl">
//                   {displayValue(rate, "Contact Recruiter")}
//                 </p>

//                 <p className="mt-2 text-xs leading-5 text-slate-400">
//                   Compensation details for this position.
//                 </p>

//                 <ApplyNowButton
//                   jobId={currentJobId}
//                   jobTitle={title}
//                   recruiterEmail={recruiterEmail}
//                   className="mt-5 w-full"
//                 />

//                 <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">
//                   Candidate submissions go directly to the recruiter.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* MAIN CONTENT */}

//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
//         {/* JOB HIGHLIGHTS */}

//         <section className="mb-8">
//           <div className="mb-4">
//             <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600">
//               Position Overview
//             </p>

//             <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
//               Job Highlights
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
//             <HighlightCard
//               icon={MapPin}
//               label="Location"
//               value={job.location}
//             />

//             <HighlightCard
//               icon={BriefcaseBusiness}
//               label="Work Mode"
//               value={job.workMode}
//             />

//             <HighlightCard
//               icon={Clock}
//               label="Experience"
//               value={experience}
//             />

//             <HighlightCard
//               icon={CalendarDays}
//               label="Posted On"
//               value={postedDate}
//             />
//           </div>
//         </section>

//         {/* MAIN GRID */}

//         <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
//           {/* LEFT COLUMN */}

//           <div className="min-w-0 space-y-6">
//             <SectionCard
//               icon={FileText}
//               title="Job Description"
//               subtitle="Overview of the position and its responsibilities"
//             >
//               <TextContent>{description}</TextContent>
//             </SectionCard>

//             {responsibilities && (
//               <SectionCard
//                 icon={CheckCircle2}
//                 title="Responsibilities"
//                 subtitle="Key duties associated with this position"
//               >
//                 <TextContent>{responsibilities}</TextContent>
//               </SectionCard>
//             )}

//             {requirements && (
//               <SectionCard
//                 icon={FileText}
//                 title="Requirements"
//                 subtitle="What candidates should bring to this role"
//               >
//                 <TextContent>{requirements}</TextContent>
//               </SectionCard>
//             )}

//             {qualifications && (
//               <SectionCard
//                 icon={BadgeCheck}
//                 title="Qualifications"
//                 subtitle="Required qualifications for this position"
//               >
//                 <TextContent>{qualifications}</TextContent>
//               </SectionCard>
//             )}

//             {benefits && (
//               <SectionCard
//                 icon={Sparkles}
//                 title="Benefits"
//                 subtitle="Benefits associated with this opportunity"
//               >
//                 <TextContent>{benefits}</TextContent>
//               </SectionCard>
//             )}

//             {skills.length > 0 && (
//               <SectionCard
//                 icon={Sparkles}
//                 title="Required Skills"
//                 subtitle={`${skills.length} skill${skills.length === 1 ? "" : "s"} listed for this position`}
//               >
//                 <div className="flex flex-wrap gap-2">
//                   {skills.map((skill, index) => (
//                     <span
//                       key={`${skill}-${index}`}
//                       className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100"
//                     >
//                       <CheckCircle2 size={13} />
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </SectionCard>
//             )}

//             {/* CANDIDATE SUBMISSION CTA */}

//             <div className="overflow-hidden rounded-2xl bg-slate-950 p-5 text-white shadow-lg sm:p-7">
//               <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//                 <div className="min-w-0">
//                   <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
//                     <Users size={13} />
//                     Vendor Opportunity
//                   </div>

//                   <h2 className="text-xl font-extrabold sm:text-2xl">
//                     Have a suitable candidate?
//                   </h2>

//                   <p className="mt-2 max-w-lg text-xs leading-6 text-slate-400 sm:text-sm">
//                     Send the candidate's resume and profile details directly
//                     to the recruiter handling this requirement.
//                   </p>
//                 </div>

//                 <ApplyNowButton
//                   jobId={currentJobId}
//                   jobTitle={title}
//                   recruiterEmail={recruiterEmail}
//                   className="mt-5 w-full"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* RIGHT SIDEBAR */}

//           <aside className="min-w-0 space-y-6 lg:sticky lg:top-24">
//             {/* JOB OVERVIEW */}

//             <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//               <div className="border-b border-slate-100 p-5">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//                     <BriefcaseBusiness size={19} />
//                   </div>

//                   <div>
//                     <h2 className="text-base font-extrabold text-slate-900">
//                       Job Overview
//                     </h2>

//                     <p className="mt-0.5 text-[11px] text-slate-400">
//                       Requirement information
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3 p-4 sm:p-5">
//                 <DetailRow
//                   icon={DollarSign}
//                   label="Pay Rate"
//                   value={rate}
//                 />

//                 <DetailRow
//                   icon={Building2}
//                   label="Client"
//                   value={client}
//                 />

//                 <DetailRow
//                   icon={MapPin}
//                   label="Location"
//                   value={job.location}
//                 />

//                 <DetailRow
//                   icon={BriefcaseBusiness}
//                   label="Work Mode"
//                   value={job.workMode}
//                 />

//                 <DetailRow
//                   icon={ShieldCheck}
//                   label="Employment Type"
//                   value={employment}
//                 />

//                 <DetailRow
//                   icon={ShieldCheck}
//                   label="Accepted Visa Types"
//                   value={visaTypes}
//                   fallback="Not specified"
//                 />

//                 <DetailRow
//                   icon={FileText}
//                   label="Tax Terms"
//                   value={taxTerms}
//                   fallback="Not specified"
//                 />

//                 <DetailRow
//                   icon={Clock}
//                   label="Experience"
//                   value={experience}
//                 />

//                 <DetailRow
//                   icon={Users}
//                   label="Openings"
//                   value={openings}
//                 />

//                 <DetailRow
//                   icon={CalendarCheck}
//                   label="Posted Date"
//                   value={postedDate}
//                 />

//                 <DetailRow
//                   icon={Mail}
//                   label="Recruiter Work Email"
//                   value={recruiterEmail}
//                   fallback="Recruiter email unavailable"
//                 />
//               </div>
//             </div>

//             {/* RECRUITER EMAIL CARD */}

//             <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
//               <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-200/40 blur-3xl" />

//               <div className="relative">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
//                   <Mail size={21} />
//                 </div>

//                 <h3 className="mt-4 text-base font-extrabold text-slate-900">
//                   Submit Candidate to Recruiter
//                 </h3>

//                 <p className="mt-2 text-xs leading-6 text-slate-600">
//                   Send candidate resumes and profile details directly to the
//                   recruiter handling this requirement.
//                 </p>

//                 {recruiterEmail ? (
//                   <>
//                     <a
//                       href={`mailto:${recruiterEmail}`}
//                       className="mt-4 block break-all text-sm font-bold text-emerald-700 transition hover:text-emerald-900"
//                     >
//                       {recruiterEmail}
//                     </a>

//                     <ApplyNowButton
//                       jobId={currentJobId}
//                       jobTitle={title}
//                       recruiterEmail={recruiterEmail}
//                       className="mt-4 w-full"
//                     />

//                     <p className="mt-3 text-[10px] leading-5 text-slate-500">
//                       Please attach the candidate's resume before sending
//                       the email.
//                     </p>
//                   </>
//                 ) : (
//                   <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
//                     <p className="text-xs font-semibold leading-5 text-amber-800">
//                       The recruiter's official work email has not been
//                       provided for this requirement.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* TRUST CARD */}

//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
//                   <ShieldCheck size={20} />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-extrabold text-slate-900">
//                     Vendor-Friendly Platform
//                   </h3>

//                   <p className="mt-0.5 text-[10px] text-slate-400">
//                     Powered by TechBy
//                   </p>
//                 </div>
//               </div>

//               <p className="mt-3 text-xs leading-6 text-slate-500">
//                 TechBy helps recruitment professionals coordinate
//                 requirements, candidate submissions and recruitment
//                 opportunities.
//               </p>
//             </div>
//           </aside>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }








import React, { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Building2,
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  DollarSign,
  Clock,
  CheckCircle2,
  Mail,
  Users,
  ShieldCheck,
  FileText,
  Sparkles,
  BadgeCheck,
  CircleDollarSign,
  CalendarCheck,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ApplyNowButton from "../../components/ApplyNowButton";
import SEO from "../../components/SEO";
import Ads from "../../components/Ads";

// ==========================================
// HELPERS
// ==========================================

const displayValue = (value, fallback = "Not specified") => {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }

  if (Array.isArray(value)) {
    return value.length ? value.join(", ") : fallback;
  }

  return String(value);
};

const getJobId = (job) => {
  return job?._id || job?.id || "";
};

// Supports both:
// /job-details/67a123456789abcdef123456
// /job-details/senior-react-developer-67a123456789abcdef123456
const extractJobId = (value) => {
  const match = String(value || "").match(/([a-f\d]{24})$/i);
  return match ? match[1] : "";
};

const getJobTitle = (job) => {
  return job?.jobTitle || job?.title || "Untitled Position";
};

const getClientName = (job) => {
  return job?.clientName || job?.client || job?.vendorName || "";
};

const getRecruiterEmail = (job) => {
  const email =
    job?.workEmail ||
    job?.recruiterWorkEmail ||
    job?.recruiterEmail ||
    "";

  return String(email).trim().toLowerCase();
};

const getSkills = (job) => {
  const skills = job?.requiredSkills || job?.skills || [];

  if (Array.isArray(skills)) {
    return skills.filter(Boolean);
  }

  if (typeof skills === "string") {
    return skills
      .split(/[,;\n]/)
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return [];
};

const getVisaTypes = (job) => {
  const value = job?.visaType || job?.visaTypes || [];

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/[,;\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const getTaxTerms = (job) => {
  const value = job?.taxTerm || job?.taxTerms || [];

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/[,;\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const formatContent = (value) => {
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") return item;
        return item?.description || item?.title || "";
      })
      .filter(Boolean)
      .join("\n");
  }

  return typeof value === "string" ? value : "";
};

const getExperience = (job) => {
  if (
    job?.experience ||
    job?.experienceRequired ||
    job?.experienceLevel
  ) {
    return (
      job.experience ||
      job.experienceRequired ||
      job.experienceLevel
    );
  }

  const min = Number(job?.experienceMin || 0);
  const max = Number(job?.experienceMax || 0);

  if (min === 0 && max === 0) return "Not specified";
  if (min === max) return `${min}+ Years`;

  return `${min} - ${max} Years`;
};

const getRate = (job) => {
  const rate = job?.rate ?? job?.payRate;

  if (
    rate === null ||
    rate === undefined ||
    String(rate).trim() === "" ||
    Number(rate) === 0 ||
    !Number.isFinite(Number(rate))
  ) {
    return "Rate not disclosed";
  }

  if (job?.rate && Number.isNaN(Number(job.rate))) {
    return job.rate;
  }

  const currency = job?.currency || "USD";
  const rateType = job?.rateType || "Hourly";

  return `${currency} ${rate} / ${rateType}`;
};

const formatDate = (date) => {
  if (!date) return "Recently posted";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Recently posted";
  }

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

const SectionCard = ({ icon: Icon, title, subtitle, children }) => (
  <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
    <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-xs leading-5 text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
    </div>

    <div className="p-5 sm:p-6">{children}</div>
  </section>
);

const DetailRow = ({ icon: Icon, label, value, fallback }) => (
  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-emerald-100 hover:bg-emerald-50/40">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
      <Icon size={16} />
    </div>

    <div className="min-w-0 flex-1">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-bold leading-5 text-slate-800">
        {displayValue(value, fallback || "Not specified")}
      </p>
    </div>
  </div>
);

const TextContent = ({ children }) => {
  const content = formatContent(children);

  if (!content.trim()) return null;

  return (
    <div className="whitespace-pre-line break-words text-sm font-medium leading-7 text-slate-900">
      {content}
    </div>
  );
};

const HighlightCard = ({ icon: Icon, label, value }) => (
  <div className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
      <Icon size={20} />
    </div>

    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-bold text-slate-800">
        {displayValue(value)}
      </p>
    </div>
  </div>
);

// ==========================================
// MAIN PAGE
// ==========================================

export default function JobDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { jobId } = useParams();

  // Extract the real MongoDB ID from the URL.
  const actualJobId = extractJobId(jobId);

  // Job passed from the listing page.
  const passedJob = location.state?.job;

  const hasMatchingPassedJob =
    passedJob &&
    String(getJobId(passedJob)).toLowerCase() ===
      actualJobId.toLowerCase();

  const [job, setJob] = useState(
    hasMatchingPassedJob ? passedJob : null
  );

  const [jobLoading, setJobLoading] = useState(true);
  const [jobError, setJobError] = useState("");

  // ==========================================
  // FETCH JOB DETAILS
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const fetchJobDetails = async () => {
      if (!actualJobId) {
        setJob(null);
        setJobError("Invalid job URL.");
        setJobLoading(false);
        return;
      }

      try {
        setJobLoading(true);
        setJobError("");

        const API_BASE_URL = (
          import.meta.env.VITE_API_URL ||
          "http://localhost:5050"
        ).replace(/\/+$/, "");

        const API_URL = `${API_BASE_URL}/recruiter/jobs/public`;

        const firstResponse = await fetch(
          `${API_URL}?page=1&limit=100`
        );

        if (!firstResponse.ok) {
          throw new Error("Unable to connect to the jobs server.");
        }

        const firstData = await firstResponse.json();

        if (!firstData.success) {
          throw new Error(
            firstData.message || "Unable to fetch jobs."
          );
        }

        let allJobs = firstData.jobs || [];

        const findMatchingJob = (jobs) => {
          return jobs.find(
            (item) =>
              String(item._id || item.id).toLowerCase() ===
              actualJobId.toLowerCase()
          );
        };

        let foundJob = findMatchingJob(allJobs);

        const totalPages = Math.max(
          1,
          Number(firstData.pagination?.pages) || 1
        );

        // Fetch remaining pages if the job is not on page one.
        if (!foundJob && totalPages > 1) {
          for (let page = 2; page <= totalPages; page++) {
            if (!isMounted) return;

            const response = await fetch(
              `${API_URL}?page=${page}&limit=100`
            );

            if (!response.ok) {
              throw new Error("Unable to fetch remaining jobs.");
            }

            const data = await response.json();

            if (!data.success) {
              throw new Error(
                data.message || "Unable to fetch remaining jobs."
              );
            }

            const pageJobs = data.jobs || [];

            allJobs = [...allJobs, ...pageJobs];

            foundJob = findMatchingJob(allJobs);

            if (foundJob) break;
          }
        }

        if (!foundJob) {
          throw new Error(
            "This job may have been removed, closed, hidden, or is no longer available."
          );
        }

        if (isMounted) {
          setJob(foundJob);
          setJobError("");
        }
      } catch (error) {
        console.error("Job details error:", error);

        if (isMounted) {
          // Preserve a valid job passed from the listing page.
          if (hasMatchingPassedJob) {
            setJob(passedJob);
            setJobError("");
          } else {
            setJob(null);
            setJobError(
              error.message || "Unable to load job details."
            );
          }
        }
      } finally {
        if (isMounted) {
          setJobLoading(false);
        }
      }
    };

    fetchJobDetails();

    return () => {
      isMounted = false;
    };
  }, [actualJobId]);

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (jobLoading && !job) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
        <Navbar />

        <main className="flex flex-1 items-center justify-center px-5 py-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
              <LoaderCircle
                size={32}
                className="animate-spin text-emerald-600"
              />
            </div>

            <h1 className="mt-5 text-xl font-extrabold text-slate-900">
              Loading Job Details
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Please wait while we retrieve the job information.
            </p>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // ==========================================
  // JOB NOT FOUND / ERROR
  // ==========================================

  if (
    !job ||
    String(getJobId(job)).toLowerCase() !==
      actualJobId.toLowerCase()
  ) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f5f7fb]">
        <Navbar />

        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-16 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100">
            {jobError ? (
              <AlertCircle
                size={38}
                className="text-slate-400"
              />
            ) : (
              <BriefcaseBusiness
                size={38}
                className="text-slate-400"
              />
            )}
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Job Details Unavailable
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
            {jobError ||
              "This job could not be found. It may have been removed or is no longer available."}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/all-jobs")}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <ArrowLeft size={17} />
              Back to Jobs
            </button>

            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // ==========================================
  // NORMALIZED JOB DATA
  // ==========================================

  const currentJobId = getJobId(job);

  const title = getJobTitle(job);
  const client = getClientName(job);
  const recruiterEmail = getRecruiterEmail(job);
  const skills = getSkills(job);
  const visaTypes = getVisaTypes(job);
  const taxTerms = getTaxTerms(job);
  const rate = getRate(job);

  const description =
    job.jobDescription ||
    job.description ||
    "No job description has been provided.";

  const experience = getExperience(job);

  const openings = job.openings || job.vacancies || 1;

  const responsibilities = job.responsibilities;

  const requirements =
    job.requirements || job.requiredQualifications;

  const qualifications = job.qualifications;
  const benefits = job.benefits;

  const employment =
    job.employmentType ||
    job.employment ||
    job.jobType;

  const postedDate = formatDate(
    job.postedAt || job.createdAt || job.posted
  );

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f7fb] text-slate-800">
      <Navbar />
      <SEO
  title={
    job?.jobTitle
      ? `${job.jobTitle} | TechBy Jobs`
      : "Job Details | TechBy"
  }
  description={
    job?.description
      ? job.description.replace(/<[^>]*>/g, "").slice(0, 155)
      : "Explore job details, requirements, location and application information on TechBy."
  }
  path={`/job-details/${jobId}`}
/>

      {/* BREADCRUMB */}

      <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:mt-24 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm"
        >
          <Link
            to="/"
            className="font-medium text-slate-800 transition hover:text-emerald-600"
          >
            Home
          </Link>

          <ChevronRight size={15} className="text-slate-600" />

          <Link
            to="/all-jobs"
            className="font-medium text-slate-800 transition hover:text-emerald-600"
          >
            Active Hiring
          </Link>

          <ChevronRight size={15} className="text-slate-600" />

          <span className="max-w-[220px] truncate font-semibold text-emerald-900 sm:max-w-md">
            {title}
          </span>
        </nav>
      </div>

      {/* HERO SECTION */}

      <section className="relative mt-[20px] overflow-hidden px-3 sm:mt-[20px] sm:px-5 lg:px-6">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[8px] bg-[#081B17] shadow-2xl sm:rounded-[36px] lg:rounded-[48px]">
          <div className="relative px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
            <div className="mt-0 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_290px]">
              {/* JOB TITLE */}

              <div className="min-w-0">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Actively Hiring
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
                    JOB ID: {String(currentJobId).slice(-8).toUpperCase()}
                  </span>
                </div>

                <h1 className="max-w-4xl break-words text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {title}
                </h1>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
                  <span className="flex min-w-0 items-center gap-2">
                    <Building2
                      size={17}
                      className="shrink-0 text-emerald-400"
                    />
                    <span className="break-words">
                      {displayValue(client)}
                    </span>
                  </span>

                  <span className="flex min-w-0 items-center gap-2">
                    <MapPin
                      size={17}
                      className="shrink-0 text-emerald-400"
                    />
                    <span className="break-words">
                      {displayValue(job.location)}
                    </span>
                  </span>

                  <span className="flex min-w-0 items-center gap-2">
                    <BriefcaseBusiness
                      size={17}
                      className="shrink-0 text-emerald-400"
                    />
                    <span className="break-words">
                      {displayValue(job.workMode)}
                    </span>
                  </span>

                  {visaTypes.length > 0 && (
                    <span className="flex min-w-0 items-center gap-2">
                      <ShieldCheck
                        size={17}
                        className="shrink-0 text-emerald-400"
                      />
                      <span className="break-words">
                        Visa: {visaTypes.join(", ")}
                      </span>
                    </span>
                  )}

                  {taxTerms.length > 0 && (
                    <span className="flex min-w-0 items-center gap-2">
                      <FileText
                        size={17}
                        className="shrink-0 text-emerald-400"
                      />
                      <span className="break-words">
                        Tax Term: {taxTerms.join(", ")}
                      </span>
                    </span>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <BadgeCheck
                    size={16}
                    className="text-emerald-400"
                  />
                  <span>
                    Recruitment opportunity powered by TechBy
                  </span>
                </div>
              </div>

              {/* RATE AND CONTACT */}

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur-md sm:p-6">
                <div className="flex items-center gap-2 text-slate-400">
                  <CircleDollarSign
                    size={17}
                    className="text-emerald-400"
                  />

                  <p className="text-[11px] font-bold uppercase tracking-[0.15em]">
                    Pay Rate
                  </p>
                </div>

                <p className="mt-3 break-words text-2xl font-extrabold text-emerald-400 sm:text-3xl">
                  {displayValue(rate, "Contact Recruiter")}
                </p>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Compensation details for this position.
                </p>

                <ApplyNowButton
                  jobId={currentJobId}
                  jobTitle={title}
                  recruiterEmail={recruiterEmail}
                  className="mt-5 w-full"
                />

                <p className="mt-3 text-center text-[10px] leading-5 text-slate-500">
                  Candidate submissions go directly to the recruiter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {/* JOB HIGHLIGHTS */}

        <section className="mb-8">
          <div className="mb-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-600">
              Position Overview
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
              Job Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <HighlightCard
              icon={MapPin}
              label="Location"
              value={job.location}
            />

            <HighlightCard
              icon={BriefcaseBusiness}
              label="Work Mode"
              value={job.workMode}
            />

            <HighlightCard
              icon={Clock}
              label="Experience"
              value={experience}
            />

            <HighlightCard
              icon={CalendarDays}
              label="Posted On"
              value={postedDate}
            />
          </div>
        </section>

        {/* MAIN GRID */}

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
          {/* LEFT COLUMN */}

          <div className="min-w-0 space-y-6">
            <SectionCard
              icon={FileText}
              title="Job Description"
              subtitle="Overview of the position and its responsibilities"
            >
              <TextContent>{description}</TextContent>
            </SectionCard>

            {responsibilities && (
              <SectionCard
                icon={CheckCircle2}
                title="Responsibilities"
                subtitle="Key duties associated with this position"
              >
                <TextContent>{responsibilities}</TextContent>
              </SectionCard>
            )}

            {requirements && (
              <SectionCard
                icon={FileText}
                title="Requirements"
                subtitle="What candidates should bring to this role"
              >
                <TextContent>{requirements}</TextContent>
              </SectionCard>
            )}

            {qualifications && (
              <SectionCard
                icon={BadgeCheck}
                title="Qualifications"
                subtitle="Required qualifications for this position"
              >
                <TextContent>{qualifications}</TextContent>
              </SectionCard>
            )}

            {benefits && (
              <SectionCard
                icon={Sparkles}
                title="Benefits"
                subtitle="Benefits associated with this opportunity"
              >
                <TextContent>{benefits}</TextContent>
              </SectionCard>
            )}

            {skills.length > 0 && (
              <SectionCard
                icon={Sparkles}
                title="Required Skills"
                subtitle={`${skills.length} skill${skills.length === 1 ? "" : "s"} listed for this position`}
              >
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100"
                    >
                      <CheckCircle2 size={13} />
                      {skill}
                    </span>
                  ))}
                </div>
              </SectionCard>
            )}

            {/* CANDIDATE SUBMISSION CTA */}

            <div className="overflow-hidden rounded-2xl bg-slate-950 p-5 text-white shadow-lg sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    <Users size={13} />
                    Vendor Opportunity
                  </div>

                  <h2 className="text-xl font-extrabold sm:text-2xl">
                    Have a suitable candidate?
                  </h2>

                  <p className="mt-2 max-w-lg text-xs leading-6 text-slate-400 sm:text-sm">
                    Send the candidate's resume and profile details directly
                    to the recruiter handling this requirement.
                  </p>
                </div>

                <ApplyNowButton
                  jobId={currentJobId}
                  jobTitle={title}
                  recruiterEmail={recruiterEmail}
                  className="mt-5 w-full"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-24">
            {/* JOB OVERVIEW */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <BriefcaseBusiness size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      Job Overview
                    </h2>

                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Requirement information
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 p-4 sm:p-5">
                <DetailRow
                  icon={DollarSign}
                  label="Pay Rate"
                  value={rate}
                />

                <DetailRow
                  icon={Building2}
                  label="Client"
                  value={client}
                />

                <DetailRow
                  icon={MapPin}
                  label="Location"
                  value={job.location}
                />

                <DetailRow
                  icon={BriefcaseBusiness}
                  label="Work Mode"
                  value={job.workMode}
                />

                <DetailRow
                  icon={ShieldCheck}
                  label="Employment Type"
                  value={employment}
                />

                <DetailRow
                  icon={ShieldCheck}
                  label="Accepted Visa Types"
                  value={visaTypes}
                  fallback="Not specified"
                />

                <DetailRow
                  icon={FileText}
                  label="Tax Terms"
                  value={taxTerms}
                  fallback="Not specified"
                />

                <DetailRow
                  icon={Clock}
                  label="Experience"
                  value={experience}
                />

                <DetailRow
                  icon={Users}
                  label="Openings"
                  value={openings}
                />

                <DetailRow
                  icon={CalendarCheck}
                  label="Posted Date"
                  value={postedDate}
                />

                <DetailRow
                  icon={Mail}
                  label="Recruiter Work Email"
                  value={recruiterEmail}
                  fallback="Recruiter email unavailable"
                />
              </div>
            </div>

            {/* ADVERTISEMENT - 300x250 */}
            <div className="flex justify-center overflow-hidden rounded-xl border border-slate-100 bg-white p-2">
              <div className="w-[300px] min-h-[250px]">
                <Ads type="300x250" />
              </div>
            </div>

            {/* RECRUITER EMAIL CARD */}

            <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-200/40 blur-3xl" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                  <Mail size={21} />
                </div>

                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  Submit Candidate to Recruiter
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Send candidate resumes and profile details directly to the
                  recruiter handling this requirement.
                </p>

                {recruiterEmail ? (
                  <>
                    <a
                      href={`mailto:${recruiterEmail}`}
                      className="mt-4 block break-all text-sm font-bold text-emerald-700 transition hover:text-emerald-900"
                    >
                      {recruiterEmail}
                    </a>

                    <ApplyNowButton
                      jobId={currentJobId}
                      jobTitle={title}
                      recruiterEmail={recruiterEmail}
                      className="mt-4 w-full"
                    />

                    <p className="mt-3 text-[10px] leading-5 text-slate-500">
                      Please attach the candidate's resume before sending
                      the email.
                    </p>
                  </>
                ) : (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
                    <p className="text-xs font-semibold leading-5 text-amber-800">
                      The recruiter's official work email has not been
                      provided for this requirement.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* ADVERTISEMENT - 468x60 (scaled to fit the sidebar) */}
            <div className="relative flex h-[41px] w-full items-start justify-center overflow-hidden rounded-xl border border-slate-100 bg-white">
              <div
                className="absolute left-1/2 top-0 h-[60px] w-[468px]"
                style={{
                  transform: "translateX(-50%) scale(0.68)",
                  transformOrigin: "top center",
                }}
              >
                <Ads type="468x60" />
              </div>
            </div>

            {/* TRUST CARD */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Vendor-Friendly Platform
                  </h3>

                  <p className="mt-0.5 text-[10px] text-slate-400">
                    Powered by TechBy
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                TechBy helps recruitment professionals coordinate
                requirements, candidate submissions and recruitment
                opportunities.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

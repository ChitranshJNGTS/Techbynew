
// import { useEffect, useMemo, useState, useCallback } from "react";

// import {
//   Search,
//   Plus,
//   Eye,
//   MapPin,
//   X,
//   BriefcaseBusiness,
//   CheckCircle2,
//   AlertCircle,
//   RefreshCw,
//   LoaderCircle,
//   Trash2,
//   Clock3,
//   Users,
//   Building2,
//   SlidersHorizontal,
//   ChevronDown,
//   CalendarDays,
//   DollarSign,
//   Laptop,
//   ShieldAlert,
//   FileText,
//   SearchX,
//   CircleDot,
// } from "lucide-react";

// import { auth } from "../../../firebase";
// import { onAuthStateChanged } from "firebase/auth";

// const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// // --------------------------------------------------
// // CONSTANTS
// // --------------------------------------------------

// const emptyForm = {
//   jobTitle: "",
//   clientName: "",
//   location: "",
//   experienceMin: "",
//   experienceMax: "",
//   workMode: "Remote",
//   employmentType: "Contract",
//   requiredSkills: "",
//   jobDescription: "",
//   payRate: "",
//   rateType: "Hourly",
//   currency: "USD",
//   openings: 1,
//   status: "Active",
//   priority: "Medium",
//     visaType: "",
//   taxTerm: "",
// };

// const inputClass =
//   "w-full mt-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-50";

// const labelClass =
//   "block text-[12px] font-semibold text-slate-700";

// const sectionTitleClass =
//   "text-sm font-bold text-slate-900";

// const statusOptions = ["Active", "On Hold", "Closed"];

// const getSkills = (job) => {
//   if (Array.isArray(job?.requiredSkills)) {
//     return job.requiredSkills;
//   }

//   if (typeof job?.requiredSkills === "string") {
//     return job.requiredSkills
//       .split(",")
//       .map((skill) => skill.trim())
//       .filter(Boolean);
//   }

//   return [];
// };

// // --------------------------------------------------
// // HELPERS
// // --------------------------------------------------

// function getExperience(job) {
//   const min = Number(job.experienceMin || 0);
//   const max = Number(job.experienceMax || 0);

//   if (min && max) return `${min}–${max} years`;
//   if (min) return `${min}+ years`;
//   if (max) return `Up to ${max} years`;

//   return "Not specified";
// }

// function getDisplayStatus(job) {
//   return job.priority === "Urgent" && job.status === "Active"
//     ? "Urgent"
//     : job.status || "Active";
// }

// function formatDate(date) {
//   if (!date) return "Recently created";

//   const parsedDate = new Date(date);

//   if (Number.isNaN(parsedDate.getTime())) {
//     return "Recently created";
//   }

//   return parsedDate.toLocaleDateString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });
// }

// // --------------------------------------------------
// // STATUS BADGE
// // --------------------------------------------------

// function StatusBadge({ value }) {
//   const styles = {
//     Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
//     Urgent: "bg-rose-50 text-rose-700 border-rose-100",
//     "On Hold": "bg-amber-50 text-amber-700 border-amber-100",
//     Closed: "bg-slate-100 text-slate-600 border-slate-200",
//     High: "bg-orange-50 text-orange-700 border-orange-100",
//     Medium: "bg-blue-50 text-blue-700 border-blue-100",
//     Low: "bg-slate-100 text-slate-600 border-slate-200",
//   };

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold whitespace-nowrap ${
//         styles[value] || styles.Active
//       }`}
//     >
//       <span className="w-1.5 h-1.5 rounded-full bg-current" />
//       {value || "Active"}
//     </span>
//   );
// }

// // --------------------------------------------------
// // STAT CARD
// // --------------------------------------------------

// function StatCard({
//   icon: Icon,
//   label,
//   value,
//   description,
//   color = "emerald",
// }) {
//   const colors = {
//     emerald: "bg-emerald-50 text-emerald-600",
//     blue: "bg-blue-50 text-blue-600",
//     rose: "bg-rose-50 text-rose-600",
//     amber: "bg-amber-50 text-amber-600",
//   };

//   return (
//     <div className="group bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200">
//       <div className="flex items-center justify-between gap-3">
//         <p className="text-[12px] font-semibold text-slate-500">
//           {label}
//         </p>

//         <div
//           className={`w-10 h-10 rounded-xl flex items-center justify-center ${
//             colors[color]
//           }`}
//         >
//           <Icon size={19} />
//         </div>
//       </div>

//       <p className="text-3xl font-extrabold text-slate-900 mt-4 tracking-tight">
//         {value}
//       </p>

//       <p className="text-[11px] text-slate-400 mt-1">
//         {description}
//       </p>
//     </div>
//   );
// }

// // --------------------------------------------------
// // FORM FIELD
// // --------------------------------------------------

// function Field({ label, children, required = false, hint }) {
//   return (
//     <div>
//       <label className={labelClass}>
//         {label}

//         {required && (
//           <span className="text-rose-500 ml-1">*</span>
//         )}
//       </label>

//       {children}

//       {hint && (
//         <p className="text-[10px] text-slate-400 mt-1.5">
//           {hint}
//         </p>
//       )}
//     </div>
//   );
// }

// // --------------------------------------------------
// // MODAL HEADER
// // --------------------------------------------------

// function ModalHeader({
//   eyebrow,
//   title,
//   description,
//   onClose,
//   disabled = false,
// }) {
//   return (
//     <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-5 sm:px-7 py-5 flex items-start justify-between gap-4">
//       <div>
//         <p className="text-[10px] uppercase tracking-[1.5px] text-emerald-700 font-bold">
//           {eyebrow}
//         </p>

//         <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
//           {title}
//         </h2>

//         <p className="text-xs text-slate-500 mt-1">
//           {description}
//         </p>
//       </div>

//       <button
//         type="button"
//         onClick={onClose}
//         disabled={disabled}
//         className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition disabled:opacity-40"
//         aria-label="Close modal"
//       >
//         <X size={20} />
//       </button>
//     </div>
//   );
// }

// // --------------------------------------------------
// // MAIN COMPONENT
// // --------------------------------------------------

// export default function JobRequirements() {
//   const [jobs, setJobs] = useState([]);

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   const [showModal, setShowModal] = useState(false);
//   const [selectedJob, setSelectedJob] = useState(null);
//   const [deleteTarget, setDeleteTarget] = useState(null);

//   const [form, setForm] = useState(emptyForm);

//   const [loading, setLoading] = useState(true);
//   const [creating, setCreating] = useState(false);
//   const [updatingStatus, setUpdatingStatus] = useState("");
//   const [deleting, setDeleting] = useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [modalError, setModalError] = useState("");

//   // --------------------------------------------------
//   // FIREBASE AUTH
//   // --------------------------------------------------

//   const getFirebaseUser = useCallback(() => {
//     return new Promise((resolve, reject) => {
//       if (auth.currentUser) {
//         resolve(auth.currentUser);
//         return;
//       }

//       let unsubscribe = () => {};

//       unsubscribe = onAuthStateChanged(
//         auth,
//         (user) => {
//           unsubscribe();

//           if (user) {
//             resolve(user);
//           } else {
//             reject(
//               new Error(
//                 "Your session has expired. Please log in again."
//               )
//             );
//           }
//         },
//         (authError) => {
//           unsubscribe();
//           reject(authError);
//         }
//       );
//     });
//   }, []);

//   // --------------------------------------------------
//   // API HELPER
//   // --------------------------------------------------

//   const apiRequest = useCallback(
//     async (endpoint, options = {}) => {
//       if (!API_URL) {
//         throw new Error("VITE_API_URL is not configured.");
//       }

//       const user = await getFirebaseUser();
//       const token = await user.getIdToken();

//       const response = await fetch(
//         `${API_URL}/recruiter${endpoint}`,
//         {
//           ...options,
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//             ...options.headers,
//           },
//         }
//       );

//       const data = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         const requestError = new Error(
//           data.message ||
//             data.error ||
//             "Something went wrong."
//         );

//         requestError.status = response.status;
//         requestError.code = data.code;

//         throw requestError;
//       }

//       return data;
//     },
//     [getFirebaseUser]
//   );

//   // --------------------------------------------------
//   // FETCH JOBS
//   // --------------------------------------------------

//   const fetchJobs = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const data = await apiRequest("/jobs?limit=100");

//       setJobs(
//         Array.isArray(data.jobs) ? data.jobs : []
//       );
//     } catch (err) {
//       console.error("Fetch jobs error:", err);

//       setError(
//         err.message || "Unable to load job requirements."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [apiRequest]);

//   useEffect(() => {
//     fetchJobs();
//   }, [fetchJobs]);

//   // --------------------------------------------------
//   // SEARCH AND FILTER
//   // --------------------------------------------------

//   const filteredJobs = useMemo(() => {
//     return jobs.filter((job) => {
//       const skills = getSkills(job);

//       const searchableText = [
//         job.jobTitle,
//         job.clientName,
//         job.location,
//         job._id,
//         ...skills,
//       ]
//         .join(" ")
//         .toLowerCase();

//       const matchesSearch = searchableText.includes(
//         search.toLowerCase().trim()
//       );

//       let matchesFilter = true;

//       if (filter === "Urgent") {
//         matchesFilter = job.priority === "Urgent";
//       } else if (filter !== "All") {
//         matchesFilter = job.status === filter;
//       }

//       return matchesSearch && matchesFilter;
//     });
//   }, [jobs, search, filter]);

//   // --------------------------------------------------
//   // STATISTICS
//   // --------------------------------------------------

//   const activeCount = jobs.filter(
//     (job) => job.status === "Active"
//   ).length;

//   const urgentCount = jobs.filter(
//     (job) =>
//       job.priority === "Urgent" &&
//       job.status === "Active"
//   ).length;

//   const holdCount = jobs.filter(
//     (job) => job.status === "On Hold"
//   ).length;

//   // --------------------------------------------------
//   // FORM HANDLING
//   // --------------------------------------------------

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setModalError("");
//   };

//   const openCreateModal = () => {
//     setError("");
//     setSuccess("");
//     setModalError("");
//     setForm(emptyForm);
//     setShowModal(true);
//   };

//   const closeCreateModal = () => {
//     if (creating) return;

//     setShowModal(false);
//     setForm(emptyForm);
//     setModalError("");
//   };

//   // --------------------------------------------------
//   // CREATE REQUIREMENT
//   // --------------------------------------------------

//   const createJob = async (e) => {
//     e.preventDefault();

//     try {
//       setCreating(true);
//       setError("");
//       setSuccess("");
//       setModalError("");

//       const minExperience = Number(
//         form.experienceMin || 0
//       );

//       const maxExperience = Number(
//         form.experienceMax || 0
//       );

//       const openings = Number(form.openings || 1);

//       const payRate = form.payRate
//         ? Number(form.payRate)
//         : null;

//       if (
//         minExperience < 0 ||
//         maxExperience < 0 ||
//         maxExperience < minExperience
//       ) {
//         setModalError(
//           "Please enter a valid experience range."
//         );
//         return;
//       }

//       if (!Number.isInteger(openings) || openings < 1) {
//         setModalError(
//           "Number of openings must be at least 1."
//         );
//         return;
//       }

//       if (payRate !== null && (!Number.isFinite(payRate) || payRate < 0)) {
//         setModalError("Please enter a valid pay rate.");
//         return;
//       }

//    const jobData = {
//   jobTitle: form.jobTitle.trim(),
//   clientName: form.clientName.trim(),
//   location: form.location.trim(),

//   experienceMin: minExperience,
//   experienceMax: maxExperience,

//   workMode: form.workMode,
//   employmentType: form.employmentType,

//   requiredSkills: form.requiredSkills
//     .split(",")
//     .map((skill) => skill.trim())
//     .filter(Boolean),

//   jobDescription: form.jobDescription.trim(),

//   payRate,
//   rateType: form.rateType,
//   currency: form.currency,

//   openings,
//   status: form.status,
//   priority: form.priority,

//   // New fields
//   visaType: form.visaType
//     .split(",")
//     .map((item) => item.trim())
//     .filter(Boolean),

//   taxTerm: form.taxTerm
//     .split(",")
//     .map((item) => item.trim())
//     .filter(Boolean),
// };

//       const data = await apiRequest("/jobs", {
//         method: "POST",
//         body: JSON.stringify(jobData),
//       });

//       if (!data.job) {
//         throw new Error(
//           "Requirement was submitted but the server returned no job details. Please refresh the list."
//         );
//       }

//       setJobs((previous) => [
//         {
//           ...data.job,
//           submissionCount:
//             data.job.submissionCount || 0,
//         },
//         ...previous,
//       ]);

//       setSuccess("Requirement created successfully.");

//       setForm(emptyForm);
//       setShowModal(false);
//       setModalError("");
//     } catch (err) {
//       console.error("Create job error:", err);

//       setModalError(
//         err.message || "Unable to create requirement."
//       );
//     } finally {
//       setCreating(false);
//     }
//   };

//   // --------------------------------------------------
//   // UPDATE REQUIREMENT STATUS
//   // --------------------------------------------------

//   const handleStatusChange = async (job, newStatus) => {
//     if (!newStatus || newStatus === job.status) return;

//     try {
//       setUpdatingStatus(job._id);
//       setError("");
//       setSuccess("");

//       const data = await apiRequest(
//         `/jobs/${job._id}/status`,
//         {
//           method: "PATCH",
//           body: JSON.stringify({
//             status: newStatus,
//           }),
//         }
//       );

//       if (!data.job) {
//         throw new Error(
//           "Server did not return the updated requirement."
//         );
//       }

//       const updatedJob = {
//         ...data.job,
//         submissionCount:
//           data.job.submissionCount ??
//           job.submissionCount ??
//           0,
//       };

//       setJobs((previous) =>
//         previous.map((item) =>
//           item._id === job._id ? updatedJob : item
//         )
//       );

//       setSelectedJob((previous) =>
//         previous?._id === job._id
//           ? updatedJob
//           : previous
//       );

//       setSuccess(
//         `Requirement status changed to ${newStatus}.`
//       );
//     } catch (err) {
//       console.error("Update status error:", err);

//       setError(
//         err.message ||
//           "Unable to update requirement status."
//       );
//     } finally {
//       setUpdatingStatus("");
//     }
//   };

//   // --------------------------------------------------
//   // DELETE REQUIREMENT
//   // --------------------------------------------------

//   const openDeleteModal = (job) => {
//     if ((job.submissionCount || 0) > 0) {
//       setError(
//         "This requirement has candidate submissions. Close it instead of deleting it."
//       );
//       return;
//     }

//     setDeleteTarget(job);
//   };

//   const handleDeleteJob = async () => {
//     if (!deleteTarget || deleting) return;

//     try {
//       setDeleting(true);
//       setError("");
//       setSuccess("");

//       await apiRequest(`/jobs/${deleteTarget._id}`, {
//         method: "DELETE",
//       });

//       setJobs((previous) =>
//         previous.filter(
//           (job) => job._id !== deleteTarget._id
//         )
//       );

//       if (selectedJob?._id === deleteTarget._id) {
//         setSelectedJob(null);
//       }

//       setDeleteTarget(null);

//       setSuccess(
//         "Requirement deleted successfully."
//       );
//     } catch (err) {
//       console.error("Delete job error:", err);

//       setError(
//         err.message ||
//           "Unable to delete requirement."
//       );
//     } finally {
//       setDeleting(false);
//     }
//   };

//   // --------------------------------------------------
//   // CLEAR FILTERS
//   // --------------------------------------------------

//   const clearFilters = () => {
//     setSearch("");
//     setFilter("All");
//   };

//   // --------------------------------------------------
//   // RENDER
//   // --------------------------------------------------

//   return (
//     <div className="w-full space-y-6 sm:space-y-7">

//       {/* ==========================================
//           PAGE HEADER
//       ========================================== */}

//       <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

//         <div>
//           <div className="flex items-center gap-2 mb-2">
//             <span className="w-2 h-2 rounded-full bg-emerald-500" />

//             <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-emerald-700">
//               Recruitment Management
//             </p>
//           </div>

//           <h1 className="text-[25px] sm:text-[30px] font-extrabold tracking-tight text-slate-900">
//             Job Requirements
//           </h1>

//           <p className="text-[12px] sm:text-[13px] text-slate-500 mt-1.5">
//             Manage client requirements, monitor hiring activity and track open positions.
//           </p>
//         </div>

//         <div className="flex items-center gap-2">

//           <button
//             type="button"
//             onClick={fetchJobs}
//             disabled={loading}
//             className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 hover:border-slate-300 transition disabled:opacity-50"
//           >
//             <RefreshCw
//               size={15}
//               className={loading ? "animate-spin" : ""}
//             />

//             Refresh
//           </button>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm shadow-emerald-600/20 transition"
//           >
//             <Plus size={17} strokeWidth={2.5} />

//             Create Requirement
//           </button>

//         </div>
//       </div>

//       {/* ==========================================
//           ALERTS
//       ========================================== */}

//       {error && (
//         <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700">
//           <AlertCircle
//             size={18}
//             className="shrink-0 mt-0.5"
//           />

//           <p className="text-xs font-medium flex-1 leading-5">
//             {error}
//           </p>

//           <button
//             onClick={() => setError("")}
//             className="shrink-0 hover:text-rose-900"
//             aria-label="Dismiss error"
//           >
//             <X size={16} />
//           </button>
//         </div>
//       )}

//       {success && (
//         <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700">
//           <CheckCircle2
//             size={18}
//             className="shrink-0 mt-0.5"
//           />

//           <p className="text-xs font-medium flex-1 leading-5">
//             {success}
//           </p>

//           <button
//             onClick={() => setSuccess("")}
//             className="shrink-0 hover:text-emerald-900"
//             aria-label="Dismiss success"
//           >
//             <X size={16} />
//           </button>
//         </div>
//       )}

//       {/* ==========================================
//           STATISTICS
//       ========================================== */}

//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

//         <StatCard
//           icon={BriefcaseBusiness}
//           label="Total Requirements"
//           value={jobs.length}
//           description="All requirements in your workspace"
//           color="emerald"
//         />

//         <StatCard
//           icon={CheckCircle2}
//           label="Active Requirements"
//           value={activeCount}
//           description="Currently open for submissions"
//           color="blue"
//         />

//         <StatCard
//           icon={ShieldAlert}
//           label="Urgent Hiring"
//           value={urgentCount}
//           description="Active priority requirements"
//           color="rose"
//         />

//         <StatCard
//           icon={Clock3}
//           label="On Hold"
//           value={holdCount}
//           description="Temporarily paused requirements"
//           color="amber"
//         />

//       </div>

//       {/* ==========================================
//           REQUIREMENTS TABLE
//       ========================================== */}

//       <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

//         {/* TABLE HEADER */}

//         <div className="px-5 sm:px-6 py-5 border-b border-slate-100">

//           <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">

//             <div>
//               <div className="flex items-center gap-2">
//                 <h2 className="text-[15px] font-bold text-slate-900">
//                   All Requirements
//                 </h2>

//                 <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
//                   {jobs.length}
//                 </span>
//               </div>

//               <p className="text-[11px] text-slate-400 mt-1">
//                 Review and manage your recruitment pipeline.
//               </p>
//             </div>

//             {/* SEARCH AND FILTER */}

//             <div className="flex flex-col sm:flex-row gap-2.5">

//               <div className="relative flex-1 sm:w-[260px]">

//                 <Search
//                   size={16}
//                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                 />

//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search title, client, skills..."
//                   className="w-full pl-10 pr-9 py-3 rounded-xl border border-slate-200 text-xs text-slate-700 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition"
//                 />

//                 {search && (
//                   <button
//                     onClick={() => setSearch("")}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
//                   >
//                     <X size={15} />
//                   </button>
//                 )}

//               </div>

//               <div className="relative">

//                 <SlidersHorizontal
//                   size={14}
//                   className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//                 />

//                 <select
//                   value={filter}
//                   onChange={(e) => setFilter(e.target.value)}
//                   className="appearance-none w-full sm:w-[155px] pl-9 pr-9 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer"
//                 >
//                   <option value="All">All Statuses</option>
//                   <option value="Active">Active</option>
//                   <option value="Urgent">Urgent</option>
//                   <option value="On Hold">On Hold</option>
//                   <option value="Closed">Closed</option>
//                 </select>

//                 <ChevronDown
//                   size={14}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//                 />

//               </div>

//             </div>
//           </div>

//         </div>

//         {/* TABLE */}

//         <div className="overflow-x-auto">

//           <table className="w-full min-w-[1000px] text-left">

//             <thead>
//               <tr className="bg-slate-50/80 border-b border-slate-100">

//                 {[
//                   "Job Requirement",
//                   "Client",
//                   "Location",
//                   "Experience",
//                   "Submissions",
//                   "Status",
//                   "Action",
//                 ].map((heading) => (
//                   <th
//                     key={heading}
//                     className="px-5 py-4 text-[10px] font-bold uppercase tracking-[1px] text-slate-500 whitespace-nowrap"
//                   >
//                     {heading}
//                   </th>
//                 ))}

//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100">

//               {/* LOADING */}

//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="py-20 text-center">

//                     <div className="flex flex-col items-center">
//                       <LoaderCircle
//                         size={28}
//                         className="animate-spin text-emerald-600"
//                       />

//                       <p className="text-xs font-semibold text-slate-600 mt-4">
//                         Loading requirements
//                       </p>

//                       <p className="text-[11px] text-slate-400 mt-1">
//                         Fetching your recruitment data...
//                       </p>
//                     </div>

//                   </td>
//                 </tr>

//               ) : filteredJobs.length > 0 ? (

//                 filteredJobs.map((job) => (

//                   <tr
//                     key={job._id}
//                     className="group hover:bg-slate-50/70 transition-colors"
//                   >

//                     {/* JOB TITLE */}

//                     <td className="px-5 py-4">

//                       <div className="flex items-start gap-3">

//                         <div className="w-9 h-9 shrink-0 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
//                           <BriefcaseBusiness size={17} />
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-[12px] font-bold text-slate-800 max-w-[190px] truncate group-hover:text-emerald-700 transition">
//                             {job.jobTitle}
//                           </p>

//                           <p className="text-[10px] text-slate-400 mt-1">
//                             ID: {job._id?.slice(-8).toUpperCase() || "N/A"}
//                           </p>
//                         </div>

//                       </div>

//                     </td>

//                     {/* CLIENT */}

//                     <td className="px-5 py-4">

//                       <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
//                         <Building2
//                           size={14}
//                           className="text-slate-400 shrink-0"
//                         />

//                         <span className="max-w-[140px] truncate">
//                           {job.clientName || "Confidential Client"}
//                         </span>
//                       </div>

//                     </td>

//                     {/* LOCATION */}

//                     <td className="px-5 py-4">

//                       <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
//                         <MapPin
//                           size={14}
//                           className="text-slate-400 shrink-0"
//                         />

//                         <span className="max-w-[130px] truncate">
//                           {job.location || "Not specified"}
//                         </span>
//                       </div>

//                     </td>

//                     {/* EXPERIENCE */}

//                     <td className="px-5 py-4">

//                       <span className="text-[11px] font-medium text-slate-700">
//                         {getExperience(job)}
//                       </span>

//                     </td>

//                     {/* SUBMISSIONS */}

//                     <td className="px-5 py-4">

//                       <div className="inline-flex items-center gap-2">
//                         <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
//                           <Users size={14} />
//                         </div>

//                         <span className="text-xs font-bold text-slate-800">
//                           {job.submissionCount || 0}
//                         </span>
//                       </div>

//                     </td>

//                     {/* STATUS */}

//                     <td className="px-5 py-4">

//                       <div className="flex flex-col items-start gap-2">

//                         <StatusBadge
//                           value={getDisplayStatus(job)}
//                         />

//                         <div className="relative">

//                           <select
//                             value={job.status || "Active"}
//                             disabled={updatingStatus === job._id}
//                             onChange={(e) =>
//                               handleStatusChange(
//                                 job,
//                                 e.target.value
//                               )
//                             }
//                             className="appearance-none bg-white border border-slate-200 rounded-lg text-[10px] font-semibold text-slate-600 pl-2.5 pr-7 py-1.5 outline-none focus:border-emerald-500 disabled:opacity-50 cursor-pointer"
//                           >
//                             {statusOptions.map((status) => (
//                               <option key={status} value={status}>
//                                 {status}
//                               </option>
//                             ))}
//                           </select>

//                           <ChevronDown
//                             size={11}
//                             className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//                           />

//                         </div>

//                         {updatingStatus === job._id && (
//                           <span className="text-[9px] text-emerald-600 flex items-center gap-1">
//                             <LoaderCircle
//                               size={11}
//                               className="animate-spin"
//                             />
//                             Updating...
//                           </span>
//                         )}

//                       </div>

//                     </td>

//                     {/* ACTION */}

//                     <td className="px-5 py-4">

//                       <button
//                         type="button"
//                         onClick={() => {
//                           setError("");
//                           setSelectedJob(job);
//                         }}
//                         className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition"
//                       >
//                         <Eye size={14} />
//                         View Details
//                       </button>

//                     </td>

//                   </tr>

//                 ))

//               ) : (

//                 /* EMPTY STATE */

//                 <tr>
//                   <td colSpan={7} className="py-20 text-center">

//                     <div className="flex flex-col items-center max-w-sm mx-auto px-5">

//                       <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
//                         <SearchX size={26} />
//                       </div>

//                       <h3 className="text-sm font-bold text-slate-800 mt-4">
//                         {jobs.length === 0
//                           ? "No requirements yet"
//                           : "No matching requirements"}
//                       </h3>

//                       <p className="text-[11px] text-slate-400 mt-2 leading-5">
//                         {jobs.length === 0
//                           ? "Start building your recruitment pipeline by creating your first job requirement."
//                           : "Try changing your search keyword or filters to find what you are looking for."}
//                       </p>

//                       {jobs.length === 0 ? (
//                         <button
//                           onClick={openCreateModal}
//                           className="mt-5 inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-emerald-700 transition"
//                         >
//                           <Plus size={15} />
//                           Create Requirement
//                         </button>
//                       ) : (
//                         <button
//                           onClick={clearFilters}
//                           className="mt-5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
//                         >
//                           Clear Search & Filters
//                         </button>
//                       )}

//                     </div>

//                   </td>
//                 </tr>

//               )}

//             </tbody>
//           </table>

//         </div>

//         {/* TABLE FOOTER */}

//         <div className="px-5 sm:px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

//           <p className="text-[10px] text-slate-400">
//             Showing{" "}
//             <span className="font-bold text-slate-600">
//               {filteredJobs.length}
//             </span>{" "}
//             of{" "}
//             <span className="font-bold text-slate-600">
//               {jobs.length}
//             </span>{" "}
//             requirements
//           </p>

//           <p className="text-[10px] text-slate-400">
//             Data is synchronized with your recruiter workspace.
//           </p>

//         </div>

//       </section>

//       {/* ==========================================
//           CREATE REQUIREMENT MODAL
//       ========================================== */}

//       {showModal && (

//         <div
//           className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
//           onMouseDown={(e) => {
//             if (
//               e.target === e.currentTarget &&
//               !creating
//             ) {
//               closeCreateModal();
//             }
//           }}
//         >

//           <form
//             onSubmit={createJob}
//             className="bg-white rounded-2xl w-full max-w-[760px] max-h-[94vh] flex flex-col shadow-2xl overflow-hidden"
//           >

//             <ModalHeader
//               eyebrow="NEW REQUIREMENT"
//               title="Create Job Requirement"
//               description="Enter the client and position details to publish a requirement."
//               onClose={closeCreateModal}
//               disabled={creating}
//             />

//             <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">

//               {/* SECTION 1 */}

//               <section>

//                 <div className="flex items-center gap-2 mb-5">
//                   <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
//                     <BriefcaseBusiness size={16} />
//                   </div>

//                   <div>
//                     <h3 className={sectionTitleClass}>
//                       Position Information
//                     </h3>

//                     <p className="text-[10px] text-slate-400 mt-0.5">
//                       Basic details about the hiring requirement
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid sm:grid-cols-2 gap-4">

//                   <Field
//                     label="Job Title"
//                     required
//                   >
//                     <input
//                       required
//                       name="jobTitle"
//                       value={form.jobTitle}
//                       onChange={handleChange}
//                       placeholder="Senior Databricks Engineer"
//                       className={inputClass}
//                     />
//                   </Field>

//                   <Field label="Client Name">
//                     <input
//                       name="clientName"
//                       value={form.clientName}
//                       onChange={handleChange}
//                       placeholder="State Street"
//                       className={inputClass}
//                     />
//                   </Field>

//                   <Field
//                     label="Job Location"
//                     required
//                   >
//                     <input
//                       required
//                       name="location"
//                       value={form.location}
//                       onChange={handleChange}
//                       placeholder="Boston, MA"
//                       className={inputClass}
//                     />
//                   </Field>

//                   <Field label="Work Mode">
//                     <select
//                       name="workMode"
//                       value={form.workMode}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="Remote">Remote</option>
//                       <option value="Hybrid">Hybrid</option>
//                       <option value="Onsite">On-site</option>
//                     </select>
//                   </Field>

//                   <Field label="Employment Type">
//                     <select
//                       name="employmentType"
//                       value={form.employmentType}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="Contract">Contract</option>
//                       <option value="Full-time">Full-time</option>
//                       <option value="Part-time">Part-time</option>
//                       <option value="Contract-to-Hire">
//                         Contract-to-Hire
//                       </option>
//                     </select>
//                   </Field>

//                   <Field label="Number of Openings">
//                     <input
//                       type="number"
//                       min="1"
//                       step="1"
//                       name="openings"
//                       value={form.openings}
//                       onChange={handleChange}
//                       className={inputClass}
//                     />
//                   </Field>

//                 </div>

//               </section>

//               <div className="border-t border-slate-100" />

//               {/* SECTION 2 */}

//               <section>

//                 <div className="flex items-center gap-2 mb-5">
//                   <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
//                     <Users size={16} />
//                   </div>

//                   <div>
//                     <h3 className={sectionTitleClass}>
//                       Experience & Skills
//                     </h3>

//                     <p className="text-[10px] text-slate-400 mt-0.5">
//                       Define the candidate profile
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid sm:grid-cols-2 gap-4">

//                   <Field label="Minimum Experience (Years)">
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.5"
//                       name="experienceMin"
//                       value={form.experienceMin}
//                       onChange={handleChange}
//                       placeholder="5"
//                       className={inputClass}
//                     />
//                   </Field>

//                   <Field label="Maximum Experience (Years)">
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.5"
//                       name="experienceMax"
//                       value={form.experienceMax}
//                       onChange={handleChange}
//                       placeholder="10"
//                       className={inputClass}
//                     />
//                   </Field>

//                 </div>

//                 <div className="mt-4">

//                   <Field
//                     label="Required Technical Skills"
//                     hint="Separate each skill with a comma."
//                   >
//                     <textarea
//                       name="requiredSkills"
//                       value={form.requiredSkills}
//                       onChange={handleChange}
//                       rows={3}
//                       placeholder="Databricks, PySpark, Python, SQL, Azure"
//                       className={`${inputClass} resize-y`}
//                     />
//                   </Field>

//                 </div>

//               </section>

//               <div className="border-t border-slate-100" />

// <div className="border-t border-slate-100" />

// {/* VISA & TAX TERMS */}

// <section>
//   <div className="flex items-center gap-2 mb-5">
//     <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
//       <ShieldAlert size={16} />
//     </div>

//     <div>
//       <h3 className={sectionTitleClass}>
//         Work Authorization & Tax Terms
//       </h3>

//       <p className="text-[10px] text-slate-400 mt-0.5">
//         Specify eligible visa categories and engagement terms
//       </p>
//     </div>
//   </div>

//   <div className="grid sm:grid-cols-2 gap-4">

//     <Field
//       label="Accepted Visa Types"
//       hint="Separate multiple visa types with commas."
//     >
//       <input
//         type="text"
//         name="visaType"
//         value={form.visaType}
//         onChange={handleChange}
//         placeholder="USC, GC, H1B, H4 EAD, OPT"
//         className={inputClass}
//       />
//     </Field>

//     <Field
//       label="Tax Terms"
//       hint="Separate multiple tax terms with commas."
//     >
//       <input
//         type="text"
//         name="taxTerm"
//         value={form.taxTerm}
//         onChange={handleChange}
//         placeholder="W2, C2C, 1099"
//         className={inputClass}
//       />
//     </Field>

//   </div>
// </section>
//               {/* SECTION 3 */}

//               <section>

//                 <div className="flex items-center gap-2 mb-5">
//                   <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
//                     <DollarSign size={16} />
//                   </div>

//                   <div>
//                     <h3 className={sectionTitleClass}>
//                       Compensation Details
//                     </h3>

//                     <p className="text-[10px] text-slate-400 mt-0.5">
//                       Define the proposed pay rate
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid sm:grid-cols-3 gap-4">

//                   <Field label="Pay Rate">
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       name="payRate"
//                       value={form.payRate}
//                       onChange={handleChange}
//                       placeholder="52"
//                       className={inputClass}
//                     />
//                   </Field>

//                   <Field label="Currency">
//                     <select
//                       name="currency"
//                       value={form.currency}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="USD">USD ($)</option>
//                       <option value="INR">INR (₹)</option>
//                       <option value="GBP">GBP (£)</option>
//                       <option value="EUR">EUR (€)</option>
//                       <option value="CAD">CAD ($)</option>
//                     </select>
//                   </Field>

//                   <Field label="Rate Type">
//                     <select
//                       name="rateType"
//                       value={form.rateType}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="Hourly">Hourly</option>
//                       <option value="Annual">Annual</option>
//                       <option value="Monthly">Monthly</option>
//                     </select>
//                   </Field>

//                 </div>

//               </section>

//               <div className="border-t border-slate-100" />

//               {/* SECTION 4 */}

//               <section>

//                 <div className="flex items-center gap-2 mb-5">
//                   <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
//                     <FileText size={16} />
//                   </div>

//                   <div>
//                     <h3 className={sectionTitleClass}>
//                       Requirement Description
//                     </h3>

//                     <p className="text-[10px] text-slate-400 mt-0.5">
//                       Responsibilities and candidate expectations
//                     </p>
//                   </div>
//                 </div>

//                 <Field
//                   label="Job Description"
//                   required
//                 >
//                   <textarea
//                     required
//                     name="jobDescription"
//                     value={form.jobDescription}
//                     onChange={handleChange}
//                     rows={6}
//                     placeholder="Describe the job responsibilities, technical requirements, qualifications and candidate expectations..."
//                     className={`${inputClass} resize-y leading-6`}
//                   />
//                 </Field>

//               </section>

//               <div className="border-t border-slate-100" />

//               {/* SECTION 5 */}

//               <section>

//                 <div className="flex items-center gap-2 mb-5">
//                   <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
//                     <CircleDot size={16} />
//                   </div>

//                   <div>
//                     <h3 className={sectionTitleClass}>
//                       Hiring Configuration
//                     </h3>

//                     <p className="text-[10px] text-slate-400 mt-0.5">
//                       Set the requirement status and priority
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid sm:grid-cols-2 gap-4">

//                   <Field label="Requirement Status">
//                     <select
//                       name="status"
//                       value={form.status}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="Active">Active</option>
//                       <option value="On Hold">On Hold</option>
//                       <option value="Closed">Closed</option>
//                     </select>
//                   </Field>

//                   <Field label="Hiring Priority">
//                     <select
//                       name="priority"
//                       value={form.priority}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="Low">Low</option>
//                       <option value="Medium">Medium</option>
//                       <option value="High">High</option>
//                       <option value="Urgent">Urgent</option>
//                     </select>
//                   </Field>

//                 </div>

//               </section>

//               {/* FORM ERROR */}

//               {modalError && (
//                 <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-700">
//                   <AlertCircle
//                     size={17}
//                     className="shrink-0 mt-0.5"
//                   />

//                   <p className="text-xs font-medium leading-5">
//                     {modalError}
//                   </p>
//                 </div>
//               )}

//             </div>

//             {/* FORM FOOTER */}

//             <div className="shrink-0 bg-white border-t border-slate-100 px-5 sm:px-7 py-4 flex items-center justify-between gap-3">

//               <p className="hidden sm:block text-[10px] text-slate-400">
//                 Fields marked * are required.
//               </p>

//               <div className="flex items-center gap-2 ml-auto">

//                 <button
//                   type="button"
//                   onClick={closeCreateModal}
//                   disabled={creating}
//                   className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={creating}
//                   className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm transition disabled:opacity-60"
//                 >
//                   {creating ? (
//                     <>
//                       <LoaderCircle
//                         size={15}
//                         className="animate-spin"
//                       />
//                       Creating...
//                     </>
//                   ) : (
//                     <>
//                       <Plus size={16} />
//                       Create Requirement
//                     </>
//                   )}
//                 </button>

//               </div>

//             </div>

//           </form>

//         </div>

//       )}

//       {/* ==========================================
//           REQUIREMENT DETAILS MODAL
//       ========================================== */}

//       {selectedJob && (

//         <div
//           className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) {
//               setSelectedJob(null);
//             }
//           }}
//         >

//           <div className="bg-white rounded-2xl w-full max-w-[620px] max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">

//             {/* DETAILS HEADER */}

//             <div className="px-5 sm:px-7 py-5 border-b border-slate-100 flex items-start justify-between gap-4">

//               <div className="min-w-0">

//                 <p className="text-[10px] uppercase tracking-[1.5px] font-bold text-emerald-700">
//                   Requirement Details
//                 </p>

//                 <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 break-words">
//                   {selectedJob.jobTitle}
//                 </h2>

//                 <p className="text-[10px] text-slate-400 mt-1">
//                   ID: {selectedJob._id?.slice(-8).toUpperCase()}
//                 </p>

//               </div>

//               <button
//                 onClick={() => setSelectedJob(null)}
//                 className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 transition shrink-0"
//               >
//                 <X size={20} />
//               </button>

//             </div>

//             {/* DETAILS CONTENT */}

//             <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">

//               {/* STATUS SUMMARY */}

//               <div className="flex flex-wrap items-center gap-2">

//                 <StatusBadge
//                   value={getDisplayStatus(selectedJob)}
//                 />

//                 <StatusBadge
//                   value={selectedJob.priority || "Medium"}
//                 />

//                 <span className="text-[10px] text-slate-400 ml-auto">
//                   Created: {formatDate(selectedJob.createdAt)}
//                 </span>

//               </div>

//               {/* INFORMATION GRID */}

//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

//                 <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
//                   <Building2
//                     size={17}
//                     className="text-slate-400"
//                   />

//                   <p className="text-[10px] text-slate-400 mt-3">
//                     Client
//                   </p>

//                   <p className="text-[11px] font-bold text-slate-800 mt-1 break-words">
//                     {selectedJob.clientName || "Confidential"}
//                   </p>
//                 </div>

//                 <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
//                   <MapPin
//                     size={17}
//                     className="text-slate-400"
//                   />

//                   <p className="text-[10px] text-slate-400 mt-3">
//                     Location
//                   </p>

//                   <p className="text-[11px] font-bold text-slate-800 mt-1 break-words">
//                     {selectedJob.location || "Not specified"}
//                   </p>
//                 </div>

//                 <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
//                   <Laptop
//                     size={17}
//                     className="text-slate-400"
//                   />

//                   <p className="text-[10px] text-slate-400 mt-3">
//                     Work Mode
//                   </p>

//                   <p className="text-[11px] font-bold text-slate-800 mt-1">
//                     {selectedJob.workMode || "Not specified"}
//                   </p>
//                 </div>

//                 <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
//                   <BriefcaseBusiness
//                     size={17}
//                     className="text-slate-400"
//                   />

//                   <p className="text-[10px] text-slate-400 mt-3">
//                     Experience
//                   </p>

//                   <p className="text-[11px] font-bold text-slate-800 mt-1">
//                     {getExperience(selectedJob)}
//                   </p>
//                 </div>

//                 <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
//                   <Users
//                     size={17}
//                     className="text-slate-400"
//                   />

//                   <p className="text-[10px] text-slate-400 mt-3">
//                     Openings
//                   </p>

//                   <p className="text-[11px] font-bold text-slate-800 mt-1">
//                     {selectedJob.openings || 1}
//                   </p>
//                 </div>

//                 <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
//                   <DollarSign
//                     size={17}
//                     className="text-slate-400"
//                   />

//                   <p className="text-[10px] text-slate-400 mt-3">
//                     Pay Rate
//                   </p>

//                   <p className="text-[11px] font-bold text-slate-800 mt-1 break-words">
//                     {selectedJob.payRate
//                       ? `${selectedJob.currency || "USD"} ${selectedJob.payRate} / ${selectedJob.rateType || "Hourly"}`
//                       : "Not specified"}
//                   </p>
//                 </div>

//               </div>

//               {/* EMPLOYMENT TYPE */}

//               <div className="flex items-center justify-between py-3 border-y border-slate-100">

//                 <span className="text-xs text-slate-500">
//                   Employment Type
//                 </span>

//                 <span className="text-xs font-bold text-slate-800">
//                   {selectedJob.employmentType || "Not specified"}
//                 </span>

//               </div>

//               {/* SUBMISSION SUMMARY */}

//               <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50/70 border border-blue-100">

//                 <div className="flex items-center gap-3">

//                   <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
//                     <Users size={17} />
//                   </div>

//                   <div>
//                     <p className="text-xs font-bold text-slate-800">
//                       Candidate Submissions
//                     </p>

//                     <p className="text-[10px] text-slate-500 mt-1">
//                       Total candidates submitted
//                     </p>
//                   </div>

//                 </div>

//                 <span className="text-xl font-extrabold text-blue-700">
//                   {selectedJob.submissionCount || 0}
//                 </span>

//               </div>

//               {/* SKILLS */}

//               <section>

//                 <h3 className="text-xs font-bold text-slate-900 mb-3">
//                   Required Technical Skills
//                 </h3>

//                 <div className="flex flex-wrap gap-2">

//                   {getSkills(selectedJob).length > 0 ? (
//                     getSkills(selectedJob).map((skill, index) => (
//                       <span
//                         key={`${skill}-${index}`}
//                         className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700"
//                       >
//                         {skill}
//                       </span>
//                     ))
//                   ) : (
//                     <p className="text-[11px] text-slate-400">
//                       No technical skills specified.
//                     </p>
//                   )}

//                 </div>

//               </section>

//               {/* DESCRIPTION */}

//               <section>

//                 <h3 className="text-xs font-bold text-slate-900 mb-3">
//                   Job Description
//                 </h3>

//                 <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">

//                   <p className="text-[11px] text-slate-600 leading-6 whitespace-pre-wrap break-words">
//                     {selectedJob.jobDescription ||
//                       "No description provided."}
//                   </p>

//                 </div>

//               </section>

//             </div>

//             {/* DETAILS FOOTER */}

//             <div className="shrink-0 px-5 sm:px-7 py-4 border-t border-slate-100 bg-white flex flex-col sm:flex-row gap-3">

//               <button
//                 type="button"
//                 onClick={() => openDeleteModal(selectedJob)}
//                 disabled={
//                   deleting ||
//                   (selectedJob.submissionCount || 0) > 0
//                 }
//                 title={
//                   (selectedJob.submissionCount || 0) > 0
//                     ? "Cannot delete a requirement with candidate submissions"
//                     : "Delete requirement"
//                 }
//                 className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
//               >
//                 <Trash2 size={15} />
//                 Delete Requirement
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setSelectedJob(null)}
//                 className="flex-1 px-4 py-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
//               >
//                 Close Details
//               </button>

//             </div>

//           </div>

//         </div>

//       )}

//       {/* ==========================================
//           DELETE CONFIRMATION MODAL
//       ========================================== */}

//       {deleteTarget && (

//         <div className="fixed inset-0 z-[120] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">

//           <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">

//             <div className="p-6 sm:p-7">

//               <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5">
//                 <Trash2 size={22} />
//               </div>

//               <h3 className="text-lg font-bold text-slate-900">
//                 Delete Requirement?
//               </h3>

//               <p className="text-xs text-slate-500 leading-6 mt-2">
//                 Are you sure you want to delete{" "}
//                 <span className="font-bold text-slate-800">
//                   {deleteTarget.jobTitle}
//                 </span>
//                 ? This action cannot be undone.
//               </p>

//               <div className="flex gap-3 mt-7">

//                 <button
//                   type="button"
//                   onClick={() => setDeleteTarget(null)}
//                   disabled={deleting}
//                   className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleDeleteJob}
//                   disabled={deleting}
//                   className="flex-1 px-4 py-3 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
//                 >
//                   {deleting ? (
//                     <>
//                       <LoaderCircle
//                         size={15}
//                         className="animate-spin"
//                       />
//                       Deleting...
//                     </>
//                   ) : (
//                     <>
//                       <Trash2 size={15} />
//                       Yes, Delete
//                     </>
//                   )}
//                 </button>

//               </div>

//             </div>

//             <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
//               <AlertCircle
//                 size={13}
//                 className="text-rose-500"
//               />

//               <span className="text-[10px] text-slate-500">
//                 This action permanently removes the requirement.
//               </span>
//             </div>

//           </div>

//         </div>

//       )}

//     </div>
//   );
// }










































import { useEffect, useMemo, useState, useCallback } from "react";

import {
  Search,
  Plus,
  Eye,
  MapPin,
  X,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  LoaderCircle,Share2,
  Trash2,
  Clock3,
  Users,
  Building2,
  SlidersHorizontal,
  ChevronDown,
  CalendarDays,
  DollarSign,
  Laptop,
  ShieldAlert,
  FileText,
  SearchX,
  CircleDot,
} from "lucide-react";

import { auth } from "../../../firebase";
import { onAuthStateChanged } from "firebase/auth";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const emptyForm = {
  jobTitle: "",
  clientName: "",
  location: "",
  experienceMin: "",
  experienceMax: "",
  workMode: "Remote",
  employmentType: "Contract",
  requiredSkills: "",
  jobDescription: "",
  payRate: "",
  rateType: "Hourly",
  currency: "USD",
  openings: 1,
  status: "Active",
  priority: "Medium",
    visaType: "",
  taxTerm: "",
};

const inputClass =
  "w-full mt-2 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-50";

const labelClass =
  "block text-[12px] font-semibold text-slate-700";

const sectionTitleClass =
  "text-sm font-bold text-slate-900";

const statusOptions = ["Active", "On Hold", "Closed"];

const getSkills = (job) => {
  if (Array.isArray(job?.requiredSkills)) {
    return job.requiredSkills;
  }

  if (typeof job?.requiredSkills === "string") {
    return job.requiredSkills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return [];
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getExperience(job) {
  const min = Number(job.experienceMin || 0);
  const max = Number(job.experienceMax || 0);

  if (min && max) return `${min}–${max} years`;
  if (min) return `${min}+ years`;
  if (max) return `Up to ${max} years`;

  return "Not specified";
}

function getDisplayStatus(job) {
  return job.priority === "Urgent" && job.status === "Active"
    ? "Urgent"
    : job.status || "Active";
}

function formatDate(date) {
  if (!date) return "Recently created";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Recently created";
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}


const generateSlug = (value = "") =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getJobShareUrl = (job) => {
  const slug = job.slug || generateSlug(job.jobTitle) || "job";

  return `https://techby.in/job-details/${slug}-${job._id}`;
};
// --------------------------------------------------
// STATUS BADGE
// --------------------------------------------------

function StatusBadge({ value }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Urgent: "bg-rose-50 text-rose-700 border-rose-100",
    "On Hold": "bg-amber-50 text-amber-700 border-amber-100",
    Closed: "bg-slate-100 text-slate-600 border-slate-200",
    High: "bg-orange-50 text-orange-700 border-orange-100",
    Medium: "bg-blue-50 text-blue-700 border-blue-100",
    Low: "bg-slate-100 text-slate-600 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold whitespace-nowrap ${
        styles[value] || styles.Active
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {value || "Active"}
    </span>
  );
}

// --------------------------------------------------
// STAT CARD
// --------------------------------------------------

function StatCard({
  icon: Icon,
  label,
  value,
  description,
  color = "emerald",
}) {
  const colors = {
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    rose: "bg-rose-50 text-rose-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] font-semibold text-slate-500">
          {label}
        </p>

        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            colors[color]
          }`}
        >
          <Icon size={19} />
        </div>
      </div>

      <p className="text-3xl font-extrabold text-slate-900 mt-4 tracking-tight">
        {value}
      </p>

      <p className="text-[11px] text-slate-400 mt-1">
        {description}
      </p>
    </div>
  );
}

// --------------------------------------------------
// FORM FIELD
// --------------------------------------------------

function Field({ label, children, required = false, hint }) {
  return (
    <div>
      <label className={labelClass}>
        {label}

        {required && (
          <span className="text-rose-500 ml-1">*</span>
        )}
      </label>

      {children}

      {hint && (
        <p className="text-[10px] text-slate-400 mt-1.5">
          {hint}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------
// MODAL HEADER
// --------------------------------------------------

function ModalHeader({
  eyebrow,
  title,
  description,
  onClose,
  disabled = false,
}) {
  return (
    <div className="sticky top-0 z-20 bg-white border-b border-slate-100 px-5 sm:px-7 py-5 flex items-start justify-between gap-4">
      <div>
        <p className="text-[10px] uppercase tracking-[1.5px] text-emerald-700 font-bold">
          {eyebrow}
        </p>

        <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
          {title}
        </h2>

        <p className="text-xs text-slate-500 mt-1">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        disabled={disabled}
        className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition disabled:opacity-40"
        aria-label="Close modal"
      >
        <X size={20} />
      </button>
    </div>
  );
}

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function JobRequirements() {
  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState("");
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [modalError, setModalError] = useState("");

  // --------------------------------------------------
  // FIREBASE AUTH
  // --------------------------------------------------

  const getFirebaseUser = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (auth.currentUser) {
        resolve(auth.currentUser);
        return;
      }

      let unsubscribe = () => {};

      unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          unsubscribe();

          if (user) {
            resolve(user);
          } else {
            reject(
              new Error(
                "Your session has expired. Please log in again."
              )
            );
          }
        },
        (authError) => {
          unsubscribe();
          reject(authError);
        }
      );
    });
  }, []);


  const handleShareJob = async (job) => {
  try {
    if (!job?._id) {
      throw new Error("Unable to generate requirement link.");
    }

    const shareUrl = getJobShareUrl(job);

    await navigator.clipboard.writeText(shareUrl);

    setSuccess("Job link copied successfully. You can now share it.");
    setError("");
  } catch (err) {
    console.error("Share job error:", err);

    setError(
      "Unable to copy the job link. Please check your browser permissions."
    );
  }
};
  // --------------------------------------------------
  // API HELPER
  // --------------------------------------------------

  const apiRequest = useCallback(
    async (endpoint, options = {}) => {
      if (!API_URL) {
        throw new Error("VITE_API_URL is not configured.");
      }

      const user = await getFirebaseUser();
      const token = await user.getIdToken();

      const response = await fetch(
        `${API_URL}/recruiter${endpoint}`,
        {
          ...options,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
          },
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const requestError = new Error(
          data.message ||
            data.error ||
            "Something went wrong."
        );

        requestError.status = response.status;
        requestError.code = data.code;

        throw requestError;
      }

      return data;
    },
    [getFirebaseUser]
  );

  // --------------------------------------------------
  // FETCH JOBS
  // --------------------------------------------------

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/jobs?limit=100");

      setJobs(
        Array.isArray(data.jobs) ? data.jobs : []
      );
    } catch (err) {
      console.error("Fetch jobs error:", err);

      setError(
        err.message || "Unable to load job requirements."
      );
    } finally {
      setLoading(false);
    }
  }, [apiRequest]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // --------------------------------------------------
  // SEARCH AND FILTER
  // --------------------------------------------------

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const skills = getSkills(job);

      const searchableText = [
        job.jobTitle,
        job.clientName,
        job.location,
        job._id,
        ...skills,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        search.toLowerCase().trim()
      );

      let matchesFilter = true;

      if (filter === "Urgent") {
        matchesFilter = job.priority === "Urgent";
      } else if (filter !== "All") {
        matchesFilter = job.status === filter;
      }

      return matchesSearch && matchesFilter;
    });
  }, [jobs, search, filter]);

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  const activeCount = jobs.filter(
    (job) => job.status === "Active"
  ).length;

  const urgentCount = jobs.filter(
    (job) =>
      job.priority === "Urgent" &&
      job.status === "Active"
  ).length;

  const holdCount = jobs.filter(
    (job) => job.status === "On Hold"
  ).length;

  // --------------------------------------------------
  // FORM HANDLING
  // --------------------------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setModalError("");
  };

  const openCreateModal = () => {
    setError("");
    setSuccess("");
    setModalError("");
    setForm(emptyForm);
    setShowModal(true);
  };

  const closeCreateModal = () => {
    if (creating) return;

    setShowModal(false);
    setForm(emptyForm);
    setModalError("");
  };

  // --------------------------------------------------
  // CREATE REQUIREMENT
  // --------------------------------------------------

  const createJob = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);
      setError("");
      setSuccess("");
      setModalError("");

      const minExperience = Number(
        form.experienceMin || 0
      );

      const maxExperience = Number(
        form.experienceMax || 0
      );

      const openings = Number(form.openings || 1);

      const payRate = form.payRate
        ? Number(form.payRate)
        : null;

      if (
        minExperience < 0 ||
        maxExperience < 0 ||
        maxExperience < minExperience
      ) {
        setModalError(
          "Please enter a valid experience range."
        );
        return;
      }

      if (!Number.isInteger(openings) || openings < 1) {
        setModalError(
          "Number of openings must be at least 1."
        );
        return;
      }

      if (payRate !== null && (!Number.isFinite(payRate) || payRate < 0)) {
        setModalError("Please enter a valid pay rate.");
        return;
      }

   const jobData = {
  jobTitle: form.jobTitle.trim(),
  clientName: form.clientName.trim(),
  location: form.location.trim(),

  experienceMin: minExperience,
  experienceMax: maxExperience,

  workMode: form.workMode,
  employmentType: form.employmentType,

  requiredSkills: form.requiredSkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean),

  jobDescription: form.jobDescription.trim(),

  payRate,
  rateType: form.rateType,
  currency: form.currency,

  openings,
  status: form.status,
  priority: form.priority,

  // New fields
  visaType: form.visaType
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean),

  taxTerm: form.taxTerm
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean),
};

      const data = await apiRequest("/jobs", {
        method: "POST",
        body: JSON.stringify(jobData),
      });

      if (!data.job) {
        throw new Error(
          "Requirement was submitted but the server returned no job details. Please refresh the list."
        );
      }

      setJobs((previous) => [
        {
          ...data.job,
          submissionCount:
            data.job.submissionCount || 0,
        },
        ...previous,
      ]);

      setSuccess("Requirement created successfully.");

      setForm(emptyForm);
      setShowModal(false);
      setModalError("");
    } catch (err) {
      console.error("Create job error:", err);

      setModalError(
        err.message || "Unable to create requirement."
      );
    } finally {
      setCreating(false);
    }
  };

  // --------------------------------------------------
  // UPDATE REQUIREMENT STATUS
  // --------------------------------------------------

  const handleStatusChange = async (job, newStatus) => {
    if (!newStatus || newStatus === job.status) return;

    try {
      setUpdatingStatus(job._id);
      setError("");
      setSuccess("");

      const data = await apiRequest(
        `/jobs/${job._id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!data.job) {
        throw new Error(
          "Server did not return the updated requirement."
        );
      }

      const updatedJob = {
        ...data.job,
        submissionCount:
          data.job.submissionCount ??
          job.submissionCount ??
          0,
      };

      setJobs((previous) =>
        previous.map((item) =>
          item._id === job._id ? updatedJob : item
        )
      );

      setSelectedJob((previous) =>
        previous?._id === job._id
          ? updatedJob
          : previous
      );

      setSuccess(
        `Requirement status changed to ${newStatus}.`
      );
    } catch (err) {
      console.error("Update status error:", err);

      setError(
        err.message ||
          "Unable to update requirement status."
      );
    } finally {
      setUpdatingStatus("");
    }
  };

  // --------------------------------------------------
  // DELETE REQUIREMENT
  // --------------------------------------------------

  const openDeleteModal = (job) => {
    if ((job.submissionCount || 0) > 0) {
      setError(
        "This requirement has candidate submissions. Close it instead of deleting it."
      );
      return;
    }

    setDeleteTarget(job);
  };

  const handleDeleteJob = async () => {
    if (!deleteTarget || deleting) return;

    try {
      setDeleting(true);
      setError("");
      setSuccess("");

      await apiRequest(`/jobs/${deleteTarget._id}`, {
        method: "DELETE",
      });

      setJobs((previous) =>
        previous.filter(
          (job) => job._id !== deleteTarget._id
        )
      );

      if (selectedJob?._id === deleteTarget._id) {
        setSelectedJob(null);
      }

      setDeleteTarget(null);

      setSuccess(
        "Requirement deleted successfully."
      );
    } catch (err) {
      console.error("Delete job error:", err);

      setError(
        err.message ||
          "Unable to delete requirement."
      );
    } finally {
      setDeleting(false);
    }
  };

  // --------------------------------------------------
  // CLEAR FILTERS
  // --------------------------------------------------

  const clearFilters = () => {
    setSearch("");
    setFilter("All");
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="w-full space-y-6 sm:space-y-7">

      {/* ==========================================
          PAGE HEADER
      ========================================== */}

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />

            <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-emerald-700">
              Recruitment Management
            </p>
          </div>

          <h1 className="text-[25px] sm:text-[30px] font-extrabold tracking-tight text-slate-900">
            Job Requirements
          </h1>

          <p className="text-[12px] sm:text-[13px] text-slate-500 mt-1.5">
            Manage client requirements, monitor hiring activity and track open positions.
          </p>
        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={fetchJobs}
            disabled={loading}
            className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-bold hover:bg-slate-50 hover:border-slate-300 transition disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />

            Refresh
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm shadow-emerald-600/20 transition"
          >
            <Plus size={17} strokeWidth={2.5} />

            Create Requirement
          </button>

        </div>
      </div>

      {/* ==========================================
          ALERTS
      ========================================== */}

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700">
          <AlertCircle
            size={18}
            className="shrink-0 mt-0.5"
          />

          <p className="text-xs font-medium flex-1 leading-5">
            {error}
          </p>

          <button
            onClick={() => setError("")}
            className="shrink-0 hover:text-rose-900"
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700">
          <CheckCircle2
            size={18}
            className="shrink-0 mt-0.5"
          />

          <p className="text-xs font-medium flex-1 leading-5">
            {success}
          </p>

          <button
            onClick={() => setSuccess("")}
            className="shrink-0 hover:text-emerald-900"
            aria-label="Dismiss success"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ==========================================
          STATISTICS
      ========================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        <StatCard
          icon={BriefcaseBusiness}
          label="Total Requirements"
          value={jobs.length}
          description="All requirements in your workspace"
          color="emerald"
        />

        <StatCard
          icon={CheckCircle2}
          label="Active Requirements"
          value={activeCount}
          description="Currently open for submissions"
          color="blue"
        />

        <StatCard
          icon={ShieldAlert}
          label="Urgent Hiring"
          value={urgentCount}
          description="Active priority requirements"
          color="rose"
        />

        <StatCard
          icon={Clock3}
          label="On Hold"
          value={holdCount}
          description="Temporarily paused requirements"
          color="amber"
        />

      </div>

      {/* ==========================================
          REQUIREMENTS TABLE
      ========================================== */}

      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        {/* TABLE HEADER */}

        <div className="px-5 sm:px-6 py-5 border-b border-slate-100">

          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[15px] font-bold text-slate-900">
                  All Requirements
                </h2>

                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">
                  {jobs.length}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 mt-1">
                Review and manage your recruitment pipeline.
              </p>
            </div>

            {/* SEARCH AND FILTER */}

            <div className="flex flex-col sm:flex-row gap-2.5">

              <div className="relative flex-1 sm:w-[260px]">

                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search title, client, skills..."
                  className="w-full pl-10 pr-9 py-3 rounded-xl border border-slate-200 text-xs text-slate-700 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X size={15} />
                  </button>
                )}

              </div>

              <div className="relative">

                <SlidersHorizontal
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="appearance-none w-full sm:w-[155px] pl-9 pr-9 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Urgent">Urgent</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Closed">Closed</option>
                </select>

                <ChevronDown
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

              </div>

            </div>
          </div>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px] text-left">

            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">

                {[
                  "Job Requirement",
                  "Client",
                  "Location",
                  "Experience",
                  "Submissions",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-[10px] font-bold uppercase tracking-[1px] text-slate-500 whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}

              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {/* LOADING */}

              {loading ? (
                <tr>
                  <td colSpan={7} className="py-20 text-center">

                    <div className="flex flex-col items-center">
                      <LoaderCircle
                        size={28}
                        className="animate-spin text-emerald-600"
                      />

                      <p className="text-xs font-semibold text-slate-600 mt-4">
                        Loading requirements
                      </p>

                      <p className="text-[11px] text-slate-400 mt-1">
                        Fetching your recruitment data...
                      </p>
                    </div>

                  </td>
                </tr>

              ) : filteredJobs.length > 0 ? (

                filteredJobs.map((job) => (

                  <tr
                    key={job._id}
                    className="group hover:bg-slate-50/70 transition-colors"
                  >

                    {/* JOB TITLE */}

                    <td className="px-5 py-4">

                      <div className="flex items-start gap-3">

                        <div className="w-9 h-9 shrink-0 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                          <BriefcaseBusiness size={17} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[12px] font-bold text-slate-800 max-w-[190px] truncate group-hover:text-emerald-700 transition">
                            {job.jobTitle}
                          </p>

                          <p className="text-[10px] text-slate-400 mt-1">
                            ID: {job._id?.slice(-8).toUpperCase() || "N/A"}
                          </p>
                        </div>

                      </div>

                    </td>

                    {/* CLIENT */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                        <Building2
                          size={14}
                          className="text-slate-400 shrink-0"
                        />

                        <span className="max-w-[140px] truncate">
                          {job.clientName || "Confidential Client"}
                        </span>
                      </div>

                    </td>

                    {/* LOCATION */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                        <MapPin
                          size={14}
                          className="text-slate-400 shrink-0"
                        />

                        <span className="max-w-[130px] truncate">
                          {job.location || "Not specified"}
                        </span>
                      </div>

                    </td>

                    {/* EXPERIENCE */}

                    <td className="px-5 py-4">

                      <span className="text-[11px] font-medium text-slate-700">
                        {getExperience(job)}
                      </span>

                    </td>

                    {/* SUBMISSIONS */}

                    <td className="px-5 py-4">

                      <div className="inline-flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                          <Users size={14} />
                        </div>

                        <span className="text-xs font-bold text-slate-800">
                          {job.submissionCount || 0}
                        </span>
                      </div>

                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">

                      <div className="flex flex-col items-start gap-2">

                        <StatusBadge
                          value={getDisplayStatus(job)}
                        />

                        <div className="relative">

                          <select
                            value={job.status || "Active"}
                            disabled={updatingStatus === job._id}
                            onChange={(e) =>
                              handleStatusChange(
                                job,
                                e.target.value
                              )
                            }
                            className="appearance-none bg-white border border-slate-200 rounded-lg text-[10px] font-semibold text-slate-600 pl-2.5 pr-7 py-1.5 outline-none focus:border-emerald-500 disabled:opacity-50 cursor-pointer"
                          >
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>

                          <ChevronDown
                            size={11}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                          />

                        </div>

                        {updatingStatus === job._id && (
                          <span className="text-[9px] text-emerald-600 flex items-center gap-1">
                            <LoaderCircle
                              size={11}
                              className="animate-spin"
                            />
                            Updating...
                          </span>
                        )}

                      </div>

                    </td>

                    {/* ACTION */}

                    <td className="px-5 py-4">

                     <div className="flex items-center gap-2">

  <button
    type="button"
    onClick={() => {
      setError("");
      setSelectedJob(job);
    }}
    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition"
  >
    <Eye size={14} />
    View Details
  </button>

  <button
    type="button"
    onClick={() => handleShareJob(job)}
    title="Copy public job link"
    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition"
  >
    <Share2 size={15} />
  </button>

</div>

                    </td>

                  </tr>

                ))

              ) : (

                /* EMPTY STATE */

                <tr>
                  <td colSpan={7} className="py-20 text-center">

                    <div className="flex flex-col items-center max-w-sm mx-auto px-5">

                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                        <SearchX size={26} />
                      </div>

                      <h3 className="text-sm font-bold text-slate-800 mt-4">
                        {jobs.length === 0
                          ? "No requirements yet"
                          : "No matching requirements"}
                      </h3>

                      <p className="text-[11px] text-slate-400 mt-2 leading-5">
                        {jobs.length === 0
                          ? "Start building your recruitment pipeline by creating your first job requirement."
                          : "Try changing your search keyword or filters to find what you are looking for."}
                      </p>

                      {jobs.length === 0 ? (
                        <button
                          onClick={openCreateModal}
                          className="mt-5 inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-emerald-700 transition"
                        >
                          <Plus size={15} />
                          Create Requirement
                        </button>
                      ) : (
                        <button
                          onClick={clearFilters}
                          className="mt-5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                        >
                          Clear Search & Filters
                        </button>
                      )}

                    </div>

                  </td>
                </tr>

              )}

            </tbody>
          </table>

        </div>

        {/* TABLE FOOTER */}

        <div className="px-5 sm:px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

          <p className="text-[10px] text-slate-400">
            Showing{" "}
            <span className="font-bold text-slate-600">
              {filteredJobs.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-600">
              {jobs.length}
            </span>{" "}
            requirements
          </p>

          <p className="text-[10px] text-slate-400">
            Data is synchronized with your recruiter workspace.
          </p>

        </div>

      </section>

      {/* ==========================================
          CREATE REQUIREMENT MODAL
      ========================================== */}

      {showModal && (

        <div
          className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !creating
            ) {
              closeCreateModal();
            }
          }}
        >

          <form
            onSubmit={createJob}
            className="bg-white rounded-2xl w-full max-w-[760px] max-h-[94vh] flex flex-col shadow-2xl overflow-hidden"
          >

            <ModalHeader
              eyebrow="NEW REQUIREMENT"
              title="Create Job Requirement"
              description="Enter the client and position details to publish a requirement."
              onClose={closeCreateModal}
              disabled={creating}
            />

            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">

              {/* SECTION 1 */}

              <section>

                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <BriefcaseBusiness size={16} />
                  </div>

                  <div>
                    <h3 className={sectionTitleClass}>
                      Position Information
                    </h3>

                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Basic details about the hiring requirement
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">

                  <Field
                    label="Job Title"
                    required
                  >
                    <input
                      required
                      name="jobTitle"
                      value={form.jobTitle}
                      onChange={handleChange}
                      placeholder="Senior Databricks Engineer"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Client Name">
                    <input
                      name="clientName"
                      value={form.clientName}
                      onChange={handleChange}
                      placeholder="State Street"
                      className={inputClass}
                    />
                  </Field>

                  <Field
                    label="Job Location"
                    required
                  >
                    <input
                      required
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="Boston, MA"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Work Mode">
                    <select
                      name="workMode"
                      value={form.workMode}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Remote">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Onsite">On-site</option>
                    </select>
                  </Field>

                  <Field label="Employment Type">
                    <select
                      name="employmentType"
                      value={form.employmentType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Contract">Contract</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract-to-Hire">
                        Contract-to-Hire
                      </option>
                    </select>
                  </Field>

                  <Field label="Number of Openings">
                    <input
                      type="number"
                      min="1"
                      step="1"
                      name="openings"
                      value={form.openings}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </Field>

                </div>

              </section>

              <div className="border-t border-slate-100" />

              {/* SECTION 2 */}

              <section>

                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Users size={16} />
                  </div>

                  <div>
                    <h3 className={sectionTitleClass}>
                      Experience & Skills
                    </h3>

                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Define the candidate profile
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">

                  <Field label="Minimum Experience (Years)">
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      name="experienceMin"
                      value={form.experienceMin}
                      onChange={handleChange}
                      placeholder="5"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Maximum Experience (Years)">
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      name="experienceMax"
                      value={form.experienceMax}
                      onChange={handleChange}
                      placeholder="10"
                      className={inputClass}
                    />
                  </Field>

                </div>

                <div className="mt-4">

                  <Field
                    label="Required Technical Skills"
                    hint="Separate each skill with a comma."
                  >
                    <textarea
                      name="requiredSkills"
                      value={form.requiredSkills}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Databricks, PySpark, Python, SQL, Azure"
                      className={`${inputClass} resize-y`}
                    />
                  </Field>

                </div>

              </section>

              <div className="border-t border-slate-100" />

<div className="border-t border-slate-100" />

{/* VISA & TAX TERMS */}

<section>
  <div className="flex items-center gap-2 mb-5">
    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
      <ShieldAlert size={16} />
    </div>

    <div>
      <h3 className={sectionTitleClass}>
        Work Authorization & Tax Terms
      </h3>

      <p className="text-[10px] text-slate-400 mt-0.5">
        Specify eligible visa categories and engagement terms
      </p>
    </div>
  </div>

  <div className="grid sm:grid-cols-2 gap-4">

    <Field
      label="Accepted Visa Types"
      hint="Separate multiple visa types with commas."
    >
      <input
        type="text"
        name="visaType"
        value={form.visaType}
        onChange={handleChange}
        placeholder="USC, GC, H1B, H4 EAD, OPT"
        className={inputClass}
      />
    </Field>

    <Field
      label="Tax Terms"
      hint="Separate multiple tax terms with commas."
    >
      <input
        type="text"
        name="taxTerm"
        value={form.taxTerm}
        onChange={handleChange}
        placeholder="W2, C2C, 1099"
        className={inputClass}
      />
    </Field>

  </div>
</section>
              {/* SECTION 3 */}

              <section>

                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                    <DollarSign size={16} />
                  </div>

                  <div>
                    <h3 className={sectionTitleClass}>
                      Compensation Details
                    </h3>

                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Define the proposed pay rate
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">

                  <Field label="Pay Rate">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      name="payRate"
                      value={form.payRate}
                      onChange={handleChange}
                      placeholder="52"
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Currency">
                    <select
                      name="currency"
                      value={form.currency}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="INR">INR (₹)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="CAD">CAD ($)</option>
                    </select>
                  </Field>

                  <Field label="Rate Type">
                    <select
                      name="rateType"
                      value={form.rateType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Hourly">Hourly</option>
                      <option value="Annual">Annual</option>
                      <option value="Monthly">Monthly</option>
                    </select>
                  </Field>

                </div>

              </section>

              <div className="border-t border-slate-100" />

              {/* SECTION 4 */}

              <section>

                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
                    <FileText size={16} />
                  </div>

                  <div>
                    <h3 className={sectionTitleClass}>
                      Requirement Description
                    </h3>

                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Responsibilities and candidate expectations
                    </p>
                  </div>
                </div>

                <Field
                  label="Job Description"
                  required
                >
                  <textarea
                    required
                    name="jobDescription"
                    value={form.jobDescription}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Describe the job responsibilities, technical requirements, qualifications and candidate expectations..."
                    className={`${inputClass} resize-y leading-6`}
                  />
                </Field>

              </section>

              <div className="border-t border-slate-100" />

              {/* SECTION 5 */}

              <section>

                <div className="flex items-center gap-2 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                    <CircleDot size={16} />
                  </div>

                  <div>
                    <h3 className={sectionTitleClass}>
                      Hiring Configuration
                    </h3>

                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Set the requirement status and priority
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">

                  <Field label="Requirement Status">
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Active">Active</option>
                      <option value="On Hold">On Hold</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </Field>

                  <Field label="Hiring Priority">
                    <select
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </Field>

                </div>

              </section>

              {/* FORM ERROR */}

              {modalError && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-700">
                  <AlertCircle
                    size={17}
                    className="shrink-0 mt-0.5"
                  />

                  <p className="text-xs font-medium leading-5">
                    {modalError}
                  </p>
                </div>
              )}

            </div>

            {/* FORM FOOTER */}

            <div className="shrink-0 bg-white border-t border-slate-100 px-5 sm:px-7 py-4 flex items-center justify-between gap-3">

              <p className="hidden sm:block text-[10px] text-slate-400">
                Fields marked * are required.
              </p>

              <div className="flex items-center gap-2 ml-auto">

                <button
                  type="button"
                  onClick={closeCreateModal}
                  disabled={creating}
                  className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm transition disabled:opacity-60"
                >
                  {creating ? (
                    <>
                      <LoaderCircle
                        size={15}
                        className="animate-spin"
                      />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      Create Requirement
                    </>
                  )}
                </button>

              </div>

            </div>

          </form>

        </div>

      )}

      {/* ==========================================
          REQUIREMENT DETAILS MODAL
      ========================================== */}

      {selectedJob && (

        <div
          className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedJob(null);
            }
          }}
        >

          <div className="bg-white rounded-2xl w-full max-w-[620px] max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">

            {/* DETAILS HEADER */}

            <div className="px-5 sm:px-7 py-5 border-b border-slate-100 flex items-start justify-between gap-4">

              <div className="min-w-0">

                <p className="text-[10px] uppercase tracking-[1.5px] font-bold text-emerald-700">
                  Requirement Details
                </p>

                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 break-words">
                  {selectedJob.jobTitle}
                </h2>

                <p className="text-[10px] text-slate-400 mt-1">
                  ID: {selectedJob._id?.slice(-8).toUpperCase()}
                </p>

              </div>

              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 transition shrink-0"
              >
                <X size={20} />
              </button>

            </div>

            {/* DETAILS CONTENT */}

            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">

              {/* STATUS SUMMARY */}

              <div className="flex flex-wrap items-center gap-2">

                <StatusBadge
                  value={getDisplayStatus(selectedJob)}
                />

                <StatusBadge
                  value={selectedJob.priority || "Medium"}
                />

                <span className="text-[10px] text-slate-400 ml-auto">
                  Created: {formatDate(selectedJob.createdAt)}
                </span>

              </div>

              {/* INFORMATION GRID */}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <Building2
                    size={17}
                    className="text-slate-400"
                  />

                  <p className="text-[10px] text-slate-400 mt-3">
                    Client
                  </p>

                  <p className="text-[11px] font-bold text-slate-800 mt-1 break-words">
                    {selectedJob.clientName || "Confidential"}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <MapPin
                    size={17}
                    className="text-slate-400"
                  />

                  <p className="text-[10px] text-slate-400 mt-3">
                    Location
                  </p>

                  <p className="text-[11px] font-bold text-slate-800 mt-1 break-words">
                    {selectedJob.location || "Not specified"}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <Laptop
                    size={17}
                    className="text-slate-400"
                  />

                  <p className="text-[10px] text-slate-400 mt-3">
                    Work Mode
                  </p>

                  <p className="text-[11px] font-bold text-slate-800 mt-1">
                    {selectedJob.workMode || "Not specified"}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <BriefcaseBusiness
                    size={17}
                    className="text-slate-400"
                  />

                  <p className="text-[10px] text-slate-400 mt-3">
                    Experience
                  </p>

                  <p className="text-[11px] font-bold text-slate-800 mt-1">
                    {getExperience(selectedJob)}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <Users
                    size={17}
                    className="text-slate-400"
                  />

                  <p className="text-[10px] text-slate-400 mt-3">
                    Openings
                  </p>

                  <p className="text-[11px] font-bold text-slate-800 mt-1">
                    {selectedJob.openings || 1}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <DollarSign
                    size={17}
                    className="text-slate-400"
                  />

                  <p className="text-[10px] text-slate-400 mt-3">
                    Pay Rate
                  </p>

                  <p className="text-[11px] font-bold text-slate-800 mt-1 break-words">
                    {selectedJob.payRate
                      ? `${selectedJob.currency || "USD"} ${selectedJob.payRate} / ${selectedJob.rateType || "Hourly"}`
                      : "Not specified"}
                  </p>
                </div>

              </div>

              {/* EMPLOYMENT TYPE */}

              <div className="flex items-center justify-between py-3 border-y border-slate-100">

                <span className="text-xs text-slate-500">
                  Employment Type
                </span>

                <span className="text-xs font-bold text-slate-800">
                  {selectedJob.employmentType || "Not specified"}
                </span>

              </div>

              {/* SUBMISSION SUMMARY */}

              <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50/70 border border-blue-100">

                <div className="flex items-center gap-3">

                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Users size={17} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Candidate Submissions
                    </p>

                    <p className="text-[10px] text-slate-500 mt-1">
                      Total candidates submitted
                    </p>
                  </div>

                </div>

                <span className="text-xl font-extrabold text-blue-700">
                  {selectedJob.submissionCount || 0}
                </span>

              </div>

              {/* SKILLS */}

              <section>

                <h3 className="text-xs font-bold text-slate-900 mb-3">
                  Required Technical Skills
                </h3>

                <div className="flex flex-wrap gap-2">

                  {getSkills(selectedJob).length > 0 ? (
                    getSkills(selectedJob).map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      No technical skills specified.
                    </p>
                  )}

                </div>

              </section>

              {/* DESCRIPTION */}

              <section>

                <h3 className="text-xs font-bold text-slate-900 mb-3">
                  Job Description
                </h3>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">

                  <p className="text-[11px] text-slate-600 leading-6 whitespace-pre-wrap break-words">
                    {selectedJob.jobDescription ||
                      "No description provided."}
                  </p>

                </div>

              </section>

            </div>

            {/* DETAILS FOOTER */}

           <div className="shrink-0 px-5 sm:px-7 py-4 border-t border-slate-100 bg-white flex flex-col sm:flex-row gap-3">

  <button
    type="button"
    onClick={() => handleShareJob(selectedJob)}
    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-blue-200 text-blue-600 text-xs font-bold hover:bg-blue-50 transition"
  >
    <Share2 size={15} />
    Share Requirement
  </button>

  <button
    type="button"
    onClick={() => openDeleteModal(selectedJob)}
    disabled={
      deleting ||
      (selectedJob.submissionCount || 0) > 0
    }
    title={
      (selectedJob.submissionCount || 0) > 0
        ? "Cannot delete a requirement with candidate submissions"
        : "Delete requirement"
    }
    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
  >
    <Trash2 size={15} />
    Delete Requirement
  </button>

  <button
    type="button"
    onClick={() => setSelectedJob(null)}
    className="flex-1 px-4 py-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
  >
    Close Details
  </button>

</div>

          </div>

        </div>

      )}

      {/* ==========================================
          DELETE CONFIRMATION MODAL
      ========================================== */}

      {deleteTarget && (

        <div className="fixed inset-0 z-[120] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">

          <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl overflow-hidden">

            <div className="p-6 sm:p-7">

              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5">
                <Trash2 size={22} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                Delete Requirement?
              </h3>

              <p className="text-xs text-slate-500 leading-6 mt-2">
                Are you sure you want to delete{" "}
                <span className="font-bold text-slate-800">
                  {deleteTarget.jobTitle}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="flex gap-3 mt-7">

                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  disabled={deleting}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDeleteJob}
                  disabled={deleting}
                  className="flex-1 px-4 py-3 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {deleting ? (
                    <>
                      <LoaderCircle
                        size={15}
                        className="animate-spin"
                      />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={15} />
                      Yes, Delete
                    </>
                  )}
                </button>

              </div>

            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
              <AlertCircle
                size={13}
                className="text-rose-500"
              />

              <span className="text-[10px] text-slate-500">
                This action permanently removes the requirement.
              </span>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

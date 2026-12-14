// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   BriefcaseBusiness,
//   Mail,
//   LockKeyhole,
//   UserRound,
//   Building2,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   ArrowLeft,
//   ShieldCheck,
//   Users,
//   CheckCircle2,
//   AlertCircle,
//   Loader2,
//   Globe2,
//   FileCheck2,
//   Sparkles,
//   ChevronRight,
// } from "lucide-react";

// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   sendPasswordResetEmail,
//   updateProfile,
//   signOut,
//   onAuthStateChanged,
// } from "firebase/auth";

// import { auth } from "../../../firebase";
// import Footer from "../../components/Footer";
// import Navbar from "../../components/Navbar";

// const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// // =====================================
// // REUSABLE INPUT
// // =====================================
// const Input = ({ label, icon: Icon, loading, required = true, ...props }) => (
//   <label className="block">
//     <span className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
//       {label}
//     </span>

//     <div className="relative">
//       <Icon
//         size={17}
//         className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//       />

//       <input
//         {...props}
//         required={required}
//         disabled={loading}
//         className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
//       />
//     </div>
//   </label>
// );

// // =====================================
// // REUSABLE PASSWORD
// // =====================================
// const Password = ({ label, value, onChange, visible, toggle, loading }) => (
//   <label className="block">
//     <span className="mb-2 block text-sm font-semibold text-slate-700">
//       {label}
//     </span>

//     <div className="relative">
//       <LockKeyhole
//         size={17}
//         className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//       />

//       <input
//         type={visible ? "text" : "password"}
//         value={value}
//         onChange={onChange}
//         required
//         disabled={loading}
//         minLength={8}
//         placeholder="Enter your password"
//         className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
//       />

//       <button
//         type="button"
//         onClick={toggle}
//         disabled={loading}
//         aria-label={visible ? "Hide password" : "Show password"}
//         className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
//       >
//         {visible ? <EyeOff size={17} /> : <Eye size={17} />}
//       </button>
//     </div>
//   </label>
// );

// // =====================================
// // SUBMIT BUTTON
// // =====================================
// const SubmitButton = ({ loading, children }) => (
//   <button
//     type="submit"
//     disabled={loading}
//     className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
//   >
//     {loading ? (
//       <>
//         <Loader2 size={18} className="animate-spin" />
//         Please wait...
//       </>
//     ) : (
//       <>
//         {children}
//         <ArrowRight
//           size={17}
//           className="transition group-hover:translate-x-1"
//         />
//       </>
//     )}
//   </button>
// );

// // =====================================
// // MAIN COMPONENT
// // =====================================
// export default function RecruiterAuth() {
//   const navigate = useNavigate();

//   const [page, setPage] = useState("login");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Automatic session verification state
//   const [sessionChecking, setSessionChecking] = useState(true);

//   const [login, setLogin] = useState({
//     email: "",
//     password: "",
//   });

//   const [signup, setSignup] = useState({
//     name: "",
//     personalEmail: "",
//     workEmail: "",
//     company: "",
//     phone: "",
//     jobTitle: "US IT Recruiter",
//     linkedinUrl: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [forgotEmail, setForgotEmail] = useState("");

//   const [message, setMessage] = useState("");
//   const [messageType, setMessageType] = useState("success");

//   // =====================================
//   // PAGE CHANGE
//   // =====================================
//   const changePage = (value) => {
//     setPage(value);
//     setMessage("");
//     setMessageType("success");
//     setShowPassword(false);
//     setShowConfirm(false);
//   };

//   const showFeedback = (text, type = "success") => {
//     setMessage(text);
//     setMessageType(type);
//   };

//   // =====================================
//   // EMAIL VALIDATION
//   // =====================================
//   const isValidEmail = (email) =>
//     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

//   // =====================================
//   // BACKEND API HELPER
//   // =====================================
//   const recruiterRequest = async (endpoint, token, options = {}) => {
//     if (!API_URL) {
//       throw new Error("API URL is not configured. Please check VITE_API_URL.");
//     }

//     const response = await fetch(`${API_URL}/recruiters${endpoint}`, {
//       ...options,
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//         ...options.headers,
//       },
//     });

//     let data = {};

//     try {
//       data = await response.json();
//     } catch {
//       data = {};
//     }

//     if (!response.ok) {
//       const error = new Error(
//         data.message || "Something went wrong. Please try again.",
//       );

//       error.status = response.status;
//       error.code = data.code;

//       throw error;
//     }

//     return data;
//   };

//   // =====================================
//   // AUTOMATIC RECRUITER SESSION CHECK
//   // =====================================
//   useEffect(() => {
//     let active = true;

//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       if (!active) return;

//       if (!user) {
//         setSessionChecking(false);
//         return;
//       }

//       try {
//         // Get current Firebase ID token.
//         // Firebase refreshes an expired ID token when the
//         // underlying Firebase session is still valid.
//         const token = await user.getIdToken();

//         if (!active) return;

//         // Verify recruiter profile in MongoDB.
//         const data = await recruiterRequest("/me", token);

//         if (!active) return;

//         if (data.recruiter?.status === "suspended") {
//           await signOut(auth);

//           if (!active) return;

//           setSessionChecking(false);
//           showFeedback(
//             "Your recruiter account has been suspended. Please contact support.",
//             "error",
//           );

//           return;
//         }

//         // Valid recruiter: go directly to dashboard.
//         navigate("/recruiter", { replace: true });
//       } catch (error) {
//         if (!active) return;

//         console.error("Automatic recruiter session verification error:", error);

//         // Clear invalid or unauthorized sessions.
//         if (error.status === 401 || error.status === 403) {
//           try {
//             await signOut(auth);
//           } catch (signOutError) {
//             console.error("Session cleanup error:", signOutError);
//           }
//         }

//         if (!active) return;

//         // Allow user to use login page.
//         setSessionChecking(false);
//       }
//     });

//     return () => {
//       active = false;
//       unsubscribe();
//     };
//   }, [navigate]);

//   // =====================================
//   // LOGIN
//   // =====================================
//   const handleLogin = async (e) => {
//     e.preventDefault();

//     setLoading(true);
//     setMessage("");

//     try {
//       const result = await signInWithEmailAndPassword(
//         auth,
//         login.email.trim().toLowerCase(),
//         login.password,
//       );

//       const token = await result.user.getIdToken(true);

//       // Verify recruiter profile in MongoDB.
//       const data = await recruiterRequest("/me", token);

//       if (data.recruiter?.status === "suspended") {
//         await signOut(auth);

//         throw new Error(
//           "Your recruiter account has been suspended. Please contact support.",
//         );
//       }

//       showFeedback("Login successful. Redirecting...");

//       navigate("/recruiter", { replace: true });
//     } catch (error) {
//       console.error("Recruiter login error:", error);

//       if (error.status === 401 || error.status === 403) {
//         try {
//           await signOut(auth);
//         } catch (signOutError) {
//           console.error(signOutError);
//         }
//       }

//       let errorMessage = "Unable to sign in. Please try again.";

//       if (error.code === "auth/invalid-credential") {
//         errorMessage = "Invalid personal email or password.";
//       } else if (error.code === "auth/user-disabled") {
//         errorMessage = "This Firebase account has been disabled.";
//       } else if (error.code === "auth/too-many-requests") {
//         errorMessage = "Too many attempts. Please try again later.";
//       } else if (error.code === "auth/network-request-failed") {
//         errorMessage = "Network error. Please check your connection.";
//       } else if (error.status === 403) {
//         errorMessage = "This account is not registered as a TechBy recruiter.";
//       } else if (error.status === 401) {
//         errorMessage =
//           "Your session could not be verified. Please log in again.";
//       } else {
//         errorMessage = error.message || errorMessage;
//       }

//       showFeedback(errorMessage, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =====================================
//   // SIGNUP
//   // =====================================

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     const payload = {
//       name: signup.name.trim(),
//       personalEmail: signup.personalEmail.trim().toLowerCase(),
//       workEmail: signup.workEmail.trim().toLowerCase(),
//       companyName: signup.company.trim(),
//       phone: signup.phone.trim(),
//       jobTitle: signup.jobTitle.trim(),
//       linkedinUrl: signup.linkedinUrl.trim(),
//     };

//     // All profile fields are mandatory
//     for (const [field, value] of Object.entries(payload)) {
//       if (!value) {
//         showFeedback(
//           `Please complete the ${field.replace(/([A-Z])/g, " $1").toLowerCase()} field.`,
//           "error",
//         );
//         return;
//       }
//     }

//     if (payload.name.length < 2) {
//       showFeedback("Full name must contain at least 2 characters.", "error");
//       return;
//     }

//     if (!isValidEmail(payload.personalEmail)) {
//       showFeedback("Enter a valid personal email.", "error");
//       return;
//     }

//     if (!isValidEmail(payload.workEmail)) {
//       showFeedback("Enter a valid official work email.", "error");
//       return;
//     }

//     if (!/^[+]?[0-9\s()-]{7,20}$/.test(payload.phone)) {
//       showFeedback("Enter a valid phone number.", "error");
//       return;
//     }

//     try {
//       const linkedin = new URL(payload.linkedinUrl);

//       if (!["linkedin.com", "www.linkedin.com"].includes(linkedin.hostname)) {
//         showFeedback("Enter a valid LinkedIn profile URL.", "error");
//         return;
//       }
//     } catch {
//       showFeedback("Enter a valid LinkedIn profile URL.", "error");
//       return;
//     }

//     if (signup.password.length < 8) {
//       showFeedback("Password must contain at least 8 characters.", "error");
//       return;
//     }

//     if (signup.password !== signup.confirmPassword) {
//       showFeedback("Passwords do not match.", "error");
//       return;
//     }

//     setLoading(true);

//     let firebaseUser = null;

//     try {
//       const result = await createUserWithEmailAndPassword(
//         auth,
//         payload.personalEmail,
//         signup.password,
//       );

//       firebaseUser = result.user;

//       await updateProfile(firebaseUser, {
//         displayName: payload.name,
//       });

//       const token = await firebaseUser.getIdToken(true);

//       const data = await recruiterRequest("/register", token, {
//         method: "POST",
//         body: JSON.stringify({
//           name: payload.name,
//           workEmail: payload.workEmail,
//           companyName: payload.companyName,
//           phone: payload.phone,
//           jobTitle: payload.jobTitle,
//           linkedinUrl: payload.linkedinUrl,
//         }),
//       });

//       if (!data.success || !data.recruiter) {
//         throw new Error("Recruiter registration could not be completed.");
//       }

//       showFeedback("Account created successfully. Redirecting...");

//       navigate("/recruiter", { replace: true });
//     } catch (error) {
//       console.error("Recruiter signup error:", error);

//       if (firebaseUser) {
//         try {
//           await signOut(auth);
//         } catch (signOutError) {
//           console.error("Sign out error:", signOutError);
//         }
//       }

//       let errorMessage = error.message || "Account creation failed.";

//       if (error.code === "auth/email-already-in-use") {
//         errorMessage =
//           "This personal email is already registered. Please sign in.";
//       } else if (error.code === "auth/weak-password") {
//         errorMessage = "Please choose a stronger password.";
//       } else if (error.code === "auth/invalid-email") {
//         errorMessage = "Please enter a valid email address.";
//       }

//       showFeedback(errorMessage, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =====================================
//   // FORGOT PASSWORD
//   // =====================================
//   const handleForgot = async (e) => {
//     e.preventDefault();

//     setMessage("");

//     if (!isValidEmail(forgotEmail)) {
//       showFeedback("Please enter a valid personal email.", "error");
//       return;
//     }

//     setLoading(true);

//     try {
//       await sendPasswordResetEmail(auth, forgotEmail.trim().toLowerCase());

//       showFeedback(
//         "If an account exists for this email, a password reset link will be sent. Please check your inbox.",
//       );
//     } catch (error) {
//       console.error("Password reset error:", error);

//       let errorMessage = "Unable to send reset email. Please try again.";

//       if (error.code === "auth/invalid-email") {
//         errorMessage = "Please enter a valid email address.";
//       } else if (error.code === "auth/too-many-requests") {
//         errorMessage = "Too many attempts. Please try again later.";
//       } else if (error.code === "auth/network-request-failed") {
//         errorMessage = "Network error. Please check your connection.";
//       }

//       showFeedback(errorMessage, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =====================================
//   // SESSION LOADING SCREEN
//   // =====================================
//   if (sessionChecking) {
//     return (
//       <>
//         <Navbar />
//         <div className="flex min-h-screen flex-col bg-[#f7faf9]">
//           <main className="flex flex-1 h-full items-center justify-center px-5 pt-24">
//             <div className="text-center">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
//                 <Loader2 size={28} className="animate-spin text-emerald-600" />
//               </div>

//               <h2 className="mt-5 text-lg font-bold text-slate-900">
//                 Checking your session
//               </h2>

//               <p className="mt-2 text-sm text-slate-500">
//                 Please wait while we verify your recruiter account.
//               </p>
//             </div>
//           </main>

//           <Footer />
//         </div>
//       </>
//     );
//   }

//   // =====================================
//   // MAIN PAGE
//   // =====================================
//   return (
//     <>
//       <Navbar />
//       <div className="min-h-screen mt-5 bg-[#f7faf9] text-slate-800">
//         <main className="relative overflow-hidden">
//           {/* BACKGROUND DECORATION */}
//           <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
//           <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

//           <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
//             <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
//               {/* LEFT INFORMATION PANEL */}
//               <section className="relative hidden min-h-[700px] overflow-hidden rounded-[30px] bg-[#102b26] p-10 text-white shadow-2xl shadow-emerald-950/10 lg:flex lg:flex-col lg:justify-between xl:p-14">
//                 <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.08]" />
//                 <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-white/[0.08]" />
//                 <div className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-3xl" />

//                 <div className="relative z-10">
//                   <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-emerald-300">
//                     <Sparkles size={14} />
//                     Built for Recruiters
//                   </div>

//                   <div className="mt-12 max-w-xl">
//                     <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
//                       Your recruitment workflow,
//                       <span className="mt-2 block text-emerald-400">
//                         all in one place.
//                       </span>
//                     </h1>

//                     <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
//                       Welcome to TechBy Recruit. Manage job requirements, track
//                       candidate submissions and collaborate with vendors through
//                       one organized workspace.
//                     </p>
//                   </div>

//                   <div className="mt-12 space-y-4">
//                     <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
//                       <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
//                         <BriefcaseBusiness size={22} />
//                       </div>

//                       <div>
//                         <h3 className="text-sm font-bold">
//                           Job Requirement Management
//                         </h3>
//                         <p className="mt-1 text-xs leading-5 text-slate-400">
//                           Organize your openings and track requirement progress.
//                         </p>
//                       </div>

//                       <ArrowRight
//                         className="ml-auto text-slate-500"
//                         size={17}
//                       />
//                     </div>

//                     <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
//                       <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
//                         <Users size={22} />
//                       </div>

//                       <div>
//                         <h3 className="text-sm font-bold">
//                           Candidate & Vendor Tracking
//                         </h3>
//                         <p className="mt-1 text-xs leading-5 text-slate-400">
//                           Keep submissions and vendor coordination organized.
//                         </p>
//                       </div>

//                       <ArrowRight
//                         className="ml-auto text-slate-500"
//                         size={17}
//                       />
//                     </div>

//                     <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
//                       <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
//                         <FileCheck2 size={22} />
//                       </div>

//                       <div>
//                         <h3 className="text-sm font-bold">
//                           Submission Status Updates
//                         </h3>
//                         <p className="mt-1 text-xs leading-5 text-slate-400">
//                           Follow candidate progress through each hiring stage.
//                         </p>
//                       </div>

//                       <ArrowRight
//                         className="ml-auto text-slate-500"
//                         size={17}
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="relative z-10 mt-12 border-t border-white/10 pt-7">
//                   <div className="flex items-center gap-3">
//                     <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-emerald-300">
//                       <ShieldCheck size={20} />
//                     </div>

//                     <div>
//                       <p className="text-sm font-bold">
//                         Secure Recruiter Workspace
//                       </p>
//                       <p className="mt-1 text-xs text-slate-400">
//                         Your account access is protected with secure
//                         authentication.
//                       </p>
//                     </div>
//                   </div>

//                   <p className="mt-7 text-xs text-slate-500">
//                     © {new Date().getFullYear()} TechBy. All rights reserved.
//                   </p>
//                 </div>
//               </section>

//               {/* RIGHT AUTHENTICATION PANEL */}
//               <section
//                 id="auth"
//                 className="flex min-w-0 items-center justify-center rounded-[28px] border border-slate-200/80 bg-white px-5 py-9 shadow-xl shadow-slate-900/[0.04] sm:px-10 sm:py-12 xl:px-14"
//               >
//                 <div className="w-full max-w-md">
//                   {/* MOBILE BRAND */}
//                   <div className="mb-9 flex items-center gap-3 lg:hidden">
//                     <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#102b26] text-emerald-400">
//                       <BriefcaseBusiness size={22} />
//                     </div>

//                     <div>
//                       <span className="text-xl font-extrabold text-slate-900">
//                         TechBy<span className="text-emerald-600">.</span>
//                       </span>
//                       <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
//                         Recruit Workspace
//                       </p>
//                     </div>
//                   </div>

//                   {/* LOGIN */}
//                   {page === "login" && (
//                     <>
//                       <div className="mb-8">
//                         <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
//                           <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                           RECRUITER WORKSPACE
//                         </div>

//                         <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
//                           Welcome back
//                         </h2>

//                         <p className="mt-3 text-sm leading-6 text-slate-500">
//                           Sign in to access your recruiter dashboard and manage
//                           your recruitment activities.
//                         </p>
//                       </div>

//                       <form onSubmit={handleLogin} className="space-y-5">
//                         <Input
//                           label="Personal Email"
//                           icon={Mail}
//                           loading={loading}
//                           type="email"
//                           autoComplete="username"
//                           placeholder="yourname@gmail.com"
//                           value={login.email}
//                           onChange={(e) =>
//                             setLogin({ ...login, email: e.target.value })
//                           }
//                         />

//                         <Password
//                           label="Password"
//                           value={login.password}
//                           onChange={(e) =>
//                             setLogin({ ...login, password: e.target.value })
//                           }
//                           visible={showPassword}
//                           toggle={() => setShowPassword(!showPassword)}
//                           loading={loading}
//                         />

//                         <div className="flex justify-end">
//                           <button
//                             type="button"
//                             disabled={loading}
//                             onClick={() => {
//                               setForgotEmail(login.email);
//                               changePage("forgot");
//                             }}
//                             className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 hover:underline"
//                           >
//                             Forgot password?
//                           </button>
//                         </div>

//                         <SubmitButton loading={loading}>
//                           Sign In to Workspace
//                         </SubmitButton>
//                       </form>

//                       <div className="my-8 flex items-center gap-4">
//                         <div className="h-px flex-1 bg-slate-100" />
//                         <span className="text-xs font-medium text-slate-400">
//                           NEW TO TECHBY?
//                         </span>
//                         <div className="h-px flex-1 bg-slate-100" />
//                       </div>

//                       <button
//                         type="button"
//                         disabled={loading}
//                         onClick={() => changePage("signup")}
//                         className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
//                       >
//                         Create Recruiter Account
//                         <ArrowRight size={16} />
//                       </button>

//                       <p className="mt-5 text-center text-xs leading-5 text-slate-400">
//                         Use your registered personal email to sign in.
//                       </p>
//                     </>
//                   )}

//                   {/* SIGNUP */}
//                   {page === "signup" && (
//                     <>
//                       <div className="mb-7">
//                         <button
//                           type="button"
//                           disabled={loading}
//                           onClick={() => changePage("login")}
//                           className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
//                         >
//                           <ArrowLeft size={16} />
//                           Back to sign in
//                         </button>

//                         <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
//                           <Sparkles size={13} />
//                           JOIN TECHBY RECRUIT
//                         </div>

//                         <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
//                           Create your account
//                         </h2>

//                         <p className="mt-2 text-sm leading-6 text-slate-500">
//                           Set up your recruiter profile to get started.
//                         </p>
//                       </div>

//                       <form onSubmit={handleSignup} className="space-y-4">
//                         <Input
//                           label="Full Name"
//                           icon={UserRound}
//                           loading={loading}
//                           type="text"
//                           autoComplete="name"
//                           placeholder="Enter your full name"
//                           value={signup.name}
//                           onChange={(e) =>
//                             setSignup({ ...signup, name: e.target.value })
//                           }
//                         />

//                         <Input
//                           label="Personal Email (Login Email)"
//                           icon={Mail}
//                           loading={loading}
//                           type="email"
//                           autoComplete="email"
//                           placeholder="yourname@gmail.com"
//                           value={signup.personalEmail}
//                           onChange={(e) =>
//                             setSignup({
//                               ...signup,
//                               personalEmail: e.target.value,
//                             })
//                           }
//                         />

//                         <Input
//                           label="Official Work Email"
//                           icon={Mail}
//                           loading={loading}
//                           type="email"
//                           placeholder="you@company.com"
//                           value={signup.workEmail}
//                           onChange={(e) =>
//                             setSignup({ ...signup, workEmail: e.target.value })
//                           }
//                         />

//                         <Input
//                           label="Company Name"
//                           icon={Building2}
//                           loading={loading}
//                           type="text"
//                           autoComplete="organization"
//                           placeholder="Enter staffing company name"
//                           value={signup.company}
//                           onChange={(e) =>
//                             setSignup({ ...signup, company: e.target.value })
//                           }
//                         />

//                         <Input
//                           label="Professional Title / Role"
//                           icon={BriefcaseBusiness}
//                           loading={loading}
//                           type="text"
//                           placeholder="US IT Recruiter"
//                           value={signup.jobTitle}
//                           onChange={(e) =>
//                             setSignup({ ...signup, jobTitle: e.target.value })
//                           }
//                         />

//                         <Password
//                           label="Create Password"
//                           value={signup.password}
//                           onChange={(e) =>
//                             setSignup({ ...signup, password: e.target.value })
//                           }
//                           visible={showPassword}
//                           toggle={() => setShowPassword(!showPassword)}
//                           loading={loading}
//                         />

//                         <Password
//                           label="Confirm Password"
//                           value={signup.confirmPassword}
//                           onChange={(e) =>
//                             setSignup({
//                               ...signup,
//                               confirmPassword: e.target.value,
//                             })
//                           }
//                           visible={showConfirm}
//                           toggle={() => setShowConfirm(!showConfirm)}
//                           loading={loading}
//                         />

//                         <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
//                           <div className="flex items-start gap-2.5">
//                             <ShieldCheck
//                               size={18}
//                               className="mt-0.5 shrink-0 text-emerald-600"
//                             />
//                             <p className="text-xs leading-5 text-emerald-800">
//                               All recruiter details are mandatory. Please
//                               provide accurate professional information to
//                               access your TechBy Recruit workspace.
//                             </p>
//                           </div>
//                         </div>

//                         <SubmitButton loading={loading}>
//                           Create Recruiter Account
//                         </SubmitButton>
//                       </form>

//                       <p className="mt-6 text-center text-sm text-slate-500">
//                         Already have an account?{" "}
//                         <button
//                           type="button"
//                           disabled={loading}
//                           onClick={() => changePage("login")}
//                           className="font-bold text-emerald-700 hover:underline"
//                         >
//                           Sign in
//                         </button>
//                       </p>
//                     </>
//                   )}

//                   {/* FORGOT PASSWORD */}
//                   {page === "forgot" && (
//                     <>
//                       <button
//                         type="button"
//                         disabled={loading}
//                         onClick={() => changePage("login")}
//                         className="mb-9 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
//                       >
//                         <ArrowLeft size={16} />
//                         Back to sign in
//                       </button>

//                       <div className="mb-8">
//                         <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
//                           <LockKeyhole size={25} />
//                         </div>

//                         <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
//                           Reset your password
//                         </h2>

//                         <p className="mt-3 text-sm leading-6 text-slate-500">
//                           Enter the personal email associated with your TechBy
//                           recruiter account. We will send you a password reset
//                           link.
//                         </p>
//                       </div>

//                       <form onSubmit={handleForgot} className="space-y-5">
//                         <Input
//                           label="Registered Personal Email"
//                           icon={Mail}
//                           loading={loading}
//                           type="email"
//                           autoComplete="email"
//                           placeholder="yourname@gmail.com"
//                           value={forgotEmail}
//                           onChange={(e) => setForgotEmail(e.target.value)}
//                         />

//                         <SubmitButton loading={loading}>
//                           Send Password Reset Link
//                         </SubmitButton>
//                       </form>

//                       <p className="mt-6 text-center text-xs leading-5 text-slate-400">
//                         For security, we do not disclose whether an email
//                         address is registered.
//                       </p>
//                     </>
//                   )}

//                   {/* FEEDBACK MESSAGE */}
//                   {message && (
//                     <div
//                       role="alert"
//                       aria-live="polite"
//                       className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
//                         messageType === "error"
//                           ? "border-red-200 bg-red-50 text-red-700"
//                           : "border-emerald-200 bg-emerald-50 text-emerald-800"
//                       }`}
//                     >
//                       {messageType === "error" ? (
//                         <AlertCircle size={18} className="mt-0.5 shrink-0" />
//                       ) : (
//                         <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
//                       )}

//                       <span>{message}</span>
//                     </div>
//                   )}

//                   {/* SECURITY NOTE */}
//                   <div className="mt-9 border-t border-slate-100 pt-6">
//                     <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
//                       <ShieldCheck size={16} className="text-emerald-600" />
//                       Secure Recruiter Authentication
//                     </div>

//                     <p className="mt-3 text-center text-xs leading-5 text-slate-400">
//                       Your account is protected through Firebase Authentication.
//                     </p>
//                   </div>
//                 </div>
//               </section>
//             </div>

//             {/* MOBILE FEATURE STRIP */}
//             <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
//               <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
//                 <BriefcaseBusiness
//                   size={19}
//                   className="shrink-0 text-emerald-600"
//                 />
//                 <span className="text-xs font-semibold text-slate-700">
//                   Manage Requirements
//                 </span>
//               </div>

//               <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
//                 <Users size={19} className="shrink-0 text-emerald-600" />
//                 <span className="text-xs font-semibold text-slate-700">
//                   Track Submissions
//                 </span>
//               </div>

//               <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
//                 <ShieldCheck size={19} className="shrink-0 text-emerald-600" />
//                 <span className="text-xs font-semibold text-slate-700">
//                   Secure Workspace
//                 </span>
//               </div>
//             </div>
//           </div>
//         </main>

//         <Footer />
//       </div>
//     </>
//   );
// }





















import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import {
  BriefcaseBusiness,
  Mail,
  LockKeyhole,
  UserRound,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Users,
  Loader2,
  FileCheck2,
  Sparkles,
  Phone,

  MessageSquareText,
} from "lucide-react";

import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../../../firebase";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const SUPPORT_EMAIL = "support@techby.in";

const Input = ({
  label,
  icon: Icon = Mail,
  loading = false,
  required = true,
  ...props
}) => (
  <label className="block">
    <span className="mb-2 block text-sm font-semibold text-slate-700">
      {label}
    </span>
    <div className="relative">
      <Icon
        size={17}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        {...props}
        required={required}
        disabled={loading}
        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </div>
  </label>
);

const Password = ({ label, value, onChange, visible, toggle, loading }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-semibold text-slate-700">
      {label}
    </span>
    <div className="relative">
      <LockKeyhole
        size={17}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        required
        disabled={loading}
        autoComplete="current-password"
        placeholder="Enter your password"
        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
      />
      <button
        type="button"
        onClick={toggle}
        disabled={loading}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
      >
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  </label>
);

const SubmitButton = ({ loading, children }) => (
  <button
    type="submit"
    disabled={loading}
    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
  >
    {loading ? (
      <>
        <Loader2 size={18} className="animate-spin" />
        Please wait...
      </>
    ) : (
      <>
        {children}
        <ArrowRight size={17} className="transition group-hover:translate-x-1" />
      </>
    )}
  </button>
);

export default function RecruiterAuth() {
  const navigate = useNavigate();

  const [page, setPage] = useState("login");
  const [loading, setLoading] = useState(false);
  const [sessionChecking, setSessionChecking] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [forgotEmail, setForgotEmail] = useState("");
  const [request, setRequest] = useState({
    name: "",
    personalEmail: "",
    workEmail: "",
    company: "",
    phone: "",
    jobTitle: "US IT Recruiter",
    message: "",
  });

  const changePage = (nextPage) => {
    setPage(nextPage);
    setShowPassword(false);
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const recruiterRequest = async (endpoint, token) => {
    if (!API_URL) {
      throw new Error("API URL is not configured. Please check VITE_API_URL.");
    }

    const response = await fetch(`${API_URL}/recruiters${endpoint}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      const error = new Error(
        data.message || "Unable to verify recruiter account."
      );
      error.status = response.status;
      throw error;
    }
    return data;
  };

  // Existing Firebase sessions are checked against the recruiter record.
  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!active) return;

      if (!user) {
        setSessionChecking(false);
        return;
      }

      try {
        const token = await user.getIdToken();
        if (!active) return;

        const data = await recruiterRequest("/me", token);
        if (!active) return;

        if (data.recruiter?.status === "suspended") {
          await signOut(auth);
          if (!active) return;
          setSessionChecking(false);
          toast.error("Your recruiter account is suspended. Please contact support.");
          return;
        }

        navigate("/recruiter", { replace: true });
      } catch (error) {
        if (!active) return;
        console.error("Recruiter session verification error:", error);

        if (error.status === 401 || error.status === 403) {
          try {
            await signOut(auth);
          } catch (signOutError) {
            console.error("Session cleanup error:", signOutError);
          }
        }

        if (active) setSessionChecking(false);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [navigate]);

  const handleLogin = async (event) => {
    event.preventDefault();

    const email = login.email.trim().toLowerCase();
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid personal email.");
      return;
    }

    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        login.password
      );
      const token = await result.user.getIdToken(true);
      const data = await recruiterRequest("/me", token);

      if (data.recruiter?.status === "suspended") {
        await signOut(auth);
        throw new Error("Your recruiter account is suspended. Please contact support.");
      }

      toast.success("Login successful. Redirecting...");
      navigate("/recruiter", { replace: true });
    } catch (error) {
      console.error("Recruiter login error:", error);

      if (error.status === 401 || error.status === 403) {
        try {
          await signOut(auth);
        } catch (signOutError) {
          console.error("Sign out error:", signOutError);
        }
      }

      let message = error.message || "Unable to sign in. Please try again.";
      if (error.code === "auth/invalid-credential") {
        message = "Invalid personal email or password.";
      } else if (error.code === "auth/user-disabled") {
        message = "This account has been disabled. Please contact support.";
      } else if (error.code === "auth/too-many-requests") {
        message = "Too many attempts. Please try again later.";
      } else if (error.code === "auth/network-request-failed") {
        message = "Network error. Please check your connection.";
      } else if (error.status === 403) {
        message = "This account does not have an active TechBy recruiter profile. Please request access.";
      }
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // This creates a pre-filled email; it does not create a Firebase account.
  const handleAccessRequest = (event) => {
    event.preventDefault();

    const details = {
      name: request.name.trim(),
      personalEmail: request.personalEmail.trim().toLowerCase(),
      workEmail: request.workEmail.trim().toLowerCase(),
      company: request.company.trim(),
      phone: request.phone.trim(),
      jobTitle: request.jobTitle.trim(),
  
      message: request.message.trim(),
    };

    if (Object.values(details).some((value) => !value)) {
      toast.error("Please complete all fields before requesting access.");
      return;
    }
    if (details.name.length < 2) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!isValidEmail(details.personalEmail) || !isValidEmail(details.workEmail)) {
      toast.error("Please enter valid personal and official work email addresses.");
      return;
    }
    if (!/^[+]?[0-9\s()-]{7,20}$/.test(details.phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

  

    const subject = `TechBy Recruiter Access Request - ${details.name}`;
    const body = [
      "Hello TechBy Support,",
      "",
      "I would like to request access to the TechBy Recruiter Workspace. Please review my details below.",
      "",
      `Full Name: ${details.name}`,
      `Personal Email (Login Email): ${details.personalEmail}`,
      `Official Work Email: ${details.workEmail}`,
      `Company Name: ${details.company}`,
      `Phone Number: ${details.phone}`,
      `Professional Title / Role: ${details.jobTitle}`,
      `LinkedIn Profile: ${details.linkedinUrl}`,
      "",
      "Additional Information:",
      details.message,
      "",
      "Please let me know if any additional information is required.",
      "",
      "Thank you,",
      details.name,
    ].join("\n");

    const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    toast.success("Your email app should open with the access request. Please send the email to complete your request.", {
      duration: 6000,
    });
  };

  const handleForgot = async (event) => {
    event.preventDefault();
    const email = forgotEmail.trim().toLowerCase();

    if (!isValidEmail(email)) {
      toast.error("Please enter a valid personal email.");
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success("If an account exists for this email, a password reset link will be sent.");
    } catch (error) {
      console.error("Password reset error:", error);
      let message = "Unable to send reset email. Please try again.";
      if (error.code === "auth/invalid-email") message = "Please enter a valid email address.";
      else if (error.code === "auth/too-many-requests") message = "Too many attempts. Please try again later.";
      else if (error.code === "auth/network-request-failed") message = "Network error. Please check your connection.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (sessionChecking) {
    return (
      <>
        <Toaster position="top-right" />
        <Navbar />
        <div className="flex min-h-screen flex-col bg-[#f7faf9]">
          <main className="flex flex-1 items-center justify-center px-5 pt-24">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
                <Loader2 size={28} className="animate-spin text-emerald-600" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-slate-900">
                Checking your session
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Please wait while we verify your recruiter account.
              </p>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: "12px",
            fontSize: "13px",
            fontWeight: 600,
          },
        }}
      />
      <Navbar />

      <div className="mt-5 min-h-screen bg-[#f7faf9] text-slate-800">
        <main className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
            <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              {/* Recruiter workspace information panel */}
              <section className="relative hidden min-h-[700px] overflow-hidden rounded-[30px] bg-[#102b26] p-10 text-white shadow-2xl shadow-emerald-950/10 lg:flex lg:flex-col lg:justify-between xl:p-14">
                <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.08]" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-white/[0.08]" />
                <div className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-3xl" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-emerald-300">
                    <Sparkles size={14} />
                    Built for Recruiters
                  </div>

                  <div className="mt-12 max-w-xl">
                    <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
                      Your recruitment workflow,
                      <span className="mt-2 block text-emerald-400">
                        all in one place.
                      </span>
                    </h1>
                    <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
                      Welcome to TechBy Recruit. Manage job requirements, track
                      candidate submissions and collaborate with vendors through
                      one organized workspace.
                    </p>
                  </div>

                  <div className="mt-12 space-y-4">
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                        <BriefcaseBusiness size={22} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">Job Requirement Management</h3>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          Organize your openings and track requirement progress.
                        </p>
                      </div>
                      <ArrowRight className="ml-auto text-slate-500" size={17} />
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                        <Users size={22} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">Candidate & Vendor Tracking</h3>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          Keep submissions and vendor coordination organized.
                        </p>
                      </div>
                      <ArrowRight className="ml-auto text-slate-500" size={17} />
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                        <FileCheck2 size={22} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold">Submission Status Updates</h3>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          Follow candidate progress through each hiring stage.
                        </p>
                      </div>
                      <ArrowRight className="ml-auto text-slate-500" size={17} />
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-12 border-t border-white/10 pt-7">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-emerald-300">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Secure Recruiter Workspace</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Access is reviewed and provided by the TechBy team.
                      </p>
                    </div>
                  </div>
                  <p className="mt-7 text-xs text-slate-500">
                    © {new Date().getFullYear()} TechBy. All rights reserved.
                  </p>
                </div>
              </section>

              {/* Authentication and access request panel */}
              <section
                id="auth"
                className="flex min-w-0 items-center justify-center rounded-[28px] border border-slate-200/80 bg-white px-5 py-9 shadow-xl shadow-slate-900/[0.04] sm:px-10 sm:py-12 xl:px-14"
              >
                <div className="w-full max-w-md">
                  <div className="mb-9 flex items-center gap-3 lg:hidden">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#102b26] text-emerald-400">
                      <BriefcaseBusiness size={22} />
                    </div>
                    <div>
                      <span className="text-xl font-extrabold text-slate-900">
                        TechBy<span className="text-emerald-600">.</span>
                      </span>
                      <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
                        Recruit Workspace
                      </p>
                    </div>
                  </div>

                  {page === "login" && (
                    <>
                      <div className="mb-8">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          RECRUITER WORKSPACE
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                          Welcome back
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          Sign in using the credentials provided by the TechBy
                          team to access your recruiter workspace.
                        </p>
                      </div>

                      <form onSubmit={handleLogin} className="space-y-5">
                        <Input
                          label="Personal Email"
                          icon={Mail}
                          loading={loading}
                          type="email"
                          autoComplete="username"
                          placeholder="yourname@gmail.com"
                          value={login.email}
                          onChange={(event) =>
                            setLogin({ ...login, email: event.target.value })
                          }
                        />
                        <Password
                          label="Password"
                          value={login.password}
                          onChange={(event) =>
                            setLogin({ ...login, password: event.target.value })
                          }
                          visible={showPassword}
                          toggle={() => setShowPassword((value) => !value)}
                          loading={loading}
                        />
                        <div className="flex justify-end">
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() => {
                              setForgotEmail(login.email);
                              changePage("forgot");
                            }}
                            className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 hover:underline"
                          >
                            Forgot password?
                          </button>
                        </div>
                        <SubmitButton loading={loading}>
                          Sign In to Workspace
                        </SubmitButton>
                      </form>

                      <div className="my-8 flex items-center gap-4">
                        <div className="h-px flex-1 bg-slate-100" />
                        <span className="text-xs font-medium text-slate-400">
                          NEW TO TECHBY RECRUIT?
                        </span>
                        <div className="h-px flex-1 bg-slate-100" />
                      </div>

                      <button
                        type="button"
                        onClick={() => changePage("request")}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 py-3.5 text-sm font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50"
                      >
                        <UserRound size={17} />
                        Request Access
                        <ArrowRight size={16} />
                      </button>

                      <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                        TechBy reviews access requests before issuing recruiter
                        login credentials.
                      </p>
                    </>
                  )}

                  {page === "request" && (
                    <>
                      <div className="mb-7">
                        <button
                          type="button"
                          onClick={() => changePage("login")}
                          className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
                        >
                          <ArrowLeft size={16} />
                          Back to sign in
                        </button>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                          <ShieldCheck size={14} />
                          ACCESS BY APPROVAL
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                          Request recruiter access
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          Share your professional details. Our team will review
                          your request and contact you about workspace credentials.
                        </p>
                      </div>

                      <form onSubmit={handleAccessRequest} className="space-y-4">
                        <Input
                          label="Full Name"
                          icon={UserRound}
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your full name"
                          value={request.name}
                          onChange={(event) =>
                            setRequest({ ...request, name: event.target.value })
                          }
                        />
                        <Input
                          label="Personal Email"
                          icon={Mail}
                          type="email"
                          autoComplete="email"
                          placeholder="yourname@gmail.com"
                          value={request.personalEmail}
                          onChange={(event) =>
                            setRequest({ ...request, personalEmail: event.target.value })
                          }
                        />
                        <Input
                          label="Official Work Email"
                          icon={Mail}
                          type="email"
                          placeholder="you@company.com"
                          value={request.workEmail}
                          onChange={(event) =>
                            setRequest({ ...request, workEmail: event.target.value })
                          }
                        />
                        <Input
                          label="Company Name"
                          icon={Building2}
                          type="text"
                          autoComplete="organization"
                          placeholder="Enter staffing company name"
                          value={request.company}
                          onChange={(event) =>
                            setRequest({ ...request, company: event.target.value })
                          }
                        />
                        <Input
                          label="Phone Number"
                          icon={Phone}
                          type="tel"
                          autoComplete="tel"
                          placeholder="Enter your contact number"
                          value={request.phone}
                          onChange={(event) =>
                            setRequest({ ...request, phone: event.target.value })
                          }
                        />
                        <Input
                          label="Professional Title / Role"
                          icon={BriefcaseBusiness}
                          type="text"
                          placeholder="US IT Recruiter"
                          value={request.jobTitle}
                          onChange={(event) =>
                            setRequest({ ...request, jobTitle: event.target.value })
                          }
                        />
                  

                        <label className="block">
                          <span className="mb-2 block text-sm font-semibold text-slate-700">
                            Tell us about your recruitment requirements
                          </span>
                          <div className="relative">
                            <MessageSquareText
                              size={17}
                              className="absolute left-4 top-4 text-slate-400"
                            />
                            <textarea
                              required
                              rows={4}
                              disabled={loading}
                              value={request.message}
                              onChange={(event) =>
                                setRequest({ ...request, message: event.target.value })
                              }
                              placeholder="Briefly describe your recruiting work, hiring needs, or why you need access."
                              className="w-full resize-y rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60"
                            />
                          </div>
                        </label>

                        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                          <div className="flex items-start gap-2.5">
                            <ShieldCheck
                              size={18}
                              className="mt-0.5 shrink-0 text-emerald-600"
                            />
                            <p className="text-xs leading-5 text-emerald-800">
                              Your details will be sent to{" "}
                              <strong>{SUPPORT_EMAIL}</strong> for review.
                              Submitting a request does not automatically create
                              an account or guarantee access.
                            </p>
                          </div>
                        </div>

                        <SubmitButton loading={false}>
                          Prepare Access Request Email
                        </SubmitButton>
                      </form>

                      <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                        Your email application will open with the request filled
                        in. You must press Send to submit it.
                      </p>
                    </>
                  )}

                  {page === "forgot" && (
                    <>
                      <button
                        type="button"
                        onClick={() => changePage("login")}
                        className="mb-9 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
                      >
                        <ArrowLeft size={16} />
                        Back to sign in
                      </button>
                      <div className="mb-8">
                        <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                          <LockKeyhole size={25} />
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                          Reset your password
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          Enter the personal email associated with your TechBy
                          recruiter account. We will send you a password reset link.
                        </p>
                      </div>
                      <form onSubmit={handleForgot} className="space-y-5">
                        <Input
                          label="Registered Personal Email"
                          icon={Mail}
                          loading={loading}
                          type="email"
                          autoComplete="email"
                          placeholder="yourname@gmail.com"
                          value={forgotEmail}
                          onChange={(event) => setForgotEmail(event.target.value)}
                        />
                        <SubmitButton loading={loading}>
                          Send Password Reset Link
                        </SubmitButton>
                      </form>
                      <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                        For security, we do not disclose whether an email address
                        is registered.
                      </p>
                    </>
                  )}

                  <div className="mt-9 border-t border-slate-100 pt-6">
                    <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
                      <ShieldCheck size={16} className="text-emerald-600" />
                      Secure Recruiter Authentication
                    </div>
                    <p className="mt-3 text-center text-xs leading-5 text-slate-400">
                      Recruiter access is managed by the TechBy team.
                    </p>
                    <p className="mt-3 text-center text-xs text-slate-400">
                      Need help?{" "}
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="font-semibold text-emerald-700 hover:underline"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <BriefcaseBusiness size={19} className="shrink-0 text-emerald-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Manage Requirements
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <Users size={19} className="shrink-0 text-emerald-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Track Submissions
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <ShieldCheck size={19} className="shrink-0 text-emerald-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Secure Workspace
                </span>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

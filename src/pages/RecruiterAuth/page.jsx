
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
// const Input = ({
//   label,
//   icon: Icon,
//   loading,
//   required = true,
//   ...props
// }) => (
//   <label className="block">
//     <span className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
//       {label}
//       {!required && (
//         <span className="text-xs font-medium text-slate-400">
//           Optional
//         </span>
//       )}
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
// const Password = ({
//   label,
//   value,
//   onChange,
//   visible,
//   toggle,
//   loading,
// }) => (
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
//       throw new Error(
//         "API URL is not configured. Please check VITE_API_URL."
//       );
//     }

//     const response = await fetch(
//       `${API_URL}/recruiters${endpoint}`,
//       {
//         ...options,
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//           ...options.headers,
//         },
//       }
//     );

//     let data = {};

//     try {
//       data = await response.json();
//     } catch {
//       data = {};
//     }

//     if (!response.ok) {
//       const error = new Error(
//         data.message || "Something went wrong. Please try again."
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
//             "error"
//           );

//           return;
//         }

//         // Valid recruiter: go directly to dashboard.
//         navigate("/recruiter", { replace: true });
//       } catch (error) {
//         if (!active) return;

//         console.error(
//           "Automatic recruiter session verification error:",
//           error
//         );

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
//         login.password
//       );

//       const token = await result.user.getIdToken(true);

//       // Verify recruiter profile in MongoDB.
//       const data = await recruiterRequest("/me", token);

//       if (data.recruiter?.status === "suspended") {
//         await signOut(auth);

//         throw new Error(
//           "Your recruiter account has been suspended. Please contact support."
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
//         errorMessage =
//           "This account is not registered as a TechBy recruiter.";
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

//     const personalEmail = signup.personalEmail.trim().toLowerCase();
//     const workEmail = signup.workEmail.trim().toLowerCase();

//     if (signup.name.trim().length < 2) {
//       showFeedback("Please enter your full name.", "error");
//       return;
//     }

//     if (!isValidEmail(personalEmail)) {
//       showFeedback("Please enter a valid personal email.", "error");
//       return;
//     }

//     if (workEmail && !isValidEmail(workEmail)) {
//       showFeedback(
//         "Please enter a valid official work email.",
//         "error"
//       );
//       return;
//     }

//     if (signup.company.trim().length < 2) {
//       showFeedback("Please enter your company name.", "error");
//       return;
//     }

//     if (signup.password.length < 8) {
//       showFeedback(
//         "Password must contain at least 8 characters.",
//         "error"
//       );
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
//         personalEmail,
//         signup.password
//       );

//       firebaseUser = result.user;

//       await updateProfile(firebaseUser, {
//         displayName: signup.name.trim(),
//       });

//       const token = await firebaseUser.getIdToken(true);

//       await recruiterRequest("/register", token, {
//         method: "POST",
//         body: JSON.stringify({
//           name: signup.name.trim(),
//           workEmail,
//           companyName: signup.company.trim(),
//           jobTitle: "US IT Recruiter",
//         }),
//       });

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

//       if (error.code === "auth/email-already-in-use") {
//         showFeedback(
//           "This personal email is already registered. Please sign in.",
//           "error"
//         );
//       } else if (error.code === "auth/weak-password") {
//         showFeedback(
//           "Please choose a stronger password.",
//           "error"
//         );
//       } else if (error.code === "auth/invalid-email") {
//         showFeedback("Please enter a valid email address.", "error");
//       } else {
//         showFeedback(
//           error.message || "Account creation failed. Please try again.",
//           "error"
//         );
//       }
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
//       await sendPasswordResetEmail(
//         auth,
//         forgotEmail.trim().toLowerCase()
//       );

//       showFeedback(
//         "If an account exists for this email, a password reset link will be sent. Please check your inbox."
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
//       <div className="flex min-h-screen flex-col bg-[#f7faf9]">
//         <Navbar />

//         <main className="flex flex-1 items-center justify-center px-5 pt-24">
//           <div className="text-center">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
//               <Loader2
//                 size={28}
//                 className="animate-spin text-emerald-600"
//               />
//             </div>

//             <h2 className="mt-5 text-lg font-bold text-slate-900">
//               Checking your session
//             </h2>

//             <p className="mt-2 text-sm text-slate-500">
//               Please wait while we verify your recruiter account.
//             </p>
//           </div>
//         </main>

//         <Footer />
//       </div>
//     );
//   }

//   // =====================================
//   // MAIN PAGE
//   // =====================================
//   return (
//     <div className="min-h-screen bg-[#f7faf9] text-slate-800">

//       <Navbar />

//       <main className="relative overflow-hidden">

//         {/* BACKGROUND DECORATION */}
//         <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
//         <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

//           {/* BREADCRUMB */}
//           <div className="mb-8 flex items-center gap-2 text-xs font-medium text-slate-400">
//             <a href="/" className="transition hover:text-emerald-700">
//               Home
//             </a>

//             <ChevronRight size={13} />

//             <span className="text-slate-600">Recruiter Portal</span>

//             <ChevronRight size={13} />

//             <span className="font-semibold text-emerald-700">
//               {page === "login"
//                 ? "Sign In"
//                 : page === "signup"
//                 ? "Create Account"
//                 : "Password Recovery"}
//             </span>
//           </div>

//           <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

//             {/* LEFT INFORMATION PANEL */}
//             <section className="relative hidden min-h-[700px] overflow-hidden rounded-[30px] bg-[#102b26] p-10 text-white shadow-2xl shadow-emerald-950/10 lg:flex lg:flex-col lg:justify-between xl:p-14">

//               <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.08]" />
//               <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-white/[0.08]" />
//               <div className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-3xl" />

//               <div className="relative z-10">

//                 <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-emerald-300">
//                   <Sparkles size={14} />
//                   Built for Recruiters
//                 </div>

//                 <div className="mt-12 max-w-xl">
//                   <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-5xl">
//                     Your recruitment workflow,
//                     <span className="mt-2 block text-emerald-400">
//                       all in one place.
//                     </span>
//                   </h1>

//                   <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
//                     Welcome to TechBy Recruit. Manage job requirements,
//                     track candidate submissions and collaborate with
//                     vendors through one organized workspace.
//                   </p>
//                 </div>

//                 <div className="mt-12 space-y-4">

//                   <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
//                     <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
//                       <BriefcaseBusiness size={22} />
//                     </div>

//                     <div>
//                       <h3 className="text-sm font-bold">
//                         Job Requirement Management
//                       </h3>
//                       <p className="mt-1 text-xs leading-5 text-slate-400">
//                         Organize your openings and track requirement progress.
//                       </p>
//                     </div>

//                     <ArrowRight className="ml-auto text-slate-500" size={17} />
//                   </div>

//                   <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
//                     <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
//                       <Users size={22} />
//                     </div>

//                     <div>
//                       <h3 className="text-sm font-bold">
//                         Candidate & Vendor Tracking
//                       </h3>
//                       <p className="mt-1 text-xs leading-5 text-slate-400">
//                         Keep submissions and vendor coordination organized.
//                       </p>
//                     </div>

//                     <ArrowRight className="ml-auto text-slate-500" size={17} />
//                   </div>

//                   <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
//                     <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
//                       <FileCheck2 size={22} />
//                     </div>

//                     <div>
//                       <h3 className="text-sm font-bold">
//                         Submission Status Updates
//                       </h3>
//                       <p className="mt-1 text-xs leading-5 text-slate-400">
//                         Follow candidate progress through each hiring stage.
//                       </p>
//                     </div>

//                     <ArrowRight className="ml-auto text-slate-500" size={17} />
//                   </div>
//                 </div>
//               </div>

//               <div className="relative z-10 mt-12 border-t border-white/10 pt-7">
//                 <div className="flex items-center gap-3">
//                   <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-emerald-300">
//                     <ShieldCheck size={20} />
//                   </div>

//                   <div>
//                     <p className="text-sm font-bold">
//                       Secure Recruiter Workspace
//                     </p>
//                     <p className="mt-1 text-xs text-slate-400">
//                       Your account access is protected with secure authentication.
//                     </p>
//                   </div>
//                 </div>

//                 <p className="mt-7 text-xs text-slate-500">
//                   © {new Date().getFullYear()} TechBy. All rights reserved.
//                 </p>
//               </div>
//             </section>

//             {/* RIGHT AUTHENTICATION PANEL */}
//             <section
//               id="auth"
//               className="flex min-w-0 items-center justify-center rounded-[28px] border border-slate-200/80 bg-white px-5 py-9 shadow-xl shadow-slate-900/[0.04] sm:px-10 sm:py-12 xl:px-14"
//             >
//               <div className="w-full max-w-md">

//                 {/* MOBILE BRAND */}
//                 <div className="mb-9 flex items-center gap-3 lg:hidden">
//                   <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#102b26] text-emerald-400">
//                     <BriefcaseBusiness size={22} />
//                   </div>

//                   <div>
//                     <span className="text-xl font-extrabold text-slate-900">
//                       TechBy<span className="text-emerald-600">.</span>
//                     </span>
//                     <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
//                       Recruit Workspace
//                     </p>
//                   </div>
//                 </div>

//                 {/* LOGIN */}
//                 {page === "login" && (
//                   <>
//                     <div className="mb-8">
//                       <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
//                         <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                         RECRUITER WORKSPACE
//                       </div>

//                       <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
//                         Welcome back
//                       </h2>

//                       <p className="mt-3 text-sm leading-6 text-slate-500">
//                         Sign in to access your recruiter dashboard and
//                         manage your recruitment activities.
//                       </p>
//                     </div>

//                     <form onSubmit={handleLogin} className="space-y-5">
//                       <Input
//                         label="Personal Email"
//                         icon={Mail}
//                         loading={loading}
//                         type="email"
//                         autoComplete="username"
//                         placeholder="yourname@gmail.com"
//                         value={login.email}
//                         onChange={(e) =>
//                           setLogin({ ...login, email: e.target.value })
//                         }
//                       />

//                       <Password
//                         label="Password"
//                         value={login.password}
//                         onChange={(e) =>
//                           setLogin({ ...login, password: e.target.value })
//                         }
//                         visible={showPassword}
//                         toggle={() => setShowPassword(!showPassword)}
//                         loading={loading}
//                       />

//                       <div className="flex justify-end">
//                         <button
//                           type="button"
//                           disabled={loading}
//                           onClick={() => {
//                             setForgotEmail(login.email);
//                             changePage("forgot");
//                           }}
//                           className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 hover:underline"
//                         >
//                           Forgot password?
//                         </button>
//                       </div>

//                       <SubmitButton loading={loading}>
//                         Sign In to Workspace
//                       </SubmitButton>
//                     </form>

//                     <div className="my-8 flex items-center gap-4">
//                       <div className="h-px flex-1 bg-slate-100" />
//                       <span className="text-xs font-medium text-slate-400">
//                         NEW TO TECHBY?
//                       </span>
//                       <div className="h-px flex-1 bg-slate-100" />
//                     </div>

//                     <button
//                       type="button"
//                       disabled={loading}
//                       onClick={() => changePage("signup")}
//                       className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
//                     >
//                       Create Recruiter Account
//                       <ArrowRight size={16} />
//                     </button>

//                     <p className="mt-5 text-center text-xs leading-5 text-slate-400">
//                       Use your registered personal email to sign in.
//                     </p>
//                   </>
//                 )}

//                 {/* SIGNUP */}
//                 {page === "signup" && (
//                   <>
//                     <div className="mb-7">
//                       <button
//                         type="button"
//                         disabled={loading}
//                         onClick={() => changePage("login")}
//                         className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
//                       >
//                         <ArrowLeft size={16} />
//                         Back to sign in
//                       </button>

//                       <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
//                         <Sparkles size={13} />
//                         JOIN TECHBY RECRUIT
//                       </div>

//                       <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
//                         Create your account
//                       </h2>

//                       <p className="mt-2 text-sm leading-6 text-slate-500">
//                         Set up your recruiter profile to get started.
//                       </p>
//                     </div>

//                     <form onSubmit={handleSignup} className="space-y-4">
//                       <Input
//                         label="Full Name"
//                         icon={UserRound}
//                         loading={loading}
//                         type="text"
//                         autoComplete="name"
//                         placeholder="Enter your full name"
//                         value={signup.name}
//                         onChange={(e) =>
//                           setSignup({ ...signup, name: e.target.value })
//                         }
//                       />

//                       <Input
//                         label="Personal Email (Login Email)"
//                         icon={Mail}
//                         loading={loading}
//                         type="email"
//                         autoComplete="email"
//                         placeholder="yourname@gmail.com"
//                         value={signup.personalEmail}
//                         onChange={(e) =>
//                           setSignup({
//                             ...signup,
//                             personalEmail: e.target.value,
//                           })
//                         }
//                       />

//                       <Input
//                         label="Official Work Email"
//                         icon={Mail}
//                         loading={loading}
//                         required={false}
//                         type="email"
//                         autoComplete="email"
//                         placeholder="you@company.com"
//                         value={signup.workEmail}
//                         onChange={(e) =>
//                           setSignup({
//                             ...signup,
//                             workEmail: e.target.value,
//                           })
//                         }
//                       />

//                       <Input
//                         label="Company Name"
//                         icon={Building2}
//                         loading={loading}
//                         type="text"
//                         autoComplete="organization"
//                         placeholder="Enter staffing company name"
//                         value={signup.company}
//                         onChange={(e) =>
//                           setSignup({ ...signup, company: e.target.value })
//                         }
//                       />

//                       <Password
//                         label="Create Password"
//                         value={signup.password}
//                         onChange={(e) =>
//                           setSignup({ ...signup, password: e.target.value })
//                         }
//                         visible={showPassword}
//                         toggle={() => setShowPassword(!showPassword)}
//                         loading={loading}
//                       />

//                       <Password
//                         label="Confirm Password"
//                         value={signup.confirmPassword}
//                         onChange={(e) =>
//                           setSignup({
//                             ...signup,
//                             confirmPassword: e.target.value,
//                           })
//                         }
//                         visible={showConfirm}
//                         toggle={() => setShowConfirm(!showConfirm)}
//                         loading={loading}
//                       />

//                       <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
//                         <div className="flex items-start gap-2.5">
//                           <ShieldCheck
//                             size={17}
//                             className="mt-0.5 shrink-0 text-emerald-600"
//                           />

//                           <p className="text-xs leading-5 text-slate-500">
//                             Your personal email is used for login and
//                             password recovery. Your official work email
//                             is optional and used for professional
//                             communication.
//                           </p>
//                         </div>
//                       </div>

//                       <SubmitButton loading={loading}>
//                         Create Recruiter Account
//                       </SubmitButton>
//                     </form>

//                     <p className="mt-6 text-center text-sm text-slate-500">
//                       Already have an account?{" "}
//                       <button
//                         type="button"
//                         disabled={loading}
//                         onClick={() => changePage("login")}
//                         className="font-bold text-emerald-700 hover:underline"
//                       >
//                         Sign in
//                       </button>
//                     </p>
//                   </>
//                 )}

//                 {/* FORGOT PASSWORD */}
//                 {page === "forgot" && (
//                   <>
//                     <button
//                       type="button"
//                       disabled={loading}
//                       onClick={() => changePage("login")}
//                       className="mb-9 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
//                     >
//                       <ArrowLeft size={16} />
//                       Back to sign in
//                     </button>

//                     <div className="mb-8">
//                       <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
//                         <LockKeyhole size={25} />
//                       </div>

//                       <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
//                         Reset your password
//                       </h2>

//                       <p className="mt-3 text-sm leading-6 text-slate-500">
//                         Enter the personal email associated with your
//                         TechBy recruiter account. We will send you a
//                         password reset link.
//                       </p>
//                     </div>

//                     <form onSubmit={handleForgot} className="space-y-5">
//                       <Input
//                         label="Registered Personal Email"
//                         icon={Mail}
//                         loading={loading}
//                         type="email"
//                         autoComplete="email"
//                         placeholder="yourname@gmail.com"
//                         value={forgotEmail}
//                         onChange={(e) => setForgotEmail(e.target.value)}
//                       />

//                       <SubmitButton loading={loading}>
//                         Send Password Reset Link
//                       </SubmitButton>
//                     </form>

//                     <p className="mt-6 text-center text-xs leading-5 text-slate-400">
//                       For security, we do not disclose whether an email
//                       address is registered.
//                     </p>
//                   </>
//                 )}

//                 {/* FEEDBACK MESSAGE */}
//                 {message && (
//                   <div
//                     role="alert"
//                     aria-live="polite"
//                     className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
//                       messageType === "error"
//                         ? "border-red-200 bg-red-50 text-red-700"
//                         : "border-emerald-200 bg-emerald-50 text-emerald-800"
//                     }`}
//                   >
//                     {messageType === "error" ? (
//                       <AlertCircle
//                         size={18}
//                         className="mt-0.5 shrink-0"
//                       />
//                     ) : (
//                       <CheckCircle2
//                         size={18}
//                         className="mt-0.5 shrink-0"
//                       />
//                     )}

//                     <span>{message}</span>
//                   </div>
//                 )}

//                 {/* SECURITY NOTE */}
//                 <div className="mt-9 border-t border-slate-100 pt-6">
//                   <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
//                     <ShieldCheck size={16} className="text-emerald-600" />
//                     Secure Recruiter Authentication
//                   </div>

//                   <p className="mt-3 text-center text-xs leading-5 text-slate-400">
//                     Your account is protected through Firebase
//                     Authentication.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>

//           {/* MOBILE FEATURE STRIP */}
//           <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
//             <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
//               <BriefcaseBusiness
//                 size={19}
//                 className="shrink-0 text-emerald-600"
//               />
//               <span className="text-xs font-semibold text-slate-700">
//                 Manage Requirements
//               </span>
//             </div>

//             <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
//               <Users
//                 size={19}
//                 className="shrink-0 text-emerald-600"
//               />
//               <span className="text-xs font-semibold text-slate-700">
//                 Track Submissions
//               </span>
//             </div>

//             <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
//               <ShieldCheck
//                 size={19}
//                 className="shrink-0 text-emerald-600"
//               />
//               <span className="text-xs font-semibold text-slate-700">
//                 Secure Workspace
//               </span>
//             </div>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }











































import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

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
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileCheck2,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../../../firebase";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// =====================================
// REUSABLE INPUT
// =====================================
const Input = ({
  label,
  icon: Icon,
  loading,
  required = true,
  ...props
}) => (
  <label className="block">
    <span className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
      {label}

      {!required && (
        <span className="text-xs font-medium text-slate-400">
          Optional
        </span>
      )}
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

// =====================================
// REUSABLE PASSWORD
// =====================================
const Password = ({
  label,
  value,
  onChange,
  visible,
  toggle,
  loading,
}) => (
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
        minLength={8}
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

// =====================================
// SUBMIT BUTTON
// =====================================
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
        <ArrowRight
          size={17}
          className="transition group-hover:translate-x-1"
        />
      </>
    )}
  </button>
);

// =====================================
// MAIN COMPONENT
// =====================================
export default function RecruiterAuth() {
  const navigate = useNavigate();

  const [page, setPage] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [sessionChecking, setSessionChecking] = useState(true);

  // Prevent automatic session verification during signup.
  const registrationInProgress = useRef(false);

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [signup, setSignup] = useState({
    name: "",
    personalEmail: "",
    workEmail: "",
    company: "",
    password: "",
    confirmPassword: "",
  });

  const [forgotEmail, setForgotEmail] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  // =====================================
  // PAGE CHANGE
  // =====================================
  const changePage = (value) => {
    setPage(value);
    setMessage("");
    setMessageType("success");
    setShowPassword(false);
    setShowConfirm(false);
  };

  const showFeedback = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  // =====================================
  // EMAIL VALIDATION
  // =====================================
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  // =====================================
  // BACKEND API HELPER
  // =====================================
  const recruiterRequest = async (endpoint, token, options = {}) => {
    if (!API_URL) {
      throw new Error(
        "API URL is not configured. Please check VITE_API_URL."
      );
    }

    const response = await fetch(
      `${API_URL}/recruiters${endpoint}`,
      {
        ...options,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          ...options.headers,
        },
      }
    );

    let data = {};

    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      const error = new Error(
        data.message || "Something went wrong. Please try again."
      );

      error.status = response.status;
      error.code = data.code;

      throw error;
    }

    return data;
  };

  // =====================================
  // AUTOMATIC RECRUITER SESSION CHECK
  // =====================================
  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!active) return;

      // IMPORTANT:
      // Do not call /me while a new recruiter is registering.
      if (registrationInProgress.current) {
        return;
      }

      if (!user) {
        setSessionChecking(false);
        return;
      }

      try {
        // Get current Firebase ID token.
        const token = await user.getIdToken();

        if (!active) return;

        // Verify recruiter profile in MongoDB.
        const data = await recruiterRequest("/me", token);

        if (!active) return;

        if (data.recruiter?.status === "suspended") {
          await signOut(auth);

          if (!active) return;

          setSessionChecking(false);

          showFeedback(
            "Your recruiter account has been suspended. Please contact support.",
            "error"
          );

          return;
        }

        // Valid recruiter: go directly to dashboard.
        navigate("/recruiter", { replace: true });

      } catch (error) {
        if (!active) return;

        console.error(
          "Automatic recruiter session verification error:",
          error
        );

        // Clear invalid or unauthorized sessions.
        if (error.status === 401 || error.status === 403) {
          try {
            await signOut(auth);
          } catch (signOutError) {
            console.error("Session cleanup error:", signOutError);
          }
        }

        if (!active) return;

        setSessionChecking(false);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [navigate]);

  // =====================================
  // LOGIN
  // =====================================
  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        login.email.trim().toLowerCase(),
        login.password
      );

      const token = await result.user.getIdToken(true);

      // Verify recruiter profile in MongoDB.
      const data = await recruiterRequest("/me", token);

      if (data.recruiter?.status === "suspended") {
        await signOut(auth);

        throw new Error(
          "Your recruiter account has been suspended. Please contact support."
        );
      }

      showFeedback("Login successful. Redirecting...");

      navigate("/recruiter", { replace: true });

    } catch (error) {
      console.error("Recruiter login error:", error);

      if (error.status === 401 || error.status === 403) {
        try {
          await signOut(auth);
        } catch (signOutError) {
          console.error(signOutError);
        }
      }

      let errorMessage = "Unable to sign in. Please try again.";

      if (error.code === "auth/invalid-credential") {
        errorMessage = "Invalid personal email or password.";
      } else if (error.code === "auth/user-disabled") {
        errorMessage = "This Firebase account has been disabled.";
      } else if (error.code === "auth/too-many-requests") {
        errorMessage = "Too many attempts. Please try again later.";
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Network error. Please check your connection.";
      } else if (error.status === 403) {
        errorMessage =
          "This account is not registered as a TechBy recruiter.";
      } else if (error.status === 401) {
        errorMessage =
          "Your session could not be verified. Please log in again.";
      } else {
        errorMessage = error.message || errorMessage;
      }

      showFeedback(errorMessage, "error");

    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // SIGNUP
  // =====================================
  const handleSignup = async (e) => {
    e.preventDefault();

    setMessage("");

    const personalEmail = signup.personalEmail.trim().toLowerCase();
    const workEmail = signup.workEmail.trim().toLowerCase();

    if (signup.name.trim().length < 2) {
      showFeedback("Please enter your full name.", "error");
      return;
    }

    if (!isValidEmail(personalEmail)) {
      showFeedback("Please enter a valid personal email.", "error");
      return;
    }

    if (workEmail && !isValidEmail(workEmail)) {
      showFeedback(
        "Please enter a valid official work email.",
        "error"
      );
      return;
    }

    if (signup.company.trim().length < 2) {
      showFeedback("Please enter your company name.", "error");
      return;
    }

    if (signup.password.length < 8) {
      showFeedback(
        "Password must contain at least 8 characters.",
        "error"
      );
      return;
    }

    if (signup.password !== signup.confirmPassword) {
      showFeedback("Passwords do not match.", "error");
      return;
    }

    setLoading(true);

    // Stop the auth listener from checking /me during registration.
    registrationInProgress.current = true;

    let firebaseUser = null;
    let registrationSucceeded = false;

    try {
      // STEP 1: Create Firebase account.
      const result = await createUserWithEmailAndPassword(
        auth,
        personalEmail,
        signup.password
      );

      firebaseUser = result.user;

      // STEP 2: Update Firebase profile.
      await updateProfile(firebaseUser, {
        displayName: signup.name.trim(),
      });

      // STEP 3: Get Firebase ID token.
      const token = await firebaseUser.getIdToken(true);

      // STEP 4: Register recruiter in MongoDB.
      await recruiterRequest("/register", token, {
        method: "POST",
        body: JSON.stringify({
          name: signup.name.trim(),
          workEmail,
          companyName: signup.company.trim(),
          jobTitle: "US IT Recruiter",
        }),
      });

      // Registration completed successfully.
      registrationSucceeded = true;

      showFeedback("Account created successfully. Redirecting...");

      // STEP 5: Navigate only after backend registration succeeds.
      navigate("/recruiter", { replace: true });

    } catch (error) {
      console.error("Recruiter signup error:", error);

      // Clean up Firebase session if backend registration fails.
      if (firebaseUser) {
        try {
          await signOut(auth);
        } catch (signOutError) {
          console.error("Sign out error:", signOutError);
        }
      }

      if (error.code === "auth/email-already-in-use") {
        showFeedback(
          "This personal email is already registered. Please sign in.",
          "error"
        );

      } else if (error.code === "auth/weak-password") {
        showFeedback(
          "Please choose a stronger password.",
          "error"
        );

      } else if (error.code === "auth/invalid-email") {
        showFeedback(
          "Please enter a valid email address.",
          "error"
        );

      } else if (error.code === "auth/network-request-failed") {
        showFeedback(
          "Network error. Please check your connection.",
          "error"
        );

      } else {
        showFeedback(
          error.message || "Account creation failed. Please try again.",
          "error"
        );
      }

    } finally {
      // Keep the guard active after success while navigation completes.
      // Reset it after failure so normal authentication can resume.
      if (!registrationSucceeded) {
        registrationInProgress.current = false;
      }

      setLoading(false);
    }
  };

  // =====================================
  // FORGOT PASSWORD
  // =====================================
  const handleForgot = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!isValidEmail(forgotEmail)) {
      showFeedback("Please enter a valid personal email.", "error");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(
        auth,
        forgotEmail.trim().toLowerCase()
      );

      showFeedback(
        "If an account exists for this email, a password reset link will be sent. Please check your inbox."
      );

    } catch (error) {
      console.error("Password reset error:", error);

      let errorMessage = "Unable to send reset email. Please try again.";

      if (error.code === "auth/invalid-email") {
        errorMessage = "Please enter a valid email address.";
      } else if (error.code === "auth/too-many-requests") {
        errorMessage = "Too many attempts. Please try again later.";
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Network error. Please check your connection.";
      }

      showFeedback(errorMessage, "error");

    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // SESSION LOADING SCREEN
  // =====================================
  if (sessionChecking) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f7faf9]">
        <Navbar />

        <main className="flex flex-1 items-center justify-center px-5 pt-24">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
              <Loader2
                size={28}
                className="animate-spin text-emerald-600"
              />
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
    );
  }

  // =====================================
  // MAIN PAGE
  // =====================================
  return (
    <div className="min-h-screen bg-[#f7faf9] text-slate-800">

      <Navbar />

      <main className="relative overflow-hidden">

        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

          {/* BREADCRUMB */}
          <div className="mb-8 flex items-center gap-2 text-xs font-medium text-slate-400">
            <a href="/" className="transition hover:text-emerald-700">
              Home
            </a>

            <ChevronRight size={13} />

            <span className="text-slate-600">Recruiter Portal</span>

            <ChevronRight size={13} />

            <span className="font-semibold text-emerald-700">
              {page === "login"
                ? "Sign In"
                : page === "signup"
                ? "Create Account"
                : "Password Recovery"}
            </span>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

            {/* LEFT INFORMATION PANEL */}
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
                    Welcome to TechBy Recruit. Manage job requirements,
                    track candidate submissions and collaborate with
                    vendors through one organized workspace.
                  </p>
                </div>

                <div className="mt-12 space-y-4">

                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <BriefcaseBusiness size={22} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        Job Requirement Management
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        Organize your openings and track requirement progress.
                      </p>
                    </div>

                    <ArrowRight className="ml-auto text-slate-500" size={17} />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <Users size={22} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        Candidate & Vendor Tracking
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        Keep submissions and vendor coordination organized.
                      </p>
                    </div>

                    <ArrowRight className="ml-auto text-slate-500" size={17} />
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition hover:bg-white/[0.09]">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <FileCheck2 size={22} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        Submission Status Updates
                      </h3>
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
                    <p className="text-sm font-bold">
                      Secure Recruiter Workspace
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Your account access is protected with secure authentication.
                    </p>
                  </div>
                </div>

                <p className="mt-7 text-xs text-slate-500">
                  © {new Date().getFullYear()} TechBy. All rights reserved.
                </p>
              </div>
            </section>

            {/* RIGHT AUTHENTICATION PANEL */}
            <section
              id="auth"
              className="flex min-w-0 items-center justify-center rounded-[28px] border border-slate-200/80 bg-white px-5 py-9 shadow-xl shadow-slate-900/[0.04] sm:px-10 sm:py-12 xl:px-14"
            >
              <div className="w-full max-w-md">

                {/* MOBILE BRAND */}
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

                {/* LOGIN */}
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
                        Sign in to access your recruiter dashboard and
                        manage your recruitment activities.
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
                        onChange={(e) =>
                          setLogin({ ...login, email: e.target.value })
                        }
                      />

                      <Password
                        label="Password"
                        value={login.password}
                        onChange={(e) =>
                          setLogin({ ...login, password: e.target.value })
                        }
                        visible={showPassword}
                        toggle={() => setShowPassword(!showPassword)}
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
                        NEW TO TECHBY?
                      </span>
                      <div className="h-px flex-1 bg-slate-100" />
                    </div>

                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => changePage("signup")}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-700"
                    >
                      Create Recruiter Account
                      <ArrowRight size={16} />
                    </button>

                    <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                      Use your registered personal email to sign in.
                    </p>
                  </>
                )}

                {/* SIGNUP */}
                {page === "signup" && (
                  <>
                    <div className="mb-7">
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => changePage("login")}
                        className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
                      >
                        <ArrowLeft size={16} />
                        Back to sign in
                      </button>

                      <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                        <Sparkles size={13} />
                        JOIN TECHBY RECRUIT
                      </div>

                      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                        Create your account
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Set up your recruiter profile to get started.
                      </p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-4">
                      <Input
                        label="Full Name"
                        icon={UserRound}
                        loading={loading}
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={signup.name}
                        onChange={(e) =>
                          setSignup({ ...signup, name: e.target.value })
                        }
                      />

                      <Input
                        label="Personal Email (Login Email)"
                        icon={Mail}
                        loading={loading}
                        type="email"
                        autoComplete="email"
                        placeholder="yourname@gmail.com"
                        value={signup.personalEmail}
                        onChange={(e) =>
                          setSignup({
                            ...signup,
                            personalEmail: e.target.value,
                          })
                        }
                      />

                      <Input
                        label="Official Work Email"
                        icon={Mail}
                        loading={loading}
                        required={false}
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={signup.workEmail}
                        onChange={(e) =>
                          setSignup({
                            ...signup,
                            workEmail: e.target.value,
                          })
                        }
                      />

                      <Input
                        label="Company Name"
                        icon={Building2}
                        loading={loading}
                        type="text"
                        autoComplete="organization"
                        placeholder="Enter staffing company name"
                        value={signup.company}
                        onChange={(e) =>
                          setSignup({ ...signup, company: e.target.value })
                        }
                      />

                      <Password
                        label="Create Password"
                        value={signup.password}
                        onChange={(e) =>
                          setSignup({ ...signup, password: e.target.value })
                        }
                        visible={showPassword}
                        toggle={() => setShowPassword(!showPassword)}
                        loading={loading}
                      />

                      <Password
                        label="Confirm Password"
                        value={signup.confirmPassword}
                        onChange={(e) =>
                          setSignup({
                            ...signup,
                            confirmPassword: e.target.value,
                          })
                        }
                        visible={showConfirm}
                        toggle={() => setShowConfirm(!showConfirm)}
                        loading={loading}
                      />

                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                        <div className="flex items-start gap-2.5">
                          <ShieldCheck
                            size={17}
                            className="mt-0.5 shrink-0 text-emerald-600"
                          />

                          <p className="text-xs leading-5 text-slate-500">
                            Your personal email is used for login and
                            password recovery. Your official work email
                            is optional and used for professional
                            communication.
                          </p>
                        </div>
                      </div>

                      <SubmitButton loading={loading}>
                        Create Recruiter Account
                      </SubmitButton>
                    </form>

                    <p className="mt-6 text-center text-sm text-slate-500">
                      Already have an account?{" "}
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => changePage("login")}
                        className="font-bold text-emerald-700 hover:underline"
                      >
                        Sign in
                      </button>
                    </p>
                  </>
                )}

                {/* FORGOT PASSWORD */}
                {page === "forgot" && (
                  <>
                    <button
                      type="button"
                      disabled={loading}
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
                        Enter the personal email associated with your
                        TechBy recruiter account. We will send you a
                        password reset link.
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
                        onChange={(e) => setForgotEmail(e.target.value)}
                      />

                      <SubmitButton loading={loading}>
                        Send Password Reset Link
                      </SubmitButton>
                    </form>

                    <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                      For security, we do not disclose whether an email
                      address is registered.
                    </p>
                  </>
                )}

                {/* FEEDBACK MESSAGE */}
                {message && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                      messageType === "error"
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {messageType === "error" ? (
                      <AlertCircle
                        size={18}
                        className="mt-0.5 shrink-0"
                      />
                    ) : (
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0"
                      />
                    )}

                    <span>{message}</span>
                  </div>
                )}

                {/* SECURITY NOTE */}
                <div className="mt-9 border-t border-slate-100 pt-6">
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
                    <ShieldCheck size={16} className="text-emerald-600" />
                    Secure Recruiter Authentication
                  </div>

                  <p className="mt-3 text-center text-xs leading-5 text-slate-400">
                    Your account is protected through Firebase
                    Authentication.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* MOBILE FEATURE STRIP */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <BriefcaseBusiness
                size={19}
                className="shrink-0 text-emerald-600"
              />
              <span className="text-xs font-semibold text-slate-700">
                Manage Requirements
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <Users
                size={19}
                className="shrink-0 text-emerald-600"
              />
              <span className="text-xs font-semibold text-slate-700">
                Track Submissions
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <ShieldCheck
                size={19}
                className="shrink-0 text-emerald-600"
              />
              <span className="text-xs font-semibold text-slate-700">
                Secure Workspace
              </span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import { Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import Home from "../pages/Home";
import AllJobs from "../components/AllJobs";
import Login from "../pages/login/Login";
import JobDescription from "../components/JobDescription";
import PrivacyPolicy from "../pages/privecy&policy/page";
import TermsAndConditions from "../pages/term&condition/page";
import About from "../pages/About/About";
import Community from "../pages/Community/page";
import JobNews from "../components/JobNews";
import NewsDetails from "../components/NewsDetails";

// Authentication
import AdminLogin from "../pages/adminlogin/page";
import RecruiterAuth from "../pages/RecruiterAuth/page";

// Admin
import AdminDashboard from "../pages/admin-Dashboard/page";
import AdminProtectedRoute from "./AdminProtectedRoute";

// Recruiter
import RecruiterDashboard from "../pages/RecruiterDashboard/page";
import RecruiterProtectedRoute from "./RecruiterProtectedRoute";

import RDashboard from "../dashboard/components/RDashboard";
import JobRequirements from "../dashboard/components/JobRequirements";
import MySubmissions from "../dashboard/components/MySubmissions";
import Candidates from "../dashboard/components/Candidates";
import VendorManagement from "../dashboard/components/VendorManagement";
import RecruiterSettings from "../dashboard/components/RecruiterSettings";
import HelpSupport from "../dashboard/components/HelpSupport";

// Vendor Portal
import VendorPortal from "../pages/VenderPortal/page";
import VendorJobDetails from "../pages/VenderPortal/jobDetails";
import RecruiterAllJobs from "../components/RecruiterAllJobs";
import AdminSessionGuard from "../utils/AdminSessionGuard";
import Contact from "../pages/contect/page";
import SubmissionTracker from "../pages/VenderPortal/page";

export default function AppRoutes() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}

      <Route path="/" element={<Home />} />

      {/* <Route path="/jobs" element={<AllJobs />} /> */}
      <Route path="/all-jobs" element={<RecruiterAllJobs/>} />
      <Route path="/jobs/:slug" element={<JobDescription />} />

      <Route path="/login" element={<Login />} />

      <Route path="/about-us" element={<About />} />
      <Route path="/community" element={<Community />} />

    <Route path="/contact-us" element={<Contact />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-condition" element={<TermsAndConditions />} />

      <Route path="/job-news" element={<JobNews />} />
      <Route path="/job-news/:slug" element={<NewsDetails />} />

      {/* VENDOR PORTAL */}

      <Route path="/submission-tracker" element={<SubmissionTracker />} />

     <Route path="/job-details/:jobId" element={<VendorJobDetails />} />

      {/* AUTHENTICATION */}

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/recruiter/login" element={<RecruiterAuth />} />

      {/* ADMIN ROUTES */}

     <Route path="/admin/login" element={<AdminLogin />} />

<Route element={<AdminSessionGuard />}>
  <Route path="/admin/dashboard" element={<AdminDashboard />} />
</Route>

      {/* RECRUITER ROUTES */}

      <Route element={<RecruiterProtectedRoute />}>
        <Route path="/recruiter" element={<RecruiterDashboard />}>

          {/* DEFAULT OVERVIEW */}
          <Route index element={<RDashboard />} />

          {/* OPTIONAL EXPLICIT DASHBOARD URL */}
          <Route
            path="dashboard"
            element={<RDashboard />}
          />

          <Route
            path="jobs"
            element={<JobRequirements />}
          />

          <Route
            path="submissions"
            element={<MySubmissions />}
          />

          <Route
            path="candidates"
            element={<Candidates />}
          />

          <Route
            path="vendors"
            element={<VendorManagement />}
          />

          <Route
            path="settings"
            element={<RecruiterSettings />}
          />

          <Route
            path="help"
            element={<HelpSupport />}
          />

          {/* UNKNOWN RECRUITER URL */}
          <Route
            path="*"
            element={<Navigate to="/recruiter" replace />}
          />

        </Route>
      </Route>

    </Routes>
  );
}

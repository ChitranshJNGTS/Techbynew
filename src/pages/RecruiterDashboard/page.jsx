
import React, { useEffect, useState } from "react";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  UserCircle,
  Headset,
  Users,
  Building2,
  ChevronRight,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react";

import {
  useNavigate,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../../../firebase";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const [profile, setProfile] = useState({
    name: "Recruiter",
    role: "US IT Recruiter",
    email: "",
    companyName: "",
    avatar: null,
  });

  const [profileLoading, setProfileLoading] = useState(true);

  // --------------------------------------------------
  // RECRUITER NAVIGATION
  // --------------------------------------------------

  const menuItems = [
    {
      section: "WORKSPACE",
      items: [
        {
          name: "Overview",
          path: "/recruiter",
          icon: LayoutDashboard,
          end: true,
          description: "Your recruitment overview",
        },
        {
          name: "Job Requirements",
          path: "/recruiter/jobs",
          icon: BriefcaseBusiness,
          description: "Manage hiring requirements",
        },
        {
          name: "My Submissions",
          path: "/recruiter/submissions",
          icon: FileText,
          description: "Track candidate submissions",
        },
      ],
    },
    {
      section: "MANAGEMENT",
      items: [
        {
          name: "Candidates",
          path: "/recruiter/candidates",
          icon: Users,
          description: "Manage your candidates",
        },
        {
          name: "Vendor Management",
          path: "/recruiter/vendors",
          icon: Building2,
          description: "Manage vendor relationships",
        },
      ],
    },
    {
      section: "PREFERENCES",
      items: [
        {
          name: "Settings",
          path: "/recruiter/settings",
          icon: Settings,
          description: "Manage your account",
        },
        {
          name: "Help & Support",
          path: "/recruiter/help",
          icon: Headset,
          description: "Get help and assistance",
        },
      ],
    },
  ];

  const allMenuItems = menuItems.flatMap((section) => section.items);

  const activeItem = allMenuItems.find((item) =>
    item.end
      ? location.pathname === item.path
      : location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
  );

  const activeMenu = activeItem?.name || "Overview";

  const pageDescription =
    activeItem?.description || "Your recruitment overview";

  // --------------------------------------------------
  // FETCH AUTHENTICATED RECRUITER PROFILE
  // --------------------------------------------------

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        if (!user) {
          if (isMounted) {
            setProfileLoading(false);
            navigate("/recruiter/login", { replace: true });
          }
          return;
        }

        try {
          if (!API_URL) {
            throw new Error("API URL is not configured.");
          }

          const token = await user.getIdToken();

          const response = await fetch(
            `${API_URL}/recruiters/me`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          const data = await response.json().catch(() => ({}));

          if (!response.ok) {
            throw new Error(
              data.message ||
                data.error ||
                "Unable to fetch recruiter profile."
            );
          }

          const recruiter =
            data.recruiter || data.data?.recruiter;

          if (!recruiter) {
            throw new Error("Recruiter profile not found.");
          }

          if (isMounted) {
            setProfile({
              name:
                recruiter.name ||
                user.displayName ||
                "Recruiter",

              role:
                recruiter.jobTitle ||
                "US IT Recruiter",

              email:
                recruiter.email ||
                user.email ||
                "",

              companyName:
                recruiter.companyName || "",

              avatar:
                recruiter.avatar ||
                recruiter.photoURL ||
                user.photoURL ||
                null,
            });
          }
        } catch (error) {
          console.error("Recruiter profile error:", error);

          if (isMounted) {
            setProfile({
              name: user.displayName || "Recruiter",
              role: "US IT Recruiter",
              email: user.email || "",
              companyName: "",
              avatar: user.photoURL || null,
            });
          }
        } finally {
          if (isMounted) {
            setProfileLoading(false);
          }
        }
      },
      (error) => {
        console.error("Firebase authentication error:", error);

        if (isMounted) {
          setProfileLoading(false);
          navigate("/recruiter/login", { replace: true });
        }
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [navigate]);

  // --------------------------------------------------
  // CLOSE MOBILE SIDEBAR ON ROUTE CHANGE
  // --------------------------------------------------

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const handleLogout = async () => {
    if (logoutLoading) return;

    try {
      setLogoutLoading(true);
      setLogoutError("");

      await signOut(auth);

      localStorage.removeItem("recruiterToken");
      localStorage.removeItem("recruiterActiveMenu");

      setShowLogoutModal(false);

      navigate("/recruiter/login", { replace: true });
    } catch (error) {
      console.error("Recruiter logout error:", error);

      setLogoutError(
        "Unable to sign out. Please try again."
      );
    } finally {
      setLogoutLoading(false);
    }
  };

  // --------------------------------------------------
  // PROFILE HELPERS
  // --------------------------------------------------

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  // --------------------------------------------------
  // SIDEBAR
  // --------------------------------------------------

  const SidebarContent = () => (
    <>
      {/* BRAND */}
      <div className="h-[76px] shrink-0 px-5 flex items-center justify-between border-b border-white/[0.08]">

        <button
          onClick={() => navigate("/recruiter")}
          className="flex items-center gap-3 text-left"
        >
          <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <span className="text-white text-2xl font-black">
              T
            </span>
          </div>

          <div>
            <h2 className="text-[22px] font-extrabold tracking-tight text-white leading-none">
              TECH<span className="text-emerald-400">BY</span>
            </h2>

            <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-[2px] mt-1.5">
              Recruiter Workspace
            </p>
          </div>
        </button>

        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition"
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">

        {menuItems.map((section) => (
          <div key={section.section} className="mb-7">

            <p className="px-3 mb-3 text-[10px] font-bold tracking-[1.8px] text-slate-500">
              {section.section}
            </p>

            <div className="space-y-1">

              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.end || false}
                    className={({ isActive }) =>
                      `group relative flex items-center justify-between px-3.5 py-3 rounded-xl text-[13px] font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-emerald-500 text-white shadow-md shadow-emerald-950/30"
                          : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3">
                          <Icon
                            size={18}
                            strokeWidth={isActive ? 2.3 : 1.8}
                            className={
                              isActive
                                ? "text-white"
                                : "text-slate-400 group-hover:text-emerald-400"
                            }
                          />

                          <span>{item.name}</span>
                        </div>

                        {isActive && (
                          <ChevronRight
                            size={15}
                            className="text-white/80"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}

            </div>
          </div>
        ))}

      </nav>

      {/* SIDEBAR FOOTER */}
      <div className="shrink-0 p-4 border-t border-white/[0.08]">

        {/* ACCOUNT CARD */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/[0.06]">

          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt="Recruiter profile"
              className="w-10 h-10 rounded-xl object-cover border border-white/10"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold text-sm">
              {initials || "R"}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-white truncate">
              {profileLoading ? "Loading profile..." : profile.name}
            </p>

            <p className="text-[10px] text-slate-400 truncate mt-1">
              {profile.role}
            </p>
          </div>

          <button
            onClick={() => navigate("/recruiter/settings")}
            title="Account settings"
            aria-label="Account settings"
            className="p-1.5 text-slate-400 hover:text-emerald-400 transition"
          >
            <UserCircle size={18} />
          </button>
        </div>

        {/* LOGOUT */}
        <button
          onClick={() => setShowLogoutModal(true)}
          className="mt-3 w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[13px] font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={18} />
          Sign out
        </button>

        <p className="text-center text-[10px] text-slate-600 mt-3">
          TechBy Recruitment Platform
        </p>
      </div>
    </>
  );

  // --------------------------------------------------
  // MAIN UI
  // --------------------------------------------------

  return (
    <div className="flex h-screen overflow-hidden bg-[#f5f7fb] text-slate-800 font-sans">

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] lg:hidden transition-all duration-300 ${
          sidebarOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#101b2d] text-white shadow-2xl transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:shadow-none ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* MAIN SECTION */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* TOP HEADER */}
        <header className="h-[76px] shrink-0 bg-white border-b border-slate-200/80 flex items-center justify-between px-4 sm:px-6 lg:px-9">

          {/* LEFT */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">

            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[16px] sm:text-[19px] font-bold text-slate-900 tracking-tight truncate">
                  {activeMenu}
                </h1>

                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[9px] font-bold uppercase tracking-wide">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Workspace
                </span>
              </div>

              <p className="hidden sm:block text-[11px] text-slate-500 mt-1 truncate">
                {pageDescription}
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* SECURITY STATUS */}
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-100">
              <ShieldCheck
                size={16}
                className="text-emerald-600"
              />

              <span className="text-[11px] font-semibold text-slate-600">
                Secure Workspace
              </span>
            </div>

            {/* PROFILE */}
            <button
              onClick={() => navigate("/recruiter/settings")}
              className="flex items-center gap-3 text-left group"
            >
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profile"
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center font-bold text-sm">
                  {initials || "R"}
                </div>
              )}

              <div className="hidden sm:block text-left">
                <p className="text-[12px] font-bold text-slate-800 max-w-[150px] truncate group-hover:text-emerald-700 transition">
                  {profileLoading ? "Loading..." : profile.name}
                </p>

                <p className="text-[10px] text-slate-500 mt-0.5">
                  {profile.role}
                </p>
              </div>

              <ChevronRight
                size={15}
                className="hidden sm:block text-slate-400"
              />
            </button>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">

          <div className="min-h-[calc(100%-65px)] w-full max-w-[1800px] mx-auto p-4 sm:p-6 lg:p-8">

            <Outlet />

          </div>

          {/* FOOTER */}
          <footer className="min-h-[65px] border-t border-slate-200/80 bg-white px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 py-4">

            <p className="text-[10px] sm:text-[11px] text-slate-400">
              © {new Date().getFullYear()} TechBy Consultancy Services. All rights reserved.
            </p>

            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <ShieldCheck
                size={13}
                className="text-emerald-600"
              />
              Secure Recruitment Workspace
            </div>

          </footer>

        </main>
      </div>

      {/* --------------------------------------------------
          LOGOUT CONFIRMATION MODAL
      -------------------------------------------------- */}

      {showLogoutModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !logoutLoading) {
              setShowLogoutModal(false);
              setLogoutError("");
            }
          }}
        >
          <div className="w-full max-w-[410px] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

            {/* MODAL CONTENT */}
            <div className="p-6 sm:p-7">

              <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mb-5">
                <LogOut size={23} />
              </div>

              <h2 className="text-[19px] font-bold text-slate-900">
                Sign out of your account?
              </h2>

              <p className="text-[13px] leading-6 text-slate-500 mt-2">
                You are about to sign out of your TechBy recruiter workspace. You will need to log in again to access your dashboard.
              </p>

              {logoutError && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100 flex gap-2 items-start">
                  <AlertCircle
                    size={16}
                    className="text-red-500 shrink-0 mt-0.5"
                  />

                  <p className="text-xs text-red-600">
                    {logoutError}
                  </p>
                </div>
              )}

              {/* ACTIONS */}
              <div className="flex items-center gap-3 mt-7">

                <button
                  onClick={() => {
                    setShowLogoutModal(false);
                    setLogoutError("");
                  }}
                  disabled={logoutLoading}
                  className="flex-1 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-[12px] font-bold hover:bg-slate-50 transition disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white text-[12px] font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-red-500/20 disabled:opacity-60"
                >
                  {logoutLoading ? (
                    <>
                      <LoaderCircle
                        size={15}
                        className="animate-spin"
                      />
                      Signing out...
                    </>
                  ) : (
                    <>
                      <LogOut size={15} />
                      Sign out
                    </>
                  )}
                </button>

              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
              <ShieldCheck
                size={13}
                className="text-emerald-600"
              />

              <span className="text-[10px] text-slate-500">
                Your account security is important to us.
              </span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default RecruiterDashboard;

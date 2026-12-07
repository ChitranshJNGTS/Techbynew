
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
  ChevronRight,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import {
  useNavigate,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../firebase";
import logo from "../../assets/logo.png";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const [profileLoading, setProfileLoading] = useState(true);

  const [profile, setProfile] = useState({
    name: "Recruiter",
    role: "US IT Recruiter",
    email: "",
    companyName: "",
    avatar: null,
  });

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

  const allMenuItems = menuItems.flatMap(
    (section) => section.items
  );

  const activeItem = allMenuItems.find((item) =>
    item.end
      ? location.pathname === item.path
      : location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
  );

  const activeMenu = activeItem?.name || "Overview";

  const pageDescription =
    activeItem?.description || "Your recruitment overview";

  const initials =
    profile.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "R";

  // FETCH RECRUITER PROFILE
  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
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

        const response = await fetch(`${API_URL}/recruiters/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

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
            name: recruiter.name || user.displayName || "Recruiter",
            role: recruiter.jobTitle || "US IT Recruiter",
            email: recruiter.email || user.email || "",
            companyName: recruiter.companyName || "",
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
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [navigate]);

  // CLOSE MOBILE SIDEBAR
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // LOGOUT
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

  // SIDEBAR CONTENT
  const SidebarContent = () => (
    <>
      {/* SIDEBAR HEADER */}
      <div className="h-[76px] shrink-0 px-5 flex items-center justify-between border-b border-slate-800">
        <button
          onClick={() => navigate("/recruiter")}
          className="flex flex-col items-start"
        >
          <img
            src={logo}
            alt="TechBy"
            className="h-9 w-auto max-w-[160px] object-contain"
          />

          <span className="ml-3 text-[9px] font-extrabold uppercase tracking-[1.5px] text-emerald-400">
            Recruiter Management
          </span>
        </button>

        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      {/* SIDEBAR NAVIGATION */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-5">
        {menuItems.map((section) => (
          <div key={section.section} className="mb-6">
            <p className="mb-2 px-3 text-[10px] font-extrabold tracking-[1.5px] text-slate-500">
              {section.section}
            </p>

            <div className="space-y-1.5">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.end || false}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3 py-2.5 text-[12px] font-bold transition ${
                        isActive
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-950/30"
                          : "text-slate-400 hover:bg-slate-800 hover:text-emerald-400"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                              isActive
                                ? "bg-white/15"
                                : "bg-slate-800"
                            }`}
                          >
                            <Icon size={17} />
                          </span>

                          {item.name}
                        </span>

                        {isActive && (
                          <ChevronRight size={16} />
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

      {/* SIDEBAR PROFILE */}
      <div className="shrink-0 border-t border-slate-800 p-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900 p-2.5">
          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt="Recruiter"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white">
              {initials}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-bold text-slate-100">
              {profileLoading ? "Loading..." : profile.name}
            </p>

            <p className="mt-0.5 truncate text-[10px] text-slate-500">
              {profile.role}
            </p>
          </div>

          <button
            onClick={() => navigate("/recruiter/settings")}
            aria-label="Account settings"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-emerald-400"
          >
            <UserCircle size={18} />
          </button>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={() => setShowLogoutModal(true)}
          className="mt-2.5 flex w-full items-center gap-3 rounded-xl border border-red-900/40 bg-red-950/30 px-3 py-2.5 text-[12px] font-bold text-red-400 transition hover:bg-red-950/60"
        >
          <LogOut size={17} />
          Sign out
        </button>

        <p className="mt-3 text-center text-[9px] text-slate-600">
          © {new Date().getFullYear()} TechBy
        </p>
      </div>
    </>
  );

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#f5f7fb] font-sans text-slate-800">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* SIDEBAR - DARK THEME */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-slate-800 bg-[#111827] transition-transform duration-300 lg:relative lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* MAIN AREA */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* TOP NAVBAR - DARK THEME */}
        <header className="flex h-[66px] shrink-0 items-center justify-between border-b border-slate-800 bg-[#111827] px-4 sm:px-6">

          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={19} />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-[15px] font-bold text-white sm:text-[17px]">
                  {activeMenu}
                </h1>

                <span className="hidden items-center gap-1 rounded-md border border-emerald-900/50 bg-emerald-950/50 px-2 py-1 text-[9px] font-bold uppercase text-emerald-400 sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Workspace
                </span>
              </div>

              <p className="hidden truncate text-[10px] text-slate-500 sm:block">
                {pageDescription}
              </p>
            </div>
          </div>

          {/* NAVBAR RIGHT */}
          <div className="flex items-center gap-3">

            <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 md:flex">
              <ShieldCheck
                size={15}
                className="text-emerald-400"
              />

              <span className="text-[10px] font-semibold text-slate-400">
                Secure Workspace
              </span>
            </div>

            <button
              onClick={() => navigate("/recruiter/settings")}
              className="flex items-center gap-2.5 text-left"
            >
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profile"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-lg border border-slate-700 object-cover"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-900/50 bg-emerald-950 text-xs font-bold text-emerald-400">
                  {initials}
                </div>
              )}

              <div className="hidden sm:block">
                <p className="max-w-[140px] truncate text-[11px] font-bold text-slate-100">
                  {profileLoading ? "Loading..." : profile.name}
                </p>

                <p className="text-[9px] text-slate-500">
                  {profile.role}
                </p>
              </div>

              <ChevronRight
                size={14}
                className="hidden text-slate-500 sm:block"
              />
            </button>
          </div>
        </header>

        {/* PAGE CONTENT - ORIGINAL LIGHT THEME */}
        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          <div className="mx-auto min-h-full w-full max-w-[1800px] p-3 sm:p-5 lg:p-6">
            <Outlet />
          </div>

          {/* ORIGINAL FOOTER - UNCHANGED */}
          <footer className="flex min-h-[45px] flex-col items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3 sm:flex-row">
            <p className="text-[9px] text-slate-400">
              © {new Date().getFullYear()} TechBy Consultancy Services. All rights reserved.
            </p>

            <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
              <ShieldCheck
                size={12}
                className="text-emerald-600"
              />
              Secure Recruitment Workspace
            </div>
          </footer>
        </main>
      </div>

      {/* LOGOUT MODAL - ORIGINAL LIGHT THEME */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !logoutLoading
            ) {
              setShowLogoutModal(false);
              setLogoutError("");
            }
          }}
        >
          <div className="w-full max-w-[380px] overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <LogOut size={21} />
              </div>

              <h2 className="text-[17px] font-bold text-slate-900">
                Sign out of your account?
              </h2>

              <p className="mt-2 text-[12px] leading-5 text-slate-500">
                You will need to log in again to access your TechBy recruiter workspace.
              </p>

              {logoutError && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3">
                  <AlertCircle
                    size={15}
                    className="mt-0.5 shrink-0 text-red-500"
                  />

                  <p className="text-[11px] text-red-600">
                    {logoutError}
                  </p>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    setShowLogoutModal(false);
                    setLogoutError("");
                  }}
                  disabled={logoutLoading}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-[11px] font-bold text-white hover:bg-red-600 disabled:opacity-60"
                >
                  {logoutLoading ? (
                    <>
                      <LoaderCircle
                        size={14}
                        className="animate-spin"
                      />
                      Signing out...
                    </>
                  ) : (
                    <>
                      <LogOut size={14} />
                      Sign out
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 text-[9px] text-slate-500">
              <ShieldCheck
                size={12}
                className="text-emerald-600"
              />
              Your account security is important to us.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;

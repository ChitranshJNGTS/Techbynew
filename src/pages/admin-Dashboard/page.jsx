import React, { useState } from "react";
import AdminRequirementMail from "../../AdminComponents/AdminRequirementMail";
import logo from "../../assets/logo.png";
import {
  FaTachometerAlt,
  FaBriefcase,
  FaBars,
  FaUserCircle,
  FaClipboardList,
  FaSignOutAlt,
  FaHeadset,
  FaNewspaper,
  FaVideo,
  FaTimes,
  FaEnvelope,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import PostJob from "../PostJob/page";
import AdminApplications from "../../AdminComponents/AdminApplications";
import AdminCreateInterview from "../../AdminComponents/AdminCreateInterview";
import AdminCreateNews from "../../AdminComponents/AdminCreateNews";
import IndependentJobPosting from "../../dashboard/components/IndependentJobPosting";
import AdminCreateCandidate from "../../AdminComponents/AdminCreateCandidate";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [activeMenu, setActiveMenu] = useState(
    localStorage.getItem("activeMenu") || "Dashboard",
  );

  const [storeProfile] = useState({
    name: "Chitransh Jawre",
    shopLogo: null,
  });

  const [loading] = useState(false);

  // ================= LOGOUT =================

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("activeMenu");

    navigate("/", { replace: true });
  };

  // ================= MENU =================

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Post Job",
      icon: <FaBriefcase />,
    },
    {
      name: "Applications",
      icon: <FaClipboardList />,
    },
    {
      name: "Create Interview",
      icon: <FaVideo />,
    },
    {
      name: "Requirement Mail",
      icon: <FaEnvelope />,
    },
    {
      name: "Help & Support",
      icon: <FaHeadset />,
    },
    {
      name: "Post News",
      icon: <FaNewspaper />,
    },
  ];

  const handleMenuClick = (menuName) => {
    setActiveMenu(menuName);
    localStorage.setItem("activeMenu", menuName);
    setSidebarOpen(false);
  };

  // ================= PAGE CONTENT =================

  const renderContent = () => {
    switch (activeMenu) {
      case "Post Job":
        return <PostJob />;

      case "Applications":
        return <AdminApplications />;

      case "Create Interview":
        return <AdminCreateInterview />;

      case "Requirement Mail":
        return <AdminRequirementMail />;

      case "Dashboard":
        return <IndependentJobPosting />;

      case "Post News":
        return <AdminCreateCandidate />;

      case "Help & Support":
        return <div className="p-6 text-gray-300">Help & Support</div>;

      default:
        return null;
    }
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950 text-gray-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden font-sans text-gray-100">
      {/* ================= MOBILE OVERLAY ================= */}

      <div
        className={`fixed inset-0 z-40 lg:hidden bg-black/70 transition-opacity ${
          sidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ================= SIDEBAR ================= */}

      <aside
        className={`
          fixed z-50 top-0 left-0 h-full
          bg-slate-900 text-gray-200
          border-r border-slate-800
          flex flex-col
          transition-transform duration-300
          w-64 shadow-2xl
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative
          lg:translate-x-0
          lg:w-64
        `}
      >
        {/* LOGO */}

        <div className="flex items-center justify-between px-2 py-2 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="TechBy Logo"
              className=" h-14 object-contain"
            />
            <div>
             
              {/* <p className="text-xs text-slate-400">Admin Panel</p> */}
            </div>
          </div>

          <button
            className="text-gray-400 lg:hidden p-2 rounded-lg hover:bg-slate-800 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        {/* MENU */}

        <nav className="mt-6 flex-1 flex flex-col px-3 overflow-y-auto">
          <p className="px-4 mb-3 text-[10px] uppercase tracking-[2px] font-bold text-gray-500">
            Main Menu
          </p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`
                flex items-center gap-4
                cursor-pointer
                px-4 py-3
                rounded-xl
                transition-all duration-200
                mb-2
                text-left
                ${
                  activeMenu === item.name
                    ? "bg-emerald-600/15 text-emerald-400 border border-emerald-500/20 font-semibold shadow-sm"
                    : "text-gray-400 border border-transparent hover:bg-slate-800 hover:text-white"
                }
              `}
              onClick={() => handleMenuClick(item.name)}
            >
              <span className="text-lg">{item.icon}</span>

              <span className="text-sm">{item.name}</span>

              {activeMenu === item.name && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          ))}
        </nav>

        {/* PROFILE */}

        <div className="border-t border-slate-800 p-4 bg-slate-900">
          <div className="flex items-center gap-3">
            <img
              src={storeProfile.shopLogo || "https://i.pravatar.cc/100"}
              alt="Profile"
              className="h-11 w-11 rounded-full object-cover border border-slate-700"
            />

            <div className="flex flex-col flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {storeProfile.name}
              </p>

              <button className="flex items-center text-xs text-emerald-400 hover:text-emerald-300 mt-1">
                <FaUserCircle className="mr-1" />
                Profile
              </button>
            </div>
          </div>

          {/* LOGOUT */}

          <button
            onClick={() => setShowLogoutModal(true)}
            className="
              mt-5 w-full
              px-4 py-2.5
              text-red-400
              bg-red-500/10
              border border-red-500/20
              hover:bg-red-500
              hover:text-white
              rounded-xl
              text-sm
              font-medium
              flex items-center
              justify-center
              gap-2
              transition-all duration-200
            "
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-950">
        {/* TOP NAVBAR */}

        <header
          className="
          flex items-center justify-between
          bg-slate-900
          px-4 sm:px-6 py-4
          border-b border-slate-800
          shadow-lg shadow-black/10
        "
        >
          <div className="flex items-center gap-4">
            <button
              className="text-gray-400 lg:hidden p-2 rounded-lg hover:bg-slate-800 hover:text-white transition"
              onClick={() => setSidebarOpen(true)}
            >
              <FaBars />
            </button>

            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-white">
                {activeMenu}
              </h1>

              <p className="text-xs text-gray-500 mt-1">TechBy Admin Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden md:block text-right">
              <p className="text-sm text-gray-200 font-medium">
                {storeProfile.name}
              </p>

              <p className="text-xs text-emerald-400">Administrator</p>
            </div>

            <img
              src={storeProfile.shopLogo || "https://i.pravatar.cc/100"}
              alt="Profile"
              className="h-10 w-10 rounded-full object-cover border-2 border-slate-700"
            />
          </div>
        </header>

        {/* PAGE CONTENT */}

        <main className="flex-1 overflow-auto bg-slate-950">
          {renderContent()}
        </main>
      </div>

      {/* ================= LOGOUT MODAL ================= */}

      {showLogoutModal && (
        <div
          className="
          fixed inset-0 z-[100]
          flex items-center justify-center
          bg-black/75 backdrop-blur-sm
          px-4
        "
        >
          <div
            className="
            bg-slate-900
            border border-slate-700
            w-full max-w-sm
            p-6
            rounded-2xl
            shadow-2xl
            text-center
          "
          >
            <div
              className="
              mx-auto mb-4
              w-14 h-14
              flex items-center justify-center
              rounded-full
              bg-red-500/10
              text-red-400
              text-2xl
            "
            >
              <FaSignOutAlt />
            </div>

            <h2 className="text-lg font-semibold text-white">Confirm Logout</h2>

            <p className="text-sm text-gray-400 mt-2">
              Are you sure you want to logout from your admin account?
            </p>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="
                  flex-1
                  bg-slate-800
                  hover:bg-slate-700
                  border border-slate-700
                  text-gray-300
                  py-2.5
                  rounded-xl
                  text-sm
                  font-medium
                  transition
                "
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  handleLogout();
                }}
                className="
                  flex-1
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  py-2.5
                  rounded-xl
                  text-sm
                  font-semibold
                  transition
                "
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

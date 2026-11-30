
import {
  FaHome,
  FaBriefcase,
  FaUsers,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";

export default function MobileBottomBar() {
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isJobs = location.pathname === "/all-jobs";

  const isVendorTracker =
    location.pathname === "/vendor-tracker" ||
    location.pathname.startsWith("/vendor-tracker/");

  const itemClass = (active) =>
    `relative flex flex-1 flex-col items-center justify-center gap-1 h-full transition-all duration-200 ${
      active
        ? "text-emerald-700"
        : "text-slate-500 hover:text-emerald-600"
    }`;

  const activeIndicator = (active) =>
    active && (
      <span className="absolute top-0 left-1/2 -translate-x-1/2 w-9 h-[3px] bg-emerald-600 rounded-full" />
    );

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-[0_-5px_20px_rgba(15,23,42,0.08)]">
      <div className="h-16 flex items-center">

        {/* HOME */}
        <Link to="/" className={itemClass(isHome)}>
          {activeIndicator(isHome)}
          <FaHome className="text-lg" />
          <span className="text-[10px] font-semibold tracking-wide">
            Home
          </span>
        </Link>

        {/* JOBS */}
        <Link to="/all-jobs" className={itemClass(isJobs)}>
          {activeIndicator(isJobs)}
          <FaBriefcase className="text-lg" />
          <span className="text-[10px] font-semibold tracking-wide">
            Jobs
          </span>
        </Link>

        {/* VENDOR TRACKER */}
        <Link
          to="/vendor-tracker"
          className={itemClass(isVendorTracker)}
        >
          {activeIndicator(isVendorTracker)}
          <FaUsers className="text-lg" />
          <span className="text-[10px] font-semibold tracking-wide">
            Vendor Tracker
          </span>
        </Link>

      </div>
    </div>
  );
}

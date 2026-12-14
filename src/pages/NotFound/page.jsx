
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Compass,
  Home,
  Search,
  Headset,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function NotFound() {
  return (
  <>
  <Navbar/>
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8fafc] px-5 py-16">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-2xl text-center">



        {/* 404 ILLUSTRATION */}
        <div className="relative mb-8">
          <h1 className="select-none text-[125px] font-black leading-none tracking-tighter text-slate-200 sm:text-[190px]">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-100 bg-white shadow-xl shadow-emerald-900/5 sm:h-24 sm:w-24">
              <Compass
                size={44}
                strokeWidth={1.5}
                className="text-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        <div className="mx-auto max-w-lg">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-emerald-600">
            Page Not Found
          </p>

          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Oops! You're off track.
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back to the right place and continue exploring
            opportunities with TechBy.
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">

          {/* PRIMARY HOME BUTTON */}
          <Link
            to="/"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald-600/30"
          >
            <Home size={17} />
            Go to Home
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>

          {/* BROWSE JOBS BUTTON */}
          <Link
            to="/all-jobs"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50"
          >
            <Search size={17} />
            Browse Jobs
          </Link>
        </div>

     

      </div>
    </div>
       <Footer/>
    </>
  );
}

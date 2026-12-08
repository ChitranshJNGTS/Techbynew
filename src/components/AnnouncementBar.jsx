
import React from "react";
import { Sparkles, BriefcaseBusiness, ShieldCheck, Zap } from "lucide-react";

const announcements = [
  { icon: Sparkles, text: "100% Free Platform for Job Seekers" },
  { icon: BriefcaseBusiness, text: "Browse & Apply for Jobs – Completely Free" },
  { icon: Zap, text: "Discover New Job Opportunities Daily" },
  { icon: ShieldCheck, text: "No Candidate Registration Fees" },
  { icon: BriefcaseBusiness, text: "Find Your Next Career Opportunity with TechBy" },
];

const AnnouncementBar = () => {
  return (
<div className="relative w-full overflow-hidden border-b mt-15 sm:mt-17 border-emerald-400/20 bg-slate-950 py-2.5">
      <div className="flex w-max animate-marquee items-center">
        {[...announcements, ...announcements, ...announcements, ...announcements].map(
          (item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="mx-7 flex shrink-0 items-center gap-2 text-xs font-semibold tracking-wide text-slate-200 sm:text-sm"
              >
                <Icon size={15} className="text-emerald-400" />
                <span>{item.text}</span>
                <span className="ml-7 text-emerald-500">✦</span>
              </div>
            );
          }
        )}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }

        .animate-marquee {
          animation: marquee 35s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AnnouncementBar;

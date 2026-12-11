
import React from "react";
import {
  Sparkles,
  BriefcaseBusiness,
  ShieldCheck,
  Zap,
} from "lucide-react";

const announcements = [
  { icon: Sparkles, text: "100% Free Platform for Job Seekers" },
  { icon: BriefcaseBusiness, text: "Browse & Apply for Jobs – Completely Free" },
  { icon: Zap, text: "Discover New Job Opportunities Daily" },
  { icon: ShieldCheck, text: "No Candidate Registration Fees" },
  {
    icon: BriefcaseBusiness,
    text: "Find Your Next Career Opportunity with TechBy",
  },
];

const AnnouncementBar = () => {
  return (
    <div className="relative md:mt-14 lg:mt-17 mt-16 w-full overflow-hidden border-b border-emerald-400/20 bg-slate-950 sm:mt-17">
      <div className="mx-auto max-w-[75rem] overflow-hidden py-3">
        <div className="announcement-track flex w-max items-center">
          {[...announcements, ...announcements].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex shrink-0 items-center gap-2 px-7 text-xs font-semibold tracking-wide text-slate-200 sm:text-sm"
              >
                <Icon
                  size={15}
                  className="shrink-0 text-emerald-400"
                />

                <span className="whitespace-nowrap">{item.text}</span>

                <span className="ml-5 text-emerald-500">✦</span>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .announcement-track {
          animation: announcement-scroll 40s linear infinite;
          will-change: transform;
        }

        .announcement-track:hover {
          animation-play-state: paused;
        }

        @keyframes announcement-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AnnouncementBar;

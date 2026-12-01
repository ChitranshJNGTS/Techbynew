
import React from "react";
import {
  Headset,
  Mail,
  MessageCircle,
  Clock3,
  ArrowUpRight,
  HelpCircle,
  ShieldCheck,
  BriefcaseBusiness,
  FileCheck2,
  LifeBuoy,
  ChevronRight,
} from "lucide-react";

import IndependentJobPosting from "./IndependentJobPosting";

const SUPPORT_EMAIL = "support@techby.in";

const SUPPORT_SUBJECT = "TechBy Recruiter Support Request";

const mailtoLink = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  SUPPORT_SUBJECT
)}`;

const supportTopics = [
  {
    icon: BriefcaseBusiness,
    title: "Job Requirements",
    description:
      "Assistance with job details, position requirements, hiring information, and job-related queries.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: FileCheck2,
    title: "Candidate Submissions",
    description:
      "Get help with candidate submissions, submission tracking, interview updates, and feedback.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: ShieldCheck,
    title: "Account & Security",
    description:
      "Support for login issues, password resets, profile settings, and account access.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

const HelpSupport = () => {
  return (
    <div className="min-h-screen space-y-7 bg-slate-50/70 pb-8">
      {/* PAGE HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <LifeBuoy size={15} />
            Recruiter Workspace
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Help & Support
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Find assistance with your TechBy recruiter account, job
            requirements, candidate submissions, and other workspace-related
            queries.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Support Center
        </div>
      </div>

      {/* MAIN SUPPORT BANNER */}
      <section className="relative isolate overflow-hidden rounded-2xl bg-slate-950 shadow-sm">
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 p-6 sm:p-9 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-500/15 text-emerald-400">
              <Headset size={27} strokeWidth={1.8} />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
              We're here to assist
            </p>

            <h3 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              How can we help
              <span className="text-emerald-400"> you today?</span>
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Have a question or facing an issue? Our support team is available
              to help you resolve workspace-related concerns and keep your
              recruitment workflow running smoothly.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={mailtoLink}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                <Mail size={17} />
                Contact Support
                <ArrowUpRight size={16} />
              </a>

              <span className="text-xs text-slate-400">
                {SUPPORT_EMAIL}
              </span>
            </div>
          </div>

          <div className="hidden min-w-[210px] lg:flex lg:justify-end">
            <div className="flex h-48 w-48 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-500/10">
                <Headset
                  size={66}
                  strokeWidth={1.2}
                  className="text-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Contact Information
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Reach our team through the official TechBy support channel.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* EMAIL CARD */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-200 hover:shadow-md sm:p-6">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Mail size={21} />
              </div>

              <ArrowUpRight
                size={18}
                className="text-slate-300 transition group-hover:text-emerald-600"
              />
            </div>

            <h4 className="mt-5 font-bold text-slate-900">
              Email Support
            </h4>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Send your questions, report an issue, or request assistance from
              our support team.
            </p>

            <a
              href={mailtoLink}
              className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              {SUPPORT_EMAIL}
              <ChevronRight size={16} />
            </a>
          </div>

          {/* RESPONSE CARD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Clock3 size={21} />
              </div>

              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                Support Requests
              </span>
            </div>

            <h4 className="mt-5 font-bold text-slate-900">
              Request Assistance
            </h4>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Describe your issue clearly and include relevant details so our
              team can understand and review your request.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-600">
              <MessageCircle size={16} className="text-blue-600" />
              Detailed support requests are preferred.
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT CATEGORIES */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900">
            How can we assist you?
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Select the relevant topic when contacting our support team.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {supportTopics.map((topic) => {
            const Icon = topic.icon;

            return (
              <div
                key={topic.title}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-5 transition hover:border-slate-200 hover:bg-white hover:shadow-sm"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${topic.color}`}
                >
                  <Icon size={21} strokeWidth={1.9} />
                </div>

                <h4 className="font-bold text-slate-900">
                  {topic.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {topic.description}
                </p>

                <a
                  href={`${mailtoLink}&body=${encodeURIComponent(
                    `Hello TechBy Support Team,\n\nI need assistance regarding: ${topic.title}.\n\nDescription:\n`
                  )}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 transition hover:text-emerald-800"
                >
                  Get assistance
                  <ArrowUpRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
              <HelpCircle size={21} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Need additional assistance?
              </h3>

              <p className="mt-1 max-w-xl text-sm leading-6 text-slate-600">
                Our support team is ready to review your query. Send us an
                email with the relevant details.
              </p>
            </div>
          </div>

          <a
            href={mailtoLink}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Contact TechBy
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* INDEPENDENT JOB POSTING */}
      {/* <div className="border-t border-slate-200 pt-7">
        <IndependentJobPosting />
      </div> */}
    </div>
  );
};

export default HelpSupport;

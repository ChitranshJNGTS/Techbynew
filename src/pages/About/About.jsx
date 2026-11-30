
import React from "react";
import {
  BriefcaseBusiness,
  Users,
  Target,
  Eye,
  GraduationCap,
  Building2,
  Headphones,
  FileText,
  ArrowRight,
  CheckCircle2,
  Globe2,
  HeartHandshake,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Free Job Opportunities",
    description:
      "Explore job openings across multiple industries, locations, and experience levels without paying us to access job information.",
  },
  {
    icon: Building2,
    title: "IT & Non-IT Jobs",
    description:
      "Discover opportunities in software development, engineering, BPO, customer support, sales, recruitment, and more.",
  },
  {
    icon: FileText,
    title: "Government Job Updates",
    description:
      "Stay updated with recruitment notifications, eligibility details, important dates, and opportunities from SSC, UPSC, Railways, and Banking.",
  },
  {
    icon: GraduationCap,
    title: "Career & Interview Support",
    description:
      "Get useful career resources, interview preparation guidance, and professional development information.",
  },
  {
    icon: Users,
    title: "Recruiter Connections",
    description:
      "We aim to connect recruiters, staffing agencies, employers, and suitable candidates through a streamlined hiring platform.",
  },
  {
    icon: Headphones,
    title: "Candidate Support",
    description:
      "We strive to make job discovery easier by sharing useful information and helping candidates navigate opportunities.",
  },
];

const commitments = [
  "Accessible job information for everyone",
  "No candidate charges for accessing job listings on TechBy",
  "Opportunities across IT and Non-IT industries",
  "Useful career and government job updates",
  "A transparent and candidate-focused approach",
];

export default function About() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar/>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.22),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
              <Globe2 size={16} />
              About TechBy
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Connecting Talent
              <span className="block text-emerald-400">
                With Opportunities.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              We are building a platform where job seekers can discover
              opportunities, recruiters can connect with talent, and everyone
              can take a step toward a better career.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-bold text-white transition hover:bg-emerald-600"
              >
                Explore Jobs <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3.5 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ["IT & Non-IT", "Job Categories"],
              ["Free", "Job Access"],
              ["India & Beyond", "Opportunities"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
                <p className="text-xl font-extrabold text-emerald-400">
                  {value}
                </p>
                <p className="mt-1 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Who We Are
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            Making job discovery simpler for everyone.
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            TechBy is a career and job information platform focused on
            simplifying the job search and recruitment process. We share
            opportunities across different industries and help candidates
            discover roles that match their skills, experience, and career
            goals.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            From IT and Non-IT openings to BPO, customer support, sales,
            recruitment, and government job updates, our goal is to bring
            useful opportunities and career information together in one place.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Through TechBy, we also aim to create meaningful connections
            between job seekers, recruiters, staffing partners, and employers.
          </p>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-emerald-50 p-8 sm:p-10">
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <HeartHandshake size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                Opportunities for Everyone
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                We believe that talent exists everywhere, and access to job
                information should not be a barrier to finding the right
                opportunity.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Discover opportunities",
                  "Explore career options",
                  "Connect with recruiters",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-emerald-600"
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 -z-10 size-28 rounded-full bg-emerald-200/60 blur-2xl" />
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              What We Do
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Everything to move your career forward
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              TechBy brings job opportunities, career resources, and
              recruitment connections together.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-7 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <Target size={30} />
            </div>

            <h3 className="mt-7 text-2xl font-extrabold">Our Mission</h3>
            <p className="mt-4 leading-8 text-slate-300">
              To make job opportunities easier to access and help candidates
              discover career paths that match their skills, experience, and
              aspirations. We aim to simplify connections between job seekers
              and recruiters through accessible job information and useful
              career resources.
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-50 p-8 sm:p-10">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Eye size={30} />
            </div>

            <h3 className="mt-7 text-2xl font-extrabold text-slate-900">
              Our Vision
            </h3>
            <p className="mt-4 leading-8 text-slate-600">
              To become a trusted career and recruitment platform that
              connects opportunities with talent across India and beyond,
              creating a more accessible and informed job-search experience
              for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="border-y border-slate-100 bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              Our Promise
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our commitment to job seekers
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We want every candidate to have a better experience while
              discovering opportunities. Our approach is built around
              accessibility, useful information, and transparency.
            </p>
          </div>

          <div className="space-y-4">
            {commitments.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <p className="text-sm font-medium leading-6 text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-emerald-600 px-7 py-14 text-center sm:px-12 sm:py-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Your next opportunity starts here.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-50">
            Explore the latest job openings, stay informed, and take the next
            step in your career journey with TechBy.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-emerald-700 transition hover:bg-emerald-50"
            >
              Find Jobs <ArrowRight size={18} />
            </Link>

            <a
              href="https://t.me/TechByJobs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircle size={18} />
              Join Our Community
            </a>
          </div>
        </div>
      </section>

      {/* Footer Contact Strip */}
      <section className="border-t border-slate-100 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-lg font-extrabold text-slate-900">
              Tech<span className="text-emerald-600">By</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Connecting Talent With Opportunities.
            </p>
          </div>

          <a
            href="mailto:support@techby.in"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-emerald-600"
          >
            <Mail size={17} />
            support@techby.in
          </a>
        </div>
      </section>
      <Footer/>
    </div>
  );
}

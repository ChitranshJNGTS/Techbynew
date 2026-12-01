
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  Search,
  FileCheck2,
  GraduationCap,
  Newspaper,
  Handshake,
  Target,
  Eye,
  ShieldCheck,
  CheckCircle2,
  Mail,
  TrendingUp,
  Building2,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const About = () => {
  const services = [
    {
      icon: Search,
      title: "Job Opportunities",
      description:
        "Explore job opportunities across different industries, experience levels, and work arrangements.",
    },
    {
      icon: Building2,
      title: "Recruiter Platform",
      description:
        "A platform for recruiters to publish job requirements and connect with potential candidates.",
    },
    {
      icon: Users,
      title: "Vendor Collaboration",
      description:
        "Help recruitment partners track candidate submissions and stay informed about submission progress.",
    },
    {
      icon: Newspaper,
      title: "Career & Job Updates",
      description:
        "Access government job notifications, recruitment updates, and useful career-related information.",
    },
    {
      icon: GraduationCap,
      title: "Interview Preparation",
      description:
        "Explore interview preparation resources to improve your confidence and readiness for opportunities.",
    },
    {
      icon: FileCheck2,
      title: "Career Resources",
      description:
        "Discover useful resources and information to support your professional development.",
    },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Transparency",
      description:
        "We believe job seekers and recruitment partners deserve clear and accessible information.",
    },
    {
      icon: Target,
      title: "Accessibility",
      description:
        "We aim to make career opportunities and recruitment resources easier to discover and access.",
    },
    {
      icon: Handshake,
      title: "Collaboration",
      description:
        "We encourage meaningful connections between candidates, recruiters, and recruitment partners.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description:
        "We continuously work to improve the platform and make career-related processes more convenient.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-slate-950">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-teal-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                ABOUT TECHBY
              </div>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Connecting Talent.
                <span className="block text-emerald-400">
                  Creating Opportunities.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                TechBy is a career and recruitment platform designed to
                bring job seekers, recruiters, and recruitment partners
                together through accessible job opportunities, recruitment
                tools, and career resources.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/all-jobs"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  Explore Opportunities
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-emerald-400 hover:bg-white/5"
                >
                  Contact Us
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">
                Who We Are
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                A platform built around careers and recruitment.
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Finding the right opportunity and identifying the right
                talent can be challenging. Information is often spread
                across multiple platforms, while recruitment coordination
                can involve several different processes.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                TechBy aims to bring these experiences closer together.
                We provide job discovery resources for candidates and
                recruitment-focused tools for recruiters and their
                partners, creating a more connected recruitment
                environment.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                Our focus is to make career information easier to find,
                recruitment collaboration more organized, and access to
                opportunities more convenient.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-9">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <BriefcaseBusiness size={22} />
                    </div>
                    <h3 className="mt-5 font-bold text-slate-900">
                      Job Seekers
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Discover opportunities and career information.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Building2 size={22} />
                    </div>
                    <h3 className="mt-5 font-bold text-slate-900">
                      Recruiters
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Publish requirements and connect with talent.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                      <Users size={22} />
                    </div>
                    <h3 className="mt-5 font-bold text-slate-900">
                      Vendors
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Coordinate and track candidate submissions.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                      <GraduationCap size={22} />
                    </div>
                    <h3 className="mt-5 font-bold text-slate-900">
                      Professionals
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Access resources for career development.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-full bg-emerald-100 blur-2xl" />
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="border-y border-slate-200 bg-slate-50">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Target size={24} />
              </div>

              <h2 className="mt-7 text-2xl font-bold text-slate-900">
                Our Mission
              </h2>

              <p className="mt-4 text-base leading-8 text-slate-600">
                To make career opportunities, recruitment information,
                and collaboration tools more accessible by creating a
                connected platform that supports job seekers, recruiters,
                and recruitment partners.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Eye size={24} />
              </div>

              <h2 className="mt-7 text-2xl font-bold text-slate-900">
                Our Vision
              </h2>

              <p className="mt-4 text-base leading-8 text-slate-600">
                To build a trusted and accessible career ecosystem where
                discovering opportunities, connecting with talent, and
                managing recruitment collaboration become simpler and
                more efficient.
              </p>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              What We Offer
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Everything connected to career growth.
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-500">
              Explore the services and resources available across the
              TechBy platform.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-200 hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Values */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-400">
                What Guides Us
              </p>

              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                The principles behind TechBy.
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                Our approach is shaped by the importance of accessibility,
                transparency, collaboration, and continuous improvement.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div key={index}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-white">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Free Access Section */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-8 rounded-3xl border border-emerald-100 bg-emerald-50/60 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:p-12">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <CheckCircle2 size={18} />
                Accessible Job Discovery
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
                Opportunities should be easier to access.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                TechBy provides free access to job discovery for candidates.
                Our goal is to help people explore opportunities and
                career-related information without charging candidates
                to browse job listings.
              </p>
            </div>

            <Link
              to="/all-jobs"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Browse Jobs
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Let's Connect
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Be part of the TechBy community.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">
              Whether you are looking for opportunities, hiring talent,
              or exploring recruitment collaboration, TechBy is here
              to help you get started.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <Mail size={17} />
                Get in Touch
              </Link>

              <Link
                to="/all-jobs"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700"
              >
                Explore Jobs
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;

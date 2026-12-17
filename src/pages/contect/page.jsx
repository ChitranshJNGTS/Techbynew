
import React from "react";
import {
  Mail,
  Headphones,
  BriefcaseBusiness,
  UserRound,
  MessageSquareText,
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  ChevronRight,
} from "lucide-react";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";

const ContactUs = () => {
  const supportEmail = "support@techby.in";

  const contactOptions = [
    {
      icon: Headphones,
      title: "Technical Support",
      description:
        "Report website errors, technical difficulties, login issues, or other platform-related problems.",
      subject: "Technical Support - TechBy",
    },
    {
      icon: BriefcaseBusiness,
      title: "Jobs & Recruitment",
      description:
        "Get assistance with job listings, applications, recruiter accounts, or recruitment-related queries.",
      subject: "Jobs & Recruitment Inquiry - TechBy",
    },
    {
      icon: UserRound,
      title: "Account Assistance",
      description:
        "Need help with your account, profile information, registration, or account access?",
      subject: "Account Assistance - TechBy",
    },
    {
      icon: MessageSquareText,
      title: "General Enquiries",
      description:
        "Share feedback, suggestions, partnership proposals, or any other general enquiry.",
      subject: "General Enquiry - TechBy",
    },
  ];

  const handleEmail = (subject) => {
    window.location.href = `mailto:${supportEmail}?subject=${encodeURIComponent(
      subject
    )}`;
  };

  return (
    <>
      <Navbar />
      <SEO
  title="Contact TechBy | Recruitment & Support"
  description="Contact TechBy for recruitment enquiries, job-related assistance, vendor support, business partnerships and general questions. Email support@techby.in."
  path="/contact-us"
/>
      <main className="min-h-screen bg-[#f8fafc] pt-20">
        {/* Page Header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                TECHBY SUPPORT
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                How can we help you?
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Whether you have a question, need assistance, or want to
                share feedback, our team is ready to help. Reach out to us
                through our official support email.
              </p>
            </div>
          </div>
        </section>

        {/* Main Contact Content */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_350px] lg:gap-12">
            {/* Contact Categories */}
            <div>
              <div className="mb-7">
                <h2 className="text-xl font-bold text-slate-900">
                  What do you need help with?
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Select a category to prepare an email for our support team.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {contactOptions.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleEmail(item.subject)}
                      className="group flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-200 hover:border-emerald-300 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                          <Icon size={21} strokeWidth={1.8} />
                        </div>

                        <ArrowUpRight
                          size={18}
                          className="text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600"
                        />
                      </div>

                      <h3 className="mt-5 text-base font-semibold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Before Contacting */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Help us resolve your query faster
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Please include your registered email address, a
                      clear description of the issue, and any relevant
                      screenshots or reference details in your message.
                    </p>

                    <p className="mt-3 text-xs font-medium text-slate-500">
                      For your security, never share your password or OTP.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Information */}
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
                <Mail size={22} />
              </div>

              <h2 className="mt-6 text-xl font-bold text-slate-900">
                Contact Support
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                For all support requests and general enquiries, contact us
                using our official email address.
              </p>

              <div className="my-7 border-t border-slate-100" />

              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Official Support Email
              </p>

              <a
                href={`mailto:${supportEmail}`}
                className="mt-3 block break-all text-lg font-bold text-emerald-700 transition hover:text-emerald-800"
              >
                {supportEmail}
              </a>

              <a
                href={`mailto:${supportEmail}?subject=${encodeURIComponent(
                  "Support Request - TechBy"
                )}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <Mail size={17} />
                Send an Email
                <ArrowUpRight size={16} />
              </a>

              <div className="my-7 border-t border-slate-100" />

              <div className="flex items-start gap-3">
                <Clock3
                  size={18}
                  className="mt-0.5 shrink-0 text-slate-400"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Support Availability
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Our team will review your email and respond as soon
                    as possible. Response times may vary.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <p className="text-xs leading-5 text-slate-600">
                  Please use a relevant email subject so we can identify
                  and handle your enquiry efficiently.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* Bottom Section */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <h3 className="font-semibold text-slate-900">
                We're committed to helping you.
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Thank you for being part of the TechBy community.
              </p>
            </div>

            <a
              href={`mailto:${supportEmail}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Email TechBy Support
              <ChevronRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ContactUs;

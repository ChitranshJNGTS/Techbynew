
import React from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Database,
  Cookie,
  UserCheck,
  Share2,
  FileText,
  Mail,
  ChevronRight,
  Globe,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const sections = [
  {
    id: "information",
    icon: Database,
    title: "1. Information We Collect",
    content: (
      <>
        <p>
          When you use TechBy, we may collect information that helps us provide
          job-related services and improve your experience.
        </p>
        <ul>
          <li>
            <strong>Personal Information:</strong> Name, email address, phone
            number, and other details you voluntarily provide.
          </li>
          <li>
            <strong>Job Application Information:</strong> Resume, work
            experience, education, skills, and employment preferences submitted
            when applying for opportunities.
          </li>
          <li>
            <strong>Recruiter Information:</strong> Name, business email,
            company details, and recruitment-related information.
          </li>
          <li>
            <strong>Technical Information:</strong> IP address, browser type,
            device information, pages visited, and general website usage data.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "usage",
    icon: UserCheck,
    title: "2. How We Use Your Information",
    content: (
      <>
        <p>We may use collected information to:</p>
        <ul>
          <li>Provide and improve our job listing and recruitment services.</li>
          <li>Process applications and share candidate details with relevant recruiters or employers when appropriate.</li>
          <li>Communicate job updates, application-related information, and service announcements.</li>
          <li>Respond to support requests and user inquiries.</li>
          <li>Maintain website security and prevent fraudulent activities.</li>
          <li>Understand website usage and improve platform performance.</li>
        </ul>
      </>
    ),
  },
  {
    id: "resume",
    icon: FileText,
    title: "3. Resumes and Job Applications",
    content: (
      <>
        <p>
          Candidates may submit resumes and other professional information
          while applying for jobs listed on TechBy.
        </p>
        <p>
          This information may be shared with the relevant recruiter, employer,
          or hiring partner for recruitment and evaluation purposes.
        </p>
        <p>
          Please ensure that the information you submit is accurate and that
          you have permission to share any personal information included in
          your resume.
        </p>
        <p>
          TechBy does not guarantee employment, interviews, or selection.
          Final hiring decisions are made by the respective employers or
          recruiters.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    icon: Share2,
    title: "4. Information Sharing and Disclosure",
    content: (
      <>
        <p>
          We do not sell personal information to third parties. However, we
          may share relevant information in the following situations:
        </p>
        <ul>
          <li>
            <strong>Recruiters and Employers:</strong> To facilitate job
            applications and recruitment activities.
          </li>
          <li>
            <strong>Service Providers:</strong> With trusted providers that
            help us operate our website, hosting, storage, communication, and
            other services.
          </li>
          <li>
            <strong>Legal Requirements:</strong> When disclosure is required
            by applicable law, regulation, or a lawful request.
          </li>
          <li>
            <strong>Security:</strong> To protect TechBy, our users, and the
            public against fraud, misuse, or security threats.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "5. Cookies and Tracking Technologies",
    content: (
      <>
        <p>
          TechBy may use cookies and similar technologies to improve website
          functionality, remember preferences, understand visitor activity,
          and support analytics or advertising.
        </p>
        <p>
          Third-party services, including analytics and advertising providers,
          may also use cookies or similar technologies according to their own
          privacy policies.
        </p>
        <p>
          You can manage or disable cookies through your browser settings.
          Some website features may not function properly if cookies are
          disabled.
        </p>
      </>
    ),
  },
  {
    id: "security",
    icon: LockKeyhole,
    title: "6. Data Security",
    content: (
      <>
        <p>
          We take reasonable technical and organizational measures to protect
          information against unauthorized access, alteration, disclosure, or
          destruction.
        </p>
        <p>
          However, no method of internet transmission or electronic storage is
          completely secure. Therefore, we cannot guarantee absolute data
          security.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    icon: Database,
    title: "7. Data Retention",
    content: (
      <p>
        We retain personal information only for as long as reasonably
        necessary for the purposes described in this policy, including
        providing services, maintaining records, resolving disputes, and
        complying with applicable legal obligations. Retention periods may
        vary depending on the type of information and its purpose.
      </p>
    ),
  },
  {
    id: "thirdparty",
    icon: Globe,
    title: "8. Third-Party Websites and Services",
    content: (
      <p>
        Our website may contain links to external websites, job portals,
        employer websites, social media platforms, or third-party services.
        TechBy does not control these external platforms and is not
        responsible for their content, privacy practices, or security. We
        encourage users to review the privacy policies of those services
        before sharing personal information.
      </p>
    ),
  },
  {
    id: "rights",
    icon: UserCheck,
    title: "9. Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on applicable laws, you may have the right to:
        </p>
        <ul>
          <li>Request access to personal information we hold about you.</li>
          <li>Request correction of inaccurate or incomplete information.</li>
          <li>Request deletion of your personal information, subject to legal obligations.</li>
          <li>Withdraw consent where processing is based on your consent.</li>
          <li>Raise concerns or complaints about how your information is handled.</li>
        </ul>
        <p>
          To make a privacy-related request, contact us using the email address
          provided below.
        </p>
      </>
    ),
  },
  {
    id: "children",
    icon: ShieldCheck,
    title: "10. Children's Privacy",
    content: (
      <p>
        TechBy is not intended to knowingly collect personal information from
        children in violation of applicable laws. If you believe a child has
        provided personal information to us without appropriate authorization,
        please contact us so we can review the request and take appropriate
        action.
      </p>
    ),
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "11. Changes to This Privacy Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our services, business practices, or applicable legal requirements.
        Any revised version will be published on this page with an updated
        effective date. We encourage users to review this page periodically.
      </p>
    ),
  },
  {
  id: "analytics",
  icon: Globe,
  title: "12. Analytics and Website Usage",
  content: (
    <>
      <p>
        TechBy may use analytics services, including Google Analytics,
        to understand website traffic, visitor interactions, and
        platform performance.
      </p>
      <p>
        These services may collect information such as device type,
        browser information, pages visited, approximate location,
        and interactions with the website.
      </p>
      <p>
        Analytics providers process information according to their
        applicable privacy policies and service terms.
      </p>
    </>
  ),
},
{
  id: "advertising",
  icon: Cookie,
  title: "13. Advertising and Advertising Cookies",
  content: (
    <>
      <p>
        TechBy may display advertisements through third-party
        advertising providers, including Google, if advertising
        services are enabled on the website.
      </p>
      <p>
        Advertising providers may use cookies or similar technologies
        to deliver, measure, and personalize advertisements according
        to their policies and applicable requirements.
      </p>
      <p>
        Users may manage advertising personalization through the
        relevant advertising provider's settings.
      </p>
      <p>
        Please review the privacy policies of third-party advertising
        providers for additional information about their practices.
      </p>
    </>
  ),
},
];

export default function PrivacyPolicy() {
  return (
   <>
      <Navbar/>
    <main className="min-h-screen mt-15 bg-slate-50 text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden  bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.2),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
              <ShieldCheck size={17} />
              Your Privacy Matters
            </div>

            <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Privacy <span className="text-emerald-400">Policy</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              At TechBy, we respect your privacy and are committed to
              protecting the personal information you share with us while
              exploring job opportunities and using our services.
            </p>

            <p className="mt-6 text-sm text-slate-400">
              Effective Date: November 25, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Policy Intro */}
      <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <LockKeyhole size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                About This Policy
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                This Privacy Policy explains how TechBy collects, uses,
                stores, and shares information when you visit{" "}
                <a
                  href="https://techby.in"
                  className="font-semibold text-emerald-600 hover:underline"
                >
                  techby.in
                </a>{" "}
                or use our services. By using our website, you acknowledge
                this policy. Where consent is legally required, we will seek
                it separately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Layout */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[260px_1fr] lg:py-16">
        {/* Table of Contents */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
          <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-slate-900">
            On This Page
          </h3>

          <nav className="space-y-1">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                <span>{section.title}</span>
                <ChevronRight size={15} />
              </a>
            ))}
          </nav>
        </aside>

        {/* Policy Content */}
        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                id={section.id}
                key={section.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon size={21} />
                  </div>

                  <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    {section.title}
                  </h2>
                </div>

                <div className="policy-content mt-5 space-y-4 text-sm leading-8 text-slate-600">
                  {section.content}
                </div>
              </article>
            );
          })}

          {/* Contact */}
          <div className="rounded-2xl bg-slate-950 p-7 text-white sm:p-9">
            <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Mail size={24} />
            </div>

            <h2 className="mt-5 text-2xl font-extrabold">
              Questions About Your Privacy?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              If you have questions, concerns, or requests regarding this
              Privacy Policy or your personal information, please contact
              our team.
            </p>

            <a
              href="mailto:support@techby.in?subject=Privacy%20Policy%20Query"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-white transition hover:bg-emerald-600"
            >
              <Mail size={17} />
              support@techby.in
            </a>
          </div>
        </div>
      </section>
<Footer/>
      <style>{`
        .policy-content ul {
          list-style: disc;
          padding-left: 1.35rem;
        }
        .policy-content li {
          padding-left: 0.25rem;
          margin-top: 0.45rem;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </main>
    </>
  );
}

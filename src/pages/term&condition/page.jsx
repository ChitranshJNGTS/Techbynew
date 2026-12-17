
import React from "react";
import {
  FileText,
  ShieldCheck,
  BriefcaseBusiness,
  Users,
  UserCheck,
  AlertTriangle,
  Scale,
  Globe,
  Ban,
  RefreshCw,
  Mail,
  ChevronRight,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import SEO from "../../components/SEO";

const sections = [
  {
    id: "acceptance",
    icon: FileText,
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to TechBy. These Terms and Conditions govern your access to
          and use of our website, services, and related features available at
          techby.in.
        </p>
        <p>
          By accessing or using TechBy, you agree to comply with these Terms
          and our Privacy Policy. If you do not agree with these terms, please
          discontinue using our website.
        </p>
      </>
    ),
  },
  {
    id: "about",
    icon: BriefcaseBusiness,
    title: "2. About TechBy",
    content: (
      <>
        <p>
          TechBy is a job information and recruitment platform that aims to
          connect job seekers, recruiters, staffing agencies, and employers.
        </p>
        <p>Our platform may provide:</p>
        <ul>
          <li>IT and Non-IT job opportunities.</li>
          <li>BPO, customer support, sales, and recruitment openings.</li>
          <li>Government job notifications and recruitment updates.</li>
          <li>Career guidance and interview preparation resources.</li>
          <li>Recruitment-related services and employer connections.</li>
        </ul>
        <p>
          TechBy is a platform for discovering opportunities. We are not the
          employer for every vacancy published on the website.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    icon: UserCheck,
    title: "3. User Eligibility and Accounts",
    content: (
      <>
        <p>
          By using TechBy, you confirm that you are legally capable of
          entering into a binding agreement under applicable law.
        </p>
        <p>
          If you create an account, you agree to provide accurate and
          up-to-date information and maintain the confidentiality of your
          login credentials.
        </p>
        <ul>
          <li>You are responsible for activities performed through your account.</li>
          <li>You must not share your password or account access with unauthorized individuals.</li>
          <li>You must notify us if you suspect unauthorized access to your account.</li>
          <li>You must not create accounts using false or misleading information.</li>
        </ul>
      </>
    ),
  },
  {
    id: "jobseekers",
    icon: Users,
    title: "4. Terms for Job Seekers",
    content: (
      <>
        <p>Job seekers using TechBy agree to:</p>
        <ul>
          <li>Submit accurate personal, educational, and professional information.</li>
          <li>Upload genuine resumes and supporting documents.</li>
          <li>Apply only for opportunities for which they are genuinely interested and eligible.</li>
          <li>Communicate professionally with recruiters and employers.</li>
          <li>Verify job details, employer identity, and employment conditions before accepting an offer.</li>
        </ul>
        <p>
          TechBy does not guarantee interviews, job offers, employment,
          salary, or selection. Final recruitment decisions are made by the
          respective employers or recruiters.
        </p>
      </>
    ),
  },
  {
    id: "recruiters",
    icon: BriefcaseBusiness,
    title: "5. Terms for Recruiters and Employers",
    content: (
      <>
        <p>
          Recruiters, staffing agencies, and employers using TechBy must
          ensure that the information they provide is genuine, accurate, and
          authorized for publication.
        </p>
        <ul>
          <li>Job descriptions must contain accurate role requirements and employment details.</li>
          <li>Recruiters must not publish fake, misleading, or unauthorized vacancies.</li>
          <li>Candidate information must be handled responsibly and used only for legitimate recruitment purposes.</li>
          <li>Recruiters must not misuse candidate contact details or resumes.</li>
          <li>Recruiters must comply with applicable employment, privacy, and data protection laws.</li>
        </ul>
        <p>
          TechBy reserves the right to review, modify, reject, or remove job
          postings that violate these Terms or appear misleading or harmful.
        </p>
      </>
    ),
  },
  {
    id: "free",
    icon: ShieldCheck,
    title: "6. Free Job Access and Payments",
    content: (
      <>
        <p>
          TechBy aims to make job information accessible to candidates without
          charging them simply to browse job listings or access publicly
          available job information on our platform.
        </p>
        <p>
          Certain optional services, training programs, interview support
          products, or other offerings may carry separate charges where
          clearly disclosed before purchase.
        </p>
        <p>
          Any applicable payment terms, pricing, cancellation conditions, and
          refund policies will be communicated separately for the relevant
          paid service.
        </p>
        <p>
          Candidates should be cautious of anyone requesting money in exchange
          for guaranteed employment or selection while claiming to represent
          TechBy.
        </p>
      </>
    ),
  },
  {
    id: "accuracy",
    icon: AlertTriangle,
    title: "7. Job Listings and Information Accuracy",
    content: (
      <>
        <p>
          We make reasonable efforts to share useful and relevant job
          information. However, job details may change without notice.
        </p>
        <p>
          Vacancies, salary ranges, locations, eligibility requirements,
          application deadlines, and hiring processes are determined by the
          respective employers or recruiters.
        </p>
        <p>
          Users should independently verify important information with the
          employer or recruiter before sharing documents, attending interviews,
          or making employment-related decisions.
        </p>
        <p>
          TechBy does not guarantee that every listing is current, available,
          complete, or accurate at all times.
        </p>
      </>
    ),
  },
  {
    id: "prohibited",
    icon: Ban,
    title: "8. Prohibited Activities",
    content: (
      <>
        <p>Users must not:</p>
        <ul>
          <li>Publish fake jobs, fraudulent offers, or misleading information.</li>
          <li>Submit false resumes, credentials, or identity information.</li>
          <li>Impersonate another person, recruiter, company, or organization.</li>
          <li>Collect or misuse personal information belonging to other users.</li>
          <li>Upload malicious files, viruses, or harmful software.</li>
          <li>Attempt unauthorized access to the website or its systems.</li>
          <li>Use automated methods to scrape or misuse website content without authorization.</li>
          <li>Engage in harassment, discrimination, spam, or unlawful activities.</li>
        </ul>
        <p>
          We may restrict, suspend, or terminate access for users who violate
          these rules.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    icon: LockKeyhole,
    title: "9. Privacy and Personal Information",
    content: (
      <p>
        Your use of TechBy is also governed by our Privacy Policy, which
        explains how personal information, resumes, application details, and
        other data may be collected, used, stored, and shared. Please review
        our{" "}
        <Link
          to="/privacy-policy"
          className="font-semibold text-emerald-600 hover:underline"
        >
          Privacy Policy
        </Link>{" "}
        before submitting personal information.
      </p>
    ),
  },
  {
    id: "intellectual",
    icon: FileText,
    title: "10. Intellectual Property",
    content: (
      <>
        <p>
          Unless otherwise stated, the TechBy website design, branding,
          logos, original content, and platform materials are owned by or
          licensed to TechBy.
        </p>
        <p>
          You may access and use website content for personal,
          non-commercial job-search purposes. You must not copy, reproduce,
          distribute, modify, or commercially exploit TechBy content without
          prior written permission.
        </p>
        <p>
          Job descriptions and other materials supplied by third parties may
          belong to their respective owners.
        </p>
      </>
    ),
  },
  {
    id: "thirdparty",
    icon: Globe,
    title: "11. Third-Party Links and Services",
    content: (
      <p>
        TechBy may contain links to external websites, employer portals,
        social media platforms, and third-party services. These links are
        provided for convenience. We do not control or guarantee the
        accuracy, availability, security, or practices of external websites.
        Users access third-party services at their own discretion and should
        review the relevant terms and policies.
      </p>
    ),
  },
  {
    id: "disclaimer",
    icon: AlertTriangle,
    title: "12. Disclaimer and Limitation of Liability",
    content: (
      <>
        <p>
          TechBy is provided on an "as available" basis. To the extent
          permitted by applicable law, we do not guarantee uninterrupted
          access, error-free operation, or the accuracy and completeness of
          all website information.
        </p>
        <p>
          TechBy is not responsible for hiring decisions, employer conduct,
          candidate conduct, third-party job scams, employment disputes, or
          losses arising from users' independent dealings with recruiters or
          employers.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability where such
          exclusion or limitation is prohibited by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "termination",
    icon: ShieldCheck,
    title: "13. Suspension and Termination",
    content: (
      <p>
        We reserve the right to suspend or restrict access to any account or
        remove content if we reasonably believe that a user has violated
        these Terms, engaged in fraudulent activities, created security
        risks, or used the platform unlawfully. Where appropriate, we may
        take action without prior notice.
      </p>
    ),
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "14. Changes to These Terms",
    content: (
      <p>
        We may update these Terms and Conditions from time to time to reflect
        changes in our services, business practices, or applicable legal
        requirements. Updated terms will be published on this page with a
        revised effective date. Continued use of TechBy after changes are
        published constitutes acceptance of the updated Terms, to the extent
        permitted by applicable law.
      </p>
    ),
  },
  {
    id: "law",
    icon: Scale,
    title: "15. Governing Law and Jurisdiction",
    content: (
      <p>
        These Terms shall be governed by the laws of India. Subject to
        applicable law, disputes relating to these Terms shall be subject to
        the jurisdiction of the competent courts in the appropriate
        jurisdiction in India.
      </p>
    ),
  },
];

export default function TermsAndConditions() {
  return (
    <>
      <Navbar/>
      <SEO
  title="Terms & Conditions | TechBy"
  description="Review the terms and conditions for using TechBy's job listings, recruitment services and career resources."
  path="/terms-condition"
/>
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero */}
      <section className="relative mt-15 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.2),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
              <Scale size={17} />
              Terms of Service
            </div>

            <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Terms & <span className="text-emerald-400">Conditions</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Please read these terms carefully before using TechBy. They
              explain the rules, responsibilities, and conditions that apply
              when you access our platform and services.
            </p>

            <p className="mt-6 text-sm text-slate-400">
              Effective Date: November 25, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck size={24} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Welcome to TechBy
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                These Terms and Conditions form an agreement between you and
                TechBy regarding your use of techby.in. By browsing job
                listings, creating an account, applying for opportunities, or
                using any of our services, you agree to these terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[260px_1fr] lg:py-16">
        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
          <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-slate-900">
            Quick Navigation
          </h3>

          <nav className="space-y-1">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                <span>{section.title}</span>
                <ChevronRight size={15} className="shrink-0" />
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Sections */}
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

                <div className="terms-content mt-5 space-y-4 text-sm leading-8 text-slate-600">
                  {section.content}
                </div>
              </article>
            );
          })}

          {/* Contact Card */}
          <div className="rounded-2xl bg-slate-950 p-7 text-white sm:p-9">
            <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Mail size={24} />
            </div>

            <h2 className="mt-5 text-2xl font-extrabold">
              Need Help or Have Questions?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              If you have questions regarding these Terms and Conditions,
              please contact the TechBy support team.
            </p>

            <a
              href="mailto:support@techby.in?subject=Terms%20and%20Conditions%20Query"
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
        .terms-content ul {
          list-style: disc;
          padding-left: 1.35rem;
        }

        .terms-content li {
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

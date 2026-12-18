
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { pageContent as content } from "../data/careerResourcesData";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SEO from "./SEO";
import Ads from "./Ads";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
      )}
    </div>
  );
}

export default function CareerResources() {
  const [activeCategory, setActiveCategory] = useState("All Resources");
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = content.seo.title;

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = content.seo.description;

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = content.seo.canonical;
  }, []);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return content.resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "All Resources" ||
        resource.category === activeCategory;

      const searchableText = [
        resource.title,
        resource.description,
        resource.category,
        ...resource.points,
        ...resource.steps,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [activeCategory, search]);

  const resetFilters = () => {
    setActiveCategory("All Resources");
    setSearch("");
  };

  return (
    <>
    <Navbar/>
    {/* <Ads/> */}
    <SEO
  title="Career Resources & Interview Preparation | TechBy"
  description="Explore career guidance, interview preparation, professional development resources and practical job search information to support your career growth."
  path="/career-resources"
/>
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
              {content.hero.badge}
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {content.hero.title}
              <span className="block text-emerald-400">
                {content.hero.highlight}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {content.hero.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/all-jobs"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-400"
              >
                {content.hero.primaryButton}
                <span className="ml-2" aria-hidden="true">→</span>
              </Link>

              <a
                href="#resources"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                {content.hero.secondaryButton}
              </a>
            </div>

            <p className="mt-5 text-sm text-slate-400">
              {content.hero.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
              {content.introduction.eyebrow}
            </p>
            <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              {content.introduction.title}
            </h2>
          </div>
          <p className="leading-8 text-slate-600">
            {content.introduction.description}
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading {...content.categorySection} />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.categoryCards.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setActiveCategory(item.filter);
                  setSearch("");
                  document.getElementById("resources")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl font-bold text-emerald-700">
                  {item.symbol}
                </span>
                <span className="block text-lg font-bold text-slate-900">
                  {item.title}
                </span>
                <span className="mt-2 block leading-7 text-slate-600">
                  {item.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Library */}
      <section id="resources" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading {...content.resourceSection} />

          <div className="mx-auto mb-8 max-w-3xl">
            <label htmlFor="resource-search" className="sr-only">
              Search career resources
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 bg-white px-4 shadow-sm focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100">
              <span className="mr-3 text-xl text-slate-400" aria-hidden="true">
                ⌕
              </span>
              <input
                id="resource-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={content.resourceSection.searchPlaceholder}
                className="w-full border-0 bg-transparent py-4 text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0"
              />
            </div>
          </div>

          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {content.categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource) => (
                <article
                  key={resource.id}
                  className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      {resource.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      {resource.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-slate-900">
                    {resource.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {resource.description}
                  </p>

                  <div className="mt-5">
                    <h4 className="mb-3 text-sm font-bold text-slate-900">
                      {content.resourceSection.keyTakeaways}
                    </h4>

                    <ul className="space-y-2">
                      {resource.points.map((point, index) => (
                        <li
                          key={`${resource.id}-point-${index}`}
                          className="flex gap-2 text-sm leading-6 text-slate-600"
                        >
                          <span className="mt-0.5 font-bold text-emerald-600">
                            ✓
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <details className="group mt-5 border-t border-slate-100 pt-4">
                    <summary className="cursor-pointer list-none text-sm font-bold text-emerald-700 hover:text-emerald-800">
                      {content.resourceSection.readMore}
                      <span className="float-right transition group-open:rotate-180">
                        ↓
                      </span>
                    </summary>

                    <ol className="mt-4 list-inside list-decimal space-y-2 text-sm leading-6 text-slate-600">
                      {resource.steps.map((step, index) => (
                        <li key={`${resource.id}-step-${index}`}>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </details>

                  <div className="mt-auto pt-6">
                    <span className="text-xs font-medium text-slate-400">
                      {content.resourceSection.sourceLabel}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
              <h3 className="text-lg font-bold text-slate-900">
                {content.resourceSection.emptyTitle}
              </h3>
              <p className="mt-2 text-slate-600">
                {content.resourceSection.emptyDescription}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700"
              >
                {content.resourceSection.clearFilters}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Job Application Checklist */}
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-emerald-400">
              {content.checklistSection.eyebrow}
            </p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              {content.checklistSection.title}
            </h2>
            <p className="mt-4 leading-8 text-slate-300">
              {content.checklistSection.description}
            </p>
            <Link
              to="/all-jobs"
              className="mt-7 inline-flex items-center rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-400"
            >
              {content.checklistSection.button} →
            </Link>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <ul className="space-y-5">
              {content.checklistSection.items.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-sm font-bold text-emerald-300">
                    ✓
                  </span>
                  <span className="leading-7 text-slate-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading {...content.faqSection} />

          <div className="space-y-4">
            {content.faqs.map((faq, index) => (
              <details
                key={index}
                className="group rounded-xl border border-slate-200 bg-white p-5 open:border-emerald-200 open:bg-emerald-50/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {faq.question}
                  <span className="shrink-0 text-xl text-emerald-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 border-t border-slate-100 pt-4 leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-emerald-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-slate-900">
            {content.bottomCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            {content.bottomCta.description}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/all-jobs"
              className="rounded-xl bg-emerald-600 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-700"
            >
              {content.bottomCta.jobsButton}
            </Link>
            <Link
              to="/contact-us"
              className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700"
            >
              {content.bottomCta.contactButton}
            </Link>
          </div>
        </div>
      </section>
    </main>
    <Footer/>
    </>
  );
}

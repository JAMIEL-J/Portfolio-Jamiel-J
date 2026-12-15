"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Hero";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { projects, top5Slugs, type ProjectCategory } from "@/lib/projects";

type FilterTab = "All" | ProjectCategory;

function WorkCard({
  title,
  category,
  scope,
  img,
  slug,
  align,
  i,
}: {
  title: string;
  category: ProjectCategory;
  scope: string;
  img: string;
  slug: string;
  align?: string;
  i: number;
}) {
  return (
    <motion.a
      href={`/work/${slug}`}
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (i % 2) * 0.08 }}
      className="group relative block overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_6px_24px_rgba(17,19,21,0.06)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt={title}
          loading="lazy"
          style={{ objectPosition: align ?? "50% 50%" }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-black/10 bg-white px-5 py-3.5">
        <span className="font-figtree text-[15px] sm:text-[16px] font-semibold leading-snug text-[#111315]">
          {title}
        </span>
        <span className="shrink-0 rounded-full border border-black/10 bg-[#f5f5f3] px-2.5 py-0.5 font-figtree text-[11px] font-medium uppercase tracking-wider text-[#111315]/70">
          {category} · {scope}
        </span>
      </div>
    </motion.a>
  );
}

export default function WorkPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [showAll, setShowAll] = useState(false);

  const top5 = top5Slugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const financeProjects = projects.filter((p) => p.category === "Finance");
  const analyticsProjects = projects.filter((p) => p.category === "Analytics");

  const tabs: FilterTab[] = ["All", "Finance", "Analytics"];

  return (
    <main className="relative bg-[#f5f5f3] text-[#111315]">
      <SmoothScroll />
      <Navbar />
      <section className="w-full px-4 pb-24 pt-20 sm:px-8 sm:pt-36">
        <motion.a
          href="/"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group mb-6 sm:mb-8 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 font-figtree text-[13px] font-medium text-[#111315]/80 shadow-sm transition hover:bg-[#111315] hover:text-white"
        >
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span> Home
        </motion.a>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-figtree text-[36px] font-medium leading-[42px] tracking-[-0.03em] text-[#111315] sm:text-[80px] sm:leading-[88px]"
        >
          Selected Work
        </motion.h1>
        <motion.p
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mt-4 max-w-xl font-figtree text-[16px] leading-[22px] text-[#111315]/60"
        >
          A collection of projects spanning finance, FP&amp;A, and analytics — built on the same Python, SQL, and BI discipline.
        </motion.p>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            const label =
              tab === "All"
                ? showAll
                  ? "All (10)"
                  : "All (Top 5)"
                : `${tab} (5)`;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  if (tab !== "All") setShowAll(false);
                }}
                className={`rounded-full px-4 py-2 font-figtree text-[13px] font-medium transition ${
                  active
                    ? "bg-[#111315] text-white"
                    : "border border-black/15 bg-white text-[#111315]/75 hover:bg-black/5 hover:text-[#111315]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Project Grids */}
        {activeTab === "All" && !showAll && (
          <>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {top5.map((p, i) => (
                <WorkCard key={p.slug} {...p} i={i} />
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 font-figtree text-[14px] font-medium text-[#111315] shadow-sm transition hover:bg-[#111315] hover:text-white"
              >
                All projects (10) ↓
              </button>
            </div>
          </>
        )}

        {activeTab === "All" && showAll && (
          <div className="mt-12 space-y-14">
            <div>
              <h2 className="font-figtree text-[22px] font-semibold tracking-tight text-[#111315] sm:text-[28px]">
                Finance <span className="font-figtree text-[14px] font-normal text-[#111315]/45">· 01–05</span>
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {financeProjects.map((p, i) => (
                  <WorkCard key={p.slug} {...p} i={i} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-figtree text-[22px] font-semibold tracking-tight text-[#111315] sm:text-[28px]">
                Analytics <span className="font-figtree text-[14px] font-normal text-[#111315]/45">· 01–05</span>
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {analyticsProjects.map((p, i) => (
                  <WorkCard key={p.slug} {...p} i={i} />
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(false)}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 font-figtree text-[14px] font-medium text-[#111315] shadow-sm transition hover:bg-[#111315] hover:text-white"
              >
                Show Top 5 ↑
              </button>
            </div>
          </div>
        )}

        {activeTab === "Finance" && (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {financeProjects.map((p, i) => (
              <WorkCard key={p.slug} {...p} i={i} />
            ))}
          </div>
        )}

        {activeTab === "Analytics" && (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {analyticsProjects.map((p, i) => (
              <WorkCard key={p.slug} {...p} i={i} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}

"use client";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects as allProjects } from "@/lib/projects";

const featuredSlugs = ["jpmc", "citi"];
const projects = featuredSlugs
  .map((slug) => allProjects.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

/**
 * Sticky cover sections on desktop (md+) with scroll parallax and
 * cursor-following details card. On mobile (< md), renders a full-width
 * uncropped 16:9 cover card with clean metadata below so nothing crops.
 */
export function ProjectSection({
  index,
  slug,
  title,
  year,
  desc,
  img,
  thumb,
  url,
}: {
  index: string;
  slug: string;
  title: string;
  year: string;
  desc: string;
  img: string;
  thumb: string;
  url: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const s = useSpring(scrollYProgress, { stiffness: 70, damping: 30, mass: 0.8 });
  const bgY = useTransform(s, [0, 1], ["-2%", "2%"]);

  const [hover, setHover] = useState(false);
  const router = useRouter();
  const moved = useRef(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const fx = useSpring(mx, { stiffness: 130, damping: 27, mass: 0.7 });
  const fy = useSpring(my, { stiffness: 130, damping: 27, mass: 0.7 });

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        moved.current = true;
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => router.push(`/work/${slug}`)}
      className="relative cursor-pointer overflow-hidden bg-[#f5f5f3] md:sticky md:top-0 md:h-[100svh]"
    >
      {/* Mobile (< md): uncropped 16:9 cover + clean light card below */}
      <div className="px-4 py-5 md:hidden">
        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_28px_rgba(17,19,21,0.07)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img}
              alt={title}
              style={{ objectPosition: "50% 50%" }}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="border-t border-black/5 p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-black/10 bg-[#f5f5f3] px-2.5 py-0.5 font-figtree text-[11px] font-medium text-[#111315]/75">
                {index} · {year}
              </span>
              <span className="font-figtree text-[11px] font-semibold text-[#111315]">
                View Project →
              </span>
            </div>
            <h3 className="font-figtree mt-2.5 text-[20px] font-semibold tracking-tight text-[#111315]">
              {title}
            </h3>
            <p className="mt-1 line-clamp-2 font-figtree text-[13px] leading-snug text-[#111315]/65">
              {desc}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop (md+): full-bleed sticky parallax cover */}
      <motion.div style={{ y: bgY }} className="hidden md:block absolute inset-0 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img}
          alt={title}
          style={{ objectPosition: "50% 50%" }}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Desktop cursor-following details card (Light Frosted Glass) */}
      <AnimatePresence>
        {hover && (
          <motion.div
            style={{ x: fx, y: fy }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden will-change-transform md:block"
          >
            <div className="-translate-x-1/2 -translate-y-[112%]">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="grid w-[min(92vw,720px)] overflow-hidden rounded-2xl border border-black/10 bg-white/92 shadow-[0_20px_50px_rgba(17,19,21,0.16)] backdrop-blur-xl md:grid-cols-[1.05fr_1fr]"
              >
                <div className="flex flex-col justify-between p-7 sm:p-9">
                  <div>
                    <p className="font-figtree text-[28px] font-semibold leading-none tracking-tight text-[#111315]">
                      {title}
                    </p>
                  </div>
                  <p className="mt-16 font-figtree text-[15px] leading-[1.6] text-[#111315]/75">
                    {desc}
                  </p>
                </div>
                <div className="relative m-2 ml-0 h-56 overflow-hidden rounded-xl border border-black/5 md:h-auto md:min-h-[360px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb}
                    alt={`${title} preview`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-black/10 bg-white/90 px-3 py-1 font-figtree text-[12px] font-medium text-[#111315] backdrop-blur-md">
                    {index}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Work() {
  return (
    <div id="work" className="relative z-10">
      {projects.map((p, i) => (
        <ProjectSection
          key={p.slug}
          index={`0${i + 1}`}
          slug={p.slug}
          title={p.title}
          year={p.year}
          desc={p.desc}
          img={p.img}
          thumb={p.thumb ?? p.img}
          url={p.url}
        />
      ))}

      <section id="about" className="relative z-20 border-t border-black/10 bg-white px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-figtree w-full text-center text-[28px] font-medium leading-[1.2] tracking-[-0.02em] sm:text-[40px]"
          >
            <span className="text-[#111315]">
              I&apos;m Jamiel — a data analyst from Pudukkottai, Tamil Nadu, focused on
              financial modeling, FP&amp;A, and everything data.
            </span>{" "}
            <span className="font-normal text-[#111315]/45">
              I&apos;ve built an 18-quarter NII attribution model for JPMorgan Chase, a 30-quarter
              rolling forecast engine for HubSpot, a Citigroup FY2025 variance model, and
              credit-risk stress tests on a $7.5B book. B.Tech IT (M.I.E.T) · trained at BY8LABS
              AI · open to full-time FP&amp;A and analyst roles.
            </span>
          </motion.p>

          <motion.h3
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-figtree mt-16 text-[22px] font-semibold tracking-tight text-[#111315]"
          >
            Skills
          </motion.h3>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Data Analysis", items: ["SQL (PostgreSQL, MySQL)", "Exploratory Analysis (EDA)", "Financial Modeling", "KPI Reporting"] },
              { title: "Data Engineering", items: ["DuckDB In-Memory Engines", "FastAPI Microservices", "Query Planning (104ms p95)", "Automated Validation"] },
              { title: "Machine Learning", items: ["Scikit-Learn", "LightGBM / XGBoost", "Threshold Tuning (SMOTE)", "Time-Series Forecasting"] },
              { title: "Visualization", items: ["Power BI", "Tableau", "Streamlit", "Excel Analytics"] },
            ].map((g, gi) => (
              <motion.div
                key={g.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: gi * 0.07 }}
              >
                <p className="font-figtree text-[15px] font-semibold text-[#111315]">{g.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((s) => (
                    <li key={s} className="flex gap-2.5 font-figtree text-[13.5px] text-[#111315]/65 transition-colors hover:text-[#111315]">
                      <span className="text-[#111315]/30">•</span> {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex items-center gap-4">
            <motion.h3
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-figtree text-[22px] font-semibold tracking-tight text-[#111315]"
            >
              Selected Works
            </motion.h3>
            <a
              href="/work"
              className="rounded-full border border-black/15 bg-[#f5f5f3] px-4 py-1.5 font-figtree text-[12.5px] font-medium text-[#111315] transition hover:bg-[#111315] hover:text-white"
            >
              All projects →
            </a>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {["jpmc", "citi", "pc-auto-underwriting"].map((slug, si) => {
              const p = allProjects.find((x) => x.slug === slug)!;
              return (
                <motion.a
                  key={slug}
                  href={`/work/${p.slug}`}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: si * 0.07 }}
                  className="group block"
                >
                  <p className="font-figtree text-[15px] font-semibold text-[#111315] transition group-hover:underline">
                    {p.title}
                  </p>
                  <p className="mt-1 font-figtree text-[13px] text-[#111315]/50">
                    {p.category} · {p.scope}
                  </p>
                  <p className="mt-4 font-figtree text-[13.5px] leading-[1.65] text-[#111315]/65">
                    {p.desc}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";
import { motion } from "framer-motion";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Hero";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { projects, getProject } from "@/lib/projects";

export default function ProjectPage({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const more = Array.from({ length: 4 }, (_, k) => projects[(idx + 1 + k) % projects.length]);

  return (
    <main className="relative bg-[#f5f5f3] text-[#111315]">
      <SmoothScroll />
      <Navbar />

      {/* hero — full-bleed cover + light frosted meta card */}
      <section className="relative h-[100svh] overflow-hidden bg-white">
        <a
          href="/work"
          className="group absolute left-4 top-16 z-30 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/90 px-3.5 py-1.5 font-figtree text-[12px] font-medium text-[#111315] shadow-md backdrop-blur-md transition hover:bg-[#111315] hover:text-white sm:top-20 sm:left-10 sm:px-4 sm:py-2 sm:text-[13px]"
        >
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span> All projects
        </a>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.img} alt={project.title} style={{ objectPosition: project.align ?? "50% 50%" }} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="absolute bottom-6 left-4 right-4 max-w-xl rounded-2xl border border-black/10 bg-white/92 p-5 shadow-[0_18px_48px_rgba(17,19,21,0.16)] backdrop-blur-xl sm:left-10 sm:right-auto sm:p-9"
        >
          <h1 className="font-figtree text-[30px] font-semibold leading-tight tracking-tight text-[#111315] sm:text-[48px] sm:leading-none">
            {project.title}
          </h1>
          <p className="mt-2.5 font-figtree text-[13px] leading-relaxed text-[#111315]/75 sm:mt-4 sm:text-[14.5px]">
            {project.desc}
          </p>
        </motion.div>
      </section>

      {/* challenge / solution */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-10 sm:py-28">
        <div className="max-w-2xl">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-figtree text-[22px] font-semibold tracking-tight text-[#111315]">Challenge</h2>
            <p className="mt-4 font-figtree text-[15px] leading-[1.7] text-[#111315]/75">
              {project.challenge}
            </p>
          </motion.div>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12"
          >
            <h2 className="font-figtree text-[22px] font-semibold tracking-tight text-[#111315]">Solution</h2>
            <p className="mt-4 font-figtree text-[15px] leading-[1.7] text-[#111315]/75">
              {project.solution}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#111315] px-5 py-2.5 font-figtree text-[13px] font-medium text-white transition hover:scale-[1.04]"
            >
              View GitHub Repo <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* gallery */}
      {(() => {
        const galleryImages = project.gallery.filter((g) => g !== project.img);
        if (galleryImages.length === 0) return null;
        return (
          <section className="mx-auto max-w-6xl space-y-4 px-4 sm:px-10">
            {galleryImages.map((g, k) => (
          <motion.figure
            key={g}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g} alt={`${project.title} gallery ${k + 1}`} loading="lazy" className="h-auto w-full" />
          </motion.figure>
            ))}
          </section>
        );
      })()}

      {/* see more */}
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-10 sm:pt-28">
        <div className="flex items-center justify-between">
          <h2 className="font-figtree text-[22px] font-semibold tracking-tight text-[#111315]">See more projects</h2>
          <a
            href="/work"
            className="rounded-full border border-black/15 bg-white px-4 py-1.5 font-figtree text-[12.5px] font-medium text-[#111315] transition hover:bg-[#111315] hover:text-white"
          >
            All projects →
          </a>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {more.map((m) => (
            <a key={m.slug} href={`/work/${m.slug}`} className="group relative block overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-transform duration-500 ease-out hover:-translate-y-1.5">
              <div className="relative aspect-[16/9] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.img}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="border-t border-black/10 bg-white px-4 py-3">
                <span className="font-figtree text-[16px] font-semibold leading-[21px] text-[#111315]">{m.title}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

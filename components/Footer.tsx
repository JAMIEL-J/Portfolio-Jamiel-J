"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { site } from "@/lib/site";

function LiveClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = () =>
      `${new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })} ${new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      })}`;
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums">{now || "—"}</span>;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/90 font-figtree text-[18px] text-[#111315] shadow-[0_8px_28px_rgba(17,19,21,0.12)] backdrop-blur-md transition hover:bg-[#111315] hover:text-white"
        >
          <span aria-hidden="true">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  const [hover, setHover] = useState(false);
  const moved = useRef(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const fx = useSpring(mx, { stiffness: 130, damping: 27, mass: 0.7 });
  const fy = useSpring(my, { stiffness: 130, damping: 27, mass: 0.7 });

  return (
    <footer
      id="contact"
      onMouseMove={(e) => {
        moved.current = true;
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => {
        if (!moved.current) {
          mx.set(window.innerWidth / 2);
          my.set(window.innerHeight / 2);
        }
        setHover((v) => !v);
      }}
      className="relative z-20 cursor-pointer overflow-hidden border-t border-black/10 bg-[#f5f5f3] px-4 pb-6 pt-20 text-[#111315] sm:px-8 sm:pt-28"
    >
      {/* Let's talk pill */}
      <motion.a
        href={`mailto:${site.email}`}
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        className="font-figtree mx-auto flex max-w-6xl items-center justify-center rounded-[999px] bg-[#111315] px-6 py-14 text-center text-[11vw] font-medium leading-none tracking-[-0.03em] text-[#f5f5f3] transition hover:bg-black sm:py-20 sm:text-[7vw]"
      >
        Let&apos;s talk
      </motion.a>

      {/* contact row */}
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-2 font-figtree text-[13px] text-[#111315]/75">
        <p>
          {site.email} <span className="mx-1.5 text-[#111315]/30">·</span> {site.phone}
        </p>
        <p className="flex gap-3">
          {site.socials.map((s, i) => (
            <span key={s.label} className="flex gap-3">
              {i > 0 && <span className="text-[#111315]/30">·</span>}
              <a href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-[#111315]">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </div>

      {/* Mobile static statement card */}
      <div className="mx-auto mt-10 max-w-6xl md:hidden">
        <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
          <p className="font-figtree text-[20px] font-medium leading-[1.3] tracking-tight text-[#111315]">
            Let&apos;s create something worth remembering.
          </p>
          <div className="mt-8 flex flex-col gap-2 font-figtree text-[12.5px] text-[#111315]/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Based in <span className="font-medium text-[#111315]">{site.location}</span>
            </p>
            <div className="text-[#111315]/80">
              <LiveClock />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop statement card — follows cursor */}
      <AnimatePresence>
        {hover && (
          <motion.div
            key="card"
            style={{ x: fx, y: fy }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden will-change-transform md:block"
          >
            <div className="-translate-x-1/2 -translate-y-[112%]">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="w-[min(92vw,520px)] rounded-2xl border border-black/10 bg-white/92 p-7 shadow-[0_18px_48px_rgba(17,19,21,0.14)] backdrop-blur-xl sm:p-9"
              >
                <p className="font-figtree max-w-[300px] text-[24px] font-medium leading-[1.25] tracking-tight text-[#111315] sm:text-[26px]">
                  Let&apos;s create something worth remembering.
                </p>
                <div className="mt-14 flex items-center justify-between font-figtree text-[13.5px] text-[#111315]/60">
                  <p>
                    Based in <span className="font-medium text-[#111315]">{site.location}</span>
                  </p>
                  <LiveClock />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* giant name */}
      <motion.h2
        aria-hidden
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="font-figtree pointer-events-none mt-10 select-none whitespace-nowrap text-center font-semibold uppercase leading-[0.85] tracking-[-0.03em] sm:tracking-[-0.045em] text-[#111315]/[0.07]"
        style={{ fontSize: "clamp(3rem, 15vw, 18vw)" }}
      >
        {site.fullName}
      </motion.h2>

      {/* credits */}
      <div className="mx-auto mt-4 flex max-w-6xl flex-col items-center justify-between gap-2 px-2 text-center font-figtree text-[11.5px] text-[#111315]/45 sm:flex-row sm:text-left">
        <p>
          Designed in Next.js by <span className="text-[#111315]/75">Jamiel</span>
        </p>
        <p>© 2026 All rights reserved</p>
      </div>
      <BackToTop />
    </footer>
  );
}

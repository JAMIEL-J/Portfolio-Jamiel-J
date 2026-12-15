"use client";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/* ---------- Floating island navbar (Light Theme) ---------- */
export function Navbar() {
  const [show, setShow] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const els = ["intro", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const enter = () => {
    if (timer.current) clearTimeout(timer.current);
    setShow(true);
  };
  const leave = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 350);
  };

  return (
    <>
      {/* Desktop navbar: auto-reveals on hover */}
      <div
        onMouseEnter={enter}
        onMouseLeave={leave}
        className="fixed inset-x-0 top-0 z-[60] hidden justify-center px-4 pb-8 pt-3 md:flex"
      >
        {!show && <div className="absolute top-1.5 h-1 w-10 rounded-full bg-[#111315]/20" />}
        <motion.nav
          initial={false}
          animate={{ y: show ? 0 : -90, opacity: show ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          style={{ pointerEvents: show ? "auto" : "none" }}
        >
          <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/85 px-2.5 py-2 shadow-[0_14px_38px_rgba(17,19,21,0.1)] backdrop-blur-2xl backdrop-saturate-150">
            <span className="ml-1.5 flex items-center gap-1.5">
              <motion.span
                animate={{ opacity: [1, 0.35, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]"
              />
            </span>
            <span className="mx-1 h-4 w-px bg-black/10" />
            {site.nav.map((n) => {
              const isActive = active !== null && n.href.replace(/^\//, "") === active;
              return (
                <a
                  key={n.label}
                  href={n.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full px-3.5 py-1.5 font-figtree text-[13px] font-medium leading-none transition active:scale-[0.97] ${
                    isActive
                      ? "bg-[#111315] text-white"
                      : "text-[#111315]/80 hover:bg-black/5 hover:text-[#111315]"
                  }`}
                >
                  {n.label}
                </a>
              );
            })}
          </div>
        </motion.nav>
      </div>

      {/* Mobile Dynamic Island Navbar */}
      <div className="fixed inset-x-0 top-0 z-[70] flex justify-center px-3 pt-3 md:hidden">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
          className="w-full max-w-sm overflow-hidden rounded-[26px] border border-black/10 bg-white/90 shadow-[0_12px_36px_rgba(17,19,21,0.12)] backdrop-blur-2xl backdrop-saturate-150"
        >
          <div className="flex items-center justify-between px-4 py-2.5">
            <a href="/" className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <motion.span
                  animate={{ scale: [1, 1.6, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-full w-full rounded-full bg-emerald-400"
                />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-figtree text-[13px] font-semibold tracking-wide text-[#111315]">
                {site.firstName}
              </span>
            </a>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="flex h-8 items-center gap-1.5 rounded-full bg-black/5 px-3 font-figtree text-[11px] font-medium text-[#111315] transition active:scale-95"
            >
              <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
              <div className="flex h-3 w-3 flex-col justify-center gap-[3px]">
                <motion.span
                  animate={mobileMenuOpen ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
                  className="h-[1.5px] w-full origin-center rounded-full bg-[#111315] transition-transform"
                />
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="h-[1.5px] w-full rounded-full bg-[#111315]"
                />
                <motion.span
                  animate={mobileMenuOpen ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
                  className="h-[1.5px] w-full origin-center rounded-full bg-[#111315] transition-transform"
                />
              </div>
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="overflow-hidden border-t border-black/10 px-3 pb-3 pt-2"
              >
                <div className="grid grid-cols-2 gap-1.5">
                  {site.nav.map((n) => {
                    const isActive = active !== null && n.href.replace(/^\//, "") === active;
                    return (
                      <a
                        key={n.label}
                        href={n.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-figtree text-[13px] transition active:scale-[0.98] ${
                          isActive
                            ? "bg-[#111315] text-white font-medium"
                            : "bg-black/[0.04] text-[#111315]/80 hover:bg-black/10 hover:text-[#111315]"
                        }`}
                      >
                        <span>{n.label}</span>
                        <span className="text-[11px] opacity-50">→</span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}

/* ---------- Layered Depth Light Hero (Cutout in front of Headline) ---------- */
export function Hero() {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(1);
  useEffect(() => {
    const set = () => setVh(window.innerHeight);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  const raw = useTransform(scrollY, [0, vh], [0, 1]);
  const p = useSpring(raw, { stiffness: 65, damping: 30, mass: 0.8 });

  const imgY = useTransform(p, [0, 1], ["0vh", "-12vh"]);
  const imgScale = useTransform(p, [0, 1], [1, 1.06]);
  const titleY = useTransform(p, [0, 1], ["0vh", "-22vh"]);
  const cardY = useTransform(p, [0, 1], ["0vh", "-30vh"]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.5 });
  const smy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.5 });

  const imgMX = useTransform(smx, (v) => v * 16);
  const imgMY = useTransform(smy, (v) => v * 10);
  const titleMX = useTransform(smx, (v) => v * -18);

  const [revealed, setRevealed] = useState(false);
  const moved = useRef(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const fpx = useSpring(px, { stiffness: 130, damping: 27, mass: 0.7 });
  const fpy = useSpring(py, { stiffness: 130, damping: 27, mass: 0.7 });

  return (
    <section
      id="intro"
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
        moved.current = true;
        px.set(e.clientX);
        py.set(e.clientY);
      }}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
        setRevealed(false);
      }}
      onClick={() => {
        if (!moved.current) {
          px.set(window.innerWidth / 2);
          py.set(window.innerHeight / 2);
        }
        setRevealed((v) => !v);
      }}
      className="sticky top-0 z-[1] h-[100svh] cursor-pointer overflow-hidden bg-[radial-gradient(circle_at_50%_58%,#ffffff_0%,#eaeae7_60%,#f5f5f3_100%)] text-[#111315]"
    >
      {/* LAYER 1 (Back): Top metadata + "Meet the Analyst" behind the cutout */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col px-5 pt-20 sm:px-10 sm:pt-8">
        <div className="flex items-center justify-between">
          <span className="font-figtree text-[11px] font-medium uppercase tracking-[0.14em] text-[#111315]/75 sm:text-[12px]">
            DATA &amp; FINANCIAL ANALYST
          </span>
          <span className="font-figtree text-[11px] font-medium tracking-[0.08em] text-[#111315]/75 sm:text-[12px]">
            2026
          </span>
        </div>

        <motion.div
          style={{ y: titleY, x: titleMX }}
          className="mt-10 sm:mt-14 will-change-transform"
        >
          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-figtree text-center font-medium leading-[0.94] tracking-[-0.04em] text-[#111315] select-none"
            style={{ fontSize: "clamp(2.85rem, 10vw, 8.5rem)" }}
          >
            Meet the Analyst
          </motion.h1>
        </motion.div>
      </div>

      {/* LAYER 2 (Front): Transparent portrait cutout overlapping in front of the headline */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center will-change-transform"
      >
        <motion.img
          src="/hero-cutout.png"
          alt="Jamiel J — Data & Financial Analyst"
          style={{ x: imgMX, y: imgMY }}
          initial={{ scale: 1.03, opacity: 1 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="h-[72svh] sm:h-[82svh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_36px_rgba(17,19,21,0.12)]"
        />
      </motion.div>

      {/* LAYER 3 (Bottom rails): JAMIEL J. + normal-weight Jamiel J | EST. 2024 */}
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 z-30 mx-auto flex w-full max-w-7xl items-end justify-between px-5 sm:bottom-8 sm:px-10"
      >
        <div className="font-figtree text-[11px] font-medium uppercase leading-[1.3] tracking-[0.12em] text-[#111315]/85 sm:text-[12px]">
          <p>JAMIEL</p>
          <p>J.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-figtree text-[17px] font-semibold not-italic tracking-tight text-[#111315] sm:text-[20px]">
            Jamiel J
          </span>
          <span className="h-6 w-px bg-black/20" />
          <div className="font-figtree text-[10.5px] font-medium uppercase leading-[1.25] tracking-[0.12em] text-[#111315]/85 sm:text-[11.5px]">
            <p>EST.</p>
            <p>2024</p>
          </div>
        </div>
      </motion.div>

      {/* Interactive Bio Card — cursor following on desktop, bottom sheet on mobile */}
      <AnimatePresence>
        {revealed && (
          <>
            <motion.div
              key="desktop-card"
              style={{ x: fpx, y: fpy }}
              className="pointer-events-none fixed left-0 top-0 z-40 hidden will-change-transform md:block"
            >
              <div className="-translate-x-1/2 -translate-y-[112%]">
                <motion.div style={{ y: cardY }} className="relative will-change-transform">
                  <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-[min(92vw,480px)] overflow-hidden rounded-2xl border border-black/10 bg-white/90 p-6 shadow-[0_18px_48px_rgba(17,19,21,0.14)] backdrop-blur-xl will-change-transform"
                  >
                    <h2 className="font-figtree text-[21px] font-semibold tracking-tight text-[#111315]">
                      {site.greeting}
                    </h2>
                    <div className="h-8" />
                    <p className="font-figtree text-[14.5px] font-normal leading-[1.55] text-[#111315]/70">
                      <span className="font-semibold text-[#111315]">{site.role}</span>{" "}
                      {site.years ? (
                        <>
                          with <span className="font-semibold text-[#111315]">{site.years}</span>{" "}
                        </>
                      ) : null}
                      {site.blurb}
                    </p>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              key="mobile-card"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-4 bottom-6 z-50 md:hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-5 shadow-[0_14px_40px_rgba(17,19,21,0.18)] backdrop-blur-2xl">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-figtree text-[18px] font-semibold tracking-tight text-[#111315]">
                      {site.greeting}
                    </h2>
                    <p className="font-figtree text-[12px] font-medium text-[#111315]/60">
                      {site.role}
                    </p>
                  </div>
                  <button
                    onClick={() => setRevealed(false)}
                    className="rounded-full bg-black/5 px-2.5 py-1 font-figtree text-[11px] font-medium text-[#111315]/80"
                  >
                    ✕
                  </button>
                </div>
                <p className="mt-3 font-figtree text-[13px] leading-[1.5] text-[#111315]/75">
                  {site.blurb}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

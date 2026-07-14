"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Hammer } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center px-6 md:px-12 pt-28 pb-16 overflow-hidden">
      {/* decorative code snippet, rotated */}
      <div
        aria-hidden
        className="pointer-events-none select-none absolute -right-10 top-24 hidden lg:block font-mono text-xs md:text-sm text-ink/10 rotate-6 leading-relaxed"
      >
        {`const dev = {\n  name: "Arya",\n  bugs: Infinity,\n  coffee: true,\n  ship: () => "🚀",\n};`}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-lime px-4 py-1.5 text-sm font-semibold mb-8"
      >
        <Hammer size={16} />
        Currently building: Bali Top Wedding Company Website
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="font-display font-bold leading-[0.95] text-[13vw] md:text-[7.5vw] lg:text-[6.5rem] tracking-tight"
      >
        I KADEK ARYA
        <br />
        <span className="text-purple">ADI WIGUNA</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-6 max-w-xl text-lg md:text-xl text-ink/80"
      >
        Full Stack Developer yang lebih sering ngobrol sama error message
        daripada manusia 💻
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-purple px-6 py-3 font-semibold text-cream shadow-brutal transition-transform hover:-translate-y-0.5 hover:shadow-brutal-purple active:translate-y-0 active:shadow-none"
        >
          Lihat Project
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="/cv-arya-adi-wiguna.pdf"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-cream px-6 py-3 font-semibold shadow-brutal-sm transition-transform hover:-translate-y-0.5 hover:shadow-brutal active:translate-y-0 active:shadow-none"
        >
          <Download size={18} />
          Download CV
        </a>
      </motion.div>
    </section>
  );
}

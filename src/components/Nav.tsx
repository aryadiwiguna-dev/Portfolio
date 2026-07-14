"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <motion.div
        style={{ scaleX }}
        className="h-1 origin-left bg-purple"
      />
      <nav className="flex items-center justify-between px-6 md:px-12 py-4">
        <a
          href="#"
          data-cursor-hover
          className="font-display font-bold text-lg tracking-tight rounded-lg border-2 border-ink bg-cream px-3 py-1 shadow-brutal-sm"
        >
          arya<span className="text-purple">.dev</span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <a data-cursor-hover href="#about" className="hover:text-purple transition-colors">
            About
          </a>
          <a data-cursor-hover href="#projects" className="hover:text-purple transition-colors">
            Projects
          </a>
          <a data-cursor-hover href="#experience" className="hover:text-purple transition-colors">
            Experience
          </a>
          <a
            data-cursor-hover
            href="#contact"
            className="rounded-lg border-2 border-ink bg-lime px-4 py-1.5 shadow-brutal-sm transition-transform hover:-translate-y-0.5"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}

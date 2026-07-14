"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Terminal, AtSign, ArrowUpRight } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "aryadiwiguna19@gmail.com",
    href: "mailto:aryadiwiguna19@gmail.com",
  },
  {
    icon: Phone,
    label: "085134458997",
    href: "https://wa.me/6285134458997",
  },
  {
    icon: Terminal,
    label: "aryadiwiguna-dev",
    href: "https://github.com/aryadiwiguna-dev",
  },
  {
    icon: AtSign,
    label: "@aryadiwigunaa",
    href: "https://instagram.com/aryadiwigunaa",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-32">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm text-purple mb-3"
      >
        // hubungi-saya
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-[1.05]"
      >
        Let&apos;s build something together
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="mt-6 max-w-xl text-lg text-ink/70"
      >
        Lagi cari developer buat project kamu, atau sekadar mau ngobrol soal
        tech? Jangan ragu buat reach out — biasanya aku bales cepet kok
        (kecuali lagi debug parah 😅).
      </motion.p>

      <div className="mt-12 grid sm:grid-cols-2 gap-4 max-w-2xl">
        {links.map((item, i) => (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group flex items-center justify-between gap-3 rounded-xl border-2 border-ink bg-cream px-5 py-4 shadow-brutal-sm transition-shadow hover:shadow-brutal hover:bg-lime"
          >
            <span className="flex items-center gap-3">
              <item.icon size={20} />
              <span className="font-semibold text-sm md:text-base break-all">
                {item.label}
              </span>
            </span>
            <ArrowUpRight
              size={18}
              className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>
        ))}
      </div>

      <p className="mt-20 text-center text-xs font-mono text-ink/40">
        © {new Date().getFullYear()} I Kadek Arya Adi Wiguna — built with Next.js & Tailwind CSS
      </p>
    </section>
  );
}

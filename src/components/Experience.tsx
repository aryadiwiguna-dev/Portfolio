"use client";

import { motion } from "framer-motion";

const items = [
  {
    period: "Apr 2023 — Sep 2023",
    title: "Backend Developer",
    org: "Hooki Group",
    type: "Freelance · 6 bulan",
    description:
      "Berperan sebagai backend developer, menangani logika sistem dan integrasi data untuk mendukung kebutuhan aplikasi/website di Hooki Group.",
  },
  {
    period: "2024 — 2025",
    title: "Wakil Presiden Mahasiswa",
    org: "BEM Primakara University",
    type: "Organisasi · 1 tahun",
    description:
      "Turut memimpin dan mengoordinasikan program kerja organisasi mahasiswa tingkat universitas selama satu periode kepengurusan.",
  },
  {
    period: "2025",
    title: "Ketua Pembekalan Mahasiswa Baru",
    org: "BEM Primakara University",
    type: "Kepanitiaan",
    description:
      "Memimpin penyelenggaraan acara pembekalan untuk mahasiswa baru angkatan 2025, mulai dari perencanaan konsep acara hingga koordinasi tim pelaksana.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 md:px-12 py-24 md:py-32">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm text-purple mb-3"
      >
        // perjalanan
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display text-4xl md:text-5xl font-bold mb-16"
      >
        Experience
      </motion.h2>

      <div className="relative max-w-3xl">
        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-ink/15 md:left-[7px]" />

        <div className="space-y-12">
          {items.map((item, i) => (
            <motion.div
              key={item.title + item.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative pl-10"
            >
              <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-ink bg-lime" />

              <p className="font-mono text-xs text-ink/50 mb-1">{item.period}</p>
              <h3 className="font-display text-xl md:text-2xl font-bold">
                {item.title}
              </h3>
              <p className="text-purple font-semibold text-sm mt-0.5">
                {item.org} <span className="text-ink/40 font-normal">· {item.type}</span>
              </p>
              <p className="mt-3 text-ink/70 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Hammer } from "lucide-react";

const projects = [
  {
    name: "IRIS",
    subtitle: "Research & PKM Review System",
    description:
      "Sistem penilaian proposal penelitian & PKM untuk dosen internal Primakara University. Sebelumnya proses ini masih manual pakai Google Form, sekarang semuanya udah terintegrasi jadi satu ekosistem — mulai dari submit proposal sampai proses penilaian jadi lebih terpusat, rapi, dan gampang di-track.",
    stack: ["Laravel", "Bootstrap", "jQuery"],
    link: "https://iris.primakara.ac.id",
    linkLabel: "iris.primakara.ac.id",
    role: "Solo Project",
    status: "repo-private",
    accent: "bg-purple",
  },
  {
    name: "Bali Top Wedding",
    subtitle: "Wedding Planner Company Website",
    description:
      "Redesign website company profile untuk Bali Top Wedding, wedding planner & organizer resmi berbasis di Bali sejak 2014. Fokus utamanya adalah menghadirkan tampilan yang lebih modern, elegan, dan profesional untuk memperkuat citra brand luxury — lengkap dengan halaman services, portfolio galeri, dan blog wedding guidance.",
    stack: ["WordPress"],
    link: "https://bali-top-wedding-new.vercel.app/",
    linkLabel: "bali-top-wedding-new.vercel.app",
    role: "Solo Project",
    status: "on-progress",
    accent: "bg-coral",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 py-24 md:py-32 bg-ink text-cream">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm text-lime mb-3"
      >
        // hasil-kerja
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display text-4xl md:text-5xl font-bold mb-12"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            whileHover={{ rotate: i % 2 === 0 ? -1 : 1, y: -6 }}
            className="group block rounded-2xl border-2 border-cream/80 bg-ink p-8 shadow-[6px_6px_0px_0px_rgba(251,246,236,0.4)] transition-shadow hover:shadow-[10px_10px_0px_0px_rgba(198,241,53,1)]"
          >
            <div className={`inline-block h-3 w-3 rounded-full ${project.accent} mb-6`} />

            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold">
                  {project.name}
                </h3>
                <p className="text-cream/60 text-sm mt-1">{project.subtitle}</p>
              </div>
              <ArrowUpRight
                className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                size={24}
              />
            </div>

            <p className="mt-5 text-cream/80 leading-relaxed text-sm md:text-base">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-cream/40 px-2.5 py-1 text-xs font-mono text-cream/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-cream/50">
              <span>{project.role}</span>
              <span className="flex items-center gap-1">
                {project.status === "repo-private" ? (
                  <>
                    <Lock size={12} /> Private Repo
                  </>
                ) : (
                  <>
                    <Hammer size={12} /> On Progress
                  </>
                )}
              </span>
              <span className="text-lime">{project.linkLabel}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

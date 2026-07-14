"use client";

import { motion } from "framer-motion";

const skills = {
  Frontend: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
  Backend: ["Laravel", "PHP", "MySQL"],
  Tools: ["GitHub"],
};

const paragraphs = [
  "Halo, saya Arya — alumni SMKN 1 Denpasar yang sekarang lagi menempuh semester 6 di Primakara University. Udah 5 tahun bergelut sama dunia coding, dari yang awalnya cuma penasaran sampai sekarang jadi kebiasaan (dan kadang obsesi) sehari-hari.",
  "Buat saya, coding itu kayak main puzzle tanpa akhir — ada masalah, dicari akarnya, dicoba berbagai cara sampai akhirnya 'klik' dan semuanya jalan. Yang bikin makin seru, prosesnya nggak cuma soal logika: dari ide yang cuma ada di kepala, pelan-pelan jadi sesuatu yang bisa dipakai orang lain, atau kerjaan manual yang ribet berubah jadi otomatis cuma dengan sedikit kode. Ditambah lagi dunia ini nggak pernah stuck, dan ujung-ujungnya yang paling bikin puas adalah tau kalau kode yang saya tulis beneran nyelesain masalah orang lain.",
  "Di luar dunia coding, saya orangnya suka main game — entah buat healing setelah seharian debug, atau justru buat cari inspirasi (siapa tau ada UI game keren yang bisa dicontek 👀). Selain itu, nongkrong sama teman juga jadi cara favorit buat recharge, ngobrol random, atau kadang malah jadi sesi brainstorming ide project baru tanpa disadari.",
];

export default function About() {
  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-sm text-purple mb-3"
      >
        // tentang-saya
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display text-4xl md:text-5xl font-bold mb-12"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3 space-y-5">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="text-ink/80 leading-relaxed text-lg"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <div className="md:col-span-2 space-y-8">
          {Object.entries(skills).map(([category, items], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + catIdx * 0.1 }}
            >
              <p className="font-mono text-xs uppercase tracking-wider text-ink/50 mb-3">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    data-cursor-hover
                    className="rounded-lg border-2 border-ink bg-cream px-3 py-1.5 text-sm font-semibold shadow-brutal-sm transition-all hover:-translate-y-1 hover:bg-lime hover:shadow-brutal cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

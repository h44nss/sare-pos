"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const problems = [
  "Catatan manual",
  "Stock berantakan",
  "Sulit cek laporan",
  "Banyak cabang susah dipantau",
];

export function Problem() {
  return (
    <section className="relative py-32 lg:py-40">
      <Container>
        <SectionHeading
          label="Masalah"
          title="Bisnis Anda layak sistem yang lebih baik."
          description="Kebanyakan pemilik bisnis masih terjebak dalam cara kerja yang sudah ketinggalan zaman."
          align="center"
        />

        <div className="mx-auto mt-20 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 sm:p-12"
          >
            <p className="mb-8 text-center text-sm font-medium tracking-widest text-red-400/80 uppercase">
              Tanpa sistem yang tepat
            </p>
            <ul className="space-y-5">
              {problems.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 text-lg text-zinc-300 sm:text-xl"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                    ✕
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mt-16 text-center"
          >
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
            <p className="relative inline-block bg-zinc-950 px-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Sare POS menyederhanakan semuanya.
            </p>
            <p className="mx-auto mt-6 max-w-lg text-lg text-zinc-400">
              Satu platform cloud untuk penjualan, inventori, tim, dan insight —
              dirancang untuk bisnis yang ingin tumbuh dengan cara modern.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

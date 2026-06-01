"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const steps = [
  { title: "Daftar", description: "Buat akun gratis dalam hitungan menit." },
  {
    title: "Tambah Produk",
    description: "Import atau tambahkan menu dan stok Anda.",
  },
  {
    title: "Mulai Jualan",
    description: "Buka POS dan terima pembayaran pertama.",
  },
  {
    title: "Pantau Bisnis",
    description: "Lihat laporan dan insight secara realtime.",
  },
  {
    title: "Tumbuh Bersama Sare POS",
    description: "Scale ke multi outlet dengan infrastruktur yang sama.",
  },
];

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="section-light py-32 lg:py-40">
      <Container>
        <SectionHeading
          label="Cara Kerja"
          title="Dari nol ke operasional dalam satu hari."
          description="Tidak perlu training berminggu-minggu. Mulai sederhana, tumbuh seiring bisnis Anda."
          align="center"
          dark={false}
        />

        <div className="relative mx-auto mt-24 max-w-lg">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-200 via-indigo-400 to-indigo-200" />

          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative flex gap-8 pb-16 last:pb-0"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-indigo-500 bg-white shadow-lg shadow-indigo-500/20">
                  <span className="text-sm font-semibold text-indigo-600">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-zinc-600">{step.description}</p>
                </div>

                {i < steps.length - 1 && (
                  <div className="absolute left-6 -bottom-2 flex h-8 w-12 -translate-x-1/2 items-center justify-center text-indigo-300">
                    ↓
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

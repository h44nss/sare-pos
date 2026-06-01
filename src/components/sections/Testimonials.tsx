"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Sejak pakai Sare POS, kami tidak lagi hitung manual di akhir shift. Semua transaksi tercatat otomatis dan laporan siap dalam hitungan detik.",
    name: "Diana Putri",
    role: "Cafe Owner",
    business: "Bloom Cafe, Jakarta",
    initials: "DP",
  },
  {
    quote:
      "Multi outlet jadi jauh lebih mudah. Saya bisa pantau performa tiap toko dari HP tanpa harus datang ke lokasi setiap hari.",
    name: "Budi Santoso",
    role: "Retail Owner",
    business: "Fresh Mart Group",
    initials: "BS",
  },
  {
    quote:
      "Antarmukanya modern dan tim barista kami langsung paham. Training cuma butuh satu pagi — tidak seperti POS lama yang ribet.",
    name: "Rafi Ahmad",
    role: "Coffee Shop Owner",
    business: "Urban Brew, Bandung",
    initials: "RA",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 lg:py-40">
      <Container>
        <SectionHeading
          label="Testimoni"
          title="Dipercaya pemilik bisnis modern."
          align="center"
        />

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass flex flex-col rounded-3xl p-8 transition-colors hover:border-white/15"
            >
              <div className="mb-6 flex gap-1 text-indigo-400">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="text-sm">
                    ★
                  </span>
                ))}
              </div>
              <blockquote className="flex-1 text-lg leading-relaxed text-zinc-300">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-white/5 pt-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-accent text-sm font-semibold text-white">
                  {item.initials}
                </div>
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-indigo-400">{item.role}</p>
                  <p className="text-xs text-zinc-500">{item.business}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

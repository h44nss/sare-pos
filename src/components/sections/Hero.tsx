"use client";

import { DashboardMockup } from "@/components/mockups/DashboardMockup";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

const floatingCards = [
  {
    label: "Hari ini",
    value: "+Rp4.250.000",
    className: "top-8 -left-4 lg:-left-12 animate-float",
    delay: 0,
  },
  {
    label: "Transaksi",
    value: "124 transaksi",
    className: "top-1/2 -right-4 lg:-right-8 -translate-y-1/2 animate-float-delayed",
    delay: 0.2,
  },
  {
    label: "Inventori",
    value: "Stok aman",
    className: "bottom-12 -left-2 lg:left-4 animate-float-slow",
    delay: 0.4,
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px]" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                Platform cloud untuk UMKM modern
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-8 text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Sistem Operasional Untuk{" "}
              <span className="gradient-text">Bisnis Modern.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 text-lg leading-relaxed text-zinc-400 sm:text-xl"
            >
              Kelola penjualan, stok, tim dan laporan dari satu platform cloud.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button variant="primary" size="lg" href="#cta">
                Mulai Gratis
              </Button>
              <Button variant="outline" size="lg" href="#produk">
                Lihat Demo
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-sm text-zinc-600"
            >
              Tanpa kartu kredit · Setup dalam 5 menit · Dukungan bahasa Indonesia
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="relative">
              <DashboardMockup />

              {floatingCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + card.delay, duration: 0.5 }}
                  className={`absolute z-10 hidden sm:block ${card.className}`}
                >
                  <div className="glass-strong rounded-xl px-4 py-3 shadow-xl shadow-black/30">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {card.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

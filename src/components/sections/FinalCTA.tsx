"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-32 lg:py-40">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-8 py-24 text-center sm:px-16 lg:py-32"
        >
          <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-80" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-indigo-500/30 blur-[100px]" />

          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Siap Menjalankan Bisnis Dengan Cara Yang Lebih Modern?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
              Bergabung dengan ratusan bisnis yang sudah beralih ke platform
              operasional generasi berikutnya.
            </p>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" size="lg" href="#harga">
                Mulai Gratis
              </Button>
              <Button variant="secondary" size="lg" href="mailto:hello@sarepos.com">
                Jadwalkan Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

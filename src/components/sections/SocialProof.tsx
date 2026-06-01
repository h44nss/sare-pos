"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

const logos = [
  "Kopi Senja",
  "Bloom Cafe",
  "Retail Nusantara",
  "Bean & Co",
  "Fresh Mart",
  "Urban Brew",
];

const stats = [
  { value: "1000+", label: "Transactions" },
  { value: "100+", label: "Businesses" },
  { value: "99.9%", label: "Uptime" },
];

export function SocialProof() {
  return (
    <section className="border-y border-white/5 py-20">
      <Container>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium tracking-widest text-zinc-500 uppercase"
        >
          Trusted by modern businesses
        </motion.p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {logos.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex h-10 items-center justify-center px-4"
            >
              <span className="text-lg font-semibold tracking-tight text-zinc-600 transition-colors hover:text-zinc-400">
                {name}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-zinc-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

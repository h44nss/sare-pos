"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "Rp0",
    period: "+ Rp1.000/transaksi",
    description: "Sempurna untuk UMKM yang baru memulai.",
    highlighted: true,
    features: [
      "POS unlimited",
      "1 outlet",
      "Laporan harian",
      "Support email",
      "Tanpa biaya bulanan",
    ],
    cta: "Mulai Gratis",
  },
  {
    name: "Growth",
    price: "Rp99.000",
    period: "/bulan",
    description: "Untuk bisnis yang sudah berkembang.",
    highlighted: false,
    features: [
      "Semua fitur Starter",
      "3 outlet",
      "Analytics lengkap",
      "Multi user",
      "Priority support",
    ],
    cta: "Pilih Growth",
  },
  {
    name: "Pro",
    price: "Hubungi Kami",
    period: "",
    description: "Solusi enterprise untuk jaringan bisnis.",
    highlighted: false,
    features: [
      "Outlet unlimited",
      "API & integrasi",
      "Dedicated account manager",
      "SLA custom",
      "Onboarding premium",
    ],
    cta: "Hubungi Sales",
  },
];

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-indigo-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="harga" className="py-32 lg:py-40">
      <Container>
        <SectionHeading
          label="Harga"
          title="Harga yang masuk akal untuk bisnis nyata."
          description="Mulai gratis, upgrade saat bisnis Anda siap. Tanpa kontrak panjang."
          align="center"
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-3xl p-8 transition-all duration-300",
                plan.highlighted
                  ? "glass-strong border-indigo-500/30 shadow-2xl shadow-indigo-500/10 lg:scale-105 lg:-my-4"
                  : "glass hover:border-white/15"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-accent px-4 py-1 text-xs font-medium text-white">
                  Paling Populer
                </span>
              )}

              <div>
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-zinc-500">{plan.description}</p>
              </div>

              <div className="mt-8">
                <span className="text-4xl font-semibold tracking-tight text-white">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="mt-1 block text-sm text-zinc-500">
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="mt-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  variant={plan.highlighted ? "primary" : "outline"}
                  size="lg"
                  href="#cta"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

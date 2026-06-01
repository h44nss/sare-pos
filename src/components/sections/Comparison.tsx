"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const rows = [
  { feature: "Cloud-based", traditional: false, sare: true },
  { feature: "Multi outlet", traditional: false, sare: true },
  { feature: "Modern UI", traditional: false, sare: true },
  { feature: "Real time reports", traditional: false, sare: true },
  { feature: "Mobile friendly", traditional: false, sare: true },
  { feature: "Setup cepat", traditional: false, sare: true },
  { feature: "Update otomatis", traditional: false, sare: true },
  { feature: "Biaya hardware mahal", traditional: true, sare: false },
];

function Cell({
  value,
  positive,
}: {
  value: boolean;
  positive?: boolean;
}) {
  if (value) {
    return (
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-full text-sm",
          positive
            ? "bg-emerald-500/15 text-emerald-400"
            : "bg-red-500/15 text-red-400"
        )}
      >
        {positive ? "✓" : "✕"}
      </span>
    );
  }
  return <span className="text-zinc-600">—</span>;
}

export function Comparison() {
  return (
    <section id="perbandingan" className="section-light py-32 lg:py-40">
      <Container>
        <SectionHeading
          label="Perbandingan"
          title="Bukan POS biasa."
          description="Lihat perbedaan antara sistem lama dan platform modern yang dirancang untuk era cloud."
          align="center"
          dark={false}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-zinc-200/50"
        >
          <div className="grid grid-cols-3 border-b border-zinc-100 bg-zinc-50/80">
            <div className="p-6" />
            <div className="border-x border-zinc-100 p-6 text-center">
              <p className="text-sm font-medium text-zinc-500">Traditional POS</p>
            </div>
            <div className="p-6 text-center">
              <div className="inline-flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md gradient-accent text-xs font-bold text-white">
                  S
                </div>
                <p className="text-sm font-semibold text-zinc-900">Sare POS</p>
              </div>
            </div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={cn(
                "grid grid-cols-3 border-b border-zinc-100 last:border-0",
                i % 2 === 0 ? "bg-white" : "bg-zinc-50/50"
              )}
            >
              <div className="flex items-center p-5 pl-6 text-sm font-medium text-zinc-800 sm:p-6 sm:text-base">
                {row.feature}
              </div>
              <div className="flex items-center justify-center border-x border-zinc-100 p-5 sm:p-6">
                <Cell
                  value={row.traditional}
                  positive={row.feature === "Biaya hardware mahal"}
                />
              </div>
              <div className="flex items-center justify-center p-5 sm:p-6">
                <Cell value={row.sare} positive />
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

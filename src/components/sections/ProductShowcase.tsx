"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const features = [
  {
    id: "pos",
    title: "POS cepat",
    description:
      "Checkout dalam hitungan detik. Antarmuka intuitif yang tidak memperlambat antrian pelanggan Anda.",
    gradient: "from-indigo-600/20 to-violet-600/10",
    accent: "indigo",
    mockContent: "pos",
  },
  {
    id: "inventory",
    title: "Inventory realtime",
    description:
      "Stok terupdate otomatis setiap transaksi. Dapatkan notifikasi sebelum kehabisan bahan baku.",
    gradient: "from-emerald-600/20 to-teal-600/10",
    accent: "emerald",
    mockContent: "inventory",
  },
  {
    id: "dashboard",
    title: "Dashboard bisnis",
    description:
      "Pantau pendapatan, margin, dan tren penjualan dalam satu layar yang mudah dipahami.",
    gradient: "from-blue-600/20 to-cyan-600/10",
    accent: "blue",
    mockContent: "dashboard",
  },
  {
    id: "multi",
    title: "Multi outlet",
    description:
      "Kelola semua cabang dari satu akun. Bandingkan performa dan standarisasi operasional.",
    gradient: "from-violet-600/20 to-purple-600/10",
    accent: "violet",
    mockContent: "multi",
  },
];

function FeatureMockup({ type }: { type: string }) {
  const base = "h-full w-full rounded-2xl border border-white/10 bg-zinc-900/90 p-6 shadow-2xl";

  if (type === "pos") {
    return (
      <div className={base}>
        <div className="grid h-full grid-cols-2 gap-4">
          <div className="grid grid-cols-2 gap-2 content-start">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl border border-white/5 bg-white/[0.04] flex items-center justify-center text-xs text-zinc-500"
              >
                Item {i + 1}
              </div>
            ))}
          </div>
          <div className="flex flex-col rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
            <p className="text-xs text-zinc-500">Order #2847</p>
            <div className="mt-4 flex-1 space-y-2">
              {["Latte ×2", "Croissant ×1"].map((l) => (
                <p key={l} className="text-sm text-zinc-300">{l}</p>
              ))}
            </div>
            <p className="text-2xl font-bold text-white">Rp 118.000</p>
            <div className="mt-3 h-10 rounded-lg gradient-accent" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "inventory") {
    return (
      <div className={base}>
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">
          Stok Realtime
        </p>
        <div className="space-y-3">
          {[
            { name: "Biji Kopi Arabica", stock: 24, unit: "kg", status: "Aman" },
            { name: "Susu Oat", stock: 3, unit: "liter", status: "Rendah" },
            { name: "Cup 12oz", stock: 450, unit: "pcs", status: "Aman" },
            { name: "Sirup Vanilla", stock: 8, unit: "botol", status: "Aman" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="text-xs text-zinc-500">
                  {item.stock} {item.unit}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[10px] font-medium",
                  item.status === "Rendah"
                    ? "bg-amber-500/15 text-amber-400"
                    : "bg-emerald-500/15 text-emerald-400"
                )}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "dashboard") {
    return (
      <div className={base}>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {[
            { l: "Revenue", v: "Rp 48.2jt" },
            { l: "Orders", v: "2,847" },
            { l: "Avg. Ticket", v: "Rp 42k" },
            { l: "Growth", v: "+18%" },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-xl border border-white/5 bg-white/[0.03] p-4"
            >
              <p className="text-[10px] text-zinc-500">{s.l}</p>
              <p className="mt-1 text-lg font-semibold text-white">{s.v}</p>
            </div>
          ))}
        </div>
        <div className="flex h-32 items-end gap-2">
          {[35, 55, 40, 70, 50, 85, 65, 90, 75, 95, 80, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-blue-400/50"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={base}>
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">
        Semua Cabang
      </p>
      <div className="grid grid-cols-2 gap-3">
        {[
          { name: "Cabang Sudirman", rev: "Rp 12.4jt", tx: 342 },
          { name: "Cabang Kemang", rev: "Rp 9.8jt", tx: 287 },
          { name: "Cabang BSD", rev: "Rp 7.2jt", tx: 198 },
          { name: "Cabang PIK", rev: "Rp 11.1jt", tx: 301 },
        ].map((branch) => (
          <div
            key={branch.name}
            className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4"
          >
            <p className="text-sm font-medium text-white">{branch.name}</p>
            <p className="mt-2 text-lg font-semibold text-violet-300">{branch.rev}</p>
            <p className="text-xs text-zinc-500">{branch.tx} transaksi</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureBlock({
  feature,
  index,
  onInView,
}: {
  feature: (typeof features)[0];
  index: number;
  onInView: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (isInView) onInView(index);
  }, [isInView, index, onInView]);

  return (
    <div ref={ref} className="min-h-[70vh] flex flex-col justify-center py-16 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 12 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-medium text-indigo-400">
          0{index + 1}
        </span>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {feature.title}
        </h3>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
          {feature.description}
        </p>
      </motion.div>
    </div>
  );
}

export function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const handleInView = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);
  const active = features[activeIndex];

  return (
    <section id="produk" className="relative py-24 lg:py-32">
      <Container className="mb-16">
        <SectionHeading
          label="Produk"
          title="Semua yang bisnis Anda butuhkan."
          description="Dirancang dengan presisi — seperti produk tech modern yang Anda percaya."
          align="center"
        />
      </Container>

      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="sticky top-32">
              <div className="relative aspect-[4/3] w-full">
                <div
                  className={cn(
                    "absolute inset-0 rounded-3xl bg-gradient-to-br opacity-60 blur-3xl transition-all duration-700",
                    active.gradient
                  )}
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full min-h-[400px]"
                  >
                    <FeatureMockup type={active.mockContent} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex justify-center gap-2">
                {features.map((f, i) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === activeIndex
                        ? "w-8 bg-indigo-500"
                        : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
                    )}
                    aria-label={`Feature ${f.title}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            {features.map((feature, index) => (
              <FeatureBlock
                key={feature.id}
                feature={feature}
                index={index}
                onInView={handleInView}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

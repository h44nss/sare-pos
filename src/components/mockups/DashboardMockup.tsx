"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const tabs = [
  { id: "dashboard", label: "Dashboard" },
  { id: "pos", label: "POS" },
  { id: "analytics", label: "Analytics" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function DashboardView() {
  return (
    <div className="space-y-4 p-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Pendapatan", value: "Rp 12.4jt", change: "+12%" },
          { label: "Transaksi", value: "847", change: "+8%" },
          { label: "Produk Aktif", value: "156", change: "—" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/5 bg-white/[0.03] p-3"
          >
            <p className="text-[10px] text-zinc-500">{stat.label}</p>
            <p className="mt-1 text-sm font-semibold text-white">{stat.value}</p>
            <p className="text-[10px] text-emerald-400">{stat.change}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-400">Penjualan 7 Hari</p>
          <span className="text-[10px] text-zinc-600">Live</span>
        </div>
        <div className="flex h-24 items-end gap-1.5">
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-indigo-600 to-indigo-400/60"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {["Kopi Latte", "Croissant", "Matcha Latte"].map((item, i) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2"
          >
            <span className="text-xs text-zinc-300">{item}</span>
            <span className="text-xs text-zinc-500">
              {["Rp 45k", "Rp 28k", "Rp 52k"][i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function POSView() {
  const items = [
    { name: "Espresso", price: "Rp 25.000", qty: 2 },
    { name: "Cappuccino", price: "Rp 35.000", qty: 1 },
    { name: "Banana Bread", price: "Rp 22.000", qty: 1 },
  ];
  return (
    <div className="grid h-full grid-cols-5 gap-0">
      <div className="col-span-3 space-y-2 border-r border-white/5 p-4">
        <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
          Menu
        </p>
        <div className="grid grid-cols-2 gap-2">
          {["Espresso", "Latte", "Cappuccino", "Matcha", "Tea", "Pastry"].map(
            (item) => (
              <button
                key={item}
                type="button"
                className="rounded-lg border border-white/5 bg-white/[0.04] px-2 py-3 text-left text-[11px] text-zinc-300 transition hover:border-indigo-500/30 hover:bg-indigo-500/10"
              >
                {item}
              </button>
            )
          )}
        </div>
      </div>
      <div className="col-span-2 flex flex-col p-4">
        <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
          Keranjang
        </p>
        <div className="mt-2 flex-1 space-y-2">
          {items.map((item) => (
            <div
              key={item.name}
              className="flex justify-between text-[11px] text-zinc-400"
            >
              <span>
                {item.name} ×{item.qty}
              </span>
              <span className="text-zinc-300">{item.price}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto space-y-2 border-t border-white/5 pt-3">
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Total</span>
            <span className="font-semibold text-white">Rp 107.000</span>
          </div>
          <button
            type="button"
            className="w-full rounded-lg gradient-accent py-2 text-xs font-medium text-white"
          >
            Bayar
          </button>
        </div>
      </div>
    </div>
  );
}

function AnalyticsView() {
  return (
    <div className="space-y-4 p-5">
      <div className="flex items-center gap-4">
        <div className="relative h-28 w-28">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="8"
              strokeDasharray="180 251"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-white">72%</span>
            <span className="text-[9px] text-zinc-500">Margin</span>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {[
            { label: "Minuman", pct: 45, color: "bg-indigo-500" },
            { label: "Makanan", pct: 35, color: "bg-violet-500" },
            { label: "Lainnya", pct: 20, color: "bg-blue-500" },
          ].map((row) => (
            <div key={row.label}>
              <div className="mb-1 flex justify-between text-[10px]">
                <span className="text-zinc-400">{row.label}</span>
                <span className="text-zinc-500">{row.pct}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                <div
                  className={cn("h-full rounded-full", row.color)}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
        <p className="mb-2 text-[10px] text-zinc-500">Jam Ramai</p>
        <div className="flex h-16 items-end gap-0.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-violet-500/40"
              style={{
                height: `${[20, 30, 45, 60, 85, 95, 90, 75, 55, 40, 25, 15][i]}%`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const views: Record<TabId, React.ReactNode> = {
  dashboard: <DashboardView />,
  pos: <POSView />,
  analytics: <AnalyticsView />,
};

export function DashboardMockup() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const idx = tabs.findIndex((t) => t.id === prev);
        return tabs[(idx + 1) % tabs.length].id;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl shadow-indigo-500/10">
        <div className="flex items-center gap-2 border-b border-white/5 bg-zinc-950/80 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
          </div>
          <div className="ml-4 flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-md px-3 py-1 text-[11px] transition-all",
                  activeTab === tab.id
                    ? "bg-white/10 text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[320px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {views[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

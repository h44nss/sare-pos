"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  dark = true,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <p
          className={cn(
            "mb-4 text-sm font-medium tracking-widest uppercase",
            dark ? "text-indigo-400" : "text-indigo-600"
          )}
        >
          {label}
        </p>
      )}
      <h2
        className={cn(
          "text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl",
          dark ? "text-white" : "text-zinc-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 text-lg leading-relaxed sm:text-xl",
            dark ? "text-zinc-400" : "text-zinc-600"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

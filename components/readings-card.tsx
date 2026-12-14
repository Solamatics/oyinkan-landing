"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";
import { cn } from "@/lib/utils";

export function ReadingsCard({ className }: { className?: string }) {
  const r = content.readings;

  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-5 text-forest shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] ring-1 ring-forest/10 sm:p-6",
        className
      )}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
        My personal readings
      </p>

      <div className="mt-3 flex items-end gap-3 sm:gap-4">
        <div>
          <div className="font-serif text-4xl leading-none font-semibold text-forest/60 sm:text-5xl">
            {r.before}
          </div>
          <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest/60">
            Before
          </div>
        </div>

        <svg
          viewBox="0 0 56 24"
          className="mb-6 h-5 w-12 shrink-0 text-clay sm:w-14"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M2 12H50M41 4L52 12L41 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.3, ease: "easeInOut" }}
          />
        </svg>

        <div>
          <div className="font-serif text-4xl leading-none font-semibold text-leaf sm:text-5xl">
            {r.after}
          </div>
          <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">
            After
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm font-medium">{r.period}</p>
      <p className="mt-1 text-xs leading-snug text-forest/65">
        Unit: {r.unit}. <br />Testing conditions: {r.conditions}.
      </p>

      <p className="mt-4 border-t border-forest/10 pt-3 text-[11px] leading-snug text-forest/65">
        This is my personal experience, not a guaranteed outcome. It is not proof
        that any herb or product caused the change.
      </p>
    </div>
  );
}
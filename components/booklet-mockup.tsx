"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LeafSprig } from "@/components/ui/botanical";
import { learning } from "@/config/learning";

export function BookletMockup() {
  const reduce = useReducedMotion();
  const { coverKicker, coverTitle, coverSub } = learning.bonus;

  return (
    <motion.div
      role="img"
      aria-label={`Preview of ${coverTitle} ${coverSub} booklet`}
      className="relative mx-auto h-104 w-74 sm:h-120 sm:w-88"
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Back page: checklist */}
      <div className="absolute top-8 right-0 aspect-[3/4] w-[13rem] rotate-[6deg] rounded-md bg-white p-5 shadow-[0_20px_40px_-18px_rgba(23,61,43,0.45)] ring-1 ring-forest/10 sm:w-[15rem]">
        <div className="mb-4 h-2.5 w-2/3 rounded bg-forest/80" />
        <div className="space-y-3.5">
          {[78, 62, 88, 54, 70, 82, 58].map((w, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <span className="h-3.5 w-3.5 shrink-0 rounded-[3px] border-2 border-leaf" />
              <span
                className="h-2 rounded bg-forest/15"
                style={{ width: `${w}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Front cover */}
      <div className="absolute top-0 left-0 flex aspect-[3/4] w-[14rem] -rotate-[4deg] flex-col items-center justify-between overflow-hidden rounded-l-sm rounded-r-xl bg-forest px-6 pt-8 pb-7 text-center text-ivory shadow-[0_28px_50px_-18px_rgba(23,61,43,0.7)] sm:w-[16.5rem]">
        <span className="absolute inset-y-0 left-0 w-3 bg-leaf" aria-hidden />
        <span className="absolute inset-y-0 left-3 w-px bg-ivory/20" aria-hidden />

        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
          {coverKicker}
        </p>

        <div className="flex flex-col items-center">
          <LeafSprig className="mb-4 h-14 text-gold" />
          <h3 className="font-serif text-2xl leading-tight font-semibold sm:text-[1.65rem]">
            {coverTitle}
          </h3>
          <p className="mt-3 font-serif text-lg text-gold italic">{coverSub}</p>
        </div>

        <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/70">
          Free for registered participants
        </p>
      </div>
    </motion.div>
  );
}
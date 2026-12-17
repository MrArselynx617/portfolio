"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, type ProjectCategory } from "@/data/profile";

const filters: ("All" | ProjectCategory)[] = ["All", "AI & Vision", "Embedded & Robotics", "Networking"];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const reduce = useReducedMotion();
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
          const on = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={on}
              className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                on ? "border-copper bg-copper text-mask-deep" : "border-line text-silk-dim hover:border-copper hover:text-silk"
              }`}
            >
              {f} <span className="ml-1 font-mono text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout={!reduce} className="grid gap-x-10 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.name}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-line py-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <span className="shrink-0 text-xs text-copper">{p.category}</span>
              </div>
              <p className="mt-2 max-w-prose leading-relaxed text-silk-dim">{p.description}</p>
              <p className="mt-3 font-mono text-xs text-silk-dim/80">{p.tech.join("  /  ")}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

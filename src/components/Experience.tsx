"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "@/data/profile";

/** Work history drawn as a vertical trace; each via opens a role. */
export function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol className="relative ml-2 border-l-2 border-trace">
      {experience.map((job, i) => {
        const isOpen = open === i;
        const panelId = `job-${i}`;
        return (
          <li key={job.company} className="relative pb-10 pl-8 last:pb-0">
            <span
              className={`absolute top-1.5 -left-[11px] grid h-5 w-5 place-items-center rounded-full border-2 ${
                job.current ? "border-copper bg-copper" : "border-copper bg-mask"
              }`}
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-mask" />
            </span>

            <p className="font-mono text-sm text-copper">
              {job.period}
              {job.current && <span className="ml-2 text-silk-dim">current role</span>}
            </p>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group mt-1 flex w-full items-start justify-between gap-4 text-left"
            >
              <span>
                <span className="block text-xl font-semibold group-hover:text-copper md:text-2xl">{job.role}</span>
                <span className="mt-1 block text-silk-dim">
                  {job.company}, {job.place}
                </span>
              </span>
              <ChevronDown
                className={`mt-2 h-5 w-5 shrink-0 text-silk-dim transition-transform ${isOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <div
              id={panelId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <ul className="mt-4 max-w-2xl space-y-2.5 leading-relaxed text-silk-dim">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-5">
                      <span className="absolute top-[0.6em] left-0 h-1.5 w-1.5 rotate-45 bg-copper-dim" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills used">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded-sm border border-line px-2 py-1 text-xs text-silk-dim">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

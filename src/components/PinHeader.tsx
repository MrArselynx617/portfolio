import { socials } from "@/data/profile";
import { SocialGlyph } from "./Icons";

/**
 * Social links drawn as a PCB pin header (J1).
 * Each pad is a link; hovering "solders" it copper.
 */
export function PinHeader({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <div className="flex items-start gap-3">
      <span className="mt-2 font-mono text-xs text-silk-dim" aria-hidden="true">
        J1
      </span>
      <ul className="flex flex-wrap gap-2 rounded-md border border-line p-2" aria-label="Social profiles">
        {socials.map((s, i) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.icon === "email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`group relative flex items-center gap-2 rounded-sm border border-copper-dim/60 bg-mask-deep/40 text-silk-dim transition-colors hover:border-copper hover:bg-copper hover:text-mask-deep focus-visible:bg-copper focus-visible:text-mask-deep ${
                big ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs"
              }`}
            >
              <span
                className={`grid place-items-center rounded-full border-2 border-copper text-copper transition-colors group-hover:border-mask-deep group-hover:text-mask-deep ${
                  big ? "h-8 w-8" : "h-6 w-6"
                }`}
              >
                <SocialGlyph name={s.icon} className={big ? "h-4 w-4" : "h-3 w-3"} />
              </span>
              <span className="font-medium">{s.label}</span>
              <span className="font-mono text-[10px] opacity-60" aria-hidden="true">
                {i + 1}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Slim vertical rail of social pads, fixed on wide screens. */
export function SocialRail() {
  return (
    <nav
      aria-label="Social links"
      className="fixed bottom-0 left-6 z-30 hidden flex-col items-center gap-3 xl:flex"
    >
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target={s.icon === "email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          className="grid h-9 w-9 place-items-center rounded-full border border-copper-dim/60 text-silk-dim transition-colors hover:border-copper hover:bg-copper hover:text-mask-deep"
        >
          <SocialGlyph name={s.icon} className="h-4 w-4" />
        </a>
      ))}
      <span className="h-24 w-px bg-copper-dim/60" aria-hidden="true" />
    </nav>
  );
}

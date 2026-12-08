"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type Heading = { id: string; text: string };

/** The section being read: the last heading that has scrolled up past the sticky header. */
function useActiveHeading(headings: Heading[]) {
  const [active, setActive] = useState(headings[0]?.id ?? "");
  useEffect(() => {
    const update = () => {
      // At the very bottom the last sections can't scroll up to the top, so pick the last one.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive(headings[headings.length - 1]?.id ?? "");
        return;
      }
      let current = headings[0]?.id ?? "";
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 200) current = h.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);
  return [active, setActive] as const;
}

function Links({ headings, active, onSelect }: { headings: Heading[]; active?: string; onSelect?: (id: string) => void }) {
  return (
    <ol className="space-y-1">
      {headings.map((h, i) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            onClick={() => onSelect?.(h.id)}
            aria-current={active === h.id ? "location" : undefined}
            className={`flex gap-3 rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${
              active === h.id
                ? "bg-[#2C6B8E]/10 font-semibold text-[#2C6B8E]"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="tabular-nums text-slate-400">{String(i + 1).padStart(2, "0")}</span>
            <span>{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Sticky sidebar version (desktop). */
export function TocSidebar({ headings, title }: { headings: Heading[]; title: string }) {
  const [active, setActive] = useActiveHeading(headings);
  if (headings.length < 2) return null;
  return (
    <nav aria-label={title}>
      <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">{title}</p>
      <Links headings={headings} active={active} onSelect={setActive} />
    </nav>
  );
}

/** Collapsible version shown above the article on phones and tablets. */
export function TocInline({ headings, title }: { headings: Heading[]; title: string }) {
  if (headings.length < 2) return null;
  return (
    <details className="group mb-8 rounded-2xl border border-slate-200 bg-slate-50/70 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="h-5 w-5 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="px-2 pb-3">
        <Links headings={headings} />
      </div>
    </details>
  );
}

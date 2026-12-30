"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, FolderGit2, House, Mail, PenLine } from "lucide-react";

const items = [
  { id: "intro", label: "Home", icon: House },
  { id: "work", label: "Work", icon: BriefcaseBusiness },
  { id: "projects", label: "Builds", icon: FolderGit2 },
  { id: "thoughts", label: "Blogs", icon: PenLine },
  { id: "connect", label: "Contact", icon: Mail },
];

// Bottom navigation for screens too small for the side NavDots.
export default function MobileNav() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    // A thin band at mid-screen, so exactly one section is active at a time
    // no matter how tall the section is.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -49% 0px" }
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-4 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 mx-auto max-w-sm lg:hidden"
    >
      <div className="flex rounded-2xl border border-border bg-background/85 p-1 shadow-lg backdrop-blur-lg">
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() =>
              document.getElementById(id)?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "auto"
                  : "smooth",
              })
            }
            aria-current={active === id ? "true" : undefined}
            className={`flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] transition-colors duration-300 ${
              active === id
                ? "bg-accent text-foreground"
                : "text-muted-foreground"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

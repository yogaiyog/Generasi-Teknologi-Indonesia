import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/landing-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-white sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-300 ring-1 ring-white/10">
            <Sparkles className="size-5" />
          </div>
          <div className="space-y-1">
            <p className="font-heading text-sm font-semibold tracking-[0.18em] uppercase">
              Talenta Teknologi
            </p>
            <p className="text-xs text-slate-300">Indonesia</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-slate-200 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-sky-400 px-5 text-slate-950 hover:bg-sky-300"
          >
            <a href="#kontak">Hubungi Kami</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

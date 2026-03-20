import { ArrowDown } from "@phosphor-icons/react/dist/ssr";

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-300 bg-[#faf9f6]/90 backdrop-blur-sm">
      <div className="mx-auto flex items-center justify-between px-6 py-3 md:px-8 lg:px-12 max-w-[1440px]">
        <span className="hidden font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400 md:block">
          Est. 2024
        </span>
        <span className="font-serif-display text-xs font-light tracking-[0.15em] uppercase text-zinc-900 md:text-sm">
          The Persistence Layer
        </span>
        <a
          href="#acquisition"
          className="group flex items-center gap-1.5 border border-zinc-900 px-4 py-1.5 font-technical text-[10px] uppercase tracking-[0.15em] text-zinc-900 viscous-transition hover:bg-zinc-900 hover:text-[#faf9f6]"
        >
          Commission
          <ArrowDown
            weight="thin"
            className="h-3 w-3 viscous-transition group-hover:translate-y-0.5"
          />
        </a>
      </div>
    </header>
  );
}

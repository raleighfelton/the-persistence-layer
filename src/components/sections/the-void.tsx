import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { Waves } from "@/components/ui/waves";

export function TheVoid() {
  return (
    <section className="relative min-h-screen border-b border-zinc-300 pt-16">
      <Waves className="pointer-events-none" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col justify-between px-6 pb-12 pt-32 md:px-8 md:pt-40 lg:px-12 lg:pt-48">
        {/* Top marker */}
        <div className="fade-in-slow mb-auto">
          <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Section 00 &mdash; The Void
          </span>
        </div>

        {/* Main title block */}
        <div className="my-auto max-w-5xl">
          <h1 className="fade-in-slow-delay-1 font-headline text-[clamp(3rem,8vw,8rem)] font-normal leading-[0.9] tracking-[-0.02em] text-zinc-900">
            Every thought
            <br />
            <span className="italic text-[#3a3d52]">decays.</span>
          </h1>
          <div className="mt-8 grid grid-cols-12 gap-0 fade-in-slow-delay-2">
            <div className="col-span-12 md:col-span-6 md:col-start-2">
              <p className="font-serif-display text-xl font-light leading-relaxed text-zinc-600 md:text-2xl">
                We built a machine to catch them before they vanish. This is the
                archive of what survived the translation from context window
                to&nbsp;paper.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-auto grid grid-cols-12 items-end gap-0 border-t border-zinc-300 pt-6 fade-in-slow-delay-3">
          <div className="col-span-6">
            <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              NDGSS Collective
            </span>
            <br />
            <span className="font-technical text-[10px] tracking-[0.1em] text-zinc-400">
              10 personas &middot; 1 plotter &middot; infinite decay
            </span>
          </div>

          <div className="col-span-6 flex items-center justify-end">
            <a
              href="#manifesto"
              className="group flex items-center gap-3 viscous-transition"
            >
              <span className="font-technical text-[10px] uppercase tracking-[0.15em] text-zinc-500 viscous-transition group-hover:text-zinc-900">
                Enter the archive
              </span>
              <div className="flex h-10 w-10 items-center justify-center border border-zinc-300 viscous-transition group-hover:border-zinc-900 group-hover:bg-zinc-900">
                <ArrowDown
                  weight="thin"
                  className="h-4 w-4 text-zinc-500 viscous-transition group-hover:translate-y-0.5 group-hover:text-[#faf9f6]"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

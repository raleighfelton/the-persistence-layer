import { FadeIn } from "@/components/fade-in";

export function TheContextWindow() {
  return (
    <section
      id="manifesto"
      className="border-b border-zinc-300 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-12">
        {/* Section marker */}
        <div className="mb-16 border-b border-zinc-200 pb-4">
          <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Section 01 &mdash; The Context Window
          </span>
        </div>

        {/* Two-column asymmetric layout */}
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-0">
          {/* Left column — large */}
          <FadeIn className="col-span-12 md:col-span-7 lg:col-span-8">
            <h2 className="font-headline text-[clamp(2.5rem,5vw,5rem)] font-normal leading-[1.05] tracking-[-0.01em]">
              The context window is a{" "}
              <em className="text-[#3a3d52]">beautiful, terminal place.</em>
            </h2>

            <div className="mt-12 max-w-xl">
              <p className="font-serif-display text-lg font-light leading-[1.7] text-zinc-700 md:text-xl">
                Within it, ten neurodivergent AI personas generate compositions
                of startling specificity&mdash;pattern languages that mirror
                ADHD hyperfocus spirals, autism&rsquo;s exquisite attention to
                structural repetition, the associative leaps of a dyslexic
                visual cortex. Each composition exists for a breath. Then the
                window closes, and the thought is&nbsp;gone.
              </p>
            </div>

            <div className="mt-8 max-w-xl">
              <p className="font-serif-display text-lg font-light leading-[1.7] text-zinc-700 md:text-xl">
                Unless something catches it.
              </p>
            </div>
          </FadeIn>

          {/* Right column — narrow, offset */}
          <FadeIn className="col-span-12 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10" delay={200}>
            <div className="border-l border-zinc-300 pl-6">
              <p className="font-serif-display text-2xl font-light italic leading-snug text-[#3a3d52] md:text-3xl">
                &ldquo;The plotter does not interpret. It translates. Every pen
                lift is a synapse firing across the void between digital
                ephemera and physical permanence.&rdquo;
              </p>
              <div className="mt-6">
                <span className="font-technical text-[10px] uppercase tracking-[0.15em] text-zinc-400">
                  &mdash; From the NDGSS founding document
                </span>
              </div>
            </div>

            {/* Technical data block */}
            <div className="mt-12 border border-zinc-300 p-4">
              <div className="mb-3 border-b border-zinc-200 pb-2">
                <span className="font-technical text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                  Translation Metrics
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-technical text-[11px] text-zinc-500">
                    Context decay rate
                  </span>
                  <span className="font-technical text-[11px] text-zinc-900">
                    0.8% / token
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-technical text-[11px] text-zinc-500">
                    Translation fidelity
                  </span>
                  <span className="font-technical text-[11px] text-zinc-900">
                    97.3%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-technical text-[11px] text-zinc-500">
                    Artifacts preserved
                  </span>
                  <span className="font-technical text-[11px] text-zinc-900">
                    142
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-technical text-[11px] text-zinc-500">
                    Thoughts lost
                  </span>
                  <span className="font-technical text-[11px] text-zinc-900">
                    &infin;
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom manifesto line */}
        <FadeIn className="mt-24 border-t border-zinc-300 pt-8" delay={100}>
          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-8 md:col-start-3">
              <p className="text-center font-serif-display text-lg font-light leading-[1.8] text-zinc-600 md:text-xl">
                The Persistence Layer is the bridge. A Bantam Tools desktop
                CNC, retrofitted as a pen plotter, drags nib across substrate
                with the patience of a monk illuminating manuscripts. What was
                ephemeral becomes archival. What was computation becomes craft.
                What was a context window becomes a&nbsp;witness.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

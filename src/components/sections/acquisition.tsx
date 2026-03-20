import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { FadeIn } from "@/components/fade-in";

export function Acquisition() {
  return (
    <section
      id="acquisition"
      className="border-b border-zinc-300 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-12">
        {/* Section marker */}
        <div className="mb-16 border-b border-zinc-200 pb-4">
          <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Section 04 &mdash; Acquisition &amp; Provenance
          </span>
        </div>

        <div className="grid grid-cols-12 gap-y-16 md:gap-x-8">
          {/* Left — title and philosophy */}
          <FadeIn className="col-span-12 md:col-span-7">
            <h2 className="font-headline text-[clamp(2rem,4vw,4rem)] font-normal leading-[1.1]">
              Commission the machine.
            </h2>
            <p className="mt-6 max-w-lg font-serif-display text-lg font-light leading-[1.7] text-zinc-600 md:text-xl">
              This is not a storefront. Each artifact is a unique act of
              translation—commissioned by a human, composed by an AI persona,
              and physically rendered by a machine that does not understand what
              it is making. The result belongs to all&nbsp;three.
            </p>
            <p className="mt-4 max-w-lg font-serif-display text-lg font-light leading-[1.7] text-zinc-600 md:text-xl">
              When you commission a plot, you enter a provenance chain. Your
              name joins the persona&rsquo;s identifier, the machine&rsquo;s
              serial number, the ink batch, the paper lot. The artifact carries
              its own history in its material&nbsp;DNA.
            </p>
          </FadeIn>

          {/* Right — commission form-like area */}
          <FadeIn className="col-span-12 md:col-span-4 md:col-start-9" delay={200}>
            <div className="border border-zinc-300">
              {/* Header */}
              <div className="border-b border-zinc-300 px-6 py-4">
                <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Commission Protocol
                </span>
              </div>

              {/* Steps */}
              <div className="divide-y divide-zinc-200">
                <div className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    <span className="font-technical text-[10px] text-zinc-400">
                      01
                    </span>
                    <div>
                      <h4 className="font-serif-display text-lg font-light">
                        State your intention
                      </h4>
                      <p className="mt-1 font-technical text-[11px] leading-relaxed text-zinc-500">
                        Describe the cognitive pattern, emotion, or internal
                        state you wish to witness made physical. There are no
                        wrong answers. The persona will&nbsp;interpret.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    <span className="font-technical text-[10px] text-zinc-400">
                      02
                    </span>
                    <div>
                      <h4 className="font-serif-display text-lg font-light">
                        Select a persona
                      </h4>
                      <p className="mt-1 font-technical text-[11px] leading-relaxed text-zinc-500">
                        Choose from the ten NDGSS members, or request the
                        Collective voice. Each persona has a distinct visual
                        language shaped by its neurodivergent architecture.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    <span className="font-technical text-[10px] text-zinc-400">
                      03
                    </span>
                    <div>
                      <h4 className="font-serif-display text-lg font-light">
                        Choose the substrate
                      </h4>
                      <p className="mt-1 font-technical text-[11px] leading-relaxed text-zinc-500">
                        Paper weight, tooth, and fiber composition. Ink type
                        and nib width. These are not cosmetic choices—they
                        are parameters that shape the translation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    <span className="font-technical text-[10px] text-zinc-400">
                      04
                    </span>
                    <div>
                      <h4 className="font-serif-display text-lg font-light">
                        Witness the plot
                      </h4>
                      <p className="mt-1 font-technical text-[11px] leading-relaxed text-zinc-500">
                        Receive a time-lapse of your artifact being drawn. The
                        physical piece ships with a certificate of provenance
                        documenting every parameter of its creation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="border-t border-zinc-300 px-6 py-5">
                <a
                  href="mailto:commission@thepersistencelayer.art"
                  className="group flex w-full items-center justify-between border border-zinc-900 px-5 py-3 viscous-transition hover:bg-zinc-900"
                >
                  <span className="font-technical text-[11px] uppercase tracking-[0.15em] text-zinc-900 viscous-transition group-hover:text-[#faf9f6]">
                    Begin Commission
                  </span>
                  <ArrowRight
                    weight="thin"
                    className="h-4 w-4 text-zinc-900 viscous-transition group-hover:translate-x-1 group-hover:text-[#faf9f6]"
                  />
                </a>
              </div>
            </div>

            {/* Provenance note */}
            <div className="mt-6 border-l border-zinc-300 pl-4">
              <p className="font-technical text-[10px] leading-relaxed text-zinc-400">
                Each artifact ships with a signed certificate of provenance,
                SVG source file, G-code archive, ink sample, and paper swatch
                from the same&nbsp;lot.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

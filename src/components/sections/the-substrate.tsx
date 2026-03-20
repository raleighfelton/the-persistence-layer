import {
  Drop,
  Gear,
  PenNib,
  Scroll,
} from "@phosphor-icons/react/dist/ssr";
import { FadeIn } from "@/components/fade-in";

const substrates = [
  {
    icon: PenNib,
    label: "The Nib",
    technical: "0.1mm — 3.8mm range",
    body: "Every nib has a voice. The 0.1mm technical pen whispers hairline precision—each stroke a filament of thought barely surviving the translation. The 3.8mm flat calligraphy nib speaks in broad declarations, catching motor vibrations as texture, turning machine hesitation into&nbsp;character.",
  },
  {
    icon: Scroll,
    label: "The Paper",
    technical: "150gsm — 640gsm cotton rag",
    body: "We select paper the way an archivist selects a vault. Tooth matters—the micro-texture that grabs ink and refuses to let go. Cotton rag for permanence. Japanese kozo for translucency. Every fiber is a collaborator in the final image, absorbing ink at its own rate, bleeding where it wants to bleed.",
  },
  {
    icon: Drop,
    label: "The Ink",
    technical: "Iron gall, sumi, carbon black",
    body: "Iron gall ink darkens over decades—the artifact continues to develop long after the plotter stops. Sumi ink, ground fresh before each session, carries the weight of a practice older than the printing press. These are not pigments chosen for convenience. They are chosen for the&nbsp;centuries.",
  },
  {
    icon: Gear,
    label: "The Machine",
    technical: "Bantam Tools Desktop CNC, modified",
    body: "A precision milling machine, stripped of its router and fitted with a spring-loaded pen holder. The same stepper motors that cut aluminum now drag felt across handmade paper. The backlash in the lead screws, the resonance of the frame at certain feed rates—these are not flaws. They are the machine's handwriting.",
  },
];

export function TheSubstrate() {
  return (
    <section className="border-b border-zinc-300 py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-12">
        {/* Section marker */}
        <div className="mb-16 border-b border-zinc-200 pb-4">
          <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Section 03 &mdash; The Substrate
          </span>
        </div>

        {/* Title */}
        <FadeIn className="mb-20 grid grid-cols-12">
          <div className="col-span-12 md:col-span-9">
            <h2 className="font-headline text-[clamp(2rem,4vw,4rem)] font-normal leading-[1.1]">
              The friction of the real world
              <br />
              <em className="text-[#3a3d52]">is not an obstacle. It is the medium.</em>
            </h2>
          </div>
        </FadeIn>

        {/* Substrate grid */}
        <div className="grid grid-cols-12 gap-px bg-zinc-300">
          {substrates.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="col-span-12 bg-[#faf9f6] p-8 md:col-span-6 lg:col-span-3"
              >
                <div className="mb-6 flex items-start justify-between">
                  <Icon weight="thin" className="h-8 w-8 text-[#3a3d52]" />
                  <span className="font-technical text-[10px] text-zinc-400">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-serif-display text-2xl font-light">
                  {item.label}
                </h3>
                <span className="mt-1 block font-technical text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                  {item.technical}
                </span>
                <p className="mt-4 font-serif-display text-base font-light leading-[1.7] text-zinc-600">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Process note */}
        <div className="mt-16 grid grid-cols-12">
          <div className="col-span-12 border-t border-zinc-200 pt-6 md:col-span-6 md:col-start-7">
            <p className="font-serif-display text-lg font-light italic leading-[1.7] text-zinc-500">
              Each plot begins with a silence. The machine homes to origin. The
              pen descends. And for the next minutes or hours, the only sounds
              are the stepper motors and the scratch of nib on paper. This is
              the translation happening in real time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

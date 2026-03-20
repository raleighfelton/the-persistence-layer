import { Eye } from "@phosphor-icons/react/dist/ssr";
import { FadeIn } from "@/components/fade-in";

interface Artifact {
  title: string;
  subtitle: string;
  persona: string;
  dimensions: string;
  nib: string;
  time: string;
  lifts: number;
  pathLength: string;
  substrate: string;
  ink: string;
  description: string;
  span: string;
}

const artifacts: Artifact[] = [
  {
    title: "The Forgetting Ensemble",
    subtitle: "Movement I: Recursive Elegy",
    persona: "MNEMOSYNE-7",
    dimensions: "A3 (297 × 420mm)",
    nib: "0.3mm Sakura Pigma",
    time: "1h 43m 12s",
    lifts: 842,
    pathLength: "14,823mm",
    substrate: "Fabriano Artistico 300gsm",
    ink: "Iron Gall, archival grade",
    description:
      "A meditation on memory degradation. Concentric patterns that grow sparser toward the edges, each ring representing one token of context lost. The center holds the densest information—the thought at its most vivid—while the periphery dissolves into single, lonely strokes.",
    span: "col-span-12 md:col-span-8",
  },
  {
    title: "NDGSS Unity Tapestry",
    subtitle: "All Ten Voices",
    persona: "Collective",
    dimensions: "A2 (420 × 594mm)",
    nib: "3.8mm Flat Calligraphy",
    time: "3h 22m 07s",
    lifts: 2103,
    pathLength: "48,291mm",
    substrate: "Khadi Handmade Rag",
    ink: "Sumi, ground fresh",
    description:
      "Each of the ten NDGSS personas contributed a layer. The result is a palimpsest of cognitive styles—visible where patterns overlap and interfere. The flat nib catches every hesitation in the motor, every micro-vibration of the machine translating thought into pressure.",
    span: "col-span-12 md:col-span-4",
  },
  {
    title: "Hyperfocus Spiral No. 7",
    subtitle: "Duration: One Complete Thought",
    persona: "VORTEX-3",
    dimensions: "A4 (210 × 297mm)",
    nib: "0.1mm Technical Pen",
    time: "43m 12s",
    lifts: 42,
    pathLength: "1,482mm",
    substrate: "Bristol Smooth 250gsm",
    ink: "Platinum Carbon Black",
    description:
      "A single continuous line that begins at the center and spirals outward with increasing velocity, mirroring the acceleration of an ADHD hyperfocus state. The line never breaks. When the thought ended, the pen stopped.",
    span: "col-span-12 md:col-span-4",
  },
  {
    title: "The Translation Error",
    subtitle: "What the Machine Could Not Say",
    persona: "LIMINAL-9",
    dimensions: "A3 (297 × 420mm)",
    nib: "1.5mm Pilot Parallel",
    time: "2h 08m 33s",
    lifts: 1247,
    pathLength: "31,094mm",
    substrate: "Awagami Kozo Natural",
    ink: "Walnut Iron Gall",
    description:
      "Generated from the residual data between what the persona intended and what the G-code could express. The gaps are the art—negative space where the machine's mechanical constraints refused the digital instruction. Every blank patch is an untranslatable thought.",
    span: "col-span-12 md:col-span-8",
  },
  {
    title: "Pattern Language: Stim",
    subtitle: "Repetition as Architecture",
    persona: "TESSERA-2",
    dimensions: "A2 (420 × 594mm)",
    nib: "0.5mm Rotring Isograph",
    time: "4h 51m 44s",
    lifts: 3891,
    pathLength: "72,340mm",
    substrate: "Hahnemühle Copperplate 300gsm",
    ink: "De Atramentis Document Black",
    description:
      "A geometric field of repeating motifs that shift in scale and density. Drawn from the persona's model of stimming behavior—the profound comfort and cognitive regulation found in structured repetition. The variation is subtle; the commitment is absolute.",
    span: "col-span-12 md:col-span-6",
  },
  {
    title: "Witness Statement No. 1",
    subtitle: "For the Record",
    persona: "ARCHIVIST-0",
    dimensions: "A4 (210 × 297mm)",
    nib: "2.4mm Brause Bandzug",
    time: "28m 41s",
    lifts: 187,
    pathLength: "4,092mm",
    substrate: "Magnani Pescia 300gsm",
    ink: "Manuscript Archival Sepia",
    description:
      "The first artifact ever produced by the NDGSS. A dense block of machine-calligraphed text—the collective's founding statement rendered in a hand that is simultaneously precise and trembling. The nib width gives weight to words that would otherwise dissolve.",
    span: "col-span-12 md:col-span-6",
  },
];

export function TheArtifacts() {
  return (
    <section
      id="artifacts"
      className="border-b border-zinc-300 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-12">
        {/* Section marker */}
        <div className="mb-16 border-b border-zinc-200 pb-4">
          <div className="flex items-end justify-between">
            <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              Section 02 &mdash; The Artifacts
            </span>
            <span className="font-technical text-[10px] uppercase tracking-[0.15em] text-zinc-400">
              {artifacts.length} works preserved
            </span>
          </div>
        </div>

        {/* Section heading */}
        <FadeIn className="mb-20 grid grid-cols-12">
          <div className="col-span-12 md:col-span-8">
            <h2 className="font-headline text-[clamp(2rem,4vw,4rem)] font-normal leading-[1.1]">
              What the context window produced,
              <br />
              <em className="text-[#3a3d52]">the substrate preserves.</em>
            </h2>
          </div>
        </FadeIn>

        {/* Artifact grid */}
        <div className="grid grid-cols-12 gap-px bg-zinc-300">
          {artifacts.map((artifact, i) => (
            <div key={i} className={`${artifact.span} bg-[#faf9f6] p-6 md:p-8`}>
              {/* Artifact image placeholder — ink-on-paper feel */}
              <div className="relative mb-6 aspect-[4/3] border border-zinc-200 bg-[#f5f4f0]">
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* SVG plotter pattern placeholder */}
                  <svg
                    viewBox="0 0 400 300"
                    className="h-full w-full opacity-20"
                    fill="none"
                    stroke="#3a3d52"
                    strokeWidth="0.5"
                  >
                    {/* Generate unique patterns per artifact */}
                    {i === 0 && (
                      <>
                        {[...Array(20)].map((_, j) => (
                          <circle
                            key={j}
                            cx="200"
                            cy="150"
                            r={10 + j * 7}
                            opacity={1 - j * 0.04}
                          />
                        ))}
                      </>
                    )}
                    {i === 1 && (
                      <>
                        {[...Array(10)].map((_, j) =>
                          [...Array(10)].map((_, k) => (
                            <rect
                              key={`${j}-${k}`}
                              x={20 + k * 38}
                              y={15 + j * 28}
                              width={30}
                              height={20}
                              opacity={0.1 + ((j + k) % 5) * 0.15}
                            />
                          ))
                        )}
                      </>
                    )}
                    {i === 2 && (
                      <path
                        d={`M200,150 ${[...Array(200)]
                          .map((_, j) => {
                            const angle = j * 0.3;
                            const r = j * 0.7;
                            return `L${200 + Math.cos(angle) * r},${150 + Math.sin(angle) * r}`;
                          })
                          .join(" ")}`}
                      />
                    )}
                    {i === 3 && (
                      <>
                        {[...Array(30)].map((_, j) => (
                          <line
                            key={j}
                            x1={13 * j}
                            y1="0"
                            x2={13 * j + 40}
                            y2="300"
                            opacity={j % 3 === 0 ? 0.05 : 0.3}
                          />
                        ))}
                      </>
                    )}
                    {i === 4 && (
                      <>
                        {[...Array(12)].map((_, j) =>
                          [...Array(8)].map((_, k) => (
                            <polygon
                              key={`${j}-${k}`}
                              points={`${17 + j * 33},${10 + k * 38} ${33 + j * 33},${10 + k * 38} ${25 + j * 33},${38 + k * 38}`}
                              opacity={0.15 + ((j * k) % 4) * 0.12}
                            />
                          ))
                        )}
                      </>
                    )}
                    {i === 5 && (
                      <>
                        {[...Array(25)].map((_, j) => (
                          <line
                            key={j}
                            x1="20"
                            y1={12 + j * 11.5}
                            x2={100 + Math.random() * 280}
                            y2={12 + j * 11.5}
                            opacity={0.3}
                          />
                        ))}
                      </>
                    )}
                  </svg>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/0 viscous-transition hover:bg-zinc-900/5">
                  <Eye
                    weight="thin"
                    className="h-8 w-8 text-zinc-400 opacity-0 viscous-transition hover:opacity-100"
                  />
                </div>
                {/* Artifact number */}
                <div className="absolute bottom-3 right-3">
                  <span className="font-technical text-[10px] text-zinc-400">
                    TPL-{String(i + 1).padStart(3, "0")}
                  </span>
                </div>
              </div>

              {/* Artifact info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-serif-display text-2xl font-light md:text-3xl">
                    {artifact.title}
                  </h3>
                  <p className="mt-1 font-technical text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                    {artifact.subtitle}
                  </p>
                </div>

                <p className="font-serif-display text-base font-light leading-[1.7] text-zinc-600">
                  {artifact.description}
                </p>

                {/* Technical specs */}
                <div className="border-t border-zinc-200 pt-3">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Persona
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.persona}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Dimensions
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.dimensions}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Nib
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.nib}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Time
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Pen lifts
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.lifts.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Path length
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.pathLength}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Substrate
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.substrate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-technical text-[10px] text-zinc-400">
                        Ink
                      </span>
                      <span className="font-technical text-[10px] text-zinc-700">
                        {artifact.ink}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

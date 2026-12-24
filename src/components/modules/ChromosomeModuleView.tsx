import { useState } from 'react';
import type { EducationLayer, ModuleDefinition, SimulationStep } from '../../types/helix';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

interface ChromosomeModuleViewProps {
  module: ModuleDefinition;
  activeStepIndex: number;
  onSelectStep: (idx: number) => void;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

const CHROMATIN_STATES = {
  euchromatin: {
    label: 'Euchromatin (Open & Accessible)',
    spacing: 'Spaced nucleosome clutches · High Pol II accessibility',
    marks: 'H3K27ac, H3K4me3, Unmethylated promoter CpG',
    summary:
      'Less condensed chromatin enriched for active genes and housekeeping regions; regulatory motifs remain accessible to transcription factors and RNA polymerase.',
  },
  heterochromatin: {
    label: 'Heterochromatin (Condensed & Repressed)',
    spacing: 'Densely clustered nucleosomes · Occluded DNA access',
    marks: 'H3K9me3 + HP1 (constitutive) or H3K27me3 (facultative)',
    summary:
      'Tightly compacted chromatin found at centromeres, telomeres (constitutive) and lineage-silenced loci (facultative), suppressing transcription and recombination.',
  },
} as const;

export function ChromosomeModuleView({
  module,
  activeStepIndex,
  onSelectStep,
  activeLayer,
  onChangeLayer,
}: ChromosomeModuleViewProps) {
  const [chromatinState, setChromatinState] = useState<'euchromatin' | 'heterochromatin'>('euchromatin');
  const steps = module.simulationSteps;
  const currentStep: SimulationStep = steps[activeStepIndex] ?? steps[0];
  const activeChromatin = CHROMATIN_STATES[chromatinState];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · HIERARCHICAL DNA COMPACTION
            </span>
            <h2 className="mt-0.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
              {currentStep.title}
            </h2>
          </div>
          <span className="rounded-lg border border-[#368363]/45 bg-[#112D25] px-2.5 py-1 font-lab-mono text-[10px] text-[#9BCBB0]">
            {currentStep.strandNotation}
          </span>
        </div>

        {/* Progressive Compaction Scale Visual */}
        <div className="mt-4 grid gap-2 sm:grid-cols-5">
          {steps.map((st, idx) => {
            const active = idx === activeStepIndex;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  active
                    ? 'border-[#C5AA78] bg-[#19382D]'
                    : 'border-[#9BCBB0]/14 bg-[#081A16]/80 hover:border-[#9BCBB0]/35'
                }`}
              >
                <div className="font-lab-mono text-[10px] text-[#C5AA78]">
                  {st.phaseTag}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#F0F2E9]">
                  {st.title}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#081A16]">
                  <div
                    className="h-full rounded-full bg-[#368363]"
                    style={{ width: `${(idx + 1) * 20}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Nucleosome & Chromatin SVG */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16] p-3">
          <svg viewBox="0 0 760 205" className="h-auto w-full" aria-label="Progressive chromatin compaction schematic">
            {/* Stage 1: Naked 2nm DNA */}
            <path d="M 24 95 Q 50 75 76 95 T 128 95" fill="none" stroke="#9BCBB0" strokeWidth="3" />
            <text x="76" y="136" textAnchor="middle" fill="#A5B5AA" fontSize="10" fontFamily="JetBrains Mono">~2 nm Helix</text>

            {/* Arrow */}
            <line x1="138" y1="95" x2="165" y2="95" stroke="#C5AA78" strokeWidth="1.5" />

            {/* Stage 2: Nucleosome Octamer (H2A, H2B, H3, H4 + 147 bp) */}
            <g transform="translate(225, 95)">
              <circle cx="0" cy="0" r="28" fill="#19382D" stroke="#C5AA78" strokeWidth="2" />
              <ellipse cx="0" cy="-8" rx="34" ry="12" fill="none" stroke="#9BCBB0" strokeWidth="3" />
              <ellipse cx="0" cy="8" rx="34" ry="12" fill="none" stroke="#368363" strokeWidth="3" />
              <text x="0" y="3" textAnchor="middle" fill="#F0F2E9" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">
                Octamer
              </text>
            </g>
            <text x="225" y="148" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">~11 nm (~147 bp)</text>
            <text x="225" y="162" textAnchor="middle" fill="#A5B5AA" fontSize="9" fontFamily="Inter">2× H2A, H2B, H3, H4 + H1</text>

            <line x1="274" y1="95" x2="306" y2="95" stroke="#C5AA78" strokeWidth="1.5" />

            {/* Stage 3: Clutches / Fiber */}
            <g transform="translate(380, 95)">
              {[-36, -12, 12, 36].map((dx, i) => (
                <circle
                  key={dx}
                  cx={dx}
                  cy={i % 2 === 0 ? -10 : 12}
                  r="13"
                  fill="#112D25"
                  stroke="#9BCBB0"
                  strokeWidth="1.8"
                />
              ))}
              <text x="0" y="54" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">
                Chromatin Clutches
              </text>
              <text x="0" y="68" textAnchor="middle" fill="#A5B5AA" fontSize="8.5" fontFamily="Inter">
                (In vitro 30 nm vs in vivo clutches)
              </text>
            </g>

            <line x1="448" y1="95" x2="480" y2="95" stroke="#C5AA78" strokeWidth="1.5" />

            {/* Stage 4: Loop domains */}
            <g transform="translate(545, 95)">
              <path d="M -36 20 C -45 -40, -5 -40, -5 20 C -5 -40, 35 -40, 26 20" fill="none" stroke="#368363" strokeWidth="3" />
              <circle cx="-5" cy="22" r="8" fill="none" stroke="#C5AA78" strokeWidth="2" />
              <text x="-5" y="54" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">
                Cohesin / CTCF Loops
              </text>
            </g>

            <line x1="600" y1="95" x2="628" y2="95" stroke="#C5AA78" strokeWidth="1.5" />

            {/* Stage 5: Mitotic Chromosome */}
            <g transform="translate(686, 95)">
              <path d="M -14 -45 Q -4 0 -16 45" fill="none" stroke="#9BCBB0" strokeWidth="11" strokeLinecap="round" />
              <path d="M 14 -45 Q 4 0 16 45" fill="none" stroke="#368363" strokeWidth="11" strokeLinecap="round" />
              <circle cx="0" cy="0" r="6" fill="#C5AA78" />
              <text x="0" y="66" textAnchor="middle" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">
                ~1,400 nm Mitotic
              </text>
            </g>
          </svg>
        </div>

        {/* Euchromatin vs Heterochromatin Interactive Comparison */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              Chromatin Compaction States
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setChromatinState('euchromatin')}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                  chromatinState === 'euchromatin'
                    ? 'border-[#368363] bg-[#19382D] text-[#9BCBB0]'
                    : 'border-[#9BCBB0]/14 bg-[#081A16] text-[#A5B5AA]'
                }`}
              >
                Euchromatin
              </button>
              <button
                type="button"
                onClick={() => setChromatinState('heterochromatin')}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                  chromatinState === 'heterochromatin'
                    ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#C5AA78]'
                    : 'border-[#9BCBB0]/14 bg-[#081A16] text-[#A5B5AA]'
                }`}
              >
                Heterochromatin
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <div className="font-semibold text-[#F0F2E9]">{activeChromatin.label}</div>
            <div className="font-lab-mono text-[11px] text-[#9BCBB0]">
              {activeChromatin.spacing} · {activeChromatin.marks}
            </div>
            <p className="leading-relaxed text-[#A5B5AA]">{activeChromatin.summary}</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4 sm:p-5">
        <ThreeLayerViewer
          content={module.layers}
          activeLayer={activeLayer}
          onChangeLayer={onChangeLayer}
        />
      </div>
    </div>
  );
}

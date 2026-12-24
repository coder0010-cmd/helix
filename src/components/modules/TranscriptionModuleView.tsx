import { useState } from 'react';
import type { EducationLayer, ModuleDefinition, SimulationStep } from '../../types/helix';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

interface TranscriptionModuleViewProps {
  module: ModuleDefinition;
  activeStepIndex: number;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

export function TranscriptionModuleView({
  module,
  activeStepIndex,
  activeLayer,
  onChangeLayer,
}: TranscriptionModuleViewProps) {
  const [spliceMode, setSpliceMode] = useState<'canonical' | 'exon2-skipped'>('canonical');
  const steps = module.simulationSteps;
  const currentStep: SimulationStep = steps[activeStepIndex] ?? steps[0];

  const bubbleOpen = activeStepIndex >= 1;
  const rnaElongating = activeStepIndex >= 2;
  const capped = activeStepIndex >= 4;
  const spliced = activeStepIndex >= 5;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · TRANSCRIPTION BUBBLE & RNA PROCESSING
            </span>
            <h2 className="mt-0.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
              {currentStep.title}
            </h2>
          </div>
          <span className="rounded-lg border border-[#368363]/45 bg-[#112D25] px-2.5 py-1 font-lab-mono text-[10px] text-[#9BCBB0]">
            {currentStep.strandNotation}
          </span>
        </div>

        {/* SVG Transcription Bubble */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16] p-3">
          <svg
            viewBox="0 0 760 230"
            className="h-auto w-full"
            aria-label="Transcription bubble illustrating template vs coding strand and RNA synthesis"
          >
            {/* Promoter region */}
            <rect x="34" y="88" width="118" height="44" rx="8" fill="rgba(197,170,120,0.12)" stroke="#C5AA78" strokeWidth="1.4" />
            <text x="93" y="108" textAnchor="middle" fill="#C5AA78" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono">
              PROMOTER
            </text>
            <text x="93" y="123" textAnchor="middle" fill="#A5B5AA" fontSize="9" fontFamily="JetBrains Mono">
              +1 TSS →
            </text>

            {/* Coding Strand (Top, Sense 5'->3') */}
            <path
              d={bubbleOpen ? 'M 152 96 L 265 96 C 305 96, 325 56, 395 56 C 465 56, 485 96, 525 96 L 724 96' : 'M 152 96 L 724 96'}
              fill="none"
              stroke="#368363"
              strokeWidth="3.5"
            />
            <text x="720" y="84" textAnchor="end" fill="#9BCBB0" fontSize="10" fontFamily="JetBrains Mono">
              Coding (Sense) Strand 5′→3′
            </text>

            {/* Template Strand (Bottom, Antisense 3'->5') */}
            <path
              d={bubbleOpen ? 'M 152 124 L 265 124 C 305 124, 325 164, 395 164 C 465 164, 485 124, 525 124 L 724 124' : 'M 152 124 L 724 124'}
              fill="none"
              stroke="#9BCBB0"
              strokeWidth="3.5"
            />
            <text x="720" y="142" textAnchor="end" fill="#A5B5AA" fontSize="10" fontFamily="JetBrains Mono">
              Template (Antisense) Strand 3′→5′ (Read by Pol II)
            </text>

            {/* RNA Polymerase II Housing */}
            <ellipse
              cx={bubbleOpen ? 395 : 195}
              cy="110"
              rx="105"
              ry="70"
              fill="rgba(25,56,45,0.42)"
              stroke="#9BCBB0"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <text
              x={bubbleOpen ? 395 : 195}
              y="32"
              textAnchor="middle"
              fill="#F0F2E9"
              fontSize="11"
              fontWeight="600"
              fontFamily="Manrope"
            >
              RNA Polymerase II Complex
            </text>

            {/* Active Base Alignment & Nascent RNA */}
            {rnaElongating && (
              <g>
                <text x="395" y="182" textAnchor="middle" fill="#9BCBB0" fontSize="11" fontFamily="JetBrains Mono">
                  Template 3′–T A C G G C–5′
                </text>
                <path
                  d="M 455 148 L 325 148 C 285 148, 255 198, 175 198"
                  fill="none"
                  stroke="#C5AA78"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <text x="175" y="216" textAnchor="middle" fill="#C5AA78" fontSize="11" fontFamily="JetBrains Mono">
                  5′–AUG CCG–3′ (U replaces T)
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Interactive Splicing & Maturation Explorer */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                Eukaryotic Pre-mRNA → Mature mRNA Processing
              </span>
              <div className="mt-0.5 text-xs text-[#A5B5AA]">
                Compare canonical exon joining vs alternative exon skipping
              </div>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setSpliceMode('canonical')}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                  spliceMode === 'canonical'
                    ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                    : 'border-[#9BCBB0]/15 bg-[#081A16] text-[#A5B5AA]'
                }`}
              >
                Canonical Splicing
              </button>
              <button
                type="button"
                onClick={() => setSpliceMode('exon2-skipped')}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                  spliceMode === 'exon2-skipped'
                    ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                    : 'border-[#9BCBB0]/15 bg-[#081A16] text-[#A5B5AA]'
                }`}
              >
                Alternative Exon 2 Skip
              </button>
            </div>
          </div>

          {/* Pre-mRNA Track */}
          <div className="mt-3 space-y-3">
            <div>
              <div className="mb-1 font-lab-mono text-[10px] text-[#A5B5AA]">
                PRIMARY TRANSCRIPT (PRE-mRNA)
              </div>
              <div className="flex flex-wrap items-center gap-1 font-lab-mono text-[11px]">
                {capped && (
                  <span className="rounded bg-[#C5AA78]/20 px-2 py-1 text-[#C5AA78] border border-[#C5AA78]/40">
                    5′ m⁷G Cap
                  </span>
                )}
                <span className="rounded bg-[#368363] px-3 py-1 text-[#F0F2E9]">Exon 1</span>
                <span className="rounded border border-dashed border-[#9BCBB0]/30 bg-[#081A16] px-3 py-1 text-[#A5B5AA]">
                  Intron A
                </span>
                <span className="rounded bg-[#368363] px-3 py-1 text-[#F0F2E9]">Exon 2</span>
                <span className="rounded border border-dashed border-[#9BCBB0]/30 bg-[#081A16] px-3 py-1 text-[#A5B5AA]">
                  Intron B
                </span>
                <span className="rounded bg-[#368363] px-3 py-1 text-[#F0F2E9]">Exon 3</span>
                {capped && (
                  <span className="rounded bg-[#C5AA78]/20 px-2 py-1 text-[#C5AA78] border border-[#C5AA78]/40">
                    3′ Poly-A Tail
                  </span>
                )}
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between font-lab-mono text-[10px] text-[#9BCBB0]">
                <span>
                  MATURE mRNA {spliced ? '(SPLICED BY SPLICEOSOME)' : '(SPLICEOSOME PREVIEW)'}
                </span>
                <span>
                  {spliceMode === 'canonical' ? 'Isoform α (Exons 1+2+3)' : 'Isoform β (Exons 1+3)'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1 font-lab-mono text-[11px]">
                <span className="rounded border border-[#C5AA78]/40 bg-[#C5AA78]/20 px-2 py-1 text-[#C5AA78]">
                  5′ m⁷G Cap
                </span>
                <span className="rounded bg-[#368363] px-4 py-1 text-[#F0F2E9]">Exon 1</span>
                {spliceMode === 'canonical' && (
                  <span className="rounded bg-[#368363] px-4 py-1 text-[#F0F2E9]">Exon 2</span>
                )}
                <span className="rounded bg-[#368363] px-4 py-1 text-[#F0F2E9]">Exon 3</span>
                <span className="rounded border border-[#C5AA78]/40 bg-[#C5AA78]/20 px-2 py-1 text-[#C5AA78]">
                  AAAA…3′
                </span>
              </div>
            </div>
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

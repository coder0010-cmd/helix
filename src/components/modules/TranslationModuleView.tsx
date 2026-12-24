import { useMemo, useState } from 'react';
import { translateCodingDna } from '../../data';
import type { EducationLayer, ModuleDefinition, SimulationStep } from '../../types/helix';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

interface TranslationModuleViewProps {
  module: ModuleDefinition;
  activeStepIndex: number;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

const PRESET_CODING_ORFS = [
  { label: 'Canonical Peptide', dna: 'ATGGCTTCCAAAGGCTGA' },
  { label: 'Polar / Basic Motif', dna: 'ATGCGTCACGAATACTAA' },
  { label: 'Hydrophobic Core', dna: 'ATGGTGCTGATCTTCTAG' },
];

export function TranslationModuleView({
  module,
  activeStepIndex,
  activeLayer,
  onChangeLayer,
}: TranslationModuleViewProps) {
  const [codingDna, setCodingDna] = useState(PRESET_CODING_ORFS[0].dna);
  const [selectedCodonIdx, setSelectedCodonIdx] = useState(1);

  const translated = useMemo(() => translateCodingDna(codingDna), [codingDna]);
  const safeCodonIdx = Math.min(selectedCodonIdx, Math.max(0, translated.length - 1));
  const activeCodon = translated[safeCodonIdx];

  const steps = module.simulationSteps;
  const currentStep: SimulationStep = steps[activeStepIndex] ?? steps[0];

  const pSiteCodon = translated[Math.max(0, safeCodonIdx - 1)] ?? activeCodon;
  const aSiteCodon = activeCodon;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · RIBOSOME DECODING & GENETIC CODE WORKBENCH
            </span>
            <h2 className="mt-0.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
              {currentStep.title}
            </h2>
          </div>
          <span className="rounded-lg border border-[#368363]/45 bg-[#112D25] px-2.5 py-1 font-lab-mono text-[10px] text-[#9BCBB0]">
            {currentStep.complexOrEnzyme}
          </span>
        </div>

        {/* SVG Ribosome A/P/E Workbench */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16] p-3">
          <svg
            viewBox="0 0 760 230"
            className="h-auto w-full"
            aria-label="Ribosome E P A sites translating mRNA codons"
          >
            {/* Large & Small Ribosomal Subunits */}
            <path
              d="M 180 120 C 180 30, 580 30, 580 120 Z"
              fill="rgba(54,131,99,0.16)"
              stroke="#368363"
              strokeWidth="2"
            />
            <text x="380" y="54" textAnchor="middle" fill="#9BCBB0" fontSize="11" fontWeight="600" fontFamily="Manrope">
              Large Ribosomal Subunit (Peptidyl Transferase rRNA Ribozyme)
            </text>

            <rect
              x="195"
              y="148"
              width="370"
              height="52"
              rx="22"
              fill="rgba(17,45,37,0.85)"
              stroke="#9BCBB0"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <text x="380" y="190" textAnchor="middle" fill="#A5B5AA" fontSize="10" fontFamily="JetBrains Mono">
              Small Ribosomal Subunit (Decoding Center)
            </text>

            {/* E, P, A site slots */}
            {[
              { x: 245, site: 'E SITE', desc: 'Exit' },
              { x: 350, site: 'P SITE', desc: 'Peptidyl' },
              { x: 455, site: 'A SITE', desc: 'Aminoacyl' },
            ].map((slot) => (
              <g key={slot.site}>
                <rect
                  x={slot.x}
                  y="74"
                  width="80"
                  height="68"
                  rx="10"
                  fill="rgba(8,26,22,0.75)"
                  stroke="#C5AA78"
                  strokeOpacity="0.35"
                  strokeDasharray="4 3"
                />
                <text x={slot.x + 40} y="90" textAnchor="middle" fill="#C5AA78" fontSize="9.5" fontFamily="JetBrains Mono">
                  {slot.site}
                </text>
              </g>
            ))}

            {/* P-site tRNA + nascent chain */}
            {pSiteCodon && (
              <g>
                <rect x="364" y="96" width="52" height="24" rx="6" fill="#19382D" stroke="#9BCBB0" />
                <text x="390" y="112" textAnchor="middle" fill="#F0F2E9" fontSize="10" fontFamily="JetBrains Mono">
                  {pSiteCodon.anticodon5to3}
                </text>
                <circle cx="390" cy="64" r="14" fill="#368363" stroke="#F0F2E9" strokeWidth="1.5" />
                <text x="390" y="68" textAnchor="middle" fill="#F0F2E9" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">
                  {pSiteCodon.aminoAcid3}
                </text>
              </g>
            )}

            {/* A-site incoming tRNA */}
            {aSiteCodon && (
              <g>
                <rect x="469" y="96" width="52" height="24" rx="6" fill="#19382D" stroke="#C5AA78" />
                <text x="495" y="112" textAnchor="middle" fill="#F0F2E9" fontSize="10" fontFamily="JetBrains Mono">
                  {aSiteCodon.isStop ? 'RF' : aSiteCodon.anticodon5to3}
                </text>
                <circle
                  cx="495"
                  cy="64"
                  r="14"
                  fill={aSiteCodon.isStop ? '#081A16' : '#C5AA78'}
                  stroke="#F0F2E9"
                  strokeWidth="1.5"
                />
                <text
                  x="495"
                  y="68"
                  textAnchor="middle"
                  fill={aSiteCodon.isStop ? '#C5AA78' : '#081A16'}
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                >
                  {aSiteCodon.aminoAcid3}
                </text>
              </g>
            )}

            {/* mRNA Strand Thread */}
            <line x1="60" y1="154" x2="700" y2="154" stroke="#C5AA78" strokeWidth="3" />
            <text x="72" y="144" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">5′ mRNA</text>
            <text x="694" y="144" textAnchor="end" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">3′</text>

            {aSiteCodon && (
              <text x="495" y="172" textAnchor="middle" fill="#F0F2E9" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono">
                {aSiteCodon.mrnaCodon}
              </text>
            )}
            {pSiteCodon && (
              <text x="390" y="172" textAnchor="middle" fill="#9BCBB0" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono">
                {pSiteCodon.mrnaCodon}
              </text>
            )}
          </svg>
        </div>

        {/* Live Standard Genetic Code Translator */}
        <div className="mt-4 space-y-3 rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              Interactive Codon & Anticodon Decoder (Click any codon)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_CODING_ORFS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setCodingDna(p.dna);
                    setSelectedCodonIdx(1);
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] ${
                    codingDna === p.dna
                      ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                      : 'border-[#9BCBB0]/16 bg-[#081A16] text-[#A5B5AA]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clickable Codon Ribbon */}
          <div className="flex flex-wrap gap-2">
            {translated.map((item, idx) => {
              const selected = idx === safeCodonIdx;
              return (
                <button
                  key={`${item.codonIndex}-${item.mrnaCodon}`}
                  type="button"
                  onClick={() => setSelectedCodonIdx(idx)}
                  className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                    selected
                      ? 'border-[#C5AA78] bg-[#19382D]'
                      : 'border-[#9BCBB0]/14 bg-[#081A16]/75 hover:border-[#9BCBB0]/35'
                  }`}
                >
                  <div className="font-lab-mono text-[10px] text-[#A5B5AA]">
                    CODON {idx + 1}
                  </div>
                  <div className="font-lab-mono text-sm font-semibold text-[#F0F2E9]">
                    {item.mrnaCodon}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#9BCBB0]">
                    {item.aminoAcid3}
                  </div>
                </button>
              );
            })}
          </div>

          {activeCodon && (
            <div className="grid gap-3 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/80 p-3 text-xs sm:grid-cols-4">
              <div>
                <span className="font-lab-mono text-[10px] text-[#A5B5AA]">mRNA CODON (5′→3′)</span>
                <div className="mt-0.5 font-lab-mono text-sm font-semibold text-[#C5AA78]">
                  {activeCodon.mrnaCodon}
                </div>
              </div>
              <div>
                <span className="font-lab-mono text-[10px] text-[#A5B5AA]">tRNA ANTICODON</span>
                <div className="mt-0.5 font-lab-mono text-sm font-semibold text-[#9BCBB0]">
                  {activeCodon.isStop ? 'Release Factor' : activeCodon.anticodon5to3}
                </div>
              </div>
              <div>
                <span className="font-lab-mono text-[10px] text-[#A5B5AA]">AMINO ACID</span>
                <div className="mt-0.5 text-sm font-semibold text-[#F0F2E9]">
                  {activeCodon.aminoAcidName}
                </div>
              </div>
              <div>
                <span className="font-lab-mono text-[10px] text-[#A5B5AA]">SIDE-CHAIN CLASS</span>
                <div className="mt-0.5 text-sm text-[#9BCBB0]">
                  {activeCodon.chemicalClass}
                </div>
              </div>
            </div>
          )}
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

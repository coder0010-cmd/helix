import { useState } from 'react';
import type { EducationLayer, ModuleDefinition, SimulationStep } from '../../types/helix';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

interface EpigeneticsModuleViewProps {
  module: ModuleDefinition;
  activeStepIndex: number;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

export function EpigeneticsModuleView({
  module,
  activeStepIndex,
  activeLayer,
  onChangeLayer,
}: EpigeneticsModuleViewProps) {
  const [cpgMethylated, setCpgMethylated] = useState(false);
  const [h3k27ac, setH3k27ac] = useState(true);
  const [h3k4me3, setH3k4me3] = useState(true);
  const [h3k27me3, setH3k27me3] = useState(false);

  const steps = module.simulationSteps;
  const currentStep: SimulationStep = steps[activeStepIndex] ?? steps[0];

  // Derive accessible vs poised vs repressed qualitative state
  const openScore =
    (h3k27ac ? 2 : 0) +
    (h3k4me3 ? 1 : 0) -
    (cpgMethylated ? 2 : 0) -
    (h3k27me3 ? 2 : 0);

  const chromatinProfile =
    openScore >= 2
      ? {
          state: 'Open Accessible Chromatin (Transcriptionally Permissive)',
          spacing: 1,
          polRecruited: true,
          note: 'Acetylated histone lysines weaken electrostatic grip on negative DNA while unmethylated CpG promoter motifs permit TF and Pol II recruitment.',
        }
      : openScore <= -1
        ? {
            state: 'Condensed Repressed Chromatin (Silenced Locus)',
            spacing: 0,
            polRecruited: false,
            note: 'Promoter CpG 5-methylcytosine and Polycomb H3K27me3 / deacetylated histones stabilize nucleosome compaction and exclude general transcription machinery.',
          }
        : {
            state: 'Intermediate / Poised Chromatin Context',
            spacing: 0.5,
            polRecruited: false,
            note: 'Conflicting activating and repressive chromatin marks frequently hold developmental genes in a "bivalent" or transitional regulatory state.',
          };

  const gapShift = chromatinProfile.spacing === 1 ? 42 : chromatinProfile.spacing === 0.5 ? 20 : 4;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · CHROMATIN ACCESSIBILITY & EPIGENETIC CONTROL
            </span>
            <h2 className="mt-0.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
              {chromatinProfile.state}
            </h2>
          </div>
          <span className="rounded-lg border border-[#368363]/45 bg-[#112D25] px-2.5 py-1 font-lab-mono text-[10px] text-[#9BCBB0]">
            Timeline: {currentStep.phaseTag}
          </span>
        </div>

        {/* Toggleable Epigenetic Marks */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'CpG Methylation (5mC)',
              active: cpgMethylated,
              toggle: () => setCpgMethylated((v) => !v),
              effect: 'Typically repressive at promoters',
              tone: 'gold',
            },
            {
              label: 'H3K27ac (Acetylation)',
              active: h3k27ac,
              toggle: () => setH3k27ac((v) => !v),
              effect: 'Neutralizes +1 Lysine, opens DNA',
              tone: 'emerald',
            },
            {
              label: 'H3K4me3 (Trimethyl)',
              active: h3k4me3,
              toggle: () => setH3k4me3((v) => !v),
              effect: 'Associated with active promoters',
              tone: 'emerald',
            },
            {
              label: 'H3K27me3 (Polycomb)',
              active: h3k27me3,
              toggle: () => setH3k27me3((v) => !v),
              effect: 'Facultative chromatin silencing',
              tone: 'gold',
            },
          ].map((mark) => (
            <button
              key={mark.label}
              type="button"
              onClick={mark.toggle}
              aria-pressed={mark.active}
              className={`rounded-xl border p-3 text-left transition-all ${
                mark.active
                  ? mark.tone === 'gold'
                    ? 'border-[#C5AA78] bg-[#19382D]'
                    : 'border-[#368363] bg-[#19382D]'
                  : 'border-[#9BCBB0]/14 bg-[#081A16]/75 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-lab-mono text-[11px] font-semibold text-[#F0F2E9]">
                  {mark.label}
                </span>
                <span className="font-lab-mono text-[10px] text-[#C5AA78]">
                  {mark.active ? 'ON' : 'OFF'}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#A5B5AA]">{mark.effect}</p>
            </button>
          ))}
        </div>

        {/* Dynamic Promoter / Nucleosome Accessibility Diagram */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16] p-3">
          <svg
            viewBox="0 0 760 205"
            className="h-auto w-full"
            aria-label="Promoter chromatin accessibility schematic"
          >
            {/* Enhancer Loop on Left when open */}
            {chromatinProfile.polRecruited && (
              <path
                d="M 105 140 C 125 32, 315 32, 365 110"
                fill="none"
                stroke="#C5AA78"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
            )}

            {/* DNA Axis */}
            <line x1="30" y1="140" x2="730" y2="140" stroke="#368363" strokeWidth="4" />

            {/* Left Nucleosome */}
            <g transform={`translate(${185 - gapShift}, 136)`}>
              <circle cx="0" cy="0" r="28" fill="#19382D" stroke="#9BCBB0" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fill="#F0F2E9" fontSize="9.5" fontFamily="JetBrains Mono">
                Histone
              </text>
              {h3k27ac && (
                <circle cx="20" cy="-26" r="7" fill="#368363" stroke="#9BCBB0" />
              )}
              {h3k27me3 && (
                <circle cx="-20" cy="-26" r="7" fill="#C5AA78" stroke="#F0F2E9" />
              )}
            </g>

            {/* Promoter Region */}
            <rect
              x="305"
              y="124"
              width="150"
              height="32"
              rx="8"
              fill={chromatinProfile.polRecruited ? 'rgba(54,131,99,0.28)' : 'rgba(197,170,120,0.12)'}
              stroke={cpgMethylated ? '#C5AA78' : '#9BCBB0'}
              strokeWidth="1.6"
            />
            <text x="380" y="144" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono">
              PROMOTER (CpG)
            </text>

            {/* 5mC Methylation Lollipops */}
            {cpgMethylated &&
              [326, 355, 405, 434].map((x) => (
                <g key={x}>
                  <line x1={x} y1="124" x2={x} y2="104" stroke="#C5AA78" strokeWidth="1.8" />
                  <circle cx={x} cy="99" r="5.5" fill="#C5AA78" />
                  <text x={x} y="89" textAnchor="middle" fill="#C5AA78" fontSize="8" fontFamily="JetBrains Mono">
                    5mC
                  </text>
                </g>
              ))}

            {/* Right Nucleosome */}
            <g transform={`translate(${575 + gapShift}, 136)`}>
              <circle cx="0" cy="0" r="28" fill="#19382D" stroke="#9BCBB0" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fill="#F0F2E9" fontSize="9.5" fontFamily="JetBrains Mono">
                Histone
              </text>
              {h3k4me3 && (
                <circle cx="-18" cy="-26" r="7" fill="#9BCBB0" stroke="#081A16" />
              )}
              {h3k27me3 && (
                <circle cx="20" cy="-26" r="7" fill="#C5AA78" stroke="#F0F2E9" />
              )}
            </g>

            {/* RNA Pol II Recruitment */}
            {chromatinProfile.polRecruited ? (
              <g>
                <ellipse cx="380" cy="86" rx="52" ry="24" fill="#368363" fillOpacity="0.45" stroke="#9BCBB0" strokeWidth="1.8" />
                <text x="380" y="90" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontWeight="600" fontFamily="Manrope">
                  Pol II + TFs Bound
                </text>
                <path d="M 432 82 Q 495 45 555 55" fill="none" stroke="#C5AA78" strokeWidth="2.5" />
                <text x="562" y="58" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">
                  Active mRNA →
                </text>
              </g>
            ) : (
              <text x="380" y="56" textAnchor="middle" fill="#A5B5AA" fontSize="10.5" fontFamily="JetBrains Mono">
                {chromatinProfile.spacing === 0
                  ? 'Nucleosome Occlusion · Transcription Restricted'
                  : 'Poised Locus · Chromatin Remodeling Required'}
              </text>
            )}
          </svg>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#A5B5AA]">
          {chromatinProfile.note}
        </p>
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

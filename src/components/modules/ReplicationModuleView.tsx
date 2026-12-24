import { useState } from 'react';
import type { EducationLayer, ModuleDefinition, SimulationStep } from '../../types/helix';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

interface ReplicationModuleViewProps {
  module: ModuleDefinition;
  activeStepIndex: number;
  onSelectStep: (idx: number) => void;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

const ENZYMES = [
  {
    name: 'DNA Helicase',
    role: 'ATP-dependent motor separating parental strands by disrupting inter-base hydrogen bonds at the fork.',
    stepTarget: 1,
  },
  {
    name: 'Topoisomerase',
    role: 'Relieves positive supercoiling strain ahead of the advancing replication fork via transient strand nicking.',
    stepTarget: 1,
  },
  {
    name: 'SSB / RPA',
    role: 'Coats exposed single-stranded templates to prevent premature re-annealing or hairpin folding.',
    stepTarget: 1,
  },
  {
    name: 'Primase',
    role: 'Synthesizes short 5′→3′ complementary RNA primers supplying the free 3′-OH required by DNA polymerases.',
    stepTarget: 2,
  },
  {
    name: 'DNA Polymerase',
    role: 'Extends primers strictly 5′→3′ using dNTPs and proofreads mismatches via 3′→5′ exonuclease activity.',
    stepTarget: 3,
  },
  {
    name: 'DNA Ligase',
    role: 'Catalyzes phosphodiester bond formation to seal nicks remaining between Okazaki fragments after primer replacement.',
    stepTarget: 5,
  },
];

export function ReplicationModuleView({
  module,
  activeStepIndex,
  onSelectStep,
  activeLayer,
  onChangeLayer,
}: ReplicationModuleViewProps) {
  const [selectedEnzyme, setSelectedEnzyme] = useState(ENZYMES[0]);
  const steps = module.simulationSteps;
  const currentStep: SimulationStep = steps[activeStepIndex] ?? steps[0];

  const forkOpen = activeStepIndex >= 1;
  const showPrimers = activeStepIndex >= 2;
  const showLeading = activeStepIndex >= 3;
  const showLagging = activeStepIndex >= 4;
  const ligated = activeStepIndex >= 5;
  const proofreadComplete = activeStepIndex >= 6;

  return (
    <div className="space-y-4">
      {/* Interactive Replication Fork Workbench */}
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · SEMICONSERVATIVE FORK SCHEMATIC
            </span>
            <h2 className="mt-0.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
              {currentStep.title}
            </h2>
          </div>
          <span className="rounded-lg border border-[#368363]/45 bg-[#112D25] px-2.5 py-1 font-lab-mono text-[10px] text-[#9BCBB0]">
            {currentStep.strandNotation}
          </span>
        </div>

        {/* SVG Replication Fork */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16] p-3">
          <svg
            viewBox="0 0 760 280"
            className="h-auto w-full"
            aria-label="Interactive DNA Replication Fork Diagram"
          >
            {/* Unwound Parental Duplex (Right side) */}
            <path
              d={forkOpen ? 'M 730 124 L 460 124 C 390 124, 355 72, 260 66 L 40 66' : 'M 730 124 L 40 124'}
              fill="none"
              stroke="#368363"
              strokeWidth="4"
            />
            <path
              d={forkOpen ? 'M 730 156 L 460 156 C 390 156, 355 208, 260 214 L 40 214' : 'M 730 156 L 40 156'}
              fill="none"
              stroke="#9BCBB0"
              strokeWidth="4"
            />

            {/* Unwound base-pair rungs on parental duplex */}
            {[500, 540, 580, 620, 660, 700].map((x) => (
              <line
                key={x}
                x1={x}
                y1="126"
                x2={x}
                y2="154"
                stroke="#C5AA78"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            ))}

            {/* Polarity Labels */}
            <text x="40" y="50" fill="#9BCBB0" fontSize="11" fontFamily="JetBrains Mono">
              3′ Template (Leading Template)
            </text>
            <text x="728" y="114" textAnchor="end" fill="#368363" fontSize="11" fontFamily="JetBrains Mono">
              5′ Parental
            </text>
            <text x="40" y="236" fill="#9BCBB0" fontSize="11" fontFamily="JetBrains Mono">
              5′ Template (Lagging Template)
            </text>
            <text x="728" y="176" textAnchor="end" fill="#9BCBB0" fontSize="11" fontFamily="JetBrains Mono">
              3′ Parental
            </text>

            {/* Step 1: Origin marker */}
            {!forkOpen && (
              <g>
                <rect x="265" y="106" width="170" height="68" rx="12" fill="rgba(197,170,120,0.14)" stroke="#C5AA78" strokeWidth="1.5" />
                <text x="350" y="136" textAnchor="middle" fill="#F0F2E9" fontSize="12" fontWeight="600" fontFamily="Manrope">
                  Origin Recognition (ORC / DnaA)
                </text>
                <text x="350" y="154" textAnchor="middle" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">
                  AT-rich melting zone
                </text>
              </g>
            )}

            {/* Step 2+: Helicase + Topoisomerase + SSB */}
            {forkOpen && (
              <g>
                {/* Helicase wedge */}
                <polygon
                  points="405,140 458,108 458,172"
                  fill="#19382D"
                  stroke="#C5AA78"
                  strokeWidth="2"
                />
                <text x="442" y="144" textAnchor="middle" fill="#F0F2E9" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">
                  HEL
                </text>
                <text x="435" y="96" textAnchor="middle" fill="#C5AA78" fontSize="10" fontFamily="JetBrains Mono">
                  DNA Helicase
                </text>

                {/* Topoisomerase ahead of fork */}
                <circle cx="536" cy="140" r="16" fill="#112D25" stroke="#9BCBB0" strokeWidth="1.5" strokeDasharray="3 2" />
                <text x="536" y="144" textAnchor="middle" fill="#9BCBB0" fontSize="9" fontFamily="JetBrains Mono">
                  TOPO
                </text>
                <text x="556" y="186" textAnchor="middle" fill="#A5B5AA" fontSize="9.5" fontFamily="JetBrains Mono">
                  Relieves supercoil →
                </text>

                {/* SSB dots */}
                {[310, 340, 370].map((x) => (
                  <circle key={x} cx={x} cy="202" r="4.5" fill="#9BCBB0" opacity="0.65" />
                ))}
              </g>
            )}

            {/* Leading Strand RNA Primer + Continuous DNA */}
            {showPrimers && (
              <g>
                <rect x="64" y="76" width="52" height="10" rx="4" fill={ligated ? '#C5AA78' : '#E08E45'} />
                <text x="90" y="102" textAnchor="middle" fill={ligated ? '#C5AA78' : '#E08E45'} fontSize="9.5" fontFamily="JetBrains Mono">
                  {ligated ? 'DNA Replaced' : 'RNA Primer'}
                </text>
              </g>
            )}

            {showLeading && (
              <g>
                <path
                  d="M 118 81 L 382 81"
                  fill="none"
                  stroke="#C5AA78"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <polygon points="392,81 380,74 380,88" fill="#C5AA78" />
                <circle cx="372" cy="81" r="13" fill="#19382D" stroke="#9BCBB0" strokeWidth="1.6" />
                <text x="372" y="84" textAnchor="middle" fill="#F0F2E9" fontSize="8.5" fontFamily="JetBrains Mono">
                  POL
                </text>
                <text x="235" y="103" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="Manrope">
                  Leading Strand (Continuous 5′→3′ toward fork)
                </text>
              </g>
            )}

            {/* Lagging Strand Okazaki Fragments (Away from fork) */}
            {showLagging && (
              <g>
                {/* Fragment 1 (older, left) */}
                <rect x="172" y="191" width="32" height="9" rx="3" fill={ligated ? '#C5AA78' : '#E08E45'} />
                <path d="M 52 195 L 172 195" fill="none" stroke="#C5AA78" strokeWidth="4" />
                <polygon points="44,195 56,189 56,201" fill="#C5AA78" />

                {/* Fragment 2 (newer, closer to fork) */}
                <rect x="330" y="191" width="32" height="9" rx="3" fill={ligated ? '#C5AA78' : '#E08E45'} />
                <path
                  d={ligated ? 'M 172 195 L 330 195' : 'M 218 195 L 330 195'}
                  fill="none"
                  stroke="#C5AA78"
                  strokeWidth="4"
                />
                {!ligated && (
                  <text x="210" y="182" textAnchor="middle" fill="#E08E45" fontSize="9.5" fontFamily="JetBrains Mono">
                    Nick
                  </text>
                )}
                {ligated && (
                  <text x="210" y="182" textAnchor="middle" fill="#9BCBB0" fontSize="9.5" fontFamily="JetBrains Mono">
                    Ligase Sealed
                  </text>
                )}

                <text x="215" y="256" textAnchor="middle" fill="#F0F2E9" fontSize="10.5" fontFamily="Manrope">
                  Lagging Strand · Okazaki Fragments (5′→3′ away from fork)
                </text>
              </g>
            )}

            {/* Step 7 Proofreading Badge */}
            {proofreadComplete && (
              <g>
                <rect x="470" y="220" width="260" height="44" rx="10" fill="#112D25" stroke="#368363" strokeWidth="1.5" />
                <text x="600" y="239" textAnchor="middle" fill="#9BCBB0" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono">
                  3′→5′ EXONUCLEASE PROOFREADING
                </text>
                <text x="600" y="254" textAnchor="middle" fill="#F0F2E9" fontSize="9.5" fontFamily="Inter">
                  Result: 2 Duplexes (1 Parental + 1 New Strand Each)
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Active Step Mechanism Explanation */}
        <div className="mt-3 rounded-xl border border-[#9BCBB0]/14 bg-[#112D25]/60 p-3.5 text-xs">
          <div className="font-semibold text-[#F0F2E9]">
            {currentStep.complexOrEnzyme}
          </div>
          <p className="mt-1 leading-relaxed text-[#A5B5AA]">
            {currentStep.molecularDetail}
          </p>
        </div>

        {/* Interactive Enzyme Roster */}
        <div className="mt-4 space-y-2">
          <div className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
            Replisome Enzymes (Click to highlight step & inspect)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ENZYMES.map((enz) => {
              const active = selectedEnzyme.name === enz.name;
              return (
                <button
                  key={enz.name}
                  type="button"
                  onClick={() => {
                    setSelectedEnzyme(enz);
                    onSelectStep(enz.stepTarget);
                  }}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                    active
                      ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                      : 'border-[#9BCBB0]/16 bg-[#0D211B] text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  {enz.name}
                </button>
              );
            })}
          </div>
          <p className="text-xs leading-relaxed text-[#9BCBB0]">
            <strong className="text-[#F0F2E9]">{selectedEnzyme.name}: </strong>
            {selectedEnzyme.role}
          </p>
        </div>
      </div>

      {/* Three-Layer Educational Depth */}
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

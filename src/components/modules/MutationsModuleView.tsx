import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { analyzeMutation, codingDnaToMrna, type MutationOperation } from '../../data/geneticCode';
import type { EducationLayer, ModuleDefinition } from '../../types/helix';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

interface MutationsModuleViewProps {
  module: ModuleDefinition;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

const REFERENCE_DNA = 'ATGGGATACACCTTCTAA'; // Met - Gly - Tyr - Thr - Phe - STOP

const QUICK_SCENARIOS: {
  label: string;
  op: MutationOperation;
  pos: number;
  base: 'A' | 'T' | 'G' | 'C';
}[] = [
  { label: 'Silent (Gly GGA→GGT)', op: 'substitution', pos: 5, base: 'T' },
  { label: 'Missense (Tyr→Cys)', op: 'substitution', pos: 7, base: 'G' },
  { label: 'Nonsense (Tyr→STOP)', op: 'substitution', pos: 8, base: 'A' },
  { label: 'Frameshift (+G)', op: 'insertion', pos: 4, base: 'G' },
  { label: 'Frameshift (Del pos 5)', op: 'deletion', pos: 4, base: 'A' },
];

export function MutationsModuleView({
  module,
  activeLayer,
  onChangeLayer,
}: MutationsModuleViewProps) {
  const [operation, setOperation] = useState<MutationOperation>('substitution');
  const [positionIndex, setPositionIndex] = useState<number>(7);
  const [newBase, setNewBase] = useState<'A' | 'T' | 'G' | 'C'>('G');

  const analysis = useMemo(
    () => analyzeMutation(REFERENCE_DNA, operation, positionIndex, newBase),
    [operation, positionIndex, newBase],
  );

  const refBases = REFERENCE_DNA.split('');
  const mutBases = analysis.mutatedCodingDna.split('');

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · LIVE SEQUENCE MUTATION COMPARATOR
            </span>
            <h2 className="mt-0.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
              Before-and-After Sequence & Translation Analysis
            </h2>
          </div>
          <span className="rounded-lg border border-[#C5AA78]/35 bg-[#112D25] px-2.5 py-1 font-lab-mono text-[10px] text-[#C5AA78]">
            {analysis.classification}
          </span>
        </div>

        {/* Preset Scenario Buttons */}
        <div className="mt-3 space-y-2">
          <div className="font-lab-mono text-[10px] tracking-[0.14em] text-[#A5B5AA] uppercase">
            Curated Educational Examples
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_SCENARIOS.map((sc) => {
              const active =
                operation === sc.op && positionIndex === sc.pos && newBase === sc.base;
              return (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => {
                    setOperation(sc.op);
                    setPositionIndex(sc.pos);
                    setNewBase(sc.base);
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#C5AA78]/60 bg-[#19382D] text-[#F0F2E9]'
                      : 'border-[#9BCBB0]/16 bg-[#0D211B] text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Operation Controls */}
        <div className="mt-4 grid gap-3 rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-3.5 sm:grid-cols-3">
          <div>
            <span className="mb-1.5 block font-lab-mono text-[10px] text-[#A5B5AA] uppercase">
              Mutation Class
            </span>
            <div className="grid grid-cols-3 gap-1">
              {(['substitution', 'insertion', 'deletion'] as const).map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setOperation(op)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] capitalize ${
                    operation === op
                      ? 'border-[#368363] bg-[#19382D] text-[#F0F2E9]'
                      : 'border-[#9BCBB0]/12 bg-[#081A16] text-[#A5B5AA]'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between font-lab-mono text-[10px] text-[#A5B5AA] uppercase">
              <span>Nucleotide Index</span>
              <span className="text-[#C5AA78]">Pos {positionIndex + 1}</span>
            </div>
            <input
              type="range"
              min={0}
              max={refBases.length - 1}
              value={positionIndex}
              onChange={(e) => setPositionIndex(Number(e.target.value))}
              aria-label="Nucleotide position index"
              className="w-full accent-[#368363]"
            />
          </div>

          <div>
            <span className="mb-1.5 block font-lab-mono text-[10px] text-[#A5B5AA] uppercase">
              {operation === 'deletion' ? 'Target Base Removed' : 'Incoming Base'}
            </span>
            <div className="grid grid-cols-4 gap-1">
              {(['A', 'T', 'G', 'C'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  disabled={operation === 'deletion'}
                  onClick={() => setNewBase(b)}
                  className={`rounded-lg border py-1.5 font-lab-mono text-xs font-semibold disabled:opacity-40 ${
                    newBase === b && operation !== 'deletion'
                      ? 'border-[#C5AA78] bg-[#19382D] text-[#C5AA78]'
                      : 'border-[#9BCBB0]/14 bg-[#081A16] text-[#F0F2E9]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Before & After Comparison Cards */}
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {/* Reference (Before) */}
          <div className="rounded-xl border border-[#9BCBB0]/14 bg-[#081A16]/85 p-3.5">
            <div className="mb-2 flex items-center justify-between font-lab-mono text-[10px] text-[#9BCBB0] uppercase">
              <span>Reference (Before) · Coding 5′→3′</span>
              <span>Wild-Type Baseline</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {refBases.map((base, idx) => (
                <button
                  key={`ref-${idx}`}
                  type="button"
                  onClick={() => setPositionIndex(idx)}
                  title={`Select position ${idx + 1}`}
                  className={`flex h-7 w-6 items-center justify-center rounded font-lab-mono text-xs font-semibold ${
                    idx === positionIndex
                      ? 'border border-[#C5AA78] bg-[#C5AA78]/20 text-[#C5AA78]'
                      : idx % 6 < 3
                        ? 'bg-[#112D25] text-[#F0F2E9]'
                        : 'bg-[#0D211B] text-[#9BCBB0]'
                  }`}
                >
                  {base}
                </button>
              ))}
            </div>
            <div className="mt-3 font-lab-mono text-[11px] text-[#A5B5AA]">
              mRNA: {codingDnaToMrna(REFERENCE_DNA)}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {analysis.originalProtein.map((aa, i) => (
                <span key={`orig-aa-${i}`} className="inline-flex items-center gap-1">
                  <span className="rounded-md border border-[#368363]/40 bg-[#112D25] px-2 py-0.5 font-lab-mono text-[11px] text-[#9BCBB0]">
                    {aa.aminoAcid3}
                  </span>
                  {i < analysis.originalProtein.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#A5B5AA]/50" />
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Mutated (After) */}
          <div className="rounded-xl border border-[#C5AA78]/30 bg-[#081A16]/85 p-3.5">
            <div className="mb-2 flex items-center justify-between font-lab-mono text-[10px] text-[#C5AA78] uppercase">
              <span>Variant (After) · Coding 5′→3′</span>
              <span>{analysis.mutatedCodingDna.length} nt</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {mutBases.map((base, idx) => {
                const changed =
                  operation !== 'substitution' ? idx >= positionIndex : idx === positionIndex && base !== refBases[idx];
                return (
                  <span
                    key={`mut-${idx}`}
                    className={`flex h-7 w-6 items-center justify-center rounded font-lab-mono text-xs font-semibold ${
                      changed
                        ? 'border border-[#C5AA78] bg-[#C5AA78]/25 text-[#F0F2E9]'
                        : idx % 6 < 3
                          ? 'bg-[#112D25] text-[#F0F2E9]'
                          : 'bg-[#0D211B] text-[#9BCBB0]'
                    }`}
                  >
                    {base}
                  </span>
                );
              })}
            </div>
            <div className="mt-3 font-lab-mono text-[11px] text-[#A5B5AA]">
              mRNA: {codingDnaToMrna(analysis.mutatedCodingDna)}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {analysis.mutatedProtein.map((aa, i) => {
                const origAa = analysis.originalProtein[i];
                const altered = !origAa || origAa.aminoAcid3 !== aa.aminoAcid3;
                return (
                  <span key={`mut-aa-${i}`} className="inline-flex items-center gap-1">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-lab-mono text-[11px] ${
                        altered
                          ? 'border-[#C5AA78]/70 bg-[#C5AA78]/20 text-[#F0F2E9]'
                          : 'border-[#368363]/40 bg-[#112D25] text-[#9BCBB0]'
                      }`}
                    >
                      {aa.aminoAcid3}
                    </span>
                    {i < analysis.mutatedProtein.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-[#A5B5AA]/50" />
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Biological Interpretation */}
        <div className="mt-4 rounded-xl border border-[#9BCBB0]/14 bg-[#112D25]/65 p-3.5 text-xs">
          <div className="font-semibold text-[#C5AA78]">
            {analysis.classification}
          </div>
          <p className="mt-1 leading-relaxed text-[#A5B5AA]">
            {analysis.biologicalContext}
          </p>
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

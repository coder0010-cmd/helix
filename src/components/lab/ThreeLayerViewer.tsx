import { AlertCircle, BookOpen, ExternalLink, FlaskConical, Layers } from 'lucide-react';
import type { EducationLayer, ThreeLayerContent } from '../../types/helix';

interface ThreeLayerViewerProps {
  content: ThreeLayerContent;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
  compact?: boolean;
}

const LAYER_META: { id: EducationLayer; label: string; tag: string }[] = [
  { id: 'foundation', label: 'Foundation', tag: 'L1' },
  { id: 'advanced', label: 'Advanced', tag: 'L2' },
  { id: 'research', label: 'Research', tag: 'L3' },
];

export function ThreeLayerViewer({
  content,
  activeLayer,
  onChangeLayer,
  compact = false,
}: ThreeLayerViewerProps) {
  return (
    <div className="space-y-4">
      {/* Three-Layer Selector */}
      <div
        role="tablist"
        aria-label="Educational depth level"
        className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#9BCBB0]/14 bg-[#081A16] p-1"
      >
        {LAYER_META.map((item) => {
          const active = activeLayer === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeLayer(item.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? item.id === 'research'
                    ? 'bg-[#19382D] text-[#C5AA78] border border-[#C5AA78]/35'
                    : 'bg-[#19382D] text-[#F0F2E9] border border-[#368363]/50'
                  : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
              }`}
            >
              <span className="font-lab-mono text-[10px] opacity-80">{item.tag}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Layer 1: Foundation */}
      {activeLayer === 'foundation' && (
        <div className="space-y-3.5">
          <div>
            <h4 className="font-lab-display text-sm font-semibold text-[#F0F2E9] sm:text-base">
              {content.foundation.headline}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA] sm:text-[13px]">
              {content.foundation.summary}
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/70 p-3">
            <div className="font-lab-mono text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
              Core Principles
            </div>
            <ul className="space-y-1.5">
              {content.foundation.principles.map((p) => (
                <li key={p} className="flex items-start gap-2 text-xs leading-relaxed text-[#F0F2E9]/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#368363]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {!compact && content.foundation.keyTerms.length > 0 && (
            <div className="space-y-2">
              <div className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                Essential Terminology
              </div>
              <div className="space-y-2">
                {content.foundation.keyTerms.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-lg border border-[#9BCBB0]/12 bg-[#112D25]/60 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-[#F0F2E9]">{item.term}: </span>
                    <span className="text-[#A5B5AA]">{item.definition}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Layer 2: Advanced */}
      {activeLayer === 'advanced' && (
        <div className="space-y-3.5">
          <div>
            <h4 className="font-lab-display text-sm font-semibold text-[#F0F2E9] sm:text-base">
              {content.advanced.headline}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA] sm:text-[13px]">
              {content.advanced.summary}
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/70 p-3">
            <div className="flex items-center gap-1.5 font-lab-mono text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
              <Layers className="h-3 w-3" />
              <span>Mechanistic Sequence</span>
            </div>
            <ol className="space-y-1.5">
              {content.advanced.mechanismSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2 text-xs leading-relaxed text-[#F0F2E9]/90">
                  <span className="font-lab-mono text-[10px] text-[#C5AA78]">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-1.5 rounded-xl border border-[#368363]/25 bg-[#112D25]/60 p-3 text-xs">
            <div className="font-lab-mono text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
              Molecular Interactions
            </div>
            {content.advanced.molecularInteractions.map((inter) => (
              <p key={inter} className="leading-relaxed text-[#A5B5AA]">
                {inter}
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/60 p-3 text-xs">
            <span className="font-semibold text-[#C5AA78]">Biological Significance: </span>
            <span className="leading-relaxed text-[#A5B5AA]">
              {content.advanced.biologicalSignificance}
            </span>
          </div>
        </div>
      )}

      {/* Layer 3: Research */}
      {activeLayer === 'research' && (
        <div className="space-y-3.5">
          <div>
            <h4 className="font-lab-display text-sm font-semibold text-[#C5AA78] sm:text-base">
              {content.research.headline}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA] sm:text-[13px]">
              {content.research.summary}
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/70 p-3">
            <div className="flex items-center gap-1.5 font-lab-mono text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
              <FlaskConical className="h-3 w-3" />
              <span>Experimental Evidence</span>
            </div>
            <ul className="space-y-1.5">
              {content.research.experimentalEvidence.map((ev) => (
                <li key={ev} className="flex items-start gap-2 text-xs leading-relaxed text-[#F0F2E9]/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5AA78]" />
                  <span>{ev}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#9BCBB0]/12 bg-[#112D25]/55 p-3 text-xs leading-relaxed text-[#A5B5AA]">
            <span className="font-semibold text-[#F0F2E9]">Molecular Context: </span>
            {content.research.molecularContext}
          </div>

          <div className="space-y-1.5 rounded-xl border border-[#C5AA78]/25 bg-[#081A16]/80 p-3 text-xs">
            <div className="flex items-center gap-1.5 font-lab-mono text-[10px] tracking-[0.12em] text-[#C5AA78] uppercase">
              <AlertCircle className="h-3 w-3" />
              <span>Known Uncertainties & Model Limits</span>
            </div>
            {content.research.limitationsAndUncertainties.map((lim) => (
              <p key={lim} className="leading-relaxed text-[#A5B5AA]">
                {lim}
              </p>
            ))}
          </div>

          {content.research.citations.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-lab-mono text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
                <BookOpen className="h-3 w-3" />
                <span>Verified Literature & Resources</span>
              </div>
              <div className="space-y-1.5">
                {content.research.citations.map((cit) => (
                  <div
                    key={cit.id}
                    className="rounded-lg border border-[#9BCBB0]/14 bg-[#081A16]/75 p-2.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-[#F0F2E9]">
                        {cit.title}
                      </span>
                      {cit.url && (
                        <a
                          href={cit.url}
                          target="_blank"
                          rel="noreferrer"
                          className="shrink-0 text-[#C5AA78] hover:underline"
                          aria-label={`Open reference ${cit.title}`}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    <div className="mt-0.5 font-lab-mono text-[10px] text-[#9BCBB0]">
                      {cit.source}
                      {cit.year ? ` (${cit.year})` : ''}
                    </div>
                    <p className="mt-1 text-[11px] text-[#A5B5AA]">{cit.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

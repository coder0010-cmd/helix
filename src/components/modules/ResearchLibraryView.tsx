import { AlertTriangle, BookOpen, ExternalLink, FlaskConical, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AUTHORITY_SOURCES,
  GLOSSARY_ENTRIES,
  LANDMARK_DISCOVERIES,
  SIMULATION_SCOPE_LIMITATIONS,
} from '../../data';
import type { ModuleId } from '../../types/helix';

interface ResearchLibraryViewProps {
  onOpenModule: (id: ModuleId) => void;
}

type LibraryTab = 'glossary' | 'discoveries' | 'references' | 'limitations';

export function ResearchLibraryView({ onOpenModule }: ResearchLibraryViewProps) {
  const [activeTab, setActiveTab] = useState<LibraryTab>('glossary');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = [
    'All',
    'Structure',
    'Replication',
    'Gene Expression',
    'Chromatin & Epigenetics',
    'Variation',
  ];

  const filteredGlossary = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((item) => {
      const catOk = categoryFilter === 'All' || item.category === categoryFilter;
      const textOk =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [searchTerm, categoryFilter]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 border-b border-[#9BCBB0]/12 pb-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              MOD-09 · SCIENTIFIC KNOWLEDGE ARCHIVE
            </span>
            <h2 className="mt-0.5 font-lab-display text-xl font-semibold text-[#F0F2E9]">
              Research Library, Discoveries & Scope
            </h2>
          </div>

          <div className="flex flex-wrap gap-1 rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B] p-1">
            {(
              [
                ['glossary', 'Glossary'],
                ['discoveries', 'Discoveries'],
                ['references', 'References'],
                ['limitations', 'Scope & Limits'],
              ] as const
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tabId
                    ? 'bg-[#19382D] text-[#F0F2E9]'
                    : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Glossary */}
        {activeTab === 'glossary' && (
          <div className="mt-4 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] ${
                      categoryFilter === cat
                        ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                        : 'border-[#9BCBB0]/14 bg-[#0D211B] text-[#A5B5AA]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#A5B5AA]" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search terminology..."
                  aria-label="Search glossary terms"
                  className="w-full rounded-xl border border-[#9BCBB0]/18 bg-[#0D211B] py-1.5 pr-3 pl-8 text-xs text-[#F0F2E9] placeholder-[#A5B5AA]/55 focus:border-[#C5AA78] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {filteredGlossary.map((entry) => (
                <div
                  key={entry.term}
                  className="flex flex-col justify-between rounded-xl border border-[#9BCBB0]/12 bg-[#0D211B]/80 p-3.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-lab-display text-sm font-semibold text-[#F0F2E9]">
                        {entry.term}
                      </h3>
                      <span className="font-lab-mono text-[10px] text-[#C5AA78]">
                        {entry.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA]">
                      {entry.definition}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModule(entry.relatedModule)}
                    className="mt-3 self-start font-lab-mono text-[10px] text-[#9BCBB0] hover:text-[#C5AA78] hover:underline"
                  >
                    Open Related Module →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Landmark Discoveries */}
        {activeTab === 'discoveries' && (
          <div className="mt-4 space-y-3">
            {LANDMARK_DISCOVERIES.map((disc) => (
              <article
                key={disc.id}
                className="rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-lab-mono text-xs font-semibold text-[#C5AA78]">
                    {disc.year} · {disc.publication}
                  </span>
                  <span className="font-lab-mono text-[11px] text-[#9BCBB0]">
                    {disc.investigators}
                  </span>
                </div>
                <h3 className="mt-1.5 font-lab-display text-base font-semibold text-[#F0F2E9]">
                  {disc.title}
                </h3>
                <div className="mt-3 grid gap-3 text-xs md:grid-cols-3">
                  <div className="rounded-lg border border-[#9BCBB0]/10 bg-[#081A16]/70 p-2.5">
                    <div className="font-lab-mono text-[10px] text-[#9BCBB0] uppercase">
                      Experimental Method
                    </div>
                    <p className="mt-1 leading-relaxed text-[#A5B5AA]">
                      {disc.experimentalMethod}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#9BCBB0]/10 bg-[#081A16]/70 p-2.5">
                    <div className="font-lab-mono text-[10px] text-[#368363] uppercase">
                      Scientific Significance
                    </div>
                    <p className="mt-1 leading-relaxed text-[#A5B5AA]">
                      {disc.scientificSignificance}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#C5AA78]/20 bg-[#081A16]/70 p-2.5">
                    <div className="font-lab-mono text-[10px] text-[#C5AA78] uppercase">
                      Scope & Limitations
                    </div>
                    <p className="mt-1 leading-relaxed text-[#A5B5AA]">
                      {disc.limitationsNote}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tab 3: Authoritative References */}
        {activeTab === 'references' && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#9BCBB0]">
              <BookOpen className="h-4 w-4 text-[#C5AA78]" />
              <span>
                Curated authoritative biological reference portals (NCBI, NIH/NHGRI, Nature Education, RCSB PDB).
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {AUTHORITY_SOURCES.map((src) => (
                <a
                  key={src.id}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4 transition-colors hover:border-[#C5AA78]/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-lab-mono text-[10px] text-[#C5AA78] uppercase">
                        {src.organization}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#9BCBB0] group-hover:text-[#C5AA78]" />
                    </div>
                    <h3 className="mt-1 font-lab-display text-sm font-semibold text-[#F0F2E9]">
                      {src.resourceTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA]">
                      {src.scope}
                    </p>
                  </div>
                  <span className="mt-3 font-lab-mono text-[10px] text-[#9BCBB0]">
                    {src.url}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Scope & Scientific Limitations */}
        {activeTab === 'limitations' && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#C5AA78]/30 bg-[#C5AA78]/8 p-3.5 text-xs text-[#F0F2E9]">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#C5AA78]" />
              <span>
                HELIX strictly separates interactive structural education from wet-lab biochemistry and real-time physical molecular dynamics.
              </span>
            </div>
            <ul className="space-y-2.5">
              {SIMULATION_SCOPE_LIMITATIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#9BCBB0]/12 bg-[#0D211B]/80 p-3.5 text-xs leading-relaxed text-[#A5B5AA]"
                >
                  <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-[#368363]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

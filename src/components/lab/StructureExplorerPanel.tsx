import { ChevronRight, Dna, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MOLECULAR_COMPONENTS } from '../../data';
import type { MolecularComponentId, MolecularGroup } from '../../types/helix';

interface StructureExplorerPanelProps {
  selectedComponent: MolecularComponentId;
  onSelectComponent: (id: MolecularComponentId) => void;
}

const GROUPS: MolecularGroup[] = [
  'Helical Framework',
  'Backbone Units',
  'Purine Bases',
  'Pyrimidine Bases',
  'Interactions & Topology',
];

export function StructureExplorerPanel({
  selectedComponent,
  onSelectComponent,
}: StructureExplorerPanelProps) {
  const [filterText, setFilterText] = useState('');

  const filteredByGroup = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return GROUPS.map((group) => ({
      group,
      items: MOLECULAR_COMPONENTS.filter(
        (comp) =>
          comp.group === group &&
          (!q ||
            [comp.name, comp.shortCode, comp.chemicalFormula, comp.classification]
              .join(' ')
              .toLowerCase()
              .includes(q)),
      ),
    })).filter((g) => g.items.length > 0);
  }, [filterText]);

  return (
    <aside
      aria-label="Molecular Structure Explorer"
      className="hlx-panel flex h-full flex-col rounded-2xl p-3.5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
        <div className="flex items-center gap-2">
          <Dna className="h-4 w-4 text-[#C5AA78]" />
          <h2 className="font-lab-display text-xs font-semibold tracking-[0.08em] text-[#F0F2E9] uppercase">
            Structure Explorer
          </h2>
        </div>
        <span className="font-lab-mono text-[10px] text-[#9BCBB0]">13 UNITS</span>
      </div>

      {/* Strand Polarity Indicator */}
      <div className="mt-3 rounded-xl border border-[#368363]/35 bg-[#081A16]/80 px-3 py-2 font-lab-mono text-[10px]">
        <div className="flex items-center justify-between text-[#9BCBB0]">
          <span>STRAND A</span>
          <span>5′ ───→ 3′</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-[#C5AA78]">
          <span>STRAND B</span>
          <span>3′ ←─── 5′</span>
        </div>
      </div>

      {/* Search Filter */}
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#A5B5AA]" />
        <input
          type="search"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Filter molecular units..."
          aria-label="Filter molecular structure hierarchy"
          className="w-full rounded-xl border border-[#9BCBB0]/16 bg-[#081A16] py-1.5 pr-2.5 pl-8 text-xs text-[#F0F2E9] placeholder-[#A5B5AA]/55 focus:border-[#C5AA78] focus:outline-none"
        />
      </div>

      {/* Hierarchy Tree */}
      <div className="mt-3 flex-1 space-y-4 overflow-y-auto pr-1">
        {filteredByGroup.map(({ group, items }) => (
          <div key={group} className="space-y-1.5">
            <div className="px-1 font-lab-mono text-[10px] tracking-[0.14em] text-[#A5B5AA] uppercase">
              {group}
            </div>
            <ul className="space-y-1">
              {items.map((comp) => {
                const isSelected = selectedComponent === comp.id;
                return (
                  <li key={comp.id}>
                    <button
                      type="button"
                      onClick={() => onSelectComponent(comp.id)}
                      className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors ${
                        isSelected
                          ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                          : 'border-transparent bg-[#112D25]/45 text-[#A5B5AA] hover:border-[#9BCBB0]/20 hover:bg-[#112D25] hover:text-[#F0F2E9]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-[#F0F2E9]">
                          {comp.name}
                        </div>
                        <div className="truncate font-lab-mono text-[10px] text-[#9BCBB0]/85">
                          {comp.shortCode}
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isSelected
                            ? 'translate-x-0.5 text-[#C5AA78]'
                            : 'opacity-45 group-hover:opacity-100'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}

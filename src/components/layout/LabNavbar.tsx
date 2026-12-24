import { Dna, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { HELIX_MODULES } from '../../data';
import type { EducationLayer, ModuleId } from '../../types/helix';

interface LabNavbarProps {
  activeModuleId: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

export function LabNavbar({
  activeModuleId,
  onSelectModule,
  activeLayer,
  onChangeLayer,
}: LabNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectAndClose = (id: ModuleId) => {
    onSelectModule(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#9BCBB0]/14 bg-[#081A16]/92 backdrop-blur-lg">
      <div className="mx-auto max-w-[1640px] px-3 py-2.5 sm:px-5">
        {/* Top Row: Brand Identity + Global Depth Switcher + Mobile Trigger */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => selectAndClose('overview')}
            className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5AA78]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C5AA78]/40 bg-[#112D25]">
              <Dna className="h-4 w-4 text-[#9BCBB0]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-lab-display text-base font-bold tracking-[0.18em] text-[#F0F2E9] uppercase">
                  HELIX
                </span>
                <span className="hidden rounded border border-[#368363]/45 bg-[#112D25] px-1.5 py-0.5 font-lab-mono text-[9px] text-[#9BCBB0] sm:inline-block">
                  MOLECULAR LAB
                </span>
              </div>
              <p className="hidden text-[11px] text-[#A5B5AA] sm:block">
                Advanced Molecular Intelligence Laboratory · Built by{' '}
                <span className="text-[#F0F2E9]">Abhishek</span> · Idea by{' '}
                <span className="text-[#C5AA78]">Ved</span>
              </p>
            </div>
          </button>

          {/* Right Controls: Global Three-Layer Switcher */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 rounded-xl border border-[#9BCBB0]/16 bg-[#0D211B] p-1 md:flex">
              <span className="px-2 font-lab-mono text-[10px] text-[#A5B5AA] uppercase">
                Depth:
              </span>
              {(
                [
                  ['foundation', 'L1 Foundation'],
                  ['advanced', 'L2 Advanced'],
                  ['research', 'L3 Research'],
                ] as const
              ).map(([layerId, label]) => (
                <button
                  key={layerId}
                  type="button"
                  onClick={() => onChangeLayer(layerId)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    activeLayer === layerId
                      ? layerId === 'research'
                        ? 'bg-[#19382D] text-[#C5AA78]'
                        : 'bg-[#19382D] text-[#F0F2E9]'
                      : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close modules menu' : 'Open modules menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#9BCBB0]/20 bg-[#112D25] px-3 py-2 text-xs text-[#F0F2E9] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>Modules</span>
            </button>
          </div>
        </div>

        {/* Desktop 10-Module Navigation Strip */}
        <nav
          aria-label="Laboratory Modules"
          className="mt-2 hidden flex-wrap gap-1 lg:flex"
        >
          {HELIX_MODULES.map((mod) => {
            const active = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => selectAndClose(mod.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                  active
                    ? 'border-[#C5AA78]/50 bg-[#19382D] text-[#F0F2E9]'
                    : 'border-transparent bg-[#0D211B]/70 text-[#A5B5AA] hover:border-[#9BCBB0]/20 hover:text-[#F0F2E9]'
                }`}
              >
                <span className="mr-1 font-lab-mono text-[10px] text-[#C5AA78]/85">
                  {mod.code.replace('MOD-', '').replace('LAB-', '')}
                </span>
                <span>{mod.navLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Responsive Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="mt-3 space-y-3 border-t border-[#9BCBB0]/12 pt-3 lg:hidden">
            {/* Mobile Depth Selector */}
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#9BCBB0]/16 bg-[#0D211B] p-1 md:hidden">
              {(
                [
                  ['foundation', 'L1 Foundation'],
                  ['advanced', 'L2 Advanced'],
                  ['research', 'L3 Research'],
                ] as const
              ).map(([layerId, label]) => (
                <button
                  key={layerId}
                  type="button"
                  onClick={() => onChangeLayer(layerId)}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-medium ${
                    activeLayer === layerId
                      ? 'bg-[#19382D] text-[#F0F2E9]'
                      : 'text-[#A5B5AA]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <nav aria-label="Mobile Modules" className="grid gap-1.5 sm:grid-cols-2">
              {HELIX_MODULES.map((mod) => {
                const active = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => selectAndClose(mod.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs ${
                      active
                        ? 'border-[#C5AA78]/50 bg-[#19382D] text-[#F0F2E9]'
                        : 'border-[#9BCBB0]/12 bg-[#0D211B] text-[#A5B5AA]'
                    }`}
                  >
                    <span className="font-medium">{mod.navLabel}</span>
                    <span className="font-lab-mono text-[10px] text-[#C5AA78]">
                      {mod.code}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

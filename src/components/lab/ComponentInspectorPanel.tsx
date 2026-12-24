import { Atom, BookOpenCheck, Link2 } from 'lucide-react';
import { useState } from 'react';
import { getComponentById } from '../../data';
import type {
  EducationLayer,
  ModuleDefinition,
  MolecularComponentId,
} from '../../types/helix';
import { ThreeLayerViewer } from './ThreeLayerViewer';

interface ComponentInspectorPanelProps {
  selectedComponentId: MolecularComponentId;
  onSelectComponent: (id: MolecularComponentId) => void;
  activeModule: ModuleDefinition;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

export function ComponentInspectorPanel({
  selectedComponentId,
  onSelectComponent,
  activeModule,
  activeLayer,
  onChangeLayer,
}: ComponentInspectorPanelProps) {
  const [inspectScope, setInspectScope] = useState<'component' | 'module'>('component');
  const component = getComponentById(selectedComponentId);

  return (
    <aside
      aria-label="Molecular Inspector Panel"
      className="hlx-panel flex h-full flex-col rounded-2xl p-3.5"
    >
      {/* Top Scope Toggle: Selected Molecular Component vs Active Module Depth */}
      <div className="flex items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
        <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[#9BCBB0]/14 bg-[#081A16] p-1">
          <button
            type="button"
            onClick={() => setInspectScope('component')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
              inspectScope === 'component'
                ? 'bg-[#19382D] text-[#F0F2E9]'
                : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
            }`}
          >
            <Atom className="h-3.5 w-3.5 text-[#C5AA78]" />
            <span>Selected Unit</span>
          </button>
          <button
            type="button"
            onClick={() => setInspectScope('module')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
              inspectScope === 'module'
                ? 'bg-[#19382D] text-[#F0F2E9]'
                : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
            }`}
          >
            <BookOpenCheck className="h-3.5 w-3.5 text-[#9BCBB0]" />
            <span>Module Guide</span>
          </button>
        </div>
      </div>

      {/* Scrollable Inspector Body */}
      <div className="mt-3.5 flex-1 space-y-4 overflow-y-auto pr-1">
        {inspectScope === 'component' ? (
          <>
            {/* Component Header */}
            <div className="rounded-xl border border-[#9BCBB0]/16 bg-[#112D25]/70 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  {component.group}
                </span>
                <span className="rounded-md border border-[#9BCBB0]/20 bg-[#081A16] px-2 py-0.5 font-lab-mono text-[10px] text-[#9BCBB0]">
                  {component.shortCode}
                </span>
              </div>
              <h3 className="mt-1.5 font-lab-display text-lg font-semibold text-[#F0F2E9]">
                {component.name}
              </h3>
              <p className="mt-0.5 font-lab-mono text-[11px] text-[#9BCBB0]">
                {component.chemicalFormula}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A5B5AA]">
                {component.summary}
              </p>
            </div>

            {/* Molecular Properties */}
            <div className="rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/75 p-3">
              <div className="mb-2 font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                Molecular Properties
              </div>
              <dl className="space-y-1.5">
                {component.properties.map((prop) => (
                  <div
                    key={prop.label}
                    className="flex items-baseline justify-between gap-2 border-b border-[#9BCBB0]/8 pb-1.5 text-[11px] last:border-0 last:pb-0"
                  >
                    <dt className="text-[#A5B5AA]">{prop.label}</dt>
                    <dd className="text-right font-medium text-[#F0F2E9]">
                      {prop.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Three-Layer Depth Content for Selected Molecule */}
            <ThreeLayerViewer
              content={component.layers}
              activeLayer={activeLayer}
              onChangeLayer={onChangeLayer}
            />

            {/* Related Molecular Concepts */}
            <div className="space-y-2 border-t border-[#9BCBB0]/12 pt-3">
              <div className="flex items-center gap-1.5 font-lab-mono text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
                <Link2 className="h-3 w-3" />
                <span>Related Components</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {component.relatedIds.map((relId) => {
                  const rel = getComponentById(relId);
                  return (
                    <button
                      key={relId}
                      type="button"
                      onClick={() => onSelectComponent(relId)}
                      className="rounded-lg border border-[#9BCBB0]/18 bg-[#112D25]/65 px-2.5 py-1 text-[11px] text-[#9BCBB0] transition-colors hover:border-[#C5AA78]/50 hover:text-[#F0F2E9]"
                    >
                      {rel.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Representation Note */}
            <div className="rounded-xl border border-[#C5AA78]/20 bg-[#081A16]/85 p-3 text-[11px] leading-relaxed text-[#A5B5AA]">
              <strong className="text-[#C5AA78]">Representation: </strong>
              {component.representationNote}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#9BCBB0]/16 bg-[#112D25]/70 p-3.5">
              <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                {activeModule.code}
              </span>
              <h3 className="mt-1 font-lab-display text-lg font-semibold text-[#F0F2E9]">
                {activeModule.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA]">
                {activeModule.subtitle}
              </p>
            </div>

            <ThreeLayerViewer
              content={activeModule.layers}
              activeLayer={activeLayer}
              onChangeLayer={onChangeLayer}
            />
          </div>
        )}
      </div>
    </aside>
  );
}

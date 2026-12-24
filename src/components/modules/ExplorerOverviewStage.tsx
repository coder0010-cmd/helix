import { lazy, Suspense, useState } from 'react';
import type {
  EducationLayer,
  ModuleDefinition,
  MolecularComponentId,
  VisualizationMode,
} from '../../types/helix';
import { LabErrorBoundary } from '../lab/LabErrorBoundary';
import { Molecule2DDiagrams } from '../lab/Molecule2DDiagrams';
import { ThreeLayerViewer } from '../lab/ThreeLayerViewer';

const HelixViewport3D = lazy(() =>
  import('../lab/HelixViewport3D').then((m) => ({ default: m.HelixViewport3D })),
);

interface ExplorerOverviewStageProps {
  module: ModuleDefinition;
  selectedComponent: MolecularComponentId;
  onSelectComponent: (id: MolecularComponentId) => void;
  visualizationMode: VisualizationMode;
  onChangeMode: (mode: VisualizationMode) => void;
  isPlaying: boolean;
  playbackSpeed: number;
  activeStepIndex: number;
  resetToken: number;
  activeLayer: EducationLayer;
  onChangeLayer: (layer: EducationLayer) => void;
}

export function ExplorerOverviewStage({
  module,
  selectedComponent,
  onSelectComponent,
  visualizationMode,
  onChangeMode,
  isPlaying,
  playbackSpeed,
  activeStepIndex,
  resetToken,
  activeLayer,
  onChangeLayer,
}: ExplorerOverviewStageProps) {
  const [showModuleDepthDrawer, setShowModuleDepthDrawer] = useState(
    module.id !== 'overview',
  );

  return (
    <div className="space-y-4">
      {/* Lazy-loaded 3D Interactive DNA Viewport */}
      <LabErrorBoundary fallbackTitle="The 3D DNA viewport encountered a rendering issue.">
        <Suspense
          fallback={
            <div className="flex min-h-[380px] items-center justify-center rounded-2xl border border-[#9BCBB0]/16 bg-[#071512] p-6 text-xs text-[#A5B5AA]">
              Initializing 3D B-DNA Molecular Geometry...
            </div>
          }
        >
          <HelixViewport3D
            selectedComponent={selectedComponent}
            onSelectComponent={onSelectComponent}
            visualizationMode={visualizationMode}
            onChangeMode={onChangeMode}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            activeStepIndex={activeStepIndex}
            resetToken={resetToken}
          />
        </Suspense>
      </LabErrorBoundary>

      {/* Module 02: Chemical Ring & Nucleotide Schematic */}
      {module.id === 'explorer' && (
        <Molecule2DDiagrams componentId={selectedComponent} />
      )}

      {/* Module-Level 3-Layer Depth Accordion */}
      <div className="rounded-2xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-lab-mono text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
              {module.code} · CURRICULUM BRIEF
            </span>
            <h2 className="mt-0.5 font-lab-display text-base font-semibold text-[#F0F2E9] sm:text-lg">
              {module.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowModuleDepthDrawer((s) => !s)}
            className="rounded-lg border border-[#9BCBB0]/20 bg-[#112D25] px-3 py-1.5 text-xs text-[#9BCBB0] hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
          >
            {showModuleDepthDrawer ? 'Hide Module Notes' : 'Show Module Notes'}
          </button>
        </div>

        {showModuleDepthDrawer && (
          <div className="mt-4 border-t border-[#9BCBB0]/12 pt-4">
            <ThreeLayerViewer
              content={module.layers}
              activeLayer={activeLayer}
              onChangeLayer={onChangeLayer}
            />
          </div>
        )}
      </div>
    </div>
  );
}

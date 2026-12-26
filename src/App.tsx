import { useEffect, useState } from 'react';
import { ComponentInspectorPanel } from './components/lab/ComponentInspectorPanel';
import { LabErrorBoundary } from './components/lab/LabErrorBoundary';
import { SimulationTimelineBar } from './components/lab/SimulationTimelineBar';
import { StructureExplorerPanel } from './components/lab/StructureExplorerPanel';
import { LabNavbar } from './components/layout/LabNavbar';
import { ChromosomeModuleView } from './components/modules/ChromosomeModuleView';
import { EpigeneticsModuleView } from './components/modules/EpigeneticsModuleView';
import { ExplorerOverviewStage } from './components/modules/ExplorerOverviewStage';
import { MutationsModuleView } from './components/modules/MutationsModuleView';
import { ReplicationModuleView } from './components/modules/ReplicationModuleView';
import { ResearchLibraryView } from './components/modules/ResearchLibraryView';
import { TranscriptionModuleView } from './components/modules/TranscriptionModuleView';
import { TranslationModuleView } from './components/modules/TranslationModuleView';
import { getModuleById } from './data';
import { AxiomCopilot } from './components/AxiomCopilot';
import { HELIX_AXIOM_KNOWLEDGE } from './data/axiomConfig';
import type {
  EducationLayer,
  ModuleId,
  MolecularComponentId,
  VisualizationMode,
} from './types/helix';

export function App() {
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('overview');
  const [selectedComponent, setSelectedComponent] =
    useState<MolecularComponentId>('double-helix');
  const [activeLayer, setActiveLayer] = useState<EducationLayer>('foundation');
  const [visualizationMode, setVisualizationMode] =
    useState<VisualizationMode>('structural');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [resetToken, setResetToken] = useState(0);
  const [mobilePane, setMobilePane] = useState<'center' | 'explorer' | 'inspector'>(
    'center',
  );

  const activeModule = getModuleById(activeModuleId);
  const steps = activeModule.simulationSteps;

  const handleSelectModule = (id: ModuleId) => {
    const nextMod = getModuleById(id);
    setActiveModuleId(id);
    setSelectedComponent(nextMod.defaultComponentId);
    setActiveStepIndex(0);
    setIsPlaying(false);
    setMobilePane('center');
  };

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    const step = steps[idx];
    if (step) {
      setSelectedComponent(step.focusComponentId);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStepIndex(0);
    setSelectedComponent(activeModule.defaultComponentId);
    setResetToken((n) => n + 1);
  };

  // Auto-advance step timeline when Playing on process modules
  useEffect(() => {
    if (!isPlaying || steps.length === 0 || activeModule.usesThreeViewport) {
      return;
    }

    const intervalMs = Math.round(2800 / playbackSpeed);
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const next = (prev + 1) % steps.length;
        const step = steps[next];
        if (step) setSelectedComponent(step.focusComponentId);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, playbackSpeed, steps, activeModule.usesThreeViewport]);

  // Update document title cleanly per module
  useEffect(() => {
    document.title = `${activeModule.navLabel} · HELIX Molecular Lab`;
  }, [activeModule.navLabel]);

  const renderCenterModule = () => {
    switch (activeModuleId) {
      case 'overview':
      case 'architecture':
      case 'explorer':
        return (
          <ExplorerOverviewStage
            module={activeModule}
            selectedComponent={selectedComponent}
            onSelectComponent={setSelectedComponent}
            visualizationMode={visualizationMode}
            onChangeMode={setVisualizationMode}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            activeStepIndex={activeStepIndex}
            resetToken={resetToken}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'replication':
        return (
          <ReplicationModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'transcription':
        return (
          <TranscriptionModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'translation':
        return (
          <TranslationModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'chromosomes':
        return (
          <ChromosomeModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'mutations':
        return (
          <MutationsModuleView
            module={activeModule}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'epigenetics':
        return (
          <EpigeneticsModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'library':
        return <ResearchLibraryView onOpenModule={handleSelectModule} />;
    }
  };

  return (
    <div className="hlx-lab-ambient flex min-h-screen flex-col bg-[#081A16] text-[#F0F2E9] overflow-x-hidden">
      <LabNavbar
        activeModuleId={activeModuleId}
        onSelectModule={handleSelectModule}
        activeLayer={activeLayer}
        onChangeLayer={setActiveLayer}
      />

      {/* Mobile / Tablet Pane Switcher */}
      <div className="mx-auto mt-2.5 w-full max-w-[1640px] px-3 sm:px-5 lg:hidden">
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#9BCBB0]/16 bg-[#0D211B] p-1">
          {(
            [
              ['center', 'Lab Viewport'],
              ['explorer', 'Structure Tree'],
              ['inspector', 'Inspector'],
            ] as const
          ).map(([paneId, label]) => (
            <button
              key={paneId}
              type="button"
              onClick={() => setMobilePane(paneId)}
              className={`rounded-lg px-2 py-2 text-xs font-medium ${
                mobilePane === paneId
                  ? 'bg-[#19382D] text-[#F0F2E9]'
                  : 'text-[#A5B5AA]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Laboratory 3-Column Workbench */}
      <main className="mx-auto flex w-full max-w-[1640px] min-w-0 flex-1 flex-col gap-3 px-3 py-3 sm:px-5">
        <div className="grid flex-1 gap-3 lg:grid-cols-12">
          {/* Left Panel: Structure Explorer */}
          <div
            className={`min-w-0 lg:col-span-3 xl:col-span-2 ${
              mobilePane === 'explorer' ? 'block' : 'hidden lg:block'
            } lg:max-h-[calc(100vh-235px)]`}
          >
            <StructureExplorerPanel
              selectedComponent={selectedComponent}
              onSelectComponent={(id) => {
                setSelectedComponent(id);
                setMobilePane('inspector');
              }}
            />
          </div>

          {/* Center Viewport: 3D Helix or Active Module Simulation */}
          <div
            className={`min-w-0 lg:col-span-6 xl:col-span-7 ${
              mobilePane === 'center' ? 'block' : 'hidden lg:block'
            }`}
          >
            <LabErrorBoundary key={activeModuleId}>
              {renderCenterModule()}
            </LabErrorBoundary>
          </div>

          {/* Right Panel: Selected Component Inspector & 3-Layer Depth */}
          <div
            className={`min-w-0 lg:col-span-3 xl:col-span-3 ${
              mobilePane === 'inspector' ? 'block' : 'hidden lg:block'
            } lg:max-h-[calc(100vh-235px)]`}
          >
            <ComponentInspectorPanel
              selectedComponentId={selectedComponent}
              onSelectComponent={setSelectedComponent}
              activeModule={activeModule}
              activeLayer={activeLayer}
              onChangeLayer={setActiveLayer}
            />
          </div>
        </div>

        {/* Bottom Panel: Simulation Timeline */}
        <SimulationTimelineBar
          steps={steps}
          activeStepIndex={activeStepIndex}
          onSelectStep={handleSelectStep}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onReset={handleReset}
          playbackSpeed={playbackSpeed}
          onChangeSpeed={setPlaybackSpeed}
          modeLabel={
            activeModule.usesThreeViewport
              ? '3D HELIX ROTATION & PITCH INSPECTION'
              : `${activeModule.code} INTERACTIVE MODULE`
          }
        />

        {/* Standalone Attribution Bar */}
        <footer className="flex flex-col items-center justify-between gap-1.5 border-t border-[#9BCBB0]/10 pt-2 pb-1 text-[11px] text-[#A5B5AA] sm:flex-row">
          <span>
            HELIX — Advanced Molecular Intelligence Lab
          </span>
          <span>
            Created & Engineered by{' '}
            <strong className="font-medium text-[#F0F2E9]">Abhishek</strong>
            {' · '}
            Concept & Idea by{' '}
            <strong className="font-medium text-[#C5AA78]">Ved</strong>
          </span>
        </footer>
      </main>

      <AxiomCopilot knowledge={HELIX_AXIOM_KNOWLEDGE} />
    </div>
  );
}

export default App;

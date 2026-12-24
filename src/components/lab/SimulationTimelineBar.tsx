import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import type { SimulationStep } from '../../types/helix';

interface SimulationTimelineBarProps {
  steps: SimulationStep[];
  activeStepIndex: number;
  onSelectStep: (idx: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  playbackSpeed: number;
  onChangeSpeed: (speed: number) => void;
  modeLabel?: string;
}

const SPEEDS = [0.5, 1, 1.5, 2] as const;

export function SimulationTimelineBar({
  steps,
  activeStepIndex,
  onSelectStep,
  isPlaying,
  onTogglePlay,
  onReset,
  playbackSpeed,
  onChangeSpeed,
  modeLabel = 'HELIX ROTATION',
}: SimulationTimelineBarProps) {
  const hasSteps = steps.length > 0;
  const activeStep = hasSteps
    ? steps[Math.min(activeStepIndex, steps.length - 1)]
    : undefined;

  return (
    <section
      aria-label="Simulation Timeline Controls"
      className="hlx-panel rounded-2xl px-4 py-3"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Playback Transport Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
            className="inline-flex items-center gap-2 rounded-xl bg-[#368363] px-3.5 py-2 text-xs font-semibold text-[#F0F2E9] transition-colors hover:bg-[#3f9672]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="Reset simulation"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#9BCBB0]/18 bg-[#081A16] px-3 py-2 text-xs text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          {hasSteps && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onSelectStep(Math.max(0, activeStepIndex - 1))}
                disabled={activeStepIndex === 0}
                aria-label="Previous step"
                className="rounded-lg border border-[#9BCBB0]/16 bg-[#081A16] p-2 text-[#A5B5AA] transition-colors hover:text-[#F0F2E9] disabled:opacity-40"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectStep(Math.min(steps.length - 1, activeStepIndex + 1))
                }
                disabled={activeStepIndex >= steps.length - 1}
                aria-label="Next step"
                className="rounded-lg border border-[#9BCBB0]/16 bg-[#081A16] p-2 text-[#A5B5AA] transition-colors hover:text-[#F0F2E9] disabled:opacity-40"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Speed Selector */}
          <div className="flex items-center gap-1 rounded-xl border border-[#9BCBB0]/14 bg-[#081A16] p-1">
            {SPEEDS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onChangeSpeed(spd)}
                className={`rounded-lg px-2 py-1 font-lab-mono text-[10px] transition-colors ${
                  playbackSpeed === spd
                    ? 'bg-[#19382D] text-[#C5AA78]'
                    : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                }`}
              >
                {spd}×
              </button>
            ))}
          </div>
        </div>

        {/* Active Step Summary Readout */}
        {activeStep ? (
          <div className="min-w-0 flex-1 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/75 px-3.5 py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-lab-mono text-[10px] text-[#C5AA78]">
                  STEP {activeStep.stepNumber}/{steps.length} · {activeStep.phaseTag}
                </span>
                <span className="text-xs font-semibold text-[#F0F2E9]">
                  {activeStep.title}
                </span>
              </div>
              <span className="font-lab-mono text-[10px] text-[#9BCBB0]">
                {activeStep.complexOrEnzyme}
              </span>
            </div>
            <p className="mt-1 line-clamp-1 text-xs text-[#A5B5AA]">
              {activeStep.summary}
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/75 px-3.5 py-2 text-xs text-[#A5B5AA]">
            <span className="font-lab-mono text-[10px] text-[#C5AA78]">
              {modeLabel}
            </span>
            <span>
              Interactive structural inspection active · Use module controls above
            </span>
          </div>
        )}
      </div>

      {/* Step Scrubber Chips */}
      {hasSteps && (
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5">
          {steps.map((step, idx) => {
            const active = idx === activeStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`flex shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1 text-left transition-colors ${
                  active
                    ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                    : 'border-[#9BCBB0]/12 bg-[#081A16]/60 text-[#A5B5AA] hover:border-[#9BCBB0]/30 hover:text-[#F0F2E9]'
                }`}
              >
                <span className="font-lab-mono text-[10px] text-[#C5AA78]">
                  0{step.stepNumber}
                </span>
                <span className="text-[11px] font-medium">{step.title}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

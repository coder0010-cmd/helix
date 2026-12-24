import { Component, type ErrorInfo, type ReactNode } from 'react';

interface LabErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface LabErrorBoundaryState {
  hasError: boolean;
}

export class LabErrorBoundary extends Component<
  LabErrorBoundaryProps,
  LabErrorBoundaryState
> {
  state: LabErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): LabErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('HELIX module render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#C5AA78]/30 bg-[#0D211B] p-6 text-center">
          <span className="font-lab-mono text-xs text-[#C5AA78] uppercase">
            Module Recovery
          </span>
          <p className="mt-2 text-sm font-medium text-[#F0F2E9]">
            {this.props.fallbackTitle ?? 'This laboratory module encountered a rendering issue.'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 rounded-xl bg-[#368363] px-4 py-2 text-xs font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
          >
            Retry Module
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

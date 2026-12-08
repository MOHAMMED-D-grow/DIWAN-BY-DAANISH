import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Archival Codex encountered an error:', error, errorInfo);
  }

  private handleReset = () => {
    try {
      window.localStorage.removeItem('diwan_skip_intro_v1');
    } catch {
      // ignore
    }
    window.location.hash = '#/home';
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#0B0806] text-[#EADCC9] flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 border border-[#C5A059]/40 bg-[#140D0A] rounded-sm space-y-4 shadow-2xl">
            <h1 className="font-display text-xl sm:text-2xl text-[#EAD4A6] tracking-wider uppercase">
              The Codex Encountered a Disturbance
            </h1>
            <p className="font-serif italic text-sm text-[#C8B294]">
              “Even the oldest manuscripts must at times be bound afresh.”
            </p>
            <div className="w-24 h-px bg-[#C5A059]/40 mx-auto" />
            <p className="text-xs text-[#9E8566]">
              {this.state.error?.message || 'A script error occurred while rendering the folio.'}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-4 px-6 py-2.5 bg-[#4A151B] hover:bg-[#611C24] text-[#F5E6CC] border border-[#C5A059] text-xs font-display tracking-widest uppercase transition-colors cursor-pointer"
            >
              Reopen Manuscript
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

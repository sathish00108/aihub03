import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('AI Hub ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      let displayDetail = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message) as {
          error?: string;
          operationType?: string;
          path?: string;
        };
        if (parsed.error) {
          displayDetail = `${parsed.error}${parsed.path ? ` (Path: ${parsed.path})` : ''}`;
        }
      } catch {
        // Plain error message
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#FFFDF9]">
          <div className="neo-card-lg bg-white max-w-lg w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-[#FFE4E6] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-[#E11D48]" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold text-black">
                  Something Went Wrong
                </h1>
                <p className="text-xs font-bold text-neutral-600">
                  AI Hub caught an unexpected security or runtime error.
                </p>
              </div>
            </div>

            <div className="bg-[#FFFDF9] border-2 border-black p-3.5 font-mono text-xs text-neutral-800 break-words">
              {displayDetail}
            </div>

            <button
              type="button"
              onClick={this.handleReset}
              className="neo-btn bg-[#E11D48] text-white px-5 py-2.5 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reload AI Hub</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

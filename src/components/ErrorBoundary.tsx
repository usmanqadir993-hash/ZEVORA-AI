import React from 'react';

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
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('ZEVORA ErrorBoundary caught error:', error, info);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0B] text-[#F5F1E8] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#2A2D36] bg-[#141519] p-8 space-y-4">
            <p className="text-xs font-mono text-[#C8A45D]">ZEVORA Notice</p>
            <h1 className="font-display text-3xl font-semibold">
              Something Interrupted This View
            </h1>
            <p className="text-sm text-[#BEB7A8] leading-relaxed">
              We encountered a data or permission error while loading this section. Reloading the
              page usually restores normal access.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#C8A45D] text-[#0A0A0B] text-xs font-semibold hover:bg-[#DEC07D]"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

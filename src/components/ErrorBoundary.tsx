import { Component, type ReactNode } from 'react';
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-black text-white p-6 text-center">
        <p>Something went wrong while loading this page.</p>
        <button className="underline" onClick={() => window.location.reload()}>Reload</button>
      </main>
    );
  }
}

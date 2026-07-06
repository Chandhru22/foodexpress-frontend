import { Component } from 'react';
import Button from '@components/ui/Button';

/** Catches render-time JS errors so one broken component doesn't blank the whole app. */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <h2 className="text-2xl font-bold text-secondary">Something went wrong</h2>
          <p className="max-w-md text-sm text-secondary/60">
            We hit an unexpected error rendering this page. Try reloading — if it keeps happening, let us know.
          </p>
          <Button onClick={() => window.location.reload()}>Reload page</Button>
        </div>
      );
    }
    return this.props.children;
  }
}

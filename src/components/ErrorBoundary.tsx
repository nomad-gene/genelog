'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';

type ErrorBoundaryProps = {
  children: ReactNode;
  // Rendered instead of children after an error; nothing by default
  fallback?: ReactNode;
};

type ErrorBoundaryState = { failed: boolean };

/**
 * Keeps an optional feature's crash from taking down the page around it
 * Client Component (a class: React has no hook for catching render errors)
 * @returns children, or the fallback once they have thrown
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Still visible in the console during development
    console.error(error, info.componentStack);
  }

  render() {
    return this.state.failed
      ? (this.props.fallback ?? null)
      : this.props.children;
  }
}

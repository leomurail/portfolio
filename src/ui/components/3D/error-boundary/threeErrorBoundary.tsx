"use client";

import React from "react";

interface ThreeErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ThreeErrorBoundaryState {
  hasError: boolean;
}

export default class ThreeErrorBoundary extends React.Component<
  ThreeErrorBoundaryProps,
  ThreeErrorBoundaryState
> {
  constructor(props: ThreeErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ThreeErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : typeof error === "object" && error !== null && "type" in error
          ? `Event(${String((error as { type?: unknown }).type)})`
          : String(error);
    console.warn("[3D] Scene rendering fallback triggered:", message);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-white/70">
            Scène 3D indisponible pour le moment.
          </div>
        )
      );
    }

    return this.props.children;
  }
}

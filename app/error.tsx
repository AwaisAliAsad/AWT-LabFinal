"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page">
      <h1 className="page-title">This page could not be loaded</h1>
      <p className="mt-3 mb-6">The booking service may be down. Wait a moment, then try again.</p>
      <button onClick={reset} className="btn">Try again</button>
    </div>
  );
}

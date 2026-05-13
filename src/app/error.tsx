"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="error-shell">
      <section className="error-panel" aria-labelledby="error-title">
        <p className="eyebrow">Users Dashboard</p>
        <h1 id="error-title">Could not load users</h1>
        <p>{error.message || "The upstream service returned an unexpected response."}</p>
        <button type="button" onClick={reset}>
          Try again
        </button>
      </section>
    </main>
  );
}

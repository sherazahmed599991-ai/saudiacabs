"use client";

export default function AdminError({ error, unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700">
      <h2 className="mb-1 text-lg font-bold">Something went wrong</h2>
      <p className="mb-4">
        The page could not be loaded. If you just saved or sent something, check whether it went through before doing it again.
        {error.digest ? ` (ref: ${error.digest})` : ""}
      </p>
      <button type="button" onClick={() => unstable_retry()} className="rounded-md bg-primary px-4 py-2 font-semibold text-white">
        Try again
      </button>
    </div>
  );
}

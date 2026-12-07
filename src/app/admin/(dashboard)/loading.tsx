export default function Loading() {
  return (
    <div role="status" className="animate-pulse space-y-4">
      <span className="sr-only">Loading</span>
      <div className="h-8 w-48 rounded bg-border" />
      <div className="h-24 rounded-lg bg-white" />
      <div className="h-64 rounded-lg bg-white" />
    </div>
  );
}

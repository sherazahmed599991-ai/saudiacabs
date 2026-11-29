export default function ErrorBanner({ message, notice }: { message?: string; notice?: string }) {
  if (!message && !notice) return null;
  const isError = !!message;
  return (
    <div
      role={isError ? "alert" : "status"}
      className={`mb-4 rounded-md border px-4 py-3 text-sm ${
        isError ? "border-red-200 bg-red-50 text-red-700" : "border-green-200 bg-green-50 text-green-700"
      }`}
    >
      {message ?? notice}
    </div>
  );
}

export default function Loading() {
  return (
    <div aria-busy="true" className="space-y-6">
      <p role="status" className="sr-only">
        Loading meetings...
      </p>

      <div className="flex items-center justify-between">
        <div className="h-9 w-48 animate-pulse rounded bg-slate-200" />
      </div>

      <div className="h-12 w-full animate-pulse rounded-lg bg-slate-200" />

      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="h-7 w-40 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-48 animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-28 animate-pulse rounded bg-slate-200" />
          </div>
        ))}
      </div>

      <div className="mx-auto h-10 w-40 animate-pulse rounded bg-slate-200" />
    </div>
  );
}

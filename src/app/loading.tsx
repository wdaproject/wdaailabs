export default function Loading() {
  return (
    <div className="wda-container py-16" aria-busy="true" aria-live="polite">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-32 rounded" style={{ backgroundColor: 'var(--border)' }} />
        <div className="h-10 w-2/3 max-w-xl rounded" style={{ backgroundColor: 'var(--border)' }} />
        <div className="h-5 w-full max-w-2xl rounded" style={{ backgroundColor: 'var(--border-subtle)' }} />
        <div className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 rounded-lg border"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

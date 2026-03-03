'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4">
      <h1 className="text-2xl font-bold text-gray-900">Something went wrong</h1>
      <button onClick={reset} className="mt-6 rounded-lg bg-primary-600 px-6 py-3 text-sm font-medium text-white hover:bg-primary-700">Try again</button>
    </div>
  );
}

'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-pink-600">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>
      <button 
        onClick={() => reset()}
        className="mt-4 px-4 py-2 bg-pink-100 rounded-lg"
      >
        Try again
      </button>
    </div>
  );
}
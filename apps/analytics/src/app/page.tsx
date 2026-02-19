'use client';

import { useCounterStore } from '@repo/store';
import { useEffect, useState } from 'react';

export default function Analytics() {
  const { count, increment, decrement } = useCounterStore();

  // Hydration fix
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="p-8">Loading shared state...</div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-purple-700">Analytics</h1>

      <div className="p-6 bg-white rounded-xl shadow-sm border border-purple-100 max-w-2xl mb-8">
        <h2 className="text-xl font-bold mb-4 text-purple-900">Shared State Demo (Analytics)</h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={decrement}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
          >
            - Decrement
          </button>
          <span className="text-2xl font-mono font-bold w-12 text-center text-purple-700">{count}</span>
          <button
            onClick={increment}
            className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
          >
            + Increment
          </button>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          This value comes from the shared <strong>@repo/store</strong> package and persists across apps.
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 h-96 flex items-center justify-center">
        <p className="text-gray-400">Chart Visualization Placeholder</p>
      </div>
    </div>
  );
}

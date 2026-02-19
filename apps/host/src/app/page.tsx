'use client';

import { useCounterStore } from '@repo/store';
import { useEffect, useState } from 'react';

export default function Home() {
  const { count, increment, decrement } = useCounterStore();

  // Hydration fix: Ensure component only renders store data after mounting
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
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Welcome to the Host Shell</h1>
      <p className="mb-4 text-gray-600 max-w-2xl">
        This is the main container application. The sidebar on the left provides navigation to various microfrontends.
      </p>

      <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mb-8">
        <h2 className="text-xl font-bold mb-4">Shared State Demo (Host)</h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={decrement}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
          >
            - Decrement
          </button>
          <span className="text-2xl font-mono font-bold w-12 text-center">{count}</span>
          <button
            onClick={increment}
            className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
          >
            + Increment
          </button>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          Try changing this value, then navigate to <strong>Analytics</strong>. The value will persist via LocalStorage!
        </p>
      </div>

      <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl">
        <h2 className="text-lg font-semibold mb-2">Architecture Overview</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li><strong>Shell (Host)</strong>: Provides the Navigation and Sidebar context.</li>
          <li><strong>Remote App</strong>: Provides the Dashboard, Analytics, and Settings features.</li>
          <li><strong>Integration</strong>: Routes starting with <code className="bg-gray-100 px-1 rounded">/remote</code> are proxied to the Remote App.</li>
        </ul>
      </div>
    </div>
  );
}

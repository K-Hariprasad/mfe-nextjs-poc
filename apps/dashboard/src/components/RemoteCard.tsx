'use client';

import React from 'react';

const RemoteCard = () => {
  return (
    <div className="p-4 border-2 border-blue-500 rounded-lg bg-blue-50 shadow-md">
      <h2 className="text-xl font-bold text-blue-700">Remote Component</h2>
      <p className="text-gray-600">This component is loaded from the Remote Application (Port 3001)</p>
      <button onClick={() => alert('Hello from Remote!')} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
        Click Me
      </button>
    </div>
  );
};

export default RemoteCard;

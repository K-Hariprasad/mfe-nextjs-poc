export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-green-700">Dashboard</h1>
      <div className="mb-4">
        <a href="/dashboard/details" className="text-blue-600 hover:underline">View Dashboard Details (Internal Route)</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium uppercase">Total Users</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">1,234</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium uppercase">Active Sessions</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">56</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium uppercase">Revenue</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">$12,450</p>
        </div>
      </div>
    </div>
  );
}

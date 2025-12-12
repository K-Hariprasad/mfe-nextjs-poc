export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Welcome to the Host Shell</h1>
      <p className="mb-4 text-gray-600 max-w-2xl">
        This is the main container application. The sidebar on the left provides navigation to various microfrontends.
      </p>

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

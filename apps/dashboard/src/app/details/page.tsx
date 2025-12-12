export default function Details() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-green-800 mb-4">Dashboard Details</h1>
            <p className="text-gray-600">This is an internal route within the Dashboard Remote (/dashboard/details).</p>
            <a href="/dashboard" className="mt-4 inline-block text-blue-600 hover:underline">Back to Dashboard</a>
        </div>
    );
}

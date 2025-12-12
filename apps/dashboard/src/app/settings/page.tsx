export default function Settings() {
    return (
        <div className="max-w-xl">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Settings</h1>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Application Name</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2" defaultValue="My MFE App" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notification Email</label>
                    <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2" defaultValue="admin@example.com" />
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Changes</button>
            </div>
        </div>
    );
}

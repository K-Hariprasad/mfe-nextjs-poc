// Duplicate of Host Sidebar to maintain visual consistency in Multi-Zones
export default function Sidebar() {
    return (
        <aside className="w-64 bg-gray-900 text-white flex flex-col h-full border-r border-gray-800">
            <div className="p-6">
                <h2 className="text-2xl font-bold tracking-tight">MFE Platform</h2>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 mt-4 ml-2">Host</div>
                <a href="/" className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                    Home
                </a>

                <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 mt-8 ml-2">Remotes</div>
                <a href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                    Dashboard
                </a>
                <a href="/analytics" className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                    Analytics
                </a>
                <a href="/settings" className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                    Settings
                </a>
            </nav>
            <div className="p-4 border-t border-gray-800">
                <p className="text-xs text-gray-500">v1.0.0 POC (Remote)</p>
            </div>
        </aside>
    );
}

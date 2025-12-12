// Duplicate of Host Navbar
export default function Navbar() {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-8 justify-between shadow-sm">
            <h1 className="text-lg font-semibold text-gray-700">Remote Application</h1>
            <div className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs ring-2 ring-green-50">
                    RM
                </div>
            </div>
        </header>
    );
}

import { ArrowLeft } from 'lucide-react'

function Screen12() {
  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
        {/* Header */}
        <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0">
          <button className="text-white">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold">View Vehicle</h1>
          <div className="w-6"></div>
        </header>

        <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Content Area */}
          <div className="bg-white p-4 space-y-4 pb-6">
            {/* Selected parent account */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Selected parent account</label>
              <p className="text-black font-bold underline">Daves Test - Daves Test</p>
            </div>

            {/* Vehicle ID */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Vehicle ID</label>
              <p className="text-black font-bold">#5091</p>
            </div>

            {/* Tracking Method */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Tracking Method</label>
              <p className="text-black font-bold">Hours</p>
            </div>

            {/* Current Hours */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Current Hours</label>
              <p className="text-black font-bold">1758</p>
            </div>

            {/* Manufacturer */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Manufacturer</label>
              <p className="text-black font-bold">Volvo</p>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Type</label>
              <p className="text-black font-bold">LOADER</p>
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Model</label>
              <p className="text-black font-bold">L150H</p>
            </div>

            {/* Tyre Size */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Tyre Size</label>
              <p className="text-black font-bold"></p>
            </div>

            {/* Removal Tread */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Removal Tread</label>
              <p className="text-black font-bold">0</p>
            </div>

            {/* Vehicle Comments */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Vehicle Comments</label>
              <div className="mt-2 p-3 border border-gray-300 rounded-lg min-h-[100px] bg-gray-50">
                <p className="text-gray-500 text-sm">No comments available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inspect Button */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 shrink-0">
          <button className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors">
            Inspect
          </button>
        </div>

        {/* Android Navigation Bar */}
        <nav className="bg-white flex items-center justify-around py-2 px-4 shrink-0 border-t border-gray-200">
          <button className="p-2 text-gray-700">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </button>
          <button className="p-2 text-gray-700">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
            </svg>
          </button>
          <button className="p-2 text-gray-700">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5l7 7-7 7V5z"/>
            </svg>
          </button>
        </nav>
      </div>
    </div>
  )
}

export default Screen12


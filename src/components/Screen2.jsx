import { useState } from 'react'

function Screen2() {
  const [manufacturer, setManufacturer] = useState('GOODYEAR')
  const [tyreSize, setTyreSize] = useState('')
  const [type, setType] = useState('')
  const [indCode, setIndCode] = useState('')
  const [compound, setCompound] = useState('')
  const [loadRating, setLoadRating] = useState('')
  const [speedRating, setSpeedRating] = useState('')

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:bg-gray-100 md:items-center md:justify-center md:p-4">
      <div className="w-full md:max-w-[428px] bg-gray-50 flex flex-col md:shadow-lg md:rounded-lg">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0">
        <button className="text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="text-lg font-semibold">Create New Tyre</h1>
        <div className="flex items-center gap-1">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="6" width="18" height="10" rx="2"/>
            <path d="M20 10h2v4h-2z"/>
          </svg>
          <span className="text-sm">68</span>
        </div>
      </header>

      <div className="flex-1">
        {/* Selected parent account */}
        <div className="bg-white px-4 py-3 border-b border-gray-200">
          <p className="text-xs text-gray-600 mb-1">Selected parent account</p>
          <p className="text-black font-medium">Daves Test - Daves Test</p>
        </div>

        {/* Progress Indicator */}
        <div className="bg-white px-4 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {/* Step 1 - Completed */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-500">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1 h-1 mx-2 bg-green-500" />
            </div>

            {/* Step 2 - Current */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-yellow-400 text-black">
                2
              </div>
              <div className="flex-1 h-1 mx-2 bg-gray-200" />
            </div>

            {/* Step 3 */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                3
              </div>
              <div className="flex-1 h-1 mx-2 bg-gray-200" />
            </div>

            {/* Step 4 */}
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                4
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white px-6 py-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-8">Description</h2>
          
          <div className="flex flex-col gap-6">
            {/* Manufacturer */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Manufacturer <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={manufacturer}
                  onChange={(e) => setManufacturer(e.target.value)}
                  className="w-full pl-12 pr-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Tyre Size */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Tyre Size <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={tyreSize}
                  onChange={(e) => setTyreSize(e.target.value)}
                  placeholder="Search Tyre Size"
                  className="w-full pl-12 pr-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Type <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="Choose size first"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Ind. Code */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Ind. Code
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={indCode}
                  onChange={(e) => setIndCode(e.target.value)}
                  placeholder="Search Ind Code"
                  className="w-full pl-12 pr-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Compound */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Compound
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={compound}
                  onChange={(e) => setCompound(e.target.value)}
                  placeholder="Search Compound"
                  className="w-full pl-12 pr-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Load Rating */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Load Rating
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={loadRating}
                  onChange={(e) => setLoadRating(e.target.value)}
                  placeholder="Search Load Rating"
                  className="w-full pl-12 pr-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Speed Rating */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Speed Rating
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={speedRating}
                  onChange={(e) => setSpeedRating(e.target.value)}
                  placeholder="Search Speed Rating"
                  className="w-full pl-12 pr-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 space-y-4 pb-6">
            <button className="w-full bg-red-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors">
              Next
            </button>
            <button className="w-full bg-white text-black border-2 border-black py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="w-full text-black text-lg font-medium hover:underline">
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* Android Navigation Bar */}
      <nav className="bg-black flex items-center justify-around py-2 px-4 shrink-0">
        <button className="p-2 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18"/>
          </svg>
        </button>
        <button className="p-2 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
          </svg>
        </button>
        <button className="p-2 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5l7 7-7 7V5z"/>
          </svg>
        </button>
      </nav>
      </div>
    </div>
  )
}

export default Screen2


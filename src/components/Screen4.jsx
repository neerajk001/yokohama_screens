import { useState } from 'react'

function Screen4() {
  const [purchaseCost, setPurchaseCost] = useState('0')
  const [casingValue, setCasingValue] = useState('0')
  const [fillType, setFillType] = useState('')
  const [fillCost, setFillCost] = useState('0')
  const [numberOfRepairs, setNumberOfRepairs] = useState('0')

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-gray-50 flex flex-col md:shadow-lg md:rounded-lg overflow-hidden">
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

      <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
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

            {/* Step 2 - Completed */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-500">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1 h-1 mx-2 bg-green-500" />
            </div>

            {/* Step 3 - Completed */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-500">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1 h-1 mx-2 bg-green-500" />
            </div>

            {/* Step 4 - Current */}
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-yellow-400 text-black">
                4
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white px-6 py-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-8">Tyre Costs</h2>
          
          <div className="flex flex-col gap-6">
            {/* Purchase Cost (a) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Purchase Cost (a)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={purchaseCost}
                  onChange={(e) => setPurchaseCost(e.target.value)}
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent pr-10"
                />
                {purchaseCost && (
                  <button
                    onClick={() => setPurchaseCost('0')}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Casing Value (b) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Casing Value (b)
              </label>
              <input
                type="text"
                value={casingValue}
                onChange={(e) => setCasingValue(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Fill Type */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Fill Type
              </label>
              <div className="relative">
                <select
                  value={fillType}
                  onChange={(e) => setFillType(e.target.value)}
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none bg-gray-50"
                >
                  <option value="">Select</option>
                  <option value="nitrogen">Nitrogen</option>
                  <option value="air">Air</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Fill Cost (c) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Fill Cost (c)
              </label>
              <input
                type="text"
                value={fillCost}
                onChange={(e) => setFillCost(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Number Of Repairs */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Number Of Repairs
              </label>
              <input
                type="text"
                value={numberOfRepairs}
                onChange={(e) => setNumberOfRepairs(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 space-y-4 pb-6">
            <button className="w-full bg-red-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors">
              Submit
            </button>
            <button className="w-full bg-white text-black border-2 border-black py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
              Save and Clone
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

export default Screen4


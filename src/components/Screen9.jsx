import { useState } from 'react'

function Screen9() {
  const [tireSerialNumber, setTireSerialNumber] = useState('')
  const [brandNumber, setBrandNumber] = useState('')
  const [registeredDate, setRegisteredDate] = useState('08/31/2016')
  const [evaluationNumber, setEvaluationNumber] = useState('')
  const [lotNumber, setLotNumber] = useState('')

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0">
        <button className="text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="text-lg font-semibold">Create New Tyre</h1>
        <div className="w-6"></div>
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
            {/* Step 1 - Current (Yellow) */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-yellow-400 text-black">
                1
              </div>
              <div className="flex-1 h-1 mx-2 bg-gray-200" />
            </div>

            {/* Step 2 - Inactive */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                2
              </div>
              <div className="flex-1 h-1 mx-2 bg-gray-200" />
            </div>

            {/* Step 3 - Inactive */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                3
              </div>
              <div className="flex-1 h-1 mx-2 bg-gray-200" />
            </div>

            {/* Step 4 - Inactive */}
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                4
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white px-6 py-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-8">Identification Details</h2>
          
          <div className="flex flex-col gap-6">
            {/* Tyre Serial Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Tyre Serial Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={tireSerialNumber}
                onChange={(e) => setTireSerialNumber(e.target.value)}
                placeholder="Enter Tyre Serial Number"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Enter Brand Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Enter Brand Number
              </label>
              <input
                type="text"
                value={brandNumber}
                onChange={(e) => setBrandNumber(e.target.value)}
                placeholder="Enter Brand No."
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Registered Date */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Registered Date <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={registeredDate}
                onChange={(e) => setRegisteredDate(e.target.value)}
                placeholder="Enter Registered Date"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Evaluation Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Evaluation Number
              </label>
              <input
                type="text"
                value={evaluationNumber}
                onChange={(e) => setEvaluationNumber(e.target.value)}
                placeholder="Enter Evaluation Number"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Lot Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Lot Number
              </label>
              <input
                type="text"
                value={lotNumber}
                onChange={(e) => setLotNumber(e.target.value)}
                placeholder="Enter Lot Number"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
        </div>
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

export default Screen9


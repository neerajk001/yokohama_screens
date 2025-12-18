import { useState } from 'react'

function Screen1() {
  const [tireSerialNumber, setTireSerialNumber] = useState('')
  const [brandNumber, setBrandNumber] = useState('')
  const [registeredDate, setRegisteredDate] = useState('21/10/2025')
  const [evaluationNumber, setEvaluationNumber] = useState('')
  const [lotNumber, setLotNumber] = useState('')
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState('')
  const [disposition, setDisposition] = useState('Inventory')
  const [status, setStatus] = useState('New')
  const [trackingMethod, setTrackingMethod] = useState('Hours')
  const [currentHours, setCurrentHours] = useState('30')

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
        {/* Selected parent account & Location */}
        <div className="bg-white px-4 py-3 border-b border-gray-200">
          <p className="text-xs text-gray-600 mb-1">Selected parent account & Location</p>
          <p className="text-black font-medium">ZACHTEST - TESTZACH TDR-1-avg</p>
        </div>

        {/* Progress Indicator */}
        <div className="bg-white px-4 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step === 1 
                    ? 'bg-yellow-400 text-black' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    step === 1 ? 'bg-yellow-400' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white px-6 py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-12">Identification Details</h2>
          
          <div className="flex flex-col gap-12">
            {/* Tire Serial Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
                Tire Serial Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={tireSerialNumber}
                onChange={(e) => setTireSerialNumber(e.target.value)}
                placeholder="Enter Tire Serial Number"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Brand Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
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
              <label className="block text-base font-medium text-gray-700 mb-3">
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
              <label className="block text-base font-medium text-gray-700 mb-3">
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
              <label className="block text-base font-medium text-gray-700 mb-3">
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

            {/* Purchase Order Number */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
                Purchase Order Number
              </label>
              <input
                type="text"
                value={purchaseOrderNumber}
                onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                placeholder="Enter Purchase Order Number"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Disposition */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
                Disposition <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={disposition}
                readOnly
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
                Status
              </label>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none bg-white"
                >
                  <option value="New">New</option>
                  <option value="Used">Used</option>
                  <option value="Refurbished">Refurbished</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Tracking Method */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
                Tracking Method
              </label>
              <div className="relative">
                <select
                  value={trackingMethod}
                  onChange={(e) => setTrackingMethod(e.target.value)}
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none bg-white"
                >
                  <option value="Hours">Hours</option>
                  <option value="Miles">Miles</option>
                  <option value="Kilometers">Kilometers</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Current Hours */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-3">
                Current Hours <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={currentHours}
                  onChange={(e) => setCurrentHours(e.target.value)}
                  placeholder="Enter Current Hours"
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent pr-10"
                />
                {currentHours && (
                  <button
                    onClick={() => setCurrentHours('')}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <div className="bg-white px-6 py-4 border-t border-gray-200">
          <button className="w-full bg-red-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors">
            Next
          </button>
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

export default Screen1


import { useState } from 'react'

function Screen7() {
  const [activeTab, setActiveTab] = useState('Identification')
  const [brandNumber, setBrandNumber] = useState('')
  const [evaluationNumber, setEvaluationNumber] = useState('')
  const [lotNumber, setLotNumber] = useState('')
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState('')
  const [status, setStatus] = useState('')

  const tabs = ['Identification', 'Description', 'Tread Depth(/32)', 'Costs']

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
        <h1 className="text-lg font-semibold">View Tyre</h1>
        <div className="w-6"></div>
      </header>

      <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
        {/* Account and Vehicle Information */}
        <div className="bg-amber-50 px-4 py-3 border-b border-gray-200">
          <div className="mb-2">
            <p className="text-xs text-gray-600 mb-1">Selected parent account</p>
            <p className="text-black font-semibold">Daves Test - Daves Test</p>
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Vehicle Id:</p>
            <p className="text-black font-semibold">NA</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-gray-200 px-4">
          <div className="flex space-x-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content - Identification */}
        {activeTab === 'Identification' && (
          <div className="bg-white px-6 py-6">
            <div className="space-y-6">
              {/* Tyre Serial Number */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Tyre Serial Number</label>
                <p className="text-black font-semibold text-base">0316NJ3362</p>
              </div>

              {/* Enter Brand Number */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Enter Brand Number</label>
                <input
                  type="text"
                  value={brandNumber}
                  onChange={(e) => setBrandNumber(e.target.value)}
                  placeholder="Enter Brand Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              {/* Registered Date */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Registered Date</label>
                <p className="text-black font-semibold text-base">9/1/2016</p>
              </div>

              {/* Evaluation Number */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Evaluation Number</label>
                <input
                  type="text"
                  value={evaluationNumber}
                  onChange={(e) => setEvaluationNumber(e.target.value)}
                  placeholder="Evaluation Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              {/* Lot Number */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Lot Number</label>
                <input
                  type="text"
                  value={lotNumber}
                  onChange={(e) => setLotNumber(e.target.value)}
                  placeholder="Lot Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              {/* Purchase Order Number */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Purchase Order Number</label>
                <input
                  type="text"
                  value={purchaseOrderNumber}
                  onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                  placeholder="Purchase Order Number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>

              {/* Disposition */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Disposition</label>
                <p className="text-black font-semibold text-base">Inventory</p>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Status:</label>
                <input
                  type="text"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  placeholder="Status:"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab Content - Description (placeholder) */}
        {activeTab === 'Description' && (
          <div className="bg-white px-6 py-6">
            <p className="text-gray-600">Description content will be displayed here</p>
          </div>
        )}

        {/* Tab Content - Tread Depth (placeholder) */}
        {activeTab === 'Tread Depth(/32)' && (
          <div className="bg-white px-6 py-6">
            <p className="text-gray-600">Tread Depth content will be displayed here</p>
          </div>
        )}

        {/* Tab Content - Costs */}
        {activeTab === 'Costs' && (
          <div className="bg-white px-6 py-6">
            <div className="space-y-6">
              {/* Purchase Cost */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Purchase Cost</label>
                <p className="text-black font-semibold text-base">2565</p>
              </div>

              {/* Casing Value */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Casing Value</label>
                <p className="text-black font-semibold text-base">0</p>
              </div>

              {/* Fill Type */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Fill Type</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none bg-white"
                  >
                    <option value="">Select Fill Type</option>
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

              {/* Fill Cost */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Fill Cost</label>
                <p className="text-black font-semibold text-base">0</p>
              </div>

              {/* Number Of Repairs */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Number Of Repairs</label>
                <p className="text-black font-semibold text-base">0</p>
              </div>

              {/* Repair Cost */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Repair Cost</label>
                <p className="text-black font-semibold text-base">0</p>
              </div>

              {/* Number Of Retreads */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Number Of Retreads</label>
                <p className="text-black font-semibold text-base">0</p>
              </div>
            </div>
          </div>
        )}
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

export default Screen7


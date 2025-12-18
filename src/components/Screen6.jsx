import { useState } from 'react'

function Screen6() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [selectedTyre, setSelectedTyre] = useState(null)
  const [showPopup, setShowPopup] = useState(false)

  const tyres = [
    {
      id: '0316NJ3362',
      vehicleId: '',
      size: '26.5R25',
      type: 'TL-3A+',
      status: 'New',
      treadDepth: '29/32'
    },
    {
      id: '0316NJ3475',
      vehicleId: '#4032',
      size: '26.5R25',
      type: 'TL-3A+',
      status: 'New',
      treadDepth: '46/32'
    },
    {
      id: '112RM0',
      vehicleId: '',
      size: '1150/65R45',
      type: 'RL-4K (20/20)',
      status: 'New',
      treadDepth: '89/32'
    },
    {
      id: 'ASD',
      vehicleId: '',
      size: '1150/65R39',
      type: '50',
      status: 'New',
      treadDepth: '0/32'
    },
    {
      id: 'ASD345345',
      vehicleId: '',
      size: '26.5R25',
      type: 'AMAZING',
      status: 'New',
      treadDepth: '29/32'
    }
  ]

  const tabs = ['All', 'Installed', 'Inventory', 'On Hold', 'Scrap']

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0">
        <button className="text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="text-lg font-semibold">All Tyres</h1>
        <button className="text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
        {/* Search Bar */}
        <div className="px-4 py-3 bg-white border-b border-gray-200">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter Tyres"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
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

        {/* Tyre List */}
        <div className="flex-1 bg-gray-50 p-4 space-y-3 pb-24">
          {tyres.map((tyre) => (
            <div
              key={tyre.id}
              onClick={() => {
                setSelectedTyre(tyre)
                setShowPopup(true)
              }}
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 flex items-start justify-between cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1">
                <h3 className="text-black font-semibold text-base mb-1">{tyre.id}</h3>
                <p className="text-gray-600 text-sm mb-1">
                  Vehicle Id: {tyre.vehicleId || '(not assigned)'}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  Size: {tyre.size} | Type: {tyre.type}
                </p>
                <p className="text-gray-600 text-sm">
                  Status: <span className="font-medium">{tyre.status}</span>
                </p>
              </div>
              <div className="ml-4 flex-shrink-0">
                <div className="relative">
                  <svg width="60" height="60" viewBox="0 0 60 60" className="text-black">
                    <circle cx="30" cy="30" r="28" fill="currentColor" opacity="0.1"/>
                    <circle cx="30" cy="30" r="24" fill="white" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="30" cy="30" r="20" fill="currentColor" opacity="0.1"/>
                    <text
                      x="30"
                      y="35"
                      textAnchor="middle"
                      className="text-xs font-semibold fill-current"
                      fontSize="10"
                    >
                      {tyre.treadDepth}
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create New Tyre Button and FAB */}
      <div className="absolute bottom-20 right-4 z-10 flex flex-col items-end gap-3">
        <button className="bg-red-500 text-white px-4 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-600 transition-colors">
          Create New Tyre
        </button>
        <button className="w-14 h-14 bg-black text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors relative">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v6m0 6v6M1 12h6m6 0h6"/>
            <circle cx="12" cy="12" r="10"/>
          </svg>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </div>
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

      {/* Bottom Sheet Modal */}
      {showPopup && (
        <div className="absolute inset-0 z-[100] rounded-lg overflow-hidden">
          <div 
            className="absolute inset-0 bg-black bg-opacity-20 backdrop-blur-md"
            onClick={() => setShowPopup(false)}
          />
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl max-h-[50vh] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle bar */}
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
            </div>
            
            {selectedTyre && (
              <div className="px-4 py-3 border-b border-gray-200">
                <p className="text-gray-600 text-sm mb-1">Size: {selectedTyre.size}</p>
                <p className="text-gray-600 text-sm">Type: {selectedTyre.type}</p>
              </div>
            )}
            
            <div className="py-2 overflow-y-auto max-h-[calc(50vh-100px)]">
              <button
                onClick={() => {
                  console.log('Inspect clicked')
                  setShowPopup(false)
                }}
                className="w-full py-4 px-4 text-black text-center hover:bg-gray-100 transition-colors border-b border-gray-200"
              >
                Inspect
              </button>
              <button
                onClick={() => {
                  console.log('View clicked')
                  setShowPopup(false)
                }}
                className="w-full py-4 px-4 text-black text-center hover:bg-gray-100 transition-colors border-b border-gray-200"
              >
                View
              </button>
              <button
                onClick={() => {
                  console.log('Edit clicked')
                  setShowPopup(false)
                }}
                className="w-full py-4 px-4 text-black text-center hover:bg-gray-100 transition-colors border-b border-gray-200"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  console.log('Clone clicked')
                  setShowPopup(false)
                }}
                className="w-full py-4 px-4 text-black text-center hover:bg-gray-100 transition-colors"
              >
                Clone
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Screen6


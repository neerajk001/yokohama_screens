import { useState } from 'react'

function Screen10() {
  const [vehicleId, setVehicleId] = useState('')
  const [hours, setHours] = useState('')
  const [vehicleComments, setVehicleComments] = useState('')
  const [showAlert, setShowAlert] = useState(true)

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0 border-b border-gray-800">
        <button className="text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
        <h1 className="text-lg font-semibold">Vehicle Inspection</h1>
        <div className="w-6"></div>
      </header>

      <div className="flex-1 overflow-y-auto min-h-0 bg-white" style={{ WebkitOverflowScrolling: 'touch' }}>
        {/* Alert Box */}
        {showAlert && (
          <div className="bg-gray-100 mx-4 mt-4 p-4 rounded-lg border border-gray-300 relative">
            <button
              onClick={() => setShowAlert(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">i</span>
                </div>
                <p className="text-gray-700 text-sm">You haven't updated the Hours</p>
              </div>
              <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors">
                Update
              </button>
            </div>
          </div>
        )}

        {/* Form Section */}
        <div className="px-4 py-6 bg-white">
          {/* Vehicle ID */}
          <div className="mb-6">
            <label className="block text-gray-700 text-base font-medium mb-2">
              Vehicle ID
            </label>
            <input
              type="text"
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
              placeholder="Enter Vehicle ID"
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {/* Hours */}
          <div className="mb-6">
            <label className="block text-gray-700 text-base font-medium mb-2">
              Hours
            </label>
            <input
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              placeholder="Enter Hours"
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>

          {/* Update Hours Button */}
          <div className="mb-6">
            <button className="w-full bg-white text-red-500 border-2 border-red-500 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-semibold">Update</span>
            </button>
          </div>

          {/* Vehicle Comments */}
          <div className="mb-6">
            <label className="block text-gray-700 text-base font-medium mb-2">
              Vehicle Comments
            </label>
            <textarea
              value={vehicleComments}
              onChange={(e) => setVehicleComments(e.target.value)}
              placeholder="Comments go here. (Max 200 characters)."
              maxLength={200}
              rows={4}
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            />
            <p className="text-gray-500 text-sm mt-1 text-right">
              {vehicleComments.length}/200
            </p>
          </div>

          {/* Vehicle Diagram */}
          <div className="mb-6">
            <label className="block text-gray-700 text-base font-medium mb-2">
              Vehicle Diagram
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-white min-h-[200px]">
              <p className="text-gray-900 font-semibold mb-4">Tyre Serial Number</p>
              
              {/* Legend */}
              <div className="flex flex-col gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <span className="text-green-600 text-sm">Inspected Tyre</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                  <span className="text-gray-600 text-sm">Not Inspected Tyre</span>
                </div>
              </div>

              {/* Diagram placeholder */}
              <div className="text-gray-500 text-sm">
                Diagram area - Tyre positions will be displayed here
              </div>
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

export default Screen10


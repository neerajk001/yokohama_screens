import { useState } from 'react'
import { ArrowLeft, Search, ChevronDown, X, Minus, Plus } from 'lucide-react'

function Screen13() {
  const [vehicleId, setVehicleId] = useState('#5091')
  const [trackingMethod, setTrackingMethod] = useState('Hours')
  const [currentHours, setCurrentHours] = useState('1758')
  const [manufacturer, setManufacturer] = useState('Volvo')
  const [type, setType] = useState('LOADER')
  const [model, setModel] = useState('L150H')
  const [tyreSize, setTyreSize] = useState('')
  const [removalTread, setRemovalTread] = useState('0')
  const [vehicleComments, setVehicleComments] = useState('')
  const [pressureAxle1, setPressureAxle1] = useState('0')
  const [pressureAxle2, setPressureAxle2] = useState('')

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
        {/* Header */}
        <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0">
          <button className="text-white">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold">Edit Vehicle</h1>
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
              <label className="block text-sm text-gray-600 mb-1">
                Vehicle ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Tracking Method */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Tracking Method <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={trackingMethod}
                  onChange={(e) => setTrackingMethod(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent pr-10"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Current Hours */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Current Hours <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={currentHours}
                  onChange={(e) => setCurrentHours(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent pr-10"
                />
                {currentHours && (
                  <button
                    onClick={() => setCurrentHours('')}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Manufacturer */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Manufacturer <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={manufacturer}
                  onChange={(e) => setManufacturer(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Type <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Model <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Tyre Size */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Tyre Size <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={tyreSize}
                  onChange={(e) => setTyreSize(e.target.value)}
                  placeholder="Search Tyre Size"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Removal Tread */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Removal Tread <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={removalTread}
                  onChange={(e) => setRemovalTread(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent pr-20"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 gap-2">
                  <span className="text-gray-500 text-sm">mm</span>
                  {removalTread && (
                    <button
                      onClick={() => setRemovalTread('')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Vehicle Comments */}
            <div>
              <label className="block text-sm text-gray-600 mb-1">Vehicle Comments</label>
              <textarea
                value={vehicleComments}
                onChange={(e) => setVehicleComments(e.target.value)}
                placeholder="Comments go here. (Max 200 characters)"
                maxLength={200}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none"
              />
            </div>

            {/* Vehicle Diagram */}
            <div>
              <h3 className="block text-sm font-semibold text-gray-700 mb-3">Vehicle Diagram</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                {/* L/R Labels */}
                <div className="flex justify-between mb-2">
                  <span className="text-black font-medium text-sm">L</span>
                  <span className="text-black font-medium text-sm">R</span>
                </div>
                
                {/* Diagram */}
                <div className="relative flex flex-col items-center">
                  {/* Axle 1 */}
                  <div className="flex items-center justify-center gap-8 mb-4">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center border-2 border-gray-400">
                        <p className="text-xs text-gray-600 text-center px-1">No Tire Installed</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Tire Installed</p>
                    </div>
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">1</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center border-2 border-gray-400">
                        <p className="text-xs text-gray-600 text-center px-1">No Tire Installed</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Tire Installed</p>
                    </div>
                  </div>
                  
                  {/* Central Line */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-700 h-24 top-8"></div>
                  
                  {/* Axle 2 */}
                  <div className="flex items-center justify-center gap-8 mt-16">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center border-2 border-gray-400">
                        <p className="text-xs text-gray-600 text-center px-1">No Tire Installed</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">No Tire Installed</p>
                    </div>
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">2</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center border-2 border-gray-400">
                        <p className="text-xs text-gray-600 text-center px-1">No Tire Installed</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">No Tire Installed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Pressure for Axel 1 */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">Recommended Pressure for Axel 1</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPressureAxle1(Math.max(0, parseInt(pressureAxle1) - 1).toString())}
                  className="bg-black text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={pressureAxle1}
                  onChange={(e) => setPressureAxle1(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-center"
                  placeholder="0"
                />
                <span className="text-gray-600 text-sm w-12">PSI</span>
                <button
                  onClick={() => setPressureAxle1(((parseInt(pressureAxle1) || 0) + 1).toString())}
                  className="bg-black text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Recommended Pressure for Axel 2 */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">Recommended Pressure for Axel 2</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPressureAxle2(Math.max(0, (parseInt(pressureAxle2) || 0) - 1).toString())}
                  className="bg-black text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={pressureAxle2}
                  onChange={(e) => setPressureAxle2(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-center"
                  placeholder="0"
                />
                <span className="text-gray-600 text-sm w-12">PSI</span>
                <button
                  onClick={() => setPressureAxle2(((parseInt(pressureAxle2) || 0) + 1).toString())}
                  className="bg-black text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 shrink-0">
          <button className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors mb-2">
            Submit
          </button>
          <button className="w-full text-black text-center py-2 hover:text-gray-700 transition-colors">
            Cancel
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

export default Screen13


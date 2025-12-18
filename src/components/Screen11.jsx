import { useState } from 'react'
import { ArrowLeft, Search, Filter, Truck } from 'lucide-react'

function Screen11() {
  const [searchQuery, setSearchQuery] = useState('')

  const vehicles = [
    {
      id: '#4032',
      make: 'Volvo',
      model: 'L150H',
      axel: '2 Axel 4 Tyres',
      type: 'LOADER'
    },
    {
      id: '#5091',
      make: 'Volvo',
      model: 'L150H',
      axel: '2 Axel 0 Tyres',
      type: 'LOADER'
    },
    {
      id: '1422',
      make: 'Caterpillar',
      model: '988H',
      axel: '2 Axel 0 Tyres',
      type: 'LOADER'
    },
    {
      id: '2160',
      make: 'Volvo',
      model: 'L120G',
      axel: '2 Axel 4 Tyres',
      type: 'LOADER'
    },
    {
      id: '2345',
      make: 'Bell',
      model: 'B17C',
      axel: '3 Axel 0 Tyres',
      type: 'ADT'
    },
    {
      id: '6306',
      make: 'Komatsu',
      model: 'WA800-3',
      axel: '2 Axel 0 Tyres',
      type: 'LOADER'
    }
  ]

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
      {/* Header */}
      <header className="bg-black text-white px-4 py-3 flex items-center justify-between shrink-0">
        <button className="text-white">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-semibold">All Vehicles</h1>
        <div className="w-6"></div>
      </header>

      <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
        {/* Search Bar */}
        <div className="px-4 py-3 bg-white border-b border-gray-200">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter Vehicles"
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <Filter className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Vehicle List */}
        <div className="flex-1 bg-gray-50 p-4 space-y-3 pb-24">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-blue-50 rounded-lg p-4 shadow-sm border border-blue-100"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-black font-semibold text-base mb-1">{vehicle.id}</h3>
                  <p className="text-gray-700 text-sm mb-1">
                    Make: <span className="font-medium">{vehicle.make}</span>
                  </p>
                  <p className="text-gray-700 text-sm mb-1">
                    Model: <span className="font-medium">{vehicle.model}</span>
                  </p>
                  <p className="text-gray-700 text-sm">
                    Axel: <span className="font-medium">{vehicle.axel}</span>
                  </p>
                </div>
                <div className="ml-4 flex-shrink-0 text-center">
                  <div className="text-gray-400 text-xs mb-1">Icon Unavailable</div>
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                    <Truck className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-700 font-semibold text-xs uppercase">{vehicle.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create New Vehicle Button and FAB */}
      <div className="absolute bottom-20 right-4 z-10 flex flex-col items-end gap-3">
        <button className="bg-red-500 text-white px-4 py-3 rounded-lg font-semibold shadow-lg hover:bg-red-600 transition-colors">
          Create New Vehicle
        </button>
        <button className="w-14 h-14 bg-black text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors">
          <Truck className="w-6 h-6 text-yellow-400" />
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

export default Screen11


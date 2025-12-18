import { useState } from 'react'
import { Search, Plus, Trash2, ChevronLeft, ChevronRight, UserPlus } from 'lucide-react'

function Screen16() {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  const totalItems = 104

  const users = [
    { id: 'AA33869', role: '', grandParent: '', firstName: '', middleName: '', lastName: '', email: '', countryCode: '', phone: '', updatedDate: '14/06/2021' },
    { id: 'AC04141', role: '', grandParent: '', firstName: '', middleName: '', lastName: '', email: '', countryCode: '', phone: '', updatedDate: '20/04/2022' },
    { id: 'AC48461', role: '', grandParent: '', firstName: '', middleName: '', lastName: '', email: '', countryCode: '', phone: '', updatedDate: '05/04/2022' },
    { id: 'adsahil', role: 'EMTADMIN', grandParent: '', firstName: 'Sahil', middleName: 'balkrishna', lastName: 'Jadhav', email: '', countryCode: '+91', phone: '7977952905', updatedDate: '09/06/2025' },
    { id: 'casahil', role: 'EMTCADMIN', grandParent: '14', firstName: 'Sahil', middleName: 'jadhav', lastName: 'Jadhav', email: '', countryCode: '+91', phone: '7977952905', updatedDate: '05/09/2025' },
    { id: 'catest', role: 'EMTCADMIN', grandParent: '4', firstName: 'Akash', middleName: 'vouser', lastName: 'Jha', email: '', countryCode: '+91', phone: '07506869484', updatedDate: '16/06/2021' },
    { id: 'CTHOGRI', role: '', grandParent: '', firstName: '', middleName: '', lastName: '', email: '', countryCode: '', phone: '', updatedDate: '27/03/2025' },
    { id: 'EMT_CAdmin_07', role: 'EMTADMIN', grandParent: '16', firstName: 'emTrackCADMIN_07', middleName: 'I', lastName: 'IRALFAB', email: '', countryCode: '+1', phone: '1234567890', updatedDate: '27/03/2025' },
    { id: 'EMT_CAdmin_07_user01', role: 'EMTUSER', grandParent: '16', firstName: 'userfromCADMIN07', middleName: 'I', lastName: 'underCAdmin07', email: '', countryCode: '+63', phone: '1234567890', updatedDate: '03/04/2025' },
    { id: 'EMT_CAdmin_07_user02', role: 'EMTUSER', grandParent: '16', firstName: 'User02FromCADMIN07', middleName: 'I', lastName: 'underCAdmin07', email: '', countryCode: '+63', phone: '1234567890', updatedDate: '03/04/2025' }
  ]

  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
        {/* Header */}
        <header className="bg-black text-white px-4 py-3 shrink-0">
          <h1 className="text-white text-lg font-semibold text-center">USER MANAGEMENT</h1>
        </header>

        <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Action Bar */}
          <div className="bg-white px-4 py-3 border-b border-gray-200 space-y-3">
            <button className="w-full bg-red-500 text-white py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors">
              <Plus size={20} />
              CREATE USER
            </button>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search User"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>

          {/* User Cards (Mobile View) */}
          <div className="bg-white p-4 space-y-3 pb-6">
            {users.map((user, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-black text-sm">{user.id}</span>
                      {user.role && (
                        <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">{user.role}</span>
                      )}
                    </div>
                    {user.grandParent && (
                      <div className="flex items-center gap-1 mb-1">
                        <UserPlus size={14} className="text-black" />
                        <span className="text-xs text-gray-600">{user.grandParent}</span>
                      </div>
                    )}
                    {(user.firstName || user.middleName || user.lastName) && (
                      <p className="text-sm text-gray-700">
                        {[user.firstName, user.middleName, user.lastName].filter(Boolean).join(' ')}
                      </p>
                    )}
                    {(user.countryCode || user.phone) && (
                      <p className="text-xs text-gray-600">
                        {user.countryCode} {user.phone}
                      </p>
                    )}
                    {user.updatedDate && (
                      <p className="text-xs text-gray-500 mt-1">Updated: {user.updatedDate}</p>
                    )}
                  </div>
                  <button className="text-red-500 hover:text-red-600 p-1">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 shrink-0">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm text-gray-700">
              {startIndex}-{endIndex} of {totalItems}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(Math.ceil(totalItems / itemsPerPage), currentPage + 1))}
              disabled={currentPage >= Math.ceil(totalItems / itemsPerPage)}
              className="p-2 text-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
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

export default Screen16


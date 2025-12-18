import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight, Check } from 'lucide-react'

function Screen17() {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  const totalItems = 10

  const grandparentAccounts = [
    { id: 4, name: 'EMTTST_ADMIN Accounts', ownedBy: 'EMTTST_ADMIN', createdBy: 'EMTTST_ADMIN', createDate: '16/12/2024', updatedBy: 'EMTTST_ADMIN', updateDate: '16/12/2024', isActive: true },
    { id: 8, name: 'EMTTST_ADMIN Accounts1', ownedBy: 'IRALFAB', createdBy: 'IRALFAB', createDate: '17/12/2024', updatedBy: 'IRALFAB', updateDate: '17/12/2024', isActive: true },
    { id: 13, name: 'QA Test Accounts', ownedBy: 'IRALFAB', createdBy: 'IRALFAB', createDate: '06/03/2025', updatedBy: 'IRALFAB', updateDate: '06/03/2025', isActive: true },
    { id: 14, name: 'RC Accounts', ownedBy: 'RC_EMTCADMIN_03', createdBy: 'sahil', createDate: '27/03/2025', updatedBy: 'sahil', updateDate: '27/03/2025', isActive: true },
    { id: 15, name: 'GP_AccountTest_EMTCADMIN_03', ownedBy: 'RC_EMTCADMIN_03', createdBy: 'sahil', createDate: '27/03/2025', updatedBy: 'sahil', updateDate: '27/03/2025', isActive: true },
    { id: 16, name: 'GP_AccountTest_EMTCADMIN_07', ownedBy: 'EMT_CAdmin_07', createdBy: 'sahil', createDate: '05/06/2025', updatedBy: 'sahil', updateDate: '05/06/2025', isActive: true },
    { id: 17, name: 'gasahil', ownedBy: 'sahil', createdBy: 'sahil', createDate: '03/07/2025', updatedBy: 'sahil', updateDate: '03/07/2025', isActive: true },
    { id: 18, name: 'Prakash', ownedBy: 'Prakashcheckexplore', createdBy: 'NDANSAN', createDate: '09/12/2025', updatedBy: 'NDANSAN', updateDate: '09/12/2025', isActive: true },
    { id: 19, name: 'PrakashClientAdmin', ownedBy: 'PrakashClient', createdBy: 'NDANSAN', createDate: '09/12/2025', updatedBy: 'NDANSAN', updateDate: '09/12/2025', isActive: true },
    { id: 20, name: 'dasdsa', ownedBy: 'saddas', createdBy: 'NDANSAN', createDate: '09/12/2025', updatedBy: 'NDANSAN', updateDate: '09/12/2025', isActive: true }
  ]

  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
        {/* Header */}
        <header className="bg-black text-white px-4 py-3 shrink-0">
          <button className="bg-black text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
            <span>GRANDPARENT ACCOUNT OPTIONS</span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Search Bar */}
          <div className="bg-white px-4 py-3 border-b border-gray-200">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Grandparent"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>

          {/* Grandparent Account Cards (Mobile View) */}
          <div className="bg-white p-4 space-y-3 pb-6">
            {grandparentAccounts.map((account, index) => (
              <div key={account.id} className={`bg-white border border-gray-200 rounded-lg p-3 space-y-2 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-black text-sm">ID: {account.id}</span>
                      {account.isActive && (
                        <div className="flex items-center gap-1">
                          <Check size={16} className="text-green-500" />
                          <span className="text-xs text-green-600">Active</span>
                        </div>
                      )}
                    </div>
                    <p className="font-medium text-black text-sm mb-1">{account.name}</p>
                    <div className="space-y-1 text-xs text-gray-600">
                      <p><span className="font-medium">Owned By:</span> {account.ownedBy}</p>
                      <p><span className="font-medium">Created By:</span> {account.createdBy}</p>
                      <p><span className="font-medium">Create Date:</span> {account.createDate}</p>
                      <p><span className="font-medium">Updated By:</span> {account.updatedBy}</p>
                      <p><span className="font-medium">Update Date:</span> {account.updateDate}</p>
                    </div>
                  </div>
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

export default Screen17


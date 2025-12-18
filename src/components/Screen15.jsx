import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

function Screen15() {
  const [currentStep, setCurrentStep] = useState(1)
  const [accountType, setAccountType] = useState('OWNED')
  const [grandparentAccountName, setGrandparentAccountName] = useState('')
  const [parentAccount, setParentAccount] = useState('10768: 05 CBA (Cre Rians)')
  const [grandparentAccount, setGrandparentAccount] = useState('4: EMTTST_ADMIN Accounts')

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-black mb-2">Create Grandparent Account</h2>
              <p className="text-gray-600 italic text-sm mb-4">
                Create a new grandparent account to manage multiple parent accounts.
              </p>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Account Type</label>
              <input
                type="text"
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Grandparent Account Name</label>
              <input
                type="text"
                value={grandparentAccountName}
                onChange={(e) => setGrandparentAccountName(e.target.value)}
                placeholder="Grandparent Account Name"
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-black mb-2">Assign Grandparent Account on Parent Account</h2>
              <p className="text-gray-600 italic text-sm mb-4">
                Assign an existing grandparent account to a parent account.
              </p>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Parent Account</label>
              <div className="relative">
                <select
                  value={parentAccount}
                  onChange={(e) => setParentAccount(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="10768: 05 CBA (Cre Rians)">10768: 05 CBA (Cre Rians)</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Grandparent Account</label>
              <div className="relative">
                <select
                  value={grandparentAccount}
                  onChange={(e) => setGrandparentAccount(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="4: EMTTST_ADMIN Accounts">4: EMTTST_ADMIN Accounts</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden md:min-h-screen md:bg-gray-100 md:items-center md:justify-center md:p-4 relative">
      <div className="w-full h-full md:max-w-[428px] md:h-[90vh] bg-white flex flex-col md:shadow-lg md:rounded-lg overflow-hidden relative">
        {/* Header */}
        <header className="bg-black text-white px-4 py-3 shrink-0">
          <h1 className="text-white text-lg font-semibold text-center">GRANDPARENT ACCOUNT INFORMATION</h1>
        </header>

        {/* Progress Indicator */}
        <div className="bg-white px-4 py-4 border-b border-gray-200 shrink-0">
          <div className="flex items-center">
            {/* Step 1 */}
            <div className="flex flex-col items-center flex-1 relative">
              <span className="text-gray-600 text-xs mb-2">create account</span>
              <div className="relative">
                <div className="w-8 h-8 bg-gray-300 flex items-center justify-center relative z-10">
                  <span className="text-gray-700 text-sm font-semibold">1</span>
                </div>
                <div className="absolute left-full top-0 w-0 h-0 border-t-[16px] border-t-transparent border-b-[16px] border-b-transparent border-l-[12px] border-l-gray-300 z-20"></div>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center flex-1 relative -ml-3">
              <span className="text-gray-600 text-xs mb-2">assign account</span>
              <div className="relative">
                <div className="w-8 h-8 bg-gray-300 flex items-center justify-center relative z-10">
                  <span className="text-gray-700 text-sm font-semibold">2</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
          {/* Content Area */}
          <div className="bg-white p-4 pb-6">
            {/* Description */}
            <div className="mb-4">
              <p className="text-gray-600 text-sm">
                Grandparent Account act as the main account of multiple list of parent account.
              </p>
            </div>

            {renderStepContent()}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white px-4 py-4 border-t border-gray-200 shrink-0 space-y-3">
          <button
            onClick={() => {
              if (currentStep < 2) {
                setCurrentStep(currentStep + 1)
              }
            }}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
          >
            {currentStep === 2 ? 'ASSIGN' : 'NEXT'}
          </button>
          <button className="w-full bg-white text-gray-700 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 transition-colors">
            CANCEL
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

export default Screen15


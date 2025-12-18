import { useState } from 'react'

function Screen3() {
  const [originalTread, setOriginalTread] = useState('')
  const [removeAt, setRemoveAt] = useState('0')
  const [purchaseTread, setPurchaseTread] = useState('')
  const [outsideA, setOutsideA] = useState('0')
  const [insideC, setInsideC] = useState('0')
  const [repairCost, setRepairCost] = useState('0')
  const [numberOfRetreads, setNumberOfRetreads] = useState('0')
  const [retreadCost, setRetreadCost] = useState('0')
  const [warrantyAdjustment, setWarrantyAdjustment] = useState('0')
  const [costAdjustment, setCostAdjustment] = useState('0')
  const [soldAmount, setSoldAmount] = useState('0')

  // Calculate Net Cost: a - b + c + d + e + f - g - h
  // Assuming: a = outsideA, b = removeAt, c = insideC, d = repairCost, e = retreadCost, f = warrantyAdjustment, g = costAdjustment, h = soldAmount
  const calculateNetCost = () => {
    const a = parseFloat(outsideA) || 0
    const b = parseFloat(removeAt) || 0
    const c = parseFloat(insideC) || 0
    const d = parseFloat(repairCost) || 0
    const e = parseFloat(retreadCost) || 0
    const f = parseFloat(warrantyAdjustment) || 0
    const g = parseFloat(costAdjustment) || 0
    const h = parseFloat(soldAmount) || 0
    return a - b + c + d + e + f - g - h
  }

  const netCost = calculateNetCost()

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
        {/* Selected parent account */}
        <div className="bg-white px-4 py-3 border-b border-gray-200">
          <p className="text-xs text-gray-600 mb-1">Selected parent account</p>
          <p className="text-black font-medium">Daves Test - Daves Test</p>
        </div>

        {/* Progress Indicator */}
        <div className="bg-white px-4 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {/* Step 1 - Completed */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-500">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1 h-1 mx-2 bg-green-500" />
            </div>

            {/* Step 2 - Completed */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-500">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1 h-1 mx-2 bg-green-500" />
            </div>

            {/* Step 3 - Current */}
            <div className="flex items-center flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-yellow-400 text-black">
                3
              </div>
              <div className="flex-1 h-1 mx-2 bg-gray-200" />
            </div>

            {/* Step 4 */}
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold bg-gray-200 text-gray-600">
                4
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white px-6 py-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-8">Tread Depth(/32)</h2>
          
          <div className="flex flex-col gap-6">
            {/* Original Tread */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Original Tread <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={originalTread}
                onChange={(e) => setOriginalTread(e.target.value)}
                placeholder="Enter Original Tread"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Remove At */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Remove At <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={removeAt}
                  onChange={(e) => setRemoveAt(e.target.value)}
                  placeholder="Enter Remove At"
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent pr-10"
                />
                {removeAt && (
                  <button
                    onClick={() => setRemoveAt('')}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Purchase Tread */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Purchase Tread
              </label>
              <input
                type="text"
                value={purchaseTread}
                onChange={(e) => setPurchaseTread(e.target.value)}
                placeholder="Enter Purchased Tread"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Outside(a) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Outside(a) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={outsideA}
                onChange={(e) => setOutsideA(e.target.value)}
                placeholder="Enter Outside(a)"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Inside(c) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Inside(c) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={insideC}
                onChange={(e) => setInsideC(e.target.value)}
                placeholder="Enter Inside(c)"
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Repair Cost (d) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Repair Cost (d)
              </label>
              <input
                type="text"
                value={repairCost}
                onChange={(e) => setRepairCost(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Number Of Retreads */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Number Of Retreads
              </label>
              <input
                type="text"
                value={numberOfRetreads}
                onChange={(e) => setNumberOfRetreads(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Retread Cost (e) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Retread Cost (e)
              </label>
              <input
                type="text"
                value={retreadCost}
                onChange={(e) => setRetreadCost(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Warranty Adjustment (f) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Warranty Adjustment (f)
              </label>
              <input
                type="text"
                value={warrantyAdjustment}
                onChange={(e) => setWarrantyAdjustment(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Cost Adjustment (g) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Cost Adjustment (g)
              </label>
              <input
                type="text"
                value={costAdjustment}
                onChange={(e) => setCostAdjustment(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Sold Amount (h) */}
            <div>
              <label className="block text-base font-medium text-gray-700 mb-2">
                Sold Amount (h)
              </label>
              <input
                type="text"
                value={soldAmount}
                onChange={(e) => setSoldAmount(e.target.value)}
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>

            {/* Net Cost */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-base font-medium text-gray-700">
                  Net Cost
                </label>
                <span className="text-sm text-gray-500">Net Cost = a - b + c + d + e + f - g - h</span>
              </div>
              <input
                type="text"
                value={netCost}
                readOnly
                className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-semibold"
              />
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 space-y-4 pb-6">
            <button className="w-full bg-red-500 text-white py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors">
              Next
            </button>
            <button className="w-full bg-white text-black border-2 border-black py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="w-full text-black text-lg font-medium hover:underline">
              Cancel
            </button>
          </div>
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

export default Screen3


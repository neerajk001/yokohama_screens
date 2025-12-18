import { useState } from 'react'
import { ChevronDown, Eye, EyeOff } from 'lucide-react'

function Screen14() {
  const [currentStep, setCurrentStep] = useState(1)
  const [username, setUsername] = useState('sahil')
  const [password, setPassword] = useState('••••••••••')
  const [userRole, setUserRole] = useState('EMTUSER')
  const [showPassword, setShowPassword] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [middleName, setMiddleName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [lastName, setLastName] = useState('')
  const [country, setCountry] = useState('USA and Canada')
  const [userLanguage, setUserLanguage] = useState('English(US/Canada)')
  const [measurementSystem, setMeasurementSystem] = useState('Imperial')
  const [pressureUnit, setPressureUnit] = useState('KPA')

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-black mb-2">LOGIN INFO</h2>
              <p className="text-gray-600 italic text-sm mb-4">
                Input your login credentials that will be used in next time you login.
              </p>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black pr-10"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">User Role</label>
              <div className="relative">
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="EMTUSER">EMTUSER</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-black mb-2">PERSONAL DETAILS</h2>
              <p className="text-gray-600 italic text-sm mb-4">
                This will be used as your profile when using the application.
              </p>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Middle Name</label>
              <input
                type="text"
                value={middleName}
                onChange={(e) => setMiddleName(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Phone Number</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Country</label>
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="USA and Canada">USA and Canada</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-black mb-2">USER PREFERENCE</h2>
              <p className="text-gray-600 italic text-sm mb-4">
                This part set your initial preferences related to the application.
              </p>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">User Language</label>
              <div className="relative">
                <select
                  value={userLanguage}
                  onChange={(e) => setUserLanguage(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="English(US/Canada)">English(US/Canada)</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Measurement System</label>
              <div className="relative">
                <select
                  value={measurementSystem}
                  onChange={(e) => setMeasurementSystem(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="Imperial">Imperial</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-1">Pressure Unit</label>
              <div className="relative">
                <select
                  value={pressureUnit}
                  onChange={(e) => setPressureUnit(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black appearance-none"
                >
                  <option value="KPA">KPA</option>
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
          <h1 className="text-white text-lg font-semibold text-center">user</h1>
        </header>

        {/* Progress Indicator */}
        <div className="bg-white px-4 py-4 border-b border-gray-200 shrink-0">
          <div className="flex items-center">
            {/* Step 1 */}
            <div className="flex flex-col items-center flex-1 relative">
              <span className="text-gray-600 text-xs mb-2">login info</span>
              <div className="relative">
                <div className="w-8 h-8 bg-gray-300 flex items-center justify-center relative z-10">
                  <span className="text-gray-700 text-sm font-semibold">1</span>
                </div>
                <div className="absolute left-full top-0 w-0 h-0 border-t-[16px] border-t-transparent border-b-[16px] border-b-transparent border-l-[12px] border-l-gray-300 z-20"></div>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center flex-1 relative -ml-3">
              <span className="text-gray-600 text-xs mb-2">personal detail</span>
              <div className="relative">
                <div className="w-8 h-8 bg-gray-300 flex items-center justify-center relative z-10">
                  <span className="text-gray-700 text-sm font-semibold">2</span>
                </div>
                <div className="absolute left-full top-0 w-0 h-0 border-t-[16px] border-t-transparent border-b-[16px] border-b-transparent border-l-[12px] border-l-gray-300 z-20"></div>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col items-center flex-1 relative -ml-3">
              <span className="text-gray-600 text-xs mb-2">user prefernce</span>
              <div className="relative">
                <div className="w-8 h-8 bg-gray-300 flex items-center justify-center relative z-10">
                  <span className="text-gray-700 text-sm font-semibold">3</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto min-h-0" style={{ WebkitOverflowScrolling: 'touch' }}>
          <div className="bg-white p-4 pb-6">
            {renderStepContent()}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white px-4 py-4 border-t border-gray-200 shrink-0 space-y-3">
          <button
            onClick={() => {
              if (currentStep < 3) {
                setCurrentStep(currentStep + 1)
              }
            }}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
          >
            {currentStep === 3 ? 'CREATE' : 'NEXT'}
          </button>
          <button className="w-full bg-white text-gray-700 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 transition-colors">
            CANCEL
          </button>
        </div>
      </div>
    </div>
  )
}

export default Screen14


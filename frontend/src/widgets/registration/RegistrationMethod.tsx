'use client'

import { useAppDispatch } from '../../shared/lib/redux'
import { setRegistrationStep } from '../../features/auth/model/authSlice'

export const RegistrationMethod = () => {
  const dispatch = useAppDispatch()

  const handleMethodSelect = (method: 'phone' | 'email') => {
    dispatch(setRegistrationStep(2))
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">Join Devora</h2>
      <div className="space-y-4">
        <button
          onClick={() => handleMethodSelect('phone')}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Continue with Phone
        </button>
        <button
          onClick={() => handleMethodSelect('email')}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Continue with Email
        </button>
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-gray-800 text-white py-2 px-4 rounded-md hover:bg-gray-900 transition-colors">
            GitHub
          </button>
          <button className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors">
            Google
          </button>
        </div>
      </div>
    </div>
  )
}
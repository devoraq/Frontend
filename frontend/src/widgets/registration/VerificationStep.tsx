'use client'

import { useState } from 'react'
import { useAppDispatch } from '../../shared/lib/redux'
import { setRegistrationStep, setUser } from '../../features/auth/model/authSlice'

export const VerificationStep = () => {
  const dispatch = useAppDispatch()
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleBack = () => {
    dispatch(setRegistrationStep(2))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock user data after successful verification
      const mockUser = {
        id: '1',
        email: 'user@example.com',
        phone: '+1234567890',
        name: 'New User',
        role: 'user' as const,
        isVerified: true,
      }

      dispatch(setUser(mockUser))
      
    } catch (error) {
      console.error('Verification error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <button
          onClick={handleBack}
          className="flex items-center text-gray-600 hover:text-gray-800 mr-4"
        >
          ← Back
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Verify Your Account</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Verification Code
          </label>
          <input
            type="text"
            placeholder="Enter verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
          <p className="text-sm text-gray-500 mt-1">
            Enter the 6-digit code sent to your email/phone
          </p>
        </div>

        <button
          type="submit"
          disabled={!code || isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Verifying...' : 'Verify Account'}
        </button>
      </form>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600 text-center">
          <strong>Demo note:</strong> Enter any code to proceed
        </p>
      </div>
    </div>
  )
}
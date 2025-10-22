'use client'

import { useState } from 'react'
import { useAppDispatch } from '../../shared/lib/redux'
import { setRegistrationStep } from '../../features/auth/model/authSlice'

export const PhoneEmailStep = () => {
  const dispatch = useAppDispatch()
  const [method, setMethod] = useState<'phone' | 'email'>('email')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleBack = () => {
    dispatch(setRegistrationStep(1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      dispatch(setRegistrationStep(3))
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid = () => {
    if (method === 'phone') {
      return phone.length >= 10
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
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
        <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
      </div>

      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setMethod('phone')}
          className={`flex-1 py-2 px-4 text-center font-medium ${
            method === 'phone'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Phone
        </button>
        <button
          onClick={() => setMethod('email')}
          className={`flex-1 py-2 px-4 text-center font-medium ${
            method === 'email'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Email
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {method === 'phone' ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        )}

        <button
          type="submit"
          disabled={!isFormValid() || isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Sending Code...' : 'Send Verification Code'}
        </button>
      </form>
    </div>
  )
}
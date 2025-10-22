'use client'

import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../src/shared/lib/redux'
import { setRegistrationStep } from '../../src/features/auth/model/authSlice'
import { RegistrationMethod } from '../../src/widgets/registration/RegistrationMethod'
import { PhoneEmailStep } from '../../src/widgets/registration/PhoneEmailStep'
import { VerificationStep } from '../../src/widgets/registration/VerificationStep'
import { Layout } from '../../src/shared/ui/Layout'

export default function RegisterPage() {
  const dispatch = useAppDispatch()
  const { registrationStep } = useAppSelector((state) => state.auth)
  
  const renderStep = () => {
    switch (registrationStep) {
      case 1:
        return <RegistrationMethod />
      case 2:
        return <PhoneEmailStep />
      case 3:
        return <VerificationStep />
      default:
        return <RegistrationMethod />
    }
  }

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8">
        <div className="max-w-md w-full space-y-8">
          {renderStep()}
        </div>
      </div>
    </Layout>
  )
}
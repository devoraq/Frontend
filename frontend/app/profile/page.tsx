'use client'

import { withAuth } from '../../src/shared/lib/guards'
import { useAuth } from '../../src/features/auth/lib/hooks'
import { Layout } from '../../src/shared/ui/Layout'

function ProfilePage() {
  const { user } = useAuth()

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile</h1>
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">User Information</h2>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Phone:</strong> {user?.phone}</p>
            <p><strong>Role:</strong> {user?.role}</p>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default withAuth(ProfilePage)
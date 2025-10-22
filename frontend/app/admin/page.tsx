'use client'

import { withAuth } from '../../src/shared/lib/guards'
import { Layout } from '../../src/shared/ui/Layout'

function AdminPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Users</h3>
              <p className="text-gray-600">Manage platform users</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Analytics</h3>
              <p className="text-gray-600">View platform statistics</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Settings</h3>
              <p className="text-gray-600">Platform configuration</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default withAuth(AdminPage, true) // true - требует прав админа
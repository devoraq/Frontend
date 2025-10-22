import { Layout } from '../../src/shared/ui/Layout'

export default function UnauthorizedPage() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">401</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Unauthorized Access
          </h2>
          <p className="text-gray-600 mb-8">
            Please log in to access this page.
          </p>
          <a
            href="/login"
            className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
          >
            Go to Login
          </a>
        </div>
      </div>
    </Layout>
  )
}
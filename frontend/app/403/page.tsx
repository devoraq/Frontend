import { Layout } from '../../src/shared/ui/Layout'

export default function ForbiddenPage() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">403</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Access Forbidden
          </h2>
          <p className="text-gray-600 mb-8">
            You don't have permission to access this page.
          </p>
          <a
            href="/"
            className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700"
          >
            Go Home
          </a>
        </div>
      </div>
    </Layout>
  )
}
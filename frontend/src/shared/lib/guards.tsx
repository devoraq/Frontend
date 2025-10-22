'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../features/auth/lib/hooks'

export const withAuth = <P extends object>(
  Component: React.ComponentType<P>,
  requireAdmin: boolean = false
) => {
  return function ProtectedRoute(props: P) {
    const { isAuthenticated, isAdmin, isLoading } = useAuth()
    const router = useRouter()

    useEffect(() => {
      if (!isLoading) {
        if (!isAuthenticated) {
          router.push('/401')
          return
        }
        
        if (requireAdmin && !isAdmin) {
          router.push('/403')
          return
        }
      }
    }, [isAuthenticated, isAdmin, isLoading, router])

    if (isLoading) {
      return <div>Loading...</div>
    }

    if (!isAuthenticated || (requireAdmin && !isAdmin)) {
      return null
    }

    return <Component {...props} />
  }
}
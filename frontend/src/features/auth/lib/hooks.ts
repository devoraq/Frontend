import { useAppSelector, useAppDispatch } from '../../../shared/lib/redux'
import { logout } from '../model/authSlice'

export const useAuth = () => {
  const { user, isAuthenticated, isLoading } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()
  
  const handleLogout = () => {
    dispatch(logout())
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin: user?.role === 'admin',
    logout: handleLogout,
  }
}
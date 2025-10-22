import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface User {
  id: string
  email: string
  phone: string
  name: string
  role: 'user' | 'admin'
  isVerified: boolean
}

interface RegistrationData {
  method: 'phone' | 'email'
  countryCode: string
  phone: string
  email: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  registrationStep: number
  registrationData: RegistrationData | null
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  registrationStep: 1,
  registrationData: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.registrationStep = 1
      state.registrationData = null
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setRegistrationStep: (state, action: PayloadAction<number>) => {
      state.registrationStep = action.payload
    },
    setRegistrationData: (state, action: PayloadAction<RegistrationData>) => {
      state.registrationData = action.payload
    },
    clearRegistrationData: (state) => {
      state.registrationData = null
      state.registrationStep = 1
    },
  },
})

export const { 
  setUser, 
  logout, 
  setLoading, 
  setRegistrationStep, 
  setRegistrationData,
  clearRegistrationData 
} = authSlice.actions

export default authSlice.reducer
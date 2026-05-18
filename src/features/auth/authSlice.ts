import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type AuthState = {
  address?: string | null
  connected: boolean
}

const initialState: AuthState = {
  address: null,
  connected: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    connect(state, action: PayloadAction<string>) {
      state.address = action.payload
      state.connected = true
    },
    disconnect(state) {
      state.address = null
      state.connected = false
    }
  }
})

export const { connect, disconnect } = authSlice.actions
export default authSlice.reducer

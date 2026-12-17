import { createSlice } from '@reduxjs/toolkit'

// Exercise 7.13 (Redux step 4): signed-in user in the Redux store.
const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    setUser(state, action) {
      return action.payload
    },
    clearUser() {
      return null
    },
  },
})

export const { setUser, clearUser } = userSlice.actions
export default userSlice.reducer

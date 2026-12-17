import { createSlice } from '@reduxjs/toolkit'
import userService from '../services/users'

// Exercises 7.14-7.15: all users (with their blogs) for the users views.
const usersSlice = createSlice({
  name: 'users',
  initialState: [],
  reducers: {
    setUsers(state, action) {
      return action.payload
    },
  },
})

export const { setUsers } = usersSlice.actions

export const initializeUsers = () => async (dispatch) => {
  dispatch(setUsers(await userService.getAll()))
}

export default usersSlice.reducer

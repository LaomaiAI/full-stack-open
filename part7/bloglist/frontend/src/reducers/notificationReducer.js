import { createSlice } from '@reduxjs/toolkit'

// Exercise 7.10 (Redux step 1): notification data in the Redux store.
const notificationSlice = createSlice({
  name: 'notification',
  initialState: { message: '', type: 'success' },
  reducers: {
    setNotification(state, action) {
      return action.payload
    },
    clearNotification() {
      return { message: '', type: 'success' }
    },
  },
})

export const { setNotification, clearNotification } = notificationSlice.actions

let timeoutId = null
export const showNotification = (message, type = 'success', seconds = 5) => {
  return (dispatch) => {
    dispatch(setNotification({ message, type }))
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = setTimeout(() => dispatch(clearNotification()), seconds * 1000)
  }
}

export default notificationSlice.reducer

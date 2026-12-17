import { createSlice } from '@reduxjs/toolkit'

const initialState = { good: 0, ok: 0, bad: 0 }

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    incrementGood(state) { state.good += 1 },
    incrementOk(state) { state.ok += 1 },
    incrementBad(state) { state.bad += 1 },
    resetFeedback() { return initialState },
  },
})

export const { incrementGood, incrementOk, incrementBad, resetFeedback } = feedbackSlice.actions
export default feedbackSlice.reducer

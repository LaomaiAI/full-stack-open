import { create } from 'zustand'

const initialState = { good: 0, ok: 0, bad: 0 }

export const useFeedbackStore = create((set) => ({
  ...initialState,
  incrementGood: () => set((state) => ({ good: state.good + 1 })),
  incrementOk: () => set((state) => ({ ok: state.ok + 1 })),
  incrementBad: () => set((state) => ({ bad: state.bad + 1 })),
  resetFeedback: () => set(initialState),
}))

export default useFeedbackStore

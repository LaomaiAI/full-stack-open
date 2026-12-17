import { create } from 'zustand'

let timeoutId = null

export const useNotificationStore = create((set) => ({
  notification: '',
  setNotification: (message, seconds = 5) => {
    if (timeoutId) clearTimeout(timeoutId)
    set({ notification: message })
    timeoutId = setTimeout(() => set({ notification: '' }), seconds * 1000)
  },
  clearNotification: () => {
    if (timeoutId) clearTimeout(timeoutId)
    set({ notification: '' })
  },
}))

export default useNotificationStore

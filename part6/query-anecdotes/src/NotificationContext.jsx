import { createContext, useContext, useReducer, useRef } from 'react'

export const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET': return action.payload
    case 'CLEAR': return ''
    default: return state
  }
}

const NotificationContext = createContext(null)

export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, '')
  const timeoutRef = useRef(null)

  const notify = (message, seconds = 5) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    dispatch({ type: 'SET', payload: message })
    timeoutRef.current = setTimeout(() => dispatch({ type: 'CLEAR' }), seconds * 1000)
  }

  return (
    <NotificationContext.Provider value={{ notification, notify }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => useContext(NotificationContext)
export default NotificationContext

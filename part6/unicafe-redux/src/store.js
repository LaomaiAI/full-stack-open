import { configureStore } from '@reduxjs/toolkit'
import feedbackReducer from './reducers/feedbackReducer'

const store = configureStore({ reducer: { feedback: feedbackReducer } })
export default store

import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    setAnecdotes(state, action) { return action.payload },
    appendAnecdote(state, action) { state.push(action.payload) },
    voteAnecdote(state, action) {
      const anecdote = state.find(a => a.id === action.payload)
      if (anecdote) anecdote.votes += 1
    },
  },
})
export const { setAnecdotes, appendAnecdote, voteAnecdote } = anecdoteSlice.actions

export const initializeAnecdotes = () => async (dispatch) => {
  dispatch(setAnecdotes(await anecdoteService.getAll()))
}
export const createAnecdote = (content) => async (dispatch) => {
  dispatch(appendAnecdote(await anecdoteService.createNew(content)))
}
export const voteForAnecdote = (anecdote) => async (dispatch) => {
  await anecdoteService.update(anecdote.id, { ...anecdote, votes: anecdote.votes + 1 })
  dispatch(voteAnecdote(anecdote.id))
}
export default anecdoteSlice.reducer

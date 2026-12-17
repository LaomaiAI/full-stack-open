import { create } from 'zustand'
import anecdoteService from '../services/anecdotes.js'

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  setAnecdotes: (anecdotes) => set({ anecdotes }),
  appendAnecdote: (anecdote) =>
    set((state) => ({ anecdotes: state.anecdotes.concat(anecdote) })),
  voteAnecdote: (id) =>
    set((state) => ({
      anecdotes: state.anecdotes.map((a) =>
        a.id === id ? { ...a, votes: a.votes + 1 } : a),
    })),
  initializeAnecdotes: async () => {
    get().setAnecdotes(await anecdoteService.getAll())
  },
  createAnecdote: async (content) => {
    get().appendAnecdote(await anecdoteService.createNew(content))
  },
  voteForAnecdote: async (anecdote) => {
    await anecdoteService.update(anecdote.id, { ...anecdote, votes: anecdote.votes + 1 })
    get().voteAnecdote(anecdote.id)
  },
}))

export default useAnecdoteStore

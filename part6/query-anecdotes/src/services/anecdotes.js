import axios from 'axios'
const baseUrl = 'http://localhost:3001/anecdotes'
export const getAnecdotes = async () => (await axios.get(baseUrl)).data
export const createAnecdote = async (content) => (await axios.post(baseUrl, { content, votes: 0 })).data
export const updateAnecdote = async (anecdote) =>
  (await axios.put(`${baseUrl}/${anecdote.id}`, anecdote)).data

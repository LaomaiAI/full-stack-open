import { useAnecdoteStore } from '../stores/anecdoteStore'
import { useFilterStore } from '../stores/filterStore'
import { useNotificationStore } from '../stores/notificationStore'

const AnecdoteList = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const voteForAnecdote = useAnecdoteStore((state) => state.voteForAnecdote)
  const filter = useFilterStore((state) => state.filter)
  const setNotification = useNotificationStore((state) => state.setNotification)
  const visibleAnecdotes = [...anecdotes]
    .filter((a) => a.content.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => b.votes - a.votes)
  const vote = async (anecdote) => {
    await voteForAnecdote(anecdote)
    setNotification(`you voted '${anecdote.content}'`, 5)
  }
  return (
    <div>
      {visibleAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>has {anecdote.votes} <button onClick={() => vote(anecdote)}>vote</button></div>
        </div>
      ))}
    </div>
  )
}
export default AnecdoteList

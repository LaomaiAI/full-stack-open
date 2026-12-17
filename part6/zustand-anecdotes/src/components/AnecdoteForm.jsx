import { useAnecdoteStore } from '../stores/anecdoteStore'
import { useNotificationStore } from '../stores/notificationStore'

const AnecdoteForm = () => {
  const createAnecdote = useAnecdoteStore((state) => state.createAnecdote)
  const setNotification = useNotificationStore((state) => state.setNotification)
  const addAnecdote = async (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    await createAnecdote(content)
    setNotification(`you created '${content}'`, 5)
  }
  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div><input name="anecdote" /></div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}
export default AnecdoteForm

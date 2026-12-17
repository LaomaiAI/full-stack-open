import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, updateAnecdote } from '../services/anecdotes'
import { useNotification } from '../NotificationContext'

const AnecdoteList = () => {
  const queryClient = useQueryClient()
  const { notify } = useNotification()
  const voteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updated) => {
      const anecdotes = queryClient.getQueryData(['anecdotes']) || []
      queryClient.setQueryData(['anecdotes'],
        anecdotes.map(a => (a.id === updated.id ? updated : a)))
      notify(`you voted '${updated.content}'`, 5)
    },
  })
  const result = useQuery({ queryKey: ['anecdotes'], queryFn: getAnecdotes, retry: false })
  if (result.isLoading) return <div>loading data...</div>
  if (result.isError) return <div>anecdote service not available due to problems in server</div>
  const anecdotes = [...result.data].sort((a, b) => b.votes - a.votes)
  return (
    <div>
      {anecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>has {anecdote.votes}
            <button onClick={() => voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}
export default AnecdoteList

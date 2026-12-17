import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { ADD_BOOK, ALL_AUTHORS, ALL_BOOKS } from '../queries.js'

// 8.10: add book form; the views update after adding.
// 8.15: backend errors are shown via the notification component.
// 8.26: cache consistency - the update function inserts the new book
// into the cached allBooks result and refetchQueries refreshes
// allAuthors (a new author may have been created, bookCounts change).
export const updateBookCache = (cache, addedBook) => {
  const uniqById = (books) => {
    const seen = new Set()
    return books.filter((b) => {
      if (seen.has(b.id)) return false
      seen.add(b.id)
      return true
    })
  }
  try {
    cache.updateQuery({ query: ALL_BOOKS, variables: {} }, (data) => {
      if (!data) return data
      return { allBooks: uniqById([...data.allBooks, addedBook]) }
    })
  } catch {
    // allBooks not cached yet - nothing to update
  }
  // Also update any cached genre-filtered variants the book belongs to.
  for (const genre of addedBook.genres || []) {
    try {
      cache.updateQuery({ query: ALL_BOOKS, variables: { genre } }, (data) => {
        if (!data) return data
        return { allBooks: uniqById([...data.allBooks, addedBook]) }
      })
    } catch {
      // variant not cached
    }
  }
}

const BookForm = ({ show, setError }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [published, setPublished] = useState('')
  const [genre, setGenre] = useState('')
  const [genres, setGenres] = useState([])

  const [addBook] = useMutation(ADD_BOOK, {
    update: (cache, { data }) => {
      if (data?.addBook) updateBookCache(cache, data.addBook)
    },
    refetchQueries: [{ query: ALL_AUTHORS }],
    onError: (error) => {
      setError(error.graphQLErrors[0]?.message || error.message)
    },
  })

  if (!show) return null

  const submit = (event) => {
    event.preventDefault()
    addBook({
      variables: { title, author, published: parseInt(published, 10), genres },
    })
    setTitle('')
    setAuthor('')
    setPublished('')
    setGenres([])
    setGenre('')
  }

  const addGenre = () => {
    setGenres(genres.concat(genre))
    setGenre('')
  }

  return (
    <div>
      <h2>add book</h2>
      <form onSubmit={submit}>
        <div>
          title
          <input value={title} onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div>
          author
          <input value={author} onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div>
          published
          <input
            type="number"
            value={published}
            onChange={({ target }) => setPublished(target.value)}
          />
        </div>
        <div>
          <input value={genre} onChange={({ target }) => setGenre(target.value)} />
          <button onClick={addGenre} type="button">add genre</button>
        </div>
        <div>genres: {genres.join(' ')}</div>
        <button type="submit">create book</button>
      </form>
    </div>
  )
}

export default BookForm

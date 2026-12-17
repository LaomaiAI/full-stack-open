import { useState } from 'react'
import { useApolloClient, useSubscription } from '@apollo/client'
import Authors from './components/Authors.jsx'
import Books from './components/Books.jsx'
import BookForm, { updateBookCache } from './components/BookForm.jsx'
import LoginForm from './components/LoginForm.jsx'
import Recommended from './components/Recommended.jsx'
import Notify from './components/Notify.jsx'
import { ALL_AUTHORS, BOOK_ADDED } from './queries.js'

const App = () => {
  const [page, setPage] = useState('authors')
  const [errorMessage, setErrorMessage] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('library-user-token'))
  const client = useApolloClient()

  const notify = (message) => {
    setErrorMessage(message)
    setTimeout(() => setErrorMessage(null), 5000)
  }

  // 8.24: subscribe to new books - show a notification and update the
  // cache (allBooks via update function, allAuthors via refetch).
  useSubscription(BOOK_ADDED, {
    onData: ({ data, client: apolloClient }) => {
      const addedBook = data.data.bookAdded
      notify(`${addedBook.title} added`)
      updateBookCache(apolloClient.cache, addedBook)
      apolloClient.refetchQueries({ include: [ALL_AUTHORS] })
    },
  })

  // 8.18: logout clears the token and the Apollo cache.
  const logout = () => {
    setToken(null)
    localStorage.clear()
    client.resetStore()
    setPage('authors')
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        {token && <button onClick={() => setPage('add')}>add book</button>}
        {token && <button onClick={() => setPage('recommended')}>recommended</button>}
        {!token && <button onClick={() => setPage('login')}>login</button>}
        {token && <button onClick={logout}>logout</button>}
      </div>

      <Notify errorMessage={errorMessage} />

      <Authors show={page === 'authors'} token={token} setError={notify} />
      <Books show={page === 'books'} />
      <BookForm show={page === 'add'} setError={notify} />
      <Recommended show={page === 'recommended'} />
      <LoginForm
        show={page === 'login'}
        setToken={setToken}
        setError={notify}
        setPage={setPage}
      />
    </div>
  )
}

export default App

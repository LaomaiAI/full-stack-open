import { useState } from 'react'
import { useQuery } from '@apollo/client'
import { ALL_BOOKS } from '../queries.js'

// 8.8: books view
// 8.9: filter by genre with buttons
// 8.19: the filtering itself happens on the backend via allBooks(genre)
const Books = ({ show }) => {
  const [genre, setGenre] = useState(null)
  // Unfiltered query provides the full genre list for the buttons.
  const allResult = useQuery(ALL_BOOKS, { variables: {} })
  const result = useQuery(ALL_BOOKS, {
    variables: genre ? { genre } : {},
    skip: !genre,
  })

  if (!show) return null
  if (allResult.loading) return <div>loading...</div>

  const allBooks = allResult.data.allBooks
  const genres = [...new Set(allBooks.flatMap((b) => b.genres))]
  const books = genre ? (result.data ? result.data.allBooks : []) : allBooks

  return (
    <div>
      <h2>books</h2>
      {genre && <div>in genre <b>{genre}</b></div>}
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {genres.map((g) => (
          <button key={g} onClick={() => setGenre(g)}>{g}</button>
        ))}
        <button onClick={() => setGenre(null)}>all genres</button>
      </div>
    </div>
  )
}

export default Books

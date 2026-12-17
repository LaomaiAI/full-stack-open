import { useQuery } from '@apollo/client'
import { ALL_BOOKS, ME } from '../queries.js'

// 8.20: recommended view - books in the logged-in user's favorite genre.
// Filtering happens on the backend via allBooks(genre) (8.19).
const Recommended = ({ show }) => {
  const meResult = useQuery(ME, { skip: !show })
  const favoriteGenre = meResult.data?.me?.favoriteGenre
  const booksResult = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !show || !favoriteGenre,
  })

  if (!show) return null
  if (meResult.loading || booksResult.loading) return <div>loading...</div>
  if (!meResult.data?.me) return <div>login to see recommendations</div>

  const books = booksResult.data ? booksResult.data.allBooks : []

  return (
    <div>
      <h2>recommendations</h2>
      <div>books in your favorite genre <b>{favoriteGenre}</b></div>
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
    </div>
  )
}

export default Recommended

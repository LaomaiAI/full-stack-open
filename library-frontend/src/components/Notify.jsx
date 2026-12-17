// 8.15: notification area used for backend error messages and
// subscription (new book) notices.
const Notify = ({ errorMessage }) => {
  if (!errorMessage) return null
  return <div style={{ color: 'red', margin: '10px 0' }}>{errorMessage}</div>
}

export default Notify

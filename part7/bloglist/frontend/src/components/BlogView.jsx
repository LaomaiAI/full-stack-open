import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { addComment, deleteBlog, likeBlog } from '../reducers/blogReducer'
import { showNotification } from '../reducers/notificationReducer'

// Exercises 7.16 (blog view) and 7.18-7.19 (comments)
const BlogView = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [comment, setComment] = useState('')
  const blog = useSelector((state) => state.blogs.find((b) => b.id === id))
  const user = useSelector((state) => state.user)
  if (!blog) return null

  const handleLike = () => dispatch(likeBlog(blog))

  const handleRemove = async () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await dispatch(deleteBlog(blog.id))
      dispatch(showNotification(`blog ${blog.title} removed`))
      navigate('/')
    }
  }

  const handleComment = async (event) => {
    event.preventDefault()
    if (!comment.trim()) return
    await dispatch(addComment(blog.id, comment))
    setComment('')
  }

  const ownBlog = blog.user && user && blog.user.username === user.username

  return (
    <div className="card blog-view">
      <h2>
        {blog.title} {blog.author}
      </h2>
      <a href={blog.url}>{blog.url}</a>
      <p>
        {blog.likes} likes <button onClick={handleLike}>like</button>
      </p>
      {blog.user && <p>added by {blog.user.name}</p>}
      {ownBlog && <button onClick={handleRemove}>remove</button>}
      <h3>comments</h3>
      <form onSubmit={handleComment}>
        <input
          value={comment}
          name="Comment"
          onChange={({ target }) => setComment(target.value)}
        />{' '}
        <button type="submit">add comment</button>
      </form>
      <ul className="comment-list">
        {(blog.comments || []).map((c, index) => (
          <li key={index}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

export default BlogView

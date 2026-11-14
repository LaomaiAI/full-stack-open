import { useEffect, useRef, useState } from "react"
import { Container, List, ListItem, ListItemText, Typography } from "@mui/material"
import { Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom"
import Blog from "./components/Blog"
import BlogForm from "./components/BlogForm"
import LoginForm from "./components/LoginForm"
import Navigation from "./components/Navigation"
import Notification from "./components/Notification"
import blogService from "./services/blogs"
import loginService from "./services/login"

const BlogList = ({ blogs }) => {
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <Typography variant="h4" component="h2">
        blogs
      </Typography>
      <List>
        {sortedBlogs.map((blog) => (
          <ListItem key={blog.id} divider>
            <ListItemText primary={<Link to={`/blogs/${blog.id}`}>{`${blog.title} ${blog.author}`}</Link>} />
          </ListItem>
        ))}
      </List>
    </div>
  )
}

const BlogView = ({ blogs, user, onLike, onDelete }) => {
  const id = useParams().id
  const blog = blogs.find((b) => b.id === id)
  return <Blog blog={blog} user={user} onLike={() => onLike(blog)} onDelete={() => onDelete(blog)} />
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser")
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      blogService.setToken(loggedUser.token)
      return loggedUser
    }
    return null
  })
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()
  const notificationTimer = useRef(null)

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => setBlogs(initialBlogs))
  }, [])

  const showNotification = (message, type) => {
    if (notificationTimer.current) {
      window.clearTimeout(notificationTimer.current)
    }
    setNotification({ message, type })
    notificationTimer.current = window.setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async (username, password) => {
    try {
      const loggedUser = await loginService.login({ username, password })
      window.localStorage.setItem("loggedBlogappUser", JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      navigate("/")
    } catch {
      showNotification("wrong username or password", "error")
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem("loggedBlogappUser")
    blogService.setToken(null)
    setUser(null)
    navigate("/")
  }

  const createBlog = async (blogObject) => {
    const returnedBlog = await blogService.create(blogObject)
    setBlogs(blogs.concat(returnedBlog))
    showNotification(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`, "success")
    navigate("/")
  }

  const likeBlog = async (blog) => {
    const updatedBlog = await blogService.update(blog.id, {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
    })
    setBlogs(blogs.map((b) => (b.id === blog.id ? updatedBlog : b)))
  }

  const deleteBlog = async (blog) => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter((b) => b.id !== blog.id))
      showNotification(`blog ${blog.title} by ${blog.author} removed`, "success")
      navigate("/")
    }
  }

  return (
    <Container>
      <Navigation user={user} onLogout={handleLogout} />
      <Notification notification={notification} />
      <Routes>
        <Route path="/" element={<BlogList blogs={blogs} />} />
        <Route path="/blogs/:id" element={<BlogView blogs={blogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginForm handleLogin={handleLogin} />} />
        <Route path="/create" element={user ? <BlogForm createBlog={createBlog} /> : <Navigate to="/login" replace />} />
      </Routes>
    </Container>
  )
}

export default App

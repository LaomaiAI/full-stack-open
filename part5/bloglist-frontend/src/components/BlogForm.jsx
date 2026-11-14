import { useState } from "react"
import { Box, Button, TextField, Typography } from "@mui/material"

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [url, setUrl] = useState("")

  const onSubmit = (event) => {
    event.preventDefault()
    createBlog({ title, author, url })
    setTitle("")
    setAuthor("")
    setUrl("")
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 400 }}>
      <Typography variant="h4" component="h2">
        create new blog
      </Typography>
      <TextField label="title" id="title" name="title" value={title} onChange={({ target }) => setTitle(target.value)} />
      <TextField label="author" id="author" name="author" value={author} onChange={({ target }) => setAuthor(target.value)} />
      <TextField label="url" id="url" name="url" value={url} onChange={({ target }) => setUrl(target.value)} />
      <Button variant="contained" type="submit">
        create
      </Button>
    </Box>
  )
}

export default BlogForm

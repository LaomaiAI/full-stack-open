import { Box, Button, Link, Typography } from "@mui/material"

const Blog = ({ blog, user, onLike, onDelete }) => {
  if (!blog) {
    return (
      <Typography>
        blog not found
      </Typography>
    )
  }

  const canDelete = user && blog.user && user.username === blog.user.username

  return (
    <Box>
      <Typography variant="h4" component="h2">
        {blog.title}
      </Typography>
      <Typography>
        {blog.author}
      </Typography>
      <Typography>
        <Link href={blog.url}>
          {blog.url}
        </Link>
      </Typography>
      <Typography>
        {`${blog.likes} likes`}
      </Typography>
      {user && (
        <Button variant="contained" onClick={onLike} sx={{ marginRight: 1 }}>
          like
        </Button>
      )}
      {canDelete && (
        <Button variant="outlined" color="error" onClick={onDelete}>
          delete
        </Button>
      )}
      {blog.user && (
        <Typography>
          {`added by ${blog.user.name}`}
        </Typography>
      )}
    </Box>
  )
}

export default Blog

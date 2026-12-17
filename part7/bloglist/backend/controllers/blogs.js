const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const { userExtractor } = require('../utils/middleware')

blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', {
    username: 1,
    name: 1,
  })
  response.json(blogs)
})

blogsRouter.get('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id).populate('user', {
    username: 1,
    name: 1,
  })
  if (blog) {
    response.json(blog)
  } else {
    response.status(404).end()
  }
})

blogsRouter.post('/', userExtractor, async (request, response) => {
  const { title, author, url, likes } = request.body
  const user = request.user
  const blog = new Blog({
    title,
    author,
    url,
    likes,
    comments: [],
    user: user._id,
  })
  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()
  const populated = await Blog.findById(savedBlog._id).populate('user', {
    username: 1,
    name: 1,
  })
  response.status(201).json(populated)
})

// Exercises 7.18-7.19: add an anonymous comment to a blog post
blogsRouter.post('/:id/comments', async (request, response) => {
  const { comment } = request.body
  if (!comment || !comment.trim()) {
    return response.status(400).json({ error: 'comment must not be empty' })
  }
  const blog = await Blog.findById(request.params.id)
  if (!blog) {
    return response.status(404).end()
  }
  blog.comments = (blog.comments || []).concat(comment)
  const savedBlog = await blog.save()
  const populated = await Blog.findById(savedBlog._id).populate('user', {
    username: 1,
    name: 1,
  })
  response.status(201).json(populated)
})

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
  const blog = await Blog.findById(request.params.id)
  if (!blog) {
    return response.status(404).end()
  }
  if (blog.user.toString() !== request.user.id.toString()) {
    return response
      .status(401)
      .json({ error: 'only the creator can delete a blog' })
  }
  await Blog.findByIdAndDelete(request.params.id)
  request.user.blogs = request.user.blogs.filter(
    (blogId) => blogId.toString() !== request.params.id,
  )
  await request.user.save()
  response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
  const { title, author, url, likes } = request.body
  const updatedBlog = await Blog.findByIdAndUpdate(
    request.params.id,
    { title, author, url, likes },
    { returnDocument: 'after', runValidators: true, context: 'query' },
  ).populate('user', { username: 1, name: 1 })
  if (updatedBlog) {
    response.json(updatedBlog)
  } else {
    response.status(404).end()
  }
})

module.exports = blogsRouter

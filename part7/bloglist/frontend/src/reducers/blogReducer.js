import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

// Exercises 7.11-7.12 (Redux steps 2-3): blogs in the store, create /
// like / delete; 7.18-7.19 comments.
const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    setBlogs(state, action) {
      return action.payload
    },
    appendBlog(state, action) {
      state.push(action.payload)
    },
    updateBlog(state, action) {
      return state.map((blog) =>
        blog.id === action.payload.id ? action.payload : blog,
      )
    },
    removeBlog(state, action) {
      return state.filter((blog) => blog.id !== action.payload)
    },
  },
})

export const { setBlogs, appendBlog, updateBlog, removeBlog } =
  blogSlice.actions

export const initializeBlogs = () => async (dispatch) => {
  dispatch(setBlogs(await blogService.getAll()))
}

export const createBlog = (blog) => async (dispatch) => {
  dispatch(appendBlog(await blogService.create(blog)))
}

export const likeBlog = (blog) => async (dispatch) => {
  const updated = await blogService.update(blog.id, {
    title: blog.title,
    author: blog.author,
    url: blog.url,
    likes: blog.likes + 1,
  })
  dispatch(updateBlog({ ...blog, ...updated }))
}

export const deleteBlog = (id) => async (dispatch) => {
  await blogService.remove(id)
  dispatch(removeBlog(id))
}

export const addComment = (id, comment) => async (dispatch) => {
  dispatch(updateBlog(await blogService.addComment(id, comment)))
}

export default blogSlice.reducer

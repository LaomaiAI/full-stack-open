/* global describe, test, expect, beforeEach */
// The Mongoose models are stubbed through the require cache before the app
// is loaded, so the comment endpoint logic can be tested locally without a
// MongoDB instance. Schema/queries are part 4 plus the comments field.
const blogModelPath = require.resolve('../models/blog')
const userModelPath = require.resolve('../models/user')

const Blog = {
  find: () => ({ populate: async () => [] }),
  findById: async () => null,
}
const User = {
  find: () => ({ populate: async () => [] }),
  findById: async () => null,
  findOne: async () => null,
}
require.cache[blogModelPath] = { exports: Blog }
require.cache[userModelPath] = { exports: User }

const supertest = require('supertest')
const app = require('../app')
const api = supertest(app)

const populateTo = (value) => ({ populate: async () => value })

describe('comments (7.18-7.19)', () => {
  beforeEach(() => {
    Blog.find = () => populateTo([{ id: 'b1', title: 't', comments: ['c1'] }])
    Blog.findById = async () => null
  })

  test('POST /api/blogs/:id/comments appends an anonymous comment', async () => {
    let saved = false
    const blogDoc = {
      _id: 'b1',
      title: 'React patterns',
      comments: ['first'],
      save: async function () {
        saved = true
        return this
      },
    }
    let calls = 0
    Blog.findById = () => {
      calls += 1
      return calls === 1
        ? Promise.resolve(blogDoc)
        : populateTo({
          id: 'b1',
          title: 'React patterns',
          comments: ['first', 'nice post'],
          user: { username: 'mluukkai', name: 'Matti Luukkainen' },
        })
    }

    const response = await api
      .post('/api/blogs/b1/comments')
      .send({ comment: 'nice post' })
      .expect(201)
      .expect('Content-Type', /application\/json/)

    expect(blogDoc.comments).toEqual(['first', 'nice post'])
    expect(saved).toBe(true)
    expect(response.body.comments).toEqual(['first', 'nice post'])
  })

  test('empty comment is rejected with 400', async () => {
    let called = false
    Blog.findById = async () => {
      called = true
      return null
    }
    await api.post('/api/blogs/b1/comments').send({ comment: '   ' }).expect(400)
    expect(called).toBe(false)
  })

  test('commenting a missing blog returns 404', async () => {
    await api
      .post('/api/blogs/missing/comments')
      .send({ comment: 'hello' })
      .expect(404)
  })

  test('GET /api/blogs returns blogs including comments (7.18)', async () => {
    const response = await api.get('/api/blogs').expect(200)
    expect(response.body[0].comments).toEqual(['c1'])
  })
})

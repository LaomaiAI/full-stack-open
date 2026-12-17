const { test, before, after } = require('node:test')
const assert = require('node:assert')
const supertest = require('supertest')
const app = require('../app')
const { sequelize } = require('../util/db')
require('../models')

const api = supertest(app)
let token
let userId
let blogId

before(async () => {
  await sequelize.sync({ force: true })
  const user = await api.post('/api/users')
    .send({ username: 'test@example.com', name: 'Test User', password: 'secret' })
    .expect(200)
  userId = user.body.id
  const login = await api.post('/api/login')
    .send({ username: 'test@example.com', password: 'secret' })
    .expect(200)
  token = login.body.token
})

after(async () => { await sequelize.close() })

test('create blog with token, list ordered by likes with user name', async () => {
  const res = await api.post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send({ author: 'Ada', title: 'Relational notes', url: 'http://example.com', likes: 5, year: 2024 })
    .expect(200)
  blogId = res.body.id
  await api.post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send({ author: 'Ada', title: 'Second', url: 'http://example.com/2', likes: 9, year: 2024 })
    .expect(200)
  const blogs = await api.get('/api/blogs').expect(200)
  assert.strictEqual(blogs.body.length, 2)
  assert.strictEqual(blogs.body[0].likes, 9)
  assert.strictEqual(blogs.body[0].user.name, 'Test User')
})

test('search filters by title/author', async () => {
  const res = await api.get('/api/blogs?search=relational').expect(200)
  assert.strictEqual(res.body.length, 1)
})

test('invalid year rejected', async () => {
  await api.post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send({ title: 'Old', url: 'http://x', year: 1800 })
    .expect(400)
})

test('authors aggregate', async () => {
  const res = await api.get('/api/authors').expect(200)
  assert.strictEqual(res.body[0].author, 'Ada')
  assert.strictEqual(Number(res.body[0].articles), 2)
  assert.strictEqual(Number(res.body[0].likes), 14)
})

test('reading list add, mark read, filter', async () => {
  const reading = await api.post('/api/readinglists')
    .send({ userId, blogId })
    .expect(200)
  await api.put(`/api/readinglists/${reading.body.id}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ read: true })
    .expect(200)
  const user = await api.get(`/api/users/${userId}?read=true`).expect(200)
  assert.strictEqual(user.body.readings.length, 1)
  assert.strictEqual(user.body.readings[0].reading_list.read, true)
  const unread = await api.get(`/api/users/${userId}?read=false`).expect(200)
  assert.strictEqual(unread.body.readings.length, 0)
})

test('update likes and delete own blog', async () => {
  const res = await api.put(`/api/blogs/${blogId}`).send({ likes: 100 }).expect(200)
  assert.strictEqual(res.body.likes, 100)
  await api.delete(`/api/blogs/${blogId}`)
    .set('Authorization', `Bearer ${token}`)
    .expect(204)
})

test('logout invalidates token', async () => {
  await api.delete('/api/logout').set('Authorization', `Bearer ${token}`).expect(204)
  await api.post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send({ title: 'Nope', url: 'http://x' })
    .expect(401)
})

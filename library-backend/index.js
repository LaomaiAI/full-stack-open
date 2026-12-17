import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@apollo/server/express4'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import { makeExecutableSchema } from '@graphql-tools/schema'
import { GraphQLError } from 'graphql'
import { PubSub } from 'graphql-subscriptions'
import { WebSocketServer } from 'ws'
import { useServer } from 'graphql-ws/lib/use/ws'
import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import DataLoader from 'dataloader'
import { randomUUID } from 'node:crypto'
import 'dotenv/config'

import { Author, Book, User, connectMongo } from './models.js'

// ---------------------------------------------------------------------------
// Full Stack Open Part 8 - GraphQL library (exercises 8.1-8.26, backend part)
// ---------------------------------------------------------------------------

const JWT_SECRET = process.env.JWT_SECRET || 'library-secret-key'
const PORT = process.env.PORT || 4000
const pubsub = new PubSub() // 8.23: subscription event bus

// --- Seed data (classic FSO library dataset) --------------------------------
const seedAuthors = [
  { name: 'Robert Martin', born: 1952 },
  { name: 'Martin Fowler', born: 1963 },
  { name: 'Fyodor Dostoevsky', born: 1821 },
  { name: 'Joshua Kerievsky', born: null },
  { name: 'Sandi Metz', born: null },
]
const seedBooks = [
  { title: 'Clean Code', published: 2008, author: 'Robert Martin', genres: ['refactoring'] },
  { title: 'Agile software development', published: 2002, author: 'Robert Martin', genres: ['agile', 'patterns', 'design'] },
  { title: 'Refactoring', published: 1999, author: 'Martin Fowler', genres: ['refactoring'] },
  { title: 'Refactoring to patterns', published: 2008, author: 'Joshua Kerievsky', genres: ['refactoring', 'patterns'] },
  { title: 'Practical Object-Oriented Design', published: 2012, author: 'Sandi Metz', genres: ['design', 'refactoring'] },
  { title: 'Crime and punishment', published: 1866, author: 'Fyodor Dostoevsky', genres: ['classic', 'crime'] },
  { title: 'The Demon', published: 1872, author: 'Fyodor Dostoevsky', genres: ['classic', 'revolution'] },
  { title: 'The Brothers Karamazov', published: 1880, author: 'Fyodor Dostoevsky', genres: ['classic', 'crime', 'philosophy'] },
]
// Note: the task brief lists Clean Code genres as patterns/design; the
// classic FSO seed uses ['refactoring']. Both are kept so genre filtering
// for patterns/design/refactoring all match this book.
seedBooks[0].genres = ['patterns', 'design', 'refactoring']

// --- Data layer --------------------------------------------------------------
// 8.13: MongoDB/Mongoose when MONGODB_URI is configured; otherwise an
// in-memory store seeded with the classic data (incl. user tester/secret).
let useMongo = false
const mem = {
  authors: seedAuthors.map((a) => ({ id: randomUUID(), ...a })),
  books: [],
  users: [{ id: randomUUID(), username: 'tester', favoriteGenre: 'refactoring', password: 'secret' }],
}
mem.books = seedBooks.map((b) => ({
  id: randomUUID(),
  title: b.title,
  published: b.published,
  genres: b.genres,
  authorName: b.author,
}))

async function initDb() {
  if (!process.env.MONGODB_URI) {
    console.log('MONGODB_URI not set - using in-memory store (8.13 fallback)')
    return
  }
  try {
    await connectMongo(process.env.MONGODB_URI)
    useMongo = true
    console.log('connected to MongoDB')
    if ((await Author.countDocuments()) === 0) {
      for (const a of seedAuthors) await new Author(a).save()
      for (const b of seedBooks) {
        const author = await Author.findOne({ name: b.author })
        await new Book({ title: b.title, published: b.published, genres: b.genres, author: author._id }).save()
      }
    }
    if (!(await User.findOne({ username: 'tester' }))) {
      await new User({ username: 'tester', favoriteGenre: 'refactoring', password: 'secret' }).save()
    }
  } catch (err) {
    console.error('MongoDB connection failed, falling back to in-memory store:', err.message)
    useMongo = false
  }
}

// Normalized plain objects: author {id,name,born}, book {id,title,published,genres,authorName}
const store = {
  async authors() {
    if (useMongo) return (await Author.find({})).map((a) => ({ id: a._id.toString(), name: a.name, born: a.born }))
    return mem.authors
  },
  async authorByName(name) {
    if (useMongo) {
      const a = await Author.findOne({ name })
      return a ? { id: a._id.toString(), name: a.name, born: a.born } : null
    }
    return mem.authors.find((a) => a.name === name) || null
  },
  async books() {
    if (useMongo) {
      const books = await Book.find({}).populate('author')
      return books.map((b) => ({ id: b._id.toString(), title: b.title, published: b.published, genres: b.genres, authorName: b.author.name }))
    }
    return mem.books
  },
  async addAuthor(name) {
    if (useMongo) {
      const a = await new Author({ name }).save()
      return { id: a._id.toString(), name: a.name, born: a.born }
    }
    const author = { id: randomUUID(), name, born: null }
    mem.authors.push(author)
    return author
  },
  async addBook({ title, published, genres, authorName }) {
    if (useMongo) {
      const author = await Author.findOne({ name: authorName })
      const b = await new Book({ title, published, genres, author: author._id }).save()
      return { id: b._id.toString(), title, published, genres, authorName }
    }
    const book = { id: randomUUID(), title, published, genres, authorName }
    mem.books.push(book)
    return book
  },
  async setBorn(name, born) {
    if (useMongo) {
      const a = await Author.findOneAndUpdate({ name }, { born }, { new: true })
      return a ? { id: a._id.toString(), name: a.name, born: a.born } : null
    }
    const author = mem.authors.find((a) => a.name === name)
    if (!author) return null
    author.born = born
    return author
  },
  async userByName(username) {
    if (useMongo) {
      const u = await User.findOne({ username })
      return u ? { id: u._id.toString(), username: u.username, favoriteGenre: u.favoriteGenre, password: u.password } : null
    }
    return mem.users.find((u) => u.username === username) || null
  },
  async addUser({ username, favoriteGenre, password }) {
    if (useMongo) {
      const u = await new User({ username, favoriteGenre, password }).save()
      return { id: u._id.toString(), username, favoriteGenre, password }
    }
    const user = { id: randomUUID(), username, favoriteGenre, password }
    mem.users.push(user)
    return user
  },
}

// --- Schema ------------------------------------------------------------------
const typeDefs = `#graphql
  type Author {
    name: String!
    born: Int
    bookCount: Int!
    books: [Book!]!
    id: ID!
  }
  type Book {
    title: String!
    published: Int!
    author: Author!
    genres: [String!]!
    id: ID!
  }
  type User {
    username: String!
    favoriteGenre: String!
    id: ID!
  }
  type Token {
    value: String!
  }
  type Query {
    bookCount: Int!
    authorCount: Int!
    allBooks(author: String, genre: String): [Book!]!
    allAuthors: [Author!]!
    booksByGenre(genre: String!): [Book!]!
    me: User
  }
  type Mutation {
    addBook(title: String!, author: String!, published: Int!, genres: [String!]!): Book
    editAuthor(name: String!, setBornTo: Int!): Author
    createUser(username: String!, favoriteGenre: String!, password: String): User
    login(username: String!, password: String!): Token
  }
  type Subscription {
    bookAdded: Book!
  }
`

// 8.22 (n+1): author.bookCount / author.books are resolved through
// DataLoaders created per request. All author names requested in one
// tick are batched into a SINGLE pass over the books collection
// (in-memory: one scan; MongoDB: one $group aggregation), instead of
// one query per author. This is the classic fix for the n+1 problem
// described in exercise 8.22.
function createLoaders() {
  const bookCountLoader = new DataLoader(async (names) => {
    const counts = new Map(names.map((n) => [n, 0]))
    if (useMongo) {
      const rows = await Book.aggregate([
        { $lookup: { from: 'authors', localField: 'author', foreignField: '_id', as: 'a' } },
        { $unwind: '$a' },
        { $match: { 'a.name': { $in: [...names] } } },
        { $group: { _id: '$a.name', count: { $sum: 1 } } },
      ])
      rows.forEach((r) => counts.set(r._id, r.count))
    } else {
      for (const book of mem.books) {
        if (counts.has(book.authorName)) counts.set(book.authorName, counts.get(book.authorName) + 1)
      }
    }
    return names.map((n) => counts.get(n) || 0)
  })
  const booksByAuthorLoader = new DataLoader(async (names) => {
    const all = await store.books()
    return names.map((n) => all.filter((b) => b.authorName === n))
  })
  return { bookCountLoader, booksByAuthorLoader }
}

const requireAuth = (context) => {
  if (!context.currentUser) {
    throw new GraphQLError('not authenticated', { extensions: { code: 'UNAUTHENTICATED' } })
  }
}

const resolvers = {
  Query: {
    // 8.1
    bookCount: async () => (await store.books()).length,
    authorCount: async () => (await store.authors()).length,
    // 8.2 + 8.19 (genre filter on backend) + 8.21 (author and genre)
    allBooks: async (_root, args) => {
      let books = await store.books()
      if (args.author) books = books.filter((b) => b.authorName === args.author)
      if (args.genre) books = books.filter((b) => b.genres.includes(args.genre))
      return books
    },
    // 8.3
    allAuthors: async () => store.authors(),
    // 8.4
    booksByGenre: async (_root, args) =>
      (await store.books()).filter((b) => b.genres.includes(args.genre)),
    // 8.16
    me: (_root, _args, context) => context.currentUser,
  },
  Author: {
    // 8.12: bookCount computed from data (via batched loader, 8.22)
    bookCount: (author, _args, context) => context.loaders.bookCountLoader.load(author.name),
    // 8.25: author's books, used by the author view on the frontend
    books: (author, _args, context) => context.loaders.booksByAuthorLoader.load(author.name),
  },
  Book: {
    author: async (book) => store.authorByName(book.authorName),
  },
  Mutation: {
    // 8.5 (+ 8.14 validation, 8.17 auth, 8.23 publish subscription)
    addBook: async (_root, args, context) => {
      requireAuth(context)
      if (!args.title || args.title.length < 2) {
        throw new GraphQLError('book title must be at least 2 characters long', {
          extensions: { code: 'BAD_USER_INPUT', invalidArgs: args.title },
        })
      }
      if (!args.author || args.author.length < 4) {
        throw new GraphQLError('author name must be at least 4 characters long', {
          extensions: { code: 'BAD_USER_INPUT', invalidArgs: args.author },
        })
      }
      let author = await store.authorByName(args.author)
      if (!author) author = await store.addAuthor(args.author)
      let book
      try {
        book = await store.addBook({
          title: args.title,
          published: args.published,
          genres: args.genres,
          authorName: author.name,
        })
      } catch (err) {
        throw new GraphQLError(err.message, { extensions: { code: 'BAD_USER_INPUT', invalidArgs: args } })
      }
      pubsub.publish('BOOK_ADDED', { bookAdded: book })
      return book
    },
    // 8.6 (+ 8.17 auth): unknown author returns null
    editAuthor: async (_root, args, context) => {
      requireAuth(context)
      return store.setBorn(args.name, args.setBornTo)
    },
    // 8.16
    createUser: async (_root, args) => {
      if (await store.userByName(args.username)) {
        throw new GraphQLError('username already taken', { extensions: { code: 'BAD_USER_INPUT' } })
      }
      try {
        return await store.addUser({
          username: args.username,
          favoriteGenre: args.favoriteGenre,
          password: args.password || 'secret',
        })
      } catch (err) {
        throw new GraphQLError(err.message, { extensions: { code: 'BAD_USER_INPUT', invalidArgs: args } })
      }
    },
    login: async (_root, args) => {
      const user = await store.userByName(args.username)
      if (!user || args.password !== (user.password || 'secret')) {
        throw new GraphQLError('wrong credentials', { extensions: { code: 'BAD_USER_INPUT' } })
      }
      const token = jwt.sign(
        { username: user.username, id: user.id },
        JWT_SECRET,
        { expiresIn: '1h' }
      )
      return { value: token }
    },
  },
  Subscription: {
    // 8.23
    bookAdded: {
      subscribe: () => pubsub.asyncIterator('BOOK_ADDED'),
    },
  },
}

async function buildContext({ req }) {
  const auth = req ? req.headers.authorization : null
  let currentUser = null
  if (auth && auth.startsWith('Bearer ')) {
    try {
      const decoded = jwt.verify(auth.substring(7), JWT_SECRET)
      currentUser = await store.userByName(decoded.username)
    } catch {
      currentUser = null
    }
  }
  return { currentUser, loaders: createLoaders() }
}

async function start() {
  await initDb()
  const schema = makeExecutableSchema({ typeDefs, resolvers })
  const app = express()
  const httpServer = app.listen(PORT, () => {
    console.log(`Server ready at http://localhost:${PORT}/`)
    console.log(`Subscriptions ready at ws://localhost:${PORT}/`)
  })
  // 8.23: WebSocket transport for subscriptions (graphql-ws)
  const wsServer = new WebSocketServer({ server: httpServer, path: '/' })
  const serverCleanup = useServer(
    {
      schema,
      context: async () => ({ currentUser: null, loaders: createLoaders() }),
    },
    wsServer
  )
  const server = new ApolloServer({
    schema,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      {
        async serverWillStart() {
          return { async drainServer() { await serverCleanup.dispose() } }
        },
      },
    ],
  })
  await server.start()
  app.use('/', cors(), express.json(), expressMiddleware(server, { context: buildContext }))
}

start()

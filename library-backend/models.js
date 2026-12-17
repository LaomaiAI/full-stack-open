import mongoose from 'mongoose'

// Exercise 8.13: Mongoose models for MongoDB persistence.
// When MONGODB_URI is not set (or MongoDB is unreachable) the server
// falls back to the in-memory store in index.js, but these models and
// the connection code remain the production path.

const authorSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, minlength: 4 },
  born: { type: Number, default: null },
})

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true, minlength: 2 },
  published: { type: Number, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
  genres: [{ type: String }],
})

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, minlength: 3 },
  favoriteGenre: { type: String, required: true },
  // Exercise-level credential storage (classic FSO uses the shared
  // password "secret"); a real app would store a salted hash here.
  password: { type: String, default: 'secret' },
})

export const Author = mongoose.models.Author || mongoose.model('Author', authorSchema)
export const Book = mongoose.models.Book || mongoose.model('Book', bookSchema)
export const User = mongoose.models.User || mongoose.model('User', userSchema)

export async function connectMongo(uri) {
  mongoose.set('strictQuery', false)
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  return mongoose.connection
}

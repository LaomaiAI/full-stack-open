require('dotenv').config()

module.exports = {
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/bloglist',
  PORT: process.env.PORT || 3001,
  SECRET: process.env.SECRET || 'secret',
}

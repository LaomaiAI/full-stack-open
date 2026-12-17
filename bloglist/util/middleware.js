const jwt = require('jsonwebtoken')
const { SECRET } = require('./config')
const { User, Session } = require('../models')

const tokenExtractor = async (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    try {
      req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
      req.token = authorization.substring(7)
    } catch {
      return res.status(401).json({ error: 'token invalid' })
    }
  } else {
    return res.status(401).json({ error: 'token missing' })
  }
  const session = await Session.findOne({ where: { token: req.token } })
  if (!session) return res.status(401).json({ error: 'token invalid' })
  const user = await User.findByPk(req.decodedToken.id)
  if (!user || user.disabled) return res.status(401).json({ error: 'account disabled' })
  req.user = user
  return next()
}

const errorHandler = (error, req, res, next) => {
  console.error(error.message)
  if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ error: error.errors ? error.errors.map((e) => e.message) : error.message })
  }
  return next(error)
}

const unknownEndpoint = (req, res) => res.status(404).json({ error: 'unknown endpoint' })

module.exports = { tokenExtractor, errorHandler, unknownEndpoint }

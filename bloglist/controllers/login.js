const jwt = require('jsonwebtoken')
const router = require('express').Router()
const bcrypt = require('bcryptjs')
const { User, Session } = require('../models')
const { SECRET } = require('../util/config')

router.post('/', async (req, res) => {
  const { username, password } = req.body
  const user = await User.findOne({ where: { username } })
  const passwordCorrect = user && user.passwordHash
    ? await bcrypt.compare(password, user.passwordHash)
    : false
  if (!(user && passwordCorrect)) {
    return res.status(401).json({ error: 'invalid username or password' })
  }
  if (user.disabled) {
    return res.status(401).json({ error: 'account disabled, please contact admin' })
  }
  const token = jwt.sign({ username: user.username, id: user.id }, SECRET)
  await Session.create({ token, userId: user.id })
  return res.status(200).send({ token, username: user.username, name: user.name })
})

module.exports = router

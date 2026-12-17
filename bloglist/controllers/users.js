const router = require('express').Router()
const bcrypt = require('bcryptjs')
const { User, Blog } = require('../models')

router.get('/', async (req, res) => {
  const users = await User.findAll({
    attributes: { exclude: ['passwordHash'] },
    include: { model: Blog, attributes: { exclude: ['userId'] } },
  })
  res.json(users)
})

router.get('/:id', async (req, res) => {
  const where = {}
  if (req.query.read !== undefined) {
    where.read = req.query.read === 'true'
  }
  const user = await User.findByPk(req.params.id, {
    attributes: ['name', 'username'],
    include: {
      model: Blog,
      as: 'readings',
      attributes: { exclude: ['userId'] },
      through: { attributes: ['read', 'id'], where },
    },
  })
  if (!user) return res.status(404).end()
  return res.json(user)
})

router.post('/', async (req, res) => {
  const { username, name, password } = req.body
  const passwordHash = password ? await bcrypt.hash(password, 10) : null
  const user = await User.create({ username, name, passwordHash })
  res.json(user)
})

router.put('/:username', async (req, res) => {
  const user = await User.findOne({ where: { username: req.params.username } })
  if (!user) return res.status(404).end()
  user.username = req.body.username
  await user.save()
  return res.json(user)
})

module.exports = router

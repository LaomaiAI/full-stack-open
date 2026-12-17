const { Sequelize } = require('sequelize')
const { Umzug, SequelizeStorage } = require('umzug')
const path = require('path')
const { DATABASE_URL } = require('./config')

const sequelize = DATABASE_URL.startsWith('sqlite')
  ? new Sequelize({ dialect: 'sqlite', storage: DATABASE_URL.replace('sqlite:', '') || ':memory:', logging: false })
  : new Sequelize(DATABASE_URL, { logging: false })

const migrationConf = {
  migrations: { glob: path.join(__dirname, '..', 'migrations', '*.js') },
  storage: new SequelizeStorage({ sequelize, tableName: 'migrations' }),
  context: sequelize.getQueryInterface(),
  logger: console,
}

const runMigrations = async () => {
  const migrator = new Umzug(migrationConf)
  await migrator.up()
}

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    await runMigrations()
    console.log('connected to the database')
  } catch (err) {
    console.log('connecting database failed', err)
    return process.exit(1)
  }
  return null
}

module.exports = { sequelize, connectToDatabase, runMigrations }

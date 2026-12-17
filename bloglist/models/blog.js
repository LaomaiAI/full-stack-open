const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')

class Blog extends Model {}
Blog.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  author: { type: DataTypes.STRING },
  url: { type: DataTypes.STRING, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 },
  year: {
    type: DataTypes.INTEGER,
    validate: {
      isValidYear(value) {
        if (value !== null && value !== undefined
          && (value < 1991 || value > new Date().getFullYear())) {
          throw new Error('year must be between 1991 and current year')
        }
      },
    },
  },
  userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'users', key: 'id' } },
}, { sequelize, underscored: true, timestamps: true, modelName: 'blog' })

module.exports = Blog

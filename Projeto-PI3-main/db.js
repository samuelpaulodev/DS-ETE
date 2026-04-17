const Sequelize = require('sequelize');
const sequelize = newSequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
})
module.exports = sequelize;
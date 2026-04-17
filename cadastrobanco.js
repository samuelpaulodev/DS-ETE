const Sequelize = require('sequelize');
const database = require('./db');

const usuario = database.define('cadastro', {
    id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            allowNull: false,
            primaryKey: true,
        },
    
    nome: {
        
        type: sequelize.STRING,
        allowNull: false

    },
    idade: {
        type: Sequelize.INTERGER,
        allowNull: false
    },
    UF: {
        type: sequelize.STRING,
        allowNull: false

    },
    descricao: Sequelize.STRING
})
module.exports = Cadastro;
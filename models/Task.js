const {DataTypes} = require('sequelize')
const db = require('../db/conn')

const Task = db.define('Task', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    categoria: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

module.exports = Task
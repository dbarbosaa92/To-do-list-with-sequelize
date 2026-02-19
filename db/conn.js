const { Sequelize } = require('sequelize')

const sequelize = new Sequelize('todolistsequelize', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3307
})

try{
    sequelize.authenticate()
    console.log('Autenticado com sucesso ao sequelize')

} catch (err) {
    console.log(err)
}

module.exports = sequelize
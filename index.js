const express = require('express')
const exphbs = require('express-handlebars')
const conn = require('./db/conn') //conexão com o banco de dados

const Task = require('./models/Task')

const app = express()

const hbs = exphbs.create({
  helpers: {
    eq: function(a, b) {
      return a === b
    }
  }
})

app.use(express.urlencoded({extended: true}))

app.use(express.json())

app.engine('handlebars', exphbs.engine())
app.engine('handlebars', hbs.engine)
app.set('view engine', 'handlebars')

app.use(express.static('public'))
//inicio das requisições HTTP

app.post('/tarefas/add', async (req, res) => {
    const {tarefa, categoria} = req.body

    await Task.create({
        nome: tarefa,
        categoria: categoria
    })

    console.log(req.body)

    res.redirect('/')
})

app.get('/tarefas/editar/:id', async (req, res) => {
    const id = req.params.id

    const tarefas = await Task.findOne({ where: {id:id}, raw:true})

    res.render('editar', {tarefas: tarefas})
})

app.post('/tarefas/atualizar', async (req, res) => {
    const {id, tarefa, categoria} = req.body

    await Task.update(
        {
            nome: tarefa,
            categoria: categoria
        },
        {
            where: {id}
        }
    )

    res.redirect('/')
})

app.get('/', async (req, res) => {

    const tarefas = await Task.findAll({raw: true})

    console.log(tarefas)

    res.render('home', {tarefas: tarefas})
})

app.post('/tarefas/delete/:id', async (req, res) => {

    const id = req.params.id
    console.log(id)

    await Task.destroy({ where: {id: id}})

    res.redirect('/')
})


//conexão com o servidor local
conn.sync().then(() => {
    app.listen(3000)
}).catch((err) => {console.log(err)})


const express = require("express")
const { engine } = require("express-handlebars")
const bodyParser = require('body-parser')

const app = express()

app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

app.engine('handlebars', engine({ defaultLayout: 'main' }))
app.set('view engine', 'handlebars')

app.get("/", (req, res) => {
    res.render('index')
})

app.get("/sobre/:id", (req, res) => {
    const id = req.params.id
    res.render("sobre", { id })
})

app.get("/sobre", (req, res) => {
    res.render("sobre")
})

app.get("/contato", (req, res) => {
    res.render("contato")
})

app.get("/projetos", (req, res) => {
    res.render("projetos")
})

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})
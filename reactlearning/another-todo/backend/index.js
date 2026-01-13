const express = require("express")
const app = express()
const {todos} = require('./db')
const cors = require('cors')

app.use(cors())
app.use(express.json())
app.post('/todo' ,async function(req , res) {
    const alltodo = req.body;

    await todos.create({
        title:alltodo.title,
        description:alltodo.description
    })
    res.json({
        "msg" : "todos created successfully"
    })
    
    
})

app.get('/todos' ,async (req , res) => {
    const alltodos = await todos.find({})
    res.json({
        "alltodos" : alltodos
    })
})
app.listen(3000,function(){console.log(`app is running on port ${3000}`)})
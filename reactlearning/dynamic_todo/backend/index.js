const express = require("express")
const {uservalidation , idvalidation} = require("./types")
const {todos} = require("./db")
const app = express()
const cors = require("cors")


app.use(express.json())
app.use(cors())

app.post('/todo' , async function(req , res) {
    
const createpayload = req.body
const parsedpayload = uservalidation.safeParse(createpayload)

if(!parsedpayload.success){
    res.status(411).send('invalid username or password')
    return
}

await todos.create({
    title : createpayload.title,
    description : createpayload.description,
    isCompleted : false
})

res.json({
    "msg" : "Todo created"
})

})

app.get('/todos' ,async function(req , res) {
    const allTodos = await todos.find({})
    res.json({
        allTodos
    })
})

app.put('/completed' , async function(req , res){
    const updatepayload = req.body;
    const parsedpayload = idvalidation.safeParse(updatepayload)    
    if(!parsedpayload.success){
        res.status(411).send("id is not valid ")
        return
    }
    await todos.update({
        _id : req.body.id
    }, {
        isCompleted : true
    })

    res.json({
        "msg" : "Todo is marked as completed"
    }) 
})
app.listen(3000 , () => console.log(`app is running on port ${3000}`))
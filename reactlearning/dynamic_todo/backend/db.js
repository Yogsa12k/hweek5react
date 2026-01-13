const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://moto8998rola_db_user:S4VoQyrX9bpqRQ6X@todo.yxym1mg.mongodb.net/")

const Todoschema = new mongoose.Schema({
    title : String,
    description : String,
    isCompleted : Boolean
})
const todos = mongoose.model('todos' , Todoschema)

module.exports = {
    todos
}

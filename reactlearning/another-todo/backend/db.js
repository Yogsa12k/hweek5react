const mongoose = require("mongoose")
mongoose.connect('mongodb+srv://moto8998rola_db_user:S4VoQyrX9bpqRQ6X@todo.yxym1mg.mongodb.net/newtable')

const schema = mongoose.Schema({
    title : String,
    description : String
})
const todos = mongoose.model('Ntable' , schema)

module.exports = {
    todos
}
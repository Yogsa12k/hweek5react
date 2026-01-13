const zod = require("zod")

const uservalidation = zod.object({
    title : zod.string(),
    description : zod.string()
    })
    
const idvalidation = zod.object({
    id : zod.string()
})

module.exports = {
    uservalidation : uservalidation,
    idvalidation : idvalidation
}

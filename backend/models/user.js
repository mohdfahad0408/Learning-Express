const mongoose=require("mongoose")

//Schema
const usersSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        require: true,
        uniqued: true
    },
    jobTitle: {
        type: String,

    },
    gender: {
        type: String,
        required: true
    },
},{
    timestamps:true
}
)


const User = mongoose.model('user', usersSchema)

module.exports=User
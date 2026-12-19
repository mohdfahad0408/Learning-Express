const mongoose = require("mongoose")


//coneection on db
async function connectDb(url) {
    return mongoose.connect(url)
    
}

module.exports={
    connectDb,
}
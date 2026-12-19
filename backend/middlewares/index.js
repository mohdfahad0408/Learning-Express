const fs = require("fs")

function logReqRes(filename){
    return (req,res,next)=>{
        fs.appendFile(filename, `\n${Date.now()} : ${req.ip} : ${req.method} : ${req.path}`, (err, data) => {
                if (err) return res.status(500).send("Error writing logs");
                next()
            })
    }
}

module.exports={
    logReqRes,
}
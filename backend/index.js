const express = require("express")
const app = express()


const{connectDb}=require("./connection")
const{logReqRes}=require("./middlewares/index")
const userRouter=require("./routes/user")



//connection
connectDb("mongodb://127.0.0.1:27017/practice-1")

//middleware plugin
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

//routes
app.use("/api/users",userRouter);






app.use((req, res, next) => {
    console.log("Hello frm middleware 1")
    next();

})

app.use(logReqRes("logs.txt"))

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})
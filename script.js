const express = require("express");
const app=express();
const chalk = require("chalk");


app.use(express.json())
app.use(express.urlencoded({extended:true}))


//app.use s ham middleware banate hai 
app.use((req,res,next)=>{
    console.log(chalk.hex('#FF007F').bold("Middle Ware chalra hai..."));

    if(req.path === "/profile"){
        return res.send("Profile blocked by middleware");
    }
    
    //next jab use rte hai jab hamara kaam ho jata hai or req ko aage bejhna hota hai route pr 
    next();
})
app.use((req,res,next)=>{
    console.log((chalk.hex('#FF007F').bold("Middleware ek or baar chalra  chalra hai...")));
    next();
})

//Yaha se routes bante hai 
app.get("/",(req,res)=>{
    res.send("home")
})

app.get("/profile",(req,res)=>{
    res.send("Hii Welcome to Profile")
})

app.get("/post",(req,res)=>{
    res.send("hii and welcome to postttt section ")
})


app.get("/error",(req,res,next)=>{
    return next(new Error("Something went wrong"))
})


//error handling
app.use((err,req,res,next)=>{
    console.log(err.stack)
    res.status(500).send("Something Broke!")
})


app.listen(3000)

console.log(chalk.magenta("Appp is running on port http://localhost:3000"))
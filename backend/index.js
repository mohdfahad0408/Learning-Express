const express=require("express")
const app=express()
const users=require("./MOCK_DATA.json")
const fs=require("fs")



app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.get("/api/users",(req,res)=>{
    res.json(users)
})

app.get("/users",(req,res)=>{
    const html=`
    <ul>
        ${users.map(user=>
           ` <li>${user.first_name}</li>`).join("")
        }
    </ul>`
    res.send(html)
})

app.post("/api/users",(req,res)=>{
const body= req.body
    console.log(body);
    users.push({id:users.length+1,...body})
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>res.json({"status":"pending"}))
    
})


app.route("/api/users/:id")
.get((req,res)=>{
    const id =req.params.id;
    const user=users.find(user=>user.id==id)
    res.json(user)
})
.patch((req,res)=>{
    res.json({"status":"pending"})
})
.post((req,res)=>{
    
})
.delete((req,res)=>{
    res.json({"status":"pending"})
})







app.get("/about",(req,res)=>{
    res.send("Hello from about page . hii "+ req.query.name)
})

app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000")
})
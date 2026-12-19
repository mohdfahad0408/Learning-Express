const express = require("express")
const path = require("path")
const app = express()
const fs = require('fs')
const { error } = require("console")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.set('view engine', 'ejs');


app.get("/", (req, res) => {
    fs.readdir(`./files`, (error, files) => {
        if (error) return res.render("index",{files:[]});
        const tasks = files
            .filter((file)=>file.endsWith(".txt"))
            .map((file)=>({
                title: file.replace(/\.txt$/, ""),
                details: fs.readFileSync(`./files/${file}`, "utf-8")
            }));
        res.render("index",{files:tasks})
    })
})

app.post("/create", (req, res) => {
    fs.writeFile(`./files/${req.body.title.split(' ').join("")}.txt`, req.body.details, () => {
        res.redirect("/")
    })
})

app.get("/profile/:username/:age", (req, res) => {
    const user = req.params.username
    const age = req.params.age
    res.send(`Hii this is ${user[0].toUpperCase() + user.slice(1)} page <br/> I am ${age} year old `);
})
app.use(express.static(path.join(__dirname, "/public")))

app.listen(3000)

console.log("App is running onnn http://localhost:3000");

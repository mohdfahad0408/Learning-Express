const fs=require("fs")


//sync
fs.writeFileSync("./test.txt","Hii there!!!");

//Async

fs.writeFile("./test.txt","HIII ALL",(error)=>{})


console.log("\n\n")
//Sync Reading
const contactData=fs.readFileSync("./contact.txt","utf-8")
console.log(contactData);

console.log("\n\n")

//Async reading

fs.readFile("./contact.txt","utf-8",(err,data)=>{
    if(err){
        console.log("Error Occurred : "+ err)
    }else{
        console.log(data)
    }
})

//Sync appending
fs.appendFileSync("./test.txt","Hii I am Appending new data")


//making copy of file
fs.cpSync("./test.txt","copy.txt")

//deleting a file
fs.unlinkSync("./copy.txt")
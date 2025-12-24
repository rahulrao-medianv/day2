//file handling
const fs = require("fs")

fs.writeFileSync("test.txt","Hello Node")
const data = fs.readFileSync("test.txt","utf-8")
console.log(data)

//path 
const path = require("path")
console.log(path.join(__dirname,"files","test.txt"))


const express = require("express")
const app = express()

app.use(express.json())

app.get('/hi',(req,res)=>{
    res.send("Welcome Message")
})


app.post("/login",(req,res)=>{
    const{name} = req.body 
    if(!name || name.length<3){
        res.send("Name must be atleast 3 characters")
    }else{
        res.send("Name verified") 

    }   //error handling
})


const port = 3000 

// server creation
app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`)
})

const fs = require('fs')

const read = fs.createReadStream("input.txt")
const write = fs.createWriteStream("output.txt")
read.stream(write)

const buf = Buffer.from('Hello, Node.js!');

// Buffers can be converted to strings
console.log(buf.toString()); // 'Hello, Node.js!'

// Access individual bytes
console.log(buf[0]); // 72 (ASCII for 'H')

// Buffers have a fixed length
console.log(buf.length); 
console.log(buf)

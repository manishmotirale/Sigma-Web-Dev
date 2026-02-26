console.log("Middlewares in Express Js")

const express = require('express')
const app = express()
const port = 3000
const blog = require('./routes/blog')
const fs = require("fs")

// app.use(express.static("public"))

app.use('/blog', blog)

//MiddleWare 1 - logger for our app0000
app.use((req, res, next) =>{
    console.log(req.headers);
    req.manish = 56;
    fs.appendFileSync("logs.txt", `${Date.now()} is a ${req.method} \n`)
    console.log(`${Date.now()} is a ${req.method} \n`);
    next();
} ) 

//MiddleWare 2
app.use((req, res, next) =>{
    console.log('m2');
    next();
} ) 

app.get('/about', (req, res) => {
  res.send('Hello World!' + req.manish);
})

app.get('/', (req, res) => {
  res.send('Hello World!');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
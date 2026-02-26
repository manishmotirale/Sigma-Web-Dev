console.log("Working with Files: fs and path Modules");

const fs = require("fs")

console.log(fs)

// fs.writeFileSync("manish.txt", "I am a good boy");
fs.writeFile("manish2.txt", "Manish has a powerrr", ()=>{
    console.log("done");
    fs.readFile("manish2.txt", (error, data)=>{
        console.log(error,data.toString())
    })
})

fs.appendFile("manish.txt", "Hey buddy", (e, d)=>{
    console.log(d)
})
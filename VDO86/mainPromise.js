import fs from "fs/promises"

let a = await fs.readFile("manish2.txt")

let b = await fs.writeFile("manish2.txt", "\n\n\n\n\n\n\n thsi is amezing promise")
console.log(a.toString(), b);

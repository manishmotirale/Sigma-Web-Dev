console.log("This is Loops Lecture");

let a = 1;

// for (let i = 0; i < 100; i++) {
//     console.log(a + i);
// }

let obj = {
    name: "Manish",
    role: "Programmer", 
    company: "Development"
}

for (const key in obj) {  //for in -> obj
    console.log(key);        
}

// for (const element of object) {  //for of -> arrays
    
// }

let i = 0;
// while(i < 6){
//     console.log(i);
//     i++;
// }

do {
    console.log(i);
    i++;
} while (i > 6);
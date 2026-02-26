console.log("Hello i am conditional statements") 

let age = 19;

// let grace = 2;
// console.log(age + grace);
// console.log(age - grace);
// console.log(age * grace);
// console.log(age / grace);
// console.log(age ** grace);
// console.log(age % grace);
// console.log(-age++);

if(age == 18){
    console.log("You can drive");
} else if(age > 18){
    console.log("You can not not drive");
}
 else{
    console.log("You can not drive");
}

let a = 6;
let b = 8;
let c = a < b ? (a-b) : (b-a); 
console.log(c);
console.log("Lets solve exercise 9");

let random = Math.random();
console.log(random)
let a = prompt("Enter first Num : ");
let c = prompt("Enter operation : ");
let b = prompt("Enter second Num : ");

let obj = {
    "+" : "-",
    "*" : "+",
    "-" : "/",
    "/" : "**",
}

if(random > 0.1){
    //perform correct calculation
    console.log(`The result is ${a} ${c} ${b}`)
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
} else{
    //perform faulty opeartion
    c = obj[c];
    alert(`the result is ${eval(`${a} ${c} ${b}`)}`);
}
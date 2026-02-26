console.log("This is Function lecture")

function nice(name){
    console.log("Hey I am " + name + " Motirale")
    console.log("Hey " + name + " fine")
    console.log("Hey " + name + " Happy")
    console.log("Hey " + name + " How are u")
    
}
nice("Manish")
nice("Shivam")

function sum(a, b, c=5){
    // console.log(a + b)
    return a+b;
}
result = sum(3, 5);
result1 = sum(34, 52);
result2 = sum(31, 15, 2);

console.log("The sum is: ", result);
console.log("The sum is: ", result1);
console.log("The sum is: ", result2);

const funct1 = (x) =>{
    console.log("I am An arrow Function ", x);
}

funct1(22);
funct1(88);
funct1(20);
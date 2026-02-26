let a = 5;

function factorial(number){
    let arr = Array.from(Array(number+1).keys())  // array declaration
    console.log(arr.slice(1,))
    let c = arr.slice(1,).reduce((a, b)=>{
        return a*b;
    })

    console.log(c)
}


function factFor(number){
    let fac = 1;
    for (let index = 1; index <= number; index++){
        fac = fac * index;
    }
    return fac;
}
console.log(factFor(a))
factorial(a)
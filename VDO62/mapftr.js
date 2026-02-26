let arr = [1, 13, 5, 7, 11];
//let newArr = []

// for(let idx = 0; idx < arr.length; idx++){
//     const ele = arr[idx];
//     newArr.push(ele**2);
// }

let newArr = arr.map((e, idx, array)=>{
    return e**2;  // map
})

console.log(newArr);

const greaterThanSeven = (e)=>{
    if(e > 7){
        return true;
    }
    return false;
}

console.log(arr.filter(greaterThanSeven));

let arr2 = [1, 2, 3, 4, 5, 6];

const red = (a, b)=>{
    return a+b;
}

console,log(arr2.reduce(red));
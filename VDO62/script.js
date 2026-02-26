console.log("Array Lecture")

let arr = [1, 3, 5, 2, 6];
// console.log(arr, typeof arr);
// console.log(arr.length);

console.log(arr.toString());
console.log(arr.sort());

console.log(arr.join("Mmnish"));
console.log(arr.splice(1, 2));

// for(let idx = 0; idx < arr.length; idx++){
//     const ele = arr[idx];
//     console.log(ele);
// }

// arr.forEach((value, idx, arr)=>{
//     console.log(value, idx, arr)
// })

let obj = {
    a: 1, 
    b: 2, 
    c: 3,
}

for(const key in obj){
    if(Object.hasOwnProperty.call(obj, key)){
        const ele = obj[key];
        console.log(key, ele);
    }
}
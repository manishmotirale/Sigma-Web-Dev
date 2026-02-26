console.log("Hey this is toturial 55")

var a = 5;  //globaly scoped
var b = 6;
var c = "Manish";

console.log(a + b + 8)

console.log(typeof a, typeof b, typeof c)

{
    let a = 66; //blocked scope 
    console.log(a)
}
console.log(a)

const k = 9;  // not changing val in whole code

let x = "Manish";
let y = 22;
let z = 3.55;
const p = true;
let q = undefined;
let r = null;

console.log(x, y, z, p, q, r)
console.log(typeof x, typeof y, typeof z, typeof p, typeof q, typeof r)

let o = {
    "name": "Manish", 
    "job code": 5000 ,
    is_handsome : true
}

console.log(o)
o.salary = "100cores";
console.log(o)
o.salary = "500cores";
console.log(o)

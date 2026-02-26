console.log('This is Promises');

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random();
    if (a < 0.5) {
        reject("No random no. is here")
    } else {
        setTimeout(() => {
            console.log("Yes I am done");
            resolve("Manish")
        }, 3000);
    }

})

let prom2 = new Promise((resolve, reject) => {
    let a = Math.random();
    if (a < 0.5) {
        reject("No random no. is here")
    } else {
        setTimeout(() => {
            console.log("Yes I am done 2");
            resolve("Manish 2")
        }, 3000);
    }

})

let p3 = Promise.all([prom1, prom2]);
p3.then((a) => {
    console.log(a);
}).catch((err) => {
    console.log(err);
})

let p4 = Promise.race([prom1, prom2]);
p4.then((a) => {
    console.log(a);
}).catch((err) => {
    console.log(err);
})

// prom1.then((a) => {
//     console.log(a);
// }).catch((err) => {
//     console.log(err);
// })
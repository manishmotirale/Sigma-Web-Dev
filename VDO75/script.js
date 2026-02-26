// async function getData() {
//     //simulate getting data from server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3000);
//     })
// }

// settle means resolve or reject
// resolve means promise has settled successfully 
// reject means promise has not settled successfully 

async function getData() {
    //simulate getting data from server
    // let x = await fetch('https://jsonplaceholder.typicode.com/posts',)
    
    let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    let data = await x.json()
    // console.log(data)
    return data
}

async function main() {
    console.log("Loading Modules");

    console.log("Do something else");

    console.log("Load Data");

    let data = await getData()

    console.log(data)

    console.log("Process Data");

    console.log("tast 2")

}

main()

// let data = getData()
// data.then((v) => {
//     console.log(data)
//     console.log("Process Data");
//     console.log("tast 2")
// })


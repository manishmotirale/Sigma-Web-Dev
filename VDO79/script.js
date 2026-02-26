// let obj = {
//     a: 1,
//     b: "Manish"
// }

// console.log(obj);

// let animal = {
//     eats: true
// };

// let rabbit = {
//     jumps: true
// };

// rabbit.__proto__ = animal; // sets rabbit.[[Prototype]] = animal

class Animal {
    constructor(name) {
        this.name = name
        console.log("Object is created...");
    }

    eats() {
        console.log("Kha loo ")
    }

    jumps() {
        console.log("Kuda loo ")
    }
}

class Lion extends Animal {
    constructor(name) {
        super(name)
        console.log("Object is created and he is lion...");
    }

    eats() {
        super.eats()
        console.log("Lion roars")
    }
}

let a = new Animal("Bunny");
console.log(a);

let l = new Lion("Shera");
console.log(l);
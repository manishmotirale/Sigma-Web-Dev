console.log("Exercise 10--> random name");

let rand = Math.random();
let first, second, third;
//0 0.33 0.66 1

// For 1st word 
if (rand < 0.33) {
    first = "Crazy";
} else if (rand < 0.66 && rand >= 0.33) {
    first = "Amazing";
} else {
    first = "Fire";
}

// For 2nd word 
rand = Math.random();
if (rand < 0.33) {
    second = "Engine";
} else if (rand < 0.66 && rand >= 0.33) {
    second = "Foods";
} else {
    second = "Garments";
}

// For 3rd word 
rand = Math.random();
if (rand < 0.33) {
    third = "Bros";
} else if (rand < 0.66 && rand >= 0.33) {
    third = "Limited";
} else {
    third = "Hub";
}

console.log(`$(first) $(second) $(third)`);

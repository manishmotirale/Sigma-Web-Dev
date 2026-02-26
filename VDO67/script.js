console.log("Manish")

// let bjs = document.getElementsByClassName("box");
// console.log(bjs);

// bjs[2].style.backgroundColor = "red";

// document.getElementById("redbox").style.backgroundColor = "red"

// document.querySelector(".box").style.backgroundColor = "green"

document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor = "green";
})

console.log(document.querySelector(".box")); //printing list
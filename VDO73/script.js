let button = document.getElementById("btn");

button.addEventListener("dblclick", ()=>{
    // alert("I was clicked, yayy")
    document.querySelector(".box").innerHTML = "<b>Yayy you wrwe clicked</b> Enjoy your click!"
})

button.addEventListener("contextmenu", ()=>{
    alert("dont hack us by right click plz")
})

button.addEventListener("keydown", (e)=>{
   console.log(e.key, e.keyCode, e)
})
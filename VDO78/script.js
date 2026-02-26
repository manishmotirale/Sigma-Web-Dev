let a = prompt("Enter first num : ")

let b = prompt("Enter second num : ")

if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("Sorr this is not allowed");
}

let sum = parseInt(a) + parseInt(b);  // parseint for making INT
function main() {
    let x = 1;
    try {
        console.log("The Sum is ", sum * x);
        return true;
    } catch (error) {
        console.log("Error aa gaya bhai");
        return false;
    }

    finally {
        console.log("Files are be");
    }
}

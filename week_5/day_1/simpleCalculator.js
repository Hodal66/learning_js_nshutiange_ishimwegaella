const prompt = require("prompt-sync")();
let num1 = Number(prompt("enter num1:"));
let num2 = Number(prompt("enter num2:"));
const simpleCalculator = (num1, num2) => {
    console.log("The sum is:" + (num1 + num2));
    console.log("product is:" + (num1 * num2));
    console.log("sub is:" + (num1 - num2));
    if (num2 !== 0) {
        console.log("division is:" + (num1 / num2));

    } else {
        console.log("the number is undefined");
    }
}
simpleCalculator(num1, num2);
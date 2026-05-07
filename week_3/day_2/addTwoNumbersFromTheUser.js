const prompt = require('prompt-sync')();
let num1 = prompt("Enter the first number: ");
let num2 = prompt("Enter the second number: ");
let convertedNum1 = Number(num1);
let convertedNum2 = Number(num2);
function addTwoNumbers(convertedNum1, convertedNum2) {
    console.log(`the sum is ${convertedNum1 + convertedNum2}`);
}
addTwoNumbers(convertedNum1, convertedNum2);
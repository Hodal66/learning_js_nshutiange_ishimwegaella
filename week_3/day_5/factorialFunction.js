const prompt = require("prompt-sync")();
let input = Number(prompt("Enter a number: "));

function factorial(num) {
  if (num < 0) {
    return "Factorial is not defined for negative numbers.";
  }

  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

// Validate input
if (isNaN(input)) {
  console.log("Please enter a valid number.");
} else {
  console.log(`Factorial of ${input} is: ${factorial(input)}`);
}
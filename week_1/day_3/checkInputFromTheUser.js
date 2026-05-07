const prompt = require('prompt-sync')();

const input = prompt("Enter a number: ");
const number = Number(input);

if (isNaN(number)) {
  console.log("❌ Invalid input");
} else {
  console.log("✅ Valid number:", number);
}
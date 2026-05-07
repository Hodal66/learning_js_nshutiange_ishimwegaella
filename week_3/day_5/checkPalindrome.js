const prompt = require("prompt-sync")();

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}


const input = prompt("Enter a word: ");

if (isPalindrome(input)) {
  console.log("It is a palindrome!");
} else {
  console.log("It is NOT a palindrome.");
}
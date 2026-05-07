const prompt = require("prompt-sync")();
let firstName = prompt("enter your first name:");
let lastName = prompt("enter your last name:");
let email = prompt("enter your email:");
let age = Number(prompt("enter your age:"));
email = email.toLowerCase();
let person = {
    firstName: firstName,
    lastName: lastName,
    Age: age,
    email: email
};
console.log(person);
var prompt = require('prompt-sync')();

let ages = prompt("Enter your age: ");
let marks = prompt("Enter your marks: ");
let convertedAges = Number(ages);
let convertedMarks = Number(marks);

if(convertedAges < 18){
    console.log("You are a minor.");
} else {
    if(convertedMarks < 50){
        console.log("You have failed.");
    } else {
        console.log("You have Passed.");
    }
    console.log("You are not a minor.");
}
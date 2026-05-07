const prompt = require("prompt-sync")();

let marksDatabase = [];
let sum = 0;


for (let i = 1; i <= 3; i++) {
    let marks = Number(prompt("please enter marks " + i + ":"));
    marksDatabase.push(marks);
    sum += marks;
}

console.log("marks:", marksDatabase);
console.log("sum:", sum);
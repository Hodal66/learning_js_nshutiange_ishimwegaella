const prompt = require("prompt-sync")();

function calculateAverage() {
    let subjects = [];
    let marks = [];
    let sum = 0;

    let totalSubjects = Number(prompt("How many subjects? "));

    for (let i = 1; i <= totalSubjects; i++) {
        let subjectName = prompt("Enter subject " + i + ": ");
        subjects.push(subjectName);

        let subjectMarks = Number(prompt("Enter marks for " + subjectName + ": "));
        marks.push(subjectMarks);

        sum += subjectMarks;
    }

    let average = sum / totalSubjects;

    console.log("\nSubjects:", subjects);
    console.log("Marks:", marks);
    console.log("Total Sum:", sum);
    console.log("Average:", average);
}

calculateAverage();
const students = [{
        id: 1,
        fullName: "Alice Uwase",
        age: 20,
        className: "S6 A",
        gender: "F",
        grades: [78, 85, 90, 66, 88],
        attendance: 92
    },
    {
        id: 2,
        fullName: "Jean Claude",
        age: 22,
        className: "S6 A",
        gender: "M",
        grades: [45, 50, 40, 60, 55],
        attendance: 80
    }, {
        id: 3,
        fullName: "keza",
        age: 20,
        className: "S6 A",
        gender: "F",
        grades: [40, 60, 70, 90, 35],
        attendance: 84
    }, {
        id: 4,
        fullName: " Claudine",
        age: 27,
        className: "S6 A",
        gender: "F ",
        grades: [43, 57, 49, 69, 75],
        attendance: 86
    }, {
        id: 5,
        fullName: "Jean daniel",
        age: 32,
        className: "S6 A",
        gender: "M",
        grades: [95, 80, 90, 20, 95],
        attendance: 81
    }, {
        id: 6,
        fullName: " Claudette",
        age: 19,
        className: "S6 A",
        gender: "F ",
        grades: [45, 55, 78, 69, 75],
        attendance: 88
    }, {
        id: 7,
        fullName: "sam drogba",
        age: 37,
        className: "S6 A",
        gender: "M",
        grades: [95, 80, 90, 20, 95],
        attendance: 20
    }, {
        id: 8,
        fullName: " kelly",
        age: 29,
        className: "S6 A",
        gender: "M ",
        grades: [43, 57, 49, 69, 75],
        attendance: 86
    }, {
        id: 9,
        fullName: "Jean daniel",
        age: 32,
        className: "S6 A",
        gender: "M",
        grades: [95, 80, 90, 20, 95],
        attendance: 81
    }, {
        id: 10,
        fullName: " Claudine",
        age: 27,
        className: "S6 A",
        gender: "F ",
        grades: [3, 7, 9, 6, 5],
        attendance: 10
    }, {
        id: 11,
        fullName: "Jean poul",
        age: 32,
        className: "S6 A",
        gender: "M",
        grades: [25, 10, 11, 18, 3],
        attendance: 20
    }, {
        id: 12,
        fullName: "peace",
        age: 22,
        className: "S6 A",
        gender: "F",
        grades: [35, 90, 50, 90, 95],
        attendance: 81
    }, {
        id: 13,
        fullName: "ornella",
        age: 23,
        className: "S6 A",
        gender: "F",
        grades: [65, 90, 80, 90, 85],
        attendance: 85
    }, {
        id: 14,
        fullName: "queen",
        age: 28,
        className: "S6 A",
        gender: "F",
        grades: [75, 70, 50, 91, 55],
        attendance: 88
    }, {
        id: 15,
        fullName: "aline",
        age: 25,
        className: "S6 A",
        gender: "F",
        grades: [36, 60, 50, 20, 65],
        attendance: 80
    }, {
        id: 16,
        fullName: "tresor",
        age: 24,
        className: "S6 A",
        gender: "M",
        grades: [85, 30, 60, 70, 75],
        attendance: 60
    }, {
        id: 17,
        fullName: "david",
        age: 29,
        className: "S6 A",
        gender: "M",
        grades: [100, 90, 91, 80, 95],
        attendance: 90
    }, {
        id: 18,
        fullName: "melissa",
        age: 22,
        className: "S6 A",
        gender: "F",
        grades: [55, 40, 80, 60, 55],
        attendance: 78
    }, {
        id: 19,
        fullName: "regis",
        age: 23,
        className: "S6 A",
        gender: "M",
        grades: [75, 80, 70, 60, 85],
        attendance: 86
    }, {
        id: 20,
        fullName: "emanuel",
        age: 22,
        className: "S6 A",
        gender: "M",
        grades: [15, 5, 1, 8, 4],
        attendance: 40
    }, {
        id: 21,
        fullName: "rachel",
        age: 22,
        className: "S6 A",
        gender: "F",
        grades: [55, 70, 60, 90, 85],
        attendance: 86
    },


];



function calculateAverage(grades) {
    let sum = grades.reduce((total, num) => total + num, 0);
    return sum / grades.length;
}


students.forEach(student => {
    student.average = calculateAverage(student.grades);
});

console.log("Students with averages:");
console.log(students);



let topStudent = students.reduce((best, current) => {
    return current.average > best.average ? current : best;
});

console.log("\nTop student:");
console.log(topStudent.fullName, "with average:", topStudent.average);



let passedStudents = students.filter(student => student.average >= 50);

console.log("\nPassed students:");
passedStudents.forEach(student => {
    console.log(student.fullName, "-", student.average);
});



let lowAttendance = students.filter(student => student.attendance < 85);

console.log("\nStudents with low attendance:");
lowAttendance.forEach(student => {
    console.log(student.fullName, ":", student.attendance + "%");
});
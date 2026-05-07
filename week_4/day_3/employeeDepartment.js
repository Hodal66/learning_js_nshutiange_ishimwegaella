const prompt = require("prompt-sync")();

let employeeDatabase = [{
        id: 12,
        fullName: "keza",
        department: "Data"
    },
    {
        id: 13,
        fullName: "kelly",
        department: "IT"
    },
    {
        id: 14,
        fullName: "kessy",
        department: "IT"
    },
    {
        id: 15,
        fullName: "ange",
        department: "IT"
    },
    {
        id: 16,
        fullName: "nshuti",
        department: "IT"
    },
    {
        id: 17,
        fullName: "tesi",
        department: "Marketing"
    }, {
        id: 18,
        fullName: "samy",
        department: "Marketing"
    }, {
        id: 19,
        fullName: "bruce",
        department: "Data",
    },
    {
        id: 17,
        fullName: "ketia",
        department: "Data",
    },
    {
        id: 17,
        fullName: "queen",
        department: "Marketing"
    }
];

let answer = prompt("Do you want to see departments? (yes/no): ");

if (answer === "yes") {


    let departments = [...new Set(
        employeeDatabase.map(emp => emp.department.trim())
    )];


    console.log("Available Departments:");
    console.log(departments);


    let chosenDept = prompt("Enter department name: ")
        .trim()
        .toLowerCase();

    let result = employeeDatabase.filter(emp =>
        emp.department.trim().toLowerCase() === chosenDept
    );


    if (result.length > 0) {
        console.log("Employees in " + chosenDept.toUpperCase() + " department:");
        console.log(result);
    } else {
        console.log("No employees found in that department.");
    }

} else {
    console.log("welcome to timtom aviation.");
}
const prompt = require("prompt-sync")();

const patients = [{
        id: 1,
        fullName: "Marie Claire",
        age: 35,
        gender: "F",
        diseases: ["diabetes", "hypertension"],
        visits: [
            { date: "2026-01-10", cost: 50 },
            { date: "2026-02-12", cost: 80 }
        ],
        insurance: true
    },
    {
        id: 2,
        fullName: "Eric Ndayisenga",
        age: 42,
        gender: "M",
        diseases: ["malaria"],
        visits: [
            { date: "2026-03-01", cost: 30 }
        ],
        insurance: false
    }, {
        id: 3,
        fullName: "mugisha Eric",
        age: 40,
        gender: "M",
        diseases: ["diabetes"],
        visits: [
            { date: "2026-03-01", cost: 30 }
        ],
        insurance: true
    }, {
        id: 4,
        fullName: "kelia",
        age: 32,
        gender: "F",
        diseases: ["typhoid"],
        visits: [
            { date: "2026-05-08", cost: 40 }
        ],
        insurance: true
    }, {
        id: 5,
        fullName: "murisa",
        age: 22,
        gender: "F",
        diseases: ["diabetes"],
        visits: [
            { date: "2026-08-05", cost: 30 }
        ],
        insurance: false
    }, {
        id: 6,
        fullName: "mucyo",
        age: 42,
        gender: "M",
        diseases: ["diabetes"],
        visits: [
            { date: "2026-07-04", cost: 30 }
        ],
        insurance: true
    }, {
        id: 7,
        fullName: "musoni",
        age: 34,
        gender: "M",
        diseases: ["malaria"],
        visits: [
            { date: "2025-03-01", cost: 20 }
        ],
        insurance: true
    }, {
        id: 8,
        fullName: "peace",
        age: 29,
        gender: "F",
        diseases: ["    asthma"],
        visits: [
            { date: "2023-03-06", cost: 40 }
        ],
        insurance: true
    },
    {
        id: 9,
        fullName: "nelson",
        age: 20,
        gender: "M",
        diseases: ["asthma"],
        visits: [
            { date: "2022-06-11", cost: 40 }
        ],
        insurance: true
    },
    {
        id: 10,
        fullName: "manzi",
        age: 30,
        gender: "M",
        diseases: ["malaria"],
        visits: [
            { date: "2026-03-11", cost: 20 }
        ],
        insurance: true
    },
    {
        id: 11,
        fullName: "quincy",
        age: 32,
        gender: "F",
        diseases: ["hypertension"],
        visits: [
            { date: "2024-04-10", cost: 40 }
        ],
        insurance: false
    },
    {
        id: 12,
        fullName: "Elizabeth",
        age: 42,
        gender: "F",
        diseases: ["diabetes"],
        visits: [
            { date: "2022-01-09", cost: 30 }
        ],
        insurance: true
    },
    {
        id: 13,
        fullName: "John Doe",
        age: 45,
        gender: "M",
        diseases: ["hypertension"],
        visits: [
            { date: "2026-02-05", cost: 50 },
            { date: "2026-05-03", cost: 40 },
            { date: "2026-07-08", cost: 30 }

        ],
        insurance: true
    },
    {
        id: 14,
        fullName: "amina",
        age: 28,
        gender: "F",
        diseases: ["asthma"],
        visits: [
            { date: "2026-01-05", cost: 40 },
            { date: "2026-03-10", cost: 60 }
        ],
        insurance: true
    }, {
        id: 15,
        fullName: "anitha",
        age: 38,
        gender: "F",
        diseases: ["typhoid"],
        visits: [
            { date: "2023-01-05", cost: 40 },
            { date: "2024-03-10", cost: 60 },
            { date: "2025-04-10", cost: 30 },
            { date: "2026-03-10", cost: 50 }

        ],
        insurance: true
    }, {
        id: 16,
        fullName: "aline",
        age: 25,
        gender: "F",
        diseases: ["marasmus"],
        visits: [
            { date: "2024-01-05", cost: 20 },
            { date: "2025-03-10", cost: 40 },
            { date: "2026-05-10", cost: 30 },
        ],
        insurance: true
    }, {
        id: 17,
        fullName: "ally",
        age: 21,
        gender: "M",
        diseases: ["haemophilia"],
        visits: [

            { date: "2022-03-10", cost: 60 }
        ],
        insurance: false
    }, {
        id: 18,
        fullName: "janvier",
        age: 48,
        gender: "M",
        diseases: ["heart disease"],
        visits: [
            { date: "2021-01-05", cost: 40 },
            { date: "2023-03-10", cost: 60 },
            { date: "2026-04-10", cost: 60 }
        ],
        insurance: true
    }, {
        id: 19,
        fullName: "alia",
        age: 28,
        gender: "F",
        diseases: ["asthma"],
        visits: [
            { date: "2026-01-05", cost: 20 },

        ],
        insurance: false
    }, {
        id: 20,
        fullName: "samuel",
        age: 30,
        gender: "M",
        diseases: ["heart disease"],
        visits: [
            { date: "2026-01-05", cost: 40 },
            { date: "2026-03-10", cost: 60 }
        ],
        insurance: true
    },
];


//  MENU

console.log(" HOSPITAL PATIENT RECORDS SYSTEM ");
console.log("1. Total cost of visits for each patient");
console.log("2. Display patients with diabetes");
console.log("3. Patients with more than 2 visits");
console.log("4. Total hospital revenue");
console.log("5. Patients with insurance");
console.log("6. Patients without insurance");

let choice = Number(prompt("enter your choice: "));


//  TASK 1

if (choice === 1) {

    console.log(" Total Cost for Each Patient ");

    patients.forEach(patient => {

        let totalCost = patient.visits.reduce((sum, visit) => {
            return sum + visit.cost;
        }, 0);

        console.log(patient.fullName + " => $" + totalCost);
    });
}


//  TASK 2 
else if (choice === 2) {

    console.log("Patients with Diabetes ");

    let diabeticPatients = patients.filter(patient => {
        return patient.diseases.includes("diabetes");
    });

    diabeticPatients.forEach(patient => {
        console.log(patient.fullName);
    });
}


//  TASK 3 
else if (choice === 3) {

    console.log("Patients with More Than 2 Visits");

    let manyVisits = patients.filter(patient => {
        return patient.visits.length > 2;
    });

    manyVisits.forEach(patient => {
        console.log(patient.fullName + " => Visits: " + patient.visits.length);
    });
}


//  TASK 4 
else if (choice === 4) {

    console.log("Total Hospital Revenue ");

    let totalRevenue = patients.reduce((hospitalTotal, patient) => {

        let patientTotal = patient.visits.reduce((sum, visit) => {
            return sum + visit.cost;
        }, 0);

        return hospitalTotal + patientTotal;

    }, 0);

    console.log("Total Revenue => $" + totalRevenue);
}


//  TASK 5
else if (choice === 5) {

    console.log(" Patients With Insurance ");

    let insuredPatients = patients.filter(patient => {
        return patient.insurance === true;
    });

    insuredPatients.forEach(patient => {
        console.log(patient.fullName);
    });
}


//  TASK 6 
else if (choice === 6) {

    console.log(" Patients Without Insurance ");

    let uninsuredPatients = patients.filter(patient => {
        return patient.insurance === false;
    });

    uninsuredPatients.forEach(patient => {
        console.log(patient.fullName);
    });
} else {
    console.log("Invalid choice!");
}
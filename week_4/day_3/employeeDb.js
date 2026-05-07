let employeeDatabase = [{
        id: 12,
        firstName: "keza",
        lastName: "olesiah",
        age: 21,
        email: "alexia@gmail.com",

        phoneNumber: "0769543046",
        address: "KG23",
        salary: 20000,
        department: "Data",
        isPaid: true
    },
    {
        id: 13,
        firstName: "kelly",
        department: "IT ",
        lastName: "teta",
        age: 21,
        email: "teta@gmail.com",

        phoneNumber: "0769543046",
        address: "KG23",
        salary: 20000,

        isPaid: true
    },
    {
        id: 14,
        firstName: "keza",
        lastName: "olesiah",
        age: 21,
        department: "IT ",

        phoneNumber: "0769543046",
        address: "KG23",
        salary: 20000,

        isPaid: true
    },
    {
        id: 15,
        firstName: "tesi",
        lastName: "kariza",
        age: 21,
        department: "IT ",
        phoneNumber: "0769543046",
        address: "KG23",
        salary: 20000,

        isPaid: true
    },
    {
        id: 16,
        firstName: "tesi",
        lastName: "kariza",
        age: 21,
        department: "IT ",
        phoneNumber: "0769543046",
        address: "KG23",
        salary: 20000,

        isPaid: true

    },
    {
        id: 17,
        firstName: "tesi",
        lastName: "kariza",
        age: 21,
        department: "marketing",
        phoneNumber: "0769543046",
        address: "KG23",
        salary: 20000,

        isPaid: true
    }
];
let itEmployees = employeeDatabase.filter(employee =>
    employee.department.trim() === "IT"
);

console.log(itEmployees);
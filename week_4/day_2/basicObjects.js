let person = {
    name: "ange",
    age: 32,
    country: "Rwanda"
};
console.log(person.country);
let student = {
    name: "sam",
    age: 12,
    country: "DRC",
    grade: "A",
    isPaid: false,

};
if (student.isPaid) {
    console.log(`student ${student.name}is allowed to attend class`);

} else {
    console.log(`student ${student.name}is not allowed to enter class `)
const prompt = require("prompt-sync")();
function checkFullName(){
    let firstName=prompt("enter your first name: ");
    let lastName=prompt("enter your last name: ");
     console.log(`Hello ${firstName} ${lastName} welcome to TimTom Aviation!`);
}

checkFullName();
checkFullName();
checkFullName();
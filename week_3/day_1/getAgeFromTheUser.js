const prompt = require("prompt-sync")();
let age=prompt("enter your age: ");
let convertedAge=Number(age);

function checkAge(){
    if(convertedAge>20){
        console.log("you are an adult");
    }
    else if(convertedAge<20){
        console.log("you are still a child");
    }
    else{
        console.log("please enter the correct age!");
    }
}

checkAge();
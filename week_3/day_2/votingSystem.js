const prompt=require('prompt-sync')();
let firstName=prompt("enter your first name:");
let lastName=prompt("enter your las name:");
let age=prompt("enter your age:");
let convertedAge=Number(age);
function voting(firstName,lastName,convertedAge){
    if(convertedAge>25){
        console.log(`${firstName }  ${lastName} has ${convertedAge} years so, allowed to vote!`);
    }
    else if(convertedAge<25){
        console.log(`${firstName} ${lastName} has${convertedAge} years so, not allowed to vote!`);
    }
    else{
        console.log("try valid age!");
    }
}
voting(firstName,lastName,convertedAge);
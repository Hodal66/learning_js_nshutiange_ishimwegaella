const prompt=require("prompt-sync")();
let age=Number(prompt("enter your age:"));
function voting(age){
    let result= (age>18)?"allowed to vote":"not allowed";
    if(isNaN(age)||isNaN(age)){
        console.log("try valide age");

    }
    else{
    return result;
    }
}
console.log(voting(age));
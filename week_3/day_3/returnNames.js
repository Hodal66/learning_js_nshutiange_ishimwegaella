const prompt=require("prompt-sync")();
let fullNames=prompt("enter your full names:");
function getFullNames(fullNames){
    console.log("welcome to Timtom aviation");
    console.log("your name is:");
    return fullNames;

}
let myFullName=getFullNames(fullNames);
console.log(myFullName);
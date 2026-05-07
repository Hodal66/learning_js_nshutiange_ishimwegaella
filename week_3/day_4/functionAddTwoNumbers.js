const prompt=require("prompt-sync")();
let num1=Number(prompt("enter the first number:"));
let num2=Number(prompt("enter second number:"));

function addTwoNumbers(num1,num2){
    console.log("the sum is:");
    if(isNaN(num1) || isNaN(num2)){
       return "enter valid number";
    }
    else{
      
    return `the sum is: ${num1+num2}, the sub is: ${num1-num2}, the mult is: ${num1*num2} the div is:${num1/num2}` ;
    }
}
console.log(addTwoNumbers(num1,num2));

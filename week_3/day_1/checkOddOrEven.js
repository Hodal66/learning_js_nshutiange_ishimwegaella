const prompt = require("prompt-sync")();
let number = prompt("enter a number: ");
let convertedNumber = Number(number);

function checkOddOrEven(){
    if(convertedNumber%2==0){
        console.log("The number is even");
    }
    else if(convertedNumber%2==1){
        console.log("The number is odd");
    }
    else{
        console.log("please enter a real number!");
    }
}
checkOddOrEven();


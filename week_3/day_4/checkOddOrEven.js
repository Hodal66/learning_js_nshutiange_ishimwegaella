
const prompt=require("prompt-sync")();
let num =Number(prompt("enter a number:"));
function checkOddorEven(num){
    if(num%2==o){
        console.log("is even"); 
    }
    else if(num%2==1){
        console.log("is odd");
    }
    else{
        console.log("enter number only");
    }
    return num;
}
checkOddOrEven(num);

    

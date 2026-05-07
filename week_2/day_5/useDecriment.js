const prompt = require("prompt-sync")();
let num=prompt("enter a number: ");
let convertedNum=Number(num);
if(convertedNum<1){
    console.log("enter a valid number");
}
else{
    for(let i=convertedNum; i>=1; i--){
        console.log(i);
    }
}
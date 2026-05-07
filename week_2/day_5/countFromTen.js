const prompt = require("prompt-sync")();
let num=prompt("enter a number: ");
let convertedNum=Number(num);
while(convertedNum>=1){
    console.log(convertedNum);
    convertedNum--;
}
const prompt = require("prompt-sync")();
let num=prompt("enter a number: ");
let convertedNum=Number(num);
if(convertedNum>10){
console.log("enter a valid number");
}
else{
do{
    console.log(convertedNum);
    convertedNum++;
}
while(convertedNum<=10);
}

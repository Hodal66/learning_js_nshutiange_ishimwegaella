const prompt = require("prompt-sync")();
let num=prompt("enter a number: ");
let convertedNum=Number(num);
if (convertedNum>10){
    console.log("the number is greater than ten");
}
else{
    for(let i=convertedNum; i<=10; i++){
        console.log(i);
    }
}
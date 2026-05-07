const prompt=require("prompt-sync")();
let num=prompt("enter a number: ");

let convertedNum=Number(num);
if(convertedNum%2==0){
    console.log(`${convertedNum} is an even number`);
}
else if(convertedNum%2==1){
    console.log(`${convertedNum} is an odd number`);
}
else{
    console.log(" try  a valid number");
}
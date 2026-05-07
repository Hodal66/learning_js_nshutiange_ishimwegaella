const prompt=require("prompt-sync")();
let num=prompt("enter a number: ");
let convertedNum=Number(num);
do{
    console.log(num);
    num++;
}
while(num<=5);

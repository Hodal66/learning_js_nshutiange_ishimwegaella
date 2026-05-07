const prompt=require("prompt-sync")();
let first=Number(prompt("enter the first number:"));
let second=Number(prompt("enter the last number:"));

for(let num=first;num<=second;num++){
    console.log(num);
}

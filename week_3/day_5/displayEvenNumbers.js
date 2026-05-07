const prompt = require("prompt-sync")();

function getEvenNumbers(number){
    let evens=[];
for(let num=1;num<=number;num++){
    if(num%2==0){
        evens.push(num);

    }
}
return evens;
}
let result=getEvenNumbers(number);
console
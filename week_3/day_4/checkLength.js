const prompt=require("prompt-sync")();
let sentence=prompt("enter your wondering sentence: ");
function countWords(sentence){
    return sentence .length;

}
console.log("the length is:");

console.log(countWords(sentence));
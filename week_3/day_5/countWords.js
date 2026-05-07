const prompt=require("prompt-sync")();
let sentence=prompt("enter your wondering sentence: ");
function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;
}
console.log(countWords(sentence));
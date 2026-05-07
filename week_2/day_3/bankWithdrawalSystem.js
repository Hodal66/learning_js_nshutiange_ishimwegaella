const prompt=require("prompt-sync")();
let balance=prompt("enter your balance: ");
let convertedBalance=Number(balance);
let withdrawAmount=prompt("enter the amount you want to withdraw: ");
let convertedWithdrawAmount=Number(withdrawAmount);
if(convertedWithdrawAmount<=0){
    console.log("error: invalid amount!");

}
else if(convertedWithdrawAmount>convertedBalance){
    console.log(" insufficient funds!");
}
else{
    let newBalance=convertedBalance-convertedWithdrawAmount;
console.log("your new balance is: "+newBalance);
}
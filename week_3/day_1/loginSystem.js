let correctUsername="Ange";
let correctPassword=1234;
let attempts=0;
const prompt = require("prompt-sync")();
let username=prompt("enter your username: ");
let password=prompt("enter your password: ");
let convertedPassword=Number(password);
function loginSystem(){
if(username===correctUsername && convertedPassword===correctPassword){
    console.log("successfully logged in");
}
else{
    while(attempts<3){
        console.log("incorrect username or password, try again");
        
        if(username===correctUsername && password===correctPassword){
            console.log("successfully logged in");
            break;
        }

        attempts++;
    }
    if(attempts===3){
        console.log("too many attempts, account locked");
    }
}
}
loginSystem();


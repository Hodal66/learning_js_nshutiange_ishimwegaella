const prompt=require("prompt-sync")();
let age=prompt("enter your age: ");
let convertedAge=Number(age);

if(convertedAge<0){
    console.log("invalid age");
}
else if(convertedAge<18){
    console.log("you are not allowed to vote");
}
else if(convertedAge>18&&convertedAge<59){
    console.log("you are allowed to vote");
}
else if(convertedAge>=60){
    console.log("you are allowed to vote and you are a senior citizen");
}
else{
    console.log("try a valid inputs!!");
}

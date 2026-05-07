const prompt=require("prompt-sync")();
let marks=prompt("enter your marks:");
let convertedMarks=Number(marks);

if(convertedMarks<0 || convertedMarks>100){
    console.log("invalid marks");
}
if(convertedMarks>80 && convertedMarks<=100){
    console.log("your grade is A and your performance is Exellent!");
}
else if(convertedMarks>70 && convertedMarks<80){
    console.log("your grade is B and your performance is very Good!");
}
    else if(convertedMarks>60 && convertedMarks<70){
        console.log("your grade is C and your performance is Good!");
    }
    else if(convertedMarks>50&&convertedMarks<60 ){
        console.log("your grade is D and your performance is Need Improvement!");
}
else if( convertedMarks<50){
    console.log("your grade is E and your performance is failed!");
}
else{
    console.log("try another valid input!!");
}
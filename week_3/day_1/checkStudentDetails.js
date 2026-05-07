const prompt = require("prompt-sync")();

function checkFullName(){
    let fullName = prompt("enter your full name: ");
}
function checkMarks(){
    let marks = prompt("enter your marks: ");
    let convertedMarks = Number(marks);
    if(convertedMarks<=0 || convertedMarks>100){
        console.log("enter marks between 0 and 100");
    }
    else if(convertedMarks>80 && convertedMarks<100){
        console.log("Grade A");
    }
    else if(convertedMarks>60 && convertedMarks<80){
        console.log("Grade B");
    }
else if(convertedMarks>50 && convertedMarks<60){
    console.log("Grade C");
}
else if(convertedMarks<50){
    console.log("failed");

}
else{
    console.log("invalid marks");
}
}
checkFullName();
checkMarks();
    


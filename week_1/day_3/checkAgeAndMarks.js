let age=22, marks=75;
if(age>20){
    console.log("allowed to get marks");
    
}
if(marks>80&&marks<100){
    console.log("grade A");
}
else if(marks>70&&marks<80){
    console.log("grade B");
}
else if(marks>60&&marks<70){
    console.log("grade C");
}
else if(marks>50&&marks<60){
    console.log("grade D");

}
else if(marks<50){
    console.log("failed");
}
else if(age<20){
    console.log("not allowed to get marks");
}
else{
    console.log("invalid input");
}
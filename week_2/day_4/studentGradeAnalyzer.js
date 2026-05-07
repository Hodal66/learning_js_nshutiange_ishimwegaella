const prompt = require("prompt-sync")();
let marks = prompt("enter your marks: ");
let convertedMarks = Number(marks);


    if(convertedMarks>=0 && convertedMarks<=100){
        switch(true){
            case convertedMarks>=80 && convertedMarks<=100:
                console.log("Grade A");
                console.log("Excellent performance!");
                break;
            case convertedMarks>=70 && convertedMarks<=89:
                console.log("Grade B");
                console.log("Very good performance!");
                break;
                case convertedMarks>=60 && convertedMarks<=79:
                    console.log("Grade C");
                    console.log("Good performance!");
                    break;
                    case convertedMarks>=50 && convertedMarks<=69:
                        console.log("Grade D");
                        console.log("Needs improvement!");
                        break;
                            default:
                                console.log("failed");
                                 console.log("poor performance!");

        }
    }
    else{
        console.log("invalid marks");
    }


    

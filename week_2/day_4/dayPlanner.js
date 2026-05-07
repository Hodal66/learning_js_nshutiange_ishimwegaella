const prompt = require("prompt-sync")();
let days=prompt("enter the day of the week: ");
let convertedDays=Number(days);

if(convertedDays!= Number(convertedDays)){
    console.log("invalid input! ");

}
else{
    switch(convertedDays){
        case 1:
            console.log("Monday");
            break;
            case 2:
              console.log("tuesday");
                break;
                case 3:
                    console.log("wednesday");
                    break;
                    case 4:
                        console.log("thursday");
                        break;
                        case 5:
                            console.log("friday");
                            break;
                            case 6:
                    console.log("saturday");
                    break;
                    case 7:
                        console.log("sunday");
                        break;
                        default:
                            console.log("invalid input! please enter a number between 1 and 7");
    }            
}
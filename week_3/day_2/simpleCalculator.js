const prompt = require('prompt-sync')();
let operator=prompt("Enter the operator: ");
let num1=prompt("Enter the first number: ");
let num2=prompt("Enter the second number: ");
let convertedNum1=Number(num1);
let convertedNum2=Number(num2);
function simpleCalculator(operator, convertedNum1, convertedNum2) {
    switch(operator){
        case "+":
            console.log(`the sum is ${convertedNum1 + convertedNum2}`);
            break;
            case "-":
                console.log(`the subtraction is ${convertedNum1 - convertedNum2}`);
                break;
                case "*":
                    console.log(`the multiplication is ${convertedNum1 * convertedNum2}`);
                    break;
                    case "/":
                        console.log(`the division is ${convertedNum1 / convertedNum2}`);
                        break;
                        default:
                            console.log("invalid operation");
                                
            
    }
}
simpleCalculator(operator, convertedNum1, convertedNum2);   

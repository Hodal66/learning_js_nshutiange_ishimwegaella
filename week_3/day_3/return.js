function display(){
    console.log("this will be executed");
    return "returning from the function ";
    console.log("this will not be executed");
}
let message=display();
console.log(message);
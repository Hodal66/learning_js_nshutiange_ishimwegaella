const prompt = require("prompt-sync")();

let name = prompt("Enter your name:");
const sayHello = (name) => {
    console.log(name + "welcome to timtom aviation");

}
sayHello(name);
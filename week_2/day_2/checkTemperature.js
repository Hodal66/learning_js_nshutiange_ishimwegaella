const prompt=require("prompt-sync")();
let temperature=prompt("enter the temperature: ");
let convertedTemperature=Number(temperature);

if(convertedTemperature<15){
    console.log("warm clothes");
}
else if(convertedTemperature>15&&convertedTemperature<25){
    console.log("normal clothes");
}
else if(convertedTemperature>25){
    console.log("light clothes");
}
else{
    console.log("please enter a valid temperature");
}

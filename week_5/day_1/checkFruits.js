const prompt = require("prompt-sync")();
let numOfFood = Number(prompt("enter number of food:"));
let numOfDrinks = Number(prompt("enter number of drinks:"));
const checkFoodAndDrinks = (numOfFood, numOfDrinks) => {
    if (numOfFood < 0) {
        console.log("you can't enter negative number");
    } else if (numOfDrinks < 0) {
        console.log("you can't enter negative number of drinks");
    } else {
        let foodDb = [];
        let drinksDb = [];
        for (let i = 1; i <= numOfFood; i++) {
            let food = prompt(`enter food ${i} : `);
            foodDb.push(food);
        }
        for (let i = 1; i <= numOfDrinks; i++) {
            let drinks = prompt(`enter drink ${i}: `);
        }
        let finalDrinksAndFood = [...foodDb, ...drinksDb];
        console.log(finalDrinksAndFood);
    }
}
checkFoodAndDrinks(numOfFood, numOfDrinks);
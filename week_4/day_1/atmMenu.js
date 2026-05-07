const prompt = require("prompt-sync")();

function atm() {
    let balance = 10000;

    let choice;

    do {
        console.log("\n--- ATM MENU ---");
        console.log("1. Deposit");
        console.log("2. Withdraw");
        console.log("3. Check Balance");
        console.log("4. Exit");

        choice = Number(prompt("Choose an option: "));



        if (choice === 1) {
            let amount = Number(prompt("Enter amount to deposit: "));
            balance += amount;
            console.log("Deposit successful!");
            console.log("The New Balance is :", balance);
        } else
        if (choice === 2) {
            let amount = Number(prompt("Enter amount to withdraw: "));
            if (amount > balance) {
                console.log("Insufficient funds!");
                console.log("The  Balance is :", balance);
            } else {
                balance -= amount;
                console.log("Withdrawal successful!");
                console.log("The New Balance is :", balance);
            }
        } else if (choice === 3) {
            console.log("Your balance is: " + balance);
        } else if (choice === 4) {
            console.log("Thank you for using the ATM!");
        } else {
            console.log("Invalid option. Try again.");
        }

    } while (choice !== 4);
}

atm();
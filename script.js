
let balance = 1000;

function login() {
    let card = document.getElementById("card").value;
    let pin = document.getElementById("pin").value;

    if (card === "1234567890123456" && pin === "1234") {
        document.getElementById("message").innerText = "Login Successful!";
        document.getElementById("account").style.display = "block";
        document.getElementById("balance").innerText =
            "Your balance: $" + balance;
    } else {
        document.getElementById("message").innerText =
            "Invalid Card Number or PIN!";
    }
}

function withdraw() {
    document.getElementById("withdrawBox").style.display = "block";
}

function confirmWithdraw() {
    let amount = Number(document.getElementById("amount").value);

    if (amount > 0 && amount <= balance) {
        balance -= amount;

        document.getElementById("balance").innerText =
            "Your balance: $" + balance;

        document.getElementById("message").innerText =
            "Withdrawal Successful!";

        document.getElementById("withdrawBox").style.display = "none";
        document.getElementById("amount").value = "";
    } else {
        document.getElementById("message").innerText =
            "Invalid Amount or Insufficient Balance!";
    }
}

function logout() {
    document.getElementById("account").style.display = "none";
    document.getElementById("withdrawBox").style.display = "none";
    document.getElementById("message").innerText = "You logged out.";
}

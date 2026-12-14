
function login() {

    let card = document.getElementById("card").value;
    let pin = document.getElementById("pin").value;

    if (card === "1234567890123456" && pin === "1234") {

        document.getElementById("message").innerText = "Login Successful!";

        document.getElementById("account").style.display = "block";

    } else {

        document.getElementById("message").innerText =
            "Invalid Card Number or PIN!";
    }
}

function logout() {

    document.getElementById("account").style.display = "none";

    document.getElementById("message").innerText = "You logged out.";

    document.getElementById("card").value = "";
    document.getElementById("pin").value = "";
}

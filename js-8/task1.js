 function generateUsername() {
    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;

    if (firstName.length < 3 || lastName.length < 3) {
        alert("Both first name and last name should have at least 3 letters");
        return;
    }

    let firstPart = firstName.substring(0, 3).toLowerCase();
    let lastPart = lastName.substring(0, 3).toLowerCase();
    let randomNumber = Math.floor(Math.random() * 900) + 100;

    let username = firstPart + lastPart + randomNumber;

    document.getElementById("username").textContent = username;
}

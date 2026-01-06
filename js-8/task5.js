function validateEmail() {
    let email = document.getElementById("emailInput").value.trim();

    if (email === "") {
        alert("Please enter an email");
        return;
    }

    // Simple email regex validation
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
    
    if (emailRegex.test(email)) {
        let parts = email.split("@");
        let username = parts[0];
        let domain = parts[1];
        document.getElementById("result").textContent = 
            `Valid Email!\nUsername: ${username}\nDomain: ${domain}`;
    } else {
        document.getElementById("result").textContent = "Invalid Email Format";
    }
}

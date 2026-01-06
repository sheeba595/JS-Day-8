function checkPalindrome() {
    let text = document.getElementById("textInput").value;

    if (text.trim() === "") {
        alert("Please enter a word or sentence");
        return;
    }

    let cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    let reversed = cleaned.split('').reverse().join('');

    if (cleaned === reversed) {
        document.getElementById("result").textContent = `"${text}" is a palindrome!`;
    } else {
        document.getElementById("result").textContent = `"${text}" is not a palindrome.`;
    }
}

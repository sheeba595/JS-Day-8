function reverseText() {
    let text = document.getElementById("textInput").value;

    if (text.trim() === "") {
        alert("Please enter some text");
        return;
    }

    let reversed = text.split('').reverse().join('');
    document.getElementById("result").textContent = reversed;
}

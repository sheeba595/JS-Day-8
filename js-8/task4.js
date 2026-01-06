function countWords() {
    let sentence = document.getElementById("sentenceInput").value.trim();

    if (sentence === "") {
        document.getElementById("wordCount").textContent = 0;
        return;
    }

    // Split by spaces and filter out empty strings
    let words = sentence.split(/\s+/);
    document.getElementById("wordCount").textContent = words.length;
}

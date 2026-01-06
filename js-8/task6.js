function transformSentence() {
    let sentence = document.getElementById("sentenceInput").value.trim();

    if (sentence === "") {
        alert("Please enter a sentence");
        return;
    }

    let words = sentence.split(/\s+/);

    // Capitalize each word
    let capitalized = words.map(word => word[0].toUpperCase() + word.slice(1).toLowerCase()).join(" ");
    document.getElementById("capitalized").textContent = capitalized;

    // Word and character count
    document.getElementById("wordCount").textContent = words.length;
    document.getElementById("charCount").textContent = sentence.replace(/\s+/g, '').length;

    // Kebab-case and Snake_case
    let kebab = words.join("-").toLowerCase();
    let snake = words.join("_").toLowerCase();
    document.getElementById("kebabCase").textContent = kebab;
    document.getElementById("snakeCase").textContent = snake;

    // Longest and shortest words
    let longest = words.reduce((a, b) => a.length >= b.length ? a : b);
    let shortest = words.reduce((a, b) => a.length <= b.length ? a : b);
    document.getElementById("longestWord").textContent = longest;
    document.getElementById("shortestWord").textContent = shortest;
}

function countCharacters() {
    let text = document.getElementById("inputText").value;

    let trimmed = text.trim();

    let count = trimmed.length;

    document.getElementById("result").textContent = count;
}

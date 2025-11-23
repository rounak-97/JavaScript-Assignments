function convertSentence() {
    let s = document.getElementById("sentenceInput").value;

    if (s.length === 0) {
        document.getElementById("output").innerText = "Please enter a sentence.";
        return;
    }

    let first = s.charAt(0).toUpperCase();
    let rest = s.slice(1).toLowerCase();

    let result = first + rest;

    document.getElementById("output").innerText = result;
}
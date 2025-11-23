// When user selects a shape from dropdown
document.getElementById("shapeSelect").addEventListener("change", function () {
    let shape = this.value;
    let box = document.getElementById("inputsArea");

    // remove old inputs
    box.innerHTML = "";

    // show input fields depending on shape
    switch (shape) {
        case "circle":
            box.innerHTML =
                "<label>Enter Radius:</label><br>" +
                "<input type='number' id='radius' placeholder='Radius'>";
            break;

        case "square":
            box.innerHTML =
                "<label>Enter Side:</label><br>" +
                "<input type='number' id='side' placeholder='Side'>";
            break;

        case "rectangle":
            box.innerHTML =
                "<label>Enter Length:</label><br>" +
                "<input type='number' id='length' placeholder='Length'><br><br>" +
                "<label>Enter Width:</label><br>" +
                "<input type='number' id='width' placeholder='Width'>";
            break;
    }
});


// Calculation function
function calculateArea() {

    let shape = document.getElementById("shapeSelect").value;
    let output = document.getElementById("output");
    let history = document.getElementById("history");

    output.innerHTML = ""; // clear old result

    switch (shape) {

        // Circle block
        case "circle":
            let r = Number(document.getElementById("radius").value);

            if (r <= 0 || isNaN(r)) {
                alert("Please enter a valid radius");
                return;
            }

            let circleArea = Math.PI * r * r;
            let text1 = "Area of Circle: " + circleArea.toFixed(2);

            output.innerHTML = text1;

            let h1 = document.createElement("div");
            h1.className = "history-item";
            h1.textContent = "Circle (Radius: " + r + ") → " + circleArea.toFixed(2);
            history.appendChild(h1);
            break;


        // Square block
        case "square":
            let s = Number(document.getElementById("side").value);

            if (s <= 0 || isNaN(s)) {
                alert("Please enter a valid side");
                return;
            }

            let squareArea = s * s;
            let text2 = "Area of Square: " + squareArea.toFixed(2);

            output.innerHTML = text2;

            let h2 = document.createElement("div");
            h2.className = "history-item";
            h2.textContent = "Square (Side: " + s + ") → " + squareArea.toFixed(2);
            history.appendChild(h2);
            break;


        // Rectangle block
        case "rectangle":
            let l = Number(document.getElementById("length").value);
            let w = Number(document.getElementById("width").value);

            if (l <= 0 || w <= 0 || isNaN(l) || isNaN(w)) {
                alert("Please enter both length and width properly");
                return;
            }

            let rectArea = l * w;
            let text3 = "Area of Rectangle: " + rectArea.toFixed(2);

            output.innerHTML = text3;

            let h3 = document.createElement("div");
            h3.className = "history-item";
            h3.textContent =
                "Rectangle (Length: " + l + ", Width: " + w + ") → " + rectArea.toFixed(2);
            history.appendChild(h3);
            break;


        default:
            alert("Please select a shape first!");
            return;
    }

    // auto reset after area calculation
    document.getElementById("shapeSelect").value = "";
    document.getElementById("inputsArea").innerHTML = "";
}


// Clear output button
document.getElementById("clearOutputBtn").addEventListener("click", function () {
    document.getElementById("output").innerHTML = "";
});
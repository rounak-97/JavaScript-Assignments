let billCount = 0; // to count total bills generated

// handle form submit
document.getElementById("billForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let customerId = document.getElementById("customerId").value.trim();
    let fullName = document.getElementById("fullName").value.trim();
    let units = document.getElementById("units").value.trim();

    // basic checks
    if (customerId === "") {
        alert("Customer ID is required");
        return;
    }

    if (fullName === "") {
        alert("Full Name is required");
        return;
    }

    if (fullName.indexOf(" ") === -1) {
        alert("Enter FULL NAME (First Name + Last Name)");
        return;
    }

    let nameCheck = /^[A-Za-z ]+$/;
    if (!nameCheck.test(fullName)) {
        alert("Name should contain only alphabets");
        return;
    }

    if (units === "") {
        alert("Please enter units");
        return;
    }

    units = Number(units);

    if (units <= 0) {
        alert("Units must be greater than 0");
        return;
    }

    // rate selection
    let rate;

    if (units <= 199) {
        rate = 1.20;
    } else if (units < 400) {
        rate = 1.50;
    } else if (units < 600) {
        rate = 1.80;
    } else {
        rate = 2.00;
    }

    let bill = units * rate;
    let surcharge = 0;

    if (bill > 400) {
        surcharge = bill * 0.15;
    }

    let finalAmount = bill + surcharge;

    if (finalAmount < 100) {
        finalAmount = 100;
    }

    // get date and time (Format A)
    let now = new Date();
    let day = String(now.getDate()).padStart(2, "0");
    let month = String(now.getMonth() + 1).padStart(2, "0");
    let year = now.getFullYear();

    let hours24 = now.getHours();
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let ampm = hours24 >= 12 ? "PM" : "AM";
    let hours12 = hours24 % 12;
    if (hours12 === 0) {
        hours12 = 12;
    }

    let dateStr = day + "-" + month + "-" + year;
    let timeStr = hours12 + ":" + minutes + " " + ampm;

    // show latest bill (highlighted card)
    document.getElementById("output").innerHTML =
        "<p><b>Customer ID:</b> " + customerId + "</p>" +
        "<p><b>Full Name:</b> " + fullName + "</p>" +
        "<p><b>Units Consumed:</b> " + units + "</p>" +
        "<p><b>Rate per Unit:</b> ₹" + rate + "</p>" +
        "<p><b>Total Before Surcharge:</b> ₹" + bill.toFixed(2) + "</p>" +
        "<p><b>Surcharge:</b> ₹" + surcharge.toFixed(2) + "</p>" +
        "<p><b><u>Final Amount:</u></b> ₹" + finalAmount.toFixed(2) + "</p>" +
        "<p><b>Date:</b> " + dateStr + "</p>" +
        "<p><b>Time:</b> " + timeStr + "</p>";

    // increase bill number
    billCount++;

    // create a new history item (card)
    let historyDiv = document.createElement("div");
    historyDiv.className = "history-item";

    historyDiv.innerHTML =
        "<p><b>Bill #" + billCount + "</b></p>" +
        "<p><b>Customer ID:</b> " + customerId + "</p>" +
        "<p><b>Name:</b> " + fullName + "</p>" +
        "<p><b>Units:</b> " + units + "</p>" +
        "<p><b>Final Amount:</b> ₹" + finalAmount.toFixed(2) + "</p>" +
        "<p><b>Date:</b> " + dateStr + "</p>" +
        "<p><b>Time:</b> " + timeStr + "</p>";

    // delete button for this history card
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        historyDiv.remove();
    });

    historyDiv.appendChild(deleteBtn);

    // add to history section
    document.getElementById("history").appendChild(historyDiv);

    // auto reset form after bill generation
    document.getElementById("billForm").reset();
});

// clear history button
document.getElementById("clearHistoryBtn").addEventListener("click", function () {
    document.getElementById("history").innerHTML = "";
    billCount = 0; // reset bill numbering
});

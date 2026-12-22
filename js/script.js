// SmartPark - simple JavaScript for the prototype.
// Each function is called from the HTML with onclick, onchange or onsubmit.

// ---------- Helpers ----------

// Open or close the menu on small screens
function toggleMenu() {
    document.body.classList.toggle("nav-open");
}

// Show a red error message above a form
function showError(message) {
    var box = document.getElementById("formError");
    box.textContent = message;
    box.style.display = "block";
}

// ---------- Login and register ----------

function login(event) {
    event.preventDefault();
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email === "demo@smartpark.pk" && password === "demo123") {
        window.location.href = "dashboard.html";
    } else {
        showError("Incorrect email or password.");
    }
}

function register(event) {
    event.preventDefault();
    var password = document.getElementById("regPassword").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        showError("Passwords do not match.");
    } else {
        alert("Registration form is complete! This is a demo, so please log in with the demo account.");
        window.location.href = "index.html";
    }
}

// ---------- Parking map and reservation ----------

// Show the spots of the selected building and hide the others
function showBuilding() {
    var building = document.getElementById("lotSelect").value;
    document.getElementById("spotsA").style.display = "none";
    document.getElementById("spotsB").style.display = "none";
    document.getElementById("spotsC").style.display = "none";
    document.getElementById("spots" + building).style.display = "grid";
}

// Read the spot number from the page address, e.g. spot.html?spot=B5
function getSpotFromAddress() {
    var parameters = new URLSearchParams(window.location.search);
    return parameters.get("spot");
}

// Spot details page: show the spot that was clicked on the map
function showSpot() {
    var spot = getSpotFromAddress();
    if (spot) {
        document.getElementById("spotNumber").textContent = spot;
        document.getElementById("spotBuilding").textContent = "Building " + spot[0];
        document.getElementById("reserveLink").href = "reserve.html?spot=" + spot;
    }
}

// Reserve page: select the spot that was clicked on the map
function selectSpot() {
    var spot = getSpotFromAddress();
    if (spot) {
        document.getElementById("spot").value = spot;
    }
}

// Number of hours between the start and end time
function getHours() {
    var start = new Date(document.getElementById("start").value);
    var end = new Date(document.getElementById("end").value);
    var milliseconds = end - start;
    return Math.ceil(milliseconds / (1000 * 60 * 60));
}

// Show the total cost: hours x Rs. 100
function showCost() {
    var hours = getHours();
    document.getElementById("formError").style.display = "none";
    if (hours > 0) {
        document.getElementById("cost").textContent = hours + " hour(s) x Rs. 100 = Rs. " + hours * 100;
    } else {
        document.getElementById("cost").textContent = "Rate: Rs. 100 per hour";
    }
}

function reserveSpot(event) {
    event.preventDefault();
    if (getHours() > 0) {
        var spot = document.getElementById("spot").value;
        alert("Spot " + spot + " reserved! (Demo: it is not saved)");
        window.location.href = "reservations.html";
    } else {
        showError("End time must be after start time.");
    }
}

function cancelReservation() {
    if (confirm("Cancel this reservation?")) {
        window.location.href = "reservation-cancelled.html";
    }
}

// History page: show only the reservations with the selected status
function filterHistory() {
    var status = document.getElementById("statusFilter").value;
    var cards = document.querySelectorAll(".history-card");

    for (var i = 0; i < cards.length; i++) {
        if (status === "All" || cards[i].classList.contains(status)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// ---------- Other pages ----------

// The browser checks the card fields (required and pattern in the HTML)
function payNow(event) {
    event.preventDefault();
    window.location.href = "payment-success.html";
}

function generateEntryCode() {
    document.getElementById("entryCode").innerHTML = '<img src="images/qr.png" alt="Entry QR code">';
}

function generateExitCode() {
    document.getElementById("exitCode").innerHTML = '<img src="images/qr.png" alt="Exit QR code">';
}

function toggleEditForm() {
    var form = document.getElementById("profileForm");
    var button = document.getElementById("editButton");

    if (form.style.display === "none") {
        form.style.display = "block";
        button.textContent = "Cancel";
    } else {
        form.style.display = "none";
        button.textContent = "Edit profile";
    }
}

// Copy the new values from the form to the page
function saveProfile(event) {
    event.preventDefault();
    document.getElementById("showName").textContent = document.getElementById("pName").value;
    document.getElementById("showEmail").textContent = document.getElementById("pEmail").value;
    document.getElementById("showPhone").textContent = document.getElementById("pPhone").value;
    document.getElementById("showPlate").textContent = document.getElementById("pPlate").value;
    toggleEditForm();
}

function grantAccess(event) {
    event.preventDefault();
    window.location.href = "access-granted.html";
}

function saveSettings(event) {
    event.preventDefault();
    alert("Settings saved successfully! (Demo: they are not stored)");
}

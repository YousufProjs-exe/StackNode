function selectYear(year) {
    let message = document.getElementById("message");

    if (year == 2) {
        message.innerHTML = "Select your semester next.";
    } else {
        message.innerHTML = "Coming soon!";
    }
}
// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

document.getElementById("submit-button").onclick = function () {
    const name = document.getElementById("user-name").value;
    const email = document.getElementById("user-email").value;
    const message = document.getElementById("user-message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return false;
    }

    const emailInput = document.getElementById("user-email");

    if (!emailInput.checkValidity()) {
        alert("Please enter a valid email address.");
        return false;
    }

    document.getElementById("contact-page").innerHTML =
        '<p class="large-text">Thank you for your message</p>';
    return false;
};


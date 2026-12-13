
// Getting the form and message area

let form = document.getElementById("feedbackForm");
let formMessage = document.getElementById("formMessage");


// When the form is submitted
form.addEventListener("submit", function(event) {
//this makess ure the browser doesnt reload the page before the checks.
    event.preventDefault();
    // Getting the values entered by the user
    //removes extra spaces before checking text fields
    let name = document.getElementById("fullName").value.trim(); 
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value.trim();
    let rating = document.querySelector('input[name="rating"]:checked');//checks if the rating buttons are clicked


    // Checking if all fields are filled
    if (name === "" || email === "" || subject === "" ||
        message === "" || rating === null) {
        formMessage.textContent = "Please complete all the fields before submitting.";
        formMessage.className = "error-message";

    }
    // Checking the email format
    else if (!document.getElementById("email").checkValidity()) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.className = "error-message";

    }
    // Checking the message length
    else if (message.length < 10) {

        formMessage.textContent = "Please write a little more in your feedback.";
        formMessage.className = "error-message";

    }
    // If everything is correct
    else {

        formMessage.textContent =
            "Your feedback form is complete! Thank you for taking the time to share your thoughts. This demo does not send or store your response.";
        formMessage.className = "success-message";

    }

});


// Clearing the message when the form is reset
form.addEventListener("reset", function() {
    formMessage.textContent = "";
    formMessage.className = "";

});

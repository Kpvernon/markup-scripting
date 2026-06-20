// JavaScript code for form validation
// Prevent form from submitting

// Retrieve the input field value


window.addEventListener("DOMContentLoaded", () => {
    document.querySelector("button").addEventListener("click", function () {
        const input = document.getElementById("inputField").value;
        const RegEX = /^[a-zA-Z0-9]+$/i;
        let Valid = RegEX.test(input)
        console.log(Valid)
        if (Valid) {
            alert("Form Submitted Successfully");
        } else {
            event.preventDefault()
            const falseMessage = document.createElement("h1");
            falseMessage.textContent = "Not Valid. Try Again"
            falseMessage.style.color = "red";
            document.getElementById("myForm").after(falseMessage);
        }
    });
});
// Regular expression pattern for alphanumeric input

// Check if the input value matches the pattern

// Valid input: display confirmation and submit the form

// Invalid input: display error message
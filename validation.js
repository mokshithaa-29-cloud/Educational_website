/*==================================================
 EduVerse Academy
 Form Validation JavaScript
==================================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const course = document.getElementById("course");
        const message = document.getElementById("message");

        let isValid = true;

        // Remove previous error styles
        [name, email, phone, course, message].forEach(field => {

            field.style.borderColor = "#e2e8f0";

        });

        // Name Validation
        if (name.value.trim().length < 3) {

            showError(name, "Please enter a valid name.");
            isValid = false;

        }

        // Email Validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            showError(email, "Enter a valid email address.");
            isValid = false;

        }

        // Phone Validation
        const phonePattern =
            /^[6-9]\d{9}$/;

        if (!phonePattern.test(phone.value.trim())) {

            showError(phone, "Enter a valid 10-digit mobile number.");
            isValid = false;

        }

        // Course Validation
        if (course.value === "") {

            showError(course, "Please select a course.");
            isValid = false;

        }

        // Message Validation
        if (message.value.trim().length < 10) {

            showError(message, "Message should contain at least 10 characters.");
            isValid = false;

        }

        if (isValid) {

            showSuccess();

            contactForm.reset();

        }

    });

}

/*==========================
 Show Error
===========================*/

function showError(input, message) {

    input.style.borderColor = "#ef4444";

    input.focus();

    alert(message);

}

/*==========================
 Success Message
===========================*/

function showSuccess() {

    alert(

        "🎉 Registration Submitted Successfully!\n\nThank you for contacting EduVerse Academy.\nOur team will contact you shortly."

    );

}

/*==========================
 Live Validation
===========================*/

document.querySelectorAll("input, textarea, select").forEach(field => {

    field.addEventListener("input", () => {

        field.style.borderColor = "#22c55e";

    });

});

/*==========================
 Prevent Numbers in Name
===========================*/

const nameField = document.getElementById("name");

if (nameField) {

    nameField.addEventListener("keypress", function (e) {

        const char = String.fromCharCode(e.which);

        if (!/[A-Za-z ]/.test(char)) {

            e.preventDefault();

        }

    });

}

/*==========================
 Phone Only Numbers
===========================*/

const phoneField = document.getElementById("phone");

if (phoneField) {

    phoneField.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "");

        if (this.value.length > 10) {

            this.value = this.value.slice(0, 10);

        }

    });

}

/*==========================
 Trim Inputs
===========================*/

document.querySelectorAll("input, textarea").forEach(field => {

    field.addEventListener("blur", function () {

        this.value = this.value.trim();

    });

});

console.log("Validation Loaded Successfully");
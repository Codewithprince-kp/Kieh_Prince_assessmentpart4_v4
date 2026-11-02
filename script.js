"use strict";

document.addEventListener("DOMContentLoaded", () => {
    console.log("Explore Alberta Trails loaded successfully.");

    const form = document.getElementById("trailForm");

    if (!form) {
        console.error("Trail form was not found.");
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");

        if (!name || !email) {
            console.error("Name or email field is missing.");
            return;
        }

        if (!name.value.trim() || !email.value.trim()) {
            alert("Please enter your name and email.");
            return;
        }

        if (!email.validity.valid) {
            alert("Please enter a valid email address.");
            return;
        }

        console.log("Contact form validated successfully.");
        alert("Thank you, " + name.value.trim() + "!");
        form.reset();
    });
});
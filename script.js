"use strict";

const enquiryForm = document.getElementById("enquiry-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const trailLengthInput = document.getElementById("trail-length");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const trailLengthError = document.getElementById("trail-length-error");
const messageError = document.getElementById("message-error");
const messageCount = document.getElementById("message-count");
const formStatus = document.getElementById("form-status");

// Update the message character counter.
messageInput.addEventListener("input", () => {
    messageCount.textContent = `${messageInput.value.length} / 500 characters`;
});

// Handle form submission.
enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Clear previous errors.
    nameError.textContent = "";
    emailError.textContent = "";
    trailLengthError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";
    formStatus.className = "";

    let isValid = true;

    // Validate full name.
    if (!nameInput.value.trim()) {
        nameError.textContent = "Please enter your full name.";
        isValid = false;
    }

    // Validate email address.
    if (!emailInput.value.trim()) {
        emailError.textContent = "Please enter your email address.";
        isValid = false;
    } else if (!emailInput.validity.valid) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate trail length.
    if (!trailLengthInput.value) {
        trailLengthError.textContent = "Please select a trail length.";
        isValid = false;
    }

    // Validate message.
    if (!messageInput.value.trim()) {
        messageError.textContent = "Please enter your question or message.";
        isValid = false;
    }

    // Stop if validation fails.
    if (!isValid) {
        formStatus.textContent = "Please correct the errors above.";
        formStatus.className = "failure";
        return;
    }

    // Display success message.
    formStatus.textContent =
        "Thank you! Your enquiry form has been completed successfully.";
    formStatus.className = "success";

    // Reset form fields.
    enquiryForm.reset();
    messageCount.textContent = "0 / 500 characters";
});

// Initialize the interactive Alberta trails map.
const mapElement = document.getElementById("trail-map");

if (mapElement && typeof L !== "undefined") {
    const map = L.map("trail-map").setView([52.2, -115.5], 6);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const destinations = [
        {
            name: "Banff National Park",
            coordinates: [51.4968, -115.9281]
        },
        {
            name: "Jasper National Park",
            coordinates: [52.8734, -118.0820]
        },
        {
            name: "Kananaskis Country",
            coordinates: [50.9500, -115.1500]
        },
        {
            name: "Calgary",
            coordinates: [51.0447, -114.0719]
        }
    ];

    destinations.forEach((destination) => {
        L.marker(destination.coordinates)
            .addTo(map)
            .bindPopup(destination.name);
    });
}

// Load live Calgary weather from Open-Meteo.
const weatherInfo = document.getElementById("weather-info");

async function loadWeather() {
    if (!weatherInfo) return;

    const latitude = 51.0447;
    const longitude = -114.0719;

    const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&temperature_unit=celsius&wind_speed_unit=kmh`;

    try {
        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Weather information could not be loaded.");
        }

        const data = await response.json();

        const temperature = data.current.temperature_2m;
        const windSpeed = data.current.wind_speed_10m;

        weatherInfo.textContent =
            `Calgary: ${temperature}°C, wind ${windSpeed} km/h.`;

    } catch (error) {
        weatherInfo.textContent =
            "Weather information is currently unavailable.";
    }
}

loadWeather();
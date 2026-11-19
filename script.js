// Strict mode.
"use strict";

// Wait until the HTML document is fully loaded.
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ENQUIRY FORM
    // =========================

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

    // Message character counter.
    if (messageInput && messageCount) {
        messageInput.addEventListener("input", () => {
            messageCount.textContent =
                `${messageInput.value.length} / 500 characters`;
        });
    }

    // Form validation and submission.
    if (enquiryForm) {
        enquiryForm.addEventListener("submit", (event) => {
            event.preventDefault();

            // Clear previous error messages.
            if (nameError) nameError.textContent = "";
            if (emailError) emailError.textContent = "";
            if (trailLengthError) trailLengthError.textContent = "";
            if (messageError) messageError.textContent = "";

            if (formStatus) {
                formStatus.textContent = "";
                formStatus.className = "";
            }

            let isValid = true;

            // Validate name.
            if (nameInput && !nameInput.value.trim()) {
                if (nameError) {
                    nameError.textContent = "Please enter your full name.";
                }
                isValid = false;
            }

            // Validate email.
            if (emailInput) {
                if (!emailInput.value.trim()) {
                    if (emailError) {
                        emailError.textContent =
                            "Please enter your email address.";
                    }
                    isValid = false;
                } else if (!emailInput.validity.valid) {
                    if (emailError) {
                        emailError.textContent =
                            "Please enter a valid email address.";
                    }
                    isValid = false;
                }
            }

            // Validate trail length.
            if (trailLengthInput && !trailLengthInput.value) {
                if (trailLengthError) {
                    trailLengthError.textContent =
                        "Please select a trail length.";
                }
                isValid = false;
            }

            // Validate message.
            if (messageInput && !messageInput.value.trim()) {
                if (messageError) {
                    messageError.textContent =
                        "Please enter your question or message.";
                }
                isValid = false;
            }

            // Display validation failure.
            if (!isValid) {
                if (formStatus) {
                    formStatus.textContent =
                        "Please correct the errors above.";
                    formStatus.className = "failure";
                }
                return;
            }

            // Display successful completion.
            if (formStatus) {
                formStatus.textContent =
                    "Thank you! Your enquiry form has been completed successfully.";
                formStatus.className = "success";
            }

            // Reset the form.
            enquiryForm.reset();

            if (messageCount) {
                messageCount.textContent = "0 / 500 characters";
            }
        });
    }


    // =========================
    // INTERACTIVE ALBERTA MAP
    // =========================

    const mapElement = document.getElementById("trail-map");

    if (mapElement && typeof L !== "undefined") {

        // Create the map.
        const map = L.map(mapElement).setView([52.2, -115.5], 6);

        // Load OpenStreetMap tiles.
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);

        // Alberta destinations.
        const destinations = [
            {
                name: "Banff National Park",
                coordinates: [51.4968, -115.9281],
                description:
                    "Explore beautiful mountain scenery and turquoise lakes."
            },
            {
                name: "Jasper National Park",
                coordinates: [52.8734, -118.0814],
                description:
                    "Discover mountain views and wilderness trails."
            },
            {
                name: "Kananaskis Country",
                coordinates: [50.8750, -115.2000],
                description:
                    "Enjoy peaceful forests and scenic mountain paths."
            },
            {
                name: "Calgary",
                coordinates: [51.0447, -114.0719],
                description:
                    "A convenient starting point for Alberta adventures."
            }
        ];

        // Add destination markers and popup information.
        destinations.forEach((destination) => {
            L.marker(destination.coordinates)
                .addTo(map)
                .bindPopup(
                    `<strong>${destination.name}</strong><br>${destination.description}`
                );
        });

        // Automatically zoom to show all destinations.
        const destinationBounds = L.latLngBounds(
            destinations.map((destination) => destination.coordinates)
        );

        map.fitBounds(destinationBounds, {
            padding: [30, 30],
            maxZoom: 7
        });

        // Correct map rendering after the page layout loads.
        setTimeout(() => {
            map.invalidateSize();
        }, 500);

    } else if (mapElement) {

        // Display an error if Leaflet is unavailable.
        mapElement.textContent =
            "The map could not load. Please refresh the page or check your internet connection.";
    }


    // =========================
    // CALGARY WEATHER
    // =========================

    const weatherInfo = document.getElementById("weather-info");

    async function loadWeather() {

        if (!weatherInfo) return;

        try {

            const response = await fetch(
                "https://api.open-meteo.com/v1/forecast?latitude=51.0447&longitude=-114.0719&current=temperature_2m,wind_speed_10m"
            );

            if (!response.ok) {
                throw new Error("Weather service unavailable.");
            }

            const weather = await response.json();

            const temperature = weather.current.temperature_2m;
            const windSpeed = weather.current.wind_speed_10m;

            // Display current weather.
            weatherInfo.textContent =
                `Calgary: ${temperature}°C, wind ${windSpeed} km/h.`;

        } catch (error) {

            // Display fallback message.
            weatherInfo.textContent =
                "Weather information is temporarily unavailable.";

            console.error("Weather loading error:", error);
        }
    }

    // Load weather when the page opens.
    loadWeather();

});
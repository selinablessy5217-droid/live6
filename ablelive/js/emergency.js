/* =========================================
   EMERGENCY SYSTEM
========================================= */


let selectedEmergency =
    localStorage.getItem(
        "selectedEmergency"
    ) || "";


let emergencyLocation =
    localStorage.getItem(
        "emergencyLocation"
    ) || "";


/* =========================================
   SELECT EMERGENCY
========================================= */

function chooseEmergency(type) {

    selectedEmergency =
        type;


    localStorage.setItem(
        "selectedEmergency",
        type
    );


    const message =
        document.getElementById(
            "emergencyMessage"
        );


    if (message) {

        message.textContent =
            "🚨 " + type;

    }


    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });

}


/* =========================================
   LOCATION
========================================= */

function getEmergencyLocation() {

    const result =
        document.getElementById(
            "locationResult"
        );


    if (!navigator.geolocation) {

        result.textContent =
            "❌ Location is not supported.";

        return;

    }


    result.textContent =
        "📍 Finding your location...";


    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude =
                position.coords.latitude;


            const longitude =
                position.coords.longitude;


            emergencyLocation =
                `https://www.google.com/maps?q=${latitude},${longitude}`;


            localStorage.setItem(
                "emergencyLocation",
                emergencyLocation
            );


            result.innerHTML = `

                <strong>
                    📍 Location Found
                </strong>

                <br><br>

                Latitude:
                ${latitude.toFixed(6)}

                <br>

                Longitude:
                ${longitude.toFixed(6)}

                <br><br>

                <a
                    href="${emergencyLocation}"
                    target="_blank"
                    class="secondary-btn">

                    🗺️ OPEN MAP

                </a>

            `;

        },


        function(error) {

            result.textContent =
                "⚠️ Location permission was denied.";

        },


        {

            enableHighAccuracy: true,

            timeout: 10000,

            maximumAge: 0

        }

    );

}


/* =========================================
   HELP REQUEST PAGE
========================================= */

function loadHelpRequest() {

    const message =
        document.getElementById(
            "requestMessage"
        );


    if (message) {

        message.textContent =
            selectedEmergency
            ? "🚨 " + selectedEmergency
            : "No emergency selected.";

    }


    const container =
        document.getElementById(
            "emergencyContacts"
        );


    if (!container) return;


    const people =
        JSON.parse(
            localStorage.getItem(
                "ableliveTrusted"
            ) || "[]"
        );


    if (people.length === 0) {

        container.innerHTML = `

            <div class="request-box">

                👨‍👩‍👧
                No trusted person has been added.

                <br><br>

                <a href="trusted.html"
                   class="secondary-btn">

                    ＋ ADD TRUSTED PERSON

                </a>

            </div>

        `;

        return;

    }


    people.forEach(
        function(person, index) {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "secondary-btn";


            button.style.margin =
                "5px";


            button.textContent =
                `${person.primary ? "⭐ " : ""}${person.name}`;


            button.onclick =
                function() {

                    localStorage.setItem(
                        "selectedTrustedIndex",
                        index
                    );


                    document.querySelectorAll(
                        "#emergencyContacts button"
                    ).forEach(
                        b =>
                            b.style.outline =
                                "none"
                    );


                    button.style.outline =
                        "3px solid var(--pink)";

                };


            container.appendChild(
                button
            );

        }
    );

}


/* =========================================
   SEND HELP REQUEST
========================================= */

function sendHelpRequest() {

    const people =
        JSON.parse(
            localStorage.getItem(
                "ableliveTrusted"
            ) || "[]"
        );


    if (people.length === 0) {

        alert(
            "Please add a trusted person first."
        );

        return;

    }


    let index =
        parseInt(
            localStorage.getItem(
                "selectedTrustedIndex"
            )
        );


    if (isNaN(index)) {

        index =
            people.findIndex(
                person =>
                    person.primary
            );

    }


    if (index < 0) {

        index = 0;

    }


    const person =
        people[index];


    const message =
        `AbleLive Emergency Alert: ` +

        `${selectedEmergency || "I need help"}. ` +

        `Please help me. ` +

        (
            emergencyLocation
            ? `My location: ${emergencyLocation}`
            : ""
        );


    /*
       For this frontend prototype,
       open the phone/SMS interface.

       Actual automatic SMS delivery
       requires a backend/SMS service.
    */


    const smsURL =
        `sms:${person.phone}?body=` +
        encodeURIComponent(message);


    startCountdown(
        function() {

            window.location.href =
                smsURL;

        }
    );

}


/* =========================================
   COUNTDOWN
========================================= */

function startCountdown(callback) {

    const display =
        document.getElementById(
            "countdown"
        );


    if (!display) {

        callback();

        return;

    }


    let number = 3;


    display.textContent =
        number;


    const timer =
        setInterval(
            function() {

                number--;


                if (number <= 0) {

                    clearInterval(timer);

                    display.textContent =
                        "🚨";

                    callback();

                    return;

                }


                display.textContent =
                    number;

            },
            1000
        );

}


/* =========================================
   LOAD PAGE
========================================= */

window.addEventListener(
    "DOMContentLoaded",
    function() {

        if (
            document.getElementById(
                "requestMessage"
            )
        ) {

            loadHelpRequest();

        }


        if (
            document.getElementById(
                "emergencyMessage"
            )
        &&
            selectedEmergency
        ) {

            document.getElementById(
                "emergencyMessage"
            ).textContent =
                "🚨 " +
                selectedEmergency;

        }

    }
);
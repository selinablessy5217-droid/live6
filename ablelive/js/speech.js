/* =========================================
   ABLELIVE SPEECH ENGINE
========================================= */


const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


let activeRecognition = null;


/* =========================================
   TEXT → SPEECH
========================================= */

function speakText(text) {

    if (!text || !text.trim()) {

        return;

    }


    if (!window.speechSynthesis) {

        alert(
            "Text-to-speech is not supported."
        );

        return;

    }


    speechSynthesis.cancel();


    const utterance =
        new SpeechSynthesisUtterance(
            text
        );


    utterance.rate = 0.9;

    utterance.pitch = 1.05;

    utterance.volume = 1;


    speechSynthesis.speak(
        utterance
    );

}


/* =========================================
   DEAF MODE
========================================= */

function speakDeafMessage() {

    const input =
        document.getElementById(
            "deafText"
        );


    if (!input) return;


    const text =
        input.value.trim();


    if (!text) {

        alert(
            "Please type a message first."
        );

        return;

    }


    speakText(text);

}


function deafQuick(text) {

    const input =
        document.getElementById(
            "deafText"
        );


    if (input) {

        input.value = text;

    }


    speakText(text);

}


/* =========================================
   VOICE → TEXT
========================================= */

function createRecognition() {

    if (!SpeechRecognition) {

        alert(
            "Speech recognition is not supported.\n\nPlease use Google Chrome or Microsoft Edge."
        );

        return null;

    }


    const recognition =
        new SpeechRecognition();


    recognition.lang =
        "en-US";


    recognition.continuous =
        false;


    recognition.interimResults =
        true;


    recognition.maxAlternatives =
        1;


    return recognition;

}


/* =========================================
   BLIND MODE
========================================= */

function startVoiceRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Please use Google Chrome for microphone support.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    const status =
        document.getElementById("voiceStatus");

    const result =
        document.getElementById("voiceResult");

    recognition.onstart = function () {

        if (status) {
            status.textContent =
                "🔴 Listening... Speak now";
        }

    };

    recognition.onresult = function (event) {

        const text =
            event.results[0][0].transcript;

        if (result) {
            result.textContent = text;
        }

        // Speak the recognized text
        speakText("You said " + text);

        // Voice commands
        const command = text.toLowerCase();

        if (command.includes("emergency") ||
            command.includes("help")) {

            window.location.href =
                "emergency.html";

        }

        else if (command.includes("communication")) {

            window.location.href =
                "communication.html";

        }

        else if (command.includes("home")) {

            window.location.href =
                "home.html";

        }

    };

    recognition.onerror = function (event) {

        console.log("Microphone error:", event.error);

        if (status) {
            status.textContent =
                "⚠️ Microphone error: " + event.error;
        }

    };

    recognition.onend = function () {

        if (status) {
            status.textContent =
                "🎤 Listening stopped";
        }

    };

    recognition.start();
}
/* =========================================
   MOTOR MODE
========================================= */

function motorSpeak(text) {

    speakText(text);

}


function startMotorVoice() {

    const recognition =
        createRecognition();


    if (!recognition) return;


    const status =
        document.getElementById(
            "motorStatus"
        );


    recognition.onstart =
        function() {

            status.textContent =
                "🔴 Listening...";

        };


    recognition.onresult =
        function(event) {

            const text =
                event.results[0][0]
                .transcript
                .trim();


            status.textContent =
                "💬 " + text;


            speakText(
                "You said " + text
            );


            processMotorCommand(
                text.toLowerCase()
            );

        };


    recognition.onerror =
        function(event) {

            status.textContent =
                "⚠️ " + event.error;

        };


    recognition.onend =
        function() {

            if (
                status.textContent ===
                "🔴 Listening..."
            ) {

                status.textContent =
                    "🎤 Say a command";

            }

        };


    recognition.start();

}


function processMotorCommand(command) {

    if (
        command.includes("emergency") ||
        command.includes("help")
    ) {

        window.location.href =
            "emergency.html";

        return;

    }


    if (
        command.includes("water")
    ) {

        speakText(
            "Water message selected."
        );

        return;

    }


    if (
        command.includes("food")
    ) {

        speakText(
            "Food message selected."
        );

        return;

    }


    if (
        command.includes("medicine")
    ) {

        speakText(
            "Medicine message selected."
        );

        return;

    }


    if (
        command.includes("home")
    ) {

        speakText(
            "Home message selected."
        );

    }

}


/* =========================================
   COMMUNICATION
========================================= */

function communicationSpeak() {

    const input =
        document.getElementById(
            "communicationText"
        );


    if (!input) return;


    speakText(
        input.value
    );

}


function clearCommunication() {

    const input =
        document.getElementById(
            "communicationText"
        );


    if (input) {

        input.value = "";

    }

}


function quickCommunication(text) {

    const input =
        document.getElementById(
            "communicationText"
        );


    if (input) {

        input.value = text;

    }


    speakText(text);

}
/* =========================================
   BLIND MODE
   VOICE → TEXT + VOICE COMMANDER
========================================= */

function startBlindVoice() {

    const recognition = createRecognition();

    if (!recognition) return;

    const status =
        document.getElementById("voiceStatus");

    const result =
        document.getElementById("voiceResult");


    recognition.onstart = function () {

        status.textContent =
            "🔴 Listening...";

        speakText(
            "I am listening."
        );

    };


    recognition.onresult = function (event) {

        let text = "";

        for (
            let i = event.resultIndex;
            i < event.results.length;
            i++
        ) {

            text +=
                event.results[i][0].transcript;

        }


        text = text.trim();


        /* Show voice as TEXT */

        result.textContent = text;


        /* Read what was heard */

        speakText(
            "You said " + text
        );


        /* Check whether it is a COMMAND */

        handleBlindCommand(
            text.toLowerCase()
        );

    };


    recognition.onerror = function (event) {

        status.textContent =
            "⚠️ Microphone error";

        speakText(
            "I could not hear you. Please try again."
        );

    };


    recognition.onend = function () {

        status.textContent =
            "🎤 Tap microphone and speak";

    };


    recognition.start();

}


/* =========================================
   VOICE COMMANDER
========================================= */

function handleBlindCommand(command) {


    /* 🏠 HOME */

    if (
        command.includes("go home") ||
        command === "home" ||
        command.includes("open home")
    ) {

        speakText(
            "Opening home."
        );

        setTimeout(function () {

            window.location.href =
                "home.html";

        }, 1200);

        return;

    }


    /* 💬 COMMUNICATION */

    if (
        command.includes("open communication") ||
        command.includes("open communicate") ||
        command.includes("communication")
    ) {

        speakText(
            "Opening communication."
        );

        setTimeout(function () {

            window.location.href =
                "communication.html";

        }, 1200);

        return;

    }


    /* 🆘 EMERGENCY */

    if (
        command.includes("open emergency") ||
        command.includes("emergency") ||
        command.includes("help me") ||
        command.includes("i need help")
    ) {

        speakText(
            "Opening emergency assistance."
        );

        setTimeout(function () {

            window.location.href =
                "emergency.html";

        }, 1200);

        return;

    }


    /* 👨‍👩‍👧 TRUSTED PEOPLE */

    if (
        command.includes("open trusted") ||
        command.includes("trusted people") ||
        command.includes("trusted contact")
    ) {

        speakText(
            "Opening trusted people."
        );

        setTimeout(function () {

            window.location.href =
                "trusted.html";

        }, 1200);

        return;

    }


    /* ⚙️ SETTINGS */

    if (
        command.includes("open settings") ||
        command.includes("settings")
    ) {

        speakText(
            "Opening settings."
        );

        setTimeout(function () {

            window.location.href =
                "settings.html";

        }, 1200);

        return;

    }


    /* ❌ NORMAL SENTENCE */

    /*
       If it isn't a command,
       it remains available as text.
    */

}
window.addEventListener("DOMContentLoaded", function () {

    if (window.location.pathname.includes("blind.html")) {

        setTimeout(function () {
            startVoiceRecognition();
        }, 1000);

    }

});
function processBlindCommand(command) {

    if (command.includes("home")) {

        speakText("Opening home");

        setTimeout(() => {
            window.location.href = "home.html";
        }, 1000);

        return;
    }

    if (command.includes("communication")) {

        speakText("Opening communication");

        setTimeout(() => {
            window.location.href = "communication.html";
        }, 1000);

        return;
    }

    if (command.includes("trusted")) {

        speakText("Opening trusted people");

        setTimeout(() => {
            window.location.href = "trusted.html";
        }, 1000);

        return;
    }

    if (
        command.includes("emergency") ||
        command.includes("help")
    ) {

        speakText("Opening emergency");

        setTimeout(() => {
            window.location.href = "emergency.html";
        }, 1000);

        return;
    }

}
window.addEventListener("DOMContentLoaded", function () {

    if (window.location.pathname.includes("blind.html")) {

        setTimeout(function () {

            startVoiceRecognition();

        }, 1000);

    }

});
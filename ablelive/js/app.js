/* =========================================
   ABLELIVE COMMON FUNCTIONS
========================================= */


function toggleDarkMode() {

    document.body.classList.toggle("dark");

    const enabled =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "ableliveDark",
        enabled
    );
}


function toggleLargeText() {

    document.body.classList.toggle("large");

    const enabled =
        document.body.classList.contains("large");

    localStorage.setItem(
        "ableliveLarge",
        enabled
    );
}


function loadSettings() {

    if (
        localStorage.getItem("ableliveDark")
        === "true"
    ) {

        document.body.classList.add("dark");

    }


    if (
        localStorage.getItem("ableliveLarge")
        === "true"
    ) {

        document.body.classList.add("large");

    }

}


function logout() {

    localStorage.removeItem("ableliveLoggedIn");

    window.location.href =
        "index.html";

}


window.addEventListener(
    "DOMContentLoaded",
    loadSettings
);
function loadGenderEmoji() {

    const gender =
        localStorage.getItem("ableliveTheme");

    const emojis =
        document.querySelectorAll(".gender-emoji");

    emojis.forEach(function(emoji) {

        if (gender === "girl") {
            emoji.textContent = "👧🏻";
        }

        if (gender === "boy") {
            emoji.textContent = "👦🏻";
        }

    });
}

window.addEventListener(
    "DOMContentLoaded",
    loadGenderEmoji
);
// Load saved Girl/Boy theme on every page

function loadGenderTheme() {

    const gender =
        localStorage.getItem("ableliveGender");

    if (gender === "girl") {

        document.body.classList.add("girl-theme");

    }

    else if (gender === "boy") {

        document.body.classList.add("boy-theme");

    }

}

window.addEventListener(
    "DOMContentLoaded",
    loadGenderTheme
);
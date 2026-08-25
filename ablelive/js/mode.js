/* =========================================
   MODE SELECTION
========================================= */
function selectGender(gender) {

    localStorage.setItem(
        "ableliveTheme",
        gender
    );

    console.log(
        "Selected:",
        gender
    );

}

function selectMode(mode) {

    localStorage.setItem(
        "ableliveMode",
        mode
    );


    window.location.href =
        "home.html";

}


/* =========================================
   HOME MODE
========================================= */

function loadHomeMode() {

    const mode =
        localStorage.getItem(
            "ableliveMode"
        );


    const name =
        localStorage.getItem(
            "ableliveName"
        ) || "Friend";


    const welcome =
        document.getElementById(
            "welcomeName"
        );


    if (welcome) {

        welcome.textContent =
            name + " 💗";

    }


    const modeText =
        document.getElementById(
            "modeText"
        );


    const modeIcon =
        document.getElementById(
            "modeIcon"
        );


    const modeTitle =
        document.getElementById(
            "modeTitle"
        );


    const modeCard =
        document.getElementById(
            "modeCard"
        );


    if (mode === "deaf") {

        if (modeText)
            modeText.textContent =
                "🤟 Deaf assistance is ready.";

        if (modeIcon)
            modeIcon.textContent = "🤟";

        if (modeTitle)
            modeTitle.textContent =
                "Deaf Mode";

        if (modeCard)
            modeCard.href =
                "deaf.html";

    }


    else if (mode === "blind") {

        if (modeText)
            modeText.textContent =
                "👁️ Voice assistance is ready.";

        if (modeIcon)
            modeIcon.textContent = "👁️";

        if (modeTitle)
            modeTitle.textContent =
                "Blind Mode";

        if (modeCard)
            modeCard.href =
                "blind.html";

    }


    else if (mode === "motor") {

        if (modeText)
            modeText.textContent =
                "🦽 Easy controls are ready.";

        if (modeIcon)
            modeIcon.textContent = "🦽";

        if (modeTitle)
            modeTitle.textContent =
                "Easy Control";

        if (modeCard)
            modeCard.href =
                "motor.html";

    }

}


if (
    window.location.pathname
    .includes("home.html")
) {

    window.addEventListener(
        "DOMContentLoaded",
        loadHomeMode
    );

}
 function selectGender(gender) {

    localStorage.setItem(
        "ableliveGender",
        gender
    );

    if (gender === "girl") {

        document.body.classList.add("girl-theme");
        document.body.classList.remove("boy-theme");

    }

    else if (gender === "boy") {

        document.body.classList.add("boy-theme");
        document.body.classList.remove("girl-theme");

    }

}
/* =========================================
   LOGIN
========================================= */

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "loginName"
                ).value.trim();


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            const savedName =
                localStorage.getItem(
                    "ableliveName"
                );


            const savedPassword =
                localStorage.getItem(
                    "ablelivePassword"
                );


            const message =
                document.getElementById(
                    "loginMessage"
                );


            if (
                name === savedName &&
                password === savedPassword
            ) {

                localStorage.setItem(
                    "ableliveLoggedIn",
                    "true"
                );


                window.location.href =
                    "home.html";

            }

            else {

                message.textContent =
                    "❌ Incorrect name or password.";

            }

        }
    );

}


/* =========================================
   REGISTER
========================================= */

const registerForm =
    document.getElementById(
        "registerForm"
    );


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "registerName"
                ).value.trim();


            const password =
                document.getElementById(
                    "registerPassword"
                ).value;


            const confirm =
                document.getElementById(
                    "confirmPassword"
                ).value;


            const message =
                document.getElementById(
                    "registerMessage"
                );


            if (password !== confirm) {

                message.textContent =
                    "❌ Passwords do not match.";

                return;

            }


            if (password.length < 4) {

                message.textContent =
                    "⚠️ Password must be at least 4 characters.";

                return;

            }


            localStorage.setItem(
                "ableliveName",
                name
            );


            localStorage.setItem(
                "ablelivePassword",
                password
            );


            message.textContent =
                "✅ Account created!";


            setTimeout(
                function() {

                    window.location.href =
                        "select-mode.html";

                },
                800
            );

        }
    );

}
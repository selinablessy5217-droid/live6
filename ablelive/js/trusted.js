/* =========================================
   TRUSTED PEOPLE
========================================= */


function getTrustedPeople() {

    return JSON.parse(
        localStorage.getItem(
            "ableliveTrusted"
        ) || "[]"
    );

}


function saveTrustedPeople(people) {

    localStorage.setItem(
        "ableliveTrusted",
        JSON.stringify(people)
    );

}


function displayTrustedPeople() {

    const container =
        document.getElementById(
            "trustedList"
        );


    if (!container) return;


    const people =
        getTrustedPeople();


    container.innerHTML = "";


    if (people.length === 0) {

        container.innerHTML = `
            <div class="tool-card text-center">
                💗 No trusted people added yet.
            </div>
        `;

        return;

    }


    people.forEach(
        function(person, index) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "trusted-person";


            card.innerHTML = `

                <div>

                    <h3>
                        👤 ${person.name}
                    </h3>

                    <p>
                        💗 ${person.relation}
                    </p>

                    <p>
                        📞 ${person.phone}
                    </p>

                    ${
                        person.primary
                        ? "<strong>⭐ Primary Contact</strong>"
                        : ""
                    }

                </div>


                <div class="contact-buttons">

                    <a
                        href="tel:${person.phone}"
                        class="secondary-btn">

                        📞 CALL

                    </a>


                    <button
                        onclick="removeTrusted(${index})">

                        🗑️ REMOVE

                    </button>

                </div>

            `;


            container.appendChild(card);

        }
    );

}


const trustedForm =
    document.getElementById(
        "trustedForm"
    );


if (trustedForm) {

    trustedForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const person = {

                name:
                    document.getElementById(
                        "trustedName"
                    ).value.trim(),

                relation:
                    document.getElementById(
                        "trustedRelation"
                    ).value.trim(),

                phone:
                    document.getElementById(
                        "trustedPhone"
                    ).value.trim(),

                primary:
                    document.getElementById(
                        "primaryContact"
                    ).checked

            };


            const people =
                getTrustedPeople();


            if (person.primary) {

                people.forEach(
                    p => p.primary = false
                );

            }


            people.push(person);


            saveTrustedPeople(
                people
            );


            trustedForm.reset();


            displayTrustedPeople();

        }
    );


    displayTrustedPeople();

}


function removeTrusted(index) {

    const people =
        getTrustedPeople();


    people.splice(index, 1);


    saveTrustedPeople(
        people
    );


    displayTrustedPeople();

}
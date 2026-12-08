
const loadBtn = document.getElementById("loadBtn");
const statusBox = document.getElementById("status");
const resultBox = document.getElementById("result");

loadBtn.addEventListener("click", getUsers);

async function getUsers() {

    statusBox.textContent = "Loading users...";
    resultBox.replaceChildren();

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const users = await response.json();

        users.forEach(user => {

            const card = document.createElement("section");

            const name = document.createElement("h3");
            const email = document.createElement("p");
            const city = document.createElement("p");

            name.textContent = user.name;
            email.textContent = `Email: ${user.email}`;
            city.textContent = `City: ${user.address.city}`;

            card.append(name, email, city);

            resultBox.append(card);

        });

        statusBox.textContent = `Loaded ${users.length} users.`;

    } catch (error) {

        statusBox.textContent = `Error: ${error.message}`;

    }
}

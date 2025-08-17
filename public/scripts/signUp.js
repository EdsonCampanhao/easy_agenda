const form = document.getElementById("signUpForm");
const button = document.getElementById("signUpButton");

form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.elements[0].value
    const email = form.elements[1].value
    const password = form.elements[2].value

    const isProvider = (document.getElementById("isProvider")).checked;

    createUser(name, email, password, isProvider)

})

async function createUser(name, email, password, isProvider) {
    const url = "http://localhost:3000/createUser";
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                isProvider: isProvider
            }),
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error(error.message);
    }

}
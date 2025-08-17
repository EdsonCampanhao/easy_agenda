const form = document.getElementById("loginForm");

async function login(email, password) {
    try {
        const response = await fetch("http://localhost:3000/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                }),
            });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        window.location.href = `http://localhost:4000/management/${result[0].id}`;


    } catch (error) {
        console.log(error)
    }
}


form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const email = form.elements[0].value
    const password = form.elements[1].value

    login(email, password)

})
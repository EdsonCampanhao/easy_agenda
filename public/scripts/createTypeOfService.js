const form = document.getElementById("createTypeOfServiceForm");
const button = document.getElementById("createTypeOfServiceButton");

form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const name = form.elements[0].value
    const price = form.elements[1].value
    const id = location.href.slice(-1)
    if (!isValidFormat(price)) {
        alert("Digite um preço válido, contendo apenas números, ponto ou virgula!")
    }

    if(price.includes(",")){
        price.replace(",",".")
    }

    const url = "http://localhost:3000/management/createTypeOfService";
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                price: price,
                userId:id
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


})

function isValidFormat(value) {

    for (i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i)
        if ((code < 48 || code > 57) && !(code == 44 || code == 46)) {
            return false
        }

    }
    console.log("passei aqui")
    return true
}
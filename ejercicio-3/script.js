const boton = document.getElementById("btnFrase");

boton.addEventListener("click", async () => {
    try {
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );

        const data = await response.json();

        document.getElementById("frase").textContent = data.quote;
        document.getElementById("autor").textContent = data.author;

    } catch (error) {
        console.error("Error al obtener la frase:", error);
    }
});
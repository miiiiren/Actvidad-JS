// Explicación let vs var
document.getElementById("explicacion").textContent =
    "var tiene ámbito de función y permite redeclaración; let tiene ámbito de bloque y no permite redeclaración.";

// Explicación ES2015
document.getElementById("es2015").textContent =
    "ES2015 introdujo let, const, arrow functions, clases, template strings, módulos, promesas y mucho más.";

// Eventos para mostrar/ocultar iframe
const contenedor = document.getElementById("contenedor-iframe");
document.getElementById("mostrar").addEventListener("click", () => {
    contenedor.style.display = "block";
});
document.getElementById("ocultar").addEventListener("click", () => {
    contenedor.style.display = "none";
});

// Validación del formulario
const inputNombre = document.getElementById("nombre");
const formulario = document.getElementById("formulario");

// Evento submit: cuando pulsa el botón Enviar
formulario.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita recargar la página

    const valor = inputNombre.value.trim();

    if (valor === "") {
        console.log("Formulario sin nombre");
    } else {
        console.log("Formulario enviado con nombre:", valor);
    }
});

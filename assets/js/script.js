const formulario = document.getElementById("mi-formulario");

const boton = document.querySelector("#boton-enviar");

formulario.addEventListener("submit", function(event) {
    
    event.preventDefault();

    const nombreIngresado = document.getElementById("nombre").value;

    alert("¡Hola " + nombreIngresado + "! Tu formulario funciona correctamente y no se recargó la página.");
    
});
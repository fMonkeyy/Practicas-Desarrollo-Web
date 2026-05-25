// Atrapamos el formulario y el campo de nombre usando su ID
const formulario = document.getElementById('miFormulario');
const campoNombre = document.getElementById('nombre');

// Agregamos un evento que se dispara justo cuando le damos al botón "Enviar"
formulario.addEventListener('submit', function(evento) {
    // Expresión regular que solo permite letras (mayúsculas, minúsculas, acentos y espacios)
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    // Si el valor del nombre NO cumple con la regla de solo letras...
    if (!soloLetras.test(campoNombre.value)) {
        // Detenemos el envío del formulario al servidor
        evento.preventDefault();
        
        // Le avisamos al usuario
        alert('Por favor, ingresa un nombre válido (solo se permiten letras y espacios, sin números ni símbolos).');
        
        // Ponemos el cursor de vuelta en el campo del nombre
        campoNombre.focus();
    }
});
let contactos = [];

let formulario = document.getElementById("formContacto");
let listaContactos = document.getElementById("listaContactos");
let mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("correo").value.trim();

    if (nombre === "" || telefono === "" || correo === "") {
        mensaje.innerText = "Debe completar todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    let contacto = {
        nombre: nombre,
        telefono: telefono,
        correo: correo
    };

    contactos.push(contacto);

    mensaje.innerText = "Contacto agregado correctamente.";
    mensaje.style.color = "green";

    formulario.reset();

    console.log(contactos);
});
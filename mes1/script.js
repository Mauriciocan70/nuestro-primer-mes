
const sobre = document.getElementById("abrirCarta");
const mensaje = document.getElementById("mensaje");
const instruccion = document.querySelector(".instruccion");

sobre.addEventListener("click", function () {

    if (sobre.classList.contains("abierto")) {
        return;
    }

    sobre.classList.add("abierto");

    instruccion.textContent = "Espero que te guste mi amor...";

    crearCorazones();

    setTimeout(function () {

        mensaje.hidden = false;

        mensaje.scrollIntoView({
            behavior: "smooth"
        });

    }, 1800);

});


function crearCorazones() {

    const contenedor = document.getElementById("corazones");

    for (let i = 0; i < 35; i++) {

        const corazon = document.createElement("span");

        corazon.textContent = "♥";
        corazon.classList.add("corazon-flotante");

        corazon.style.left = Math.random() * 100 + "%";

        corazon.style.fontSize =
            Math.random() * 25 + 12 + "px";

        corazon.style.animationDuration =
            Math.random() * 3 + 3 + "s";

        corazon.style.animationDelay =
            Math.random() * 1.5 + "s";

        contenedor.appendChild(corazon);

        setTimeout(function () {
            corazon.remove();
        }, 8000);

    }

}

const botonRecuerdos = document.getElementById("verRecuerdos");
const recuerdos = document.getElementById("recuerdos");

botonRecuerdos.addEventListener("click", function () {

    recuerdos.hidden = false;

    recuerdos.scrollIntoView({
        behavior: "smooth"
    });

});

// CONTADOR DE TIEMPO JUNTOS

const fechaInicio = new Date("2026-11-01T00:00:00-06:00");

function actualizarContador() {

    const ahora = new Date();

    const diferencia = Math.max(0, ahora - fechaInicio);

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    document.getElementById("dias").textContent =
        String(dias).padStart(2, "0");

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");
}

actualizarContador();

setInterval(actualizarContador, 1000);


// MOSTRAR SECCIÓN FINAL

const botonFinal = document.getElementById("verFinal");
const final = document.getElementById("final");

botonFinal.addEventListener("click", function () {

    final.hidden = false;

    final.scrollIntoView({
        behavior: "smooth"
    });

    crearCorazones();

});


// VOLVER AL COMIENZO

document.getElementById("reiniciar")
    .addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

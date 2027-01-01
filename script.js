// FECHA DE INICIO DE NUESTRA HISTORIA

const inicioRelacion = new Date(
    "2026-11-01T00:00:00-06:00"
);


// CONTADOR DE TIEMPO JUNTOS

function actualizarContador() {

    const ahora = new Date();

    const diferencia = Math.max(
        0, ahora - inicioRelacion
    );

    const segundosTotales = Math.floor(
        diferencia / 1000
    );

    const dias = Math.floor(
        segundosTotales / 86400
    );

    const horas = Math.floor(
        (segundosTotales % 86400) / 3600
    );

    const minutos = Math.floor(
        (segundosTotales % 3600) / 60
    );

    const segundos = segundosTotales % 60;


    document.getElementById("dias")
        .textContent = String(dias).padStart(2, "0");

    document.getElementById("horas")
        .textContent = String(horas).padStart(2, "0");

    document.getElementById("minutos")
        .textContent = String(minutos).padStart(2, "0");

    document.getElementById("segundos")
        .textContent = String(segundos).padStart(2, "0");

}


// INICIAR EL CONTADOR

actualizarContador();

setInterval(actualizarContador, 1000);
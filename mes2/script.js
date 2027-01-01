
// GENERAR ESTRELLAS DE FONDO

const cielo = document.getElementById("cielo");

for (let i = 0; i < 180; i++) {

    const estrella = document.createElement("span");

    estrella.classList.add("estrella-fondo");

    const tamaño = Math.random() * 2 + 0.5;

    estrella.style.width = tamaño + "px";
    estrella.style.height = tamaño + "px";

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    estrella.style.animationDuration =
        Math.random() * 4 + 2 + "s";

    estrella.style.animationDelay =
        Math.random() * 5 + "s";

    cielo.appendChild(estrella);
}


// RECUERDOS DE NUESTRA CONSTELACIÓN

const recuerdos = [
    {
        x: 18,
        y: 28,
        titulo: "Mi recuerdo favorito de este mes",
        texto: "Uno de mis momentos favoritos de este mes contigo fue cuando salimos a beber, al principio admito que estaba un poco incomodo ya que era un lugar nuevo para mi pero en verdad lo disfrute mucho y me encantaria volver ahi otra vez. Aunque disfrute mas lo que paso despues JEJEJE.",
        foto: "img/recuerdo.jpeg"
    },
    {
        x: 77,
        y: 23,
        titulo: "Lo que me encanta de ti",
        texto: "Me encanta tu manera de ser, eres una persona muy real y siempre me lo has demostrado desde el primer dia. Gracias por eso. Sin lugar a dudas esta es mi foto favorita de ti.",
        foto: "img/elena.jpeg"
    },
    
    {
    x: 48,
    y: 48,
    titulo: "Nuestra canción",
    texto: "Hay canciones que dejan de ser canciones cuando empiezan a recordarnos a alguien. Esta siempre me recuerda a ti.",
    foto: "",
    spotify: "https://open.spotify.com/embed/track/11qmuUlW5q5diLiVSOlsSF?theme=0"
    },
    
    {
        x: 84,
        y: 65,
        titulo: "Lo mas bonito que has hecho por mi",
        texto: "Fue tan tierno cuando me diste ese regalo, me da mucha ternura que no sabes guardar una sorpresa ya que 1 o 2 dias antes me preguntaste si me gustaban los hot cakes.",
        foto: "img/aventura.jpeg"
    },
    {
        x: 17,
        y: 74,
        titulo: "Una pequeña confesión",
        texto: "Siempre supe que serias mi novia, desde el primer dia que salimos me caiste muy bien, aunque fue un poco incomodo al principio, pero despues de eso me di cuenta que queria estar contigo y que queria que fueras mi novia.",
    },
    {
        x: 59,
        y: 87,
        titulo: "Para este 2027",
        texto: "Para este 2027 quiero que sigamos juntos y que podamos cumplir todos nuestros sueños juntos. Te amo mucho, Elena.",
        foto: ""
    }
];

// ELEMENTOS DEL DOM

const contenedor = document.getElementById("estrellas");
const ventana = document.getElementById("ventana");
const sorpresa = document.getElementById("sorpresa");

const descubiertas = new Set();


// CREAR ESTRELLAS INTERACTIVAS

recuerdos.forEach((recuerdo, indice) => {

    const estrella = document.createElement("button");

    estrella.classList.add("estrella");

  estrella.innerHTML = `
    <svg viewBox="0 0 100 100"
         width="42"
         height="42"
         aria-hidden="true">

        <path
            d="M50 0
               Q55 45 100 50
               Q55 55 50 100
               Q45 55 0 50
               Q45 45 50 0Z"
            fill="currentColor"
        />

    </svg>
`;

    estrella.setAttribute(
        "aria-label",
        "Descubrir estrella " + (indice + 1)
    );

    estrella.style.left = recuerdo.x + "%";
    estrella.style.top = recuerdo.y + "%";

    estrella.addEventListener("click", () => {

        estrella.classList.add("descubierta");

        descubiertas.add(indice);

        mostrarRecuerdo(recuerdo);

        actualizarProgreso();

    });

    contenedor.appendChild(estrella);

});



function mostrarRecuerdo(recuerdo) {

    document.getElementById("tituloRecuerdo")
        .textContent = recuerdo.titulo;

    document.getElementById("textoRecuerdo")
        .textContent = recuerdo.texto;

    const foto = document.getElementById("fotoRecuerdo");

    if (recuerdo.foto) {

        foto.src = recuerdo.foto;
        foto.hidden = false;

    } else {

        foto.hidden = true;
        foto.removeAttribute("src");

    }

    // ENLACE A SPOTIFY

    const reproductor = document.getElementById(
        "reproductorSpotify"
    );

    if (recuerdo.spotify) {

        reproductor.innerHTML = `
            <p class="nombre-cancion">
                You're the Only Woman
            </p>

            <p class="artista">
                Ambrosia
            </p>

            <a class="boton-spotify"
                href="https://open.spotify.com/track/11qmuUlW5q5diLiVSOlsSF"
                target="_blank"
                rel="noopener noreferrer">

                ♫ Escuchar nuestra canción

            </a>

            <p class="frase-cancion">
                Una canción, mil pensamientos sobre ti. ♡
            </p>
        `;

        reproductor.hidden = false;

    } else {

        reproductor.innerHTML = "";
        reproductor.hidden = true;

    }

    ventana.showModal();

}


function actualizarProgreso() {

    const cantidad = descubiertas.size;

    const porcentaje =
        cantidad / recuerdos.length * 100;

    document.getElementById("avance")
        .style.width = porcentaje + "%";

    document.getElementById("contador")
        .textContent =
            cantidad + " de " + recuerdos.length +
            " estrellas descubiertas";

    if (cantidad === recuerdos.length) {

    sorpresa.hidden = false;

    document.querySelector(".constelacion")
        .classList.add("completa");

    document.querySelector(".instruccion")
        .textContent = "Una nueva estrella ha nacido. ¿Puedes encontrarla?";

    }
}


document.getElementById("cerrar")
    .addEventListener("click", () => {

        ventana.close();

    });


ventana.addEventListener("click", (evento) => {

    if (evento.target === ventana) {

        ventana.close();

    }

});

// SORPRESA FINAL

// SORPRESA FINAL

sorpresa.addEventListener("click", () => {

    if (sorpresa.disabled) return;

    sorpresa.disabled = true;

    sorpresa.classList.add("activada");

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducirMovimiento) {
        explosionEstrellas();
    }

    setTimeout(() => {

        mostrarRecuerdo({
            titulo: "Mi universo favorito",

            texto: "De todos los universos posibles, elegiría aquel en el que estoy contigo. Gracias por estos dos meses, mi amor. Feliz año nuevo. Te amo, Elena. ♡",

            foto: "img/nosotros.jpeg"
        });

        sorpresa.classList.remove("activada");

        sorpresa.disabled = false;

    }, reducirMovimiento ? 0 : 1800);

});

// ESTRELLAS FUGACES

function crearEstrellaFugaz() {

    const fugaz = document.createElement("span");

    fugaz.classList.add("estrella-fugaz");

    fugaz.style.left = Math.random() * 70 + "%";
    fugaz.style.top = Math.random() * 45 + "%";

    cielo.appendChild(fugaz);

    setTimeout(() => {
        fugaz.remove();
    }, 1800);

}

setInterval(() => {

    if (Math.random() > 0.4) {
        crearEstrellaFugaz();
    }

}, 4000);

// DETENER SPOTIFY AL CERRAR LA VENTANA

ventana.addEventListener("close", () => {

    const reproductor = document.getElementById("reproductorSpotify");

    reproductor.innerHTML = "";
    reproductor.hidden = true;

});

// EXPLOSIÓN DE ESTRELLAS DORADAS

function explosionEstrellas() {

    const posicion = sorpresa.getBoundingClientRect();

    const centroX = posicion.left + posicion.width / 2;
    const centroY = posicion.top + posicion.height / 2;

    for (let i = 0; i < 80; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula-dorada");

        particula.textContent = "✦";

        particula.style.left = centroX + "px";
        particula.style.top = centroY + "px";

        particula.style.fontSize =
            Math.random() * 18 + 5 + "px";

        const angulo = Math.random() * Math.PI * 2;

        const distancia = Math.random() * 300 + 50;

        const x = Math.cos(angulo) * distancia;
        const y = Math.sin(angulo) * distancia;

        particula.style.setProperty("--x", x + "px");
        particula.style.setProperty("--y", y + "px");

        particula.style.setProperty(
            "--giro",
            Math.random() * 720 + "deg"
        );

        document.body.appendChild(particula);

        setTimeout(() => {
            particula.remove();
        }, 2000);

    }
}
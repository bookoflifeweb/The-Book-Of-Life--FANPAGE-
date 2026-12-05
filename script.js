document.addEventListener("DOMContentLoaded", () => {
  iniciarObservadorScroll();
  iniciarCarruselMundos();
  iniciarConmutadorPersonajes();
});

function iniciarObservadorScroll() {
  const elementos = document.querySelectorAll(".fade-scroll");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observador = new IntersectionObserver((entradas, sensor) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        sensor.unobserve(entrada.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elementos.forEach((el) => observador.observe(el));
}

function iniciarCarruselMundos() {
  const pista = document.querySelector(".carrusel-pista") || document.querySelector(".fila-carrusel-mundos");
  if (!pista) return;

  const btnAnt = document.querySelector(".flecha-carrusel[aria-label='Anterior']");
  const btnSig = document.querySelector(".flecha-carrusel[aria-label='Siguiente']");

  if (btnAnt) {
    btnAnt.addEventListener("click", () => {
      pista.scrollBy({ left: -340, behavior: "smooth" });
    });
  }

  if (btnSig) {
    btnSig.addEventListener("click", () => {
      pista.scrollBy({ left: 340, behavior: "smooth" });
    });
  }
}

const DATOS_PERSONAJES = {
  maria: {
    nombre: "María Gabriela Posada",
    fotoPrincipal: "resources/Rectangle 19.png",
    fotoMiniatura: "resources/Rectangle 16.png",
    alt: "María Gabriela Posada",
    esMaria: true,
    parrafos: [
      "María es una joven hermosa, enérgica, amable, aventurera, apasionada, independiente, muy valiente, de carácter firme, audaz, muy atrevida y muy decidida que cree en la libertad, el libre albedrío y tiene un espíritu indomable. También es una joven dulce, benevolente, amigable, cariñosa, generosa, atenta y compasiva que ama y cuida mucho a su familia, amigos y a su ciudad natal de San Ángel. María también es una ávida lectora que desea aprender y adquirir conocimientos nuevos y diferentes.",
      "María no es la típica \"damisela en apuros\" y dista mucho de ser indefensa: es capaz de defenderse en más de una ocasión, sabe kung fu y esgrima."
    ]
  },
  manolo: {
    nombre: "Manolo Sánchez",
    fotoPrincipal: "resources/Rectangle 38.png",
    fotoMiniatura: "resources/Rectangle 38.png",
    alt: "Manolo Sánchez",
    esMaria: false,
    parrafos: [
      "Heredero de una ilustre dinastía de toreros de San Ángel, Manolo Sánchez guarda en su pecho el espíritu sensible y bondadoso de un músico apasionado. Aunque su padre y su familia esperan que continúe con la tradición familiar en el ruedo, Manolo se niega rotundamente a matar al toro, defendiendo que toda vida es sagrada y que la música que nace del corazón tiene el poder de sanar cualquier herida.",
      "Guiado por su amor infinito hacia María y portando la guitarra que ella le regaló con la leyenda \"Toca siempre con el corazón\", Manolo emprende un viaje fantástico y peligroso a través de la Tierra de los Recordados y la Tierra de los Olvidados. En su travesía, desafía a los dioses del inframundo y demuestra que el verdadero valor reside en ser fiel a uno mismo."
    ]
  },
  joaquin: {
    nombre: "Joaquín Mondragón",
    fotoPrincipal: "resources/Rectangle 40.png",
    fotoMiniatura: "resources/Rectangle 40.png",
    alt: "Joaquín Mondragón",
    esMaria: false,
    parrafos: [
      "Hijo del célebre héroe militar capitán Mondragón, Joaquín creció con la inmensa responsabilidad y obsesión de convertirse en el máximo protector de San Ángel. Fuerte, gallardo, atlético y de carácter competitivo, Joaquín posee un corazón leal aunque en ocasiones su vanidad y orgullo lo ciegan en su afán por demostrar su invencibilidad.",
      "Portador secreto de la Medalla de la Vida Eterna otorgada por Xibalba, Joaquín cree inicialmente que su fuerza proviene de la magia de su amuleto. Sin embargo, al enfrentar la invasión del temible bandido Chakal, Joaquín comprende el significado del auténtico heroísmo: arriesgar la propia vida por proteger a su pueblo y a sus mejores amigos sin depender de poderes sobrenaturales."
    ]
  },
  catrina: {
    nombre: "La Catrina",
    fotoPrincipal: "resources/Rectangle 41.png",
    fotoMiniatura: "resources/Rectangle 41.png",
    alt: "La Catrina",
    esMaria: false,
    parrafos: [
      "La Catrina, también conocida con veneración y respeto como La Muerte, es la soberana celestial de la mágica y festiva Tierra de los Recordados. Esculpida en dulce y delicado alfeñique con ojos ardientes como el ámbar, viste un radiante traje escarlata y un monumental sombrero decorado con flores de cempasúchil doradas y luminosas velas.",
      "A diferencia de las visiones tétricas y oscuras de la muerte, La Catrina encarna la alegría perpetua, la celebración familiar y el tributo eterno a aquellos seres queridos que nunca se olvidan. Es sabia, compasiva y justa, y decide apostar por la pureza del alma de Manolo confiando en la fuerza redentora del amor verdadero."
    ]
  },
  xibalba: {
    nombre: "Xibalba",
    fotoPrincipal: "resources/Rectangle 42.png",
    fotoMiniatura: "resources/Rectangle 42.png",
    alt: "Xibalba",
    esMaria: false,
    parrafos: [
      "Xibalba es el astuto, imponente y misterioso gobernante de la Tierra de los Olvidados, un reino sombrío, gélido y desértico donde reposan las almas que ya nadie recuerda en el mundo de los vivos. Con alas forjadas en huesos, un cuerpo de alquitrán oscuro y una barba de humo verde esmeralda, Xibalba vive resentido por su destierro en aquel lugar solitario.",
      "Constantemente involucrado en apuestas y tretas mágicas, Xibalba entrega la Medalla de la Vida Eterna a Joaquín para ganar la apuesta contra La Catrina y recuperar el control del festivo reino de los recordados. No obstante, a pesar de su temperamento tramposo y maquiavélico, conserva un código de honor y un amor indestructible hacia su esposa La Catrina."
    ]
  }
};

let idPersonajeActivo = "maria";

function iniciarConmutadorPersonajes() {
  const grilla = document.getElementById("grilla-secundarios");
  if (!grilla) return;

  grilla.addEventListener("click", (evento) => {
    const tarjeta = evento.target.closest(".tarjeta-pj-secundario");
    if (!tarjeta) return;
    const id = tarjeta.dataset.id;
    if (id && DATOS_PERSONAJES[id]) {
      seleccionarPersonaje(id);
    }
  });

  grilla.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      const tarjeta = evento.target.closest(".tarjeta-pj-secundario");
      if (!tarjeta) return;
      evento.preventDefault();
      const id = tarjeta.dataset.id;
      if (id && DATOS_PERSONAJES[id]) {
        seleccionarPersonaje(id);
      }
    }
  });
}

function seleccionarPersonaje(idNuevo) {
  if (idNuevo === idPersonajeActivo) return;

  const datos = DATOS_PERSONAJES[idNuevo];
  if (!datos) return;

  idPersonajeActivo = idNuevo;

  const fotoPrincipal = document.getElementById("pj-foto-principal");
  const nombrePildora = document.getElementById("pj-nombre-pildora");
  const bioContenedor = document.getElementById("pj-bio-contenedor");
  const bloqueMaria = document.getElementById("pj-secciones-maria");
  const seccionFicha = document.getElementById("seccion-ficha-principal");

  if (fotoPrincipal) {
    fotoPrincipal.src = datos.fotoPrincipal;
    fotoPrincipal.alt = datos.alt;
  }

  if (nombrePildora) {
    nombrePildora.textContent = datos.nombre;
  }

  if (bioContenedor) {
    bioContenedor.innerHTML = "";
    datos.parrafos.forEach((texto) => {
      const p = document.createElement("p");
      p.className = "parrafo-personaje";
      p.textContent = texto;
      bioContenedor.appendChild(p);
    });
  }

  if (bloqueMaria) {
    bloqueMaria.style.display = datos.esMaria ? "block" : "none";
  }

  renderizarSecundarios();

  if (seccionFicha) {
    seccionFicha.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderizarSecundarios() {
  const grilla = document.getElementById("grilla-secundarios");
  if (!grilla) return;

  grilla.innerHTML = "";

  const idsTodos = ["maria", "manolo", "joaquin", "catrina", "xibalba"];
  const idsDisponibles = idsTodos.filter((id) => id !== idPersonajeActivo);

  idsDisponibles.forEach((id) => {
    const pj = DATOS_PERSONAJES[id];
    const art = document.createElement("article");
    art.className = "tarjeta-pj-secundario fade-scroll visible";
    art.dataset.id = id;
    art.setAttribute("role", "button");
    art.setAttribute("tabindex", "0");
    art.setAttribute("title", `Ver ficha de ${pj.nombre}`);

    const img = document.createElement("img");
    img.src = pj.fotoMiniatura;
    img.alt = pj.nombre;

    art.appendChild(img);
    grilla.appendChild(art);
  });
}

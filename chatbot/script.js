const chatBox = document.getElementById("chatBox");

const userInput = document.getElementById("userInput");

const sendBtn = document.getElementById("sendBtn");

function agregarMensaje(texto, tipo) {

  const mensaje = document.createElement("div");

  mensaje.classList.add("message", tipo);

  mensaje.textContent = texto;

  chatBox.appendChild(mensaje);

  chatBox.scrollTop = chatBox.scrollHeight;
}

async function enviarMensaje() {

  const texto = userInput.value.trim();

  if (!texto) return;

  agregarMensaje(texto, "user");

  userInput.value = "";

  try {

    const response = await fetch("/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    message: texto
  })
});

    const data = await response.json();

    console.log(data);

    const respuesta =
      data.choices[0].message.content;

    agregarMensaje(respuesta, "bot");

  } catch (error) {

    console.error(error);

    agregarMensaje(
      "⚠️ Error al conectar con Groq",
      "bot"
    );
  }
}

sendBtn.addEventListener("click", enviarMensaje);

userInput.addEventListener("keypress", function(event) {

  if (event.key === "Enter") {

    enviarMensaje();
  }
});

const menuBtn = document.getElementById("menuBtn");

const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

  sidebar.classList.toggle("active");
});

function mostrarSeccion(id) {

  document.querySelectorAll(".section")
    .forEach(sec => {

      sec.classList.add("hidden");
    });

  document.getElementById(id)
    .classList.remove("hidden");

  sidebar.classList.remove("active");
}

function mostrarInfo(tipo) {

  const infoBox =
    document.getElementById("infoBox");

  const informacion = {

    telefono:
    `
:o Soporte Telefónico

Permite ayudar al cliente mediante llamadas.
El técnico guía paso a paso para resolver
problemas técnicos en tiempo real.
    `,

    chat:
    `
:> Chat en Línea

Se brinda ayuda mediante mensajes escritos.
Es rápido y útil para resolver problemas
sencillos o dudas técnicas.
    `,

    remoto:
    `
._. Acceso Remoto

El técnico puede controlar la computadora
del cliente mediante internet usando
programas como AnyDesk o TeamViewer.
    `,

    correo:
    `
:D Correo Electrónico

Permite enviar instrucciones, archivos
o soluciones detalladas al usuario.
Es útil cuando el problema no es urgente.
    `,

    videollamada:
    `
:0 Videollamada

Ayuda al usuario viendo el problema
en tiempo real mediante cámara y audio.
    `,

    tickets:
    `
:P Sistema de Tickets

Organiza reportes técnicos y solicitudes
de soporte para dar seguimiento a cada caso.
    `
  };

  infoBox.innerHTML =
    informacion[tipo];
}

function mostrarCarrera(tipo) {

  const info =
    document.getElementById("infoCarrera");

const datos = {

  "Soporte Técnico a Distancia": `
Soporte Técnico a Distancia

Consiste en ayudar a los usuarios a resolver problemas de computadora mediante internet, llamadas o programas de acceso remoto, sin necesidad de estar presentes físicamente. Permite solucionar fallas de software, configuraciones y dudas técnicas de manera rápida y eficiente.
  `,

  "Soporte Técnico Presencial": `
Soporte Técnico Presencial

Es la asistencia que se realiza directamente en el lugar donde se encuentra el equipo. El técnico revisa físicamente la computadora para detectar y solucionar problemas de hardware, software o conexión.
  `,

  "Hardware": `
Hardware

Son las partes físicas de la computadora, como el teclado, monitor, disco duro, memoria RAM y tarjeta madre. El hardware trabaja junto con el software para que el equipo funcione correctamente.
  `,

  "Software": `
Software

Es el conjunto de programas y sistemas que permiten el funcionamiento de una computadora. Incluye sistemas operativos, aplicaciones y herramientas que ayudan al usuario a realizar diferentes tareas.
  `,

  "Mantenimiento correctivo y preventivo": `
Mantenimiento correctivo y preventivo

Consiste en realizar revisiones y limpiezas para prevenir fallas en la computadora, así como reparar errores o componentes dañados cuando el equipo presenta problemas.
  `,

  "Atención al cliente en Soporte Técnico": `
Atención al cliente en Soporte Técnico

Es la comunicación y ayuda que brinda el técnico a los usuarios para resolver problemas informáticos. Requiere paciencia, claridad y buena atención para ofrecer un servicio eficiente y de calidad.
  `
};

info.innerHTML = datos[tipo];
}